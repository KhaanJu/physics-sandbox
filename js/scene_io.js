/**
 * ============================================================================
 * scene_io.js — Formato de archivo .phys (montajes del laboratorio)
 *
 * Un archivo .phys es texto JSON con:
 *   format: "phys", version, app, saved (fecha), experiment (id o null),
 *   world: hoja, escala, gravedad, amortiguamiento, restitución, rozamiento, choques, sistema de referencia,
 *   view:  cámara y capas de visualización,
 *   nodes / connectors / instruments: cada objeto con su tipo y sus parámetros.
 *
 * Se guarda el montaje en su estado inicial (el punto al que vuelve ↺), no el instante de la simulación.
 * Al abrirlo, cada objeto se reconstruye con su constructor y recupera sus parámetros. Si el archivo
 * viene de un experimento guiado y conserva su estructura, se carga el experimento (con su guía y sus
 * mediciones) y se le aplican los parámetros guardados.
 * Números especiales (Infinity) y vectores se codifican como {"$num": "Infinity"} y {"$vec": [x, y]}.
 * ============================================================================
 */

import { Vector2D } from "./vector.js";
import { Body, Anchor, Slider, MotorizedSlider, Spring, Rod, Rope, Pulley, PulleyRope } from "./entities.js";
import { Damper, Spring2D, PointCharge, Attractor, Launcher, FluidTank, Photogate, Ruler, UniformEField, UniformBField } from "./lab_entities.js";
import { WaveString, RippleTank } from "./lab_waves.js";
import { ParallelPlateCapacitor } from "./lab_capacitor.js";

export const PHYS_FORMAT = "phys";
export const PHYS_VERSION = 1;
export const PHYS_EXTENSION = ".phys";

/** Propiedades de estado pasajero o de interacción que no forman parte del montaje */
const SKIP = new Set([
  "type", "isDragging", "isHovered", "dragOffset", "force", "acceleration", "prevPosition",
  "aMeasX", "aMeasY", "aMeasValid", "prescribed", "state", "crossings", "lastShot", "blockedNow",
  "lastBlockTime", "lastGateSpeed", "lastCenterSpeed", "time", "arrival", "maxProbe", "hidden",
  "nodeA", "nodeB", "nodes", "pulleyNode", "pulleyNodes", "currentForce", "currentLength", "tension",
  "isTaut", "relSpeed", "power", "fx", "fy", "dx", "dy",
  // mediciones internas que cambian al simular (aceleración del riel, seguimiento de la órbita)
  "accel", "track", "rMin", "rMax"
]);
const KEEP_PRIVATE = new Set(["_wrap"]);
/** Claves que un archivo (o un enlace compartido) nunca puede escribir en un objeto */
const FORBIDDEN = new Set(["__proto__", "constructor", "prototype"]);
/** Límites de un montaje leído de fuera: evitan que un archivo o enlace enorme bloquee la página */
const MAX_OBJECTS = 3000;
const MAX_ARRAY = 200000;

const isVec = (v) => v && typeof v === "object" && typeof v.x === "number" && typeof v.y === "number" && typeof v.clone === "function";
const isPrim = (v) => v === null || typeof v === "number" || typeof v === "string" || typeof v === "boolean";

/** Parámetros guardables de un objeto: primitivos, vectores y listas de primitivos */
function captureProps(obj) {
  const out = {};
  for (const k of Object.keys(obj)) {
    if (SKIP.has(k)) continue;
    if (k.startsWith("_") && !KEEP_PRIVATE.has(k)) continue;
    const v = obj[k];
    if (isPrim(v)) out[k] = v;
    else if (isVec(v)) out[k] = { x: v.x, y: v.y };
    else if (Array.isArray(v) && v.every(isPrim)) out[k] = v.slice();
  }
  return out;
}

/** Aplica parámetros guardados a un objeto ya construido (los vectores se copian en su sitio) */
function applyProps(obj, props, skip = []) {
  for (const k of Object.keys(props)) {
    if (skip.includes(k) || k === "type" || FORBIDDEN.has(k)) continue;
    const v = props[k];
    const cur = obj[k];
    // Nunca se sustituyen métodos, y un valor guardado debe ser del mismo tipo que el que tiene el objeto
    if (typeof cur === "function") continue;
    if (cur !== undefined && cur !== null && isPrim(v) && v !== null && typeof cur !== typeof v) continue;
    if (Array.isArray(v) && v.length > MAX_ARRAY) continue;
    if (v && typeof v === "object" && !Array.isArray(v) && typeof v.x === "number" && typeof v.y === "number") {
      if (isVec(obj[k])) obj[k].set(v.x, v.y);
      else obj[k] = new Vector2D(v.x, v.y);
    } else if (Array.isArray(v)) obj[k] = v.slice();
    else if (isPrim(v)) obj[k] = v;
  }
  if (isVec(obj.position) && isVec(obj.prevPosition)) obj.prevPosition.copy(obj.position);
}

/** Opciones de constructor a partir de los parámetros guardados (vectores como Vector2D) */
function asOptions(props) {
  const o = {};
  for (const k of Object.keys(props)) {
    if (k === "id" || FORBIDDEN.has(k)) continue; // identificadores nuevos: el contador interno no debe repetirse
    const v = props[k];
    o[k] = v && typeof v === "object" && !Array.isArray(v) && typeof v.x === "number" ? new Vector2D(v.x, v.y) : v;
  }
  return o;
}

/* ---------------------------- codificación JSON ---------------------------- */
function encode(value) {
  return JSON.stringify(value, (k, v) => {
    if (typeof v === "number" && !isFinite(v)) return { $num: String(v) };
    return v;
  }, 2);
}

function decode(text) {
  return JSON.parse(text, (k, v) => {
    if (v && typeof v === "object" && !Array.isArray(v)) {
      if (typeof v.$num === "string") return v.$num === "Infinity" ? Infinity : v.$num === "-Infinity" ? -Infinity : null;
      if (Array.isArray(v.$vec)) return { x: v.$vec[0], y: v.$vec[1] };
    }
    return v;
  });
}

/* ------------------------------- guardar -------------------------------- */
const isSceneInstrument = (i) => i && i.type !== "monitor" && !(i.hidden && typeof i.onSubStep === "function" && !i.getValues);

/**
 * Convierte el montaje del motor en un objeto .phys (sin escribir el archivo).
 * meta: { experiment, camera: {x, y, zoom}, viz: {…}, app }
 */
export function serializeScene(engine, meta = {}) {
  // Estado inicial de los nodos (el de ↺): posición, velocidad y coordenadas del riel
  const snap = new Map();
  if (engine.snapshot && engine.snapshot.nodes) for (const it of engine.snapshot.nodes) snap.set(it.node, it);
  const nodeIds = new Map();
  const nodes = engine.nodes.filter((n) => !n.isProjectile || (engine.snapshot && snap.has(n))).map((n, i) => {
    const p = captureProps(n);
    const s = snap.get(n);
    if (s) {
      p.position = { x: s.x, y: s.y };
      p.velocity = { x: s.vx, y: s.vy };
      if (s.s !== undefined) p.s = s.s;
      if (s.sVel !== undefined) p.sVel = s.sVel;
      if (s.railCenter) p.railCenter = { x: s.railCenter.x, y: s.railCenter.y };
    }
    const id = n.id || `n${i}`;
    nodeIds.set(n, id);
    return { type: n.type, sliderType: n.sliderType, ...p, id };
  });
  const connectors = engine.connectors.map((c) => {
    const chain = c.nodes ? c.nodes : [c.nodeA, c.nodeB];
    return { type: c.type, ...captureProps(c), nodes: chain.map((n) => nodeIds.get(n)).filter(Boolean) };
  }).filter((c) => c.nodes.length >= 2);
  // Instrumentos con estado inicial propio (la cuerda tensa ya vibrando en régimen estacionario): se guarda el de ↺
  const instSnap = new Map();
  if (engine.snapshot && engine.snapshot.instStates) for (const it of engine.snapshot.instStates) instSnap.set(it.inst, it.state);
  const plain = (st) => {
    const o = {};
    for (const k of Object.keys(st || {})) {
      const v = st[k];
      if (ArrayBuffer.isView(v)) o[k] = Array.from(v, (x) => Math.round(x * 1e9) / 1e9);
      else if (isPrim(v)) o[k] = v;
    }
    return o;
  };
  const instruments = (engine.instruments || []).filter(isSceneInstrument).map((i) => {
    const p = { type: i.type, ...captureProps(i) };
    if (i.saveState && i.restoreState && instSnap.has(i)) p.$state = plain(instSnap.get(i));
    return p;
  });
  const rf = engine.referenceFrame;
  return {
    format: PHYS_FORMAT,
    version: PHYS_VERSION,
    app: meta.app || "Laboratorio de Física 2D",
    saved: new Date().toISOString(),
    experiment: meta.experiment || null,
    world: {
      pixelsPerMeter: engine.pixelsPerMeter,
      gravity: engine.targetGravityVal !== undefined ? engine.targetGravityVal : engine.gravityVal,
      damping: engine.defaultDamping,
      restitution: engine.restitution,
      floorFriction: engine.floorFriction,
      collisions: engine.collisionsEnabled,
      infiniteSheet: !!(engine.sheet && engine.sheet.infinite),
      referenceFrame: rf ? {
        originX: rf.origin.x, originY: rf.origin.y, pixelsPerMeter: rf.pixelsPerMeter, potentialZeroY: rf.potentialZeroY,
        showAxes: rf.showAxes, showGrid: rf.showGrid, showPotentialZero: rf.showPotentialZero
      } : null
    },
    view: { camera: meta.camera || null, viz: meta.viz || null },
    nodes,
    connectors,
    instruments
  };
}

/** Texto del archivo .phys */
export function sceneToText(engine, meta) {
  return encode(serializeScene(engine, meta));
}

/* -------------------------------- abrir --------------------------------- */
/** Lee y valida el texto de un archivo .phys; lanza un error con un mensaje claro si no lo es */
export function parseScene(text) {
  let data;
  try { data = decode(text); } catch (e) { throw new Error("El archivo no es un montaje .phys válido (JSON dañado)."); }
  if (!data || data.format !== PHYS_FORMAT) throw new Error("El archivo no es un montaje .phys.");
  if (typeof data.version !== "number" || data.version > PHYS_VERSION) throw new Error("El archivo es de una versión más nueva del laboratorio.");
  for (const k of ["nodes", "connectors", "instruments"]) if (!Array.isArray(data[k])) data[k] = [];
  if (data.nodes.length + data.connectors.length + data.instruments.length > MAX_OBJECTS) throw new Error("El montaje tiene demasiados objetos para abrirlo.");
  // Cada objeto debe ser un objeto con tipo; el resto se descarta
  for (const k of ["nodes", "connectors", "instruments"]) data[k] = data[k].filter((o) => o && typeof o === "object" && !Array.isArray(o) && typeof o.type === "string");
  if (data.world && typeof data.world !== "object") data.world = {};
  if (data.view && typeof data.view !== "object") data.view = {};
  return data;
}

/* --------------------------- enlaces para compartir --------------------------- */
/*
 * El montaje viaja dentro del propio enlace, después de «#m=»: JSON compacto, comprimido (deflate) y en
 * base64url. Lo que va tras «#» no se envía al servidor: el montaje no pasa por ningún sitio intermedio.
 */
export const SHARE_PREFIX = "#m=";
const MAX_SHARE_TEXT = 4 * 1024 * 1024; // tamaño máximo del montaje descomprimido

/** Texto compacto del montaje (sin sangrías, sin fecha) para incrustarlo en un enlace */
export function sceneToCompactText(engine, meta) {
  const d = serializeScene(engine, meta);
  delete d.saved;
  delete d.app;
  return JSON.stringify(d, (k, v) => (typeof v === "number" && !isFinite(v) ? { $num: String(v) } : v));
}

const toB64url = (bytes) => {
  let bin = "";
  for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
};
const fromB64url = (str) => {
  const b = atob(str.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((str.length + 3) % 4));
  const out = new Uint8Array(b.length);
  for (let i = 0; i < b.length; i++) out[i] = b.charCodeAt(i);
  return out;
};

async function pipeBytes(bytes, stream, limit) {
  const reader = new Blob([bytes]).stream().pipeThrough(stream).getReader();
  const parts = [];
  let size = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.length;
    if (size > limit) { try { await reader.cancel(); } catch (e) { /* nada */ } throw new Error("El enlace contiene un montaje demasiado grande."); }
    parts.push(value);
  }
  const out = new Uint8Array(size);
  let o = 0;
  for (const p of parts) { out.set(p, o); o += p.length; }
  return out;
}

/** Código del enlace: «z» + deflate + base64url (o «j» + base64url sin comprimir si no hay CompressionStream) */
export async function encodeShare(text) {
  const bytes = new TextEncoder().encode(text);
  if (typeof CompressionStream === "function") {
    try { return "z" + toB64url(await pipeBytes(bytes, new CompressionStream("deflate-raw"), Infinity)); } catch (e) { /* sin compresión */ }
  }
  return "j" + toB64url(bytes);
}

/** Texto del montaje a partir del código de un enlace; lanza un error con mensaje claro si no es válido */
export async function decodeShare(code) {
  code = String(code || "").trim();
  if (!/^[zj][A-Za-z0-9_-]+$/.test(code)) throw new Error("El enlace del montaje está incompleto o dañado.");
  let bytes;
  try { bytes = fromB64url(code.slice(1)); } catch (e) { throw new Error("El enlace del montaje está incompleto o dañado."); }
  if (code[0] === "z") {
    if (typeof DecompressionStream !== "function") throw new Error("Este navegador no puede abrir enlaces de montajes; actualízalo.");
    try { bytes = await pipeBytes(bytes, new DecompressionStream("deflate-raw"), MAX_SHARE_TEXT); } catch (e) {
      throw new Error(/grande/.test(e.message) ? e.message : "El enlace del montaje está incompleto o dañado.");
    }
  } else if (bytes.length > MAX_SHARE_TEXT) throw new Error("El enlace contiene un montaje demasiado grande.");
  return new TextDecoder().decode(bytes);
}

function makeNode(p) {
  const o = asOptions(p);
  switch (p.type) {
    case "body": return new Body(o);
    case "anchor": return new Anchor(o);
    case "slider": return p.sliderType === "motorized" || p.isMotorized ? new MotorizedSlider(o) : new Slider(o);
    case "pulley": return new Pulley(o);
    case "charge": return new PointCharge(o);
    case "attractor": return new Attractor(o);
    default: return null;
  }
}

function makeConnector(p, chain) {
  const o = asOptions(p);
  const [a, b] = [chain[0], chain[chain.length - 1]];
  switch (p.type) {
    case "spring": return new Spring(a, b, o);
    case "rod": return new Rod(a, b, o);
    case "damper": return new Damper(a, b, o);
    case "spring2d": return new Spring2D(a, b, o);
    case "rope": return new Rope(chain, o);
    case "pulley_rope": return new PulleyRope(a, chain.slice(1, -1), b, o);
    default: return null;
  }
}

function makeInstrument(p) {
  const o = asOptions(p);
  switch (p.type) {
    case "launcher": return new Launcher(o);
    case "fluid": return new FluidTank(o);
    case "photogate": return new Photogate(o);
    case "ruler": return new Ruler(o);
    case "efield": return new UniformEField(o);
    case "bfield": return new UniformBField(o);
    case "string": return new WaveString(o);
    case "ripple": return new RippleTank(o);
    case "capacitor": return new ParallelPlateCapacitor(o);
    default: return null;
  }
}

/** Después de aplicar parámetros: rehace lo que se calcula a partir de ellos */
function finishObject(obj) {
  if (obj.type === "slider" && obj.updatePositionFromS) obj.updatePositionFromS();
  if (obj.type === "string" && obj.setRest) obj.setRest();
  if (obj.type === "ripple" && obj.setMode) obj.setMode(obj.mode);
}

/** Estado inicial guardado de un instrumento (listas → Float64Array, como las usa el instrumento) */
function restoreInstState(inst, st) {
  if (!st || !inst.restoreState) return;
  const o = {};
  for (const k of Object.keys(st)) o[k] = Array.isArray(st[k]) ? Float64Array.from(st[k]) : st[k];
  try { inst.restoreState(o); } catch (e) { /* estado incompatible: queda en reposo */ }
}

/** Aplica el ambiente (escala, gravedad, hoja, sistema de referencia) al motor */
export function applyWorld(engine, world = {}) {
  if (world.pixelsPerMeter && engine.setPixelsPerMeter) engine.setPixelsPerMeter(world.pixelsPerMeter);
  if (typeof world.gravity === "number") engine.setGravity(world.gravity, true);
  if (typeof world.damping === "number") engine.setDamping(world.damping);
  if (typeof world.restitution === "number") engine.restitution = world.restitution;
  if (typeof world.floorFriction === "number") engine.floorFriction = world.floorFriction;
  if (typeof world.collisions === "boolean") engine.collisionsEnabled = world.collisions;
  const rf = engine.referenceFrame, w = world.referenceFrame;
  if (rf && w) {
    rf.setOrigin(w.originX, w.originY);
    if (w.pixelsPerMeter) rf.pixelsPerMeter = w.pixelsPerMeter;
    rf.setPotentialZeroY(w.potentialZeroY);
    rf.showAxes = !!w.showAxes;
    rf.showGrid = !!w.showGrid;
    rf.showPotentialZero = !!w.showPotentialZero;
  }
}

/**
 * Quita de los parámetros leídos lo que no encaja con un objeto recién construido del mismo tipo
 * (métodos, claves prohibidas, valores de otro tipo): así un archivo o enlace manipulado no puede
 * pasar, por ejemplo, un texto donde el constructor espera una masa.
 */
const REF_CACHE = new Map();
function referenceOf(kind, p) {
  const key = `${kind}:${p.type}:${p.sliderType || ""}`;
  if (REF_CACHE.has(key)) return REF_CACHE.get(key);
  let ref = null;
  try {
    const base = { type: p.type, sliderType: p.sliderType };
    if (kind === "node") ref = makeNode(base);
    else if (kind === "inst") ref = makeInstrument(base);
    else ref = makeConnector(base, [new Anchor({ position: new Vector2D(0, 0) }), new Pulley({ position: new Vector2D(50, 0) }), new Anchor({ position: new Vector2D(100, 0) })]);
  } catch (e) { ref = null; }
  REF_CACHE.set(key, ref);
  return ref;
}
function sanitize(kind, p) {
  const ref = referenceOf(kind, p);
  const out = {};
  for (const k of Object.keys(p)) {
    if (FORBIDDEN.has(k)) continue;
    const v = p[k];
    if (ref && k !== "type" && k !== "nodes" && k !== "id" && k !== "$state") {
      const cur = ref[k];
      if (typeof cur === "function") continue;
      if (cur !== undefined && cur !== null && v !== null && isPrim(v) && typeof cur !== typeof v) continue;
      if (cur !== undefined && cur !== null && isPrim(cur) && v !== null && !isPrim(v)) continue;
    }
    out[k] = v;
  }
  return out;
}

/** Reconstruye todo el montaje del archivo en un motor vacío (no toca la interfaz) */
export function buildScene(engine, data) {
  engine.clear();
  applyWorld(engine, data.world);
  const byId = new Map();
  const skipped = [];
  for (const raw of data.nodes) {
    const p = sanitize("node", raw);
    const n = makeNode(p);
    if (!n) { skipped.push(p.type); continue; }
    applyProps(n, p, ["sliderType", "id"]);
    finishObject(n);
    engine.addNode(n);
    byId.set(p.id, n);
  }
  for (const raw of data.connectors) {
    const p = sanitize("conn", raw);
    const chain = (p.nodes || []).map((id) => byId.get(id));
    if (chain.length < 2 || chain.some((n) => !n)) { skipped.push(p.type); continue; }
    const c = makeConnector(p, chain);
    if (!c) { skipped.push(p.type); continue; }
    applyProps(c, p, ["nodes", "id"]);
    engine.addConnector(c);
  }
  for (const raw of data.instruments) {
    const p = sanitize("inst", raw);
    const i = makeInstrument(p);
    if (!i) { skipped.push(p.type); continue; }
    applyProps(i, p, ["id", "$state"]);
    finishObject(i);
    restoreInstState(i, p.$state);
    engine.addInstrument(i);
  }
  engine.saveSnapshot();
  return { skipped };
}

/**
 * Si el motor ya tiene la misma estructura que el archivo (p. ej. tras cargar el experimento del que vino),
 * le aplica los parámetros guardados sin reconstruir nada y devuelve true; si no coincide, false.
 */
export function applyToMatching(engine, data) {
  const insts = (engine.instruments || []).filter(isSceneInstrument);
  const same = (a, b, key = "type") => a.length === b.length && a.every((x, i) => x[key] === b[i].type);
  if (!same(engine.nodes, data.nodes) || !same(engine.connectors, data.connectors) || !same(insts, data.instruments)) return false;
  applyWorld(engine, data.world);
  engine.nodes.forEach((n, i) => { applyProps(n, data.nodes[i], ["id", "sliderType"]); finishObject(n); });
  engine.connectors.forEach((c, i) => applyProps(c, data.connectors[i], ["id", "nodes"]));
  insts.forEach((inst, i) => { applyProps(inst, data.instruments[i], ["id", "$state"]); finishObject(inst); restoreInstState(inst, data.instruments[i].$state); });
  engine.saveSnapshot();
  return true;
}

/** Nombre de archivo seguro a partir de un título */
export function sceneFileName(title) {
  const base = String(title || "montaje").normalize("NFD").replace(/[̀-ͯ]/g, "")
    .replace(/[^A-Za-z0-9]+/g, "_").replace(/^_+|_+$/g, "").toLowerCase() || "montaje";
  return base + PHYS_EXTENSION;
}

/* ---------------------------- deshacer / rehacer ---------------------------- */
/** Estado del montaje para el historial de deshacer: sin fecha ni vista (cámara, capas) */
export function captureState(engine, experiment = null) {
  const d = serializeScene(engine, { experiment });
  // Identificadores por posición: al reconstruir, los objetos reciben ids nuevos y el montaje es el mismo
  const idx = new Map(d.nodes.map((n, i) => [n.id, `n${i}`]));
  const nodes = d.nodes.map((n) => ({ ...n, id: idx.get(n.id) }));
  const connectors = d.connectors.map((c) => { const o = { ...c, nodes: c.nodes.map((id) => idx.get(id)) }; delete o.id; return o; });
  const instruments = d.instruments.map((i) => { const o = { ...i }; delete o.id; return o; });
  return encode({ experiment: d.experiment, world: d.world, nodes, connectors, instruments });
}

/** Vuelve a un estado del historial: aplica los valores si la estructura coincide, si no reconstruye */
export function restoreState(engine, text) {
  const data = decode(text);
  data.format = PHYS_FORMAT;
  data.version = PHYS_VERSION;
  for (const k of ["nodes", "connectors", "instruments"]) if (!Array.isArray(data[k])) data[k] = [];
  if (applyToMatching(engine, data)) return { rebuilt: false, data };
  buildScene(engine, data);
  return { rebuilt: true, data };
}
