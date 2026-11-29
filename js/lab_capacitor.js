/**
 * ============================================================================
 * lab_capacitor.js — Capacitor de placas paralelas y capacímetro digital
 *
 * Modelo físico:  C = κ·ε₀·A / d   (placas ideales, sin efectos de borde)
 *   - A: área de cada placa, d: separación, κ: constante dieléctrica del material.
 *   - Como en los materiales reales, κ de cada dieléctrico varía un poco de una
 *     muestra a otra: al cargar la página se sortea un valor dentro de ±4 % del
 *     valor de tabla (el aire es prácticamente exacto). Así κ se *mide*.
 *
 * Capacímetro: pantalla de 3½ dígitos (máx. 1999 cuentas) con selector de escala.
 *   - Resolución = fondo de escala / 2000. La lectura se redondea a esa resolución.
 *   - Si C supera el fondo de escala, la pantalla muestra «1» (fuera de escala).
 *   - La mejor lectura es la de la escala más pequeña que no se satura.
 * ============================================================================
 */
import { Vector2D } from "./vector.js";

export const EPS0 = 8.8541878128e-12; // F/m

/** Dieléctricos disponibles: valor de tabla de κ e intervalo típico */
export const DIELECTRICS = [
  { key: "air", name: "Aire", k: 1.0006, typical: "1.0006", color: null },
  { key: "mica", name: "Mica", k: 5.4, typical: "5–7", color: "rgba(176, 143, 96, 0.55)" },
  { key: "paper", name: "Papel", k: 3.5, typical: "2–4", color: "rgba(235, 228, 205, 0.85)" },
  { key: "paraffin", name: "Parafina", k: 2.2, typical: "2.0–2.5", color: "rgba(250, 240, 200, 0.75)" },
  { key: "porcelain", name: "Porcelana", k: 6.0, typical: "5–7", color: "rgba(225, 232, 240, 0.9)" },
  { key: "glass", name: "Vidrio", k: 5.6, typical: "4.7–7", color: "rgba(150, 200, 210, 0.45)" }
];

/** Escalas del capacímetro (fondo de escala en faradios); índice -1 = apagado */
export const METER_RANGES = [
  { label: "200p", fs: 200e-12, unit: "pF", mult: 1e12, dec: 1 },
  { label: "2000p", fs: 2000e-12, unit: "pF", mult: 1e12, dec: 0 },
  { label: "20n", fs: 20e-9, unit: "nF", mult: 1e9, dec: 2 },
  { label: "200n", fs: 200e-9, unit: "nF", mult: 1e9, dec: 1 },
  { label: "2µ", fs: 2e-6, unit: "µF", mult: 1e6, dec: 3 },
  { label: "20µ", fs: 20e-6, unit: "µF", mult: 1e6, dec: 2 },
  { label: "200µ", fs: 200e-6, unit: "µF", mult: 1e6, dec: 1 }
];

// Valores de κ de esta sesión (una «muestra» de cada material por carga de página)
let SESSION_K = null;
function sessionK() {
  if (!SESSION_K) {
    SESSION_K = {};
    for (const d of DIELECTRICS) {
      SESSION_K[d.key] = d.key === "air" ? d.k : +(d.k * (1 + (Math.random() * 2 - 1) * 0.04)).toFixed(3);
    }
  }
  return SESSION_K;
}

export const AREA_MIN = 1000; // mm²
export const AREA_MAX = 50000;
export const GAP_MIN = 0.5; // mm
export const GAP_MAX = 10;

export class ParallelPlateCapacitor {
  constructor(options = {}) {
    this.id = options.id || `capacitor_${Math.random().toString(36).slice(2, 9)}`;
    this.type = "capacitor";
    this.position = options.position ? options.position.clone() : new Vector2D(700, 430);
    this.areaMM2 = options.areaMM2 !== undefined ? options.areaMM2 : 5000;
    this.gapMM = options.gapMM !== undefined ? options.gapMM : 0.5;
    this.dielectric = options.dielectric || "air";
    this.rangeIndex = options.rangeIndex !== undefined ? options.rangeIndex : -1; // -1 = OFF
    // κ propios (para pruebas reproducibles); si no, los de la sesión
    this.kTable = options.kValues || null;
    this.isDragging = false;
  }

  /** Datos del dieléctrico actual */
  get material() {
    return DIELECTRICS.find((d) => d.key === this.dielectric) || DIELECTRICS[0];
  }

  /** κ real de la muestra (no se muestra: se obtiene midiendo) */
  get kappa() {
    const t = this.kTable || sessionK();
    return t[this.dielectric] !== undefined ? t[this.dielectric] : this.material.k;
  }

  /** Capacitancia real C = κ·ε₀·A/d (F) */
  capacitance() {
    return (this.kappa * EPS0 * this.areaMM2 * 1e-6) / (this.gapMM * 1e-3);
  }

  /** Capacitancia teórica con el κ de tabla (F) */
  nominalCapacitance(k = this.material.k) {
    return (k * EPS0 * this.areaMM2 * 1e-6) / (this.gapMM * 1e-3);
  }

  /** Escala más pequeña que no se satura (índice) */
  bestRange() {
    const C = this.capacitance();
    for (let i = 0; i < METER_RANGES.length; i++) {
      const r = METER_RANGES[i];
      if (Math.round(C / (r.fs / 2000)) <= 1999) return i;
    }
    return METER_RANGES.length - 1;
  }

  /**
   * Lectura del capacímetro: { off, over, value (en la unidad de la escala), farads, text, unit }
   */
  reading() {
    if (this.rangeIndex < 0) return { off: true, over: false, value: null, farads: null, text: "", unit: "" };
    const r = METER_RANGES[this.rangeIndex];
    const counts = Math.round(this.capacitance() / (r.fs / 2000));
    if (counts > 1999) return { off: false, over: true, value: null, farads: null, text: "1", unit: r.unit };
    const farads = counts * (r.fs / 2000);
    const value = farads * r.mult;
    return { off: false, over: false, value, farads, text: value.toFixed(r.dec), unit: r.unit };
  }

  setRange(i) {
    this.rangeIndex = Math.max(-1, Math.min(METER_RANGES.length - 1, i));
  }

  /* ---------------- Geometría del dibujo (coordenadas de mundo) ---------------- */

  /** Lado dibujado de las placas (px): crece con √A */
  plateSide() {
    const f = (Math.sqrt(this.areaMM2) - Math.sqrt(AREA_MIN)) / (Math.sqrt(AREA_MAX) - Math.sqrt(AREA_MIN));
    return 70 + 130 * Math.max(0, Math.min(1, f));
  }

  /** Separación dibujada (px): proporcional a d (escala exagerada) */
  plateGap() {
    return 10 + 11 * this.gapMM;
  }

  /** Centros del capacitor y del capacímetro */
  layout() {
    const p = this.position;
    return {
      cap: new Vector2D(p.x - 170, p.y - 10),
      meter: new Vector2D(p.x + 150, p.y),
      meterW: 190,
      meterH: 300
    };
  }

  /** Centro del selector y posición de cada marca de escala (OFF + escalas) */
  dialGeometry() {
    const { meter } = this.layout();
    const c = new Vector2D(meter.x, meter.y + 40);
    const R = 44;
    const labelR = 70;
    const n = METER_RANGES.length + 1; // + OFF
    const a0 = (205 * Math.PI) / 180;
    const a1 = (-25 * Math.PI) / 180;
    const marks = [];
    for (let i = 0; i < n; i++) {
      const a = a0 + ((a1 - a0) * i) / (n - 1);
      marks.push({ index: i - 1, angle: a, x: c.x + labelR * Math.cos(a), y: c.y - labelR * Math.sin(a) });
    }
    return { c, R, marks };
  }

  /** Bornes del capacímetro (COM y Cx) */
  terminals() {
    const { meter, meterH } = this.layout();
    const y = meter.y + meterH / 2 - 26;
    return { com: new Vector2D(meter.x - 32, y), cx: new Vector2D(meter.x + 32, y) };
  }

  /* ---------------- Interacción ---------------- */

  hitTest(p, k = 1) {
    const { cap, meter, meterW, meterH } = this.layout();
    const dial = this.dialGeometry();
    for (const m of dial.marks) {
      if (Math.hypot(p.x - m.x, p.y - m.y) <= 14 * Math.min(k, 1.4)) return `range:${m.index}`;
    }
    if (Math.hypot(p.x - dial.c.x, p.y - dial.c.y) <= dial.R) return "dial";
    if (Math.abs(p.x - meter.x) <= meterW / 2 && Math.abs(p.y - meter.y) <= meterH / 2) return "body";
    const s = this.plateSide();
    const g = this.plateGap();
    if (Math.abs(p.x - cap.x) <= g / 2 + s * 0.5 && Math.abs(p.y - cap.y) <= s * 0.75) return "body";
    return null;
  }

  /** Clic en una marca del selector: salta a esa escala. Devuelve true si se trató (no inicia arrastre) */
  onHandleClick(handle) {
    if (handle.startsWith("range:")) {
      this.setRange(parseInt(handle.slice(6), 10));
      return true;
    }
    return false; // la perilla ("dial") se gira arrastrando
  }

  /** Escala cuya marca está más cerca de la dirección del puntero desde el centro de la perilla */
  rangeFromPointer(p) {
    const D = this.dialGeometry();
    const a = Math.atan2(-(p.y - D.c.y), p.x - D.c.x);
    let best = D.marks[0];
    let bestD = Infinity;
    for (const m of D.marks) {
      let d = Math.abs(a - m.angle) % (2 * Math.PI);
      if (d > Math.PI) d = 2 * Math.PI - d;
      if (d < bestD) {
        bestD = d;
        best = m;
      }
    }
    return best.index;
  }

  /** Giro con la rueda del ratón: un paso por muesca (hacia arriba = escala mayor) */
  turnKnob(steps) {
    this.setRange(this.rangeIndex + steps);
  }

  beginDrag() {
    return { pos: this.position.clone(), moved: false, startRange: this.rangeIndex };
  }

  /** Al soltar: un clic sin giro sobre la perilla avanza una escala (y tras la última vuelve a OFF) */
  endDrag(handle, state) {
    if (handle === "dial" && state && !state.moved) {
      this.setRange(this.rangeIndex >= METER_RANGES.length - 1 ? -1 : this.rangeIndex + 1);
    }
  }

  applyDrag(handle, p, delta, state, engine) {
    if (handle === "dial") {
      // Girar la perilla: la escala sigue al ángulo del puntero (se encaja en cada posición)
      if (Math.hypot(delta.x, delta.y) > 3) state.moved = true;
      if (state.moved) this.setRange(this.rangeFromPointer(p));
      return;
    }
    if (handle !== "body") return;
    const x = state.pos.x + delta.x;
    const y = state.pos.y + delta.y;
    this.position.set(engine.clampX ? engine.clampX(x, 320) : x, engine.clampY ? engine.clampY(y, 170) : y);
  }
}
