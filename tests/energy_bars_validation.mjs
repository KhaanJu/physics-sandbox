/**
 * energy_bars_validation.mjs — Las barras de energía cumplen la física
 *
 * Para varios experimentos (con y sin gravedad, con y sin pérdidas) simula 4 s y comprueba con los
 * valores que dibujan las barras (energyBarValues):
 *   1. Total = Ec + Ep + Q − W se mantiene constante.
 *   2. Sin pérdidas, Ec + Ep es constante: lo que sube la barra Ec lo baja la barra Ep.
 *   3. El máximo de Ec coincide con el mínimo de Ep (crestas y valles opuestos).
 * Uso:   node tests/energy_bars_validation.mjs
 */
import { PhysicsEngine } from "../js/physics.js";
import { EXPERIMENTS } from "../js/experiments.js";
import { energyBarValues } from "../js/energy_bars.js";

let total = 0, failed = 0;
const check = (name, ok, info) => {
  total++;
  if (!ok) failed++;
  console.log(`  ${ok ? "✔" : "✘"} ${name.padEnd(62)} ${info}`);
};

console.log("■ Barras de energía: conservación y Ec/Ep opuestas");
const cases = [
  ["masa_resorte", "Masa–resorte vertical (con gravedad)", true, null],
  ["masa_resorte", "Masa–resorte sin gravedad (g = 0)", true, (e) => e.setGravity(0, true)],
  ["pendulo_simple", "Péndulo simple", true, null],
  ["caida_libre", "Caída libre", true, null],
  ["amortiguado", "Oscilador amortiguado (con pérdidas: Q crece)", false, null]
];
for (const [id, name, conservative, tweak] of cases) {
  const exp = EXPERIMENTS.find((e) => e.id === id);
  const e = new PhysicsEngine();
  exp.build(e);
  if (tweak) tweak(e);
  e.saveSnapshot();
  const S = [];
  const steps = id === "caida_libre" ? 50 : 240;
  for (let i = 0; i <= steps; i++) {
    S.push({ t: i / 60, ...energyBarValues(e.calculateTelemetry()) });
    e.step(1 / 60, true);
  }
  const T0 = S[0].T;
  const scale = Math.max(...S.map((s) => Math.abs(s.K) + Math.abs(s.U)), 1e-9);
  const dT = Math.max(...S.map((s) => Math.abs(s.T - T0))) / scale;
  check(`${name}: Total = Ec + Ep + Q − W constante`, dT < 0.005, `variación ${(dT * 100).toFixed(3)} %`);
  if (conservative) {
    const m0 = S[0].K + S[0].U;
    const dM = Math.max(...S.map((s) => Math.abs(s.K + s.U - m0))) / scale;
    check(`${name}: ΔEc = −ΔEp`, dM < 0.005, `Ec + Ep varía ${(dM * 100).toFixed(3)} %`);
    if (id !== "caida_libre") {
      // Primer máximo de Ec y primer mínimo de Ep: mismo instante
      let iK = 0, iU = 0;
      for (let i = 1; i < S.length / 2; i++) { if (S[i].K > S[iK].K) iK = i; if (S[i].U < S[iU].U) iU = i; }
      check(`${name}: máx. de Ec en el mín. de Ep`, Math.abs(iK - iU) <= 1, `t(Ec máx) = ${S[iK].t.toFixed(2)} s · t(Ep mín) = ${S[iU].t.toFixed(2)} s`);
    }
  } else {
    const grew = S[S.length - 1].Q > 0.1 * scale;
    check(`${name}: la energía disipada aparece en Q`, grew, `Q = ${S[S.length - 1].Q.toFixed(3)} J`);
  }
}
console.log(`\n${total - failed}/${total} comprobaciones de las barras de energía superadas.`);
process.exitCode = failed ? 1 : 0;
