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

import { solveCircuit, splitWiresAtTerminals, CIRCUIT_TYPES, SHORT_CURRENT, LED_VF, LED_COLORS, forwardVoltage, psuLimits, batteryState } from "./circuit_solver.js";
import { CircuitDMM } from "./circuit_dmm.js";
import { boardLinks, sanitizeBoards, drawBoards, pbAt, pbContains, pbHoleName, PB_COLS, PB_ROWS } from "./circuit_board.js";
import { FEATURES } from "./features.js";
import { CIRCUIT_EXPERIMENTS } from "./circuit_experiments.js";
import { circuitModel } from "./circuit_models.js";
import { encodeShare, SHARE_PREFIX, PHYS_FORMAT, PHYS_VERSION, sceneFileName } from "./scene_io.js";
import { saveFile, showToast } from "./table.js";
import { CircuitData } from "./circuit_data.js";
import { CircuitTour } from "./circuit_tour.js";

const GRID = 40; // px de mundo por celda de la cuadrícula
const MAX_ELEMENTS = 2000;

const C_TOOLS = [
  { id: "select", label: "Seleccionar", title: "Seleccionar, mover y cambiar valores. Toca un interruptor para abrirlo o cerrarlo. Arrastra el fondo para desplazar la hoja. Mayús + arrastrar (o mantener pulsado el fondo y arrastrar) selecciona varios; Ctrl+C / Ctrl+V copian y pegan" },
  { id: "wire", label: "Cable", title: "Cable: arrastra de un punto de la cuadrícula a otro" },
  { id: "battery", label: "Pila", title: "Pila: toca para colocarla o arrástrala de su borne − a su borne +" },
  { id: "resistor", label: "Resistencia", title: "Resistencia: toca para colocarla o arrástrala entre dos puntos" },
  { id: "bulb", label: "Bombilla", title: "Bombilla: brilla según la potencia que recibe" },
  { id: "switch", label: "Interruptor", title: "Interruptor: con «Seleccionar», tócalo para abrirlo o cerrarlo" },
  { id: "ammeter", label: "Amperímetro", title: "Amperímetro: se conecta en serie y mide la corriente" },
  { id: "voltmeter", label: "Voltímetro", title: "Voltímetro: se conecta en paralelo y mide la diferencia de potencial" },
  { id: "delete", label: "Borrar", title: "Borrar: toca un elemento para quitarlo" }
];
const C_DEFAULTS = {
  wire: {}, battery: { emf: 6, r: 0 }, resistor: { R: 10 }, bulb: { R: 10, Pnom: 3.6 }, switch: { closed: true }, ammeter: {}, voltmeter: {},
  diode: { Vf: 0.7 }, led: { color: "red" }, capacitor: { C: 0.5 }, ohmmeter: {},
  psu: { Vset: 12, Ilim: 1 }, fuse: { rating: 1 }
};
// Modo realista (FEATURES.realLab): propiedades extra de los componentes
const REAL_LAB = !(typeof FEATURES !== "undefined" && FEATURES.realLab === false);
// Sin el modo realista no se ofrecen sus experimentos (usan la fuente, el fusible y el multímetro)
const C_EXPERIMENTS = CIRCUIT_EXPERIMENTS.filter((e) => REAL_LAB || !e.real);
Object.assign(C_DEFAULTS.resistor, { tol: 0.05, Pmax: 25 });
Object.assign(C_DEFAULTS.battery, { cap: 2, soc: 1 });
const LS_REAL = "lab.circuitReal";
/** Ajustes propios del espacio de circuitos (ventana «Ajustes» de su barra superior) */
const LS_CSET = "lab.circuitSettings";
const C_SET_DEFAULTS = { continuous: true, flow: true, labels: true, grid: true, decimals: 3, sound: true };
let cwDecimals = 3; // cifras decimales de las mediciones (tabla, lecturas e inspector)
/** Serie E12 de valores comerciales de 1 Ω a 1 MΩ */
const E12 = (() => {
  const base = [1, 1.2, 1.5, 1.8, 2.2, 2.7, 3.3, 3.9, 4.7, 5.6, 6.8, 8.2];
  const out = [];
  for (let d = 0; d <= 5; d++) for (const b of base) out.push(+(b * Math.pow(10, d)).toPrecision(2));
  out.push(1e6);
  return out;
})();
const nearestE12 = (R) => E12.reduce((best, v) => (Math.abs(Math.log(v / R)) < Math.abs(Math.log(best / R)) ? v : best), E12[0]);
/** Código de colores (4 bandas): dígitos, multiplicador y tolerancia */
const BAND_COLORS = ["#111111", "#7b3f00", "#d32f2f", "#f57c00", "#fbc02d", "#388e3c", "#1565c0", "#7b1fa2", "#9e9e9e", "#ffffff"];
const BAND_NAMES = ["negro", "marrón", "rojo", "naranja", "amarillo", "verde", "azul", "violeta", "gris", "blanco"];
const TOL_BANDS = { 0.01: ["#7b3f00", "marrón"], 0.02: ["#d32f2f", "rojo"], 0.05: ["#c9a227", "oro"], 0.1: ["#b0b0b0", "plata"] };
function colorBands(R) {
  if (!(R > 0)) return null;
  let exp = Math.floor(Math.log10(R)) - 1;
  let two = Math.round(R / Math.pow(10, exp));
  if (two >= 100) { two = Math.round(two / 10); exp++; }
  if (exp < -2 || exp > 9) return null;
  const d1 = Math.floor(two / 10), d2 = two % 10;
  const mult = exp === -1 ? ["#c9a227", "oro"] : exp === -2 ? ["#b0b0b0", "plata"] : [BAND_COLORS[exp], BAND_NAMES[exp]];
  return [[BAND_COLORS[d1], BAND_NAMES[d1]], [BAND_COLORS[d2], BAND_NAMES[d2]], mult];
}
const C_PREFIX = { battery: "ε", resistor: "R", bulb: "L", switch: "S", ammeter: "A", voltmeter: "V", wire: "", diode: "D", led: "LED", capacitor: "C", ohmmeter: "Ω", psu: "F", fuse: "FU" };
const C_TYPE_NAME = {
  wire: "Cable", battery: "Pila", resistor: "Resistencia", bulb: "Bombilla", switch: "Interruptor", ammeter: "Amperímetro", voltmeter: "Voltímetro",
  diode: "Diodo", led: "LED", capacitor: "Condensador", ohmmeter: "Óhmetro", psu: "Fuente", fuse: "Fusible", board: "Protoboard"
};
const C_ORDER = ["psu", "battery", "resistor", "bulb", "diode", "led", "capacitor", "switch", "fuse", "ammeter", "voltmeter", "ohmmeter", "wire"];
const LED_IMAX = 0.05; // A: por encima, un LED real se fundiría (se avisa)
const LED_INOM = 0.02; // A: brillo máximo
const LED_COLOR_NAME = { red: "Rojo", yellow: "Amarillo", green: "Verde", blue: "Azul" };

/** Menú «Agregar»: componentes por categorías (como el del laboratorio principal) */
const C_MENU = [
  { title: "Fuentes y cargas", items: [
    ["battery", "Pila", "fem ε y resistencia interna r"],
    ...(REAL_LAB ? [["psu", "Fuente de laboratorio", "voltaje y límite de corriente"]] : []),
    ["resistor", "Resistencia", "conductor óhmico: V = I·R"],
    ["bulb", "Bombilla", "brilla según la potencia"]
  ] },
  { title: "Semiconductores", items: [
    ["diode", "Diodo", "conduce en un solo sentido"],
    ["led", "LED", "diodo que emite luz"]
  ] },
  { title: "Almacenamiento y control", items: [
    ["capacitor", "Condensador", "se carga y se descarga (RC)"],
    ["switch", "Interruptor", "abre o cierra el circuito"],
    ...(REAL_LAB ? [["fuse", "Fusible", "se funde si pasa demasiada corriente"]] : [])
  ] },
  { title: "Medidores", items: [
    ["ammeter", "Amperímetro", "corriente, en serie"],
    ["voltmeter", "Voltímetro", "voltaje, en paralelo"],
    ["ohmmeter", "Óhmetro", "resistencia, sin tensión"],
    ...(REAL_LAB ? [["dmm", "Multímetro", "V, A, Ω y diodos, con puntas"]] : [])
  ] },
  // Sólo en modo realista (se oculta con CSS fuera de él)
  ...(REAL_LAB ? [{ title: "Montaje", real: true, items: [["board", "Protoboard", "filas de 5 unidas, canal y rieles"]] }] : [])
];
const C_MENU_TITLE = {
  battery: "Pila: toca para colocarla o arrástrala de su borne − a su borne +",
  resistor: "Resistencia: toca para colocarla o arrástrala entre dos puntos",
  bulb: "Bombilla: brilla según la potencia que recibe",
  diode: "Diodo: conduce del ánodo (triángulo) al cátodo (barra) con una caída de unos 0,7 V; al revés no conduce",
  led: "LED: diodo que emite luz; necesita una resistencia en serie para no fundirse",
  capacitor: "Condensador: se carga a través de una resistencia (τ = R·C) y guarda carga Q = C·V",
  switch: "Interruptor: con «Seleccionar», tócalo para abrirlo o cerrarlo",
  ammeter: "Amperímetro: se conecta en serie y mide la corriente",
  voltmeter: "Voltímetro: se conecta en paralelo y mide la diferencia de potencial",
  ohmmeter: "Óhmetro: mide la resistencia entre sus bornes, con las pilas apagadas (como uno real)",
  psu: "Fuente de laboratorio: fija el voltaje y la corriente máxima; si el circuito pide más, limita la corriente (CC)",
  fuse: "Fusible: se funde y abre el circuito si la corriente supera su valor nominal",
  dmm: "Multímetro digital: selector, bornes y dos puntas que se arrastran al circuito",
  board: "Protoboard: toca para colocarla y pincha los componentes en sus agujeros (cada columna de 5 está unida por dentro)"
};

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
  ohmmeter: '<circle cx="8" cy="8" r="5"/><path d="M5.8 10.6h1.4v-1a2.2 2.2 0 1 1 1.6 0v1h1.4"/>',
  diode: '<path d="M1 8h4.5M10.5 8H15M5.5 4.5v7l5-3.5zM10.5 4.5v7"/>',
  led: '<path d="M1 9h4M10 9h5M4 5.5v7l5.5-3.5zM9.5 5.5v7M10 4.5l2-2M12 4.5l2-2M12.3 2.5H14v1.7"/>',
  capacitor: '<path d="M1 8h5.5M9.5 8H15M6.5 3.5v9M9.5 3.5v9"/>',
  add: '<path d="M8 3v10M3 8h10"/>',
  board: '<rect x="1.5" y="3" width="13" height="10" rx="1"/><path d="M1.5 8h13"/><path d="M4.5 5.5v.1M7 5.5v.1M9.5 5.5v.1M12 5.5v.1M4.5 10.5v.1M7 10.5v.1M9.5 10.5v.1M12 10.5v.1" stroke-width="2"/>',
  psu: '<rect x="1.5" y="3" width="13" height="10" rx="1"/><path d="M4 6h5M11.5 5.5v2M10.5 6.5h2M4 10.5h1.5M10.5 10.5h2"/>',
  fuse: '<path d="M1 8h3M12 8h3"/><rect x="4" y="5.5" width="8" height="5"/><path d="M4 8h8"/>',
  dmm: '<rect x="3" y="1.5" width="10" height="13" rx="1.5"/><rect x="5" y="3.5" width="6" height="3"/><circle cx="8" cy="10.5" r="2"/><path d="M8 10.5 9.2 9.3"/>',
  real: '<path d="M1 8h2.5M12.5 8H15"/><rect x="3.5" y="5" width="9" height="6" rx="2.5"/><path d="M6.2 5v6M8.4 5v6M10.6 5v6"/>',
  delete: '<path d="M3 4.5h10M6 4.5V3h4v1.5M4.5 4.5l.7 9h5.6l.7-9"/>'
};
/** Iconos de la barra superior y del selector de espacio */
const CW_UI_ICONS = {
  gear: '<path d="M13.05 6.75 14.93 7.01v1.98l-1.88.26-.6 1.43 1.15 1.52-1.4 1.4-1.52-1.15-1.43.6-.26 1.88H7.01l-.26-1.88-1.43-.6-1.52 1.15-1.4-1.4 1.15-1.52-.6-1.43-1.88-.26V7.01l1.88-.26.6-1.43L2.4 3.8l1.4-1.4 1.52 1.15 1.43-.6.26-1.88h1.98l.26 1.88 1.43.6L12.2 2.4l1.4 1.4-1.15 1.52z"/><circle cx="8" cy="8" r="2.2"/>',
  // Modo realista: una resistencia de verdad, con sus bandas de colores
  real: '<path d="M1 8h2.5M12.5 8H15"/><rect x="3.5" y="5" width="9" height="6" rx="2.5"/><path d="M6.2 5v6M8.4 5v6M10.6 5v6"/>',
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
  circuits: '<path d="M1 8h2.5l1-3 2 6 2-6 2 6 1-3H15"/>',
  paste: '<path d="M5.5 3H3.5v11h9V3h-2"/><rect x="5.5" y="2" width="5" height="2.2"/><path d="M6 8h4M6 10.5h4"/>'
};
const uiIcon = (k) => `<svg class="ico" viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${CW_UI_ICONS[k]}</svg>`;
/** Pantallas pequeñas: móvil en vertical (estrecha) o en horizontal (baja) */
const compactScreen = () => window.innerWidth <= 640 || window.innerHeight <= 520;
const LS_WS = "lab.workspace", LS_CIRCUIT = "lab.circuit";
const lsGet = (k) => { try { return localStorage.getItem(k); } catch (e) { return null; } };
const lsSet = (k, v) => { try { localStorage.setItem(k, v); } catch (e) { /* sin almacenamiento */ } };
const svgIcon = (id) => `<svg class="ico" viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${C_ICONS[id] || ""}</svg>`;

const bubbleIcon = (k) => `<svg class="ico" viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${k === "table" ? '<rect x="2" y="3" width="12" height="10"/><path d="M2 6.5h12M6 3v10"/>' : '<path d="M3 2.5h7.5L13 5v8.5H3z"/><path d="M5.5 7h5M5.5 9.5h5"/>'}</svg>`;
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const tr = (s) => (typeof I18N !== "undefined" ? I18N.t(s) : s);
const fmtNum = (v, dec = cwDecimals) => (v === null || v === undefined || !isFinite(v) ? "—" : (Math.abs(v) < 0.5 * Math.pow(10, -dec) ? 0 : v).toFixed(dec).replace(/^-/, "−"));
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
    if ("Vf" in d) e.Vf = num(r.Vf, 0, 5, d.Vf);
    if ("color" in d) e.color = LED_VF[r.color] !== undefined ? r.color : d.color;
    if ("C" in d) e.C = num(r.C, 1e-6, 100, d.C);
    if ("tol" in d) e.tol = [0.01, 0.02, 0.05, 0.1].includes(r.tol) ? r.tol : d.tol;
    if ("Pmax" in d) e.Pmax = num(r.Pmax, 0.05, 1000, d.Pmax);
    if (r.type === "resistor") e.dev = num(r.dev, -1, 1, Math.random() * 2 - 1);
    if ("cap" in d) e.cap = num(r.cap, 0.001, 100, d.cap);
    if ("soc" in d) e.soc = num(r.soc, 0, 1, d.soc);
    if ("Vset" in d) e.Vset = num(r.Vset, 0, 60, d.Vset);
    if ("Ilim" in d) e.Ilim = num(r.Ilim, 0.001, 20, d.Ilim);
    if ("rating" in d) e.rating = num(r.rating, 0.01, 100, d.rating);
    if (r.blown === true && ["resistor", "bulb", "led", "diode", "fuse"].includes(r.type)) e.blown = true;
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
    this.boards = []; // protoboards (modo realista)
    this.selBoard = null;
    this.showLinks = false; // ver las láminas internas de las protoboards
    this.experiment = null;
    this.tool = "select";
    this.selected = null;
    this.group = []; // selección múltiple (área, Ctrl+A, lo recién pegado)
    this.clip = null; // lo copiado con Ctrl+C
    this.simTime = 0; // s desde el último cambio (carga y descarga de condensadores)
    this.camera = { x: 0, y: 0, zoom: 1 };
    this.solution = null;
    this.undoStack = [];
    this.redoStack = [];
    this.current = null;
    this.drag = null;
    this.pointers = new Map();
    this._lastFrame = 0;
    this.cset = Object.assign({}, C_SET_DEFAULTS);
    try { const raw = JSON.parse(lsGet(LS_CSET) || "{}"); if (raw && typeof raw === "object") for (const k of Object.keys(C_SET_DEFAULTS)) if (typeof raw[k] === typeof C_SET_DEFAULTS[k]) this.cset[k] = raw[k]; } catch (e) { /* ajustes dañados: los de fábrica */ }
    if (![2, 3, 4].includes(this.cset.decimals)) this.cset.decimals = 3;
    cwDecimals = this.cset.decimals;
    this.buildDOM();
    this.data = new CircuitData(this); // tabla de datos y gráfica X–Y
    this.tour = new CircuitTour(this); // tutorial interactivo
    this.real = REAL_LAB && lsGet(LS_REAL) === "1"; // modo realista
    this.dmm = REAL_LAB ? new CircuitDMM(this) : null; // multímetro con puntas
    this.bindEvents();
    this.injectEntryPoints();
    this.restoreSaved();
    this.syncReal();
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
      this.boards = REAL_LAB ? sanitizeBoards(d && d.boards, newId) : [];
      this.experiment = d && d.experiment ? C_EXPERIMENTS.find((x) => x.id === d.experiment) || null : null;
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
          <button type="button" class="cw-btn cw-btn-text" id="cw-exp-btn" aria-label="Experimentos" aria-expanded="false" title="Cargar un experimento guiado de circuitos">${uiIcon("flask")}<span class="cw-lbl">Experimentos</span><span class="cw-chev">▾</span></button>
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
        ${REAL_LAB ? `<button type="button" class="cw-btn" id="cw-real" aria-pressed="false" title="Modo realista: multímetro e instrumentos reales (10 MΩ, 0,1 Ω), resistencias con tolerancia y código de colores, componentes que se queman y pilas que se gastan" aria-label="Modo realista">${uiIcon("real")}</button>` : ""}
        <button type="button" class="cw-btn" id="cw-clear" title="Quitar todos los elementos" aria-label="Limpiar">${uiIcon("clear")}</button>
        <button type="button" class="cw-btn" id="cw-data-btn" aria-pressed="false" title="Tabla de datos y gráfica: registra puntos mientras cambias un valor" aria-label="Datos">${CircuitData.icon()}</button>
        <button type="button" class="cw-btn" id="cw-guide-btn" title="${FEATURES.compactGuide ? "Guía del experimento: teoría y modelo matemático" : "Guía del experimento y teoría vs. medición"}" aria-label="Guía">${uiIcon("guide")}</button>
        <button type="button" class="cw-btn" id="cw-settings-btn" aria-pressed="false" title="Ajustes de Circuitos: colocación, dibujo, mediciones, idioma y tema" aria-label="Ajustes">${uiIcon("gear")}</button>
      </div>
      <div class="cw-palette" id="cw-palette" role="toolbar" aria-label="Componentes">
        ${C_TOOLS.filter((t) => t.id === "select" || t.id === "wire").map((t) => `<button type="button" class="cw-tool${t.id === "select" ? " active" : ""}" data-tool="${t.id}" title="${esc(t.title)}">${svgIcon(t.id)}<span>${esc(t.label)}</span></button>`).join("")}
        <div class="cw-add-dd" id="cw-add-dd">
          <button type="button" class="cw-tool cw-add-btn" id="cw-add-btn" aria-expanded="false" aria-haspopup="menu" title="Agregar componentes: pilas, resistencias, diodos, condensadores, medidores…"><span class="cw-add-ico" id="cw-add-ico">${svgIcon("add")}</span><span id="cw-add-lbl">Agregar</span><span class="cw-chev">▾</span></button>
          <div class="cw-add-menu" id="cw-add-menu" role="menu">
            ${C_MENU.map((c) => `<div class="menu-category${c.real ? " cw-real-only" : ""}"><div class="menu-category-title">${esc(c.title)}</div>${c.items.map(([id, name, sub]) => `<button type="button" class="dropdown-item" role="menuitem" data-tool="${id}" title="${esc(C_MENU_TITLE[id])}"><span class="item-icon">${svgIcon(id)}</span><span class="item-text">${esc(name)}<span class="item-sub">${esc(sub)}</span></span></button>`).join("")}</div>`).join("")}
          </div>
        </div>
        <button type="button" class="cw-tool" data-tool="delete" title="${esc(C_TOOLS.find((t) => t.id === "delete").title)}">${svgIcon("delete")}<span>Borrar</span></button>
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
      <aside class="hud-panel cw-panel cw-settings is-hidden" id="cw-settings" aria-label="Ajustes de Circuitos">
        <div class="panel-header cw-panel-header"><div class="panel-header-left"><span class="panel-bubble" title="Ajustes — toca para abrir">${uiIcon("gear")}</span><span class="panel-header-title">AJUSTES DE CIRCUITOS</span></div>
          <div class="panel-header-right"><button type="button" class="panel-ctrl-btn" data-min="cw-settings" title="Minimizar / Expandir">—</button><button type="button" class="panel-ctrl-btn" data-close="cw-settings" title="Cerrar [Esc]">✕</button></div></div>
        <div class="panel-body rf-body">
          <section class="rf-section">
          <div class="rf-head"><span>Colocar componentes</span></div>
          <label class="st-row" title="Al elegir un componente puedes colocar varios seguidos; Seleccionar o Esc terminan"><span><b>Colocación continua</b><small>Seguir colocando el mismo componente hasta elegir Seleccionar</small></span><input type="checkbox" class="st-switch" data-cset="continuous"></label>
          </section>
          <section class="rf-section">
          <div class="rf-head"><span>Dibujo</span></div>
          <label class="st-row" title="Sentido convencional: del borne + al − por fuera de la pila"><span><b>Puntos de corriente</b><small>Puntos que avanzan con el sentido y la intensidad de la corriente</small></span><input type="checkbox" class="st-switch" data-cset="flow"></label>
          <label class="st-row" title="Si los quitas, los valores siguen en el inspector y en Mediciones"><span><b>Valores en el esquema</b><small>Nombre y valor de cada componente junto a él</small></span><input type="checkbox" class="st-switch" data-cset="labels"></label>
          <label class="st-row" title="Los componentes se siguen colocando sobre la cuadrícula aunque no se vea"><span><b>Cuadrícula</b><small>Puntos de la hoja cuadriculada</small></span><input type="checkbox" class="st-switch" data-cset="grid"></label>
          </section>
          <section class="rf-section">
          <div class="rf-head"><span>Mediciones</span></div>
          <div class="control-label"><span>Cifras decimales</span></div>
          <div class="rf-seg rf-seg-3" id="cw-st-dec" role="group" aria-label="Cifras decimales"><button type="button" class="preset-btn" data-dec="2">2</button><button type="button" class="preset-btn" data-dec="3">3</button><button type="button" class="preset-btn" data-dec="4">4</button></div>
          ${REAL_LAB ? `          <label class="st-row" title="El multímetro pita en ▷|•))) cuando las puntas se tocan a través de un cable"><span><b>Sonido del multímetro</b><small>Pitido de continuidad</small></span><input type="checkbox" class="st-switch" data-cset="sound"></label>
          <label class="st-row" title="Instrumentos reales, tolerancias, componentes que se queman y pilas que se gastan"><span><b>Modo realista</b><small>Multímetro e instrumentos reales, tolerancias y componentes que se queman</small></span><input type="checkbox" class="st-switch" id="cw-st-real"></label>` : ""}
          </section>
          <section class="rf-section">
          <div class="rf-head"><span>Idioma</span></div>
          <div class="rf-seg rf-seg-2" id="cw-st-lang" role="group" aria-label="Idioma"><button type="button" class="preset-btn" data-lang="es" lang="es">Español</button><button type="button" class="preset-btn" data-lang="en" lang="en">English</button></div>
          </section>
          <section class="rf-section">
          <div class="rf-head"><span>Tema</span></div>
          <div class="rf-seg rf-seg-3" id="cw-st-theme" role="group" aria-label="Tema de color"><button type="button" class="preset-btn" data-theme="light" title="Fondo claro">Claro</button><button type="button" class="preset-btn" data-theme="dark" title="Fondo oscuro: descansa la vista y ahorra batería en pantallas OLED">Oscuro</button><button type="button" class="preset-btn" data-theme="auto" title="Igual que el sistema operativo">Sistema</button></div>
          <p class="cw-help">El idioma y el tema son los mismos en el laboratorio principal.</p>
          </section>
          <button type="button" class="schematic-btn btn-clear-full st-reset" id="cw-st-reset" title="Volver a los valores de fábrica de los ajustes de Circuitos">Restablecer ajustes</button>
        </div>
      </aside>
      <button type="button" class="cw-paste is-hidden" id="cw-paste" title="Pegar lo copiado en el centro de la vista [Ctrl+V]">${uiIcon("paste")}<span>Pegar</span></button>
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
    $("cw-exp-menu").innerHTML = C_EXPERIMENTS.map((e) => `<button type="button" class="dropdown-item" data-cexp="${e.id}" title="${esc(e.guide.objetivo)}"><span class="item-icon">${esc(e.icon)}</span><span class="item-text">${esc(e.title)}</span></button>`).join("");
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
      // Las ventanas del laboratorio no pueden quedar debajo del selector: su borde superior mínimo
      // tiene en cuenta el selector igual que la barra de herramientas
      const app = this.app;
      if (typeof app.panelMinTop === "function" && !app._panelMinTopSwitch) {
        const base = app.panelMinTop.bind(app);
        app._panelMinTopSwitch = true;
        app.panelMinTop = (left, width) => Math.max(base(left, width), this.switchClearTop(left, width));
      }
    }
    // Los experimentos y componentes de circuitos sólo aparecen en su propio espacio (menú «Experimentos» de
    // Circuitos), no en los menús del laboratorio principal.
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
    if (compactScreen() && !this._enteredOnce) this.$("cw-measure").classList.add("is-minimized");
    this._enteredOnce = true;
    this.resize();
    if (!this._fitted) { this.fit(); this._fitted = true; }
    this.setHint();
    this.render();
    lsSet(LS_WS, "circuits");
    this.tour.offer(); // la primera vez: tutorial interactivo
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
    cancelAnimationFrame(this._clearRaf);
    this._clearRaf = requestAnimationFrame(() => this.clearPanelsFromSwitch());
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
    // Dentro del espacio de circuitos, relativo a él (puede estar apartado de la cámara del teléfono)
    const oy = this.active && sw.parentElement === this.root ? this.root.getBoundingClientRect().top : 0;
    sw.style.top = `${Math.round(t.bottom + 8 - oy)}px`;
  }

  /** Borde superior mínimo para que una ventana en [left, left + width] no quede bajo el selector */
  switchClearTop(left, width) {
    const sw = this.switchEl;
    if (!sw || !sw.isConnected) return 0;
    const r = sw.getBoundingClientRect();
    if (!r.width || left >= r.right + 6 || left + width <= r.left - 6) return 0;
    return Math.round(r.bottom + 6);
  }

  /** Vuelve a colocar las ventanas visibles (las del espacio activo) si el selector las tapa */
  clearPanelsFromSwitch() {
    if (this.active) {
      this.root.querySelectorAll(".cw-panel:not(.is-hidden)").forEach((p) => this.keepPanelClear(p));
    } else if (this.app.clampPanel) {
      document.querySelectorAll("body > .hud-panel:not(.is-hidden)").forEach((p) => this.app.clampPanel(p));
    }
  }

  /** Ventana o burbuja del espacio de circuitos: si queda bajo el selector, baja justo debajo de él */
  keepPanelClear(panel) {
    const r = panel.getBoundingClientRect();
    if (!r.width) return;
    const minTop = this.switchClearTop(r.left, r.width);
    if (minTop && r.top < minTop) {
      const o = this.root.getBoundingClientRect();
      panel.style.left = `${Math.round(r.left - o.left)}px`;
      panel.style.top = `${minTop - Math.round(o.top)}px`;
      panel.style.right = "auto";
      panel.style.bottom = "auto";
    }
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
    if ($("cw-real")) $("cw-real").addEventListener("click", () => this.toggleReal());
    $("cw-palette").addEventListener("click", (e) => {
      if (e.target.closest("#cw-add-btn")) { this.toggleAddMenu(); return; }
      if (e.target.closest('[data-tool="dmm"]')) { this.toggleAddMenu(false); if (this.dmm) this.dmm.show(); return; }
      const b = e.target.closest("[data-tool]");
      if (b) this.setTool(b.dataset.tool);
    });
    document.addEventListener("pointerdown", (e) => { if (!$("cw-add-dd").contains(e.target)) this.toggleAddMenu(false); });
    window.addEventListener("resize", () => this.fitAddMenu());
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
      if (!this.elements.length && !this.boards.length) return;
      this.elements = [];
      this.boards = [];
      this.selBoard = null;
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
    $("cw-data-btn").addEventListener("click", () => { this.data.toggle(); this.syncDataBtn(); });
    // Ajustes de Circuitos
    $("cw-settings-btn").addEventListener("click", () => this.toggleSettings());
    const st = $("cw-settings");
    st.querySelectorAll("[data-cset]").forEach((c) => c.addEventListener("change", () => { this.cset[c.dataset.cset] = c.checked; this.saveCset(); }));
    st.querySelectorAll("#cw-st-dec [data-dec]").forEach((b) => b.addEventListener("click", () => { this.cset.decimals = +b.dataset.dec; this.saveCset(); }));
    st.querySelectorAll("#cw-st-lang [data-lang]").forEach((b) => b.addEventListener("click", () => { if (typeof I18N !== "undefined") I18N.setLang(b.dataset.lang); this.syncSettings(); }));
    st.querySelectorAll("#cw-st-theme [data-theme]").forEach((b) => b.addEventListener("click", () => { if (this.app.setTheme) this.app.setTheme(b.dataset.theme); this.syncSettings(); this.render(); }));
    if ($("cw-st-real")) $("cw-st-real").addEventListener("change", (e) => { if (!!e.target.checked !== !!this.real) this.toggleReal(); this.syncSettings(); });
    $("cw-st-reset").addEventListener("click", () => { this.cset = Object.assign({}, C_SET_DEFAULTS); this.saveCset(); });
    $("cw-paste").addEventListener("click", () => this.paste(this.viewCenter()));
    $("cw-zoom-in").addEventListener("click", () => this.zoomAt(1.2));
    $("cw-zoom-out").addEventListener("click", () => this.zoomAt(1 / 1.2));
    $("cw-fit").addEventListener("click", () => this.fit());
    this.root.querySelectorAll("[data-close]").forEach((b) => b.addEventListener("click", () => {
      $(b.dataset.close).classList.add("is-hidden");
      if (b.dataset.close === "cw-inspector") this.select(null);
      if (b.dataset.close === "cw-dmm" && this.dmm) this.dmm.hide();
      if (b.dataset.close === "cw-data") this.syncDataBtn();
      if (b.dataset.close === "cw-settings") this.syncSettings();
    }));
    this.root.querySelectorAll("[data-min]").forEach((b) => b.addEventListener("click", () => {
      const p = $(b.dataset.min);
      p.classList.toggle("is-minimized");
      b.textContent = p.classList.contains("is-minimized") ? "□" : "—";
      if (p === this.data.panel) this.data.refresh();
      this.render(); // los cables del multímetro salen de su ventana o de su burbuja
      requestAnimationFrame(() => this.keepPanelClear(p));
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
        else if (!typing && k === "c" && !String(window.getSelection ? window.getSelection() : "")) { e.preventDefault(); this.copy(); }
        else if (!typing && k === "v") { e.preventDefault(); this.paste(this.hoverPt || this.viewCenter()); }
        else if (!typing && k === "d") { e.preventDefault(); this.duplicate(); }
        else if (!typing && k === "a") { e.preventDefault(); this.setGroup([...this.elements]); }
        return;
      }
      if (typing) return;
      if ((k === "delete" || k === "backspace") && this.group.length) { e.preventDefault(); this.removeGroup(); }
      else if ((k === "delete" || k === "backspace") && this.selected) { e.preventDefault(); this.removeElement(this.selected); }
      else if ((k === "delete" || k === "backspace") && this.selBoard) { e.preventDefault(); this.removeBoard(this.selBoard); }
      else if (k === "r" && this.selected) { e.preventDefault(); this.rotate(this.selected); }
      else if (k === "p") this.togglePot();
      else if (k === "enter" && this.data.open && !(t && (t.tagName === "BUTTON" || t.tagName === "SELECT"))) { e.preventDefault(); this.data.record(true); }
      else if (/^[1-9]$/.test(k) && C_TOOLS[+k - 1]) this.setTool(C_TOOLS[+k - 1].id);
      else if (k === "escape" && this.$("cw-add-dd").classList.contains("is-open")) this.toggleAddMenu(false);
      else if (k === "escape") { this.setTool("select"); this.select(null); this.drag = null; if (!this.$("cw-settings").classList.contains("is-hidden")) this.toggleSettings(false); this.render(); }
    };
    window.addEventListener("keydown", onKey, true);
    window.addEventListener("keyup", onKey, true);
  }

  /** Ventanas del espacio: se arrastran desde su cabecera */
  makeDraggable(panel, header) {
    let start = null;
    header.addEventListener("pointerdown", (e) => {
      if (e.target.closest("button")) return;
      // Posición dentro del espacio (que puede estar apartado de la cámara del teléfono)
      const r = panel.getBoundingClientRect(), o = this.root.getBoundingClientRect();
      start = { x: e.clientX, y: e.clientY, l: r.left - o.left, t: r.top - o.top, moved: false };
      try { header.setPointerCapture(e.pointerId); } catch (err) { /* puntero ya liberado */ }
    });
    header.addEventListener("pointermove", (e) => {
      if (!start) return;
      if (Math.hypot(e.clientX - start.x, e.clientY - start.y) > 4) start.moved = true;
      if (!start.moved) return;
      const l = Math.max(0, Math.min(this.root.clientWidth - 60, start.l + e.clientX - start.x));
      const t = Math.max(0, Math.min(this.root.clientHeight - 30, start.t + e.clientY - start.y));
      panel.style.left = `${l}px`;
      panel.style.top = `${t}px`;
      panel.style.right = "auto";
      panel.style.bottom = "auto";
      if (this.dmm && panel === this.dmm.panel) this.render();
    });
    const end = () => { start = null; };
    header.addEventListener("pointerup", () => {
      // Minimizada (burbuja): un toque sin arrastrar la vuelve a abrir
      const tap = start && !start.moved;
      const moved = start && start.moved;
      start = null;
      if (moved) this.keepPanelClear(panel);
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

  syncDataBtn() {
    const on = this.data.open;
    this.$("cw-data-btn").classList.toggle("active", on);
    this.$("cw-data-btn").setAttribute("aria-pressed", String(on));
  }

  /** Abre o cierra el menú «Agregar» */
  toggleAddMenu(open) {
    const dd = this.$("cw-add-dd");
    const on = open === undefined ? !dd.classList.contains("is-open") : open;
    if (on === dd.classList.contains("is-open")) return;
    dd.classList.toggle("is-open", on);
    this.$("cw-palette").classList.toggle("is-menu-open", on);
    this.$("cw-add-btn").setAttribute("aria-expanded", String(on));
    if (on) this.fitAddMenu();
  }

  /**
   * El menú «Agregar» cuelga de la paleta: en pantallas bajas no cabe hacia abajo. Primero se reparte en cuatro
   * columnas (y, si aún no cabe, sin subtítulos) y después se sube lo necesario para que quede entero en pantalla.
   */
  fitAddMenu() {
    const m = this.root.querySelector(".cw-add-menu");
    if (!m || !this.$("cw-add-dd").classList.contains("is-open")) return;
    m.classList.remove("is-wide", "is-tight");
    m.style.top = "";
    if (getComputedStyle(m).position === "fixed") return; // móvil: ya va anclado sobre la barra inferior
    const vh = window.innerHeight, pad = 8;
    const room = () => vh - 2 * pad;
    // scrollHeight: el alto de todo el contenido (el cuadro puede estar recortado por max-height)
    if (m.scrollHeight > room()) m.classList.add("is-wide");
    if (m.scrollHeight > room()) m.classList.add("is-tight");
    const r = m.getBoundingClientRect();
    const shift = Math.min(r.bottom - (vh - pad), r.top - pad); // subir lo justo, sin salirse por arriba
    if (shift > 0) m.style.top = `${parseFloat(getComputedStyle(m).top) - shift}px`;
  }

  setTool(id) {
    this.tool = id;
    this.toggleAddMenu(false);
    this.root.querySelectorAll(".cw-palette [data-tool]").forEach((b) => b.classList.toggle("active", b.dataset.tool === id));
    // El botón «Agregar» muestra el componente elegido (como en el laboratorio principal)
    const comp = C_MENU_TITLE[id] !== undefined;
    this.$("cw-add-btn").classList.toggle("active", comp);
    this.$("cw-add-ico").innerHTML = svgIcon(comp ? id : "add");
    this.$("cw-add-lbl").textContent = tr(comp ? C_TYPE_NAME[id] : "Agregar");
    this.drag = null;
    this.setHint();
    this.render();
  }

  setHint() {
    const h = this.$("cw-hint");
    const msgs = {
      select: this.elements.length ? "" : "Abre «Agregar», elige un componente y colócalo en la cuadrícula, o carga un experimento",
      wire: "Arrastra de un punto a otro para tender un cable",
      delete: "Toca un elemento para borrarlo",
      battery: "Toca para colocar la pila o arrastra de su borne − a su borne +",
      board: "Toca donde quieras poner la protoboard"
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
    const narrow = W <= 640, short = !narrow && H <= 520;
    // En el móvil en horizontal las ventanas empiezan como burbujas: sólo hay que dejar sitio a la paleta
    const left = narrow ? 24 : 110, top = narrow ? 90 : short ? 60 : 80, right = narrow ? 78 : short ? 70 : 370, bottom = narrow ? 90 : short ? 24 : 40;
    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    for (const e of this.elements) for (const p of [e.a, e.b]) {
      minX = Math.min(minX, p.x); maxX = Math.max(maxX, p.x); minY = Math.min(minY, p.y); maxY = Math.max(maxY, p.y);
    }
    for (const b of this.boards) {
      minX = Math.min(minX, b.x - 1); maxX = Math.max(maxX, b.x + b.cols); minY = Math.min(minY, b.y - 1); maxY = Math.max(maxY, b.y + PB_ROWS);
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
    this.selBoard = null;
    this.group = [];
    this.renderInspector();
    this.render();
  }

  /** Elige una protoboard (su inspector: tamaño, rieles partidos, láminas) */
  selectBoard(b) {
    this.selected = null;
    this.group = [];
    this.selBoard = b;
    this.renderInspector();
    this.render();
  }

  /** Protoboard bajo el punto w del mundo (px) */
  boardAt(w) {
    const f = { x: w.x / GRID, y: w.y / GRID };
    for (let i = this.boards.length - 1; i >= 0; i--) if (pbContains(this.boards[i], f)) return this.boards[i];
    return null;
  }

  /** Coloca una protoboard centrada en el punto g */
  addBoard(g) {
    if (this.boards.length >= 8) { showToast("Ya hay demasiadas protoboards en la hoja", 2200); return null; }
    const b = { id: newId(), x: g.x - 15, y: g.y - 8, cols: 30, split: false };
    this.boards.push(b);
    return b;
  }

  removeBoard(b) {
    this.boards = this.boards.filter((x) => x !== b);
    if (this.selBoard === b) this.selBoard = null;
    this.renderInspector();
    this.changed(true);
  }

  /** Selección múltiple (un solo elemento se elige como siempre) */
  setGroup(list) {
    const g = list.filter((e) => this.elements.includes(e));
    if (g.length <= 1) return this.select(g[0] || null);
    this.selected = null;
    this.group = g;
    this.renderInspector();
    this.render();
  }

  /** Cables de fuera del grupo con un extremo en un borne del grupo (se estiran al moverlo) */
  groupAttached(list) {
    const inG = new Set(list), pts = new Set();
    const k = (p) => `${p.x},${p.y}`;
    for (const e of list) { pts.add(k(e.a)); pts.add(k(e.b)); }
    const out = [];
    for (const w of this.elements) {
      if (w.type !== "wire" || inG.has(w)) continue;
      for (const end of ["a", "b"]) if (pts.has(k(w[end]))) out.push({ w, end, p0: { ...w[end] } });
    }
    return out;
  }

  /* ---------------------------------------------- copiar, pegar, duplicar */
  selection() {
    return this.group.length ? this.group : this.selected ? [this.selected] : [];
  }

  copy() {
    const items = this.selection();
    if (!items.length) { showToast("Elige primero lo que quieres copiar", 1800); return; }
    this.clip = items.map((e) => { const o = stripTransient(JSON.parse(JSON.stringify(e))); delete o.id; return o; });
    this.$("cw-paste").classList.remove("is-hidden");
    showToast(items.length === 1 ? "1 elemento copiado" : `${items.length} elementos copiados`, 1500);
  }

  viewCenter() {
    return this.toGrid(this.toWorld(this.W / 2, this.H / 2));
  }

  /** Pega una copia centrada en el punto p de la cuadrícula */
  paste(p) {
    if (!this.clip || !this.clip.length) { showToast("No hay nada copiado", 1500); return; }
    const bb = this.bbox(this.clip);
    const t = p || this.viewCenter();
    this.pasteItems(this.clip, t.x - Math.round((bb.x0 + bb.x1) / 2), t.y - Math.round((bb.y0 + bb.y1) / 2));
  }

  /** Copia la selección justo a su derecha */
  duplicate() {
    const items = this.selection();
    if (!items.length) { showToast("Elige primero lo que quieres duplicar", 1800); return; }
    const bb = this.bbox(items);
    this.pasteItems(items, bb.x1 - bb.x0 + 2, 0);
  }

  bbox(items) {
    let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    for (const e of items) for (const q of [e.a, e.b]) { x0 = Math.min(x0, q.x); y0 = Math.min(y0, q.y); x1 = Math.max(x1, q.x); y1 = Math.max(y1, q.y); }
    return { x0, y0, x1, y1 };
  }

  pasteItems(items, dx, dy) {
    if (this.elements.length + items.length > MAX_ELEMENTS) { showToast("Demasiados elementos en la hoja", 2400); return; }
    // Si la copia cae exactamente encima de lo que ya hay, se corre en diagonal
    const taken = new Set(this.elements.map((e) => `${e.a.x},${e.a.y},${e.b.x},${e.b.y}`));
    const clash = (ox, oy) => items.some((e) => taken.has(`${e.a.x + ox},${e.a.y + oy},${e.b.x + ox},${e.b.y + oy}`));
    for (let i = 0; i < 30 && clash(dx, dy); i++) { dx++; dy++; }
    const added = [];
    for (const src of items) {
      const o = JSON.parse(JSON.stringify(src));
      stripTransient(o);
      delete o.id;
      delete o.dev; // otra resistencia «física»: otra desviación dentro de la tolerancia
      const type = o.type;
      if (!C_DEFAULTS[type]) continue;
      // El nombre se conserva si está libre; si no, el siguiente de su tipo (R1 → R2…)
      const name = o.name && !this.byName(o.name) ? o.name : this.nextName(type);
      const { a, b, ...props } = o;
      added.push(this.addElement(type, { x: a.x + dx, y: a.y + dy }, { x: b.x + dx, y: b.y + dy }, { ...props, name }));
    }
    if (!added.length) return;
    this.setTool("select");
    this.changed(true);
    this.setGroup(added);
    showToast(added.length === 1 ? "1 elemento pegado" : `${added.length} elementos pegados`, 1500);
  }

  removeGroup() {
    const g = new Set(this.group);
    if (!g.size) return;
    this.elements = this.elements.filter((e) => !g.has(e));
    this.group = [];
    this.selected = null;
    this.renderInspector();
    this.changed(true);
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
    // Puntas del multímetro: se agarran con cualquier herramienta
    const probe = this.dmm && this.dmm.hitProbe(s, (p) => this.gridToScreen(p));
    if (probe) {
      this.drag = { kind: "probe", which: probe };
      this.downAt = s;
      this.moved = false;
      this.canvas.style.cursor = "grabbing";
      return;
    }
    const w = this.toWorld(s.x, s.y);
    const g = this.toGrid(w);
    const hit = this.hitTest(w);
    this.downAt = s;
    this.moved = false;
    if (this.tool === "select") {
      if (hit && !hit.end && this.group.includes(hit.el)) this.drag = { kind: "gmove", g0: g, items: this.group.map((el) => ({ el, a0: { ...el.a }, b0: { ...el.b } })), attached: this.groupAttached(this.group) };
      else if (!hit && e.shiftKey) this.drag = { kind: "box", w0: w, w1: w };
      else if (hit && hit.end) this.drag = { kind: "end", el: hit.el, which: hit.end, g0: { ...hit.el[hit.end] } };
      else if (hit) this.drag = { kind: "move", el: hit.el, g0: g, a0: { ...hit.el.a }, b0: { ...hit.el.b }, attached: this.attachedWires(hit.el) };
      else if (this.selBoard && this.boardAt(w) === this.selBoard) {
        // Protoboard elegida: se arrastra con todo lo que tiene pinchado
        const b = this.selBoard;
        const on = (p) => pbContains(b, p);
        const items = this.elements.filter((el) => on(el.a) && on(el.b));
        this.drag = { kind: "bmove", board: b, g0: g, x0: b.x, y0: b.y, items: items.map((el) => ({ el, a0: { ...el.a }, b0: { ...el.b } })), attached: this.groupAttached(items) };
      } else {
        // Fondo: arrastrar desplaza la hoja; mantener pulsado un momento y arrastrar selecciona un área
        const d = (this.drag = { kind: "pan", s0: s, c0: { ...this.camera } });
        d.lpT = setTimeout(() => {
          if (this.drag !== d || this.moved || this.pointers.size !== 1) return;
          d.kind = "box"; d.w0 = w; d.w1 = w;
          try { if (navigator.vibrate) navigator.vibrate(15); } catch (err) { /* sin vibración */ }
          this.render();
        }, 450);
      }
      this.downHit = hit;
      this.downBoard = hit ? null : this.boardAt(w);
    } else if (this.tool === "delete") {
      this.drag = { kind: "pan", s0: s, c0: { ...this.camera } };
      this.downHit = hit;
      this.downBoard = hit ? null : this.boardAt(w);
    } else {
      this.drag = { kind: "place", type: this.tool, start: g, cur: g };
      this.downHit = null;
      this.downBoard = null;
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
      if (this.dmm && e.pointerType !== "touch" && this.dmm.hitProbe(s, (p) => this.gridToScreen(p))) { this.canvas.style.cursor = "grab"; return; }
      if (this.tool === "select" || this.tool === "delete") {
        const hit = e.pointerType === "touch" ? null : this.hitTest(w);
        const hv = hit ? hit.el : null;
        const hb = !hit && this.boards.length ? this.boardAt(w) : null;
        this.canvas.style.cursor = !hit ? (hb ? (this.tool === "delete" ? "pointer" : hb === this.selBoard ? "move" : "pointer") : this.tool === "select" ? "grab" : "default") : this.tool === "delete" ? "pointer" : hit.end ? "crosshair" : hv.type === "switch" ? "pointer" : "move";
        if (this.boards.length) this.render(); // agujero y lámina bajo el puntero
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
    if (d.kind === "probe") {
      // La punta sigue al puntero y se engancha al punto del circuito más cercano
      const w = this.toWorld(s.x, s.y);
      const f = { x: w.x / GRID, y: w.y / GRID };
      const sn = { x: Math.round(f.x), y: Math.round(f.y) };
      this.dmm.d[d.which] = Math.hypot(f.x - sn.x, f.y - sn.y) < 0.42 && this.probeNode(sn) ? sn : f;
      this.solve();
    } else if (d.kind === "box") {
      d.w1 = this.toWorld(s.x, s.y);
    } else if (d.kind === "gmove" && this.moved) {
      const dx = g.x - d.g0.x, dy = g.y - d.g0.y;
      for (const it of d.items) { it.el.a = { x: it.a0.x + dx, y: it.a0.y + dy }; it.el.b = { x: it.b0.x + dx, y: it.b0.y + dy }; }
      for (const at of d.attached) at.w[at.end] = { x: at.p0.x + dx, y: at.p0.y + dy };
      this.solve();
    } else if (d.kind === "bmove" && this.moved) {
      const dx = g.x - d.g0.x, dy = g.y - d.g0.y;
      d.board.x = d.x0 + dx; d.board.y = d.y0 + dy;
      for (const it of d.items) { it.el.a = { x: it.a0.x + dx, y: it.a0.y + dy }; it.el.b = { x: it.b0.x + dx, y: it.b0.y + dy }; }
      for (const at of d.attached) at.w[at.end] = { x: at.p0.x + dx, y: at.p0.y + dy };
      this.solve();
    } else if (d.kind === "pan") {
      if (this.moved) clearTimeout(d.lpT);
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
    clearTimeout(d.lpT);
    if (d.kind === "probe") { this.dmm.persist(); this.canvas.style.cursor = ""; this.render(); return; }
    if (cancel) { this.render(); return; }
    if (d.kind === "box") {
      const x0 = Math.min(d.w0.x, d.w1.x) / GRID, x1 = Math.max(d.w0.x, d.w1.x) / GRID;
      const y0 = Math.min(d.w0.y, d.w1.y) / GRID, y1 = Math.max(d.w0.y, d.w1.y) / GRID;
      const inside = (p) => p.x >= x0 - 0.01 && p.x <= x1 + 0.01 && p.y >= y0 - 0.01 && p.y <= y1 + 0.01;
      this.setGroup(this.elements.filter((el) => inside(el.a) && inside(el.b)));
      return;
    }
    if ((d.kind === "gmove" || d.kind === "bmove") && this.moved) { this.changed(true); return; }
    if (d.kind === "place" && d.type === "board") {
      const b = this.addBoard(d.cur);
      this.setTool("select");
      if (b) { this.selectBoard(b); this.changed(true); }
      return;
    }
    if (d.kind === "place") {
      const segs = this.placeRoute(d);
      if (!segs.length) { this.render(); return; }
      // Pila arrastrada: de su borne − (inicio) a su borne + (final)
      let el = null;
      for (const sg of segs) el = this.addElement(d.type, sg.a, sg.b);
      if (d.type !== "wire") this.select(el);
      // Sin colocación continua, tras colocar un componente se vuelve a Seleccionar
      if (d.type !== "wire" && !this.cset.continuous) this.setTool("select");
      this.changed(true);
      return;
    }
    if (!this.moved) {
      const hit = this.downHit;
      if (this.tool === "delete") { if (hit) this.removeElement(hit.el); else if (this.downBoard) this.removeBoard(this.downBoard); else this.render(); return; }
      if (hit) {
        if (hit.el.type === "switch") { hit.el.closed = !hit.el.closed; this.select(hit.el); this.changed(true); return; }
        this.select(hit.el);
      } else if (this.downBoard) this.selectBoard(this.downBoard);
      else this.select(null);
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

  /* ------------------------------------------------------------ ajustes */
  toggleSettings(open) {
    const p = this.$("cw-settings");
    const on = open === undefined ? p.classList.contains("is-hidden") : open;
    p.classList.toggle("is-hidden", !on);
    if (on) {
      p.classList.remove("is-minimized");
      const mb = p.querySelector('[data-min="cw-settings"]');
      if (mb) mb.textContent = "—";
      // Teléfono: las demás ventanas abiertas ocupan la misma franja de abajo; se recogen en su burbuja
      if (window.matchMedia && window.matchMedia("(max-width: 640px)").matches) {
        this.root.querySelectorAll(".cw-panel:not(.is-hidden):not(.is-minimized)").forEach((o) => {
          if (o === p) return;
          const b = o.querySelector(`[data-min="${o.id}"]`);
          if (b) b.click();
        });
      }
      requestAnimationFrame(() => this.keepPanelClear(p));
    }
    this.syncSettings();
  }

  /** Guarda los ajustes y los aplica (decimales, dibujo) */
  saveCset() {
    lsSet(LS_CSET, JSON.stringify(this.cset));
    cwDecimals = this.cset.decimals;
    this.syncSettings();
    this.renderMeasurements && this.renderMeasurements();
    if (this.selected) this.renderInspector();
    this.render();
  }

  /** Refleja los ajustes en los controles de su ventana y en el botón de la barra */
  syncSettings() {
    const p = this.$("cw-settings");
    if (!p) return;
    const open = !p.classList.contains("is-hidden");
    this.$("cw-settings-btn").classList.toggle("active", open);
    this.$("cw-settings-btn").setAttribute("aria-pressed", String(open));
    p.querySelectorAll("[data-cset]").forEach((c) => { c.checked = !!this.cset[c.dataset.cset]; });
    p.querySelectorAll("#cw-st-dec [data-dec]").forEach((b) => b.classList.toggle("active", +b.dataset.dec === this.cset.decimals));
    const lang = typeof I18N !== "undefined" ? I18N.lang : "es";
    p.querySelectorAll("#cw-st-lang [data-lang]").forEach((b) => b.classList.toggle("active", b.dataset.lang === lang));
    const theme = this.app.getTheme ? this.app.getTheme() : "light";
    p.querySelectorAll("#cw-st-theme [data-theme]").forEach((b) => b.classList.toggle("active", b.dataset.theme === theme));
    if (this.$("cw-st-real")) this.$("cw-st-real").checked = !!this.real;
  }

  /** Modo realista: instrumentos reales, tolerancias, componentes que se queman y pilas que se gastan */
  toggleReal() {
    this.real = !this.real;
    if (!this.real && this.tool === "board") this.setTool("select");
    lsSet(LS_REAL, this.real ? "1" : "0");
    this.syncReal();
    this.solve();
    this.renderInspector();
    this.render();
    showToast(this.real ? "Modo realista: instrumentos reales, tolerancias y componentes que se queman" : "Modo ideal: instrumentos y componentes ideales", 2600);
  }

  syncReal() {
    const b = this.$("cw-real");
    if (!b) return;
    b.classList.toggle("active", this.real);
    b.setAttribute("aria-pressed", String(this.real));
    this.root.classList.toggle("cw-is-real", this.real);
    this.syncSettings && this.$("cw-settings") && this.syncSettings();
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
    if (type === "resistor" && !isFinite(el.dev)) el.dev = Math.random() * 2 - 1; // desviación de esta resistencia concreta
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
      // En la protoboard un cable sólo conecta por sus dos puntas (no por donde pasa por encima)
      const onBoard = this.boards.length ? (e) => !!(pbAt(this.boards, e.a) && pbAt(this.boards, e.b)) : null;
      const r = splitWiresAtTerminals(this.elements, newId, onBoard);
      if (r.changed) this.elements = r.elements;
    }
    if (this.group.length) this.group = this.group.filter((e) => this.elements.includes(e));
    this.solve();
    this.renderInspector(true);
    this.setHint();
    this.render();
    if (commit) this.commit();
  }

  hasCaps() {
    return this.elements.some((e) => e.type === "capacitor");
  }

  /**
   * Con condensadores el circuito evoluciona en el tiempo: aquí se calcula el estado de este instante
   * (sin avanzar la carga); frame() es quien avanza el tiempo.
   */
  /** El tiempo corre: con condensadores o en modo realista (pilas que se gastan, componentes que se calientan) */
  timeRuns() {
    return this.hasCaps() || this.real;
  }

  /** Elementos para el motor: los del circuito y el multímetro (si sus puntas tocan el circuito) */
  solverElements() {
    const els = this.dmm ? this.elements.concat(this.dmm.elements((p) => this.probeNode(p))) : this.elements;
    if (!this.boards.length) return els;
    // Protoboards: las láminas unen por dentro los agujeros ocupados (patas, cables y puntas)
    const pts = [];
    for (const e of els) pts.push(e.a, e.b);
    return els.concat(boardLinks(this.boards, pts));
  }

  solve() {
    for (let i = 0; i < 4; i++) {
      const prev = this.solution && this.solution.diodeOn;
      this.solution = solveCircuit(this.solverElements(), { dt: this.hasCaps() ? 1 / 60 : 0, diodeOn: prev, real: this.real });
      if (!this.checkFuses()) break; // se fundió un fusible: el circuito cambió
    }
    this.afterSolve();
  }

  /**
   * Fusibles (del circuito y del multímetro): se funden al instante si la corriente supera su valor.
   * Devuelve true si alguno se fundió.
   */
  checkFuses() {
    let blown = false;
    if (this.dmm) {
      const msg = this.dmm.afterSolve(this.solution);
      if (msg) { showToast(msg, 6000); blown = true; }
    }
    for (const e of this.elements) {
      if (e.type !== "fuse" || e.blown) continue;
      const r = this.result(e);
      if (r && Math.abs(r.I) > (e.rating || 1)) {
        e.blown = true;
        blown = true;
        showToast(`${tr("Se fundió el fusible")} ${e.name} (${fmtShort(Math.abs(r.I))} A > ${fmtShort(e.rating)} A)`, 4000);
        this.scheduleCommit();
      }
    }
    return blown;
  }

  /** Un componente se quemó o se fundió: se guarda como un paso (se puede deshacer) */
  scheduleCommit() {
    clearTimeout(this._failT);
    this._failT = setTimeout(() => { this.renderInspector(); this.commit(); }, 0);
  }

  /** Paso de tiempo dt (s): condensadores, pilas que se gastan y componentes que se queman */
  step(dt) {
    const prev = this.solution && this.solution.diodeOn;
    const sol = solveCircuit(this.solverElements(), { dt, diodeOn: prev, real: this.real });
    if (!sol.ok) return;
    for (const e of this.elements) if (e.type === "capacitor") { const r = sol.results.get(e.id); if (r) e._vC = r.V; }
    this.simTime += dt;
    this.solution = sol;
    if (this.real) this.stepReal(dt);
    if (this.checkFuses()) this.solve();
  }

  /** Modo realista: descarga de las pilas y componentes que se queman si se pasan de su límite */
  stepReal(dt) {
    let failed = null;
    for (const e of this.elements) {
      const r = this.result(e);
      if (!r) continue;
      if (e.type === "battery" && e.soc > 0 && Math.abs(r.I) > 1e-9) {
        e.soc = Math.max(0, e.soc - (Math.abs(r.I) * dt) / (3600 * Math.max(0.001, e.cap || 2)));
        if (e.soc === 0) failed = `${tr("La pila")} ${e.name} ${tr("se agotó")}`;
      }
      if (e.blown) { if (e._smoke > 0) { e._smoke -= dt; this._dirty = true; } continue; }
      // Exceso: bombilla > 1,5·P nominal; resistencia > 2·P máxima; LED > 50 mA
      const over = e.type === "bulb" ? Math.abs(r.P) > 1.5 * (e.Pnom || 1)
        : e.type === "resistor" ? Math.abs(r.P) > 2 * (e.Pmax || 25)
        : e.type === "led" ? Math.abs(r.I) > LED_IMAX : false;
      e._ov = over ? (e._ov || 0) + dt : 0;
      const limit = e.type === "resistor" ? 1.2 : 0.35; // s: una resistencia tarda algo más en quemarse
      if (e._ov > limit) {
        e.blown = true;
        e._smoke = 2.5;
        failed = `${e.name}: ${tr(e.type === "bulb" ? "la bombilla se fundió" : e.type === "led" ? "el LED se quemó" : "la resistencia se quemó")}`;
      }
    }
    if (failed) {
      showToast(failed, 4000);
      this.solve();
      this.scheduleCommit();
    }
  }

  /**
   * Punto del circuito que toca una punta del multímetro: un borne, o un punto en medio de un cable
   * (se toma un extremo del cable: tiene el mismo potencial). null si no toca nada.
   */
  probeNode(p) {
    if (!p) return null;
    const x = Math.round(p.x), y = Math.round(p.y);
    if (Math.abs(p.x - x) > 1e-6 || Math.abs(p.y - y) > 1e-6) return null;
    const q = { x, y };
    for (const e of this.elements) if (samePt(e.a, q) || samePt(e.b, q)) return q;
    if (this.boards.length && pbAt(this.boards, q)) return q; // un agujero de la protoboard
    for (const w of this.elements) {
      if (w.type !== "wire") continue;
      const dx = w.b.x - w.a.x, dy = w.b.y - w.a.y;
      if ((q.x - w.a.x) * dy - (q.y - w.a.y) * dx !== 0) continue;
      const t = dx !== 0 ? (q.x - w.a.x) / dx : (q.y - w.a.y) / dy;
      if (t > 0 && t < 1) return { ...w.a };
    }
    return null;
  }

  /** De coordenadas de cuadrícula a pantalla */
  gridToScreen(p) {
    const c = this.camera;
    return { x: p.x * GRID * c.zoom + c.x, y: p.y * GRID * c.zoom + c.y };
  }

  /** Tras calcular: tablas, guía, datos y aviso de cortocircuito */
  afterSolve() {
    this.renderMeasurements();
    this.renderGuideLive();
    if (this.data) this.data.onSolve();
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
    const o = { experiment: this.experiment ? this.experiment.id : null, elements: this.elements.map((e) => stripTransient({ ...e })) };
    if (this.boards.length) o.boards = this.boards.map((b) => ({ ...b }));
    return JSON.stringify(o);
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
    this.resetTime();
    if (this.data) this.data.onCommit();
  }

  /** t = 0 desde ahora; V₀ de cada condensador = su voltaje actual (para la teoría de la carga) */
  resetTime() {
    this.simTime = 0;
    for (const e of this.elements) if (e.type === "capacitor") e._v0 = +e._vC || 0;
  }

  persist() {
    if (this.current) lsSet(LS_CIRCUIT, this.current.slice(0, -1) + `,"pot":${this.showPot ? "true" : "false"}}`);
  }

  restore(s) {
    const d = JSON.parse(s);
    this.elements = d.elements;
    this.boards = Array.isArray(d.boards) ? d.boards : [];
    this.selBoard = null;
    this.experiment = d.experiment ? C_EXPERIMENTS.find((x) => x.id === d.experiment) || null : null;
    this.current = s;
    this.selected = null;
    this.group = [];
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
    const def = C_EXPERIMENTS.find((e) => e.id === id);
    if (!def) return;
    this.elements = [];
    this.boards = REAL_LAB && def.boards ? sanitizeBoards(def.boards(), newId) : [];
    this.selBoard = null;
    if (this.boards.length && !this.real) this.toggleReal(); // la protoboard es del modo realista
    for (const p of def.build()) this.addElement(p.type, p.a, p.b, p);
    this.experiment = def;
    this.selected = null;
    this.group = [];
    this.setTool("select");
    this.changed(true);
    this.fit();
    const g = this.$("cw-guide");
    g.classList.remove("is-hidden", "is-minimized");
    this.renderGuide();
    if (compactScreen()) g.classList.add("is-minimized");
    this.data.preset(def);
    // Experimentos que traen el multímetro conectado
    if (def.dmm && this.dmm) {
      Object.assign(this.dmm.d, { on: true, dial: def.dmm.dial, jack: def.dmm.jack, range: def.dmm.range ?? 0, hold: false, red: { x: def.dmm.red[0], y: def.dmm.red[1] }, black: { x: def.dmm.black[0], y: def.dmm.black[1] } });
      this.dmm.panel.classList.remove("is-hidden");
      if (compactScreen()) this.dmm.panel.classList.add("is-minimized");
      this.dmm.changed();
    } else if (this.dmm && (this.dmm.d.red || this.dmm.d.black)) {
      // Las puntas no quedan sobre puntos al azar del circuito nuevo: vuelven a colgar del multímetro
      this.dmm.d.red = this.dmm.d.black = null;
      this.dmm.changed();
    }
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
      circuit: { elements: this.elements.map((e) => { const o = stripTransient({ ...e }); delete o.id; return o; }), ...(this.boards.length ? { boards: this.boards.map(({ id, ...b }) => b) } : {}) },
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
    this.boards = REAL_LAB ? sanitizeBoards(data.circuit && data.circuit.boards, newId) : [];
    this.selBoard = null;
    this.experiment = data.experiment ? C_EXPERIMENTS.find((x) => x.id === data.experiment) || null : null;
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
    if (this.group.length > 1) return this.renderGroupInspector(valuesOnly);
    if (!this.selected && this.selBoard && this.boards.includes(this.selBoard)) return this.renderBoardInspector(valuesOnly);
    const el = this.selected;
    if (!el || !this.elements.includes(el)) { panel.classList.add("is-hidden"); this.selected = null; return; }
    const body = this.$("cw-insp-body");
    const res = this.result(el);
    const readings = () => {
      if (!res) return "";
      const bat = el.type === "battery";
      const rows = el.type === "voltmeter" ? [["Lectura V", fmtNum(res.V), "V"]]
        : el.type === "ohmmeter" ? [["Lectura R", fmtOhm(res.R), ""]]
        : el.type === "capacitor" ? [["Voltaje V", fmtNum(res.V), "V"], ["Carga Q = C·V", fmtNum(res.Q), "C"], ["Corriente I", fmtNum(res.I), "A"], ["Tiempo t", fmtNum(this.simTime, 2), "s"]]
        : el.type === "diode" || el.type === "led" ? [["Estado", tr(res.on ? "conduce" : "no conduce"), ""], ["Voltaje V", fmtNum(res.V), "V"], ["Corriente I", fmtNum(res.I), "A"], ["Potencia P", fmtNum(res.P), "W"]]
        : el.type === "wire" || el.type === "fuse" ? [["Corriente I", fmtNum(res.I), "A"]]
        : el.type === "psu" ? [["Modo", res.mode === "CC" ? tr("CC (limita la corriente)") : tr("CV (voltaje constante)"), ""], ["Voltaje en bornes", fmtNum(-res.V), "V"], ["Corriente que entrega", fmtNum(res.I), "A"], ["Potencia que entrega", fmtNum(-res.P), "W"]]
        : [[bat ? "Voltaje entre bornes" : "Voltaje V", fmtNum(bat ? -res.V : res.V), "V"], [bat ? "Corriente que entrega" : "Corriente I", fmtNum(res.I), "A"], [bat ? "Potencia que entrega" : "Potencia P", fmtNum(bat ? -res.P : res.P), "W"]];
      let html = rows.map(([l, v, u]) => `<div class="mini-row"><span>${esc(l)}:</span> <span>${esc(v)} ${u}</span></div>`).join("");
      if (this.real && el.type === "battery") html += `<div class="mini-row"><span>${esc(tr("Carga"))}:</span> <span>${Math.round(100 * (el.soc ?? 1))} % · ε = ${fmtNum(batteryState(el, true).emf, 2)} V</span></div>`;
      if (this.real && el.type === "resistor" && !el.blown && Math.abs(res.P) > (el.Pmax || 25)) html += `<div class="cw-alert">${esc(tr("⚠ Se está calentando: disipa más de su potencia máxima."))}</div>`;
      if (el.type === "led" && Math.abs(res.I) > LED_IMAX) html += `<div class="cw-alert">${esc(tr("⚠ Corriente excesiva (más de 50 mA): un LED real se fundiría. Pon una resistencia en serie."))}</div>`;
      return html;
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
    if (el.blown && (el.type === "fuse" || this.real)) html += `<div class="cw-alert">${esc(tr(el.type === "fuse" ? "Fundido: no conduce." : el.type === "bulb" ? "Fundida: el filamento se rompió." : "Quemado: ya no conduce."))}</div><button type="button" class="schematic-btn btn-clear-full" data-act="replace">↺ ${esc(tr("Reemplazar"))}</button>`;
    if (el.type === "battery") {
      html += field("emf", "Fuerza electromotriz (ε)", "V", 0, 24, 0.5);
      html += field("r", "Resistencia interna (r)", "Ω", 0, 10, 0.1);
      if (this.real) {
        html += field("cap", "Capacidad (Ah)", "Ah", 0.01, 5, 0.01);
        html += `<button type="button" class="schematic-btn btn-clear-full" data-act="recharge">🔋 Recargar (100 %)</button>`;
        html += `<p class="cw-help">${esc(tr("Una pila real se gasta: su fem baja al descargarse y su resistencia interna crece. Con poca capacidad se ve en unos minutos."))}</p>`;
      }
      html += `<button type="button" class="schematic-btn btn-clear-full" data-act="flip">⇅ Invertir polaridad</button>`;
    } else if (el.type === "resistor") {
      if (this.real) {
        // Valores comerciales (serie E12) y código de colores: el valor real difiere dentro de la tolerancia
        const idx = E12.indexOf(nearestE12(el.R));
        const bands = colorBands(el.R) || [];
        const tb = TOL_BANDS[el.tol ?? 0.05] || TOL_BANDS[0.05];
        html += `<div class="control-group"><div class="control-label"><span>${esc(tr("Resistencia nominal (serie E12)"))}</span><span class="param-val">${fmtOhm(el.R)}</span></div>
          <div class="cw-field"><input type="range" data-e12 min="0" max="${E12.length - 1}" step="1" value="${idx}"></div></div>
          <div class="cw-bands">${bands.concat([tb]).map(([c, n]) => `<span class="cw-band" style="background:${c}" title="${esc(tr(n))}"></span>`).join("")}<span class="cw-band-txt">${bands.concat([tb]).map(([, n]) => esc(tr(n))).join(" · ")}</span></div>
          <div class="control-group"><div class="control-label"><span>${esc(tr("Tolerancia"))}</span></div><div class="rf-seg rf-seg-4 cw-seg">${[0.01, 0.02, 0.05, 0.1].map((t) => `<button type="button" class="preset-btn${(el.tol ?? 0.05) === t ? " active" : ""}" data-tol="${t}">±${t * 100} %</button>`).join("")}</div></div>
          <div class="control-group"><div class="control-label"><span>${esc(tr("Potencia máxima"))}</span></div><div class="rf-seg rf-seg-4 cw-seg">${[0.25, 1, 5, 25].map((w) => `<button type="button" class="preset-btn${(el.Pmax ?? 25) === w ? " active" : ""}" data-pmax="${w}">${w} W</button>`).join("")}</div></div>
          <p class="cw-help">${esc(tr("Una resistencia real no vale exactamente lo que marca: mídela con el multímetro (sin tensión). Si disipa más del doble de su potencia máxima, se quema."))}</p>`;
      } else html += field("R", "Resistencia (R)", "Ω", 1, 200, 1);
    } else if (el.type === "bulb") {
      html += field("R", "Resistencia del filamento (R)", "Ω", 1, 100, 1);
      html += field("Pnom", "Potencia nominal (brillo máximo)", "W", 0.5, 20, 0.1);
    } else if (el.type === "switch") {
      html += `<button type="button" class="schematic-btn btn-clear-full" data-act="toggle">${el.closed ? "Cerrado: toca para abrir" : "Abierto: toca para cerrar"}</button>`;
    } else if (el.type === "psu") {
      html += field("Vset", "Voltaje (V)", "V", 0, 30, 0.1);
      html += field("Ilim", "Límite de corriente", "A", 0.01, 5, 0.01);
      html += `<p class="cw-help">${esc(tr("Como la fuente de un laboratorio: mantiene el voltaje (CV) mientras la corriente no pase del límite; si el circuito pide más, mantiene la corriente en el límite (CC) y baja el voltaje. Protege el circuito."))}</p>`;
    } else if (el.type === "fuse") {
      html += `<div class="control-group"><div class="control-label"><span>${esc(tr("Corriente nominal"))}</span></div><div class="rf-seg rf-seg-4 cw-seg">${[0.1, 0.5, 1, 5].map((a) => `<button type="button" class="preset-btn${(el.rating ?? 1) === a ? " active" : ""}" data-rating="${a}">${a} A</button>`).join("")}</div></div>`;
      html += `<p class="cw-help">${esc(tr("Si la corriente supera su valor, el hilo se funde y abre el circuito. Protege lo que está después."))}</p>`;
    } else if (el.type === "diode") {
      html += field("Vf", "Caída en directa (Vf)", "V", 0.1, 1.5, 0.05);
      html += `<button type="button" class="schematic-btn btn-clear-full" data-act="flip">⇅ Invertir polaridad</button>`;
      html += `<p class="cw-help">Conduce del ánodo (triángulo) al cátodo (barra), con una caída fija Vf (silicio ≈ 0,7 V; germanio ≈ 0,3 V). En sentido inverso no conduce.</p>`;
    } else if (el.type === "led") {
      html += `<div class="control-group"><div class="control-label"><span>Color</span><span class="param-val">Vf = ${fmtShort(LED_VF[el.color])} V</span></div>
        <div class="rf-seg rf-seg-2 cw-led-colors">${Object.keys(LED_VF).map((c) => `<button type="button" class="preset-btn${el.color === c ? " active" : ""}" data-color="${c}"><span class="cw-swatch" style="background:${LED_COLORS[c]}"></span>${esc(LED_COLOR_NAME[c])}</button>`).join("")}</div></div>`;
      html += `<button type="button" class="schematic-btn btn-clear-full" data-act="flip">⇅ Invertir polaridad</button>`;
      html += `<p class="cw-help">Brilla al máximo con unos 20 mA. Cada color necesita una caída distinta (rojo 1,8 V … azul 3,0 V). Sin resistencia en serie la corriente se dispara y el LED se funde.</p>`;
    } else if (el.type === "capacitor") {
      html += field("C", "Capacidad (C)", "F", 0.05, 5, 0.05);
      html += `<button type="button" class="schematic-btn btn-clear-full" data-act="discharge">⏚ Descargar (V = 0)</button>`;
      html += `<p class="cw-help">Valores grandes (supercondensador) para ver la carga a simple vista: con R = 10 Ω y C = 0,5 F, τ = R·C = 5 s. Al cargarse, la corriente cae hasta cero y V tiende a ε.</p>`;
    } else if (el.type === "ohmmeter") {
      html += `<p class="cw-help">Mide la resistencia entre sus bornes con las pilas apagadas, como un óhmetro real (que se usa sin tensión). «OL»: circuito abierto. Con diodos, el borne + es la punta roja.</p>`;
    } else if (el.type === "ammeter") {
      html += `<p class="cw-help">Ideal (resistencia nula). Se conecta en serie: mide la corriente que entra por el borne de la izquierda/arriba de su recorrido (de a a b).</p>`;
    } else if (el.type === "voltmeter") {
      html += `<p class="cw-help">Ideal (resistencia infinita). Se conecta en paralelo: mide V(a) − V(b) entre sus dos bornes.</p>`;
    }
    if (el.type !== "wire") html += `<div class="control-group"><div class="control-label"><span>Nombre</span></div><input type="text" class="cw-name" maxlength="12" value="${esc(el.name || "")}"></div>`;
    html += `<div class="inspector-telemetry-mini" id="cw-insp-read">${readings()}</div>`;
    html += `<div class="cw-actions"><button type="button" class="schematic-btn" data-act="rotate" title="Girar 90° [R]">⟳ Girar</button><button type="button" class="schematic-btn cw-del" data-act="delete" title="Eliminar [Supr]">Eliminar</button></div>`;
    html += `<div class="cw-actions cw-actions-2"><button type="button" class="schematic-btn" data-act="copy" title="Copiar [Ctrl+C]">Copiar</button><button type="button" class="schematic-btn" data-act="dup" title="Duplicar a la derecha [Ctrl+D]">Duplicar</button></div>`;
    body.innerHTML = html;
    panel.classList.remove("is-hidden");
    // Valores: barra y campo numérico sincronizados
    body.querySelectorAll("[data-k]").forEach((inp) => {
      inp.addEventListener("input", () => {
        const v = parseFloat(inp.value);
        if (!isFinite(v)) return;
        const k = inp.dataset.k;
        const lo = k === "emf" ? -1000 : k === "r" || k === "Vset" ? 0 : 0.001;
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
      if (act === "copy") return this.copy();
      if (act === "dup") return this.duplicate();
      if (act === "rotate") return this.rotate(el);
      if (act === "flip") { [el.a, el.b] = [el.b, el.a]; this.changed(true); return; }
      if (act === "toggle") { el.closed = !el.closed; this.renderInspector(); this.changed(true); }
      if (act === "discharge") { el._vC = 0; this.resetTime(); this.solve(); this.render(); }
      if (act === "recharge") { el.soc = 1; this.renderInspector(); this.changed(true); }
      if (act === "replace") { delete el.blown; el._ov = 0; el._smoke = 0; if (el.type === "resistor") el.dev = Math.random() * 2 - 1; this.renderInspector(); this.changed(true); }
    }));
    const e12 = body.querySelector("[data-e12]");
    if (e12) e12.addEventListener("input", () => {
      el.R = E12[+e12.value] || el.R;
      body.querySelector(".param-val").textContent = fmtOhm(el.R);
      const bands = (colorBands(el.R) || []).concat([TOL_BANDS[el.tol ?? 0.05] || TOL_BANDS[0.05]]);
      const box = body.querySelector(".cw-bands");
      if (box) box.innerHTML = bands.map(([c, n]) => `<span class="cw-band" style="background:${c}" title="${esc(tr(n))}"></span>`).join("") + `<span class="cw-band-txt">${bands.map(([, n]) => esc(tr(n))).join(" · ")}</span>`;
      this.changed(false);
      clearTimeout(this._commitT);
      this._commitT = setTimeout(() => this.commit(), 400);
    });
    for (const [attr, key] of [["data-tol", "tol"], ["data-pmax", "Pmax"], ["data-rating", "rating"]]) {
      body.querySelectorAll(`[${attr}]`).forEach((b) => b.addEventListener("click", () => {
        el[key] = +b.getAttribute(attr);
        this.renderInspector();
        this.changed(true);
      }));
    }
    body.querySelectorAll("[data-color]").forEach((b) => b.addEventListener("click", () => {
      el.color = b.dataset.color;
      this.renderInspector();
      this.changed(true);
    }));
  }

  /** Inspector de una protoboard */
  renderBoardInspector(valuesOnly) {
    const panel = this.$("cw-inspector");
    const b = this.selBoard;
    const key = `board:${b.id}:${b.cols}:${b.split}:${this.showLinks}`;
    if (valuesOnly && panel.dataset.for === key && !panel.classList.contains("is-hidden")) return;
    panel.dataset.for = key;
    this.$("cw-insp-title").textContent = tr("PROTOBOARD");
    const body = this.$("cw-insp-body");
    body.innerHTML = `<div class="control-group"><div class="control-label"><span>${esc(tr("Tamaño (columnas)"))}</span></div>
        <div class="rf-seg rf-seg-4 cw-seg">${PB_COLS.map((n) => `<button type="button" class="preset-btn${b.cols === n ? " active" : ""}" data-cols="${n}">${n}</button>`).join("")}</div></div>
      <label class="st-row" title="${esc(tr("Como en muchas protoboards reales: cada riel está cortado a la mitad y hay que unir las dos mitades con un cable"))}"><span><b>${esc(tr("Rieles partidos a la mitad"))}</b><small>${esc(tr("Hay que unir las dos mitades con un puente"))}</small></span><input type="checkbox" class="st-switch" data-split${b.split ? " checked" : ""}></label>
      <label class="st-row"><span><b>${esc(tr("Ver conexiones internas"))}</b><small>${esc(tr("Las láminas que unen los agujeros por dentro"))}</small></span><input type="checkbox" class="st-switch" data-links${this.showLinks ? " checked" : ""}></label>
      <p class="cw-help">${esc(tr("Cada columna de 5 agujeros (a–e y f–j) está unida por dentro; el canal central las separa. Los rieles + y − recorren la placa a lo largo. Las dos patas de un componente en la misma columna lo dejan en cortocircuito. Un cable sólo conecta por sus puntas."))}</p>
      <p class="cw-help">${esc(tr("Con «Seleccionar», arrastra la placa para moverla con todo lo que tiene pinchado."))}</p>
      <div class="cw-actions cw-actions-2"><button type="button" class="schematic-btn cw-del" data-act="delete" title="${esc(tr("Quitar la protoboard (los componentes se quedan) [Supr]"))}">${esc(tr("Eliminar"))}</button></div>`;
    panel.classList.remove("is-hidden");
    body.querySelectorAll("[data-cols]").forEach((btn) => btn.addEventListener("click", () => { b.cols = +btn.dataset.cols; this.renderInspector(); this.changed(true); }));
    body.querySelector("[data-split]").addEventListener("change", (e) => { b.split = e.target.checked; this.renderInspector(); this.changed(true); });
    body.querySelector("[data-links]").addEventListener("change", (e) => { this.showLinks = e.target.checked; this.renderInspector(); this.render(); });
    body.querySelector('[data-act="delete"]').addEventListener("click", () => this.removeBoard(b));
  }

  /** Inspector de una selección múltiple: qué hay y qué se puede hacer con ello */
  renderGroupInspector(valuesOnly) {
    const panel = this.$("cw-inspector");
    const key = "group:" + this.group.map((e) => e.id).join(",");
    if (valuesOnly && panel.dataset.for === key && !panel.classList.contains("is-hidden")) return;
    panel.dataset.for = key;
    this.$("cw-insp-title").textContent = `${tr("SELECCIÓN")} (${this.group.length})`;
    const count = new Map();
    for (const e of this.group) count.set(e.type, (count.get(e.type) || 0) + 1);
    const list = C_ORDER.filter((t) => count.has(t)).map((t) => `<div class="mini-row"><span>${esc(tr(C_TYPE_NAME[t]))}:</span> <span>${count.get(t)}</span></div>`).join("");
    this.$("cw-insp-body").innerHTML = `<div class="inspector-telemetry-mini">${list}</div>
      <div class="cw-actions"><button type="button" class="schematic-btn" data-act="copy" title="Copiar [Ctrl+C]">Copiar</button><button type="button" class="schematic-btn" data-act="dup" title="Duplicar a la derecha [Ctrl+D]">Duplicar</button></div>
      <div class="cw-actions cw-actions-2"><button type="button" class="schematic-btn cw-del" data-act="delete" title="Eliminar todo lo seleccionado [Supr]">Eliminar</button></div>
      <p class="cw-help">${esc(tr("Arrastra cualquier elemento elegido para mover todo el grupo. Esc quita la selección."))}</p>`;
    panel.classList.remove("is-hidden");
    this.$("cw-insp-body").querySelectorAll("[data-act]").forEach((b) => b.addEventListener("click", () => {
      const act = b.dataset.act;
      if (act === "copy") this.copy();
      else if (act === "dup") this.duplicate();
      else if (act === "delete") this.removeGroup();
    }));
  }

  renderMeasurements() {
    const body = this.$("cw-measure-body");
    if (!body) return;
    const items = this.elements.filter((e) => e.type !== "wire").sort((p, q) => C_ORDER.indexOf(p.type) - C_ORDER.indexOf(q.type) || String(p.name).localeCompare(String(q.name), undefined, { numeric: true }));
    if (!items.length) { body.innerHTML = `<tr class="table-empty-row"><td colspan="4">${esc(tr("Sin elementos"))}</td></tr>`; return; }
    body.innerHTML = items.map((e) => {
      const r = this.result(e) || { V: 0, I: 0, P: 0 };
      const bat = e.type === "battery" || e.type === "psu";
      const V = bat ? -r.V : r.V, P = bat ? -r.P : r.P;
      const cells = e.type === "voltmeter" ? [fmtNum(V), "—", "—"] : e.type === "ammeter" ? ["—", fmtNum(r.I), "—"] : e.type === "ohmmeter" ? [fmtOhm(r.R), "—", "—"] : e.type === "switch" ? [fmtNum(V), fmtNum(r.I), "—"] : [fmtNum(V), fmtNum(r.I), fmtNum(P)];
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

  /** Modelo matemático del experimento cargado (FEATURES.mathModels, js/circuit_models.js) */
  mathModel() {
    if (!FEATURES.mathModels || !this.experiment) return null;
    return circuitModel(this, this.experiment.id);
  }

  /** Sección «Modelo matemático» de la guía (se rehace sólo si cambia, p. ej. al editar un valor) */
  renderGuideModel() {
    const sec = this.$("cw-guide-model-sec");
    if (!sec) return;
    const m = this.mathModel();
    sec.classList.toggle("is-hidden", !m);
    if (!m) return;
    const eqs = (list) => `<div class="guide-equations">${(list || []).map((e) => `<span class="eq">${esc(e)}</span>`).join("")}</div>`;
    // Guía breve (FEATURES.compactGuide): modelo general y con los valores usados
    const html = FEATURES.compactGuide
      ? `<div class="section-title">${esc(tr("Modelo matemático"))}</div><div class="guide-model">
      <div class="mm-h">${esc(tr("Modelo general"))}</div>${eqs([...m.ecuaciones, ...m.solucion].map(tr))}
      <div class="mm-h">${esc(tr("Con los valores usados"))}</div>${eqs(m.valores.map(tr))}
      <p class="mm-note">${esc(tr("En «Datos», la línea discontinua de la gráfica es esta solución."))}</p></div>`
      : `<div class="section-title">${esc(tr("Modelo matemático"))}</div><div class="guide-model">
      <div class="mm-h">${esc(tr("Variables"))}</div>
      <ul class="mm-vars">${m.variables.map(([s, t]) => `<li><span class="mm-sym">${esc(s)}</span><span>${esc(tr(t))}</span></li>`).join("")}</ul>
      <div class="mm-h">${esc(tr("Hipótesis"))}</div>
      <ul class="mm-list">${m.hipotesis.map((h) => `<li>${esc(tr(h))}</li>`).join("")}</ul>
      <div class="mm-h">${esc(tr("Ecuaciones del modelo"))}</div>${eqs(m.ecuaciones.map(tr))}
      <div class="mm-h">${esc(tr("Solución"))}</div>${eqs(m.solucion.map(tr))}
      <div class="mm-h">${esc(tr("Con los valores actuales"))}</div>${eqs(m.valores.map(tr))}
      <p class="mm-note">${esc(tr("En «Datos», la línea discontinua de la gráfica es esta solución para los ejes elegidos."))}</p></div>`;
    if (html !== this._modelHtml) {
      this._modelHtml = html;
      sec.innerHTML = html;
    }
  }

  renderGuide() {
    const g = this.$("cw-guide");
    if (g.classList.contains("is-hidden")) return;
    const def = this.guideDef();
    const G = def.guide;
    this.$("cw-guide-title").textContent = tr(def.title).toUpperCase();
    // Guía breve (FEATURES.compactGuide): sólo teoría y modelo; las ecuaciones de la teoría van en el modelo
    const compact = !!FEATURES.compactGuide;
    const hasModel = !!this.mathModel();
    this.$("cw-guide-body").innerHTML = `
      ${compact ? "" : `<div class="guide-section"><div class="section-title">Objetivo</div><p>${esc(G.objetivo)}</p></div>`}
      <div class="guide-section"><div class="section-title">Fundamento teórico</div><p>${esc(G.teoria)}</p>
        ${compact && hasModel ? "" : `<div class="guide-equations">${(G.ecuaciones || []).map((e) => `<span class="eq">${esc(e)}</span>`).join("")}</div>`}</div>
      <div class="guide-section is-hidden" id="cw-guide-model-sec"></div>
      ${compact ? "" : `<div class="guide-section" id="cw-guide-live-sec"><div class="section-title">Teoría vs. medición (en vivo)</div>
        <table class="schematic-data-table guide-compare"><thead><tr><th>Magnitud</th><th>Teoría</th><th>Simulación</th></tr></thead><tbody id="cw-guide-live"></tbody></table></div>
      <div class="guide-section"><div class="section-title">Actividad sugerida</div><ol class="guide-steps">${(G.pasos || []).map((p) => `<li>${esc(p)}</li>`).join("")}</ol></div>`}
      <button type="button" class="schematic-btn btn-clear-full" id="cw-guide-tour" title="Paso a paso: montar, medir y registrar datos">▶ Tutorial interactivo</button>
      ${this.experiment ? `<button type="button" class="schematic-btn btn-clear-full" id="cw-guide-reload">↺ Recargar el circuito del experimento</button>` : ""}`;
    const rl = this.$("cw-guide-reload");
    if (rl) rl.addEventListener("click", () => this.loadExperiment(this.experiment.id));
    this.$("cw-guide-tour").addEventListener("click", () => this.tour.start());
    this._modelHtml = null;
    this.renderGuideLive();
  }

  renderGuideLive() {
    const body = this.$("cw-guide-live");
    if (!body) { this.renderGuideModel(); return; } // guía breve: sin tabla teoría–simulación
    const def = this.guideDef();
    let rows = [];
    try { rows = def.guide.live ? def.guide.live(this) : []; } catch (e) { rows = []; }
    const sec = this.$("cw-guide-live-sec");
    if (sec) sec.classList.toggle("is-hidden", !this.experiment);
    this.renderGuideModel();
    body.innerHTML = rows.map((r) => `<tr><td>${esc(r.label)}</td><td class="theo">${esc(String(r.theo))}</td><td class="meas">${esc(String(r.meas))}</td></tr>`).join("") ||
      `<tr class="table-empty-row"><td colspan="3">${esc(tr("Faltan elementos del experimento (recárgalo)."))}</td></tr>`;
  }

  /* -------------------------------------------------------- dibujo */
  frame(t) {
    const dt = this._lastFrame ? Math.min(0.05, (t - this._lastFrame) / 1000) : 0;
    this._lastFrame = t;
    // Condensadores: el tiempo corre (tablas y gráfica se refrescan unas 8 veces por segundo)
    if (dt > 0 && this.timeRuns() && !(this.drag && this.drag.kind !== "pan" && this.drag.kind !== "pinch")) {
      this.step(dt);
      this._dirty = true;
      if (!this._uiT || t - this._uiT > 120) {
        this._uiT = t;
        this.afterSolve();
        this.renderInspector(true);
        if (this.data) this.data.onTick();
      }
    }
    // Puntos de corriente: avanzan a una rapidez proporcional a la corriente (sentido convencional, de a a b)
    let moving = false;
    if (this.cset.flow && this.solution && !this.solution.short) {
      for (const e of this.elements) {
        if (e.type === "voltmeter" || e.type === "ohmmeter") continue;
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
    if (this.cset.grid) for (let x = x0; x < W; x += g) for (let y = y0; y < H; y += g) ctx.fillRect(x - rr / 2, y - rr / 2, rr, rr);

    ctx.save();
    ctx.translate(c.x, c.y);
    ctx.scale(c.zoom, c.zoom);
    // Grado de cada punto (cuántos bornes llegan): uniones y bornes sueltos
    const deg = new Map();
    for (const e of this.elements) for (const p of [e.a, e.b]) { const k = `${p.x},${p.y}`; deg.set(k, (deg.get(k) || 0) + 1); }
    // Protoboards, debajo de todo (con la lámina del agujero bajo el puntero resaltada)
    let hot = null;
    if (this.boards.length) {
      const dd = this.drag;
      const hp = dd && dd.kind === "place" && dd.type !== "board" ? dd.cur : !dd && this.hoverPt ? this.hoverPt : null;
      const at = hp ? pbAt(this.boards, hp) : null;
      hot = at ? { board: at.board, group: at.group, p: hp } : null;
      drawBoards(ctx, this.boards, { grid: GRID, selected: this.selBoard, links: this.showLinks, hot, used: deg });
    }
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
    for (const e of this.group) halo(e, "rgba(21,101,192,0.22)");
    // Cables primero, componentes encima
    const order = [...this.elements].sort((p, q) => (p.type === "wire" ? 0 : 1) - (q.type === "wire" ? 0 : 1));
    for (const e of order) this.drawElement(ctx, e);
    // Puntos de corriente
    if (this.cset.flow && this.solution && !this.solution.short) for (const e of order) this.drawCurrent(ctx, e);
    // Nodos
    for (const [k, n] of deg) {
      const [x, y] = k.split(",").map(Number);
      if (n >= 3) { ctx.fillStyle = "#111"; ctx.beginPath(); ctx.arc(x * GRID, y * GRID, 4.2, 0, Math.PI * 2); ctx.fill(); }
      else if (n === 1 && !(this.boards.length && pbAt(this.boards, { x, y }))) { ctx.fillStyle = "#fff"; ctx.strokeStyle = "#111"; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.arc(x * GRID, y * GRID, 3.6, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); }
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
    if (this.cset.labels) for (const e of order) this.drawLabel(ctx, e);
    if (this._pot) this.drawPotLabels(ctx);
    // Vista previa al colocar
    const d = this.drag;
    if (d && d.kind === "box") {
      const x = Math.min(d.w0.x, d.w1.x), y = Math.min(d.w0.y, d.w1.y);
      ctx.fillStyle = "rgba(21,101,192,0.07)";
      ctx.strokeStyle = "#1565c0";
      ctx.lineWidth = 1.2 / this.camera.zoom;
      ctx.setLineDash([5 / this.camera.zoom, 4 / this.camera.zoom]);
      ctx.fillRect(x, y, Math.abs(d.w1.x - d.w0.x), Math.abs(d.w1.y - d.w0.y));
      ctx.strokeRect(x, y, Math.abs(d.w1.x - d.w0.x), Math.abs(d.w1.y - d.w0.y));
      ctx.setLineDash([]);
    } else if (d && d.kind === "place" && d.type === "board") {
      ctx.globalAlpha = 0.5;
      drawBoards(ctx, [{ x: d.cur.x - 15, y: d.cur.y - 8, cols: 30, split: false }], { grid: GRID });
      ctx.globalAlpha = 1;
    } else if (d && d.kind === "place") {
      ctx.globalAlpha = 0.45;
      for (const sg of this.placeRoute(d)) this.drawElement(ctx, { type: d.type, a: sg.a, b: sg.b, ...C_DEFAULTS[d.type] }, true);
      ctx.globalAlpha = 1;
    } else if (this.hoverPt && this.tool !== "select" && this.tool !== "delete") {
      ctx.strokeStyle = "rgba(21,101,192,0.7)";
      ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.arc(this.hoverPt.x * GRID, this.hoverPt.y * GRID, 6, 0, Math.PI * 2); ctx.stroke();
    }
    // Nombre del agujero bajo el puntero (a12, + arriba…)
    if (hot && !this.drag) {
      const name = tr(pbHoleName(hot.board, hot.p));
      if (name) {
        const z = this.camera.zoom;
        ctx.font = `600 ${12 / z}px 'SF Mono', ui-monospace, monospace`;
        const tw = ctx.measureText(name).width + 10 / z;
        const tx = hot.p.x * GRID + 12 / z, ty = hot.p.y * GRID - 26 / z;
        ctx.fillStyle = "rgba(17,17,17,0.86)";
        ctx.fillRect(tx, ty, tw, 18 / z);
        ctx.fillStyle = "#fff";
        ctx.textAlign = "left";
        ctx.textBaseline = "middle";
        ctx.fillText(name, tx + 5 / z, ty + 9 / z);
      }
    }
    ctx.restore();
    if (this._pot) this.drawPotLegend(ctx);
    if (this.dmm) this.dmm.drawProbes(ctx, (p) => this.gridToScreen(p), (which) => !!this.probeNode(this.dmm.d[which]));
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
    const x = (this.W - w) / 2;
    let y = this.H - (narrow ? 132 : 62);
    // Si el zoom de la hoja (abajo a la derecha; en la app, más arriba por la zona segura) cae sobre la escala,
    // la escala sube hasta quedar entera por encima de él
    const zoomEl = this.$("cw-zoom-in") && this.$("cw-zoom-in").closest(".cw-zoom");
    if (zoomEl && this.canvas) {
      const cr = this.canvas.getBoundingClientRect(), zr = zoomEl.getBoundingClientRect();
      const zl = zr.left - cr.left, zt = zr.top - cr.top;
      if (zr.width > 0 && zl < x + w + 8 && zr.right - cr.left > x - 8 && zt < y + h + 14 + 6) y = Math.min(y, zt - (h + 14) - 8);
    }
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
    const over = res && e.type !== "voltmeter" && (Math.abs(res.I) > SHORT_CURRENT || (e.type === "led" && Math.abs(res.I) > LED_IMAX));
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
        if (this.real && !ghost) {
          // Modo realista: el componente como es, con su código de colores
          lead(half - 2);
          const hot = res && !e.blown ? Math.max(0, Math.min(1, (Math.abs(res.P) / (e.Pmax || 25) - 1))) : 0;
          if (hot > 0) {
            const glow = ctx.createRadialGradient(m, 0, 3, m, 0, half + 14);
            glow.addColorStop(0, `rgba(255, 87, 34, ${0.25 + 0.5 * hot})`);
            glow.addColorStop(1, "rgba(255, 87, 34, 0)");
            ctx.fillStyle = glow;
            ctx.beginPath(); ctx.arc(m, 0, half + 14, 0, Math.PI * 2); ctx.fill();
          }
          ctx.fillStyle = e.blown ? "#3a2a1a" : "#e8d3a8";
          ctx.lineWidth = 1.4;
          roundRect(ctx, m - half + 2, -6.5, 2 * half - 4, 13, 5);
          ctx.fill(); ctx.stroke();
          if (!e.blown) {
            const bands = (colorBands(e.R) || []).map(([c]) => c).concat([(TOL_BANDS[e.tol ?? 0.05] || TOL_BANDS[0.05])[0]]);
            const xs = [m - half + 9, m - half + 15, m - half + 21, m + half - 9];
            // En modo oscuro la página entera se invierte: las bandas se invierten antes para que se vean con su color real
            const dark = document.documentElement.classList.contains("theme-dark");
            if (dark) ctx.filter = "invert(1) hue-rotate(180deg)";
            bands.forEach((c, i) => { ctx.fillStyle = c; ctx.fillRect(xs[i] - 2, -6, 4, 12); });
            if (dark) ctx.filter = "none";
          }
          this.drawSmoke(ctx, e, m);
          break;
        }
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
        if (e.blown && this.real) {
          // Fundida: vidrio gris y filamento roto
          ctx.fillStyle = "#d8d8d8";
          ctx.beginPath(); ctx.arc(m, 0, R, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          const s2 = R * 0.7;
          ctx.beginPath(); ctx.moveTo(m - s2, -s2); ctx.lineTo(m - 2, -2); ctx.moveTo(m + 2, 2); ctx.lineTo(m + s2, s2); ctx.moveTo(m - s2, s2); ctx.lineTo(m + s2, -s2); ctx.stroke();
          this.drawSmoke(ctx, e, m);
          break;
        }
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
      case "psu": {
        // Fuente de laboratorio: caja con pantalla (V y A) e indicador CV/CC
        const w2 = Math.min(30, m - 4);
        lead(w2);
        ctx.fillStyle = "#ffffff";
        ctx.lineWidth = 2;
        ctx.fillRect(m - w2, -16, 2 * w2, 32); ctx.strokeRect(m - w2, -16, 2 * w2, 32);
        ctx.save();
        ctx.translate(m, 0);
        ctx.rotate(-Math.atan2(B.y - A.y, B.x - A.x));
        const lim = psuLimits(e);
        const cc = res && res.mode === "CC";
        ctx.fillStyle = "#111";
        ctx.fillRect(-22, -12, 44, 16);
        ctx.font = 'bold 7.5px "SF Mono", monospace';
        ctx.textAlign = "center"; ctx.textBaseline = "middle";
        ctx.fillStyle = "#9cff8a";
        ctx.fillText(`${fmtShort(res ? -res.V : lim.Vset)}V ${fmtShort(res ? res.I : 0)}A`, 0, -4);
        ctx.fillStyle = cc ? "#e53935" : "#43a047";
        ctx.beginPath(); ctx.arc(-14, 9, 2.4, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#333";
        ctx.font = 'bold 7px "SF Mono", monospace';
        ctx.fillText(cc ? "CC" : "CV", -4, 9.5);
        ctx.fillStyle = "#c62828";
        ctx.fillText("+", 15, 9.5);
        ctx.restore();
        break;
      }
      case "fuse": {
        const w2 = Math.min(14, m - 3);
        lead(w2);
        ctx.fillStyle = "#ffffff";
        ctx.lineWidth = 1.8;
        ctx.fillRect(m - w2, -5.5, 2 * w2, 11); ctx.strokeRect(m - w2, -5.5, 2 * w2, 11);
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        if (e.blown) { ctx.moveTo(m - w2, 0); ctx.lineTo(m - 3, 0); ctx.lineTo(m - 1, -3); ctx.moveTo(m + 1, 3); ctx.lineTo(m + 3, 0); ctx.lineTo(m + w2, 0); }
        else { ctx.moveTo(m - w2, 0); ctx.lineTo(m + w2, 0); }
        ctx.stroke();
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
      case "diode":
      case "led": {
        const h = 8; // medio alto del triángulo
        const lit = e.type === "led" && res && res.on && !(e.blown && this.real) ? Math.max(0, Math.min(1, Math.abs(res.I) / LED_INOM)) : 0;
        if (e.blown && this.real) this.drawSmoke(ctx, e, m);
        const col = e.type === "led" ? LED_COLORS[e.color] || LED_COLORS.red : null;
        if (lit > 0.01) {
          const glow = ctx.createRadialGradient(m, 0, 2, m, 0, 14 + 22 * lit);
          glow.addColorStop(0, hexA(col, 0.25 + 0.6 * lit));
          glow.addColorStop(1, hexA(col, 0));
          ctx.fillStyle = glow;
          ctx.beginPath(); ctx.arc(m, 0, 14 + 22 * lit, 0, Math.PI * 2); ctx.fill();
        }
        lead(h);
        // Triángulo (ánodo, a) que apunta a la barra (cátodo, b)
        ctx.fillStyle = col ? (lit > 0.01 ? col : hexA(col, 0.35)) : "#ffffff";
        ctx.beginPath(); ctx.moveTo(m - h, -h); ctx.lineTo(m - h, h); ctx.lineTo(m + h, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(m + h, -h); ctx.lineTo(m + h, h); ctx.stroke();
        if (e.type === "led") {
          // Dos flechas: luz que sale
          ctx.lineWidth = 1.4;
          for (const dx of [-2, 4]) {
            ctx.beginPath(); ctx.moveTo(m + dx, -h - 2); ctx.lineTo(m + dx + 6, -h - 8);
            ctx.moveTo(m + dx + 6, -h - 8); ctx.lineTo(m + dx + 2.5, -h - 7.6);
            ctx.moveTo(m + dx + 6, -h - 8); ctx.lineTo(m + dx + 5.6, -h - 4.5);
            ctx.stroke();
          }
        }
        break;
      }
      case "capacitor": {
        const g = 5;
        lead(g);
        ctx.lineWidth = 2.6;
        ctx.beginPath(); ctx.moveTo(m - g, -13); ctx.lineTo(m - g, 13); ctx.moveTo(m + g, -13); ctx.lineTo(m + g, 13); ctx.stroke();
        // Signos de la carga: + en la placa a más potencial
        const v = res ? res.V : 0;
        if (Math.abs(v) > 0.05) {
          ctx.save();
          ctx.font = 'bold 10px "SF Mono", monospace';
          ctx.textAlign = "center"; ctx.textBaseline = "middle";
          ctx.fillStyle = "#c62828";
          for (const [x, sg] of [[m - g - 7, v > 0 ? "+" : "−"], [m + g + 7, v > 0 ? "−" : "+"]]) {
            ctx.save(); ctx.translate(x, -9); ctx.rotate(-Math.atan2(B.y - A.y, B.x - A.x)); ctx.fillText(sg, 0, 0); ctx.restore();
          }
          ctx.restore();
        }
        break;
      }
      case "ammeter":
      case "voltmeter":
      case "ohmmeter": {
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
        ctx.fillText(e.type === "ammeter" ? "A" : e.type === "ohmmeter" ? "Ω" : "V", 0, 1);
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

  /** Humo de un componente quemado (unos segundos) */
  drawSmoke(ctx, e, m) {
    if (!(e._smoke > 0)) return;
    const k = e._smoke / 2.5;
    const t = 2.5 - e._smoke;
    ctx.save();
    // Hacia arriba en la hoja, aunque el componente esté girado
    ctx.translate(m, 0);
    ctx.rotate(-Math.atan2(e.b.y - e.a.y, e.b.x - e.a.x));
    ctx.translate(-m, 0);
    for (let i = 0; i < 5; i++) {
      const tt = (t * 1.4 + i * 0.35) % 1.6;
      ctx.fillStyle = `rgba(90, 90, 90, ${0.35 * k * (1 - tt / 1.6)})`;
      ctx.beginPath();
      ctx.arc(m + Math.sin(i * 2.1 + t * 3) * 5, -10 - tt * 26, 4 + tt * 6, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  drawCurrent(ctx, e) {
    if (e.type === "voltmeter" || e.type === "ohmmeter") return;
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
    const off = e.type === "bulb" ? 30 : e.type === "led" ? 32 : e.type === "psu" ? 30 : 26;
    const cx = (A.x + B.x) / 2 + nx * off, cy = (A.y + B.y) / 2 + ny * off;
    const res = this.result(e);
    let main = "", sub = "";
    if (e.type === "battery") main = `${e.name} ${fmtShort(e.emf)} V${e.r ? ` · r = ${fmtShort(e.r)} Ω` : ""}${this.real && (e.soc ?? 1) < 0.995 ? ` · ${Math.round(100 * e.soc)} %` : ""}`;
    else if (e.type === "resistor") main = this.real ? `${e.name}${e.blown ? " ✕" : ""}` : `${e.name} ${fmtShort(e.R)} Ω`;
    else if (e.type === "psu") main = `${e.name} ${fmtShort(psuLimits(e).Vset)} V · ${fmtShort(psuLimits(e).Ilim)} A`;
    else if (e.type === "fuse") main = `${e.name} ${fmtShort(e.rating)} A${e.blown ? " · " + tr("fundido") : ""}`;
    else if (e.type === "bulb") main = `${e.name} ${fmtShort(e.R)} Ω${e.blown && this.real ? " · " + tr("fundida") : ""}`;
    else if (e.type === "switch") main = `${e.name} ${tr(e.closed ? "cerrado" : "abierto")}`;
    else if (e.type === "ammeter") { main = e.name; sub = res ? `${fmtNum(res.I)} A` : "—"; }
    else if (e.type === "voltmeter") { main = e.name; sub = res ? `${fmtNum(res.V, 2)} V` : "—"; }
    else if (e.type === "ohmmeter") { main = e.name; sub = res ? fmtOhm(res.R) : "—"; }
    else if (e.type === "diode") main = `${e.name} ${fmtShort(e.Vf)} V`;
    else if (e.type === "led") main = `${e.name}${res && Math.abs(res.I) > LED_IMAX ? " ⚠" : ""}`;
    else if (e.type === "capacitor") main = `${e.name} ${fmtShort(e.C)} F${res ? ` · ${fmtNum(res.V, 2)} V` : ""}`;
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

/** Lectura de un óhmetro: «OL» si el circuito está abierto */
function fmtOhm(R) {
  if (R === undefined || R === null) return "—";
  if (!isFinite(R)) return "OL";
  return R >= 1e4 ? `${fmtShort(R / 1000)} kΩ` : `${R >= 100 ? R.toFixed(0) : R.toFixed(2)} Ω`;
}

/** Color #rrggbb con transparencia */
function hexA(hex, a) {
  const n = parseInt(String(hex).slice(1), 16);
  return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${a})`;
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

/** Quita el estado pasajero (_fase, _vC, _ov…): no se guarda ni se copia */
function stripTransient(o) {
  for (const k of Object.keys(o)) if (k[0] === "_") delete o[k];
  return o;
}

function fmtShort(v) {
  if (!isFinite(v)) return "—";
  const a = Math.abs(v);
  const s = a >= 100 || Number.isInteger(v) ? String(Math.round(v * 100) / 100) : a >= 10 ? v.toFixed(1) : v.toFixed(2).replace(/0$/, "");
  return s.replace(/^-/, "−");
}
