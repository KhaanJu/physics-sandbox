/**
 * ============================================================================
 * lab_waves.js — Ondas mecánicas
 *  - Cuerda tensa (onda transversal 1D): ∂²y/∂t² = v²·∂²y/∂x² − γ·∂y/∂t,  v = √(T/μ)
 *  - Cubeta de ondas (2D): ∂²u/∂t² = c²·∇²u, con fuentes puntuales, onda plana y rendijas
 * Integración por diferencias finitas centradas (esquema explícito estable con número de Courant < 1).
 * ============================================================================
 */

import { Vector2D } from "./vector.js";
import { generateId } from "./entities.js";

/* ==========================================================================
   CUERDA TENSA
   ========================================================================== */
export class WaveString {
  constructor(options = {}) {
    this.id = options.id || generateId("string");
    this.type = "string";
    this.label = "Cuerda tensa";
    this.x0 = options.x0 !== undefined ? options.x0 : 400;   // extremo izquierdo (px)
    this.y0 = options.y0 !== undefined ? options.y0 : 450;   // línea de equilibrio (px)
    this.length = options.length !== undefined ? options.length : 600; // px
    this.segments = options.segments || 150;
    this.tension = options.tension !== undefined ? options.tension : 5.0;  // T (N)
    this.mu = options.mu !== undefined ? options.mu : 0.05;                 // μ (kg/m)
    this.damping = options.damping !== undefined ? options.damping : 0.15;  // γ (1/s)
    this.leftMode = options.leftMode || "sine";      // "sine" | "pulse" | "fixed"
    this.rightMode = options.rightMode || "fixed";   // "fixed" | "free" | "absorb"
    // Por defecto el generador vibra en el 2º armónico (resonancia) con amplitud pequeña, como en el experimento de Melde
    this.frequency = options.frequency !== undefined ? options.frequency : (2 * Math.sqrt(this.tension / this.mu)) / (2 * this.length / 100);
    this.amplitude = options.amplitude !== undefined ? options.amplitude : 0.01; // m
    this.pulseWidth = 0.06; // s
    this.probe = options.probe !== undefined ? options.probe : 0.5; // fracción de L
    this.isDragging = false;
    this.y = new Float64Array(this.segments + 1);
    this.yPrev = new Float64Array(this.segments + 1);
    this.envelope = new Float64Array(this.segments + 1);
    this.time = 0;
    this.pulseStart = options.leftMode === "pulse" ? 0 : null;
    this.resetReadings();
  }

  get speed() {
    return Math.sqrt(this.tension / this.mu); // m/s
  }

  /** Frecuencia del armónico n con ambos extremos fijos: f_n = n·v / (2L) */
  harmonic(n, ppm) {
    return (n * this.speed) / (2 * this.length / ppm);
  }

  resetReadings() {
    this.arrival = { tStart: null, tEnd: null };
    this.envelope && this.envelope.fill(0);
    this.maxProbe = 0;
  }

  /** Lanza un pulso gaussiano desde el extremo izquierdo */
  sendPulse(t) {
    this.leftMode = "pulse";
    this.pulseStart = t;
    this.arrival = { tStart: null, tEnd: null };
  }

  leftDisplacement(t) {
    if (this.leftMode === "sine") return this.amplitude * Math.sin(2 * Math.PI * this.frequency * t);
    if (this.leftMode === "pulse" && this.pulseStart !== null) {
      const s = this.pulseWidth;
      const tc = this.pulseStart + 3 * s;
      return this.amplitude * Math.exp(-((t - tc) * (t - tc)) / (s * s));
    }
    return 0;
  }

  /**
   * Coloca la cuerda directamente en el régimen estacionario forzado (sin transitorio) para el generador
   * senoidal y extremo derecho fijo: solución de y_tt + γ·y_t = v²·y_xx con y(0,t) = A·sen(ωt), y(L,t) = 0,
   * Y(x) = A·sen(k(L−x))/sen(kL) con k² = (ω² − iγω)/v² (k complejo por el amortiguamiento).
   */
  primeSteadyState(ppm) {
    if (this.leftMode !== "sine" || this.rightMode !== "fixed") return;
    const N = this.segments;
    const L = this.length / ppm;
    const dx = L / N;
    const v = this.speed;
    const dt = dx / v;
    const w = 2 * Math.PI * this.frequency;
    // k = sqrt((ω² − iγω)/v²)
    const re2 = (w * w) / (v * v), im2 = -(this.damping * w) / (v * v);
    const mod = Math.sqrt(Math.hypot(re2, im2));
    const arg = 0.5 * Math.atan2(im2, re2);
    const kr = mod * Math.cos(arg), ki = mod * Math.sin(arg);
    // sen(a + ib) = sen a·cosh b + i·cos a·senh b
    const csin = (a, b) => [Math.sin(a) * Math.cosh(b), Math.cos(a) * Math.sinh(b)];
    const [dr, di] = csin(kr * L, ki * L);
    const dd = dr * dr + di * di;
    if (dd < 1e-12) return;
    for (let i = 0; i <= N; i++) {
      const u = L - i * dx;
      const [nr, ni] = csin(kr * u, ki * u);
      // Y = A·(n/d)
      const Yr = (this.amplitude * (nr * dr + ni * di)) / dd;
      const Yi = (this.amplitude * (ni * dr - nr * di)) / dd;
      // y(t) = Im(Y·e^{iωt}) = Yr·sen ωt + Yi·cos ωt
      this.y[i] = Yi;                                            // t = 0
      this.yPrev[i] = Yr * Math.sin(-w * dt) + Yi * Math.cos(-w * dt); // t = −Δt
      this.envelope[i] = Math.hypot(Yr, Yi);
    }
    this.y[N] = 0;
    this.yPrev[N] = 0;
    this._acc = 0;
    this._tInt = 0;
    this._dtInt = dt;
  }

  saveState() {
    return { y: Float64Array.from(this.y), yPrev: Float64Array.from(this.yPrev), time: this.time, pulseStart: this.pulseStart, leftMode: this.leftMode, acc: this._acc, tInt: this._tInt };
  }

  restoreState(st) {
    if (!st || st.y.length !== this.y.length) return;
    this.y.set(st.y);
    this.yPrev.set(st.yPrev);
    this.time = st.time;
    this.pulseStart = st.pulseStart;
    this.leftMode = st.leftMode;
    this._acc = st.acc;
    this._tInt = st.tInt;
  }

  /**
   * Avance temporal con número de Courant C = v·Δt/Δx = 1 exacto: con esa elección el esquema centrado
   * de la ecuación de onda reproduce exactamente la solución de d'Alembert en la malla (sin dispersión
   * ni atenuación numéricas: los pulsos conservan su forma y las resonancias caen en f_n = n·v/2L).
   * Un acumulador de tiempo desacopla el paso interno Δt = Δx/v del sub-paso del motor.
   */
  onSubStep(engine, t, subDt) {
    const ppm = engine.pixelsPerMeter;
    this._ppm = ppm;
    const N = this.segments;
    const dx = this.length / ppm / N;
    const dt = dx / this.speed;
    this._dtInt = dt;
    // Amortiguamiento viscoso γ·∂y/∂t discretizado de forma centrada (estable para cualquier γ ≥ 0)
    const h = 0.5 * this.damping * dt;
    const inv = 1 / (1 + h);
    const y = this.y;
    const yp = this.yPrev;
    const next = this._next || (this._next = new Float64Array(N + 1));
    if (this._acc === undefined || this._tInt === undefined) {
      this._acc = 0;
      this._tInt = t - subDt;
    }
    this._acc += subDt;
    const thr = 0.3 * this.amplitude;
    let guard = 0;
    while (this._acc >= dt - 1e-12 && guard++ < 10000) {
      this._acc -= dt;
      this._tInt += dt;
      const tNow = this._tInt;
      for (let i = 1; i < N; i++) {
        next[i] = (y[i + 1] + y[i - 1] - (1 - h) * yp[i]) * inv;
      }
      // Extremo izquierdo: generador (posición impuesta) o fijo
      next[0] = this.leftMode === "fixed" ? 0 : this.leftDisplacement(tNow);
      // Extremo derecho
      if (this.rightMode === "fixed") {
        next[N] = 0;
      } else if (this.rightMode === "free") {
        // Extremo libre (anillo sin rozamiento en una barra): ∂y/∂x = 0 ⇒ imagen especular
        next[N] = (2 * y[N - 1] - (1 - h) * yp[N]) * inv;
      } else {
        // Extremo absorbente (condición de Mur con C = 1): la onda sale sin reflejarse
        next[N] = y[N - 1];
      }
      yp.set(y);
      y.set(next);
      // Llegada del pulso (instantes con la resolución del paso interno)
      if (this.leftMode === "pulse") {
        // El cruce del umbral se interpola linealmente dentro del paso interno
        const cross = (a, b) => tNow - dt * (Math.abs(b) - thr) / Math.max(1e-12, Math.abs(b) - Math.abs(a));
        // Detectores de paso del frente del pulso (umbral 0.3·A) al 10 % y al 75 % de la cuerda: lejos del
        // generador y del extremo derecho, donde el pulso reflejado se superpondría al incidente y retrasaría
        // el cruce (error que crecía con la tensión, porque el pulso se alarga: ancho ≈ v·Δt_pulso)
        const [iS, iE] = this.detectorCells();
        if (this.arrival.tStart === null && Math.abs(y[iS]) > thr) this.arrival.tStart = cross(yp[iS], y[iS]);
        if (this.arrival.tStart !== null && this.arrival.tEnd === null && Math.abs(y[iE]) > thr) this.arrival.tEnd = cross(yp[iE], y[iE]);
      }
    }
    this.time = t;

    // Envolvente de amplitud (patrón estacionario)
    const decay = Math.exp(-subDt / 1.5);
    for (let i = 0; i <= N; i++) {
      const a = Math.abs(y[i]);
      this.envelope[i] = a > this.envelope[i] ? a : this.envelope[i] * decay;
    }
  }

  /** Elongación mostrada en el punto i, interpolada entre pasos internos (movimiento fluido) */
  displayY(i) {
    const dt = this._dtInt || 1;
    const f = Math.max(0, Math.min(1, (this._acc || 0) / dt));
    // El estado y corresponde al instante t_int; se muestra t_int + acc extrapolando con la velocidad de malla
    return this.y[i] + f * (this.y[i] - this.yPrev[i]);
  }

  /** Velocidad de propagación medida con el pulso entre las celdas 2 y N−10: v = (L − 12Δx) / Δt */
  /** Celdas de los dos detectores de paso del pulso (10 % y 75 % de la longitud) */
  detectorCells() {
    const N = this.segments;
    return [Math.max(2, Math.round(0.1 * N)), Math.round(0.75 * N)];
  }

  /** Rapidez medida: distancia entre detectores / tiempo entre los pasos del frente del pulso */
  measuredSpeed(ppm) {
    const a = this.arrival;
    if (a.tStart === null || a.tEnd === null || a.tEnd <= a.tStart) return null;
    const L = this.length / ppm;
    const [iS, iE] = this.detectorCells();
    return (L * (iE - iS)) / this.segments / (a.tEnd - a.tStart);
  }

  /** Posiciones de los nodos medidos (mínimos locales de la envolvente) en m desde el extremo izquierdo */
  measuredNodes(ppm) {
    const env = this.envelope;
    const N = this.segments;
    let max = 0;
    for (let i = 0; i <= N; i++) max = Math.max(max, env[i]);
    if (max < 1e-4) return [];
    const nodes = [];
    for (let i = 2; i < N - 1; i++) {
      if (env[i] <= env[i - 1] && env[i] <= env[i + 1] && env[i] < 0.25 * max) {
        if (nodes.length === 0 || i - nodes[nodes.length - 1] > 3) nodes.push(i);
      }
    }
    return nodes.map((i) => (i / N) * this.length / ppm);
  }

  /** Energía de la onda: cinética ½μΣv²Δx + elástica ½TΣ(Δy)²/Δx */
  energy(ppm) {
    const N = this.segments;
    const dx = this.length / ppm / N;
    const dt = this._dtInt || dx / this.speed;
    let ek = 0;
    let ep = 0;
    for (let i = 0; i <= N; i++) {
      const vy = (this.y[i] - this.yPrev[i]) / dt;
      ek += 0.5 * this.mu * vy * vy * dx;
      if (i < N) {
        // Energía discreta que el esquema conserva exactamente: producto de las pendientes en t y t − Δt
        const d = this.y[i + 1] - this.y[i];
        const dp = this.yPrev[i + 1] - this.yPrev[i];
        ep += (0.5 * this.tension * d * dp) / dx;
      }
    }
    return { ek, ep, total: ek + ep };
  }

  pointAt(i, ppm) {
    return new Vector2D(this.x0 + (i / this.segments) * this.length, this.y0 - this.displayY(i) * ppm);
  }

  // --- Tabla / gráfica ---
  getColumns() {
    return [
      { key: "t", label: "t (s)", align: "center" },
      { key: "yp", label: "y en la sonda (m)", align: "right" },
      { key: "y0", label: "y en el generador (m)", align: "right" },
      { key: "ew", label: "E_onda (J)", align: "right" }
    ];
  }

  getValues(t, engine) {
    const ppm = engine.pixelsPerMeter;
    const i = Math.round(this.probe * this.segments);
    return {
      t: t.toFixed(2),
      yp: this.y[i].toFixed(4),
      y0: this.y[0].toFixed(4),
      ew: this.energy(ppm, engine._subDt).total.toFixed(4)
    };
  }

  // --- Interacción: arrastrar el cuerpo, o pulsar la cuerda (perfil triangular) ---
  /** Punto de la sonda (en coordenadas del mundo) */
  probePoint(ppm = this._ppm || 100) {
    return this.pointAt(Math.round(this.probe * this.segments), ppm);
  }

  hitTest(p, k = 1) {
    if (p.x < this.x0 - 30 * k || p.x > this.x0 + this.length + 30 * k) return null;
    // La sonda (punto naranja) se arrastra a lo largo de la cuerda
    const pp = this.probePoint();
    if (Math.hypot(p.x - pp.x, p.y - pp.y) <= 9 * k) return "probe";
    if (Math.abs(p.x - this.x0) <= 22 * k && Math.abs(p.y - this.y0) <= 30 * k) return "body";
    if (p.x > this.x0 + 8 && p.x < this.x0 + this.length - 4) {
      const i = Math.round(((p.x - this.x0) / this.length) * this.segments);
      const ppm = this._ppm || 100;
      if (Math.abs(p.y - (this.y0 - this.y[i] * ppm)) <= 10 * k) return "pluck";
    }
    if (Math.abs(p.x - (this.x0 + this.length)) <= 16 * k && Math.abs(p.y - this.y0) <= 30 * k) return "body";
    return null;
  }

  beginDrag() {
    return { x0: this.x0, y0: this.y0 };
  }

  applyDrag(handle, p, delta, state, engine) {
    const ppm = engine.pixelsPerMeter;
    const sheet = engine.sheet;
    if (handle === "probe") {
      // Mover la sonda: sólo cambia el punto donde se mide (fracción de L entre 2 % y 98 %)
      this.probe = Math.max(0.02, Math.min(0.98, (p.x - this.x0) / this.length));
      return;
    }
    if (handle === "pluck") {
      // Perfil triangular con vértice en el puntero y extremos en reposo; velocidad inicial nula
      const N = this.segments;
      const iPeak = Math.max(1, Math.min(N - 1, Math.round(((p.x - this.x0) / this.length) * N)));
      const yPeak = Math.max(-1.5, Math.min(1.5, (this.y0 - p.y) / ppm));
      for (let i = 0; i <= N; i++) {
        let v;
        if (i <= iPeak) v = (yPeak * i) / iPeak;
        else v = this.rightMode === "fixed" ? (yPeak * (N - i)) / (N - iPeak) : yPeak;
        this.y[i] = v;
        this.yPrev[i] = v;
      }
      if (this.leftMode !== "fixed") this.leftMode = "fixed";
      this.y[0] = 0;
      this.yPrev[0] = 0;
    } else {
      this.x0 = engine.clampX(state.x0 + delta.x, 20, this.length + 10);
      this.y0 = engine.clampY(state.y0 + delta.y, 60, 60);
    }
  }

  setRest() {
    this.y.fill(0);
    this.yPrev.fill(0);
    this.envelope.fill(0);
    this._acc = undefined;
    this._tInt = undefined;
  }
}

/* ==========================================================================
   CUBETA DE ONDAS (2D)
   ========================================================================== */
export const RIPPLE_MODES = {
  two_sources: "Dos fuentes puntuales",
  one_source: "Una fuente puntual",
  double_slit: "Onda plana + doble rendija",
  single_slit: "Onda plana + rendija simple"
};

export class RippleTank {
  constructor(options = {}) {
    this.id = options.id || generateId("ripple");
    this.type = "ripple";
    this.x = options.x !== undefined ? options.x : 300;
    this.y = options.y !== undefined ? options.y : 150;
    this.width = options.width !== undefined ? options.width : 800;
    this.height = options.height !== undefined ? options.height : 600;
    this.cell = 4; // px por celda
    this.speed = options.speed !== undefined ? options.speed : 1.2;       // c (m/s)
    this.frequency = options.frequency !== undefined ? options.frequency : 3.0; // Hz
    this.amplitude = 1.0;
    this.mode = options.mode || "two_sources";
    this.separation = options.separation !== undefined ? options.separation : 0.8; // d (m)
    this.slitWidth = options.slitWidth !== undefined ? options.slitWidth : 0.08;   // a (m)
    this.phase = options.phase !== undefined ? options.phase : 0; // desfase de la 2ª fuente (rad)
    this.showIntensity = options.showIntensity !== undefined ? options.showIntensity : false;
    this.showTheory = options.showTheory !== undefined ? options.showTheory : true;
    // Fuente en movimiento: rapidez v_s (m/s) hacia la derecha a lo largo del eje de la cubeta
    this.sourceSpeed = options.sourceSpeed !== undefined ? options.sourceSpeed : 0.6;
    this.isDragging = false;
    this.allocate();
  }

  allocate() {
    this.nx = Math.max(20, Math.floor(this.width / this.cell));
    this.ny = Math.max(20, Math.floor(this.height / this.cell));
    const n = this.nx * this.ny;
    this.u = new Float32Array(n);
    this.uPrev = new Float32Array(n);
    this.uNext = new Float32Array(n);
    this.intensity = new Float32Array(n);
    this.wall = new Uint8Array(n);
    this.time = 0;
    this.buildDamping();
    this.buildWalls();
  }

  /** Capa absorbente en los bordes (evita reflexiones en las paredes de la cubeta) */
  buildDamping() {
    const { nx, ny } = this;
    const layer = 14;
    this.damp = new Float32Array(nx * ny);
    for (let j = 0; j < ny; j++) {
      for (let i = 0; i < nx; i++) {
        // Capa absorbente («playa») en los cuatro bordes; la onda plana nace justo dentro de la izquierda
        const dd = Math.min(i, j, nx - 1 - i, ny - 1 - j);
        this.damp[j * nx + i] = dd < layer ? 0.35 * Math.pow(1 - dd / layer, 2) : 0;
      }
    }
  }

  /** Columna de la fuente de la onda plana: justo dentro de la capa absorbente izquierda */
  get planeSourceCol() {
    return 16;
  }

  /** Ganancia de la fuente suave para que la onda plana tenga amplitud ≈ la de las fuentes puntuales */
  get planeGain() {
    // La amplitud de una fuente suave crece como g/ω: g ∝ ω deja la onda plana con amplitud ≈ 1
    return this._planeGain !== undefined ? this._planeGain : 0.8 * 2 * Math.PI * this.frequency;
  }

  /** Ganancia de la fuente en movimiento (amplitud cerca de la fuente ≈ la de una fuente fija) */
  get movingGain() {
    return 1.1 * 2 * Math.PI * this.frequency;
  }

  /**
   * Medición: longitud de onda delante y detrás de la fuente en movimiento, a lo largo del eje.
   * Es la distancia media entre crestas consecutivas (con interpolación parabólica de cada cresta).
   */
  measureDopplerWavelengths() {
    if (this.mode !== "moving_source") return null;
    const { nx, ny, u } = this;
    const row = Math.round(ny / 2) * nx;
    const sx = this.movingSourceX();
    const dxm = this.cell / (this._ppm || 100);
    const crests = (a, b) => {
      a = Math.max(2, Math.round(a)); b = Math.min(nx - 3, Math.round(b));
      let peak = 0;
      for (let i = a; i <= b; i++) peak = Math.max(peak, Math.abs(u[row + i]));
      if (!(peak > 1e-4)) return [];
      const out = [];
      for (let i = a + 1; i < b; i++) {
        const y0 = u[row + i - 1], y1 = u[row + i], y2 = u[row + i + 1];
        if (y1 > y0 && y1 >= y2 && y1 > 0.15 * peak) {
          const den = y0 - 2 * y1 + y2;
          out.push(i + (den !== 0 ? (0.5 * (y0 - y2)) / den : 0));
        }
      }
      return out;
    };
    // Mediana de las distancias entre crestas consecutivas: una cresta mal detectada no altera el resultado
    const spacing = (c) => {
      if (c.length < 3) return null;
      const d = [];
      for (let q = 1; q < c.length; q++) d.push(c[q] - c[q - 1]);
      d.sort((a, b) => a - b);
      const mid = d.length >> 1;
      return (d.length % 2 ? d[mid] : (d[mid - 1] + d[mid]) / 2) * dxm;
    };
    // Delante: entre la fuente y el frente de onda más adelantado (sin llegar a la capa absorbente)
    const front = Math.min(nx - 16, sx + (this.speed * this.time) / dxm - 2);
    const back = Math.max(16, sx - (this.speed * this.time) / dxm + 2);
    return { ahead: spacing(crests(sx + 4, front)), behind: spacing(crests(back, sx - 4)) };
  }

  /** Columna del obstáculo con rendijas (modo onda plana) */
  get barrierCol() {
    return Math.round(this.nx * 0.3);
  }

  buildWalls() {
    this.wall.fill(0);
    if (this.mode !== "double_slit" && this.mode !== "single_slit") return;
    const { nx, ny } = this;
    const ppmCell = this.cell / 100; // m por celda (escala de 100 px/m)
    const col = this.barrierCol;
    const cy = ny / 2;
    const halfA = Math.max(1, Math.round(this.slitWidth / ppmCell / 2));
    const halfD = Math.round(this.separation / ppmCell / 2);
    for (let j = 0; j < ny; j++) {
      let open = false;
      if (this.mode === "single_slit") open = Math.abs(j - cy) <= halfA;
      else open = Math.abs(j - (cy - halfD)) <= halfA || Math.abs(j - (cy + halfD)) <= halfA;
      if (!open) {
        this.wall[j * nx + col] = 1;
        this.wall[j * nx + col + 1] = 1;
      }
    }
  }

  setMode(mode) {
    this.mode = mode;
    this.buildDamping();
    this.buildWalls();
    this.clear();
  }

  clear() {
    this.u.fill(0);
    this.uPrev.fill(0);
    this.intensity.fill(0);
    this.time = 0;
  }

  resetReadings() {}

  get wavelength() {
    return this.speed / this.frequency; // m
  }

  /** Tramo que recorre la fuente en movimiento (celdas): de 15 % a 85 % del ancho */
  get movingStart() { return Math.max(18, Math.round(this.nx * 0.15)); }
  get movingEnd() { return Math.min(this.nx - 18, Math.round(this.nx * 0.85)); }

  /** Posición actual (celdas, con decimales) de la fuente en movimiento */
  movingSourceX() {
    const dxm = this.cell / (this._ppm || 100);
    return this.movingStart + (this.sourceSpeed * this.time) / dxm;
  }

  /** Posición de las fuentes puntuales (celdas) */
  sourceCells() {
    const ppmCell = this.cell / 100;
    const cx = Math.round(this.nx * 0.2);
    const cy = this.ny / 2;
    const half = this.separation / ppmCell / 2;
    if (this.mode === "one_source") return [{ i: cx, j: Math.round(cy), phase: 0 }];
    if (this.mode === "moving_source") return [{ i: this.movingSourceX(), j: Math.round(cy), phase: 0, moving: true }];
    if (this.mode === "two_sources") {
      return [
        { i: cx, j: Math.round(cy - half), phase: 0 },
        { i: cx, j: Math.round(cy + half), phase: this.phase }
      ];
    }
    return [];
  }

  /** Avance temporal por fotograma, con sub-pasos que respetan c·Δt/Δx ≤ 0.5 */
  onFrame(engine, dt) {
    const dxm = this.cell / engine.pixelsPerMeter;
    this._ppm = engine.pixelsPerMeter;
    const k = Math.max(1, Math.ceil((this.speed * dt) / (0.5 * dxm)));
    const h = dt / k;
    const C2 = (this.speed * h / dxm) * (this.speed * h / dxm);
    const { nx, ny, u, uPrev, uNext, damp, wall } = this;
    const sources = this.sourceCells();
    const plane = this.mode === "double_slit" || this.mode === "single_slit";
    const moving = this.mode === "moving_source";
    const w = 2 * Math.PI * this.frequency;
    for (let s = 0; s < k; s++) {
      this.time += h;
      // La fuente en movimiento recorre la cubeta y vuelve a empezar (con la cubeta en calma)
      if (moving && this.movingSourceX() > this.movingEnd) { this.clear(); this.time = h; }
      for (let j = 1; j < ny - 1; j++) {
        const row = j * nx;
        for (let i = 1; i < nx - 1; i++) {
          const id = row + i;
          if (wall[id]) { uNext[id] = 0; continue; }
          const lap = u[id - 1] + u[id + 1] + u[id - nx] + u[id + nx] - 4 * u[id];
          const d = damp[id];
          uNext[id] = (2 * u[id] - (1 - d) * uPrev[id] + C2 * lap) / (1 + d);
        }
      }
      // Fuentes: desplazamiento impuesto u = A·sen(ωt + φ)
      for (const src of sources) {
        if (src.moving) continue;
        const id = src.j * nx + src.i;
        if (id > 0 && id < nx * ny) uNext[id] = this.amplitude * Math.sin(w * this.time + src.phase);
      }
      if (plane) {
        // Fuente «suave»: suma la onda en lugar de imponerla, así lo que rebota en la barrera la atraviesa
        // y se absorbe en la playa del borde izquierdo (no queda atrapado entre la fuente y las rendijas)
        const i0 = this.planeSourceCol;
        const g = this.planeGain * this.amplitude * Math.sin(w * this.time);
        for (let j = 1; j < ny - 1; j++) uNext[j * nx + i0] += g * h;
      }
      if (moving) {
        // Fuente «suave» que se desplaza entre celdas: reparte su aporte con una campana gaussiana
        // centrada en su posición exacta, sin saltos de una celda a otra
        const sx = this.movingSourceX(), sy = ny / 2;
        const g = this.movingGain * this.amplitude * Math.sin(w * this.time) * h;
        const i0 = Math.floor(sx) - 3, j0 = Math.floor(sy) - 3;
        for (let j = j0; j <= j0 + 7; j++) {
          if (j < 1 || j >= ny - 1) continue;
          for (let i = i0; i <= i0 + 7; i++) {
            if (i < 1 || i >= nx - 1) continue;
            const r2 = (i - sx) * (i - sx) + (j - sy) * (j - sy);
            if (r2 > 9) continue;
            uNext[j * nx + i] += g * Math.exp(-r2 / 1.5);
          }
        }
      }
      this.uPrev.set(u);
      u.set(uNext);
    }
    // Intensidad media temporal ⟨u²⟩ (media móvil exponencial, τ ≈ 1.5 s)
    const a = Math.min(1, dt / 1.5);
    const I = this.intensity;
    for (let id = 0; id < nx * ny; id++) I[id] += a * (u[id] * u[id] - I[id]);
  }

  /** Ángulos (rad) de los máximos de interferencia d·senθ = mλ, o mínimos de difracción a·senθ = mλ */
  theoryAngles() {
    const lam = this.wavelength;
    const out = [];
    if (this.mode === "single_slit") {
      for (let m = 1; m <= 4; m++) {
        const s = (m * lam) / this.slitWidth;
        if (s < 1) { out.push({ m, th: Math.asin(s), kind: "min" }); out.push({ m: -m, th: -Math.asin(s), kind: "min" }); }
      }
      return out;
    }
    if (this.mode === "one_source" || this.mode === "moving_source") return out;
    for (let m = 0; m <= 6; m++) {
      const s = (m * lam - (this.mode === "two_sources" ? (this.phase / (2 * Math.PI)) * lam : 0)) / this.separation;
      if (Math.abs(s) < 1) {
        out.push({ m, th: Math.asin(s), kind: "max" });
        if (m > 0) {
          const s2 = (-m * lam - (this.mode === "two_sources" ? (this.phase / (2 * Math.PI)) * lam : 0)) / this.separation;
          if (Math.abs(s2) < 1) out.push({ m: -m, th: Math.asin(s2), kind: "max" });
        }
      }
    }
    return out;
  }

  /** Punto de origen (px) de las líneas teóricas: punto medio de las fuentes o de las rendijas */
  theoryOrigin() {
    if (this.mode === "moving_source") return new Vector2D(this.x + (this.movingSourceX() + 0.5) * this.cell, this.y + (Math.round(this.ny / 2) + 0.5) * this.cell);
    const col = this.mode === "two_sources" || this.mode === "one_source" ? Math.round(this.nx * 0.2) : this.barrierCol + 1;
    return new Vector2D(this.x + col * this.cell, this.y + (this.ny / 2) * this.cell);
  }

  hitTest(p, k = 1) {
    const cx = this.x + this.width;
    const cy = this.y + this.height;
    if (Math.abs(p.x - cx) <= 10 * k && Math.abs(p.y - cy) <= 10 * k) return "resize";
    if (p.x >= this.x - 6 * k && p.x <= cx + 6 * k && p.y >= this.y - 6 * k && p.y <= cy + 6 * k) {
      const edge = Math.abs(p.x - this.x) <= 8 * k || Math.abs(p.x - cx) <= 8 * k || Math.abs(p.y - this.y) <= 8 * k || Math.abs(p.y - cy) <= 8 * k;
      return edge ? "body" : "inside";
    }
    return null;
  }

  beginDrag() {
    return { x: this.x, y: this.y, width: this.width, height: this.height };
  }

  applyDrag(handle, p, delta, state, engine) {
    const L = engine.limits();
    if (handle === "resize") {
      const w = Math.max(200, Math.min(L.maxX - this.x, state.width + delta.x));
      const h = Math.max(160, Math.min(L.maxY - this.y, state.height + delta.y));
      if (Math.abs(w - this.width) >= this.cell || Math.abs(h - this.height) >= this.cell) {
        this.width = w;
        this.height = h;
        this.allocate();
      }
    } else if (handle === "body" || handle === "inside") {
      this.x = engine.clampX(state.x + delta.x, 0, this.width);
      this.y = engine.clampY(state.y + delta.y, 0, this.height);
    }
  }
}

/**
 * Medición: ángulos (°) de los máximos (o mínimos) de la intensidad media ⟨u²⟩ a lo largo de un arco
 * de radio R centrado en el origen de las líneas teóricas. Ángulo positivo = por encima del eje.
 */
RippleTank.prototype.measureAngles = function (Rpx, kind = "max") {
  const o = this.theoryOrigin();
  const samples = [];
  for (let deg = -84; deg <= 84; deg += 0.5) {
    const th = (deg * Math.PI) / 180;
    const x = o.x + Rpx * Math.cos(th);
    const y = o.y - Rpx * Math.sin(th);
    const i = Math.floor((x - this.x) / this.cell);
    const j = Math.floor((y - this.y) / this.cell);
    if (i < 16 || j < 16 || i >= this.nx - 16 || j >= this.ny - 16) { samples.push(null); continue; }
    samples.push({ deg, I: this.intensity[j * this.nx + i] });
  }
  const valid = samples.filter(Boolean);
  if (valid.length < 5) return [];
  const maxI = Math.max(...valid.map((s) => s.I));
  if (!(maxI > 1e-6)) return [];
  const out = [];
  for (let k = 2; k < samples.length - 2; k++) {
    const a = samples[k - 2], b = samples[k - 1], c = samples[k], d = samples[k + 1], e = samples[k + 2];
    if (!a || !b || !c || !d || !e) continue;
    if (kind === "max" && c.I >= b.I && c.I >= d.I && c.I >= a.I && c.I >= e.I && c.I > 0.35 * maxI) out.push(c.deg);
    if (kind === "min" && c.I <= b.I && c.I <= d.I && c.I <= a.I && c.I <= e.I && c.I < 0.3 * maxI) out.push(c.deg);
  }
  // Fusiona picos contiguos (meseta discretizada) en su valor medio
  const merged = [];
  for (const deg of out) {
    const last = merged[merged.length - 1];
    if (last && deg - last.max <= 2.5) { last.max = deg; last.sum += deg; last.n++; } else merged.push({ max: deg, sum: deg, n: 1 });
  }
  return merged.map((m) => { const v = m.sum / m.n; return Math.abs(v) < 1 ? 0 : v; });
};
