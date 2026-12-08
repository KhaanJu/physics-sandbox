/**
 * ============================================================================
 * circuit_lab.js — Espacio de trabajo «Circuitos» (corriente continua)
 *
 * Es un espacio aparte del laboratorio de mecánica, ondas y campos: tiene su propia hoja (cuadrícula),
 * sus propios componentes, su propio motor (js/circuit_solver.js) y sus experimentos
 * (js/circuit_experiments.js). Al entrar se oculta todo lo demás y al salir vuelve tal como estaba:
 * no se pueden mezclar objetos de un espacio con los del otro.
 *
 * Se comparte con el resto: guardar/abrir .phys (con workspace: "circuits"), los enlaces para compartir,
 * el idioma y el estilo visual.
 *
 * Es reversible: FEATURES.circuits = false en js/features.js (y node build.js) lo quita por completo.
 * Para eliminarlo del todo: borrar js/circuit_*.js, sus líneas en build.js, la llamada initCircuits y
 * el desvío de archivos «circuits» en js/lab_ui.js, y el bloque «Circuitos» de style.css.
 * ============================================================================
 */

import { solveCircuit, splitWiresAtTerminals, CIRCUIT_TYPES, SHORT_CURRENT } from "./circuit_solver.js";
import { CIRCUIT_EXPERIMENTS } from "./circuit_experiments.js";
import { encodeShare, SHARE_PREFIX, PHYS_FORMAT, PHYS_VERSION, sceneFileName } from "./scene_io.js";
import { saveFile, showToast } from "./table.js";

const GRID = 40; // px de mundo por celda de la cuadrícula
const MAX_ELEMENTS = 2000;

const C_TOOLS = [
  { id: "select", label: "Seleccionar", title: "Seleccionar, mover y cambiar valores. Toca un interruptor para abrirlo o cerrarlo. Arrastra el fondo para desplazar la hoja" },
  { id: "wire", label: "Cable", title: "Cable: arrastra de un punto de la cuadrícula a otro" },
  { id: "battery", label: "Pila", title: "Pila: toca para colocarla o arrástrala de su borne − a su borne +" },
  { id: "resistor", label: "Resistencia", title: "Resistencia: toca para colocarla o arrástrala entre dos puntos" },
  { id: "bulb", label: "Bombilla", title: "Bombilla: brilla según la potencia que recibe" },
  { id: "switch", label: "Interruptor", title: "Interruptor: con «Seleccionar», tócalo para abrirlo o cerrarlo" },
  { id: "ammeter", label: "Amperímetro", title: "Amperímetro: se conecta en serie y mide la corriente" },
  { id: "voltmeter", label: "Voltímetro", title: "Voltímetro: se conecta en paralelo y mide la diferencia de potencial" },
  { id: "delete", label: "Borrar", title: "Borrar: toca un elemento para quitarlo" }
];
const C_DEFAULTS = { wire: {}, battery: { emf: 6, r: 0 }, resistor: { R: 10 }, bulb: { R: 10, Pnom: 3.6 }, switch: { closed: true }, ammeter: {}, voltmeter: {} };
const C_PREFIX = { battery: "ε", resistor: "R", bulb: "L", switch: "S", ammeter: "A", voltmeter: "V", wire: "" };
const C_TYPE_NAME = { wire: "Cable", battery: "Pila", resistor: "Resistencia", bulb: "Bombilla", switch: "Interruptor", ammeter: "Amperímetro", voltmeter: "Voltímetro" };
const C_ORDER = ["battery", "resistor", "bulb", "switch", "ammeter", "voltmeter", "wire"];

/** Iconos de la paleta (SVG en línea con el trazo de la interfaz) */
const C_ICONS = {
  select: '<path d="M4 2.5v10.5l2.8-2.6 2 4.1 1.6-.8-2-4h3.9z"/>',
  wire: '<path d="M2 12 14 4"/><circle cx="2.5" cy="11.7" r="1.3"/><circle cx="13.5" cy="4.3" r="1.3"/>',
  battery: '<path d="M1 8h5M10 8h5M6 4v8M10 6v4"/>',
  resistor: '<path d="M1 8h2.5l1-3 2 6 2-6 2 6 1-3H15"/>',
  bulb: '<circle cx="8" cy="8" r="4.5"/><path d="M1 8h2.5M12.5 8H15M5 5l6 6M11 5l-6 6"/>',
  switch: '<path d="M1 10h3.5M11.5 10H15M4.5 10 11 5.5"/><circle cx="4.5" cy="10" r="1"/><circle cx="11.5" cy="10" r="1"/>',
  ammeter: '<circle cx="8" cy="8" r="5"/><path d="M6 10.5 8 5l2 5.5M6.7 8.8h2.6"/>',
  voltmeter: '<circle cx="8" cy="8" r="5"/><path d="M6 5.3 8 10.5l2-5.2"/>',
  delete: '<path d="M3 4.5h10M6 4.5V3h4v1.5M4.5 4.5l.7 9h5.6l.7-9"/>'
};
/** Iconos de la barra superior y del selector de espacio */
const CW_UI_ICONS = {
  flask: '<path d="M6 2.5h4M7 2.5v4L3.6 12.6a1 1 0 0 0 .9 1.4h7a1 1 0 0 0 .9-1.4L9 6.5v-4M5 10h6"/>',
  save: '<path d="M8 2v8M4.5 6.5 8 10l3.5-3.5M2.5 12v1.5h11V12"/>',
  open: '<path d="M2 4h4l1.3 1.5H14V13H2z"/>',
  share: '<circle cx="4" cy="8" r="1.6"/><circle cx="12" cy="4" r="1.6"/><circle cx="12" cy="12" r="1.6"/><path d="M5.4 7.2l5.2-2.4M5.4 8.8l5.2 2.4"/>',
  undo: '<path d="M5 3.5 2.5 6 5 8.5"/><path d="M2.5 6H10a3.5 3.5 0 0 1 0 7H6"/>',
  redo: '<path d="M11 3.5 13.5 6 11 8.5"/><path d="M13.5 6H6a3.5 3.5 0 0 0 0 7h4"/>',
  pot: '<path d="M2 13.5h12"/><path d="M3.5 13.5v-3M6.5 13.5V8M9.5 13.5V5.5M12.5 13.5V3"/>',
  clear: '<path d="M6 13.5h7.5M2.8 9.8 8.6 4l4 4-5.5 5.5H5.3z"/>',
  guide: '<path d="M8 4c-1.5-1-3.5-1.3-5.5-1v10c2-.3 4 0 5.5 1 1.5-1 3.5-1.3 5.5-1V3c-2-.3-4 0-5.5 1zM8 4v10"/>',
  lab: '<path d="M2.5 2.5h11M8 2.5l3 8"/><circle cx="11.4" cy="11.6" r="2"/>',
  circuits: '<path d="M1 8h2.5l1-3 2 6 2-6 2 6 1-3H15"/>'
};
const uiIcon = (k) => `<svg class="ico" viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${CW_UI_ICONS[k]}</svg>`;
const LS_WS = "lab.workspace", LS_CIRCUIT = "lab.circuit";
const lsGet = (k) => { try { return localStorage.getItem(k); } catch (e) { return null; } };
const lsSet = (k, v) => { try { localStorage.setItem(k, v); } catch (e) { /* sin almacenamiento */ } };
const svgIcon = (id) => `<svg class="ico" viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${C_ICONS[id] || ""}</svg>`;

const bubbleIcon = (k) => `<svg class="ico" viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${k === "table" ? '<rect x="2" y="3" width="12" height="10"/><path d="M2 6.5h12M6 3v10"/>' : '<path d="M3 2.5h7.5L13 5v8.5H3z"/><path d="M5.5 7h5M5.5 9.5h5"/>'}</svg>`;
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const tr = (s) => (typeof I18N !== "undefined" ? I18N.t(s) : s);
const fmtNum = (v, dec = 3) => (v === null || v === undefined || !isFinite(v) ? "—" : (Math.abs(v) < 0.5 * Math.pow(10, -dec) ? 0 : v).toFixed(dec).replace(/^-/, "−"));
const samePt = (p, q) => p.x === q.x && p.y === q.y;

let C_ID = 0;
const newId = () => `ce${Date.now().toString(36)}${(C_ID++).toString(36)}`;

/** Elementos de un archivo, enlace o guardado: se descarta lo que no encaja y se acotan los valores */
function sanitizeElements(raw) {
  if (!Array.isArray(raw)) return [];
  const num = (v, lo, hi, def) => (typeof v === "number" && isFinite(v) ? Math.max(lo, Math.min(hi, v)) : def);
  const pt = (p) => (p && typeof p.x === "number" && typeof p.y === "number" && isFinite(p.x) && isFinite(p.y) && Math.abs(p.x) < 1e5 && Math.abs(p.y) < 1e5 ? { x: Math.round(p.x), y: Math.round(p.y) } : null);
  const els = [];
  for (const r of raw.slice(0, MAX_ELEMENTS)) {
    if (!r || typeof r !== "object" || !CIRCUIT_TYPES.includes(r.type)) continue;
    const a = pt(r.a), b = pt(r.b);
    if (!a || !b || samePt(a, b)) continue;
    const d = C_DEFAULTS[r.type];
    const e = { id: newId(), type: r.type, name: typeof r.name === "string" ? r.name.slice(0, 12) : "", a, b };
    if ("emf" in d) e.emf = num(r.emf, -1000, 1000, d.emf);
    if ("r" in d) e.r = num(r.r, 0, 1e6, d.r);
    if ("R" in d) e.R = num(r.R, 1e-3, 1e9, d.R);
    if ("Pnom" in d) e.Pnom = num(r.Pnom, 0.01, 1e4, d.Pnom);
    if ("closed" in d) e.closed = typeof r.closed === "boolean" ? r.closed : d.closed;
    els.push(e);
  }
  return els;
}

/** Color del mapa de potencial: azul (potencial bajo) → rojo (potencial alto) */
const potColor = (k) => `hsl(${Math.round(225 - 225 * Math.max(0, Math.min(1, k)))}, 78%, 46%)`;

export function initCircuits(app) {
  const ws = new CircuitWorkspace(app);
  app.circuits = ws;
  return ws;
}

class CircuitWorkspace {
  constructor(app) {
    this.app = app;
    this.active = false;
    this.elements = [];
    this.experiment = null;
    this.tool = "select";
    this.selected = null;
    this.camera = { x: 0, y: 0, zoom: 1 };
    this.solution = null;
    this.undoStack = [];
    this.redoStack = [];
    this.current = null;
    this.drag = null;
    this.pointers = new Map();
    this._lastFrame = 0;
    this.buildDOM();
    this.bindEvents();
    this.injectEntryPoints();
    this.restoreSaved();
    this.$("cw-pot").setAttribute("aria-pressed", String(!!this.showPot));
    this.$("cw-pot").classList.toggle("active", !!this.showPot);
    this.solve();
    this.current = this.serialize();
    // Si la última vez se trabajaba en circuitos, se vuelve allí (un enlace compartido de mecánica lo anula)
    if (lsGet(LS_WS) === "circuits") setTimeout(() => { if (!this.active) this.enter({ instant: true }); }, 0);
  }

  /** Circuito guardado automáticamente en este navegador (se recupera al volver a abrir el laboratorio) */
  restoreSaved() {
    const raw = lsGet(LS_CIRCUIT);
    if (!raw || raw.length > 2e6) return;
    try {
      const d = JSON.parse(raw);
      this.elements = sanitizeElements(d && d.elements);
      this.experiment = d && d.experiment ? CIRCUIT_EXPERIMENTS.find((x) => x.id === d.experiment) || null : null;
      this.showPot = !!(d && d.pot);
    } catch (e) { /* guardado dañado: se empieza vacío */ }
  }

  /* ------------------------------------------------------------------ DOM */
  buildDOM() {
    const root = document.createElement("div");
    root.id = "circuit-ws";
    root.className = "cw is-hidden";
    root.setAttribute("aria-label", "Espacio de circuitos");
    root.innerHTML = `
      <canvas class="cw-canvas" id="cw-canvas" aria-label="Hoja de circuitos"></canvas>
      <div class="cw-topbar" role="toolbar" aria-label="Circuitos">
        <div class="cw-dd" id="cw-exp-dd">
          <button type="button" class="cw-btn cw-btn-text" id="cw-exp-btn" aria-expanded="false" title="Cargar un experimento guiado de circuitos">${uiIcon("flask")}<span class="cw-lbl">Experimentos</span><span class="cw-chev">▾</span></button>
          <div class="cw-dd-menu" id="cw-exp-menu" role="menu"></div>
        </div>
        <span class="cw-sep"></span>
        <button type="button" class="cw-btn" id="cw-save" title="Guardar el circuito en un archivo .phys [Ctrl+S]" aria-label="Guardar">${uiIcon("save")}</button>
        <button type="button" class="cw-btn" id="cw-open" title="Abrir un circuito guardado (.phys) [Ctrl+O]" aria-label="Abrir">${uiIcon("open")}</button>
        <button type="button" class="cw-btn" id="cw-share" title="Crear un enlace con el circuito dentro, para compartirlo" aria-label="Compartir">${uiIcon("share")}</button>
        <span class="cw-sep"></span>
        <button type="button" class="cw-btn" id="cw-undo" title="Deshacer [Ctrl+Z]" aria-label="Deshacer">${uiIcon("undo")}</button>
        <button type="button" class="cw-btn" id="cw-redo" title="Rehacer [Ctrl+Y]" aria-label="Rehacer">${uiIcon("redo")}</button>
        <span class="cw-sep"></span>
        <button type="button" class="cw-btn" id="cw-pot" aria-pressed="false" title="Mapa de potencial: colorea los cables según su potencial eléctrico y muestra V en cada tramo [P]" aria-label="Mapa de potencial">${uiIcon("pot")}</button>
        <button type="button" class="cw-btn" id="cw-clear" title="Quitar todos los elementos" aria-label="Limpiar">${uiIcon("clear")}</button>
        <button type="button" class="cw-btn" id="cw-guide-btn" title="Guía del experimento y teoría vs. medición" aria-label="Guía">${uiIcon("guide")}</button>
      </div>
      <div class="cw-palette" id="cw-palette" role="toolbar" aria-label="Componentes">
        ${C_TOOLS.map((t) => `<button type="button" class="cw-tool${t.id === "select" ? " active" : ""}" data-tool="${t.id}" title="${esc(t.title)}">${svgIcon(t.id)}<span>${esc(t.label)}</span></button>`).join("")}
      </div>
      <aside class="hud-panel cw-panel cw-inspector is-hidden" id="cw-inspector" aria-label="Propiedades del elemento">
        <div class="panel-header cw-panel-header"><div class="panel-header-left"><span class="panel-header-title" id="cw-insp-title">ELEMENTO</span></div>
          <div class="panel-header-right"><button type="button" class="panel-ctrl-btn" data-close="cw-inspector" title="Cerrar">✕</button></div></div>
        <div class="panel-body" id="cw-insp-body"></div>
      </aside>
      <aside class="hud-panel cw-panel cw-measure" id="cw-measure" aria-label="Mediciones">
        <div class="panel-header cw-panel-header"><div class="panel-header-left"><span class="panel-bubble" title="Mediciones — toca para abrir">${bubbleIcon("table")}</span><span class="panel-header-title">MEDICIONES</span></div>
          <div class="panel-header-right"><button type="button" class="panel-ctrl-btn" data-min="cw-measure" title="Minimizar / Expandir">—</button></div></div>
        <div class="panel-body">
          <table class="schematic-data-table cw-table"><thead><tr><th>Elemento</th><th>V (V)</th><th>I (A)</th><th>P (W)</th></tr></thead><tbody id="cw-measure-body"></tbody></table>
          <div class="cw-note">Pilas: V entre sus bornes, I que entregan y P que entregan.</div>
        </div>
      </aside>
      <aside class="hud-panel cw-panel cw-guide is-hidden" id="cw-guide" aria-label="Guía de circuitos">
        <div class="panel-header cw-panel-header"><div class="panel-header-left"><span class="panel-bubble" title="Guía — toca para abrir">${bubbleIcon("guide")}</span><span class="panel-header-title" id="cw-guide-title">GUÍA</span></div>
          <div class="panel-header-right"><button type="button" class="panel-ctrl-btn" data-min="cw-guide" title="Minimizar / Expandir">—</button><button type="button" class="panel-ctrl-btn" data-close="cw-guide" title="Cerrar">✕</button></div></div>
        <div class="panel-body guide-body" id="cw-guide-body"></div>
      </aside>
      <div class="cw-warning is-hidden" id="cw-warn" role="alert"></div>
      <div class="cw-hint" id="cw-hint"></div>
      <div class="cw-zoom zoom-controls" aria-label="Zoom de la hoja de circuitos">
        <button type="button" class="zoom-btn" id="cw-zoom-out" title="Alejar">−</button>
        <span class="zoom-val" id="cw-zoom-val">100%</span>
        <button type="button" class="zoom-btn" id="cw-zoom-in" title="Acercar">+</button>
        <button type="button" class="zoom-btn" id="cw-fit" title="Encuadrar el circuito">⤢</button>
      </div>`;
    document.body.appendChild(root);
    this.root = root;
    this.canvas = root.querySelector("#cw-canvas");
    this.ctx = this.canvas.getContext("2d");
    const $ = (id) => root.querySelector("#" + id);
    this.$ = $;
    // Menú de experimentos de circuitos
    $("cw-exp-menu").innerHTML = CIRCUIT_EXPERIMENTS.map((e) => `<button type="button" class="dropdown-item" data-cexp="${e.id}" title="${esc(e.guide.objetivo)}"><span class="item-icon">${esc(e.icon)}</span><span class="item-text">${esc(e.title)}</span></button>`).join("");
  }

  /** Accesos desde el laboratorio principal: botón en la barra y columna «Circuitos» en Experimentos */
  injectEntryPoints() {
    // Selector de espacio: el mismo control, en el mismo sitio, en los dos espacios
    if (!document.getElementById("ws-switch")) {
      const sw = document.createElement("div");
      sw.id = "ws-switch";
      sw.className = "ws-switch";
      sw.setAttribute("role", "tablist");
      sw.setAttribute("aria-label", "Espacio de trabajo");
      sw.innerHTML = `<span class="ws-switch-thumb" aria-hidden="true"></span>
        <button type="button" role="tab" data-ws="lab" aria-selected="true" title="Mecánica, ondas y campos (cada espacio conserva su montaje)">${uiIcon("lab")}<span>Laboratorio</span></button>
        <button type="button" role="tab" data-ws="circuits" aria-selected="false" title="Circuitos eléctricos de corriente continua (cada espacio conserva su montaje)">${uiIcon("circuits")}<span>Circuitos</span></button>`;
      sw.addEventListener("click", (e) => {
        const b = e.target.closest("[data-ws]");
        if (!b) return;
        if (b.dataset.ws === "circuits") this.enter();
        else this.leave();
      });
      document.body.appendChild(sw);
      this.switchEl = sw;
      // Se recoloca cuando cambia el ancho de la ventana o de las barras (idioma, etiquetas visibles…)
      window.addEventListener("resize", () => this.placeSwitch());
      if (typeof ResizeObserver !== "undefined") {
        const ro = new ResizeObserver(() => this.placeSwitch());
        for (const bar of [document.querySelector(".toolbar"), this.root.querySelector(".cw-topbar")]) if (bar) ro.observe(bar);
      }
      requestAnimationFrame(() => this.placeSwitch());
    }
    const menu = document.getElementById("experiments-menu");
    if (menu && !menu.querySelector(".cw-menu-col")) {
      const col = document.createElement("div");
      col.className = "menu-area-column cw-menu-col";
      col.innerHTML = `<div class="menu-area-title">Circuitos</div><div class="menu-category"><div class="menu-category-title">Corriente continua</div>${CIRCUIT_EXPERIMENTS.map((e) => `<button class="dropdown-item" data-cexp="${e.id}" type="button" title="${esc(e.guide.objetivo)}"><span class="item-icon">${esc(e.icon)}</span><span class="item-text">${esc(e.title)}</span></button>`).join("")}</div>`;
      menu.appendChild(col);
      col.querySelectorAll("[data-cexp]").forEach((b) => b.addEventListener("click", (e) => {
        e.stopPropagation();
        const dd = document.getElementById("dropdown-experiments");
        if (dd) dd.classList.remove("is-open");
        this.enter();
        this.loadExperiment(b.dataset.cexp);
      }));
    }
  }

  /* ------------------------------------------------------- entrar / salir */
  enter(opts = {}) {
    if (this.active) return;
    this.active = true;
    const token = (this._switchToken = (this._switchToken || 0) + 1);
    if (this.app.pauseSimulation) this.app.pauseSimulation();
    document.querySelectorAll(".dropdown.is-open").forEach((d) => d.classList.remove("is-open"));
    this.root.classList.remove("is-hidden", "cw-anim-out");
    // El selector pasa a la capa de circuitos (así sus menús quedan por encima de él)
    if (this.switchEl) this.root.appendChild(this.switchEl);
    this.syncSwitch();
    this.placeSwitch();
    const narrow = window.innerWidth <= 640;
    if (narrow && !this._enteredOnce) this.$("cw-measure").classList.add("is-minimized");
    this._enteredOnce = true;
    this.resize();
    if (!this._fitted) { this.fit(); this._fitted = true; }
    this.setHint();
    this.render();
    lsSet(LS_WS, "circuits");
    // Transición: la hoja de circuitos aparece sobre el laboratorio y después se oculta éste
    const done = () => { if (this._switchToken === token && this.active) document.body.classList.add("ws-circuits"); };
    if (opts.instant) done();
    else {
      this.root.classList.remove("cw-anim-in");
      void this.root.offsetWidth;
      this.root.classList.add("cw-anim-in");
      setTimeout(done, 200);
    }
    const loop = (t) => {
      if (!this.active) return;
      this.frame(t);
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  }

  leave() {
    if (!this.active) return;
    this.active = false;
    const token = (this._switchToken = (this._switchToken || 0) + 1);
    this.drag = null;
    this.pointers.clear();
    this.$("cw-exp-dd").classList.remove("is-open");
    document.body.classList.remove("ws-circuits");
    if (this.switchEl) document.body.appendChild(this.switchEl);
    this.syncSwitch();
    this.placeSwitch();
    lsSet(LS_WS, "lab");
    if (this.app.renderer && this.app.engine) {
      if (this.app.renderer.resize) this.app.renderer.resize();
      this.app.renderer.render(this.app.engine, this.app.input);
    }
    // Transición: la hoja de circuitos se desvanece y deja ver el laboratorio
    this.root.classList.remove("cw-anim-in");
    this.root.classList.add("cw-anim-out");
    setTimeout(() => {
      if (this._switchToken !== token || this.active) return;
      this.root.classList.add("is-hidden");
      this.root.classList.remove("cw-anim-out");
    }, 170);
  }

  /**
   * El selector va arriba a la izquierda; si la barra del espacio activo lo tapa, pasa a sólo iconos y,
   * si aun así no cabe, se coloca centrado bajo la barra. Nunca queda debajo de ella.
   */
  placeSwitch() {
    const sw = this.switchEl;
    if (!sw) return;
    const bar = this.active ? this.root.querySelector(".cw-topbar") : document.querySelector(".toolbar");
    sw.classList.remove("is-compact", "is-below");
    sw.style.top = "";
    if (!bar) return;
    const t = bar.getBoundingClientRect();
    if (!t.width) return;
    const hits = () => {
      const a = sw.getBoundingClientRect();
      return a.right + 10 > t.left && a.left < t.right + 10 && a.top < t.bottom + 4 && a.bottom > t.top - 4;
    };
    if (!hits()) return;
    sw.classList.add("is-compact");
    if (!hits()) return;
    sw.classList.remove("is-compact");
    sw.classList.add("is-below");
    sw.style.top = `${Math.round(t.bottom + 8)}px`;
  }

  syncSwitch() {
    const sw = this.switchEl;
    if (!sw) return;
    sw.classList.toggle("is-circuits", this.active);
    sw.querySelectorAll("[data-ws]").forEach((b) => b.setAttribute("aria-selected", String((b.dataset.ws === "circuits") === this.active)));
  }

  /* ------------------------------------------------------------ eventos */
  bindEvents() {
    const $ = this.$;
    $("cw-pot").addEventListener("click", () => this.togglePot());
    $("cw-palette").addEventListener("click", (e) => {
      const b = e.target.closest("[data-tool]");
      if (b) this.setTool(b.dataset.tool);
    });
    const dd = $("cw-exp-dd");
    $("cw-exp-btn").addEventListener("click", (e) => {
      e.stopPropagation();
      dd.classList.toggle("is-open");
      $("cw-exp-btn").setAttribute("aria-expanded", dd.classList.contains("is-open"));
    });
    $("cw-exp-menu").addEventListener("click", (e) => {
      const b = e.target.closest("[data-cexp]");
      if (!b) return;
      dd.classList.remove("is-open");
      this.loadExperiment(b.dataset.cexp);
    });
    document.addEventListener("click", (e) => { if (!dd.contains(e.target)) dd.classList.remove("is-open"); });
    $("cw-save").addEventListener("click", () => this.save());
    $("cw-open").addEventListener("click", () => this.app.pickScene && this.app.pickScene());
    $("cw-share").addEventListener("click", () => this.share());
    $("cw-undo").addEventListener("click", () => this.undo());
    $("cw-redo").addEventListener("click", () => this.redo());
    $("cw-clear").addEventListener("click", () => {
      if (!this.elements.length) return;
      this.elements = [];
      this.experiment = null;
      this.select(null);
      this.changed(true);
      this.renderGuide();
    });
    $("cw-guide-btn").addEventListener("click", () => {
      const g = $("cw-guide");
      g.classList.toggle("is-hidden");
      g.classList.remove("is-minimized");
      this.renderGuide();
    });
    $("cw-zoom-in").addEventListener("click", () => this.zoomAt(1.2));
    $("cw-zoom-out").addEventListener("click", () => this.zoomAt(1 / 1.2));
    $("cw-fit").addEventListener("click", () => this.fit());
    this.root.querySelectorAll("[data-close]").forEach((b) => b.addEventListener("click", () => {
      $(b.dataset.close).classList.add("is-hidden");
      if (b.dataset.close === "cw-inspector") this.select(null);
    }));
    this.root.querySelectorAll("[data-min]").forEach((b) => b.addEventListener("click", () => {
      const p = $(b.dataset.min);
      p.classList.toggle("is-minimized");
      b.textContent = p.classList.contains("is-minimized") ? "□" : "—";
    }));
    this.root.querySelectorAll(".cw-panel-header").forEach((h) => this.makeDraggable(h.closest(".cw-panel"), h));

    // Lienzo
    const c = this.canvas;
    c.addEventListener("pointerdown", (e) => this.onDown(e));
    c.addEventListener("pointermove", (e) => this.onMove(e));
    c.addEventListener("pointerup", (e) => this.onUp(e));
    c.addEventListener("pointercancel", (e) => this.onUp(e, true));
    c.addEventListener("wheel", (e) => {
      e.preventDefault();
      const r = c.getBoundingClientRect();
      this.zoomAt(Math.exp(-e.deltaY * 0.0015), e.clientX - r.left, e.clientY - r.top);
    }, { passive: false });
    c.addEventListener("contextmenu", (e) => e.preventDefault());
    window.addEventListener("resize", () => { if (this.active) { this.resize(); this.render(); } });

    // Teclado: mientras este espacio está activo, sus atajos sustituyen a los del laboratorio principal
    const onKey = (e) => {
      if (!this.active) return;
      e.stopPropagation(); // los atajos del otro espacio no actúan aquí
      if (e.type !== "keydown") return;
      const t = e.target;
      const typing = t && (t.tagName === "TEXTAREA" || (t.tagName === "INPUT" && !["range", "checkbox", "radio", "button"].includes(t.type)));
      const k = (e.key || "").toLowerCase();
      if ((e.ctrlKey || e.metaKey) && !e.altKey) {
        if (k === "s") { e.preventDefault(); this.save(); }
        else if (k === "o") { e.preventDefault(); if (this.app.pickScene) this.app.pickScene(); }
        else if (!typing && k === "z" && !e.shiftKey) { e.preventDefault(); this.undo(); }
        else if (!typing && (k === "y" || (k === "z" && e.shiftKey))) { e.preventDefault(); this.redo(); }
        return;
      }
      if (typing) return;
      if ((k === "delete" || k === "backspace") && this.selected) { e.preventDefault(); this.removeElement(this.selected); }
      else if (k === "r" && this.selected) { e.preventDefault(); this.rotate(this.selected); }
      else if (k === "p") this.togglePot();
      else if (/^[1-9]$/.test(k) && C_TOOLS[+k - 1]) this.setTool(C_TOOLS[+k - 1].id);
      else if (k === "escape") { this.setTool("select"); this.select(null); this.drag = null; this.render(); }
    };
    window.addEventListener("keydown", onKey, true);
    window.addEventListener("keyup", onKey, true);
  }

  /** Ventanas del espacio: se arrastran desde su cabecera */
  makeDraggable(panel, header) {
    let start = null;
    header.addEventListener("pointerdown", (e) => {
      if (e.target.closest("button")) return;
      const r = panel.getBoundingClientRect();
      start = { x: e.clientX, y: e.clientY, l: r.left, t: r.top, moved: false };
      try { header.setPointerCapture(e.pointerId); } catch (err) { /* puntero ya liberado */ }
    });
    header.addEventListener("pointermove", (e) => {
      if (!start) return;
      if (Math.hypot(e.clientX - start.x, e.clientY - start.y) > 4) start.moved = true;
      if (!start.moved) return;
      const l = Math.max(0, Math.min(window.innerWidth - 60, start.l + e.clientX - start.x));
      const t = Math.max(0, Math.min(window.innerHeight - 30, start.t + e.clientY - start.y));
      panel.style.left = `${l}px`;
      panel.style.top = `${t}px`;
      panel.style.right = "auto";
      panel.style.bottom = "auto";
    });
    const end = () => { start = null; };
    header.addEventListener("pointerup", () => {
      // Minimizada (burbuja): un toque sin arrastrar la vuelve a abrir
      const tap = start && !start.moved;
      start = null;
      if (tap && panel.classList.contains("is-minimized")) {
        const btn = header.querySelector("[data-min]");
        if (btn) btn.click();
      }
    });
    header.addEventListener("pointercancel", end);
    header.addEventListener("dblclick", () => {
      const btn = header.querySelector("[data-min]");
      if (btn) btn.click();
    });
  }

  setTool(id) {
    this.tool = id;
    this.root.querySelectorAll(".cw-tool").forEach((b) => b.classList.toggle("active", b.dataset.tool === id));
    this.drag = null;
    this.setHint();
    this.render();
  }

  setHint() {
    const h = this.$("cw-hint");
    const msgs = {
      select: this.elements.length ? "" : "Elige un componente abajo (o a la izquierda) y colócalo en la cuadrícula, o carga un experimento",
      wire: "Arrastra de un punto a otro para tender un cable",
      delete: "Toca un elemento para borrarlo",
      battery: "Toca para colocar la pila o arrastra de su borne − a su borne +"
    };
    const msg = this.tool in msgs ? msgs[this.tool] : "Toca para colocarlo o arrástralo entre dos puntos de la cuadrícula";
    h.textContent = msg;
    h.classList.toggle("is-hidden", !msg);
  }

  /* -------------------------------------------------------- coordenadas */
  resize() {
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const w = window.innerWidth, h = window.innerHeight;
    this.W = w; this.H = h; this.dpr = dpr;
    this.canvas.width = Math.round(w * dpr);
    this.canvas.height = Math.round(h * dpr);
    this.canvas.style.width = `${w}px`;
    this.canvas.style.height = `${h}px`;
  }

  toWorld(sx, sy) {
    const c = this.camera;
    return { x: (sx - c.x) / c.zoom, y: (sy - c.y) / c.zoom };
  }

  toGrid(w) {
    return { x: Math.round(w.x / GRID), y: Math.round(w.y / GRID) };
  }

  screenPos(e) {
    const r = this.canvas.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  }

  zoomAt(f, sx = this.W / 2, sy = this.H / 2) {
    const c = this.camera;
    const z = Math.max(0.3, Math.min(3, c.zoom * f));
    const w = this.toWorld(sx, sy);
    c.zoom = z;
    c.x = sx - w.x * z;
    c.y = sy - w.y * z;
    this.$("cw-zoom-val").textContent = `${Math.round(z * 100)}%`;
    this.render();
  }

  /** Encuadra el circuito (o el origen si la hoja está vacía) dejando sitio a la paleta y las ventanas */
  fit() {
    const W = this.W || window.innerWidth, H = this.H || window.innerHeight;
    const narrow = W <= 640;
    const left = narrow ? 24 : 110, top = narrow ? 90 : 80, right = narrow ? 78 : 370, bottom = narrow ? 90 : 40;
    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    for (const e of this.elements) for (const p of [e.a, e.b]) {
      minX = Math.min(minX, p.x); maxX = Math.max(maxX, p.x); minY = Math.min(minY, p.y); maxY = Math.max(maxY, p.y);
    }
    if (!isFinite(minX)) { minX = 0; maxX = 10; minY = 0; maxY = 6; }
    const bw = (maxX - minX + 2) * GRID, bh = (maxY - minY + 2) * GRID;
    const z = Math.max(0.4, Math.min(1.6, Math.min((W - left - right) / bw, (H - top - bottom) / bh)));
    const c = this.camera;
    c.zoom = z;
    c.x = left + (W - left - right) / 2 - ((minX + maxX) / 2) * GRID * z;
    c.y = top + (H - top - bottom) / 2 - ((minY + maxY) / 2) * GRID * z;
    this.$("cw-zoom-val").textContent = `${Math.round(z * 100)}%`;
    this.render();
  }

  /* -------------------------------------------------------- selección */
  hitTest(w) {
    const tol = 10 / this.camera.zoom;
    let best = null, bestD = Infinity, bestEnd = null;
    for (let i = this.elements.length - 1; i >= 0; i--) {
      const e = this.elements[i];
      const A = { x: e.a.x * GRID, y: e.a.y * GRID }, B = { x: e.b.x * GRID, y: e.b.y * GRID };
      const dx = B.x - A.x, dy = B.y - A.y;
      const L2 = dx * dx + dy * dy || 1;
      const t = Math.max(0, Math.min(1, ((w.x - A.x) * dx + (w.y - A.y) * dy) / L2));
      let d = Math.hypot(w.x - (A.x + t * dx), w.y - (A.y + t * dy));
      const symR = e.type === "wire" ? 0 : 16;
      // Los componentes se eligen antes que los cables que pasan por el mismo sitio
      if (e.type !== "wire") d -= 4;
      if (d < tol + symR * (t > 0.3 && t < 0.7 ? 1 : 0) && d < bestD) {
        bestD = d; best = e;
        const dA = Math.hypot(w.x - A.x, w.y - A.y), dB = Math.hypot(w.x - B.x, w.y - B.y);
        bestEnd = dA < tol ? "a" : dB < tol ? "b" : null;
      }
    }
    return best ? { el: best, end: bestEnd } : null;
  }

  select(e) {
    this.selected = e;
    this.renderInspector();
    this.render();
  }

  /* -------------------------------------------------------- puntero */
  onDown(e) {
    if (!this.active) return;
    try { this.canvas.setPointerCapture(e.pointerId); } catch (err) { /* puntero ya liberado */ }
    const s = this.screenPos(e);
    this.pointers.set(e.pointerId, s);
    if (this.pointers.size === 2) {
      // Dos dedos: zoom y desplazamiento
      const [p1, p2] = [...this.pointers.values()];
      this.drag = { kind: "pinch", d0: Math.hypot(p1.x - p2.x, p1.y - p2.y), z0: this.camera.zoom, c0: { ...this.camera }, m0: { x: (p1.x + p2.x) / 2, y: (p1.y + p2.y) / 2 } };
      return;
    }
    if (this.pointers.size > 2) return;
    const w = this.toWorld(s.x, s.y);
    const g = this.toGrid(w);
    const hit = this.hitTest(w);
    this.downAt = s;
    this.moved = false;
    if (this.tool === "select") {
      if (hit && hit.end) this.drag = { kind: "end", el: hit.el, which: hit.end, g0: { ...hit.el[hit.end] } };
      else if (hit) this.drag = { kind: "move", el: hit.el, g0: g, a0: { ...hit.el.a }, b0: { ...hit.el.b }, attached: this.attachedWires(hit.el) };
      else this.drag = { kind: "pan", s0: s, c0: { ...this.camera } };
      this.downHit = hit;
    } else if (this.tool === "delete") {
      this.drag = { kind: "pan", s0: s, c0: { ...this.camera } };
      this.downHit = hit;
    } else {
      this.drag = { kind: "place", type: this.tool, start: g, cur: g };
      this.downHit = null;
    }
    this.render();
  }

  onMove(e) {
    if (!this.active) return;
    const s = this.screenPos(e);
    if (this.pointers.has(e.pointerId)) this.pointers.set(e.pointerId, s);
    const d = this.drag;
    if (!d) {
      const w = this.toWorld(s.x, s.y);
      this.hoverPt = this.toGrid(w);
      if (this.tool === "select" || this.tool === "delete") {
        const hit = e.pointerType === "touch" ? null : this.hitTest(w);
        const hv = hit ? hit.el : null;
        this.canvas.style.cursor = !hit ? (this.tool === "select" ? "grab" : "default") : this.tool === "delete" ? "pointer" : hit.end ? "crosshair" : hv.type === "switch" ? "pointer" : "move";
        if (hv !== this.hover) { this.hover = hv; this.render(); }
      } else {
        this.canvas.style.cursor = "crosshair";
        this.render();
      }
      return;
    }
    if (d.kind === "pinch") {
      if (this.pointers.size < 2) return;
      const [p1, p2] = [...this.pointers.values()];
      const z = Math.max(0.3, Math.min(3, d.z0 * Math.hypot(p1.x - p2.x, p1.y - p2.y) / Math.max(1, d.d0)));
      const m = { x: (p1.x + p2.x) / 2, y: (p1.y + p2.y) / 2 };
      const wx = (d.m0.x - d.c0.x) / d.c0.zoom, wy = (d.m0.y - d.c0.y) / d.c0.zoom;
      this.camera.zoom = z;
      this.camera.x = m.x - wx * z;
      this.camera.y = m.y - wy * z;
      this.$("cw-zoom-val").textContent = `${Math.round(z * 100)}%`;
      this.render();
      return;
    }
    if (this.downAt && Math.hypot(s.x - this.downAt.x, s.y - this.downAt.y) > 4) this.moved = true;
    const g = this.toGrid(this.toWorld(s.x, s.y));
    if (d.kind === "pan") {
      this.camera.x = d.c0.x + (s.x - d.s0.x);
      this.camera.y = d.c0.y + (s.y - d.s0.y);
    } else if (d.kind === "place") {
      d.cur = g;
      d.free = e.shiftKey;
      // El primer tramo del arrastre decide por dónde dobla el cable (horizontal o vertical primero)
      if (!d.axis && !samePt(g, d.start)) d.axis = Math.abs(g.x - d.start.x) >= Math.abs(g.y - d.start.y) ? "h" : "v";
    } else if (d.kind === "move" && this.moved) {
      const dx = g.x - d.g0.x, dy = g.y - d.g0.y;
      d.el.a = { x: d.a0.x + dx, y: d.a0.y + dy };
      d.el.b = { x: d.b0.x + dx, y: d.b0.y + dy };
      // Los cables unidos a sus bornes lo siguen (como gomas)
      for (const at of d.attached) at.w[at.end] = { x: at.p0.x + dx, y: at.p0.y + dy };
      this.solve();
    } else if (d.kind === "end" && this.moved) {
      const other = d.which === "a" ? d.el.b : d.el.a;
      // Los componentes se mantienen horizontales o verticales; los cables pueden ir en diagonal
      const p = d.el.type === "wire" ? g : Math.abs(g.x - other.x) >= Math.abs(g.y - other.y) ? { x: g.x, y: other.y } : { x: other.x, y: g.y };
      if (!samePt(p, other)) { d.el[d.which] = p; this.solve(); }
    }
    this.render();
  }

  onUp(e, cancel = false) {
    if (!this.active) return;
    this.pointers.delete(e.pointerId);
    const d = this.drag;
    if (!d) return;
    if (d.kind === "pinch") { if (this.pointers.size === 0) this.drag = null; return; }
    this.drag = null;
    if (cancel) { this.render(); return; }
    if (d.kind === "place") {
      const segs = this.placeRoute(d);
      if (!segs.length) { this.render(); return; }
      // Pila arrastrada: de su borne − (inicio) a su borne + (final)
      let el = null;
      for (const sg of segs) el = this.addElement(d.type, sg.a, sg.b);
      if (d.type !== "wire") this.select(el);
      this.changed(true);
      return;
    }
    if (!this.moved) {
      const hit = this.downHit;
      if (this.tool === "delete") { if (hit) this.removeElement(hit.el); else this.render(); return; }
      if (hit) {
        if (hit.el.type === "switch") { hit.el.closed = !hit.el.closed; this.select(hit.el); this.changed(true); return; }
        this.select(hit.el);
      } else this.select(null);
      return;
    }
    if (d.kind === "move" || d.kind === "end") this.changed(true);
    this.render();
  }

  /**
   * Tramos que se crearán al soltar: los componentes quedan horizontales o verticales (un toque coloca
   * uno de 2 celdas); los cables doblan en ángulo recto (con Mayús, recto en diagonal).
   */
  placeRoute(d) {
    const a = d.start, c = d.cur;
    if (d.type !== "wire") {
      if (samePt(a, c)) return [{ a: { x: a.x - 1, y: a.y }, b: { x: a.x + 1, y: a.y } }];
      const b = Math.abs(c.x - a.x) >= Math.abs(c.y - a.y) ? { x: c.x, y: a.y } : { x: a.x, y: c.y };
      return [{ a, b }];
    }
    if (samePt(a, c)) return [];
    if (d.free || a.x === c.x || a.y === c.y) return [{ a, b: c }];
    const corner = (d.axis || "h") === "h" ? { x: c.x, y: a.y } : { x: a.x, y: c.y };
    return [{ a, b: corner }, { a: corner, b: c }];
  }

  togglePot() {
    this.showPot = !this.showPot;
    this.$("cw-pot").setAttribute("aria-pressed", String(this.showPot));
    this.$("cw-pot").classList.toggle("active", this.showPot);
    this.persist();
    this.render();
  }

  /** Cables cuyos extremos coinciden con los bornes del elemento (se mueven con él) */
  attachedWires(el) {
    if (el.type === "wire") return [];
    const out = [];
    for (const w of this.elements) {
      if (w === el || w.type !== "wire") continue;
      for (const end of ["a", "b"]) if (samePt(w[end], el.a) || samePt(w[end], el.b)) out.push({ w, end, p0: { ...w[end] } });
    }
    return out;
  }

  /* -------------------------------------------------------- edición */
  nextName(type) {
    const pre = C_PREFIX[type];
    if (!pre) return "";
    const used = new Set(this.elements.filter((e) => e.type === type).map((e) => e.name));
    let k = 1;
    while (used.has(pre + k)) k++;
    return pre + k;
  }

  addElement(type, a, b, props = {}) {
    const el = { id: newId(), type, name: props.name || this.nextName(type), a: { ...a }, b: { ...b }, ...C_DEFAULTS[type], ...props };
    el.name = props.name !== undefined ? props.name : el.name;
    this.elements.push(el);
    return el;
  }

  removeElement(el) {
    this.elements = this.elements.filter((e) => e !== el);
    if (this.selected === el) this.select(null);
    this.changed(true);
  }

  rotate(el) {
    // Gira 90° alrededor del punto medio (redondeado a la cuadrícula)
    const cx = Math.round((el.a.x + el.b.x) / 2), cy = Math.round((el.a.y + el.b.y) / 2);
    const r = (p) => ({ x: cx - (p.y - cy), y: cy + (p.x - cx) });
    const a = r(el.a), b = r(el.b);
    if (samePt(a, b)) return;
    el.a = a; el.b = b;
    this.changed(true);
  }

  /** Tras cualquier cambio: resuelve, redibuja y (si commit) guarda un paso para deshacer */
  changed(commit = false) {
    if (commit) {
      const r = splitWiresAtTerminals(this.elements, newId);
      if (r.changed) this.elements = r.elements;
    }
    this.solve();
    this.renderInspector(true);
    this.setHint();
    this.render();
    if (commit) this.commit();
  }

  solve() {
    this.solution = solveCircuit(this.elements);
    this.renderMeasurements();
    this.renderGuideLive();
    const warn = this.$("cw-warn");
    if (this.solution && this.solution.short) {
      warn.textContent = tr("⚠ Cortocircuito: la corriente es enorme. Revisa si un cable o un amperímetro une directamente los bornes de una pila.");
      warn.classList.remove("is-hidden");
    } else warn.classList.add("is-hidden");
  }

  result(el) {
    return this.solution && this.solution.results ? this.solution.results.get(el.id) || null : null;
  }

  /* ------------------------------------- acceso para los experimentos */
  byName(name) {
    return this.elements.find((e) => e.name === name) || null;
  }

  reading(name) {
    const e = this.byName(name);
    return e ? this.result(e) : null;
  }

  /* -------------------------------------------------------- deshacer */
  serialize() {
    return JSON.stringify({ experiment: this.experiment ? this.experiment.id : null, elements: this.elements.map((e) => { const o = { ...e }; delete o._phase; return o; }) });
  }

  commit() {
    const s = this.serialize();
    if (s === this.current) return;
    if (this.current !== null) this.undoStack.push(this.current);
    if (this.undoStack.length > 80) this.undoStack.shift();
    this.redoStack.length = 0;
    this.current = s;
    this.syncUndo();
    this.persist();
  }

  persist() {
    if (this.current) lsSet(LS_CIRCUIT, this.current.slice(0, -1) + `,"pot":${this.showPot ? "true" : "false"}}`);
  }

  restore(s) {
    const d = JSON.parse(s);
    this.elements = d.elements;
    this.experiment = d.experiment ? CIRCUIT_EXPERIMENTS.find((x) => x.id === d.experiment) || null : null;
    this.current = s;
    this.selected = null;
    this.changed(false);
    this.persist();
    this.renderGuide();
    this.syncUndo();
  }

  undo() {
    if (!this.undoStack.length) return;
    this.redoStack.push(this.current);
    this.restore(this.undoStack.pop());
    showToast("Deshecho", 1200);
  }

  redo() {
    if (!this.redoStack.length) return;
    this.undoStack.push(this.current);
    this.restore(this.redoStack.pop());
    showToast("Rehecho", 1200);
  }

  syncUndo() {
    this.$("cw-undo").disabled = !this.undoStack.length;
    this.$("cw-redo").disabled = !this.redoStack.length;
  }

  /* -------------------------------------------------------- experimentos */
  loadExperiment(id) {
    const def = CIRCUIT_EXPERIMENTS.find((e) => e.id === id);
    if (!def) return;
    this.elements = [];
    for (const p of def.build()) this.addElement(p.type, p.a, p.b, p);
    this.experiment = def;
    this.selected = null;
    this.setTool("select");
    this.changed(true);
    this.fit();
    const g = this.$("cw-guide");
    g.classList.remove("is-hidden", "is-minimized");
    this.renderGuide();
    if (window.innerWidth <= 640) g.classList.add("is-minimized");
  }

  /* -------------------------------------------------------- archivos */
  fileData() {
    return {
      format: PHYS_FORMAT,
      version: PHYS_VERSION,
      app: "Laboratorio de Física 2D",
      saved: new Date().toISOString(),
      workspace: "circuits",
      experiment: this.experiment ? this.experiment.id : null,
      circuit: { elements: this.elements.map((e) => { const o = { ...e }; delete o._phase; delete o.id; return o; }) },
      view: { camera: { ...this.camera } },
      nodes: [], connectors: [], instruments: []
    };
  }

  save() {
    const text = JSON.stringify(this.fileData(), null, 2);
    saveFile(new Blob([text], { type: "application/json" }), sceneFileName(this.experiment ? this.experiment.title : "circuito"), "application/json");
  }

  async share() {
    if (!this.app.shareUrl || !this.app.shareBaseUrl) return;
    const d = this.fileData();
    delete d.saved; delete d.app;
    try {
      const url = this.app.shareBaseUrl() + SHARE_PREFIX + (await encodeShare(JSON.stringify(d)));
      await this.app.shareUrl(url, `${tr(this.experiment ? this.experiment.title : "Circuito")} · ${tr("Laboratorio de Física 2D")}`);
    } catch (e) {
      showToast("No se pudo crear el enlace");
    }
  }

  /** Abre un circuito de un archivo o enlace (ya validado como .phys). Se descarta lo que no encaja. */
  openData(data, fileName = "") {
    const raw = data && data.circuit && Array.isArray(data.circuit.elements) ? data.circuit.elements : [];
    if (raw.length > MAX_ELEMENTS) { showToast("El circuito tiene demasiados elementos para abrirlo.", 4200); return false; }
    const els = sanitizeElements(raw);
    this.enter();
    this.elements = els;
    this.experiment = data.experiment ? CIRCUIT_EXPERIMENTS.find((x) => x.id === data.experiment) || null : null;
    this.selected = null;
    this.setTool("select");
    this.changed(true);
    const cam = data.view && data.view.camera;
    if (cam && isFinite(cam.x) && isFinite(cam.y) && isFinite(cam.zoom)) {
      this.camera = { x: cam.x, y: cam.y, zoom: Math.max(0.3, Math.min(3, cam.zoom)) };
      this.$("cw-zoom-val").textContent = `${Math.round(this.camera.zoom * 100)}%`;
      this.render();
    } else this.fit();
    this.renderGuide();
    showToast(fileName ? `Circuito abierto «${fileName}»` : "Circuito abierto");
    return true;
  }

  /* -------------------------------------------------------- paneles */
  renderInspector(valuesOnly = false) {
    const panel = this.$("cw-inspector");
    const el = this.selected;
    if (!el || !this.elements.includes(el)) { panel.classList.add("is-hidden"); this.selected = null; return; }
    const body = this.$("cw-insp-body");
    const res = this.result(el);
    const readings = () => {
      if (!res) return "";
      const bat = el.type === "battery";
      const rows = el.type === "voltmeter" ? [["Lectura V", fmtNum(res.V), "V"]]
        : el.type === "ammeter" ? [["Lectura I", fmtNum(res.I), "A"]]
        : el.type === "wire" ? [["Corriente I", fmtNum(res.I), "A"]]
        : [[bat ? "Voltaje entre bornes" : "Voltaje V", fmtNum(bat ? -res.V : res.V), "V"], [bat ? "Corriente que entrega" : "Corriente I", fmtNum(res.I), "A"], [bat ? "Potencia que entrega" : "Potencia P", fmtNum(bat ? -res.P : res.P), "W"]];
      return rows.map(([l, v, u]) => `<div class="mini-row"><span>${esc(l)}:</span> <span>${v} ${u}</span></div>`).join("");
    };
    if (valuesOnly && panel.dataset.for === el.id && !panel.classList.contains("is-hidden")) {
      const r = this.$("cw-insp-read");
      if (r) r.innerHTML = readings();
      return;
    }
    panel.dataset.for = el.id;
    this.$("cw-insp-title").textContent = `${tr(C_TYPE_NAME[el.type]).toUpperCase()}${el.name ? " " + el.name : ""}`;
    const field = (key, label, unit, min, max, step) => `
      <div class="control-group">
        <div class="control-label"><span>${esc(label)}</span><span class="param-val">${unit}</span></div>
        <div class="cw-field"><input type="range" data-k="${key}" min="${min}" max="${max}" step="${step}" value="${el[key]}"><input type="number" class="cw-num" data-k="${key}" min="${min}" step="${step}" value="${+el[key]}"></div>
      </div>`;
    let html = "";
    if (el.type === "battery") {
      html += field("emf", "Fuerza electromotriz (ε)", "V", 0, 24, 0.5);
      html += field("r", "Resistencia interna (r)", "Ω", 0, 10, 0.1);
      html += `<button type="button" class="schematic-btn btn-clear-full" data-act="flip">⇅ Invertir polaridad</button>`;
    } else if (el.type === "resistor") {
      html += field("R", "Resistencia (R)", "Ω", 1, 200, 1);
    } else if (el.type === "bulb") {
      html += field("R", "Resistencia del filamento (R)", "Ω", 1, 100, 1);
      html += field("Pnom", "Potencia nominal (brillo máximo)", "W", 0.5, 20, 0.1);
    } else if (el.type === "switch") {
      html += `<button type="button" class="schematic-btn btn-clear-full" data-act="toggle">${el.closed ? "Cerrado: toca para abrir" : "Abierto: toca para cerrar"}</button>`;
    } else if (el.type === "ammeter") {
      html += `<p class="cw-help">Ideal (resistencia nula). Se conecta en serie: mide la corriente que entra por el borne de la izquierda/arriba de su recorrido (de a a b).</p>`;
    } else if (el.type === "voltmeter") {
      html += `<p class="cw-help">Ideal (resistencia infinita). Se conecta en paralelo: mide V(a) − V(b) entre sus dos bornes.</p>`;
    }
    if (el.type !== "wire") html += `<div class="control-group"><div class="control-label"><span>Nombre</span></div><input type="text" class="cw-name" maxlength="12" value="${esc(el.name || "")}"></div>`;
    html += `<div class="inspector-telemetry-mini" id="cw-insp-read">${readings()}</div>`;
    html += `<div class="cw-actions"><button type="button" class="schematic-btn" data-act="rotate" title="Girar 90° [R]">⟳ Girar</button><button type="button" class="schematic-btn cw-del" data-act="delete" title="Eliminar [Supr]">Eliminar</button></div>`;
    body.innerHTML = html;
    panel.classList.remove("is-hidden");
    // Valores: barra y campo numérico sincronizados
    body.querySelectorAll("[data-k]").forEach((inp) => {
      inp.addEventListener("input", () => {
        const v = parseFloat(inp.value);
        if (!isFinite(v)) return;
        const k = inp.dataset.k;
        const lo = k === "emf" ? -1000 : k === "r" ? 0 : 0.001;
        el[k] = Math.max(lo, Math.min(1e6, v));
        body.querySelectorAll(`[data-k="${k}"]`).forEach((o) => { if (o !== inp) o.value = el[k]; });
        this.changed(false);
        clearTimeout(this._commitT);
        this._commitT = setTimeout(() => this.commit(), 400);
      });
    });
    const nm = body.querySelector(".cw-name");
    if (nm) nm.addEventListener("change", () => {
      el.name = nm.value.trim().slice(0, 12);
      this.$("cw-insp-title").textContent = `${tr(C_TYPE_NAME[el.type]).toUpperCase()}${el.name ? " " + el.name : ""}`;
      this.changed(true);
    });
    body.querySelectorAll("[data-act]").forEach((b) => b.addEventListener("click", () => {
      const act = b.dataset.act;
      if (act === "delete") return this.removeElement(el);
      if (act === "rotate") return this.rotate(el);
      if (act === "flip") { [el.a, el.b] = [el.b, el.a]; this.changed(true); return; }
      if (act === "toggle") { el.closed = !el.closed; this.renderInspector(); this.changed(true); }
    }));
  }

  renderMeasurements() {
    const body = this.$("cw-measure-body");
    if (!body) return;
    const items = this.elements.filter((e) => e.type !== "wire").sort((p, q) => C_ORDER.indexOf(p.type) - C_ORDER.indexOf(q.type) || String(p.name).localeCompare(String(q.name), undefined, { numeric: true }));
    if (!items.length) { body.innerHTML = `<tr class="table-empty-row"><td colspan="4">${esc(tr("Sin elementos"))}</td></tr>`; return; }
    body.innerHTML = items.map((e) => {
      const r = this.result(e) || { V: 0, I: 0, P: 0 };
      const bat = e.type === "battery";
      const V = bat ? -r.V : r.V, P = bat ? -r.P : r.P;
      const cells = e.type === "voltmeter" ? [fmtNum(V), "—", "—"] : e.type === "ammeter" ? ["—", fmtNum(r.I), "—"] : e.type === "switch" ? [fmtNum(V), fmtNum(r.I), "—"] : [fmtNum(V), fmtNum(r.I), fmtNum(P)];
      const sel = e === this.selected ? " class=\"is-sel\"" : "";
      return `<tr${sel} data-id="${esc(e.id)}"><td>${esc(e.name || tr(C_TYPE_NAME[e.type]))}</td><td>${cells[0]}</td><td>${cells[1]}</td><td>${cells[2]}</td></tr>`;
    }).join("");
    body.querySelectorAll("tr[data-id]").forEach((tr_) => tr_.addEventListener("click", () => {
      const e = this.elements.find((x) => x.id === tr_.dataset.id);
      if (e) this.select(e);
    }));
  }

  /** Guía: la del experimento cargado o, si no hay, cómo usar el espacio */
  guideDef() {
    return this.experiment ? this.experiment : {
      title: "Circuitos",
      guide: {
        objetivo: "Construir circuitos de corriente continua y medir voltajes, corrientes y potencias.",
        teoria: "Una pila mantiene una diferencia de potencial (fem ε) entre sus bornes. Si hay un camino cerrado, circula una corriente I que reparte esa energía entre los elementos: en una resistencia, V = I·R (ley de Ohm) y se disipa una potencia P = V·I. Las leyes de Kirchhoff permiten resolver cualquier circuito: en cada nodo la suma de corrientes que entran es igual a la de las que salen, y en cada camino cerrado la suma de fem es igual a la suma de caídas I·R.",
        ecuaciones: ["V = I·R", "P = V·I", "Σ I_entran = Σ I_salen", "Σ ε = Σ I·R"],
        pasos: [
          "Elige un componente en la paleta y toca la cuadrícula para colocarlo, o arrástralo de un punto a otro.",
          "Une los bornes con cables (herramienta Cable): el cable dobla en ángulo recto (con Mayús va recto). Dos elementos están conectados si comparten un punto; si un borne cae en medio de un cable, el cable se parte allí y quedan unidos.",
          "Con «Seleccionar», toca un elemento para cambiar sus valores, arrástralo para moverlo (sus cables lo siguen) o arrastra un extremo para reconectarlo. R gira y Supr borra.",
          "Los puntos negros marcan uniones de tres o más elementos; los círculos vacíos, bornes sueltos.",
          "La tabla «Mediciones» muestra V, I y P de cada elemento; los puntos naranjas que se mueven por los cables indican el sentido y la intensidad de la corriente.",
          "El botón del mapa de potencial [P] colorea cada tramo de cable según su potencial (azul bajo, rojo alto) y muestra su valor: la caída de potencial ocurre en los componentes, no en los cables.",
          "Atajos: 1–9 eligen herramienta, R gira, Supr borra, P mapa de potencial, Ctrl+Z / Ctrl+Y deshacer y rehacer. El circuito se guarda solo en este navegador."
        ],
        live: () => []
      }
    };
  }

  renderGuide() {
    const g = this.$("cw-guide");
    if (g.classList.contains("is-hidden")) return;
    const def = this.guideDef();
    const G = def.guide;
    this.$("cw-guide-title").textContent = tr(def.title).toUpperCase();
    this.$("cw-guide-body").innerHTML = `
      <div class="guide-section"><div class="section-title">Objetivo</div><p>${esc(G.objetivo)}</p></div>
      <div class="guide-section"><div class="section-title">Fundamento teórico</div><p>${esc(G.teoria)}</p>
        <div class="guide-equations">${(G.ecuaciones || []).map((e) => `<span class="eq">${esc(e)}</span>`).join("")}</div></div>
      <div class="guide-section" id="cw-guide-live-sec"><div class="section-title">Teoría vs. medición (en vivo)</div>
        <table class="schematic-data-table guide-compare"><thead><tr><th>Magnitud</th><th>Teoría</th><th>Simulación</th></tr></thead><tbody id="cw-guide-live"></tbody></table></div>
      <div class="guide-section"><div class="section-title">Actividad sugerida</div><ol class="guide-steps">${(G.pasos || []).map((p) => `<li>${esc(p)}</li>`).join("")}</ol></div>
      ${this.experiment ? `<button type="button" class="schematic-btn btn-clear-full" id="cw-guide-reload">↺ Recargar el circuito del experimento</button>` : ""}`;
    const rl = this.$("cw-guide-reload");
    if (rl) rl.addEventListener("click", () => this.loadExperiment(this.experiment.id));
    this.renderGuideLive();
  }

  renderGuideLive() {
    const body = this.$("cw-guide-live");
    if (!body) return;
    const def = this.guideDef();
    let rows = [];
    try { rows = def.guide.live ? def.guide.live(this) : []; } catch (e) { rows = []; }
    const sec = this.$("cw-guide-live-sec");
    if (sec) sec.classList.toggle("is-hidden", !this.experiment);
    body.innerHTML = rows.map((r) => `<tr><td>${esc(r.label)}</td><td class="theo">${esc(String(r.theo))}</td><td class="meas">${esc(String(r.meas))}</td></tr>`).join("") ||
      `<tr class="table-empty-row"><td colspan="3">${esc(tr("Faltan elementos del experimento (recárgalo)."))}</td></tr>`;
  }

  /* -------------------------------------------------------- dibujo */
  frame(t) {
    const dt = this._lastFrame ? Math.min(0.05, (t - this._lastFrame) / 1000) : 0;
    this._lastFrame = t;
    // Puntos de corriente: avanzan a una rapidez proporcional a la corriente (sentido convencional, de a a b)
    let moving = false;
    if (this.solution && !this.solution.short) {
      for (const e of this.elements) {
        if (e.type === "voltmeter") continue;
        const r = this.result(e);
        if (!r || Math.abs(r.I) < 1e-6) continue;
        const v = Math.max(-260, Math.min(260, r.I * 160));
        e._phase = ((e._phase || 0) + v * dt) % 1e6;
        moving = true;
      }
    }
    if (moving || this._dirty) { this._dirty = false; this.draw(); }
  }

  render() {
    this._dirty = true;
    if (!this.active) return;
    if (!this._raf) this._raf = requestAnimationFrame(() => { this._raf = 0; this._dirty = false; this.draw(); });
  }

  draw() {
    const ctx = this.ctx;
    const { W, H, dpr } = this;
    if (!W) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.fillStyle = "#f7f7f3";
    ctx.fillRect(0, 0, W, H);
    const c = this.camera;
    // Cuadrícula de puntos
    const g = GRID * c.zoom;
    const x0 = ((c.x % g) + g) % g, y0 = ((c.y % g) + g) % g;
    ctx.fillStyle = "rgba(17,17,17,0.22)";
    const rr = Math.max(0.8, 1.2 * c.zoom);
    for (let x = x0; x < W; x += g) for (let y = y0; y < H; y += g) ctx.fillRect(x - rr / 2, y - rr / 2, rr, rr);

    ctx.save();
    ctx.translate(c.x, c.y);
    ctx.scale(c.zoom, c.zoom);
    // Grado de cada punto (cuántos bornes llegan): uniones y bornes sueltos
    const deg = new Map();
    for (const e of this.elements) for (const p of [e.a, e.b]) { const k = `${p.x},${p.y}`; deg.set(k, (deg.get(k) || 0) + 1); }
    // Mapa de potencial: potencial de cada punto (0 V = borne − de la pila de cada circuito)
    const sol = this.solution;
    this._pot = null;
    if (this.showPot && sol && sol.ok && !sol.short && sol.V.length) {
      let lo = Infinity, hi = -Infinity;
      for (const v of sol.V) { lo = Math.min(lo, v); hi = Math.max(hi, v); }
      this._pot = { lo, hi, span: Math.max(1e-9, hi - lo), at: (p) => sol.V[sol.nodeOf.get(`${p.x},${p.y}`)] };
    }
    // Resaltado (al pasar el ratón) y selección
    const halo = (e, color) => {
      ctx.strokeStyle = color;
      ctx.lineWidth = 16;
      ctx.lineCap = "round";
      ctx.beginPath(); ctx.moveTo(e.a.x * GRID, e.a.y * GRID); ctx.lineTo(e.b.x * GRID, e.b.y * GRID); ctx.stroke();
    };
    if (this.hover && this.hover !== this.selected && this.elements.includes(this.hover) && !this.drag) halo(this.hover, this.tool === "delete" ? "rgba(211,47,47,0.18)" : "rgba(17,17,17,0.08)");
    if (this.selected && this.elements.includes(this.selected)) halo(this.selected, "rgba(21,101,192,0.22)");
    // Cables primero, componentes encima
    const order = [...this.elements].sort((p, q) => (p.type === "wire" ? 0 : 1) - (q.type === "wire" ? 0 : 1));
    for (const e of order) this.drawElement(ctx, e);
    // Puntos de corriente
    if (this.solution && !this.solution.short) for (const e of order) this.drawCurrent(ctx, e);
    // Nodos
    for (const [k, n] of deg) {
      const [x, y] = k.split(",").map(Number);
      if (n >= 3) { ctx.fillStyle = "#111"; ctx.beginPath(); ctx.arc(x * GRID, y * GRID, 4.2, 0, Math.PI * 2); ctx.fill(); }
      else if (n === 1) { ctx.fillStyle = "#fff"; ctx.strokeStyle = "#111"; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.arc(x * GRID, y * GRID, 3.6, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); }
    }
    // Asas en los extremos del elemento elegido (se arrastran para reconectarlo)
    if (this.selected && this.elements.includes(this.selected)) {
      ctx.lineWidth = 2;
      for (const p of [this.selected.a, this.selected.b]) {
        ctx.fillStyle = "#ffffff"; ctx.strokeStyle = "#1565c0";
        ctx.beginPath(); ctx.arc(p.x * GRID, p.y * GRID, 6, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      }
    }
    // Etiquetas y lecturas
    for (const e of order) this.drawLabel(ctx, e);
    if (this._pot) this.drawPotLabels(ctx);
    // Vista previa al colocar
    const d = this.drag;
    if (d && d.kind === "place") {
      ctx.globalAlpha = 0.45;
      for (const sg of this.placeRoute(d)) this.drawElement(ctx, { type: d.type, a: sg.a, b: sg.b, ...C_DEFAULTS[d.type] }, true);
      ctx.globalAlpha = 1;
    } else if (this.hoverPt && this.tool !== "select" && this.tool !== "delete") {
      ctx.strokeStyle = "rgba(21,101,192,0.7)";
      ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.arc(this.hoverPt.x * GRID, this.hoverPt.y * GRID, 6, 0, Math.PI * 2); ctx.stroke();
    }
    ctx.restore();
    if (this._pot) this.drawPotLegend(ctx);
  }

  /** Potencial de cada tramo de cable (un rótulo por grupo de puntos unidos por cables) */
  drawPotLabels(ctx) {
    const P = this._pot;
    const groups = new Map();
    const parent = new Map();
    const k = (p) => `${p.x},${p.y}`;
    const find = (x) => { while (parent.get(x) !== x) { parent.set(x, parent.get(parent.get(x))); x = parent.get(x); } return x; };
    for (const e of this.elements) for (const p of [e.a, e.b]) if (!parent.has(k(p))) parent.set(k(p), k(p));
    for (const e of this.elements) if (e.type === "wire" || e.type === "ammeter" || (e.type === "switch" && e.closed)) parent.set(find(k(e.a)), find(k(e.b)));
    for (const e of this.elements) for (const p of [e.a, e.b]) {
      const r = find(k(p));
      const g = groups.get(r);
      // Rótulo en el punto más alto (y más a la izquierda) del grupo
      if (!g || p.y < g.y || (p.y === g.y && p.x < g.x)) groups.set(r, p);
    }
    ctx.font = 'bold 9.5px "SF Mono", monospace';
    ctx.textBaseline = "middle";
    ctx.textAlign = "left";
    for (const p of groups.values()) {
      const v = P.at(p);
      if (v === undefined || !isFinite(v)) continue;
      const txt = `${fmtNum(v, 2)} V`;
      const w = ctx.measureText(txt).width + 8;
      const x = p.x * GRID + 7, y = p.y * GRID - 12;
      ctx.fillStyle = potColor((v - P.lo) / P.span);
      ctx.fillRect(x, y - 7, w, 14);
      ctx.fillStyle = "#ffffff";
      ctx.fillText(txt, x + 4, y + 0.5);
    }
  }

  /** Escala de colores del mapa de potencial (en pantalla) */
  drawPotLegend(ctx) {
    const P = this._pot;
    const narrow = this.W <= 640;
    const w = Math.min(220, this.W - 40), h = 8;
    const x = (this.W - w) / 2, y = this.H - (narrow ? 132 : 62);
    const grad = ctx.createLinearGradient(x, 0, x + w, 0);
    for (let i = 0; i <= 8; i++) grad.addColorStop(i / 8, potColor(i / 8));
    ctx.fillStyle = "rgba(255,255,255,0.9)";
    ctx.fillRect(x - 8, y - 20, w + 16, h + 34);
    ctx.strokeStyle = "rgba(17,17,17,0.25)";
    ctx.lineWidth = 1;
    ctx.strokeRect(x - 8 + 0.5, y - 20 + 0.5, w + 16, h + 34);
    ctx.fillStyle = grad;
    ctx.fillRect(x, y, w, h);
    ctx.fillStyle = "#333";
    ctx.font = '9.5px "SF Mono", monospace';
    ctx.textBaseline = "middle";
    ctx.textAlign = "center";
    ctx.fillText(tr("Potencial eléctrico (0 V = borne − de la pila)"), x + w / 2, y - 10);
    ctx.textAlign = "left";
    ctx.fillText(`${fmtNum(P.lo, 2)} V`, x, y + h + 8);
    ctx.textAlign = "right";
    ctx.fillText(`${fmtNum(P.hi, 2)} V`, x + w, y + h + 8);
  }

  /** Dibuja un elemento en sus coordenadas locales (eje x de a a b) */
  drawElement(ctx, e, ghost = false) {
    const A = { x: e.a.x * GRID, y: e.a.y * GRID }, B = { x: e.b.x * GRID, y: e.b.y * GRID };
    const L = Math.hypot(B.x - A.x, B.y - A.y);
    if (L < 1) return;
    const res = ghost ? null : this.result(e);
    const over = res && e.type !== "voltmeter" && Math.abs(res.I) > SHORT_CURRENT;
    ctx.save();
    ctx.translate(A.x, A.y);
    ctx.rotate(Math.atan2(B.y - A.y, B.x - A.x));
    const ink = over ? "#c62828" : "#111111";
    ctx.strokeStyle = ink;
    ctx.fillStyle = ink;
    ctx.lineWidth = 2.2;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    const m = L / 2;
    const lead = (half) => {
      ctx.beginPath();
      ctx.moveTo(0, 0); ctx.lineTo(Math.max(0, m - half), 0);
      ctx.moveTo(Math.min(L, m + half), 0); ctx.lineTo(L, 0);
      ctx.stroke();
    };
    switch (e.type) {
      case "wire":
        if (this._pot && !ghost && !over) {
          const v = this._pot.at(e.a);
          if (v !== undefined) { ctx.strokeStyle = potColor((v - this._pot.lo) / this._pot.span); ctx.lineWidth = 3.4; }
        }
        ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(L, 0); ctx.stroke();
        break;
      case "resistor": {
        const half = Math.min(22, m - 4);
        lead(half);
        ctx.beginPath();
        ctx.moveTo(m - half, 0);
        const n = 6;
        for (let i = 0; i < n; i++) ctx.lineTo(m - half + ((i + 0.5) * 2 * half) / n, i % 2 ? 7 : -7);
        ctx.lineTo(m + half, 0);
        ctx.stroke();
        break;
      }
      case "battery": {
        lead(5);
        // Borne − (a): placa corta y gruesa; borne + (b): placa larga y fina
        ctx.lineWidth = 4.5;
        ctx.beginPath(); ctx.moveTo(m - 5, -7); ctx.lineTo(m - 5, 7); ctx.stroke();
        ctx.lineWidth = 2.2;
        ctx.beginPath(); ctx.moveTo(m + 5, -15); ctx.lineTo(m + 5, 15); ctx.stroke();
        ctx.save();
        ctx.translate(m + 15, -12);
        ctx.rotate(-Math.atan2(B.y - A.y, B.x - A.x));
        ctx.font = 'bold 12px "SF Mono", monospace';
        ctx.textAlign = "center"; ctx.textBaseline = "middle";
        ctx.fillText("+", 0, 0);
        ctx.restore();
        break;
      }
      case "bulb": {
        const R = 14;
        lead(R);
        const P = res ? Math.abs(res.P) : 0;
        const k = Math.max(0, Math.min(1, P / Math.max(1e-6, e.Pnom || 1)));
        if (k > 0.004) {
          const glow = ctx.createRadialGradient(m, 0, 2, m, 0, R + 26 * k);
          glow.addColorStop(0, `rgba(255, 214, 0, ${0.25 + 0.7 * k})`);
          glow.addColorStop(1, "rgba(255, 214, 0, 0)");
          ctx.fillStyle = glow;
          ctx.beginPath(); ctx.arc(m, 0, R + 26 * k, 0, Math.PI * 2); ctx.fill();
        }
        ctx.fillStyle = k > 0.004 ? `rgba(255, ${235 - 40 * k}, ${150 - 120 * k}, 1)` : "#ffffff";
        ctx.beginPath(); ctx.arc(m, 0, R, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        const s = R * 0.7;
        ctx.beginPath(); ctx.moveTo(m - s, -s); ctx.lineTo(m + s, s); ctx.moveTo(m - s, s); ctx.lineTo(m + s, -s); ctx.stroke();
        break;
      }
      case "switch": {
        const half = Math.min(16, m - 3);
        lead(half);
        ctx.fillStyle = "#ffffff";
        for (const x of [m - half, m + half]) { ctx.beginPath(); ctx.arc(x, 0, 3, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); }
        ctx.beginPath();
        ctx.moveTo(m - half + 2, 0);
        const ang = e.closed ? 0 : -0.55;
        ctx.lineTo(m - half + 2 + Math.cos(ang) * (2 * half - 4), Math.sin(ang) * (2 * half - 4));
        ctx.stroke();
        break;
      }
      case "ammeter":
      case "voltmeter": {
        const R = 13;
        lead(R);
        ctx.fillStyle = "#ffffff";
        ctx.beginPath(); ctx.arc(m, 0, R, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.save();
        ctx.translate(m, 0);
        ctx.rotate(-Math.atan2(B.y - A.y, B.x - A.x));
        ctx.fillStyle = ink;
        ctx.font = 'bold 13px "SF Mono", monospace';
        ctx.textAlign = "center"; ctx.textBaseline = "middle";
        ctx.fillText(e.type === "ammeter" ? "A" : "V", 0, 1);
        ctx.restore();
        // Borne + del medidor (a): lectura positiva si la corriente entra por él / si está a más potencial
        ctx.save();
        ctx.translate(Math.max(4, m - R - 8), -9);
        ctx.rotate(-Math.atan2(B.y - A.y, B.x - A.x));
        ctx.font = 'bold 10px "SF Mono", monospace';
        ctx.textAlign = "center"; ctx.textBaseline = "middle";
        ctx.fillStyle = "#c62828";
        ctx.fillText("+", 0, 0);
        ctx.restore();
        break;
      }
    }
    ctx.restore();
  }

  drawCurrent(ctx, e) {
    if (e.type === "voltmeter") return;
    const r = this.result(e);
    if (!r || Math.abs(r.I) < 1e-6) return;
    const A = { x: e.a.x * GRID, y: e.a.y * GRID }, B = { x: e.b.x * GRID, y: e.b.y * GRID };
    const L = Math.hypot(B.x - A.x, B.y - A.y);
    if (L < 1) return;
    const ux = (B.x - A.x) / L, uy = (B.y - A.y) / L;
    const sp = 20;
    const ph = (((e._phase || 0) % sp) + sp) % sp;
    ctx.fillStyle = "#e65100";
    for (let s = ph; s < L; s += sp) {
      ctx.beginPath(); ctx.arc(A.x + ux * s, A.y + uy * s, 2.4, 0, Math.PI * 2); ctx.fill();
    }
  }

  drawLabel(ctx, e) {
    if (e.type === "wire") return;
    const A = { x: e.a.x * GRID, y: e.a.y * GRID }, B = { x: e.b.x * GRID, y: e.b.y * GRID };
    const L = Math.hypot(B.x - A.x, B.y - A.y);
    if (L < 1) return;
    // Lado de la etiqueta: arriba en los horizontales, a la derecha en los verticales
    let nx = -(B.y - A.y) / L, ny = (B.x - A.x) / L;
    if (ny > 0.01 || (Math.abs(ny) <= 0.01 && nx < 0)) { nx = -nx; ny = -ny; }
    const horiz = Math.abs(B.y - A.y) < Math.abs(B.x - A.x);
    const off = e.type === "bulb" ? 30 : 26;
    const cx = (A.x + B.x) / 2 + nx * off, cy = (A.y + B.y) / 2 + ny * off;
    const res = this.result(e);
    let main = "", sub = "";
    if (e.type === "battery") main = `${e.name} ${fmtShort(e.emf)} V${e.r ? ` · r = ${fmtShort(e.r)} Ω` : ""}`;
    else if (e.type === "resistor") main = `${e.name} ${fmtShort(e.R)} Ω`;
    else if (e.type === "bulb") main = `${e.name} ${fmtShort(e.R)} Ω`;
    else if (e.type === "switch") main = `${e.name} ${tr(e.closed ? "cerrado" : "abierto")}`;
    else if (e.type === "ammeter") { main = e.name; sub = res ? `${fmtNum(res.I)} A` : "—"; }
    else if (e.type === "voltmeter") { main = e.name; sub = res ? `${fmtNum(res.V, 2)} V` : "—"; }
    ctx.font = '10.5px "SF Mono", monospace';
    ctx.textBaseline = "middle";
    ctx.textAlign = horiz ? "center" : "left";
    const tx = horiz ? cx : cx - 6;
    if (sub) {
      // Lectura del medidor en un recuadro (como una pantalla)
      ctx.font = 'bold 11px "SF Mono", monospace';
      const w = ctx.measureText(sub).width + 10;
      const bx = horiz ? tx - w / 2 : tx, by = cy - 2;
      ctx.fillStyle = "#111";
      ctx.fillRect(bx, by - 8, w, 16);
      ctx.fillStyle = "#9cff8a";
      ctx.textAlign = "left";
      ctx.fillText(sub, bx + 5, by);
      ctx.font = '10px "SF Mono", monospace';
      ctx.fillStyle = "#444";
      ctx.textAlign = horiz ? "center" : "left";
      ctx.fillText(main, horiz ? tx : tx, by - 16);
    } else {
      ctx.fillStyle = "#222";
      ctx.fillText(main, tx, cy);
    }
  }
}

function fmtShort(v) {
  if (!isFinite(v)) return "—";
  const a = Math.abs(v);
  const s = a >= 100 || Number.isInteger(v) ? String(Math.round(v * 100) / 100) : a >= 10 ? v.toFixed(1) : v.toFixed(2).replace(/0$/, "");
  return s.replace(/^-/, "−");
}
