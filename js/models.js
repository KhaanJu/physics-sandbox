/**
 * ============================================================================
 * models.js — Modelo matemático de cada experimento del laboratorio (FEATURES.mathModels)
 *
 * Cada entrada de LAB_MODELS recibe el montaje en t = 0 (engine, ctx del experimento y un kit de
 * conversión a las unidades de la gráfica) y devuelve:
 *   variables  [[símbolo, significado], ...]
 *   hipotesis  supuestos del modelo
 *   ecuaciones ecuaciones del modelo (leyes y ecuación del movimiento)
 *   solucion   solución analítica (o por qué no la hay)
 *   valores    la solución con los valores actuales sustituidos (sólo símbolos y números)
 *   curvas     [{ id, key, f(t) }] o una función que las devuelve: solución del modelo para la magnitud
 *              `key` del objeto `id` de la gráfica (mismas unidades que la tabla de datos; los ángulos en
 *              grados). f devuelve null fuera del intervalo en que el modelo vale (choque, suelo, salida...).
 * La guía muestra el modelo y la gráfica dibuja las curvas como líneas discontinuas. Se quita poniendo
 * FEATURES.mathModels a false (y node build.js); este archivo no lo usa nada más.
 * ============================================================================
 */
import { coupledModes, solveChargedPendulum } from "./experiments.js";
import { K_COULOMB } from "./lab_entities.js";

/** Conversión de coordenadas del mundo (px, eje Y hacia abajo) a las de la gráfica (m, ejes del usuario) */
function mmKit(engine) {
  const rf = engine.referenceFrame;
  const ppm = engine.pixelsPerMeter || 100;
  return {
    ppm,
    g: engine.gravityVal,
    X: (px) => (rf ? (px - rf.origin.x) / ppm : px / ppm),
    Y: (py) => (rf ? (rf.yAxisUp ? (rf.origin.y - py) : (py - rf.origin.y)) / ppm : py / ppm),
    VX: (v) => v / ppm,
    VY: (v) => (rf && rf.yAxisUp ? -v : v) / ppm,
    floorY: engine.sheet ? engine.sheet.height - engine.sheet.padding : Infinity,
    // Paredes y techo de la hoja finita (la infinita sólo tiene suelo)
    walls: engine.sheet && !engine.sheet.infinite ? { x0: engine.sheet.padding, x1: engine.sheet.width - engine.sheet.padding, y0: engine.sheet.padding } : null
  };
}

/** Número con 4 cifras significativas (sin ceros sobrantes) */
function mmN(v, sig = 4) {
  if (typeof v !== "number" || !isFinite(v)) return "—";
  if (Math.abs(v) < 1e-12) return "0";
  return String(+v.toPrecision(sig));
}

/** sn y cn de Jacobi (media aritmético-geométrica), módulo k */
function mmJacobi(u, k) {
  if (k < 1e-9) return { sn: Math.sin(u), cn: Math.cos(u) };
  const a = [1], c = [k];
  let b = Math.sqrt(1 - k * k), i = 0;
  while (Math.abs(c[i]) > 1e-13 && i < 24) {
    const an = (a[i] + b) / 2;
    c.push((a[i] - b) / 2);
    b = Math.sqrt(a[i] * b);
    a.push(an);
    i++;
  }
  let phi = Math.pow(2, i) * a[i] * u;
  for (; i > 0; i--) phi = (phi + Math.asin((c[i] / a[i]) * Math.sin(phi))) / 2;
  return { sn: Math.sin(phi), cn: Math.cos(phi) };
}

/** Integral elíptica completa de primera especie K(k) */
function mmEllipticK(k) {
  let a = 1, b = Math.sqrt(1 - k * k);
  for (let i = 0; i < 30 && Math.abs(a - b) > 1e-15; i++) [a, b] = [(a + b) / 2, Math.sqrt(a * b)];
  return Math.PI / (2 * a);
}

/** Primer instante t > 0 en que s0 + v·t + ½·a·t² recorre la distancia d (en el sentido del movimiento) */
function mmTimeToTravel(d, v, a) {
  if (d <= 0) return 0;
  if (Math.abs(a) < 1e-12) return v > 1e-12 ? d / v : Infinity;
  const disc = v * v + 2 * a * d;
  if (disc < 0) return Infinity;
  const t = (-v + Math.sqrt(disc)) / a;
  return t > 0 ? t : Infinity;
}

/**
 * Movimiento de una carga en una región rectangular con campos uniformes E (en el plano) y B (perpendicular).
 * Fuera de la región va en línea recta. Coordenadas del mundo en metros (eje Y hacia abajo). Ω = q·B/m > 0
 * gira la velocidad en sentido horario en pantalla. Devuelve state(t) → { x, y, vx, vy }.
 */
function mmFieldPath(p0, v0, qm, E, bz, box) {
  const Om = qm * bz, aE = [qm * E[0], qm * E[1]];
  const inside = (p) => p[0] >= box.x0 && p[0] <= box.x1 && p[1] >= box.y0 && p[1] <= box.y1;
  // Movimiento dentro de la región desde (p, v) durante τ
  const evolve = (p, v, tau) => {
    if (Math.abs(Om) < 1e-12) return { x: p[0] + v[0] * tau + 0.5 * aE[0] * tau * tau, y: p[1] + v[1] * tau + 0.5 * aE[1] * tau * tau, vx: v[0] + aE[0] * tau, vy: v[1] + aE[1] * tau };
    // dv/dt = aE + Ω·J·v, J(a, b) = (−b, a): deriva v_d = J·aE/Ω más un giro R(Ωτ) de w = v − v_d
    const vd = [-aE[1] / Om, aE[0] / Om];
    const w = [v[0] - vd[0], v[1] - vd[1]];
    const c = Math.cos(Om * tau), s = Math.sin(Om * tau);
    const Rw = [c * w[0] - s * w[1], s * w[0] + c * w[1]];
    // ∫R(Ωs)ds·w = −(1/Ω)·J·(R − I)·w
    const D = [Rw[0] - w[0], Rw[1] - w[1]];
    return { x: p[0] + vd[0] * tau + D[1] / Om, y: p[1] + vd[1] * tau - D[0] / Om, vx: vd[0] + Rw[0], vy: vd[1] + Rw[1] };
  };
  // Entrada (en línea recta) y salida (búsqueda y bisección)
  let tIn = 0;
  if (!inside(p0)) {
    tIn = Infinity;
    const cand = [];
    if (Math.abs(v0[0]) > 1e-12) cand.push((box.x0 - p0[0]) / v0[0], (box.x1 - p0[0]) / v0[0]);
    if (Math.abs(v0[1]) > 1e-12) cand.push((box.y0 - p0[1]) / v0[1], (box.y1 - p0[1]) / v0[1]);
    for (const t of cand) if (t > 0 && t < tIn && inside([p0[0] + v0[0] * t + 1e-9 * Math.sign(v0[0]), p0[1] + v0[1] * t + 1e-9 * Math.sign(v0[1])])) tIn = t;
  }
  const pIn = isFinite(tIn) ? [p0[0] + v0[0] * tIn, p0[1] + v0[1] * tIn] : p0;
  let tOut = Infinity, exitState = null;
  if (isFinite(tIn)) {
    const dt = 0.01;
    let prev = 0;
    for (let tau = dt; tau < 120; tau += dt) {
      const st = evolve(pIn, v0, tau);
      if (!inside([st.x, st.y])) {
        let lo = prev, hi = tau;
        for (let i = 0; i < 40; i++) { const mid = (lo + hi) / 2; const sm = evolve(pIn, v0, mid); if (inside([sm.x, sm.y])) lo = mid; else hi = mid; }
        tOut = tIn + hi;
        exitState = evolve(pIn, v0, hi);
        break;
      }
      prev = tau;
    }
  }
  return (t) => {
    if (t <= tIn || !isFinite(tIn)) return { x: p0[0] + v0[0] * t, y: p0[1] + v0[1] * t, vx: v0[0], vy: v0[1] };
    if (t <= tOut) return evolve(pIn, v0, t - tIn);
    const d = t - tOut;
    return { x: exitState.x + exitState.vx * d, y: exitState.y + exitState.vy * d, vx: exitState.vx, vy: exitState.vy };
  };
}

/**
 * Curvas x, y, v_x, v_y de un cuerpo a partir de su estado en el mundo state(t) (m y m/s, eje Y hacia abajo).
 * Con el radio r, el modelo deja de valer cuando el cuerpo alcanzaría el suelo, una pared o el techo.
 */
function mmBodyCurves(K, id, state, keys = ["x", "y", "vx", "vy"], r = null) {
  const out = [];
  const get = { x: (s) => K.X(s.x * K.ppm), y: (s) => K.Y(s.y * K.ppm), vx: (s) => K.VX(s.vx * K.ppm), vy: (s) => K.VY(s.vy * K.ppm) };
  const W = K.walls;
  const clear = (s) => {
    if (r === null) return true;
    const x = s.x * K.ppm, y = s.y * K.ppm;
    if (y + r > K.floorY + 1) return false;
    return !W || (x - r >= W.x0 - 1 && x + r <= W.x1 + 1 && y - r >= W.y0 - 1);
  };
  // Una vez fuera, el modelo ya no vale (rebote, choque): se busca el primer instante con paso fino
  let tStop = Infinity, scanned = 0;
  const valid = (t) => {
    if (r === null) return true;
    while (scanned < t && scanned < tStop) {
      scanned += 0.005;
      const s = state(scanned);
      if (!s || !clear(s)) tStop = scanned;
    }
    return t < tStop;
  };
  for (const key of keys) out.push({ id, key, f: (t) => { if (!valid(t)) return null; const s = state(t); return s ? get[key](s) : null; } });
  return out;
}

/** Caída o tiro sin rozamiento desde el estado actual de un cuerpo, hasta tocar el suelo */
function mmBallistic(K, body, t0 = 0) {
  const ppm = K.ppm, g = K.g;
  const x0 = body.position.x / ppm, y0 = body.position.y / ppm, vx = body.velocity.x / ppm, vy = body.velocity.y / ppm;
  // Suelo: el borde inferior del cuerpo llega a la línea del suelo
  const dFloor = (K.floorY - (body.radius || 0)) / ppm - y0;
  const tEnd = t0 + mmTimeToTravel(dFloor, vy, g);
  const state = (t) => {
    if (t < t0 - 1e-9 || t > tEnd + 1e-9) return null;
    const d = t - t0;
    return { x: x0 + vx * d, y: y0 + vy * d + 0.5 * g * d * d, vx, vy: vy + g * d };
  };
  return { state, tEnd };
}

/** Oscilador armónico (amortiguado si γ > 0) alrededor de u = 0: u(t) a partir de u0, v0 */
function mmOscillator(u0, v0, w0, gamma = 0) {
  if (gamma < 1e-12) return { u: (t) => u0 * Math.cos(w0 * t) + (v0 / w0) * Math.sin(w0 * t), v: (t) => -u0 * w0 * Math.sin(w0 * t) + v0 * Math.cos(w0 * t) };
  if (gamma < w0 - 1e-9) {
    const wd = Math.sqrt(w0 * w0 - gamma * gamma);
    const A = u0, B = (v0 + gamma * u0) / wd;
    return {
      u: (t) => Math.exp(-gamma * t) * (A * Math.cos(wd * t) + B * Math.sin(wd * t)),
      v: (t) => Math.exp(-gamma * t) * ((B * wd - gamma * A) * Math.cos(wd * t) - (A * wd + gamma * B) * Math.sin(wd * t))
    };
  }
  if (gamma <= w0 + 1e-9) {
    const A = u0, B = v0 + gamma * u0;
    return { u: (t) => (A + B * t) * Math.exp(-gamma * t), v: (t) => (B - gamma * (A + B * t)) * Math.exp(-gamma * t) };
  }
  const r = Math.sqrt(gamma * gamma - w0 * w0), r1 = -gamma + r, r2 = -gamma - r;
  const C2 = (v0 - r1 * u0) / (r2 - r1), C1 = u0 - C2;
  return { u: (t) => C1 * Math.exp(r1 * t) + C2 * Math.exp(r2 * t), v: (t) => C1 * r1 * Math.exp(r1 * t) + C2 * r2 * Math.exp(r2 * t) };
}

/** Problema de Kepler (órbita elíptica) con los coeficientes de Lagrange f y g: posición y velocidad en t */
function mmKepler(r0v, v0v, mu) {
  const r0 = Math.hypot(r0v[0], r0v[1]);
  const v2 = v0v[0] * v0v[0] + v0v[1] * v0v[1];
  const E = v2 / 2 - mu / r0;
  if (E >= 0 || r0 < 1e-9) return null;
  const a = -mu / (2 * E);
  const sig0 = (r0v[0] * v0v[0] + r0v[1] * v0v[1]) / Math.sqrt(mu);
  const n = Math.sqrt(mu / (a * a * a));
  const sa = Math.sqrt(a);
  let dE = 0;
  return {
    a,
    e: Math.sqrt(Math.max(0, 1 - (Math.pow(r0v[0] * v0v[1] - r0v[1] * v0v[0], 2) / (mu * a)))),
    T: (2 * Math.PI) / n,
    state(t) {
      const M = n * t;
      // n·t = ΔE − (1 − r0/a)·senΔE + (σ0/√a)·(1 − cosΔE)
      if (!isFinite(dE) || Math.abs(dE - M) > Math.PI) dE = M;
      for (let i = 0; i < 30; i++) {
        const F = dE - (1 - r0 / a) * Math.sin(dE) + (sig0 / sa) * (1 - Math.cos(dE)) - M;
        const dF = 1 - (1 - r0 / a) * Math.cos(dE) + (sig0 / sa) * Math.sin(dE);
        const step = F / dF;
        dE -= step;
        if (Math.abs(step) < 1e-13) break;
      }
      const r = a + (r0 - a) * Math.cos(dE) + sig0 * sa * Math.sin(dE);
      const f = 1 - (a / r0) * (1 - Math.cos(dE));
      const g = t - (dE - Math.sin(dE)) / n;
      const fd = (-Math.sqrt(mu * a) / (r * r0)) * Math.sin(dE);
      const gd = 1 - (a / r) * (1 - Math.cos(dE));
      return { x: f * r0v[0] + g * v0v[0], y: f * r0v[1] + g * v0v[1], vx: fd * r0v[0] + gd * v0v[0], vy: fd * r0v[1] + gd * v0v[1] };
    }
  };
}

const MM_NO_FRICTION = "Sin rozamiento ni resistencia del aire.";

export const LAB_MODELS = {
  caida_libre(engine, ctx, K) {
    const g = K.g;
    const bodies = [ctx.ball, ctx.heavy];
    const curvas = [];
    const valores = [`g = ${mmN(g)} m/s²`];
    for (const b of bodies) {
      const { state, tEnd } = mmBallistic(K, b);
      curvas.push(...mmBodyCurves(K, b.id, state, ["y", "vy"], b.radius));
      valores.push(`${b.label}: y(t) = ${mmN(K.Y(b.position.y))} − ${mmN(g / 2)}·t²  (m),  hasta t = ${mmN(tEnd, 3)} s`);
    }
    return {
      variables: [["y(t)", "altura (eje Y hacia arriba)"], ["v_y(t)", "velocidad vertical"], ["g", "aceleración de la gravedad"], ["m", "masa (no aparece en la solución)"]],
      hipotesis: [MM_NO_FRICTION, "Gravedad uniforme g.", "Se suelta desde el reposo."],
      ecuaciones: ["m·ÿ = −m·g", "ÿ = −g"],
      solucion: ["v_y(t) = v₀ − g·t", "y(t) = y₀ + v₀·t − ½·g·t²", "t_caída = √(2h/g)"],
      valores,
      curvas
    };
  },

  tiro_parabolico(engine, ctx, K) {
    const L = ctx.launcher;
    const d = L.getDir();
    const th = Math.atan2(-d.y, d.x);
    const v0 = L.speed, g = K.g;
    // La bala se crea al disparar: la curva parte del primer instante en que se ve
    let memo = null;
    const curvas = () => {
      const shot = L.lastShot;
      if (!shot || !shot.body) return [];
      if (!memo || memo.body !== shot.body) {
        const t0 = engine.simulationTime;
        const { state } = mmBallistic(K, shot.body, t0);
        memo = { body: shot.body, list: mmBodyCurves(K, shot.body.id, state, undefined, shot.body.radius) };
      }
      return memo.list;
    };
    return {
      variables: [["x(t), y(t)", "posición de la bala"], ["v₀", "rapidez de salida"], ["θ", "ángulo de tiro"], ["g", "aceleración de la gravedad"]],
      hipotesis: [MM_NO_FRICTION, "Gravedad uniforme g.", "La bala es una partícula."],
      ecuaciones: ["ẍ = 0", "ÿ = −g"],
      solucion: ["x(t) = x₀ + v₀·cosθ·t", "y(t) = y₀ + v₀·senθ·t − ½·g·t²", "y(x) = y₀ + tanθ·(x − x₀) − g·(x − x₀)² / (2·v₀²·cos²θ)"],
      valores: [`v₀ = ${mmN(v0)} m/s,  θ = ${mmN((th * 180) / Math.PI, 3)}°`, `v₀ₓ = ${mmN(v0 * Math.cos(th))} m/s,  v₀ᵧ = ${mmN(v0 * Math.sin(th))} m/s`, `h_máx = ${mmN((v0 * v0 * Math.sin(th) ** 2) / (2 * g))} m,  R = ${mmN((v0 * v0 * Math.sin(2 * th)) / g)} m`],
      curvas
    };
  },

  plano_inclinado(engine, ctx, K) {
    const r = ctx.rail;
    const d = r.getDir();
    const g = K.g, mu = r.railFriction || 0;
    const sinT = Math.abs(d.y), cosT = Math.abs(d.x);
    const th = Math.atan2(sinT, cosT);
    const s0 = r.s / K.ppm, v0 = (r.sVel || 0) / K.ppm, sMax = r.sMax / K.ppm;
    // Componente de la gravedad a lo largo de +s y rozamiento opuesto al movimiento
    const gs = g * d.y;
    const moveDir = Math.abs(v0) > 1e-6 ? Math.sign(v0) : Math.sign(gs);
    const slides = Math.abs(v0) > 1e-6 || sinT > mu * cosT;
    const a = slides ? gs - moveDir * mu * g * cosT : 0;
    const tEnd = slides ? mmTimeToTravel(moveDir > 0 ? sMax - s0 : s0 + sMax, moveDir * v0, moveDir * a) : Infinity;
    const ok = (t) => t <= tEnd + 1e-9;
    return {
      variables: [["s(t)", "posición a lo largo del riel"], ["v_s(t)", "velocidad a lo largo del riel"], ["θ", "inclinación"], ["μ", "coeficiente de rozamiento"], ["N", "fuerza normal"]],
      hipotesis: ["El bloque es una partícula sobre un riel recto.", "Rozamiento de Coulomb con μ constante (igual al arrancar y al deslizar).", "Sin resistencia del aire."],
      ecuaciones: ["N = m·g·cosθ", "m·s̈ = m·g·senθ − μ·N  (bajando)", "Reposo si tanθ ≤ μ"],
      solucion: ["a = g·(senθ − μ·cosθ)", "v_s(t) = v₀ + a·t", "s(t) = s₀ + v₀·t + ½·a·t²"],
      valores: [`θ = ${mmN((th * 180) / Math.PI, 3)}°,  μ = ${mmN(mu)}`, slides ? `|a| = ${mmN(Math.abs(a))} m/s²  (${mmN(g)}·(${mmN(sinT)} − ${mmN(mu)}·${mmN(cosT)}))` : `tanθ = ${mmN(sinT / cosT)} ≤ μ: reposo`, isFinite(tEnd) ? `Llega al extremo en t = ${mmN(tEnd, 3)} s` : ""].filter(Boolean),
      curvas: [
        { id: r.id, key: "s", f: (t) => (ok(t) ? s0 + v0 * t + 0.5 * a * t * t : null) },
        { id: r.id, key: "vs", f: (t) => (ok(t) ? v0 + a * t : null) }
      ]
    };
  },

  atwood(engine, ctx, K) {
    const { m1, m2 } = ctx;
    const g = K.g;
    const a = ((m2.mass - m1.mass) * g) / (m1.mass + m2.mass); // m₂ hacia abajo (+)
    const T = (2 * m1.mass * m2.mass * g) / (m1.mass + m2.mass);
    const pulley = engine.nodes.find((n) => n.type === "pulley");
    // Hasta que la que baja toca el suelo o la que sube llega a la polea
    const down = a >= 0 ? m2 : m1, up = a >= 0 ? m1 : m2;
    const dDown = (K.floorY - down.radius - down.position.y) / K.ppm;
    const dUp = pulley ? (up.position.y - (pulley.position.y + pulley.radius + up.radius + 4)) / K.ppm : Infinity;
    const tEnd = Math.abs(a) < 1e-9 ? Infinity : Math.sqrt((2 * Math.max(0, Math.min(dDown, dUp))) / Math.abs(a));
    const st = (b, sgn) => {
      const y0 = b.position.y / K.ppm, v0 = b.velocity.y / K.ppm;
      return (t) => (t > tEnd + 1e-9 ? null : { x: b.position.x / K.ppm, y: y0 + v0 * t + 0.5 * sgn * a * t * t, vx: 0, vy: v0 + sgn * a * t });
    };
    return {
      variables: [["a", "aceleración común (m₂ hacia abajo)"], ["T", "tensión de la cuerda"], ["m₁, m₂", "masas"], ["y₁, y₂", "alturas"]],
      hipotesis: ["Cuerda inextensible y sin masa.", "Polea ideal: sin masa ni rozamiento.", "Sin resistencia del aire."],
      ecuaciones: ["m₂·g − T = m₂·a", "T − m₁·g = m₁·a"],
      solucion: ["a = (m₂ − m₁)·g / (m₁ + m₂)", "T = 2·m₁·m₂·g / (m₁ + m₂)", "v(t) = a·t,   Δy(t) = ½·a·t²"],
      valores: [`a = (${mmN(m2.mass)} − ${mmN(m1.mass)})·${mmN(g)} / ${mmN(m1.mass + m2.mass)} = ${mmN(a)} m/s²`, `T = ${mmN(T)} N`, isFinite(tEnd) ? `Válido hasta t = ${mmN(tEnd, 3)} s` : ""].filter(Boolean),
      curvas: [...mmBodyCurves(K, m2.id, st(m2, 1), ["y", "vy"]), ...mmBodyCurves(K, m1.id, st(m1, -1), ["y", "vy"])]
    };
  },

  polea_movil(engine, ctx, K) {
    const { pulley, load, effort } = ctx;
    const g = K.g;
    const M = pulley.mass + load.mass, m = effort.mass;
    const aC = ((M - 2 * m) * g) / (M + 4 * m); // carga hacia abajo (+)
    const T = m * (g + 2 * aC);
    const fixed = engine.nodes.find((n) => n.type === "pulley" && n.isStatic);
    const dE = fixed ? (aC >= 0 ? (effort.position.y - (fixed.position.y + fixed.radius + effort.radius + 8)) : Infinity) : Infinity;
    const dL = aC >= 0 ? (K.floorY - load.radius - 2 - load.position.y) : Infinity;
    const dist = Math.min(dE / 2, dL) / K.ppm; // el esfuerzo recorre el doble
    const tEnd = Math.abs(aC) < 1e-9 || !isFinite(dist) ? Infinity : Math.sqrt((2 * Math.max(0, dist)) / Math.abs(aC));
    const st = (b, acc) => {
      const y0 = b.position.y / K.ppm, v0 = b.velocity.y / K.ppm;
      return (t) => (t > tEnd + 1e-9 ? null : { x: b.position.x / K.ppm, y: y0 + v0 * t + 0.5 * acc * t * t, vx: 0, vy: v0 + acc * t });
    };
    return {
      variables: [["a_c", "aceleración de la carga (hacia abajo)"], ["a_e", "aceleración del esfuerzo"], ["M", "carga + polea móvil"], ["m", "masa de esfuerzo"], ["T", "tensión de la cuerda"]],
      hipotesis: ["Cuerda inextensible y sin masa.", "Poleas sin rozamiento; la fija sin masa y la móvil se suma a la carga.", "Tramos de cuerda verticales."],
      ecuaciones: ["M·a_c = M·g − 2·T", "m·a_e = m·g − T", "Ligadura: a_e = −2·a_c"],
      solucion: ["a_c = (M − 2m)·g / (M + 4m)", "T = m·(g + 2·a_c)", "v_e(t) = −2·a_c·t"],
      valores: [`a_c = (${mmN(M)} − 2·${mmN(m)})·${mmN(g)} / (${mmN(M)} + 4·${mmN(m)}) = ${mmN(aC)} m/s²`, `a_e = ${mmN(-2 * aC)} m/s²,  T = ${mmN(T)} N`, isFinite(tEnd) ? `Válido hasta t = ${mmN(tEnd, 3)} s` : ""].filter(Boolean),
      curvas: [...mmBodyCurves(K, effort.id, st(effort, -2 * aC), ["y", "vy"]), ...mmBodyCurves(K, load.id, st(load, aC), ["y", "vy"])]
    };
  },

  pendulo_simple(engine, ctx, K) {
    const { anchor, bob, rope } = ctx;
    const g = K.g;
    const L = (rope.length || anchor.position.dist(bob.position)) / K.ppm;
    const th0 = Math.atan2(bob.position.x - anchor.position.x, bob.position.y - anchor.position.y);
    const w0 = Math.sqrt(g / L);
    const k = Math.sin(Math.abs(th0) / 2);
    const Kk = mmEllipticK(k);
    const T = (4 * Kk) / w0;
    const sgn = th0 < 0 ? -1 : 1;
    // Solución exacta (desde el reposo): θ(t) = 2·arcsen(k·sn(K − ω₀t, k))
    const theta = (t) => sgn * 2 * Math.asin(Math.max(-1, Math.min(1, k * mmJacobi(Kk - w0 * t, k).sn)));
    return {
      variables: [["θ(t)", "ángulo con la vertical"], ["L", "longitud de la cuerda"], ["θ₀", "amplitud (se suelta en reposo)"], ["ω₀ = √(g/L)", "frecuencia angular para ángulos pequeños"]],
      hipotesis: ["Masa puntual y cuerda inextensible sin masa, siempre tensa.", MM_NO_FRICTION, "Se suelta desde el reposo."],
      ecuaciones: ["m·L·θ̈ = −m·g·senθ", "θ̈ + ω₀²·senθ = 0", "Ángulos pequeños: θ̈ + ω₀²·θ = 0"],
      solucion: ["θ(t) = 2·arcsen(k·sn(K(k) − ω₀t, k)),  k = sen(θ₀/2)", "T = 4·K(k)/ω₀ ≈ 2π·√(L/g)·(1 + θ₀²/16)", "Ángulos pequeños: θ(t) ≈ θ₀·cos(ω₀t)"],
      valores: [`L = ${mmN(L)} m,  θ₀ = ${mmN((th0 * 180) / Math.PI, 3)}°`, `ω₀ = ${mmN(w0)} rad/s,  k = ${mmN(k)}`, `T = ${mmN(T)} s  (T₀ = ${mmN((2 * Math.PI) / w0)} s)`],
      curvas: [{ id: rope.id, key: "angle", f: (t) => (theta(t) * 180) / Math.PI }]
    };
  },

  masa_resorte(engine, ctx, K) {
    const { anchor, mass, spring } = ctx;
    const g = K.g, k = spring.stiffness, m = mass.mass;
    const w = Math.sqrt(k / m);
    const yEq = anchor.position.y / K.ppm + spring.restLength / K.ppm + (m * g) / k;
    const u0 = mass.position.y / K.ppm - yEq, v0 = mass.velocity.y / K.ppm;
    const osc = mmOscillator(u0, v0, w);
    const st = (t) => ({ x: mass.position.x / K.ppm, y: yEq + osc.u(t), vx: 0, vy: osc.v(t) });
    const A = Math.hypot(u0, v0 / w);
    return {
      variables: [["y(t)", "posición medida desde el equilibrio"], ["k", "constante del resorte"], ["m", "masa"], ["ω = √(k/m)", "frecuencia angular"], ["A", "amplitud"]],
      hipotesis: ["Resorte ideal sin masa (ley de Hooke).", MM_NO_FRICTION, "Movimiento sólo vertical."],
      ecuaciones: ["m·ÿ = −k·(y + Δ) + m·g,  Δ = m·g/k", "ÿ + ω²·y = 0"],
      solucion: ["y(t) = y₀·cos(ωt) + (v₀/ω)·sen(ωt) = A·cos(ωt + φ)", "T = 2π·√(m/k)", "E = ½·k·A² = constante"],
      valores: [`ω = √(${mmN(k)}/${mmN(m)}) = ${mmN(w)} rad/s,  T = ${mmN((2 * Math.PI) / w)} s`, `Δ = m·g/k = ${mmN((m * g) / k)} m`, `y(t) = ${mmN(A)}·cos(${mmN(w)}·t${Math.abs(v0) > 1e-9 ? " + φ" : ""})  (m)`],
      curvas: mmBodyCurves(K, mass.id, st, ["y", "vy"])
    };
  },

  amortiguado(engine, ctx, K) {
    const { anchor, mass, spring, damper } = ctx;
    const g = K.g, k = spring.stiffness, m = mass.mass, c = damper.coefficient + (engine.defaultDamping || 0);
    const w0 = Math.sqrt(k / m), gamma = c / (2 * m);
    const yEq = anchor.position.y / K.ppm + spring.restLength / K.ppm + (m * g) / k;
    const u0 = mass.position.y / K.ppm - yEq, v0 = mass.velocity.y / K.ppm;
    const osc = mmOscillator(u0, v0, w0, gamma);
    const st = (t) => ({ x: mass.position.x / K.ppm, y: yEq + osc.u(t), vx: 0, vy: osc.v(t) });
    const regime = gamma < w0 - 1e-9 ? "subamortiguado" : gamma <= w0 + 1e-9 ? "crítico" : "sobreamortiguado";
    return {
      variables: [["y(t)", "posición medida desde el equilibrio"], ["c", "coeficiente de amortiguamiento"], ["γ = c/2m", "tasa de amortiguamiento"], ["ω₀ = √(k/m)", "frecuencia natural"], ["ω_d", "frecuencia amortiguada"]],
      hipotesis: ["Resorte ideal (Hooke) y amortiguador viscoso: F = −c·v.", "Movimiento sólo vertical."],
      ecuaciones: ["m·ÿ + c·ẏ + k·y = 0", "ÿ + 2γ·ẏ + ω₀²·y = 0"],
      solucion: ["γ < ω₀: y(t) = e^(−γt)·(A·cos ω_d t + B·sen ω_d t),  ω_d = √(ω₀² − γ²)", "γ = ω₀: y(t) = (A + B·t)·e^(−γt)", "γ > ω₀: y(t) = C₁·e^(r₁t) + C₂·e^(r₂t),  r = −γ ± √(γ² − ω₀²)"],
      valores: [`ω₀ = ${mmN(w0)} rad/s,  γ = ${mmN(c)}/(2·${mmN(m)}) = ${mmN(gamma)} s⁻¹  (${regime})`, gamma < w0 ? `ω_d = ${mmN(Math.sqrt(w0 * w0 - gamma * gamma))} rad/s,  T_d = ${mmN((2 * Math.PI) / Math.sqrt(w0 * w0 - gamma * gamma))} s` : `c_crítico = ${mmN(2 * Math.sqrt(k * m))} N·s/m`, `Amplitud ∝ e^(−${mmN(gamma)}·t)`],
      curvas: mmBodyCurves(K, mass.id, st, ["y", "vy"])
    };
  },

  pendulo_doble(engine, ctx, K) {
    const tel = engine.calculateTelemetry();
    const E0 = tel.totalEnergy;
    return {
      variables: [["θ₁, θ₂", "ángulos de cada varilla con la vertical"], ["L₁, L₂", "longitudes"], ["m₁, m₂", "masas"], ["E", "energía mecánica"]],
      hipotesis: ["Varillas rígidas sin masa y masas puntuales.", MM_NO_FRICTION],
      ecuaciones: ["(m₁+m₂)·L₁·θ̈₁ + m₂·L₂·θ̈₂·cos(θ₁−θ₂) + m₂·L₂·θ̇₂²·sen(θ₁−θ₂) + (m₁+m₂)·g·senθ₁ = 0", "L₂·θ̈₂ + L₁·θ̈₁·cos(θ₁−θ₂) − L₁·θ̇₁²·sen(θ₁−θ₂) + g·senθ₂ = 0"],
      solucion: ["Sin solución analítica: el sistema es caótico y se integra numéricamente.", "E = E_k + E_p = constante", "Ángulos pequeños (L₁ = L₂ = L, m₁ = m₂): ω² = (g/L)·(2 ± √2)"],
      valores: [`E = ${mmN(E0)} J (constante)`],
      curvas: [{ id: "system", key: "em", f: () => E0 }]
    };
  },

  masas_acopladas(engine, ctx, K) {
    const { bodies, modes, eqPos, dir, coupling, orient } = ctx;
    const taut = coupling === "ropes" && orient === "h";
    if (!eqPos || !dir) return null;
    const N = bodies.length;
    // Desplazamientos iniciales a lo largo de la dirección del movimiento (desde el reposo)
    const u0 = bodies.map((b, j) => (((b.position.x - eqPos[j][0]) * dir[0] + (b.position.y - eqPos[j][1]) * dir[1]) / K.ppm));
    const cn = modes.vectors.map((v) => v.reduce((s, x, j) => s + x * u0[j], 0));
    const u = (j, t) => modes.values.reduce((s, w, n) => s + cn[n] * modes.vectors[n][j] * Math.cos(w * t), 0);
    const ud = (j, t) => modes.values.reduce((s, w, n) => s - cn[n] * modes.vectors[n][j] * w * Math.sin(w * t), 0);
    const vertical = dir[1] !== 0;
    const curvas = [];
    bodies.forEach((b, j) => {
      const ex = eqPos[j][0] / K.ppm, ey = eqPos[j][1] / K.ppm;
      if (vertical) curvas.push(...mmBodyCurves(K, b.id, (t) => ({ x: ex, y: ey + dir[1] * u(j, t), vx: 0, vy: dir[1] * ud(j, t) }), ["y", "vy"]));
      else curvas.push(...mmBodyCurves(K, b.id, (t) => ({ x: ex + u(j, t), y: 0, vx: ud(j, t), vy: 0 }), ["x", "vx"]));
    });
    const eq = taut
      ? ["m·ÿⱼ = (T/a)·(yⱼ₊₁ − 2yⱼ + yⱼ₋₁),  y₀ = y_(N+1) = 0  (desplazamiento transversal)", "ωₙ = 2·√(T/(m·a))·sen(nπ / 2(N+1))"]
      : coupling === "springs"
      ? ["m·ẍⱼ = k·(xⱼ₊₁ − 2xⱼ + xⱼ₋₁),  x₀ = x_(N+1) = 0"]
      : coupling === "ropes"
        ? ["m·ẍⱼ = (Tⱼ/l)·(xⱼ₋₁ − xⱼ) − (Tⱼ₊₁/l)·(xⱼ − xⱼ₊₁),  Tⱼ = (N − j + 1)·m·g"]
        : ["m·ẍⱼ = −(m·g/L)·xⱼ + k·(xⱼ₊₁ − 2xⱼ + xⱼ₋₁)  (los extremos tienen un solo vecino)"];
    return {
      variables: [["xⱼ(t)", "desplazamiento de la masa j desde su equilibrio"], ["N", "número de masas"], ["ωₙ", "frecuencia del modo n"], ["uₙ", "forma del modo n (vector propio)"], ["cₙ", "amplitud del modo n"]],
      hipotesis: ["Oscilaciones pequeñas (ecuaciones lineales).", "Resortes ideales y cuerdas inextensibles sin masa.", MM_NO_FRICTION],
      ecuaciones: [...eq, "Forma matricial: m·ẍ = −K·x  ⇒  K·uₙ = m·ωₙ²·uₙ"],
      solucion: ["x(t) = Σₙ cₙ·uₙ·cos(ωₙ·t)  (desde el reposo)", "cₙ = uₙ·x(0)  (proyección sobre cada modo)"],
      valores: [...(taut ? [`T = ${mmN(modes.T)} N,  a = ${mmN(modes.l)} m,  m = ${mmN(bodies[0].mass)} kg`] : []), `ω = ${modes.values.map((w) => mmN(w)).join(", ")} rad/s`, `c = ${cn.map((c) => mmN(Math.abs(c) < 1e-9 ? 0 : c, 3)).join(", ")} m`],
      curvas
    };
  },

  lissajous(engine, ctx, K) {
    const { center, ball, spring } = ctx;
    const m = ball.mass;
    const wx = Math.sqrt(spring.kx / m), wy = Math.sqrt(spring.ky / m);
    const ox = mmOscillator((ball.position.x - center.position.x) / K.ppm, ball.velocity.x / K.ppm, wx);
    const oy = mmOscillator((ball.position.y - center.position.y) / K.ppm, ball.velocity.y / K.ppm, wy);
    const cx = center.position.x / K.ppm, cy = center.position.y / K.ppm;
    const st = (t) => ({ x: cx + ox.u(t), y: cy + oy.u(t), vx: ox.v(t), vy: oy.v(t) });
    return {
      variables: [["x(t), y(t)", "posición respecto al centro"], ["kₓ, k_y", "constantes del resorte en cada eje"], ["ωₓ, ω_y", "frecuencias angulares"], ["δ", "desfase"]],
      hipotesis: ["Oscilador bidimensional con fuerzas independientes en cada eje.", MM_NO_FRICTION, "Sin gravedad."],
      ecuaciones: ["m·ẍ = −kₓ·x", "m·ÿ = −k_y·y"],
      solucion: ["x(t) = A·sen(ωₓt + δ),  ωₓ = √(kₓ/m)", "y(t) = B·sen(ω_y t),  ω_y = √(k_y/m)", "Figura cerrada si ωₓ/ω_y es racional"],
      valores: [`ωₓ = ${mmN(wx)} rad/s,  ω_y = ${mmN(wy)} rad/s,  ωₓ/ω_y = ${mmN(wx / wy, 3)}`, `Tₓ = ${mmN((2 * Math.PI) / wx)} s,  T_y = ${mmN((2 * Math.PI) / wy)} s`],
      curvas: mmBodyCurves(K, ball.id, st)
    };
  },

  choques(engine, ctx, K) {
    const { A, B } = ctx;
    const mA = A.mass, mB = B.mass, e = engine.restitution;
    const vA = A.velocity.x / K.ppm, vB = B.velocity.x / K.ppm;
    const vA2 = (mA * vA + mB * vB - mB * e * (vA - vB)) / (mA + mB);
    const vB2 = (mA * vA + mB * vB + mA * e * (vA - vB)) / (mA + mB);
    const gap = (B.position.x - A.position.x - A.radius - B.radius) / K.ppm;
    const tc = vA - vB > 1e-9 ? gap / (vA - vB) : Infinity;
    const p = mA * vA + mB * vB;
    const ek0 = 0.5 * mA * vA * vA + 0.5 * mB * vB * vB, ek1 = 0.5 * mA * vA2 * vA2 + 0.5 * mB * vB2 * vB2;
    // En la hoja finita el modelo vale hasta que uno de los dos llega a una pared
    let tWall = Infinity;
    if (K.walls) {
      const wallTime = (b, v0, v1) => {
        const x0 = b.position.x / K.ppm, xc = x0 + v0 * Math.min(tc, 1e9);
        const lim = (v) => (v > 0 ? (K.walls.x1 - b.radius) / K.ppm : (K.walls.x0 + b.radius) / K.ppm);
        const before = Math.abs(v0) > 1e-9 ? (lim(v0) - x0) / v0 : Infinity;
        if (before < tc) return before;
        return isFinite(tc) && Math.abs(v1) > 1e-9 ? tc + (lim(v1) - xc) / v1 : Infinity;
      };
      tWall = Math.min(wallTime(A, vA, vA2), wallTime(B, vB, vB2));
    }
    const ok = (t) => t < tWall;
    return {
      variables: [["v_A, v_B", "velocidades antes del choque"], ["v'_A, v'_B", "velocidades después"], ["m_A, m_B", "masas"], ["e", "coeficiente de restitución"], ["p", "momento lineal total"]],
      hipotesis: ["Choque frontal en una dimensión.", "Sin fuerzas externas horizontales (mesa de aire, μ = 0).", "El choque dura un instante."],
      ecuaciones: ["m_A·v_A + m_B·v_B = m_A·v'_A + m_B·v'_B", "v'_B − v'_A = −e·(v_B − v_A)"],
      solucion: ["v'_A = (m_A·v_A + m_B·v_B − m_B·e·(v_A − v_B)) / (m_A + m_B)", "v'_B = (m_A·v_A + m_B·v_B + m_A·e·(v_A − v_B)) / (m_A + m_B)", "ΔE_k = −½·(m_A·m_B/(m_A+m_B))·(1 − e²)·(v_A − v_B)²"],
      valores: [`p = ${mmN(p)} kg·m/s (constante),  e = ${mmN(e)}`, `v'_A = ${mmN(vA2)} m/s,  v'_B = ${mmN(vB2)} m/s`, isFinite(tc) ? `Choque en t = ${mmN(tc, 3)} s;  E_k: ${mmN(ek0)} → ${mmN(ek1)} J` : "No chocan"],
      curvas: [
        { id: "system", key: "px", f: (t) => (ok(t) ? p : null) },
        { id: "system", key: "ek", f: (t) => (ok(t) ? (t < tc ? ek0 : ek1) : null) },
        { id: A.id, key: "vx", f: (t) => (ok(t) ? (t < tc ? vA : vA2) : null) },
        { id: B.id, key: "vx", f: (t) => (ok(t) ? (t < tc ? vB : vB2) : null) }
      ]
    };
  },

  cuna_newton(engine, ctx, K) {
    const E0 = engine.calculateTelemetry().totalEnergy;
    const elastic = engine.restitution >= 0.999 && !(engine.defaultDamping > 0);
    return {
      variables: [["vᵢ", "velocidad de cada esfera"], ["m", "masa de cada esfera (iguales)"], ["e", "coeficiente de restitución"]],
      hipotesis: ["Esferas iguales, alineadas y apenas separadas.", "Choques elásticos (e = 1) y sucesivos, de dos en dos.", "Péndulos ideales sin rozamiento."],
      ecuaciones: ["Σ m·v antes = Σ m·v después", "Σ ½·m·v² antes = Σ ½·m·v² después"],
      solucion: ["Choque de dos masas iguales con e = 1: v'₁ = v₂,  v'₂ = v₁ (intercambian velocidades)", "Sale la última esfera con la velocidad de la primera", "E_mecánica = constante"],
      valores: [`E = ${mmN(E0)} J${elastic ? " (constante)" : ""},  e = ${mmN(engine.restitution)}`],
      curvas: elastic ? [{ id: "system", key: "em", f: () => E0 }] : []
    };
  },

  orbita(engine, ctx, K) {
    const { star, planet } = ctx;
    const mu = star.mu;
    const sx = star.position.x / K.ppm, sy = star.position.y / K.ppm;
    const kp = mmKepler([planet.position.x / K.ppm - sx, planet.position.y / K.ppm - sy], [planet.velocity.x / K.ppm, planet.velocity.y / K.ppm], mu);
    const base = {
      variables: [["r(t)", "posición del planeta respecto a la estrella"], ["GM", "parámetro gravitatorio de la estrella"], ["a", "semieje mayor"], ["e", "excentricidad"], ["T", "periodo"]],
      hipotesis: ["La estrella es mucho más masiva y queda fija.", "Sólo actúa la gravedad de Newton (problema de dos cuerpos).", "Masas puntuales."],
      ecuaciones: ["m·r̈ = −G·M·m·r / r³", "Se conservan E = ½·m·v² − G·M·m/r y L = m·r × v"],
      solucion: ["Cónica: r(φ) = a·(1 − e²) / (1 + e·cos(φ − φ₀))", "T = 2π·√(a³/(G·M))", "Posición en el tiempo: ecuación de Kepler  M = E − e·senE"]
    };
    if (!kp) return { ...base, valores: [`GM = ${mmN(mu)} m³/s²`, "E ≥ 0: órbita abierta"], curvas: [] };
    const st = (t) => { const s = kp.state(t); return { x: sx + s.x, y: sy + s.y, vx: s.vx, vy: s.vy }; };
    return { ...base, valores: [`GM = ${mmN(mu)} m³/s²`, `a = ${mmN(kp.a)} m,  e = ${mmN(kp.e, 3)}`, `T = ${mmN(kp.T)} s`], curvas: mmBodyCurves(K, planet.id, st, undefined, planet.radius) };
  },

  arquimedes(engine, ctx, K) {
    const rhoF = ctx.tank.density, g = K.g;
    const valores = [`ρ_f = ${mmN(rhoF)} kg/m³`];
    for (const b of ctx.balls) {
      const R = b.radius / K.ppm;
      const V = (4 / 3) * Math.PI * R ** 3;
      const rho = b.mass / V;
      valores.push(`${b.label}: ρ = ${mmN(rho)} kg/m³ → ${rho < rhoF ? `flota, V_sum/V = ${mmN(rho / rhoF, 3)}` : `se hunde, peso aparente = ${mmN((b.mass - rhoF * V) * g)} N`}`);
    }
    return {
      variables: [["E", "empuje"], ["ρ_f", "densidad del fluido"], ["ρ", "densidad del cuerpo"], ["V_sum", "volumen sumergido"], ["V", "volumen del cuerpo"]],
      hipotesis: ["Fluido en reposo, incompresible y de densidad uniforme.", "La presión crece con la profundidad: p = p₀ + ρ_f·g·h.", "Las esferas son rígidas."],
      ecuaciones: ["E = ρ_f·V_sum·g", "m·ÿ = E − m·g  (más el rozamiento del fluido)"],
      solucion: ["Equilibrio flotando: ρ_f·V_sum = m  ⇒  V_sum/V = ρ/ρ_f", "Si ρ > ρ_f se hunde: peso aparente = (m − ρ_f·V)·g"],
      valores,
      curvas: []
    };
  },

  coulomb(engine, ctx, K) {
    const { anchor, left, right } = ctx;
    const g = K.g, L = ctx.L / K.ppm, m = right.mass;
    const th = solveChargedPendulum(L, m, g, left.charge, right.charge);
    const d = 2 * L * Math.sin(th);
    const F = (K_COULOMB * left.charge * 1e-6 * right.charge * 1e-6) / (d * d);
    const xEq = anchor.position.x + L * Math.sin(th) * K.ppm;
    return {
      variables: [["θ", "ángulo de cada hilo con la vertical"], ["d", "distancia entre las cargas"], ["q₁, q₂", "cargas"], ["m", "masa de cada esfera"], ["T", "tensión del hilo"]],
      hipotesis: ["Cargas puntuales y hilos inextensibles sin masa.", "Equilibrio estático (el amortiguamiento frena la oscilación).", "Ley de Coulomb en el vacío."],
      ecuaciones: ["T·senθ = k·q₁·q₂ / d²", "T·cosθ = m·g", "d = 2·L·senθ"],
      solucion: ["tanθ·(2L·senθ)² = k·q₁·q₂ / (m·g)  (se resuelve numéricamente)", "Ángulos pequeños: θ ≈ (k·q₁·q₂ / (4·m·g·L²))^(1/3)"],
      valores: [`θ = ${mmN((th * 180) / Math.PI, 3)}°,  d = ${mmN(d)} m`, `F = ${mmN(F)} N,  T = ${mmN((m * g) / Math.cos(th))} N`],
      curvas: [{ id: right.id, key: "x", f: () => K.X(xEq) }]
    };
  },

  lineas_campo(engine, ctx, K) {
    const { qp, qn, test } = ctx;
    const V = (x, y) => [qp, qn].reduce((s, q) => s + (K_COULOMB * q.charge * 1e-6) / Math.max(1e-6, Math.hypot(x - q.position.x, y - q.position.y) / K.ppm), 0);
    const V0 = V(test.position.x, test.position.y);
    return {
      variables: [["E(r)", "campo eléctrico"], ["V(r)", "potencial"], ["Qᵢ", "cargas fuente (fijas)"], ["q, m", "carga y masa de prueba"]],
      hipotesis: ["Cargas fuente puntuales y fijas.", "Electrostática: la carga de prueba no altera el campo.", "Sin gravedad ni rozamiento."],
      ecuaciones: ["E(r) = Σ k·Qᵢ·(r − rᵢ) / |r − rᵢ|³", "V(r) = Σ k·Qᵢ / |r − rᵢ|", "m·r̈ = q·E(r)"],
      solucion: ["Sin solución cerrada: se integra numéricamente.", "Se conserva ½·m·v² + q·V(r)  ⇒  v(r) = √(v₀² + 2q·(V₀ − V(r))/m)"],
      valores: [`Q = ${mmN(qp.charge)} μC, ${mmN(qn.charge)} μC;  q = ${mmN(test.charge)} μC`, `V₀ = ${mmN(V0)} V`],
      curvas: []
    };
  },

  capacitancia(engine, ctx) {
    const c = ctx.cap;
    const A = c.areaMM2 * 1e-6, d = c.gapMM * 1e-3;
    const C0 = (8.854e-12 * A) / d;
    return {
      variables: [["C", "capacidad"], ["A", "área de las placas"], ["d", "separación"], ["κ", "constante dieléctrica"], ["ε₀", "permitividad del vacío"]],
      hipotesis: ["Placas planas y paralelas con d mucho menor que su tamaño.", "Campo uniforme entre las placas, sin efectos de borde.", "Dieléctrico lineal que llena el hueco."],
      ecuaciones: ["Gauss: E = σ/(κ·ε₀),  σ = Q/A", "V = E·d", "C = Q/V"],
      solucion: ["C = κ·ε₀·A / d", "C ∝ A,  C ∝ 1/d"],
      valores: [`A = ${mmN(A)} m²,  d = ${mmN(d)} m`, `C (aire) = ${mmN(C0 * 1e12)} pF`],
      curvas: []
    };
  },

  deflexion_electrica(engine, ctx, K) {
    const { field, p } = ctx;
    const q = p.charge * 1e-6, qm = q / p.mass;
    const E = [field.magnitude * field.dir.x, field.magnitude * field.dir.y];
    const box = { x0: field.x / K.ppm, x1: (field.x + field.width) / K.ppm, y0: field.y / K.ppm, y1: (field.y + field.height) / K.ppm };
    const st = mmFieldPath([p.position.x / K.ppm, p.position.y / K.ppm], [p.velocity.x / K.ppm, p.velocity.y / K.ppm], qm, E, 0, box);
    const L = field.width / K.ppm, v0 = p.velocity.mag() / K.ppm, a = qm * field.magnitude;
    return {
      variables: [["x(t), y(t)", "posición de la partícula"], ["v₀", "velocidad de entrada"], ["E", "campo entre las placas"], ["q, m", "carga y masa"], ["L", "longitud de las placas"]],
      hipotesis: ["Campo uniforme sólo entre las placas.", "Sin gravedad.", "Velocidades no relativistas."],
      ecuaciones: ["m·ẍ = 0", "m·ÿ = q·E  (entre las placas)"],
      solucion: ["x(t) = x₀ + v₀·t", "y(t) = y_entrada + ½·(qE/m)·(t − t_entrada)²", "Δy = q·E·L² / (2·m·v₀²);  fuera, línea recta"],
      valores: [`a = qE/m = ${mmN(a)} m/s²`, `t_placas = L/v₀ = ${mmN(L / v0)} s`, `Δy = ${mmN((a * L * L) / (2 * v0 * v0))} m`],
      curvas: mmBodyCurves(K, p.id, st, undefined, p.radius)
    };
  },

  ciclotron(engine, ctx, K) {
    const { field, p } = ctx;
    const q = p.charge * 1e-6, qm = q / p.mass;
    const box = { x0: field.x / K.ppm, x1: (field.x + field.width) / K.ppm, y0: field.y / K.ppm, y1: (field.y + field.height) / K.ppm };
    const st = mmFieldPath([p.position.x / K.ppm, p.position.y / K.ppm], [p.velocity.x / K.ppm, p.velocity.y / K.ppm], qm, [0, 0], field.bz, box);
    const v = p.velocity.mag() / K.ppm, w = Math.abs(qm * field.bz);
    return {
      variables: [["v(t)", "velocidad (gira, con módulo constante)"], ["B", "campo magnético perpendicular"], ["q, m", "carga y masa"], ["r", "radio de la órbita"], ["ω", "frecuencia de ciclotrón"]],
      hipotesis: ["Campo B uniforme y perpendicular al plano.", "Sin gravedad ni rozamiento.", "Velocidades no relativistas."],
      ecuaciones: ["m·dv/dt = q·v × B", "m·v̇ₓ = q·B·v_y,   m·v̇_y = −q·B·vₓ"],
      solucion: ["vₓ(t) = v₀·cos(ωt),  v_y(t) = ∓v₀·sen(ωt),  ω = |q|·B/m", "Movimiento circular uniforme: r = m·v/(|q|·B)", "T = 2π·m/(|q|·B), independiente de v"],
      valores: [`ω = ${mmN(w)} rad/s,  T = ${mmN((2 * Math.PI) / w)} s`, `r = ${mmN(v / w)} m`],
      curvas: mmBodyCurves(K, p.id, st, undefined, p.radius)
    };
  },

  selector_velocidades(engine, ctx, K) {
    const { ef, bf, p } = ctx;
    const q = p.charge * 1e-6, qm = q / p.mass;
    const E = [ef.magnitude * ef.dir.x, ef.magnitude * ef.dir.y];
    const box = { x0: ef.x / K.ppm, x1: (ef.x + ef.width) / K.ppm, y0: ef.y / K.ppm, y1: (ef.y + ef.height) / K.ppm };
    const st = mmFieldPath([p.position.x / K.ppm, p.position.y / K.ppm], [p.velocity.x / K.ppm, p.velocity.y / K.ppm], qm, E, bf.bz, box);
    const v = p.velocity.mag() / K.ppm;
    return {
      variables: [["v", "velocidad de la partícula"], ["E", "campo eléctrico"], ["B", "campo magnético"], ["q, m", "carga y masa"]],
      hipotesis: ["Campos E y B uniformes y cruzados, en la misma región.", "Sin gravedad.", "Velocidades no relativistas."],
      ecuaciones: ["m·dv/dt = q·(E + v × B)"],
      solucion: ["Con v = E/B la fuerza neta es cero y pasa sin desviarse", "En general: deriva v_d = E/B más un giro de frecuencia ω = |q|·B/m (cicloide)"],
      valores: [`E/B = ${mmN(ef.magnitude / Math.abs(bf.bz))} m/s,  v₀ = ${mmN(v)} m/s`, `ω = ${mmN(Math.abs(qm * bf.bz))} rad/s`],
      curvas: mmBodyCurves(K, p.id, st, ["y", "vy"], p.radius)
    };
  },

  cuerda_tensa(engine, ctx, K) {
    const s = ctx.s;
    const L = s.length / K.ppm, v = s.speed;
    return {
      variables: [["y(x, t)", "desplazamiento transversal de la cuerda"], ["T", "tensión"], ["μ", "densidad lineal"], ["v = √(T/μ)", "rapidez de las ondas"], ["L", "longitud"]],
      hipotesis: ["Cuerda flexible con tensión uniforme.", "Desplazamientos pequeños (ecuación lineal).", "Sin rozamiento."],
      ecuaciones: ["∂²y/∂t² = v²·∂²y/∂x²", "v = √(T/μ)"],
      solucion: ["d'Alembert: y(x, t) = f(x − v·t) + g(x + v·t)", "Extremos fijos: y = 2A·sen(kₙx)·cos(ωₙt),  kₙ = nπ/L", "fₙ = n·v/(2L),  λₙ = 2L/n"],
      valores: [`T = ${mmN(s.tension)} N,  μ = ${mmN(s.mu)} kg/m  ⇒  v = ${mmN(v)} m/s`, `L = ${mmN(L)} m,  f₁ = ${mmN(v / (2 * L))} Hz`, `f = ${mmN(s.frequency)} Hz  ⇒  λ = ${mmN(v / s.frequency)} m`],
      curvas: []
    };
  },

  cubeta_ondas(engine, ctx) {
    const t = ctx.tank;
    return {
      variables: [["h(x, y, t)", "altura de la superficie"], ["c", "rapidez de las ondas"], ["f", "frecuencia de las fuentes"], ["λ = c/f", "longitud de onda"], ["Δr", "diferencia de caminos"]],
      hipotesis: ["Ondas lineales: se superponen sumando.", "Medio uniforme (c constante).", "Fuentes puntuales en fase."],
      ecuaciones: ["∂²h/∂t² = c²·∇²h"],
      solucion: ["h = Σᵢ (A/√rᵢ)·sen(k·rᵢ − ωt),  k = 2π/λ", "Constructiva: Δr = m·λ;  destructiva: Δr = (m + ½)·λ", "Dos fuentes a distancia d: d·senθₘ = m·λ"],
      valores: [`c = ${mmN(t.speed)} m/s,  f = ${mmN(t.frequency)} Hz`, `λ = ${mmN(t.wavelength)} m`],
      curvas: []
    };
  }
};

/** Modelo del experimento cargado (null si no tiene) */
export function labModel(engine, id, ctx) {
  const fn = LAB_MODELS[id];
  if (!fn || !ctx) return null;
  try {
    return fn(engine, ctx, mmKit(engine));
  } catch (err) {
    return null;
  }
}
