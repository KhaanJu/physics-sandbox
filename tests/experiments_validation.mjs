/**
 * ============================================================================
 * experiments_validation.mjs — Verificación de los modelos predeterminados
 *
 * Ejecuta cada experimento guiado y compara, fila a fila, el valor teórico de su
 * guía con el medido en la simulación. Las filas marcadas como informativas (info)
 * o sin valor numérico se omiten. Listas de ángulos: cada medido debe coincidir
 * con algún teórico (± 1.5°).
 *
 * Uso:   node tests/experiments_validation.mjs
 * ============================================================================
 */
import { PhysicsEngine } from "../js/physics.js";
import { EXPERIMENTS } from "../js/experiments.js";

const DURATION = { lineas_campo: 2, coulomb: 12 };
// Experimentos con varios modos: se verifica cada uno (duración propia por modo)
const MODE_DURATION = { cuerda_tensa: { sine: 15, pulse: 3 }, cubeta_ondas: { two_sources: 10, double_slit: 10, single_slit: 10, one_source: 3 } };
// Experimentos con parámetros propios (def.params): además del montaje de fábrica se prueban estas variantes
const PARAM_RUNS = {
  masas_acopladas: [
    { coupling: "springs", n: 2, start: 2 }, { coupling: "springs", n: 5, start: 3 }, { coupling: "springs", n: 8, start: 8 },
    { coupling: "ropes", n: 2, start: 1 }, { coupling: "ropes", n: 3, start: 3 }, { coupling: "ropes", n: 8, start: 8 },
    { coupling: "both", n: 2, start: 2 }, { coupling: "both", n: 4, start: 1 }, { coupling: "both", n: 8, start: 8 },
    // Resortes en vertical (FEATURES.coupledOrientation)
    { coupling: "springs", orient: "v", n: 3, start: 1 }, { coupling: "springs", orient: "v", n: 5, start: 2 }, { coupling: "springs", orient: "v", n: 8, start: 8 },
    // Cuerda horizontal tensa con cuentas
    { coupling: "ropes", orient: "h", n: 2, start: 2 }, { coupling: "ropes", orient: "h", n: 4, start: 3 }, { coupling: "ropes", orient: "h", n: 8, start: 8 }
  ]
};
const nums = (t) => (String(t).match(/[-+]?\d+(?:\.\d+)?(?:e[-+]?\d+)?/gi) || []).map(Number);

let total = 0, failed = 0, skipped = 0;
const runs = [];
for (const exp of EXPERIMENTS) {
  if (exp.disabled) continue;
  if (exp.modes) for (const mode of exp.modes) runs.push({ exp, mode });
  else runs.push({ exp, mode: null });
  for (const params of PARAM_RUNS[exp.id] || []) {
    // Las variantes de orientación sólo existen con su interruptor
    if (params.orient && !(exp.params || []).some((q) => q.key === "orient")) continue;
    runs.push({ exp, mode: null, params });
  }
}
for (const { exp, mode, params } of runs) {
  const engine = new PhysicsEngine();
  const ctx = exp.build(engine, params);
  if (mode) exp.applyMode(engine, ctx, mode);
  engine.saveSnapshot();
  const secs = (mode && MODE_DURATION[exp.id] && MODE_DURATION[exp.id][mode]) || DURATION[exp.id] || 10;
  for (let i = 0; i < Math.round(secs * 60); i++) engine.step(1 / 60);
  console.log(`\n■ ${exp.title}${mode ? ` [${mode}]` : ""}${params ? ` [${Object.values(params).join(", ")}]` : ""}  (${secs} s)`);
  for (const r of exp.guide.live(engine, ctx)) {
    const th = nums(r.theo), me = nums(r.meas);
    const theoTxt = String(r.theo);
    // Filas cualitativas: «constante» se verifica en physics_validation; «< 0» / «≥ 0» como condición
    if (r.info || /constante/.test(theoTxt) || th.length === 0 || me.length === 0) { skipped++; continue; }
    total++;
    let ok, detail;
    if (/^< 0/.test(theoTxt) || /^≥ 0/.test(theoTxt)) {
      ok = /^< 0/.test(theoTxt) ? me[0] < 0 : me[0] >= 0;
      detail = `condición ${theoTxt} · med ${r.meas}`;
    } else if (theoTxt.includes("°") && th.length > 1) {
      ok = me.every((m) => th.some((t) => Math.abs(m - t) <= 1.5));
      detail = `medidos ${me.join(", ")} ⊂ teóricos ${th.join(", ")}`;
    } else {
      const t = th[0], m = me[0];
      const err = Math.abs(t) < 1e-9 ? Math.abs(m - t) : Math.abs(m - t) / Math.abs(t);
      ok = Math.abs(t) < 1e-9 ? err <= 0.01 : err <= 0.03;
      detail = `teo ${r.theo} · med ${r.meas} · err ${Math.abs(t) < 1e-9 ? err.toExponential(1) : (err * 100).toFixed(2) + " %"}`;
    }
    if (!ok) failed++;
    console.log(`  ${ok ? "✔" : "✘"} ${r.label.padEnd(46)} ${detail}`);
  }
}
console.log(`\n${total - failed}/${total} comparaciones teoría–simulación superadas (${skipped} filas informativas omitidas).`);
process.exitCode = failed ? 1 : 0;
