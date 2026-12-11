import fs from "fs";
import path from "path";

const files = [
  "js/features.js",
  "js/i18n_en.js",
  "js/i18n.js",
  "js/vector.js",
  "js/entities.js",
  "js/lab_entities.js",
  "js/lab_waves.js",
  "js/lab_capacitor.js",
  "js/reference_frame.js",
  "js/lab_physics.js",
  "js/physics.js",
  "js/gpu_patch.js",
  "js/renderer.js",
  "js/lab_renderer.js",
  "js/lab_labels.js",
  "js/input.js",
  "js/table.js",
  "js/graph.js",
  "js/experiments.js",
  "js/models.js",
  "js/scene_io.js",
  "js/settings.js",
  "js/energy_bars.js",
  "js/circuit_solver.js",
  "js/circuit_experiments.js",
  "js/circuit_models.js",
  "js/circuit_data.js",
  "js/circuit_dmm.js",
  "js/circuit_board.js",
  "js/circuit_tour.js",
  "js/circuit_lab.js",
  "js/ui_minimal.js",
  "js/lab_ui.js",
  "js/main.js"
];

let bundleCode = `/**
 * bundle.js — Bundle autónomo universal del Laboratorio de Física 2D
 * Generado automáticamente a partir de los módulos en js/
 * Permite ejecución nativa directa tanto en http:// como en file:/// sin restricciones de CORS.
 */
(function() {
"use strict";

`;

for (const file of files) {
  let content = fs.readFileSync(file, "utf8");
  // Eliminar declaraciones de import (incluidas las de efecto lateral: import "./x.js")
  content = content.replace(/^import\s+.*?;?\s*$/gm, "");
  // Quitar export de declaraciones de clase, función o constante
  content = content.replace(/^export\s+(async\s+function|class|function|const|let|var)\s+/gm, "$1 ");
  // Quitar sentencias export { ... }
  content = content.replace(/^export\s*\{[^}]*?\};?\s*$/gm, "");
  // Quitar export default
  content = content.replace(/^export\s+default\s+.*?;?\s*$/gm, "");

  bundleCode += `\n/* ==========================================================================\n   FILE: ${file}\n   ========================================================================== */\n` + content + "\n";
}

bundleCode += "\n})();\n";

fs.writeFileSync("bundle.js", bundleCode, "utf8");
console.log("✔ bundle.js compilado exitosamente. Tamaño:", bundleCode.length, "bytes.");
