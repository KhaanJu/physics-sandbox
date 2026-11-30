/**
 * ============================================================================
 * input.js — Gestión de herramientas, interacción y eventos del puntero
 * ============================================================================
 */

import { Vector2D } from "./vector.js";
import { Body, Anchor, Spring, Rod, Rope, Slider, MotorizedSlider, Pulley, PulleyRope } from "./entities.js";
import { Damper, Spring2D, PointCharge, Attractor, Launcher, FluidTank, Photogate, Ruler, UniformEField, UniformBField } from "./lab_entities.js";
import { WaveString, RippleTank } from "./lab_waves.js";
import { ParallelPlateCapacitor } from "./lab_capacitor.js";

/** Herramientas que crean un objeto con un solo clic */
export const PLACEMENT_TOOLS = ["anchor", "mass", "slider", "motorized_slider", "pulley", "mobile_pulley", "charged_mass", "particle", "fixed_charge", "attractor", "fluid", "efield", "bfield", "string", "ripple", "launcher", "photogate", "ruler", "capacitor"];
/** Herramientas que conectan dos nodos */
export const CONNECTOR_TOOLS = ["spring", "rod", "rope", "damper", "spring2d"];

export class InputController {
  constructor(canvas, engine, onToolChangeCallback, renderer = null) {
    this.canvas = canvas;
    this.engine = engine;
    this.onToolChange = onToolChangeCallback || (() => {});
    this.renderer = renderer;
    this.onZoomChange = null;
    this.onSceneModified = null;

    // Herramientas disponibles: 'select', 'anchor', 'mass', 'slider', 'motorized_slider', 'pulley', 'mobile_pulley', 'spring', 'rod', 'rope', 'pulley_rope', 'delete'
    this.activeTool = "select";
    // Preferencias del usuario (panel de Configuración)
    this.prefs = { continuousPlacement: true, alignGuides: true, midpointSnap: true };

    // Estados de interacción
    this.hoveredNode = null;
    this.hoveredConnector = null;
    this.selectedNodeA = null;       // Para conectar resortes y varillas
    this.selectedPulleyNode = null;  // (Retrocompatibilidad)
    this.selectedRopeNodes = [];     // Enhebrado de cuerda continua multi-polea
    this.draggedNode = null;

    // Instrumentos (fotopuerta, cinta, lanzador, tanque)
    this.hoveredInstrument = null;
    this.draggedInstrument = null;
    this.onInstrumentCreated = null;

    // Selección e inspección contextual de objetos
    this.selectedEntity = null;
    this.isRotatingAnchor = false;
    this.rotatingAnchor = null;
    this.onEntitySelected = null;
    this.onEntityDoubleClicked = null;
    this.onEntityPropertyChange = null;

    // Estados de navegación tipo tablero digital (Pan)
    this.isPanning = false;
    this.panStartScreen = new Vector2D();
    this.cameraStart = { x: 0, y: 0 };

    // Estados de interacción con el sistema de referencia y nivel cero
    this.isDraggingOrigin = false;
    this.isDraggingDatum = false;
    this.onReferenceFrameChange = null;
    this.onCursorWorldMove = null;

    this.currentMousePos = new Vector2D();
    this.prevMousePos = new Vector2D();
    this.mouseVelocity = new Vector2D();

    this.initEvents();
  }

  selectEntity(entity) {
    if (this.selectedEntity !== entity) {
      this.selectedEntity = entity;
      if (this.onEntitySelected) {
        this.onEntitySelected(entity);
      }
    }
  }

  setTool(tool) {
    if (this.draggedNode) {
      this.draggedNode.isDragging = false;
      this.draggedNode = null;
    }
    // Asegurar que ningún nodo en el motor quede con isDragging = true
    for (const node of this.engine.nodes) {
      node.isDragging = false;
    }
    this.isRotatingAnchor = false;
    this.rotatingAnchor = null;
    this.isDraggingOrigin = false;
    this.isDraggingDatum = false;
    if (this.draggedInstrument) {
      this.draggedInstrument.inst.isDragging = false;
      this.draggedInstrument = null;
    }
    if (tool !== "select") {
      this.selectEntity(null);
    }
    this.activeTool = tool;
    this.alignGuides = [];
    this.selectedNodeA = null;
    this.selectedPulleyNode = null;
    this.selectedRopeNodes = [];
    this.updateCursor();
    this.onToolChange(this.activeTool);
  }

  triggerSceneModified() {
    if (this.onSceneModified) {
      this.onSceneModified();
    }
  }

  /**
   * Escala de las tolerancias de clic: al alejar la vista (zoom < 1) o con el dedo el área útil se agranda,
   * para que objetos finos (haces, cintas, bordes) se puedan tocar sin precisión de píxel
   */
  updateHitScale(e) {
    if (e && e.pointerType) this._lastPointerType = e.pointerType;
    const zoom = this.renderer ? this.renderer.camera.zoom : 1;
    const touch = this._lastPointerType === "touch" || this._lastPointerType === "pen";
    this.engine.hitScale = Math.max(1, 1 / Math.max(0.2, zoom)) * (touch ? 1.8 : 1);
  }

  getPointerPos(e) {
    this.updateHitScale(e);
    const rect = this.canvas.getBoundingClientRect();
    const screenX = e.clientX - rect.left;
    const screenY = e.clientY - rect.top;
    if (this.renderer) {
      return this.renderer.screenToWorld(screenX, screenY);
    }
    return new Vector2D(screenX, screenY);
  }

  getScreenPos(e) {
    const rect = this.canvas.getBoundingClientRect();
    return new Vector2D(e.clientX - rect.left, e.clientY - rect.top);
  }

  updateCursor() {
    const c = this.canvas;
    c.className = ""; // Limpiar clases previas
    c.style.cursor = "";

    if (this.isPanning) {
      c.classList.add("cursor-grabbing");
      return;
    }

    if (this.isRotatingAnchor) {
      c.classList.add("cursor-crosshair");
      return;
    }

    if (this.isDraggingOrigin) {
      c.classList.add("cursor-grabbing");
      return;
    }

    if (this.isDraggingDatum) {
      c.style.cursor = "row-resize";
      return;
    }

    const rf = this.engine ? this.engine.referenceFrame : null;

    switch (this.activeTool) {
      case "select":
        if (
          this.selectedEntity &&
          this.selectedEntity.type === "anchor" &&
          this.selectedEntity.containsRotationHandle(this.currentMousePos)
        ) {
          c.classList.add("cursor-pointer");
        } else if (this.draggedNode) {
          c.classList.add("cursor-grabbing");
        } else if (this.hoveredNode || this.hoveredInstrument) {
          c.classList.add("cursor-grab");
        } else if (rf && rf.showAxes && rf.containsOriginPoint(this.currentMousePos)) {
          c.classList.add("cursor-grab");
        } else if (rf && rf.showPotentialZero && rf.containsDatumLine(this.currentMousePos)) {
          c.style.cursor = "row-resize";
        } else if (this.hoveredConnector) {
          c.classList.add("cursor-pointer");
        } else {
          c.classList.add("cursor-default");
        }
        break;
      case "spring":
      case "rod":
      case "rope":
      case "damper":
      case "spring2d":
      case "pulley_rope":
        c.classList.add(this.hoveredNode ? "cursor-pointer" : "cursor-crosshair");
        break;
      case "delete":
        c.classList.add(this.hoveredNode || this.hoveredConnector || this.hoveredInstrument ? "cursor-delete" : "cursor-default");
        break;
      default:
        if (PLACEMENT_TOOLS.includes(this.activeTool)) c.classList.add("cursor-crosshair");
        break;
    }
  }

  /**
   * Crea los objetos del laboratorio que se colocan con un solo clic. Devuelve true si gestionó el clic.
   */
  /* ---------------- Guías de alineación (como en Word / PowerPoint) ---------------- */

  /** Puntos de referencia de un objeto para alinearlo con otros (centro, extremos o esquinas) */
  alignPointsOf(obj) {
    if (!obj) return [];
    const pts = [];
    if (obj.type === "slider" && obj.railCenter) pts.push(obj.railCenter);
    if (obj.position) pts.push(obj.position);
    else if (obj.p1 && obj.p2) pts.push(obj.p1, obj.p2);
    else if (obj.x0 !== undefined && obj.length !== undefined) pts.push({ x: obj.x0, y: obj.y0 }, { x: obj.x0 + obj.length, y: obj.y0 });
    else if (obj.x !== undefined && obj.width !== undefined) {
      const top = obj.y !== undefined ? obj.y : obj.top;
      const bottom = obj.y !== undefined ? obj.y + obj.height : obj.bottom;
      if (top !== undefined && bottom !== undefined) {
        pts.push({ x: obj.x, y: top }, { x: obj.x + obj.width, y: bottom }, { x: obj.x + obj.width / 2, y: (top + bottom) / 2 });
      }
    }
    return pts.filter((p) => p && isFinite(p.x) && isFinite(p.y));
  }

  /**
   * Ajuste de alineación: si alguno de los puntos que se mueven queda a menos de unos píxeles (en pantalla)
   * de la x o la y de otro objeto (o del centro de la hoja), se ajusta exactamente y se guardan las guías
   * punteadas que lo muestran. Mantener Alt pulsado desactiva el ajuste.
   */
  computeAlignment(movingPts, exclude = [], disabled = false) {
    this.alignGuides = [];
    if (disabled || !(this.prefs.alignGuides || this.prefs.midpointSnap) || !movingPts.length || !this.engine) return { dx: 0, dy: 0 };
    const zoom = this.renderer ? this.renderer.camera.zoom : 1;
    const T = 7 / zoom;
    const ex = new Set(exclude);
    const targets = [];
    // Sólo objetos reales y visibles en pantalla (no el centro de la hoja, instrumentos ocultos u objetos lejanos)
    const V = this.renderer && this.renderer.viewRect ? this.renderer.viewRect() : null;
    const visible = (p) => !V || (p.x >= V.l && p.x <= V.r && p.y >= V.t && p.y <= V.b);
    // Centro de cada objeto visible (para centrar entre dos objetos)
    const centers = [];
    const addObj = (o) => {
      const ps = this.alignPointsOf(o).filter(visible);
      if (!ps.length) return;
      targets.push(...ps);
      centers.push({ x: ps.reduce((s, p) => s + p.x, 0) / ps.length, y: ps.reduce((s, p) => s + p.y, 0) / ps.length });
    };
    for (const n of this.engine.nodes) if (!ex.has(n)) addObj(n);
    for (const inst of this.engine.instruments || []) {
      if (ex.has(inst) || inst.hidden) continue;
      addObj(inst);
    }
    if (!targets.length) return { dx: 0, dy: 0 };

    let bestX = null;
    let bestY = null;
    for (const m of this.prefs.alignGuides ? movingPts : []) {
      for (const t of targets) {
        const ddx = t.x - m.x;
        const ddy = t.y - m.y;
        if (Math.abs(ddx) < T && (bestX === null || Math.abs(ddx) < Math.abs(bestX))) bestX = ddx;
        if (Math.abs(ddy) < T && (bestY === null || Math.abs(ddy) < Math.abs(bestY))) bestY = ddy;
      }
    }

    // Punto medio entre dos objetos: el objeto que se mueve queda a la misma distancia de ambos
    const mc = { x: movingPts.reduce((s, p) => s + p.x, 0) / movingPts.length, y: movingPts.reduce((s, p) => s + p.y, 0) / movingPts.length };
    let midX = null, midY = null, mid2 = null;
    const C = centers.length > 40 ? centers.slice(0, 40) : centers;
    const minGap = 4 * T;
    for (let i = 0; this.prefs.midpointSnap && i < C.length; i++) {
      for (let j = i + 1; j < C.length; j++) {
        const A = C[i], B = C[j];
        const Mx = (A.x + B.x) / 2, My = (A.y + B.y) / 2;
        const ddx = Mx - mc.x, ddy = My - mc.y;
        const spanX = Math.abs(B.x - A.x) > minGap, spanY = Math.abs(B.y - A.y) > minGap;
        // Punto medio exacto (los dos ejes a la vez)
        if (spanX && spanY && Math.hypot(ddx, ddy) < T * 1.4 && (!mid2 || Math.hypot(ddx, ddy) < mid2.d)) mid2 = { A, B, dx: ddx, dy: ddy, d: Math.hypot(ddx, ddy) };
        // Centrado sólo en x (entre dos objetos separados horizontalmente)
        if (spanX && Math.abs(ddx) < T && Math.min(A.x, B.x) < mc.x && mc.x < Math.max(A.x, B.x) && (!midX || Math.abs(ddx) < Math.abs(midX.d))) midX = { A, B, d: ddx };
        if (spanY && Math.abs(ddy) < T && Math.min(A.y, B.y) < mc.y && mc.y < Math.max(A.y, B.y) && (!midY || Math.abs(ddy) < Math.abs(midY.d))) midY = { A, B, d: ddy };
      }
    }
    const spacing = [];
    if (mid2) {
      bestX = mid2.dx; bestY = mid2.dy;
      spacing.push({ kind: "mid", A: mid2.A, B: mid2.B });
    } else {
      if (midX && (bestX === null || Math.abs(midX.d) <= Math.abs(bestX) + 0.5)) { bestX = midX.d; spacing.push({ kind: "eqx", A: midX.A, B: midX.B }); }
      if (midY && (bestY === null || Math.abs(midY.d) <= Math.abs(bestY) + 0.5)) { bestY = midY.d; spacing.push({ kind: "eqy", A: midY.A, B: midY.B }); }
    }
    const dx = bestX || 0;
    const dy = bestY || 0;
    const ppm = this.engine.pixelsPerMeter || 100;
    for (const g of spacing) { g.M = { x: mc.x + dx, y: mc.y + dy }; g.ppm = ppm; }
    // Guías: una línea por coordenada alineada, desde el objeto movido hasta los objetos con los que coincide
    const eps = 0.5;
    const vx = new Map();
    const hy = new Map();
    for (const m0 of this.prefs.alignGuides ? movingPts : []) {
      const m = { x: m0.x + dx, y: m0.y + dy };
      for (const t of targets) {
        if (bestX !== null && Math.abs(t.x - m.x) < eps) {
          const key = Math.round(m.x * 2) / 2;
          const g = vx.get(key) || { x: m.x, y1: m.y, y2: m.y, pts: [m] };
          g.y1 = Math.min(g.y1, t.y, m.y); g.y2 = Math.max(g.y2, t.y, m.y); g.pts.push(t);
          vx.set(key, g);
        }
        if (bestY !== null && Math.abs(t.y - m.y) < eps) {
          const key = Math.round(m.y * 2) / 2;
          const g = hy.get(key) || { y: m.y, x1: m.x, x2: m.x, pts: [m] };
          g.x1 = Math.min(g.x1, t.x, m.x); g.x2 = Math.max(g.x2, t.x, m.x); g.pts.push(t);
          hy.set(key, g);
        }
      }
    }
    for (const g of vx.values()) this.alignGuides.push({ kind: "v", x: g.x, a: g.y1, b: g.y2, pts: g.pts });
    for (const g of hy.values()) this.alignGuides.push({ kind: "h", y: g.y, a: g.x1, b: g.x2, pts: g.pts });
    this.alignGuides.push(...spacing);

    return { dx, dy };
  }

  /** Tras colocar o conectar: sigue la herramienta (colocación continua) o vuelve a la mano */
  afterPlacement() {
    if (!this.prefs.continuousPlacement) this.setTool("select");
  }

  /**
   * Oscilador de Lissajous bajo el puntero: su masa, su centro o cualquier punto dentro del marco.
   * Es un solo objeto: la masa y el centro no se editan ni se arrastran por separado.
   */
  lissajousAt(pos) {
    const tol = 10 * (this.engine.hitScale || 1);
    for (let i = this.engine.connectors.length - 1; i >= 0; i--) {
      const c = this.engine.connectors[i];
      if (c.type !== "spring2d") continue;
      const p = c.nodeA.position, S = c.frame + tol;
      if (Math.abs(pos.x - p.x) <= S && Math.abs(pos.y - p.y) <= S) return c;
      if (c.nodeB.containsPoint && c.nodeB.containsPoint(pos)) return c;
    }
    return null;
  }

  /** Quita el oscilador de Lissajous completo (marco, masa y centro) */
  removeLissajous(c) {
    if (this.selectedEntity === c || this.selectedEntity === c.nodeA || this.selectedEntity === c.nodeB) this.selectEntity(null);
    this.engine.removeConnector(c);
    for (const n of [c.nodeB, c.nodeA]) {
      if (this.engine.nodes.includes(n) && !this.engine.connectors.some((k) => k.nodeA === n || k.nodeB === n)) this.engine.removeNode(n);
    }
  }

  /** Herramientas que colocan un objeto con un clic (se alinean al colocarlas) */
  isPlacementTool(tool = this.activeTool) {
    return ["anchor", "slider", "motorized_slider", "mass", "pulley", "mobile_pulley", "charged_mass", "particle", "fixed_charge", "attractor", "fluid", "efield", "bfield", "string", "ripple", "launcher", "photogate", "ruler", "capacitor"].includes(tool);
  }

  handleLabPlacement(pos, targetNode) {
    const tool = this.activeTool;
    const labTools = ["pulley", "mobile_pulley", "charged_mass", "particle", "fixed_charge", "attractor", "fluid", "efield", "bfield", "string", "ripple", "launcher", "photogate", "ruler", "capacitor"];
    if (!labTools.includes(tool)) return false;
    if (targetNode && tool !== "photogate" && tool !== "ruler") return true;

    const sheet = this.engine.sheet || { width: 1400, height: 900, padding: 20 };
    const pad = sheet.padding;
    const E = this.engine;
    const clampPos = (m) => new Vector2D(E.clampX(pos.x, m), E.clampY(pos.y, m));
    let created = null;
    let isInstrument = false;

    if (tool === "pulley" || tool === "mobile_pulley") {
      created = new Pulley({ position: clampPos(40), isStatic: tool === "pulley", mass: 1.0, radius: 24 });
      this.engine.addNode(created);
    } else if (tool === "charged_mass") {
      created = new Body({ position: clampPos(20), mass: 0.5, radius: 14, charge: 10 });
      this.engine.addNode(created);
    } else if (tool === "particle") {
      // Partícula cargada ligera (1 g, +1 mC): ideal para campos uniformes; su peso es despreciable con g = 0
      created = new Body({ position: clampPos(12), mass: 0.001, radius: 8, charge: 1000, label: "partícula", showTrail: true });
      this.engine.addNode(created);
    } else if (tool === "efield" || tool === "bfield") {
      const w = 400, h = 280;
      const x = E.clampX(pos.x - w / 2, 0, w);
      const y = E.clampY(pos.y - h / 2, 0, h);
      created = tool === "efield" ? new UniformEField({ x, y, width: w, height: h }) : new UniformBField({ x, y, width: w, height: h });
      isInstrument = true;
    } else if (tool === "string") {
      const length = 600;
      const x0 = E.clampX(pos.x - length / 2, 60, length + 50);
      const y0 = E.clampY(pos.y, 80, 80);
      created = new WaveString({ x0, y0, length });
      isInstrument = true;
    } else if (tool === "ripple") {
      const w = 720, h = 480;
      const x = E.clampX(pos.x - w / 2, 0, w);
      const y = E.clampY(pos.y - h / 2, 0, h);
      created = new RippleTank({ x, y, width: w, height: h, separation: 0.6 });
      isInstrument = true;
    } else if (tool === "fixed_charge") {
      created = new PointCharge({ position: clampPos(30), charge: 30 });
      this.engine.addNode(created);
    } else if (tool === "attractor") {
      created = new Attractor({ position: clampPos(50) });
      this.engine.addNode(created);
    } else if (tool === "fluid") {
      const width = 360;
      const x = E.clampX(pos.x - width / 2, 0, width);
      created = new FluidTank({ x, width, height: 240, bottom: sheet.height - pad });
      isInstrument = true;
    } else if (tool === "launcher") {
      created = new Launcher({ position: clampPos(40) });
      isInstrument = true;
    } else if (tool === "photogate") {
      created = new Photogate({ position: clampPos(60), angleDeg: 90 });
      isInstrument = true;
    } else if (tool === "ruler") {
      created = new Ruler({ p1: pos, p2: pos });
      isInstrument = true;
    } else if (tool === "capacitor") {
      created = new ParallelPlateCapacitor({ position: new Vector2D(E.clampX(pos.x, 320), E.clampY(pos.y, 170)), rangeIndex: 0 });
      isInstrument = true;
    }

    if (!created) return true;
    if (isInstrument) this.engine.addInstrument(created);
    this.triggerSceneModified();
    this.afterPlacement();
    this.selectEntity(created);
    if (tool === "ruler") {
      // Clic y arrastre para tender la cinta métrica
      this.draggedInstrument = { inst: created, handle: "p2", start: pos.clone(), state: created.beginDrag() };
      created.isDragging = true;
    }
    if (this.onInstrumentCreated) this.onInstrumentCreated(created);
    this.updateCursor();
    return true;
  }

  initEvents() {
    const c = this.canvas;

    const onPointerDown = (e) => {
      // Clic central (rueda del ratón) activa Pan en cualquier herramienta
      if (e.button === 1) {
        this.isPanning = true;
        this.panStartScreen.copy(this.getScreenPos(e));
        if (this.renderer) {
          this.cameraStart = { x: this.renderer.camera.x, y: this.renderer.camera.y };
        }
        this.updateCursor();
        return;
      }

      // Clic secundario / derecho cancela conexión en curso
      if (e.button === 2) {
        if (this.selectedNodeA || (this.selectedRopeNodes && this.selectedRopeNodes.length > 0)) {
          this.selectedNodeA = null;
          this.selectedPulleyNode = null;
          this.selectedRopeNodes = [];
          this.updateCursor();
          return;
        }
      }

      const pos = this.getPointerPos(e);
      // Selección previa al gesto (el primer clic de un doble clic ya cambia la selección)
      const nowDown = performance.now();
      if (!this._lastDown || nowDown - this._lastDown > 500) this._selBeforeGesture = this.selectedEntity;
      this._lastDown = nowDown;
      // Al colocar un objeto nuevo, se alinea con los existentes
      if (e.button === 0 && this.isPlacementTool() && !this.engine.findNodeAt(pos)) {
        const a = this.computeAlignment([pos], [], e.altKey);
        pos.x += a.dx;
        pos.y += a.dy;
      }
      this.currentMousePos.copy(pos);
      this.prevMousePos.copy(pos);

      // Si hay un soporte seleccionado y se hace clic en su manija de rotación
      if (
        e.button === 0 &&
        this.selectedEntity &&
        this.selectedEntity.type === "anchor" &&
        this.selectedEntity.containsRotationHandle(pos)
      ) {
        this.isRotatingAnchor = true;
        this.rotatingAnchor = this.selectedEntity;
        this.updateCursor();
        return;
      }

      const targetNode = this.engine.findNodeAt(pos);
      const targetConnector = !targetNode ? this.engine.findConnectorAt(pos) : null;
      const lissajous = this.lissajousAt(pos);

      // 1. Herramienta: SELECT / SELECCIONAR, ARRASTRAR O PANEAR
      if (this.activeTool === "select") {
        if (e.button === 0 && lissajous) {
          // Un toque en cualquier parte del oscilador lo selecciona entero (sin arrastrar la masa ni el centro);
          // como los demás objetos, sus parámetros se abren con doble clic / doble toque
          this.selectEntity(lissajous);
          this.updateCursor();
          return;
        }
        if (e.button === 0) {
          let target = targetNode;
          if (!target) {
            for (let i = this.engine.nodes.length - 1; i >= 0; i--) {
              const n = this.engine.nodes[i];
              if (n.containsPoint(pos)) {
                target = n;
                break;
              }
            }
          }

          if (target) {
            this.selectEntity(target);
            this.draggedNode = target;
            target.isDragging = true;
            if (target.type === "slider") {
              const onCarriage = target.containsCarriage ? target.containsCarriage(pos) : true;
              target.dragTarget = onCarriage ? "carriage" : "rail";
              if (target.dragTarget === "rail") {
                target.dragOffset = Vector2D.sub(target.railCenter, pos);
              } else {
                target.dragOffset = Vector2D.sub(target.position, pos);
              }
              target.sVel = 0;
            } else {
              target.dragOffset = Vector2D.sub(target.position, pos);
            }
            target.velocity.set(0, 0);
            this.pointerHistory = [{ pos: pos.clone(), time: performance.now() }];
            this.updateCursor();
            return;
          }

          // Instrumentos: arrastre por cuerpo o por manijas (puntería, extremos, tamaño)
          let instHit = this.engine.findInstrumentAt ? this.engine.findInstrumentAt(pos) : null;
          // Entre objetos superpuestos se mantiene el que ya estaba seleccionado (para moverlo o editarlo)
          if (instHit && this.engine.findInstrumentsAt) {
            const keep = this.engine.findInstrumentsAt(pos).find((h) => h.inst === this.selectedEntity);
            if (keep) instHit = keep;
          }
          // Controles que se accionan con un clic (p. ej. el selector de escala del capacímetro)
          if (instHit && instHit.inst.onHandleClick && instHit.inst.onHandleClick(instHit.handle, this.engine)) {
            this.selectEntity(instHit.inst);
            if (this.onEntityPropertyChange) this.onEntityPropertyChange(instHit.inst);
            this.updateCursor();
            return;
          }
          if (instHit) {
            this.selectEntity(instHit.inst);
            this.draggedInstrument = {
              inst: instHit.inst,
              handle: instHit.handle,
              start: pos.clone(),
              state: instHit.inst.beginDrag ? instHit.inst.beginDrag() : {}
            };
            instHit.inst.isDragging = true;
            this.updateCursor();
            return;
          }

          const rf = this.engine ? this.engine.referenceFrame : null;
          if (rf && rf.showAxes && rf.containsOriginPoint(pos)) {
            this.isDraggingOrigin = true;
            this.selectEntity(null);
            this.updateCursor();
            return;
          }

          if (rf && rf.showPotentialZero && rf.containsDatumLine(pos)) {
            this.isDraggingDatum = true;
            this.selectEntity(null);
            this.updateCursor();
            return;
          }

          if (targetConnector) {
            this.selectEntity(targetConnector);
            this.updateCursor();
            return;
          }

          // Clic en el vacío: deseleccionar e iniciar paneo
          this.selectEntity(null);
          this.isPanning = true;
          this.panStartScreen.copy(this.getScreenPos(e));
          if (this.renderer) {
            this.cameraStart = { x: this.renderer.camera.x, y: this.renderer.camera.y };
          }
          this.updateCursor();
        }
        return;
      }

      // 2. Herramienta: CREAR SOPORTE FIJO
      if (this.activeTool === "anchor") {
        if (!targetNode) {
          const sheet = this.engine.sheet || { width: 1400, height: 900, padding: 20 };
          const pad = sheet.padding + 10;
          pos.x = this.engine.clampX(pos.x, 10);
          pos.y = this.engine.clampY(pos.y, 10);

          // Determinar inclinación del soporte según cercanía a los bordes de la hoja
          let hatchAngle = -Math.PI / 2; // Techo
          if (!sheet.infinite && pos.x < pad + 80) hatchAngle = Math.PI; // Pared izquierda
          else if (!sheet.infinite && pos.x > sheet.width - pad - 80) hatchAngle = 0; // Pared derecha
          else if (pos.y > sheet.height - pad - 80) hatchAngle = Math.PI / 2; // Base inferior

          const anchor = new Anchor({
            position: pos,
            hatchAngle: hatchAngle
          });
          this.engine.addNode(anchor);
          this.triggerSceneModified();
          // Seleccionar el soporte para editarlo (la herramienta sigue activa)
          this.afterPlacement();
          this.selectEntity(anchor);
        }
        return;
      }

      // 2b. Herramienta: CREAR SOPORTE DE RIEL CON PLATAFORMA (GUÍA LINEAL)
      if (this.activeTool === "slider") {
        if (!targetNode) {
          const sheet = this.engine.sheet || { width: 1400, height: 900, padding: 20 };
          const pad = sheet.padding + 30;
          pos.x = this.engine.clampX(pos.x, 130);
          pos.y = this.engine.clampY(pos.y, 50, 70);

          const slider = new Slider({
            railCenter: pos,
            railLength: 400,
            railAngle: 0,
            mass: 5.0
          });
          this.engine.addNode(slider);
          this.triggerSceneModified();
          this.afterPlacement();
          this.selectEntity(slider);
          // Sujetar la plataforma para permitir desplazarla de inmediato
          this.draggedNode = slider;
          slider.isDragging = true;
          slider.dragTarget = "carriage";
          slider.dragOffset.set(0, 0);
          slider.velocity.set(0, 0);
          slider.sVel = 0;
          this.pointerHistory = [{ pos: pos.clone(), time: performance.now() }];
          this.updateCursor();
        }
        return;
      }

      // 2c. Herramienta: CREAR RIEL MOTORIZADO (ACTUADOR LINEAL DE VAIVÉN)
      if (this.activeTool === "motorized_slider") {
        if (!targetNode) {
          const sheet = this.engine.sheet || { width: 1400, height: 900, padding: 20 };
          const pad = sheet.padding + 30;
          pos.x = this.engine.clampX(pos.x, 130);
          pos.y = this.engine.clampY(pos.y, 50, 70);

          const slider = new MotorizedSlider({
            railCenter: pos,
            railLength: 400,
            railAngle: 0,
            mass: 8.0,
            motorSpeed: 1.5,
            motorAmplitude: 0.90
          });
          this.engine.addNode(slider);
          this.triggerSceneModified();
          this.afterPlacement();
          this.selectEntity(slider);
          this.draggedNode = slider;
          slider.isDragging = true;
          slider.dragTarget = "carriage";
          slider.dragOffset.set(0, 0);
          slider.velocity.set(0, 0);
          slider.sVel = 0;
          this.pointerHistory = [{ pos: pos.clone(), time: performance.now() }];
          this.updateCursor();
        }
        return;
      }

      // 2d. Herramientas del laboratorio que se colocan con un clic
      if (this.handleLabPlacement(pos, targetNode)) {
        return;
      }

      // 3. Herramienta: CREAR MASA LIBRE
      if (this.activeTool === "mass") {
        const r = 20;
        const sheet = this.engine.sheet || { width: 1400, height: 900, padding: 20 };
        pos.x = this.engine.clampX(pos.x, r);
        pos.y = this.engine.clampY(pos.y, r);

        const body = new Body({
          position: pos,
          mass: this.engine.defaultMass || 2.0,
          radius: r
        });
        this.engine.addNode(body);
        this.triggerSceneModified();
        this.afterPlacement();
        this.selectEntity(body);
        // Sujetar la masa para permitir arrastrarla de inmediato si se mantiene el puntero
        this.draggedNode = body;
        body.isDragging = true;
        body.dragOffset.set(0, 0);
        body.velocity.set(0, 0);
        this.pointerHistory = [{ pos: pos.clone(), time: performance.now() }];
        this.updateCursor();
        return;
      }

      // 4. Herramienta: CONECTAR RESORTE O VARILLA RÍGIDA (2 nodos)
      if (this.activeTool === "spring" || this.activeTool === "rod" || this.activeTool === "damper" || this.activeTool === "spring2d") {
        if (!this.selectedNodeA) {
          // Paso 1: Seleccionar nodo A
          if (targetNode) {
            this.selectedNodeA = targetNode;
          }
        } else {
          // Paso 2: Conectar con nodo B
          if (targetNode && targetNode !== this.selectedNodeA) {
            let newConn = null;
            if (this.activeTool === "spring") {
              const nodeA = this.selectedNodeA;
              const nodeB = targetNode;
              const dx = nodeB.position.x - nodeA.position.x;
              const dy = nodeB.position.y - nodeA.position.y;
              const dist = Math.sqrt(dx * dx + dy * dy);

              // Detectar si la configuración es horizontal (por posición relativa o por orientación de soporte de pared)
              const isWallA = nodeA.type === "anchor" && (Math.abs(Math.sin(nodeA.hatchAngle !== undefined ? nodeA.hatchAngle : -Math.PI / 2)) < 0.25);
              const isWallB = nodeB.type === "anchor" && (Math.abs(Math.sin(nodeB.hatchAngle !== undefined ? nodeB.hatchAngle : -Math.PI / 2)) < 0.25);
              const isHorizontal = Math.abs(dx) >= Math.abs(dy) || Math.abs(dy) <= 50 || isWallA || isWallB;

              // Longitud natural (L0):
              // Para oscilador horizontal armónico: calibrar L0 al ~72% de la distancia de colocación
              // para generar una elongación inicial natural (Δx ≈ 28% de la longitud) y que oscile de inmediato al dar Play
              const restLength = isHorizontal
                ? Math.max(50, Math.round(dist * 0.72))
                : Math.max(50, Math.round(dist * 0.80));

              newConn = new Spring(nodeA, nodeB, {
                stiffness: this.engine.defaultStiffness,
                damping: this.engine.defaultDamping,
                restLength: restLength
              });

              // Sin bloqueos de eje automáticos: sólo el usuario los activa en la ventana del resorte

              this.engine.addConnector(newConn);
            } else if (this.activeTool === "rod") {
              newConn = new Rod(this.selectedNodeA, targetNode);
              this.engine.addConnector(newConn);
              this.engine.solveConstraints(false);
            } else if (this.activeTool === "damper") {
              newConn = new Damper(this.selectedNodeA, targetNode, { coefficient: 4.0 });
              if (!this.engine.addConnector(newConn)) newConn = null;
            } else if (this.activeTool === "spring2d") {
              // Centro = el nodo fijo (si lo hay); la masa oscila alrededor de él
              let center = this.selectedNodeA, mass = targetNode;
              if (!center.isStatic && mass.isStatic) [center, mass] = [mass, center];
              newConn = mass.isStatic ? null : new Spring2D(center, mass, { kx: 20, ky: 20 });
              if (newConn && !this.engine.addConnector(newConn)) newConn = null;
            }
            this.triggerSceneModified();
            this.selectedNodeA = null;
            // Seleccionar el nuevo conector (la herramienta sigue activa para conectar más)
            this.afterPlacement();
            if (newConn) this.selectEntity(newConn);
          } else if (targetNode === this.selectedNodeA) {
            // Clic en el mismo nodo: deseleccionar sin salir de la herramienta
            this.selectedNodeA = null;
          }
          // Si hace clic en el vacío, no cancelar bruscamente para permitir reintentar el clic
        }
        return;
      }

      // 4b. Herramienta unificada: CUERDA INELÁSTICA (conectar dos nodos)
      if (this.activeTool === "rope" || this.activeTool === "pulley_rope") {
        if (!targetNode) return;

        if (this.selectedRopeNodes.length === 0) {
          // Primer clic: nodo inicial de la cuerda (soporte, masa o riel)
          this.selectedRopeNodes.push(targetNode);
          this.selectedNodeA = targetNode;
        } else {
          const lastNode = this.selectedRopeNodes[this.selectedRopeNodes.length - 1];

          // Clic en el mismo nodo previo: deseleccionar
          if (targetNode === lastNode) {
            this.selectedRopeNodes = [];
            this.selectedNodeA = null;
            return;
          }

          // Poleas intermedias: la cuerda se enhebra por ellas (Shift+clic termina en la polea)
          if (targetNode.type === "pulley" && !e.shiftKey && !this.selectedRopeNodes.includes(targetNode)) {
            this.selectedRopeNodes.push(targetNode);
            return;
          }

          // Clic final: nodo extremo de la cuerda
          this.selectedRopeNodes.push(targetNode);
          const newConn = new Rope(this.selectedRopeNodes);
          this.engine.addConnector(newConn);
          this.engine.solveConstraints(false);
          this.triggerSceneModified();
          this.selectedRopeNodes = [];
          this.selectedNodeA = null;
          this.afterPlacement();
          this.selectEntity(newConn);
        }
        return;
      }

      // 5. Herramienta: ELIMINAR ELEMENTO
      if (this.activeTool === "delete") {
        if (lissajous) {
          this.removeLissajous(lissajous);
          this.hoveredNode = null;
          this.hoveredConnector = null;
          this.triggerSceneModified();
          this.updateCursor();
          return;
        }
        const instHit = !targetNode && !targetConnector && this.engine.findInstrumentAt ? this.engine.findInstrumentAt(pos) : null;
        if (instHit) {
          if (this.selectedEntity === instHit.inst) this.selectEntity(null);
          this.engine.removeInstrument(instHit.inst);
          this.hoveredInstrument = null;
          this.triggerSceneModified();
          this.updateCursor();
          return;
        }
        if (targetNode) {
          if (this.selectedEntity === targetNode) this.selectEntity(null);
          this.engine.removeNode(targetNode);
          this.hoveredNode = null;
          this.triggerSceneModified();
        } else if (targetConnector) {
          if (this.selectedEntity === targetConnector) this.selectEntity(null);
          this.engine.removeConnector(targetConnector);
          this.hoveredConnector = null;
          this.triggerSceneModified();
        }
        this.updateCursor();
        return;
      }
    };

    const onPointerMove = (e) => {
      // 1. Desplazamiento del lienzo digital (Pan) acotado a la hoja
      if (this.isPanning && this.renderer) {
        const screenPos = this.getScreenPos(e);
        const dx = screenPos.x - this.panStartScreen.x;
        const dy = screenPos.y - this.panStartScreen.y;
        this.renderer.camera.x = this.cameraStart.x + dx;
        this.renderer.camera.y = this.cameraStart.y + dy;
        this.renderer.clampCamera();
        this.updateCursor();
        return;
      }

      const pos = this.getPointerPos(e);
      this.currentMousePos.copy(pos);

      if (this.onCursorWorldMove) {
        this.onCursorWorldMove(pos);
      }

      const rf = this.engine ? this.engine.referenceFrame : null;

      // Arrastre del origen del sistema de referencia
      if (this.isDraggingOrigin && rf) {
        let targetX = pos.x;
        let targetY = pos.y;
        const snapRadius = 18;

        // Imantación vertical a Datum Ep=0
        if (Math.abs(targetY - rf.potentialZeroY) <= snapRadius) {
          targetY = rf.potentialZeroY;
        }

        // Imantación al punto más bajo del péndulo/sistema
        const lowestPt = rf.findLowestSystemPoint(this.selectedEntity);
        if (lowestPt) {
          if (Math.abs(targetX - lowestPt.x) <= snapRadius) targetX = lowestPt.x;
          if (Math.abs(targetY - lowestPt.y) <= snapRadius) targetY = lowestPt.y;
        }

        // Imantación a centro de hoja
        const sheet = (this.engine && this.engine.sheet) ? this.engine.sheet : { width: 1400, height: 900 };
        if (Math.abs(targetX - sheet.width / 2) <= snapRadius) targetX = sheet.width / 2;
        if (Math.abs(targetY - sheet.height / 2) <= snapRadius) targetY = sheet.height / 2;

        rf.setOrigin(targetX, targetY);
        if (this.onReferenceFrameChange) {
          this.onReferenceFrameChange(rf);
        }
        this.updateCursor();
        return;
      }

      // Arrastre del nivel cero de energía potencial (datum line)
      if (this.isDraggingDatum && rf) {
        let targetY = pos.y;
        const snapRadius = 18; // Radio de atracción magnética para ajuste exacto a cero

        let snapped = false;
        let snapLabel = null;

        // 1. Imantación fuerte al Origen cartesiano (Y = 0)
        if (Math.abs(targetY - rf.origin.y) <= snapRadius) {
          targetY = rf.origin.y;
          snapped = true;
          snapLabel = "Ep = 0 [ORIGEN (0.00 m)]";
        }

        // 2. Imantación fuerte al Punto Más Bajo del péndulo o sistema
        if (!snapped) {
          const lowestPt = rf.findLowestSystemPoint(this.selectedEntity);
          if (lowestPt && Math.abs(targetY - lowestPt.y) <= snapRadius) {
            targetY = lowestPt.y;
            snapped = true;
            snapLabel = "Ep = 0 [PUNTO MÁS BAJO]";
          }
        }

        // 3. Imantación al Suelo/Base
        if (!snapped) {
          const sheetH = (this.engine && this.engine.sheet) ? this.engine.sheet.height : 900;
          const pad = (this.engine && this.engine.sheet) ? this.engine.sheet.padding : 20;
          const floorY = sheetH - pad;
          if (Math.abs(targetY - floorY) <= snapRadius) {
            targetY = floorY;
            snapped = true;
            snapLabel = "Ep = 0 [SUELO]";
          }
        }

        // 4. Imantación a nodos de la escena (centro y base)
        if (!snapped && this.engine) {
          for (const node of this.engine.nodes) {
            if (Math.abs(targetY - node.position.y) <= 12) {
              targetY = node.position.y;
              snapped = true;
              snapLabel = `Ep = 0 [${node.type === "anchor" ? "SOPORTE" : "MASA"}]`;
              break;
            }
            const r = node.radius || 20;
            if (Math.abs(targetY - (node.position.y + r)) <= 12) {
              targetY = node.position.y + r;
              snapped = true;
              snapLabel = "Ep = 0 [BASE MASA]";
              break;
            }
          }
        }

        // 5. Imantación a la cuadrícula de alturas cada 0.10 m o 0.05 m
        if (!snapped) {
          const stepPx = 0.05 * rf.pixelsPerMeter;
          const dist = targetY - rf.origin.y;
          const nearest = Math.round(dist / stepPx);
          const gridY = rf.origin.y + nearest * stepPx;
          if (Math.abs(targetY - gridY) <= 6) {
            targetY = gridY;
            snapped = true;
          }
        }

        rf.isSnappedDatum = snapped;
        rf.snapLabel = snapLabel;
        rf.setPotentialZeroY(targetY);
        if (this.onReferenceFrameChange) {
          this.onReferenceFrameChange(rf);
        }
        this.updateCursor();
        return;
      }

      // Arrastre de instrumentos
      if (this.draggedInstrument) {
        const d = this.draggedInstrument;
        // Alineación al mover un instrumento entero o un extremo de la cinta métrica
        if (d.handle === "body") {
          if (!d.alignStart) d.alignStart = this.alignPointsOf(d.inst).map((p) => ({ x: p.x, y: p.y }));
          const moved = d.alignStart.map((p) => ({ x: p.x + pos.x - d.start.x, y: p.y + pos.y - d.start.y }));
          const a = this.computeAlignment(moved, [d.inst], e.altKey);
          pos.x += a.dx;
          pos.y += a.dy;
        } else if (d.handle === "p1" || d.handle === "p2") {
          const a = this.computeAlignment([pos], [d.inst], e.altKey);
          pos.x += a.dx;
          pos.y += a.dy;
        }
        const delta = Vector2D.sub(pos, d.start);
        if (d.inst.applyDrag) d.inst.applyDrag(d.handle, pos, delta, d.state, this.engine);
        if (this.onEntityPropertyChange) this.onEntityPropertyChange(d.inst);
        this.updateCursor();
        return;
      }

      // 2. Rotación interactiva del soporte mediante su manija en pantalla
      if (this.isRotatingAnchor && this.rotatingAnchor) {
        const center = this.rotatingAnchor.position;
        let angle = Math.atan2(pos.y - center.y, pos.x - center.x);

        // Ajuste magnético (snap) a ángulos estándar ortogonales y a 45°
        const snapAngles = [
          -Math.PI, -3 * Math.PI / 4, -Math.PI / 2, -Math.PI / 4,
          0, Math.PI / 4, Math.PI / 2, 3 * Math.PI / 4, Math.PI
        ];
        for (const snap of snapAngles) {
          const diff = Math.abs(angle - snap);
          const diffWrap = Math.abs(diff - 2 * Math.PI);
          if (diff < 0.12 || diffWrap < 0.12) {
            angle = snap;
            break;
          }
        }

        this.rotatingAnchor.hatchAngle = angle;
        if (this.onEntityPropertyChange) {
          this.onEntityPropertyChange(this.rotatingAnchor);
        }
        this.triggerSceneModified();
        this.updateCursor();
        return;
      }

      // 3. Arrastre de cuerpo físico o soporte delimitado a la hoja finita
      if (this.draggedNode) {
        const now = performance.now();
        this.pointerHistory = this.pointerHistory || [];
        this.pointerHistory.push({ pos: pos.clone(), time: now });
        if (this.pointerHistory.length > 5) this.pointerHistory.shift();

        const targetPos = Vector2D.add(pos, this.draggedNode.dragOffset);
        // Guías de alineación con los demás objetos (riel: se alinea su centro; masas y soportes: su posición)
        if (this.draggedNode.type !== "slider") {
          // Se excluyen los cuerpos libres unidos al arrastrado (se mueven con él)
          const linked = [this.draggedNode];
          for (const c of this.engine.connectors) {
            const other = c.nodeA === this.draggedNode ? c.nodeB : c.nodeB === this.draggedNode ? c.nodeA : null;
            if (other && !other.isStatic) linked.push(other);
          }
          const a = this.computeAlignment([targetPos], linked, e.altKey);
          targetPos.x += a.dx;
          targetPos.y += a.dy;
        }
        if (this.engine.sheet) {
          const r = this.draggedNode.radius || 20;
          const pad = this.engine.sheet.padding;
          targetPos.x = this.engine.clampX(targetPos.x, r);
          targetPos.y = this.engine.clampY(targetPos.y, r);
        }

        // Manejo específico para el Riel con Plataforma Deslizante
        if (this.draggedNode.type === "slider") {
          if (this.draggedNode.dragTarget === "rail") {
            const newCenter = Vector2D.add(pos, this.draggedNode.dragOffset);
            const a = this.computeAlignment([newCenter], [this.draggedNode], e.altKey);
            newCenter.x += a.dx;
            newCenter.y += a.dy;
            if (this.engine.sheet) {
              const pad = this.engine.sheet.padding + 40;
              newCenter.x = this.engine.clampX(newCenter.x, 40);
              newCenter.y = this.engine.clampY(newCenter.y, 40);
            }
            this.draggedNode.railCenter.copy(newCenter);
            this.draggedNode.updatePositionFromS();
            this.draggedNode.velocity.set(0, 0);
            this.draggedNode.sVel = 0;
          } else {
            const dir = this.draggedNode.getDir();
            const rel = Vector2D.sub(Vector2D.add(pos, this.draggedNode.dragOffset), this.draggedNode.railCenter);
            const rawS = rel.x * dir.x + rel.y * dir.y;
            const maxS = this.draggedNode.sMax !== undefined ? this.draggedNode.sMax : Math.max(10, (this.draggedNode.railLength - (this.draggedNode.carriageLength || 46)) / 2);
            const safeRawS = isNaN(rawS) ? 0 : rawS;
            this.draggedNode.s = Math.max(-maxS, Math.min(maxS, safeRawS));
            this.draggedNode.updatePositionFromS();
            this.draggedNode.velocity.set(0, 0);
            this.draggedNode.sVel = 0;
          }
          this.engine.solveConstraints(false);
          if (this.onEntityPropertyChange) {
            this.onEntityPropertyChange(this.draggedNode);
          }
          this.updateCursor();
          return;
        }

        // Restringir arrastre si la masa está conectada a un resorte con guía de eje (lockX / lockY)
        if (!this.draggedNode.isStatic) {
          for (const conn of this.engine.connectors) {
            if (conn.type === "spring" && (conn.nodeA === this.draggedNode || conn.nodeB === this.draggedNode)) {
              if (conn.lockX) {
                const lx = (conn.lockedXVal != null) ? conn.lockedXVal : (conn.nodeA.isStatic ? conn.nodeA.position.x : (conn.nodeB.isStatic ? conn.nodeB.position.x : conn.nodeA.position.x));
                targetPos.x = lx;
              }
              if (conn.lockY) {
                const ly = (conn.lockedYVal != null) ? conn.lockedYVal : (conn.nodeA.isStatic ? conn.nodeA.position.y : (conn.nodeB.isStatic ? conn.nodeB.position.y : conn.nodeA.position.y));
                targetPos.y = ly;
              }
            }
          }
        }

        this.draggedNode.position.copy(targetPos);
        this.draggedNode.velocity.set(0, 0);

        // Resolver restricciones de varillas y cuerdas de inmediato para mantener rigidez geométrica
        this.engine.solveConstraints(false);
        if (this.onEntityPropertyChange) {
          this.onEntityPropertyChange(this.draggedNode);
        }
      } else {
        // Con una herramienta de colocación activa se muestran las guías antes de hacer clic
        if (this.isPlacementTool() && !this.engine.findNodeAt(pos)) {
          const a = this.computeAlignment([pos], [], e.altKey);
          this.currentMousePos.set(pos.x + a.dx, pos.y + a.dy);
        } else {
          this.alignGuides = [];
        }
        // Detección de hover en espacio del mundo
        const lisHover = this.activeTool === "select" || this.activeTool === "delete" ? this.lissajousAt(pos) : null;
        this.hoveredNode = lisHover ? null : this.engine.findNodeAt(pos);
        this.hoveredConnector = lisHover || (!this.hoveredNode ? this.engine.findConnectorAt(pos) : null);
        const instHover = !this.hoveredNode && !this.hoveredConnector && this.engine.findInstrumentAt ? this.engine.findInstrumentAt(pos) : null;
        this.hoveredInstrument = instHover ? instHover.inst : null;
        if (rf) {
          rf.isHoveredOrigin = rf.showAxes && rf.containsOriginPoint(pos);
          rf.isHoveredDatum = rf.showPotentialZero && rf.containsDatumLine(pos);
        }
      }

      this.updateCursor();
    };

    const onPointerUp = () => {
      if (!this.isPlacementTool()) this.alignGuides = [];
      if (this.isPanning) {
        this.isPanning = false;
        this.updateCursor();
      }

      if (this.draggedInstrument) {
        const inst = this.draggedInstrument.inst;
        inst.isDragging = false;
        if (inst.endDrag) {
          inst.endDrag(this.draggedInstrument.handle, this.draggedInstrument.state);
          if (this.onEntityPropertyChange) this.onEntityPropertyChange(inst);
        }
        if (inst.type === "ruler" && inst.p1.dist(inst.p2) < 10) {
          inst.p2.set(inst.p1.x + 150, inst.p1.y);
        }
        this.draggedInstrument = null;
        this.triggerSceneModified();
        this.updateCursor();
      }

      if (this.isDraggingOrigin) {
        this.isDraggingOrigin = false;
        if (this.onReferenceFrameChange) {
          this.onReferenceFrameChange(this.engine.referenceFrame);
        }
        this.triggerSceneModified();
        this.updateCursor();
      }

      if (this.isDraggingDatum) {
        this.isDraggingDatum = false;
        const rf = this.engine ? this.engine.referenceFrame : null;
        if (rf) {
          rf.isSnappedDatum = false;
          rf.snapLabel = null;
        }
        if (this.onReferenceFrameChange) {
          this.onReferenceFrameChange(rf);
        }
        this.triggerSceneModified();
        this.updateCursor();
      }

      if (this.isRotatingAnchor) {
        this.isRotatingAnchor = false;
        this.rotatingAnchor = null;
        this.triggerSceneModified();
        this.updateCursor();
      }

      const wasDragging = !!this.draggedNode;
      const wasStatic = wasDragging && this.draggedNode.isStatic;

      if (this.draggedNode) {
        this.draggedNode.isDragging = false;
        const now = performance.now();

        // Calcular velocidad de lanzamiento real basada en la ventana de tiempo reciente
        let throwVel = new Vector2D(0, 0);
        if (!this.engine.isPaused && this.pointerHistory && this.pointerHistory.length >= 2) {
          const last = this.pointerHistory[this.pointerHistory.length - 1];
          const first = this.pointerHistory[0];
          const dt = (last.time - first.time) / 1000;

          // Si el usuario sostuvo el cursor quieto antes de soltar (>70ms), velocidad = 0
          if (now - last.time < 70 && dt > 0.01) {
            throwVel = Vector2D.sub(last.pos, first.pos).div(dt);
            // Limitar velocidad de lanzamiento a un valor físicamente razonable
            const maxThrow = 800; // px/s (~8 m/s)
            if (throwVel.mag() > maxThrow) {
              throwVel.normalize().mult(maxThrow);
            }
          }
        }
        this.pointerHistory = [];

        if (!this.draggedNode.isStatic) {
          if (this.draggedNode.type === "slider") {
            if (this.draggedNode.dragTarget === "rail") {
              this.draggedNode.velocity.set(0, 0);
              this.draggedNode.sVel = 0;
            } else {
              const dir = this.draggedNode.getDir();
              const vProj = throwVel.x * dir.x + throwVel.y * dir.y;
              this.draggedNode.sVel = vProj;
              this.draggedNode.velocity.set(dir.x * vProj, dir.y * vProj);
            }
          } else {
            for (const conn of this.engine.connectors) {
              if (conn.type === "spring" && (conn.nodeA === this.draggedNode || conn.nodeB === this.draggedNode)) {
                if (conn.lockX) throwVel.x = 0;
                if (conn.lockY) throwVel.y = 0;
              }
            }
            this.draggedNode.velocity.copy(throwVel);
          }
        }

        this.draggedNode = null;
        this.updateCursor();
      }

      // Seguridad: asegurar que todos los nodos queden libres al soltar el puntero
      for (const node of this.engine.nodes) {
        node.isDragging = false;
      }

      // Resolver restricciones con todos los nodos libres para asentar la geometría final exacta
      if (wasDragging) {
        this.engine.solveConstraints(false);
        if (this.engine.isPaused || wasStatic) {
          this.triggerSceneModified();
        }
      }
    };

    // Zoom con rueda del ratón centrado exactamente en el cursor
    const onWheel = (e) => {
      e.preventDefault();
      if (!this.renderer) return;

      // Rueda sobre una perilla (p. ej. el selector del capacímetro): la gira en lugar de hacer zoom
      if (this.engine.findInstrumentAt) {
        const hit = this.engine.findInstrumentAt(this.getPointerPos(e));
        if (hit && hit.inst.turnKnob && (hit.handle === "dial" || hit.handle.startsWith("range:"))) {
          hit.inst.turnKnob(e.deltaY < 0 ? 1 : -1);
          this.selectEntity(hit.inst);
          if (this.onEntityPropertyChange) this.onEntityPropertyChange(hit.inst);
          return;
        }
      }

      const rect = c.getBoundingClientRect();
      const screenX = e.clientX - rect.left;
      const screenY = e.clientY - rect.top;

      const zoomFactor = e.deltaY < 0 ? 1.12 : 0.89;
      this.renderer.zoomAt(screenX, screenY, zoomFactor);

      if (this.onZoomChange) {
        this.onZoomChange(this.renderer.camera.zoom);
      }
    };

    // Atajos de teclado: Escape cancela selección / herramientas; Supr borra objeto seleccionado
    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        this.selectEntity(null);
        this.selectedNodeA = null;
        this.selectedPulleyNode = null;
        this.selectedRopeNodes = [];
        this.setTool("select");
      } else if (e.key === "Delete") {
        const tag = document.activeElement ? document.activeElement.tagName : "";
        if (this.selectedEntity && tag !== "INPUT" && tag !== "SELECT" && tag !== "TEXTAREA") {
          const ent = this.selectedEntity;
          this.selectEntity(null);
          if (this.engine.nodes.includes(ent)) {
            this.engine.removeNode(ent);
          } else if (this.engine.instruments.includes(ent)) {
            this.engine.removeInstrument(ent);
          } else {
            this.engine.removeConnector(ent);
          }
          this.triggerSceneModified();
        }
      }
    });

    const onDblClick = (e) => {
      const pos = this.getPointerPos(e);
      const rf = this.engine ? this.engine.referenceFrame : null;

      // 1. Doble clic en la línea o rótulo de nivel cero (Ep = 0): Ajuste directo a cero absoluto
      if (rf && rf.showPotentialZero && rf.containsDatumLine(pos)) {
        const lowestPt = rf.findLowestSystemPoint(this.selectedEntity);
        const isAtLowest = lowestPt && Math.abs(rf.potentialZeroY - lowestPt.y) < 2.0;
        if (!isAtLowest && lowestPt) {
          rf.alignPotentialZeroWithLowestPoint(this.selectedEntity);
        } else {
          rf.alignPotentialZeroWithOrigin();
        }
        if (this.onReferenceFrameChange) this.onReferenceFrameChange(rf);
        this.triggerSceneModified();
        return;
      }

      // 2. Doble clic en el origen (0, 0): Centrado o ajuste al punto más bajo
      if (rf && rf.showAxes && rf.containsOriginPoint(pos)) {
        const lowestPt = rf.findLowestSystemPoint(this.selectedEntity);
        const isAtLowest = lowestPt && Math.abs(rf.origin.y - lowestPt.y) < 2.0 && Math.abs(rf.origin.x - lowestPt.x) < 2.0;
        if (!isAtLowest && lowestPt) {
          rf.alignOriginWithLowestPoint(this.selectedEntity);
        } else {
          const sheet = (this.engine && this.engine.sheet) ? this.engine.sheet : { width: 1400, height: 900 };
          rf.setOrigin(sheet.width / 2, sheet.height / 2);
        }
        if (this.onReferenceFrameChange) this.onReferenceFrameChange(rf);
        this.triggerSceneModified();
        return;
      }

      const lissajous = this.lissajousAt(pos);
      const targetNode = lissajous ? null : this.engine.findNodeAt(pos);
      const targetConnector = lissajous || (!targetNode ? this.engine.findConnectorAt(pos) : null);
      let instHit = !targetNode && !targetConnector && this.engine.findInstrumentAt ? this.engine.findInstrumentAt(pos) : null;
      // Objetos superpuestos (p. ej. placas E y región B del selector de velocidades): cada doble clic
      // en el mismo lugar pasa al siguiente
      if (instHit && this.engine.findInstrumentsAt) {
        const all = this.engine.findInstrumentsAt(pos);
        const cur = all.findIndex((h) => h.inst === this._selBeforeGesture);
        if (all.length > 1 && cur >= 0) instHit = all[(cur + 1) % all.length];
      }
      const target = targetNode || targetConnector || (instHit ? instHit.inst : null);

      if (target) {
        this.selectEntity(target);
        if (this.onEntityDoubleClicked) {
          this.onEntityDoubleClicked(target, e);
        }
      }
    };

    // ---- Pantallas táctiles: dos dedos = pellizco para zoom + arrastre para desplazar la vista ----
    // Con un solo dedo se usan las herramientas normales; al apoyar el segundo se cancela la acción en curso.
    const touches = new Map();
    let pinch = null;
    let touchLocked = false; // tras un pellizco, ignora el dedo restante hasta levantar todos
    const pinchState = () => {
      const pts = [...touches.values()];
      const rect = c.getBoundingClientRect();
      return {
        cx: (pts[0].x + pts[1].x) / 2 - rect.left,
        cy: (pts[0].y + pts[1].y) / 2 - rect.top,
        d: Math.max(1, Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y))
      };
    };
    // ---- Doble toque y pulsación larga (pantallas táctiles, sobre todo iOS, que no emite dblclick) ----
    let tapStart = null;   // { x, y, t } del dedo actual
    let lastTap = null;    // último toque corto completado
    let pressTimer = null; // pulsación larga
    let lastSynth = 0;     // para no duplicar con el dblclick nativo (Android sí lo emite)
    const isTouchLike = (e) => e.pointerType === "touch" || e.pointerType === "pen";
    const openProps = (x, y) => {
      lastSynth = performance.now();
      onDblClick({ clientX: x, clientY: y, synthetic: true, preventDefault() {}, stopPropagation() {} });
    };
    const cancelPress = () => { if (pressTimer) { clearTimeout(pressTimer); pressTimer = null; } };

    // Sólo un gesto que empezó en el lienzo lo sigue fuera de él: mover ventanas o burbujas
    // por encima de la hoja no debe mostrar guías de alineación ni resaltar objetos
    let canvasGesture = false;
    let foreignGesture = false; // arrastre que empezó fuera del lienzo (ventana, burbuja, barra)
    window.addEventListener("pointerdown", (e) => { if (e.target !== c) foreignGesture = true; }, true);
    const endForeign = () => { foreignGesture = false; };
    window.addEventListener("pointerup", endForeign, true);
    window.addEventListener("pointercancel", endForeign, true);
    const touchDown = (e) => {
      canvasGesture = true;
      if (isTouchLike(e)) {
        tapStart = { x: e.clientX, y: e.clientY, t: performance.now() };
        cancelPress();
        // Mantener pulsado (≈ 0.55 s) sin mover el dedo sobre un objeto: abre sus propiedades
        pressTimer = setTimeout(() => {
          pressTimer = null;
          if (!tapStart || touches.size > 1) return;
          const pos = this.getPointerPos({ clientX: tapStart.x, clientY: tapStart.y });
          const onObject = this.engine.findNodeAt(pos) || this.engine.findConnectorAt(pos) || (this.engine.findInstrumentAt && this.engine.findInstrumentAt(pos));
          if (!onObject) return;
          onPointerUp(e); // suelta el arrastre que empezó el dedo
          lastTap = null;
          tapStart = null;
          openProps(e.clientX, e.clientY);
          if (navigator.vibrate) navigator.vibrate(12);
        }, 550);
      }
      if (e.pointerType === "touch") {
        touches.set(e.pointerId, { x: e.clientX, y: e.clientY });
        if (touches.size === 2) {
          cancelPress();
          tapStart = null;
          onPointerUp(e); // termina el arrastre que empezó el primer dedo
          pinch = pinchState();
          touchLocked = true;
          return;
        }
        if (touches.size > 2 || touchLocked) return;
      }
      onPointerDown(e);
    };
    const touchMove = (e) => {
      if (!canvasGesture && (foreignGesture || e.target !== c)) {
        if (this.alignGuides.length || this.hoveredNode || this.hoveredConnector) {
          this.alignGuides = [];
          this.hoveredNode = null;
          this.hoveredConnector = null;
          this.hoveredInstrument = null;
        }
        return;
      }
      if (tapStart && isTouchLike(e) && Math.hypot(e.clientX - tapStart.x, e.clientY - tapStart.y) > 10) {
        cancelPress();
        tapStart = null; // es un arrastre, no un toque
      }
      if (e.pointerType === "touch" && touches.has(e.pointerId)) {
        touches.set(e.pointerId, { x: e.clientX, y: e.clientY });
        if (pinch && touches.size >= 2 && this.renderer) {
          const now = pinchState();
          const cam = this.renderer.camera;
          cam.x += now.cx - pinch.cx;
          cam.y += now.cy - pinch.cy;
          this.renderer.zoomAt(now.cx, now.cy, now.d / pinch.d);
          pinch = now;
          if (this.onZoomChange) this.onZoomChange(cam.zoom);
          return;
        }
        if (touchLocked) return;
      }
      onPointerMove(e);
    };
    const touchUp = (e) => {
      const fromCanvas = canvasGesture || e.target === c;
      canvasGesture = false;
      cancelPress();
      if (!fromCanvas) return;
      if (isTouchLike(e) && tapStart && e.type === "pointerup") {
        const now = performance.now();
        const quick = now - tapStart.t < 350;
        if (quick && lastTap && now - lastTap.t < 380 && Math.hypot(e.clientX - lastTap.x, e.clientY - lastTap.y) < 30) {
          // Doble toque: se completa el gesto normal y se abren las propiedades del objeto
          lastTap = null;
          tapStart = null;
          if (e.pointerType === "touch") touches.delete(e.pointerId);
          onPointerUp(e);
          openProps(e.clientX, e.clientY);
          return;
        }
        lastTap = quick ? { x: e.clientX, y: e.clientY, t: now } : null;
        tapStart = null;
      }
      if (e.pointerType === "touch") {
        touches.delete(e.pointerId);
        if (touches.size < 2) pinch = null;
        if (touchLocked) {
          if (touches.size === 0) touchLocked = false;
          return;
        }
      }
      onPointerUp(e);
    };

    c.addEventListener("pointerdown", touchDown);
    // dblclick nativo (ratón, Android): se ignora si el doble toque ya lo atendió
    c.addEventListener("dblclick", (e) => {
      if (performance.now() - lastSynth < 600) return;
      onDblClick(e);
    });
    window.addEventListener("pointermove", touchMove);
    window.addEventListener("pointerup", touchUp);
    window.addEventListener("pointercancel", touchUp);
    c.addEventListener("wheel", onWheel, { passive: false });
    c.addEventListener("contextmenu", (e) => e.preventDefault());
  }
}
