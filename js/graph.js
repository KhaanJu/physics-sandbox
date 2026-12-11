/**
 * ============================================================================
 * graph.js — Gráfica en tiempo real de las magnitudes que elige el usuario
 *
 * - Objeto medido: el mismo catálogo que la tabla de datos (sistema, masas, resortes, péndulos...).
 * - Eje Y: hasta 4 magnitudes a la vez, cada una con su color (fichas).
 * - Eje X: el tiempo o cualquier otra magnitud (p. ej. v frente a x: diagrama de fase).
 * - Al abrirla o cambiar de objeto se reconstruye con el historial ya simulado; luego se
 *   amplía en vivo mientras corre la simulación. Cambiar las magnitudes no exige repetir nada:
 *   cada muestra guarda todas las magnitudes del objeto.
 * ============================================================================
 */

import { saveFile, piText } from "./table.js";

const SERIES_COLORS = ["#111111", "#1565c0", "#c62828", "#2e7d32"];
const MAX_SERIES = 4;

export class GraphPanel {
  constructor(engine, tableManager) {
    this.engine = engine;
    this.table = tableManager;
    this.isOpen = false;
    this.targetId = "system";
    this.series = ["em"]; // magnitudes del eje Y
    this.xKey = "t"; // magnitud del eje X
    this.points = []; // { t, v: { clave: número } }
    this.maxPoints = 4000;
    this.sampleEvery = 2;
    this._stepCounter = 0;
    this.cols = [];
    this.labels = {};
  }

  initDOM() {
    this.panel = document.getElementById("graph-panel");
    this.canvas = document.getElementById("graph-canvas");
    this.targetSelect = document.getElementById("graph-target-select");
    this.seriesBox = document.getElementById("graph-series");
    this.xSelect = document.getElementById("graph-x-select");
    this.readout = document.getElementById("graph-readout");
    if (!this.panel || !this.canvas) return;
    this.ctx = this.canvas.getContext("2d");

    const btnTool = document.getElementById("btn-tool-graph");
    const btnClose = document.getElementById("btn-close-graph");
    const btnClear = document.getElementById("btn-graph-clear");
    if (btnTool) btnTool.addEventListener("click", () => (this.isOpen ? this.close() : this.open()));
    if (btnClose) btnClose.addEventListener("click", () => this.close());
    if (btnClear) btnClear.addEventListener("click", () => this.clear());
    const btnCsv = document.getElementById("btn-graph-csv");
    const btnPng = document.getElementById("btn-graph-png");
    if (btnCsv) btnCsv.addEventListener("click", () => this.exportCSV());
    if (btnPng) btnPng.addEventListener("click", () => this.exportPNG());

    if (this.targetSelect) {
      this.targetSelect.addEventListener("change", (e) => {
        this.targetId = e.target.value;
        this.updateVarOptions(true);
        this.rebuildFromHistory();
        this.highlight();
      });
    }
    if (this.xSelect) {
      this.xSelect.addEventListener("change", (e) => {
        this.xKey = e.target.value;
        if (this.table && this.table.syncAngleUI) this.table.syncAngleUI();
        this.draw();
      });
    }
    this.updateTargetList();
  }

  open() {
    this.isOpen = true;
    if (this.panel) this.panel.classList.remove("is-hidden");
    const btn = document.getElementById("btn-tool-graph");
    if (btn) btn.classList.add("active");
    this.updateTargetList();
    this.rebuildFromHistory();
    this.highlight();
  }

  highlight() {
    const app = this.table && this.table.app;
    if (app && app.updateMeasureHighlight) app.updateMeasureHighlight();
  }

  close() {
    this.isOpen = false;
    if (this.panel) this.panel.classList.add("is-hidden");
    const btn = document.getElementById("btn-tool-graph");
    if (btn) btn.classList.remove("active");
    this.highlight();
  }

  /** Copia la lista de objetos medibles desde la tabla de datos */
  updateTargetList() {
    if (!this.targetSelect || !this.table || !this.table.targetSelect) return;
    this.targetSelect.innerHTML = this.table.targetSelect.innerHTML;
    const has = Array.from(this.targetSelect.options).some((o) => o.value === this.targetId);
    if (!has) this.targetId = "system";
    this.targetSelect.value = this.targetId;
    this.updateVarOptions(false);
  }

  /** Selección programática (experimentos): objeto y una o dos magnitudes frente al tiempo */
  setSelection(targetId, key1, key2 = "") {
    this.targetId = targetId;
    this.updateTargetList();
    const keys = [key1, key2].filter((k) => k && this.labels[k]);
    if (keys.length) this.series = keys;
    this.xKey = "t";
    this.updateVarOptions(false);
    this.clear();
  }

  /** Magnitudes numéricas disponibles para el objeto actual */
  updateVarOptions(resetKeys) {
    if (!this.table) return;
    this.cols = this.table.getColumnsFor(this.targetId).filter((c) => c.key !== "status");
    this.labels = {};
    this.cols.forEach((c) => (this.labels[c.key] = c.label));
    const keys = this.cols.map((c) => c.key).filter((k) => k !== "t");
    this.series = (resetKeys ? [] : this.series).filter((k) => keys.includes(k));
    if (this.series.length === 0) this.series = [keys.includes("em") ? "em" : keys[0]].filter(Boolean);
    if (!(this.xKey === "t" || keys.includes(this.xKey))) this.xKey = "t";
    this.renderSeriesChips();
    if (this.table && this.table.syncAngleUI) setTimeout(() => this.table.syncAngleUI(), 0);
    if (this.xSelect) {
      this.xSelect.innerHTML = this.cols.map((c) => `<option value="${c.key}"${c.desc ? ` title="${c.desc.replace(/"/g, "&quot;")}"` : ""}>${c.label}</option>`).join("");
      this.xSelect.value = this.xKey;
    }
  }

  /**
   * Eje Y: un desplegable por curva, con el mismo diseño que el eje X. La marca de color identifica
   * la curva; «+ Añadir curva» agrega otra (hasta 4) y ✕ la quita (siempre queda una).
   */
  renderSeriesChips() {
    if (!this.seriesBox) return;
    if (this.table && this.table.syncAngleUI) setTimeout(() => this.table.syncAngleUI(), 0);
    this.seriesBox.innerHTML = "";
    const opts = this.cols.filter((c) => c.key !== "t");
    this.series.forEach((key, i) => {
      const row = document.createElement("label");
      row.className = "dt-field gr-x gr-y";
      const lab = document.createElement("span");
      lab.className = "dt-label";
      lab.innerHTML = `<i class="gr-swatch" style="background:${SERIES_COLORS[i]}"></i>${i === 0 ? "Eje Y" : ""}`;
      const sel = document.createElement("select");
      sel.className = "schematic-select dt-select";
      sel.setAttribute("aria-label", `Magnitud ${i + 1} del eje Y`);
      sel.innerHTML = opts.map((c) => `<option value="${c.key}"${c.desc ? ` title="${c.desc.replace(/"/g, "&quot;")}"` : ""}>${c.label}</option>`).join("");
      sel.value = key;
      sel.addEventListener("change", (e) => {
        this.series[i] = e.target.value;
        this.renderSeriesChips();
        this.draw();
      });
      row.appendChild(lab);
      row.appendChild(sel);
      if (this.series.length > 1) {
        const del = document.createElement("button");
        del.type = "button";
        del.className = "gr-del";
        del.textContent = "✕";
        del.title = "Quitar esta curva";
        del.addEventListener("click", (e) => {
          e.preventDefault();
          this.series.splice(i, 1);
          this.renderSeriesChips();
          this.draw();
        });
        row.appendChild(del);
      }
      this.seriesBox.appendChild(row);
      // Qué significa la magnitud elegida, en lenguaje sencillo
      const col = this.cols.find((c) => c.key === key);
      if (col && col.desc) {
        const d = document.createElement("div");
        d.className = "gr-desc";
        d.textContent = col.desc;
        this.seriesBox.appendChild(d);
      }
    });
    if (this.series.length < MAX_SERIES) {
      const add = document.createElement("button");
      add.type = "button";
      add.className = "dt-link gr-add";
      add.textContent = "+ Añadir curva";
      add.addEventListener("click", () => {
        const next = opts.map((c) => c.key).find((k) => !this.series.includes(k));
        if (!next) return;
        this.series.push(next);
        this.renderSeriesChips();
        this.draw();
      });
      this.seriesBox.appendChild(add);
    }
  }

  clear() {
    this.points = [];
    this.draw();
  }

  /** Convierte una fila de la tabla (textos) en números */
  toNumbers(vals) {
    const v = {};
    for (const c of this.cols) {
      const x = parseFloat(vals[c.key]);
      v[c.key] = isFinite(x) ? x : null;
    }
    return v;
  }

  /** Reconstruye la gráfica con el historial ya simulado (mismo muestreo que en vivo) */
  rebuildFromHistory() {
    this.points = [];
    const hist = this.engine.history || [];
    const end = this.engine.historyIndex >= 0 ? this.engine.historyIndex : hist.length - 1;
    if (this.table && this.table.extractValuesFromFrame) {
      for (let i = 0; i <= end && i < hist.length; i += this.sampleEvery) {
        const f = hist[i];
        if (!f || !f.nodes) continue;
        const vals = this.table.extractValuesFromFrame(f, f.time, this.targetId);
        if (vals) this.points.push({ t: f.time, v: this.toNumbers(vals) });
      }
    }
    if (this.points.length > this.maxPoints) this.points = this.points.slice(-this.maxPoints);
    this.draw();
  }

  /** Una muestra tras cada paso de simulación */
  onSimulationStep() {
    if (!this.isOpen) return;
    this._stepCounter++;
    if (this._stepCounter % this.sampleEvery !== 0) return;
    const t = this.engine.simulationTime;
    const vals = this.table.extractValuesFromEngine(t, this.targetId);
    if (!vals) return;
    const last = this.points[this.points.length - 1];
    if (last && t < last.t - 1e-9) this.truncateTo(t);
    this.points.push({ t, v: this.toNumbers(vals) });
    if (this.points.length > this.maxPoints) this.points.shift();
  }

  /** Recorta la serie al retroceder en el tiempo (rebobinado o línea de tiempo) */
  truncateTo(t) {
    while (this.points.length > 0 && this.points[this.points.length - 1].t > t + 1e-9) this.points.pop();
  }

  syncWithTime() {
    const t = this.engine.simulationTime;
    const last = this.points[this.points.length - 1];
    if (last && last.t > t + 1e-6) this.truncateTo(t);
  }

  draw() {
    if (!this.isOpen || !this.canvas || !this.ctx) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const rect = this.canvas.getBoundingClientRect();
    const W = Math.max(200, rect.width);
    const H = Math.max(120, rect.height);
    if (this.canvas.width !== Math.round(W * dpr) || this.canvas.height !== Math.round(H * dpr)) {
      this.canvas.width = Math.round(W * dpr);
      this.canvas.height = Math.round(H * dpr);
    }
    const ctx = this.ctx;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    this.paint(ctx, W, H, false);
    // Leyenda con el valor actual de cada curva
    if (this.readout) {
      const pts = this.points;
      const last = pts[pts.length - 1];
      this.readout.innerHTML = this.series
        .map((k, i) => {
          let val = last && last.v[k] !== null && last.v[k] !== undefined ? last.v[k].toFixed(3) : "—";
          if (k === "angle" && val !== "—" && this.table && this.table.angleUnit === "pi") val = piText(last.v[k]);
          return `<span class="gr-key"><i style="background:${SERIES_COLORS[i]}"></i>${this.labels[k] || k}: <b>${val}</b></span>`;
        })
        .join("") + (this._theoryShown ? `<span class="gr-key gr-model"><i class="gr-dash"></i>modelo</span>` : "");
    }
  }

  /**
   * Dibuja la gráfica en un contexto dado. Al exportar se añaden título y leyenda dentro de la imagen.
   */
  paint(ctx, W, H, exporting) {
    this._theoryShown = false;
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, W, H);

    const m = exporting ? { l: 64, r: 24, t: 58, b: 44 } : { l: 48, r: 10, t: 10, b: 28 };
    const pw = W - m.l - m.r;
    const ph = H - m.t - m.b;
    const pts = this.points;
    const xOf = (p) => (this.xKey === "t" ? p.t : p.v[this.xKey]);

    // Rangos
    let xMin = Infinity, xMax = -Infinity, yMin = Infinity, yMax = -Infinity;
    for (const p of pts) {
      const x = xOf(p);
      if (x === null || x === undefined) continue;
      let any = false;
      for (const k of this.series) {
        const y = p.v[k];
        if (y === null || y === undefined) continue;
        any = true;
        if (y < yMin) yMin = y;
        if (y > yMax) yMax = y;
      }
      if (!any) continue;
      if (x < xMin) xMin = x;
      if (x > xMax) xMax = x;
    }
    const hasData = isFinite(xMin) && isFinite(yMin) && pts.length > 1;
    if (!hasData) { xMin = 0; xMax = 1; yMin = -1; yMax = 1; }
    if (this.xKey === "t") xMax = Math.max(xMax, xMin + 0.5);
    // Solución del modelo matemático (FEATURES.mathModels) frente a t: cubre lo medido y se adelanta un
    // poco (predicción), así se distingue de los datos aunque coincida con ellos
    const theory = hasData ? this.theorySamples(xMin, xMax + Math.max(0.5, 0.2 * (xMax - xMin))) : [];
    if (theory.length) xMax += Math.max(0.5, 0.2 * (xMax - xMin));
    for (const tc of theory) for (const p of tc.pts) if (p) { if (p[1] < yMin) yMin = p[1]; if (p[1] > yMax) yMax = p[1]; }
    if (xMax - xMin < 1e-9) { xMin -= 0.5; xMax += 0.5; }
    if (yMax - yMin < 1e-9) { yMin -= 0.5; yMax += 0.5; }
    const padY = (yMax - yMin) * 0.08;
    yMin -= padY;
    yMax += padY;
    if (this.xKey !== "t") {
      const padX = (xMax - xMin) * 0.05;
      xMin -= padX;
      xMax += padX;
    }
    const X = (x) => m.l + ((x - xMin) / (xMax - xMin)) * pw;
    const Y = (v) => m.t + ph - ((v - yMin) / (yMax - yMin)) * ph;

    // Cuadrícula, ejes y marcas
    ctx.font = exporting ? '12px "SF Mono", monospace' : '9px "SF Mono", monospace';
    ctx.lineWidth = 1;
    ctx.strokeStyle = "#efefea";
    ctx.fillStyle = "#777777";
    ctx.textAlign = "right";
    ctx.textBaseline = "middle";
    // Con ángulos en múltiplos de π, las marcas de un eje que sólo muestra ángulos llevan «π»
    const piMode = this.table && this.table.angleUnit === "pi";
    const yPi = piMode && this.series.every((k) => k === "angle");
    const xPi = piMode && this.xKey === "angle";
    const tick = (v, pi) => (pi ? (Math.abs(v) < 1e-12 ? "0" : `${formatTick(v)}π`) : formatTick(v));
    for (const v of niceTicks(yMin, yMax, 5)) {
      const y = Y(v);
      ctx.beginPath(); ctx.moveTo(m.l, y); ctx.lineTo(m.l + pw, y); ctx.stroke();
      ctx.fillText(tick(v, yPi), m.l - 5, y);
    }
    ctx.textAlign = "center";
    ctx.textBaseline = "top";
    for (const x of niceTicks(xMin, xMax, 6)) {
      const px = X(x);
      ctx.beginPath(); ctx.moveTo(px, m.t); ctx.lineTo(px, m.t + ph); ctx.stroke();
      ctx.fillText(tick(x, xPi), px, m.t + ph + 4);
    }
    ctx.strokeStyle = "#111111";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(m.l, m.t); ctx.lineTo(m.l, m.t + ph); ctx.lineTo(m.l + pw, m.t + ph);
    ctx.stroke();
    if (yMin < 0 && yMax > 0) {
      ctx.strokeStyle = "rgba(17,17,17,0.3)";
      ctx.beginPath(); ctx.moveTo(m.l, Y(0)); ctx.lineTo(m.l + pw, Y(0)); ctx.stroke();
    }
    ctx.fillStyle = "#333333";
    ctx.textAlign = "right";
    ctx.textBaseline = "top";
    ctx.fillText(this.labels[this.xKey] || "t (s)", m.l + pw, m.t + ph + (exporting ? 20 : 15));

    // Curvas del modelo (discontinuas, del color de su magnitud, bajo las medidas)
    for (const tc of theory) {
      ctx.save();
      ctx.strokeStyle = SERIES_COLORS[tc.i];
      ctx.globalAlpha = 0.6;
      ctx.lineWidth = exporting ? 2 : 1.4;
      ctx.setLineDash(exporting ? [8, 5] : [5, 4]);
      ctx.beginPath();
      let on = false;
      for (const p of tc.pts) {
        if (!p) { on = false; continue; }
        if (!on) { ctx.moveTo(X(p[0]), Y(p[1])); on = true; } else ctx.lineTo(X(p[0]), Y(p[1]));
      }
      ctx.stroke();
      ctx.restore();
    }

    // Curvas
    if (hasData) {
      this.series.forEach((k, i) => {
        ctx.strokeStyle = SERIES_COLORS[i];
        ctx.lineWidth = exporting ? 2.4 : 1.6;
        ctx.beginPath();
        let started = false;
        for (const p of pts) {
          const x = xOf(p);
          const y = p.v[k];
          if (x === null || x === undefined || y === null || y === undefined) { started = false; continue; }
          if (!started) { ctx.moveTo(X(x), Y(y)); started = true; } else ctx.lineTo(X(x), Y(y));
        }
        ctx.stroke();
        // Punto actual
        const last = pts[pts.length - 1];
        if (last && xOf(last) !== null && last.v[k] !== null && last.v[k] !== undefined) {
          ctx.fillStyle = SERIES_COLORS[i];
          ctx.beginPath(); ctx.arc(X(xOf(last)), Y(last.v[k]), 2.6, 0, Math.PI * 2); ctx.fill();
        }
      });
    } else {
      ctx.fillStyle = "#999999";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("Pulsa reproducir para registrar datos", m.l + pw / 2, m.t + ph / 2);
    }

    if (exporting) {
      // Título (objeto) y leyenda con colores
      const tgt = this.targetSelect && this.targetSelect.selectedOptions[0] ? this.targetSelect.selectedOptions[0].textContent : "";
      ctx.fillStyle = "#111111";
      ctx.textAlign = "left";
      ctx.textBaseline = "alphabetic";
      ctx.font = 'bold 15px "SF Mono", monospace';
      ctx.fillText(tgt, m.l, 24);
      ctx.font = '12px "SF Mono", monospace';
      let lx = m.l;
      this.series.forEach((k, i) => {
        ctx.fillStyle = SERIES_COLORS[i];
        ctx.fillRect(lx, 39, 16, 3);
        ctx.fillStyle = "#333333";
        const txt = this.labels[k] || k;
        ctx.fillText(txt, lx + 22, 44);
        lx += 22 + ctx.measureText(txt).width + 22;
      });
      ctx.fillStyle = "#999999";
      ctx.textAlign = "right";
      ctx.font = '10px "SF Mono", monospace';
      ctx.fillText("Laboratorio de Física 2D", W - m.r, 24);
    }
  }

  /** Puntos de las curvas del modelo para las magnitudes elegidas (sólo frente a t), en las unidades de la gráfica */
  theorySamples(t0, t1) {
    if (this.xKey !== "t" || !this.theoryCurves) return [];
    let curves = [];
    try { curves = this.theoryCurves() || []; } catch (e) { curves = []; }
    const unit = this.table ? this.table.angleUnit : "deg";
    const out = [];
    this.series.forEach((k, i) => {
      const c = curves.find((q) => q.id === this.targetId && q.key === k);
      if (!c) return;
      const conv = k === "angle" ? (unit === "rad" ? Math.PI / 180 : unit === "pi" ? 1 / 180 : 1) : 1;
      const n = 240;
      const pts = [];
      for (let j = 0; j <= n; j++) {
        const t = t0 + ((t1 - t0) * j) / n;
        let v = null;
        try { v = c.f(t); } catch (e) { v = null; }
        pts.push(v === null || v === undefined || !isFinite(v) ? null : [t, v * conv]);
      }
      if (pts.some(Boolean)) out.push({ i, pts });
    });
    this._theoryShown = out.length > 0;
    return out;
  }

  /** Datos de la gráfica (t, eje X y curvas) en CSV */
  exportCSV() {
    if (this.points.length === 0) return this.flash("Sin datos");
    const keys = ["t"];
    if (this.xKey !== "t") keys.push(this.xKey);
    for (const k of this.series) if (!keys.includes(k)) keys.push(k);
    const head = keys.map((k) => `"${I18N.t(k === "t" ? "t (s)" : this.labels[k] || k).replace(/"/g, '""')}"`).join(",");
    const rows = this.keyRows(keys);
    const lines = [head];
    for (const r of rows) {
      lines.push(keys.map((k) => {
        const v = r[k];
        return v === null || v === undefined || !isFinite(v) ? "" : (+v.toFixed(6)).toString();
      }).join(","));
    }
    const blob = new Blob(["\ufeff" + lines.join("\n")], { type: "text/csv;charset=utf-8;" });
    saveFile(blob, `${this.fileBase()}.csv`, "text/csv");
    this.flash(`${rows.length} puntos: ceros, máximos y medios`);
  }

  /**
   * Puntos clave para graficar en Excel: bien espaciados y en los instantes que importan.
   *  · inicio y final;
   *  · ceros de cada curva (instante exacto, interpolado);
   *  · máximos y mínimos de cada curva;
   *  · los dos lados de cada salto brusco (choques);
   *  · entre cada par de esos instantes, puntos medios a intervalos iguales (al menos uno; más si el
   *    tramo es largo), de modo que ningún hueco supere 1/24 de la duración total.
   * Los valores en esos instantes se interpolan de los datos registrados (≈ 30 muestras por segundo).
   */
  keyRows(keys) {
    const P = this.points;
    const n = P.length;
    if (n <= 3) return P.map((p) => this.rowAt(p, keys));
    const cols = keys.filter((k) => k !== "t");
    const T = P.map((p) => p.t);
    const val = (k, i) => {
      const v = P[i].v[k];
      return v === null || v === undefined || !isFinite(v) ? null : v;
    };
    const rng = {};
    for (const k of cols) {
      let lo = Infinity, hi = -Infinity;
      for (let i = 0; i < n; i++) { const v = val(k, i); if (v !== null) { if (v < lo) lo = v; if (v > hi) hi = v; } }
      rng[k] = hi > lo ? hi - lo : 1;
    }
    // Instantes clave con prioridad: cero exacto (3) > máximo/mínimo, salto, inicio/final (2) > punto medio (1).
    // Dos instantes más cercanos que media muestra son el mismo suceso (p. ej. a_t = 0 cuando v_t es máxima):
    // se conserva el de mayor prioridad.
    const eps = 0.6 * ((T[n - 1] - T[0]) / (n - 1));
    const marks = []; // { t, pr, row }
    const addT = (t, row = null, pr = row ? 3 : 2) => {
      const near = marks.find((m) => Math.abs(m.t - t) < eps);
      if (!near) { marks.push({ t, pr, row }); return; }
      if (pr > near.pr) { near.t = t; near.pr = pr; near.row = row; }
    };
    addT(T[0]);
    addT(T[n - 1]);
    const jumps = [];
    for (const k of this.series) {
      // Máximos y mínimos significativos (el mayor/menor en ±3 muestras y que sobresale > 0.3 % del rango)
      for (let i = 1; i < n - 1; i++) {
        const a = val(k, i - 1), b = val(k, i), c = val(k, i + 1);
        if (a === null || b === null || c === null) continue;
        const isMax = b > a && b >= c, isMin = b < a && b <= c;
        if (!isMax && !isMin) continue;
        let lo = Infinity, hi = -Infinity;
        for (let j = Math.max(0, i - 3); j <= Math.min(n - 1, i + 3); j++) { const v = val(k, j); if (v === null) continue; if (v < lo) lo = v; if (v > hi) hi = v; }
        if (isMax ? b >= hi && b - lo > 0.003 * rng[k] : b <= lo && hi - b > 0.003 * rng[k]) addT(T[i]);
      }
      for (let i = 1; i < n; i++) {
        const a = val(k, i - 1), b = val(k, i);
        if (a === null || b === null) { if (a === null && b !== null) addT(T[i]); else if (a !== null && b === null) addT(T[i - 1]); continue; }
        // Ceros: instante exacto del cruce
        if (a * b < 0) addT(T[i - 1] + (T[i] - T[i - 1]) * (a / (a - b)), this.interpRow(P[i - 1], P[i], a / (a - b), keys, k));
        else if (b === 0) addT(T[i]);
        // Saltos bruscos: ambos lados
        if (Math.abs(b - a) > 0.08 * rng[k]) { addT(T[i - 1]); addT(T[i]); jumps.push(T[i - 1]); }
      }
    }
    // Puntos medios a intervalos iguales entre instantes clave
    const base = marks.map((m) => m.t).sort((x, y) => x - y);
    const maxGap = (T[n - 1] - T[0]) / 24;
    for (let j = 0; j < base.length - 1; j++) {
      const t0 = base[j], t1 = base[j + 1];
      if (jumps.some((tj) => Math.abs(tj - t0) < 1e-9)) continue; // no rellenar dentro de un salto
      const parts = Math.max(2, Math.ceil((t1 - t0) / maxGap));
      if (t1 - t0 < 1e-6) continue;
      for (let q = 1; q < parts; q++) addT(t0 + ((t1 - t0) * q) / parts, null, 1);
    }
    // Valores en cada instante (interpolados de las muestras registradas)
    const rows = [];
    let i = 0;
    marks.sort((x, y) => x.t - y.t);
    for (const m of marks) {
      const t = m.t;
      const forced = m.row;
      if (forced) { rows.push(forced); continue; }
      while (i < n - 2 && T[i + 1] < t) i++;
      const f = Math.max(0, Math.min(1, (t - T[i]) / ((T[i + 1] - T[i]) || 1)));
      const r = this.interpRow(P[i], P[i + 1], f, keys, null);
      r.t = t;
      rows.push(r);
    }
    return rows;
  }

  rowAt(p, keys) {
    const r = {};
    for (const k of keys) r[k] = k === "t" ? p.t : p.v[k];
    return r;
  }

  /** Fila interpolada entre dos muestras (el cruce por cero de "zeroKey" queda exactamente en 0) */
  interpRow(p0, p1, f, keys, zeroKey) {
    const r = {};
    for (const k of keys) {
      const a = k === "t" ? p0.t : p0.v[k];
      const b = k === "t" ? p1.t : p1.v[k];
      r[k] = a === null || b === null || a === undefined || b === undefined ? null : a + (b - a) * f;
    }
    if (zeroKey) r[zeroKey] = 0;
    return r;
  }

  /** La gráfica como imagen PNG (con título y leyenda) */
  exportPNG() {
    if (this.points.length === 0) return this.flash("Sin datos");
    const W = 1200;
    const H = 700;
    const k = 2;
    const c = document.createElement("canvas");
    c.width = W * k;
    c.height = H * k;
    const ctx = c.getContext("2d");
    ctx.setTransform(k, 0, 0, k, 0, 0);
    this.paint(ctx, W, H, true);
    c.toBlob((blob) => {
      if (!blob) return this.flash("No se pudo exportar");
      saveFile(blob, `${this.fileBase()}.png`, "image/png");
      this.flash("Imagen exportada");
    }, "image/png");
  }

  fileBase() {
    const name = this.targetId === "system" ? "sistema" : this.targetId;
    return `grafica_${name}_${this.series.join("-")}_vs_${this.xKey}`.replace(/[^\w.-]+/g, "_");
  }

  /** Mensaje breve en la leyenda (sin ventanas emergentes) */
  flash(msg) {
    const el = document.getElementById("graph-flash");
    if (!el) return;
    el.textContent = msg;
    clearTimeout(this._flashT);
    this._flashT = setTimeout(() => (el.textContent = ""), 1800);
  }
}

function niceTicks(min, max, count) {
  const span = max - min;
  if (!(span > 0)) return [min];
  const raw = span / count;
  const mag = Math.pow(10, Math.floor(Math.log10(raw)));
  const norm = raw / mag;
  const step = (norm < 1.5 ? 1 : norm < 3 ? 2 : norm < 7 ? 5 : 10) * mag;
  const ticks = [];
  for (let v = Math.ceil(min / step) * step; v <= max + 1e-9; v += step) ticks.push(Math.abs(v) < step * 1e-6 ? 0 : v);
  return ticks;
}

function formatTick(v) {
  const a = Math.abs(v);
  if (a >= 1000 || (a > 0 && a < 0.01)) return v.toExponential(1);
  if (a >= 100) return v.toFixed(0);
  if (a >= 10) return v.toFixed(1);
  return v.toFixed(2);
}
