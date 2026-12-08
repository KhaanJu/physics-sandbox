/**
 * circuit_validation.mjs — El motor de circuitos (js/circuit_solver.js) cumple la teoría
 *
 * Comprueba Ohm, serie, paralelo, Kirchhoff (dos mallas), resistencia interna, interruptor abierto,
 * voltímetro ideal, cortocircuito, diodos y LED, carga RC, óhmetro, circuitos separados en la misma hoja y que la tabla teoría–medición
 * de cada experimento guiado coincide; y que las columnas de su tabla de datos existen.
 * Uso:   node tests/circuit_validation.mjs
 */
import { solveCircuit, splitWiresAtTerminals, LED_VF } from "../js/circuit_solver.js";
import { CIRCUIT_EXPERIMENTS } from "../js/circuit_experiments.js";

let total = 0, failed = 0, nid = 0;
const check = (name, ok, info = "") => {
  total++;
  if (!ok) failed++;
  console.log(`  ${ok ? "✔" : "✘"} ${name.padEnd(60)} ${info}`);
};
const near = (a, b, tol = 1e-4) => Math.abs(a - b) <= tol * Math.max(1, Math.abs(b));
const E = (type, a, b, props = {}) => ({ id: `e${nid++}`, type, name: props.name || "", a: { x: a[0], y: a[1] }, b: { x: b[0], y: b[1] }, ...props });
const res = (sol, el) => sol.results.get(el.id);

console.log("■ Circuitos: motor de corriente continua");
{
  // Ohm: 6 V, 20 Ω → 0,3 A
  const bat = E("battery", [0, 2], [0, 0], { emf: 6, r: 0 });
  const am = E("ammeter", [0, 0], [3, 0]);
  const R = E("resistor", [3, 0], [3, 2], { R: 20 });
  const w = E("wire", [3, 2], [0, 2]);
  const vm = E("voltmeter", [3, 0], [3, 2]);
  const s = solveCircuit([bat, am, R, w, vm]);
  check("Ohm: I = ε/R = 0,3 A", near(res(s, am).I, 0.3), `I = ${res(s, am).I.toFixed(6)} A`);
  check("Ohm: voltímetro en R = 6 V", near(res(s, vm).V, 6), `V = ${res(s, vm).V.toFixed(6)} V`);
  check("Voltímetro ideal: casi no le pasa corriente", Math.abs(res(s, vm).I) < 1e-8, `I = ${res(s, vm).I.toExponential(2)} A`);
  check("Pila entrega P = ε·I = 1,8 W", near(-res(s, bat).P, 1.8), `P = ${(-res(s, bat).P).toFixed(6)} W`);
  check("Sin cortocircuito", !s.short);
}
{
  // Resistencia interna: 12 V, r = 2, R = 10 → I = 1 A, V bornes = 10 V
  const bat = E("battery", [0, 2], [0, 0], { emf: 12, r: 2 });
  const R = E("resistor", [0, 0], [0, 2], { R: 10 });
  const s = solveCircuit([bat, R]);
  check("Resistencia interna: I = ε/(R + r) = 1 A", near(res(s, R).I, 1), `I = ${res(s, R).I.toFixed(6)} A`);
  check("Resistencia interna: V bornes = ε − I·r = 10 V", near(-res(s, bat).V, 10), `V = ${(-res(s, bat).V).toFixed(6)} V`);
}
{
  // Serie y paralelo
  const b1 = E("battery", [0, 2], [0, 0], { emf: 9 });
  const r1 = E("resistor", [0, 0], [2, 0], { R: 10 }), r2 = E("resistor", [2, 0], [4, 0], { R: 20 });
  const w1 = E("wire", [4, 0], [0, 2]);
  const s = solveCircuit([b1, r1, r2, w1]);
  check("Serie: I = 9/(10 + 20) = 0,3 A en ambas", near(res(s, r1).I, 0.3) && near(res(s, r2).I, 0.3));
  check("Serie: V reparte 3 V + 6 V", near(res(s, r1).V, 3) && near(res(s, r2).V, 6));
  const b2 = E("battery", [10, 2], [10, 0], { emf: 6 });
  const p1 = E("resistor", [10, 0], [10, 2], { R: 10 }), p2 = E("resistor", [10, 0], [10, 2], { R: 30 });
  const s2 = solveCircuit([b2, p1, p2]);
  check("Paralelo: I total = 6/7,5 = 0,8 A", near(res(s2, b2).I, 0.8), `I = ${res(s2, b2).I.toFixed(6)} A`);
  check("Paralelo: ramas 0,6 A y 0,2 A", near(res(s2, p1).I, 0.6) && near(res(s2, p2).I, 0.2));
  // Ambos circuitos a la vez en la misma hoja (sin conexión entre sí)
  const s3 = solveCircuit([b1, r1, r2, w1, b2, p1, p2]);
  check("Dos circuitos separados en la misma hoja", near(res(s3, r1).I, 0.3) && near(res(s3, p1).I, 0.6));
}
{
  // Interruptor abierto / cerrado
  const bat = E("battery", [0, 2], [0, 0], { emf: 6 });
  const sw = E("switch", [0, 0], [2, 0], { closed: false });
  const L = E("bulb", [2, 0], [2, 2], { R: 10, Pnom: 3.6 });
  const w = E("wire", [2, 2], [0, 2]);
  let s = solveCircuit([bat, sw, L, w]);
  check("Interruptor abierto: I = 0", Math.abs(res(s, L).I) < 1e-9, `I = ${res(s, L).I.toExponential(2)} A`);
  check("Interruptor abierto: tiene todo ε entre sus bornes", near(Math.abs(res(s, sw).V), 6, 1e-3));
  sw.closed = true;
  s = solveCircuit([bat, sw, L, w]);
  check("Interruptor cerrado: bombilla a potencia nominal 3,6 W", near(res(s, L).P, 3.6), `P = ${res(s, L).P.toFixed(6)} W`);
}
{
  // Cortocircuito
  const bat = E("battery", [0, 1], [0, 0], { emf: 6 });
  const w = E("wire", [0, 0], [0, 1]);
  const s = solveCircuit([bat, w]);
  check("Cortocircuito detectado", s.ok && s.short);
  check("Hoja vacía", solveCircuit([]).ok);
}
{
  // Kirchhoff: dos mallas, ε1 = 12, ε2 = 9, R1 = R2 = 10, R3 = 20 → I1 = 0,36, I2 = 0,06, I3 = 0,42
  const def = CIRCUIT_EXPERIMENTS.find((x) => x.id === "kirchhoff");
  const els = def.build().map((p) => ({ id: `k${nid++}`, ...p }));
  const s = solveCircuit(els);
  const I = (n) => res(s, els.find((e) => e.name === n)).I;
  check("Kirchhoff: I₁ = 0,36 A", near(I("A1"), 0.36), `I1 = ${I("A1").toFixed(6)}`);
  check("Kirchhoff: I₂ = 0,06 A", near(I("A2"), 0.06), `I2 = ${I("A2").toFixed(6)}`);
  check("Kirchhoff: I₃ = I₁ + I₂ = 0,42 A", near(I("A3"), 0.42), `I3 = ${I("A3").toFixed(6)}`);
  els.find((e) => e.name === "ε2").emf = 7;
  const s2 = solveCircuit(els);
  check("Kirchhoff: con ε₂ = 7 V (< 8 V) I₂ es negativa", res(s2, els.find((e) => e.name === "A2")).I < 0);
}

{
  // Un borne en medio de un cable lo parte y queda conectado
  const bat = E("battery", [0, 3], [0, 0], { emf: 6 });
  const w = E("wire", [0, 0], [6, 0]);
  const R = E("resistor", [3, 0], [3, 3], { R: 10 });
  const w2 = E("wire", [3, 3], [0, 3]);
  let els = [bat, w, R, w2];
  check("Sin partir: el borne a mitad de cable no conecta", Math.abs(res(solveCircuit(els), R).I) < 1e-9);
  const sp = splitWiresAtTerminals(els, () => `s${nid++}`);
  els = sp.elements;
  check("Partir cables: el cable queda en dos tramos", sp.changed && els.filter((e) => e.type === "wire").length === 3);
  check("Partido: I = 6/10 = 0,6 A", near(res(solveCircuit(els), R).I, 0.6));
  check("Partir de nuevo no cambia nada", !splitWiresAtTerminals(els, () => "x").changed);
  const cross = [E("wire", [0, 1], [4, 1]), E("wire", [2, 0], [2, 2])];
  check("Cables que se cruzan sin borne común no se unen", !splitWiresAtTerminals(cross, () => "x").changed);
}

console.log("■ Circuitos: diodos, LED, condensadores y óhmetro");
{
  const bat = E("battery", [0, 2], [0, 0], { emf: 6, r: 0 });
  const R = E("resistor", [3, 0], [3, 2], { R: 10 });
  const w = E("wire", [3, 2], [0, 2]);
  const d = E("diode", [0, 0], [3, 0], { Vf: 0.7 });
  let s = solveCircuit([bat, d, R, w]);
  check("Diodo en directa: I = (ε − Vf)/R = 0,53 A", near(res(s, d).I, 0.53, 1e-3), `I = ${res(s, d).I.toFixed(6)} A`);
  check("Diodo en directa: V = Vf", near(res(s, d).V, 0.7, 1e-3) && res(s, d).on);
  const dr = E("diode", [3, 0], [0, 0], { Vf: 0.7 });
  s = solveCircuit([bat, dr, R, w]);
  check("Diodo en inversa: no conduce y soporta ε", Math.abs(res(s, dr).I) < 1e-6 && near(-res(s, dr).V, 6, 1e-6) && !res(s, dr).on, `I = ${res(s, dr).I.toExponential(1)} A`);
  const lo = E("battery", [0, 2], [0, 0], { emf: 0.5, r: 0 });
  s = solveCircuit([lo, d, R, w]);
  check("Diodo con ε < Vf: no conduce", Math.abs(res(s, d).I) < 1e-6);
  for (const color of ["red", "green", "blue"]) {
    const led = E("led", [0, 0], [3, 0], { color });
    s = solveCircuit([bat, led, R, w]);
    check(`LED ${color}: I = (ε − ${LED_VF[color]} V)/R`, near(res(s, led).I, (6 - LED_VF[color]) / 10, 1e-3), `I = ${res(s, led).I.toFixed(5)} A`);
  }
  // Dos diodos en antiparalelo: sólo conduce el de directa
  const d1 = E("diode", [0, 0], [3, 0], { Vf: 0.7 }), d2 = E("diode", [3, 0], [0, 0], { Vf: 0.7 });
  s = solveCircuit([bat, d1, d2, R, w]);
  check("Diodos en antiparalelo: conduce sólo uno", res(s, d1).on && !res(s, d2).on && Math.abs(res(s, d2).I) < 1e-6);

  // RC: tras un τ, V_C = ε·(1 − 1/e); tras 5τ casi ε; la corriente decae
  const sw = E("wire", [0, 0], [3, 0]);
  const C = E("capacitor", [3, 0], [3, 2], { C: 0.5 });
  const Rc = E("resistor", [3, 2], [0, 2], { R: 10 });
  let t = 0, I0 = null;
  const dt = 0.005;
  while (t < 5 - 1e-9) {
    s = solveCircuit([bat, sw, C, Rc], { dt });
    if (I0 === null) I0 = res(s, C).I;
    C._vC = res(s, C).V; t += dt;
  }
  check("RC: V_C(τ) = ε·(1 − e⁻¹) = 3,793 V", near(C._vC, 6 * (1 - Math.exp(-1)), 2e-3), `V = ${C._vC.toFixed(4)} V`);
  check("RC: corriente inicial ≈ ε/R = 0,6 A", near(I0, 0.6, 2e-3), `I₀ = ${I0.toFixed(4)} A`);
  while (t < 25 - 1e-9) { s = solveCircuit([bat, sw, C, Rc], { dt }); C._vC = res(s, C).V; t += dt; }
  check("RC: tras 5τ, V_C ≈ ε y Q = C·V", near(C._vC, 6, 1e-2) && near(res(s, C).Q, 0.5 * res(s, C).V, 1e-9), `V = ${C._vC.toFixed(4)} V`);
  s = solveCircuit([bat, sw, C, Rc]);
  check("Condensador en régimen estacionario: I = 0", res(s, C).I === 0);

  // Óhmetro: mide con las pilas apagadas
  const om = E("ohmmeter", [10, 0], [12, 0]);
  s = solveCircuit([om, E("resistor", [10, 0], [12, 0], { R: 47 })]);
  check("Óhmetro sobre 47 Ω", near(res(s, om).R, 47, 1e-4), `R = ${res(s, om).R.toFixed(4)} Ω`);
  const om2 = E("ohmmeter", [3, 0], [3, 2]);
  s = solveCircuit([bat, E("resistor", [0, 0], [3, 0], { R: 20 }), R, w, om2]);
  check("Óhmetro en un circuito con pila: 10 Ω ∥ 20 Ω (pila apagada)", near(res(s, om2).R, 20 / 3, 1e-4), `R = ${res(s, om2).R.toFixed(4)} Ω`);
  check("Óhmetro no altera el circuito", near(res(s, R).I, 0.2, 1e-6));
  s = solveCircuit([E("ohmmeter", [20, 0], [22, 0])]);
  check("Óhmetro al aire: OL (∞)", [...s.results.values()][0].R === Infinity);
  const omd = E("ohmmeter", [30, 0], [32, 0]);
  s = solveCircuit([omd, E("diode", [32, 0], [30, 0], { Vf: 0.7 })]);
  check("Óhmetro sobre un diodo en inversa: OL", res(s, omd).R === Infinity);
}

console.log("■ Circuitos: experimentos guiados (teoría vs. medición)");
for (const def of CIRCUIT_EXPERIMENTS) {
  const els = def.build().map((p) => ({ id: `x${nid++}`, ...p }));
  const s = solveCircuit(els);
  const ws = {
    byName: (n) => els.find((e) => e.name === n) || null,
    reading: (n) => { const e = els.find((x) => x.name === n); return e ? s.results.get(e.id) : null; }
  };
  const rows = def.guide.live(ws);
  check(`${def.title}: resuelve sin cortocircuito`, s.ok && !s.short);
  check(`${def.title}: tabla con ${rows.length} filas`, rows.length >= 3);
  for (const r of rows) {
    if (r.info) continue; // filas informativas (sin medición comparable)
    const t = parseFloat(String(r.theo).replace("−", "-")), m = parseFloat(String(r.meas).replace("−", "-"));
    check(`  ${r.label}`, isFinite(t) && isFinite(m) && Math.abs(t - m) <= 2e-3 * Math.max(1, Math.abs(t)), `${r.theo} | ${r.meas}`);
  }
}

console.log("■ Circuitos: tabla de datos de cada experimento");
{
  const QTY = { battery: ["emf", "r", "V", "I", "P"], resistor: ["R", "V", "I", "P"], bulb: ["R", "V", "I", "P"], ammeter: ["I"], voltmeter: ["V"],
    diode: ["V", "I", "P"], led: ["V", "I", "P"], capacitor: ["C", "V", "I", "Q"], ohmmeter: ["R"] };
  for (const def of CIRCUIT_EXPERIMENTS) {
    const els = def.build();
    const caps = els.some((x) => x.type === "capacitor");
    const ok = (k) => { if (k === "t") return caps; const [n, q] = String(k).split("."); const e = els.find((x) => x.name === n); return !!(e && QTY[e.type] && QTY[e.type].includes(q)); };
    const d = def.data;
    check(`${def.title}: columnas y ejes de la tabla existen`, !!d && d.cols.length >= 2 && d.cols.every(ok) && d.cols.includes(d.x) && d.cols.includes(d.y) && d.x !== d.y, d ? d.cols.join(", ") : "sin data");
  }
}

console.log(`\n${total - failed}/${total} comprobaciones correctas`);
if (failed) process.exit(1);
