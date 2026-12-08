/**
 * ============================================================================
 * circuit_solver.js — Resolución de circuitos de corriente continua (espacio «Circuitos»)
 *
 * Un circuito es una lista de elementos; cada uno une dos puntos de la cuadrícula, a y b:
 *   wire       cable ideal (resistencia despreciable)
 *   battery    pila: fem ε (V) y resistencia interna r (Ω). a = borne −, b = borne +
 *   resistor   resistencia R (Ω)
 *   bulb       bombilla óhmica R (Ω); su brillo es P / P_nominal
 *   switch     interruptor: cerrado = cable, abierto = sin conexión
 *   ammeter    amperímetro ideal (resistencia despreciable): mide la corriente que lo atraviesa
 *   voltmeter  voltímetro ideal (resistencia enorme): mide la diferencia de potencial entre a y b
 *
 * Método: análisis nodal modificado (las leyes de Kirchhoff escritas como un sistema lineal).
 *   - Ley de nodos: en cada nodo, Σ corrientes que salen = 0.
 *   - Cada pila añade una incógnita (su corriente) y una ecuación V(b) − V(a) = ε − I·r.
 * Resultado de cada elemento: V = V(a) − V(b) (caída de potencial de a a b), I = corriente de a a b
 * por dentro del elemento, P = V·I (positiva si consume energía; en una pila que entrega energía, negativa).
 * ============================================================================
 */

export const CIRCUIT_TYPES = ["wire", "battery", "resistor", "bulb", "switch", "ammeter", "voltmeter"];

const R_WIRE = 1e-6; // cables, interruptores cerrados y amperímetros (ideales a efectos prácticos)
const R_VOLTMETER = 1e9; // voltímetro (no perturba el circuito)
const G_MIN = 1e-12; // conductancia mínima a tierra: evita sistemas singulares con partes sueltas
export const SHORT_CURRENT = 20; // A: por encima se avisa de cortocircuito

const key = (p) => `${p.x},${p.y}`;

/** Resistencia que el elemento presenta entre a y b (Infinity = no conduce; null = es una fuente) */
function resistanceOf(e) {
  switch (e.type) {
    case "wire":
    case "ammeter":
      return R_WIRE;
    case "switch":
      return e.closed ? R_WIRE : Infinity;
    case "resistor":
    case "bulb":
      return Math.max(1e-6, +e.R || 0);
    case "voltmeter":
      return R_VOLTMETER;
    default:
      return null;
  }
}

/** Resuelve A·x = b por eliminación gaussiana con pivoteo parcial (A se modifica) */
function solveLinear(A, b) {
  const n = b.length;
  for (let c = 0; c < n; c++) {
    let p = c;
    for (let r = c + 1; r < n; r++) if (Math.abs(A[r][c]) > Math.abs(A[p][c])) p = r;
    if (Math.abs(A[p][c]) < 1e-300) return null;
    if (p !== c) { [A[p], A[c]] = [A[c], A[p]]; [b[p], b[c]] = [b[c], b[p]]; }
    const piv = A[c][c];
    for (let r = c + 1; r < n; r++) {
      const f = A[r][c] / piv;
      if (f === 0) continue;
      const Ar = A[r], Ac = A[c];
      for (let k = c; k < n; k++) Ar[k] -= f * Ac[k];
      b[r] -= f * b[c];
    }
  }
  const x = new Array(n).fill(0);
  for (let r = n - 1; r >= 0; r--) {
    let s = b[r];
    for (let k = r + 1; k < n; k++) s -= A[r][k] * x[k];
    x[r] = s / A[r][r];
  }
  return x;
}

/**
 * Resuelve el circuito en régimen estacionario.
 * Devuelve { ok, nodeOf: Map(clave del punto → índice de nodo), V: potenciales, results: Map(id → {V, I, P}),
 *            short: bool (algún elemento con corriente de cortocircuito) }
 */
export function solveCircuit(elements) {
  const els = (elements || []).filter((e) => e && CIRCUIT_TYPES.includes(e.type) && e.a && e.b && key(e.a) !== key(e.b));
  // Nodos: un índice por cada punto de la cuadrícula donde hay algún borne
  const nodeOf = new Map();
  const nodeIdx = (p) => {
    const k = key(p);
    if (!nodeOf.has(k)) nodeOf.set(k, nodeOf.size);
    return nodeOf.get(k);
  };
  for (const e of els) { nodeIdx(e.a); nodeIdx(e.b); }
  const N = nodeOf.size;
  const sources = els.filter((e) => e.type === "battery");
  const M = N + sources.length;
  const results = new Map();
  if (N === 0) return { ok: true, nodeOf, V: [], results, short: false };

  // Partes del circuito sin conexión entre sí (p. ej. dos circuitos en la misma hoja): cada una tiene su
  // propia tierra (V = 0), el borne − de su primera pila o, si no tiene pila, cualquiera de sus nodos
  const parent = Array.from({ length: N }, (_, i) => i);
  const find = (i) => (parent[i] === i ? i : (parent[i] = find(parent[i])));
  for (const e of els) {
    const R = resistanceOf(e);
    if (R !== null && !isFinite(R)) continue; // interruptor abierto: no une
    parent[find(nodeIdx(e.a))] = find(nodeIdx(e.b));
  }
  const groundOf = new Map();
  for (const e of sources) { const r = find(nodeIdx(e.a)); if (!groundOf.has(r)) groundOf.set(r, nodeIdx(e.a)); }
  for (let i = 0; i < N; i++) { const r = find(i); if (!groundOf.has(r)) groundOf.set(r, i); }
  const grounds = [...groundOf.values()];
  const A = Array.from({ length: M }, () => new Array(M).fill(0));
  const z = new Array(M).fill(0);
  const stampG = (i, j, g) => {
    A[i][i] += g; A[j][j] += g;
    A[i][j] -= g; A[j][i] -= g;
  };
  for (let i = 0; i < N; i++) A[i][i] += G_MIN;
  for (const e of els) {
    const R = resistanceOf(e);
    if (R === null || !isFinite(R)) continue;
    stampG(nodeIdx(e.a), nodeIdx(e.b), 1 / R);
  }
  // Pilas: incógnita extra = corriente de a a b por dentro de la pila; V(b) − V(a) + r·I = ε
  sources.forEach((e, s) => {
    const a = nodeIdx(e.a), b = nodeIdx(e.b), k = N + s;
    A[a][k] += 1; // la corriente sale del nodo a (entra en la pila por el borne −)
    A[b][k] -= 1; // y entra en el nodo b (sale por el borne +)
    A[k][b] += 1;
    A[k][a] -= 1;
    A[k][k] += Math.max(0, +e.r || 0);
    z[k] = +e.emf || 0;
  });
  // Fija cada tierra: sustituye su ecuación de nodo (redundante) por V = 0
  for (const g of grounds) {
    A[g].fill(0);
    A[g][g] = 1;
    z[g] = 0;
  }

  const x = solveLinear(A, z);
  if (!x || x.some((v) => !isFinite(v))) return { ok: false, nodeOf, V: [], results, short: false };
  const V = x.slice(0, N);
  let short = false;
  for (const e of els) {
    const va = V[nodeIdx(e.a)], vb = V[nodeIdx(e.b)];
    const dv = va - vb;
    let I = 0;
    if (e.type === "battery") I = x[N + sources.indexOf(e)];
    else {
      const R = resistanceOf(e);
      I = isFinite(R) ? dv / R : 0;
    }
    if (e.type !== "voltmeter" && Math.abs(I) > SHORT_CURRENT) short = true;
    results.set(e.id, { V: dv, I, P: dv * I });
  }
  return { ok: true, nodeOf, V, results, short };
}

/**
 * Parte los cables en los puntos de la cuadrícula donde otro elemento tiene un borne a mitad de cable,
 * para que queden conectados (como al soldar una derivación). Un cruce de cables sin borne común no
 * se une (convenio de los esquemas: sin punto no hay conexión).
 * Devuelve { elements, changed }; los tramos nuevos reciben id con newId().
 */
export function splitWiresAtTerminals(elements, newId) {
  const pts = new Set();
  for (const e of elements) { pts.add(key(e.a)); pts.add(key(e.b)); }
  const gcd = (p, q) => (q ? gcd(q, p % q) : p);
  const out = [];
  let changed = false;
  for (const e of elements) {
    const dx = e.b.x - e.a.x, dy = e.b.y - e.a.y;
    const n = gcd(Math.abs(dx), Math.abs(dy));
    if (e.type !== "wire" || n <= 1) { out.push(e); continue; }
    const sx = dx / n, sy = dy / n;
    const cuts = [];
    for (let k = 1; k < n; k++) {
      const p = { x: e.a.x + sx * k, y: e.a.y + sy * k };
      if (pts.has(key(p))) cuts.push(p);
    }
    if (!cuts.length) { out.push(e); continue; }
    changed = true;
    let prev = e.a;
    cuts.forEach((c, i) => { out.push({ ...e, id: i === 0 ? e.id : newId(), a: { ...prev }, b: { ...c } }); prev = c; });
    out.push({ ...e, id: newId(), a: { ...prev }, b: { ...e.b } });
  }
  return { elements: out, changed };
}
