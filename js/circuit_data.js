/**
 * ============================================================================
 * circuit_data.js — Tabla de datos y gráfica X–Y del espacio «Circuitos»
 *
 * Un circuito de corriente continua no cambia con el tiempo: los datos se toman cambiando un valor
 * (ε, r, R…) y registrando un punto cada vez, como en el laboratorio real. Cada punto guarda TODAS
 * las magnitudes del circuito en ese momento; la tabla muestra las elegidas y la gráfica representa
 * una frente a otra (p. ej. V frente a I para la resistencia interna de una pila).
 *
 *  - «Registrar punto» (o Intro) añade una fila; «Automático» registra un punto cada vez que se
 *    confirma un cambio (al soltar la barra de un valor, abrir un interruptor…).
 *  - La fila «ahora» y el punto hueco de la gráfica muestran el estado actual.
 *  - Copiar (para pegar en una hoja de cálculo), CSV y PNG.
 *
 * Forma parte del espacio de circuitos: se quita con él (FEATURES.circuits = false).
 * ============================================================================
 */

import { saveFile, showToast } from "./table.js";

/** Magnitudes de cada tipo de elemento: [clave, símbolo, unidad, es parámetro] */
const CD_QTY = {
  battery: [["emf", "ε", "V", true], ["r", "r", "Ω", true], ["V", "V", "V"], ["I", "I", "A"], ["P", "P", "W"]],
  resistor: [["R", "R", "Ω", true], ["V", "V", "V"], ["I", "I", "A"], ["P", "P", "W"]],
  bulb: [["R", "R", "Ω", true], ["V", "V", "V"], ["I", "I", "A"], ["P", "P", "W"]],
  diode: [["V", "V", "V"], ["I", "I", "A"], ["P", "P", "W"]],
  led: [["V", "V", "V"], ["I", "I", "A"], ["P", "P", "W"]],
  capacitor: [["C", "C", "F", true], ["V", "V", "V"], ["I", "I", "A"], ["Q", "Q", "C"]],
  ammeter: [["I", "I", "A"]],
  voltmeter: [["V", "V", "V"]],
  ohmmeter: [["R", "R", "Ω"]],
  psu: [["Vset", "Vset", "V", true], ["Ilim", "Ilim", "A", true], ["V", "V", "V"], ["I", "I", "A"], ["P", "P", "W"]],
  fuse: [["I", "I", "A"]]
};
const CD_ORDER = ["psu", "fuse", "battery", "resistor", "bulb", "diode", "led", "capacitor", "ammeter", "voltmeter", "ohmmeter"];
const CD_TIME = { name: "t", type: "time" }; // el tiempo (con condensadores el circuito cambia solo)
const CD_SAMPLE = 0.25; // s entre puntos automáticos mientras se cargan los condensadores
const CD_MAX_ROWS = 500;

const cdTr = (s) => (typeof I18N !== "undefined" ? I18N.t(s) : s);
const cdEsc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const cdFmt = (v) => {
  if (v === undefined || v === null || !isFinite(v)) return "—";
  const a = Math.abs(v);
  const s = a !== 0 && (a < 1e-3 || a >= 1e5) ? v.toExponential(3) : a >= 100 ? v.toFixed(2) : v.toFixed(4).replace(/(\.\d*?)0+$/, "$1").replace(/\.$/, "");
  return s.replace(/^-/, "−");
};

/** Marcas «redondas» para un eje entre lo y hi */
function cdTicks(lo, hi, n = 5) {
  if (!(hi > lo)) { hi = lo + 1; }
  const raw = (hi - lo) / n;
  const p = Math.pow(10, Math.floor(Math.log10(raw)));
  const step = [1, 2, 2.5, 5, 10].map((k) => k * p).find((s) => s >= raw) || 10 * p;
  const out = [];
  for (let v = Math.ceil(lo / step) * step; v <= hi + step * 1e-9; v += step) out.push(Math.abs(v) < step * 1e-9 ? 0 : v);
  return { ticks: out, step };
}

const CD_ICON = '<svg class="ico" viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 2.5v11h11"/><circle cx="5.5" cy="10" r=".9" fill="currentColor"/><circle cx="8" cy="8" r=".9" fill="currentColor"/><circle cx="10.5" cy="6.5" r=".9" fill="currentColor"/><circle cx="12.5" cy="4" r=".9" fill="currentColor"/></svg>';

export class CircuitData {
  constructor(ws) {
    this.ws = ws;
    this.rows = []; // cada fila: { clave: valor } con todas las magnitudes en ese momento
    this.cols = []; // claves elegidas «nombre.magnitud»
    this.x = null;
    this.y = null;
    this.auto = false;
    this.build();
  }

  static icon() { return CD_ICON; }

  build() {
    const p = document.createElement("aside");
    p.className = "hud-panel cw-panel cw-data is-hidden";
    p.id = "cw-data";
    p.setAttribute("aria-label", "Datos del circuito");
    p.innerHTML = `
      <div class="panel-header cw-panel-header"><div class="panel-header-left"><span class="panel-bubble" title="Datos — toca para abrir">${CD_ICON}</span><span class="panel-header-title">DATOS</span></div>
        <div class="panel-header-right"><button type="button" class="panel-ctrl-btn" data-min="cw-data" title="Minimizar / Expandir">—</button><button type="button" class="panel-ctrl-btn" data-close="cw-data" title="Cerrar">✕</button></div></div>
      <div class="panel-body cwd-body">
        <div class="cwd-title">Magnitudes de la tabla</div>
        <div class="cwd-qty" id="cwd-qty"></div>
        <div class="cwd-actions">
          <button type="button" class="schematic-btn cwd-rec" id="cwd-rec" title="Añadir una fila con los valores actuales [Intro]">● Registrar punto</button>
          <label class="cwd-auto" title="Registrar un punto cada vez que cambias un valor (al soltar la barra), abres o cierras un interruptor…"><input type="checkbox" id="cwd-auto"> Automático</label>
        </div>
        <div class="cwd-table-wrap"><table class="schematic-data-table cwd-table"><thead id="cwd-head"></thead><tbody id="cwd-rows"></tbody></table></div>
        <div class="cwd-graph-ctl"><label>Y <select id="cwd-y" aria-label="Magnitud del eje Y"></select></label><label>frente a X <select id="cwd-x" aria-label="Magnitud del eje X"></select></label></div>
        <canvas class="cwd-canvas" id="cwd-canvas" aria-label="Gráfica de los datos"></canvas>
        <div class="cwd-files">
          <button type="button" class="schematic-btn" id="cwd-copy" title="Copiar la tabla para pegarla en una hoja de cálculo">Copiar</button>
          <button type="button" class="schematic-btn" id="cwd-csv" title="Guardar la tabla como archivo CSV">CSV</button>
          <button type="button" class="schematic-btn" id="cwd-png" title="Guardar la gráfica como imagen PNG">PNG</button>
          <button type="button" class="schematic-btn cw-del" id="cwd-clear" title="Borrar todos los puntos registrados">Vaciar</button>
        </div>
        <p class="cw-help">Cambia un valor (por ejemplo R) y registra un punto cada vez. La fila «ahora» y el punto hueco muestran el estado actual.</p>
      </div>`;
    this.ws.root.appendChild(p);
    this.panel = p;
    const $ = (id) => p.querySelector("#" + id);
    this.$ = $;
    this.canvas = $("cwd-canvas");
    $("cwd-rec").addEventListener("click", () => this.record(true));
    $("cwd-auto").addEventListener("change", (e) => { this.auto = e.target.checked; });
    $("cwd-x").addEventListener("change", (e) => { this.x = e.target.value; this.drawGraph(); });
    $("cwd-y").addEventListener("change", (e) => { this.y = e.target.value; this.drawGraph(); });
    $("cwd-copy").addEventListener("click", () => this.copy());
    $("cwd-csv").addEventListener("click", () => this.exportCSV());
    $("cwd-png").addEventListener("click", () => this.exportPNG());
    $("cwd-clear").addEventListener("click", () => { this.rows = []; this.refresh(); });
    $("cwd-qty").addEventListener("click", (e) => {
      const b = e.target.closest("[data-k]");
      if (!b) return;
      const k = b.dataset.k;
      if (this.cols.includes(k)) this.cols = this.cols.filter((c) => c !== k);
      else this.cols.push(k);
      this.refresh();
    });
    $("cwd-rows").addEventListener("click", (e) => {
      const b = e.target.closest("[data-del]");
      if (!b) return;
      this.rows.splice(+b.dataset.del, 1);
      this.refresh();
    });
    if (typeof ResizeObserver !== "undefined") new ResizeObserver(() => this.drawGraph()).observe(this.canvas);
  }

  get open() { return !this.panel.classList.contains("is-hidden"); }

  toggle() {
    const p = this.panel;
    p.classList.toggle("is-hidden");
    p.classList.remove("is-minimized");
    if (this.open) {
      if (!this.cols.length && !this.rows.length) this.preset(this.ws.experiment);
      else this.refresh();
    }
    return this.open;
  }

  /* ------------------------------------------------ magnitudes del circuito */
  /** Todas las magnitudes medibles: [{ key, el, q, sym, unit, param }] */
  available() {
    const out = [];
    const els = this.ws.elements.filter((e) => CD_QTY[e.type] && e.name)
      .sort((p, q) => CD_ORDER.indexOf(p.type) - CD_ORDER.indexOf(q.type) || String(p.name).localeCompare(String(q.name), undefined, { numeric: true }));
    const seen = new Set();
    if (this.ws.hasCaps && this.ws.hasCaps()) out.push({ key: "t", el: CD_TIME, q: "t", sym: "t", unit: "s", param: false });
    // Lectura del multímetro (su unidad depende del selector)
    const dmm = this.ws.dmm;
    if (dmm && dmm.visible) out.push({ key: "DMM.L", el: { name: "DMM", type: "dmm" }, q: "L", sym: "lectura", unit: dmm.unitLabel(), param: false });
    for (const el of els) {
      if (seen.has(el.name)) continue; // nombres repetidos: sólo el primero
      seen.add(el.name);
      for (const [q, sym, unit, param] of CD_QTY[el.type]) out.push({ key: `${el.name}.${q}`, el, q, sym, unit, param: !!param });
    }
    return out;
  }

  label(key) {
    if (key === "t") return "t (s)";
    if (key === "DMM.L") return `DMM (${this.ws.dmm ? this.ws.dmm.unitLabel() : ""})`;
    const [name, q] = key.split(".");
    const el = this.ws.byName(name);
    const def = el && CD_QTY[el.type] ? CD_QTY[el.type].find((d) => d[0] === q) : null;
    return def ? `${name} ${def[1]} (${def[2]})` : `${name} ${q}`;
  }

  /** Valor actual de una magnitud (pilas: V entre bornes y P que entregan, como en «Mediciones») */
  value(key) {
    if (key === "t") return this.ws.simTime;
    if (key === "DMM.L") return this.ws.dmm ? this.ws.dmm.value() : undefined;
    const [name, q] = key.split(".");
    const el = this.ws.byName(name);
    if (!el) return undefined;
    if (el.type !== "ohmmeter" && (q === "emf" || q === "r" || q === "R" || q === "C" || q === "Vset" || q === "Ilim")) return el[q];
    const r = this.ws.result(el);
    if (!r) return undefined;
    if (q === "R") return isFinite(r.R) ? r.R : undefined; // óhmetro («OL» no se representa)
    if (q === "Q") return r.Q;
    const bat = el.type === "battery" || el.type === "psu";
    if (q === "V") return bat ? -r.V : r.V;
    if (q === "I") return r.I;
    if (q === "P") return bat ? -r.P : r.P;
    return undefined;
  }

  snapshot() {
    const row = {};
    for (const a of this.available()) row[a.key] = this.value(a.key);
    return row;
  }

  /** Columnas y ejes iniciales: los del experimento o, si no hay, las lecturas de los medidores */
  preset(def) {
    const d = def && def.data;
    const avail = this.available().map((a) => a.key);
    if (d) {
      this.cols = d.cols.filter((k) => avail.includes(k));
      this.x = d.x; this.y = d.y;
    } else {
      const av = this.available();
      let cols = av.filter((a) => a.el.type === "ammeter" || a.el.type === "voltmeter").map((a) => a.key);
      if (cols.length < 2) {
        // Sin medidores: ε de la primera pila frente a I y V de la primera carga
        const bat = av.find((a) => a.el.type === "battery" && a.q === "emf");
        const load = av.find((a) => a.el.type === "bulb" || a.el.type === "resistor");
        cols = [bat && bat.key, ...cols, load && `${load.el.name}.I`, load && `${load.el.name}.V`].filter((k, i, arr) => k && arr.indexOf(k) === i);
      }
      // Con condensadores: frente al tiempo, empezando por el voltaje del primer condensador
      const cap = av.find((a) => a.el.type === "capacitor" && a.q === "V");
      if (cap) cols = ["t", cap.key, ...cols].filter((k, i, arr) => arr.indexOf(k) === i);
      this.cols = cols;
      this.x = this.y = null;
    }
    this.rows = [];
    this.refresh();
  }

  /* ------------------------------------------------ registro */
  record(manual = false) {
    if (this.ws.solution && this.ws.solution.short) { if (manual) showToast("Hay un cortocircuito: no se registra el punto", 2200); return; }
    const row = this.snapshot();
    const last = this.rows[this.rows.length - 1];
    if (!manual && last && this.cols.every((k) => last[k] === row[k])) return; // nada cambió
    if (this.rows.length >= CD_MAX_ROWS) this.rows.shift();
    this.rows.push(row);
    this.refresh();
    if (manual) {
      const b = this.$("cwd-rec");
      b.classList.add("is-flash");
      setTimeout(() => b.classList.remove("is-flash"), 250);
    }
  }

  /** Con condensadores: en modo automático, un punto cada CD_SAMPLE s de tiempo simulado */
  onTick() {
    if (!this.auto) return;
    const t = this.ws.simTime;
    if (this._lastT === undefined || t < this._lastT || t - this._lastT >= CD_SAMPLE - 1e-9) {
      this._lastT = t;
      this.record(false);
    }
  }

  /** Llamado por el espacio tras cada cambio confirmado */
  onCommit() {
    if (this.auto) this.record(false);
  }

  /** Llamado tras cada cálculo: actualiza la fila «ahora» y el punto actual */
  onSolve() {
    if (!this.open || this.panel.classList.contains("is-minimized")) return;
    const sig = this.available().map((a) => a.key).join("|");
    if (sig !== this._sig) { this.refresh(); return; } // se añadió, quitó o renombró un elemento
    const live = this.$("cwd-live");
    if (live) live.innerHTML = this.liveCells();
    else this.renderTable();
    this.drawGraph();
  }

  /* ------------------------------------------------ interfaz */
  refresh() {
    if (!this.open) return;
    this._sig = this.available().map((a) => a.key).join("|");
    this.renderQty();
    this.renderTable();
    this.renderAxes();
    this.drawGraph();
  }

  renderQty() {
    const byEl = new Map();
    for (const a of this.available()) {
      if (!byEl.has(a.el.name)) byEl.set(a.el.name, []);
      byEl.get(a.el.name).push(a);
    }
    this.$("cwd-qty").innerHTML = byEl.size ? [...byEl].map(([name, list]) => `<div class="cwd-qrow"><span class="cwd-el">${cdEsc(name)}</span>${list.map((a) => `<button type="button" class="cwd-chip${this.cols.includes(a.key) ? " active" : ""}${a.param ? " is-param" : ""}" data-k="${cdEsc(a.key)}" aria-pressed="${this.cols.includes(a.key)}" title="${cdEsc(this.label(a.key))}${a.param ? " — valor que ajustas" : " — medición"}">${cdEsc(a.sym)}</button>`).join("")}</div>`).join("")
      : `<div class="cw-help">${cdEsc(cdTr("Coloca componentes con nombre (pilas, resistencias, bombillas, medidores) para elegir sus magnitudes."))}</div>`;
  }

  liveCells() {
    return `<td class="cwd-n">${cdEsc(cdTr("ahora"))}</td>${this.cols.map((k) => `<td>${cdFmt(this.value(k))}</td>`).join("")}<td></td>`;
  }

  renderTable() {
    this.cols = this.cols.filter((k) => (k === "t" ? this.ws.hasCaps() : k === "DMM.L" ? this.ws.dmm && this.ws.dmm.visible : this.ws.byName(k.split(".")[0])));
    this.$("cwd-head").innerHTML = `<tr><th>#</th>${this.cols.map((k) => `<th>${cdEsc(this.label(k))}</th>`).join("")}<th></th></tr>`;
    const body = this.rows.map((r, i) => `<tr><td class="cwd-n">${i + 1}</td>${this.cols.map((k) => `<td>${cdFmt(r[k])}</td>`).join("")}<td><button type="button" class="cwd-del" data-del="${i}" title="Quitar este punto" aria-label="Quitar este punto">✕</button></td></tr>`).join("");
    this.$("cwd-rows").innerHTML = `<tr class="cwd-live" id="cwd-live">${this.liveCells()}</tr>` + body;
    const wrap = this.panel.querySelector(".cwd-table-wrap");
    wrap.scrollTop = wrap.scrollHeight;
  }

  renderAxes() {
    const opts = this.cols;
    if (!opts.includes(this.x)) this.x = opts[0] || null;
    if (!opts.includes(this.y)) this.y = opts.find((k) => k !== this.x) || opts[0] || null;
    const html = (sel) => opts.map((k) => `<option value="${cdEsc(k)}"${k === sel ? " selected" : ""}>${cdEsc(this.label(k))}</option>`).join("");
    this.$("cwd-x").innerHTML = html(this.x);
    this.$("cwd-y").innerHTML = html(this.y);
  }

  /* ------------------------------------------------ gráfica */
  drawGraph() {
    if (!this.open || this.panel.classList.contains("is-minimized")) return;
    const c = this.canvas;
    const W = Math.max(160, c.clientWidth), H = 170;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    if (c.width !== Math.round(W * dpr) || c.height !== Math.round(H * dpr)) { c.width = Math.round(W * dpr); c.height = Math.round(H * dpr); }
    const ctx = c.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    this.paint(ctx, W, H);
  }

  /** Dibuja la gráfica en un contexto de W×H (se usa también para el PNG) */
  paint(ctx, W, H, title = "") {
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, W, H);
    const X = this.x, Y = this.y;
    const ml = 48, mr = 10, mt = title ? 26 : 10, mb = 30;
    const pw = W - ml - mr, ph = H - mt - mb;
    ctx.font = '9px "SF Mono", monospace';
    ctx.fillStyle = "#777";
    if (title) { ctx.font = 'bold 11px "SF Mono", monospace'; ctx.fillStyle = "#111"; ctx.textAlign = "left"; ctx.textBaseline = "middle"; ctx.fillText(title, ml, 13); ctx.font = '9px "SF Mono", monospace'; }
    if (!X || !Y) {
      ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillStyle = "#777";
      ctx.fillText(cdTr("Elige al menos dos magnitudes"), W / 2, H / 2);
      return;
    }
    const pts = this.rows.map((r) => ({ x: r[X], y: r[Y] })).filter((p) => isFinite(p.x) && isFinite(p.y));
    const now = { x: this.value(X), y: this.value(Y) };
    const all = pts.concat(isFinite(now.x) && isFinite(now.y) ? [now] : []);
    let x0 = Math.min(...all.map((p) => p.x), 0), x1 = Math.max(...all.map((p) => p.x), 0);
    let y0 = Math.min(...all.map((p) => p.y), 0), y1 = Math.max(...all.map((p) => p.y), 0);
    if (!all.length) { x0 = 0; x1 = 1; y0 = 0; y1 = 1; }
    // Solución del modelo matemático para estos ejes (FEATURES.mathModels): cubre lo medido y un 25 % más
    const model = this.ws.mathModel ? this.ws.mathModel() : null;
    const curve = model && model.curvas ? model.curvas.find((c) => c.x === X && c.y === Y) : null;
    let theory = null;
    if (curve && all.length) {
      const xs = all.map((p) => p.x);
      let xa = X === "t" ? 0 : Math.min(...xs), xb = Math.max(...xs);
      if (xb - xa < 1e-12) { xa = X === "t" ? 0 : xb * 0.5; xb = xb > 0 ? xb * 1.5 : xb + 1; }
      xb += 0.25 * (xb - xa);
      theory = [];
      for (let i = 0; i <= 160; i++) {
        const x = xa + ((xb - xa) * i) / 160;
        let y = null;
        try { y = curve.f(x); } catch (e) { y = null; }
        theory.push(isFinite(x) && y !== null && isFinite(y) ? { x, y } : null);
      }
      for (const p of theory) if (p) { x0 = Math.min(x0, p.x); x1 = Math.max(x1, p.x); y0 = Math.min(y0, p.y); y1 = Math.max(y1, p.y); }
    }
    if (x1 - x0 < 1e-12) { x1 = x0 + 1; }
    if (y1 - y0 < 1e-12) { y1 = y0 + 1; }
    const tx = cdTicks(x0, x1), ty = cdTicks(y0, y1);
    x0 = Math.min(x0, tx.ticks[0]); x1 = Math.max(x1, tx.ticks[tx.ticks.length - 1]);
    y0 = Math.min(y0, ty.ticks[0]); y1 = Math.max(y1, ty.ticks[ty.ticks.length - 1]);
    const sx = (v) => ml + ((v - x0) / (x1 - x0)) * pw;
    const sy = (v) => mt + ph - ((v - y0) / (y1 - y0)) * ph;
    // Cuadrícula y marcas
    ctx.strokeStyle = "rgba(17,17,17,0.08)";
    ctx.lineWidth = 1;
    ctx.fillStyle = "#666";
    ctx.textAlign = "center"; ctx.textBaseline = "top";
    for (const v of tx.ticks) { const x = Math.round(sx(v)) + 0.5; ctx.beginPath(); ctx.moveTo(x, mt); ctx.lineTo(x, mt + ph); ctx.stroke(); ctx.fillText(cdFmt(v), x, mt + ph + 3); }
    ctx.textAlign = "right"; ctx.textBaseline = "middle";
    for (const v of ty.ticks) { const y = Math.round(sy(v)) + 0.5; ctx.beginPath(); ctx.moveTo(ml, y); ctx.lineTo(ml + pw, y); ctx.stroke(); ctx.fillText(cdFmt(v), ml - 4, y); }
    // Ejes (los ceros, si están dentro)
    ctx.strokeStyle = "rgba(17,17,17,0.55)";
    if (y0 <= 0 && y1 >= 0) { const y = Math.round(sy(0)) + 0.5; ctx.beginPath(); ctx.moveTo(ml, y); ctx.lineTo(ml + pw, y); ctx.stroke(); }
    if (x0 <= 0 && x1 >= 0) { const x = Math.round(sx(0)) + 0.5; ctx.beginPath(); ctx.moveTo(x, mt); ctx.lineTo(x, mt + ph); ctx.stroke(); }
    ctx.strokeStyle = "rgba(17,17,17,0.3)";
    ctx.strokeRect(ml + 0.5, mt + 0.5, pw, ph);
    // Nombres de los ejes
    ctx.fillStyle = "#333";
    ctx.textAlign = "right"; ctx.textBaseline = "bottom";
    ctx.fillText(this.label(X), ml + pw, H - 1);
    ctx.save(); ctx.translate(10, mt); ctx.rotate(-Math.PI / 2); ctx.textAlign = "right"; ctx.textBaseline = "middle"; ctx.fillText(this.label(Y), 0, 0); ctx.restore();
    // Curva del modelo (discontinua, bajo los puntos)
    if (theory) {
      ctx.save();
      ctx.beginPath(); ctx.rect(ml, mt, pw, ph); ctx.clip();
      ctx.strokeStyle = "rgba(17,17,17,0.55)";
      ctx.lineWidth = 1.3;
      ctx.setLineDash([5, 4]);
      ctx.beginPath();
      let on = false;
      for (const p of theory) {
        if (!p) { on = false; continue; }
        if (!on) { ctx.moveTo(sx(p.x), sy(p.y)); on = true; } else ctx.lineTo(sx(p.x), sy(p.y));
      }
      ctx.stroke();
      ctx.restore();
      // Leyenda abajo a la izquierda (el nombre del eje X va a la derecha)
      ctx.fillStyle = "rgba(17,17,17,0.6)";
      ctx.textAlign = "left"; ctx.textBaseline = "bottom";
      ctx.fillText(cdTr("- - modelo"), ml, H - 1);
    }
    // Puntos registrados (unidos en orden de x) y punto actual (hueco)
    const sorted = [...pts].sort((p, q) => p.x - q.x);
    if (sorted.length > 1) {
      ctx.strokeStyle = "rgba(21,101,192,0.55)";
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      sorted.forEach((p, i) => (i ? ctx.lineTo(sx(p.x), sy(p.y)) : ctx.moveTo(sx(p.x), sy(p.y))));
      ctx.stroke();
    }
    ctx.fillStyle = "#1565c0";
    for (const p of pts) { ctx.beginPath(); ctx.arc(sx(p.x), sy(p.y), 3.2, 0, Math.PI * 2); ctx.fill(); }
    if (isFinite(now.x) && isFinite(now.y)) {
      ctx.strokeStyle = "#e65100"; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.arc(sx(now.x), sy(now.y), 4.5, 0, Math.PI * 2); ctx.stroke();
    }
  }

  /* ------------------------------------------------ exportar */
  tableText(sep) {
    const cols = this.cols;
    const q = (s) => (sep === "," ? `"${String(s).replace(/"/g, '""')}"` : String(s));
    const lines = [["#"].concat(cols.map((k) => cdTr(this.label(k)))).map(q).join(sep)];
    this.rows.forEach((r, i) => lines.push([i + 1].concat(cols.map((k) => (isFinite(r[k]) ? +r[k].toPrecision(8) : ""))).join(sep)));
    return lines.join("\n");
  }

  fileBase() {
    const exp = this.ws.experiment;
    return (exp ? exp.id : "circuito") + "_datos";
  }

  async copy() {
    if (!this.rows.length) return showToast("No hay puntos registrados", 1800);
    const text = this.tableText("\t");
    try {
      await navigator.clipboard.writeText(text);
      showToast(`${this.rows.length} filas copiadas`, 1800);
    } catch (e) {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand && document.execCommand("copy");
      document.body.removeChild(ta);
      showToast(ok ? `${this.rows.length} filas copiadas` : "No se pudo copiar", 1800);
    }
  }

  exportCSV() {
    if (!this.rows.length) return showToast("No hay puntos registrados", 1800);
    saveFile(new Blob(["﻿" + this.tableText(",")], { type: "text/csv;charset=utf-8" }), `${this.fileBase()}.csv`, "text/csv");
  }

  exportPNG() {
    if (!this.x || !this.y) return showToast("Elige al menos dos magnitudes", 1800);
    const W = 900, H = 560, s = 1;
    const c = document.createElement("canvas");
    c.width = W * s; c.height = H * s;
    const ctx = c.getContext("2d");
    ctx.scale(s * 1.6, s * 1.6);
    const exp = this.ws.experiment;
    this.paint(ctx, W / 1.6, H / 1.6, `${cdTr(this.label(this.y))} ${cdTr("frente a")} ${cdTr(this.label(this.x))}${exp ? " · " + cdTr(exp.title) : ""}`);
    c.toBlob((blob) => { if (blob) saveFile(blob, `${this.fileBase()}.png`, "image/png"); }, "image/png");
  }
}
