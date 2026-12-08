/**
 * ============================================================================
 * energy_bars.js — Barras de energía en vivo (en la ventana de telemetría)
 *
 * Barras (en julios, todas del sistema completo, las mismas cifras que la telemetría):
 *   Ec     energía cinética                               Σ ½·m·v²
 *   Ep     energía potencial TOTAL: gravitatoria + elástica + eléctrica + gravitación + empuje
 *   Q      energía disipada (calor: rozamiento, amortiguamiento, choques)   (sólo si la hay)
 *   W      trabajo externo hecho sobre el sistema (motores)                 (sólo si lo hay)
 *   Total  Ec + Ep + Q − W: se conserva (constante en el tiempo)
 *
 * Ep se muestra como UNA barra, no separada por tipos: lo que la física garantiza es Ec + Ep = constante
 * (sin pérdidas), así que la barra Ec sube exactamente lo que baja la barra Ep. Por separado, la
 * gravitatoria y la elástica no son opuestas a la cinética (en un resorte vertical ambas cambian a la
 * vez); su desglose aparece en texto bajo las barras. El cero de Ep depende del nivel de referencia
 * (Ep = 0) y puede ser negativa: la barra baja desde la línea del cero.
 *
 * Se desactiva con FEATURES.energyBars = false en js/features.js (y node build.js).
 * ============================================================================
 */

/** Valores de las barras a partir de la telemetría del motor (función pura: se usa también en las pruebas) */
export function energyBarValues(tel) {
  const parts = {
    grav: (tel.gravitationalEnergy || 0) + (tel.orbitalEnergy || 0),
    elastic: tel.elasticEnergy || 0,
    electric: tel.electricEnergy || 0,
    buoyancy: tel.buoyancyEnergy || 0
  };
  const K = tel.kineticEnergy || 0;
  const U = tel.potentialEnergy !== undefined ? tel.potentialEnergy : parts.grav + parts.elastic + parts.electric + parts.buoyancy;
  const Q = tel.dissipatedEnergy || 0;
  const W = tel.externalWork || 0;
  return { K, U, Q, W, T: K + U + Q - W, parts };
}

const EB_BARS = [
  { key: "K", label: "Ec", color: "#1565c0" },
  { key: "U", label: "Ep", color: "#2e7d32" },
  { key: "Q", label: "Q", color: "#e65100" },
  { key: "W", label: "W", color: "#795548" },
  { key: "T", label: "Total", color: "#111111" }
];
const EB_PARTS = [
  ["grav", "gravitatoria"],
  ["elastic", "elástica"],
  ["electric", "eléctrica"],
  ["buoyancy", "empuje"]
];

export function initEnergyBars(app) {
  const body = document.getElementById("telemetry-body");
  const panel = document.getElementById("telemetry-panel");
  if (!body || !panel) return;
  const box = document.createElement("div");
  box.className = "energy-bars";
  box.innerHTML = `<div class="eb-title">Barras de energía</div><canvas class="eb-canvas" aria-label="Barras de energía"></canvas><div class="eb-parts"></div><div class="eb-legend"></div>`;
  body.appendChild(box);
  const canvas = box.querySelector("canvas");
  const partsEl = box.querySelector(".eb-parts");
  const legend = box.querySelector(".eb-legend");
  const ctx = canvas.getContext("2d");
  const engine = app.engine;

  // Q y W aparecen cuando dejan de ser cero (y se quedan); la escala sube al instante y baja despacio
  let seen = new Set();
  let seenParts = new Set();
  let scale = 0;
  let lastNodes = -1, lastConns = -1, lastT = 0, legendSig = "", partsSig = "";

  const fmt = (v) => {
    const a = Math.abs(v);
    if (a < 5e-4) return "0";
    const s = a >= 100 ? v.toFixed(0) : a >= 10 ? v.toFixed(1) : a >= 1 ? v.toFixed(2) : v.toFixed(3);
    return s.replace(/^-/, "−");
  };

  function draw() {
    if (panel.classList.contains("is-hidden") || panel.classList.contains("is-minimized")) return;
    // Montaje nuevo o rebobinado: se reinician las barras visibles y la escala
    const t = engine.simulationTime;
    if (engine.nodes.length !== lastNodes || engine.connectors.length !== lastConns || t < lastT - 1e-9) {
      seen = new Set();
      seenParts = new Set();
      scale = 0;
      lastNodes = engine.nodes.length;
      lastConns = engine.connectors.length;
    }
    lastT = t;
    // Sin cuerpos que se muevan (p. ej. la cubeta de ondas) no hay energía mecánica que mostrar
    const any = engine.nodes.some((n) => !n.isStatic);
    box.classList.toggle("is-hidden", !any);
    if (!any) return;

    const v = energyBarValues(engine.calculateTelemetry());
    const tiny = 1e-6 * Math.max(1, Math.abs(v.T), Math.abs(v.K) + Math.abs(v.U));
    if (Math.abs(v.Q) > tiny) seen.add("Q");
    if (Math.abs(v.W) > tiny) seen.add("W");
    for (const [k] of EB_PARTS) if (Math.abs(v.parts[k]) > tiny) seenParts.add(k);
    if (engine.gravityVal) seenParts.add("grav");
    const bars = EB_BARS.filter((b) => b.key === "K" || b.key === "U" || b.key === "T" || seen.has(b.key));

    let lo = 0, hi = 0;
    for (const b of bars) { lo = Math.min(lo, v[b.key]); hi = Math.max(hi, v[b.key]); }
    const span = Math.max(hi - lo, 1e-9);
    scale = Math.max(span, scale * 0.995);
    if (scale > span * 4) scale = span * 4;

    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const W = Math.max(160, canvas.clientWidth), H = 124;
    if (canvas.width !== Math.round(W * dpr) || canvas.height !== Math.round(H * dpr)) {
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    const top = 14, bottom = H - 16, ph = bottom - top;
    // Línea del cero: deja sitio abajo para las energías negativas (Ep bajo el nivel de referencia)
    const negFrac = lo < 0 ? Math.min(0.85, -lo / span) : 0;
    const zeroY = top + ph * (1 - negFrac);
    const unit = (ph * 0.94) / scale;
    const n = bars.length;
    const gap = 10;
    const sep = 8; // la barra Total, un poco aparte
    const bw = Math.min(30, (W - gap * (n - 1) - sep - 8) / n);
    let x = (W - (n * bw + (n - 1) * gap + sep)) / 2;
    const yOf = (val) => zeroY - val * unit;

    // Nivel de la energía total (línea discontinua): Ec + Ep + Q − W llega siempre hasta aquí
    ctx.strokeStyle = "rgba(17,17,17,0.28)";
    ctx.setLineDash([3, 3]);
    ctx.beginPath(); ctx.moveTo(2, Math.round(yOf(v.T)) + 0.5); ctx.lineTo(W - 2, Math.round(yOf(v.T)) + 0.5); ctx.stroke();
    ctx.setLineDash([]);
    ctx.strokeStyle = "rgba(17,17,17,0.55)";
    ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(2, zeroY + 0.5); ctx.lineTo(W - 2, zeroY + 0.5); ctx.stroke();

    ctx.font = '8.5px "SF Mono", monospace';
    ctx.textAlign = "center";
    for (const b of bars) {
      if (b.key === "T") x += sep;
      const val = v[b.key];
      const h = val * unit;
      const y = h >= 0 ? zeroY - h : zeroY;
      ctx.fillStyle = b.color;
      ctx.globalAlpha = 0.82;
      ctx.fillRect(x, y, bw, Math.max(Math.abs(h), Math.abs(val) > tiny ? 1 : 0));
      ctx.globalAlpha = 1;
      ctx.fillStyle = "#333333";
      ctx.textBaseline = "bottom";
      ctx.fillText(fmt(val), x + bw / 2, h >= 0 ? Math.max(top + 7, y - 2) : zeroY - 2);
      ctx.textBaseline = "top";
      ctx.fillStyle = b.key === "T" ? "#111111" : "#555555";
      ctx.fillText(b.label, x + bw / 2, H - 13);
      x += bw + gap;
    }

    // Desglose de Ep (texto, cifras en vivo)
    const shown = EB_PARTS.filter(([k]) => seenParts.has(k));
    const ptxt = shown.length > 1 ? `Ep = ${shown.map(([k, name]) => `${name} ${fmt(v.parts[k])}`).join(" + ")} J` : "";
    if (ptxt !== partsSig) { partsSig = ptxt; partsEl.textContent = ptxt; }
    // Leyenda (sólo cambia cuando cambian las barras)
    const sig = bars.map((b) => b.key).join(",");
    if (sig !== legendSig) {
      legendSig = sig;
      const terms = ["Ec", "Ep"].concat(seen.has("Q") ? ["Q"] : []).join(" + ") + (seen.has("W") ? " − W" : "");
      legend.textContent = `Total = ${terms} (J), se conserva` + (seen.has("Q") ? " · Q: disipada" : "") + (seen.has("W") ? " · W: trabajo externo" : "");
    }
  }

  const loop = () => {
    draw();
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
}
