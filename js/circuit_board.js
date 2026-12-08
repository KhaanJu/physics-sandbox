/**
 * ============================================================================
 * circuit_board.js — Protoboard del espacio «Circuitos» (modo realista)
 *
 * Una protoboard (placa de pruebas) como la de un laboratorio de estudiantes. Cada agujero es un punto
 * de la cuadrícula; los componentes y los cables se pinchan con sus patas en los agujeros. Por dentro:
 *   - Filas 3–7 (a–e) y 9–13 (f–j): cada COLUMNA de 5 agujeros está unida por una lámina metálica.
 *   - Fila 8: el canal central, sin agujeros; separa las dos mitades (ahí se pone un integrado).
 *   - Filas 0–1 y 15–16: rieles de alimentación (+ rojo y − azul) que recorren la placa a lo largo,
 *     con los agujeros en grupos de 5. Con «rieles partidos» cada riel está cortado a la mitad, como en
 *     muchas protoboards reales: hay que unir las dos mitades con un puente.
 *
 * Así se pueden cometer los errores típicos: las dos patas de una resistencia en la misma columna
 * (queda en cortocircuito), olvidar el puente del riel partido o un LED al revés.
 *
 * Para el motor, las láminas son cables: boardLinks() une con cables ideales los agujeros ocupados de
 * cada lámina. Las funciones de este archivo son puras (se prueban en tests/circuit_validation.mjs).
 * Forma parte del modo realista del espacio de circuitos (FEATURES.realLab).
 * ============================================================================
 */

export const PB_ROWS = 17; // filas de agujeros (0 … 16)
export const PB_COLS = [20, 30, 45, 60]; // tamaños de placa (columnas)
const PB_STRIP_ROWS = "abcdefghij";

/** Fila de la placa → { kind: "rail" | "strip" | null, ... } */
function pbRowInfo(r) {
  if (r === 0) return { kind: "rail", side: "t", pol: "+" };
  if (r === 1) return { kind: "rail", side: "t", pol: "-" };
  if (r >= 3 && r <= 7) return { kind: "strip", half: "u", letter: PB_STRIP_ROWS[r - 3] };
  if (r >= 9 && r <= 13) return { kind: "strip", half: "l", letter: PB_STRIP_ROWS[r - 4] };
  if (r === 15) return { kind: "rail", side: "b", pol: "+" };
  if (r === 16) return { kind: "rail", side: "b", pol: "-" };
  return { kind: null };
}

/** En los rieles los agujeros van en grupos de 5 (cada sexta columna no hay agujero) */
const pbRailGap = (c) => c % 6 === 5;

/** ¿Hay agujero en (columna c, fila r) de una placa de «cols» columnas? */
export function pbHasHole(cols, c, r) {
  if (c < 0 || c >= cols || r < 0 || r >= PB_ROWS) return false;
  const ri = pbRowInfo(r);
  if (ri.kind === "strip") return true;
  if (ri.kind === "rail") return !pbRailGap(c);
  return false;
}

/** Lámina a la que pertenece el agujero del punto p en la placa b (null si no es un agujero) */
export function pbGroup(b, p) {
  const c = p.x - b.x, r = p.y - b.y;
  if (!pbHasHole(b.cols, c, r)) return null;
  const ri = pbRowInfo(r);
  if (ri.kind === "strip") return `${ri.half}${c}`;
  const half = b.split ? (c < b.cols / 2 ? "L" : "R") : "";
  return `${ri.side}${ri.pol}${half}`;
}

/** Nombre del agujero como en una placa real: «a12», «+ arriba 7»… */
export function pbHoleName(b, p) {
  const c = p.x - b.x, r = p.y - b.y;
  if (!pbHasHole(b.cols, c, r)) return "";
  const ri = pbRowInfo(r);
  if (ri.kind === "strip") return `${ri.letter}${c + 1}`;
  return `${ri.pol === "+" ? "+" : "−"} ${ri.side === "t" ? "arriba" : "abajo"}`;
}

/** Agujeros de la lámina g de la placa b (para resaltarla) */
export function pbGroupHoles(b, g) {
  const out = [];
  for (let r = 0; r < PB_ROWS; r++) for (let c = 0; c < b.cols; c++) {
    const p = { x: b.x + c, y: b.y + r };
    if (pbGroup(b, p) === g) out.push(p);
  }
  return out;
}

/** Placa (y lámina) bajo el punto p: la última dibujada manda */
export function pbAt(boards, p) {
  for (let i = boards.length - 1; i >= 0; i--) {
    const g = pbGroup(boards[i], p);
    if (g) return { board: boards[i], index: i, group: g };
  }
  return null;
}

/** ¿El punto de mundo w (en celdas) cae sobre el cuerpo de la placa b? */
export function pbContains(b, f) {
  return f.x >= b.x - 0.7 && f.x <= b.x + b.cols - 1 + 0.7 && f.y >= b.y - 0.7 && f.y <= b.y + PB_ROWS - 1 + 0.7;
}

/**
 * Cables internos de las placas: en cada lámina se unen en cadena los agujeros ocupados
 * (points: lista de puntos con una pata o una punta). Devuelve elementos «wire» para el motor.
 */
export function boardLinks(boards, points) {
  if (!boards || !boards.length) return [];
  const groups = new Map();
  const seen = new Set();
  for (const p of points) {
    const k = `${p.x},${p.y}`;
    if (seen.has(k)) continue;
    seen.add(k);
    const at = pbAt(boards, p);
    if (!at) continue;
    const gk = `${at.index}:${at.group}`;
    if (!groups.has(gk)) groups.set(gk, []);
    groups.get(gk).push({ x: p.x, y: p.y });
  }
  const out = [];
  let n = 0;
  for (const pts of groups.values()) {
    if (pts.length < 2) continue;
    pts.sort((p, q) => p.x - q.x || p.y - q.y);
    for (let i = 1; i < pts.length; i++) out.push({ id: `pb${n++}`, type: "wire", a: pts[i - 1], b: pts[i], _board: true });
  }
  return out;
}

/** Placas de un archivo, enlace o guardado: se descarta lo que no encaja */
export function sanitizeBoards(raw, newId) {
  if (!Array.isArray(raw)) return [];
  const out = [];
  for (const r of raw.slice(0, 8)) {
    if (!r || typeof r !== "object") continue;
    if (![r.x, r.y].every((v) => typeof v === "number" && isFinite(v) && Math.abs(v) < 1e5)) continue;
    out.push({ id: newId(), x: Math.round(r.x), y: Math.round(r.y), cols: PB_COLS.includes(r.cols) ? r.cols : 30, split: r.split === true });
  }
  return out;
}

/**
 * Dibuja las placas en coordenadas de mundo (GRID px por celda).
 * opts: { grid, selected (placa elegida), links (ver láminas), hot: { board, group } (lámina bajo el puntero),
 *         used: Set("x,y") de agujeros ocupados, tr (traducción) }
 */
export function drawBoards(ctx, boards, opts) {
  const G = opts.grid;
  for (const b of boards) {
    const x0 = (b.x - 0.75) * G, y0 = (b.y - 0.75) * G;
    const w = (b.cols - 1 + 1.5) * G, h = (PB_ROWS - 1 + 1.5) * G;
    // Cuerpo
    ctx.save();
    ctx.shadowColor = "rgba(0,0,0,0.12)";
    ctx.shadowBlur = 10;
    ctx.shadowOffsetY = 3;
    ctx.fillStyle = "#f3f1ea";
    pbRoundRect(ctx, x0, y0, w, h, 10);
    ctx.fill();
    ctx.restore();
    ctx.strokeStyle = b === opts.selected ? "#1565c0" : "#cbc6b8";
    ctx.lineWidth = b === opts.selected ? 3 : 1.5;
    pbRoundRect(ctx, x0, y0, w, h, 10);
    ctx.stroke();
    // Canal central
    ctx.fillStyle = "#e2ded2";
    ctx.fillRect(x0 + 6, (b.y + 7.62) * G, w - 12, 0.76 * G);
    // Separación de los rieles
    ctx.fillStyle = "#e9e6dc";
    ctx.fillRect(x0 + 6, (b.y + 1.55) * G, w - 12, 0.9 * G);
    ctx.fillRect(x0 + 6, (b.y + 13.55) * G, w - 12, 0.9 * G);
    // Líneas roja (+) y azul (−) de los rieles
    const line = (yy, col) => { ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x0 + 14, yy * G); ctx.lineTo(x0 + w - 14, yy * G); ctx.stroke(); };
    line(b.y - 0.5, "#d32f2f"); line(b.y + 1.5, "#1e63c8");
    line(b.y + 14.5, "#d32f2f"); line(b.y + 16.5, "#1e63c8");
    if (b.split) {
      // Corte de los rieles a la mitad
      const cx = (b.x + b.cols / 2 - 0.5) * G;
      ctx.strokeStyle = "#f3f1ea"; ctx.lineWidth = 8;
      for (const yy of [-0.5, 1.5, 14.5, 16.5]) { ctx.beginPath(); ctx.moveTo(cx - 6, (b.y + yy) * G); ctx.lineTo(cx + 6, (b.y + yy) * G); ctx.stroke(); }
    }
    // Rótulos: + y − de los rieles, letras de las filas y números de las columnas
    ctx.font = "600 13px 'SF Mono', ui-monospace, monospace";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    const rails = [[0, "+", "#d32f2f"], [1, "−", "#1e63c8"], [15, "+", "#d32f2f"], [16, "−", "#1e63c8"]];
    for (const [r, s, col] of rails) {
      ctx.fillStyle = col;
      ctx.fillText(s, (b.x - 0.45) * G, (b.y + r) * G);
      ctx.fillText(s, (b.x + b.cols - 0.55) * G, (b.y + r) * G);
    }
    ctx.font = "11px 'SF Mono', ui-monospace, monospace";
    ctx.fillStyle = "#8a8578";
    for (let r = 0; r < PB_ROWS; r++) {
      const ri = pbRowInfo(r);
      if (ri.kind !== "strip") continue;
      ctx.fillText(ri.letter, (b.x - 0.45) * G, (b.y + r) * G);
      ctx.fillText(ri.letter, (b.x + b.cols - 0.55) * G, (b.y + r) * G);
    }
    for (let c = 0; c < b.cols; c++) {
      if (c !== 0 && (c + 1) % 5 !== 0) continue;
      ctx.fillText(String(c + 1), (b.x + c) * G, (b.y + 2.35) * G);
      ctx.fillText(String(c + 1), (b.x + c) * G, (b.y + 13.65) * G);
    }
    // Láminas internas (vista de rayos X)
    const strip = (p0, p1, col) => {
      ctx.strokeStyle = col; ctx.lineWidth = 0.34 * G; ctx.lineCap = "round";
      ctx.beginPath(); ctx.moveTo(p0.x * G, p0.y * G); ctx.lineTo(p1.x * G, p1.y * G); ctx.stroke();
    };
    if (opts.links) {
      for (let c = 0; c < b.cols; c++) {
        strip({ x: b.x + c, y: b.y + 3 }, { x: b.x + c, y: b.y + 7 }, "rgba(176,140,60,0.32)");
        strip({ x: b.x + c, y: b.y + 9 }, { x: b.x + c, y: b.y + 13 }, "rgba(176,140,60,0.32)");
      }
      const halves = b.split ? [[0, Math.ceil(b.cols / 2) - 1], [Math.ceil(b.cols / 2), b.cols - 1]] : [[0, b.cols - 1]];
      for (const [r, , col] of rails) for (const [c0, c1] of halves) {
        let lo = c0, hi = c1;
        while (lo <= hi && pbRailGap(lo)) lo++;
        while (hi >= lo && pbRailGap(hi)) hi--;
        if (lo <= hi) strip({ x: b.x + lo, y: b.y + r }, { x: b.x + hi, y: b.y + r }, col === "#d32f2f" ? "rgba(211,47,47,0.22)" : "rgba(30,99,200,0.22)");
      }
    }
    // Lámina bajo el puntero
    if (opts.hot && opts.hot.board === b) {
      const holes = pbGroupHoles(b, opts.hot.group);
      ctx.fillStyle = "rgba(21,101,192,0.22)";
      for (const p of holes) ctx.fillRect((p.x - 0.32) * G, (p.y - 0.32) * G, 0.64 * G, 0.64 * G);
    }
    // Agujeros
    const s = Math.max(7, 0.24 * G);
    for (let r = 0; r < PB_ROWS; r++) for (let c = 0; c < b.cols; c++) {
      if (!pbHasHole(b.cols, c, r)) continue;
      const px = (b.x + c) * G, py = (b.y + r) * G;
      const used = opts.used && opts.used.has(`${b.x + c},${b.y + r}`);
      ctx.fillStyle = used ? "#9a8f6a" : "#4a4a4a";
      ctx.fillRect(px - s / 2, py - s / 2, s, s);
      ctx.fillStyle = "#d9d5c9";
      ctx.fillRect(px - s / 2, py - s / 2, s, 1.5);
    }
  }
}

function pbRoundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}
