/**
 * ============================================================================
 * scene_io_validation.mjs — Ida y vuelta del formato .phys
 *
 * Para cada experimento (y cada modo de los que tienen varios): guarda el montaje en .phys, lo
 * reconstruye en un motor nuevo, simula ambos 3 s y compara las posiciones de todos los objetos.
 * También comprueba la vía «experimento»: cargar el experimento y aplicarle el archivo.
 *
 * Uso:   node tests/scene_io_validation.mjs
 * ============================================================================
 */
import { PhysicsEngine } from "../js/physics.js";
import { EXPERIMENTS } from "../js/experiments.js";
import { sceneToText, sceneToCompactText, parseScene, buildScene, applyToMatching, encodeShare, decodeShare, PHYS_FORMAT } from "../js/scene_io.js";

const SECONDS = 3;
const TOL_PX = 0.05; // 0.5 mm con 100 px/m
let total = 0, failed = 0;

function run(engine, s) {
  for (let i = 0; i < Math.round(s * 60); i++) engine.step(1 / 60, true);
}

function positions(engine) {
  const out = engine.nodes.map((n) => [n.position.x, n.position.y]);
  for (const i of engine.instruments || []) {
    if (i.type === "string") out.push([i.y[Math.round(i.segments / 2)] * 1000, 0]);
    if (i.type === "ripple") out.push([i.u[Math.floor(i.u.length / 2)] * 1000, 0]);
  }
  return out;
}

function compare(name, a, b) {
  total++;
  let err = a.length === b.length ? 0 : Infinity;
  if (isFinite(err)) for (let k = 0; k < a.length; k++) err = Math.max(err, Math.abs(a[k][0] - b[k][0]), Math.abs(a[k][1] - b[k][1]));
  const ok = err <= TOL_PX;
  if (!ok) failed++;
  console.log(`  ${ok ? "✔" : "✘"} ${name.padEnd(58)} ${a.length} objetos · error máx ${isFinite(err) ? err.toExponential(1) : "distinta cantidad"} px`);
}

const cases = [];
for (const exp of EXPERIMENTS) {
  if (exp.disabled) continue;
  if (exp.modes) for (const m of exp.modes) cases.push({ exp, mode: m });
  else cases.push({ exp, mode: null });
}

console.log("■ Formato .phys: guardar → abrir → simular 3 s");
for (const { exp, mode } of cases) {
  const label = exp.title + (mode ? ` [${mode}]` : "");
  // Original
  const e1 = new PhysicsEngine();
  const ctx = exp.build(e1);
  if (mode) exp.applyMode(e1, ctx, mode);
  e1.saveSnapshot();
  const text = sceneToText(e1, { experiment: exp.id });
  const data = parseScene(text);
  if (data.format !== PHYS_FORMAT) throw new Error("formato");
  // Guardar a mitad de la simulación da el mismo montaje: el archivo guarda el estado inicial (↺), no el instante
  const eMid = new PhysicsEngine();
  const ctxMid = exp.build(eMid);
  if (mode) exp.applyMode(eMid, ctxMid, mode);
  eMid.saveSnapshot();
  run(eMid, 1.0);
  const eFromMid = new PhysicsEngine();
  buildScene(eFromMid, parseScene(sceneToText(eMid, { experiment: exp.id })));
  const eFromStart = new PhysicsEngine();
  buildScene(eFromStart, parseScene(text));
  compare(`${label} (guardado a mitad = guardado al inicio)`, positions(eFromStart), positions(eFromMid));

  // Vía genérica: reconstrucción completa en un motor nuevo
  const e2 = new PhysicsEngine();
  const { skipped } = buildScene(e2, parseScene(text));
  if (skipped.length) { failed++; total++; console.log(`  ✘ ${label}: tipos no reconstruidos ${skipped.join(", ")}`); continue; }

  // Vía experimento: cargar el experimento y aplicarle el archivo
  const e3 = new PhysicsEngine();
  const ctx3 = exp.build(e3);
  if (mode) exp.applyMode(e3, ctx3, mode);
  const matched = applyToMatching(e3, parseScene(text));

  run(e1, SECONDS); run(e2, SECONDS); run(e3, SECONDS);
  compare(`${label} (reconstruido)`, positions(e1), positions(e2));
  total++;
  if (!matched) { failed++; console.log(`  ✘ ${label} (experimento): la estructura no coincide`); }
  else { total--; compare(`${label} (experimento)`, positions(e1), positions(e3)); }
}

// Un montaje modificado conserva los cambios (masa, rigidez, gravedad) al reabrirlo
{
  const exp = EXPERIMENTS.find((e) => e.id === "masa_resorte");
  const e1 = new PhysicsEngine();
  const ctx = exp.build(e1);
  ctx.mass.mass = 3.5; ctx.mass.invMass = 1 / 3.5;
  ctx.spring.stiffness = 70;
  e1.setGravity(1.62, true);
  e1.saveSnapshot();
  const data = parseScene(sceneToText(e1, { experiment: exp.id }));
  const e2 = new PhysicsEngine();
  buildScene(e2, data);
  const m2 = e2.nodes.find((n) => n.type === "body"), s2 = e2.connectors.find((c) => c.type === "spring");
  total++;
  const ok = m2.mass === 3.5 && s2.stiffness === 70 && Math.abs(e2.gravityVal - 1.62) < 1e-9;
  if (!ok) failed++;
  console.log(`  ${ok ? "✔" : "✘"} ${"Cambios del usuario (m = 3.5 kg, k = 70 N/m, g = 1.62)".padEnd(58)} ${ok ? "conservados" : "perdidos"}`);
}

// Archivos inválidos: mensaje claro, sin romper nada
for (const [name, text] of [["texto que no es JSON", "hola"], ["JSON de otro programa", "{\"a\":1}"], ["versión futura", "{\"format\":\"phys\",\"version\":99}"]]) {
  total++;
  let ok = false;
  try { parseScene(text); } catch (e) { ok = /phys|versión/.test(e.message); }
  if (!ok) failed++;
  console.log(`  ${ok ? "✔" : "✘"} ${("Rechaza: " + name).padEnd(58)}`);
}

// Enlaces para compartir: el montaje viaja comprimido dentro del enlace y vuelve idéntico
console.log("\n■ Enlaces para compartir (#m=…)");
{
  let maxLen = 0, ok = true;
  for (const { exp, mode } of cases) {
    const e = new PhysicsEngine();
    const ctx = exp.build(e);
    if (mode) exp.applyMode(e, ctx, mode);
    e.saveSnapshot();
    const t = sceneToCompactText(e, { experiment: exp.id });
    const code = await encodeShare(t);
    if ((await decodeShare(code)) !== t || !/^[zj][A-Za-z0-9_-]+$/.test(code)) ok = false;
    maxLen = Math.max(maxLen, code.length);
  }
  total++;
  if (!ok || maxLen > 6000) failed++;
  console.log(`  ${ok && maxLen <= 6000 ? "✔" : "✘"} ${"Todos los experimentos: enlace → montaje idéntico".padEnd(58)} enlace más largo ${maxLen} caracteres`);
  for (const [name, code] of [["enlace cortado", "zAb"], ["caracteres extraños", "z<script>"], ["vacío", ""]]) {
    total++;
    let rejected = false;
    try { parseScene(await decodeShare(code)); } catch (e) { rejected = true; }
    if (!rejected) failed++;
    console.log(`  ${rejected ? "✔" : "✘"} ${("Rechaza enlace: " + name).padEnd(58)}`);
  }
}

// Archivos o enlaces manipulados: no pueden cambiar métodos, prototipos ni el tipo de los valores
{
  const raw = '{"format":"phys","version":1,"nodes":[{"type":"body","__proto__":{"polluted":1},"mass":"abc","integrate":3,"position":{"x":10,"y":20}}],"connectors":[],"instruments":[]}';
  const e = new PhysicsEngine();
  buildScene(e, parseScene(raw));
  const n = e.nodes[0];
  const ok = n && typeof n.mass === "number" && typeof n.integrate === "function" && ({}).polluted === undefined && n.constructor.name === "Body";
  total++;
  if (!ok) failed++;
  console.log(`  ${ok ? "✔" : "✘"} ${"Montaje manipulado: valores de otro tipo y claves peligrosas".padEnd(58)} ${ok ? "ignorados" : "aceptados"}`);
}

// Experimentos con parámetros propios: el archivo guarda el montaje y al abrirlo se deducen sus parámetros
// (número de masas, acoplamiento) para volver a montar el experimento con su guía y aplicar los valores guardados
for (const exp of EXPERIMENTS.filter((e) => e.params && e.paramsFromData && !e.disabled)) {
  const hasOrient = exp.params.some((q) => q.key === "orient");
  const variants = [{ coupling: "springs", orient: "auto", n: 6, start: 2 }, { coupling: "ropes", orient: "auto", n: 4, start: 3 }, { coupling: "both", orient: "auto", n: 7, start: 0 }];
  if (hasOrient) variants.push({ coupling: "springs", orient: "v", n: 5, start: 2 }, { coupling: "springs", orient: "v", n: 8, start: 0 });
  for (const params of variants) {
    const e1 = new PhysicsEngine();
    exp.build(e1, params);
    e1.saveSnapshot();
    const data = parseScene(sceneToText(e1, { experiment: exp.id }));
    const found = exp.paramsFromData(data);
    const e2 = new PhysicsEngine();
    exp.build(e2, { ...params, ...found, start: 1 });
    const same = found.n === params.n && found.coupling === params.coupling && found.orient === params.orient && applyToMatching(e2, data);
    total++;
    if (!same) { failed++; console.log(`  ✘ ${(exp.title + " [" + Object.values(params).join(", ") + "]").padEnd(58)} parámetros deducidos ${JSON.stringify(found)}`); continue; }
    run(e1, SECONDS);
    run(e2, SECONDS);
    total--; // compare() cuenta la comprobación
    compare(`${exp.title} [${Object.values(params).join(", ")}]: parámetros del archivo`, positions(e1), positions(e2));
  }
}

console.log(`\n${total - failed}/${total} comprobaciones del formato .phys superadas.`);
process.exitCode = failed ? 1 : 0;
