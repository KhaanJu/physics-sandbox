/**
 * Genera www/: la versión optimizada que se publica en la web (Cloudflare Pages) y se empaqueta
 * en la app Android (Capacitor).
 *  1. Recompila bundle.js a partir de js/ (build.js).
 *  2. Lo minifica con esbuild (≈ mitad de tamaño, arranque más rápido en móviles).
 *  3. Copia index.html, style.css (minificado), el manifiesto, los iconos y web/ (_headers, robots.txt).
 */
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import * as esbuild from "esbuild";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const out = path.join(root, "www");

execFileSync(process.execPath, [path.join(root, "build.js")], { cwd: root, stdio: "inherit" });

fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });

const js = await esbuild.transform(fs.readFileSync(path.join(root, "bundle.js"), "utf8"), {
  minify: true,
  target: "es2020",
  legalComments: "none"
});
fs.writeFileSync(path.join(out, "bundle.js"), js.code);

const css = await esbuild.transform(fs.readFileSync(path.join(root, "style.css"), "utf8"), { loader: "css", minify: true });
fs.writeFileSync(path.join(out, "style.css"), css.code);

for (const f of ["index.html", "manifest.webmanifest"]) fs.copyFileSync(path.join(root, f), path.join(out, f));
// Archivos propios del hosting web (cabeceras de Cloudflare Pages, robots.txt)
const webDir = path.join(root, "web");
if (fs.existsSync(webDir)) for (const f of fs.readdirSync(webDir)) fs.copyFileSync(path.join(webDir, f), path.join(out, f));
const icons = path.join(root, "assets", "icons");
if (fs.existsSync(icons)) {
  fs.cpSync(icons, path.join(out, "assets", "icons"), {
    recursive: true,
    filter: (src) => !src.includes(`${path.sep}android`)
  });
} else {
  console.warn("⚠ Falta assets/icons/: la web se publica sin iconos (súbelos al repositorio).");
}

const kb = (f) => (fs.statSync(f).size / 1024).toFixed(0) + " KB";
console.log(`✔ www/ lista — bundle.js ${kb(path.join(root, "bundle.js"))} → ${kb(path.join(out, "bundle.js"))}, style.css → ${kb(path.join(out, "style.css"))}`);
