/**
 * ============================================================================
 * experiments.js — Experimentos guiados del Laboratorio de Física
 * Cada experimento construye su montaje, fija los parámetros globales y expone
 * una guía teórica con comparación en vivo entre la predicción y la medición.
 * ============================================================================
 */

import { Vector2D } from "./vector.js";
import { FEATURES } from "./features.js";
import { Body, Anchor, Slider, MotorizedSlider, Spring, Rod, Rope, Pulley, PulleyRope } from "./entities.js";
import { Damper, Spring2D, LISSAJOUS_FNS, Attractor, Launcher, FluidTank, Photogate, Ruler, PointCharge, UniformEField, UniformBField, K_COULOMB } from "./lab_entities.js";
import { WaveString, RippleTank } from "./lab_waves.js";
import { potentialAt } from "./lab_physics.js";
import { ParallelPlateCapacitor, METER_RANGES, EPS0 } from "./lab_capacitor.js";

const DEG = Math.PI / 180;

/* ---------- utilidades de formato y montaje ---------- */
function fmt(v, unit = "", dec = 2) {
  if (v === null || v === undefined || typeof v !== "number" || !isFinite(v)) return "—";
  return `${v.toFixed(dec)}${unit ? " " + unit : ""}`;
}

function prepare(engine, opts = {}) {
  engine.clear();
  engine.setPixelsPerMeter(100);
  engine.setGravity(opts.g !== undefined ? opts.g : 9.81, true);
  engine.setDamping(opts.c !== undefined ? opts.c : 0);
  engine.restitution = opts.e !== undefined ? opts.e : 0.6;
  engine.floorFriction = opts.mu !== undefined ? opts.mu : 0.2;
  engine.collisionsEnabled = opts.collisions !== undefined ? opts.collisions : true;
  const rf = engine.referenceFrame;
  if (rf) {
    const floorY = engine.sheet.height - engine.sheet.padding;
    rf.setOrigin(opts.originX !== undefined ? opts.originX : 120, opts.originY !== undefined ? opts.originY : floorY);
    rf.setPotentialZeroY(opts.datumY !== undefined ? opts.datumY : floorY);
  }
}

function photogatePeriod(gate) {
  return gate ? gate.period : null;
}

/** Resolución numérica de tanθ·(2L·senθ)² = k·q₁q₂/(m·g) por bisección */
export function solveChargedPendulum(L, m, g, q1, q2) {
  const C = (K_COULOMB * q1 * 1e-6 * q2 * 1e-6) / (m * g);
  if (C <= 0) return 0;
  let lo = 1e-6;
  let hi = Math.PI / 2 - 1e-3;
  for (let i = 0; i < 80; i++) {
    const mid = 0.5 * (lo + hi);
    const f = Math.tan(mid) * Math.pow(2 * L * Math.sin(mid), 2) - C;
    if (f > 0) hi = mid;
    else lo = mid;
  }
  return 0.5 * (lo + hi);
}

/**
 * Modos normales de N masas acopladas (pequeñas oscilaciones).
 * Devuelve las frecuencias angulares ω_n (de menor a mayor) y la forma de cada modo.
 *   springs: cadena de resortes entre dos paredes;  ropes: cadena colgante de cuerdas;
 *   both: péndulos de longitud L unidos por resortes entre vecinos.
 */
export function coupledModes(coupling, N, { m, k, L, l, g }) {
  const A = Array.from({ length: N }, () => new Array(N).fill(0));
  if (coupling === "springs") {
    for (let j = 0; j < N; j++) { A[j][j] = 2 * k / m; if (j > 0) A[j][j - 1] = A[j - 1][j] = -k / m; }
  } else if (coupling === "ropes") {
    // Tensión del tramo j (contando desde arriba): sostiene a las N − j masas de debajo
    const T = (j) => (j < N ? (N - j) * m * g : 0);
    for (let j = 0; j < N; j++) {
      A[j][j] = (T(j) + T(j + 1)) / (m * l);
      if (j > 0) A[j][j - 1] = A[j - 1][j] = -T(j) / (m * l);
    }
  } else {
    for (let j = 0; j < N; j++) {
      const nb = (j > 0 ? 1 : 0) + (j < N - 1 ? 1 : 0);
      A[j][j] = g / L + nb * k / m;
      if (j > 0) A[j][j - 1] = A[j - 1][j] = -k / m;
    }
  }
  const { values, vectors } = jacobiEigenSym(A);
  const order = values.map((v, i) => i).sort((a, b) => values[a] - values[b]);
  return {
    k, L, l,
    values: order.map((i) => Math.sqrt(Math.max(0, values[i]))),
    vectors: order.map((i) => {
      const v = vectors.map((row) => row[i]);
      const s = v.find((x) => Math.abs(x) > 1e-9) < 0 ? -1 : 1; // la primera masa hacia +x
      return v.map((x) => x * s);
    })
  };
}

/** Valores y vectores propios de una matriz simétrica pequeña (método de Jacobi) */
function jacobiEigenSym(M) {
  const n = M.length;
  const a = M.map((r) => r.slice());
  const v = Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => (i === j ? 1 : 0)));
  for (let sweep = 0; sweep < 100; sweep++) {
    let off = 0;
    for (let p = 0; p < n; p++) for (let q = p + 1; q < n; q++) off += a[p][q] * a[p][q];
    if (off < 1e-20) break;
    for (let p = 0; p < n; p++) for (let q = p + 1; q < n; q++) {
      if (Math.abs(a[p][q]) < 1e-15) continue;
      const th = (a[q][q] - a[p][p]) / (2 * a[p][q]);
      const t = Math.sign(th || 1) / (Math.abs(th) + Math.sqrt(th * th + 1));
      const c = 1 / Math.sqrt(t * t + 1), s = t * c;
      for (let k = 0; k < n; k++) {
        const akp = a[k][p], akq = a[k][q];
        a[k][p] = c * akp - s * akq;
        a[k][q] = s * akp + c * akq;
      }
      for (let k = 0; k < n; k++) {
        const apk = a[p][k], aqk = a[q][k];
        a[p][k] = c * apk - s * aqk;
        a[q][k] = s * apk + c * aqk;
      }
      for (let k = 0; k < n; k++) {
        const vkp = v[k][p], vkq = v[k][q];
        v[k][p] = c * vkp - s * vkq;
        v[k][q] = s * vkp + c * vkq;
      }
    }
  }
  return { values: a.map((r, i) => r[i]), vectors: v };
}

/** Monitor invisible que registra mediciones con resolución de sub-paso */
class Monitor {
  constructor(onSubStep) {
    this.type = "monitor";
    this.hidden = true;
    this._fn = onSubStep;
    this.resetReadings();
  }
  resetReadings() {
    this.data = {};
  }
  onSubStep(engine, t) {
    this._fn(engine, t, this.data);
  }
}

/* ==========================================================================
   CATÁLOGO DE EXPERIMENTOS
   ========================================================================== */
export const EXPERIMENTS = [
  /* ---------------------------- CINEMÁTICA ---------------------------- */
  {
    id: "caida_libre",
    category: "Cinemática",
    icon: "↓",
    title: "Caída libre",
    build(engine) {
      prepare(engine);
      const ball = new Body({ position: new Vector2D(520, 160), mass: 1.0, radius: 14, label: "m₁" });
      const heavy = new Body({ position: new Vector2D(860, 160), mass: 8.0, radius: 22, label: "m₂" });
      engine.addNode(ball);
      engine.addNode(heavy);
      const gate = engine.addInstrument(new Photogate({ position: new Vector2D(520, 560), angleDeg: 0, beamLength: 90 }));
      const gate2 = engine.addInstrument(new Photogate({ position: new Vector2D(860, 560), angleDeg: 0, beamLength: 100 }));
      engine.addInstrument(new Ruler({ p1: new Vector2D(400, 160), p2: new Vector2D(400, 560) }));
      return { ball, heavy, gate, gate2, h: 4.0 };
    },
    guide: {
      objetivo: "Comprobar que, sin rozamiento del aire, todos los cuerpos caen con la misma aceleración g, sin importar su masa.",
      teoria: "Un cuerpo soltado desde el reposo sólo siente su peso P = m·g. Por la 2ª ley de Newton a = P/m = g: la masa se cancela. La posición y la velocidad crecen con el tiempo de forma cuadrática y lineal respectivamente.",
      ecuaciones: ["y(t) = y₀ − ½·g·t²", "v(t) = g·t", "t_caída = √(2h/g)", "v = √(2·g·h)"],
      pasos: [
        "Pulsa reproducir (Espacio): ambas masas (1 kg y 8 kg) llegan a la fotopuerta a la vez.",
        "La fotopuerta mide el instante de paso y la rapidez v = d/Δt_bloqueo (diámetro / tiempo de bloqueo).",
        "Cambia g en Parámetros Físicos (p. ej. Luna 1.62 m/s²) y repite.",
        "Activa Visualizar → Trayectorias: las marcas (cada 0.1 s) se separan cada vez más, señal de un movimiento acelerado."
      ],
      live(engine, ctx) {
        const g = engine.gravityVal;
        const tTheo = g > 0 ? Math.sqrt(2 * ctx.h / g) : null;
        const vTheo = Math.sqrt(2 * g * ctx.h);
        const c1 = ctx.gate.crossings[0];
        const c2 = ctx.gate2.crossings[0];
        return [
          { label: "Tiempo hasta la fotopuerta (m = 1 kg)", theo: fmt(tTheo, "s", 3), meas: fmt(c1 ? c1.t : null, "s", 3) },
          { label: "Tiempo hasta la fotopuerta (m = 8 kg)", theo: fmt(tTheo, "s", 3), meas: fmt(c2 ? c2.t : null, "s", 3) },
          { label: "Rapidez al pasar (v = √2gh)", theo: fmt(vTheo, "m/s"), meas: fmt(c1 ? c1.v : null, "m/s") },
          { label: "Rapidez por bloqueo (d/Δt)", theo: fmt(vTheo, "m/s"), meas: fmt(ctx.gate.lastGateSpeed, "m/s") }
        ];
      }
    }
  },
  {
    id: "tiro_parabolico",
    category: "Cinemática",
    icon: "⤴",
    title: "Tiro parabólico",
    build(engine) {
      prepare(engine, { e: 0.4, mu: 0.4 });
      const launcher = engine.addInstrument(new Launcher({ position: new Vector2D(140, 836), angleDeg: 45, speed: 7.0, projMass: 1.0, projRadius: 12 }));
      launcher.fire(engine);
      const rf = engine.referenceFrame;
      const muzzle = launcher.getMuzzle();
      rf.setOrigin(muzzle.x, muzzle.y);
      return { launcher };
    },
    guide: {
      objetivo: "Analizar el movimiento de un proyectil como la composición de un MRU horizontal y un MRUA vertical.",
      teoria: "Tras el disparo sólo actúa el peso. En X no hay fuerza: v_x = v₀·cosθ constante. En Y la aceleración es −g. La trayectoria es una parábola (línea discontinua = predicción ideal). Desde el mismo nivel, ángulos complementarios (30° y 60°) dan el mismo alcance y 45° da el máximo.",
      ecuaciones: ["x(t) = v₀·cosθ·t", "y(t) = v₀·senθ·t − ½g·t²", "h_máx = v₀²·sen²θ / (2g)", "R (mismo nivel) = v₀²·sen(2θ) / g"],
      pasos: [
        "Pulsa reproducir para lanzar. Activa Visualizar → Vectores para ver que v_x no cambia y a = g siempre apunta hacia abajo.",
        "Doble clic en el lanzador: cambia θ y v₀ y pulsa Disparar (también puedes arrastrar la boca del cañón).",
        "Compara el alcance y el tiempo de vuelo medidos con los teóricos al volver a la altura de la boca (en la hoja finita, también hasta el suelo: el disparo sale 0.8 m por encima).",
        "Prueba 30° y 60° con la misma v₀."
      ],
      live(engine, ctx) {
        const L = ctx.launcher;
        const g = engine.gravityVal;
        const ppm = engine.pixelsPerMeter;
        const th = L.angleDeg * DEG;
        const vx = L.speed * Math.cos(th);
        const vy = L.speed * Math.sin(th);
        const muzzle = L.getMuzzle();
        const shot = L.lastShot;
        // Vuelta a la altura de la boca: T = 2·v₀·senθ/g, R = v₀²·sen(2θ)/g (válido con o sin suelo)
        const rows = [
          { label: "Altura máxima sobre la boca", theo: fmt(g > 0 ? vy * vy / (2 * g) : null, "m"), meas: fmt(shot ? shot.maxH : null, "m") },
          { label: "Tiempo de vuelo a nivel de la boca", theo: fmt(g > 0 ? (2 * vy) / g : null, "s"), meas: fmt(shot ? shot.levelTime : null, "s") },
          { label: "Alcance a nivel de la boca", theo: fmt(g > 0 ? L.speed * L.speed * Math.sin(2 * th) / g : null, "m"), meas: fmt(shot ? shot.levelRange : null, "m") }
        ];
        // Hasta el suelo: sólo en la hoja finita (la infinita no tiene suelo)
        if (engine.hasGround()) {
          const floorY = engine.sheet.height - engine.sheet.padding;
          const H = (floorY - L.projRadius - muzzle.y) / ppm;
          const tF = g > 0 ? (vy + Math.sqrt(vy * vy + 2 * g * H)) / g : null;
          rows.push(
            { label: "Tiempo de vuelo hasta el suelo", theo: fmt(tF, "s"), meas: fmt(shot ? shot.tFlight : null, "s") },
            { label: "Alcance hasta el suelo", theo: fmt(tF !== null ? vx * tF : null, "m"), meas: fmt(shot ? shot.range : null, "m") }
          );
        }
        return rows;
      }
    }
  },

  /* ---------------------------- DINÁMICA ---------------------------- */
  {
    id: "plano_inclinado",
    category: "Dinámica",
    icon: "◺",
    title: "Plano inclinado con rozamiento",
    build(engine) {
      prepare(engine);
      const rail = new Slider({ railCenter: new Vector2D(640, 470), railLength: 700, railAngle: 30 * DEG, mass: 2.0, railFriction: 0.2, restitution: 0.3 });
      rail.s = -rail.sMax + 4;
      rail.updatePositionFromS();
      engine.addNode(rail);
      // Aceleración media durante el deslizamiento: a = Δv / Δt entre dos instantes en movimiento
      const monitor = engine.addInstrument(new Monitor((eng, t, d) => {
        if (d.done) return;
        const ppm = eng.pixelsPerMeter;
        const sliding = Math.abs(rail.sVel) > 2 && Math.abs(rail.s) < rail.sMax - 2;
        if (sliding) {
          if (!d.first) d.first = { t, v: rail.sVel / ppm };
          d.last = { t, v: rail.sVel / ppm };
          if (d.last.t - d.first.t > 0.1) d.a = (d.last.v - d.first.v) / (d.last.t - d.first.t);
        } else if (d.first) {
          d.done = true; // primer descenso completo: se congela la medición
        }
      }));
      return { rail, monitor };
    },
    guide: {
      objetivo: "Relacionar la aceleración de un bloque en un plano inclinado con el ángulo θ y el coeficiente de rozamiento μ.",
      teoria: "El peso se descompone en una componente paralela al plano m·g·senθ (impulsa el bloque) y una perpendicular m·g·cosθ que equilibra la normal N. El rozamiento cinético vale f = μ·N y se opone al movimiento. Si tanθ ≤ μ, el rozamiento estático mantiene el bloque en reposo.",
      ecuaciones: ["N = m·g·cosθ", "f = μ·N", "a = g·(senθ − μ·cosθ)", "Reposo si tanθ ≤ μ"],
      pasos: [
        "Pulsa reproducir y compara la aceleración medida con la teórica.",
        "Doble clic en el riel: cambia la inclinación θ y la fricción μ.",
        "Busca el ángulo crítico en el que el bloque empieza a deslizar: θ_c = arctan μ.",
        "Observa en Telemetría cómo la energía disipada compensa la pérdida de energía mecánica."
      ],
      live(engine, ctx) {
        const r = ctx.rail;
        const g = engine.gravityVal;
        const th = r.railAngle;
        const mu = r.railFriction;
        const aTheo = Math.sin(th) - mu * Math.cos(th) > 0 ? g * (Math.sin(th) - mu * Math.cos(th)) : 0;
        const aMeas = ctx.monitor.data.a;
        return [
          { label: "Inclinación θ / μ", theo: `${fmt(th / DEG, "°", 1)} / ${mu.toFixed(2)}`, meas: "—" },
          { label: "Aceleración a lo largo del plano (Δv/Δt)", theo: fmt(aTheo, "m/s²"), meas: aMeas !== undefined ? fmt(aMeas, "m/s²") : (Math.abs(r.sVel) < 1 ? "en reposo" : "midiendo…") },
          { label: "Normal N = m·g·cosθ", theo: fmt(r.mass * g * Math.cos(th), "N"), meas: "—" },
          { label: "Ángulo crítico θ_c = arctan μ", theo: fmt(Math.atan(mu) / DEG, "°", 1), meas: "—" }
        ];
      }
    }
  },
  {
    id: "atwood",
    category: "Dinámica",
    icon: "⊙",
    title: "Máquina de Atwood",
    build(engine) {
      prepare(engine, { datumY: 880 });
      const cx = 700, cy = 200, r = 24;
      const pulley = new Pulley({ position: new Vector2D(cx, cy), isStatic: true, radius: r, mountAngle: -Math.PI / 2 });
      const m1 = new Body({ position: new Vector2D(cx - r, cy + 300), mass: 2.0, radius: 18, label: "m₁" });
      const m2 = new Body({ position: new Vector2D(cx + r, cy + 200), mass: 3.0, radius: 18, label: "m₂" });
      const rope = new PulleyRope(m1, pulley, m2);
      engine.addNode(pulley);
      engine.addNode(m1);
      engine.addNode(m2);
      engine.addConnector(rope);
      // Aceleración y tensión medias mientras ninguna masa ha tocado el suelo ni la polea
      const monitor = engine.addInstrument(new Monitor((eng, t, d) => {
        const ppm = eng.pixelsPerMeter;
        const floorY = eng.sheet.height - eng.sheet.padding;
        const free = m2.position.y + m2.radius < floorY - 1 && m1.position.y + m1.radius < floorY - 1 && m1.position.y > pulley.position.y + pulley.radius + m1.radius + 4 && m2.position.y > pulley.position.y + pulley.radius + m2.radius + 4;
        if (!free) { d.stopped = true; return; }
        if (d.stopped) return;
        if (!d.first) d.first = { t, v: m2.velocity.y / ppm };
        d.last = { t, v: m2.velocity.y / ppm };
        d.tSum = (d.tSum || 0) + rope.tension;
        d.n = (d.n || 0) + 1;
      }));
      return { m1, m2, rope, monitor };
    },
    guide: {
      objetivo: "Medir la aceleración y la tensión en dos masas unidas por una cuerda que pasa por una polea fija ideal.",
      teoria: "La cuerda es inextensible y la polea ideal (sin masa ni rozamiento): ambas masas tienen la misma aceleración en módulo y la tensión es igual a ambos lados. Aplicando Newton a cada masa y sumando se elimina T.",
      ecuaciones: ["m₂g − T = m₂a", "T − m₁g = m₁a", "a = (m₂ − m₁)·g / (m₁ + m₂)", "T = 2·m₁·m₂·g / (m₁ + m₂)"],
      pasos: [
        "Pulsa reproducir. La masa mayor desciende con aceleración constante.",
        "Doble clic en cada masa y cambia sus valores; con m₁ = m₂ el sistema queda en equilibrio.",
        "Activa Visualizar → Fuerzas (DCL) y selecciona una masa: verás P y T.",
        "Con el DCL activo, selecciona la otra masa: la tensión T es la misma a ambos lados de la polea."
      ],
      live(engine, ctx) {
        const g = engine.gravityVal;
        const { m1, m2, rope } = ctx;
        const M = m1.mass + m2.mass;
        const aTheo = (m2.mass - m1.mass) * g / M;
        const TTheo = 2 * m1.mass * m2.mass * g / M;
        const d = ctx.monitor.data;
        const aMeas = d.first && d.last && d.last.t - d.first.t > 0.05 ? (d.last.v - d.first.v) / (d.last.t - d.first.t) : null;
        return [
          { label: "Aceleración de m₂ (↓ +), Δv/Δt", theo: fmt(aTheo, "m/s²"), meas: aMeas !== null ? fmt(aMeas, "m/s²") : "—" },
          { label: "Tensión media de la cuerda", theo: fmt(TTheo, "N"), meas: d.n ? fmt(d.tSum / d.n, "N") : fmt(rope.tension, "N") }
        ];
      }
    }
  },
  {
    id: "polea_movil",
    category: "Dinámica",
    icon: "⊚",
    title: "Polea móvil (ventaja mecánica)",
    build(engine) {
      prepare(engine);
      const cx = 640, cy = 150, R = 30, R2 = 24;
      const ceiling = new Anchor({ position: new Vector2D(cx - R, cy), hatchAngle: -Math.PI / 2 });
      const pulley = new Pulley({ position: new Vector2D(cx, cy + 260), isStatic: false, mass: 0.5, radius: R });
      const load = new Body({ position: new Vector2D(cx, cy + 400), mass: 3.5, radius: 22, label: "carga" });
      const rod = new Rod(pulley, load, { length: 140 });
      // Polea fija de reenvío: la cuerda sube desde la polea móvil y baja hasta la masa de esfuerzo
      const fixed = new Pulley({ position: new Vector2D(cx + R + R2, cy), isStatic: true, radius: R2, mountAngle: -Math.PI / 2 });
      const effort = new Body({ position: new Vector2D(cx + R + 2 * R2, cy + 330), mass: 1.5, radius: 16, label: "esfuerzo" });
      const rope = new Rope([ceiling, pulley, fixed, effort]);
      engine.addNode(ceiling);
      engine.addNode(fixed);
      engine.addNode(pulley);
      engine.addNode(load);
      engine.addNode(effort);
      engine.addConnector(rod);
      engine.addConnector(rope);
      // Mediciones mientras el esfuerzo no ha llegado a la polea fija (movimiento libre)
      const monitor = engine.addInstrument(new Monitor((eng, t, d) => {
        if (d.stopped) return;
        if (effort.position.y < fixed.position.y + fixed.radius + effort.radius + 8 || load.position.y + load.radius > eng.sheet.height - eng.sheet.padding - 2) { d.stopped = true; return; }
        const ppm = eng.pixelsPerMeter;
        if (!d.first) d.first = { t, vp: pulley.velocity.y / ppm, ve: effort.velocity.y / ppm };
        d.last = { t, vp: pulley.velocity.y / ppm, ve: effort.velocity.y / ppm };
        d.tSum = (d.tSum || 0) + rope.tension;
        d.n = (d.n || 0) + 1;
      }));
      return { pulley, load, effort, rope, monitor };
    },
    guide: {
      objetivo: "Comprobar que una polea móvil reparte la carga entre dos tramos de cuerda (ventaja mecánica 2:1).",
      teoria: "La carga M (polea + objeto) cuelga de dos tramos de la misma cuerda, cada uno con tensión T: 2T = M·g en equilibrio. Por la ligadura de la cuerda, si la carga baja una distancia d, el extremo libre sube 2d, por lo que a_esfuerzo = −2·a_carga. La energía se conserva: lo que se gana en fuerza se pierde en recorrido.",
      ecuaciones: ["Equilibrio: m_esfuerzo = M/2", "a_carga = (M − 2m)·g / (M + 4m)", "T = m·(g + 2·a_carga)", "a_esfuerzo = −2·a_carga"],
      pasos: [
        "Pulsa reproducir: con m = 1.5 kg y M = 4.0 kg la carga baja y el esfuerzo sube.",
        "Ajusta la masa del esfuerzo a 2.0 kg (M/2): el sistema queda en equilibrio.",
        "Compara las aceleraciones: el esfuerzo se mueve el doble que la carga."
      ],
      live(engine, ctx) {
        const g = engine.gravityVal;
        const ppm = engine.pixelsPerMeter;
        const M = ctx.pulley.mass + ctx.load.mass;
        const m = ctx.effort.mass;
        const aP = (M - 2 * m) * g / (M + 4 * m);
        const d = ctx.monitor.data;
        const dt = d.first && d.last ? d.last.t - d.first.t : 0;
        const ok = dt > 0.05;
        void ppm;
        return [
          { label: "Masa de equilibrio M/2", theo: fmt(M / 2, "kg"), meas: fmt(m, "kg"), info: true },
          { label: "Aceleración de la carga (↓ +), Δv/Δt", theo: fmt(aP, "m/s²"), meas: ok ? fmt((d.last.vp - d.first.vp) / dt, "m/s²") : "—" },
          { label: "Aceleración del esfuerzo (↓ +), Δv/Δt", theo: fmt(-2 * aP, "m/s²"), meas: ok ? fmt((d.last.ve - d.first.ve) / dt, "m/s²") : "—" },
          { label: "Tensión media de la cuerda", theo: fmt(m * (g + 2 * aP), "N"), meas: d.n ? fmt(d.tSum / d.n, "N") : "—" }
        ];
      }
    }
  },

  /* ---------------------------- OSCILACIONES ---------------------------- */
  {
    id: "pendulo_simple",
    category: "Oscilaciones",
    icon: "◡",
    title: "Péndulo simple",
    build(engine) {
      const px = 700, py = 150, L = 250, th0 = 20 * DEG;
      prepare(engine, { originX: px, originY: py + L, datumY: py + L });
      const anchor = new Anchor({ position: new Vector2D(px, py) });
      const bob = new Body({ position: new Vector2D(px + L * Math.sin(th0), py + L * Math.cos(th0)), mass: 2.0, radius: 16 });
      const rope = new Rope(anchor, bob, { length: L });
      engine.addNode(anchor);
      engine.addNode(bob);
      engine.addConnector(rope);
      const gate = engine.addInstrument(new Photogate({ position: new Vector2D(px, py + L), angleDeg: 90, beamLength: 70 }));
      // Tensión de la cuerda registrada al pasar por el punto más bajo
      const monitor = engine.addInstrument(new Monitor((eng, t, d) => {
        const dx = bob.position.x - anchor.position.x;
        if (d.lastDx !== undefined && Math.sign(dx) !== Math.sign(d.lastDx) && rope.isTaut) d.tBottom = rope.tension;
        d.lastDx = dx;
      }));
      return { anchor, bob, rope, gate, th0, monitor };
    },
    guide: {
      objetivo: "Medir el periodo de un péndulo y verificar que depende de la longitud y de g, pero no de la masa.",
      teoria: "Para oscilaciones pequeñas la fuerza restauradora −m·g·senθ ≈ −m·g·θ es proporcional al desplazamiento: el movimiento es armónico simple. Para amplitudes mayores el periodo crece ligeramente. La energía mecánica se conserva: E_p máxima en los extremos y E_k máxima en el punto más bajo.",
      ecuaciones: ["T₀ = 2π·√(L/g)", "T ≈ T₀·(1 + θ₀²/16 + 11θ₀⁴/3072)", "v_máx = √(2gL(1 − cosθ₀))", "T_cuerda(abajo) = m·g·(3 − 2cosθ₀)"],
      pasos: [
        "Pulsa reproducir. La fotopuerta mide el tiempo entre pasos; el periodo es cada 2 pasos.",
        "Cambia la masa (doble clic en la masa): el periodo no cambia.",
        "Cambia la longitud de la cuerda: T crece como √L.",
        "Arrastra la masa a 60° y compara T con la fórmula de amplitud grande."
      ],
      live(engine, ctx) {
        const g = engine.gravityVal;
        const ppm = engine.pixelsPerMeter;
        const L = ctx.rope.length / ppm;
        const dx = ctx.bob.position.x - ctx.anchor.position.x;
        const dy = ctx.bob.position.y - ctx.anchor.position.y;
        const T0 = g > 0 ? 2 * Math.PI * Math.sqrt(L / g) : null;
        const th = ctx.th0;
        const Tc = T0 !== null ? T0 * (1 + th * th / 16 + 11 * Math.pow(th, 4) / 3072) : null;
        void dx; void dy;
        return [
          { label: "Longitud L / amplitud θ₀", theo: `${fmt(L, "m")} / ${fmt(th / DEG, "°", 0)}`, meas: "—" },
          { label: "Periodo (aprox. pequeñas oscilaciones)", theo: fmt(T0, "s", 3), meas: fmt(photogatePeriod(ctx.gate), "s", 3), info: true },
          { label: "Periodo (corrección de amplitud)", theo: fmt(Tc, "s", 3), meas: fmt(photogatePeriod(ctx.gate), "s", 3) },
          { label: "Rapidez en el punto más bajo", theo: fmt(Math.sqrt(2 * g * L * (1 - Math.cos(th))), "m/s"), meas: fmt(ctx.gate.lastCenterSpeed, "m/s") },
          { label: "Tensión en el punto más bajo", theo: fmt(ctx.bob.mass * g * (3 - 2 * Math.cos(th)), "N"), meas: fmt(ctx.monitor.data.tBottom, "N") }
        ];
      }
    }
  },
  {
    id: "masa_resorte",
    category: "Oscilaciones",
    icon: "∼",
    title: "Oscilador masa-resorte (MAS)",
    build(engine) {
      const ax = 700, ay = 140, L0 = 150, k = 40, m = 2.0;
      const eq = ay + L0 + (m * 9.81 / k) * 100;
      prepare(engine, { originX: ax, originY: eq, datumY: eq });
      const anchor = new Anchor({ position: new Vector2D(ax, ay) });
      const mass = new Body({ position: new Vector2D(ax, eq + 60), mass: m, radius: 18 });
      const spring = new Spring(anchor, mass, { stiffness: k, restLength: L0 });
      engine.addNode(anchor);
      engine.addNode(mass);
      engine.addConnector(spring);
      const gate = engine.addInstrument(new Photogate({ position: new Vector2D(ax, eq), angleDeg: 0, beamLength: 80 }));
      return { anchor, mass, spring, gate };
    },
    guide: {
      objetivo: "Estudiar el movimiento armónico simple y verificar que el periodo depende sólo de m y k.",
      teoria: "Ley de Hooke: F = −k·Δx. En vertical, el peso sólo desplaza la posición de equilibrio (Δ = m·g/k); alrededor de ella la fuerza neta es −k·y y el movimiento es armónico con ω = √(k/m). La energía se intercambia entre cinética, elástica y gravitatoria.",
      ecuaciones: ["F = −k·Δx", "Δ_eq = m·g / k", "ω = √(k/m),  T = 2π·√(m/k)", "y(t) = A·cos(ωt)"],
      pasos: [
        "Pulsa reproducir. La fotopuerta está en la posición de equilibrio (origen Y = 0).",
        "Doble clic en el resorte: cambia k. Doble clic en la masa: cambia m.",
        "Activa Visualizar → Vectores: v es máxima al pasar por el equilibrio y a es máxima en los extremos (a = −ω²·y).",
        "Cambia g: el periodo no cambia, sólo la posición de equilibrio."
      ],
      live(engine, ctx) {
        const k = ctx.spring.stiffness;
        const m = ctx.mass.mass;
        const g = engine.gravityVal;
        return [
          { label: "Elongación de equilibrio m·g/k", theo: fmt(m * g / k, "m"), meas: "—" },
          { label: "Frecuencia angular ω", theo: fmt(Math.sqrt(k / m), "rad/s"), meas: "—" },
          { label: "Periodo T = 2π√(m/k)", theo: fmt(2 * Math.PI * Math.sqrt(m / k), "s", 3), meas: fmt(photogatePeriod(ctx.gate), "s", 3) },
          { label: "Fuerza del resorte ahora", theo: "—", meas: fmt(Math.abs(ctx.spring.currentForce || 0), "N") }
        ];
      }
    }
  },
  {
    id: "amortiguado",
    category: "Oscilaciones",
    icon: "⫴",
    title: "Oscilador amortiguado",
    build(engine) {
      const ax = 700, ay = 140, L0 = 150, k = 40, m = 2.0;
      const eq = ay + L0 + (m * 9.81 / k) * 100;
      prepare(engine, { originX: ax, originY: eq, datumY: eq });
      const anchor = new Anchor({ position: new Vector2D(ax, ay) });
      const mass = new Body({ position: new Vector2D(ax, eq + 80), mass: m, radius: 18 });
      const spring = new Spring(anchor, mass, { stiffness: k, restLength: L0 });
      const damper = new Damper(anchor, mass, { coefficient: 2.0 });
      engine.addNode(anchor);
      engine.addNode(mass);
      engine.addConnector(spring);
      engine.addConnector(damper);
      const gate = engine.addInstrument(new Photogate({ position: new Vector2D(ax, eq), angleDeg: 0, beamLength: 80 }));
      return { anchor, mass, spring, damper, gate };
    },
    guide: {
      objetivo: "Observar cómo un amortiguador viscoso (F = −c·v) reduce la amplitud y distinguir los regímenes de amortiguamiento.",
      teoria: "La ecuación m·ÿ + c·ẏ + k·y = 0 tiene solución y = A·e^(−γt)·cos(ω_d t) con γ = c/2m. Si γ < ω₀ (subamortiguado) oscila con un periodo algo mayor; si γ = ω₀ (crítico) vuelve al equilibrio lo más rápido posible sin oscilar; si γ > ω₀ (sobreamortiguado) regresa lentamente.",
      ecuaciones: ["γ = c / (2m),  ω₀ = √(k/m)", "ω_d = √(ω₀² − γ²)", "c_crítico = 2·√(k·m)", "Amplitud ∝ e^(−γt)"],
      pasos: [
        "Pulsa reproducir y observa cómo decae la amplitud de oscilación en cada vaivén.",
        "Doble clic en el amortiguador: prueba c = c_crítico y c = 3·c_crítico.",
        "En Telemetría, la energía disipada crece mientras la mecánica disminuye: su suma se conserva."
      ],
      live(engine, ctx) {
        const k = ctx.spring.stiffness;
        const m = ctx.mass.mass;
        const c = ctx.damper.coefficient;
        const w0 = Math.sqrt(k / m);
        const gam = c / (2 * m);
        const cc = 2 * Math.sqrt(k * m);
        const regime = gam < w0 - 1e-6 ? "Subamortiguado" : (Math.abs(gam - w0) < 1e-6 ? "Crítico" : "Sobreamortiguado");
        const wd = gam < w0 ? Math.sqrt(w0 * w0 - gam * gam) : null;
        return [
          { label: "Régimen (γ vs ω₀)", theo: `${regime} (${gam.toFixed(2)} vs ${w0.toFixed(2)})`, meas: "—" },
          { label: "Coeficiente crítico c_c", theo: fmt(cc, "N·s/m"), meas: fmt(c, "N·s/m"), info: true },
          { label: "Periodo amortiguado T_d = 2π/ω_d", theo: fmt(wd ? 2 * Math.PI / wd : null, "s", 3), meas: fmt(photogatePeriod(ctx.gate), "s", 3) },
          { label: "Energía disipada acumulada", theo: "—", meas: fmt(engine.dissipatedEnergy, "J") }
        ];
      }
    }
  },
  {
    id: "pendulo_doble",
    category: "Oscilaciones",
    icon: "∞",
    title: "Péndulo doble (caos)",
    build(engine) {
      const px = 700, py = 260;
      prepare(engine, { originX: px, originY: py, datumY: py + 320 });
      const anchor = new Anchor({ position: new Vector2D(px, py) });
      const a1 = 120 * DEG, a2 = 150 * DEG, L1 = 150, L2 = 150;
      const b1 = new Body({ position: new Vector2D(px + L1 * Math.sin(a1), py + L1 * Math.cos(a1)), mass: 2.0, radius: 15 });
      const b2 = new Body({ position: new Vector2D(b1.position.x + L2 * Math.sin(a2), b1.position.y + L2 * Math.cos(a2)), mass: 2.0, radius: 15, showTrail: true });
      engine.addNode(anchor);
      engine.addNode(b1);
      engine.addNode(b2);
      engine.addConnector(new Rod(anchor, b1, { length: L1 }));
      engine.addConnector(new Rod(b1, b2, { length: L2 }));
      return { b1, b2 };
    },
    guide: {
      objetivo: "Observar un sistema determinista cuyo movimiento es caótico: pequeñas diferencias iniciales producen trayectorias muy distintas.",
      teoria: "El péndulo doble tiene dos grados de libertad acoplados no linealmente. Aunque sus ecuaciones son exactas y la energía se conserva, a ángulos grandes su evolución es extremadamente sensible a las condiciones iniciales (caos determinista). A ángulos pequeños, en cambio, oscila en combinaciones de dos modos normales.",
      ecuaciones: ["E = E_k + E_p = constante", "Sin fricción: E_mecánica se conserva", "Sensibilidad: δ(t) ~ δ₀·e^(λt)"],
      pasos: [
        "Pulsa reproducir y observa la trayectoria de la segunda masa (rastro).",
        "Reinicia (↺), mueve la masa inferior apenas 1–2 px y vuelve a ejecutar: compara.",
        "Verifica en Telemetría que la energía mecánica total permanece constante."
      ],
      live(engine) {
        const tel = engine.calculateTelemetry();
        return [
          { label: "Energía mecánica total", theo: "constante", meas: fmt(tel.totalEnergy, "J") },
          { label: "Energía cinética", theo: "—", meas: fmt(tel.kineticEnergy, "J") }
        ];
      }
    }
  },

  {
    id: "masas_acopladas",
    category: "Oscilaciones",
    icon: "⋯",
    title: "Masas acopladas y modos normales",
    paramsTitle: "Masas acopladas", // título corto de su ventana de parámetros
    // Parámetros propios (en su ventana «Masas acopladas»): cambiar uno vuelve a montar el experimento
    params: [
      { key: "coupling", label: "Acoplamiento", type: "choice", value: "springs", options: [["springs", "Resortes"], ["ropes", "Cuerdas"], ["both", "Cuerdas y resortes"]] },
      // Orientación de la cadena de resortes («auto» = horizontal, la de siempre): sólo con FEATURES.coupledOrientation
      // Con cuerdas: «auto» = colgante (vertical), «h» = cuerda horizontal tensa con cuentas
      ...(FEATURES.coupledOrientation ? [{
        key: "orient", label: "Orientación", type: "choice", value: "auto", visible: (p) => p.coupling !== "both",
        options: (p) => (p.coupling === "ropes" ? [["auto", "Vertical"], ["h", "Horizontal"]] : [["auto", "Horizontal"], ["v", "Vertical"]])
      }] : []),
      { key: "n", label: "Número de masas", type: "count", value: 3, min: 2, max: 8 },
      { key: "start", label: "Condición inicial", type: "choice", value: 1, options: (p) => Array.from({ length: p.n }, (_, i) => [i + 1, `Modo ${i + 1}`]).concat([[0, "Sólo m₁"]]) }
    ],
    /** Parámetros de un montaje guardado (archivo, enlace o deshacer): se deducen de sus objetos */
    paramsFromData(data) {
      const nodes = data.nodes || [], cons = data.connectors || [];
      const n = nodes.filter((x) => x.type === "body").length;
      const taut = cons.some((c) => c.type === "spring" && c.taut);
      const hasS = cons.some((c) => c.type === "spring" && !c.taut), hasR = taut || cons.some((c) => c.type === "rope");
      const coupling = hasS && hasR ? "both" : (hasR ? "ropes" : "springs");
      let orient = "auto";
      if (FEATURES.coupledOrientation) {
        if (coupling === "springs" && cons.some((c) => c.type === "spring" && c.lockX)) orient = "v";
        if (coupling === "ropes" && taut) orient = "h";
      }
      return { n: Math.max(2, Math.min(8, n || 3)), coupling, orient };
    },
    build(engine, params = {}) {
      const P = { coupling: "springs", orient: "auto", n: 3, start: 1, ...params };
      if (!FEATURES.coupledOrientation || P.coupling === "both") P.orient = "auto";
      if (P.coupling === "springs" && P.orient !== "v") P.orient = "auto";
      if (P.coupling === "ropes" && P.orient !== "h") P.orient = "auto";
      const N = Math.max(2, Math.min(8, Math.round(P.n) || 3));
      const vertSprings = P.coupling === "springs" && P.orient === "v";
      const tautRope = P.coupling === "ropes" && P.orient === "h";
      const start = Math.max(0, Math.min(N, Math.round(P.start) || 0));
      const m = 1.0;
      const ppm = 100;
      const g = 9.81;
      const bodies = [], anchors = [], links = [];
      const sub = (j) => "m" + String(j + 1).replace(/\d/g, (d) => "₀₁₂₃₄₅₆₇₈₉"[d]);
      // Posición de equilibrio de cada masa y dirección en la que se cronometra (la de su movimiento)
      const eqPos = [];
      let dir = [1, 0];
      let modes, shape, probe;
      // Forma inicial (1D): un modo normal puro o sólo la primera masa desplazada
      const shape1D = (mv) => (start > 0 ? mv.vectors[start - 1].slice() : Array.from({ length: N }, (_, j) => (j === 0 ? 1 : 0)));
      const pickProbe = (sh) => sh.reduce((best, v, j) => (Math.abs(v) > Math.abs(sh[best]) ? j : best), 0);

      // Cuerda tensa: tramos de longitud a con tensión T; transversalmente cada tramo empuja como un resorte
      // de constante T/a (misma matriz que la cadena de resortes). T se elige para que la flecha por el peso
      // no pase de unos 0.15 m (para que se vea la forma del modo): T/a = m·g·(N+1)²/(8·0.15)
      const tautA = Math.min(140, 1100 / (N + 1));
      const tautK = Math.round((m * g * (N + 1) * (N + 1)) / (8 * 0.15));
      modes = tautRope
        ? coupledModes("springs", N, { m, k: tautK, L: 1.5, l: tautA / ppm, g })
        : coupledModes(P.coupling, N, { m, k: P.coupling === "both" ? 4 : (vertSprings ? 100 : 20), L: 1.5, l: Math.min(1.5, 7.2 / N), g });
      if (tautRope) modes.T = tautK * (tautA / ppm);
      shape = shape1D(modes);
      probe = pickProbe(shape);
      const peak = Math.max(...shape.map(Math.abs)) || 1;
      if (vertSprings) {
        // Cadena vertical entre techo y suelo. Los resortes tienen el eje X bloqueado (guía punteada): las masas
        // sólo suben y bajan. La gravedad sólo desplaza el equilibrio (y_J = m·g·J(N+1−J)/2k): ω_n no cambia
        const a = Math.min(140, 780 / (N + 1)), top = 60, cx = 700;
        const k = modes.k;
        prepare(engine, { collisions: false, originX: cx, originY: top, datumY: top + a * (N + 1) });
        const amp = 0.18 * a;
        const ceil = new Anchor({ position: new Vector2D(cx, top) });
        const floor = new Anchor({ position: new Vector2D(cx, top + a * (N + 1)), hatchAngle: Math.PI / 2 });
        anchors.push(ceil, floor);
        for (let j = 0; j < N; j++) {
          const J = j + 1;
          const yEq = top + a * J + (ppm * m * g * J * (N + 1 - J)) / (2 * k);
          eqPos.push([cx, yEq]);
          bodies.push(new Body({ position: new Vector2D(cx, yEq + (amp * shape[j]) / peak), mass: m, radius: 14, label: sub(j) }));
        }
        const chain = [ceil, ...bodies, floor];
        for (let j = 0; j < chain.length - 1; j++) links.push(new Spring(chain[j], chain[j + 1], { stiffness: k, restLength: a, lockX: true, lockedXVal: cx }));
        dir = [0, 1];
      } else if (P.coupling === "springs") {
        // Cadena horizontal entre dos paredes. Los resortes tienen el eje Y bloqueado (guía punteada): las masas
        // sólo se mueven a lo largo del eje, así que la gravedad (si se cambia) no descoloca el montaje
        const a = Math.min(140, 1100 / (N + 1)), y0 = 420, x0 = 700 - (a * (N + 1)) / 2;
        prepare(engine, { collisions: false, originX: 700, originY: y0, datumY: y0 });
        const amp = 0.28 * a;
        const left = new Anchor({ position: new Vector2D(x0, y0), hatchAngle: Math.PI });
        const right = new Anchor({ position: new Vector2D(x0 + a * (N + 1), y0), hatchAngle: 0 });
        anchors.push(left, right);
        for (let j = 0; j < N; j++) {
          eqPos.push([x0 + a * (j + 1), y0]);
          bodies.push(new Body({ position: new Vector2D(eqPos[j][0] + (amp * shape[j]) / peak, y0), mass: m, radius: 14, label: sub(j) }));
        }
        const chain = [left, ...bodies, right];
        for (let j = 0; j < chain.length - 1; j++) links.push(new Spring(chain[j], chain[j + 1], { stiffness: modes.k, restLength: a, lockY: true, lockedYVal: y0 }));
      } else if (tautRope) {
        // Cuerda horizontal tensa entre dos paredes con N cuentas: oscilaciones transversales (arriba y abajo).
        // Cada tramo es elástico con longitud natural 0 (fuerza −k·Δr): la tensión es T = k·a y el movimiento
        // transversal es exactamente lineal; en x cada cuenta queda en su sitio. El peso sólo baja el equilibrio
        // (flecha y_J = m·g·J(N+1−J)/2k): ω_n no cambia
        const a = tautA, y0 = 400, x0 = 700 - (a * (N + 1)) / 2;
        const k = modes.k;
        prepare(engine, { collisions: false, originX: 700, originY: y0, datumY: y0 });
        const amp = 0.3 * a;
        const left = new Anchor({ position: new Vector2D(x0, y0), hatchAngle: Math.PI });
        const right = new Anchor({ position: new Vector2D(x0 + a * (N + 1), y0), hatchAngle: 0 });
        anchors.push(left, right);
        for (let j = 0; j < N; j++) {
          const J = j + 1;
          const yEq = y0 + (ppm * m * g * J * (N + 1 - J)) / (2 * k);
          eqPos.push([x0 + a * J, yEq]);
          // El rastro de cada cuenta marca su vaivén: juntos dibujan la forma del modo
          bodies.push(new Body({ position: new Vector2D(x0 + a * J, yEq - (amp * shape[j]) / peak), mass: m, radius: 12, label: sub(j), showTrail: true }));
        }
        const chain = [left, ...bodies, right];
        for (let j = 0; j < chain.length - 1; j++) links.push(new Spring(chain[j], chain[j + 1], { stiffness: k, restLength: 0, taut: true }));
        dir = [0, -1];
      } else if (P.coupling === "ropes") {
        // Cadena colgante: cada masa cuelga de la anterior con una cuerda de longitud l
        const l = modes.l * ppm, top = 70, cx = 700;
        prepare(engine, { collisions: false, originX: cx, originY: top, datumY: top + l * N });
        // Amplitud lo más grande posible sin salir de las oscilaciones pequeñas: el ángulo máximo entre tramos
        // vecinos baja con la frecuencia del modo (θ ≈ 0.2/√(ω²l/g), hasta 0.3 rad ≈ 17°; error del periodo ≤ 2 %). En los modos altos
        // las masas vecinas van en contra y la cuerda casi se afloja: con más amplitud el periodo deja de ser el lineal
        const maxStep = Math.max(...shape.map((v, j) => Math.abs(v - (j ? shape[j - 1] : 0))));
        const w = start > 0 ? modes.values[start - 1] : 0;
        const theta = P.ropeAngle || (start > 0 ? Math.min(0.3, 0.2 / Math.sqrt((w * w * modes.l) / g)) : 0.08);
        const amp = (theta * l * peak) / maxStep;
        const support = new Anchor({ position: new Vector2D(cx, top) });
        anchors.push(support);
        let prev = support;
        for (let j = 0; j < N; j++) {
          const x = cx + (amp * shape[j]) / peak;
          const dx = x - prev.position.x;
          const y = prev.position.y + Math.sqrt(Math.max(0, l * l - dx * dx));
          eqPos.push([cx, 0]);
          // El rastro de cada masa dibuja su vaivén: juntos muestran la forma del modo
          const b = new Body({ position: new Vector2D(x, y), mass: m, radius: 12, label: sub(j), showTrail: true });
          bodies.push(b);
          links.push(new Rope(prev, b, { length: l }));
          prev = b;
        }
      } else {
        // Péndulos acoplados: cada masa cuelga de su cuerda y un resorte la une con la vecina
        const L = modes.L * ppm, d = Math.min(150, 1100 / N), top = 170, x0 = 700 - (d * (N - 1)) / 2;
        prepare(engine, { collisions: false, originX: 700, originY: top + L, datumY: top + L });
        const amp = 0.22 * ppm;
        for (let j = 0; j < N; j++) {
          const ax = x0 + d * j;
          eqPos.push([ax, 0]);
          const an = new Anchor({ position: new Vector2D(ax, top) });
          const x = ax + (amp * shape[j]) / peak;
          const b = new Body({ position: new Vector2D(x, top + Math.sqrt(L * L - (x - ax) * (x - ax))), mass: m, radius: 14, label: sub(j) });
          anchors.push(an);
          bodies.push(b);
          links.push(new Rope(an, b, { length: L }));
        }
        for (let j = 0; j < N - 1; j++) links.push(new Spring(bodies[j], bodies[j + 1], { stiffness: modes.k, restLength: d }));
      }
      anchors.forEach((x) => engine.addNode(x));
      bodies.forEach((x) => engine.addNode(x));
      links.forEach((x) => engine.addConnector(x));
      // Se cronometra la masa que más se mueve, a lo largo de la dirección de su movimiento
      const monitor = engine.addInstrument(new Monitor((eng, t, dd) => {
        const b = bodies[probe], e0 = eqPos[probe];
        const u = ((b.position.x - e0[0]) * dir[0] + (b.position.y - e0[1]) * dir[1]) / eng.pixelsPerMeter;
        if (dd.prevU !== undefined && dd.prevU < 0 && u >= 0) {
          const tc = dd.prevT + (t - dd.prevT) * (-dd.prevU / (u - dd.prevU));
          if (dd.first === undefined) dd.first = tc;
          dd.last = tc;
          dd.count = (dd.count || 0) + 1;
        }
        dd.prevU = u;
        dd.prevT = t;
      }));
      return { bodies, links, modes, start, probe, coupling: P.coupling, orient: P.orient, monitor, eqPos, dir };
    },
    guide: {
      objetivo: "Estudiar los modos normales de un sistema de varias masas acopladas: cada modo oscila con una sola frecuencia y cualquier movimiento es una suma de modos.",
      teoria: "Con N masas acopladas hay N modos normales. En un modo todas las masas oscilan con la misma frecuencia ω_n y mantienen sus proporciones (la forma del modo). Resortes: cadena entre dos paredes, con las masas guiadas a lo largo del eje, ω_n = 2·√(k/m)·sen(nπ / 2(N+1)). Cuerdas: cadena colgante; la tensión crece hacia arriba y las frecuencias salen de diagonalizar el sistema. Cuerda horizontal: N cuentas en una cuerda tensa (tensión T, tramos de longitud a) que oscilan arriba y abajo; ω_n = 2·√(T/(m·a))·sen(nπ / 2(N+1)), como una cuerda de guitarra con cuentas. Cuerdas y resortes: péndulos de longitud L unidos por resortes; el modo 1 (todos en fase) no estira los resortes y oscila con ω₁ = √(g/L), y ω_n² = g/L + (4k/m)·sen²((n−1)π / 2N). Si se desplaza sólo la primera masa se excitan todos los modos a la vez y la energía pasa de una masa a otra.",
      ecuaciones: ["Resortes: ω_n = 2√(k/m)·sen(nπ / 2(N+1))", "Cuerda horizontal tensa: ω_n = 2√(T/(m·a))·sen(nπ / 2(N+1))", "Péndulos acoplados: ω_n² = g/L + (4k/m)·sen²((n−1)π / 2N)", "T_n = 2π / ω_n", "x_j(t) = Σ A_n·u_jn·cos(ω_n t + φ_n)"],
      pasos: [
        "En la ventana «Masas acopladas» elige el acoplamiento (resortes, cuerdas o ambos), la orientación de los resortes y el número de masas.",
        "Con «Modo 1», «Modo 2»… las masas arrancan con la forma de ese modo: pulsa reproducir y compara el periodo medido con T_n.",
        "Elige «Sólo m₁»: se mezclan todos los modos y la energía viaja de una masa a otra (con dos péndulos acoplados se ven pulsaciones).",
        "En la cadena de cuerdas el rastro de cada masa marca su vaivén: juntos dibujan la forma del modo (en los modos altos la amplitud es menor para que la cuerda no se afloje).",
        "Grafica la posición de varias masas para ver cómo se reparte el movimiento.",
        // Orientaciones (FEATURES.coupledOrientation)
        ...(FEATURES.coupledOrientation ? [
          "Orientación: con resortes en vertical (entre techo y suelo) la gravedad sólo baja el equilibrio de cada masa; las frecuencias son las mismas fórmulas.",
          "Con cuerdas en horizontal la cuerda está tensa entre dos paredes y las cuentas suben y bajan: los modos son los de una cuerda de guitarra con N cuentas, ω_n = 2·√(T/(m·a))·sen(nπ / 2(N+1))."
        ] : [])
      ],
      live(engine, ctx) {
        const d = ctx.monitor.data;
        const Tm = d.count > 1 ? (d.last - d.first) / (d.count - 1) : null;
        const rows = ctx.modes.values.map((w, i) => ({
          label: `Modo ${i + 1}: periodo T (y ω)`,
          theo: `${fmt(2 * Math.PI / w, "s", 3)} (ω = ${w.toFixed(3)} rad/s)`,
          meas: ctx.start === i + 1 && Tm ? fmt(Tm, "s", 3) : "—",
          info: ctx.start !== i + 1
        }));
        const tel = engine.calculateTelemetry();
        rows.push({ label: `Periodo medido (${ctx.bodies[ctx.probe].label})`, theo: "—", meas: fmt(Tm, "s", 3) });
        rows.push({ label: "Energía mecánica total", theo: "constante", meas: fmt(tel.totalEnergy, "J") });
        return rows;
      }
    }
  },

  {
    id: "lissajous",
    category: "Oscilaciones",
    icon: "∾",
    title: "Figuras de Lissajous (oscilador 2D)",
    build(engine) {
      // x(t) = A·sen(ω_x t + δ), y(t) = B·sen(ω_y t)
      const cx = 700, cy = 440, m = 1.0, A = 1.2, B = 1.2, wx = 2, wy = 3, delta = Math.PI / 4;
      prepare(engine, { g: 0, c: 0, e: 1.0, mu: 0, collisions: false, originX: cx, originY: cy, datumY: cy });
      const center = new Anchor({ position: new Vector2D(cx, cy) });
      // t = 0: x = A·sen δ, v_x = A·ω_x·cos δ; y = 0, v_y = B·ω_y
      const vx0 = A * wx * Math.cos(delta), vy0 = B * wy;
      const ball = new Body({
        position: new Vector2D(cx + A * Math.sin(delta) * 100, cy),
        mass: m, radius: 14, label: "m", showTrail: true,
        v0Speed: Math.hypot(vx0, vy0), v0Angle: Math.atan2(vy0, vx0) * 180 / Math.PI
      });
      const spring = new Spring2D(center, ball, { kx: m * wx * wx, ky: m * wy * wy, frame: 160, fnX: "sin", fnY: "sin" });
      spring.ampX = A; spring.ampY = B; spring.phase = delta;
      engine.addNode(center);
      engine.addNode(ball);
      engine.addConnector(spring);
      engine.applyInitialVelocities();
      // Periodos (pasos por el equilibrio en sentido positivo, interpolados), amplitudes y desfase medidos
      const monitor = engine.addInstrument(new Monitor((eng, t, d) => {
        const ppm = eng.pixelsPerMeter;
        const x = (ball.position.x - center.position.x) / ppm;
        const y = -(ball.position.y - center.position.y) / ppm;
        d.ax = Math.max(d.ax || 0, Math.abs(x));
        d.ay = Math.max(d.ay || 0, Math.abs(y));
        const cross = (key, v) => {
          const prev = d[key + "Prev"];
          const tp = d.tPrev;
          if (prev !== undefined && prev < 0 && v >= 0 && t > tp) {
            const tc = tp + (t - tp) * (-prev / (v - prev));
            const list = d[key] || (d[key] = []);
            list.push(tc);
            if (list.length > 6) list.shift();
            if (d[key + "First"] === undefined) d[key + "First"] = tc;
          }
          d[key + "Prev"] = v;
        };
        cross("tx", x);
        cross("ty", y);
        d.tPrev = t;
      }));
      return { center, ball, spring, monitor };
    },
    guide: {
      objetivo: "Generar figuras de Lissajous x(t) = A·f(ω_x t + δ), y(t) = B·g(ω_y t) eligiendo seno o coseno en cada eje y controlando las frecuencias ω_x y ω_y, el desfase δ y las amplitudes A y B.",
      teoria: "La masa está unida a dos pares de resortes perpendiculares cuyos extremos se deslizan sobre las guías del marco: los horizontales sólo empujan en x y los verticales sólo en y, así que cada eje es un oscilador armónico independiente con ω = √(k/m). Su movimiento sólo puede ser una función armónica: seno o coseno, que son el mismo movimiento desfasado un cuarto de vuelta (cos u = sen(u + π/2)); por eso elegir coseno en x equivale a sumar π/2 al desfase. Frecuencias: la relación ω_x/ω_y determina la forma y el número de lóbulos; si es racional (p/q) la figura se cierra y se repite, y si es irracional nunca se cierra y va llenando el rectángulo. La figura toca p veces cada borde lateral y q veces el superior y el inferior (ω_x : ω_y = p : q). Desfase δ (entre 0 y 2π): controla la orientación y el aparente giro de la curva; con 1:1 y seno en ambos ejes, δ = 0 da una recta, δ = π/2 una elipse con los ejes alineados (circunferencia si A = B) y valores intermedios elipses inclinadas. Con algunos desfases la curva se recorre de ida y vuelta y queda abierta (por ejemplo 2:3 con δ = π/2). Amplitudes: A y B fijan el ancho y el alto; basta su proporción B/A para cambiar la forma. La energía ½k_x·x² + ½k_y·y² + ½m·v² se conserva.",
      ecuaciones: ["x(t) = A·f(ω_x t + δ),  f ∈ {sen, cos}", "y(t) = B·g(ω_y t),  g ∈ {sen, cos}", "cos u = sen(u + π/2)", "ω_x/ω_y = p/q racional ⇒ figura cerrada", "ω = √(k/m)  ⇒  k = m·ω²"],
      pasos: [
        "Pulsa reproducir: con seno en ambos ejes, ω_x : ω_y = 2 : 3 y δ = π/4 se dibuja una figura cerrada que toca 2 veces cada lado y 3 veces arriba y abajo.",
        "Doble clic en el marco: elige seno o coseno en cada eje y mueve ω_x, ω_y, δ, A o B; la vista previa y la figura cambian al instante.",
        "Con 1:1 gira el dial de δ de 0 a 2π: recta, elipses inclinadas, circunferencia (A = B, δ = π/2) y de nuevo recta.",
        "Cambia seno por coseno en x: es la misma figura que con δ aumentado en π/2.",
        "Mueve ω_y un poco fuera de la relación exacta: la figura gira lentamente y no se cierra.",
        "Abre la gráfica con X = posición x e Y = posición y para obtener la figura como datos."
      ],
      live(engine, ctx) {
        const m = ctx.ball.mass, sp = ctx.spring, d = ctx.monitor.data;
        const wx = Math.sqrt(sp.kx / m), wy = Math.sqrt(sp.ky / m);
        const wait = "midiendo…";
        const per = (list) => (list && list.length >= 2 ? (list[list.length - 1] - list[0]) / (list.length - 1) : null);
        const TxM = per(d.tx), TyM = per(d.ty);
        const wxM = TxM ? 2 * Math.PI / TxM : null, wyM = TyM ? 2 * Math.PI / TyM : null;
        const TAU = 2 * Math.PI;
        const wrap = (v) => ((v % TAU) + TAU) % TAU;
        const dTheo = wrap(sp.phase || 0);
        let dMeas = null;
        if (wxM !== null && wyM !== null && d.txFirst !== undefined && d.tyFirst !== undefined) {
          // Fase de cada eje en forma seno (paso ascendente por cero): φ = −ω·t₀; δ = (φ_x − φ_fx) − (φ_y − φ_fy)
          const offX = LISSAJOUS_FNS[sp.fnX].shift, offY = LISSAJOUS_FNS[sp.fnY].shift;
          dMeas = wrap((-wxM * d.txFirst - offX) - (-wyM * d.tyFirst - offY));
          if (Math.abs(dMeas - dTheo) > Math.PI) dMeas += dMeas < dTheo ? TAU : -TAU; // 2π ≡ 0
        }
        const tel = engine.calculateTelemetry();
        return [
          { label: "Frecuencia ω_x", theo: fmt(wx, "rad/s", 3), meas: wxM !== null ? fmt(wxM, "rad/s", 3) : wait },
          { label: "Frecuencia ω_y", theo: fmt(wy, "rad/s", 3), meas: wyM !== null ? fmt(wyM, "rad/s", 3) : wait },
          { label: "Relación ω_x / ω_y", theo: fmt(wx / wy, "", 3), meas: wxM !== null && wyM !== null ? fmt(wxM / wyM, "", 3) : wait },
          { label: "Desfase δ (× π rad)", theo: fmt(dTheo / Math.PI, "π", 3), meas: dMeas !== null ? fmt(dMeas / Math.PI, "π", 3) : wait },
          { label: "Amplitud A (ancho)", theo: fmt(sp.ampX, "m", 3), meas: TxM !== null ? fmt(d.ax, "m", 3) : wait },
          { label: "Amplitud B (alto)", theo: fmt(sp.ampY, "m", 3), meas: TyM !== null ? fmt(d.ay, "m", 3) : wait },
          { label: "Energía mecánica (se conserva)", theo: "constante", meas: fmt(tel.totalEnergy, "J", 3) }
        ];
      }
    }
  },

  /* ---------------------------- CONSERVACIÓN ---------------------------- */
  {
    id: "choques",
    category: "Conservación",
    icon: "⇄",
    title: "Choques en mesa de aire",
    build(engine) {
      prepare(engine, { g: 0, e: 1.0, mu: 0, originX: 700, originY: 450, datumY: 450 });
      const A = new Body({ position: new Vector2D(320, 450), mass: 2.0, radius: 24, v0Speed: 3.0, v0Angle: 0, label: "A", showTrail: true });
      const B = new Body({ position: new Vector2D(820, 450), mass: 4.0, radius: 30, label: "B", showTrail: true });
      engine.addNode(A);
      engine.addNode(B);
      engine.applyInitialVelocities();
      // Captura las velocidades justo después del primer choque (antes de tocar las paredes)
      const monitor = engine.addInstrument(new Monitor((eng, t, d) => {
        if (d.after) return;
        const dist = A.position.dist(B.position);
        if (!d.contact && dist <= A.radius + B.radius + 0.5) d.contact = true;
        if (d.contact && dist > A.radius + B.radius + 2) {
          const ppm = eng.pixelsPerMeter;
          const tel = eng.calculateTelemetry();
          d.after = { vA: A.velocity.x / ppm, vB: B.velocity.x / ppm, vAy: -A.velocity.y / ppm, vBy: -B.velocity.y / ppm, px: tel.momentumX, py: tel.momentumY, loss: eng.dissipatedEnergy };
        }
      }));
      return { A, B, monitor };
    },
    guide: {
      objetivo: "Verificar la conservación del momento lineal en choques y cómo el coeficiente de restitución e determina la energía cinética perdida.",
      teoria: "Mesa de aire vista desde arriba (g = 0, sin rozamiento). Durante el choque sólo actúan fuerzas internas: el momento total p = m_A·v_A + m_B·v_B se conserva. e = 1 es elástico (conserva E_k); e = 0 es perfectamente inelástico (los cuerpos quedan unidos en velocidad).",
      ecuaciones: ["p = m_A·v_A + m_B·v_B = cte", "e = −(v'_B − v'_A)/(v_B − v_A)", "v'_A = [(m_A − e·m_B)·v_A] / (m_A + m_B)", "v'_B = [(1 + e)·m_A·v_A] / (m_A + m_B)"],
      pasos: [
        "Pulsa reproducir y observa el choque. El momento |p| en Telemetría no cambia.",
        "Cambia e (Parámetros Físicos) a 0.5 y a 0: compara la energía disipada.",
        "Iguala las masas con e = 1: A se detiene y B sale con su velocidad.",
        "Doble clic en A: cambia el ángulo de v₀ para un choque oblicuo."
      ],
      live(engine, ctx) {
        const { A, B } = ctx;
        const ppm = engine.pixelsPerMeter;
        const e = engine.restitution;
        const vA = A.v0Speed * Math.cos(A.v0Angle * DEG);
        const vAf = ((A.mass - e * B.mass) * vA) / (A.mass + B.mass);
        const vBf = ((1 + e) * A.mass * vA) / (A.mass + B.mass);
        const keLoss = 0.5 * (A.mass * B.mass / (A.mass + B.mass)) * (1 - e * e) * vA * vA;
        const after = ctx.monitor.data.after;
        const head = Math.abs(Math.sin(A.v0Angle * DEG)) < 1e-6;
        return [
          { label: "Momento total p_x (antes → después)", theo: fmt(A.mass * vA, "kg·m/s"), meas: after ? fmt(after.px, "kg·m/s") : "esperando choque" },
          { label: "v_A después del choque (frontal)", theo: head ? fmt(vAf, "m/s") : "choque oblicuo", meas: after ? fmt(after.vA, "m/s") : "—" },
          { label: "v_B después del choque (frontal)", theo: head ? fmt(vBf, "m/s") : "choque oblicuo", meas: after ? fmt(after.vB, "m/s") : "—" },
          { label: "E_k perdida en el choque", theo: head ? fmt(keLoss, "J") : "—", meas: after ? fmt(after.loss, "J") : "—" }
        ];
      }
    }
  },
  {
    id: "cuna_newton",
    category: "Conservación",
    icon: "○",
    title: "Péndulo de Newton",
    build(engine) {
      const n = 5, r = 18, gap = 1, L = 260, top = 180, x0 = 700 - (n - 1) * (r + gap / 2);
      prepare(engine, { e: 1.0, originX: 700, originY: top + L, datumY: top + L });
      const balls = [];
      for (let i = 0; i < n; i++) {
        const ax = x0 + i * (2 * r + gap);
        const anchor = new Anchor({ position: new Vector2D(ax, top), hatchWidth: 30 });
        let pos = new Vector2D(ax, top + L);
        if (i === 0) {
          const th = -40 * DEG;
          pos = new Vector2D(ax + L * Math.sin(th), top + L * Math.cos(th));
        }
        const b = new Body({ position: pos, mass: 1.0, radius: r });
        engine.addNode(anchor);
        engine.addNode(b);
        engine.addConnector(new Rope(anchor, b, { length: L }));
        balls.push(b);
      }
      return { balls };
    },
    guide: {
      objetivo: "Ver la conservación simultánea del momento lineal y de la energía cinética en choques elásticos.",
      teoria: "Con choques elásticos (e = 1) entre masas iguales, la única solución que conserva a la vez p y E_k es que la bola que golpea se detenga y la siguiente salga con su misma velocidad. El impulso se transmite a lo largo de la fila y sale la última bola.",
      ecuaciones: ["Σ m·v antes = Σ m·v después", "Σ ½m·v² antes = Σ ½m·v² después", "Masas iguales, e = 1 ⇒ intercambio de velocidades"],
      pasos: [
        "Pulsa reproducir. Sale una sola bola por el otro extremo.",
        "Reinicia y arrastra dos bolas a la vez (pausa, mueve la 2ª): salen dos.",
        "Baja e a 0.8: observa cómo el movimiento se reparte y se disipa energía."
      ],
      live(engine) {
        const tel = engine.calculateTelemetry();
        return [
          { label: "Energía mecánica total", theo: "constante si e = 1", meas: fmt(tel.totalEnergy, "J") },
          { label: "Energía disipada (tirón de las cuerdas)", theo: "≈ 0 J", meas: fmt(engine.dissipatedEnergy, "J"), info: true },
          { label: "Coeficiente de restitución e", theo: "1.00", meas: engine.restitution.toFixed(2) }
        ];
      }
    }
  },

  /* ---------------------------- GRAVITACIÓN ---------------------------- */
  {
    id: "orbita",
    category: "Gravitación",
    icon: "◎",
    title: "Órbitas y leyes de Kepler",
    build(engine) {
      prepare(engine, { g: 0, e: 0.3, originX: 700, originY: 450, datumY: 450 });
      const star = new Attractor({ position: new Vector2D(700, 450), massKg: 1.0e12, radius: 26 });
      const r0 = 2.0;
      const vc = Math.sqrt(star.mu / r0);
      const planet = new Body({ position: new Vector2D(700, 450 - r0 * 100), mass: 1.0, radius: 10, v0Speed: Number(vc.toFixed(2)), v0Angle: 0, label: "planeta", showTrail: true });
      engine.addNode(star);
      engine.addNode(planet);
      engine.applyInitialVelocities();
      return { star, planet, r0 };
    },
    guide: {
      objetivo: "Comprobar la ley de gravitación universal y la 3ª ley de Kepler (T² ∝ a³) con órbitas circulares y elípticas.",
      teoria: "La fuerza gravitatoria F = G·M·m/r² es central: conserva el momento angular (2ª ley de Kepler, áreas iguales en tiempos iguales). Con v = √(GM/r) la órbita es circular; con más velocidad se vuelve elíptica y, si v ≥ √(2GM/r), el cuerpo escapa. El periodo depende sólo del semieje mayor a.",
      ecuaciones: ["F = G·M·m / r²", "v_circular = √(G·M / r)", "v_escape = √(2·G·M / r)", "T = 2π·√(a³ / (G·M))", "E = ½mv² − G·M·m/r = −G·M·m/(2a)"],
      pasos: [
        "Pulsa reproducir: órbita circular. Compara el periodo medido con el de Kepler.",
        "Doble clic en el planeta: sube v₀ a 7 m/s para una elipse (a crece, T crece).",
        "Con v₀ ≥ v_escape el planeta no regresa (E ≥ 0).",
        "Activa Visualizar → Vectores: la aceleración siempre apunta al astro."
      ],
      live(engine, ctx) {
        const ppm = engine.pixelsPerMeter;
        const mu = ctx.star.mu;
        const p = ctx.planet;
        const r = p.position.dist(ctx.star.position) / ppm;
        const v = p.velocity.mag() / ppm;
        const eps = 0.5 * v * v - mu / r;
        const a = eps < 0 ? -mu / (2 * eps) : null;
        const Tk = a ? 2 * Math.PI * Math.sqrt(a * a * a / mu) : null;
        const Tm = ctx.star.periods.length ? ctx.star.periods[ctx.star.periods.length - 1] : null;
        const aMeas = isFinite(ctx.star.rMin) && ctx.star.periods.length ? (ctx.star.rMin + ctx.star.rMax) / 2 / ppm : null;
        return [
          { label: "v circular / v escape en r actual", theo: `${fmt(Math.sqrt(mu / r), "")} / ${fmt(Math.sqrt(2 * mu / r), "m/s")}`, meas: fmt(v, "m/s"), info: true },
          { label: "Semieje mayor a", theo: fmt(a, "m"), meas: fmt(aMeas, "m") },
          { label: "Periodo orbital T (Kepler)", theo: eps < 0 ? fmt(Tk, "s", 3) : "No ligada (escapa)", meas: fmt(Tm, "s", 3) },
          { label: "Energía específica E/m", theo: eps < 0 ? "< 0 ligada" : "≥ 0 escape", meas: fmt(eps, "J/kg") }
        ];
      }
    }
  },

  /* ---------------------------- FLUIDOS ---------------------------- */
  {
    id: "arquimedes",
    disabled: true, // Fluidos: fuera del alcance actual (mecánica, electromagnetismo y ondas)
    category: "Fluidos",
    icon: "≋",
    title: "Principio de Arquímedes",
    build(engine) {
      prepare(engine, { e: 0.2 });
      const floorY = engine.sheet.height - engine.sheet.padding;
      const tank = engine.addInstrument(new FluidTank({ x: 430, width: 560, height: 300, bottom: floorY, density: 1000, fluidName: "Agua" }));
      const masses = [6.0, 12.0, 30.0];
      const balls = masses.map((m, i) => new Body({ position: new Vector2D(530 + i * 170, tank.top - 90), mass: m, radius: 16, label: `esfera ${i + 1}` }));
      balls.forEach((b) => engine.addNode(b));
      // Fracción sumergida promediada en el tiempo (media móvil exponencial, τ = 2 s)
      const monitor = engine.addInstrument(new Monitor((eng, t, d) => {
        const ppm = eng.pixelsPerMeter;
        const alpha = (eng._subDt || 1 / 960) / 2.0;
        d.avg = d.avg || balls.map(() => null);
        balls.forEach((b, i) => {
          const R = b.radius / ppm;
          const f = FluidTank.capVolume(tank.depthOf(b, ppm), R) / ((4 / 3) * Math.PI * R * R * R);
          d.avg[i] = d.avg[i] === null ? f : d.avg[i] + alpha * (f - d.avg[i]);
        });
      }));
      return { tank, balls, monitor };
    },
    guide: {
      objetivo: "Relacionar la flotación con la densidad: un cuerpo flota si es menos denso que el fluido y se hunde si es más denso.",
      teoria: "Todo cuerpo sumergido recibe un empuje vertical hacia arriba igual al peso del fluido desalojado. Un cuerpo que flota en equilibrio desaloja un volumen tal que E = P, de modo que la fracción sumergida (en volumen) es ρ_cuerpo/ρ_fluido. Las tres esferas tienen el mismo volumen pero distinta masa.",
      ecuaciones: ["E = ρ_f · V_sumergido · g", "Flota si ρ_c < ρ_f", "V_sum / V = ρ_c / ρ_f", "Peso aparente = (m − ρ_f·V)·g"],
      pasos: [
        "Pulsa reproducir: las esferas caen al agua; el arrastre amortigua el movimiento.",
        "Compara la fracción sumergida medida con ρ_c/ρ_f.",
        "Doble clic en el tanque: cambia el fluido (aceite, glicerina…).",
        "Activa Visualizar → Fuerzas (DCL) y selecciona una esfera para ver P, E y el arrastre."
      ],
      live(engine, ctx) {
        const ppm = engine.pixelsPerMeter;
        const rows = [];
        for (const b of ctx.balls) {
          const R = b.radius / ppm;
          const V = (4 / 3) * Math.PI * R * R * R;
          const rho = b.mass / V;
          const fracT = rho < ctx.tank.density ? rho / ctx.tank.density : 1;
          const h = ctx.tank.depthOf(b, ppm);
          const fracM = FluidTank.capVolume(h, R) / V;
          const avg = ctx.monitor.data.avg ? ctx.monitor.data.avg[ctx.balls.indexOf(b)] : null;
          rows.push({ label: `${b.label} (ρ = ${rho.toFixed(0)} kg/m³): V_sum/V, ahora | media`, theo: rho < ctx.tank.density ? fmt(fracT * 100, "%", 0) : "100 % (se hunde)", meas: `${fmt(fracM * 100, "%", 0)} | ${fmt(avg !== null ? avg * 100 : null, "%", 0)}` });
        }
        const sunk = ctx.balls[2];
        const Rs = sunk.radius / ppm;
        const Vs = (4 / 3) * Math.PI * Rs * Rs * Rs;
        rows.push({ label: "Peso aparente de la esfera 3 (m − ρV)·g", theo: fmt((sunk.mass - ctx.tank.density * Vs) * engine.gravityVal, "N"), meas: "Normal del fondo (DCL)" });
        return rows;
      }
    }
  },

  /* ---------------------------- ELECTRICIDAD ---------------------------- */
  {
    id: "coulomb",
    category: "Electrostática",
    icon: "±",
    title: "Ley de Coulomb: péndulos cargados",
    build(engine) {
      const px = 700, py = 150, L = 200, th = 6 * DEG;
      prepare(engine, { c: 0.4, collisions: true, originX: px, originY: py, datumY: py + L });
      const anchor = new Anchor({ position: new Vector2D(px, py) });
      const q = 10;
      const left = new Body({ position: new Vector2D(px - L * Math.sin(th), py + L * Math.cos(th)), mass: 0.4, radius: 12, charge: q, label: "q₁" });
      const right = new Body({ position: new Vector2D(px + L * Math.sin(th), py + L * Math.cos(th)), mass: 0.4, radius: 12, charge: q, label: "q₂" });
      engine.addNode(anchor);
      engine.addNode(left);
      engine.addNode(right);
      const r1 = new Rope(anchor, left, { length: L });
      const r2 = new Rope(anchor, right, { length: L });
      engine.addConnector(r1);
      engine.addConnector(r2);
      return { anchor, left, right, L };
    },
    guide: {
      objetivo: "Medir la repulsión entre cargas iguales a partir del ángulo de equilibrio de dos péndulos (electroscopio).",
      teoria: "En equilibrio, cada esfera está sometida a su peso m·g, a la tensión T y a la fuerza de Coulomb horizontal F = k·q₁·q₂/d², con d = 2L·senθ. Del equilibrio: T·cosθ = m·g y T·senθ = F, luego tanθ = F/(m·g). Un pequeño amortiguamiento (aire) permite alcanzar el equilibrio.",
      ecuaciones: ["F = k·q₁·q₂ / d²,  k = 8.99·10⁹ N·m²/C²", "d = 2·L·senθ", "tanθ = F / (m·g)"],
      pasos: [
        "Pulsa reproducir y espera a que las esferas se estabilicen.",
        "Doble clic en una esfera: cambia su carga (signo opuesto ⇒ se atraen).",
        "Activa Visualizar → Líneas de campo para ver las líneas de fuerza.",
        "Duplica la carga de una esfera: ¿cómo cambia el ángulo?"
      ],
      live(engine, ctx) {
        const g = engine.gravityVal;
        const ppm = engine.pixelsPerMeter;
        const L = ctx.L / ppm;
        const thTheo = solveChargedPendulum(L, ctx.left.mass, g, ctx.left.charge, ctx.right.charge);
        const angOf = (b) => Math.abs(Math.atan2(b.position.x - ctx.anchor.position.x, b.position.y - ctx.anchor.position.y));
        const thMeas = 0.5 * (angOf(ctx.left) + angOf(ctx.right));
        const d = ctx.left.position.dist(ctx.right.position) / ppm;
        const F = K_COULOMB * ctx.left.charge * 1e-6 * ctx.right.charge * 1e-6 / (d * d);
        return [
          { label: "Ángulo de equilibrio θ", theo: ctx.left.charge * ctx.right.charge > 0 ? fmt(thTheo / DEG, "°", 1) : "se atraen", meas: fmt(thMeas / DEG, "°", 1) },
          { label: "Separación d", theo: fmt(2 * L * Math.sin(thTheo), "m", 3), meas: fmt(d, "m", 3) },
          { label: "Fuerza eléctrica F", theo: fmt(ctx.left.mass * g * Math.tan(thTheo), "N", 3), meas: fmt(Math.abs(F), "N", 3) }
        ];
      }
    }
  },
  /* ---------------------------- ELECTROMAGNETISMO ---------------------------- */
  {
    id: "lineas_campo",
    category: "Electrostática",
    icon: "⊕",
    title: "Líneas de campo y equipotenciales",
    build(engine) {
      prepare(engine, { g: 0, mu: 0, originX: 700, originY: 450, datumY: 450 });
      const qp = new PointCharge({ position: new Vector2D(520, 450), charge: 30 });
      const qn = new PointCharge({ position: new Vector2D(880, 450), charge: -30 });
      const test = new Body({ position: new Vector2D(700, 250), mass: 0.02, radius: 8, charge: 2, label: "q de prueba", showTrail: true });
      engine.addNode(qp);
      engine.addNode(qn);
      engine.addNode(test);
      return { qp, qn, test };
    },
    guide: {
      objetivo: "Visualizar el campo eléctrico de un dipolo mediante líneas de campo y superficies equipotenciales, y comprobar que F = q·E.",
      teoria: "Cada carga crea un campo E = k·Q/r² radial (saliente si Q > 0). El campo total es la suma vectorial (superposición). Las líneas de campo salen de las cargas positivas y terminan en las negativas, su densidad indica |E| y nunca se cruzan. Las equipotenciales (V = Σ k·Q/r constante) son siempre perpendiculares a las líneas de campo. Una carga de prueba no sigue las líneas: su aceleración es tangente a ellas, pero su velocidad depende de su historia (inercia).",
      ecuaciones: ["E = k·Q / r²", "E_total = Σ E_i (superposición)", "V = Σ k·Q_i / r_i", "F = q·E", "E_k + q·V = constante"],
      pasos: [
        "Observa las líneas (de + a −) y las equipotenciales punteadas, perpendiculares entre sí.",
        "Arrastra las cargas fijas: el campo se recalcula al instante.",
        "Doble clic en la carga negativa y hazla positiva: compara el patrón de dos cargas iguales (punto de campo nulo).",
        "Pulsa reproducir: la carga de prueba acelera según F = q·E; compara su trayectoria con las líneas."
      ],
      live(engine, ctx) {
        const ppm = engine.pixelsPerMeter;
        const t = ctx.test;
        let ex = 0, ey = 0;
        for (const c of [ctx.qp, ctx.qn]) {
          const dx = (t.position.x - c.position.x) / ppm;
          const dy = (t.position.y - c.position.y) / ppm;
          const r = Math.max(Math.hypot(dx, dy), (t.radius + c.radius) / ppm);
          const E = (K_COULOMB * c.charge * 1e-6) / (r * r);
          ex += (E * dx) / Math.hypot(dx, dy);
          ey += (E * dy) / Math.hypot(dx, dy);
        }
        const Eth = Math.hypot(ex, ey);
        const aM = Math.hypot(t.aMeasX || 0, t.aMeasY || 0) / ppm;
        const Emeas = engine.simulationTime > 0 ? (t.mass * aM) / (Math.abs(t.charge) * 1e-6) : null;
        const V = potentialAt(engine, t.position) - (K_COULOMB * t.charge * 1e-6) / (t.radius * 0.6 / ppm);
        const v = t.velocity.mag() / ppm;
        return [
          { label: "|E| en la carga de prueba (N/C)", theo: fmt(Eth, "", 0), meas: Emeas !== null ? fmt(Emeas, "", 0) + " (m·a/q)" : "▶ para medir" },
          { label: "Potencial V en la carga de prueba", theo: fmt(V, "V", 0), meas: "—" },
          { label: "E_k + q·V (se conserva)", theo: "constante", meas: fmt(1000 * (0.5 * t.mass * v * v + t.charge * 1e-6 * V), "mJ", 4) }
        ];
      }
    }
  },
  {
    id: "capacitancia",
    category: "Electrostática",
    icon: "⊣⊢",
    title: "Capacitor de placas paralelas",
    build(engine) {
      prepare(engine, { g: 0, mu: 0, originX: 700, originY: 450, datumY: 450 });
      const cap = engine.addInstrument(new ParallelPlateCapacitor({ position: new Vector2D(800, 470), areaMM2: 5000, gapMM: 0.5, dielectric: "air", rangeIndex: 0 }));
      return { cap };
    },
    guide: {
      objetivo: "Estudiar cómo la capacitancia de un capacitor de placas paralelas depende del área de las placas, de su separación y del dieléctrico, y aprender a usar un capacímetro digital.",
      teoria: "Dos placas conductoras de área A separadas una distancia d almacenan carga ±Q con una diferencia de potencial V; la capacitancia C = Q/V depende sólo de la geometría y del material entre las placas: C = κ·ε₀·A/d. El dieléctrico se polariza y reduce el campo entre las placas, por lo que C aumenta en el factor κ (constante dieléctrica). Cada muestra de material tiene un κ algo distinto del de tabla: mídelo. El capacímetro muestra 3½ dígitos (hasta 1999 cuentas): elige la escala más pequeña que no muestre «1» (fuera de escala) para tener la mejor resolución.",
      ecuaciones: ["C = κ·ε₀·A / d", "ε₀ = 8.854×10⁻¹² F/m", "κ = C_material / C_aire", "C ∝ A   ·   C ∝ 1/d"],
      pasos: [
        "Con aire, A = 5000 mm² y d = 0.5 mm, lee C en la escala de 200 pF y compárala con ε₀·A/d.",
        "Haz clic en el selector del capacímetro (o en su ventana) para cambiar la escala: si aparece «1», la escala es pequeña.",
        "Duplica A: C se duplica. Duplica d: C se reduce a la mitad (gráfica C vs 1/d: recta de pendiente κ·ε₀·A).",
        "Cambia el dieléctrico y calcula κ = C_material / C_aire con la misma A y d; compáralo con la tabla."
      ],
      live(engine, ctx) {
        const c = ctx.cap;
        const R = c.reading();
        const A = c.areaMM2 * 1e-6;
        const d = c.gapMM * 1e-3;
        const best = METER_RANGES[c.bestRange()];
        const rg = R.off || R.over ? best : METER_RANGES[c.rangeIndex];
        const inUnit = (F) => F * rg.mult;
        const measTxt = R.off ? "—" : R.over ? "1 (fuera de escala)" : `${R.text} ${R.unit}`;
        const air = c.dielectric === "air";
        const kMeas = R.farads ? (R.farads * d) / (EPS0 * A) : null;
        return [
          { label: "C con aire = ε₀·A/d", theo: fmt(inUnit(1.0006 * EPS0 * A / d), rg.unit, rg.dec), meas: air ? measTxt : "— (elige aire)" },
          { label: `C con ${c.material.name.toLowerCase()} (κ de tabla)`, theo: fmt(inUnit(c.nominalCapacitance()), rg.unit, rg.dec), meas: measTxt, info: true },
          { label: "κ medido = C·d/(ε₀·A)", theo: `${c.material.typical} (tabla)`, meas: fmt(kMeas, "", 2), info: true },
          { label: "Escala adecuada", theo: `${best.label}F`, meas: c.rangeIndex < 0 ? "OFF" : `${METER_RANGES[c.rangeIndex].label}F`, info: true }
        ];
      }
    }
  },
  {
    id: "deflexion_electrica",
    category: "Campos uniformes",
    icon: "⇊",
    title: "Carga en un campo eléctrico uniforme",
    build(engine) {
      prepare(engine, { g: 0, mu: 0, collisions: false, originX: 400, originY: 450, datumY: 450 });
      const field = engine.addInstrument(new UniformEField({ x: 400, y: 250, width: 500, height: 400, magnitude: 20, direction: "down" }));
      const p = new Body({ position: new Vector2D(250, 450), mass: 0.001, radius: 8, charge: 100, v0Speed: 5, v0Angle: 0, label: "partícula", showTrail: true });
      engine.addNode(p);
      engine.applyInitialVelocities();
      const monitor = engine.addInstrument(new Monitor((eng, t, d) => {
        const x = p.position.x;
        if (d.xIn === undefined && x >= field.x) d.xIn = { t, y: p.position.y };
        if (d.xIn && !d.out && x >= field.x + field.width) {
          const ppm = eng.pixelsPerMeter;
          d.out = { t, dy: (p.position.y - d.xIn.y) / ppm, vx: p.velocity.x / ppm, vy: p.velocity.y / ppm, W: eng.externalWork };
        }
      }));
      return { field, p, monitor };
    },
    guide: {
      objetivo: "Analizar la desviación parabólica de una partícula cargada que entra perpendicularmente a un campo eléctrico uniforme (como en un tubo de rayos catódicos).",
      teoria: "Entre dos placas paralelas cargadas el campo es uniforme: E = ΔV/d. La fuerza F = q·E es constante, de modo que, como en el tiro parabólico, la componente paralela a las placas es un MRU y la perpendicular un MRUA con a = q·E/m. El campo realiza trabajo W = q·E·Δy, que se convierte en energía cinética (se desprecian el peso y los efectos de borde).",
      ecuaciones: ["a = q·E / m", "t = L / v₀", "Δy = q·E·L² / (2·m·v₀²)", "tanθ = q·E·L / (m·v₀²)", "ΔE_k = W = q·E·Δy"],
      pasos: [
        "Pulsa reproducir: la partícula (1 g, +100 µC) entra a 5 m/s y se curva hacia la placa negativa.",
        "Doble clic en las placas: cambia E o su sentido; doble clic en la partícula: cambia el signo de q.",
        "Duplica v₀: la desviación se reduce a la cuarta parte (Δy ∝ 1/v₀²).",
        "En Telemetría, ΔE_k coincide con el trabajo de los campos externos."
      ],
      live(engine, ctx) {
        const ppm = engine.pixelsPerMeter;
        const { field, p } = ctx;
        const L = field.width / ppm;
        const q = p.charge * 1e-6;
        const v0 = p.v0Speed;
        const a = (q * field.magnitude) / p.mass;
        const sgn = field.dir.y;
        const dyTh = sgn * 0.5 * a * (L / v0) * (L / v0);
        const out = ctx.monitor.data.out;
        return [
          { label: "Aceleración transversal a = qE/m", theo: fmt(a, "m/s²"), meas: "—" },
          { label: "Desviación a la salida Δy (↓ +)", theo: fmt(dyTh, "m", 3), meas: out ? fmt(out.dy, "m", 3) : "esperando salida" },
          { label: "Ángulo de salida θ", theo: fmt(Math.atan((a * L) / (v0 * v0)) * 180 / Math.PI, "°", 1), meas: out ? fmt(Math.atan2(Math.abs(out.vy), out.vx) * 180 / Math.PI, "°", 1) : "—" },
          { label: "Trabajo del campo W = q·E·Δy", theo: fmt(q * field.magnitude * Math.abs(dyTh), "J", 5), meas: out ? fmt(out.W, "J", 5) : "—" }
        ];
      }
    }
  },
  {
    id: "ciclotron",
    category: "Campos uniformes",
    icon: "⊙",
    title: "Partícula en un campo magnético",
    build(engine) {
      prepare(engine, { g: 0, mu: 0, collisions: false, originX: 700, originY: 450, datumY: 450 });
      const field = engine.addInstrument(new UniformBField({ x: 150, y: 60, width: 1100, height: 780, bz: 2.0 }));
      const p = new Body({ position: new Vector2D(700, 300), mass: 0.001, radius: 8, charge: 1000, v0Speed: 3, v0Angle: 0, label: "partícula", showTrail: true });
      engine.addNode(p);
      engine.applyInitialVelocities();
      const monitor = engine.addInstrument(new Monitor((eng, t, d) => {
        const ang = Math.atan2(p.velocity.y, p.velocity.x);
        if (d.last === undefined) { d.last = ang; d.acc = 0; d.t0 = t; d.xmin = p.position.x; d.xmax = p.position.x; return; }
        let da = ang - d.last;
        da = Math.atan2(Math.sin(da), Math.cos(da));
        d.acc += da;
        d.last = ang;
        d.xmin = Math.min(d.xmin, p.position.x);
        d.xmax = Math.max(d.xmax, p.position.x);
        if (Math.abs(d.acc) >= 2 * Math.PI) {
          d.T = t - d.t0;
          d.r = (d.xmax - d.xmin) / 2 / eng.pixelsPerMeter;
          d.t0 = t;
          d.acc -= 2 * Math.PI * Math.sign(d.acc);
          d.xmin = d.xmax = p.position.x;
        }
      }));
      return { field, p, monitor };
    },
    guide: {
      objetivo: "Comprobar que una carga que se mueve perpendicular a un campo magnético uniforme describe un movimiento circular uniforme.",
      teoria: "La fuerza de Lorentz F = q·v × B es siempre perpendicular a la velocidad: no realiza trabajo y la rapidez se mantiene, pero curva la trayectoria. Actúa como fuerza centrípeta: q·v·B = m·v²/r. El periodo (y la frecuencia de ciclotrón) no depende de la velocidad: es el principio del acelerador ciclotrón y del espectrómetro de masas.",
      ecuaciones: ["F = q·v × B", "r = m·v / (|q|·B)", "T = 2π·m / (|q|·B)", "ω = |q|·B / m", "E_k = constante"],
      pasos: [
        "Pulsa reproducir: con B saliente (⊙) una carga positiva gira en sentido horario.",
        "Duplica v₀ (doble clic en la partícula): el radio se duplica, el periodo no cambia.",
        "Cambia el signo de q o el sentido de B: el giro se invierte.",
        "Activa Visualizar → Fuerzas (DCL): F_B apunta siempre al centro."
      ],
      live(engine, ctx) {
        const { field, p } = ctx;
        const ppm = engine.pixelsPerMeter;
        const qB = Math.abs(p.charge * 1e-6 * field.bz);
        const v = p.velocity.mag() / ppm;
        const d = ctx.monitor.data;
        return [
          { label: "Rapidez |v| (constante)", theo: fmt(p.v0Speed, "m/s", 3), meas: fmt(v, "m/s", 3) },
          { label: "Radio r = m·v/(|q|·B)", theo: fmt((p.mass * p.v0Speed) / qB, "m", 3), meas: fmt(d.r, "m", 3) },
          { label: "Periodo T = 2π·m/(|q|·B)", theo: fmt((2 * Math.PI * p.mass) / qB, "s", 3), meas: fmt(d.T, "s", 3) },
          { label: "Sentido de giro", theo: p.charge * field.bz > 0 ? "horario" : "antihorario", meas: "—" }
        ];
      }
    }
  },
  {
    id: "selector_velocidades",
    category: "Campos uniformes",
    icon: "⊗",
    title: "Selector de velocidades (E × B)",
    build(engine) {
      prepare(engine, { g: 0, mu: 0, collisions: false, originX: 300, originY: 450, datumY: 450 });
      const ef = engine.addInstrument(new UniformEField({ x: 300, y: 250, width: 800, height: 400, magnitude: 6, direction: "up" }));
      const bf = engine.addInstrument(new UniformBField({ x: 300, y: 250, width: 800, height: 400, bz: 2.0 }));
      const p = new Body({ position: new Vector2D(180, 450), mass: 0.001, radius: 8, charge: 1000, v0Speed: 3, v0Angle: 0, label: "partícula", showTrail: true });
      engine.addNode(p);
      engine.applyInitialVelocities();
      const monitor = engine.addInstrument(new Monitor((eng, t, d) => {
        if (!d.out && p.position.x >= ef.x + ef.width) d.out = { dy: (p.position.y - 450) / eng.pixelsPerMeter };
      }));
      return { ef, bf, p, monitor };
    },
    guide: {
      objetivo: "Usar campos eléctrico y magnético cruzados para dejar pasar sin desviarse sólo las partículas con una velocidad concreta.",
      teoria: "En la región actúan a la vez la fuerza eléctrica q·E (hacia arriba) y la magnética q·v·B (hacia abajo para v hacia la derecha y B saliente). Sólo cuando ambas se equilibran, q·E = q·v·B, la partícula sigue en línea recta: v = E/B, independientemente de su carga y su masa. Las más rápidas se desvían hacia la fuerza magnética y las más lentas hacia la eléctrica.",
      ecuaciones: ["F_E = q·E", "F_B = q·v·B", "q·E = q·v·B ⇒ v = E / B"],
      pasos: [
        "Pulsa reproducir: con v₀ = 3 m/s = E/B la partícula atraviesa recta.",
        "Doble clic en la partícula: prueba v₀ = 2 m/s y v₀ = 4 m/s y observa hacia dónde se desvía.",
        "Cambia la masa o la carga: la velocidad seleccionada no cambia."
      ],
      live(engine, ctx) {
        const vSel = ctx.ef.magnitude / Math.abs(ctx.bf.bz);
        const out = ctx.monitor.data.out;
        return [
          { label: "Velocidad seleccionada v = E/B", theo: fmt(vSel, "m/s", 3), meas: fmt(ctx.p.v0Speed, "m/s", 3) + " (v₀)" },
          { label: "Desviación a la salida (↓ +)", theo: Math.abs(ctx.p.v0Speed - vSel) < 1e-3 ? fmt(0, "m", 3) : (ctx.p.v0Speed > vSel ? "hacia F_B (↓)" : "hacia F_E (↑)"), meas: out ? fmt(out.dy, "m", 3) : "—" }
        ];
      }
    }
  },

  /* ---------------------------- ONDAS ---------------------------- */
  {
    id: "cuerda_tensa",
    category: "Ondas",
    icon: "∿",
    title: "Cuerda tensa",
    // Modos del generador (ventana de la cuerda): al cambiar de modo se aplican sus valores recomendados
    modes: ["sine", "pulse"],
    modeOf: (ctx) => ctx.s.leftMode,
    applyMode(engine, ctx, mode) {
      const s = ctx.s;
      const ppm = engine.pixelsPerMeter;
      s.setRest();
      if (mode === "pulse") {
        // Pulso gaussiano: rapidez y reflexión
        s.amplitude = 0.25;
        s.damping = 0.02;
        s.probe = 0.5;
        s.resetReadings();
        s.sendPulse(engine.simulationTime);
      } else if (mode === "sine") {
        // Ondas estacionarias: generador pequeño (≈ nodo) y poco amortiguamiento, 4º armónico ya establecido
        s.leftMode = "sine";
        s.amplitude = 0.008;
        s.damping = 0.08;
        s.probe = 0.875;
        s.frequency = s.harmonic(4, ppm);
        s.resetReadings();
        s.primeSteadyState(ppm);
      }
      if (ctx.monitor) ctx.monitor.resetReadings();
      ctx.mode = mode;
    },
    build(engine) {
      prepare(engine, { originX: 350, originY: 700, datumY: 880 });
      const s = new WaveString({ x0: 350, y0: 450, length: 700, segments: 160, tension: 5, mu: 0.05, damping: 0.08, frequency: 0, amplitude: 0.008, rightMode: "fixed", probe: 0.875 });
      engine.addInstrument(s);
      const ctx = { s, mode: null };
      const exp = EXPERIMENTS.find((e) => e.id === "cuerda_tensa");
      ctx.monitor = engine.addInstrument(new Monitor((eng, t, d) => {
        // Si se cambia el modo del generador en su ventana, se aplican los valores de ese modo
        if (s.leftMode !== ctx.mode && exp.modes.includes(s.leftMode)) exp.applyMode(eng, ctx, s.leftMode);
        // Polaridad del pulso reflejado: elongación extrema en el centro de la cuerda mientras pasa el pulso
        // reflejado. Su centro pasa por L/2 en t = t₀ + 3·Δt_p + 1.5·L/v; se observa ±3·Δt_p alrededor.
        if (s.leftMode !== "pulse" || s.pulseStart === null) return;
        if (d.ps !== s.pulseStart) { d.ps = s.pulseStart; d.peak = 0; delete d.pol; }
        if (d.pol !== undefined) return;
        const L = s.length / eng.pixelsPerMeter;
        const tc = s.pulseStart + 3 * s.pulseWidth + (1.5 * L) / s.speed;
        const w = 3 * s.pulseWidth + 0.1;
        if (t < tc - w) return;
        const yMid = s.y[Math.round(s.segments / 2)];
        if (Math.abs(yMid) > Math.abs(d.peak)) d.peak = yMid;
        if (t > tc + w) d.pol = d.peak;
      }));
      exp.applyMode(engine, ctx, "sine");
      return ctx;
    },
    guide: {
      objetivo: "Estudiar las ondas en una cuerda tensa: la rapidez de propagación, la reflexión de un pulso según el tipo de extremo y las ondas estacionarias con sus armónicos.",
      teoria: "Una perturbación transversal viaja por la cuerda con rapidez v = √(T/μ), que depende sólo del medio: la tensión T y la densidad lineal μ. Pulso: viaja sin deformarse; en un extremo fijo la cuerda no puede moverse y el pulso se refleja invertido (cambio de fase de 180°); en un extremo libre se refleja sin invertirse, y en uno absorbente (impedancia adaptada) no se refleja. Ondas estacionarias: con el generador senoidal, la onda reflejada en el extremo fijo se superpone con la incidente; sólo para ciertas frecuencias (resonancia) se forma un patrón estable con nodos (amplitud nula) separados λ/2 y vientres entre ellos: f_n = n·v/(2L).",
      ecuaciones: ["v = √(T / μ)", "t = L / v", "Extremo fijo: pulso invertido · libre: no invertido", "λ = v / f", "f_n = n·v / (2L)", "Distancia entre nodos = λ/2"],
      pasos: [
        "Pulsa reproducir: con el generador senoidal la cuerda vibra en el 4º armónico (4 vientres) con los nodos quietos.",
        "Doble clic en la cuerda: usa los botones f₁…f₅ o mueve la frecuencia fuera de resonancia; aumenta la tensión y observa cómo suben todas las frecuencias de resonancia.",
        "Compara λ medido (2 × distancia entre nodos) con λ = v/f.",
        "En la ventana de la cuerda elige el generador «Pulso»: sale un pulso; compara su rapidez medida con √(T/μ) y observa que regresa invertido.",
        "Cambia el extremo a «libre» y envía otro pulso: regresa sin invertirse. Con «absorbente» desaparece al llegar.",
        "Cuadruplica la tensión: el pulso viaja el doble de rápido."
      ],
      live(engine, ctx) {
        const s = ctx.s;
        const ppm = engine.pixelsPerMeter;
        const exp = EXPERIMENTS.find((e) => e.id === "cuerda_tensa");
        if (s.leftMode !== ctx.mode && exp.modes.includes(s.leftMode)) exp.applyMode(engine, ctx, s.leftMode);
        const L = s.length / ppm;
        if (s.leftMode === "pulse") {
          const vm = s.measuredSpeed(ppm);
          const d = ctx.monitor.data;
          let pol = "—";
          if (d.pol !== undefined) pol = Math.abs(d.pol) < 0.2 * s.amplitude ? "sin reflexión" : (d.pol < 0 ? "invertido" : "no invertido");
          const theoPol = s.rightMode === "fixed" ? "invertido" : (s.rightMode === "free" ? "no invertido" : "sin reflexión");
          return [
            { label: "Modo", theo: "Pulso: rapidez y reflexión", meas: "", info: true },
            { label: "Rapidez del pulso v", theo: fmt(s.speed, "m/s"), meas: fmt(vm, "m/s") },
            { label: "Tiempo de recorrido t = L/v", theo: fmt(L / s.speed, "s", 3), meas: vm ? fmt(L / vm, "s", 3) : "—" },
            { label: "Pulso reflejado", theo: theoPol, meas: pol }
          ];
        }
        if (s.leftMode !== "sine") {
          return [{ label: "Generador apagado (extremo izquierdo fijo)", theo: "elige «Senoidal» o «Pulso»", meas: "—", info: true }];
        }
        const v = s.speed;
        const lam = v / s.frequency;
        const n = (2 * L * s.frequency) / v;
        const nodes = s.measuredNodes(ppm);
        let lamMeas = null;
        if (nodes.length >= 2) {
          let sum = 0;
          for (let k = 1; k < nodes.length; k++) sum += nodes[k] - nodes[k - 1];
          lamMeas = (2 * sum) / (nodes.length - 1);
        }
        return [
          { label: "Modo", theo: "Ondas estacionarias", meas: "", info: true },
          { label: "Rapidez de la onda v = √(T/μ)", theo: fmt(v, "m/s"), meas: lamMeas ? fmt(lamMeas * s.frequency, "m/s") + " (λ·f)" : "—" },
          { label: "Longitud de onda λ", theo: fmt(lam, "m", 3), meas: fmt(lamMeas, "m", 3) },
          { label: "Armónico n = 2L·f/v", theo: Math.abs(n - Math.round(n)) < 0.03 ? `n = ${Math.round(n)} → ${Math.round(n) - 1} nodos internos` : `${n.toFixed(2)} (no resonante)`, meas: `${nodes.length} nodos internos`, info: true },
          { label: "Frecuencia fundamental f₁ = v/2L", theo: fmt(s.harmonic(1, ppm), "Hz", 3), meas: fmt(s.frequency, "Hz", 3) + " (generador)", info: true }
        ];
      }
    }
  },
  {
    id: "cubeta_ondas",
    category: "Ondas",
    icon: "◎",
    title: "Cubeta de ondas",
    // Configuraciones de la cubeta: al cambiarla en su ventana se aplican sus valores recomendados
    modes: ["two_sources", "double_slit", "single_slit", "one_source", "moving_source"],
    modeOf: (ctx) => ctx.tank.mode,
    applyMode(engine, ctx, mode) {
      const t = ctx.tank;
      const P = {
        two_sources: { frequency: 3.0, separation: 0.8, showIntensity: false },
        one_source: { frequency: 3.0, showIntensity: false },
        double_slit: { frequency: 4.0, separation: 0.6, slitWidth: 0.08, showIntensity: false },
        single_slit: { frequency: 4.0, slitWidth: 0.5, showIntensity: false },
        moving_source: { frequency: 1.2, sourceSpeed: 0.6, showIntensity: false }
      }[mode];
      if (P) Object.assign(t, P);
      t.setMode(mode);
      ctx.mode = mode;
    },
    build(engine) {
      prepare(engine, { g: 0 });
      const tank = engine.addInstrument(new RippleTank({ x: 180, y: 110, width: 1040, height: 680, speed: 1.2, frequency: 3.0, separation: 0.8, mode: "two_sources" }));
      const ctx = { tank, mode: null };
      const exp = EXPERIMENTS.find((e) => e.id === "cubeta_ondas");
      engine.addInstrument(new Monitor((eng) => {
        if (tank.mode !== ctx.mode) exp.applyMode(eng, ctx, tank.mode);
      }));
      exp.applyMode(engine, ctx, "two_sources");
      return ctx;
    },
    guide: {
      objetivo: "Estudiar la interferencia y la difracción de ondas en una cubeta (dos fuentes coherentes, la doble rendija de Young y la difracción por una rendija) y cómo cambia la onda cuando la fuente se mueve.",
      teoria: "Cada fuente emite ondas circulares de igual frecuencia con λ = c/f. Interferencia: donde la diferencia de caminos es un número entero de longitudes de onda las crestas coinciden (constructiva) y donde es semientero cresta y valle se anulan (destructiva); lejos de las fuentes los máximos aparecen en las direcciones d·senθ = m·λ. Doble rendija: por el principio de Huygens cada rendija estrecha se convierte en una fuente puntual en fase con la otra, y al otro lado se forma el mismo patrón que con dos fuentes; Young usó este montaje con luz (1801) para demostrar su naturaleza ondulatoria. Difracción: cada punto de una rendija ancha emite ondas secundarias que se cancelan en las direcciones a·senθ = m·λ (m = ±1, ±2…), los mínimos de difracción; cuanto más estrecha es la rendija respecto a λ, más se abre el haz, y si a < λ la onda se propaga en todas direcciones. Fuente en movimiento (efecto Doppler): cada frente sale del punto donde estaba la fuente al emitirlo; delante se apiñan, λ = (c − v)/f, y detrás se separan, λ = (c + v)/f, así que un observador que la ve acercarse mide una frecuencia mayor, f' = f·c/(c − v), y uno que la ve alejarse una menor, f' = f·c/(c + v). Si v ≥ c los frentes se acumulan en un cono de Mach con senθ = c/v (estampido sónico, estela de un barco).",
      ecuaciones: ["λ = c / f", "Δr = m·λ  (constructiva)", "Δr = (m + ½)·λ  (destructiva)", "d·senθ_m = m·λ  (máximos, dos fuentes o dos rendijas)", "a·senθ_m = m·λ  (mínimos, una rendija)", "λ = (c ∓ v)/f,  f' = f·c/(c ∓ v)  (fuente en movimiento)", "senθ = c/v  (cono de Mach, v > c)"],
      pasos: [
        "Pulsa reproducir y espera unos segundos: con dos fuentes, las líneas discontinuas marcan los máximos teóricos.",
        "Doble clic en la cubeta: activa «Intensidad media» para ver las franjas; aumenta la frecuencia (más franjas) o separa las fuentes (franjas más juntas).",
        "En la ventana de la cubeta elige «2 rendijas» (Young): una onda plana atraviesa dos rendijas y forma el mismo patrón que dos fuentes; activa «Intensidad media» para ver las franjas.",
        "Elige «1 rendija»: las líneas marcan los primeros mínimos de difracción; estrecha la rendija y observa cómo se abre el haz.",
        "Con «1 fuente» compara: sin interferencia, sólo frentes circulares.",
        "Elige «Fuente en movimiento»: los frentes se apiñan delante y se separan detrás. Compara las longitudes de onda medidas con (c ∓ v)/f; sube v_s por encima de c (v/c > 1) y aparece el cono de Mach."
      ],
      live(engine, ctx) {
        const t = ctx.tank;
        const exp = EXPERIMENTS.find((e) => e.id === "cubeta_ondas");
        if (t.mode !== ctx.mode) exp.applyMode(engine, ctx, t.mode);
        const deg = (a) => (a.th * 180 / Math.PI).toFixed(1) + "°";
        if (t.mode === "single_slit") {
          const th = t.theoryAngles().filter((a) => a.m > 0).map(deg);
          return [
            { label: "Modo", theo: "Una rendija (difracción)", meas: "", info: true },
            { label: "λ / a", theo: fmt(t.wavelength / t.slitWidth, "", 2), meas: "—" },
            { label: "Primeros mínimos θ (a·senθ = mλ)", theo: th.length ? th.join(", ") : "ninguno (a < λ)", meas: "ver intensidad" }
          ];
        }
        if (t.mode === "moving_source") {
          const c = t.speed, v = t.sourceSpeed, f = t.frequency;
          const m = t.measureDopplerWavelengths() || {};
          const ms = (x) => (x ? fmt(x, "m", 3) : t.time < 1.5 ? "▶ y espera" : "—");
          if (v >= c) {
            return [
              { label: "Modo", theo: "Fuente en movimiento", meas: "", info: true },
              { label: "v/c (número de Mach)", theo: fmt(v / c, "", 2), meas: "", info: true },
              { label: "Semiángulo del cono senθ = c/v", theo: fmt(Math.asin(c / v) * 180 / Math.PI, "°", 1), meas: "ver líneas del cono", info: true },
              { label: "λ detrás = (c + v)/f", theo: fmt((c + v) / f, "m", 3), meas: ms(m.behind) }
            ];
          }
          return [
            { label: "Modo", theo: "Fuente en movimiento", meas: "", info: true },
            { label: "v/c", theo: fmt(v / c, "", 2), meas: "", info: true },
            { label: "λ delante = (c − v)/f", theo: fmt((c - v) / f, "m", 3), meas: ms(m.ahead) },
            { label: "λ detrás = (c + v)/f", theo: fmt((c + v) / f, "m", 3), meas: ms(m.behind) },
            { label: "f' que se acerca = f·c/(c − v)", theo: fmt((f * c) / (c - v), "Hz", 2), meas: m.ahead ? fmt(c / m.ahead, "Hz", 2) : "—" },
            { label: "f' que se aleja = f·c/(c + v)", theo: fmt((f * c) / (c + v), "Hz", 2), meas: m.behind ? fmt(c / m.behind, "Hz", 2) : "—" }
          ];
        }
        if (t.mode === "one_source") {
          return [
            { label: "Modo", theo: "Una fuente", meas: "", info: true },
            { label: "Longitud de onda λ = c/f", theo: fmt(t.wavelength, "m", 3), meas: "frentes circulares", info: true }
          ];
        }
        const wait = t.mode === "double_slit" ? 8 : 4; // la onda plana tarda en cruzar la cubeta y estabilizar las franjas
        const th = t.theoryAngles().filter((a) => a.m >= 0).map(deg);
        const meas = t.time > wait ? t.measureAngles(0.42 * t.width, "max").filter((a) => a >= -0.5).map((a) => a.toFixed(1) + "°") : [];
        return [
          { label: "Modo", theo: t.mode === "double_slit" ? "Doble rendija (Young)" : "Dos fuentes", meas: "", info: true },
          { label: "Longitud de onda λ = c/f", theo: fmt(t.wavelength, "m", 3), meas: "—" },
          { label: t.mode === "double_slit" ? "Separación de las rendijas d" : "Separación de las fuentes d", theo: fmt(t.separation, "m", 2), meas: "—" },
          { label: "Máximos θ_m (d·senθ = mλ), θ ≥ 0", theo: th.join(", "), meas: meas.length ? meas.join(", ") : (t.time > wait ? "—" : `▶ y espera ${wait} s`) }
        ];
      }
    }
  }
];

/** Áreas temáticas del laboratorio (agrupan las categorías de experimentos) */
export const AREAS = [
  { id: "mecanica", title: "Mecánica", categories: ["Cinemática", "Dinámica", "Conservación", "Gravitación"] },
  { id: "ondas", title: "Oscilaciones y Ondas", categories: ["Oscilaciones", "Ondas"] },
  { id: "electro", title: "Electromagnetismo", categories: ["Electrostática", "Campos uniformes"] }
];

/** Guía de bienvenida (escena por defecto) */
export const WELCOME_GUIDE = {
  title: "Bienvenido al Laboratorio",
  category: "Inicio",
  guide: {
    objetivo: "Aprender física construyendo y midiendo montajes de mecánica, electromagnetismo y ondas: cada objeto obedece las leyes físicas correspondientes.",
    teoria: "El motor integra las ecuaciones de Newton con el método simpléctico Velocity Verlet (16 sub-pasos por fotograma), que conserva la energía en sistemas sin rozamiento. Las cuerdas, varillas y rieles son ligaduras ideales; los resortes siguen la ley de Hooke; las cargas, la ley de Coulomb y la fuerza de Lorentz; los astros, la gravitación universal. Las ondas resuelven la ecuación de onda en una cuerda y en una cubeta.",
    ecuaciones: ["ΣF = m·a", "E_mecánica + E_disipada = constante", "p = Σ m·v"],
    pasos: [
      "Experimentos: carga un montaje guiado con su teoría y comparación teoría–medición.",
      "Agregar: construye tus propios montajes por categorías (soportes, cuerpos, conectores, campos, instrumentos).",
      "Doble clic sobre cualquier objeto para editar sus propiedades.",
      "Visualizar: vectores v y a con escala automática, trayectorias, diagrama de cuerpo libre, líneas de campo y equipotenciales (atajos V, A, T, F, L, E)."
    ],
    live(engine) {
      const tel = engine.calculateTelemetry();
      return [
        { label: "Energía mecánica", theo: "—", meas: fmt(tel.totalEnergy, "J") },
        { label: "Energía disipada", theo: "—", meas: fmt(tel.dissipatedEnergy, "J") }
      ];
    }
  }
};
