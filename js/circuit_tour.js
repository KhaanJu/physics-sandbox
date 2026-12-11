/**
 * ============================================================================
 * circuit_tour.js — Tutorial interactivo del espacio «Circuitos»
 *
 * A diferencia del recorrido del laboratorio principal (que sólo señala), aquí se hace: cada paso
 * espera a que el alumno lo cumpla (elegir la pila, colocarla, cerrar el circuito…) y avanza solo.
 * La capa no bloquea la hoja: el resaltado deja pasar los toques y sólo la tarjeta es interactiva.
 *
 * Se ofrece la primera vez que se entra en «Circuitos» y desde la guía («Tutorial interactivo»).
 * Forma parte del espacio de circuitos: se quita con él (FEATURES.circuits = false).
 * ============================================================================
 */
import { FEATURES } from "./features.js";

const CT_SEEN = "lab.circuitTour";
const ctTr = (s) => (typeof I18N !== "undefined" ? I18N.t(s) : s);
const ctQ = (sel) => () => document.querySelector(sel);
const ctOf = (ws, type) => ws.elements.find((e) => e.type === type) || null;
/** Componentes del menú «Agregar»: se señala el botón y, con el menú abierto, el componente */
const ctAdd = (type) => () => {
  const open = document.querySelector("#cw-add-dd.is-open");
  return document.querySelector(open ? `#cw-add-menu [data-tool="${type}"]` : "#cw-add-btn");
};

/**
 * Pasos: target() → elemento a resaltar (null: ninguno, la hoja queda libre); done(ws) → el paso se
 * cumplió y se pasa al siguiente; enter(ws) → preparar el paso.
 */
const CT_STEPS = [
  {
    title: "Tutorial de circuitos",
    text: "Vas a montar un circuito con una pila y una bombilla, medir sus valores y registrar datos. Cada paso avanza solo cuando lo haces. La hoja se vaciará (Ctrl+Z la recupera).",
    intro: true
  },
  { title: "Elige la pila", text: "Abre «Agregar» y elige «Pila».", target: ctAdd("battery"), done: (ws) => ws.tool === "battery" || !!ctOf(ws, "battery") },
  { title: "Coloca la pila", text: "Toca un punto de la hoja para colocarla (o arrastra de su borne − a su borne +).", done: (ws) => !!ctOf(ws, "battery") },
  { title: "Elige la bombilla", text: "Ahora, en «Agregar», elige «Bombilla».", target: ctAdd("bulb"), done: (ws) => ws.tool === "bulb" || !!ctOf(ws, "bulb") },
  { title: "Coloca la bombilla", text: "Colócala a unas celdas de la pila, por ejemplo a su derecha.", done: (ws) => !!ctOf(ws, "bulb") },
  { title: "Elige el cable", text: "Toca «Cable».", target: ctQ('.cw-tool[data-tool="wire"]'), done: (ws) => ws.tool === "wire" || ws.elements.some((e) => e.type === "wire") },
  {
    title: "Cierra el circuito",
    text: "Arrastra un cable de un borne de la pila a un borne de la bombilla, y otro entre los dos bornes que quedan. Los círculos blancos son bornes sin conectar. Los cables doblan en ángulo recto (Mayús: en diagonal).",
    done: (ws) => { const b = ctOf(ws, "bulb"), r = b && ws.result(b); return !!(r && Math.abs(r.I) > 1e-6 && ws.solution && !ws.solution.short); }
  },
  {
    title: "¡Circuito cerrado!",
    text: "La bombilla brilla y los puntos muestran el sentido de la corriente convencional (del borne + al −, por fuera de la pila). Elige «Seleccionar» y toca la pila.",
    target: (ws) => (ws.tool === "select" ? null : document.querySelector('.cw-tool[data-tool="select"]')),
    done: (ws) => !!(ws.selected && ws.selected.type === "battery")
  },
  {
    title: "Cambia la fuerza electromotriz",
    text: "Mueve la barra de ε: la bombilla brilla más o menos y la corriente cambia. Al subir ε, I sube en proporción (ley de Ohm).",
    target: ctQ("#cw-inspector"),
    enter: (ws, st) => { const b = ctOf(ws, "battery"); st.emf0 = b ? b.emf : null; },
    done: (ws, st) => { const b = ctOf(ws, "battery"); return !!(b && st.emf0 !== null && Math.abs(b.emf - st.emf0) > 0.2); }
  },
  {
    title: "Mediciones",
    text: "Aquí están V, I y P de cada elemento, siempre al día. Para medir como en el laboratorio real, añade un amperímetro (en serie) o un voltímetro (en paralelo).",
    target: ctQ("#cw-measure"),
    enter: () => { const m = document.getElementById("cw-measure"); if (m && window.innerWidth > 640 && window.innerHeight > 520) m.classList.remove("is-minimized"); }
  },
  { title: "Tabla de datos", text: "Abre «Datos»: aquí se registran puntos para la tabla y la gráfica.", target: ctQ("#cw-data-btn"), done: (ws) => ws.data.open },
  {
    title: "Registra puntos",
    text: "Pulsa «Registrar punto», cambia ε y vuelve a registrar. La gráfica une los puntos; elige qué magnitudes ver en los ejes X e Y. «Automático» registra un punto cada vez que cambias algo.",
    target: ctQ("#cw-data"),
    done: (ws) => ws.data.rows.length >= 2
  },
  {
    title: "Experimentos guiados",
    text: FEATURES.compactGuide ? "Aquí hay circuitos ya montados (ley de Ohm, divisor de tensión, Kirchhoff…) con su guía: la teoría y el modelo matemático. Copia y pega con Ctrl+C / Ctrl+V; Mayús + arrastrar selecciona varios elementos." : "Aquí hay circuitos ya montados (ley de Ohm, divisor de tensión, Kirchhoff…) con su guía y la comparación teoría vs. medición. Copia y pega con Ctrl+C / Ctrl+V; Mayús + arrastrar selecciona varios elementos.",
    target: ctQ("#cw-exp-btn")
  },
  { title: "¡Listo!", text: "Ya sabes montar, medir y registrar. Puedes repetir este tutorial desde la guía (botón «Guía» → «Tutorial interactivo»).", last: true }
];

export class CircuitTour {
  constructor(ws) {
    this.ws = ws;
    this.i = -1;
    this.timer = null;
    const root = document.createElement("div");
    root.className = "tour cwt is-hidden";
    root.setAttribute("role", "dialog");
    root.setAttribute("aria-label", "Tutorial de circuitos");
    root.innerHTML = `
      <div class="tour-spot"></div>
      <div class="tour-card">
        <div class="tour-head"><span class="tour-count"></span><button type="button" class="tour-x" aria-label="Cerrar" title="Cerrar el tutorial [Esc]">✕</button></div>
        <div class="tour-title"></div>
        <p class="tour-text"></p>
        <div class="tour-actions">
          <span class="cwt-wait"></span>
          <span class="tour-nav">
            <button type="button" class="preset-btn tour-prev">Atrás</button>
            <button type="button" class="preset-btn active tour-next">Siguiente</button>
          </span>
        </div>
      </div>`;
    ws.root.appendChild(root); // dentro de la capa de circuitos (el resto de la página se oculta en este espacio)
    this.root = root;
    this.spot = root.querySelector(".tour-spot");
    this.card = root.querySelector(".tour-card");
    root.querySelector(".tour-x").addEventListener("click", () => this.close());
    root.querySelector(".tour-prev").addEventListener("click", () => {
      const st = CT_STEPS[this.i];
      if (st && st.intro) return this.close(); // «Ahora no»
      this.go(Math.max(1, this.i - 1));
    });
    root.querySelector(".tour-next").addEventListener("click", () => {
      const st = CT_STEPS[this.i];
      if (st && st.intro) this.prepare();
      if (st && st.last) return this.close();
      this.go(this.i + 1);
    });
    window.addEventListener("keydown", (e) => {
      if (this.i < 0 || e.key !== "Escape") return;
      this.close();
    }, true);
    window.addEventListener("resize", () => { if (this.i >= 0) this.place(); });
  }

  get running() { return this.i >= 0; }

  /** Primera visita a «Circuitos»: se ofrece una vez */
  offer() {
    let seen = null;
    try { seen = localStorage.getItem(CT_SEEN); localStorage.setItem(CT_SEEN, "1"); } catch (e) { /* sin almacenamiento */ }
    if (!seen) setTimeout(() => { if (this.ws.active && !this.running) this.start(); }, 450);
  }

  start() {
    document.querySelectorAll(".cw-dd.is-open").forEach((d) => d.classList.remove("is-open"));
    this.root.classList.remove("is-hidden");
    this.go(0);
    clearInterval(this.timer);
    this.timer = setInterval(() => this.tick(), 300);
  }

  /** Antes del primer paso: hoja vacía (se puede deshacer) y herramienta «Seleccionar» */
  prepare() {
    const ws = this.ws;
    if (ws.elements.length) {
      ws.elements = [];
      ws.experiment = null;
      ws.select(null);
      ws.changed(true);
      ws.renderGuide();
    }
    ws.$("cw-guide").classList.add("is-hidden");
    ws.setTool("select");
    ws.fit();
  }

  go(i) {
    this.i = Math.max(0, Math.min(CT_STEPS.length - 1, i));
    const st = CT_STEPS[this.i];
    if (st.enter) st.enter(this.ws, st);
    this.place();
    requestAnimationFrame(() => this.place());
  }

  tick() {
    const ws = this.ws;
    if (!ws.active) return this.close();
    const st = CT_STEPS[this.i];
    if (!st) return;
    if (st.done && st.done(ws, st) && !this._advancing) {
      // Un instante para que se vea lo que acaba de pasar
      this._advancing = true;
      setTimeout(() => { this._advancing = false; if (this.running && CT_STEPS[this.i] === st) this.go(this.i + 1); }, 450);
    }
    this.place();
  }

  place() {
    const st = CT_STEPS[this.i];
    if (!st) return;
    const r0 = this.root;
    const total = CT_STEPS.length - 2; // sin contar la presentación ni el final
    r0.querySelector(".tour-count").textContent = st.intro || st.last ? ctTr("CIRCUITOS") : `${ctTr("PASO")} ${Math.min(this.i, total)} / ${total}`;
    this.setText(".tour-title", st.title);
    this.setText(".tour-text", st.text);
    const prev = r0.querySelector(".tour-prev"), next = r0.querySelector(".tour-next");
    this.setText(".tour-prev", st.intro ? "Ahora no" : "Atrás", prev);
    this.setText(".tour-next", st.intro ? "Empezar" : st.last ? "Terminar" : st.done ? "Saltar" : "Siguiente", next);
    prev.classList.toggle("is-hidden", this.i === 1 || !!st.last);
    next.classList.toggle("active", !st.done);
    this.setText(".cwt-wait", st.done ? "● " + ctTr("esperando…") : "");
    // Resaltado
    const el = st.target ? st.target(this.ws) : null;
    const visible = el && el.offsetParent !== null && !el.classList.contains("is-hidden");
    let r = null;
    if (visible) {
      const pad = 5;
      r = el.getBoundingClientRect();
      Object.assign(this.spot.style, { display: "block", left: `${r.left - pad}px`, top: `${r.top - pad}px`, width: `${r.width + 2 * pad}px`, height: `${r.height + 2 * pad}px` });
    } else this.spot.style.display = "none";
    r0.classList.toggle("cwt-intro", !!(st.intro || st.last));
    // Tarjeta: junto a lo resaltado; si no hay nada, arriba (la hoja queda libre para trabajar)
    const W = window.innerWidth, H = window.innerHeight;
    const cw = Math.min(320, W - 24);
    const card = this.card;
    card.style.width = `${cw}px`;
    const ch = card.offsetHeight || 160;
    let left, top;
    if (r) {
      // A la derecha del objetivo si cabe; si no, debajo o encima
      if (r.right + 16 + cw < W - 8 && r.width < W * 0.5) { left = r.right + 16; top = r.top + r.height / 2 - ch / 2; }
      else if (r.left - 16 - cw > 8 && r.height > H * 0.3) { left = r.left - 16 - cw; top = r.top + Math.min(r.height, H) / 2 - ch / 2; }
      else {
        left = r.left + r.width / 2 - cw / 2;
        top = r.bottom + 14;
        if (top + ch > H - 8) top = r.top - 14 - ch;
        if (top < 8) top = 8;
      }
    } else if (st.intro || st.last) { left = (W - cw) / 2; top = (H - ch) / 2; }
    else { left = (W - cw) / 2; top = W <= 640 ? 96 : H <= 520 ? 54 : 64; }
    left = Math.max(8, Math.min(W - cw - 8, left));
    top = Math.max(8, Math.min(H - ch - 8, top));
    Object.assign(card.style, { left: `${left}px`, top: `${top}px` });
  }

  setText(sel, text, node) {
    const n = node || this.root.querySelector(sel);
    const t = ctTr(text);
    if (n.textContent !== t) n.textContent = t;
  }

  close() {
    this.i = -1;
    clearInterval(this.timer);
    this.root.classList.add("is-hidden");
  }
}
