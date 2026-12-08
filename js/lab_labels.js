/**
 * ============================================================================
 * lab_labels.js — Capa de rótulos legibles y sin obstrucciones
 *
 * Durante el dibujo de la escena, todo texto del lienzo se captura en lugar de
 * pintarse. Al final del fotograma se resuelve su ubicación:
 *  - se dibuja por encima de todos los objetos, con fondo blanco translúcido;
 *  - en coordenadas de pantalla y con un tamaño mínimo legible (independiente del zoom);
 *  - se recoloca alrededor de su punto de anclaje para no solaparse con cuerpos,
 *    conectores, vectores, paneles flotantes ni con otros rótulos (línea guía si se desplaza);
 *  - los rótulos secundarios (marcas de ejes, niveles de equipotenciales) se omiten si no caben.
 * ============================================================================
 */

import { Vector2D } from "./vector.js";
import { Renderer } from "./renderer.js";

const DEFAULT_POLICY = { priority: 2, movable: true, droppable: false, maxShift: 220 };

function parseFontPx(font) {
  const m = /(\d+(?:\.\d+)?)px/.exec(font || "");
  return m ? parseFloat(m[1]) : 10;
}

function withFontPx(font, px) {
  return (font || '10px monospace').replace(/(\d+(?:\.\d+)?)px/, `${px.toFixed(2)}px`);
}

/* ---------------------- geometría de colisiones (pantalla) ---------------------- */
function rectsOverlap(a, b) {
  return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
}

function rectCircle(r, c) {
  const cx = Math.max(r.x, Math.min(c.x, r.x + r.w));
  const cy = Math.max(r.y, Math.min(c.y, r.y + r.h));
  return (cx - c.x) * (cx - c.x) + (cy - c.y) * (cy - c.y) < c.r * c.r;
}

function segSegDist(ax, ay, bx, by, cx, cy, dx, dy) {
  const pd = (px, py, x1, y1, x2, y2) => {
    const vx = x2 - x1, vy = y2 - y1;
    const L = vx * vx + vy * vy;
    const t = L > 0 ? Math.max(0, Math.min(1, ((px - x1) * vx + (py - y1) * vy) / L)) : 0;
    const qx = x1 + t * vx - px, qy = y1 + t * vy - py;
    return Math.sqrt(qx * qx + qy * qy);
  };
  const cross = (x1, y1, x2, y2, x3, y3) => (x2 - x1) * (y3 - y1) - (y2 - y1) * (x3 - x1);
  const d1 = cross(ax, ay, bx, by, cx, cy), d2 = cross(ax, ay, bx, by, dx, dy);
  const d3 = cross(cx, cy, dx, dy, ax, ay), d4 = cross(cx, cy, dx, dy, bx, by);
  if (((d1 > 0) !== (d2 > 0)) && ((d3 > 0) !== (d4 > 0))) return 0;
  return Math.min(pd(ax, ay, cx, cy, dx, dy), pd(bx, by, cx, cy, dx, dy), pd(cx, cy, ax, ay, bx, by), pd(dx, dy, ax, ay, bx, by));
}

function rectSegment(r, s) {
  const inside = (x, y) => x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h;
  if (inside(s.x1, s.y1) || inside(s.x2, s.y2)) return true;
  const e = [
    [r.x, r.y, r.x + r.w, r.y], [r.x + r.w, r.y, r.x + r.w, r.y + r.h],
    [r.x + r.w, r.y + r.h, r.x, r.y + r.h], [r.x, r.y + r.h, r.x, r.y]
  ];
  for (const [x1, y1, x2, y2] of e) {
    if (segSegDist(s.x1, s.y1, s.x2, s.y2, x1, y1, x2, y2) < s.t) return true;
  }
  return false;
}

Object.assign(Renderer.prototype, {
  /** Inicia la captura de rótulos: ctx.fillText deja de pintar y encola el texto */
  beginLabelCapture() {
    const ctx = this.ctx;
    this._labels = [];
    this._arrowObstacles = [];
    this._labelPolicy = { ...DEFAULT_POLICY };
    this._labelExempt = false;
    if (!this._origFillText) this._origFillText = CanvasRenderingContext2D.prototype.fillText;
    const self = this;
    ctx._labelSink = this;
    ctx.fillText = function (text, x, y, maxW) {
      if (self._labelExempt) return self._origFillText.call(this, text, x, y, maxW);
      self._captureText(String(text), x, y);
    };
  },

  endLabelCapture() {
    const ctx = this.ctx;
    delete ctx.fillText;
    ctx._labelSink = null;
  },

  /** Ejecuta fn con una política de rótulos concreta */
  withLabelPolicy(policy, fn) {
    const prev = this._labelPolicy;
    this._labelPolicy = { ...DEFAULT_POLICY, ...policy };
    try {
      return fn();
    } finally {
      this._labelPolicy = prev;
    }
  },

  /** Ejecuta fn pintando el texto inmediatamente (glifos internos de un objeto: "M", "+", "−") */
  withExemptText(fn) {
    const prev = this._labelExempt;
    this._labelExempt = true;
    try {
      return fn();
    } finally {
      this._labelExempt = prev;
    }
  },

  _screenFromMatrix(m, x, y) {
    const d = this.dpr || 1;
    return { x: (m.a * x + m.c * y + m.e) / d, y: (m.b * x + m.d * y + m.f) / d };
  },

  _captureText(text, x, y) {
    if (!text || !text.trim()) return;
    const ctx = this.ctx;
    const m = ctx.getTransform();
    const scale = Math.hypot(m.a, m.b) / (this.dpr || 1);
    let pol = this._labelPolicy || DEFAULT_POLICY;
    // Rótulos esenciales del sistema de referencia: el origen y el nivel cero nunca se omiten
    if (pol.refFrame && (/^Ep/.test(text) || text === "(0, 0)")) {
      pol = { ...pol, priority: 4, droppable: false, movable: true, maxShift: 150, border: true };
    }
    this._labels.push({
      kind: "text",
      text,
      anchor: this._screenFromMatrix(m, x, y),
      local: { x, y },
      matrix: m,
      scale,
      font: ctx.font,
      color: typeof ctx.fillStyle === "string" ? ctx.fillStyle : "#111111",
      align: ctx.textAlign,
      baseline: ctx.textBaseline,
      ...pol,
      seq: this._labels.length
    });
  },

  /** Encola un recuadro de varias líneas (lecturas de instrumentos) */
  queueBox(x, y, lines, opts = {}) {
    const ctx = this.ctx;
    const m = ctx.getTransform();
    const pol = this._labelPolicy || DEFAULT_POLICY;
    this._labels.push({
      kind: "box",
      lines,
      anchor: this._screenFromMatrix(m, x, y),
      alignRight: !!opts.alignRight,
      font: opts.font || '9px "SF Mono", monospace',
      color: opts.color || "#111111",
      ...pol,
      priority: opts.priority !== undefined ? opts.priority : Math.max(3, pol.priority),
      maxShift: opts.maxShift || 420,
      // Recuadros fijos (lecturas de la fotopuerta): no se desplazan al abrir menús ni ventanas
      ...(opts.fixed ? { movable: false, droppable: false } : {}),
      seq: this._labels.length
    });
  },

  /** Registra un vector dibujado como obstáculo (los rótulos no deben taparlo) */
  addArrowObstacle(x1, y1, x2, y2, width) {
    const m = this.ctx.getTransform();
    const a = this._screenFromMatrix(m, x1, y1);
    const b = this._screenFromMatrix(m, x2, y2);
    this._arrowObstacles.push({ x1: a.x, y1: a.y, x2: b.x, y2: b.y, t: Math.max(2, width * 0.5 + 1.5) });
  },

  /* ---------------------- obstáculos de la escena ---------------------- */
  _collectObstacles(engine) {
    const z = this.camera.zoom;
    const S = (p) => ({ x: p.x * z + this.camera.x, y: p.y * z + this.camera.y });
    const circles = [];
    const segs = [...(this._arrowObstacles || [])];
    const rects = [];
    const seg = (a, b, t) => {
      const A = S(a), B = S(b);
      segs.push({ x1: A.x, y1: A.y, x2: B.x, y2: B.y, t });
    };
    for (const n of engine.nodes) {
      const c = S(n.position);
      if (n.type === "body") circles.push({ x: c.x, y: c.y, r: ((n.radius || 20) + 3) * z });
      else if (n.type === "pulley") circles.push({ x: c.x, y: c.y, r: ((n.radius || 22) + 5) * z });
      else if (n.type === "charge" || n.type === "attractor") circles.push({ x: c.x, y: c.y, r: ((n.radius || 15) + 3) * z });
      else if (n.type === "anchor") circles.push({ x: c.x, y: c.y, r: 16 * z });
      else if (n.type === "slider") {
        circles.push({ x: c.x, y: c.y, r: 26 * z });
        const ends = n.getRailEndpoints ? n.getRailEndpoints() : null;
        if (ends) seg(ends.p1, ends.p2, 5 * z);
      }
    }
    for (const c of engine.connectors) {
      if (c.nodes && c.nodes.length > 2) {
        for (let i = 0; i < c.nodes.length - 1; i++) seg(c.nodes[i].position, c.nodes[i + 1].position, 3 * z);
      } else if (c.nodeA && c.nodeB) {
        const t = c.type === "spring" ? 13 : (c.type === "damper" ? 10 : 3);
        seg(c.nodeA.position, c.nodeB.position, t * z);
      }
    }
    for (const inst of engine.instruments) {
      if (inst.type === "photogate") {
        const { p1, p2 } = inst.getEnds();
        seg(p1, p2, 8 * z);
      } else if (inst.type === "ruler") {
        seg(inst.p1, inst.p2, 6 * z);
      } else if (inst.type === "launcher") {
        const c = S(inst.position);
        circles.push({ x: c.x, y: c.y, r: 26 * z });
        seg(inst.position, inst.getMuzzle(), 9 * z);
      } else if (inst.type === "string") {
        const ppm = engine.pixelsPerMeter;
        const step = Math.max(1, Math.floor(inst.segments / 30));
        for (let i = 0; i < inst.segments; i += step) {
          seg(inst.pointAt(i, ppm), inst.pointAt(Math.min(inst.segments, i + step), ppm), 4 * z);
        }
        const g = S(new Vector2D(inst.x0 - 23, inst.y0 - 22));
        rects.push({ x: g.x, y: g.y, w: 30 * z, h: 44 * z });
      }
    }
    // Paneles flotantes visibles, barra de herramientas, zoom y leyenda
    if (typeof document !== "undefined") {
      const cr = this.canvas.getBoundingClientRect();
      document.querySelectorAll(".hud-panel:not(.is-hidden), .time-bar, .toolbar, .zoom-controls, .history-controls, .cursor-coords-pill:not(.is-hidden), .dropdown.is-open .dropdown-menu").forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.width > 0 && r.height > 0) rects.push({ x: r.left - cr.left - 3, y: r.top - cr.top - 3, w: r.width + 6, h: r.height + 6, hud: true });
      });
    }
    if (this._legendRect) rects.push({ ...this._legendRect, hud: true });
    // Cajas envolventes para el descarte rápido
    for (const sg of segs) {
      sg.bx = Math.min(sg.x1, sg.x2) - sg.t; sg.by = Math.min(sg.y1, sg.y2) - sg.t;
      sg.bw = Math.abs(sg.x2 - sg.x1) + 2 * sg.t; sg.bh = Math.abs(sg.y2 - sg.y1) + 2 * sg.t;
    }
    return { circles, segs, rects };
  },

  /* ---------------------- medición de los rótulos ---------------------- */
  _measureLabel(L) {
    const ctx = this.ctx;
    const z = this.camera.zoom;
    if (L.kind === "box") {
      const base = parseFontPx(L.font);
      const px = Math.max(9, Math.min(base * 1.15, base * Math.max(z, 1)));
      L.drawFont = withFontPx(L.font, px);
      ctx.font = L.drawFont;
      const lh = px + 3;
      L.w = Math.max(...L.lines.map((s) => ctx.measureText(s).width)) + 10;
      L.h = L.lines.length * lh + 6;
      L.lh = lh;
      L.px = px;
      L.ox = L.alignRight ? -L.w : 0;
      L.oy = 0;
      return;
    }
    const base = parseFontPx(L.font);
    if (L.movable) {
      const px = Math.max(9, Math.min(base * 1.2, base * L.scale));
      L.drawFont = withFontPx(L.font, px);
      L.px = px;
    } else {
      L.drawFont = L.font;
      L.px = base * L.scale;
    }
    ctx.font = withFontPx(L.font, L.movable ? L.px : base);
    const tw = ctx.measureText(L.text).width * (L.movable ? 1 : L.scale);
    const pad = 2;
    L.w = tw + pad * 2;
    L.h = L.px + pad * 2;
    // Desplazamiento del rectángulo respecto al punto de anclaje según la alineación original
    const align = L.align === "center" ? -tw / 2 : (L.align === "right" || L.align === "end" ? -tw : 0);
    const bl = L.baseline;
    const vy = bl === "top" || bl === "hanging" ? 0 : bl === "middle" ? -L.px / 2 : (bl === "bottom" || bl === "ideographic" ? -L.px : -L.px * 0.8);
    L.ox = align - pad;
    L.oy = vy - pad;
  },

  /* ---------------------- ubicación y dibujo ---------------------- */
  layoutAndDrawLabels(engine) {
    const labels = this._labels || [];
    if (labels.length === 0) return;
    const ctx = this.ctx;
    const W = this.width;
    const H = this.height;
    const obs = this._collectObstacles(engine);
    for (const L of labels) this._measureLabel(L);

    const order = labels.slice().sort((a, b) => b.priority - a.priority || a.seq - b.seq);
    // Auditoría del fotograma (consultable en renderer.labelAudit): rótulos visibles, omitidos y en conflicto
    const audit = { total: labels.length, visible: 0, dropped: 0, hidden: 0, colliding: [] };
    this.labelAudit = audit;
    const placed = [];
    // Coste de colisión de un rectángulo; se detiene en cuanto supera "limit" (no puede mejorar)
    const hits = (r, limit = Infinity) => {
      let n = 0;
      if (r.x < 2 || r.y < 2 || r.x + r.w > W - 2 || r.y + r.h > H - 2) n += 4;
      for (const q of obs.rects) { if (rectsOverlap(r, q)) { n += q.hud ? 4 : 2; if (n >= limit) return n; } }
      for (const p of placed) { if (rectsOverlap(r, p.rect)) { n += 3; if (n >= limit) return n; } }
      for (const c of obs.circles) {
        if (c.x + c.r < r.x || c.x - c.r > r.x + r.w || c.y + c.r < r.y || c.y - c.r > r.y + r.h) continue;
        if (rectCircle(r, c)) { n += 2; if (n >= limit) return n; }
      }
      for (const sg of obs.segs) {
        if (sg.bx > r.x + r.w || sg.bx + sg.bw < r.x || sg.by > r.y + r.h || sg.by + sg.bh < r.y) continue;
        if (rectSegment(r, sg)) { n += 1; if (n >= limit) return n; }
      }
      return n;
    };
    // Identidad estable de cada rótulo entre fotogramas (texto sin cifras + nº de aparición)
    const prevState = this._labelState || new Map();
    const nextState = new Map();
    const seen = new Map();
    for (const L of labels) {
      // Se usa el nombre de la magnitud (texto antes de la primera cifra) para que un cambio de unidad
      // (mN → N) o de formato no se interprete como un rótulo nuevo
      const raw = L.kind === "box" ? L.lines[0] : L.text;
      const head = raw.split(/[-+]?\d/)[0].replace(/[=≈\s]+$/, "").trim();
      const base = (L.kind === "box" ? "B:" : "T:") + (head.length >= 1 ? head : raw.replace(/[-+]?\d+([.,]\d+)?/g, "#").replace(/\s*[a-zA-Zµ°²³/·]+\s*$/, ""));
      L.baseKey = base;
      if (!seen.has(base)) seen.set(base, []);
      seen.get(base).push(L);
    }
    // Rótulos homónimos (p. ej. "ΣF" de varios cuerpos): cada uno hereda el estado del rótulo anterior
    // cuyo anclaje estaba más cerca, así no intercambian posiciones cuando cambia el orden de dibujo
    for (const [base, group] of seen) {
      const free = [];
      for (const [k, v] of prevState) if (k.startsWith(base + "|") && v.anchor) free.push({ k, a: v.anchor });
      const used = new Set();
      let next = 1;
      for (const L of group) {
        let bestK = null, bestD = 80;
        for (const f of free) {
          if (used.has(f.k)) continue;
          const d = Math.hypot(f.a.x - L.anchor.x, f.a.y - L.anchor.y);
          if (d < bestD) { bestD = d; bestK = f.k; }
        }
        if (bestK) used.add(bestK);
        else {
          // Sin antecesor: primer número libre (que no herede el estado de otro rótulo cercano)
          while (used.has(base + "|" + next) || free.some((f) => f.k === base + "|" + next && !used.has(f.k))) next++;
          bestK = base + "|" + next++;
          used.add(bestK);
        }
        L.key = bestK;
      }
    }
    // Estabilidad temporal (evita que los rótulos "tiemblen" al animar):
    //  · histéresis: se conserva la posición del fotograma anterior mientras siga siendo aceptable;
    //    sólo se cambia si queda claramente tapada, y se vuelve a la natural tras varios fotogramas libre;
    //  · el desplazamiento mostrado se suaviza exponencialmente hacia el elegido;
    //  · los rótulos secundarios se ocultan/muestran sólo tras varios fotogramas seguidos en ese estado.
    const RETURN_FRAMES = 24;
    const DROP_FRAMES = 12;
    const SMOOTH = 0.2;
    const MAX_STEP = 5; // px por fotograma: el rótulo se desliza, nunca salta
    const MIN_DWELL = 40;

    for (const L of order) {
      const ax = L.anchor.x + L.ox;
      const ay = L.anchor.y + L.oy;
      // Si el punto rotulado está fuera de la vista o tapado por un panel, el objeto no se ve: su rótulo tampoco
      const A = L.anchor;
      // (los recuadros de instrumentos grandes —cubeta, placas, cuerda— se reubican en lugar de ocultarse)
      if (L.kind !== "box") {
        if (A.x < 0 || A.y < 0 || A.x > W || A.y > H) { audit.hidden++; continue; }
        if (obs.rects.some((q) => q.hud && A.x >= q.x + 3 && A.x <= q.x + q.w - 3 && A.y >= q.y + 3 && A.y <= q.y + q.h - 3)) { audit.hidden++; continue; }
      } else if (A.x < -L.w || A.y < -L.h || A.x > W + L.w || A.y > H + L.h) { audit.hidden++; continue; }
      const st = prevState.get(L.key);
      const score = (dx, dy, limit) => hits({ x: ax + dx, y: ay + dy, w: L.w, h: L.h }, limit);
      let target = [0, 0];
      let n = score(0, 0);
      let freeNatural = n === 0 ? (st ? st.freeNatural + 1 : RETURN_FRAMES) : 0;
      if (L.movable) {
        const keepPrev = st && (st.target[0] !== 0 || st.target[1] !== 0);
        let nPrev = Infinity;
        if (keepPrev) nPrev = score(st.target[0], st.target[1]);
        // Tras cambiar de sitio, el rótulo permanece al menos MIN_DWELL fotogramas salvo que tape otro rótulo o un panel
        const dwell = st ? st.dwell : 0;
        const tolerable = nPrev <= Math.max(1, n) || (dwell < MIN_DWELL && nPrev < 3);
        if (keepPrev && !(n === 0 && freeNatural >= RETURN_FRAMES) && tolerable) {
          // La posición anterior sigue siendo buena: no se mueve
          target = st.target;
          n = nPrev;
        } else if (n > 0 && st && !keepPrev && (st.dwell || 0) < MIN_DWELL && n < 3) {
          // Recién vuelto a su sitio natural: un roce leve con una flecha o un cuerpo no lo hace saltar otra vez
          target = [0, 0];
        } else if (n > 0) {
          // Búsqueda en anillos crecientes alrededor del anclaje, 12 direcciones por anillo (primero las más cercanas)
          let best = { n, dx: 0, dy: 0 };
          if (keepPrev && nPrev < best.n) best = { n: nPrev, dx: st.target[0], dy: st.target[1] };
          const steps = [8, 14, 22, 32, 44, 58, 74, 92, 112, 132, 150, 180, 215, 255, 300, 360, 420].filter((d) => d <= L.maxShift);
          const cand = [];
          for (const d of steps) {
            for (let k = 0; k < 12; k++) {
              const a = (k * Math.PI) / 6 - Math.PI / 2;
              cand.push([Math.round(d * Math.cos(a)), Math.round(d * Math.sin(a))]);
            }
            if (L.kind === "box") cand.push([0, -d - L.h / 2], [-L.w / 2, d], [-L.w, 0]);
          }
          // Si ya tenía una posición, se prefieren huecos cercanos a ella (el rótulo se desliza poco en vez de saltar)
          if (keepPrev) {
            const [px, py] = st.target;
            const cost = (c) => Math.hypot(c[0] - px, c[1] - py) + 0.35 * Math.hypot(c[0], c[1]);
            cand.sort((a, b) => cost(a) - cost(b));
          }
          for (const [dx, dy] of cand) {
            const c = score(dx, dy, best.n);
            if (c < best.n) best = { n: c, dx, dy };
            if (best.n === 0) break;
          }
          target = [best.dx, best.dy];
          n = best.n;
        }
      }
      // Desplazamiento mostrado: se acerca suavemente al elegido (salta directo si es el primer fotograma)
      // Se suaviza el desplazamiento total respecto del anclaje (incluye el lado que elige el dibujo, p. ej. al invertirse una flecha)
      target = [target[0], target[1]];
      const total = [L.ox + target[0], L.oy + target[1]];
      let shown = st && st.shown ? st.shown : total;
      const goal = total;
      {
        let ddx = (goal[0] - shown[0]) * SMOOTH;
        let ddy = (goal[1] - shown[1]) * SMOOTH;
        const m = Math.hypot(ddx, ddy);
        if (m > MAX_STEP) { ddx *= MAX_STEP / m; ddy *= MAX_STEP / m; }
        shown = [shown[0] + ddx, shown[1] + ddy];
      }
      if (Math.abs(shown[0] - goal[0]) < 0.5 && Math.abs(shown[1] - goal[1]) < 0.5) shown = goal;
      // Visibilidad con histéresis para rótulos secundarios
      let blocked = st ? st.blocked : 0;
      let visible = st ? st.visible : n === 0;
      if (n > 0) blocked = Math.min(DROP_FRAMES, blocked + 1); else blocked = Math.max(0, blocked - 1);
      if (blocked >= DROP_FRAMES) visible = false; else if (blocked === 0) visible = true;
      const changed = !st || st.target[0] !== target[0] || st.target[1] !== target[1];
      nextState.set(L.key, { anchor: { x: L.anchor.x, y: L.anchor.y }, target, shown, freeNatural, blocked, visible, dwell: changed ? 0 : (st.dwell || 0) + 1 });
      if (L.droppable && !visible) { audit.dropped++; continue; } // rótulo secundario: mejor omitirlo que taparlo
      if (n > 0) audit.colliding.push({ text: L.kind === "box" ? L.lines[0] : L.text, score: n });
      audit.visible++;
      L.rect = { x: Math.round(L.anchor.x + shown[0]), y: Math.round(L.anchor.y + shown[1]), w: L.w, h: L.h };
      L.moved = Math.hypot(shown[0] - L.ox, shown[1] - L.oy) > 10;
      placed.push(L);
    }

    this._labelState = nextState;

    // Dibujo en coordenadas de pantalla (por encima de toda la escena), de menor a mayor prioridad
    const fill = this._origFillText || CanvasRenderingContext2D.prototype.fillText;
    ctx.save();
    ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    for (const L of placed.slice().reverse()) {
      const r = L.rect;
      if (L.moved) {
        // Línea guía desde el punto de anclaje hasta el borde más cercano del rótulo
        const px = Math.max(r.x, Math.min(L.anchor.x, r.x + r.w));
        const py = Math.max(r.y, Math.min(L.anchor.y, r.y + r.h));
        ctx.strokeStyle = "rgba(17,17,17,0.35)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(L.anchor.x, L.anchor.y);
        ctx.lineTo(px, py);
        ctx.stroke();
        ctx.fillStyle = "rgba(17,17,17,0.45)";
        ctx.beginPath();
        ctx.arc(L.anchor.x, L.anchor.y, 1.6, 0, Math.PI * 2);
        ctx.fill();
      }
      if (L.kind === "box") {
        ctx.fillStyle = "rgba(255,255,255,0.95)";
        ctx.strokeStyle = L.color;
        ctx.lineWidth = 1;
        ctx.fillRect(r.x, r.y, r.w, r.h);
        ctx.strokeRect(r.x + 0.5, r.y + 0.5, r.w - 1, r.h - 1);
        ctx.font = L.drawFont;
        ctx.fillStyle = L.color;
        ctx.textAlign = "left";
        ctx.textBaseline = "top";
        L.lines.forEach((line, i) => fill.call(ctx, line, r.x + 5, r.y + 4 + i * L.lh));
        continue;
      }
      ctx.fillStyle = "rgba(255,255,255,0.86)";
      ctx.fillRect(r.x, r.y, r.w, r.h);
      if (L.border) {
        ctx.strokeStyle = L.color;
        ctx.lineWidth = 1;
        ctx.strokeRect(r.x + 0.5, r.y + 0.5, r.w - 1, r.h - 1);
      }
      ctx.fillStyle = L.color;
      if (L.movable) {
        ctx.font = L.drawFont;
        ctx.textAlign = "left";
        ctx.textBaseline = "top";
        fill.call(ctx, L.text, r.x + 2, r.y + 2);
      } else {
        // Rótulo fijo (ejes, nivel cero): se respeta su transformación y tipografía originales
        ctx.save();
        ctx.setTransform(L.matrix);
        ctx.font = L.font;
        ctx.textAlign = L.align;
        ctx.textBaseline = L.baseline;
        fill.call(ctx, L.text, L.local.x, L.local.y);
        ctx.restore();
      }
    }
    ctx.restore();
  }
});
