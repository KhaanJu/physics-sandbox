import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = process.env.PORT || 8080;
// Sólo este equipo por defecto; HOST=0.0.0.0 para probar desde otro dispositivo de la red
const HOST = process.env.HOST || "127.0.0.1";
const rootDir = path.resolve(__dirname);

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".webmanifest": "application/manifest+json; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon"
};

const server = http.createServer((req, res) => {
  let reqPath;
  try {
    reqPath = decodeURIComponent(req.url.split("?")[0]);
  } catch (e) {
    res.writeHead(400, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("400 Bad Request");
    return;
  }
  if (reqPath === "/") reqPath = "/index.html";
  const filePath = path.resolve(rootDir, "." + reqPath);

  // Seguridad: nada fuera de la carpeta del proyecto (comparando la ruta completa, no sólo su comienzo)
  // ni archivos o carpetas ocultos (.git, .env, .wrangler…)
  const rel = path.relative(rootDir, filePath);
  const outside = rel.startsWith("..") || path.isAbsolute(rel);
  const hidden = rel.split(path.sep).some((part) => part.startsWith("."));
  if (outside || hidden) {
    res.writeHead(403, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("403 Forbidden");
    return;
  }

  if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
    const ext = path.extname(filePath).toLowerCase();
    res.writeHead(200, {
      "Content-Type": MIME_TYPES[ext] || "application/octet-stream",
      "Cache-Control": "no-cache, no-store, must-revalidate",
      "X-Content-Type-Options": "nosniff"
    });
    fs.createReadStream(filePath).pipe(res);
  } else {
    res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("404 Not Found");
  }
});

server.listen(PORT, HOST, () => {
  console.log(`\n======================================================`);
  console.log(`  2D Physics Sandbox — Servidor Local Iniciado`);
  console.log(`  URL Local:   http://localhost:${PORT}/`);
  if (HOST === "0.0.0.0") console.log(`  Visible en la red local (HOST=0.0.0.0): no lo dejes así en redes públicas`);
  console.log(`======================================================\n`);
});
