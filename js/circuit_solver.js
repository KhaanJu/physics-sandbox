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
 *   ammeter    amperímetro: mide la corriente que lo atraviesa (ideal: resistencia despreciable)
 *   voltmeter  voltímetro: mide la diferencia de potencial entre a y b (ideal: resistencia enorme)
 *   diode      diodo: conduce de a (ánodo) a b (cátodo) con una caída fija Vf; al revés no conduce
 *   led        diodo emisor de luz: igual, con la Vf de su color; brilla según la corriente
 *   capacitor  condensador C (F): con opts.dt se integra en el tiempo (carga y descarga); sin dt,
 *              régimen estacionario (no deja pasar corriente)
 *   ohmmeter   óhmetro: mide la resistencia entre sus bornes con las pilas apagadas (como uno real,
 *              que se usa sin tensión); en el circuito no conduce
 *   psu        fuente de laboratorio: voltaje Vset con límite de corriente Ilim. a = −, b = +.
 *              Modo CV (voltaje constante) mientras I < Ilim; si no, CC (corriente constante = Ilim)
 *   fuse       fusible: un cable con corriente máxima «rating»; fundido (blown) no conduce
 *   norton     (interno, no se guarda) conductancia g con fuente E: lo usa el multímetro
 *
 * Modo realista (opts.real): voltímetro de 10 MΩ y amperímetro de 0,1 Ω, resistencias con su
 * tolerancia (R·(1 + tol·dev)), pilas que se descargan (soc) y componentes fundidos que no conducen.
 *
 * Método: análisis nodal modificado (las leyes de Kirchhoff escritas como un sistema lineal).
 *   - Ley de nodos: en cada nodo, Σ corrientes que salen = 0.
 *   - Cada pila añade una incógnita (su corriente) y una ecuación V(b) − V(a) = ε − I·r.
 *   - Diodos y fuentes de laboratorio: modelo lineal a tramos; se prueba un estado, se resuelve y se
 *     corrige hasta que todos son coherentes.
 *   - Condensadores: modelo de Euler implícito, I = C·(V − V_anterior)/dt (una conductancia C/dt
 *     con una fuente), estable para cualquier dt.
 * Resultado de cada elemento: V = V(a) − V(b) (caída de potencial de a a b), I = corriente de a a b
 * por dentro del elemento, P = V·I (positiva si consume energía; en una pila que entrega energía, negativa).
 * ============================================================================
 */

export const CIRCUIT_TYPES = ["wire", "battery", "resistor", "bulb", "switch", "ammeter", "voltmeter", "diode", "led", "capacitor", "ohmmeter", "psu", "fuse"];
const SOLVER_TYPES = CIRCUIT_TYPES.concat(["norton"]);

/** Caída en directa de cada color de LED (V) */
export const LED_VF = { red: 1.8, yellow: 2.0, green: 2.2, blue: 3.0 };
export const LED_COLORS = { red: "#e53935", yellow: "#fdd835", green: "#43a047", blue: "#1e88e5" };
const R_ON = 1e-3; // diodo encendido (ideal a efectos prácticos)
const G_OFF = 1e-10; // diodo apagado, condensador en régimen estacionario, óhmetro
export const OHM_OPEN = 1e8; // Ω: por encima el óhmetro marca «circuito abierto»
export const R_VOLTMETER_REAL = 1e7; // Ω: voltímetro real (10 MΩ, como un multímetro digital)
export const R_AMMETER_REAL = 0.1; // Ω: amperímetro real (resistencia de su derivación)
export const R_FUSE = 0.05; // Ω: fusible sano

/** Caída en directa de un diodo o LED */
export function forwardVoltage(e) {
  if (e.type === "led") return LED_VF[e.color] || LED_VF.red;
  return Math.max(0, Math.min(5, isFinite(+e.Vf) ? +e.Vf : 0.7));
}

/** Valor real de una resistencia: en modo realista, el nominal desviado dentro de su tolerancia */
export function actualR(e, real) {
  const R = Math.max(1e-6, +e.R || 0);
  if (!real || e.type !== "resistor") return R;
  const tol = isFinite(+e.tol) ? +e.tol : 0.05;
  const dev = isFinite(+e.dev) ? Math.max(-1, Math.min(1, +e.dev)) : 0;
  return R * (1 + tol * dev);
}

/**
 * Fem y resistencia interna de una pila según su carga (modo realista): la fem baja poco hasta el
 * 10 % de carga y después cae; la resistencia interna crece al agotarse.
 */
export function batteryState(e, real) {
  const emf = +e.emf || 0, r = Math.max(0, +e.r || 0);
  if (!real || e.soc === undefined) return { emf, r };
  const soc = Math.max(0, Math.min(1, +e.soc));
  const k = soc > 0.1 ? 0.9 + 0.1 * (soc - 0.1) / 0.9 : 0.9 * soc / 0.1;
  return { emf: emf * k, r: r + (soc < 0.2 ? (0.2 - soc) * 10 : 0) };
}

/** ¿Está fundido? (los fusibles siempre; el resto sólo en modo realista) */
const isBlown = (e, real) => !!e.blown && (e.type === "fuse" || real);

const R_WIRE = 1e-6; // cables, interruptores cerrados y amperímetros (ideales a efectos prácticos)
const R_VOLTMETER = 1e9; // voltímetro ideal (no perturba el circuito)
const G_MIN = 1e-12; // conductancia mínima a tierra: evita sistemas singulares con partes sueltas
export const SHORT_CURRENT = 20; // A: por encima se avisa de cortocircuito

const key = (p) => `${p.x},${p.y}`;

/** Resistencia que el elemento presenta entre a y b (Infinity = no conduce; null = no es resistivo) */
function resistanceOf(e, real) {
  switch (e.type) {
    case "wire":
      return R_WIRE;
    case "ammeter":
      return real ? R_AMMETER_REAL : R_WIRE;
    case "switch":
      return e.closed ? R_WIRE : Infinity;
    case "fuse":
      return isBlown(e, real) ? Infinity : R_FUSE;
    case "resistor":
    case "bulb":
      return isBlown(e, real) ? Infinity : actualR(e, real);
    case "voltmeter":
      return real ? R_VOLTMETER_REAL : R_VOLTMETER;
    default:
      return null;
  }
}

/**
 * Elementos que son «conductancia g con una fuente E en serie»: I(a→b) = g·(V(a) − V(b) − E).
 * Devuelve { g, E } o null (resistivo o fuente).
 */
function nortonOf(e, st, dt, real) {
  switch (e.type) {
    case "diode":
    case "led":
      if (isBlown(e, real)) return { g: G_OFF, E: 0 };
      return st.get(e.id) ? { g: 1 / R_ON, E: forwardVoltage(e) } : { g: G_OFF, E: 0 };
    case "capacitor": {
      const C = Math.max(1e-9, +e.C || 0);
      return dt > 0 ? { g: C / dt, E: +e._vC || 0 } : { g: G_OFF, E: 0 };
    }
    case "ohmmeter":
      return { g: G_OFF, E: 0 };
    case "norton":
      return { g: Math.max(1e-15, +e.g || 0), E: +e.E || 0 };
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
 * Resuelve el circuito.
 * opts: { dt (s, integra condensadores), diodeOn (estados anteriores), real (modo realista), noOhm }
 * Devuelve { ok, nodeOf: Map(clave del punto → índice de nodo), V: potenciales, results: Map(id → {V, I, P, …}),
 *            short: bool (algún elemento con corriente de cortocircuito), diodeOn: Map }
 */
export function solveCircuit(elements, opts = {}) {
  const els = (elements || []).filter((e) => e && SOLVER_TYPES.includes(e.type) && e.a && e.b && key(e.a) !== key(e.b));
  const dt = +opts.dt > 0 ? +opts.dt : 0;
  const real = !!opts.real;
  // Estado de diodos (encendido) y fuentes de laboratorio (true = limitando corriente, CC): el de la
  // solución anterior o, si no, apagado / CV; se corrige hasta que todo encaje
  const diodes = els.filter((e) => (e.type === "diode" || e.type === "led") && !isBlown(e, real));
  const psus = els.filter((e) => e.type === "psu");
  const st = new Map(diodes.concat(psus).map((e) => [e.id, !!(opts.diodeOn && opts.diodeOn.get(e.id))]));
  let sol = null;
  for (let it = 0; it < 40; it++) {
    sol = solveLinearCircuit(els, st, dt, real);
    if (!sol.ok || (!diodes.length && !psus.length)) break;
    let changed = false;
    for (const d of diodes) {
      const r = sol.results.get(d.id);
      const on = st.get(d.id);
      if (on && r.I < -1e-9) { st.set(d.id, false); changed = true; }
      else if (!on && r.V > forwardVoltage(d) + 1e-9) { st.set(d.id, true); changed = true; }
    }
    for (const p of psus) {
      const r = sol.results.get(p.id);
      const cc = st.get(p.id);
      const lim = psuLimits(p);
      if (!cc && r.I > lim.Ilim * (1 + 1e-9)) { st.set(p.id, true); changed = true; }
      else if (cc && -r.V > lim.Vset * (1 + 1e-9)) { st.set(p.id, false); changed = true; }
    }
    if (!changed) break;
  }
  sol.diodeOn = st;
  // Óhmetros: con las pilas apagadas (ε = 0, queda su r), las fuentes desconectadas y los condensadores
  // en régimen estacionario, se aplica 1 V entre los bornes (+ en a, como la punta roja) y R = 1 V / I
  if (!opts.noOhm) {
    for (const om of els.filter((e) => e.type === "ohmmeter")) {
      const test = els.filter((e) => e.type !== "ohmmeter" && e.type !== "psu" && e.type !== "norton").map((e) => (e.type === "battery" ? { ...e, emf: 0, soc: undefined } : e));
      test.push({ id: "__ohm", type: "battery", a: om.b, b: om.a, emf: 1, r: 0 });
      const t = solveCircuit(test, { noOhm: true, real });
      const I = t.ok && t.results.get("__ohm") ? t.results.get("__ohm").I : 0;
      const R = I > 1e-12 ? 1 / I : Infinity;
      const r = sol.results.get(om.id);
      if (r) r.R = R > OHM_OPEN ? Infinity : R < 1e-4 ? 0 : R;
    }
  }
  return sol;
}

/** Ajustes de una fuente de laboratorio */
export function psuLimits(e) {
  return { Vset: Math.max(0, Math.min(60, +e.Vset || 0)), Ilim: Math.max(1e-4, Math.min(20, isFinite(+e.Ilim) ? +e.Ilim : 1)) };
}

function solveLinearCircuit(els, st, dt, real) {
  // Nodos: un índice por cada punto de la cuadrícula donde hay algún borne
  const nodeOf = new Map();
  const nodeIdx = (p) => {
    const k = key(p);
    if (!nodeOf.has(k)) nodeOf.set(k, nodeOf.size);
    return nodeOf.get(k);
  };
  for (const e of els) { nodeIdx(e.a); nodeIdx(e.b); }
  const N = nodeOf.size;
  // Fuentes de voltaje (incógnita extra = su corriente): pilas y fuentes de laboratorio en modo CV
  const sources = els.filter((e) => e.type === "battery" || (e.type === "psu" && !st.get(e.id)));
  const M = N + sources.length;
  const results = new Map();
  if (N === 0) return { ok: true, nodeOf, V: [], results, short: false };

  // Partes del circuito sin conexión entre sí (p. ej. dos circuitos en la misma hoja): cada una tiene su
  // propia tierra (V = 0), el borne − de su primera fuente o, si no tiene, cualquiera de sus nodos
  const parent = Array.from({ length: N }, (_, i) => i);
  const find = (i) => (parent[i] === i ? i : (parent[i] = find(parent[i])));
  for (const e of els) {
    const R = resistanceOf(e, real);
    if (R !== null && !isFinite(R)) continue; // interruptor abierto o fundido: no une
    parent[find(nodeIdx(e.a))] = find(nodeIdx(e.b));
  }
  const groundOf = new Map();
  for (const e of els.filter((x) => x.type === "battery" || x.type === "psu")) { const r = find(nodeIdx(e.a)); if (!groundOf.has(r)) groundOf.set(r, nodeIdx(e.a)); }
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
    const R = resistanceOf(e, real);
    if (R !== null) {
      if (isFinite(R)) stampG(nodeIdx(e.a), nodeIdx(e.b), 1 / R);
      continue;
    }
    if (e.type === "psu" && st.get(e.id)) {
      // CC: fuente de corriente Ilim que sale por el borne + (b) y vuelve por el − (a)
      const I = psuLimits(e).Ilim;
      z[nodeIdx(e.b)] += I;
      z[nodeIdx(e.a)] -= I;
      continue;
    }
    const n = nortonOf(e, st, dt, real);
    if (!n) continue;
    const a = nodeIdx(e.a), b = nodeIdx(e.b);
    stampG(a, b, n.g);
    // La parte −g·E de la corriente que sale de a pasa al otro lado como inyección
    z[a] += n.g * n.E;
    z[b] -= n.g * n.E;
  }
  // Fuentes de voltaje: V(b) − V(a) + r·I = ε
  sources.forEach((e, s) => {
    const a = nodeIdx(e.a), b = nodeIdx(e.b), k = N + s;
    const src = e.type === "psu" ? { emf: psuLimits(e).Vset, r: 0 } : batteryState(e, real);
    A[a][k] += 1; // la corriente sale del nodo a (entra en la fuente por el borne −)
    A[b][k] -= 1; // y entra en el nodo b (sale por el borne +)
    A[k][b] += 1;
    A[k][a] -= 1;
    A[k][k] += src.r;
    z[k] = src.emf;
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
    const si = sources.indexOf(e);
    if (si >= 0) I = x[N + si];
    else if (e.type === "psu") I = psuLimits(e).Ilim;
    else {
      const R = resistanceOf(e, real);
      if (R !== null) I = isFinite(R) ? dv / R : 0;
      else {
        const n = nortonOf(e, st, dt, real);
        I = n ? n.g * (dv - n.E) : 0;
        if (e.type === "ohmmeter" || (e.type === "capacitor" && !dt) || ((e.type === "diode" || e.type === "led") && isBlown(e, real))) I = 0; // no conducen (salvo fugas despreciables)
      }
    }
    if (e.type !== "voltmeter" && Math.abs(I) > SHORT_CURRENT) short = true;
    const r = { V: dv, I, P: dv * I };
    if (e.type === "capacitor") r.Q = (+e.C || 0) * dv;
    if (e.type === "diode" || e.type === "led") r.on = !!st.get(e.id) && !isBlown(e, real);
    if (e.type === "psu") r.mode = st.get(e.id) ? "CC" : "CV";
    results.set(e.id, r);
  }
  return { ok: true, nodeOf, V, results, short };
}

/**
 * Parte los cables en los puntos de la cuadrícula donde otro elemento tiene un borne a mitad de cable,
 * para que queden conectados (como al soldar una derivación). Un cruce de cables sin borne común no
 * se une (convenio de los esquemas: sin punto no hay conexión).
 * keep(e) = true: ese cable no se parte (un puente de la protoboard sólo conecta por sus puntas).
 * Devuelve { elements, changed }; los tramos nuevos reciben id con newId().
 */
export function splitWiresAtTerminals(elements, newId, keep = null) {
  const pts = new Set();
  for (const e of elements) { pts.add(key(e.a)); pts.add(key(e.b)); }
  const gcd = (p, q) => (q ? gcd(q, p % q) : p);
  const out = [];
  let changed = false;
  for (const e of elements) {
    const dx = e.b.x - e.a.x, dy = e.b.y - e.a.y;
    const n = gcd(Math.abs(dx), Math.abs(dy));
    if (e.type !== "wire" || n <= 1 || (keep && keep(e))) { out.push(e); continue; }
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
