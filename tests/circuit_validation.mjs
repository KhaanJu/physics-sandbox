/**
 * circuit_validation.mjs — El motor de circuitos (js/circuit_solver.js) cumple la teoría
 *
 * Comprueba Ohm, serie, paralelo, Kirchhoff (dos mallas), resistencia interna, interruptor abierto,
 * voltímetro ideal, cortocircuito, diodos y LED, carga RC, óhmetro, circuitos separados en la misma hoja y que la tabla teoría–medición
 * de cada experimento guiado coincide; y que las columnas de su tabla de datos existen.
 * Uso:   node tests/circuit_validation.mjs
 */
import { solveCircuit, splitWiresAtTerminals, LED_VF, actualR, batteryState } from "../js/circuit_solver.js";
import { dmmDefaults, dmmModel, dmmReading, dmmPosition, DMM_POSITIONS } from "../js/circuit_dmm.js";
import { CIRCUIT_EXPERIMENTS } from "../js/circuit_experiments.js";
import { boardLinks, pbGroup, pbHasHole, pbHoleName, sanitizeBoards } from "../js/circuit_board.js";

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
  const els0 = def.build().map((p) => ({ id: `x${nid++}`, ...p }));
  // Con protoboard, sus láminas unen por dentro los agujeros ocupados
  const els = def.boards ? els0.concat(boardLinks(def.boards(), els0.flatMap((e) => [e.a, e.b]))) : els0;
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
    diode: ["V", "I", "P"], led: ["V", "I", "P"], capacitor: ["C", "V", "I", "Q"], ohmmeter: ["R"],
    psu: ["Vset", "Ilim", "V", "I", "P"], fuse: ["I"] };
  for (const def of CIRCUIT_EXPERIMENTS) {
    const els = def.build();
    const caps = els.some((x) => x.type === "capacitor");
    const ok = (k) => { if (k === "t") return caps; const [n, q] = String(k).split("."); const e = els.find((x) => x.name === n); return !!(e && QTY[e.type] && QTY[e.type].includes(q)); };
    const d = def.data;
    check(`${def.title}: columnas y ejes de la tabla existen`, !!d && d.cols.length >= 2 && d.cols.every(ok) && d.cols.includes(d.x) && d.cols.includes(d.y) && d.x !== d.y, d ? d.cols.join(", ") : "sin data");
  }
}


console.log("■ Circuitos: modo realista (fuente, fusible, instrumentos reales)");
{
  // Fuente 12 V / 0,5 A con 10 Ω → CC: I = 0,5 A, V = 5 V. Con 47 Ω → CV: 12 V
  const mk = (R) => {
    const F = E("psu", [0, 2], [0, 0], { Vset: 12, Ilim: 0.5 });
    const Rr = E("resistor", [0, 0], [0, 2], { R });
    const s = solveCircuit([F, Rr]);
    return { s, F: res(s, F), R: res(s, Rr) };
  };
  const a = mk(10), b = mk(47);
  check("Fuente: 10 Ω pide 1,2 A → modo CC", a.F.mode === "CC" && near(Math.abs(a.R.I), 0.5), `I = ${Math.abs(a.R.I).toFixed(4)} A, ${a.F.mode}`);
  check("Fuente en CC: V = Ilim·R = 5 V", near(Math.abs(a.R.V), 5), `V = ${Math.abs(a.R.V).toFixed(4)} V`);
  check("Fuente: 47 Ω → modo CV con 12 V", b.F.mode === "CV" && near(Math.abs(b.R.V), 12), `V = ${Math.abs(b.R.V).toFixed(4)} V, ${b.F.mode}`);
}
{
  // Fusible fundido abre el circuito
  const bat = E("battery", [0, 2], [0, 0], { emf: 6, r: 0 });
  const fu = E("fuse", [0, 0], [3, 0], { rating: 1, blown: true });
  const R = E("resistor", [3, 0], [3, 2], { R: 10 });
  const w = E("wire", [3, 2], [0, 2]);
  const s = solveCircuit([bat, fu, R, w]);
  check("Fusible fundido: I = 0", Math.abs(res(s, R).I) < 1e-6, `I = ${res(s, R).I.toExponential(2)} A`);
  fu.blown = false;
  const s2 = solveCircuit([bat, fu, R, w]);
  check("Fusible sano: casi un cable (I ≈ 0,6 A)", near(Math.abs(res(s2, R).I), 6 / 10.05), `I = ${Math.abs(res(s2, R).I).toFixed(4)} A`);
}
{
  // Efecto de carga: 10 V, 1 MΩ + 1 MΩ, voltímetro sobre R2
  const bat = E("battery", [0, 2], [0, 0], { emf: 10, r: 0 });
  const R1 = E("resistor", [0, 0], [3, 0], { R: 1e6, tol: 0, dev: 0 });
  const R2 = E("resistor", [3, 0], [3, 2], { R: 1e6, tol: 0, dev: 0 });
  const w = E("wire", [3, 2], [0, 2]);
  const vm = E("voltmeter", [3, 0], [3, 2]);
  const ideal = res(solveCircuit([bat, R1, R2, w, vm]), vm).V;
  const real = res(solveCircuit([bat, R1, R2, w, vm], { real: true }), vm).V;
  check("Voltímetro ideal: 5 V (sin efecto de carga)", near(ideal, 5, 1e-3), `V = ${ideal.toFixed(4)} V`);
  check("Voltímetro real 10 MΩ: 4,762 V", near(real, 10 * (1 / (1e-6 + 1e-7)) / (1e6 + 1 / (1e-6 + 1e-7)), 1e-4), `V = ${real.toFixed(4)} V`);
}
{
  // Amperímetro real de 0,1 Ω en serie con 1 Ω
  const bat = E("battery", [0, 2], [0, 0], { emf: 1, r: 0 });
  const am = E("ammeter", [0, 0], [3, 0]);
  const R = E("resistor", [3, 0], [3, 2], { R: 1, tol: 0, dev: 0 });
  const w = E("wire", [3, 2], [0, 2]);
  const s = solveCircuit([bat, am, R, w], { real: true });
  check("Amperímetro real 0,1 Ω: I = 1/1,1 A", near(res(s, am).I, 1 / 1.1), `I = ${res(s, am).I.toFixed(4)} A`);
}
{
  const r = { type: "resistor", R: 100, tol: 0.05, dev: 0.6 };
  check("Tolerancia: 100 Ω ±5 % con desvío 0,6 → 103 Ω (solo en modo realista)", near(actualR(r, true), 103) && near(actualR(r, false), 100), `${actualR(r, true)} / ${actualR(r, false)}`);
  const full = batteryState({ type: "battery", emf: 9, r: 0, soc: 1 }, true);
  const low = batteryState({ type: "battery", emf: 9, r: 0, soc: 0.05 }, true);
  check("Pila llena: ε nominal; descargada: ε menor y r mayor", near(full.emf, 9) && low.emf < 8 && low.r > full.r, `${full.emf.toFixed(2)} V → ${low.emf.toFixed(2)} V, r ${low.r.toFixed(2)} Ω`);
}

console.log("■ Circuitos: multímetro digital (escalas manuales de 3½ dígitos)");
{
  // El multímetro entra al circuito como elemento Norton entre las puntas
  const withDmm = (els, d, red, black, opts) => {
    const m = dmmModel(d);
    const all = els.slice();
    let id = null;
    if (m) { id = `dmm${nid++}`; all.push({ id, type: "norton", a: { x: red[0], y: red[1] }, b: { x: black[0], y: black[1] }, g: m.g, E: m.E }); }
    const s = solveCircuit(all, opts);
    return { s, id, read: dmmReading(d, id ? s.results.get(id) : null) };
  };
  const D = (o) => Object.assign(dmmDefaults(), { on: true }, o);
  // 9 V, R1 470 Ω + R2 1 kΩ → V_R2 = 6,1224 V
  const bat = E("battery", [0, 2], [0, 0], { emf: 9, r: 0 });
  const R1 = E("resistor", [0, 0], [3, 0], { R: 470 });
  const R2 = E("resistor", [3, 0], [3, 2], { R: 1000 });
  const w = E("wire", [3, 2], [0, 2]);
  const V = (range) => withDmm([bat, R1, R2, w], D({ dial: "V", range, jack: "v" }), [3, 0], [3, 2]).read;
  check("V⎓ escala 20: «6.12» (dos decimales)", V(2).text === "6.12", V(2).text);
  check("V⎓ escala 2: sólo «1» (fuera de escala)", V(1).text === "1" && V(1).over, V(1).text);
  check("V⎓ escala 200: «6.1» (se pierde un decimal)", V(3).text === "6.1", V(3).text);
  check("V⎓ escala 600: «6»", V(4).text === "6", V(4).text);
  check("V⎓ escala 200m: «1»", V(0).text === "1", V(0).text);
  const vNeg = withDmm([bat, R1, R2, w], D({ dial: "V", range: 2, jack: "v" }), [3, 2], [3, 0]).read;
  check("Puntas al revés: «-6.12»", vNeg.text === "-6.12", vNeg.text);
  // Ω sin tensión
  const O = (range, R = 470) => withDmm([E("resistor", [0, 0], [3, 0], { R })], D({ dial: "ohm", range, jack: "v" }), [0, 0], [3, 0]).read;
  check("Ω escala 2k sobre 470 Ω: «0.470»", O(1).text === "0.470", O(1).text);
  check("Ω escala 200 sobre 470 Ω: «1» (no cabe)", O(0).text === "1", O(0).text);
  check("Ω escala 2M sobre 470 Ω: «0.000» (escala demasiado alta)", O(4).text === "0.000", O(4).text);
  check("Ω escala 20k sobre 4,7 kΩ: «4.70»", O(2, 4700).text === "4.70", O(2, 4700).text);
  const open = withDmm([R1], D({ dial: "ohm", range: 4, jack: "v" }), [0, 0], [9, 9]).read;
  check("Ω con puntas al aire: «1»", open.text === "1", open.text);
  const cont = withDmm([E("wire", [0, 0], [3, 0])], D({ dial: "diode", jack: "v" }), [0, 0], [3, 0]).read;
  check("Continuidad (▷|•))) en un cable): pita", cont.beep, `${cont.text} mV`);
  // Corriente en serie: abre el circuito y lo cierra el multímetro (rojo en [0,0], negro en [1,0])
  const R1b = E("resistor", [1, 0], [3, 0], { R: 470 });
  const A = (range, jack = "ma") => withDmm([bat, R1b, R2, w], D({ dial: "A", range, jack }), [0, 0], [1, 0]).read;
  check("A⎓ escala 20m (derivación 10 Ω): 6,08 mA → «6.08»", A(1).text === (1e3 * 9 / 1480).toFixed(2), A(1).text);
  check("A⎓ escala 200m (derivación 1 Ω): «6.1»", A(2).text === "6.1", A(2).text);
  check("A⎓ escala 2m: «1» (no cabe)", A(0).text === "1", A(0).text);
  check("A⎓ escala 10A con la punta roja en mA: «0.00»", A(3, "ma").text === "0.00", A(3, "ma").text);
  check("A⎓ escala 20m con la punta roja en VΩ: «0.00» (circuito abierto)", A(1, "v").text === "0.00", A(1, "v").text);
  // Mal uso: borne mA en paralelo con la pila → la corriente supera el fusible de 200 mA
  const bad = withDmm([bat, R1, R2, w], D({ dial: "V", range: 2, jack: "ma" }), [0, 0], [0, 2]);
  const Ibad = bad.s.results.get(bad.id).I;
  check("Borne mA en paralelo con 9 V: I > 0,2 A (funde el fusible)", Math.abs(Ibad) > 0.2, `I = ${Math.abs(Ibad).toFixed(2)} A`);
  check("Fusible de mA fundido: el multímetro no conduce", dmmModel(D({ dial: "A", range: 1, jack: "ma", fuseMA: false })) === null);
  // Prueba de diodo en mV
  const di = withDmm([E("diode", [0, 0], [3, 0])], D({ dial: "diode", jack: "v" }), [0, 0], [3, 0]).read;
  const diRev = withDmm([E("diode", [0, 0], [3, 0])], D({ dial: "diode", jack: "v" }), [3, 0], [0, 0]).read;
  check("Prueba de diodo: «700» mV directa, «1» inversa", di.text === "700" && diRev.text === "1", `${di.text} / ${diRev.text}`);
  check("Apagado: pantalla vacía", dmmReading(D({ dial: "off" }), { V: 5, I: 0 }).text === "");
  check("Selector: 16 posiciones, de OFF a la última escala de Ω", DMM_POSITIONS.length === 16 && DMM_POSITIONS[0][0] === "off" && dmmPosition(D({ dial: "A", range: 1 })) === 7);
}

console.log("■ Circuitos: protoboard");
{
  const B = { x: 0, y: 0, cols: 30, split: false };
  const P2 = (x, y) => ({ x, y });
  check("Columna de 5 (a–e): a1 y e1 en la misma lámina", pbGroup(B, P2(0, 3)) === pbGroup(B, P2(0, 7)) && pbGroup(B, P2(0, 3)) !== null);
  check("El canal separa a–e de f–j", pbGroup(B, P2(0, 7)) !== pbGroup(B, P2(0, 9)));
  check("Columnas vecinas no están unidas", pbGroup(B, P2(0, 3)) !== pbGroup(B, P2(1, 3)));
  check("Canal central y fila de números sin agujeros", !pbHasHole(30, 0, 8) && !pbHasHole(30, 0, 2) && !pbHasHole(30, 0, 14));
  check("Riel +: todo a lo largo; huecos cada 6 agujeros", pbGroup(B, P2(0, 0)) === pbGroup(B, P2(28, 0)) && !pbHasHole(30, 5, 0) && !pbHasHole(30, 29, 0) && pbHasHole(30, 6, 0));
  check("Riel + y riel − no están unidos", pbGroup(B, P2(0, 0)) !== pbGroup(B, P2(0, 1)));
  const Bs = { ...B, split: true };
  check("Rieles partidos: las dos mitades no se unen", pbGroup(Bs, P2(0, 0)) !== pbGroup(Bs, P2(28, 0)));
  check("Nombres de los agujeros: c19 y + arriba", pbHoleName(B, P2(18, 5)) === "c19" && pbHoleName(B, P2(0, 0)) === "+ arriba");
  check("Archivo: placas dañadas se descartan, tamaño acotado", sanitizeBoards([{ x: 1, y: 2, cols: 31 }, { x: "a" }, null], () => "b").length === 1 && sanitizeBoards([{ x: 1, y: 2, cols: 31 }], () => "b")[0].cols === 30);
  // Pila 9 V entre los rieles y una resistencia de 100 Ω entre dos columnas: I = 0,09 A
  const solveOn = (board, parts) => {
    const els = parts.map((p) => ({ id: `p${nid++}`, ...p }));
    return { els, s: solveCircuit(els.concat(boardLinks([board], els.flatMap((e) => [e.a, e.b])))) };
  };
  const bat = () => E("battery", [-3, 1], [-3, 0], { emf: 9, r: 0 });
  const feed = () => [E("wire", [-3, 0], [0, 0]), E("wire", [-3, 1], [0, 1]), E("wire", [24, 0], [24, 3]), E("wire", [27, 4], [27, 1])];
  const R = E("resistor", [24, 5], [27, 5], { R: 100 });
  const ok = solveOn(B, [bat(), ...feed(), R]);
  check("Resistencia entre dos columnas: I = 9/100 = 0,09 A", near(res(ok.s, ok.els.find((e) => e.type === "resistor")).I, 0.09), res(ok.s, ok.els.find((e) => e.type === "resistor")).I.toFixed(4));
  const cut = solveOn(Bs, [bat(), ...feed(), E("resistor", [24, 5], [27, 5], { R: 100 })]);
  check("Rieles partidos sin puente: no pasa corriente", Math.abs(res(cut.s, cut.els.find((e) => e.type === "resistor")).I) < 1e-6);
  const bridged = solveOn(Bs, [bat(), ...feed(), E("resistor", [24, 5], [27, 5], { R: 100 }), E("wire", [12, 0], [18, 0]), E("wire", [12, 1], [18, 1])]);
  check("Rieles partidos con puentes: vuelve a pasar 0,09 A", near(res(bridged.s, bridged.els.find((e) => e.type === "resistor")).I, 0.09));
  const same = solveOn(B, [bat(), ...feed(), E("resistor", [24, 4], [24, 6], { R: 100 }), E("resistor", [24, 7], [27, 7], { R: 100 })]);
  const Rs = same.els.filter((e) => e.type === "resistor");
  check("Dos patas en la misma columna: esa resistencia queda en cortocircuito (I ≈ 0)", Math.abs(res(same.s, Rs[0]).I) < 1e-6 && near(res(same.s, Rs[1]).I, 0.09));
  // Un cable que pasa por encima de un agujero no conecta: sólo sus puntas
  const over = [E("wire", [0, 3], [6, 3]), E("resistor", [3, 3], [3, 9], { R: 10 })];
  const keep = (e) => !!(pbGroup(B, e.a) && pbGroup(B, e.b));
  check("Puente sobre la placa: no se parte en los agujeros por los que pasa", !splitWiresAtTerminals(over, () => "x", keep).changed && splitWiresAtTerminals(over, () => "x").changed);
}

console.log(`\n${total - failed}/${total} comprobaciones correctas`);
if (failed) process.exit(1);
