/**
 * ============================================================================
 * physics_validation.mjs — Banco de pruebas de las leyes físicas del laboratorio
 *
 * Cada prueba construye un montaje con los objetos creables (con los parámetros que
 * usan las herramientas del menú «Agregar»), lo simula sin interfaz y compara lo medido
 * con la predicción teórica de la ley que lo rige, con una tolerancia explícita.
 *
 * Uso:   node tests/physics_validation.mjs
 * ============================================================================
 */

import { PhysicsEngine } from "../js/physics.js";
import { Vector2D } from "../js/vector.js";
import { Body, Anchor, Slider, MotorizedSlider, Spring, Rod, Rope, Pulley } from "../js/entities.js";
import { Damper, Spring2D, PointCharge, Attractor, Launcher, Photogate, Ruler, UniformEField, UniformBField, K_COULOMB, G_NEWTON } from "../js/lab_entities.js";
import { WaveString, RippleTank } from "../js/lab_waves.js";
import { ParallelPlateCapacitor, METER_RANGES, EPS0, DIELECTRICS } from "../js/lab_capacitor.js";

const PPM = 100;
const DT = 1 / 60;
const FLOOR = 880;
const results = [];

function engineWith(opts = {}) {
  const e = new PhysicsEngine();
  e.setGravity(opts.g !== undefined ? opts.g : 9.81, true);
  e.setDamping(opts.c || 0);
  e.restitution = opts.e !== undefined ? opts.e : 0.6;
  e.floorFriction = opts.mu !== undefined ? opts.mu : 0.2;
  e.collisionsEnabled = opts.collisions !== undefined ? opts.collisions : true;
  return e;
}
const run = (e, seconds, each) => {
  const n = Math.round(seconds / DT);
  for (let i = 0; i < n; i++) {
    e.step(DT);
    if (each && each(e, i) === false) break;
  }
};
const v0 = (b, speed, deg) => { b.v0Speed = speed; b.v0Angle = deg; };

/** Registra una comprobación: |medido − teórico| ≤ tol·|teórico| (rel) o ≤ tol (abs) */
function check(group, name, law, theo, meas, tol, mode = "rel") {
  const err = mode === "rel" ? Math.abs(meas - theo) / Math.max(1e-12, Math.abs(theo)) : Math.abs(meas - theo);
  results.push({ group, name, law, theo, meas, err, tol, mode, pass: Number.isFinite(meas) && err <= tol });
}
/**
 * Las comprobaciones contra el suelo sólo tienen sentido en la hoja finita (la infinita no tiene suelo):
 * con hoja infinita se registran como omitidas en lugar de fallar.
 */
function requiresFiniteSheet(e, group, name, law) {
  if (e.hasGround()) return true;
  results.push({ group, name, law, skip: true, pass: true });
  return false;
}
function checkTrue(group, name, law, ok, detail) {
  results.push({ group, name, law, theo: "sí", meas: ok ? "sí" : `no (${detail})`, pass: !!ok, bool: true });
}

/** Periodo medio a partir de cruces ascendentes de una señal por su valor medio */
function periodOf(samples, dt) {
  const mean = samples.reduce((a, b) => a + b, 0) / samples.length;
  const cross = [];
  for (let i = 1; i < samples.length; i++) {
    if (samples[i - 1] < mean && samples[i] >= mean) {
      const f = (mean - samples[i - 1]) / (samples[i] - samples[i - 1]);
      cross.push((i - 1 + f) * dt);
    }
  }
  if (cross.length < 2) return NaN;
  return (cross[cross.length - 1] - cross[0]) / (cross.length - 1);
}

/* ============================== MECÁNICA ============================== */

// 1. Caída libre: y = ½·g·t², independiente de la masa (Galileo)
for (const [m, g] of [[1, 9.81], [8, 9.81], [2, 1.62]]) {
  const e = engineWith({ g });
  const b = new Body({ position: new Vector2D(700, 100), mass: m, radius: 14 });
  e.addNode(b); e.saveSnapshot();
  run(e, 1.0);
  check("Masa libre", `Caída 1 s (m=${m} kg, g=${g})`, "Δy = ½·g·t²", 0.5 * g, (b.position.y - 100) / PPM, 0.002);
}

// 2. Tiro parabólico con v₀ (condición inicial): alcance a la misma altura R = v₀²·sen2θ/g
{
  // Medición directa: integra hasta cruzar y = 700 descendiendo
  const e2 = engineWith();
  const b2 = new Body({ position: new Vector2D(150, 700), mass: 1, radius: 10 });
  v0(b2, 6, 50); e2.addNode(b2); e2.saveSnapshot();
  let px = b2.position.x, py = b2.position.y, R = null;
  run(e2, 3, () => {
    if (R === null && b2.velocity.y > 0 && py < 700 && b2.position.y >= 700) {
      const f = (700 - py) / (b2.position.y - py);
      R = (px + f * (b2.position.x - px) - 150) / PPM;
      return false;
    }
    px = b2.position.x; py = b2.position.y;
  });
  const th = 50 * Math.PI / 180;
  check("Masa libre", "Alcance del tiro (v₀=6 m/s, 50°)", "R = v₀²·sen2θ/g", 36 * Math.sin(2 * th) / 9.81, R, 0.003);
}

// 3. Rozamiento viscoso global: v(t) = v₀·e^(−c·t/m)
{
  const e = engineWith({ g: 0, c: 0.5 });
  const b = new Body({ position: new Vector2D(300, 450), mass: 2, radius: 14 });
  v0(b, 4, 0); e.addNode(b); e.saveSnapshot();
  run(e, 2);
  check("Parámetros globales", "Amortiguamiento c = 0.5 N·s/m (2 s)", "v = v₀·e^(−ct/m)", 4 * Math.exp(-0.5 * 2 / 2), b.velocity.mag() / PPM, 0.01);
}

// 4. Rozamiento cinético con el suelo: distancia de frenado d = v²/(2·μ·g)
{
  const e = engineWith({ mu: 0.3 });
  const b = new Body({ position: new Vector2D(200, FLOOR - 14), mass: 2, radius: 14 });
  v0(b, 4, 0); e.addNode(b); e.saveSnapshot();
  if (requiresFiniteSheet(e, "Parámetros globales", "Frenado en el suelo (μ=0.3, v=4 m/s)", "d = v²/(2μg)")) {
  run(e, 3);
  check("Parámetros globales", "Frenado en el suelo (μ=0.3, v=4 m/s)", "d = v²/(2μg)", 16 / (2 * 0.3 * 9.81), (b.position.x - 200) / PPM, 0.005);
  }
}

// 5. Rebote en el suelo con restitución e: altura tras el rebote h' = e²·h
{
  const e = engineWith({ e: 0.7, mu: 0 });
  const b = new Body({ position: new Vector2D(700, FLOOR - 14 - 300), mass: 1, radius: 14 });
  e.addNode(b); e.saveSnapshot();
  if (requiresFiniteSheet(e, "Parámetros globales", "Rebote con e = 0.7 (h = 3 m)", "h' = e²·h")) {
  let bounced = false, minY = Infinity;
  run(e, 3, () => {
    if (!bounced && b.velocity.y < 0) bounced = true;
    if (bounced) minY = Math.min(minY, b.position.y);
    if (bounced && b.velocity.y > 0) return false;
  });
  check("Parámetros globales", "Rebote con e = 0.7 (h = 3 m)", "h' = e²·h", 0.49 * 3, (FLOOR - 14 - minY) / PPM, 0.02);
  }
}

// 6. Masa en reposo sobre el suelo: no se desplaza (equilibrio P + N = 0)
{
  const e = engineWith();
  const b = new Body({ position: new Vector2D(700, FLOOR - 20), mass: 2, radius: 20 });
  e.addNode(b); e.saveSnapshot();
  if (requiresFiniteSheet(e, "Masa libre", "Reposo sobre el suelo (3 s)", "ΣF = 0 ⇒ v = 0")) {
    run(e, 3);
    check("Masa libre", "Reposo sobre el suelo (3 s)", "ΣF = 0 ⇒ v = 0", 0, b.velocity.mag() / PPM, 1e-3, "abs");
  }
}

// 7. Choques: frontal (e=1 y e=0.5) y oblicuo — conservación del momento lineal
for (const eCoef of [1.0, 0.5, 0.0]) {
  const e = engineWith({ g: 0, e: eCoef });
  const A = new Body({ position: new Vector2D(400, 450), mass: 2, radius: 20 });
  const B = new Body({ position: new Vector2D(700, 450), mass: 3, radius: 20 });
  v0(A, 3, 0); e.addNode(A); e.addNode(B); e.saveSnapshot();
  run(e, 1.5);
  const vA = A.velocity.x / PPM, vB = B.velocity.x / PPM;
  check("Choques", `Momento total (e=${eCoef})`, "Σ m·v = cte", 6, 2 * vA + 3 * vB, 0.002);
  check("Choques", `v'_B frontal (e=${eCoef})`, "v'_B = (1+e)·m_A·v_A/(m_A+m_B)", (1 + eCoef) * 2 * 3 / 5, vB, 0.005);
}
{
  const e = engineWith({ g: 0, e: 1 });
  const A = new Body({ position: new Vector2D(400, 450), mass: 1, radius: 20 });
  const B = new Body({ position: new Vector2D(700, 470), mass: 1, radius: 20 });
  v0(A, 3, 0); e.addNode(A); e.addNode(B); e.saveSnapshot();
  run(e, 1.5);
  const px = (A.velocity.x + B.velocity.x) / PPM, py = -(A.velocity.y + B.velocity.y) / PPM;
  const ke = 0.5 * (A.velocity.magSq() + B.velocity.magSq()) / (PPM * PPM);
  check("Choques", "Oblicuo elástico: p_x", "Σ m·v = cte", 3, px, 0.003);
  check("Choques", "Oblicuo elástico: p_y", "Σ m·v = cte", 0, py, 0.01, "abs");
  check("Choques", "Oblicuo elástico: E_k", "e = 1 ⇒ E_k = cte", 4.5, ke, 0.005);
  const ang = Math.acos((A.velocity.x * B.velocity.x + A.velocity.y * B.velocity.y) / (A.velocity.mag() * B.velocity.mag())) * 180 / Math.PI;
  check("Choques", "Oblicuo elástico, masas iguales: ángulo de salida", "θ_A + θ_B = 90°", 90, ang, 0.01);
}

// 8. Resorte (Hooke): equilibrio vertical Δ = m·g/k y periodo T = 2π√(m/k)
{
  const k = 40, m = 2, L0 = 150;
  const e = engineWith();
  const a = new Anchor({ position: new Vector2D(700, 150) });
  const b = new Body({ position: new Vector2D(700, 150 + L0 + 80), mass: m, radius: 16 });
  const sp = new Spring(a, b, { stiffness: k, restLength: L0 }); sp.setLockX(true);
  e.addNode(a); e.addNode(b); e.addConnector(sp); e.saveSnapshot();
  const ys = []; run(e, 8, () => ys.push(b.position.y));
  check("Resorte", "Periodo vertical (k=40, m=2)", "T = 2π√(m/k)", 2 * Math.PI * Math.sqrt(m / k), periodOf(ys, DT), 0.003);
  // Equilibrio estático: con amortiguamiento la masa se detiene en la posición de equilibrio
  e.setDamping(2); run(e, 25);
  check("Resorte", "Posición de equilibrio", "Δ = m·g/k", m * 9.81 / k, (b.position.y - 150 - L0) / PPM, 0.002);
}
// Resorte horizontal creado con la herramienta (guía en Y, L₀ = 72 % de la distancia)
{
  const k = 35, m = 2;
  const e = engineWith();
  const a = new Anchor({ position: new Vector2D(350, 450), hatchAngle: Math.PI });
  const b = new Body({ position: new Vector2D(650, 450), mass: m, radius: 20 });
  const sp = new Spring(a, b, { stiffness: k, restLength: Math.round(300 * 0.72) }); sp.setLockY(true);
  e.addNode(a); e.addNode(b); e.addConnector(sp); e.saveSnapshot();
  const xs = []; const E0 = e.calculateTelemetry().totalEnergy; let Emax = 0;
  run(e, 8, (en) => { xs.push(b.position.x); Emax = Math.max(Emax, Math.abs(en.calculateTelemetry().totalEnergy - E0)); });
  check("Resorte", "Periodo horizontal (herramienta)", "T = 2π√(m/k)", 2 * Math.PI * Math.sqrt(m / k), periodOf(xs, DT), 0.003);
  check("Resorte", "Conservación de E (horizontal)", "E_k + ½kΔx² = cte", 0, Emax / E0, 0.002, "abs");
}
// Péndulo elástico (resorte libre en 2D): movimiento acoplado, energía conservada
{
  const e = engineWith();
  const a = new Anchor({ position: new Vector2D(700, 150) });
  const b = new Body({ position: new Vector2D(820, 400), mass: 1.5, radius: 14 });
  e.addNode(a); e.addNode(b); e.addConnector(new Spring(a, b, { stiffness: 30, restLength: 200 })); e.saveSnapshot();
  const E0 = e.calculateTelemetry().totalEnergy; let dE = 0;
  run(e, 10, (en) => { dE = Math.max(dE, Math.abs(en.calculateTelemetry().totalEnergy - E0)); });
  check("Resorte", "Péndulo elástico 2D: energía (10 s)", "E_k + E_g + ½kΔx² = cte", 0, dE / Math.abs(E0), 0.002, "abs");
}
// Dos masas libres unidas por un resorte: T = 2π√(μ/k) con masa reducida; el CM no acelera
{
  const k = 30, m1 = 1, m2 = 3, mu = m1 * m2 / (m1 + m2);
  const e = engineWith({ g: 0, collisions: false });
  const A = new Body({ position: new Vector2D(500, 450), mass: m1, radius: 12 });
  const B = new Body({ position: new Vector2D(800, 450), mass: m2, radius: 12 });
  const sp = new Spring(A, B, { stiffness: k, restLength: 220 });
  e.addNode(A); e.addNode(B); e.addConnector(sp); e.saveSnapshot();
  const cm0 = (m1 * 500 + m2 * 800) / 4;
  const d = []; run(e, 8, () => d.push(B.position.x - A.position.x));
  check("Resorte", "Dos masas: periodo con masa reducida", "T = 2π√(μ/k)", 2 * Math.PI * Math.sqrt(mu / k), periodOf(d, DT), 0.003);
  check("Resorte", "Dos masas: centro de masas fijo", "ΣF_ext = 0 ⇒ a_CM = 0", 0, Math.abs((m1 * A.position.x + m2 * B.position.x) / 4 - cm0) / PPM, 1e-3, "abs");
}

// 9. Amortiguador: masa unida sólo a un amortiguador (g = 0): v = v₀·e^(−c·t/m), recorrido total v₀·m/c
{
  const c = 2, m = 1;
  const e = engineWith({ g: 0 });
  const a = new Anchor({ position: new Vector2D(300, 450) });
  const b = new Body({ position: new Vector2D(500, 450), mass: m, radius: 14 });
  v0(b, 3, 0);
  e.addNode(a); e.addNode(b); e.addConnector(new Damper(a, b, { coefficient: c })); e.saveSnapshot();
  run(e, 1);
  check("Amortiguador", "Decaimiento de v (c=2, m=1, 1 s)", "v = v₀·e^(−ct/m)", 3 * Math.exp(-2), b.velocity.mag() / PPM, 0.01);
  run(e, 5);
  check("Amortiguador", "Recorrido total", "Δx = v₀·m/c", 3 * m / c, (b.position.x - 500) / PPM, 0.01);
  const tel = e.calculateTelemetry();
  check("Amortiguador", "Energía disipada = E_k inicial", "W_c = ½m·v₀²", 4.5, tel.dissipatedEnergy, 0.01);
}

// 10. Varilla: péndulo de varilla (amplitud pequeña), longitud constante, energía
{
  const L = 200, th = 8 * Math.PI / 180;
  const e = engineWith();
  const a = new Anchor({ position: new Vector2D(700, 150) });
  const b = new Body({ position: new Vector2D(700 + L * Math.sin(th), 150 + L * Math.cos(th)), mass: 2, radius: 16 });
  e.addNode(a); e.addNode(b); e.addConnector(new Rod(a, b, { length: L })); e.saveSnapshot();
  const xs = []; let maxErr = 0; const E0 = e.calculateTelemetry().totalEnergy; let dE = 0;
  run(e, 10, (en) => { xs.push(b.position.x); maxErr = Math.max(maxErr, Math.abs(b.position.dist(a.position) - L)); dE = Math.max(dE, Math.abs(en.calculateTelemetry().totalEnergy - E0)); });
  const T0 = 2 * Math.PI * Math.sqrt(2 / 9.81);
  check("Varilla", "Periodo del péndulo (8°)", "T = 2π√(L/g)·(1+θ₀²/16)", T0 * (1 + th * th / 16), periodOf(xs, DT), 0.003);
  check("Varilla", "Longitud constante", "|r_B − r_A| = L", 0, maxErr / PPM, 1e-4, "abs");
  check("Varilla", "Conservación de E (10 s)", "E = cte", 0, dE / Math.max(1e-9, Math.abs(E0)), 0.002, "abs");
}

// 11. Cuerda: no empuja (inextensible sólo a tracción) y tensión del péndulo
{
  const e = engineWith({ g: 0 });
  const a = new Anchor({ position: new Vector2D(300, 450) });
  const b = new Body({ position: new Vector2D(600, 450), mass: 1, radius: 14 });
  v0(b, 1, 180);
  e.addNode(a); e.addNode(b); e.addConnector(new Rope(a, b, { length: 300 })); e.saveSnapshot();
  run(e, 1);
  check("Cuerda", "Cuerda floja no ejerce fuerza", "T = 0 si |r| < L", 1, b.velocity.mag() / PPM, 1e-3);
}
{
  const L = 250, th = 30 * Math.PI / 180, m = 2;
  const e = engineWith();
  const a = new Anchor({ position: new Vector2D(700, 150) });
  const b = new Body({ position: new Vector2D(700 + L * Math.sin(th), 150 + L * Math.cos(th)), mass: m, radius: 16 });
  const r = new Rope(a, b, { length: L });
  e.addNode(a); e.addNode(b); e.addConnector(r); e.saveSnapshot();
  let Tbottom = null, lastDx = b.position.x - 700;
  run(e, 2, () => { const dx = b.position.x - 700; if (Tbottom === null && Math.sign(dx) !== Math.sign(lastDx)) Tbottom = r.tension; lastDx = dx; });
  check("Cuerda", "Tensión en el punto más bajo (30°)", "T = m·g·(3 − 2cosθ₀)", m * 9.81 * (3 - 2 * Math.cos(th)), Tbottom, 0.005);
}
// Péndulo de cuerda de gran amplitud (70°): integración simpléctica, energía conservada
{
  const L = 260, th = 70 * Math.PI / 180;
  const e = engineWith();
  const a = new Anchor({ position: new Vector2D(700, 180) });
  const b = new Body({ position: new Vector2D(700 + L * Math.sin(th), 180 + L * Math.cos(th)), mass: 1, radius: 18 });
  e.addNode(a); e.addNode(b); e.addConnector(new Rope(a, b, { length: L }));
  e.referenceFrame.setPotentialZeroY(180 + L); e.saveSnapshot();
  const E0 = e.calculateTelemetry().totalEnergy; let dE = 0;
  run(e, 10, (en) => { dE = Math.max(dE, Math.abs(en.calculateTelemetry().totalEnergy - E0)); });
  check("Cuerda", "Péndulo de cuerda 70°: energía (10 s)", "E = cte", 0, dE / E0, 0.002, "abs");
}
// Cuerda por dos poleas fijas (reenvío): equivale a Atwood
{
  const e = engineWith();
  const p1 = new Pulley({ position: new Vector2D(600, 200), isStatic: true, radius: 24 });
  const p2 = new Pulley({ position: new Vector2D(800, 200), isStatic: true, radius: 24 });
  const m1 = new Body({ position: new Vector2D(576, 450), mass: 2, radius: 16 });
  const m2 = new Body({ position: new Vector2D(824, 400), mass: 3, radius: 16 });
  const rope = new Rope([m1, p1, p2, m2]);
  [p1, p2, m1, m2].forEach((n) => e.addNode(n)); e.addConnector(rope); e.saveSnapshot();
  let v1 = null; run(e, 1.0, (en, i) => { if (i === 5) v1 = m2.velocity.y; });
  const a = (m2.velocity.y - v1) / (1.0 - 6 * DT) / PPM;
  check("Poleas", "Cuerda por 2 poleas fijas: aceleración", "a = (m₂−m₁)g/(m₁+m₂)", 9.81 / 5, a, 0.01);
  check("Poleas", "Cuerda por 2 poleas fijas: tensión", "T = 2m₁m₂g/(m₁+m₂)", 2 * 6 * 9.81 / 5, rope.tension, 0.01);
}

// 12. Riel: plano inclinado, rozamiento estático, rebote en los topes, resorte horizontal
{
  const e = engineWith();
  const s = new Slider({ railCenter: new Vector2D(640, 470), railLength: 700, railAngle: 10 * Math.PI / 180, mass: 2, railFriction: 0.3 });
  s.s = 0; s.updatePositionFromS(); e.addNode(s); e.saveSnapshot();
  run(e, 2);
  check("Riel", "Reposo con tanθ < μ (10°, μ=0.3)", "|F_∥| ≤ μ·N ⇒ reposo", 0, Math.abs(s.s) / PPM, 1e-4, "abs");
}
{
  const e = engineWith();
  const s = new Slider({ railCenter: new Vector2D(640, 470), railLength: 600, railAngle: 0, mass: 2, railFriction: 0, restitution: 0.5 });
  s.s = 0; s.sVel = 200; s.updatePositionFromS(); e.addNode(s);
  run(e, 2);
  check("Riel", "Rebote en el tope (e=0.5)", "v' = −e·v", -1.0, s.sVel / PPM, 0.005);
}
{
  const k = 25, M = 4;
  const e = engineWith();
  const a = new Anchor({ position: new Vector2D(300, 470) });
  const s = new Slider({ railCenter: new Vector2D(640, 470), railLength: 600, railAngle: 0, mass: M, railFriction: 0 });
  s.s = 60; s.updatePositionFromS();
  e.addNode(a); e.addNode(s); e.addConnector(new Spring(a, s, { stiffness: k, restLength: 340 })); e.saveSnapshot();
  const ss = []; run(e, 8, () => ss.push(s.s));
  check("Riel", "Carro + resorte: periodo", "T = 2π√(M/k)", 2 * Math.PI * Math.sqrt(M / k), periodOf(ss, DT), 0.003);
}
{
  const e = engineWith();
  const s = new MotorizedSlider({ railCenter: new Vector2D(700, 300), railLength: 460, mass: 8, motorSpeed: 1.5, motorAmplitude: 0.9 });
  e.addNode(s); e.saveSnapshot();
  let vmax = 0, smax = 0; run(e, 4, () => { vmax = Math.max(vmax, Math.abs(s.sVel)); smax = Math.max(smax, Math.abs(s.s)); });
  check("Riel motorizado", "Rapidez máxima = la del motor", "s = A·sen(ωt), v_máx = A·ω", 1.5, vmax / PPM, 0.003);
  check("Riel motorizado", "Amplitud = fracción de la carrera", "A = 0.9·s_máx", 0.9 * s.sMax, smax, 0.003);
}

// 13. Polea móvil: ventaja mecánica 2:1 en equilibrio (m = M/2 ⇒ reposo)
{
  const e = engineWith();
  const cx = 640, cy = 150, R = 30, R2 = 24;
  const ceil = new Anchor({ position: new Vector2D(cx - R, cy) });
  const pm = new Pulley({ position: new Vector2D(cx, cy + 260), isStatic: false, mass: 0.5, radius: R });
  const load = new Body({ position: new Vector2D(cx, cy + 400), mass: 3.5, radius: 22 });
  const fixed = new Pulley({ position: new Vector2D(cx + R + R2, cy), isStatic: true, radius: R2 });
  const eff = new Body({ position: new Vector2D(cx + R + 2 * R2, cy + 330), mass: 2.0, radius: 16 });
  [ceil, fixed, pm, load, eff].forEach((n) => e.addNode(n));
  e.addConnector(new Rod(pm, load, { length: 140 })); e.addConnector(new Rope([ceil, pm, fixed, eff])); e.saveSnapshot();
  const y0 = load.position.y; run(e, 2);
  check("Poleas", "Polea móvil en equilibrio (m = M/2)", "2T = M·g, T = m·g", 0, Math.abs(load.position.y - y0) / PPM, 2e-3, "abs");
}

// Péndulo de Newton (choques elásticos sucesivos + cuerdas): conservación de la energía
{
  const e = engineWith({ e: 1.0 });
  const n = 5, r = 18, gap = 1, L = 260, top = 180, x0 = 700 - (n - 1) * (r + gap / 2);
  for (let i = 0; i < n; i++) {
    const ax = x0 + i * (2 * r + gap);
    const an = new Anchor({ position: new Vector2D(ax, top) });
    const th = i === 0 ? -40 * Math.PI / 180 : 0;
    const b = new Body({ position: new Vector2D(ax + L * Math.sin(th), top + L * Math.cos(th)), mass: 1, radius: r });
    e.addNode(an); e.addNode(b); e.addConnector(new Rope(an, b, { length: L }));
  }
  e.referenceFrame.setPotentialZeroY(top + L); // E_p = 0 en el reposo: se compara con la energía de oscilación
  e.saveSnapshot();
  const E0 = e.calculateTelemetry().totalEnergy; let dE = 0;
  run(e, 10, (en) => { dE = Math.max(dE, Math.abs(en.calculateTelemetry().totalEnergy + en.dissipatedEnergy - E0)); });
  check("Choques", "Péndulo de Newton: balance E_mec + E_dis (10 s)", "E_mec + E_dis = cte", 0, dE / E0, 0.01, "abs");
  check("Choques", "Péndulo de Newton: pérdida por tirón de cuerdas", "≲ 2 % en 6 choques", 0, e.dissipatedEnergy / E0, 0.02, "abs");
}

/* ========================= GRAVITACIÓN (astro) ========================= */
{
  const e = engineWith({ g: 0 });
  const st = new Attractor({ position: new Vector2D(700, 450), massKg: 1e12 });
  const p = new Body({ position: new Vector2D(700, 250), mass: 1, radius: 10 });
  const vc = Math.sqrt(st.mu / 2);
  v0(p, vc * 1.15, 0);
  e.addNode(st); e.addNode(p); e.saveSnapshot();
  const L = () => { const rx = (p.position.x - 700) / PPM, ry = -(p.position.y - 450) / PPM; return rx * (-p.velocity.y / PPM) - ry * (p.velocity.x / PPM); };
  const L0 = L(), E0 = e.calculateTelemetry().totalEnergy;
  let dL = 0, dE = 0; run(e, 8, (en) => { dL = Math.max(dL, Math.abs(L() - L0)); dE = Math.max(dE, Math.abs(en.calculateTelemetry().totalEnergy - E0)); });
  check("Astro central", "Órbita elíptica: momento angular", "F central ⇒ L = cte (2ª ley de Kepler)", 0, dL / Math.abs(L0), 1e-3, "abs");
  check("Astro central", "Órbita elíptica: energía", "E = ½mv² − GMm/r = cte", 0, dE / Math.abs(E0), 1e-3, "abs");
  const eps = E0 / 1;
  const a = -st.mu / (2 * eps);
  check("Astro central", "Órbita elíptica: periodo", "T = 2π√(a³/GM) (3ª ley)", 2 * Math.PI * Math.sqrt(a ** 3 / st.mu), st.periods[0], 0.005);
}
{
  const e = engineWith({ g: 0 });
  const st = new Attractor({ position: new Vector2D(700, 450), massKg: 1e12 });
  const p = new Body({ position: new Vector2D(700, 350), mass: 1, radius: 10 });
  v0(p, Math.sqrt(2 * st.mu / 1) * 1.01, 0);
  e.addNode(st); e.addNode(p); e.saveSnapshot();
  let rmax = 0; run(e, 6, () => { rmax = Math.max(rmax, p.position.dist(st.position)); });
  checkTrue("Astro central", "v ≥ v_escape ⇒ no regresa", "v_esc = √(2GM/r)", st.periods.length === 0 && rmax > 300, `periodos=${st.periods.length}`);
}

/* =========================== ELECTROMAGNETISMO =========================== */
// Coulomb: magnitud, 3ª ley, signo
for (const [q1, q2] of [[10, 10], [10, -10]]) {
  const e = engineWith({ g: 0, collisions: false });
  const A = new Body({ position: new Vector2D(600, 450), mass: 1, radius: 10, charge: q1 });
  const B = new Body({ position: new Vector2D(700, 450), mass: 2, radius: 10, charge: q2 });
  e.addNode(A); e.addNode(B); e.saveSnapshot();
  e.step(DT / 10); // aceleración inicial (paso corto: r prácticamente constante)
  const F = K_COULOMB * q1 * 1e-6 * q2 * 1e-6 / 1;
  const FA = A.mass * A.aMeasX / PPM, FB = B.mass * B.aMeasX / PPM;
  check("Coulomb", `|F| a 1 m (q₁=${q1}, q₂=${q2} µC)`, "F = k·q₁·q₂/r²", Math.abs(F), Math.abs(FB), 0.002);
  check("Coulomb", `3ª ley de Newton (q₂=${q2})`, "F_AB = −F_BA", 0, Math.abs(FA + FB) / Math.abs(F), 1e-6, "abs");
  checkTrue("Coulomb", `Signo (q₁·q₂ ${q1 * q2 > 0 ? "> 0 repulsión" : "< 0 atracción"})`, "iguales se repelen, opuestas se atraen", q1 * q2 > 0 ? FB > 0 : FB < 0, `F_B=${FB}`);
}
// Órbita circular de una carga alrededor de una carga fija: k·Q·q/r² = m·v²/r
{
  const e = engineWith({ g: 0 });
  const Q = new PointCharge({ position: new Vector2D(700, 450), charge: 50 });
  const q = new Body({ position: new Vector2D(700, 350), mass: 0.1, radius: 8, charge: -10 });
  const kQq = K_COULOMB * 50e-6 * 10e-6;
  const v = Math.sqrt(kQq / (0.1 * 1));
  v0(q, v, 0);
  e.addNode(Q); e.addNode(q); e.saveSnapshot();
  const E0 = e.calculateTelemetry().totalEnergy;
  let rmin = Infinity, rmax = 0, dE = 0;
  run(e, 3, (en) => { const r = q.position.dist(Q.position); rmin = Math.min(rmin, r); rmax = Math.max(rmax, r); dE = Math.max(dE, Math.abs(en.calculateTelemetry().totalEnergy - E0)); });
  check("Carga fija", "Órbita circular: radio constante", "k·Q·q/r² = m·v²/r", 1, rmin / PPM, 0.005);
  check("Carga fija", "Órbita circular: radio máximo", "k·Q·q/r² = m·v²/r", 1, rmax / PPM, 0.005);
  check("Carga fija", "Conservación de E_k + U_e", "U = k·Q·q/r", 0, dE / Math.abs(E0), 1e-3, "abs");
}
// Campo uniforme: aceleración q·E/m y signo de la carga
for (const qs of [100, -100]) {
  const e = engineWith({ g: 0, collisions: false });
  const f = new UniformEField({ x: 300, y: 200, width: 800, height: 500, magnitude: 20, direction: "down" });
  e.addInstrument(f);
  const p = new Body({ position: new Vector2D(500, 450), mass: 0.001, radius: 8, charge: qs });
  e.addNode(p); e.saveSnapshot();
  run(e, 0.5);
  const a = qs * 1e-6 * 20 / 0.001;
  check("Placas (E uniforme)", `Δy en 0.5 s (q=${qs} µC)`, "Δy = ½·(qE/m)·t²", 0.5 * a * 0.25, (p.position.y - 450) / PPM, 0.003);
  check("Placas (E uniforme)", `Trabajo del campo (q=${qs})`, "W = ΔE_k", 0.5 * 0.001 * (a * 0.5) ** 2, e.externalWork, 0.005);
}
// Campo magnético: radio, periodo, rapidez y sentido para ambos signos
for (const qs of [1000, -1000]) {
  const e = engineWith({ g: 0, collisions: false });
  e.addInstrument(new UniformBField({ x: 100, y: 50, width: 1200, height: 800, bz: 2 }));
  // La órbita queda dentro de la región: centro a 1.5 m bajo (q > 0) o sobre (q < 0) el punto de partida
  const p = new Body({ position: new Vector2D(700, qs > 0 ? 300 : 600), mass: 0.001, radius: 8, charge: qs });
  v0(p, 3, 0); e.addNode(p); e.saveSnapshot();
  const ys = []; let vmaxErr = 0, firstVy = null;
  run(e, 7, (en, i) => { ys.push(p.position.y); vmaxErr = Math.max(vmaxErr, Math.abs(p.velocity.mag() / PPM - 3)); if (i === 2) firstVy = p.velocity.y; });
  const r = 0.001 * 3 / (1e-3 * 2);
  check("Campo magnético", `Periodo (q=${qs} µC)`, "T = 2π·m/(|q|·B)", 2 * Math.PI * 0.001 / (1e-3 * 2), periodOf(ys, DT), 0.003);
  check("Campo magnético", `Diámetro de la órbita (q=${qs})`, "r = m·v/(|q|·B)", 2 * r, (Math.max(...ys) - Math.min(...ys)) / PPM, 0.003);
  check("Campo magnético", `Rapidez constante (q=${qs})`, "F ⊥ v ⇒ |v| = cte", 0, vmaxErr, 1e-6, "abs");
  // q>0, B saliente, v→x: F = q·v×B apunta a −y físico (abajo en pantalla) ⇒ v_y de pantalla crece (> 0)
  checkTrue("Campo magnético", `Sentido de giro (q=${qs})`, "F = q·v × B", qs > 0 ? firstVy > 0 : firstVy < 0, `vy=${firstVy}`);
}

/* ============================= INSTRUMENTOS ============================= */
{
  const e = engineWith();
  const L = new Launcher({ position: new Vector2D(150, 700), angleDeg: 35, speed: 5 });
  e.addInstrument(L); const b = L.fire(e); e.saveSnapshot();
  const m = L.getMuzzle();
  check("Lanzador", "Velocidad de salida", "v₀ (módulo y dirección)", 5, b.velocity.mag() / PPM, 1e-9);
  check("Lanzador", "Ángulo de salida", "θ", 35, Math.atan2(-b.velocity.y, b.velocity.x) * 180 / Math.PI, 1e-9, "abs");
  checkTrue("Lanzador", "Sale desde la boca del cañón", "posición inicial", b.position.dist(m) < 1e-9, "");
}
{
  const e = engineWith();
  const b = new Body({ position: new Vector2D(700, 100), mass: 1, radius: 14 });
  const g = new Photogate({ position: new Vector2D(700, 500), angleDeg: 0, beamLength: 80 });
  e.addNode(b); e.addInstrument(g); e.saveSnapshot();
  run(e, 1.2);
  const tTheo = Math.sqrt(2 * 4 / 9.81);
  check("Fotopuerta", "Instante de paso del centro", "t = √(2h/g)", tTheo, g.crossings[0].t, 0.002);
  // El bloqueo dura desde que el borde inferior entra (h − r) hasta que el superior sale (h + r)
  const rr = 0.14, t1 = Math.sqrt(2 * (4 - rr) / 9.81), t2 = Math.sqrt(2 * (4 + rr) / 9.81);
  check("Fotopuerta", "Tiempo de bloqueo", "Δt_b = t(h+r) − t(h−r)", t2 - t1, g.lastBlockTime, 0.003);
  check("Fotopuerta", "Rapidez media por bloqueo", "v̄ = 2r/Δt_b", 2 * rr / (t2 - t1), g.lastGateSpeed, 0.003);
}
{
  const r = new Ruler({ p1: new Vector2D(100, 100), p2: new Vector2D(400, 500) });
  check("Cinta métrica", "Distancia (3-4-5)", "d = √(Δx² + Δy²)", 5, r.p1.dist(r.p2) / PPM, 1e-12);
}

/* ================================ ONDAS ================================ */
{
  const e = engineWith();
  const s = new WaveString({ x0: 300, y0: 450, length: 700, tension: 5, mu: 0.05, damping: 0, amplitude: 0.2, leftMode: "pulse", rightMode: "fixed" });
  e.addInstrument(s); e.saveSnapshot(); run(e, 1.2);
  check("Cuerda tensa", "Rapidez del pulso", "v = √(T/μ)", 10, s.measuredSpeed(PPM), 0.005);
}
for (const [T, mu] of [[20, 0.05], [5, 0.2]]) {
  const e = engineWith();
  const s = new WaveString({ x0: 300, y0: 450, length: 700, tension: T, mu, damping: 0, amplitude: 0.2, leftMode: "pulse", rightMode: "fixed" });
  e.addInstrument(s); e.saveSnapshot(); run(e, 1.5);
  check("Cuerda tensa", `Rapidez del pulso (T=${T} N, μ=${mu})`, "v = √(T/μ)", Math.sqrt(T / mu), s.measuredSpeed(PPM), 0.01);
}
{
  // Cuerda pulsada en el centro (γ = 0): frecuencia fundamental y conservación de la energía
  const e = engineWith();
  const s = new WaveString({ x0: 300, y0: 450, length: 600, tension: 5, mu: 0.05, damping: 0, leftMode: "fixed", rightMode: "fixed" });
  e.addInstrument(s);
  s.applyDrag("pluck", new Vector2D(600, 430), new Vector2D(0, 0), s.beginDrag(), e);
  e.saveSnapshot();
  const E0 = s.energy(PPM, e._subDt).total;
  const mid = []; let dE = 0;
  run(e, 4, () => { mid.push(s.y[75]); dE = Math.max(dE, Math.abs(s.energy(PPM, e._subDt).total - E0)); });
  check("Cuerda tensa", "Cuerda pulsada: periodo fundamental", "T₁ = 2L/v", 2 * 6 / 10, periodOf(mid, DT), 0.01);
  check("Cuerda tensa", "Cuerda pulsada: energía (γ = 0)", "E = cte", 0, dE / E0, 0.03, "abs");
}
{
  // Extremo absorbente: casi sin reflexión
  const e = engineWith();
  const s = new WaveString({ x0: 300, y0: 450, length: 700, tension: 5, mu: 0.05, damping: 0, amplitude: 0.2, leftMode: "pulse", rightMode: "absorb" });
  e.addInstrument(s); e.saveSnapshot();
  let maxAfter = 0; run(e, 2.0, (en) => { if (en.simulationTime > 1.2) maxAfter = Math.max(maxAfter, Math.abs(s.y[Math.round(s.segments / 2)])); });
  check("Cuerda tensa", "Extremo absorbente: amplitud reflejada", "impedancia adaptada ⇒ R ≈ 0", 0, maxAfter / 0.2, 0.05, "abs");
}
{
  // Cubeta de ondas: longitud de onda de una fuente λ = c/f (medida entre crestas sucesivas)
  const e = engineWith({ g: 0 });
  const t = new RippleTank({ x: 100, y: 100, width: 1200, height: 600, speed: 1.2, frequency: 3, mode: "one_source" });
  e.addInstrument(t); e.saveSnapshot(); run(e, 6);
  const src = t.sourceCells()[0];
  const row = src.j * t.nx;
  const crest = [];
  for (let i = src.i + 15; i < t.nx - 20; i++) {
    const a = t.u[row + i - 1], b = t.u[row + i], c = t.u[row + i + 1];
    if (b > a && b >= c && b > 0.02) crest.push(i);
  }
  const lam = crest.length >= 3 ? (crest[crest.length - 1] - crest[0]) / (crest.length - 1) * t.cell / PPM : NaN;
  check("Cubeta de ondas", "Longitud de onda (una fuente)", "λ = c/f", 0.4, lam, 0.03);
}

/* ===================== MOTOR: reproducibilidad y referencia ===================== */
{
  const e = engineWith();
  const a = new Anchor({ position: new Vector2D(700, 150) });
  const b1 = new Body({ position: new Vector2D(830, 260), mass: 2, radius: 15 });
  const b2 = new Body({ position: new Vector2D(900, 160), mass: 2, radius: 15 });
  e.addNode(a); e.addNode(b1); e.addNode(b2); e.addConnector(new Rod(a, b1)); e.addConnector(new Rod(b1, b2)); e.saveSnapshot();
  run(e, 2); const p1 = b2.position.clone();
  e.restoreSnapshot(); run(e, 2); const p2 = b2.position.clone();
  check("Motor", "Reinicio reproducible (péndulo doble, 2 s)", "determinismo (px)", 0, p1.dist(p2), 1e-6, "abs");
  run(e, 1); const pa = b2.position.clone(); const idx = e.historyIndex;
  for (let i = 0; i < 30; i++) e.stepBackward();
  for (let i = 0; i < 30; i++) e.stepForward(DT);
  check("Motor", "Rebobinar y avanzar recupera el estado", "historial exacto (px)", 0, pa.dist(b2.position), 1e-6, "abs");
  void idx;
}
{
  // Cambiar el nivel cero de E_p sólo desplaza E_p en una constante (no altera el movimiento)
  const mk = (datum) => {
    const e = engineWith();
    if (datum !== null) e.referenceFrame.setPotentialZeroY(datum);
    const b = new Body({ position: new Vector2D(700, 200), mass: 2, radius: 14 });
    v0(b, 3, 30); e.addNode(b); e.saveSnapshot(); run(e, 1);
    return { y: b.position.y, ep: e.calculateTelemetry().gravitationalEnergy };
  };
  const A = mk(880), B = mk(480);
  check("Sistema de referencia", "El nivel cero no cambia el movimiento", "la física no depende del datum", A.y, B.y, 1e-12, "abs");
  check("Sistema de referencia", "E_p se desplaza en m·g·Δh", "E_p = m·g·h", 2 * 9.81 * 4, A.ep - B.ep, 1e-9);
}



/* ===================== CUERDA TENSA: LEYES DE LOS PULSOS ===================== */
{
  const mkS = (o) => { const e = engineWith(); e.isPaused = false; const st = new WaveString({ x0: 300, y0: 450, length: 700, segments: 280, damping: 0, amplitude: 0.2, leftMode: "pulse", ...o }); e.addInstrument(st); e.saveSnapshot(); return { e, st }; };
  const peakOf = (st) => { let i0 = 0, m = 0; for (let i = 0; i <= st.segments; i++) if (Math.abs(st.y[i]) > Math.abs(m)) { m = st.y[i]; i0 = i; } return { x: (i0 / st.segments) * 7, y: m }; };
  const runTo = (e, t) => { while (e.simulationTime < t - 1e-9) e.step(DT); };
  // Rapidez con tensión alta (pulso largo): detector lejos del extremo
  { const { e, st } = mkS({ tension: 80, mu: 0.05, rightMode: "fixed", segments: 150 }); runTo(e, 1.0);
    check("Cuerda tensa", "Rapidez del pulso (T=80 N, μ=0.05)", "v = √(T/μ)", 40, st.measuredSpeed(PPM), 0.005); }
  // Forma: la amplitud no cambia al viajar (γ = 0)
  { const { e, st } = mkS({ rightMode: "absorb" }); runTo(e, 0.33); const a1 = peakOf(st).y; runTo(e, 0.68); const a2 = peakOf(st).y;
    check("Cuerda tensa", "Pulso sin deformarse (γ = 0)", "A constante", 1, a2 / a1, 0.002); }
  // Amortiguamiento: A ∝ e^(−γt/2) y E ∝ e^(−γt)
  { const g = 0.4; const { e, st } = mkS({ damping: g, rightMode: "absorb" }); runTo(e, 0.25); const a1 = peakOf(st).y, t1 = e.simulationTime; runTo(e, 0.6); const a2 = peakOf(st).y, t2 = e.simulationTime;
    check("Cuerda tensa", "Amortiguamiento de la amplitud", "A = A₀·e^(−γt/2)", Math.exp(-g * (t2 - t1) / 2), a2 / a1, 0.002); }
  { const g = 0.3; const { e, st } = mkS({ damping: g, rightMode: "fixed" }); runTo(e, 0.45); const E1 = st.energy(PPM).total, t1 = e.simulationTime; runTo(e, 1.45); const E2 = st.energy(PPM).total, t2 = e.simulationTime;
    check("Cuerda tensa", "Amortiguamiento de la energía", "E = E₀·e^(−γt)", Math.exp(-g * (t2 - t1)), E2 / E1, 0.002); }
  // Reflexión: extremo fijo invierte, libre no invierte; ambos conservan la amplitud. Tiempo de vuelta a la sonda.
  for (const [rm, sign] of [["fixed", -1], ["free", 1]]) {
    const { e, st } = mkS({ rightMode: rm, probe: 0.5 }); const ip = Math.round(0.5 * st.segments); let best = 0, tb = 0;
    while (e.simulationTime < 0.18 + 1.35) { e.step(DT); if (e.simulationTime > 0.18 + 0.75) { const y = st.y[ip]; if (Math.abs(y) > Math.abs(best)) { best = y; tb = e.simulationTime; } } }
    check("Cuerda tensa", `Reflexión en extremo ${rm === "fixed" ? "fijo (invertido)" : "libre (no invertido)"}`, rm === "fixed" ? "A_r = −A" : "A_r = +A", sign * 0.2, best, 0.003);
    check("Cuerda tensa", `Regreso a la sonda (extremo ${rm === "fixed" ? "fijo" : "libre"})`, "t = t₀ + 1.5·L/v", 0.18 + 1.05, tb, 0.01);
  }
  { const { e, st } = mkS({ rightMode: "free" }); let m = 0; while (e.simulationTime < 1.2) { e.step(DT); m = Math.max(m, st.y[st.segments]); }
    check("Cuerda tensa", "Extremo libre: elongación máxima", "y_extremo = 2A", 0.4, m, 0.003); }
  // Energía: conservada al reflejarse (γ = 0) y equipartición Ec = Ep en un pulso viajero
  { const { e, st } = mkS({ rightMode: "fixed" }); runTo(e, 0.45); const E1 = st.energy(PPM); runTo(e, 1.2); const E2 = st.energy(PPM);
    check("Cuerda tensa", "Energía del pulso tras reflejarse (γ = 0)", "E constante", E1.total, E2.total, 1e-6);
    check("Cuerda tensa", "Equipartición en el pulso viajero", "E_c = E_p", 1, E1.ek / E1.ep, 0.01); }
  // Resonancia fijo–libre: f₁ = v/4L (amplitud máxima frente a ±7 %)
  { const amp = (f) => { const { e, st } = mkS({ damping: 0.3, amplitude: 0.005, leftMode: "sine", rightMode: "free", frequency: f }); let m = 0; while (e.simulationTime < 25) { e.step(DT); if (e.simulationTime > 18) for (const y of st.y) m = Math.max(m, Math.abs(y)); } return m; };
    const f1 = 10 / (4 * 7); const a0 = amp(f1), a1 = amp(f1 * 0.93), a2 = amp(f1 * 1.07);
    checkTrue("Cuerda tensa", "Resonancia fijo–libre en f₁ = v/4L", "máximo de amplitud", a0 > a1 && a0 > a2, `${a0.toFixed(3)} vs ${a1.toFixed(3)}, ${a2.toFixed(3)}`); }
  // Superposición lineal
  { const A = mkS({ amplitude: 0.1, rightMode: "fixed" }), B = mkS({ amplitude: 0.2, rightMode: "fixed" }); while (A.e.simulationTime < 1.0) { A.e.step(DT); B.e.step(DT); }
    let d = 0; for (let i = 0; i <= A.st.segments; i++) d = Math.max(d, Math.abs(2 * A.st.y[i] - B.st.y[i]));
    check("Cuerda tensa", "Superposición lineal", "y(2A) = 2·y(A)", 0, d, 1e-12, "abs"); }
}

/* ===================== CAPACITOR DE PLACAS PARALELAS ===================== */
{
  const kv = { air: 1.0006, mica: 5.4, paper: 3.5, paraffin: 2.2, porcelain: 6.0, glass: 5.6 };
  const mk = (o) => new ParallelPlateCapacitor({ kValues: kv, ...o });
  const c0 = mk({ areaMM2: 5000, gapMM: 0.5 });
  check("Capacitor", "C = κ·ε₀·A/d (aire, 5000 mm², 0.5 mm)", "C = κ·ε₀·A/d", 1.0006 * EPS0 * 5000e-6 / 0.5e-3, c0.capacitance(), 1e-12);
  check("Capacitor", "C ∝ A (A × 2)", "C₂/C₁ = A₂/A₁", 2, mk({ areaMM2: 10000, gapMM: 0.5 }).capacitance() / c0.capacitance(), 1e-12);
  check("Capacitor", "C ∝ 1/d (d × 4)", "C₂/C₁ = d₁/d₂", 0.25, mk({ areaMM2: 5000, gapMM: 2 }).capacitance() / c0.capacitance(), 1e-12);
  check("Capacitor", "Dieléctrico: C_mica / C_aire", "κ_mica / κ_aire", 5.4 / 1.0006, mk({ areaMM2: 5000, gapMM: 0.5, dielectric: "mica" }).capacitance() / c0.capacitance(), 1e-12);
  // Capacímetro de 3½ dígitos: lectura redondeada a la resolución, «1» si se satura, mejor escala
  const m = mk({ areaMM2: 5000, gapMM: 0.5, rangeIndex: 0 });
  check("Capacitor", "Lectura en 200 pF (resolución 0.1 pF)", "round(C / 0.1 pF)·0.1 pF", Math.round(m.capacitance() / 0.1e-12) * 0.1, m.reading().value, 1e-9, "abs");
  m.setRange(1);
  check("Capacitor", "Lectura en 2000 pF (resolución 1 pF)", "round(C / 1 pF)·1 pF", Math.round(m.capacitance() / 1e-12), m.reading().value, 1e-9, "abs");
  const big = mk({ areaMM2: 50000, gapMM: 0.5, dielectric: "porcelain", rangeIndex: 0 });
  checkTrue("Capacitor", "Fuera de escala muestra «1»", "C > 1999 cuentas ⇒ «1»", big.reading().over && big.reading().text === "1", big.reading().text);
  const bi = big.bestRange();
  const okBest = Math.round(big.capacitance() / (METER_RANGES[bi].fs / 2000)) <= 1999 && (bi === 0 || Math.round(big.capacitance() / (METER_RANGES[bi - 1].fs / 2000)) > 1999);
  checkTrue("Capacitor", "Mejor escala = la menor que no se satura", "máxima resolución sin saturar", okBest, METER_RANGES[bi].label);
  // κ de cada sesión: dentro de ±4 % del valor de tabla (aire exacto)
  const s = new ParallelPlateCapacitor();
  const within = DIELECTRICS.every((d) => { s.dielectric = d.key; return Math.abs(s.kappa / d.k - 1) <= 0.0401; });
  checkTrue("Capacitor", "κ de la muestra dentro de ±4 % de la tabla", "materiales reales", within, "fuera de margen");
}

/* ===================== RESORTE 2D: FIGURAS DE LISSAJOUS ===================== */
{
  // x(t) = A·sen(ω_x t + δ), y(t) = B·sen(ω_y t)
  const G = "Resorte 2D (Lissajous)";
  const e = engineWith({ g: 0, e: 1, mu: 0, collisions: false });
  const m = 1.0, kx = 9, ky = 16, A = 1.4, B = 0.7, delta = 0.6 * Math.PI;
  const wx = Math.sqrt(kx / m), wy = Math.sqrt(ky / m);
  const c0 = new Anchor({ position: new Vector2D(700, 450) });
  const vx0 = A * wx * Math.cos(delta), vy0 = B * wy;
  const b = new Body({ position: new Vector2D(700 + A * Math.sin(delta) * PPM, 450), mass: m, radius: 12, v0Speed: Math.hypot(vx0, vy0), v0Angle: Math.atan2(vy0, vx0) * 180 / Math.PI });
  e.addNode(c0); e.addNode(b);
  const s2 = new Spring2D(c0, b, { kx, ky });
  e.addConnector(s2);
  e.saveSnapshot();
  const E0 = e.calculateTelemetry().totalEnergy;
  let maxErr = 0, maxDE = 0;
  run(e, 12, (eng) => {
    const t = eng.simulationTime;
    const x = (b.position.x - 700) / PPM, y = -(b.position.y - 450) / PPM;
    maxErr = Math.max(maxErr, Math.abs(x - A * Math.sin(wx * t + delta)), Math.abs(y - B * Math.sin(wy * t)));
    maxDE = Math.max(maxDE, Math.abs(eng.calculateTelemetry().totalEnergy - E0));
  });
  check(G, "Trayectoria x(t), y(t) durante 12 s", "x = A·sen(ω_x t + δ), y = B·sen(ω_y t)", 0, maxErr, 0.002, "abs");
  check(G, "Energía ½k_x x² + ½k_y y² + ½mv²", "se conserva", E0, E0 + maxDE, 0.001);
  // La fuerza es independiente por eje: desplazar sólo en x no produce fuerza en y
  b.position.set(700 + 0.9 * PPM, 450);
  s2.update(DT, PPM);
  check(G, "F_y con la masa desplazada sólo en x", "F_y = −k_y·y = 0", 0, Math.abs(s2.fy), 1e-9, "abs");
  check(G, "F_x con x = 0.9 m", "F_x = −k_x·x", -kx * 0.9, s2.fx, 1e-9);
}

/* ========== LISSAJOUS: cos (armónico) y tan (trayectoria impuesta) ========== */
{
  const G = "Lissajous: funciones de cada eje";
  // x = A·cos(ω_x t + δ) es un movimiento real de los resortes (forma seno con fase δ + π/2)
  {
    const e = engineWith({ g: 0, e: 1, mu: 0, collisions: false });
    const m = 1, kx = 4, ky = 16, A = 1.0, B = 0.8, delta = Math.PI / 3;
    const wx = Math.sqrt(kx / m), wy = Math.sqrt(ky / m), px = delta + Math.PI / 2;
    const c0 = new Anchor({ position: new Vector2D(700, 450) });
    const vx0 = A * wx * Math.cos(px), vy0 = B * wy;
    const b = new Body({ position: new Vector2D(700 + A * Math.sin(px) * PPM, 450), mass: m, radius: 12, v0Speed: Math.hypot(vx0, vy0), v0Angle: Math.atan2(vy0, vx0) * 180 / Math.PI });
    e.addNode(c0); e.addNode(b);
    const s2 = new Spring2D(c0, b, { kx, ky, fnX: "cos", fnY: "sin" });
    s2.ampX = A; s2.ampY = B; s2.phase = delta;
    e.addConnector(s2); e.saveSnapshot();
    let maxErr = 0;
    run(e, 8, (eng) => {
      const th = s2.theoretical(eng.simulationTime);
      maxErr = Math.max(maxErr, Math.abs((b.position.x - 700) / PPM - th.x), Math.abs(-(b.position.y - 450) / PPM - th.y));
    });
    check(G, "x = A·cos(ω_x t + δ), y = B·sen(ω_y t) durante 8 s", "cos u = sen(u + π/2)", 0, maxErr, 0.002, "abs");
  }
  // Con fx = sen y fy = cos la masa también sigue la fórmula (la función se elige en cada eje)
  {
    const e = engineWith({ g: 0, e: 1, mu: 0, collisions: false });
    const m = 1, kx = 9, ky = 4, A = 0.9, B = 1.1;
    const wx = Math.sqrt(kx / m), wy = Math.sqrt(ky / m), py = Math.PI / 2;
    const c0 = new Anchor({ position: new Vector2D(700, 450) });
    const vx0 = A * wx, vy0 = B * wy * Math.cos(py);
    const b = new Body({ position: new Vector2D(700, 450 - B * Math.sin(py) * PPM), mass: m, radius: 12, v0Speed: Math.hypot(vx0, vy0), v0Angle: Math.atan2(vy0, vx0) * 180 / Math.PI });
    e.addNode(c0); e.addNode(b);
    const s2 = new Spring2D(c0, b, { kx, ky, fnX: "sin", fnY: "cos" });
    s2.ampX = A; s2.ampY = B; s2.phase = 0;
    e.addConnector(s2); e.saveSnapshot();
    let maxErr = 0;
    run(e, 8, (eng) => {
      const th = s2.theoretical(eng.simulationTime);
      maxErr = Math.max(maxErr, Math.abs((b.position.x - 700) / PPM - th.x), Math.abs(-(b.position.y - 450) / PPM - th.y));
    });
    check(G, "x = A·sen(ω_x t), y = B·cos(ω_y t) durante 8 s", "cos u = sen(u + π/2)", 0, maxErr, 0.002, "abs");
  }
}

/* ================================ INFORME ================================ */
const groups = [...new Set(results.map((r) => r.group))];
let fails = 0;
for (const g of groups) {
  console.log(`\n■ ${g}`);
  for (const r of results.filter((x) => x.group === g)) {
    if (r.skip) {
      console.log(`  ○ ${r.name.padEnd(52)} ${r.law.padEnd(40)} omitida: requiere hoja finita`);
      continue;
    }
    const fmt = (v) => (typeof v === "number" ? (Math.abs(v) >= 1e4 || (Math.abs(v) < 1e-3 && v !== 0) ? v.toExponential(3) : v.toFixed(4)) : v);
    const errTxt = r.bool ? "" : (r.mode === "rel" ? `err ${(r.err * 100).toFixed(3)} % (tol ${(r.tol * 100).toFixed(2)} %)` : `err ${fmt(r.err)} (tol ${fmt(r.tol)})`);
    if (!r.pass) fails++;
    console.log(`  ${r.pass ? "✔" : "✘"} ${r.name.padEnd(52)} ${r.law.padEnd(40)} teo ${String(fmt(r.theo)).padStart(11)}  med ${String(fmt(r.meas)).padStart(11)}  ${errTxt}`);
  }
}
const skipped = results.filter((r) => r.skip).length;
const counted = results.length - skipped;
console.log(`\n${counted - fails}/${counted} comprobaciones superadas${skipped ? ` (${skipped} omitidas: requieren hoja finita)` : ""}.`);
process.exitCode = fails ? 1 : 0;
