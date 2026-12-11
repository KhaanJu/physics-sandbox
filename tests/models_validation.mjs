/**
 * ============================================================================
 * models_validation.mjs — Las curvas del modelo matemático frente a la simulación (FEATURES.mathModels)
 *
 * Para cada experimento con curvas (js/models.js) se calcula el modelo en t = 0, se simula y, cada
 * 0.1 s, se compara la curva con el valor que mostraría la gráfica (TableManager). Error admitido:
 * 3 % del recorrido de la magnitud (o de su valor en las constantes). Las curvas valen sólo donde
 * f(t) ≠ null (antes del suelo, del choque, de la salida del campo...).
 *
 * Circuitos (js/circuit_models.js): cada curva se comprueba variando su parámetro (sweep) entre 0,2 y 3
 * veces su valor, resolviendo el circuito y comparando la magnitud del eje Y con la del modelo (0,5 %).
 *
 * Uso:   node tests/models_validation.mjs
 * ============================================================================
 */
import { PhysicsEngine } from "../js/physics.js";
import { EXPERIMENTS } from "../js/experiments.js";
import { DataTableManager as TableManager } from "../js/table.js";
import { labModel, LAB_MODELS } from "../js/models.js";
import { FEATURES } from "../js/features.js";
import { CIRCUIT_EXPERIMENTS } from "../js/circuit_experiments.js";
import { CIRCUIT_MODELS, circuitModel } from "../js/circuit_models.js";
import { solveCircuit } from "../js/circuit_solver.js";
import { boardLinks } from "../js/circuit_board.js";

if (!FEATURES.mathModels) { console.log("FEATURES.mathModels = false: sin modelos que probar."); process.exit(0); }

const DURATION = { caida_libre: 3, plano_inclinado: 4, atwood: 3, polea_movil: 3, orbita: 12, deflexion_electrica: 2, choques: 4, coulomb: 25 };
const PARAM_RUNS = { masas_acopladas: [{ coupling: "springs", n: 3, start: 1 }, { coupling: "springs", n: 4, start: 0 }, { coupling: "both", n: 3, start: 0 }, { coupling: "springs", orient: "v", n: 3, start: 2 }, { coupling: "ropes", n: 3, start: 1 }, { coupling: "ropes", orient: "h", n: 3, start: 2 }, { coupling: "ropes", orient: "h", n: 5, start: 0 }] };
// Tolerancias propias: modelos que valen sólo aproximadamente (cuerdas: amplitud finita; Coulomb: equilibrio final; polea móvil: la varilla de la carga no es del todo rígida)
const TOL = { "masas_acopladas:ropes": 0.12, coulomb: 0.05, polea_movil: 0.05 };
const SKIP_BEFORE = { coulomb: 20 }; // el equilibrio se compara al final

let total = 0, failed = 0;
const runs = [];
for (const exp of EXPERIMENTS) {
  if (!LAB_MODELS[exp.id]) continue;
  runs.push({ exp, params: null });
  for (const params of PARAM_RUNS[exp.id] || []) {
    if (params.orient && !(exp.params || []).some((q) => q.key === "orient")) continue;
    runs.push({ exp, params });
  }
}
for (const { exp, params } of runs) {
  const engine = new PhysicsEngine();
  const ctx = exp.build(engine, params || undefined);
  if (exp.modes) exp.applyMode(engine, ctx, exp.modes[0]);
  engine.saveSnapshot();
  const table = new TableManager(engine, null, null);
  const model = labModel(engine, exp.id, ctx);
  const name = `${exp.title}${params ? ` [${Object.values(params).join(", ")}]` : ""}`;
  if (!model) { failed++; total++; console.log(`✘ ${name}: sin modelo`); continue; }
  const secs = DURATION[exp.id] || 8;
  const tolKey = params ? `${exp.id}:${params.coupling}` : exp.id;
  const tol = TOL[tolKey] || TOL[exp.id] || 0.03;
  const samples = [];
  const steps = Math.round(secs * 60);
  for (let i = 0; i <= steps; i++) {
    if (i > 0) engine.step(1 / 60);
    if (i % 6 !== 0) continue;
    const t = engine.simulationTime;
    const curvas = typeof model.curvas === "function" ? model.curvas() : model.curvas;
    for (const c of curvas) {
      if (t < (SKIP_BEFORE[exp.id] || 0)) continue;
      const th = c.f(t);
      if (th === null || th === undefined || !isFinite(th)) continue;
      const row = table.extractValuesFromEngine(t, c.id);
      if (!row) continue;
      const me = c.key === "angle" ? row._deg : parseFloat(row[c.key]);
      if (!isFinite(me)) continue;
      samples.push({ key: `${c.id}.${c.key}`, t, th, me });
    }
  }
  console.log(`\n■ ${name}  (${secs} s)`);
  const byKey = {};
  for (const s of samples) (byKey[s.key] || (byKey[s.key] = [])).push(s);
  if (!Object.keys(byKey).length && (typeof model.curvas === "function" || model.curvas.length)) { total++; failed++; console.log("  ✘ ninguna muestra comparable"); }
  for (const [key, list] of Object.entries(byKey)) {
    const vals = list.map((s) => s.th);
    const range = Math.max(...vals) - Math.min(...vals);
    // Magnitudes constantes (energía, momento): error relativo a su valor
    const scale = range < 1e-9 ? Math.max(Math.abs(vals[0]), 0.1) : Math.max(range, Math.max(...vals.map(Math.abs)) * 0.05, 0.02);
    let worst = list[0];
    for (const s of list) if (Math.abs(s.me - s.th) > Math.abs(worst.me - worst.th)) worst = s;
    const err = Math.abs(worst.me - worst.th) / scale;
    const ok = err <= tol;
    total++;
    if (!ok) failed++;
    console.log(`  ${ok ? "✔" : "✘"} ${key.padEnd(28)} ${list.length} muestras · peor t = ${worst.t.toFixed(2)} s: modelo ${worst.th.toFixed(4)} · sim ${worst.me.toFixed(4)} · ${(err * 100).toFixed(2)} % del recorrido`);
  }
}
// ---------------------------------------------------------------- Circuitos
const CM_PARAMS = ["emf", "r", "R", "C", "Vset", "Ilim"];
const cmValue = (els, sol, key) => {
  const [name, q] = key.split(".");
  const el = els.find((e) => e.name === name);
  if (!el) return undefined;
  if (el.type !== "ohmmeter" && CM_PARAMS.includes(q)) return el[q];
  const r = sol.results.get(el.id);
  if (!r) return undefined;
  const bat = el.type === "battery" || el.type === "psu";
  if (q === "V") return bat ? -r.V : r.V;
  if (q === "I") return r.I;
  if (q === "P") return bat ? -r.P : r.P;
  if (q === "Q") return r.Q;
  return undefined;
};
let cnid = 0;
const cmSolve = (def, mutate) => {
  const els0 = def.build().map((p) => ({ id: `m${cnid++}`, ...p }));
  if (mutate) mutate(els0);
  const els = def.boards ? els0.concat(boardLinks(def.boards(), els0.flatMap((e) => [e.a, e.b]))) : els0;
  const sol = solveCircuit(els);
  const ws = { real: false, byName: (n) => els.find((e) => e.name === n) || null, reading: (n) => { const e = els.find((x) => x.name === n); return e ? sol.results.get(e.id) : null; } };
  return { els, sol, ws };
};
console.log("\n■ Circuitos");
for (const def of CIRCUIT_EXPERIMENTS) {
  if (!CIRCUIT_MODELS[def.id]) { total++; failed++; console.log(`  ✘ ${def.title}: sin modelo`); continue; }
  const base = cmSolve(def);
  const model = circuitModel(base.ws, def.id);
  if (!model) { total++; failed++; console.log(`  ✘ ${def.title}: el modelo no se construye`); continue; }
  for (const c of model.curvas) {
    if (!c.sweep) continue; // curvas frente al tiempo: se comprueban en la guía (Teoría vs. medición)
    const [sn, sq] = c.sweep.split(".");
    const v0 = base.ws.byName(sn)[sq];
    let worst = 0, info = "";
    for (const k of [0.2, 0.5, 1, 1.5, 2, 3]) {
      const run = cmSolve(def, (els) => { els.find((e) => e.name === sn)[sq] = v0 * k; });
      if (!run.sol.ok || run.sol.short) continue;
      const x = cmValue(run.els, run.sol, c.x), y = cmValue(run.els, run.sol, c.y);
      if (!isFinite(x) || !isFinite(y)) continue;
      const th = c.f(x);
      const err = Math.abs(th - y) / Math.max(Math.abs(th), 1e-3);
      if (err > worst) { worst = err; info = `${c.x} = ${x.toPrecision(4)}: modelo ${th.toPrecision(5)} · circuito ${y.toPrecision(5)}`; }
    }
    const ok = worst <= 5e-3;
    total++;
    if (!ok) failed++;
    console.log(`  ${ok ? "✔" : "✘"} ${def.title}: ${c.y} frente a ${c.x}  (peor error ${(worst * 100).toFixed(3)} %${info ? ` · ${info}` : ""})`);
  }
}

console.log(`\n${total - failed}/${total} curvas del modelo coinciden con la simulación.`);
process.exitCode = failed ? 1 : 0;
