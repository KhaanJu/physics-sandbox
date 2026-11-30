/**
 * ============================================================================
 * lab_physics.js — Interacciones físicas del Laboratorio
 *  - Ley de Coulomb entre cargas puntuales           F = k·q₁·q₂ / r²
 *  - Gravitación universal con un astro central      F = G·M·m / r²
 *  - Empuje de Arquímedes y arrastre cuadrático      E = ρ·V·g,  F_d = ½ρ·C_d·A·v²
 *  - Choques entre masas con coeficiente de restitución e (conservan el momento lineal)
 *  - Energías potenciales asociadas y desglose de fuerzas (diagrama de cuerpo libre)
 * Convenciones: posiciones en px, fuerzas internas del motor en "N·ppm" (kg·px/s²).
 * ============================================================================
 */

import { Vector2D } from "./vector.js";
import { K_COULOMB, G_NEWTON, FluidTank } from "./lab_entities.js";

const MICRO = 1e-6;

function isChargedNode(n) {
  return (n.type === "body" || n.type === "charge") && n.charge && Math.abs(n.charge) > 0;
}

/** Distancia efectiva (m) acotada al contacto de las superficies para evitar la singularidad r → 0 */
function effectiveDistance(a, b, ppm) {
  const d = a.position.dist(b.position);
  const rMin = ((a.radius || 10) + (b.radius || 10)) / ppm;
  return Math.max(d / ppm, rMin);
}

/**
 * Aplica las fuerzas de campo (eléctrico, gravitatorio central) y del fluido.
 * Devuelve la potencia disipada por el arrastre (W) para el balance energético.
 */
export function applyLabForces(engine) {
  const ppm = engine.pixelsPerMeter;
  const nodes = engine.nodes;
  let dissPower = 0;

  // 1. Ley de Coulomb (pares de cargas, 3ª ley de Newton: fuerzas iguales y opuestas)
  const charged = nodes.filter(isChargedNode);
  for (let i = 0; i < charged.length; i++) {
    for (let j = i + 1; j < charged.length; j++) {
      const a = charged[i];
      const b = charged[j];
      if (a.isStatic && b.isStatic) continue;
      const delta = Vector2D.sub(b.position, a.position);
      const dPx = delta.mag();
      if (dPx < 1e-6) continue;
      const n = Vector2D.mult(delta, 1 / dPx);
      const r = effectiveDistance(a, b, ppm);
      const fN = (K_COULOMB * a.charge * MICRO * b.charge * MICRO) / (r * r); // + repulsión
      const fSim = fN * ppm;
      b.applyForce(Vector2D.mult(n, fSim));
      a.applyForce(Vector2D.mult(n, -fSim));
    }
  }

  // 2. Gravitación newtoniana hacia cada astro central
  const attractors = nodes.filter((n) => n.type === "attractor");
  if (attractors.length > 0) {
    for (const node of nodes) {
      if (node.isStatic || node.type === "slider") continue;
      for (const at of attractors) {
        const delta = Vector2D.sub(at.position, node.position);
        const dPx = delta.mag();
        if (dPx < 1e-6) continue;
        const n = Vector2D.mult(delta, 1 / dPx);
        const r = effectiveDistance(node, at, ppm);
        const fN = (at.mu * node.mass) / (r * r);
        node.applyForce(Vector2D.mult(n, fN * ppm));
      }
    }
  }

  // 3. Fluidos: empuje hidrostático y arrastre
  const tanks = engine.instruments.filter((i) => i.type === "fluid");
  if (tanks.length > 0) {
    const g = engine.gravityVal;
    const subDt = engine._subDt || 1 / 960;
    for (const node of nodes) {
      if (node.isStatic || node.isDragging || node.type !== "body") continue;
      const R = (node.radius || 20) / ppm;
      for (const tank of tanks) {
        const h = tank.depthOf(node, ppm);
        if (h <= 0) continue;
        const vSub = FluidTank.capVolume(h, R);
        const vTot = (4 / 3) * Math.PI * R * R * R;
        // Empuje: E = ρ_f · V_sumergido · g (vertical hacia arriba)
        const buoyN = tank.density * vSub * g;
        node.applyForce(new Vector2D(0, -buoyN * ppm));

        // Arrastre cuadrático proporcional a la fracción sumergida
        const vx = node.velocity.x / ppm;
        const vy = node.velocity.y / ppm;
        const speed = Math.hypot(vx, vy);
        if (speed > 1e-5) {
          const frac = vSub / vTot;
          const area = Math.PI * R * R * frac;
          let fD = 0.5 * tank.density * tank.dragCoeff * area * speed * speed;
          // El arrastre puede frenar pero nunca invertir el movimiento en un paso de integración
          const fMax = (node.mass * speed) / subDt;
          if (fD > fMax) fD = fMax;
          node.applyForce(new Vector2D((-vx / speed) * fD * ppm, (-vy / speed) * fD * ppm));
          dissPower += fD * speed;
        }
        break;
      }
    }
  }

  // 4. Campos eléctricos uniformes (placas paralelas): F = q·E. Se registra su potencia como trabajo externo
  let extPower = 0;
  const eRegions = engine.instruments.filter((i) => i.type === "efield");
  if (eRegions.length > 0) {
    for (const node of nodes) {
      if (node.type !== "body" || node.isStatic || node.isDragging || !node.charge) continue;
      for (const reg of eRegions) {
        if (!reg.contains(node.position)) continue;
        const fN = node.charge * MICRO * reg.magnitude;
        const fx = reg.dir.x * fN;
        const fy = reg.dir.y * fN;
        node.applyForce(new Vector2D(fx * ppm, fy * ppm));
        extPower += (fx * node.velocity.x + fy * node.velocity.y) / ppm;
      }
    }
  }
  engine._extPower = extPower;

  return dissPower;
}

/**
 * Fuerza de Lorentz magnética F = q·v × B aplicada como rotación exacta de la velocidad
 * (método de Boris): conserva |v| y la energía cinética, como corresponde a una fuerza que no realiza trabajo.
 * En ejes de pantalla (y hacia abajo) la velocidad gira con Ω = q·B_z/m.
 */
export function applyMagneticRotation(engine, dt) {
  const bRegions = engine.instruments.filter((i) => i.type === "bfield");
  if (bRegions.length === 0) return;
  for (const node of engine.nodes) {
    if (node.type !== "body" || node.isStatic || node.isDragging || !node.charge) continue;
    let bz = 0;
    for (const reg of bRegions) if (reg.contains(node.position)) bz += reg.bz;
    if (bz === 0) continue;
    const phi = ((node.charge * MICRO * bz) / node.mass) * dt;
    const c = Math.cos(phi);
    const sn = Math.sin(phi);
    const vx = node.velocity.x;
    const vy = node.velocity.y;
    node.velocity.x = vx * c - vy * sn;
    node.velocity.y = vx * sn + vy * c;
  }
}

/** Campo magnético total B_z (T) en un punto */
export function magneticFieldAt(engine, point) {
  let bz = 0;
  for (const reg of engine.instruments) if (reg.type === "bfield" && reg.contains(point)) bz += reg.bz;
  return bz;
}

/**
 * Energías potenciales adicionales del laboratorio (J)
 */
export function computeLabPotentials(engine) {
  const ppm = engine.pixelsPerMeter;
  const nodes = engine.nodes;
  let electric = 0;
  let orbital = 0;
  let buoyancy = 0;

  const charged = nodes.filter(isChargedNode);
  for (let i = 0; i < charged.length; i++) {
    for (let j = i + 1; j < charged.length; j++) {
      const a = charged[i];
      const b = charged[j];
      if (a.isStatic && b.isStatic) continue;
      const r = effectiveDistance(a, b, ppm);
      electric += (K_COULOMB * a.charge * MICRO * b.charge * MICRO) / r;
    }
  }

  const attractors = nodes.filter((n) => n.type === "attractor");
  for (const at of attractors) {
    for (const node of nodes) {
      if (node.isStatic || node.type === "slider") continue;
      const r = effectiveDistance(node, at, ppm);
      orbital += (-at.mu * node.mass) / r;
    }
  }

  const tanks = engine.instruments.filter((i) => i.type === "fluid");
  if (tanks.length > 0) {
    for (const node of nodes) {
      if (node.isStatic || node.type !== "body") continue;
      const R = (node.radius || 20) / ppm;
      for (const tank of tanks) {
        const h = tank.depthOf(node, ppm);
        if (h <= 0) continue;
        buoyancy += FluidTank.buoyancyPotential(h, R, tank.density, engine.gravityVal);
        break;
      }
    }
  }

  return { electric, orbital, buoyancy };
}

/**
 * Choques entre masas (impulso con restitución e), con astros y cargas fijas (superficies rígidas)
 * y con las paredes de los tanques. Devuelve la energía cinética disipada (J).
 */
export function resolveLabCollisions(engine) {
  const ppm = engine.pixelsPerMeter;
  const e = engine.restitution;
  let lost = 0;
  const nodes = engine.nodes;

  const kinetic = (n) => (n.isStatic || n.isDragging ? 0 : 0.5 * n.mass * n.velocity.magSq() / (ppm * ppm));

  const collidePair = (a, b) => {
    const delta = Vector2D.sub(b.position, a.position);
    const dist = delta.mag();
    const minD = (a.radius || 20) + (b.radius || 20);
    if (dist >= minD || dist < 1e-6) return;
    const wa = a.isStatic || a.isDragging ? 0 : a.invMass;
    const wb = b.isStatic || b.isDragging ? 0 : b.invMass;
    const wSum = wa + wb;
    if (wSum === 0) return;
    const n = Vector2D.mult(delta, 1 / dist);
    // Corrección de penetración suave (con tolerancia) para no inyectar energía en contactos persistentes
    const slop = 0.3;
    const overlap = Math.max(0, minD - dist - slop) * 0.6;
    if (overlap > 0) {
      if (wa > 0) a.position.sub(Vector2D.mult(n, overlap * (wa / wSum)));
      if (wb > 0) b.position.add(Vector2D.mult(n, overlap * (wb / wSum)));
    }

    const vRel = Vector2D.sub(b.velocity, a.velocity).dot(n);
    if (vRel < 0) {
      const before = kinetic(a) + kinetic(b);
      engine._impulseEvent = true; // choque en este sub-paso (las ligaduras pueden absorber energía)
      const J = (-(1 + e) * vRel) / wSum;
      if (wa > 0) a.velocity.sub(Vector2D.mult(n, J * wa));
      if (wb > 0) b.velocity.add(Vector2D.mult(n, J * wb));
      lost += Math.max(0, before - (kinetic(a) + kinetic(b)));
    }
  };

  // Pares conectados por varilla rígida no chocan entre sí (la varilla fija su distancia)
  const rodPairs = new Set();
  for (const c of engine.connectors) {
    if (c.type === "rod") {
      rodPairs.add(c.nodeA.id + "|" + c.nodeB.id);
      rodPairs.add(c.nodeB.id + "|" + c.nodeA.id);
    }
  }

  const bodies = nodes.filter((n) => n.type === "body");
  const solids = nodes.filter((n) => n.type === "attractor" || n.type === "charge");

  if (engine.collisionsEnabled) {
    for (let iter = 0; iter < 2; iter++) {
      for (let i = 0; i < bodies.length; i++) {
        for (let j = i + 1; j < bodies.length; j++) {
          if (rodPairs.has(bodies[i].id + "|" + bodies[j].id)) continue;
          collidePair(bodies[i], bodies[j]);
        }
      }
    }
  }
  for (const s of solids) {
    for (const b of bodies) collidePair(s, b);
  }

  // Paredes laterales de los tanques de fluido (los cuerpos no las atraviesan bajo el borde)
  const tanks = engine.instruments.filter((i) => i.type === "fluid");
  for (const tank of tanks) {
    const rimTop = tank.top - tank.rimHeight;
    for (const b of bodies) {
      if (b.isDragging || b.isStatic) continue;
      const r = b.radius || 20;
      if (b.position.y + r < rimTop) continue;
      const prevX = b.prevPosition ? b.prevPosition.x : b.position.x;
      const wasInside = prevX > tank.x && prevX < tank.x + tank.width;
      const before = kinetic(b);
      if (wasInside) {
        if (b.position.x - r < tank.x) {
          b.position.x = tank.x + r;
          if (b.velocity.x < 0) b.velocity.x = -b.velocity.x * e;
        } else if (b.position.x + r > tank.x + tank.width) {
          b.position.x = tank.x + tank.width - r;
          if (b.velocity.x > 0) b.velocity.x = -b.velocity.x * e;
        }
      } else if (b.position.y > rimTop) {
        if (b.position.x + r > tank.x && b.position.x < tank.x + tank.width / 2) {
          b.position.x = tank.x - r;
          if (b.velocity.x > 0) b.velocity.x = -b.velocity.x * e;
        } else if (b.position.x - r < tank.x + tank.width && b.position.x >= tank.x + tank.width / 2) {
          b.position.x = tank.x + tank.width + r;
          if (b.velocity.x < 0) b.velocity.x = -b.velocity.x * e;
        }
      }
      lost += Math.max(0, before - kinetic(b));
    }
  }

  return lost;
}

/**
 * Desglose de fuerzas sobre un nodo (diagrama de cuerpo libre), en Newtons y ejes de pantalla (y hacia abajo).
 * La fuerza de vínculo (tensión / normal) se obtiene por la 2ª ley de Newton: F_vínculo = m·a − ΣF_aplicadas.
 */
export function computeForceBreakdown(engine, node) {
  if (!node || node.isStatic || node.type !== "body") return { forces: [], net: null };
  const ppm = engine.pixelsPerMeter;
  const forces = [];
  const add = (label, sym, fx, fy) => {
    if (Math.hypot(fx, fy) > 1e-7) forces.push({ label, sym, fx, fy });
  };

  // Peso
  add("Peso", "P", 0, node.mass * engine.gravityVal);

  // Amortiguamiento viscoso global
  if (engine.defaultDamping > 0) {
    add("Rozamiento viscoso", "f_c", -engine.defaultDamping * node.velocity.x / ppm, -engine.defaultDamping * node.velocity.y / ppm);
  }

  // Resortes y amortiguadores conectados
  let springSum = new Vector2D();
  let damperSum = new Vector2D();
  for (const c of engine.connectors) {
    if (c.nodeA !== node && c.nodeB !== node) continue;
    const other = c.nodeA === node ? c.nodeB : c.nodeA;
    if (c.type === "spring") {
      let dir;
      let len;
      if (c.lockY) {
        const dx = node.position.x - other.position.x;
        len = Math.abs(dx);
        dir = new Vector2D(Math.sign(dx) || 1, 0);
      } else if (c.lockX) {
        const dy = node.position.y - other.position.y;
        len = Math.abs(dy);
        dir = new Vector2D(0, Math.sign(dy) || 1);
      } else {
        const d = Vector2D.sub(node.position, other.position);
        len = d.mag();
        if (len < 1e-6) continue;
        dir = Vector2D.mult(d, 1 / len);
      }
      const f = -c.stiffness * (len - c.restLength) / ppm; // + aleja del otro extremo
      springSum.add(Vector2D.mult(dir, f));
    } else if (c.type === "spring2d") {
      // Resorte 2D: fuerzas independientes por eje (en N, ejes de pantalla)
      springSum.add(new Vector2D(-c.kx * (node.position.x - other.position.x) / ppm, -c.ky * (node.position.y - other.position.y) / ppm));
    } else if (c.type === "damper") {
      const d = Vector2D.sub(node.position, other.position);
      const len = d.mag();
      if (len < 1e-6) continue;
      const dir = Vector2D.mult(d, 1 / len);
      const vRel = Vector2D.sub(node.velocity, other.velocity).dot(dir) / ppm;
      damperSum.add(Vector2D.mult(dir, -c.coefficient * vRel));
    }
  }
  add("Fuerza elástica", "F_e", springSum.x, springSum.y);
  add("Amortiguador", "F_c", damperSum.x, damperSum.y);

  // Fuerza eléctrica
  if (isChargedNode(node)) {
    let fe = new Vector2D();
    for (const other of engine.nodes) {
      if (other === node || !isChargedNode(other)) continue;
      const delta = Vector2D.sub(node.position, other.position);
      const dPx = delta.mag();
      if (dPx < 1e-6) continue;
      const r = effectiveDistance(node, other, ppm);
      const fN = (K_COULOMB * node.charge * MICRO * other.charge * MICRO) / (r * r);
      fe.add(Vector2D.mult(delta, fN / dPx));
    }
    add("Fuerza eléctrica", "F_q", fe.x, fe.y);
    // Campo uniforme entre placas y fuerza magnética de Lorentz
    let fu = new Vector2D();
    let fb = new Vector2D();
    for (const reg of engine.instruments) {
      if (!reg.contains || !reg.contains(node.position)) continue;
      if (reg.type === "efield") {
        fu.add(new Vector2D(reg.dir.x * node.charge * MICRO * reg.magnitude, reg.dir.y * node.charge * MICRO * reg.magnitude));
      } else if (reg.type === "bfield") {
        // Pantalla: F = q·B_z·(−v_y, v_x)
        const k = node.charge * MICRO * reg.bz / ppm;
        fb.add(new Vector2D(-k * node.velocity.y, k * node.velocity.x));
      }
    }
    add("Campo uniforme q·E", "qE", fu.x, fu.y);
    add("Fuerza magnética q·v×B", "F_B", fb.x, fb.y);
  }

  // Gravitación central
  let fg = new Vector2D();
  for (const at of engine.nodes) {
    if (at.type !== "attractor") continue;
    const delta = Vector2D.sub(at.position, node.position);
    const dPx = delta.mag();
    if (dPx < 1e-6) continue;
    const r = effectiveDistance(node, at, ppm);
    fg.add(Vector2D.mult(delta, (at.mu * node.mass) / (r * r) / dPx));
  }
  add("Gravitación", "F_g", fg.x, fg.y);

  // Fluido
  for (const tank of engine.instruments) {
    if (tank.type !== "fluid") continue;
    const h = tank.depthOf(node, ppm);
    if (h <= 0) continue;
    const R = (node.radius || 20) / ppm;
    const vSub = FluidTank.capVolume(h, R);
    add("Empuje", "E", 0, -tank.density * vSub * engine.gravityVal);
    const vx = node.velocity.x / ppm;
    const vy = node.velocity.y / ppm;
    const speed = Math.hypot(vx, vy);
    if (speed > 1e-4) {
      const frac = vSub / ((4 / 3) * Math.PI * R * R * R);
      const fD = 0.5 * tank.density * tank.dragCoeff * Math.PI * R * R * frac * speed * speed;
      add("Arrastre", "F_d", (-vx / speed) * fD, (-vy / speed) * fD);
    }
    break;
  }

  // Fuerza de vínculo (tensión, normal, guía) = m·a − ΣF
  let sumX = 0;
  let sumY = 0;
  for (const f of forces) {
    sumX += f.fx;
    sumY += f.fy;
  }
  // Sin una aceleración medida válida (t = 0, recién arrastrado) no se puede deducir la fuerza de vínculo
  if (!node.aMeasValid) return { forces, net: null, pending: true };
  const maX = node.mass * (node.aMeasX || 0) / ppm;
  const maY = node.mass * (node.aMeasY || 0) / ppm;
  const cx = maX - sumX;
  const cy = maY - sumY;
  if (Math.hypot(cx, cy) > Math.max(0.05 * node.mass, 0.02 * node.mass * engine.gravityVal)) {
    add("Vínculo (tensión/normal)", "N/T", cx, cy);
  }

  return { forces, net: { fx: maX, fy: maY }, pending: false };
}

/**
 * Campo eléctrico total (N/C) en un punto del mundo, en ejes de pantalla
 */
/**
 * Fuentes que se representan en los mapas de campo (líneas, equipotenciales, vectores):
 * si hay cargas fijas o placas, se muestra el campo externo que crean (las cargas móviles actúan
 * como cargas de prueba); si sólo hay cargas móviles, todas son fuentes.
 */
export function fieldSourceCharges(engine) {
  const all = engine.nodes.filter(isChargedNode);
  const hasExternal = all.some((n) => n.isStatic) || engine.instruments.some((i) => i.type === "efield");
  return hasExternal ? all.filter((n) => n.isStatic) : all;
}

export function electricFieldAt(engine, point, sources = null) {
  const ppm = engine.pixelsPerMeter;
  let ex = 0;
  let ey = 0;
  for (const n of (sources || engine.nodes)) {
    if (!isChargedNode(n)) continue;
    const dx = point.x - n.position.x;
    const dy = point.y - n.position.y;
    const dPx = Math.hypot(dx, dy);
    if (dPx < (n.radius || 10) + 2) return null;
    const r = dPx / ppm;
    const E = (K_COULOMB * n.charge * MICRO) / (r * r);
    ex += (E * dx) / dPx;
    ey += (E * dy) / dPx;
  }
  for (const reg of engine.instruments) {
    if (reg.type === "efield" && reg.contains(point)) {
      ex += reg.dir.x * reg.magnitude;
      ey += reg.dir.y * reg.magnitude;
    }
  }
  return { ex, ey };
}

/** Potencial eléctrico (V) de las cargas puntuales en un punto: V = Σ k·q / r */
export function potentialAt(engine, point, sources = null) {
  const ppm = engine.pixelsPerMeter;
  let V = 0;
  for (const n of (sources || engine.nodes)) {
    if (!isChargedNode(n)) continue;
    const r = Math.max(Math.hypot(point.x - n.position.x, point.y - n.position.y), (n.radius || 10) * 0.6) / ppm;
    V += (K_COULOMB * n.charge * MICRO) / r;
  }
  return V;
}

/**
 * Líneas de campo eléctrico: se integran (RK2) desde las cargas positivas en la dirección de E y,
 * para el flujo que no termina en ellas, desde las negativas en sentido contrario.
 * El número de líneas por carga es proporcional a |q| (ley de Gauss).
 */
export function computeFieldLines(engine) {
  const charges = fieldSourceCharges(engine);
  if (charges.length === 0) return [];
  const sheet = engine.sheet;
  // Región donde se trazan las líneas: la hoja, o (hoja infinita) un entorno amplio de las cargas
  let box = { x0: 0, y0: 0, x1: sheet.width, y1: sheet.height };
  if (sheet.infinite) {
    const xs = charges.map((c) => c.position.x);
    const ys = charges.map((c) => c.position.y);
    box = { x0: Math.min(...xs) - 1500, y0: Math.min(...ys) - 1500, x1: Math.max(...xs) + 1500, y1: Math.max(...ys) + 1500 };
  }
  const qMax = Math.max(...charges.map((c) => Math.abs(c.charge)));
  // Proporcional a |q| (Gauss); una carga de prueba pequeña frente a las demás no emite líneas propias
  const linesPer = (q) => Math.min(28, Math.round((16 * Math.abs(q)) / qMax));
  const step = 5;
  const lines = [];
  const arrivals = new Map();

  const trace = (start, sign, origin) => {
    const pts = [{ x: start.x, y: start.y }];
    let x = start.x;
    let y = start.y;
    for (let k = 0; k < 900; k++) {
      const E1 = electricFieldAt(engine, { x, y }, charges);
      if (!E1) break;
      const m1 = Math.hypot(E1.ex, E1.ey);
      if (m1 < 1e-9) break;
      const mx = x + (sign * step * 0.5 * E1.ex) / m1;
      const my = y + (sign * step * 0.5 * E1.ey) / m1;
      const E2 = electricFieldAt(engine, { x: mx, y: my }, charges);
      if (!E2) break;
      const m2 = Math.hypot(E2.ex, E2.ey);
      if (m2 < 1e-9) break;
      x += (sign * step * E2.ex) / m2;
      y += (sign * step * E2.ey) / m2;
      pts.push({ x, y });
      if (x < box.x0 || y < box.y0 || x > box.x1 || y > box.y1) break;
      let hit = null;
      for (const c of charges) {
        if (c !== origin && Math.hypot(x - c.position.x, y - c.position.y) < (c.radius || 10) + 3) { hit = c; break; }
      }
      if (hit) {
        pts.push({ x: hit.position.x, y: hit.position.y });
        arrivals.set(hit, (arrivals.get(hit) || 0) + 1);
        break;
      }
    }
    return pts;
  };

  for (const c of charges.filter((c) => c.charge > 0)) {
    const n = linesPer(c.charge);
    const r0 = (c.radius || 10) + 2;
    for (let k = 0; k < n; k++) {
      const a = (2 * Math.PI * (k + 0.5)) / n;
      const start = { x: c.position.x + r0 * Math.cos(a), y: c.position.y + r0 * Math.sin(a) };
      lines.push({ pts: trace(start, 1, c), sign: 1 });
    }
  }
  for (const c of charges.filter((c) => c.charge < 0)) {
    const n = linesPer(c.charge) - (arrivals.get(c) || 0);
    if (n <= 0) continue;
    const r0 = (c.radius || 10) + 2;
    for (let k = 0; k < n; k++) {
      const a = (2 * Math.PI * (k + 0.5)) / n + 0.13;
      const start = { x: c.position.x + r0 * Math.cos(a), y: c.position.y + r0 * Math.sin(a) };
      lines.push({ pts: trace(start, -1, c), sign: -1 });
    }
  }
  return lines;
}

export function sceneHasCharges(engine) {
  return engine.nodes.some(isChargedNode) || engine.instruments.some((i) => i.type === "efield");
}

export function sceneHasPointCharges(engine) {
  return fieldSourceCharges(engine).length > 0;
}
