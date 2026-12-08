/**
 * ============================================================================
 * lab_renderer.js — Dibujo esquemático de los objetos e indicadores del Laboratorio
 * (mismo lenguaje visual de plano técnico: trazo negro, rellenos blancos, rótulos monoespaciados)
 * ============================================================================
 */

import { Vector2D } from "./vector.js";
import { Renderer } from "./renderer.js";
import { computeForceBreakdown, electricFieldAt, sceneHasCharges, sceneHasPointCharges, computeFieldLines, potentialAt, fieldSourceCharges } from "./lab_physics.js";
import { K_COULOMB } from "./lab_entities.js";
import { METER_RANGES } from "./lab_capacitor.js";

const COLOR_V = "#1565c0";      // velocidad
const COLOR_A = "#e65100";      // aceleración
const COLOR_F = "#6a1b9a";      // fuerzas / campo
const COLOR_FLUID = "21, 101, 192";
const FONT = '10px "SF Mono", monospace';
const FONT_SMALL = '9px "SF Mono", monospace';

function arrow(ctx, x1, y1, x2, y2, color, width = 1.8, dashed = false, head = 7) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy);
  if (len < 2) return;
  // Los vectores físicos son obstáculos para la capa de rótulos (no deben quedar tapados)
  if (ctx._labelSink && width >= 1.8) ctx._labelSink.addArrowObstacle(x1, y1, x2, y2, width);
  const ux = dx / len;
  const uy = dy / len;
  ctx.save();
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = "round";
  if (dashed) ctx.setLineDash([4, 3]);
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2 - ux * head * 0.6, y2 - uy * head * 0.6);
  ctx.stroke();
  ctx.setLineDash([]);
  const h = Math.min(head, len * 0.6);
  ctx.beginPath();
  ctx.moveTo(x2, y2);
  ctx.lineTo(x2 - ux * h - uy * h * 0.45, y2 - uy * h + ux * h * 0.45);
  ctx.lineTo(x2 - ux * h + uy * h * 0.45, y2 - uy * h - ux * h * 0.45);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function labelBox(ctx, x, y, lines, opts = {}) {
  // Con la capa de rótulos activa, el recuadro se ubica y dibuja al final del fotograma
  if (ctx._labelSink) {
    ctx._labelSink.queueBox(x, y, lines, opts);
    return;
  }
  ctx.save();
  ctx.font = opts.font || FONT_SMALL;
  const lh = 12;
  const w = Math.max(...lines.map((l) => ctx.measureText(l).width)) + 10;
  const h = lines.length * lh + 6;
  const bx = opts.alignRight ? x - w : x;
  ctx.fillStyle = "rgba(255,255,255,0.94)";
  ctx.strokeStyle = opts.color || "#111111";
  ctx.lineWidth = 1;
  ctx.fillRect(bx, y, w, h);
  ctx.strokeRect(bx, y, w, h);
  ctx.fillStyle = opts.color || "#111111";
  ctx.textAlign = "left";
  ctx.textBaseline = "top";
  lines.forEach((l, i) => ctx.fillText(l, bx + 5, y + 4 + i * lh));
  ctx.restore();
}

function fixed(v, d = 2) {
  return v === null || v === undefined || !isFinite(v) ? "—" : v.toFixed(d);
}

Object.assign(Renderer.prototype, {
  /**
   * Resorte 2D: marco con cuatro guías; en cada una se desliza el extremo de un resorte,
   * de modo que los resortes horizontales sólo empujan en x (k_x) y los verticales en y (k_y)
   */
  drawSpring2D(conn, isHovered = false, isDeleteMode = false) {
    const ctx = this.ctx;
    const c = conn.nodeA.position, S = conn.frame;
    const col = isDeleteMode && isHovered ? this.accentDeleteColor : this.strokeColor;
    ctx.save();
    // Marco y guías
    ctx.strokeStyle = col;
    ctx.lineWidth = isHovered ? 2 : 1.4;
    ctx.strokeRect(c.x - S, c.y - S, 2 * S, 2 * S);
    ctx.lineWidth = 0.8;
    ctx.globalAlpha = 0.55;
    ctx.strokeRect(c.x - S + 5, c.y - S + 5, 2 * S - 10, 2 * S - 10);
    ctx.globalAlpha = 1;
    // Ejes de equilibrio
    ctx.setLineDash([3, 4]);
    ctx.strokeStyle = "#9a9a94";
    ctx.lineWidth = 0.8;
    ctx.beginPath();
    ctx.moveTo(c.x - S, c.y); ctx.lineTo(c.x + S, c.y);
    ctx.moveTo(c.x, c.y - S); ctx.lineTo(c.x, c.y + S);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();
    // Cuatro resortes desde las guías hasta la masa
    const p = conn.framePoints();
    const m = conn.nodeB.position;
    const r = conn.nodeB.radius || 0;
    const toward = (from) => {
      const d = Vector2D.sub(m, from);
      const L = d.mag();
      return L > r + 2 ? Vector2D.add(from, Vector2D.mult(d, (L - r) / L)) : null;
    };
    for (const [key, k] of [["left", conn.kx], ["right", conn.kx], ["top", conn.ky], ["bottom", conn.ky]]) {
      const a = p[key];
      const b = toward(a);
      const inner = Vector2D.add(a, new Vector2D(key === "left" ? 5 : key === "right" ? -5 : 0, key === "top" ? 5 : key === "bottom" ? -5 : 0));
      if (b) this.drawSpring(inner, b, { coils: Math.max(7, Math.min(16, Math.round(6 + k / 5))), amplitude: 6, leadLength: 10 }, isHovered, isDeleteMode);
      // Corredera sobre la guía
      ctx.save();
      ctx.fillStyle = "#ffffff";
      ctx.strokeStyle = col;
      ctx.lineWidth = 1.2;
      const horiz = key === "top" || key === "bottom";
      ctx.fillRect(inner.x - (horiz ? 6 : 3) - (key === "left" ? 2 : key === "right" ? -2 : 0), inner.y - (horiz ? 3 : 6) - (key === "top" ? 2 : key === "bottom" ? -2 : 0), horiz ? 12 : 6, horiz ? 6 : 12);
      ctx.strokeRect(inner.x - (horiz ? 6 : 3) - (key === "left" ? 2 : key === "right" ? -2 : 0), inner.y - (horiz ? 3 : 6) - (key === "top" ? 2 : key === "bottom" ? -2 : 0), horiz ? 12 : 6, horiz ? 6 : 12);
      ctx.restore();
    }
    if (isHovered) {
      labelBox(ctx, c.x + S + 6, c.y - S, [`k_x = ${conn.kx.toFixed(1)} N/m`, `k_y = ${conn.ky.toFixed(1)} N/m`], { color: col });
    }
  },

  /** Centro (equilibrio) de un resorte 2D */
  drawSpring2DCenter(node, isHovered = false, isSelected = false, isDeleteMode = false) {
    const ctx = this.ctx;
    const c = node.position;
    ctx.save();
    ctx.strokeStyle = isDeleteMode && isHovered ? this.accentDeleteColor : this.strokeColor;
    ctx.lineWidth = isHovered || isSelected ? 2 : 1.3;
    ctx.beginPath();
    ctx.arc(c.x, c.y, 5, 0, Math.PI * 2);
    ctx.moveTo(c.x - 9, c.y); ctx.lineTo(c.x + 9, c.y);
    ctx.moveTo(c.x, c.y - 9); ctx.lineTo(c.x, c.y + 9);
    ctx.stroke();
    if (isSelected) {
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.arc(c.x, c.y, 12, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();
  },

  /**
   * Amortiguador viscoso (dashpot): cilindro con aceite y pistón
   */
  drawDamper(p1, p2, damper, isHovered = false, isDeleteMode = false) {
    const ctx = this.ctx;
    const delta = Vector2D.sub(p2, p1);
    const L = delta.mag();
    if (L < 4) return;
    const u = Vector2D.mult(delta, 1 / L);
    const n = new Vector2D(-u.y, u.x);
    const stroke = isDeleteMode && isHovered ? this.accentDeleteColor : this.strokeColor;
    const ref = damper ? damper.refLength : L;
    const lead = 10;
    const cylLen = Math.max(22, Math.min(L * 0.55, ref * 0.5));
    const rodLen = Math.max(8, ref - lead - cylLen * 0.5);
    const piston = Math.max(lead + 4, Math.min(lead + cylLen - 3, L - rodLen));
    const hw = 8;
    const at = (s, off = 0) => new Vector2D(p1.x + u.x * s + n.x * off, p1.y + u.y * s + n.y * off);

    ctx.save();
    ctx.strokeStyle = stroke;
    ctx.lineWidth = isHovered ? 2.4 : 1.7;
    ctx.lineCap = "round";
    // Vástago del cilindro
    let a = at(0), b = at(lead);
    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.lineTo(b.x, b.y);
    ctx.stroke();
    // Cilindro (fondo cerrado en el lado de A, abierto hacia B) con fluido viscoso
    const c1 = at(lead, -hw), c2 = at(lead, hw), c3 = at(lead + cylLen, hw), c4 = at(lead + cylLen, -hw);
    ctx.fillStyle = "rgba(17,17,17,0.06)";
    ctx.beginPath();
    ctx.moveTo(c1.x, c1.y);
    ctx.lineTo(c2.x, c2.y);
    ctx.lineTo(c3.x, c3.y);
    ctx.lineTo(c4.x, c4.y);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(c4.x, c4.y);
    ctx.lineTo(c1.x, c1.y);
    ctx.lineTo(c2.x, c2.y);
    ctx.lineTo(c3.x, c3.y);
    ctx.stroke();
    // Pistón y vástago hasta B
    const pA = at(piston, -hw + 2.5), pB = at(piston, hw - 2.5);
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(pA.x, pA.y);
    ctx.lineTo(pB.x, pB.y);
    ctx.stroke();
    ctx.lineWidth = isHovered ? 2.4 : 1.7;
    a = at(piston);
    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.lineTo(p2.x, p2.y);
    ctx.stroke();
    // Pernos
    ctx.fillStyle = "#ffffff";
    ctx.lineWidth = 1.4;
    [p1, p2].forEach((p) => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, 3.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    });
    if (damper && isHovered) {
      ctx.font = FONT_SMALL;
      ctx.fillStyle = "#333333";
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      const m = at(lead + cylLen * 0.5, hw + 12);
      ctx.fillText(`c = ${damper.coefficient.toFixed(1)} N·s/m`, m.x, m.y);
    }
    ctx.restore();
  },

  /**
   * Carga puntual fija Q
   */
  drawPointCharge(q, isHovered = false, isSelected = false, isDeleteMode = false) {
    const ctx = this.ctx;
    const p = q.position;
    const r = q.radius || 15;
    const stroke = isDeleteMode && isHovered ? this.accentDeleteColor : this.strokeColor;
    ctx.save();
    // Base de anclaje rayada
    ctx.strokeStyle = stroke;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(p.x - 12, p.y + r + 7);
    ctx.lineTo(p.x + 12, p.y + r + 7);
    ctx.moveTo(p.x, p.y + r);
    ctx.lineTo(p.x, p.y + r + 7);
    ctx.stroke();
    ctx.lineWidth = 1.0;
    ctx.beginPath();
    for (let i = -12; i <= 8; i += 5) {
      ctx.moveTo(p.x + i, p.y + r + 7);
      ctx.lineTo(p.x + i + 5, p.y + r + 13);
    }
    ctx.stroke();
    // Esfera con doble aro
    ctx.lineWidth = isHovered || isSelected ? 2.4 : 1.8;
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.lineWidth = 0.9;
    ctx.beginPath();
    ctx.arc(p.x, p.y, r - 3.5, 0, Math.PI * 2);
    ctx.stroke();
    // Signo
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(p.x - 6, p.y);
    ctx.lineTo(p.x + 6, p.y);
    if (q.charge > 0) {
      ctx.moveTo(p.x, p.y - 6);
      ctx.lineTo(p.x, p.y + 6);
    }
    ctx.stroke();
    if (isSelected || q.isDragging) {
      ctx.setLineDash([3, 3]);
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.arc(p.x, p.y, r + 6, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
    }
    ctx.font = FONT;
    ctx.fillStyle = isDeleteMode && isHovered ? this.accentDeleteColor : "#333333";
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText(`${q.charge > 0 ? "+" : ""}${q.charge.toFixed(0)} µC`, p.x + r + 6, p.y);
    ctx.restore();
  },

  /**
   * Astro central (fuente de gravitación)
   */
  drawAttractor(at, isHovered = false, isSelected = false, isDeleteMode = false) {
    const ctx = this.ctx;
    const p = at.position;
    const r = at.radius || 26;
    const stroke = isDeleteMode && isHovered ? this.accentDeleteColor : this.strokeColor;
    ctx.save();
    // Halo de influencia
    ctx.strokeStyle = "rgba(17,17,17,0.25)";
    ctx.setLineDash([2, 4]);
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(p.x, p.y, r + 10, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
    // Disco con rayado (cuerpo masivo)
    ctx.fillStyle = "#ffffff";
    ctx.strokeStyle = stroke;
    ctx.lineWidth = isHovered || isSelected ? 2.6 : 2.0;
    ctx.beginPath();
    ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.save();
    ctx.clip();
    ctx.lineWidth = 0.9;
    ctx.strokeStyle = "rgba(17,17,17,0.45)";
    ctx.beginPath();
    for (let i = -2 * r; i <= 2 * r; i += 6) {
      ctx.moveTo(p.x + i - r, p.y - r);
      ctx.lineTo(p.x + i + r, p.y + r);
    }
    ctx.stroke();
    ctx.restore();
    ctx.beginPath();
    ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
    ctx.stroke();
    // Centro de masa
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.arc(p.x, p.y, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    if (isSelected || at.isDragging) {
      ctx.setLineDash([3, 3]);
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.arc(p.x, p.y, r + 6, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
    }
    const exp = Math.floor(Math.log10(at.massKg));
    const mant = at.massKg / Math.pow(10, exp);
    ctx.font = FONT;
    ctx.fillStyle = isDeleteMode && isHovered ? this.accentDeleteColor : "#333333";
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText(`${mant.toFixed(1)}×10^${exp} kg`, p.x + r + 12, p.y);
    ctx.restore();
  },

  /**
   * Insignia de carga sobre una masa móvil
   */
  drawBodyCharge(body) {
    if (!body.charge) return;
    const ctx = this.ctx;
    const r = body.radius || 20;
    const cx = body.position.x + r * 0.72;
    const cy = body.position.y - r * 0.72;
    ctx.save();
    ctx.fillStyle = "#ffffff";
    ctx.strokeStyle = COLOR_F;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.arc(cx, cy, 6.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(cx - 3.5, cy);
    ctx.lineTo(cx + 3.5, cy);
    if (body.charge > 0) {
      ctx.moveTo(cx, cy - 3.5);
      ctx.lineTo(cx, cy + 3.5);
    }
    ctx.stroke();
    // El valor de la carga se muestra en el rótulo único del cuerpo (drawBody)
    ctx.restore();
  },

  /**
   * Tanque de fluido con superficie libre (símbolo ▽)
   */
  drawFluid(tank, engine, isHovered = false, isSelected = false, isDeleteMode = false) {
    const ctx = this.ctx;
    const ppm = engine.pixelsPerMeter;
    const top = tank.top;
    const rimTop = top - tank.rimHeight;
    const stroke = isDeleteMode && isHovered ? this.accentDeleteColor : this.strokeColor;
    ctx.save();
    // Fluido
    ctx.fillStyle = `rgba(${COLOR_FLUID}, 0.10)`;
    ctx.fillRect(tank.x, top, tank.width, tank.bottom - top);
    // Líneas de ondulación sutiles
    ctx.strokeStyle = `rgba(${COLOR_FLUID}, 0.25)`;
    ctx.lineWidth = 1;
    for (let y = top + 30; y < tank.bottom - 10; y += 40) {
      ctx.beginPath();
      for (let x = tank.x + 20; x < tank.x + tank.width - 30; x += 60) {
        ctx.moveTo(x, y);
        ctx.quadraticCurveTo(x + 7, y - 3, x + 14, y);
        ctx.quadraticCurveTo(x + 21, y + 3, x + 28, y);
      }
      ctx.stroke();
    }
    // Superficie libre
    ctx.strokeStyle = `rgba(${COLOR_FLUID}, 0.9)`;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(tank.x, top);
    ctx.lineTo(tank.x + tank.width, top);
    ctx.stroke();
    // Símbolo de superficie libre ▽
    const sx = tank.x + tank.width - 40;
    ctx.strokeStyle = stroke;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(sx - 6, top - 11);
    ctx.lineTo(sx + 6, top - 11);
    ctx.lineTo(sx, top - 1);
    ctx.closePath();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(sx - 8, top + 4);
    ctx.lineTo(sx + 8, top + 4);
    ctx.moveTo(sx - 5, top + 8);
    ctx.lineTo(sx + 5, top + 8);
    ctx.stroke();
    // Paredes y fondo
    ctx.lineWidth = isHovered || isSelected ? 3.0 : 2.4;
    ctx.beginPath();
    ctx.moveTo(tank.x, rimTop);
    ctx.lineTo(tank.x, tank.bottom);
    ctx.lineTo(tank.x + tank.width, tank.bottom);
    ctx.lineTo(tank.x + tank.width, rimTop);
    ctx.stroke();
    // Escala de profundidad (cada 0.1 m)
    ctx.lineWidth = 1;
    ctx.strokeStyle = "rgba(17,17,17,0.55)";
    ctx.font = FONT_SMALL;
    ctx.fillStyle = "#555555";
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    const step = 0.1 * ppm;
    for (let i = 1; top + i * step < tank.bottom - 2; i++) {
      const y = top + i * step;
      const major = i % 5 === 0;
      ctx.beginPath();
      ctx.moveTo(tank.x, y);
      ctx.lineTo(tank.x + (major ? 9 : 5), y);
      ctx.stroke();
      if (major) ctx.fillText(`${(i * 0.1).toFixed(1)} m`, tank.x + 12, y);
    }
    ctx.font = FONT;
    ctx.fillStyle = isDeleteMode && isHovered ? this.accentDeleteColor : "#333333";
    ctx.textBaseline = "bottom";
    ctx.fillText(`${tank.fluidName} · ${tank.density.toFixed(0)} kg/m³`, tank.x + 4, rimTop - 4);
    if (isSelected) {
      ctx.setLineDash([3, 3]);
      ctx.lineWidth = 1.2;
      ctx.strokeStyle = this.strokeColor;
      ctx.strokeRect(tank.x - 5, rimTop - 5, tank.width + 10, tank.bottom - rimTop + 5);
      ctx.setLineDash([]);
      ctx.fillStyle = "#ffffff";
      ctx.lineWidth = 1.4;
      [[tank.x + tank.width, (top + tank.bottom) / 2], [tank.x + tank.width / 2, top]].forEach(([hx, hy]) => {
        ctx.fillRect(hx - 4.5, hy - 4.5, 9, 9);
        ctx.strokeRect(hx - 4.5, hy - 4.5, 9, 9);
      });
    }
    ctx.restore();
  },

  /**
   * Fotopuerta: dos postes con haz láser y lecturas
   */
  drawPhotogate(gate, isHovered = false, isSelected = false, isDeleteMode = false) {
    const ctx = this.ctx;
    const { p1, p2 } = gate.getEnds();
    const u = Vector2D.sub(p2, p1);
    const len = u.mag();
    if (len < 1) return;
    u.mult(1 / len);
    const n = new Vector2D(-u.y, u.x);
    const stroke = isDeleteMode && isHovered ? this.accentDeleteColor : this.strokeColor;
    ctx.save();
    // Haz
    ctx.strokeStyle = gate.blockedNow ? "rgba(211,47,47,0.95)" : "rgba(211,47,47,0.55)";
    ctx.lineWidth = gate.blockedNow ? 2.0 : 1.2;
    ctx.setLineDash(gate.blockedNow ? [] : [5, 3]);
    ctx.beginPath();
    ctx.moveTo(p1.x, p1.y);
    ctx.lineTo(p2.x, p2.y);
    ctx.stroke();
    ctx.setLineDash([]);
    // Postes emisor / receptor
    ctx.strokeStyle = stroke;
    ctx.fillStyle = "#ffffff";
    ctx.lineWidth = isHovered || isSelected ? 2.2 : 1.6;
    [[p1, -1], [p2, 1]].forEach(([p, sgn]) => {
      const c = Vector2D.add(p, Vector2D.mult(u, sgn * 7));
      ctx.save();
      ctx.translate(c.x, c.y);
      ctx.rotate(Math.atan2(u.y, u.x));
      ctx.beginPath();
      ctx.rect(-7, -6, 14, 12);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(-sgn * 7, 0, 2, 0, Math.PI * 2);
      ctx.fillStyle = gate.blockedNow ? "#d32f2f" : "#111111";
      ctx.fill();
      ctx.restore();
    });
    if (isSelected) {
      ctx.setLineDash([3, 3]);
      ctx.lineWidth = 1.1;
      ctx.strokeStyle = this.strokeColor;
      ctx.beginPath();
      ctx.moveTo(p1.x + n.x * 12, p1.y + n.y * 12);
      ctx.lineTo(p2.x + n.x * 12, p2.y + n.y * 12);
      ctx.lineTo(p2.x - n.x * 12, p2.y - n.y * 12);
      ctx.lineTo(p1.x - n.x * 12, p1.y - n.y * 12);
      ctx.closePath();
      ctx.stroke();
      ctx.setLineDash([]);
    }
    // Lecturas
    const anchorPt = Vector2D.add(p2, Vector2D.mult(u, 16));
    // Sólo las lecturas disponibles (el detalle completo está en el inspector)
    const parts = [];
    if (gate.lastGateSpeed !== null) parts.push(`v = ${fixed(gate.lastGateSpeed)} m/s`);
    if (gate.period !== null) parts.push(`T = ${fixed(gate.period, 3)} s`);
    else if (gate.crossings.length) parts.push(`t = ${fixed(gate.crossings[gate.crossings.length - 1].t, 3)} s`);
    const lines = [parts.length ? parts.join(" · ") : "—"];
    labelBox(ctx, anchorPt.x + 4, anchorPt.y - 8, lines, { color: isDeleteMode && isHovered ? this.accentDeleteColor : "#111111", fixed: true });
    ctx.restore();
  },

  /**
   * Cinta métrica con graduación en metros
   */
  drawRuler(ruler, engine, isHovered = false, isSelected = false, isDeleteMode = false) {
    const ctx = this.ctx;
    const ppm = engine.pixelsPerMeter;
    const d = Vector2D.sub(ruler.p2, ruler.p1);
    const len = d.mag();
    const stroke = isDeleteMode && isHovered ? this.accentDeleteColor : "#8d6e00";
    ctx.save();
    ctx.strokeStyle = stroke;
    ctx.lineWidth = isHovered || isSelected ? 2.2 : 1.6;
    ctx.beginPath();
    ctx.moveTo(ruler.p1.x, ruler.p1.y);
    ctx.lineTo(ruler.p2.x, ruler.p2.y);
    ctx.stroke();
    if (len > 1) {
      const u = Vector2D.mult(d, 1 / len);
      const n = new Vector2D(-u.y, u.x);
      const step = 0.1 * ppm;
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let i = 0; i * step <= len + 0.01; i++) {
        const t = i * step;
        const s = i % 10 === 0 ? 9 : (i % 5 === 0 ? 6 : 3.5);
        const px = ruler.p1.x + u.x * t;
        const py = ruler.p1.y + u.y * t;
        ctx.moveTo(px, py);
        ctx.lineTo(px + n.x * s, py + n.y * s);
      }
      ctx.stroke();
    }
    ctx.fillStyle = "#ffffff";
    ctx.lineWidth = 1.5;
    [ruler.p1, ruler.p2].forEach((p) => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, 4.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    });
    const dxM = d.x / ppm;
    const dyM = -d.y / ppm;
    const mid = Vector2D.mult(Vector2D.add(ruler.p1, ruler.p2), 0.5);
    void dxM; void dyM;
    labelBox(ctx, mid.x + 8, mid.y + 8, [`${(len / ppm).toFixed(3)} m`], { color: isDeleteMode && isHovered ? this.accentDeleteColor : "#5d4600", fixed: true });
    ctx.restore();
  },

  /**
   * Lanzador de proyectiles con transportador y trayectoria teórica
   */
  drawLauncher(L, engine, isHovered = false, isSelected = false, isDeleteMode = false) {
    const ctx = this.ctx;
    const p = L.position;
    const stroke = isDeleteMode && isHovered ? this.accentDeleteColor : this.strokeColor;
    const th = (L.angleDeg * Math.PI) / 180;
    ctx.save();
    if (L.showTheory) this.drawLauncherTheory(L, engine);
    // Transportador
    ctx.strokeStyle = "rgba(17,17,17,0.4)";
    ctx.lineWidth = 1;
    ctx.setLineDash([2, 3]);
    ctx.beginPath();
    ctx.moveTo(p.x, p.y);
    ctx.lineTo(p.x + 70, p.y);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(p.x, p.y, 30, 0, -th, th > 0);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.font = FONT_SMALL;
    ctx.fillStyle = "#333333";
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText(`θ = ${L.angleDeg.toFixed(0)}°`, p.x + 34 * Math.cos(th / 2), p.y - 34 * Math.sin(th / 2) - 2);
    // Cañón
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(-th);
    ctx.fillStyle = "#ffffff";
    ctx.strokeStyle = stroke;
    ctx.lineWidth = isHovered || isSelected ? 2.2 : 1.7;
    ctx.beginPath();
    ctx.rect(-6, -7, L.barrelLength + 6, 14);
    ctx.fill();
    ctx.stroke();
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(L.barrelLength - 8, -7);
    ctx.lineTo(L.barrelLength - 8, 7);
    ctx.stroke();
    ctx.restore();
    // Montura y ruedas
    ctx.fillStyle = "#ffffff";
    ctx.strokeStyle = stroke;
    ctx.lineWidth = isHovered || isSelected ? 2.2 : 1.7;
    ctx.beginPath();
    ctx.moveTo(p.x - 16, p.y + 14);
    ctx.lineTo(p.x, p.y);
    ctx.lineTo(p.x + 16, p.y + 14);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(p.x, p.y, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    [-11, 11].forEach((wx) => {
      ctx.beginPath();
      ctx.arc(p.x + wx, p.y + 17, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    });
    // Manija de puntería
    const m = L.getMuzzle();
    ctx.beginPath();
    ctx.arc(m.x, m.y, 5, 0, Math.PI * 2);
    ctx.fillStyle = isSelected ? "#111111" : "#ffffff";
    ctx.fill();
    ctx.stroke();
    if (isSelected) {
      ctx.setLineDash([3, 3]);
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(p.x, p.y, 28, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
    }
    ctx.font = FONT;
    ctx.fillStyle = isDeleteMode && isHovered ? this.accentDeleteColor : "#333333";
    ctx.textAlign = "left";
    ctx.textBaseline = "top";
    ctx.fillText(`v₀ = ${L.speed.toFixed(1)} m/s`, p.x - 16, p.y + 26);
    ctx.restore();
  },

  /**
   * Parábola ideal (sin rozamiento) desde la boca del lanzador hasta el suelo
   */
  drawLauncherTheory(L, engine) {
    const ctx = this.ctx;
    const ppm = engine.pixelsPerMeter;
    const g = engine.gravityVal * ppm;
    const m0 = L.getMuzzle();
    const th = (L.angleDeg * Math.PI) / 180;
    const vx = L.speed * ppm * Math.cos(th);
    const vy = -L.speed * ppm * Math.sin(th);
    const floorY = engine.limits().maxY - L.projRadius;
    const maxX = engine.limits().maxX;
    ctx.save();
    ctx.strokeStyle = "rgba(17,17,17,0.45)";
    ctx.lineWidth = 1.1;
    ctx.setLineDash([5, 4]);
    ctx.beginPath();
    ctx.moveTo(m0.x, m0.y);
    let last = m0;
    for (let t = 0.02; t < 20; t += 0.02) {
      const x = m0.x + vx * t;
      const y = m0.y + vy * t + 0.5 * g * t * t;
      if (y > floorY || x > maxX || (!engine.sheet.infinite && x < 0) || y < m0.y - 5000) {
        break;
      }
      ctx.lineTo(x, y);
      last = new Vector2D(x, y);
    }
    ctx.stroke();
    ctx.setLineDash([]);
    // Vértice (altura máxima)
    if (g > 0 && vy < 0) {
      const tA = -vy / g;
      const ax = m0.x + vx * tA;
      const ay = m0.y + vy * tA + 0.5 * g * tA * tA;
      ctx.strokeStyle = "rgba(17,17,17,0.6)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(ax - 4, ay - 4);
      ctx.lineTo(ax + 4, ay + 4);
      ctx.moveTo(ax + 4, ay - 4);
      ctx.lineTo(ax - 4, ay + 4);
      ctx.stroke();
      ctx.font = FONT_SMALL;
      ctx.fillStyle = "#555555";
      ctx.textAlign = "center";
      ctx.textBaseline = "bottom";
      ctx.fillText(`h_máx = ${((m0.y - ay) / ppm).toFixed(2)} m`, ax, ay - 6);
    }
    // Punto de impacto
    ctx.strokeStyle = "rgba(17,17,17,0.6)";
    ctx.beginPath();
    ctx.moveTo(last.x, last.y + L.projRadius - 6);
    ctx.lineTo(last.x, last.y + L.projRadius);
    ctx.stroke();
    ctx.font = FONT_SMALL;
    ctx.fillStyle = "#555555";
    ctx.textAlign = "center";
    ctx.textBaseline = "bottom";
    ctx.fillText(`R = ${((last.x - m0.x) / ppm).toFixed(2)} m`, last.x, last.y - 4);
    ctx.restore();
  },

  /**
   * Escala automática (px por unidad física) con valores 1-2-5 e histéresis:
   * sólo cambia cuando el vector más largo queda fuera de [45, 190] px, para que las flechas no "salten".
   */
  autoScale(key, maxVal, targetPx = 110) {
    this._scales = this._scales || {};
    this._peaks = this._peaks || {};
    // Máximo reciente con olvido lento (≈ 4 s): una oscilación que pasa por cero no cambia la escala
    // en cada ciclo (antes las flechas cambiaban de tamaño de golpe y parecían parpadear)
    const now = typeof performance !== "undefined" ? performance.now() : Date.now();
    const pk = this._peaks[key];
    let peak = isFinite(maxVal) ? maxVal : 0;
    if (pk) peak = Math.max(peak, pk.v * Math.exp(-Math.max(0, now - pk.t) / 4000));
    this._peaks[key] = { v: peak, t: now };
    const cur = this._scales[key];
    // Por debajo de un umbral físico la magnitud se considera nula (evita escalas absurdas como 10⁻⁶)
    const minMeaningful = { v: 1e-3, a: 1e-3, f: 1e-6 }[key] || 1e-9;
    if (!(peak > minMeaningful)) {
      delete this._scales[key];
      return null;
    }
    maxVal = peak;
    if (cur && maxVal * cur >= 40 && maxVal * cur <= 200) return cur;
    const raw = targetPx / maxVal;
    const e = Math.floor(Math.log10(raw));
    const m = raw / Math.pow(10, e);
    const nm = m < 1.5 ? 1 : m < 3.5 ? 2 : m < 7.5 ? 5 : 10;
    this._scales[key] = nm * Math.pow(10, e);
    return this._scales[key];
  },

  resetVizScales() {
    this._scales = {};
    this._peaks = {};
  },

  /**
   * Rastros de trayectoria que se desvanecen con la antigüedad, con marcas estroboscópicas cada 0.1 s
   */
  /**
   * ¿Se dibuja la trayectoria de este objeto? Con «Trayectorias» activado se ven todas salvo las que se
   * ocultaron una a una; desactivado, sólo las que se activaron una a una (p. ej. desde la ventana de la masa).
   */
  trailVisible(node, viz = this.viz) {
    return viz.trails ? !node.hideTrail : !!node.showTrail;
  },

  drawTrails(engine, viz) {
    const ctx = this.ctx;
    const tNow = engine.simulationTime;
    const span = 6; // s visibles con intensidad decreciente
    ctx.save();
    ctx.lineCap = "round";
    for (const [node, pts] of engine.trails) {
      if (!engine.nodes.includes(node) || pts.length < 2) continue;
      if (!this.trailVisible(node, viz)) continue;
      ctx.lineWidth = 1.3;
      const sp = node.trailSpan || span; // figuras de Lissajous: rastro largo para ver la curva completa
      const alphaOf = (t) => Math.max(0.08, 0.6 * (1 - Math.min(1, (tNow - t) / sp)));
      // Segmentos agrupados por tramos de opacidad (eficiente y con degradado temporal)
      const chunk = 12;
      for (let i = 1; i < pts.length; i += chunk) {
        const j0 = i - 1;
        const j1 = Math.min(pts.length - 1, i + chunk - 1);
        ctx.strokeStyle = `rgba(21,101,192,${alphaOf(pts[j1].t).toFixed(3)})`;
        ctx.beginPath();
        ctx.moveTo(pts[j0].x, pts[j0].y);
        for (let k = j0 + 1; k <= j1; k++) ctx.lineTo(pts[k].x, pts[k].y);
        ctx.stroke();
      }
      let nextT = Math.ceil(pts[0].t * 10 - 1e-6) / 10;
      for (let i = 0; i < pts.length; i++) {
        if (pts[i].t + 1e-9 >= nextT) {
          ctx.fillStyle = `rgba(21,101,192,${Math.min(0.9, alphaOf(pts[i].t) + 0.25).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(pts[i].x, pts[i].y, 2, 0, Math.PI * 2);
          ctx.fill();
          nextT += 0.1;
        }
      }
    }
    ctx.restore();
  },

  /**
   * Vectores velocidad y aceleración con escala automática común a todos los cuerpos
   */
  drawMotionVectors(engine, viz, inputState = {}) {
    return this.withLabelPolicy({ priority: 1, droppable: true, maxShift: 46 }, () => this._drawMotionVectors(engine, viz, inputState));
  },

  _drawMotionVectors(engine, viz, inputState = {}) {
    const ctx = this.ctx;
    const ppm = engine.pixelsPerMeter;
    const movers = engine.nodes.filter((n) => !n.isStatic && !n.isDragging);
    // Aceleración mostrada: suavizada levemente (los picos de un solo fotograma, p. ej. en un choque, no
    // hacen saltar la flecha) y conservada en los fotogramas en que la medición no es válida
    const running = !engine.isPaused;
    for (const n of engine.nodes) {
      if (n.isStatic || n.isDragging) { n._aDisp = null; continue; }
      if (n.aMeasValid) {
        const ax = n.aMeasX || 0;
        const ay = n.aMeasY || 0;
        if (!n._aDisp || !running) n._aDisp = { x: ax, y: ay };
        else {
          n._aDisp.x += 0.45 * (ax - n._aDisp.x);
          n._aDisp.y += 0.45 * (ay - n._aDisp.y);
        }
      }
    }
    let maxV = 0;
    let maxA = 0;
    for (const n of movers) {
      maxV = Math.max(maxV, n.velocity.mag() / ppm);
      if (n._aDisp) maxA = Math.max(maxA, Math.hypot(n._aDisp.x, n._aDisp.y) / ppm);
    }
    // Histéresis de visibilidad: una flecha aparece por encima de 3 px y sólo desaparece por debajo de 1.5 px
    const visible = (n, key, len) => {
      const was = n[key];
      const on = was ? len > 1.5 : len > 3;
      n[key] = on;
      return on;
    };
    const sv = viz.velocity ? this.autoScale("v", maxV) : null;
    const sa = viz.acceleration ? this.autoScale("a", maxA) : null;
    const showLabelsFor = (n) => movers.length <= 3 || inputState.selectedEntity === n || inputState.hoveredNode === n;
    ctx.save();
    for (const n of movers) {
      const p = n.position;
      if (sv) {
        const sx = (n.velocity.x / ppm) * sv;
        const sy = (n.velocity.y / ppm) * sv;
        const len = Math.hypot(sx, sy);
        if (visible(n, "_vShown", len)) {
          const k = len > 240 ? 240 / len : 1;
          arrow(ctx, p.x, p.y, p.x + sx * k, p.y + sy * k, COLOR_V, 2.2);
          if (showLabelsFor(n)) {
            ctx.font = FONT_SMALL;
            ctx.fillStyle = COLOR_V;
            ctx.textAlign = "left";
            ctx.textBaseline = "bottom";
            ctx.fillText(`v = ${(n.velocity.mag() / ppm).toFixed(2)} m/s`, p.x + sx * k + 4, p.y + sy * k - 2);
          }
        }
      }
      if (sa && n._aDisp) {
        const ax = (n._aDisp.x / ppm) * sa;
        const ay = (n._aDisp.y / ppm) * sa;
        const len = Math.hypot(ax, ay);
        if (visible(n, "_aShown", len)) {
          const k = len > 240 ? 240 / len : 1;
          arrow(ctx, p.x, p.y, p.x + ax * k, p.y + ay * k, COLOR_A, 2.2, true);
          if (showLabelsFor(n)) {
            ctx.font = FONT_SMALL;
            ctx.fillStyle = COLOR_A;
            ctx.textAlign = "left";
            ctx.textBaseline = "top";
            ctx.fillText(`a = ${(Math.hypot(n._aDisp.x, n._aDisp.y) / ppm).toFixed(2)} m/s²`, p.x + ax * k + 4, p.y + ay * k + 2);
          }
        }
      }
    }
    ctx.restore();
  },

  /**
   * Velocidad inicial v₀ (condición inicial) mientras el montaje está en t = 0, con la misma escala que v
   */
  drawInitialVelocities(engine) {
    if (engine.simulationTime > 1e-9) return;
    const ctx = this.ctx;
    const bodies = engine.nodes.filter((n) => n.type === "body" && n.v0Speed > 0);
    if (bodies.length === 0) return;
    const sv = this.autoScale("v", Math.max(...bodies.map((n) => n.v0Speed))) || 25;
    for (const n of bodies) {
      const a = (n.v0Angle * Math.PI) / 180;
      const len = Math.min(240, n.v0Speed * sv);
      const x2 = n.position.x + Math.cos(a) * len;
      const y2 = n.position.y - Math.sin(a) * len;
      arrow(ctx, n.position.x, n.position.y, x2, y2, COLOR_V, 1.6, true);
      ctx.save();
      ctx.font = FONT_SMALL;
      ctx.fillStyle = COLOR_V;
      ctx.textAlign = "left";
      ctx.textBaseline = "bottom";
      ctx.fillText(`v₀ = ${n.v0Speed.toFixed(2)} m/s`, x2 + 4, y2 - 2);
      ctx.restore();
    }
  },

  /**
   * Cuerpos a los que se dibuja el DCL: la masa seleccionada, la señalada con el puntero,
   * o todas si hay pocas (≤ 4) y ninguna está seleccionada.
   */
  freeBodyTargets(engine, inputState = {}) {
    const sel = inputState.selectedEntity;
    if (sel && sel.type === "body" && engine.nodes.includes(sel)) return [sel];
    const hov = inputState.hoveredNode;
    if (hov && hov.type === "body" && !hov.isStatic) return [hov];
    const bodies = engine.nodes.filter((n) => n.type === "body" && !n.isStatic);
    return bodies.length <= 4 ? bodies : [];
  },

  /**
   * Diagramas de cuerpo libre con una escala de fuerzas común y rótulos sin solapamiento
   */
  drawFreeBodyDiagrams(engine, inputState = {}) {
    const targets = this.freeBodyTargets(engine, inputState);
    this._fbdInfo = { count: targets.length, pending: false };
    if (targets.length === 0) return;
    const sets = targets.map((n) => ({ n, data: computeForceBreakdown(engine, n) })).filter((x) => x.data && x.data.forces.length);
    let maxF = 0;
    for (const { data } of sets) {
      for (const f of data.forces) maxF = Math.max(maxF, Math.hypot(f.fx, f.fy));
      if (data.pending) this._fbdInfo.pending = true;
    }
    const scale = this.autoScale("f", maxF, 95);
    if (!scale) return;
    const ctx = this.ctx;
    ctx.save();
    for (const { n, data } of sets) {
      const p = n.position;
      ctx.strokeStyle = "rgba(106,27,154,0.35)";
      ctx.setLineDash([2, 3]);
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(p.x, p.y, (n.radius || 20) + 10, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.font = FONT_SMALL;
      ctx.textBaseline = "top";
      for (const f of data.forces) {
        const mag = Math.hypot(f.fx, f.fy);
        let k = 1;
        if (mag * scale > 260) k = 260 / (mag * scale);
        const x2 = p.x + f.fx * scale * k;
        const y2 = p.y + f.fy * scale * k;
        arrow(ctx, p.x, p.y, x2, y2, COLOR_F, 2.2);
        const txt = `${f.sym} = ${mag < 0.01 ? (mag * 1000).toFixed(2) + " mN" : mag.toFixed(2) + " N"}`;
        ctx.fillStyle = COLOR_F;
        ctx.textAlign = f.fx >= 0 ? "left" : "right";
        ctx.textBaseline = f.fy >= 0 ? "top" : "bottom";
        ctx.fillText(txt, x2 + (f.fx >= 0 ? 4 : -4), y2 + (f.fy >= 0 ? 3 : -3));
      }
      if (data.net) {
        const nx = data.net.fx * scale;
        const ny = data.net.fy * scale;
        if (Math.hypot(nx, ny) > 3) {
          arrow(ctx, p.x, p.y, p.x + nx, p.y + ny, "rgba(17,17,17,0.6)", 1.4, true);
          const netMag = Math.hypot(data.net.fx, data.net.fy);
          const txt = `ΣF = m·a = ${netMag < 0.01 ? (netMag * 1000).toFixed(2) + " mN" : netMag.toFixed(2) + " N"}`;
          ctx.fillStyle = "#444444";
          ctx.textAlign = "left";
          ctx.textBaseline = "top";
          ctx.fillText(txt, p.x + nx + 6, p.y + ny + 4);
        }
      }
    }
    ctx.restore();
  },

  /** Compatibilidad: DCL de un único cuerpo */
  drawFreeBodyDiagram(engine, node) {
    this.drawFreeBodyDiagrams(engine, { selectedEntity: node });
  },

  /**
   * Leyenda en pantalla de las capas activas, con barras de escala en unidades físicas
   */
  drawVizLegend(engine, inputState = {}) {
    // Sin cuerpos móviles no hay magnitudes que escalar: el lienzo queda limpio
    if (!engine.nodes.some((n) => !n.isStatic)) return;
    const viz = this.viz || {};
    const rows = [];
    const zoom = this.camera.zoom;
    const scaleBar = (key, unit, color, dashed, label, extra) => {
      const s = this._scales && this._scales[key];
      if (!s) { rows.push({ color, label, text: "—" }); return; }
      // Valor de referencia 1-2-5 cuya barra mida entre 30 y 75 px en pantalla
      let U = 1;
      const raw = 50 / (s * zoom);
      const e = Math.floor(Math.log10(raw));
      const m = raw / Math.pow(10, e);
      U = (m < 1.5 ? 1 : m < 3.5 ? 2 : m < 7.5 ? 5 : 10) * Math.pow(10, e);
      rows.push({ color, label, bar: U * s * zoom, dashed, text: `${U >= 1 ? U : U.toPrecision(1)} ${unit}` });
    };
    // Leyenda mínima: sólo las magnitudes con escala (el resto de capas se explica por sí mismo)
    if (viz.velocity) scaleBar("v", "m/s", COLOR_V, false, "v");
    if (viz.acceleration) scaleBar("a", "m/s²", COLOR_A, true, "a", "—");
    if (viz.freeBody && this._fbdInfo && this._fbdInfo.count > 0) scaleBar("f", "N", COLOR_F, false, "F", "—");
    if (rows.length === 0) return;

    const ctx = this.ctx;
    const lh = 15;
    // Ancho según el contenido (columna de nombre + barra + texto), para que nada se desborde
    ctx.save();
    ctx.font = FONT_SMALL;
    let wText = 0;
    for (const r of rows) wText = Math.max(wText, ctx.measureText(r.text).width + (r.bar ? Math.max(8, Math.min(90, r.bar)) + 6 : 0));
    ctx.restore();
    const w = Math.ceil(30 + wText + 10);
    const h = rows.length * lh + 8;
    // Ubicación: la primera esquina/zona libre de objetos y paneles (abajo-izq., abajo-centro, arriba-centro, abajo-der.)
    const W = this.width;
    const H = this.height;
    // Huecos libres junto a las barras fijas (en teléfonos la barra de tiempo ocupa dos filas)
    const cr = this.canvas.getBoundingClientRect();
    const bar = typeof document !== "undefined" ? document.getElementById("timescale-panel") : null;
    const tb = typeof document !== "undefined" ? document.querySelector(".toolbar") : null;
    const barTop = bar ? bar.getBoundingClientRect().top - cr.top : H - 60;
    const tbBottom = tb ? tb.getBoundingClientRect().bottom - cr.top : 56;
    const spots = [
      { x: 12, y: Math.round(barTop - h - 10) },
      { x: W - w - 12, y: Math.round(barTop - h - 10) },
      { x: 12, y: Math.round(tbBottom + 10) },
      { x: 18, y: H - h - 60 },
      { x: Math.round(W / 2 - w / 2), y: H - h - 16 },
      { x: Math.round(W / 2 - w / 2), y: 64 },
      { x: W - w - 18, y: H - h - 60 }
    ];
    let x0 = spots[0].x;
    let y0 = spots[0].y;
    if (this._collectObstacles) {
      const prevLegend = this._legendRect;
      this._legendRect = null;
      const obs = this._collectObstacles(engine);
      let bestScore = Infinity;
      for (const sp of spots) {
        const r = { x: sp.x, y: sp.y, w, h };
        let sc = 0;
        for (const c of obs.circles) {
          const cx = Math.max(r.x, Math.min(c.x, r.x + r.w));
          const cy = Math.max(r.y, Math.min(c.y, r.y + r.h));
          if ((cx - c.x) ** 2 + (cy - c.y) ** 2 < c.r * c.r) sc += 3;
        }
        for (const sg of obs.segs) {
          const mx = (sg.x1 + sg.x2) / 2, my = (sg.y1 + sg.y2) / 2;
          for (const [px, py] of [[sg.x1, sg.y1], [sg.x2, sg.y2], [mx, my]]) {
            if (px >= r.x && px <= r.x + r.w && py >= r.y && py <= r.y + r.h) sc += 1;
          }
        }
        for (const q of obs.rects) {
          if (r.x < q.x + q.w && r.x + r.w > q.x && r.y < q.y + q.h && r.y + r.h > q.y) sc += q.hud ? 5 : 2;
        }
        for (const L of (this._labels || [])) {
          if (L.anchor && L.anchor.x >= r.x && L.anchor.x <= r.x + r.w && L.anchor.y >= r.y && L.anchor.y <= r.y + r.h) sc += L.priority >= 2 ? 2 : 0;
        }
        if (sc < bestScore) { bestScore = sc; x0 = sp.x; y0 = sp.y; }
        if (sc === 0) break;
      }
      this._legendRect = prevLegend;
    }
    this._legendRect = { x: x0 - 3, y: y0 - 3, w: w + 6, h: h + 6 };
    ctx.save();
    ctx.fillStyle = "rgba(255,255,255,0.93)";
    ctx.strokeStyle = "#111111";
    ctx.lineWidth = 1.2;
    ctx.fillRect(x0, y0, w, h);
    ctx.strokeRect(x0, y0, w, h);
    ctx.textAlign = "left";
    ctx.textBaseline = "top";
    ctx.font = 'bold 10px "SF Mono", monospace';
    rows.forEach((r, i) => {
      const y = y0 + 5 + i * lh;
      ctx.fillStyle = r.color;
      ctx.fillText(r.label, x0 + 8, y);
      ctx.font = FONT_SMALL;
      let tx = x0 + 24;
      if (r.bar) {
        const L = Math.max(8, Math.min(90, r.bar));
        arrow(ctx, tx, y + 5, tx + L, y + 5, r.color, 2, r.dashed, 5);
        tx += L + 6;
      }
      ctx.fillStyle = "#333333";
      ctx.fillText(r.text, tx, y);
      ctx.font = 'bold 10px "SF Mono", monospace';
    });
    ctx.restore();
  },

  /**
   * Campo eléctrico: malla de flechas con longitud en escala logarítmica
   */
  drawElectricField(engine) {
    if (!sceneHasCharges(engine)) return;
    const ctx = this.ctx;
    const B = this.drawBounds();
    // En la hoja infinita la malla se ancla a múltiplos del paso (no "baila" al desplazar) y se aclara al alejar
    const step = this.sheet.infinite ? Math.max(44, Math.ceil((B.r - B.l) / 60 / 44) * 44) : 44;
    const x0 = this.sheet.infinite ? Math.floor(B.l / step) * step : B.l;
    const y0 = this.sheet.infinite ? Math.floor(B.t / step) * step : B.t;
    const sources = fieldSourceCharges(engine);
    ctx.save();
    for (let y = y0 + step / 2; y < B.b; y += step) {
      for (let x = x0 + step / 2; x < B.r; x += step) {
        const E = electricFieldAt(engine, { x, y }, sources);
        if (!E) continue;
        const mag = Math.hypot(E.ex, E.ey);
        if (mag < 1e-3) continue;
        const L = Math.max(4, Math.min(19, 5 + 6 * (Math.log10(mag) - 3.5)));
        const alpha = Math.max(0.15, Math.min(0.85, 0.2 + 0.25 * (Math.log10(mag) - 3.5)));
        const ux = E.ex / mag;
        const uy = E.ey / mag;
        arrow(ctx, x - ux * L / 2, y - uy * L / 2, x + ux * L / 2, y + uy * L / 2, `rgba(106,27,154,${alpha.toFixed(2)})`, 1.1, false, 4);
      }
    }
    ctx.restore();
  },

  /**
   * Dibuja un instrumento según su tipo
   */
  drawInstrument(inst, engine, isHovered, isSelected, isDeleteMode) {
    if (inst.hidden) return;
    if (inst.type === "photogate") this.drawPhotogate(inst, isHovered, isSelected, isDeleteMode);
    else if (inst.type === "ruler") this.drawRuler(inst, engine, isHovered, isSelected, isDeleteMode);
    else if (inst.type === "launcher") this.drawLauncher(inst, engine, isHovered, isSelected, isDeleteMode);
    else if (inst.type === "string") this.drawWaveString(inst, engine, isHovered, isSelected, isDeleteMode);
    else if (inst.type === "capacitor") this.drawCapacitor(inst, engine, isHovered, isSelected, isDeleteMode);
  },

  /**
   * Capacitor de placas paralelas (perspectiva caballera, separación exagerada) conectado a un
   * capacímetro digital de 3½ dígitos con selector de escala
   */
  drawCapacitor(C, engine, isHovered = false, isSelected = false, isDeleteMode = false) {
    const ctx = this.ctx;
    const stroke = isDeleteMode && isHovered ? this.accentDeleteColor : this.strokeColor;
    const lw = isHovered || isSelected ? 2.2 : 1.6;
    const exempt = (fn) => (this.withExemptText ? this.withExemptText(fn) : fn());
    const { cap, meter, meterW, meterH } = C.layout();
    const s = C.plateSide();
    const g = C.plateGap();
    const x1 = cap.x - g / 2;
    const x2 = cap.x + g / 2;
    const cy = cap.y;
    // Esquina de la placa en (y, z) proyectada: X = x + 0.5·z, Y = y − 0.35·z
    const P = (x, y, z) => ({ x: x + 0.5 * z, y: cy + y - 0.35 * z });
    const h = s / 2;
    const plate = (x) => [P(x, -h, -h), P(x, h, -h), P(x, h, h), P(x, -h, h)];
    const poly = (pts) => {
      ctx.beginPath();
      ctx.moveTo(pts[0].x, pts[0].y);
      for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
      ctx.closePath();
    };
    const mat = C.material;
    ctx.save();

    // --- Cables (ruta sin cruces): placa izquierda → borne Cx, placa derecha → borne COM ---
    const T = C.terminals();
    const yHigh = T.com.y + 30;
    const yLow = T.com.y + 46;
    const bL = P(x1, h, 0);
    const bR = P(x2, h, 0);
    ctx.lineWidth = 2;
    ctx.lineJoin = "round";
    ctx.strokeStyle = "#c62828";
    ctx.beginPath();
    ctx.moveTo(bL.x, bL.y);
    ctx.lineTo(bL.x, yLow);
    ctx.lineTo(T.cx.x, yLow);
    ctx.lineTo(T.cx.x, T.cx.y);
    ctx.stroke();
    ctx.strokeStyle = "#1a237e";
    ctx.beginPath();
    ctx.moveTo(bR.x, bR.y);
    ctx.lineTo(bR.x, yHigh);
    ctx.lineTo(T.com.x, yHigh);
    ctx.lineTo(T.com.x, T.com.y);
    ctx.stroke();

    // --- Placa del fondo, dieléctrico y placa del frente ---
    const plateFill = "#eceff1";
    ctx.lineWidth = lw;
    ctx.strokeStyle = stroke;
    ctx.fillStyle = plateFill;
    poly(plate(x1));
    ctx.fill();
    ctx.stroke();
    if (mat.color) {
      ctx.fillStyle = mat.color;
      ctx.strokeStyle = "rgba(17,17,17,0.35)";
      ctx.lineWidth = 1;
      // Cara frontal (z = −h) y cara superior (y = −h) del bloque dieléctrico
      poly([P(x1, -h, -h), P(x2, -h, -h), P(x2, h, -h), P(x1, h, -h)]);
      ctx.fill();
      ctx.stroke();
      poly([P(x1, -h, -h), P(x1, -h, h), P(x2, -h, h), P(x2, -h, -h)]);
      ctx.fill();
      ctx.stroke();
    }
    ctx.lineWidth = lw;
    ctx.strokeStyle = stroke;
    ctx.fillStyle = plateFill;
    poly(plate(x2));
    ctx.fill();
    ctx.stroke();
    // Bornes de conexión en las placas
    ctx.fillStyle = "#111";
    for (const b of [bL, bR]) {
      ctx.beginPath();
      ctx.arc(b.x, b.y, 2.6, 0, Math.PI * 2);
      ctx.fill();
    }

    // --- Cotas: separación d (bajo las placas) y datos de la configuración ---
    const yDim = P(0, h, -h).y + 16;
    const fx1 = P(x1, h, -h).x;
    const fx2 = P(x2, h, -h).x;
    ctx.strokeStyle = "rgba(17,17,17,0.6)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(fx1, yDim - 5);
    ctx.lineTo(fx1, yDim + 5);
    ctx.moveTo(fx2, yDim - 5);
    ctx.lineTo(fx2, yDim + 5);
    ctx.moveTo(fx1, yDim);
    ctx.lineTo(fx2, yDim);
    ctx.stroke();
    ctx.font = FONT;
    ctx.fillStyle = "#111";
    ctx.textAlign = "center";
    ctx.textBaseline = "top";
    ctx.fillText(`d = ${C.gapMM.toFixed(1)} mm`, (fx1 + fx2) / 2, yDim + 6);
    ctx.textBaseline = "bottom";
    const top = P(cap.x, -h, h).y - 8;
    ctx.fillText(`A = ${Math.round(C.areaMM2)} mm²`, cap.x + 0.25 * s, top);
    ctx.fillText(`${mat.name}`, cap.x + 0.25 * s, top - 13);

    // --- Capacímetro ---
    const mx = meter.x - meterW / 2;
    const my = meter.y - meterH / 2;
    ctx.lineWidth = isHovered || isSelected ? 2.6 : 2;
    ctx.strokeStyle = stroke;
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    if (ctx.roundRect) ctx.roundRect(mx, my, meterW, meterH, 14);
    else ctx.rect(mx, my, meterW, meterH);
    ctx.fill();
    ctx.stroke();
    ctx.lineWidth = 1;
    ctx.strokeStyle = "rgba(17,17,17,0.35)";
    ctx.beginPath();
    if (ctx.roundRect) ctx.roundRect(mx + 7, my + 7, meterW - 14, meterH - 14, 9);
    else ctx.rect(mx + 7, my + 7, meterW - 14, meterH - 14);
    ctx.stroke();

    // Pantalla LCD de 3½ dígitos
    const R = C.reading();
    const lcd = { x: mx + 20, y: my + 30, w: meterW - 40, h: 56 };
    ctx.fillStyle = R.off ? "#c9cfc3" : "#dfe7d6";
    ctx.strokeStyle = "#111";
    ctx.lineWidth = 1.4;
    ctx.fillRect(lcd.x, lcd.y, lcd.w, lcd.h);
    ctx.strokeRect(lcd.x, lcd.y, lcd.w, lcd.h);
    exempt(() => {
      ctx.fillStyle = "rgba(17,17,17,0.55)";
      ctx.font = '8px "SF Mono", monospace';
      ctx.textAlign = "center";
      ctx.textBaseline = "bottom";
      ctx.fillText("CAPACÍMETRO", meter.x, lcd.y - 6);
      if (!R.off) {
        ctx.fillStyle = "#1b1b1b";
        ctx.font = 'bold 30px "SF Mono", monospace';
        ctx.textBaseline = "middle";
        if (R.over) {
          ctx.textAlign = "left";
          ctx.fillText(R.text, lcd.x + 10, lcd.y + lcd.h / 2 + 1);
        } else {
          ctx.textAlign = "right";
          ctx.fillText(R.text, lcd.x + lcd.w - 34, lcd.y + lcd.h / 2 + 1);
        }
        ctx.font = 'bold 11px "SF Mono", monospace';
        ctx.textAlign = "right";
        ctx.textBaseline = "bottom";
        ctx.fillText(R.unit, lcd.x + lcd.w - 6, lcd.y + lcd.h - 6);
      }
    });

    // Selector de escala
    const D = C.dialGeometry();
    ctx.strokeStyle = stroke;
    ctx.lineWidth = 1.6;
    ctx.fillStyle = "#f4f4f2";
    ctx.beginPath();
    ctx.arc(D.c.x, D.c.y, D.R, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.arc(D.c.x, D.c.y, D.R * 0.55, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    const sel = D.marks.find((m) => m.index === C.rangeIndex) || D.marks[0];
    ctx.strokeStyle = "#111";
    ctx.lineWidth = 4;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(D.c.x - Math.cos(sel.angle) * D.R * 0.35, D.c.y + Math.sin(sel.angle) * D.R * 0.35);
    ctx.lineTo(D.c.x + Math.cos(sel.angle) * (D.R - 6), D.c.y - Math.sin(sel.angle) * (D.R - 6));
    ctx.stroke();
    ctx.lineCap = "butt";
    exempt(() => {
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      for (const m of D.marks) {
        const active = m.index === C.rangeIndex;
        ctx.font = active ? 'bold 10px "SF Mono", monospace' : '9px "SF Mono", monospace';
        ctx.fillStyle = active ? "#111" : "rgba(17,17,17,0.5)";
        const txt = m.index < 0 ? "OFF" : METER_RANGES[m.index].label + "F";
        ctx.fillText(txt, m.x, m.y);
      }
    });

    // Bornes COM y Cx
    for (const [pt, col, txt] of [[T.com, "#1a237e", "COM"], [T.cx, "#c62828", "Cx"]]) {
      ctx.fillStyle = "#111";
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, 8, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = col;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, 8, 0, Math.PI * 2);
      ctx.stroke();
      exempt(() => {
        ctx.fillStyle = "#111";
        ctx.font = '8px "SF Mono", monospace';
        ctx.textAlign = "center";
        ctx.textBaseline = "bottom";
        ctx.fillText(txt, pt.x, pt.y - 11);
      });
    }

    if (isSelected) {
      ctx.setLineDash([4, 4]);
      ctx.strokeStyle = "rgba(17,17,17,0.45)";
      ctx.lineWidth = 1;
      ctx.strokeRect(mx - 6, my - 6, meterW + 12, meterH + 12);
      ctx.setLineDash([]);
    }
    ctx.restore();
  },

  /** Capa de fondo: regiones de campo y cubeta de ondas (por debajo de los cuerpos) */
  drawBackgroundInstrument(inst, engine, isHovered, isSelected, isDeleteMode) {
    if (inst.type === "fluid") this.drawFluid(inst, engine, isHovered, isSelected, isDeleteMode);
    else if (inst.type === "efield") this.drawEFieldRegion(inst, engine, isHovered, isSelected, isDeleteMode);
    else if (inst.type === "bfield") this.drawBFieldRegion(inst, engine, isHovered, isSelected, isDeleteMode);
    else if (inst.type === "ripple") this.drawRippleTank(inst, engine, isHovered, isSelected, isDeleteMode);
  },

  /** Clave del estado de las fuentes de campo (para no recalcular líneas si nada cambió) */
  fieldKey(engine) {
    let k = "";
    for (const n of fieldSourceCharges(engine)) k += `${n.position.x.toFixed(1)},${n.position.y.toFixed(1)},${n.charge};`;
    for (const r of engine.instruments) if (r.type === "efield") k += `E${r.x},${r.y},${r.width},${r.height},${r.magnitude},${r.direction};`;
    return k;
  },

  /**
   * Líneas de campo eléctrico con flechas de sentido (de + a −)
   */
  drawFieldLines(engine) {
    if (!sceneHasPointCharges(engine)) return;
    const key = this.fieldKey(engine);
    const now = typeof performance !== "undefined" ? performance.now() : Date.now();
    // Recalcular cuando cambian las fuentes, como máximo ~14 veces por segundo mientras se mueven
    if (this._fieldLinesKey !== key && (!this._fieldLines || now - (this._fieldLinesT || 0) > 70)) {
      this._fieldLines = computeFieldLines(engine);
      this._fieldLinesKey = key;
      this._fieldLinesT = now;
    }
    const ctx = this.ctx;
    ctx.save();
    ctx.strokeStyle = "rgba(74, 20, 140, 0.62)";
    ctx.fillStyle = "rgba(74, 20, 140, 0.8)";
    ctx.lineWidth = 1.1;
    for (const line of this._fieldLines) {
      const pts = line.pts;
      if (pts.length < 2) continue;
      ctx.beginPath();
      ctx.moveTo(pts[0].x, pts[0].y);
      for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
      ctx.stroke();
      // Flechas de sentido a lo largo de la línea (sentido de E)
      for (let i = 18; i < pts.length - 2; i += 34) {
        const a = pts[i];
        const b = pts[i + 1];
        let dx = b.x - a.x;
        let dy = b.y - a.y;
        const L = Math.hypot(dx, dy) || 1;
        dx = (dx / L) * line.sign;
        dy = (dy / L) * line.sign;
        const h = 5;
        ctx.beginPath();
        ctx.moveTo(a.x + dx * h, a.y + dy * h);
        ctx.lineTo(a.x - dx * h - dy * h * 0.55, a.y - dy * h + dx * h * 0.55);
        ctx.lineTo(a.x - dx * h + dy * h * 0.55, a.y - dy * h - dx * h * 0.55);
        ctx.closePath();
        ctx.fill();
      }
    }
    ctx.restore();
  },

  /**
   * Equipotenciales de las cargas puntuales (marching squares sobre una malla de V)
   * Niveles: V_i = ±k·Q_ref / r_i para radios r_i de referencia, con rótulo en voltios.
   */
  drawEquipotentials(engine) {
    if (!sceneHasPointCharges(engine)) return;
    const sheet = this.sheet;
    // Malla de potencial: toda la hoja finita, o (hoja infinita) la vista ampliada con paso adaptado al zoom
    let step = 8;
    let gx0 = 0;
    let gy0 = 0;
    let gw = sheet.width;
    let gh = sheet.height;
    if (sheet.infinite) {
      const Vw = this.viewRect();
      step = Math.max(8, Math.ceil((Vw.r - Vw.l) / 200 / 8) * 8);
      const blk = step * 16;
      gx0 = Math.floor((Vw.l - 100) / blk) * blk;
      gy0 = Math.floor((Vw.t - 100) / blk) * blk;
      gw = Math.ceil((Vw.r + 100 - gx0) / blk) * blk;
      gh = Math.ceil((Vw.b + 100 - gy0) / blk) * blk;
    }
    const nx = Math.ceil(gw / step) + 1;
    const ny = Math.ceil(gh / step) + 1;
    const key = this.fieldKey(engine) + `|V|${gx0},${gy0},${step},${nx},${ny}`;
    const nowE = typeof performance !== "undefined" ? performance.now() : Date.now();
    if (this._equiKey !== key && (!this._equi || nowE - (this._equiT || 0) > 120)) {
      this._equiT = nowE;
      const V = new Float64Array(nx * ny);
      const sources = fieldSourceCharges(engine);
      for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) V[j * nx + i] = potentialAt(engine, { x: gx0 + i * step, y: gy0 + j * step }, sources);
      const qRef = Math.max(...sources.map((n) => Math.abs(n.charge)));
      const levels = [];
      for (const r of [0.25, 0.4, 0.6, 0.9, 1.3, 1.9, 2.8, 4.0]) {
        const v = (K_COULOMB * qRef * 1e-6) / r;
        levels.push(v, -v);
      }
      levels.push(0);
      const segs = [];
      for (const lv of levels) {
        const list = [];
        for (let j = 0; j < ny - 1; j++) {
          for (let i = 0; i < nx - 1; i++) {
            const v0 = V[j * nx + i], v1 = V[j * nx + i + 1], v2 = V[(j + 1) * nx + i + 1], v3 = V[(j + 1) * nx + i];
            const c = (v0 > lv ? 1 : 0) | (v1 > lv ? 2 : 0) | (v2 > lv ? 4 : 0) | (v3 > lv ? 8 : 0);
            if (c === 0 || c === 15) continue;
            const x = gx0 + i * step, y = gy0 + j * step;
            const lerp = (a, b) => (Math.abs(b - a) < 1e-12 ? 0.5 : (lv - a) / (b - a));
            const e = [
              { x: x + lerp(v0, v1) * step, y },
              { x: x + step, y: y + lerp(v1, v2) * step },
              { x: x + lerp(v3, v2) * step, y: y + step },
              { x, y: y + lerp(v0, v3) * step }
            ];
            const table = { 1: [[3, 0]], 2: [[0, 1]], 3: [[3, 1]], 4: [[1, 2]], 5: [[3, 2], [0, 1]], 6: [[0, 2]], 7: [[3, 2]], 8: [[2, 3]], 9: [[0, 2]], 10: [[0, 3], [1, 2]], 11: [[1, 2]], 12: [[1, 3]], 13: [[0, 1]], 14: [[0, 3]] };
            for (const [a, b] of table[c]) list.push(e[a], e[b]);
          }
        }
        segs.push({ lv, list });
      }
      this._equi = segs;
      this._equiKey = key;
    }
    const ctx = this.ctx;
    ctx.save();
    ctx.lineWidth = 1;
    ctx.setLineDash([3, 3]);
    ctx.font = '8px "SF Mono", monospace';
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    for (const { lv, list } of this._equi) {
      ctx.strokeStyle = lv > 0 ? "rgba(183, 28, 28, 0.45)" : (lv < 0 ? "rgba(21, 101, 192, 0.5)" : "rgba(17,17,17,0.35)");
      ctx.beginPath();
      for (let k = 0; k < list.length; k += 2) {
        ctx.moveTo(list[k].x, list[k].y);
        ctx.lineTo(list[k + 1].x, list[k + 1].y);
      }
      ctx.stroke();
      // Rótulo del nivel en un segmento representativo
      if (list.length > 40) {
        const p = list[Math.floor(list.length / 2) & ~1];
        const txt = `${lv >= 0 ? "+" : ""}${Math.abs(lv) >= 1000 ? (lv / 1000).toFixed(0) + " kV" : lv.toFixed(0) + " V"}`;
        ctx.fillStyle = lv > 0 ? "#b71c1c" : (lv < 0 ? "#0d47a1" : "#333333");
        this.withLabelPolicy({ priority: 0, droppable: true, maxShift: 14 }, () => ctx.fillText(txt, p.x, p.y));
      }
    }
    ctx.restore();
  },

  /**
   * Condensador de placas paralelas: placas con signo, líneas de campo paralelas y ΔV
   */
  drawEFieldRegion(reg, engine, isHovered = false, isSelected = false, isDeleteMode = false) {
    const ctx = this.ctx;
    const ppm = engine.pixelsPerMeter;
    const stroke = isDeleteMode && isHovered ? this.accentDeleteColor : this.strokeColor;
    const d = reg.dir;
    const { x, y, width: w, height: h } = reg;
    ctx.save();
    ctx.fillStyle = "rgba(106, 27, 154, 0.04)";
    ctx.fillRect(x, y, w, h);
    // Líneas de campo uniformes (de la placa + a la placa −)
    ctx.strokeStyle = "rgba(106, 27, 154, 0.38)";
    ctx.fillStyle = "rgba(106, 27, 154, 0.55)";
    ctx.lineWidth = 1;
    const spacing = 40;
    if (d.x === 0) {
      for (let lx = x + spacing / 2; lx < x + w; lx += spacing) {
        ctx.beginPath(); ctx.moveTo(lx, y + 6); ctx.lineTo(lx, y + h - 6); ctx.stroke();
        const my = y + h / 2;
        ctx.beginPath(); ctx.moveTo(lx, my + d.y * 6); ctx.lineTo(lx - 4, my - d.y * 3); ctx.lineTo(lx + 4, my - d.y * 3); ctx.closePath(); ctx.fill();
      }
    } else {
      for (let ly = y + spacing / 2; ly < y + h; ly += spacing) {
        ctx.beginPath(); ctx.moveTo(x + 6, ly); ctx.lineTo(x + w - 6, ly); ctx.stroke();
        const mx = x + w / 2;
        ctx.beginPath(); ctx.moveTo(mx + d.x * 6, ly); ctx.lineTo(mx - d.x * 3, ly - 4); ctx.lineTo(mx - d.x * 3, ly + 4); ctx.closePath(); ctx.fill();
      }
    }
    // Placas: la positiva es la de origen del campo
    ctx.strokeStyle = stroke;
    ctx.lineWidth = isHovered || isSelected ? 4 : 3.2;
    const plates = d.x === 0
      ? [{ a: [x, y], b: [x + w, y], sign: d.y > 0 ? "+" : "−" }, { a: [x, y + h], b: [x + w, y + h], sign: d.y > 0 ? "−" : "+" }]
      : [{ a: [x, y], b: [x, y + h], sign: d.x > 0 ? "+" : "−" }, { a: [x + w, y], b: [x + w, y + h], sign: d.x > 0 ? "−" : "+" }];
    ctx.font = 'bold 12px "SF Mono", monospace';
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    for (const pl of plates) {
      ctx.beginPath(); ctx.moveTo(pl.a[0], pl.a[1]); ctx.lineTo(pl.b[0], pl.b[1]); ctx.stroke();
      ctx.fillStyle = pl.sign === "+" ? "#b71c1c" : "#0d47a1";
      const n = Math.max(2, Math.floor((d.x === 0 ? w : h) / 50));
      for (let k = 0; k < n; k++) {
        const t = (k + 0.5) / n;
        const px = pl.a[0] + (pl.b[0] - pl.a[0]) * t;
        const py = pl.a[1] + (pl.b[1] - pl.a[1]) * t;
        const off = d.x === 0 ? [0, (pl.a[1] === y ? -9 : 9)] : [(pl.a[0] === x ? -9 : 9), 0];
        this.withExemptText(() => ctx.fillText(pl.sign, px + off[0], py + off[1]));
      }
    }
    if (isSelected) {
      ctx.setLineDash([3, 3]);
      ctx.lineWidth = 1.2;
      ctx.strokeStyle = this.strokeColor;
      ctx.strokeRect(x - 4, y - 4, w + 8, h + 8);
      ctx.setLineDash([]);
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(x + w - 5, y + h - 5, 10, 10);
      ctx.strokeRect(x + w - 5, y + h - 5, 10, 10);
    }
    const gap = reg.gapPx / ppm;
    // Equipotenciales entre placas: planos paralelos a ellas, V = E·(d − s) tomando V = 0 en la placa −
    if (this.viz && this.viz.equipotentials && reg.magnitude > 0) {
      const dv = reg.magnitude * gap;
      const raw = dv / 5;
      const e10 = Math.pow(10, Math.floor(Math.log10(raw)));
      const m = raw / e10;
      const step = (m < 1.5 ? 1 : m < 3.5 ? 2 : m < 7.5 ? 5 : 10) * e10;
      ctx.save();
      ctx.strokeStyle = "rgba(183, 28, 28, 0.5)";
      ctx.setLineDash([3, 3]);
      ctx.lineWidth = 1;
      ctx.font = '8px "SF Mono", monospace';
      ctx.fillStyle = "#b71c1c";
      for (let V = step; V < dv - 1e-9; V += step) {
        const sPx = (1 - V / dv) * reg.gapPx; // distancia desde la placa + a lo largo del campo
        ctx.beginPath();
        if (d.x === 0) {
          const ly = d.y > 0 ? y + sPx : y + h - sPx;
          ctx.moveTo(x, ly); ctx.lineTo(x + w, ly);
          ctx.stroke();
          ctx.textAlign = "right";
          ctx.textBaseline = "bottom";
          ctx.fillText(`${+V.toPrecision(3)} V`, x + w - 4, ly - 1);
        } else {
          const lx = d.x > 0 ? x + sPx : x + w - sPx;
          ctx.moveTo(lx, y); ctx.lineTo(lx, y + h);
          ctx.stroke();
          ctx.textAlign = "left";
          ctx.textBaseline = "bottom";
          ctx.fillText(`${+V.toPrecision(3)} V`, lx + 2, y + h - 4);
        }
      }
      ctx.restore();
    }
    labelBox(ctx, x + 6, y + 8, [`E = ${reg.magnitude.toFixed(1)} N/C · ΔV = ${(reg.magnitude * gap).toFixed(1)} V`], { color: isDeleteMode && isHovered ? this.accentDeleteColor : "#4a148c" });
    ctx.restore();
  },

  /**
   * Región de campo magnético uniforme: ⊙ saliente / ⊗ entrante
   */
  drawBFieldRegion(reg, engine, isHovered = false, isSelected = false, isDeleteMode = false) {
    const ctx = this.ctx;
    const { x, y, width: w, height: h } = reg;
    const col = isDeleteMode && isHovered ? this.accentDeleteColor : "rgba(0, 96, 100, 0.55)";
    ctx.save();
    ctx.fillStyle = "rgba(0, 96, 100, 0.035)";
    ctx.fillRect(x, y, w, h);
    ctx.strokeStyle = col;
    ctx.lineWidth = isHovered || isSelected ? 2 : 1.3;
    ctx.setLineDash([7, 4]);
    ctx.strokeRect(x, y, w, h);
    ctx.setLineDash([]);
    const sp = 46;
    ctx.lineWidth = 1;
    for (let py = y + sp / 2; py < y + h; py += sp) {
      for (let px = x + sp / 2; px < x + w; px += sp) {
        ctx.beginPath();
        ctx.arc(px, py, 4.5, 0, Math.PI * 2);
        ctx.stroke();
        if (reg.bz >= 0) {
          ctx.fillStyle = col;
          ctx.beginPath();
          ctx.arc(px, py, 1.4, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.moveTo(px - 3, py - 3); ctx.lineTo(px + 3, py + 3);
          ctx.moveTo(px + 3, py - 3); ctx.lineTo(px - 3, py + 3);
          ctx.stroke();
        }
      }
    }
    if (isSelected) {
      ctx.fillStyle = "#ffffff";
      ctx.strokeStyle = this.strokeColor;
      ctx.lineWidth = 1.2;
      ctx.fillRect(x + w - 5, y + h - 5, 10, 10);
      ctx.strokeRect(x + w - 5, y + h - 5, 10, 10);
    }
    labelBox(ctx, x + w - 6, y + h - 22, [`B = ${Math.abs(reg.bz).toFixed(2)} T ${reg.bz >= 0 ? "⊙" : "⊗"}`], { alignRight: true, color: isDeleteMode && isHovered ? this.accentDeleteColor : "#004d40" });
    ctx.restore();
  },

  /**
   * Cuerda tensa: generador, perfil de la onda, extremo (fijo / libre / absorbente), sonda y envolvente
   */
  drawWaveString(s, engine, isHovered = false, isSelected = false, isDeleteMode = false) {
    const ctx = this.ctx;
    const ppm = engine.pixelsPerMeter;
    const N = s.segments;
    const stroke = isDeleteMode && isHovered ? this.accentDeleteColor : this.strokeColor;
    const xEnd = s.x0 + s.length;
    ctx.save();
    // Línea de equilibrio
    ctx.strokeStyle = "rgba(17,17,17,0.2)";
    ctx.setLineDash([4, 4]);
    ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(s.x0, s.y0); ctx.lineTo(xEnd, s.y0); ctx.stroke();
    ctx.setLineDash([]);
    // Envolvente de amplitud (patrón estacionario)
    ctx.fillStyle = "rgba(21, 101, 192, 0.08)";
    ctx.beginPath();
    for (let i = 0; i <= N; i++) ctx.lineTo(s.x0 + (i / N) * s.length, s.y0 - s.envelope[i] * ppm);
    for (let i = N; i >= 0; i--) ctx.lineTo(s.x0 + (i / N) * s.length, s.y0 + s.envelope[i] * ppm);
    ctx.closePath();
    ctx.fill();
    // Nodos teóricos con extremo fijo (cada λ/2 desde el extremo derecho)
    if (s.leftMode === "sine" && s.rightMode === "fixed" && s.frequency > 0) {
      const halfLam = (s.speed / s.frequency / 2) * ppm;
      ctx.fillStyle = "rgba(183, 28, 28, 0.7)";
      ctx.font = '8px "SF Mono", monospace';
      ctx.textAlign = "center";
      ctx.textBaseline = "top";
      for (let xn = xEnd; xn >= s.x0 - 1; xn -= halfLam) {
        ctx.fillRect(xn - 0.75, s.y0 + 4, 1.5, 7);
        ctx.fillText("N", xn, s.y0 + 12);
      }
    }
    // Cuerda
    ctx.strokeStyle = stroke;
    ctx.lineWidth = isHovered || isSelected ? 2.6 : 2;
    ctx.lineJoin = "round";
    ctx.beginPath();
    for (let i = 0; i <= N; i++) {
      const px = s.x0 + (i / N) * s.length;
      const py = s.y0 - s.y[i] * ppm;
      if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.stroke();
    // Generador (vibrador)
    const gy = s.y0 - s.y[0] * ppm;
    ctx.fillStyle = "#ffffff";
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.rect(s.x0 - 38, s.y0 - 22, 30, 44);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(s.x0 - 31, s.y0);
    for (let k = 0; k <= 16; k++) ctx.lineTo(s.x0 - 31 + k, s.y0 - 6 * Math.sin((k / 16) * 2 * Math.PI));
    ctx.stroke();
    ctx.beginPath(); ctx.moveTo(s.x0 - 8, gy); ctx.lineTo(s.x0, gy); ctx.stroke();
    ctx.beginPath(); ctx.arc(s.x0, gy, 3, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Extremo derecho
    ctx.strokeStyle = stroke;
    if (s.rightMode === "fixed") {
      ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.moveTo(xEnd, s.y0 - 24); ctx.lineTo(xEnd, s.y0 + 24); ctx.stroke();
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      for (let k = -24; k < 24; k += 6) { ctx.moveTo(xEnd, s.y0 + k); ctx.lineTo(xEnd + 7, s.y0 + k + 6); }
      ctx.stroke();
    } else if (s.rightMode === "free") {
      ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(xEnd + 4, s.y0 - 60); ctx.lineTo(xEnd + 4, s.y0 + 60); ctx.stroke();
      const ey = s.y0 - s.y[N] * ppm;
      ctx.beginPath(); ctx.arc(xEnd + 4, ey, 5, 0, Math.PI * 2); ctx.fillStyle = "#ffffff"; ctx.fill(); ctx.stroke();
    } else {
      const grd = ctx.createLinearGradient(xEnd, 0, xEnd + 40, 0);
      grd.addColorStop(0, "rgba(17,17,17,0.05)");
      grd.addColorStop(1, "rgba(17,17,17,0.35)");
      ctx.fillStyle = grd;
      ctx.fillRect(xEnd, s.y0 - 26, 40, 52);
      ctx.lineWidth = 1.2;
      ctx.strokeRect(xEnd, s.y0 - 26, 40, 52);
    }
    // Sonda: punto donde se mide y(t) (se arrastra a lo largo de la cuerda); muestra su elongación
    const ip = Math.round(s.probe * N);
    const pp = s.pointAt(ip, ppm);
    const yp = s.displayY ? s.displayY(ip) : s.y[ip];
    ctx.save();
    ctx.strokeStyle = "rgba(230, 81, 0, 0.55)";
    ctx.lineWidth = 1;
    ctx.setLineDash([3, 3]);
    ctx.beginPath(); ctx.moveTo(pp.x, s.y0); ctx.lineTo(pp.x, pp.y); ctx.stroke();
    ctx.setLineDash([]);
    ctx.beginPath(); ctx.moveTo(pp.x - 4, s.y0); ctx.lineTo(pp.x + 4, s.y0); ctx.stroke();
    ctx.restore();
    ctx.fillStyle = "#e65100";
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.arc(pp.x, pp.y, 4.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.font = FONT_SMALL;
    ctx.fillStyle = "#e65100";
    ctx.textAlign = "left";
    ctx.textBaseline = "bottom";
    ctx.fillText(`sonda y = ${(Math.abs(yp) < 5e-4 ? 0 : yp).toFixed(3)} m`, pp.x + 7, Math.min(pp.y, s.y0) - 6);
    if (isSelected) {
      ctx.setLineDash([3, 3]);
      ctx.strokeStyle = this.strokeColor;
      ctx.lineWidth = 1.1;
      ctx.strokeRect(s.x0 - 44, s.y0 - 70, s.length + 92, 140);
      ctx.setLineDash([]);
    }
    const lam = s.frequency > 0 ? s.speed / s.frequency : null;
    const vals = [`v = ${s.speed.toFixed(2)} m/s`];
    if (s.leftMode === "sine") vals.push(`f = ${s.frequency.toFixed(2)} Hz`, `λ = ${lam ? lam.toFixed(2) : "—"} m`);
    labelBox(ctx, s.x0 - 38, s.y0 + 34, [vals.join(" · ")], { color: isDeleteMode && isHovered ? this.accentDeleteColor : "#111111" });
    ctx.restore();
  },

  /**
   * Cubeta de ondas: mapa de elongación (o intensidad media), obstáculos, fuentes y direcciones teóricas
   */
  drawRippleTank(t, engine, isHovered = false, isSelected = false, isDeleteMode = false) {
    const ctx = this.ctx;
    const { nx, ny } = t;
    if (!this._rippleCanvas) this._rippleCanvas = document.createElement("canvas");
    const off = this._rippleCanvas;
    if (off.width !== nx || off.height !== ny) {
      off.width = nx;
      off.height = ny;
      this._rippleImg = null;
    }
    const octx = off.getContext("2d");
    if (!this._rippleImg) this._rippleImg = octx.createImageData(nx, ny);
    const img = this._rippleImg;
    const data = img.data;
    // Escalas de color. Con rendijas, cada lado de la barrera tiene la suya: la onda que pasa por las
    // rendijas es mucho más débil que la incidente y con una sola escala un lado se satura o el otro no se ve.
    // Se usa el máximo reciente de cada zona (sube al instante, baja despacio: sin parpadeo).
    const slit = t.mode === "double_slit" || t.mode === "single_slit";
    const bc = slit ? t.barrierCol : -1;
    const field = t.showIntensity ? t.intensity : t.u;
    let mL = 0, mR = 0;
    for (let k = 0; k < field.length; k += 2) {
      if (t.damp[k] || t.wall[k]) continue;
      const v = t.showIntensity ? field[k] : Math.abs(field[k]);
      if (slit && (k % nx) < bc) { if (v > mL) mL = v; } else if (!slit || (k % nx) > bc + 6) { if (v > mR) mR = v; }
    }
    const key = t.showIntensity ? "I" : "U";
    if (t._dispKey !== key || t._dispMode !== t.mode) { t._dispL = 0; t._dispR = 0; t._dispKey = key; t._dispMode = t.mode; }
    t._dispL = Math.max(mL, (t._dispL || 0) * 0.985);
    t._dispR = Math.max(mR, (t._dispR || 0) * 0.985);
    // Ondas: sin rendijas se conserva la escala fija (las fuentes puntuales decaen con la distancia)
    const waveScaleR = slit ? (t._dispR > 1e-6 ? 0.95 / t._dispR : 0) : 2.2;
    const waveScaleL = slit ? (t._dispL > 1e-6 ? 0.95 / t._dispL : 0) : 2.2;
    const intScaleR = t._dispR > 0 ? 1 / t._dispR : 1;
    const intScaleL = t._dispL > 0 ? 1 / t._dispL : 1;
    for (let k = 0; k < nx * ny; k++) {
      let r, g, b;
      const left = slit && (k % nx) < bc;
      if (t.wall[k]) { r = 17; g = 17; b = 17; }
      else if (t.showIntensity) {
        const v = Math.min(1, Math.sqrt(t.intensity[k] * (left ? intScaleL : intScaleR)));
        r = 255 - v * 229; g = 255 - v * 220; b = 255 - v * 129;
      } else {
        // Crestas en azul y valles en gris claro: se ve la onda completa, no sólo las crestas
        const v = Math.max(-1, Math.min(1, t.u[k] * (left ? waveScaleL : waveScaleR)));
        if (v >= 0) { r = 245 - v * 219; g = 247 - v * 212; b = 250 - v * 124; }
        else { r = 245 + v * 60; g = 247 + v * 50; b = 250 + v * 35; }
      }
      const o = k * 4;
      data[o] = r; data[o + 1] = g; data[o + 2] = b; data[o + 3] = 255;
    }
    octx.putImageData(img, 0, 0);
    ctx.save();
    ctx.imageSmoothingEnabled = true;
    ctx.drawImage(off, t.x, t.y, nx * t.cell, ny * t.cell);
    // Borde y capa absorbente
    ctx.strokeStyle = isDeleteMode && isHovered ? this.accentDeleteColor : this.strokeColor;
    ctx.lineWidth = isHovered || isSelected ? 2.6 : 2;
    ctx.strokeRect(t.x, t.y, nx * t.cell, ny * t.cell);
    ctx.strokeStyle = "rgba(17,17,17,0.2)";
    ctx.setLineDash([2, 4]);
    ctx.lineWidth = 1;
    ctx.strokeRect(t.x + 14 * t.cell, t.y + 14 * t.cell, (nx - 28) * t.cell, (ny - 28) * t.cell);
    ctx.setLineDash([]);
    // Fuentes
    for (const src of t.sourceCells()) {
      const px = t.x + (src.i + 0.5) * t.cell;
      const py = t.y + (src.j + 0.5) * t.cell;
      ctx.fillStyle = "#ffffff";
      ctx.strokeStyle = "#111111";
      ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.arc(px, py, 5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#e65100";
      ctx.beginPath(); ctx.arc(px, py, 2, 0, Math.PI * 2); ctx.fill();
      if (src.moving && t.sourceSpeed > 0) {
        // Flecha de la velocidad de la fuente
        ctx.strokeStyle = "#111111";
        ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.moveTo(px + 8, py); ctx.lineTo(px + 24, py); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(px + 24, py); ctx.lineTo(px + 19, py - 3.5); ctx.lineTo(px + 19, py + 3.5); ctx.closePath();
        ctx.fillStyle = "#111111"; ctx.fill();
      }
    }
    // Fuente más rápida que la onda: cono de Mach (senθ = c/v) detrás de la fuente
    if (t.showTheory && t.mode === "moving_source" && t.sourceSpeed > t.speed) {
      const o = t.theoryOrigin();
      const th = Math.asin(t.speed / t.sourceSpeed);
      const R = Math.max(nx, ny) * t.cell;
      ctx.save();
      ctx.beginPath(); ctx.rect(t.x, t.y, nx * t.cell, ny * t.cell); ctx.clip();
      ctx.strokeStyle = "rgba(230, 81, 0, 0.85)";
      ctx.lineWidth = 1.1;
      ctx.setLineDash([8, 5]);
      for (const sgn of [1, -1]) {
        ctx.beginPath(); ctx.moveTo(o.x, o.y); ctx.lineTo(o.x - R * Math.cos(th), o.y + sgn * R * Math.sin(th)); ctx.stroke();
      }
      ctx.setLineDash([]);
      ctx.fillStyle = "#bf360c";
      ctx.font = '9px "SF Mono", monospace';
      ctx.textAlign = "right";
      ctx.textBaseline = "bottom";
      this.withLabelPolicy({ priority: 1, droppable: true, maxShift: 22 }, () => ctx.fillText(`θ = ${(th * 180 / Math.PI).toFixed(0)}°`, o.x - 0.3 * t.width * Math.cos(th), o.y - 0.3 * t.width * Math.sin(th) - 4));
      ctx.restore();
    }
    // Direcciones teóricas: máximos (d·senθ = mλ) o mínimos de difracción (a·senθ = mλ)
    if (t.showTheory) {
      const o = t.theoryOrigin();
      const R = Math.max(nx, ny) * t.cell;
      ctx.lineWidth = 1.1;
      ctx.font = '9px "SF Mono", monospace';
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      ctx.save();
      ctx.beginPath();
      ctx.rect(t.x, t.y, nx * t.cell, ny * t.cell);
      ctx.clip();
      for (const a of t.theoryAngles()) {
        const isMax = a.kind === "max";
        ctx.strokeStyle = isMax ? "rgba(230, 81, 0, 0.85)" : "rgba(17, 17, 17, 0.7)";
        ctx.setLineDash(isMax ? [8, 5] : [3, 4]);
        const ex = o.x + R * Math.cos(a.th);
        const ey = o.y - R * Math.sin(a.th);
        ctx.beginPath(); ctx.moveTo(o.x, o.y); ctx.lineTo(ex, ey); ctx.stroke();
        const lx = o.x + 0.36 * t.width * Math.cos(a.th);
        const ly = o.y - 0.36 * t.width * Math.sin(a.th);
        ctx.fillStyle = isMax ? "#bf360c" : "#111111";
        this.withLabelPolicy({ priority: 1, droppable: true, maxShift: 22 }, () => ctx.fillText(`${(a.th * 180 / Math.PI).toFixed(0)}°`, lx + 6, ly));
      }
      ctx.setLineDash([]);
      ctx.restore();
    }
    if (isSelected) {
      ctx.fillStyle = "#ffffff";
      ctx.strokeStyle = this.strokeColor;
      ctx.lineWidth = 1.2;
      ctx.fillRect(t.x + nx * t.cell - 5, t.y + ny * t.cell - 5, 10, 10);
      ctx.strokeRect(t.x + nx * t.cell - 5, t.y + ny * t.cell - 5, 10, 10);
    }
    labelBox(ctx, t.x + 6, t.y + 6, [
      t.mode === "moving_source"
        ? `λ₀ = ${t.wavelength.toFixed(2)} m · v/c = ${(t.sourceSpeed / t.speed).toFixed(2)}`
        : `λ = ${t.wavelength.toFixed(2)} m` + (t.mode === "single_slit" ? ` · a = ${t.slitWidth.toFixed(2)} m` : (t.mode === "one_source" ? "" : ` · d = ${t.separation.toFixed(2)} m`))
    ]);
    ctx.restore();
  }
});
