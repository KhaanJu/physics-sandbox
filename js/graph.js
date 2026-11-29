/**
 * ============================================================================
 * graph.js — Gráfica en tiempo real de magnitudes físicas frente al tiempo
 * Reutiliza las magnitudes de la tabla de datos (mismo objeto medido y unidades SI).
 * ============================================================================
 */

export class GraphPanel {
  constructor(engine, tableManager) {
    this.engine = engine;
    this.table = tableManager;
    this.isOpen = false;
    this.targetId = "system";
    this.key1 = "em";
    this.key2 = "";
    this.points = [];
    this.maxPoints = 3600;
    this.sampleEvery = 2;
    this._stepCounter = 0;
  }

  initDOM() {
    this.panel = document.getElementById("graph-panel");
    this.canvas = document.getElementById("graph-canvas");
    this.targetSelect = document.getElementById("graph-target-select");
    this.var1Select = document.getElementById("graph-var1-select");
    this.var2Select = document.getElementById("graph-var2-select");
    this.readout = document.getElementById("graph-readout");
    if (!this.panel || !this.canvas) return;
    this.ctx = this.canvas.getContext("2d");

    const btnTool = document.getElementById("btn-tool-graph");
    const btnClose = document.getElementById("btn-close-graph");
    const btnClear = document.getElementById("btn-graph-clear");
    if (btnTool) btnTool.addEventListener("click", () => (this.isOpen ? this.close() : this.open()));
    if (btnClose) btnClose.addEventListener("click", () => this.close());
    if (btnClear) btnClear.addEventListener("click", () => this.clear());

    if (this.targetSelect) {
      this.targetSelect.addEventListener("change", (e) => {
        this.targetId = e.target.value;
        this.updateVarOptions(true);
        this.clear();
      });
    }
    if (this.var1Select) {
      this.var1Select.addEventListener("change", (e) => {
        this.key1 = e.target.value;
        this.clear();
      });
    }
    if (this.var2Select) {
      this.var2Select.addEventListener("change", (e) => {
        this.key2 = e.target.value;
        this.clear();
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
    this.draw();
  }

  close() {
    this.isOpen = false;
    if (this.panel) this.panel.classList.add("is-hidden");
    const btn = document.getElementById("btn-tool-graph");
    if (btn) btn.classList.remove("active");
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

  /** Selecciona el objetivo y la(s) magnitud(es) de forma programática (experimentos) */
  setSelection(targetId, key1, key2 = "") {
    this.targetId = targetId;
    this.updateTargetList();
    this.key1 = key1;
    this.key2 = key2;
    this.updateVarOptions(false);
    this.clear();
  }

  updateVarOptions(resetKeys) {
    if (!this.var1Select || !this.table) return;
    const cols = this.table.getColumnsFor(this.targetId).filter((c) => c.key !== "t" && c.key !== "status");
    const keys = cols.map((c) => c.key);
    if (resetKeys || !keys.includes(this.key1)) this.key1 = keys.includes("em") ? "em" : (keys[0] || "");
    if (resetKeys || (this.key2 && !keys.includes(this.key2))) this.key2 = "";
    const opts = cols.map((c) => `<option value="${c.key}">${c.label}</option>`).join("");
    this.var1Select.innerHTML = opts;
    this.var1Select.value = this.key1;
    if (this.var2Select) {
      this.var2Select.innerHTML = `<option value="">— ninguna —</option>` + opts;
      this.var2Select.value = this.key2;
    }
    this.labels = {};
    cols.forEach((c) => (this.labels[c.key] = c.label));
  }

  clear() {
    this.points = [];
    this.draw();
  }

  /** Muestra una magnitud tras cada paso de simulación */
  onSimulationStep() {
    if (!this.isOpen) return;
    this._stepCounter++;
    if (this._stepCounter % this.sampleEvery !== 0) return;
    const t = this.engine.simulationTime;
    const vals = this.table.extractValuesFromEngine(t, this.targetId);
    if (!vals) return;
    const a = parseFloat(vals[this.key1]);
    const b = this.key2 ? parseFloat(vals[this.key2]) : null;
    const last = this.points[this.points.length - 1];
    if (last && t < last.t - 1e-9) this.truncateTo(t);
    this.points.push({ t, a: isNaN(a) ? null : a, b: b === null || isNaN(b) ? null : b });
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
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, W, H);

    const m = { l: 50, r: 10, t: 12, b: 26 };
    const pw = W - m.l - m.r;
    const ph = H - m.t - m.b;
    const pts = this.points;

    let tMin = 0, tMax = 1, yMin = -1, yMax = 1;
    if (pts.length > 1) {
      tMin = pts[0].t;
      tMax = Math.max(pts[pts.length - 1].t, tMin + 0.5);
      yMin = Infinity;
      yMax = -Infinity;
      for (const p of pts) {
        for (const v of [p.a, p.b]) {
          if (v === null) continue;
          if (v < yMin) yMin = v;
          if (v > yMax) yMax = v;
        }
      }
      if (!isFinite(yMin)) { yMin = -1; yMax = 1; }
      if (yMax - yMin < 1e-6) { yMin -= 0.5; yMax += 0.5; }
      const pad = (yMax - yMin) * 0.08;
      yMin -= pad;
      yMax += pad;
    }
    const X = (t) => m.l + ((t - tMin) / (tMax - tMin)) * pw;
    const Y = (v) => m.t + ph - ((v - yMin) / (yMax - yMin)) * ph;

    // Cuadrícula y ejes
    ctx.font = '9px "SF Mono", monospace';
    ctx.strokeStyle = "rgba(17,17,17,0.08)";
    ctx.lineWidth = 1;
    ctx.fillStyle = "#555555";
    const yTicks = niceTicks(yMin, yMax, 5);
    ctx.textAlign = "right";
    ctx.textBaseline = "middle";
    for (const v of yTicks) {
      const y = Y(v);
      ctx.beginPath();
      ctx.moveTo(m.l, y);
      ctx.lineTo(m.l + pw, y);
      ctx.stroke();
      ctx.fillText(formatTick(v), m.l - 4, y);
    }
    const tTicks = niceTicks(tMin, tMax, 6);
    ctx.textAlign = "center";
    ctx.textBaseline = "top";
    for (const t of tTicks) {
      const x = X(t);
      ctx.beginPath();
      ctx.moveTo(x, m.t);
      ctx.lineTo(x, m.t + ph);
      ctx.stroke();
      ctx.fillText(formatTick(t), x, m.t + ph + 4);
    }
    ctx.strokeStyle = "#111111";
    ctx.lineWidth = 1.2;
    ctx.strokeRect(m.l, m.t, pw, ph);
    if (yMin < 0 && yMax > 0) {
      ctx.strokeStyle = "rgba(17,17,17,0.35)";
      ctx.beginPath();
      ctx.moveTo(m.l, Y(0));
      ctx.lineTo(m.l + pw, Y(0));
      ctx.stroke();
    }
    ctx.fillStyle = "#333333";
    ctx.textAlign = "right";
    ctx.fillText("t (s)", m.l + pw, m.t + ph + 14);

    // Series
    const drawSeries = (key, color, dashed) => {
      ctx.strokeStyle = color;
      ctx.lineWidth = 1.6;
      ctx.setLineDash(dashed ? [5, 3] : []);
      ctx.beginPath();
      let started = false;
      for (const p of pts) {
        const v = p[key];
        if (v === null) { started = false; continue; }
        const x = X(p.t);
        const y = Y(v);
        if (!started) { ctx.moveTo(x, y); started = true; } else ctx.lineTo(x, y);
      }
      ctx.stroke();
      ctx.setLineDash([]);
    };
    if (pts.length > 1) {
      drawSeries("a", "#111111", false);
      if (this.key2) drawSeries("b", "#1565c0", true);
    } else {
      ctx.fillStyle = "#888888";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("Presiona ▶ para registrar datos", m.l + pw / 2, m.t + ph / 2);
    }

    if (this.readout) {
      const last = pts[pts.length - 1];
      const l1 = this.labels ? this.labels[this.key1] : this.key1;
      const l2 = this.key2 && this.labels ? this.labels[this.key2] : "";
      let txt = `━ ${l1}: ${last && last.a !== null ? last.a.toFixed(3) : "—"}`;
      if (this.key2) txt += `   ┅ ${l2}: ${last && last.b !== null ? last.b.toFixed(3) : "—"}`;
      this.readout.textContent = txt;
    }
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
