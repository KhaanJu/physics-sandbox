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

const DURATION = { lineas_campo: 2, pulso_reflexion: 3, ondas_estacionarias: 15, coulomb: 12 };
const nums = (t) => (String(t).match(/[-+]?\d+(?:\.\d+)?(?:e[-+]?\d+)?/gi) || []).map(Number);

let total = 0, failed = 0, skipped = 0;
for (const exp of EXPERIMENTS) {
  if (exp.disabled) continue;
  const engine = new PhysicsEngine();
  const ctx = exp.build(engine);
  engine.saveSnapshot();
  const secs = DURATION[exp.id] || 10;
  for (let i = 0; i < Math.round(secs * 60); i++) engine.step(1 / 60);
  console.log(`\n■ ${exp.title}  (${secs} s)`);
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
