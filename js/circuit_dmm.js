/**
 * ============================================================================
 * circuit_dmm.js — Multímetro digital del espacio «Circuitos»
 *
 * Un instrumento como el de un laboratorio de estudiantes (tipo DT830 / UT33): selector giratorio
 * con una posición por ESCALA (V⎓ 200m·2·20·200·600, A⎓ 2m·20m·200m·10A, Ω 200·2k·20k·200k·2M y
 * diodo·continuidad), bornes COM / VΩ / mA / 10A y dos puntas (roja y negra) que se arrastran a
 * cualquier punto del circuito. No es un componente: se toca el circuito con las puntas.
 *
 * Se comporta como uno real:
 *  - El número de la escala es el máximo que puede mostrar (3½ dígitos: hasta 1999 cuentas) y el punto
 *    decimal queda fijo. Si la medida no cabe, la pantalla muestra sólo un «1» a la izquierda: hay que
 *    subir de escala. En una escala demasiado alta se pierden cifras. La pantalla no muestra unidades:
 *    se leen en el selector.
 *  - En V es una resistencia de 10 MΩ entre las puntas (casi no perturba).
 *  - Con la punta roja en mA es una derivación de 100 Ω, 10 Ω o 1 Ω según la escala (2m, 20m, 200m) y en
 *    10A de 0,01 Ω, SEA CUAL SEA el selector: para medir corriente hay que abrir el circuito y cerrarlo con
 *    el multímetro (en serie). Puesto en paralelo con una fuente, la corriente se dispara y se funde su
 *    fusible (200 mA o 10 A).
 *  - En Ω aplica una pequeña tensión de prueba y calcula R: sólo es correcto con el circuito sin tensión.
 *  - En ▷|•))) muestra la caída de un diodo en mV y pita si hay continuidad.
 *
 * Las funciones dmmModel y dmmReading son puras (se prueban en tests/circuit_validation.mjs).
 * Forma parte del modo realista del espacio de circuitos (FEATURES.realLab).
 * ============================================================================
 */

export const DMM_RIN = 1e7; // Ω: resistencia de entrada en voltios
export const DMM_SHUNT_MA = [100, 10, 1]; // Ω: derivación del borne mA en las escalas 2m, 20m y 200m
export const DMM_SHUNT_A = 0.01; // Ω: derivación del borne 10A
export const DMM_FUSE = { ma: 0.2, a: 10 }; // A: fusibles de esos bornes
const OHM_TEST = { Vt: 1, Rs: 1000 }; // óhmetro: fuente de prueba de 1 V con 1 kΩ en serie
const DIODE_TEST = { Vt: 3, Rs: 2700 }; // prueba de diodo: ~1 mA
export const DMM_BEEP_OHM = 30; // Ω: por debajo pita la continuidad
export const DMM_COUNTS = 1999; // 3½ dígitos

/**
 * Escalas de cada función, en el orden del selector: rótulo, factor de pantalla k (valor mostrado = SI·k)
 * y decimales fijos. Fuera de escala si |SI·k|·10^dec > 1999 cuentas.
 */
export const DMM_RANGES = {
  V: [{ label: "200m", k: 1e3, dec: 1, unit: "mV" }, { label: "2", k: 1, dec: 3, unit: "V" }, { label: "20", k: 1, dec: 2, unit: "V" }, { label: "200", k: 1, dec: 1, unit: "V" }, { label: "600", k: 1, dec: 0, unit: "V" }],
  A: [{ label: "2m", k: 1e3, dec: 3, unit: "mA" }, { label: "20m", k: 1e3, dec: 2, unit: "mA" }, { label: "200m", k: 1e3, dec: 1, unit: "mA" }, { label: "10A", k: 1, dec: 2, unit: "A" }],
  ohm: [{ label: "200", k: 1, dec: 1, unit: "Ω" }, { label: "2k", k: 1e-3, dec: 3, unit: "kΩ" }, { label: "20k", k: 1e-3, dec: 2, unit: "kΩ" }, { label: "200k", k: 1e-3, dec: 1, unit: "kΩ" }, { label: "2M", k: 1e-6, dec: 3, unit: "MΩ" }],
  diode: [{ label: "▷|•)))", k: 1e3, dec: 0, unit: "mV" }]
};
/** Escala con la que se empieza en cada función (si el estado guardado no trae una válida) */
const DMM_DEFAULT_RANGE = { V: 2, A: 2, ohm: 1, diode: 0 };

/**
 * Posiciones del selector en el sentido de las agujas del reloj, empezando por OFF arriba:
 * [función, índice de escala]. Ángulo de cada una = i·360/n.
 */
export const DMM_POSITIONS = [["off", 0]]
  .concat([4, 3, 2, 1, 0].map((i) => ["V", i]))
  .concat([0, 1, 2, 3].map((i) => ["A", i]))
  .concat([["diode", 0]])
  .concat([4, 3, 2, 1, 0].map((i) => ["ohm", i]));
const DMM_GROUPS = [["V", "V⎓"], ["A", "A⎓"], ["ohm", "Ω"]];
const DMM_JACKS = [["a", "10A"], ["ma", "mA"], ["com", "COM"], ["v", "VΩ"]];

export function dmmDefaults() {
  return { on: false, dial: "V", range: DMM_DEFAULT_RANGE.V, jack: "v", hold: false, fuseMA: true, fuseA: true, red: null, black: null };
}

/** Índice de la posición actual del selector */
export function dmmPosition(d) {
  const i = DMM_POSITIONS.findIndex(([f, r]) => f === d.dial && (f === "off" || r === d.range));
  return i < 0 ? 0 : i;
}

/**
 * Lo que el multímetro es para el circuito entre la punta roja (a) y la negra (b):
 * { g, E } (conductancia con fuente: I(a→b) = g·(V − E)) o null si no conduce.
 */
export function dmmModel(d) {
  if (!d || !d.on) return null;
  if (d.jack === "ma") {
    if (!d.fuseMA) return null;
    // En una escala de mA, su derivación; en cualquier otra posición, la más baja (1 Ω)
    const R = d.dial === "A" && d.range < 3 ? DMM_SHUNT_MA[d.range] : DMM_SHUNT_MA[2];
    return { g: 1 / R, E: 0 };
  }
  if (d.jack === "a") return d.fuseA ? { g: 1 / DMM_SHUNT_A, E: 0 } : null;
  if (d.dial === "V") return { g: 1 / DMM_RIN, E: 0 };
  if (d.dial === "ohm") return { g: 1 / OHM_TEST.Rs, E: OHM_TEST.Vt };
  if (d.dial === "diode") return { g: 1 / DIODE_TEST.Rs, E: DIODE_TEST.Vt };
  return null;
}

/**
 * Lectura del multímetro a partir del resultado de su elemento (r = { V, I } o null si las puntas no tocan
 * el circuito). Devuelve { si (valor en unidades SI, ±Infinity = fuera de escala), text (lo que muestra la
 * pantalla: «1» solo = fuera de escala), unit (la de la escala), over, beep }.
 */
export function dmmReading(d, r) {
  const list = d && DMM_RANGES[d.dial];
  if (!d || !d.on || !list) return { si: NaN, text: "", unit: "", over: false, beep: false };
  const rg = list[Math.max(0, Math.min(list.length - 1, d.range | 0))];
  const V = r ? r.V : 0, I = r ? r.I : 0;
  let si = 0, beep = false;
  switch (d.dial) {
    case "V": si = V; break;
    case "A":
      // 10A sólo mide con la punta roja en 10A; las escalas de mA, con la punta roja en mA
      si = r && (d.range === 3 ? d.jack === "a" && d.fuseA : d.jack === "ma" && d.fuseMA) ? I : 0;
      break;
    case "ohm":
      if (d.jack !== "v" || !r || V >= OHM_TEST.Vt * (1 - 1e-9)) si = Infinity;
      else si = (OHM_TEST.Rs * V) / (OHM_TEST.Vt - V);
      break;
    case "diode":
      si = d.jack !== "v" || !r || V > 2 ? Infinity : V;
      beep = isFinite(si) && si >= 0 && (DIODE_TEST.Rs * si) / (DIODE_TEST.Vt - si) < DMM_BEEP_OHM;
      break;
  }
  const counts = isFinite(si) ? Math.round(Math.abs(si) * rg.k * 10 ** rg.dec) : Infinity;
  const over = counts > DMM_COUNTS;
  let text;
  if (over) text = si < 0 && isFinite(si) ? "-1" : "1"; // un «1» solo a la izquierda: fuera de escala
  else {
    text = ((Math.sign(si) * counts) / 10 ** rg.dec).toFixed(rg.dec);
    if (/^-0\.?0*$/.test(text)) text = text.slice(1);
  }
  return { si: over ? (si < 0 ? -Infinity : Infinity) : si, text, unit: rg.unit, over, beep };
}

/* ------------------------------------------------------------------ interfaz */
const dTr = (s) => (typeof I18N !== "undefined" ? I18N.t(s) : s);
const DMM_ICON = '<svg class="ico" viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="1.5" width="10" height="13" rx="1.5"/><rect x="5" y="3.5" width="6" height="3"/><circle cx="8" cy="10.5" r="2"/><path d="M8 10.5 9.2 9.3"/></svg>';
const LS_DMM = "lab.dmm";

const dmmEsc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
/** Posición sobre la esfera del selector: ángulo (0 = arriba, sentido horario) y radio en % del cuadro */
const dialXY = (deg, r) => `left:${(50 + Math.sin((deg * Math.PI) / 180) * r).toFixed(1)}%;top:${(50 - Math.cos((deg * Math.PI) / 180) * r).toFixed(1)}%`;
function posTitle(f, r) {
  if (f === "off") return "Apagado";
  if (f === "diode") return "Prueba de diodo (caída en mV) y continuidad (pita)";
  const rg = DMM_RANGES[f][r];
  // La escala de 600 V muestra hasta 1999 cuentas, pero el aparato sólo admite 600 V
  const max = f === "V" && rg.label === "600" ? "600 V" : `${(DMM_COUNTS / 10 ** rg.dec).toFixed(rg.dec)} ${rg.unit}`;
  if (f === "V") return `Voltaje continuo: hasta ${max}`;
  if (f === "ohm") return `Resistencia: hasta ${max}`;
  return r === 3 ? `Corriente: hasta ${max} (punta roja en 10A)` : `Corriente: hasta ${max} (punta roja en mA)`;
}

export class CircuitDMM {
  constructor(ws) {
    this.ws = ws;
    this.d = dmmDefaults();
    this.reading = dmmReading(this.d, null);
    this.result = null;
    try {
      const raw = JSON.parse(localStorage.getItem(LS_DMM) || "null");
      if (raw && typeof raw === "object") this.load(raw);
    } catch (e) { /* sin almacenamiento */ }
    this.build();
    this.sync();
  }

  static icon() { return DMM_ICON; }

  /** Copia validada de un estado guardado */
  load(raw) {
    const d = dmmDefaults();
    const pt = (p) => (p && isFinite(p.x) && isFinite(p.y) && Math.abs(p.x) < 1e5 && Math.abs(p.y) < 1e5 ? { x: +p.x, y: +p.y } : null);
    d.on = !!raw.on;
    let dial = raw.dial === "mA" ? "A" : raw.dial; // estados guardados de la versión con escala automática
    if (dial === "off" || DMM_RANGES[dial]) d.dial = dial;
    const list = DMM_RANGES[d.dial];
    const rr = Math.round(+raw.range);
    d.range = list && isFinite(rr) && rr >= 0 && rr < list.length ? rr : raw.dial === "mA" ? 2 : DMM_DEFAULT_RANGE[d.dial] || 0;
    if (["v", "ma", "a"].includes(raw.jack)) d.jack = raw.jack;
    d.fuseMA = raw.fuseMA !== false;
    d.fuseA = raw.fuseA !== false;
    d.red = pt(raw.red);
    d.black = pt(raw.black);
    this.d = d;
  }

  /** Gira el selector a una posición (índice de DMM_POSITIONS) */
  turnTo(i) {
    const n = DMM_POSITIONS.length;
    const [f, r] = DMM_POSITIONS[((i % n) + n) % n];
    this.d.dial = f;
    this.d.range = r;
    this.d.hold = false;
    this.changed();
  }

  persist() {
    try { localStorage.setItem(LS_DMM, JSON.stringify(this.d)); } catch (e) { /* sin almacenamiento */ }
  }

  build() {
    const p = document.createElement("aside");
    p.className = "hud-panel cw-panel cw-dmm is-hidden";
    p.id = "cw-dmm";
    p.setAttribute("aria-label", "Multímetro");
    p.innerHTML = `
      <div class="panel-header cw-panel-header"><div class="panel-header-left"><span class="panel-bubble" title="Multímetro — toca para abrir">${DMM_ICON}</span><span class="panel-header-title">MULTÍMETRO</span></div>
        <div class="panel-header-right"><button type="button" class="panel-ctrl-btn" data-min="cw-dmm" title="Minimizar / Expandir">—</button><button type="button" class="panel-ctrl-btn" data-close="cw-dmm" title="Quitar el multímetro">✕</button></div></div>
      <div class="panel-body dmm-body">
        <div class="dmm-lcd" aria-live="polite"><div class="dmm-flags"><span id="dmm-f-hold">HOLD</span><span id="dmm-f-beep">•)))</span></div>
          <div class="dmm-val"><span id="dmm-val"></span></div></div>
        <div class="dmm-keys"><button type="button" class="dmm-key" id="dmm-hold" title="Congela la lectura en la pantalla">HOLD</button></div>
        <div class="dmm-dial" id="dmm-dial">
          ${DMM_GROUPS.map(([f, lbl]) => { const idx = DMM_POSITIONS.map(([g], i) => (g === f ? i : -1)).filter((i) => i >= 0); const a = ((idx[0] + idx[idx.length - 1]) / 2) * (360 / DMM_POSITIONS.length); return `<span class="dmm-group dmm-group-${f}" style="${dialXY(a, 47)}">${lbl}</span>`; }).join("")}
          ${DMM_POSITIONS.map(([f, r], i) => { const a = i * (360 / DMM_POSITIONS.length); const lbl = f === "off" ? "OFF" : DMM_RANGES[f][r].label; return `<button type="button" class="dmm-pos dmm-pos-${f}" data-pos="${i}" style="${dialXY(a, 35)}" title="${dmmEsc(posTitle(f, r))}">${lbl}</button>`; }).join("")}
          <button type="button" class="dmm-knob" id="dmm-knob" title="Girar el selector (Mayús: al revés)"><span class="dmm-pointer" id="dmm-pointer"></span></button>
        </div>
        <div class="dmm-jacks">${DMM_JACKS.map(([id, lbl]) => `<button type="button" class="dmm-jack${id === "com" ? " is-com" : ""}" data-jack="${id}" title="${id === "com" ? "COM: punta negra (común)" : id === "v" ? "VΩ: punta roja para voltaje, resistencia y diodos" : id === "ma" ? "mA: punta roja para corrientes pequeñas (fusible de 200 mA)" : "10A: punta roja para corrientes grandes (fusible de 10 A)"}"><span class="dmm-hole"></span><span>${lbl}</span></button>`).join("")}</div>
        <button type="button" class="schematic-btn btn-clear-full dmm-fuses is-hidden" id="dmm-fuses">Cambiar fusible</button>
        <p class="cw-help">Voltaje: puntas en paralelo. Corriente: en serie, roja en mA o 10A. Resistencia: sin tensión. Si sólo sale un «1», sube de escala.</p>
      </div>`;
    this.ws.root.appendChild(p);
    this.panel = p;
    const $ = (id) => p.querySelector("#" + id);
    this.$ = $;
    $("dmm-dial").addEventListener("click", (e) => {
      const b = e.target.closest("[data-pos]");
      if (b) { this.turnTo(+b.dataset.pos); return; }
      // La perilla: cada toque, una posición en el sentido de las agujas (con Mayús, al revés)
      if (e.target.closest("#dmm-knob")) this.turnTo(dmmPosition(this.d) + (e.shiftKey ? -1 : 1));
    });
    $("dmm-dial").addEventListener("wheel", (e) => {
      e.preventDefault();
      this.turnTo(dmmPosition(this.d) + (e.deltaY > 0 ? 1 : -1));
    }, { passive: false });
    p.querySelector(".dmm-jacks").addEventListener("click", (e) => {
      const b = e.target.closest("[data-jack]");
      if (!b || b.dataset.jack === "com") return;
      this.d.jack = b.dataset.jack;
      this.changed();
    });
    $("dmm-hold").addEventListener("click", () => { this.d.hold = !this.d.hold; this.sync(); });
    $("dmm-fuses").addEventListener("click", () => { this.d.fuseMA = true; this.d.fuseA = true; this.changed(); });
  }

  get visible() { return this.d.on; }

  show() {
    if (!this.d.on) {
      this.d.on = true;
      // Puntas sueltas, a la derecha del multímetro
      if (!this.d.red || !this.d.black) {
        const c = this.ws.viewCenter();
        this.d.red = { x: c.x - 1.6, y: c.y + 2.4 };
        this.d.black = { x: c.x - 2.6, y: c.y + 2.9 };
      }
    }
    this.panel.classList.remove("is-hidden", "is-minimized");
    this.changed();
  }

  hide() {
    this.d.on = false;
    this.panel.classList.add("is-hidden");
    this.stopBeep();
    this.changed();
  }

  /** Cambió el selector, un borne o una punta: recalcular */
  changed() {
    this.persist();
    this.ws.solve();
    this.ws.render();
  }

  /* --------------------------------------------------------- en el circuito */
  /** Elemento del multímetro para el motor, o [] si las puntas no tocan dos puntos del circuito */
  elements(probeNode) {
    const d = this.d;
    if (!d.on || !d.red || !d.black) return [];
    const a = probeNode(d.red), b = probeNode(d.black);
    const m = dmmModel(d);
    if (!a || !b || !m || (a.x === b.x && a.y === b.y)) return [];
    return [{ id: "__dmm", type: "norton", a, b, g: m.g, E: m.E }];
  }

  /** Tras resolver: lectura y fusibles. Devuelve un aviso si se fundió alguno (hay que volver a resolver) */
  afterSolve(sol) {
    const r = sol && sol.results ? sol.results.get("__dmm") || null : null;
    this.result = r;
    let msg = null;
    if (r && this.d.on) {
      if (this.d.jack === "ma" && this.d.fuseMA && Math.abs(r.I) > DMM_FUSE.ma) { this.d.fuseMA = false; msg = "¡Se fundió el fusible de 200 mA del multímetro! Con la punta roja en mA es casi un cable: nunca lo pongas en paralelo con una fuente."; }
      if (this.d.jack === "a" && this.d.fuseA && Math.abs(r.I) > DMM_FUSE.a) { this.d.fuseA = false; msg = "¡Se fundió el fusible de 10 A del multímetro! Con la punta roja en 10A es casi un cable: nunca lo pongas en paralelo con una fuente."; }
      if (msg) this.persist();
    }
    if (!this.d.hold || msg) this.reading = dmmReading(this.d, r);
    this.sync();
    return msg;
  }

  /** Valor numérico de la lectura (para la tabla de datos) */
  value() {
    const v = this.reading.si;
    return isFinite(v) ? v : undefined;
  }

  unitLabel() {
    return { V: "V", A: "A", ohm: "Ω", diode: "V", off: "" }[this.d.dial] || "";
  }

  sync() {
    const d = this.d, $ = this.$;
    this.panel.classList.toggle("is-hidden", !d.on);
    this.panel.classList.toggle("is-off", d.dial === "off");
    $("dmm-val").textContent = this.reading.text;
    // Fuera de escala: el «1» va pegado a la izquierda, como en la pantalla de uno real
    $("dmm-val").parentElement.classList.toggle("is-over", !!this.reading.over);
    $("dmm-f-hold").classList.toggle("on", d.hold && d.dial !== "off");
    $("dmm-fuses").classList.toggle("is-hidden", d.fuseMA && d.fuseA);
    const pos = dmmPosition(d);
    $("dmm-pointer").parentElement.style.transform = `rotate(${pos * (360 / DMM_POSITIONS.length)}deg)`;
    this.panel.querySelectorAll("[data-pos]").forEach((b) => b.classList.toggle("active", +b.dataset.pos === pos));
    this.panel.querySelectorAll("[data-jack]").forEach((b) => b.classList.toggle("has-red", b.dataset.jack === d.jack));
    const beep = this.reading.beep && !d.hold;
    $("dmm-f-beep").classList.toggle("on", d.dial === "diode");
    const sound = !this.ws.cset || this.ws.cset.sound !== false; // ajuste «Sonido del multímetro»
    if (beep && d.on && sound) this.startBeep(); else this.stopBeep();
  }

  /* Pitido de continuidad (WebAudio) */
  startBeep() {
    if (this._osc) return;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      this._ac = this._ac || new AC();
      const o = this._ac.createOscillator(), g = this._ac.createGain();
      o.frequency.value = 2700;
      g.gain.value = 0.03;
      o.connect(g).connect(this._ac.destination);
      o.start();
      this._osc = o;
    } catch (e) { /* sin audio */ }
  }

  stopBeep() {
    if (!this._osc) return;
    try { this._osc.stop(); } catch (e) { /* ya parado */ }
    this._osc = null;
  }

  /* -------------------------------------------------------------- puntas */
  /** Origen de cada cable en la pantalla: su borne (o la burbuja si está minimizado) */
  jackScreen(which) {
    const min = this.panel.classList.contains("is-minimized");
    const el = min ? this.panel.querySelector(".panel-bubble") : this.panel.querySelector(`[data-jack="${which === "black" ? "com" : this.d.jack}"] .dmm-hole`);
    if (!el) return null;
    const r = el.getBoundingClientRect();
    if (!r.width) return null;
    // En coordenadas del lienzo (el espacio puede estar apartado de la cámara del teléfono)
    const cv = this.ws.root.querySelector(".cw-canvas");
    const o = cv ? cv.getBoundingClientRect() : { left: 0, top: 0 };
    return { x: r.left + r.width / 2 - o.left, y: r.top + r.height / 2 - o.top };
  }

  /** Punta (y mango) bajo el puntero, en coordenadas de pantalla */
  hitProbe(s, toScreen) {
    if (!this.d.on) return null;
    let best = null, bd = 16;
    for (const which of ["red", "black"]) {
      const p = this.d[which];
      if (!p) continue;
      const geo = this.probeGeometry(which, toScreen);
      if (!geo) continue;
      // Distancia al segmento punta–mango
      const { T, H } = geo;
      const vx = H.x - T.x, vy = H.y - T.y, L2 = vx * vx + vy * vy || 1;
      const t = Math.max(0, Math.min(1, ((s.x - T.x) * vx + (s.y - T.y) * vy) / L2));
      const dd = Math.hypot(s.x - (T.x + vx * t), s.y - (T.y + vy * t));
      if (dd < bd) { bd = dd; best = which; }
    }
    return best;
  }

  probeGeometry(which, toScreen) {
    const p = this.d[which];
    if (!p) return null;
    const T = toScreen(p);
    const O = this.jackScreen(which) || { x: T.x - 60, y: T.y + 120 };
    let ux = O.x - T.x, uy = O.y - T.y;
    const L = Math.hypot(ux, uy) || 1;
    ux /= L; uy /= L;
    // La punta apunta un poco hacia abajo para que se vea el mango
    const bx = ux * 0.6 - 0.25, by = uy * 0.6 + 0.75;
    const bl = Math.hypot(bx, by) || 1;
    const u = { x: bx / bl, y: by / bl };
    const N = { x: T.x + u.x * 7, y: T.y + u.y * 7 };
    const H = { x: T.x + u.x * 36, y: T.y + u.y * 36 };
    return { T, N, H, O, u };
  }

  /** Cables y puntas, en coordenadas de pantalla (encima del circuito) */
  drawProbes(ctx, toScreen, attached) {
    if (!this.d.on) return;
    for (const which of ["black", "red"]) {
      const geo = this.probeGeometry(which, toScreen);
      if (!geo) continue;
      const { T, N, H, O, u } = geo;
      const col = which === "red" ? "#c62828" : "#1b1b1b";
      // Cable con caída
      ctx.strokeStyle = col;
      ctx.lineWidth = 2.4;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(H.x, H.y);
      const sag = Math.min(120, Math.hypot(O.x - H.x, O.y - H.y) * 0.35);
      ctx.bezierCurveTo(H.x + u.x * 40, H.y + u.y * 40 + sag, O.x, O.y + sag, O.x, O.y);
      ctx.stroke();
      // Aguja metálica
      ctx.strokeStyle = "#8a8a8a";
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(T.x, T.y); ctx.lineTo(N.x, N.y); ctx.stroke();
      // Mango
      ctx.strokeStyle = col;
      ctx.lineWidth = 7;
      ctx.beginPath(); ctx.moveTo(N.x + u.x * 3, N.y + u.y * 3); ctx.lineTo(H.x, H.y); ctx.stroke();
      ctx.lineWidth = 11;
      ctx.beginPath(); ctx.moveTo(N.x + u.x * 2, N.y + u.y * 2); ctx.lineTo(N.x + u.x * 4, N.y + u.y * 4); ctx.stroke();
      // Contacto: un anillo verde si toca un punto del circuito
      if (attached(which)) {
        ctx.strokeStyle = "#2e7d32";
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(T.x, T.y, 5.5, 0, Math.PI * 2); ctx.stroke();
      }
    }
  }
}
