/**
 * ============================================================================
 * lab_entities.js — Entidades del Laboratorio de Física
 * Amortiguador viscoso, Carga fija, Astro central (gravitación), Lanzador de
 * proyectiles, Tanque de fluido (Arquímedes), Fotopuerta y Cinta métrica.
 * ============================================================================
 */

import { Vector2D } from "./vector.js";
import { Body, generateId, distPointToSegment } from "./entities.js";

/** Constante de Coulomb k = 1/(4πε₀) en N·m²/C² */
export const K_COULOMB = 8.9875517923e9;
/** Constante de gravitación universal G en N·m²/kg² */
export const G_NEWTON = 6.674e-11;

/**
 * Amortiguador viscoso lineal (Dashpot): F = -c · (v_rel · n̂) n̂
 * Fuerza disipativa proporcional a la velocidad relativa de sus extremos a lo largo de su eje.
 */
export class Damper {
  constructor(nodeA, nodeB, options = {}) {
    this.id = options.id || generateId("damper");
    this.type = "damper";
    this.nodeA = nodeA;
    this.nodeB = nodeB;
    this.coefficient = options.coefficient !== undefined ? options.coefficient : 4.0; // c (N·s/m)
    this.refLength = Math.max(40, nodeA.position.dist(nodeB.position));
    this.currentLength = this.refLength;
    this.currentForce = 0;   // N (signo: + tracción, - compresión)
    this.relSpeed = 0;       // m/s (+ alargándose)
    this.power = 0;          // W disipados
    this.isHovered = false;
  }

  setCoefficient(c) {
    this.coefficient = Math.max(0, c);
  }

  update(dt, ppm = 100) {
    const delta = Vector2D.sub(this.nodeB.position, this.nodeA.position);
    const dist = delta.mag();
    this.currentLength = dist;
    if (dist < 0.0001) return;

    const n = Vector2D.mult(delta, 1 / dist);
    const vRel = Vector2D.sub(this.nodeB.velocity, this.nodeA.velocity).dot(n) / ppm; // m/s
    const fN = -this.coefficient * vRel;
    this.relSpeed = vRel;
    this.currentForce = fN;
    this.power = this.coefficient * vRel * vRel;

    const fSim = fN * ppm;
    this.nodeB.applyForce(Vector2D.mult(n, fSim));
    this.nodeA.applyForce(Vector2D.mult(n, -fSim));
  }

  isPointNear(point, tolerance = 12) {
    return distPointToSegment(point, this.nodeA.position, this.nodeB.position) <= tolerance;
  }
}

/**
 * Resorte 2D (oscilador armónico bidimensional): une un centro fijo con una masa y la atrae con
 * fuerzas independientes en cada eje, F_x = −k_x·Δx y F_y = −k_y·Δy. Equivale a dos pares de resortes
 * perpendiculares cuyos extremos se deslizan sobre las guías de un marco, de modo que cada par sólo
 * empuja en su eje. Con k_x ≠ k_y la masa dibuja figuras de Lissajous.
 */
/** Funciones de cada eje de la figura de Lissajous: sólo las armónicas (las que producen los resortes) */
export const LISSAJOUS_FNS = {
  sin: { f: Math.sin, d: (u) => Math.cos(u), period: 2 * Math.PI, label: "sen", shift: 0 },
  cos: { f: Math.cos, d: (u) => -Math.sin(u), period: 2 * Math.PI, label: "cos", shift: Math.PI / 2 } // cos u = sen(u + π/2)
};

export class Spring2D {
  constructor(nodeA, nodeB, options = {}) {
    this.id = options.id || generateId("spring2d");
    this.type = "spring2d";
    this.nodeA = nodeA; // centro (posición de equilibrio)
    this.nodeB = nodeB; // masa
    this.kx = options.kx !== undefined ? options.kx : 20; // N/m
    this.ky = options.ky !== undefined ? options.ky : 20; // N/m
    // Semilado del marco (px): crece si la masa se aleja más que él
    const d0 = Math.max(Math.abs(nodeB.position.x - nodeA.position.x), Math.abs(nodeB.position.y - nodeA.position.y));
    this.frame = options.frame || Math.max(120, Math.round(d0 * 1.45));
    // Función de cada eje: x = A·fx(ω_x t + δ), y = B·fy(ω_y t), con fx, fy ∈ {sen, cos}
    this.fnX = options.fnX === "cos" ? "cos" : "sin";
    this.fnY = options.fnY === "cos" ? "cos" : "sin";
    this.dx = 0; // m (+ derecha)
    this.dy = 0; // m (+ arriba)
    this.fx = 0; // N
    this.fy = 0; // N
    // La masa guarda un rastro largo para que la figura de Lissajous se vea completa
    if (!nodeB.trailSpan) nodeB.trailSpan = 24;
    if (!nodeB.trailMax) nodeB.trailMax = 2400;
    this.isHovered = false;
  }

  /** Semiancho y semialto de la figura (m): las amplitudes A y B */
  limits() {
    return { lx: this.ampX !== undefined ? this.ampX : 1.2, ly: this.ampY !== undefined ? this.ampY : 1.2 };
  }

  /** Coordenadas teóricas (m, eje Y hacia arriba) y velocidad en el instante t */
  theoretical(t) {
    const m = this.nodeB.mass;
    const wx = Math.sqrt(this.kx / m), wy = Math.sqrt(this.ky / m);
    const A = this.ampX !== undefined ? this.ampX : 1.2, B = this.ampY !== undefined ? this.ampY : 1.2;
    const FX = LISSAJOUS_FNS[this.fnX], FY = LISSAJOUS_FNS[this.fnY];
    const ux = wx * t + (this.phase || 0), uy = wy * t;
    return { x: A * FX.f(ux), y: B * FY.f(uy), vx: A * wx * FX.d(ux), vy: B * wy * FY.d(uy) };
  }

  setKx(k) { this.kx = Math.max(0.1, k); }
  setKy(k) { this.ky = Math.max(0.1, k); }

  /** Energía elástica ½k_x·Δx² + ½k_y·Δy² (J) */
  energy(ppm = 100) {
    const dx = (this.nodeB.position.x - this.nodeA.position.x) / ppm;
    const dy = (this.nodeB.position.y - this.nodeA.position.y) / ppm;
    return 0.5 * this.kx * dx * dx + 0.5 * this.ky * dy * dy;
  }

  update(dt, ppm = 100) {
    const dxPx = this.nodeB.position.x - this.nodeA.position.x;
    const dyPx = this.nodeB.position.y - this.nodeA.position.y;
    this.dx = dxPx / ppm;
    this.dy = -dyPx / ppm;
    this.fx = -this.kx * this.dx;
    this.fy = -this.ky * this.dy;
    // Fuerza en unidades de simulación (px): F_px = F_N · ppm; eje Y de pantalla hacia abajo
    const f = new Vector2D(this.fx * ppm, -this.fy * ppm);
    this.nodeB.applyForce(f);
    this.nodeA.applyForce(Vector2D.mult(f, -1));
    const need = Math.max(Math.abs(dxPx), Math.abs(dyPx)) + 30; // el marco crece si la masa se sale
    if (need > this.frame) this.frame = Math.ceil(need);
  }

  /** Puntos de anclaje de los cuatro resortes sobre las guías del marco */
  framePoints() {
    const c = this.nodeA.position, m = this.nodeB.position, S = this.frame;
    return {
      left: new Vector2D(c.x - S, m.y), right: new Vector2D(c.x + S, m.y),
      top: new Vector2D(m.x, c.y - S), bottom: new Vector2D(m.x, c.y + S)
    };
  }

  isPointNear(point, tolerance = 12) {
    const m = this.nodeB.position;
    const p = this.framePoints();
    const c = this.nodeA.position, S = this.frame;
    const segs = [[p.left, m], [p.right, m], [p.top, m], [p.bottom, m],
      [{ x: c.x - S, y: c.y - S }, { x: c.x + S, y: c.y - S }], [{ x: c.x + S, y: c.y - S }, { x: c.x + S, y: c.y + S }],
      [{ x: c.x + S, y: c.y + S }, { x: c.x - S, y: c.y + S }], [{ x: c.x - S, y: c.y + S }, { x: c.x - S, y: c.y - S }]];
    return segs.some(([a, b]) => distPointToSegment(point, a, b) <= tolerance);
  }
}

/**
 * Nodo estático genérico (masa infinita) reutilizado por la carga fija y el astro central
 */
class StaticNodeBase {
  constructor(prefix, type, options = {}) {
    this.id = options.id || generateId(prefix);
    this.type = type;
    this.position = options.position ? options.position.clone() : new Vector2D();
    this.prevPosition = this.position.clone();
    this.velocity = new Vector2D();
    this.acceleration = new Vector2D();
    this.force = new Vector2D();
    this.mass = Infinity;
    this.invMass = 0;
    this.isStatic = true;
    this.isDragging = false;
    this.isHovered = false;
    this.dragOffset = new Vector2D();
  }
  applyForce() {}
  integrate() {
    this.velocity.set(0, 0);
    this.force.set(0, 0);
  }
  containsPoint(point) {
    return this.position.dist(point) <= this.radius + 6;
  }
}

/**
 * Carga puntual fija Q (µC): fuente de campo eléctrico E = kQ/r² anclada al espacio
 */
export class PointCharge extends StaticNodeBase {
  constructor(options = {}) {
    super("charge", "charge", options);
    this.charge = options.charge !== undefined ? options.charge : 30; // µC
    this.radius = options.radius !== undefined ? options.radius : 15;
    this.label = options.label || "Carga Fija";
  }
}

/**
 * Astro central (planeta / estrella): fuente de gravitación newtoniana F = G·M·m/r²
 * Masa M >> m, por lo que se considera inmóvil (marco de referencia del astro).
 */
export class Attractor extends StaticNodeBase {
  constructor(options = {}) {
    super("attractor", "attractor", options);
    this.massKg = options.massKg !== undefined ? options.massKg : 1.0e12; // kg
    this.radius = options.radius !== undefined ? options.radius : 26;
    this.label = options.label || "Astro";
    this.resetReadings();
  }

  get mu() {
    return G_NEWTON * this.massKg; // m³/s²
  }

  resetReadings() {
    this.track = null;
    this.periods = [];
    this.rMin = Infinity;
    this.rMax = 0;
  }

  /** Mide el periodo orbital acumulando el ángulo barrido por el primer cuerpo libre */
  onSubStep(engine, t) {
    const body = engine.nodes.find((n) => n.type === "body" && !n.isStatic);
    if (!body) return;
    const dx = body.position.x - this.position.x;
    const dy = body.position.y - this.position.y;
    const ang = Math.atan2(dy, dx);
    const r = Math.hypot(dx, dy);
    if (!this.track || this.track.body !== body) {
      this.track = { body, lastAng: ang, acc: 0, tStart: t };
      this.rMin = r;
      this.rMax = r;
      return;
    }
    let d = ang - this.track.lastAng;
    d = Math.atan2(Math.sin(d), Math.cos(d));
    this.track.acc += d;
    this.track.lastAng = ang;
    if (r < this.rMin) this.rMin = r;
    if (r > this.rMax) this.rMax = r;
    if (Math.abs(this.track.acc) >= 2 * Math.PI) {
      this.periods.push(t - this.track.tStart);
      if (this.periods.length > 20) this.periods.shift();
      this.track.tStart = t;
      this.track.acc -= 2 * Math.PI * Math.sign(this.track.acc);
    }
  }
}

/* ==========================================================================
   INSTRUMENTOS Y DISPOSITIVOS (no forman parte de la red de nodos conectables)
   ========================================================================== */

/**
 * Lanzador de proyectiles: dispara masas con rapidez v₀ y ángulo θ (condiciones iniciales del tiro parabólico)
 */
export class Launcher {
  constructor(options = {}) {
    this.id = options.id || generateId("launcher");
    this.type = "launcher";
    this.position = options.position ? options.position.clone() : new Vector2D(200, 700);
    this.angleDeg = options.angleDeg !== undefined ? options.angleDeg : 45;
    this.speed = options.speed !== undefined ? options.speed : 6.0; // m/s
    this.projMass = options.projMass !== undefined ? options.projMass : 1.0; // kg
    this.projRadius = options.projRadius !== undefined ? options.projRadius : 12; // px
    this.barrelLength = 46;
    this.showTheory = options.showTheory !== undefined ? options.showTheory : true;
    this.isDragging = false;
    this.lastShot = null;
  }

  getDir() {
    const a = (this.angleDeg * Math.PI) / 180;
    return new Vector2D(Math.cos(a), -Math.sin(a));
  }

  getMuzzle() {
    return Vector2D.add(this.position, Vector2D.mult(this.getDir(), this.barrelLength));
  }

  fire(engine) {
    const ppm = engine.pixelsPerMeter;
    const muzzle = this.getMuzzle();
    const dir = this.getDir();
    const body = new Body({
      position: muzzle,
      mass: this.projMass,
      radius: this.projRadius,
      v0Speed: this.speed,
      v0Angle: this.angleDeg,
      isProjectile: true,
      showTrail: true,
      label: "proyectil"
    });
    body.velocity.set(dir.x * this.speed * ppm, dir.y * this.speed * ppm);
    engine.addNode(body);
    this.lastShot = { body, t0: null, x0: muzzle.x, y0: muzzle.y, maxH: 0, landed: false, range: null, tFlight: null, levelTime: null, levelRange: null, prev: null };
    return body;
  }

  resetReadings() {
    if (this.lastShot) {
      const b = this.lastShot.body;
      this.lastShot = { body: b, t0: null, x0: this.lastShot.x0, y0: this.lastShot.y0, maxH: 0, landed: false, range: null, tFlight: null, levelTime: null, levelRange: null, prev: null };
    }
  }

  /**
   * Registra altura máxima, alcance y tiempo de vuelo del último proyectil:
   *  · al volver a la altura de la boca (bajando): válido en la hoja finita y en la infinita;
   *  · al tocar el suelo: sólo en la hoja finita (la infinita no tiene suelo).
   */
  onSubStep(engine, t, subDt) {
    const shot = this.lastShot;
    if (!shot) return;
    if (!engine.nodes.includes(shot.body)) {
      // Perdido en el vacío (hoja infinita): se conservan las mediciones ya tomadas
      if (engine.lostNodes && engine.lostNodes.has(shot.body)) return;
      this.lastShot = null;
      return;
    }
    const b = shot.body;
    const ppm = engine.pixelsPerMeter;
    if (shot.t0 === null) shot.t0 = t - subDt;
    const h = (shot.y0 - b.position.y) / ppm;
    if (h > shot.maxH) shot.maxH = h;
    // Paso por la altura de la boca al descender (interpolado dentro del sub-paso)
    const pv = shot.prev;
    if (shot.levelTime === null && pv && t - shot.t0 > 0.03 && pv.y < shot.y0 && b.position.y >= shot.y0) {
      const f = (shot.y0 - pv.y) / Math.max(1e-12, b.position.y - pv.y);
      shot.levelTime = t - subDt + f * subDt - shot.t0;
      shot.levelRange = (pv.x + f * (b.position.x - pv.x) - shot.x0) / ppm;
    }
    shot.prev = { x: b.position.x, y: b.position.y };
    const floorY = engine.limits().maxY;
    if (!shot.landed && t - shot.t0 > 0.03 && b.position.y + b.radius >= floorY - 0.6) {
      shot.landed = true;
      shot.range = (b.position.x - shot.x0) / ppm;
      shot.tFlight = t - shot.t0;
    }
  }

  hitTest(p, k = 1) {
    if (p.dist(this.getMuzzle()) <= 11 * k) return "aim";
    if (p.dist(this.position) <= 24 + 6 * (k - 1)) return "body";
    return null;
  }

  beginDrag() {
    return { pos: this.position.clone() };
  }

  applyDrag(handle, p, delta, state, engine) {
    if (handle === "aim") {
      let deg = Math.atan2(-(p.y - this.position.y), p.x - this.position.x) * 180 / Math.PI;
      deg = Math.max(-80, Math.min(90, Math.round(deg)));
      this.angleDeg = deg;
    } else {
      this.position.set(engine.clampX(state.pos.x + delta.x, 30), engine.clampY(state.pos.y + delta.y, 30, 14));
    }
  }
}

/**
 * Tanque de fluido en reposo (hidrostática): empuje de Arquímedes E = ρ_f · V_sumergido · g
 * y arrastre cuadrático F_d = ½ ρ_f C_d A v². Los cuerpos se modelan como esferas de radio r.
 */
export const FLUID_PRESETS = [
  { name: "Agua", density: 1000 },
  { name: "Aceite", density: 920 },
  { name: "Agua de mar", density: 1025 },
  { name: "Glicerina", density: 1260 },
  { name: "Alcohol", density: 789 }
];

export class FluidTank {
  constructor(options = {}) {
    this.id = options.id || generateId("fluid");
    this.type = "fluid";
    this.x = options.x !== undefined ? options.x : 400;           // borde izquierdo (px)
    this.width = options.width !== undefined ? options.width : 360;  // px
    this.height = options.height !== undefined ? options.height : 260; // profundidad del fluido (px)
    this.bottom = options.bottom !== undefined ? options.bottom : 880; // fondo (px) = suelo de la hoja
    this.density = options.density !== undefined ? options.density : 1000; // kg/m³
    this.fluidName = options.fluidName || "Agua";
    this.dragCoeff = options.dragCoeff !== undefined ? options.dragCoeff : 0.47; // esfera
    this.rimHeight = 26; // las paredes sobresalen sobre la superficie libre
    this.isDragging = false;
  }

  get top() {
    return this.bottom - this.height;
  }

  /** Profundidad sumergida h (m) del punto más bajo de la esfera bajo la superficie libre (sin acotar) */
  depthOf(node, ppm) {
    if (node.position.x < this.x || node.position.x > this.x + this.width) return 0;
    const r = node.radius || 20;
    return ((node.position.y + r) - this.top) / ppm;
  }

  static capVolume(h, R) {
    if (h <= 0) return 0;
    if (h >= 2 * R) return (4 / 3) * Math.PI * R * R * R;
    return (Math.PI * h * h * (3 * R - h)) / 3;
  }

  /** Energía potencial asociada al empuje: U = ρ g ∫V_sum(h) dh */
  static buoyancyPotential(h, R, rho, g) {
    if (h <= 0) return 0;
    const capInt = (x) => (Math.PI * (R * x * x * x - (x * x * x * x) / 4)) / 3;
    if (h <= 2 * R) return rho * g * capInt(h);
    const V = (4 / 3) * Math.PI * R * R * R;
    return rho * g * (capInt(2 * R) + V * (h - 2 * R));
  }

  hitTest(p, k = 1) {
    const inX = p.x >= this.x - 6 * k && p.x <= this.x + this.width + 6 * k;
    if (Math.abs(p.x - (this.x + this.width)) <= 8 * k && p.y >= this.top - this.rimHeight && p.y <= this.bottom) return "resize-w";
    if (inX && Math.abs(p.y - this.top) <= 7 * k) return "resize-h";
    if (inX && p.y >= this.top - this.rimHeight && p.y <= this.bottom) return "body";
    return null;
  }

  beginDrag() {
    return { x: this.x, width: this.width, height: this.height };
  }

  applyDrag(handle, p, delta, state, engine) {
    const L = engine.limits();
    if (handle === "resize-w") {
      this.width = Math.max(120, Math.min(L.maxX - this.x, state.width + delta.x));
    } else if (handle === "resize-h") {
      this.height = Math.max(60, Math.min(L.maxY - L.minY - 60, state.height - delta.y));
    } else {
      this.x = engine.clampX(state.x + delta.x, 0, this.width);
    }
  }
}

/**
 * Fotopuerta (Photogate): haz que registra el paso de los cuerpos.
 * - Tiempo de bloqueo Δt_b → rapidez media v = 2r / Δt_b (diámetro / tiempo de bloqueo)
 * - Instantes de paso del centro → intervalo entre pasos y periodo (cada 2 pasos)
 */
export class Photogate {
  constructor(options = {}) {
    this.id = options.id || generateId("photogate");
    this.type = "photogate";
    this.position = options.position ? options.position.clone() : new Vector2D(700, 450);
    this.angleDeg = options.angleDeg !== undefined ? options.angleDeg : 90; // 90° = haz vertical
    this.beamLength = options.beamLength !== undefined ? options.beamLength : 110;
    this.isDragging = false;
    this.resetReadings();
  }

  resetReadings() {
    this.state = new Map();
    this.crossings = [];
    this.lastBlockTime = null;
    this.lastGateSpeed = null;
    this.lastCenterSpeed = null;
    this.blockedNow = false;
  }

  getEnds() {
    const a = (this.angleDeg * Math.PI) / 180;
    const d = new Vector2D(Math.cos(a), Math.sin(a));
    const h = this.beamLength / 2;
    return {
      p1: Vector2D.sub(this.position, Vector2D.mult(d, h)),
      p2: Vector2D.add(this.position, Vector2D.mult(d, h))
    };
  }

  get period() {
    const n = this.crossings.length;
    return n >= 3 ? this.crossings[n - 1].t - this.crossings[n - 3].t : null;
  }

  get interval() {
    const n = this.crossings.length;
    return n >= 2 ? this.crossings[n - 1].t - this.crossings[n - 2].t : null;
  }

  onSubStep(engine, t, subDt) {
    const ppm = engine.pixelsPerMeter;
    const { p1, p2 } = this.getEnds();
    let anyBlocked = false;
    for (const node of engine.nodes) {
      if (node.isStatic) continue;
      const r = node.type === "slider" ? 8 : (node.radius || 20);
      const pos = node.position;
      const prev = this.state.get(node.id);
      const dist = distPointToSegment(pos, p1, p2);
      const blocked = dist < r;
      // Instante interpolado en que la distancia al haz cruza el radio (resolución inferior al sub-paso)
      const edgeTime = () => {
        if (!prev || prev.dist === undefined || Math.abs(dist - prev.dist) < 1e-12) return t;
        const f = Math.max(0, Math.min(1, (r - prev.dist) / (dist - prev.dist)));
        return t - subDt + f * subDt;
      };
      if (blocked) anyBlocked = true;

      if (prev) {
        // Paso del centro por el haz (intersección de segmentos con interpolación lineal)
        const frac = segmentIntersectionFraction(prev.x, prev.y, pos.x, pos.y, p1.x, p1.y, p2.x, p2.y);
        if (frac !== null) {
          const tc = t - subDt + frac * subDt;
          const last = this.crossings[this.crossings.length - 1];
          if (!last || tc - last.t > 0.004) {
            this.crossings.push({ t: tc, v: node.velocity.mag() / ppm, id: node.id });
            if (this.crossings.length > 40) this.crossings.shift();
            this.lastCenterSpeed = node.velocity.mag() / ppm;
          }
        }
        // Inicio y fin del bloqueo del haz
        if (blocked && !prev.blocked) {
          prev.blockStart = edgeTime();
        } else if (!blocked && prev.blocked && prev.blockStart !== undefined) {
          const tb = edgeTime() - prev.blockStart;
          if (tb > 0) {
            this.lastBlockTime = tb;
            this.lastGateSpeed = (2 * r / ppm) / tb;
          }
        }
        prev.x = pos.x;
        prev.y = pos.y;
        prev.blocked = blocked;
        prev.dist = dist;
      } else {
        this.state.set(node.id, { x: pos.x, y: pos.y, blocked, dist, blockStart: blocked ? t : undefined });
      }
    }
    this.blockedNow = anyBlocked;
  }

  hitTest(p, k = 1) {
    const { p1, p2 } = this.getEnds();
    if (p.dist(p1) <= 14 * k || p.dist(p2) <= 14 * k) return "body";
    if (distPointToSegment(p, p1, p2) <= 9 * k) return "body";
    return null;
  }

  beginDrag() {
    return { pos: this.position.clone() };
  }

  applyDrag(handle, p, delta, state, engine) {
    this.position.set(engine.clampX(state.pos.x + delta.x), engine.clampY(state.pos.y + delta.y));
    this.resetReadings();
  }
}

/**
 * Cinta métrica: mide distancias y ángulos entre dos puntos con imantación a los objetos
 */
export class Ruler {
  constructor(options = {}) {
    this.id = options.id || generateId("ruler");
    this.type = "ruler";
    this.p1 = options.p1 ? options.p1.clone() : new Vector2D(500, 500);
    this.p2 = options.p2 ? options.p2.clone() : new Vector2D(700, 500);
    this.isDragging = false;
  }

  hitTest(p, k = 1) {
    if (p.dist(this.p1) <= 10 * k) return "p1";
    if (p.dist(this.p2) <= 10 * k) return "p2";
    if (distPointToSegment(p, this.p1, this.p2) <= 10 * k) return "body";
    return null;
  }

  beginDrag() {
    return { p1: this.p1.clone(), p2: this.p2.clone() };
  }

  applyDrag(handle, p, delta, state, engine) {
    const snap = (pt) => {
      for (const n of engine.nodes) {
        if (n.position.dist(pt) <= 12) return n.position.clone();
      }
      return pt;
    };
    if (handle === "p1") {
      this.p1.copy(snap(p));
    } else if (handle === "p2") {
      this.p2.copy(snap(p));
    } else {
      this.p1.copy(Vector2D.add(state.p1, delta));
      this.p2.copy(Vector2D.add(state.p2, delta));
    }
  }
}

/**
 * Fracción t ∈ [0,1] sobre el segmento A→B en la que cruza al segmento C→D (null si no se cruzan)
 */
function segmentIntersectionFraction(ax, ay, bx, by, cx, cy, dx, dy) {
  const rX = bx - ax, rY = by - ay;
  const sX = dx - cx, sY = dy - cy;
  const denom = rX * sY - rY * sX;
  if (Math.abs(denom) < 1e-12) return null;
  const qpX = cx - ax, qpY = cy - ay;
  const t = (qpX * sY - qpY * sX) / denom;
  const u = (qpX * rY - qpY * rX) / denom;
  if (t > 0 && t <= 1 && u >= 0 && u <= 1) return t;
  return null;
}

/* ==========================================================================
   CAMPOS UNIFORMES (REGIONES)
   ========================================================================== */

/** Región rectangular base, arrastrable por su cuerpo y redimensionable por su esquina inferior derecha */
class FieldRegion {
  constructor(prefix, type, options = {}) {
    this.id = options.id || generateId(prefix);
    this.type = type;
    this.x = options.x !== undefined ? options.x : 400;
    this.y = options.y !== undefined ? options.y : 250;
    this.width = options.width !== undefined ? options.width : 400;
    this.height = options.height !== undefined ? options.height : 260;
    this.isDragging = false;
  }

  contains(p) {
    return p.x >= this.x && p.x <= this.x + this.width && p.y >= this.y && p.y <= this.y + this.height;
  }

  hitTest(p, k = 1) {
    const cx = this.x + this.width;
    const cy = this.y + this.height;
    const t = 7 * k;
    if (Math.abs(p.x - cx) <= 10 * k && Math.abs(p.y - cy) <= 10 * k) return "resize";
    // Toda la región (no sólo su borde) sirve para seleccionarla, editarla, moverla o borrarla;
    // las cargas que estén dentro tienen prioridad porque se buscan antes que los instrumentos
    if (p.x >= this.x - t && p.x <= cx + t && p.y >= this.y - t && p.y <= cy + t) return "body";
    return null;
  }

  beginDrag() {
    return { x: this.x, y: this.y, width: this.width, height: this.height };
  }

  applyDrag(handle, p, delta, state, engine) {
    const L = engine.limits();
    if (handle === "resize") {
      this.width = Math.max(80, Math.min(L.maxX - this.x, state.width + delta.x));
      this.height = Math.max(60, Math.min(L.maxY - this.y, state.height + delta.y));
    } else {
      this.x = engine.clampX(state.x + delta.x, 0, this.width);
      this.y = engine.clampY(state.y + delta.y, 0, this.height);
    }
  }
}

/** Dirección del campo eléctrico uniforme (ejes de pantalla, y hacia abajo) */
export const FIELD_DIRECTIONS = {
  down: { x: 0, y: 1, label: "↓" },
  up: { x: 0, y: -1, label: "↑" },
  right: { x: 1, y: 0, label: "→" },
  left: { x: -1, y: 0, label: "←" }
};

/**
 * Campo eléctrico uniforme entre placas paralelas (condensador ideal, sin efectos de borde):
 * F = q·E sobre toda carga cuyo centro esté entre las placas. ΔV = E·d.
 */
export class UniformEField extends FieldRegion {
  constructor(options = {}) {
    super("efield", "efield", options);
    this.magnitude = options.magnitude !== undefined ? options.magnitude : 20; // N/C (= V/m)
    this.direction = options.direction || "down";
  }

  get dir() {
    return FIELD_DIRECTIONS[this.direction] || FIELD_DIRECTIONS.down;
  }

  /** Separación entre placas d (px) medida a lo largo del campo */
  get gapPx() {
    return this.dir.x !== 0 ? this.width : this.height;
  }
}

/**
 * Campo magnético uniforme perpendicular al plano: B > 0 saliente (⊙), B < 0 entrante (⊗).
 * Fuerza de Lorentz F = q·v × B (no realiza trabajo: sólo curva la trayectoria).
 */
export class UniformBField extends FieldRegion {
  constructor(options = {}) {
    super("bfield", "bfield", options);
    this.bz = options.bz !== undefined ? options.bz : 2.0; // T
  }
}
