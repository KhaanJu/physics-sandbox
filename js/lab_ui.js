/**
 * ============================================================================
 * lab_ui.js — Interfaz del Laboratorio: experimentos guiados, guía teórica,
 * capas de visualización, parámetros de choques/rozamiento e inspector de los
 * objetos nuevos (amortiguador, carga, astro, lanzador, fluido, fotopuerta, cinta).
 * ============================================================================
 */

import { EXPERIMENTS, WELCOME_GUIDE, AREAS } from "./experiments.js";
import { FLUID_PRESETS, K_COULOMB, G_NEWTON, LISSAJOUS_FNS } from "./lab_entities.js";
import { GraphPanel } from "./graph.js";
import { FEATURES } from "./features.js";
import { labModel } from "./models.js";
import { initEnergyBars } from "./energy_bars.js";
import { initCircuits } from "./circuit_lab.js";
import { initMinimalUI } from "./ui_minimal.js";
import { METER_RANGES } from "./lab_capacitor.js";
import { sceneToText, sceneToCompactText, parseScene, buildScene, applyToMatching, sceneFileName, PHYS_EXTENSION, captureState, restoreState, encodeShare, decodeShare, SHARE_PREFIX } from "./scene_io.js";
import { saveFile, showToast } from "./table.js";

const $ = (id) => document.getElementById(id);

/** Preferencias de visualización y gráfica por experimento */
const EXP_UI = {
  capacitancia: {
    select: (c) => c.cap,
    inspect: true,
    viz: {},
    minimize: [["telemetry-panel", "btn-minimize-telemetry"], ["hud-panel", "btn-minimize-panel"]],
    focus: (c) => ({ l: c.cap.position.x - 330, r: c.cap.position.x + 260, t: c.cap.position.y - 200, b: c.cap.position.y + 205 })
  },
  caida_libre: { graph: (c) => ({ id: c.ball.id, k1: "y", k2: "vy" }), viz: { velocity: true } },
  tiro_parabolico: { graph: (c) => ({ id: c.launcher.lastShot ? c.launcher.lastShot.body.id : "system", k1: "vx", k2: "vy" }), viz: { velocity: true, acceleration: true } },
  plano_inclinado: { graph: (c) => ({ id: c.rail.id, k1: "vs", k2: "s" }), viz: {} },
  atwood: { graph: (c) => ({ id: c.m2.id, k1: "vy", k2: "" }), viz: { freeBody: true }, select: (c) => c.m2 },
  polea_movil: { graph: (c) => ({ id: c.effort.id, k1: "vy", k2: "" }), viz: { freeBody: true }, select: (c) => c.effort },
  pendulo_simple: { graph: (c) => ({ id: c.rope.id, k1: "angle", k2: "" }), viz: { velocity: true } },
  masa_resorte: { graph: (c) => ({ id: c.mass.id, k1: "y", k2: "vy" }), viz: { velocity: true, acceleration: true } },
  amortiguado: { graph: (c) => ({ id: c.mass.id, k1: "y", k2: "" }), viz: {} },
  pendulo_doble: { graph: () => ({ id: "system", k1: "ek", k2: "ep" }), viz: { trails: true } },
  masas_acopladas: { graph: (c) => ({ id: c.bodies[0].id, k1: "x", k2: "" }), viz: {} },
  choques: { graph: () => ({ id: "system", k1: "px", k2: "ek" }), viz: { velocity: true } },
  cuna_newton: { graph: () => ({ id: "system", k1: "em", k2: "ek" }), viz: {} },
  orbita: { graph: (c) => ({ id: c.planet.id, k1: "x", k2: "y" }), viz: { velocity: true, acceleration: true } },
  arquimedes: { graph: (c) => ({ id: c.balls[1].id, k1: "y", k2: "" }), viz: { freeBody: true }, select: (c) => c.balls[2] },
  coulomb: { graph: (c) => ({ id: c.right.id, k1: "x", k2: "" }), viz: { fieldLines: true, freeBody: true }, select: (c) => c.right },
  lineas_campo: { graph: (c) => ({ id: c.test.id, k1: "v", k2: "" }), viz: { fieldLines: true, equipotentials: true, acceleration: true } },
  deflexion_electrica: { graph: (c) => ({ id: c.p.id, k1: "y", k2: "vy" }), viz: { velocity: true, freeBody: true }, select: (c) => c.p },
  ciclotron: { graph: (c) => ({ id: c.p.id, k1: "vx", k2: "vy" }), viz: { velocity: true, freeBody: true }, select: (c) => c.p },
  selector_velocidades: { graph: (c) => ({ id: c.p.id, k1: "y", k2: "" }), viz: { freeBody: true }, select: (c) => c.p },
  cuerda_tensa: { graph: (c) => ({ id: c.s.id, k1: "yp", k2: "y0" }), viz: {} },
  cubeta_ondas: { viz: {} }
};

export function installLabUI(app) {
  const engine = app.engine;

  // ---------------- Gráfica en tiempo real (idea a futuro: desactivada por FEATURES) ----------------
  app.graph = new GraphPanel(engine, app.tableManager);
  app.graph.initDOM();
  // Modelo matemático del experimento cargado (FEATURES.mathModels, js/models.js). Se calcula con el montaje
  // en t = 0 (al cargar, al reiniciar o al rebobinar al principio) y se conserva mientras corre el tiempo.
  let modelCache = null;
  app.mathModel = () => {
    if (!FEATURES.mathModels || !app.currentExperiment) return null;
    const ce = app.currentExperiment;
    if (!modelCache || modelCache.ce !== ce || engine.simulationTime < 1e-9) modelCache = { ce, m: labModel(engine, ce.def.id, ce.ctx) };
    return modelCache.m;
  };
  app.graph.theoryCurves = () => {
    const m = app.mathModel();
    if (!m || !m.curvas) return [];
    return typeof m.curvas === "function" ? m.curvas() : m.curvas;
  };
  // Resalta en el lienzo lo que se está midiendo en la tabla y en la gráfica (con su nombre)
  app.updateMeasureHighlight = () => {
    const T = app.tableManager;
    const out = [];
    const add = (id) => {
      if (!id || id === "system" || !T || !T.targetInfo) return;
      const info = T.targetInfo(id);
      if (info && info.nodes.length && !out.some((o) => o.label === info.label)) out.push(info);
    };
    if (T && T.isOpen) add(T.selectedTargetId);
    if (app.graph && app.graph.isOpen) add(app.graph.targetId);
    app.renderer.measureTargets = out;
    if (app.wakeRender) app.wakeRender();
  };
  const hide = (id) => { const el = $(id); if (el) el.classList.add("is-hidden"); };
  if (!FEATURES.liveGraph) {
    hide("btn-tool-graph");
    hide("graph-panel");
  }
  if (!FEATURES.dataTable) {
    hide("btn-tool-table");
    hide("data-table-panel");
    hide("divider-data");
  }
  app.setupDraggableWindow("graph-panel", "graph-header", "btn-minimize-graph");
  app.setupDraggableWindow("guide-panel", "guide-header", "btn-minimize-guide");

  // ---------------- Menús desplegables ----------------
  const allDropdowns = ["dropdown-add", "dropdown-experiments", "dropdown-viz"];
  const closeOthers = (keepId) => {
    allDropdowns.forEach((id) => {
      if (id === keepId) return;
      const d = $(id);
      if (d) d.classList.remove("is-open");
    });
  };
  const addToggle = $("btn-add-toggle");
  if (addToggle) addToggle.addEventListener("click", () => closeOthers("dropdown-add"));
  initDropdown("dropdown-experiments", "btn-experiments-toggle", closeOthers, true);
  initDropdown("dropdown-viz", "btn-viz-toggle", closeOthers, false);

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeOthers(null);
  });

  buildExperimentsMenu(app);
  initSceneFiles(app);
  initUndoHistory(app);
  initVizToggles(app);
  initGlobalLabParams(app);
  initLabInspector(app);
  initGuide(app);
  initTour(app);
  initKeyboardValues(app);
  app.setupDraggableWindow("settings-panel", "settings-header", "btn-minimize-settings");
  initSettings(app);
  if (FEATURES.energyBars) initEnergyBars(app); // se quita con FEATURES.energyBars = false
  if (FEATURES.circuits) initCircuits(app); // espacio «Circuitos»: se quita con FEATURES.circuits = false
  if (FEATURES.minimalUI) initMinimalUI(app); // estilo minimalista en toda la página: se quita con FEATURES.minimalUI = false

  app.currentExperiment = null;
  app.expParams = {}; // valores elegidos de los parámetros propios de cada experimento
  initExperimentParams(app);

  app.loadExperiment = (id, params = null) => {
    const def = EXPERIMENTS.find((e) => e.id === id);
    if (!def) return;
    if (params) app.expParams[id] = { ...expParamValues(app, def), ...params };
    app.closeInspector();
    app.input.setTool("select");
    app.input.selectEntity(null);
    const ctx = def.build(engine, expParamValues(app, def));
    engine.saveSnapshot();
    app.hasModifiedSetup = false;
    app.pauseSimulation();
    app.currentExperiment = { def, ctx };

    // Capas de visualización recomendadas para el experimento (escalas de vectores recalculadas)
    const ui = EXP_UI[def.id] || {};
    Object.keys(app.renderer.viz).forEach((k) => (app.renderer.viz[k] = !!(ui.viz && ui.viz[k])));
    app.renderer.resetVizScales();
    syncVizCheckboxes(app);
    if (ui.select) app.input.selectEntity(ui.select(ctx));

    app.syncGlobalParamsUI();
    app.updateReferenceFrameUI();
    app.updateDynamicParametersUI();
    app.updateTimelineUI();
    if (app.tableManager) {
      app.tableManager.updateTargetList();
      app.tableManager.clearTable();
    }
    if (ui.graph) {
      const g = ui.graph(ctx);
      app.graph.setSelection(g.id, g.k1, g.k2);
    } else {
      app.graph.updateTargetList();
      app.graph.clear();
    }
    app.showGuide(def.title, def.category, def.guide, ctx);
    // Montajes cuyos controles viven en la ventana del objeto (p. ej. el capacitor): se abre de inmediato
    // Paneles que no aportan en este montaje se minimizan (se pueden volver a abrir)
    for (const [pid, bid] of ui.minimize || []) {
      const p = $(pid);
      if (p && !p.classList.contains("is-minimized") && $(bid)) $(bid).click();
    }
    if (ui.inspect && ui.select) {
      app.openInspector(ui.select(ctx));
      // En pantallas anchas la ventana se coloca a la izquierda (bajo la telemetría) para no tapar el montaje
      const ip = $("object-inspector-panel");
      if (ip && window.innerWidth > 900) {
        const tel = $("telemetry-panel");
        const below = tel && !tel.classList.contains("is-hidden") ? tel.getBoundingClientRect().bottom + 10 : 72;
        ip.style.left = "20px";
        ip.style.right = "auto";
        ip.style.top = `${Math.round(below)}px`;
      }
    }
    app.centerView();
    // Acercar la vista al montaje cuando es pequeño frente a la hoja (dejando libre la ventana de la izquierda)
    if (ui.focus) {
      const b = ui.focus(ctx);
      const R = app.renderer;
      const W = R.width;
      const H = R.height;
      const left = ui.inspect && window.innerWidth > 900 ? 280 : 0;
      const z = Math.max(R.camera.minZoom, Math.min(R.camera.maxZoom, (W - left - 80) / (b.r - b.l), (H - 230) / (b.b - b.t)));
      R.camera.zoom = z;
      R.camera.x = left + (W - left) / 2 - (z * (b.l + b.r)) / 2;
      R.camera.y = H / 2 - (z * (b.t + b.b)) / 2;
      R._autoFit = false;
      R.clampCamera();
    }
    app.updateZoomUI(app.renderer.camera.zoom);
    app.updateTelemetry();
    app.renderer.render(engine, app.input);
  };

  app.showWelcome = () => {
    app.currentExperiment = null;
    app.showGuide(WELCOME_GUIDE.title, WELCOME_GUIDE.category, WELCOME_GUIDE.guide, null);
  };

  /** Dispara el lanzador y registra el proyectil en el montaje */
  app.fireLauncher = (launcher) => {
    launcher.fire(engine);
    app.input.triggerSceneModified();
    // Disparar es lanzar: si la simulación estaba en pausa, se pone en marcha (si no, el proyectil
    // quedaría inmóvil en la boca del cañón hasta pulsar ▶)
    if (engine.isPaused && !app.isRewinding) app.playForward();
    if (app.graph && app.currentExperiment && app.currentExperiment.def.id === "tiro_parabolico") {
      const body = launcher.lastShot.body;
      app.graph.setSelection(body.id, "vx", "vy");
    }
  };

  // Pantallas estrechas o bajas (móvil en vertical u horizontal): los paneles arrancan minimizados para dejar ver el lienzo
  if (window.innerWidth <= 640 || window.innerHeight <= 520) {
    [["telemetry-panel", "btn-minimize-telemetry"], ["hud-panel", "btn-minimize-panel"]].forEach(([pid, bid]) => {
      const p = $(pid);
      if (p) p.classList.add("is-minimized");
      const b = $(bid);
      if (b) b.textContent = "□";
    });
  }

  // Refresco periódico de la tabla teoría vs. medición
  setInterval(() => app.refreshGuide(), 250);
}

/* ==========================================================================
   MENÚS
   ========================================================================== */
function initDropdown(dropdownId, toggleId, closeOthers, closeOnItem) {
  const dd = $(dropdownId);
  const toggle = $(toggleId);
  if (!dd || !toggle) return;
  toggle.addEventListener("click", (e) => {
    e.stopPropagation();
    closeOthers(dropdownId);
    dd.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", dd.classList.contains("is-open"));
  });
  document.addEventListener("click", (e) => {
    if (!dd.contains(e.target)) {
      dd.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    }
  });
  if (closeOnItem) {
    dd.addEventListener("click", (e) => {
      if (e.target.closest(".dropdown-item")) {
        dd.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }
}

function buildExperimentsMenu(app) {
  const menu = $("experiments-menu");
  if (!menu) return;
  const active = EXPERIMENTS.filter((e) => !e.disabled);
  const item = (e) => {
    return `<button class="dropdown-item" data-exp="${e.id}" type="button" title="${escapeHtml(e.guide.objetivo)}">
      <span class="item-icon">${e.icon || "•"}</span><span class="item-text">${escapeHtml(e.title)}</span>
    </button>`;
  };
  // Barra «Montaje»: guardar el montaje actual en un archivo .phys o abrir uno
  const fileBar = `<div class="menu-file-bar" role="group" aria-label="Archivo de montaje">
      <span class="menu-file-title">Archivo</span>
      <button class="dropdown-item menu-file-btn" id="btn-scene-save" type="button" title="Guardar el montaje actual (estado inicial, parámetros y vista) en un archivo .phys">
        <span class="item-icon">↓</span><span class="item-text">Guardar (.phys)</span>
      </button>
      <button class="dropdown-item menu-file-btn" id="btn-scene-open" type="button" title="Abrir un montaje guardado (.phys). También puedes arrastrar el archivo sobre la hoja">
        <span class="item-icon">↑</span><span class="item-text">Abrir…</span>
      </button>
      <button class="dropdown-item menu-file-btn" id="btn-scene-share" type="button" title="Crear un enlace con el montaje dentro, para enviarlo por WhatsApp, Classroom o correo: quien lo abra ve el mismo montaje">
        <span class="item-icon">⇗</span><span class="item-text">Compartir enlace</span>
      </button>
    </div>`;
  menu.innerHTML = fileBar + AREAS.map((area) => {
    const cats = area.categories.map((cat) => {
      const items = active.filter((e) => e.category === cat);
      if (!items.length) return "";
      return `<div class="menu-category"><div class="menu-category-title">${escapeHtml(cat)}</div>${items.map(item).join("")}</div>`;
    }).join("");
    return `<div class="menu-area-column"><div class="menu-area-title">${escapeHtml(area.title)}</div>${cats}</div>`;
  }).join("");
  menu.querySelectorAll("[data-exp]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      $("dropdown-experiments").classList.remove("is-open");
      app.loadExperiment(btn.dataset.exp);
    });
  });
  const close = () => $("dropdown-experiments").classList.remove("is-open");
  $("btn-scene-save").addEventListener("click", (e) => { e.stopPropagation(); close(); app.saveScene(); });
  $("btn-scene-open").addEventListener("click", (e) => { e.stopPropagation(); close(); app.pickScene(); });
  $("btn-scene-share").addEventListener("click", (e) => { e.stopPropagation(); close(); app.shareScene(); });
}

/* ==========================================================================
   DESHACER / REHACER (Ctrl+Z / Ctrl+Y): historial de ediciones del montaje
   Tras cada edición (soltar un objeto, cambiar un valor, borrar, limpiar, cargar un experimento…) se
   guarda una «foto» del montaje en el formato de los archivos .phys. Deshacer vuelve a la foto anterior.
   ========================================================================== */
function initUndoHistory(app) {
  const engine = app.engine;
  const MAX = 80;
  const undo = [];
  const redo = [];
  let current = null;
  let restoring = false;
  let timer = null;
  const expId = () => (app.currentExperiment ? app.currentExperiment.def.id : null);
  const snap = () => {
    if (!engine.snapshot) engine.saveSnapshot();
    return captureState(engine, expId());
  };

  const sync = () => {
    const u = $("btn-undo"), r = $("btn-redo");
    if (u) u.disabled = undo.length === 0;
    if (r) r.disabled = redo.length === 0;
  };

  /** Registra el estado actual si cambió desde la última foto */
  app.commitHistory = () => {
    clearTimeout(timer);
    timer = null;
    if (restoring) return;
    const s = snap();
    if (current === null) { current = s; sync(); return; }
    if (s === current) return;
    undo.push(current);
    if (undo.length > MAX) undo.shift();
    redo.length = 0;
    current = s;
    sync();
  };
  // Las ediciones se agrupan: se guarda la foto un instante después de terminar el gesto
  app.scheduleHistoryCommit = (ms = 250) => {
    if (restoring) return;
    clearTimeout(timer);
    timer = setTimeout(app.commitHistory, ms);
  };

  const apply = (text) => {
    restoring = true;
    clearTimeout(timer);
    app.pauseSimulation();
    const selected = app.input.selectedEntity;
    const { rebuilt, data } = restoreState(engine, text);
    if (rebuilt) {
      // La estructura cambió (objetos añadidos o borrados): si era un experimento, se recupera con su guía
      const def = data.experiment ? EXPERIMENTS.find((e) => e.id === data.experiment) : null;
      let ok = false;
      if (def) {
        if (def.paramsFromData) app.expParams[def.id] = { ...expParamValues(app, def), ...def.paramsFromData(data) };
        const ctx = def.build(engine, expParamValues(app, def));
        ok = applyToMatching(engine, data);
        if (ok) app.currentExperiment = { def, ctx };
      }
      if (!ok) {
        buildScene(engine, data);
        if (!def) app.currentExperiment = null;
      }
      app.closeInspector();
      app.input.selectEntity(null);
    } else if (selected && app.editingEntity) {
      app.updateInspectorValues(app.editingEntity);
    }
    app.hasModifiedSetup = true;
    app.syncGlobalParamsUI();
    app.updateReferenceFrameUI();
    app.updateDynamicParametersUI();
    app.updateTimelineUI();
    if (app.tableManager) { app.tableManager.updateTargetList(); app.tableManager.clearTable(); }
    if (app.graph) { app.graph.updateTargetList(); app.graph.clear(); }
    app.renderer.render(engine, app.input);
    app.updateTelemetry();
    current = text;
    restoring = false;
    sync();
  };

  app.undo = () => {
    app.commitHistory(); // una edición en curso cuenta antes de deshacer
    if (!undo.length) return false;
    redo.push(current);
    apply(undo.pop());
    showToast("Deshecho", 1200);
    return true;
  };
  app.redo = () => {
    app.commitHistory();
    if (!redo.length) return false;
    undo.push(current);
    apply(redo.pop());
    showToast("Rehecho", 1200);
    return true;
  };

  // Botones
  const bu = $("btn-undo"), br = $("btn-redo");
  if (bu) bu.addEventListener("click", (e) => { e.stopPropagation(); app.undo(); });
  if (br) br.addEventListener("click", (e) => { e.stopPropagation(); app.redo(); });

  // Momentos en que puede haber terminado una edición
  const prevMod = app.input.onSceneModified;
  app.input.onSceneModified = () => { if (prevMod) prevMod(); app.scheduleHistoryCommit(); };
  window.addEventListener("pointerup", () => app.scheduleHistoryCommit(), true);
  document.addEventListener("change", () => app.scheduleHistoryCommit(), true);
  document.addEventListener("click", (e) => {
    if (e.target && e.target.closest && e.target.closest("#btn-undo, #btn-redo")) return;
    app.scheduleHistoryCommit();
  }, true);
  document.addEventListener("keyup", (e) => { if (e.key === "Delete" || e.key === "Backspace" || e.key === "Enter") app.scheduleHistoryCommit(); }, true);

  // Atajos: Ctrl+Z deshacer; Ctrl+Y o Ctrl+Shift+Z rehacer (no mientras se escribe en un campo)
  document.addEventListener("keydown", (e) => {
    if (!(e.ctrlKey || e.metaKey) || e.altKey) return;
    const t = e.target;
    if (t && (t.tagName === "TEXTAREA" || (t.tagName === "INPUT" && !["range", "checkbox", "radio", "button"].includes(t.type)))) return;
    const k = e.key.toLowerCase();
    if (k === "z" && !e.shiftKey) { e.preventDefault(); app.undo(); }
    else if (k === "y" || (k === "z" && e.shiftKey)) { e.preventDefault(); app.redo(); }
  });

  // Para pruebas: tamaño del historial y resumen de cada foto
  app.historyInfo = () => ({
    undo: undo.length,
    redo: redo.length,
    states: undo.concat([current]).map((t) => { const d = JSON.parse(t); return `${d.nodes.length}n/${d.connectors.length}c ` + d.nodes.map((n) => `${n.type}@${Math.round((n.position && n.position.x) || 0)},${Math.round((n.position && n.position.y) || 0)} m=${typeof n.mass === "number" ? n.mass : "∞"}`).join(" "); })
  });

  app.commitHistory(); // estado de partida
}

/* ==========================================================================
   ARCHIVOS DE MONTAJE (.phys): guardar, abrir y arrastrar sobre la hoja
   ========================================================================== */
function initSceneFiles(app) {
  const engine = app.engine;
  const isNative = () => !!(window.Capacitor && typeof window.Capacitor.isNativePlatform === "function" && window.Capacitor.isNativePlatform());

  const sceneMeta = () => {
    const exp = app.currentExperiment ? app.currentExperiment.def : null;
    const cam = app.renderer.camera;
    return { experiment: exp ? exp.id : null, camera: { x: cam.x, y: cam.y, zoom: cam.zoom }, viz: { ...app.renderer.viz } };
  };

  app.saveScene = () => {
    if (!engine.snapshot) engine.saveSnapshot();
    const exp = app.currentExperiment ? app.currentExperiment.def : null;
    const text = sceneToText(engine, sceneMeta());
    const name = sceneFileName(exp ? exp.title : "montaje");
    saveFile(new Blob([text], { type: "application/json" }), name, "application/json");
  };

  // Selector de archivos (en la app Android se abre el selector del sistema)
  let input = document.getElementById("scene-file-input");
  if (!input) {
    input = document.createElement("input");
    input.type = "file";
    input.id = "scene-file-input";
    input.hidden = true;
    document.body.appendChild(input);
  }
  // Android no conoce el tipo .phys: allí se muestran todos los archivos
  if (!isNative()) input.accept = `${PHYS_EXTENSION},application/json`;
  input.addEventListener("change", () => {
    const f = input.files && input.files[0];
    input.value = "";
    if (f) app.openSceneFile(f);
  });
  app.pickScene = () => input.click();

  app.openSceneFile = (file) => {
    const reader = new FileReader();
    reader.onload = () => app.openSceneText(String(reader.result), file.name);
    reader.onerror = () => showToast("No se pudo leer el archivo");
    reader.readAsText(file);
  };

  app.openSceneText = (text, fileName = "") => {
    let data;
    try { data = parseScene(text); } catch (err) { showToast(err.message, 4200); return false; }
    // Montajes del espacio «Circuitos» (si está activado): los abre ese espacio
    if (data.workspace === "circuits") {
      if (app.circuits) return app.circuits.openData(data, fileName);
      showToast("Este montaje es de Circuitos, que no está activado en esta versión", 4200);
      return false;
    }
    if (app.circuits && app.circuits.active) app.circuits.leave();
    app.pauseSimulation();
    app.closeInspector();
    app.input.setTool("select");
    app.input.selectEntity(null);
    // La hoja (finita o infinita) se ajusta antes de reconstruir, para que nada quede recortado
    const inf = !!(data.world && data.world.infiniteSheet);
    if (!!(engine.sheet && engine.sheet.infinite) !== inf && app.setInfiniteSheet) app.setInfiniteSheet(inf);
    // Si viene de un experimento con la misma estructura: se carga el experimento (guía y mediciones) con los valores guardados
    const def = data.experiment ? EXPERIMENTS.find((e) => e.id === data.experiment) : null;
    let viaExperiment = false;
    if (def) {
      app.loadExperiment(def.id, def.paramsFromData ? def.paramsFromData(data) : null);
      viaExperiment = applyToMatching(engine, data);
    }
    let skipped = [];
    if (!viaExperiment) {
      skipped = buildScene(engine, data).skipped;
      app.currentExperiment = null;
      const gp = $("guide-panel");
      if (gp) gp.classList.add("is-hidden");
      if (app.showWelcome) app.showWelcome();
    }
    app.hasModifiedSetup = false;
    // Vista guardada: capas de visualización y cámara
    const view = data.view || {};
    if (view.viz) Object.keys(app.renderer.viz).forEach((k) => { if (k in view.viz) app.renderer.viz[k] = !!view.viz[k]; });
    app.renderer.resetVizScales();
    syncVizCheckboxes(app);
    if (view.camera && isFinite(view.camera.zoom)) {
      const cam = app.renderer.camera;
      cam.x = view.camera.x; cam.y = view.camera.y; cam.zoom = view.camera.zoom;
      app.renderer._autoFit = false;
      if (app.renderer.clampCamera) app.renderer.clampCamera();
    } else if (!viaExperiment && app.centerView) app.centerView();
    app.syncGlobalParamsUI();
    app.updateReferenceFrameUI();
    if (app.syncSheetUI) app.syncSheetUI();
    app.updateDynamicParametersUI();
    app.updateTimelineUI();
    if (app.tableManager) { app.tableManager.updateTargetList(); app.tableManager.clearTable(); }
    if (app.graph) { app.graph.updateTargetList(); app.graph.clear(); }
    if (app.onZoomChange) app.onZoomChange(app.renderer.camera.zoom);
    app.renderer.render(engine, app.input);
    app.updateTelemetry();
    const shown = fileName ? `«${fileName}»` : "";
    showToast(skipped.length ? `Montaje abierto ${shown} (se omitieron objetos desconocidos)` : `Montaje abierto ${shown}`.trim());
    return true;
  };

  /* ---------------- Enlace para compartir (el montaje va dentro del enlace, tras «#m=») ---------------- */
  // Dirección pública de la web: la usan la app Android y las copias locales, cuyos enlaces no servirían a otros
  const PUBLIC_URL = "https://physics-sandbox.camilobueno2020.workers.dev/";
  const shareBase = () => {
    const loc = window.location;
    if (isNative() || !/^https?:$/.test(loc.protocol) || /^(localhost|127\.0\.0\.1|\[::1\])$/.test(loc.hostname) && !app.shareLocal) return PUBLIC_URL;
    return loc.origin + loc.pathname;
  };

  app.buildShareLink = async () => {
    if (!engine.snapshot) engine.saveSnapshot();
    const code = await encodeShare(sceneToCompactText(engine, sceneMeta()));
    return shareBase() + SHARE_PREFIX + code;
  };

  /** Copia en el portapapeles; si el navegador no lo permite, muestra el enlace para copiarlo a mano */
  const copyLink = async (url) => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(url);
        showToast(url.length > 6000 ? "Enlace copiado (es largo: algunas apps podrían cortarlo; si falla, envía el archivo .phys)" : "Enlace copiado: pégalo donde quieras compartirlo", 4200);
        return;
      }
    } catch (e) { /* sin permiso de portapapeles */ }
    window.prompt(I18N.t("Copia el enlace del montaje:"), url);
  };

  app.shareBaseUrl = shareBase;

  app.shareScene = async () => {
    let url;
    try { url = await app.buildShareLink(); } catch (e) { showToast("No se pudo crear el enlace"); return; }
    const exp = app.currentExperiment ? app.currentExperiment.def : null;
    return app.shareUrl(url, I18N.t(exp ? exp.title : "Montaje compartido") + " · " + I18N.t("Laboratorio de Física 2D"));
  };

  /** Comparte un enlace: menú nativo en la app Android y en teléfonos; si no, lo copia */
  app.shareUrl = async (url, title) => {
    // App Android: menú nativo de compartir
    const C = window.Capacitor;
    const share = isNative() && C ? (C.Plugins && C.Plugins.Share) || (typeof C.registerPlugin === "function" ? C.registerPlugin("Share") : null) : null;
    if (share) {
      try { await share.share({ title, text: title, url, dialogTitle: I18N.t("Compartir montaje") }); return; } catch (e) { /* cancelado o sin plugin: se copia */ }
      return copyLink(url);
    }
    // Teléfonos y tabletas en el navegador: menú de compartir del sistema
    if (navigator.share && /Android|iPhone|iPad/i.test(navigator.userAgent)) {
      try { await navigator.share({ title, url }); return; } catch (e) { if (e && e.name === "AbortError") return; }
    }
    return copyLink(url);
  };

  /** Abre el montaje que viene en el enlace (…#m=código) y limpia la dirección */
  app.openSharedFromHash = async () => {
    const h = window.location.hash || "";
    if (!h.startsWith(SHARE_PREFIX)) return false;
    const code = h.slice(SHARE_PREFIX.length);
    try { if (window.history && history.replaceState) history.replaceState(null, "", window.location.pathname + window.location.search); } catch (e) { /* nada */ }
    let text;
    try { text = await decodeShare(code); } catch (e) { showToast(e.message, 4200); return false; }
    const ok = app.openSceneText(text, "");
    if (ok) {
      showToast("Montaje compartido abierto: pulsa ▶ para simular", 3600);
      if (app.commitHistory) app.commitHistory();
    }
    return ok;
  };
  window.addEventListener("hashchange", () => app.openSharedFromHash());
  setTimeout(() => app.openSharedFromHash(), 0);

  // Arrastrar un .phys sobre la hoja (web de escritorio)
  const canvas = app.renderer.canvas;
  canvas.addEventListener("dragover", (e) => {
    if (e.dataTransfer && [...(e.dataTransfer.items || [])].some((it) => it.kind === "file")) { e.preventDefault(); e.dataTransfer.dropEffect = "copy"; }
  });
  canvas.addEventListener("drop", (e) => {
    const f = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
    if (!f) return;
    e.preventDefault();
    app.openSceneFile(f);
  });
  // Atajos: Ctrl+S guardar, Ctrl+O abrir
  document.addEventListener("keydown", (e) => {
    if (!(e.ctrlKey || e.metaKey) || e.altKey) return;
    const k = e.key.toLowerCase();
    if (k === "s") { e.preventDefault(); app.saveScene(); }
    else if (k === "o") { e.preventDefault(); app.pickScene(); }
  });
}

const VIZ_STORAGE_KEY = "lab-fisica.viz";
const VIZ_SHORTCUTS = { v: "velocity", a: "acceleration", t: "trails", f: "freeBody", l: "fieldLines", e: "equipotentials" };

function saveVizPrefs(app) {
  try {
    if (!app.currentExperiment) localStorage.setItem(VIZ_STORAGE_KEY, JSON.stringify(app.renderer.viz));
  } catch (err) { /* almacenamiento no disponible: se ignora */ }
}

function setVizLayer(app, key, on) {
  // Trayectorias: la casilla global es «todas / ninguna» (borra también las activadas una a una)
  if (key === "trails") {
    for (const n of app.engine.nodes) {
      n.showTrail = false;
      n.hideTrail = false;
    }
  }
  app.renderer.viz[key] = on;
  if (key === "velocity" || key === "acceleration" || key === "freeBody") app.renderer.resetVizScales();
  syncVizCheckboxes(app);
  saveVizPrefs(app);
}

function initVizToggles(app) {
  // Preferencias del modo libre recordadas entre sesiones (por navegador)
  try {
    const saved = JSON.parse(localStorage.getItem(VIZ_STORAGE_KEY) || "null");
    if (saved && typeof saved === "object") {
      Object.keys(app.renderer.viz).forEach((k) => { if (k in saved) app.renderer.viz[k] = !!saved[k]; });
    }
  } catch (err) { /* sin preferencias guardadas */ }

  document.querySelectorAll("#viz-menu input[data-viz]").forEach((chk) => {
    chk.addEventListener("change", () => {
      // Trayectorias a medias (algunas): un clic las quita todas
      if (chk.dataset.viz === "trails" && chk._wasSome) {
        setVizLayer(app, "trails", false);
        return;
      }
      setVizLayer(app, chk.dataset.viz, chk.checked);
    });
    (chk.closest("label") || chk).addEventListener("pointerdown", () => { chk._wasSome = chk.indeterminate; });
    chk.addEventListener("keydown", () => { chk._wasSome = chk.indeterminate; });
  });
  // Al abrir el menú, el estado de «Trayectorias» refleja lo elegido objeto a objeto
  const vizBtn = $("btn-viz-toggle");
  if (vizBtn) vizBtn.addEventListener("click", () => syncVizCheckboxes(app));

  // Atajos de teclado: V, A, T, F, L, E (no actúan mientras se escribe en un campo)
  document.addEventListener("keydown", (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const tag = document.activeElement ? document.activeElement.tagName : "";
    if (tag === "INPUT" || tag === "SELECT" || tag === "TEXTAREA") return;
    const key = VIZ_SHORTCUTS[e.key.toLowerCase()];
    if (!key) return;
    e.preventDefault();
    if (key === "trails") setVizLayer(app, "trails", trailsState(app) === "none");
    else setVizLayer(app, key, !app.renderer.viz[key]);
  });
  syncVizCheckboxes(app);
}

/** Estado de las trayectorias: "all" (todas), "none" (ninguna) o "some" (algunas) */
function trailsState(app) {
  const movers = app.engine.nodes.filter((n) => !n.isStatic);
  if (movers.length === 0) return app.renderer.viz.trails ? "all" : "none";
  const on = movers.filter((n) => app.renderer.trailVisible(n)).length;
  return on === 0 ? "none" : on === movers.length ? "all" : "some";
}

function syncVizCheckboxes(app) {
  document.querySelectorAll("#viz-menu input[data-viz]").forEach((chk) => {
    if (chk.dataset.viz === "trails") {
      const st = trailsState(app);
      chk.checked = st !== "none";
      chk.indeterminate = st === "some";
      return;
    }
    chk.checked = !!app.renderer.viz[chk.dataset.viz];
  });
  const btn = $("btn-viz-toggle");
  if (btn) btn.classList.toggle("active", Object.values(app.renderer.viz).some(Boolean));
}

/* ==========================================================================
   PARÁMETROS GLOBALES (gravedad, choques, rozamiento)
   ========================================================================== */
function initGlobalLabParams(app) {
  const engine = app.engine;
  const sRest = $("slider-restitution");
  const sFric = $("slider-floor-friction");
  const chk = $("chk-collisions");
  if (sRest) sRest.addEventListener("input", (e) => {
    engine.restitution = parseFloat(e.target.value);
    $("val-restitution").textContent = engine.restitution.toFixed(2);
  });
  if (sFric) sFric.addEventListener("input", (e) => {
    engine.floorFriction = parseFloat(e.target.value);
    $("val-floor-friction").textContent = engine.floorFriction.toFixed(2);
  });
  if (chk) chk.addEventListener("change", (e) => {
    engine.collisionsEnabled = e.target.checked;
  });
  document.querySelectorAll("#gravity-presets .preset-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const g = parseFloat(btn.dataset.g);
      engine.setGravity(g, engine.isPaused);
      app.syncGlobalParamsUI(g);
      if (engine.isPaused) engine.saveSnapshot();
    });
  });

  app.syncGlobalParamsUI = (gOverride) => {
    const g = gOverride !== undefined ? gOverride : (engine.targetGravityVal !== undefined ? engine.targetGravityVal : engine.gravityVal);
    const sG = $("slider-gravity");
    if (sG) sG.value = g;
    const vG = $("val-gravity");
    if (vG) vG.textContent = `${g.toFixed(2)} m/s²`;
    document.querySelectorAll("#gravity-presets .preset-btn").forEach((b) => b.classList.toggle("active", Math.abs(parseFloat(b.dataset.g) - g) < 0.005));
    const sC = $("slider-damping");
    if (sC) sC.value = engine.defaultDamping;
    const vC = $("val-damping");
    if (vC) vC.textContent = `${engine.defaultDamping.toFixed(2)} N·s/m`;
    if (sRest) sRest.value = engine.restitution;
    $("val-restitution").textContent = engine.restitution.toFixed(2);
    if (sFric) sFric.value = engine.floorFriction;
    $("val-floor-friction").textContent = engine.floorFriction.toFixed(2);
    if (chk) chk.checked = engine.collisionsEnabled;
  };
  app.syncGlobalParamsUI();
}

/* ==========================================================================
   GUÍA DEL EXPERIMENTO
   ========================================================================== */
/* ==========================================================================
   RECORRIDO BREVE (botón «?»): resalta cada parte de la interfaz con una tarjeta corta
   ========================================================================== */
const TOUR_STEPS = [
  { sel: ".toolbar", title: "Barra de herramientas", text: "Desde aquí se construye, se mide y se visualiza todo. Pasa el puntero sobre un botón para ver qué hace." },
  { sel: "#btn-add-toggle", title: "Agregar", text: "Elige un objeto (cuerpos, soportes, conectores, cargas, campos, instrumentos) y haz clic en la hoja para colocarlo; puedes colocar varios seguidos hasta pulsar la mano. Las guías punteadas lo alinean o lo centran entre otros dos; Alt las desactiva." },
  { sel: "#btn-experiments-toggle", title: "Experimentos", text: "Carga un montaje listo de mecánica, ondas o electromagnetismo, con su teoría y la comparación teoría–medición. Arriba, «Guardar» y «Abrir» guardan tus montajes en archivos .phys (Ctrl+S / Ctrl+O; también puedes arrastrar el archivo sobre la hoja)." },
  { sel: "#canvas", title: "La hoja", text: "Arrastra un objeto para moverlo. Doble clic (en pantallas táctiles, doble toque o mantener pulsado) abre su ventana para editar valores con la barra o escribiéndolos. Rueda o pellizco: zoom. Arrastrar el fondo: mover la vista.", area: "center" },
  { sel: "#btn-tool-delete", title: "Borrar", text: "Actívalo y toca los objetos que quieras quitar. También puedes seleccionar uno y pulsar Supr." },
  { sel: "#btn-tool-table", title: "Tabla de datos", text: "Elige un objeto y el salto Δt; graba en vivo o tabula lo ya simulado. «Copiar» la deja lista para pegar en una hoja de cálculo y «Exportar CSV» la guarda." },
  { sel: "#btn-tool-graph", title: "Gráfica", text: "Grafica en tiempo real hasta cuatro magnitudes del objeto que elijas, frente al tiempo o frente a otra magnitud (por ejemplo v frente a x)." },
  { sel: "#btn-viz-toggle", title: "Visualizar", text: "Vectores de velocidad y aceleración, trayectorias, fuerzas (DCL), líneas de campo y equipotenciales. Atajos: V, A, T, F, L, E." },
  { sel: "#btn-tool-ref-frame", title: "Referencia", text: "Ejes, cuadrícula, origen, escala y nivel cero de energía potencial. También cambia entre hoja finita e infinita." },
  { sel: "#timescale-panel", title: "Control del tiempo", text: "Reproducir o pausar (Espacio), avanzar o retroceder fotograma a fotograma, rebobinar, reiniciar y elegir la velocidad." },
  { sel: "#telemetry-panel", title: "Telemetría", text: "Energía cinética, potencial y mecánica del conjunto y momento lineal, en vivo. Los paneles se mueven arrastrando su cabecera y se minimizan con — (quedan como una burbuja; tócala para abrirla)." },
  { sel: "#hud-panel", title: "Parámetros globales", text: "Gravedad (con presets Tierra, Luna, Marte, Júpiter, 0 g), amortiguamiento del aire, restitución de los choques, rozamiento con el suelo y choques entre masas. También «Limpiar lienzo»." },
  { sel: "#btn-tool-settings", title: "Ajustes", text: "Colocación continua, guías de alineación y centrado entre objetos, precisión del cálculo e idioma (español o inglés). Se guardan en este dispositivo." },
  { sel: "#btn-tool-expguide", title: "Guía", text: "Abre la guía del experimento cargado: su teoría y su modelo matemático, en general y con los valores usados." },
  FEATURES.compactGuide
    ? { sel: "#btn-tool-guide", title: "Ayuda", text: "Vuelve a este recorrido cuando quieras." }
    : { sel: "#btn-tool-guide", title: "Ayuda", text: "Vuelve a este recorrido cuando quieras. Con un experimento cargado, «Ver guía» abre su teoría y sus pasos." }
];

function initTour(app) {
  const root = document.createElement("div");
  root.className = "tour is-hidden";
  root.setAttribute("role", "dialog");
  root.setAttribute("aria-label", "Recorrido por el laboratorio");
  root.innerHTML = `
    <div class="tour-spot"></div>
    <div class="tour-card">
      <div class="tour-head"><span class="tour-count"></span><button type="button" class="tour-x" aria-label="Cerrar">✕</button></div>
      <div class="tour-title"></div>
      <p class="tour-text"></p>
      <div class="tour-actions">
        <button type="button" class="preset-btn tour-guide">Ver guía del experimento</button>
        <span class="tour-nav">
          <button type="button" class="preset-btn tour-prev">Atrás</button>
          <button type="button" class="preset-btn active tour-next">Siguiente</button>
        </span>
      </div>
    </div>`;
  document.body.appendChild(root);
  const spot = root.querySelector(".tour-spot");
  const card = root.querySelector(".tour-card");
  let i = 0;

  const visibleSteps = () => TOUR_STEPS.filter((s) => {
    const el = document.querySelector(s.sel);
    return el && el.offsetParent !== null && !el.classList.contains("is-hidden");
  });

  const place = () => {
    const steps = visibleSteps();
    if (!steps.length) return close();
    i = Math.max(0, Math.min(steps.length - 1, i));
    const st = steps[i];
    const el = document.querySelector(st.sel);
    let r = el.getBoundingClientRect();
    if (st.area === "center") {
      // Para el lienzo se resalta una zona central (no toda la pantalla)
      const w = Math.min(420, window.innerWidth * 0.6);
      const h = Math.min(260, window.innerHeight * 0.4);
      r = { left: (window.innerWidth - w) / 2, top: (window.innerHeight - h) / 2, width: w, height: h };
    }
    const pad = 6;
    Object.assign(spot.style, { left: `${r.left - pad}px`, top: `${r.top - pad}px`, width: `${r.width + 2 * pad}px`, height: `${r.height + 2 * pad}px` });
    root.querySelector(".tour-count").textContent = `${i + 1} / ${steps.length}`;
    root.querySelector(".tour-title").textContent = st.title;
    root.querySelector(".tour-text").textContent = st.text;
    root.querySelector(".tour-prev").disabled = i === 0;
    root.querySelector(".tour-next").textContent = i === steps.length - 1 ? "Terminar" : "Siguiente";
    root.querySelector(".tour-guide").classList.toggle("is-hidden", !app.currentExperiment || !!FEATURES.compactGuide);
    // Tarjeta debajo del elemento si cabe; si no, encima; siempre dentro de la pantalla
    const cw = Math.min(330, window.innerWidth - 24);
    card.style.width = `${cw}px`;
    const ch = card.offsetHeight || 170;
    let top = r.top + r.height + pad + 12;
    if (top + ch > window.innerHeight - 12) top = r.top - pad - 12 - ch;
    if (top < 12) top = Math.max(12, Math.min(window.innerHeight - ch - 12, r.top + r.height / 2 - ch / 2));
    let left = r.left + r.width / 2 - cw / 2;
    left = Math.max(12, Math.min(window.innerWidth - cw - 12, left));
    Object.assign(card.style, { left: `${left}px`, top: `${top}px` });
  };
  const close = () => {
    root.classList.add("is-hidden");
    const b = $("btn-tool-guide");
    if (b) b.classList.remove("active");
  };
  const next = () => {
    if (i >= visibleSteps().length - 1) return close();
    i++;
    place();
  };
  const prev = () => {
    i = Math.max(0, i - 1);
    place();
  };
  root.querySelector(".tour-next").addEventListener("click", next);
  root.querySelector(".tour-prev").addEventListener("click", prev);
  root.querySelector(".tour-x").addEventListener("click", close);
  root.querySelector(".tour-guide").addEventListener("click", () => {
    close();
    if (app.openGuide) app.openGuide();
  });
  // Clic fuera de la tarjeta: cerrar
  root.addEventListener("pointerdown", (e) => { if (!card.contains(e.target)) close(); });
  document.addEventListener("keydown", (e) => {
    if (root.classList.contains("is-hidden")) return;
    if (e.key === "Escape") close();
    else if (e.key === "ArrowRight" || e.key === "Enter") { e.preventDefault(); next(); }
    else if (e.key === "ArrowLeft") { e.preventDefault(); prev(); }
    else return;
    e.stopPropagation();
  }, true);
  window.addEventListener("resize", () => { if (!root.classList.contains("is-hidden")) place(); });

  app.startTour = () => {
    // Cerrar menús abiertos para que no tapen lo resaltado
    document.querySelectorAll(".dropdown.is-open").forEach((d) => d.classList.remove("is-open"));
    i = 0;
    root.classList.remove("is-hidden");
    const b = $("btn-tool-guide");
    if (b) b.classList.add("active");
    place();
    requestAnimationFrame(place); // con la altura real de la tarjeta
  };
}

/* ==========================================================================
   PARÁMETROS PROPIOS DE UN EXPERIMENTO (def.params), en su propia ventana (#exp-params-panel)
   Cada cambio vuelve a montar el experimento con los valores nuevos.
   ========================================================================== */
/** Valores actuales de los parámetros de un experimento (los elegidos o los de fábrica) */
function expParamValues(app, def) {
  if (!def.params) return undefined;
  const v = {};
  for (const q of def.params) v[q.key] = q.value;
  return { ...v, ...((app.expParams && app.expParams[def.id]) || {}) };
}

function initExperimentParams(app) {
  const box = $("exp-params-panel");
  const body = $("exp-params-body");
  app.setupDraggableWindow("exp-params-panel", "exp-params-header", "btn-minimize-exp-params");
  let shown = "";
  let placedFor = null;
  let userMoved = false;
  const placeBelowTelemetry = () => {
    if (!box || box.classList.contains("is-hidden") || userMoved) return;
    const tel = $("telemetry-panel");
    const compact = window.innerWidth <= 640 || window.innerHeight <= 520;
    const tr = tel && !tel.classList.contains("is-hidden") ? tel.getBoundingClientRect() : null;
    const W = window.innerWidth;
    const H = window.innerHeight;
    box.style.right = "auto";
    box.style.bottom = "auto";
    box.style.maxHeight = "";
    box.style.overflowY = "";
    const set = (left, top, maxH) => {
      box.style.left = `${Math.round(left)}px`;
      box.style.top = `${Math.round(top)}px`;
      if (maxH) { box.style.maxHeight = `${Math.round(maxH)}px`; box.style.overflowY = "auto"; }
    };
    if (!tr || !tr.height) { set(compact ? 12 : 20, 72); return; }
    const bw = box.getBoundingClientRect().width;
    const bh = box.getBoundingClientRect().height; // alto natural (sin límite)
    const below = tr.bottom + 10;
    const bottomLimit = (left) => (app.panelMaxBottom ? app.panelMaxBottom(left, bw) : H) - 8;
    // 1) Debajo de la telemetría, si cabe entera (o es una burbuja)
    if (box.classList.contains("is-minimized") || below + bh <= bottomLimit(tr.left)) { set(tr.left, below); return; }
    // 2) Si no, a su derecha, a la misma altura, si cabe sin salirse ni tapar el panel de parámetros físicos
    const side = tr.right + 10;
    const hud = $("hud-panel");
    const hr = hud && !hud.classList.contains("is-hidden") ? hud.getBoundingClientRect() : null;
    const sideTop = Math.max(tr.top, app.panelMinTop ? app.panelMinTop(side, bw) : tr.top);
    const fitsSide = side + bw <= W - 8 && sideTop + bh <= bottomLimit(side) &&
      !(hr && hr.width && side + bw > hr.left && side < hr.right && sideTop < hr.bottom && sideTop + bh > hr.top);
    if (fitsSide) { set(side, sideTop); return; }
    // 3) Si tampoco: debajo, más baja y con desplazamiento (nunca encima de las barras de energía)
    const room = bottomLimit(tr.left) - below;
    if (room >= 140) { set(tr.left, below, room); return; }
    set(side + bw <= W - 8 ? side : tr.left, side + bw <= W - 8 ? sideTop : below);
    if (app.clampPanel) app.clampPanel(box);
  };
  // Arrastrar la ventana por su cabecera la deja donde el usuario la pone
  const header = $("exp-params-header");
  if (header) header.addEventListener("pointerdown", (e) => {
    const x0 = e.clientX, y0 = e.clientY;
    const move = (ev) => {
      if (Math.hypot(ev.clientX - x0, ev.clientY - y0) > 4) { userMoved = true; end(); }
    };
    const end = () => { window.removeEventListener("pointermove", move); window.removeEventListener("pointerup", end); };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", end);
  });
  const telPanel = $("telemetry-panel");
  if (telPanel && typeof ResizeObserver !== "undefined") new ResizeObserver(placeBelowTelemetry).observe(telPanel);
  // Minimizar / mostrar la telemetría cambia su clase (con transición): se recoloca al terminar
  if (telPanel && typeof MutationObserver !== "undefined") new MutationObserver(() => {
    requestAnimationFrame(placeBelowTelemetry);
    setTimeout(placeBelowTelemetry, 350);
  }).observe(telPanel, { attributes: true, attributeFilter: ["class"] });
  window.addEventListener("resize", () => requestAnimationFrame(placeBelowTelemetry));
  app.renderExpParams = () => {
    if (!box || !body) return;
    const def = app.currentExperiment ? app.currentExperiment.def : null;
    if (!def || !def.params) {
      box.classList.add("is-hidden");
      shown = "";
      placedFor = null;
      return;
    }
    const vals = expParamValues(app, def);
    const key = def.id + JSON.stringify(vals);
    if (box.classList.contains("is-hidden")) {
      box.classList.remove("is-hidden");
      // Al abrirse: a la izquierda bajo la telemetría (en pantallas estrechas arranca como burbuja, como los
      // demás paneles, bajo la burbuja de la telemetría). Sigue a la telemetría cuando ésta cambia de alto
      // (barras de energía, minimizar) hasta que el usuario la arrastra.
      if (placedFor !== def.id) {
        placedFor = def.id;
        userMoved = false;
        const compact = window.innerWidth <= 640 || window.innerHeight <= 520;
        if (compact && !box.classList.contains("is-minimized")) $("btn-minimize-exp-params").click();
      }
      placeBelowTelemetry();
      requestAnimationFrame(placeBelowTelemetry);
    }
    const title = $("exp-params-title");
    if (title) title.textContent = (def.paramsTitle || def.title).toUpperCase();
    if (key === shown) return; // sin cambios: no se rehace (no interrumpe un toque en curso)
    shown = key;
    body.innerHTML = def.params.map((q) => {
      if (typeof q.visible === "function" && !q.visible(vals)) return ""; // p. ej. «Orientación» sólo con resortes
      if (q.type === "count") {
        const v = vals[q.key];
        return `<div class="control-group exp-param"><div class="control-label"><span>${escapeHtml(q.label)}</span><span class="param-val">${v}</span></div>
          <div class="timescale-presets exp-param-count">
            ${Array.from({ length: q.max - q.min + 1 }, (_, i) => q.min + i).map((n) => `<button type="button" class="preset-btn${n === v ? " active" : ""}" data-pkey="${q.key}" data-pval="${n}">${n}</button>`).join("")}
          </div></div>`;
      }
      const opts = typeof q.options === "function" ? q.options(vals) : q.options;
      return `<div class="control-group exp-param"><div class="control-label"><span>${escapeHtml(q.label)}</span></div>
        <div class="timescale-presets">${opts.map(([val, label]) => `<button type="button" class="preset-btn${String(val) === String(vals[q.key]) ? " active" : ""}" data-pkey="${q.key}" data-pval="${escapeHtml(String(val))}">${escapeHtml(label)}</button>`).join("")}</div></div>`;
    }).join("");
    requestAnimationFrame(placeBelowTelemetry); // su alto puede cambiar con las opciones
  };
  if (body) body.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-pkey]");
    const def = app.currentExperiment ? app.currentExperiment.def : null;
    if (!btn || btn.disabled || !def || !def.params) return;
    const q = def.params.find((x) => x.key === btn.dataset.pkey);
    if (!q) return;
    let val = btn.dataset.pval;
    if (q.type === "count") val = Math.max(q.min, Math.min(q.max, Number(val)));
    else if (typeof q.value === "number") val = Number(val);
    const next = { ...expParamValues(app, def), [q.key]: val };
    // Una opción que deja de existir (p. ej. «Modo 5» con 3 masas) vuelve a la primera
    for (const p of def.params) {
      if (p.type !== "choice" || typeof p.options !== "function") continue;
      const opts = p.options(next);
      if (!opts.some(([v]) => String(v) === String(next[p.key]))) next[p.key] = opts[0][0];
    }
    app.loadExperiment(def.id, next);
  });
}

function initGuide(app) {
  const panel = $("guide-panel");
  const btnTool = $("btn-tool-guide");
  const btnClose = $("btn-close-guide");
  const btnReload = $("btn-guide-reload");
  // Guía breve (FEATURES.compactGuide): botón propio en la barra; el «?» queda sólo para el recorrido
  const btnGuide = FEATURES.compactGuide ? $("btn-tool-expguide") : null;
  const setVisible = (v) => {
    if (!panel) return;
    panel.classList.toggle("is-hidden", !v);
    if (btnGuide) btnGuide.classList.toggle("active", v);
    else if (btnTool) btnTool.classList.toggle("active", v);
    if (v) app.refreshGuide();
  };
  if (btnGuide) {
    btnGuide.classList.remove("is-hidden");
    btnGuide.addEventListener("click", () => {
      if (panel.classList.contains("is-hidden")) app.openGuide();
      else setVisible(false);
    });
  }
  if (FEATURES.compactGuide) ["guide-objetivo-sec", "guide-compare-sec", "guide-pasos-sec"].forEach((id) => { const el = $(id); if (el) el.classList.add("is-hidden"); });
  // La guía del experimento se abre desde el recorrido de «?» (botón «Ver guía del experimento»)
  app.openGuide = () => {
    if (!panel) return;
    panel.classList.remove("is-minimized");
    const minBtn = $("btn-minimize-guide");
    if (minBtn) minBtn.textContent = "—";
    setVisible(true);
  };
  if (btnTool) btnTool.addEventListener("click", () => app.startTour());
  if (btnClose) btnClose.addEventListener("click", () => setVisible(false));
  if (btnReload) btnReload.addEventListener("click", () => {
    if (app.currentExperiment) app.loadExperiment(app.currentExperiment.def.id);
  });

  app.showGuide = (title, category, guide, ctx) => {
    app._guide = { guide, ctx };
    $("guide-title").textContent = title.toUpperCase();
    $("guide-badge").textContent = category;
    $("guide-objetivo").textContent = guide.objetivo;
    $("guide-teoria").textContent = guide.teoria;
    $("guide-ecuaciones").innerHTML = (guide.ecuaciones || []).map((e) => `<span class="eq">${escapeHtml(e)}</span>`).join("");
    $("guide-pasos").innerHTML = (guide.pasos || []).map((p) => `<li>${escapeHtml(p)}</li>`).join("");
    if (btnReload) btnReload.classList.toggle("is-hidden", !app.currentExperiment);
    const gb = $("guide-body");
    if (gb) gb.scrollTop = 0;
    // La guía no se abre sola: sólo se actualiza su contenido; se muestra con el botón «?»
    if (panel && !panel.classList.contains("is-hidden")) app.refreshGuide();
  };

  // Sección «Modelo matemático» (sólo se rehace si cambia su contenido)
  let modelHtml = null;
  const renderModel = () => {
    const sec = $("guide-modelo-sec");
    const box = $("guide-modelo");
    if (!sec || !box) return;
    const m = app.mathModel ? app.mathModel() : null;
    sec.classList.toggle("is-hidden", !m);
    if (!m) {
      modelHtml = null;
      const eqTheory = $("guide-ecuaciones");
      if (eqTheory) eqTheory.classList.remove("is-hidden");
      return;
    }
    const eqs = (list) => `<div class="guide-equations">${(list || []).map((e) => `<span class="eq">${escapeHtml(e)}</span>`).join("")}</div>`;
    const curves = typeof m.curvas === "function" || (m.curvas && m.curvas.length);
    // Guía breve: las ecuaciones del fundamento teórico quedan dentro del modelo general
    const eqTheory = $("guide-ecuaciones");
    if (eqTheory) eqTheory.classList.toggle("is-hidden", !!FEATURES.compactGuide);
    const html = FEATURES.compactGuide
      ? `<div class="mm-h">Modelo general</div>${eqs([...(m.ecuaciones || []), ...(m.solucion || [])])}
      <div class="mm-h">Con los valores usados</div>${eqs(m.valores)}
      ${curves ? `<p class="mm-note">En la gráfica, la línea discontinua es esta solución.</p>` : ""}`
      : `<div class="mm-h">Variables</div>
      <ul class="mm-vars">${(m.variables || []).map(([sym, txt]) => `<li><span class="mm-sym">${escapeHtml(sym)}</span><span>${escapeHtml(txt)}</span></li>`).join("")}</ul>
      <div class="mm-h">Hipótesis</div>
      <ul class="mm-list">${(m.hipotesis || []).map((h) => `<li>${escapeHtml(h)}</li>`).join("")}</ul>
      <div class="mm-h">Ecuaciones del modelo</div>${eqs(m.ecuaciones)}
      <div class="mm-h">Solución</div>${eqs(m.solucion)}
      <div class="mm-h">Con los valores actuales (t = 0)</div>${eqs(m.valores)}
      ${curves ? `<p class="mm-note">En la gráfica, la línea discontinua es esta solución para la magnitud elegida (frente a t).</p>` : ""}`;
    if (html !== modelHtml) {
      modelHtml = html;
      box.innerHTML = html;
    }
  };

  app.refreshGuide = () => {
    if (!app._guide || !panel || panel.classList.contains("is-hidden") || panel.classList.contains("is-minimized")) return;
    renderModel();
    const body = $("guide-compare-body");
    if (!body) return;
    let rows = [];
    try {
      rows = app._guide.guide.live ? app._guide.guide.live(app.engine, app._guide.ctx) : [];
    } catch (err) {
      rows = [];
    }
    body.innerHTML = rows.map((r) => `<tr><td>${escapeHtml(r.label)}</td><td class="theo">${escapeHtml(String(r.theo))}</td><td class="meas">${escapeHtml(String(r.meas))}</td></tr>`).join("") ||
      `<tr class="table-empty-row"><td colspan="3">Sin magnitudes comparables.</td></tr>`;
  };
}

/* ==========================================================================
   INSPECTOR DE LOS OBJETOS DEL LABORATORIO
   ========================================================================== */
const LAB_SECTIONS = ["inspector-sec-damper", "inspector-sec-spring2d", "inspector-sec-charge", "inspector-sec-attractor", "inspector-sec-launcher", "inspector-sec-fluid", "inspector-sec-photogate", "inspector-sec-ruler", "inspector-sec-pulley", "inspector-sec-efield", "inspector-sec-bfield", "inspector-sec-string", "inspector-sec-ripple", "inspector-sec-capacitor"];

/* ==========================================================================
   VALORES CON TECLADO: cada barra reguladora lleva un campo numérico al lado
   ========================================================================== */
function initKeyboardValues(app) {
  const ppm = () => app.engine.pixelsPerMeter || 100;
  const ranges = [...document.querySelectorAll(".hud-panel input[type=range]")].filter((r) => {
    if (r.hidden || r.id === "slider-timeline") return false;
    // Las que ya tienen su propio campo exacto (masa, carga) no se duplican
    const group = r.closest(".control-group");
    return !(group && group.querySelector(".num-row"));
  });
  const pairs = [];
  for (const r of ranges) {
    const scale = r.dataset.unitScale === "ppm" ? () => 1 / ppm() : () => 1;
    const num = document.createElement("input");
    num.type = "number";
    num.className = "schematic-num-input range-num";
    num.setAttribute("aria-label", "Valor exacto");
    num.title = "Escribe un valor y pulsa Enter";
    const decimals = () => {
      const st = parseFloat(r.step) * scale();
      if (!isFinite(st) || st <= 0) return 2;
      return Math.min(4, Math.max(0, Math.ceil(-Math.log10(st) - 1e-9)));
    };
    const syncLimits = () => {
      const k = scale();
      num.min = String(+(parseFloat(r.min) * k).toFixed(6));
      num.max = String(+(parseFloat(r.max) * k).toFixed(6));
      num.step = String(+(parseFloat(r.step) * k).toPrecision(6));
    };
    const fromRange = () => {
      if (document.activeElement === num) return;
      syncLimits();
      num.value = (parseFloat(r.value) * scale()).toFixed(decimals());
    };
    const apply = () => {
      const v = parseFloat(String(num.value).replace(",", "."));
      if (!isFinite(v)) { fromRange(); return; }
      const raw = Math.max(parseFloat(r.min), Math.min(parseFloat(r.max), v / scale()));
      r.value = String(raw);
      r.dispatchEvent(new Event("input", { bubbles: true }));
      r.dispatchEvent(new Event("change", { bubbles: true }));
      num.value = (parseFloat(r.value) * scale()).toFixed(decimals());
    };
    num.addEventListener("change", apply);
    num.addEventListener("keydown", (e) => {
      if (e.key === "Enter") { apply(); num.blur(); }
      if (e.key === "Escape") { fromRange(); num.blur(); }
      e.stopPropagation(); // no disparar atajos (espacio, punto, letras) mientras se escribe
    });
    r.addEventListener("input", fromRange);
    // Barra + campo en la misma fila
    const row = document.createElement("div");
    row.className = "range-num-row";
    r.parentNode.insertBefore(row, r);
    row.appendChild(r);
    row.appendChild(num);
    fromRange();
    pairs.push(fromRange);
  }
  // Los valores también cambian desde el código (inspector, presets, experimentos): se resincronizan
  setInterval(() => { for (const f of pairs) f(); }, 300);
  // Los campos recién creados respetan el estado activo/inactivo de su sección (p. ej. la escala)
  if (app.syncScaleAvailability) app.syncScaleAvailability();

  // Cinta métrica: longitud y ángulo exactos (mueve el extremo final desde el inicial)
  const rulerLen = $("num-insp-ruler-len");
  const rulerAng = $("num-insp-ruler-ang");
  const applyRuler = () => {
    const e = app.editingEntity || app.input.selectedEntity;
    if (!e || e.type !== "ruler") return;
    const L = parseFloat(String(rulerLen.value).replace(",", "."));
    const th = (parseFloat(String(rulerAng.value).replace(",", ".")) * Math.PI) / 180;
    if (!isFinite(L) || !isFinite(th) || L < 0) return;
    e.p2.set(e.p1.x + L * ppm() * Math.cos(th), e.p1.y - L * ppm() * Math.sin(th));
    app.hasModifiedSetup = true;
    app.updateInspectorValues(e);
    app.renderer.render(app.engine, app.input);
  };
  for (const el of [rulerLen, rulerAng]) {
    if (!el) continue;
    el.addEventListener("change", applyRuler);
    el.addEventListener("keydown", (ev) => {
      if (ev.key === "Enter") { applyRuler(); el.blur(); }
      ev.stopPropagation();
    });
  }
}

function initLabInspector(app) {
  const engine = app.engine;
  const ent = () => app.editingEntity || app.input.selectedEntity;
  const modified = (e) => {
    app.hasModifiedSetup = true;
    if (engine.isPaused) engine.saveSnapshot();
    if (e) app.updateInspectorValues(e);
    app.renderer.render(engine, app.input);
  };
  const bindRange = (id, type, fn) => {
    const el = $(id);
    if (!el) return;
    el.addEventListener("input", (e) => {
      const target = ent();
      if (!target || (Array.isArray(type) ? !type.includes(target.type) : target.type !== type)) return;
      fn(target, parseFloat(e.target.value));
      modified(target);
    });
  };

  // ---- Masa: carga y condición inicial ----
  bindRange("slider-insp-charge", "body", (b, v) => (b.charge = v));
  bindRange("slider-insp-v0", "body", (b, v) => (b.v0Speed = v));
  bindRange("slider-insp-v0angle", "body", (b, v) => (b.v0Angle = v));
  document.querySelectorAll("#inspector-v0-presets .preset-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const b = ent();
      if (!b || b.type !== "body") return;
      b.v0Angle = parseFloat(btn.dataset.angle);
      if (!(b.v0Speed > 0)) b.v0Speed = 2.0;
      modified(b);
    });
  });

  // ---- Amortiguador ----
  bindRange("slider-insp-damper-c", "damper", (d, v) => d.setCoefficient(v));

  // ---- Oscilador de Lissajous: x = A·fx(ω_x t + δ), y = B·fy(ω_y t) ----
  // Cualquier cambio vuelve a empezar la figura desde t = 0 (y sigue corriendo si corría)
  const releaseS2D = (c) => {
    const m = c.nodeB, ppm = engine.pixelsPerMeter;
    const A = c.ampX !== undefined ? c.ampX : 1.2;
    const B = c.ampY !== undefined ? c.ampY : 1.2;
    const wasRunning = !engine.isPaused;
    app.pauseSimulation();
    c.frame = Math.max(120, Math.round(Math.max(A, B) * ppm + 40));
    // cos u = sen(u + π/2): en forma seno, φ_x = δ (+ π/2 si fx = cos) y φ_y = 0 (+ π/2 si fy = cos)
    const wx = Math.sqrt(c.kx / m.mass), wy = Math.sqrt(c.ky / m.mass);
    const px = (c.phase || 0) + LISSAJOUS_FNS[c.fnX].shift;
    const py = LISSAJOUS_FNS[c.fnY].shift;
    m.position.set(c.nodeA.position.x + A * Math.sin(px) * ppm, c.nodeA.position.y - B * Math.sin(py) * ppm);
    if (m.prevPosition) m.prevPosition.copy(m.position);
    const vx = A * wx * Math.cos(px), vy = B * wy * Math.cos(py);
    const v = Math.hypot(vx, vy);
    m.v0Speed = v < 1e-9 ? 0 : v;
    m.v0Angle = Math.atan2(vy, vx) * 180 / Math.PI;
    m.velocity.set(0, 0);
    engine.saveSnapshot();
    if (engine.trails && engine.trails.clear) engine.trails.clear();
    app.doResetState();
    app.updateInspectorValues(c);
    if (wasRunning) app.playForward();
  };
  const s2d = () => { const c = ent(); return c && c.type === "spring2d" ? c : null; };
  const s2dChange = (fn) => { const c = s2d(); if (!c) return; fn(c); app.hasModifiedSetup = true; releaseS2D(c); };
  const s2dRange = (id, fn) => {
    const el = $(id);
    if (el) el.addEventListener("input", (ev) => s2dChange((c) => fn(c, parseFloat(ev.target.value))));
  };
  const setW = (c, wx, wy) => { c.setKx(c.nodeB.mass * wx * wx); c.setKy(c.nodeB.mass * wy * wy); };
  const wOf = (c) => [Math.sqrt(c.kx / c.nodeB.mass), Math.sqrt(c.ky / c.nodeB.mass)];
  s2dRange("slider-insp-s2d-wx", (c, w) => c.setKx(c.nodeB.mass * w * w));
  s2dRange("slider-insp-s2d-wy", (c, w) => c.setKy(c.nodeB.mass * w * w));
  s2dRange("slider-insp-s2d-delta", (c, v) => (c.phase = v * Math.PI));
  s2dRange("slider-insp-s2d-ax", (c, v) => (c.ampX = v));
  s2dRange("slider-insp-s2d-ay", (c, v) => (c.ampY = v));
  // Función de cada eje: sen o cos (las armónicas)
  for (const [id, key] of [["inspector-s2d-fx", "fnX"], ["inspector-s2d-fy", "fnY"]]) {
    document.querySelectorAll(`#${id} .preset-btn`).forEach((btn) => {
      btn.addEventListener("click", () => s2dChange((c) => (c[key] = btn.dataset.fn)));
    });
  }
  // Relación p : q con botones −/+: ω_y = ω_x·q/p (si se sale del rango, se ajusta ω_x)
  document.querySelectorAll(".s2d-step-btn").forEach((btn) => {
    btn.addEventListener("click", () => s2dChange((c) => {
      const [wx, wy] = wOf(c);
      let [p, q] = s2dRatioOf(c) || [Math.max(1, Math.round(wx)), Math.max(1, Math.round(wy))];
      if (btn.dataset.k === "p") p = Math.min(9, Math.max(1, p + +btn.dataset.d));
      else q = Math.min(9, Math.max(1, q + +btn.dataset.d));
      let nx = wx, ny = wx * q / p;
      if (ny > 8) { ny = 8; nx = 8 * p / q; }
      if (ny < 0.5) { ny = 0.5; nx = 0.5 * p / q; }
      nx = Math.min(8, Math.max(0.5, nx));
      ny = nx * q / p;
      setW(c, nx, ny);
      c.ratio = [p, q]; // se muestran los números elegidos (3 : 3 no salta a 1 : 1)
    }));
  });
  // Dial del desfase: marcas cada π/12, rótulos cada π/4 (un toque los elige), arrastre con pasos de π/24
  const ticks = $("s2d-dial-ticks");
  if (ticks && !ticks.childElementCount) {
    const NS = "http://www.w3.org/2000/svg";
    for (let i = 0; i < 24; i++) {
      const a = (i * Math.PI) / 12, major = i % 3 === 0;
      const l = document.createElementNS(NS, "line");
      const r1 = major ? 37 : 40;
      l.setAttribute("x1", (70 + r1 * Math.cos(a)).toFixed(2)); l.setAttribute("y1", (70 - r1 * Math.sin(a)).toFixed(2));
      l.setAttribute("x2", (70 + 44 * Math.cos(a)).toFixed(2)); l.setAttribute("y2", (70 - 44 * Math.sin(a)).toFixed(2));
      l.setAttribute("class", "s2d-dial-tick" + (major ? " major" : ""));
      ticks.appendChild(l);
      if (major) {
        const u = i / 12;
        const t = document.createElementNS(NS, "text");
        t.setAttribute("x", (70 + 58 * Math.cos(a)).toFixed(2)); t.setAttribute("y", (70 - 58 * Math.sin(a)).toFixed(2));
        t.setAttribute("class", "s2d-dial-label");
        t.dataset.u = String(u);
        t.textContent = s2dPiText(u * Math.PI);
        t.addEventListener("pointerdown", (ev) => { ev.stopPropagation(); s2dChange((c) => (c.phase = u * Math.PI)); });
        ticks.appendChild(t);
      }
    }
  }
  const dial = $("s2d-dial");
  if (dial) {
    const angleAt = (ev) => {
      const r = dial.getBoundingClientRect();
      const x = ev.clientX - (r.left + r.width / 2), y = ev.clientY - (r.top + r.height / 2);
      let a = Math.atan2(-y, x);
      if (a < 0) a += S2D_TAU;
      const step = Math.PI / 24;
      return (Math.round(a / step) * step) % S2D_TAU;
    };
    let dragging = false;
    const apply = (ev) => {
      const a = angleAt(ev);
      const c = s2d();
      if (c && Math.abs((c.phase || 0) - a) > 1e-9) s2dChange((cc) => (cc.phase = a));
    };
    dial.addEventListener("pointerdown", (ev) => { dragging = true; dial.setPointerCapture(ev.pointerId); apply(ev); });
    dial.addEventListener("pointermove", (ev) => { if (dragging) apply(ev); });
    const stop = () => { dragging = false; };
    dial.addEventListener("pointerup", stop);
    dial.addEventListener("pointercancel", stop);
    dial.addEventListener("keydown", (ev) => {
      const step = ev.shiftKey ? Math.PI / 4 : Math.PI / 24;
      let d = 0;
      if (ev.key === "ArrowRight" || ev.key === "ArrowUp") d = step;
      else if (ev.key === "ArrowLeft" || ev.key === "ArrowDown") d = -step;
      if (!d) return;
      ev.preventDefault();
      ev.stopPropagation();
      s2dChange((c) => (c.phase = (((c.phase || 0) + d) % S2D_TAU + S2D_TAU) % S2D_TAU));
    });
  }
  const relBtn = $("btn-insp-s2d-release");
  if (relBtn) relBtn.addEventListener("click", () => { const c = s2d(); if (c) releaseS2D(c); });
  // Al cambiar de idioma se rehacen las ecuaciones (sen ↔ sin)
  if (typeof I18N !== "undefined" && I18N.onChange) I18N.onChange(() => { const c = s2d(); if (c) app.updateInspectorValues(c); });

  // ---- Carga fija ----
  bindRange("slider-insp-fcharge", "charge", (q, v) => (q.charge = v));

  // ---- Astro ----
  bindRange("slider-insp-att-mass", "attractor", (a, v) => (a.massKg = v * 1e11));
  bindRange("slider-insp-att-radius", "attractor", (a, v) => (a.radius = v));

  // ---- Lanzador ----
  bindRange("slider-insp-launcher-angle", "launcher", (l, v) => (l.angleDeg = v));
  bindRange("slider-insp-launcher-speed", "launcher", (l, v) => (l.speed = v));
  bindRange("slider-insp-launcher-mass", "launcher", (l, v) => (l.projMass = v));
  // ---- Capacitor de placas paralelas ----
  bindRange("slider-insp-cap-area", "capacitor", (c, v) => (c.areaMM2 = v));
  bindRange("slider-insp-cap-gap", "capacitor", (c, v) => (c.gapMM = v));
  document.querySelectorAll("#inspector-cap-diel .preset-btn").forEach((b) => b.addEventListener("click", () => {
    const c = ent();
    if (c && c.type === "capacitor") { c.dielectric = b.dataset.diel; modified(c); }
  }));
  document.querySelectorAll("#inspector-cap-range .preset-btn").forEach((b) => b.addEventListener("click", () => {
    const c = ent();
    if (c && c.type === "capacitor") { c.setRange(parseInt(b.dataset.range, 10)); modified(c); }
  }));

  // ---- Masa: trayectoria propia (decidir cuáles se ven) ----
  const chkTrail = $("chk-insp-trail");
  if (chkTrail) chkTrail.addEventListener("change", (e) => {
    const b = ent();
    if (!b || b.isStatic) return;
    if (app.renderer.viz.trails) b.hideTrail = !e.target.checked;
    else b.showTrail = e.target.checked;
    syncVizCheckboxes(app);
    app.renderer.render(engine, app.input);
  });

  // ---- Masa: fijar en el espacio ----
  const chkPin = $("chk-insp-pin");
  if (chkPin) chkPin.addEventListener("change", (e) => {
    const b = ent();
    if (b && b.type === "body" && b.setPinned) {
      b.setPinned(e.target.checked);
      app.hasModifiedSetup = true;
      app.renderer.render(engine, app.input);
      app.updateInspectorValues(b);
    }
  });

  const chkTheory = $("chk-insp-launcher-theory");
  if (chkTheory) chkTheory.addEventListener("change", (e) => {
    const l = ent();
    if (l && l.type === "launcher") {
      l.showTheory = e.target.checked;
      app.renderer.render(engine, app.input);
    }
  });
  const btnFire = $("btn-insp-launcher-fire");
  if (btnFire) btnFire.addEventListener("click", () => {
    const l = ent();
    if (l && l.type === "launcher") app.fireLauncher(l);
  });
  const btnClearProj = $("btn-insp-launcher-clear");
  if (btnClearProj) btnClearProj.addEventListener("click", () => {
    engine.nodes.filter((n) => n.isProjectile).forEach((n) => engine.removeNode(n));
    app.input.triggerSceneModified();
  });

  // ---- Fluido ----
  const presetBox = $("inspector-fluid-presets");
  if (presetBox) {
    presetBox.innerHTML = FLUID_PRESETS.map((f) => `<button type="button" class="preset-btn" data-rho="${f.density}" data-name="${f.name}">${f.name}</button>`).join("");
    presetBox.querySelectorAll(".preset-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const t = ent();
        if (!t || t.type !== "fluid") return;
        t.density = parseFloat(btn.dataset.rho);
        t.fluidName = btn.dataset.name;
        modified(t);
      });
    });
  }
  bindRange("slider-insp-fluid-rho", "fluid", (t, v) => {
    t.density = v;
    const match = FLUID_PRESETS.find((f) => Math.abs(f.density - v) < 3);
    t.fluidName = match ? match.name : "Fluido";
  });
  bindRange("slider-insp-fluid-cd", "fluid", (t, v) => (t.dragCoeff = v));
  bindRange("slider-insp-fluid-h", "fluid", (t, v) => (t.height = Math.min(v, engine.limits().maxY - engine.limits().minY - 60)));
  bindRange("slider-insp-fluid-w", "fluid", (t, v) => {
    t.width = Math.min(v, engine.limits().maxX - t.x);
  });

  // ---- Fotopuerta ----
  document.querySelectorAll("#inspector-gate-presets .preset-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const g = ent();
      if (!g || g.type !== "photogate") return;
      g.angleDeg = parseFloat(btn.dataset.angle);
      g.resetReadings();
      modified(g);
    });
  });
  bindRange("slider-insp-gate-len", "photogate", (g, v) => {
    g.beamLength = v;
    g.resetReadings();
  });
  const btnGateReset = $("btn-insp-gate-reset");
  if (btnGateReset) btnGateReset.addEventListener("click", () => {
    const g = ent();
    if (g && g.type === "photogate") g.resetReadings();
  });

  // ---- Masa: valores exactos (masas muy pequeñas o cargas grandes) ----
  const numMass = $("num-insp-mass");
  if (numMass) numMass.addEventListener("change", (e) => {
    const b = ent();
    const v = parseFloat(e.target.value);
    if (b && b.type === "body" && v > 0) { b.setMass(v, engine.isPaused); modified(b); }
  });
  const numCharge = $("num-insp-charge");
  if (numCharge) numCharge.addEventListener("change", (e) => {
    const b = ent();
    const v = parseFloat(e.target.value);
    if (b && b.type === "body" && !isNaN(v)) { b.charge = v; modified(b); }
  });

  // ---- Placas paralelas ----
  bindRange("slider-insp-ef-mag", "efield", (r, v) => (r.magnitude = v));
  document.querySelectorAll("#inspector-ef-dir .preset-btn").forEach((btn) => btn.addEventListener("click", () => {
    const r = ent();
    if (r && r.type === "efield") { r.direction = btn.dataset.dir; modified(r); }
  }));

  // ---- Campo magnético ----
  bindRange("slider-insp-bf", "bfield", (r, v) => (r.bz = v));
  document.querySelectorAll("#inspector-bf-sign .preset-btn").forEach((btn) => btn.addEventListener("click", () => {
    const r = ent();
    if (r && r.type === "bfield") { r.bz = Math.abs(r.bz || 1) * parseFloat(btn.dataset.sign); modified(r); }
  }));

  // ---- Cuerda tensa ----
  bindRange("slider-insp-str-f", "string", (st, v) => (st.frequency = v));
  bindRange("slider-insp-str-a", "string", (st, v) => (st.amplitude = v));
  bindRange("slider-insp-str-t", "string", (st, v) => (st.tension = v));
  bindRange("slider-insp-str-mu", "string", (st, v) => (st.mu = v));
  bindRange("slider-insp-str-g", "string", (st, v) => (st.damping = v));
  bindRange("slider-insp-str-probe", "string", (st, v) => (st.probe = v / 100));
  bindRange("slider-insp-str-l", "string", (st, v) => {
    st.length = Math.min(v, engine.limits().maxX - st.x0 - 50);
    st.setRest();
  });
  document.querySelectorAll("#inspector-str-left .preset-btn").forEach((btn) => btn.addEventListener("click", () => {
    const st = ent();
    if (!st || st.type !== "string") return;
    if (btn.dataset.left === "pulse") st.sendPulse(engine.simulationTime);
    else st.leftMode = btn.dataset.left;
    modified(st);
  }));
  document.querySelectorAll("#inspector-str-right .preset-btn").forEach((btn) => btn.addEventListener("click", () => {
    const st = ent();
    if (st && st.type === "string") { st.rightMode = btn.dataset.right; modified(st); }
  }));
  document.querySelectorAll("#inspector-str-harm .preset-btn").forEach((btn) => btn.addEventListener("click", () => {
    const st = ent();
    if (!st || st.type !== "string") return;
    st.leftMode = "sine";
    st.frequency = st.harmonic(parseInt(btn.dataset.n, 10), engine.pixelsPerMeter);
    st.envelope.fill(0);
    modified(st);
  }));
  const btnPulse = $("btn-insp-str-pulse");
  if (btnPulse) btnPulse.addEventListener("click", () => {
    const st = ent();
    if (st && st.type === "string") { st.sendPulse(engine.simulationTime); app.updateInspectorValues(st); }
  });
  const btnRest = $("btn-insp-str-rest");
  if (btnRest) btnRest.addEventListener("click", () => {
    const st = ent();
    if (st && st.type === "string") { st.setRest(); modified(st); }
  });

  // ---- Cubeta de ondas ----
  bindRange("slider-insp-rip-f", "ripple", (t, v) => { t.frequency = v; t.intensity.fill(0); });
  bindRange("slider-insp-rip-c", "ripple", (t, v) => { t.speed = v; t.intensity.fill(0); });
  bindRange("slider-insp-rip-d", "ripple", (t, v) => { t.separation = v; t.buildWalls(); t.intensity.fill(0); });
  bindRange("slider-insp-rip-a", "ripple", (t, v) => { t.slitWidth = v; t.buildWalls(); t.intensity.fill(0); });
  bindRange("slider-insp-rip-ph", "ripple", (t, v) => { t.phase = (v * Math.PI) / 180; t.intensity.fill(0); });
  // Cambiar la rapidez de la fuente reinicia su recorrido (si no, saltaría a otra posición)
  bindRange("slider-insp-rip-vs", "ripple", (t, v) => { t.sourceSpeed = v; if (t.mode === "moving_source") t.clear(); });
  document.querySelectorAll("#inspector-rip-mode .preset-btn").forEach((btn) => btn.addEventListener("click", () => {
    const t = ent();
    if (t && t.type === "ripple") { t.setMode(btn.dataset.mode); modified(t); }
  }));
  const chkInt = $("chk-insp-rip-int");
  if (chkInt) chkInt.addEventListener("change", (e) => {
    const t = ent();
    if (t && t.type === "ripple") t.showIntensity = e.target.checked;
  });
  const chkTh = $("chk-insp-rip-th");
  if (chkTh) chkTh.addEventListener("change", (e) => {
    const t = ent();
    if (t && t.type === "ripple") t.showTheory = e.target.checked;
  });
  const btnRipClear = $("btn-insp-rip-clear");
  if (btnRipClear) btnRipClear.addEventListener("click", () => {
    const t = ent();
    if (t && t.type === "ripple") t.clear();
  });

  // ---- Ampliación del inspector original ----
  const baseOpen = app.openInspector.bind(app);
  app.openInspector = (entity) => {
    if (!entity) return;
    LAB_SECTIONS.forEach((id) => $(id) && $(id).classList.add("is-hidden"));
    baseOpen(entity);
    const title = $("inspector-title");
    const badge = $("inspector-badge");
    const show = (sec, t, b) => {
      if ($(sec)) $(sec).classList.remove("is-hidden");
      if (title) title.textContent = t;
      if (badge) badge.textContent = b;
    };
    switch (entity.type) {
      case "pulley": show("inspector-sec-pulley", entity.isStatic ? "POLEA FIJA" : "POLEA MÓVIL", "POLEA"); break;
      case "damper": show("inspector-sec-damper", "AMORTIGUADOR", "VISCOSO"); break;
      case "spring2d": show("inspector-sec-spring2d", "FIGURAS DE LISSAJOUS", "OSCILADOR 2D"); break;
      case "charge": show("inspector-sec-charge", "CARGA FIJA", "COULOMB"); break;
      case "attractor": show("inspector-sec-attractor", "ASTRO CENTRAL", "NEWTON"); break;
      case "launcher": show("inspector-sec-launcher", "LANZADOR", "PROYECTIL"); break;
      case "fluid": show("inspector-sec-fluid", "TANQUE DE FLUIDO", "ARQUÍMEDES"); break;
      case "photogate": show("inspector-sec-photogate", "FOTOPUERTA", "SENSOR"); break;
      case "ruler": show("inspector-sec-ruler", "CINTA MÉTRICA", "MEDIDA"); break;
      case "efield": show("inspector-sec-efield", "PLACAS PARALELAS", "CAMPO E"); break;
      case "bfield": show("inspector-sec-bfield", "CAMPO MAGNÉTICO", "LORENTZ"); break;
      case "string": show("inspector-sec-string", "CUERDA TENSA", "ONDA 1D"); break;
      case "ripple": show("inspector-sec-ripple", "CUBETA DE ONDAS", "ONDA 2D"); break;
      case "capacitor": show("inspector-sec-capacitor", "CAPACITOR DE PLACAS", "CAPACITANCIA"); break;
      case "body":
        if (entity.charge && title) title.textContent = entity.mass < 0.1 ? "PARTÍCULA CARGADA" : "ESFERA CARGADA";
        break;
      default: break;
    }
    app.updateInspectorValues(entity);
  };

  const baseUpdate = app.updateInspectorValues.bind(app);
  app.updateInspectorValues = (entity) => {
    if (!entity) return;
    baseUpdate(entity);
    updateLabInspectorValues(app, entity);
  };
}

function setText(id, txt) {
  const el = $(id);
  if (el) el.textContent = txt;
}

function setVal(id, v) {
  const el = $(id);
  if (el && document.activeElement !== el) el.value = v;
}

/* ---------- Oscilador de Lissajous: textos, relación, dial y vista previa ---------- */
const S2D_TAU = 2 * Math.PI;
const s2dFnName = (k) => (k === "sin" && typeof I18N !== "undefined" && I18N.lang === "en" ? "sin" : LISSAJOUS_FNS[k].label);
/** δ en múltiplos de π: fracción exacta (π/4, 3π/2…) o decimal */
function s2dPiText(d) {
  const u = Math.round((d / Math.PI) * 1e6) / 1e6;
  if (Math.abs(u) < 1e-9) return "0";
  for (const den of [1, 2, 3, 4, 6, 8, 12, 24]) {
    const num = u * den;
    if (Math.abs(num - Math.round(num)) < 1e-6) {
      const n = Math.round(num);
      const g = (a, b) => (b ? g(b, a % b) : a);
      const k = g(Math.abs(n), den), N = n / k, D = den / k;
      return `${N === 1 ? "" : N}π${D === 1 ? "" : "/" + D}`;
    }
  }
  return `${u.toFixed(3)}π`;
}
/** Relación ω_x : ω_y como fracción p : q (q ≤ 9) si es casi exacta */
function s2dFraction(r) {
  for (let q = 1; q <= 9; q++) {
    const p = Math.round(r * q);
    if (p >= 1 && p <= 9 && Math.abs(p / q - r) < 0.004 * r) {
      const g = (a, b) => (b ? g(b, a % b) : a);
      const d = g(p, q);
      return [p / d, q / d];
    }
  }
  return null;
}
/** p : q que se muestra: el elegido con los botones si sigue valiendo, o la fracción reducida */
function s2dRatioOf(c) {
  const r = Math.sqrt(c.kx / c.ky);
  if (c.ratio && Math.abs(c.ratio[0] / c.ratio[1] - r) < 0.004 * r) return c.ratio;
  return s2dFraction(r);
}
/** Periodo de la figura completa (s) o null si la relación es irracional */
function s2dFigurePeriod(c) {
  const m = c.nodeB.mass;
  const wx = Math.sqrt(c.kx / m), wy = Math.sqrt(c.ky / m);
  const Tx = LISSAJOUS_FNS[c.fnX].period / wx, Ty = LISSAJOUS_FNS[c.fnY].period / wy;
  const fr = s2dFraction(Ty / Tx); // T = a·Tx = b·Ty
  return fr ? fr[0] * Tx : null;
}
/** Dibuja la curva teórica completa en la vista previa del inspector, con la posición actual */
function drawS2DPreview(c) {
  const cv = document.getElementById("s2d-preview");
  if (!cv || !cv.offsetParent) return;
  const ctx = cv.getContext("2d");
  const W = cv.width, H = cv.height, pad = 16;
  ctx.clearRect(0, 0, W, H);
  const { lx, ly } = c.limits();
  const sx = (W - 2 * pad) / (2 * Math.max(lx, 1e-6)), sy = (H - 2 * pad) / (2 * Math.max(ly, 1e-6));
  const sc = Math.min(sx, sy);
  const X = (x) => W / 2 + x * sc, Y = (y) => H / 2 - y * sc;
  // Rectángulo ±límites y ejes
  ctx.strokeStyle = "#d6d6d0"; ctx.lineWidth = 1;
  ctx.strokeRect(X(-lx), Y(ly), 2 * lx * sc, 2 * ly * sc);
  ctx.setLineDash([3, 4]);
  ctx.beginPath(); ctx.moveTo(X(-lx), H / 2); ctx.lineTo(X(lx), H / 2); ctx.moveTo(W / 2, Y(ly)); ctx.lineTo(W / 2, Y(-ly)); ctx.stroke();
  ctx.setLineDash([]);
  // Curva teórica: una figura completa (o varias vueltas si es abierta)
  const m = c.nodeB.mass;
  const wx = Math.sqrt(c.kx / m), wy = Math.sqrt(c.ky / m);
  const Tfig = s2dFigurePeriod(c) || 8 * Math.max(LISSAJOUS_FNS[c.fnX].period / wx, LISSAJOUS_FNS[c.fnY].period / wy);
  const N = 2400;
  ctx.strokeStyle = "#1565c0"; ctx.lineWidth = 2;
  ctx.beginPath();
  let pen = false;
  for (let i = 0; i <= N; i++) {
    const p = c.theoretical((Tfig * i) / N);
    const ok = isFinite(p.x) && isFinite(p.y);
    if (!ok) { pen = false; continue; }
    if (pen) ctx.lineTo(X(p.x), Y(p.y)); else ctx.moveTo(X(p.x), Y(p.y));
    pen = true;
  }
  ctx.stroke();
  // Posición actual de la masa
  ctx.fillStyle = "#111111";
  ctx.beginPath(); ctx.arc(X(c.dx || 0), Y(c.dy || 0), 5, 0, S2D_TAU); ctx.fill();
}
/** Coloca la aguja del dial en el ángulo δ (0 a la derecha, sentido antihorario) */
function setS2DDial(d) {
  const hand = document.getElementById("s2d-dial-hand"), knob = document.getElementById("s2d-dial-knob");
  if (!hand || !knob) return;
  const x = 70 + 44 * Math.cos(d), y = 70 - 44 * Math.sin(d);
  hand.setAttribute("x2", x.toFixed(2)); hand.setAttribute("y2", y.toFixed(2));
  knob.setAttribute("cx", x.toFixed(2)); knob.setAttribute("cy", y.toFixed(2));
  const t = document.getElementById("s2d-dial-text");
  if (t) t.textContent = s2dPiText(d);
  document.querySelectorAll(".s2d-dial-label").forEach((l) => l.classList.toggle("active", Math.abs(parseFloat(l.dataset.u) * Math.PI - d) < 1e-6));
}

function fx(v, d = 2) {
  return v === null || v === undefined || !isFinite(v) ? "—" : v.toFixed(d);
}

function updateLabInspectorValues(app, e) {
  const engine = app.engine;
  const ppm = engine.pixelsPerMeter;
  switch (e.type) {
    case "body": {
      const pin = $("chk-insp-pin");
      if (pin) pin.checked = !!e.pinned;
      const tr = $("chk-insp-trail");
      if (tr) tr.checked = app.renderer.trailVisible(e);
      setVal("num-insp-mass", +e.mass.toPrecision(4));
      setVal("num-insp-charge", e.charge || 0);
      setVal("slider-insp-charge", e.charge || 0);
      setText("val-insp-charge", e.charge ? `${e.charge > 0 ? "+" : ""}${Math.abs(e.charge) >= 1000 ? (e.charge / 1000).toFixed(2) + " mC" : e.charge.toFixed(0) + " µC"}` : "0 µC");
      if (e.mass < 0.1) setText("val-insp-mass", `${(e.mass * 1000).toFixed(2)} g`);
      setVal("slider-insp-v0", e.v0Speed || 0);
      setText("val-insp-v0", `${(e.v0Speed || 0).toFixed(2)} m/s`);
      setVal("slider-insp-v0angle", e.v0Angle || 0);
      setText("val-insp-v0angle", `${(e.v0Angle || 0).toFixed(0)}°`);
      setText("val-insp-body-acc", `${(Math.hypot(e.aMeasX || 0, e.aMeasY || 0) / ppm).toFixed(2)} m/s²`);
      setText("val-insp-body-p", `${(e.mass * e.velocity.mag() / ppm).toFixed(2)} kg·m/s`);
      setText("val-insp-body-rho", `${e.getDensity ? e.getDensity(ppm).toFixed(0) : "—"} kg/m³`);
      break;
    }
    case "spring2d": {
      const m = e.nodeB.mass;
      const wx = Math.sqrt(e.kx / m), wy = Math.sqrt(e.ky / m);
      const A = e.ampX !== undefined ? e.ampX : 1.2, B = e.ampY !== undefined ? e.ampY : 1.2;
      const d = e.phase || 0;
      setVal("slider-insp-s2d-wx", wx);
      setText("val-insp-s2d-wx", `${wx.toFixed(2)} rad/s`);
      setVal("slider-insp-s2d-wy", wy);
      setText("val-insp-s2d-wy", `${wy.toFixed(2)} rad/s`);
      setVal("slider-insp-s2d-delta", d / Math.PI);
      setText("val-insp-s2d-delta", `${s2dPiText(d)} (${((d * 180) / Math.PI).toFixed(1)}°)`);
      setS2DDial(d);
      setVal("slider-insp-s2d-ax", A);
      setText("val-insp-s2d-ax", `${A.toFixed(2)} m`);
      setVal("slider-insp-s2d-ay", B);
      setText("val-insp-s2d-ay", `${B.toFixed(2)} m`);
      // Ecuaciones con los valores actuales
      const ph = d ? ` + ${s2dPiText(d)}` : "";
      setText("s2d-eq-x", `x = ${A.toFixed(2)}·${s2dFnName(e.fnX)}(${wx.toFixed(2)}t${ph})`);
      setText("s2d-eq-y", `y = ${B.toFixed(2)}·${s2dFnName(e.fnY)}(${wy.toFixed(2)}t)`);
      document.querySelectorAll("#inspector-s2d-fx .preset-btn").forEach((b) => b.classList.toggle("active", b.dataset.fn === e.fnX));
      document.querySelectorAll("#inspector-s2d-fy .preset-btn").forEach((b) => b.classList.toggle("active", b.dataset.fn === e.fnY));
      // Relación de frecuencias p : q y figura
      const frac = s2dRatioOf(e);
      setText("s2d-p", frac ? String(frac[0]) : "—");
      setText("s2d-q", frac ? String(frac[1]) : "—");
      setText("val-insp-s2d-ratio", frac ? "cerrada" : `${(wx / wy).toFixed(3)} · abierta`);
      document.querySelectorAll(".s2d-step-btn").forEach((b) => {
        const v = frac ? frac[b.dataset.k === "p" ? 0 : 1] : 1;
        b.disabled = !!frac && ((+b.dataset.d < 0 && v <= 1) || (+b.dataset.d > 0 && v >= 9));
      });
      const Tf = s2dFigurePeriod(e);
      const red = s2dFraction(wx / wy);
      setText("val-insp-s2d-fig", red ? `cerrada (${red[0]} : ${red[1]})` : "abierta (no se repite)");
      setText("val-insp-s2d-T", Tf ? `${Tf.toFixed(3)} s` : "—");
      setText("val-insp-s2d-ba", A > 0 ? (B / A).toFixed(2) : "—");
      setText("val-insp-s2d-kx", `${e.kx.toFixed(2)} N/m`);
      setText("val-insp-s2d-ky", `${e.ky.toFixed(2)} N/m`);
      setText("val-insp-s2d-pos", `${fx(e.dx)} m, ${fx(e.dy)} m`);
      drawS2DPreview(e);
      break;
    }
    case "damper":
      setVal("slider-insp-damper-c", e.coefficient);
      setText("val-insp-damper-c", `${e.coefficient.toFixed(1)} N·s/m`);
      setText("val-insp-damper-v", `${fx(e.relSpeed)} m/s`);
      setText("val-insp-damper-f", `${fx(e.currentForce)} N`);
      setText("val-insp-damper-p", `${fx(e.power)} W`);
      break;
    case "charge":
      setVal("slider-insp-fcharge", e.charge);
      setText("val-insp-fcharge", `${e.charge > 0 ? "+" : ""}${e.charge.toFixed(0)} µC`);
      setText("val-insp-fcharge-e", `${(K_COULOMB * Math.abs(e.charge) * 1e-6).toExponential(2)} N/C`);
      break;
    case "attractor": {
      setVal("slider-insp-att-mass", e.massKg / 1e11);
      const exp = Math.floor(Math.log10(e.massKg));
      setText("val-insp-att-mass", `${(e.massKg / Math.pow(10, exp)).toFixed(2)}×10^${exp} kg`);
      setVal("slider-insp-att-radius", e.radius);
      setText("val-insp-att-radius", `${e.radius} px (${(e.radius / ppm).toFixed(2)} m)`);
      setText("val-insp-att-mu", `${(G_NEWTON * e.massKg).toFixed(2)} m³/s²`);
      setText("val-insp-att-vc", `${Math.sqrt((G_NEWTON * e.massKg) / 2).toFixed(2)} m/s`);
      setText("val-insp-att-T", e.periods.length ? `${e.periods[e.periods.length - 1].toFixed(3)} s` : "—");
      break;
    }
    case "launcher": {
      setVal("slider-insp-launcher-angle", e.angleDeg);
      setText("val-insp-launcher-angle", `${e.angleDeg.toFixed(0)}°`);
      setVal("slider-insp-launcher-speed", e.speed);
      setText("val-insp-launcher-speed", `${e.speed.toFixed(1)} m/s`);
      setVal("slider-insp-launcher-mass", e.projMass);
      setText("val-insp-launcher-mass", `${e.projMass.toFixed(1)} kg`);
      const chk = $("chk-insp-launcher-theory");
      if (chk) chk.checked = e.showTheory;
      const s = e.lastShot;
      setText("val-insp-launcher-h", s ? `${s.maxH.toFixed(2)} m` : "—");
      // Hasta el suelo (hoja finita) o, si no aterriza (hoja infinita), hasta volver a la altura de la boca
      const toLevel = s && s.range === null && s.levelRange !== null;
      const r = s ? (s.range !== null ? s.range : s.levelRange) : null;
      const tf = s ? (s.tFlight !== null ? s.tFlight : s.levelTime) : null;
      setText("val-insp-launcher-r", r !== null ? `${r.toFixed(2)} m${toLevel ? " (nivel boca)" : ""}` : "—");
      setText("val-insp-launcher-t", tf !== null ? `${tf.toFixed(3)} s${toLevel ? " (nivel boca)" : ""}` : "—");
      break;
    }
    case "fluid":
      setVal("slider-insp-fluid-rho", e.density);
      setText("val-insp-fluid-rho", `${e.density.toFixed(0)} kg/m³ (${e.fluidName})`);
      setVal("slider-insp-fluid-cd", e.dragCoeff);
      setText("val-insp-fluid-cd", e.dragCoeff.toFixed(2));
      setVal("slider-insp-fluid-h", e.height);
      setText("val-insp-fluid-h", `${(e.height / ppm).toFixed(2)} m`);
      setVal("slider-insp-fluid-w", e.width);
      setText("val-insp-fluid-w", `${(e.width / ppm).toFixed(2)} m`);
      setText("val-insp-fluid-p", `${(e.density * engine.gravityVal * e.height / ppm).toFixed(0)} Pa (manométrica)`);
      document.querySelectorAll("#inspector-fluid-presets .preset-btn").forEach((b) => b.classList.toggle("active", Math.abs(parseFloat(b.dataset.rho) - e.density) < 1));
      break;
    case "photogate":
      setVal("slider-insp-gate-len", e.beamLength);
      setText("val-insp-gate-len", `${e.beamLength} px`);
      setText("val-insp-gate-n", `${e.crossings.length}`);
      setText("val-insp-gate-tb", e.lastBlockTime !== null ? `${e.lastBlockTime.toFixed(4)} s` : "—");
      setText("val-insp-gate-v", e.lastGateSpeed !== null ? `${e.lastGateSpeed.toFixed(3)} m/s` : "—");
      setText("val-insp-gate-dt", e.interval !== null ? `${e.interval.toFixed(4)} s` : "—");
      setText("val-insp-gate-T", e.period !== null ? `${e.period.toFixed(4)} s` : "—");
      setText("val-insp-gate-list", e.crossings.length ? e.crossings.slice(-4).map((c) => c.t.toFixed(3)).join(", ") + " s" : "—");
      document.querySelectorAll("#inspector-gate-presets .preset-btn").forEach((b) => b.classList.toggle("active", Math.abs(parseFloat(b.dataset.angle) - e.angleDeg) < 1));
      break;
    case "ruler": {
      const dx = (e.p2.x - e.p1.x) / ppm;
      const dy = -(e.p2.y - e.p1.y) / ppm;
      setText("val-insp-ruler-d", `${Math.hypot(dx, dy).toFixed(3)} m`);
      setText("val-insp-ruler-dxy", `${dx.toFixed(3)} / ${dy.toFixed(3)} m`);
      setText("val-insp-ruler-ang", `${(Math.atan2(dy, dx) * 180 / Math.PI).toFixed(1)}°`);
      setVal("num-insp-ruler-len", Math.hypot(dx, dy).toFixed(3));
      setVal("num-insp-ruler-ang", (Math.atan2(dy, dx) * 180 / Math.PI).toFixed(1));
      break;
    }
    case "capacitor": {
      setVal("slider-insp-cap-area", e.areaMM2);
      setText("val-insp-cap-area", `${Math.round(e.areaMM2)} mm²`);
      setVal("slider-insp-cap-gap", e.gapMM);
      setText("val-insp-cap-gap", `${e.gapMM.toFixed(1)} mm`);
      document.querySelectorAll("#inspector-cap-diel .preset-btn").forEach((b) => b.classList.toggle("active", b.dataset.diel === e.dielectric));
      document.querySelectorAll("#inspector-cap-range .preset-btn").forEach((b) => b.classList.toggle("active", parseInt(b.dataset.range, 10) === e.rangeIndex));
      const R = e.reading();
      setText("val-insp-cap-read", R.off ? "apagado" : R.over ? "1 (fuera de escala)" : `${R.text} ${R.unit}`);
      if (e.rangeIndex >= 0) {
        const r = METER_RANGES[e.rangeIndex];
        setText("val-insp-cap-res", `${(r.fs / 2000 * r.mult).toFixed(r.dec)} ${r.unit}`);
      } else {
        setText("val-insp-cap-res", "—");
      }
      break;
    }
    case "efield": {
      setVal("slider-insp-ef-mag", e.magnitude);
      setText("val-insp-ef-mag", `${e.magnitude.toFixed(1)} N/C`);
      const d = e.gapPx / ppm;
      setText("val-insp-ef-d", `${d.toFixed(2)} m`);
      setText("val-insp-ef-dv", `${(e.magnitude * d).toFixed(2)} V`);
      document.querySelectorAll("#inspector-ef-dir .preset-btn").forEach((b) => b.classList.toggle("active", b.dataset.dir === e.direction));
      break;
    }
    case "bfield":
      setVal("slider-insp-bf", e.bz);
      setText("val-insp-bf", `${Math.abs(e.bz).toFixed(2)} T ${e.bz >= 0 ? "(saliente ⊙)" : "(entrante ⊗)"}`);
      document.querySelectorAll("#inspector-bf-sign .preset-btn").forEach((b) => b.classList.toggle("active", Math.sign(parseFloat(b.dataset.sign)) === Math.sign(e.bz || 1)));
      break;
    case "string": {
      setVal("slider-insp-str-f", e.frequency);
      setText("val-insp-str-f", `${e.frequency.toFixed(3)} Hz`);
      setVal("slider-insp-str-a", e.amplitude);
      setText("val-insp-str-a", `${e.amplitude.toFixed(3)} m`);
      setVal("slider-insp-str-t", e.tension);
      setText("val-insp-str-t", `${e.tension.toFixed(1)} N`);
      setVal("slider-insp-str-mu", e.mu);
      setText("val-insp-str-mu", `${e.mu.toFixed(3)} kg/m`);
      setVal("slider-insp-str-g", e.damping);
      setText("val-insp-str-g", `${e.damping.toFixed(2)} 1/s`);
      setVal("slider-insp-str-l", e.length);
      setText("val-insp-str-l", `${(e.length / ppm).toFixed(2)} m`);
      setVal("slider-insp-str-probe", +(e.probe * 100).toFixed(1));
      setText("val-insp-str-probe", `x = ${(e.probe * e.length / ppm).toFixed(2)} m (${(e.probe * 100).toFixed(0)} %)`);
      setText("val-insp-str-v", `${e.speed.toFixed(3)} m/s`);
      setText("val-insp-str-lam", e.frequency > 0 ? `${(e.speed / e.frequency).toFixed(3)} m` : "—");
      setText("val-insp-str-f1", `${e.harmonic(1, ppm).toFixed(3)} Hz`);
      const vm = e.measuredSpeed(ppm);
      setText("val-insp-str-vm", vm ? `${vm.toFixed(3)} m/s` : "—");
      setText("val-insp-str-e", `${e.energy(ppm, engine._subDt).total.toFixed(4)} J`);
      document.querySelectorAll("#inspector-str-left .preset-btn").forEach((b) => b.classList.toggle("active", b.dataset.left === e.leftMode));
      document.querySelectorAll("#inspector-str-right .preset-btn").forEach((b) => b.classList.toggle("active", b.dataset.right === e.rightMode));
      document.querySelectorAll("#inspector-str-harm .preset-btn").forEach((b) => b.classList.toggle("active", e.leftMode === "sine" && Math.abs(e.harmonic(parseInt(b.dataset.n, 10), ppm) - e.frequency) < 1e-3));
      break;
    }
    case "ripple": {
      setVal("slider-insp-rip-f", e.frequency);
      setText("val-insp-rip-f", `${e.frequency.toFixed(2)} Hz`);
      setVal("slider-insp-rip-c", e.speed);
      setText("val-insp-rip-c", `${e.speed.toFixed(2)} m/s`);
      setVal("slider-insp-rip-d", e.separation);
      setText("val-insp-rip-d", `${e.separation.toFixed(2)} m`);
      setVal("slider-insp-rip-a", e.slitWidth);
      setText("val-insp-rip-a", `${e.slitWidth.toFixed(2)} m`);
      setVal("slider-insp-rip-ph", Math.round((e.phase * 180) / Math.PI));
      setText("val-insp-rip-ph", `${Math.round((e.phase * 180) / Math.PI)}°`);
      const ci = $("chk-insp-rip-int");
      if (ci) ci.checked = e.showIntensity;
      const ct = $("chk-insp-rip-th");
      if (ct) ct.checked = e.showTheory;
      setText("val-insp-rip-lam", `${e.wavelength.toFixed(3)} m`);
      setVal("slider-insp-rip-vs", e.sourceSpeed);
      setText("val-insp-rip-vs", `${e.sourceSpeed.toFixed(2)} m/s · v/c = ${(e.sourceSpeed / e.speed).toFixed(2)}`);
      // Cada control sólo donde tiene sentido
      const showGrp = (id, on) => { const el = $(id) && $(id).closest(".control-group"); if (el) el.classList.toggle("is-hidden", !on); };
      showGrp("slider-insp-rip-vs", e.mode === "moving_source");
      showGrp("slider-insp-rip-d", e.mode === "two_sources" || e.mode === "double_slit");
      showGrp("slider-insp-rip-a", e.mode === "double_slit" || e.mode === "single_slit");
      showGrp("slider-insp-rip-ph", e.mode === "two_sources");
      const chkI = $("chk-insp-rip-int");
      if (chkI && chkI.parentElement) chkI.parentElement.classList.toggle("is-hidden", e.mode === "moving_source");
      setText("val-insp-rip-cond", e.mode === "single_slit" ? "mínimos: a·senθ = mλ" : e.mode === "one_source" ? "frentes circulares"
        : e.mode === "moving_source" ? (e.sourceSpeed < e.speed ? "delante λ = (c − v)/f · detrás λ = (c + v)/f" : "v ≥ c: cono de Mach, senθ = c/v")
        : "máximos: d·senθ = mλ");
      document.querySelectorAll("#inspector-rip-mode .preset-btn").forEach((b) => b.classList.toggle("active", b.dataset.mode === e.mode));
      break;
    }
    default:
      break;
  }
}

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}
