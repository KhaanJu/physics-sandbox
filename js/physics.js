/**
 * ============================================================================
 * physics.js — Motor de física, fuerzas y resolución de restricciones
 * ============================================================================
 */

import { Vector2D } from "./vector.js";
import { ReferenceFrame } from "./reference_frame.js";
import { applyLabForces, computeLabPotentials, resolveLabCollisions, applyMagneticRotation } from "./lab_physics.js";

export class PhysicsEngine {
  constructor() {
    this.nodes = [];        // Body | Anchor
    this.connectors = [];   // Spring | Rod

    // Hoja de trabajo: finita (1400×900 con bordes y suelo) o infinita (sin ningún borde ni suelo).
    this.sheet = { width: 1400, height: 900, padding: 20, infinite: false };
    this.bounds = { width: this.sheet.width, height: this.sheet.height, padding: this.sheet.padding };

    // Sistema de Referencia Global (Ejes, Escala SI, Nivel Datum Ep=0)
    this.pixelsPerMeter = 100;     // 100 px = 1 metro (escala de laboratorio)
    this.referenceFrame = new ReferenceFrame(this, { pixelsPerMeter: this.pixelsPerMeter });

    // Parámetros físicos globales (Escala calibrada: 100 px = 1.0 m)
    this.gravityVal = 9.81;        // m/s²
    this.targetGravityVal = this.gravityVal;
    this.gravity = new Vector2D(0, this.gravityVal * this.pixelsPerMeter);

    this.defaultStiffness = 35.0;  // N/m (rango ideal 5..150 N/m)
    this.defaultDamping = 0.0;     // N·s/m (0.0 por defecto: sistema armónico ideal conservativo)
    this.defaultMass = 2.0;        // kg (rango ideal 0.2..10.0 kg)

    // Precisión y estabilidad numérica
    this.subSteps = 16;
    this.rodConstraintIterations = 10;
    this.velocityIterations = 6;
    this.isPaused = false;

    // Control temporal, repetibilidad y retroceso (Rewind)
    this.timeScale = 1.0;
    this.snapshot = null;
    this.simulationTime = 0;
    this.history = [];
    this.historyIndex = -1;
    this.maxHistoryFrames = 1800; // 30s a 60 fps

    // Hoja de trabajo: finita (1400×900 con bordes y suelo) o infinita (sin ningún borde ni suelo).
    this.sheet = { width: 1400, height: 900, padding: 20, infinite: false };
    this.bounds = { width: this.sheet.width, height: this.sheet.height, padding: this.sheet.padding };
    this.restitution = 0.6;        // Coeficiente de restitución e (choques entre masas y con los bordes)
    this.friction = 0.96;
    this.floorFriction = 0.2;      // Coeficiente de rozamiento cinético con el suelo μ_k
    this.collisionsEnabled = true; // Choques entre masas

    // Instrumentos y dispositivos (fotopuertas, cintas métricas, lanzadores, tanques de fluido)
    this.instruments = [];

    // Balance energético: energía disipada por fuerzas no conservativas (J)
    this.dissipatedEnergy = 0;
    this._dissPower = 0;
    // Trabajo realizado por campos externos (placas cargadas): W_ext = ∫ F·v dt
    this.externalWork = 0;
    this._extPower = 0;
    this._subDt = (1 / 60) / this.subSteps;

    // Rastro de trayectorias de los cuerpos (posición y tiempo)
    this.trails = new Map();
    this.maxTrailPoints = 900;
  }

  addInstrument(inst) {
    this.instruments.push(inst);
    return inst;
  }

  removeInstrument(inst) {
    const idx = this.instruments.indexOf(inst);
    if (idx !== -1) this.instruments.splice(idx, 1);
  }

  /**
   * Instrumento bajo el puntero. Las tolerancias de clic se multiplican por hitScale (≥ 1), que la
   * interfaz ajusta al zoom y al tipo de puntero: al alejar la vista o con el dedo, el área útil en
   * pantalla no se encoge.
   */
  /** Todos los instrumentos bajo el puntero (el de encima primero) */
  findInstrumentsAt(point) {
    const k = this.hitScale || 1;
    const out = [];
    for (let i = this.instruments.length - 1; i >= 0; i--) {
      const inst = this.instruments[i];
      if (inst.hidden) continue;
      const handle = inst.hitTest ? inst.hitTest(point, k) : null;
      if (handle) out.push({ inst, handle });
    }
    return out;
  }

  findInstrumentAt(point) {
    const k = this.hitScale || 1;
    for (let i = this.instruments.length - 1; i >= 0; i--) {
      const inst = this.instruments[i];
      if (inst.hidden) continue;
      const handle = inst.hitTest ? inst.hitTest(point, k) : null;
      if (handle) return { inst, handle };
    }
    return null;
  }

  /** Condiciones iniciales: velocidad v₀ con ángulo θ₀ para las masas que la definen */
  applyInitialVelocities() {
    const ppm = this.pixelsPerMeter;
    for (const node of this.nodes) {
      if (node.type === "body" && node.v0Speed > 0) {
        const a = (node.v0Angle || 0) * Math.PI / 180;
        node.velocity.set(Math.cos(a) * node.v0Speed * ppm, -Math.sin(a) * node.v0Speed * ppm);
      }
    }
  }

  setTimeScale(scale) {
    if (isNaN(scale) || scale <= 0) return;
    this.timeScale = Math.max(0.05, Math.min(2.0, scale));
  }

  setGravity(val, isPaused = this.isPaused) {
    const g = Math.max(0, val);
    if (isPaused) {
      this.gravityVal = this.targetGravityVal = g;
      this.gravity.set(0, this.gravityVal * this.pixelsPerMeter);
    } else {
      this.targetGravityVal = g;
    }
  }

  setPixelsPerMeter(ppm) {
    if (isNaN(ppm) || ppm <= 0) return;
    this.pixelsPerMeter = ppm;
    if (this.referenceFrame) {
      this.referenceFrame.setPixelsPerMeter(ppm);
    }
    this.gravity.set(0, this.gravityVal * this.pixelsPerMeter);
  }

  setBodyMass(m, isPaused = this.isPaused) {
    this.defaultMass = Math.max(0.1, m);
    for (const node of this.nodes) {
      if (!node.isStatic && node.setMass) {
        node.setMass(this.defaultMass, isPaused);
      }
    }
  }

  setStiffness(k, isPaused = this.isPaused) {
    this.defaultStiffness = Math.max(1, k);
    // Actualizar resortes existentes que no tengan override manual
    for (const conn of this.connectors) {
      if (conn.type === "spring" && conn.setStiffness) {
        conn.setStiffness(this.defaultStiffness, isPaused);
      } else if (conn.type === "spring") {
        conn.stiffness = this.defaultStiffness;
      }
    }
  }

  setDamping(c) {
    this.defaultDamping = Math.max(0, c);
    for (const conn of this.connectors) {
      if (conn.type === "spring") {
        conn.damping = 0; // El amortiguamiento se aplica unificadamente sobre los cuerpos en movimiento
      }
    }
  }

  /**
   * Detecta dinámicamente qué parámetros físicos tienen efecto en el lienzo actual
   */
  getDetectableParameters() {
    const hasMasses = this.nodes.some((n) => !n.isStatic);
    const hasSprings = this.connectors.some((c) => c.type === "spring");
    const hasRods = this.connectors.some((c) => c.type === "rod");
    const hasRopes = this.connectors.some((c) => c.type === "rope" || c.type === "pulley_rope");
    const hasAnchors = this.nodes.some((n) => n.isStatic);
    const hasPulleys = this.nodes.some((n) => n.type === "pulley");

    const hasBodies = this.nodes.some((n) => n.type === "body");
    const canVaryGravity = hasMasses;
    const canVaryDamping = hasMasses || hasSprings || hasRopes || hasRods;
    const canVaryCollisions = hasBodies;

    const activeParamCount =
      (canVaryGravity ? 1 : 0) +
      (canVaryDamping ? 1 : 0) +
      (canVaryCollisions ? 3 : 0);

    return {
      hasMasses,
      hasSprings,
      hasRods,
      hasRopes,
      hasAnchors,
      hasPulleys,
      canVaryGravity,
      canVaryDamping,
      canVaryCollisions,
      activeParamCount
    };
  }

  addNode(node) {
    if (!node.isStatic && this.defaultMass !== 2.0 && node.mass === 2.0) {
      node.setMass(this.defaultMass);
    }
    this.nodes.push(node);
    return node;
  }

  removeNode(node) {
    const idx = this.nodes.indexOf(node);
    if (idx !== -1) {
      this.nodes.splice(idx, 1);
    }
    // Remover automáticamente todos los conectores vinculados al nodo (incluyendo poleas en cuerdas de polea)
    this.connectors = this.connectors.filter((c) => {
      if (c.nodes && c.nodes.includes(node)) return false;
      if (c.pulleyNodes && c.pulleyNodes.includes(node)) return false;
      return c.nodeA !== node && c.nodeB !== node && c.pulleyNode !== node;
    });
    this.trails.delete(node);
  }

  addConnector(connector) {
    // Evitar duplicados entre los mismos nodos
    const exists = this.connectors.some((c) => {
      if (c === connector) return true;
      if (c.nodes && connector.nodes) {
        if (c.nodes.length !== connector.nodes.length) return false;
        const same = c.nodes.every((n, i) => n === connector.nodes[i]);
        const rev = c.nodes.every((n, i) => n === connector.nodes[connector.nodes.length - 1 - i]);
        return same || rev;
      }
      if (connector.type === "pulley_rope" || c.type === "pulley_rope") {
        if (c.type !== connector.type) return false;
        return (
          c.pulleyNode === connector.pulleyNode &&
          ((c.nodeA === connector.nodeA && c.nodeB === connector.nodeB) ||
            (c.nodeA === connector.nodeB && c.nodeB === connector.nodeA))
        );
      }
      if (c.type !== connector.type) return false;
      return (
        (c.nodeA === connector.nodeA && c.nodeB === connector.nodeB) ||
        (c.nodeA === connector.nodeB && c.nodeB === connector.nodeA)
      );
    });
    if (!exists && connector.nodeA !== connector.nodeB) {
      if (connector.type === "spring") {
        connector.damping = 0; // El amortiguamiento se aplica de forma unificada a todos los cuerpos móviles
      }
      this.connectors.push(connector);
      return connector;
    }
    return null;
  }

  removeConnector(connector) {
    const idx = this.connectors.indexOf(connector);
    if (idx !== -1) {
      this.connectors.splice(idx, 1);
    }
  }

  clear() {
    this.nodes = [];
    this.connectors = [];
    this.instruments = [];
    this.trails = new Map();
    this.lostNodes = new Map();
    this.snapshot = null;
    this.clearHistory();
  }

  /**
   * Guarda el estado inicial del montaje para repetibilidad experimental
   */
  saveSnapshot() {
    this.applyInitialVelocities();
    for (const n of this.nodes) n.aMeasValid = false;
    this.snapshot = {
      instStates: this.instruments.filter((i) => i.saveState).map((i) => ({ inst: i, state: i.saveState() })),
      nodes: this.nodes.map((node) => ({
        node,
        x: node.position.x,
        y: node.position.y,
        vx: node.velocity.x,
        vy: node.velocity.y,
        mass: node.mass,
        radius: node.radius,
        railCenter: node.railCenter ? { x: node.railCenter.x, y: node.railCenter.y } : null,
        railLength: node.railLength,
        railAngle: node.railAngle,
        railFriction: node.railFriction,
        restitution: node.restitution,
        s: node.s,
        sVel: node.sVel,
        isMotorized: !!node.isMotorized,
        motorSpeed: node.motorSpeed,
        motorAmplitude: node.motorAmplitude,
        motorEnabled: node.motorEnabled,
        motorPhase: node.motorPhase,
        railY: node.railY !== undefined ? node.railY : null,
        hatchWidth: node.hatchWidth,
        hatchAngle: node.hatchAngle !== undefined ? node.hatchAngle : null,
        isStatic: !!node.isStatic,
        pinned: !!node.pinned,
        mountAngle: node.mountAngle !== undefined ? node.mountAngle : null,
        charge: node.charge
      })),
      connectors: this.connectors.map((c) => ({
        connector: c,
        stiffness: c.stiffness,
        kx: c.kx,
        ky: c.ky,
        frame: c.frame,
        fnX: c.fnX,
        fnY: c.fnY,
        restLength: c.restLength !== undefined ? c.restLength : 0,
        length: c.length !== undefined ? c.length : 0,
        lockX: !!c.lockX,
        lockY: !!c.lockY,
        lockedXVal: c.lockedXVal,
        lockedYVal: c.lockedYVal
      })),
      referenceFrame: this.referenceFrame ? {
        originX: this.referenceFrame.origin.x,
        originY: this.referenceFrame.origin.y,
        pixelsPerMeter: this.referenceFrame.pixelsPerMeter,
        potentialZeroY: this.referenceFrame.potentialZeroY,
        showAxes: this.referenceFrame.showAxes,
        showGrid: this.referenceFrame.showGrid,
        showPotentialZero: this.referenceFrame.showPotentialZero
      } : null
    };
    this.clearHistory();
    this.recordHistoryState();
  }

  /**
   * Restablece el montaje a sus posiciones y configuraciones iniciales con velocidad cero
   */
  restoreSnapshot() {
    if (!this.snapshot || !this.snapshot.nodes) {
      this.saveSnapshot();
      return false;
    }
    this.reviveLost(this.snapshot.nodes.map((it) => it.node));
    for (const item of this.snapshot.nodes) {
      if (item.node.setPinned && item.pinned !== undefined && item.node.pinned !== item.pinned) item.node.setPinned(item.pinned);
    }

    for (const item of this.snapshot.nodes) {
      if (this.nodes.includes(item.node)) {
        item.node.position.set(item.x, item.y);
        item.node.velocity.set(0, 0);
        item.node.force.set(0, 0);
        item.node.isDragging = false;
        if (item.node.type === "slider") {
          if (item.railCenter && item.node.railCenter) {
            item.node.railCenter.set(item.railCenter.x, item.railCenter.y);
          }
          if (item.railLength !== undefined && item.node.setRailLength) item.node.setRailLength(item.railLength);
          if (item.railAngle !== undefined && item.node.setRailAngle) item.node.setRailAngle(item.railAngle);
          if (item.railFriction !== undefined) item.node.railFriction = item.railFriction;
          if (item.restitution !== undefined) item.node.restitution = item.restitution;
          if (item.isMotorized !== undefined) item.node.isMotorized = item.isMotorized;
          if (item.motorSpeed !== undefined) item.node.motorSpeed = item.motorSpeed;
          if (item.motorAmplitude !== undefined) item.node.motorAmplitude = item.motorAmplitude;
          if (item.motorEnabled !== undefined) item.node.motorEnabled = item.motorEnabled;
          if (item.motorPhase !== undefined) item.node.motorPhase = item.motorPhase;
          item.node.s = item.s !== undefined ? item.s : 0;
          item.node.sVel = 0;
          if (item.node.updatePositionFromS) item.node.updatePositionFromS();
          item.node.velocity.set(0, 0);
        }
        if (item.charge !== undefined && item.node.charge !== undefined) {
          item.node.charge = item.charge;
        }
        if (item.node.type === "pulley") {
          item.node.setStatic(item.isStatic);
          if (item.mass !== undefined && !item.isStatic) item.node.setMass(item.mass);
          if (item.radius !== undefined) item.node.radius = item.radius;
          if (item.mountAngle !== null && item.node.mountAngle !== undefined) {
            item.node.mountAngle = item.mountAngle;
          }
        }
        if (item.mass !== undefined && !item.node.isStatic && item.node.type !== "pulley") {
          item.node.setMass(item.mass);
        }
        if (item.radius !== undefined && item.node.radius !== undefined && item.node.type !== "pulley") {
          item.node.radius = item.radius;
        }
        if (item.hatchWidth !== undefined && item.node.hatchWidth !== undefined) {
          item.node.hatchWidth = item.hatchWidth;
        }
        if (item.hatchAngle !== null && item.node.hatchAngle !== undefined) {
          item.node.hatchAngle = item.hatchAngle;
        }
      }
    }

    for (const item of (this.snapshot.connectors || [])) {
      if (this.connectors.includes(item.connector)) {
        if (item.stiffness !== undefined && item.connector.stiffness !== undefined) {
          item.connector.stiffness = item.stiffness;
        }
        if (item.restLength && item.connector.restLength !== undefined) {
          item.connector.restLength = item.restLength;
        }
        if (item.length && item.connector.length !== undefined) {
          item.connector.length = item.length;
        }
        if (item.connector.type === "spring") {
          item.connector.lockX = !!item.lockX;
          item.connector.lockY = !!item.lockY;
          item.connector.lockedXVal = item.lockedXVal;
          item.connector.lockedYVal = item.lockedYVal;
        }
        if (item.connector.type === "spring2d") {
          if (item.kx !== undefined) item.connector.kx = item.kx;
          if (item.ky !== undefined) item.connector.ky = item.ky;
          if (item.frame) item.connector.frame = item.frame;
          if (item.fnX) item.connector.fnX = item.fnX;
          if (item.fnY) item.connector.fnY = item.fnY;
        }
      }
    }

    // Asegurar que todos los nodos queden en reposo y sin arrastre
    for (const node of this.nodes) {
      node.velocity.set(0, 0);
      node.force.set(0, 0);
      node.acceleration.set(0, 0);
      node.isDragging = false;
      if (node.type === "slider") node.sVel = 0;
    }
    // Restituir las condiciones iniciales de velocidad (v₀, θ₀); la aceleración se medirá al avanzar
    this.applyInitialVelocities();
    for (const node of this.nodes) node.aMeasValid = false;

    // Medios ondulatorios: estado inicial de la cuerda y cubeta en calma
    for (const item of (this.snapshot.instStates || [])) {
      if (this.instruments.includes(item.inst)) item.inst.restoreState(item.state);
    }
    for (const inst of this.instruments) {
      if (inst.type === "ripple") inst.clear();
    }

    if (this.snapshot.referenceFrame && this.referenceFrame) {
      const rf = this.snapshot.referenceFrame;
      this.referenceFrame.origin.set(rf.originX, rf.originY);
      this.referenceFrame.pixelsPerMeter = rf.pixelsPerMeter;
      this.pixelsPerMeter = rf.pixelsPerMeter;
      this.referenceFrame.potentialZeroY = rf.potentialZeroY;
      this.referenceFrame.showAxes = rf.showAxes;
      this.referenceFrame.showGrid = rf.showGrid;
      this.referenceFrame.showPotentialZero = rf.showPotentialZero;
    }

    // Resolver restricciones geométricas de varillas y cuerdas inmediatamente
    this.solveConstraints(false);
    this.computeForcesAndAccelerations();
    this._initializedAccelerations = true;
    this.clearHistory();
    this.recordHistoryState();
    return true;
  }

  /**
   * Registra un fotograma en el historial de movimiento
   */
  recordHistoryState() {
    // Si se retrocedió en el tiempo y se reanuda la simulación física, truncar el futuro
    if (this.historyIndex >= 0 && this.historyIndex < this.history.length - 1) {
      this.history.length = this.historyIndex + 1;
    }

    const tel = this.calculateTelemetry();
    const instStates = new Map();
    const instValues = new Map();
    for (const inst of this.instruments) {
      if (inst.saveState) instStates.set(inst, inst.saveState());
      if (inst.getValues) instValues.set(inst.id, inst.getValues(this.simulationTime, this));
    }
    const frame = {
      time: this.simulationTime,
      diss: this.dissipatedEnergy,
      ext: this.externalWork,
      instStates,
      instValues,
      tel: {
        ek: tel.kineticEnergy,
        ep: tel.potentialEnergy,
        em: tel.totalEnergy,
        vavg: tel.avgSpeed,
        px: tel.momentumX,
        py: tel.momentumY
      },
      nodes: this.nodes.map((node) => ({
        node,
        x: node.position.x,
        y: node.position.y,
        vx: node.velocity.x,
        vy: node.velocity.y,
        fx: node.force.x,
        fy: node.force.y,
        isStatic: node.isStatic,
        s: node.s !== undefined ? node.s : null,
        sVel: node.sVel !== undefined ? node.sVel : null,
        railLength: node.railLength,
        railAngle: node.railAngle,
        railCenterX: node.railCenter ? node.railCenter.x : null,
        railCenterY: node.railCenter ? node.railCenter.y : null,
        railY: node.railY !== undefined ? node.railY : null,
        motorPhase: node.motorPhase !== undefined ? node.motorPhase : null,
        hatchAngle: node.hatchAngle !== undefined ? node.hatchAngle : null,
        ax: node.aMeasX || 0,
        ay: node.aMeasY || 0,
        av: !!node.aMeasValid
      })),
      connectors: this.connectors.map((c) => ({
        connector: c,
        lockX: !!c.lockX,
        lockY: !!c.lockY,
        lockedXVal: c.lockedXVal,
        lockedYVal: c.lockedYVal
      }))
    };

    this.history.push(frame);
    if (this.history.length > this.maxHistoryFrames) {
      this.history.shift();
    }
    this.historyIndex = this.history.length - 1;
  }

  /**
   * Aplica un fotograma del historial restaurando posiciones y velocidades físicas exactas
   */
  applyHistoryFrame(frame) {
    if (!frame || !frame.nodes) return;
    this.reviveLost(frame.nodes.map((it) => it.node));
    this.simulationTime = frame.time;
    this.dissipatedEnergy = frame.diss || 0;
    this.externalWork = frame.ext || 0;
    if (frame.instStates) {
      for (const [inst, st] of frame.instStates) {
        if (this.instruments.includes(inst) && inst.restoreState) inst.restoreState(st);
      }
    }
    // Recortar los rastros de trayectoria posteriores al instante restaurado
    for (const [node, pts] of this.trails) {
      while (pts.length > 0 && pts[pts.length - 1].t > frame.time + 1e-9) pts.pop();
    }

    for (const item of frame.nodes) {
      if (this.nodes.includes(item.node)) {
        item.node.position.set(item.x, item.y);
        item.node.velocity.set(item.vx, item.vy);
        item.node.force.set(item.fx, item.fy);
        item.node.aMeasX = item.ax || 0;
        item.node.aMeasY = item.ay || 0;
        item.node.aMeasValid = !!item.av;
        item.node.isDragging = false;
        if (item.node.type === "slider") {
          if (item.s !== null && item.node.s !== undefined) {
            item.node.s = item.s;
            item.node.sVel = item.sVel || 0;
          }
          if (item.railLength !== undefined && item.node.railLength !== undefined) {
            item.node.railLength = item.railLength;
          }
          if (item.railAngle !== undefined && item.node.railAngle !== undefined) {
            item.node.railAngle = item.railAngle;
          }
          if (item.railCenterX != null && item.node.railCenter) {
            item.node.railCenter.set(item.railCenterX, item.railCenterY);
          }
          if (item.motorPhase != null && item.node.motorPhase !== undefined) {
            item.node.motorPhase = item.motorPhase;
          }
          if (item.node.updatePositionFromS) item.node.updatePositionFromS();
        }
        if (item.hatchAngle !== null && item.node.hatchAngle !== undefined) {
          item.node.hatchAngle = item.hatchAngle;
        }
      }
    }

    if (frame.connectors) {
      for (const item of frame.connectors) {
        if (this.connectors.includes(item.connector) && item.connector.type === "spring") {
          item.connector.lockX = !!item.lockX;
          item.connector.lockY = !!item.lockY;
          item.connector.lockedXVal = item.lockedXVal;
          item.connector.lockedYVal = item.lockedYVal;
        }
      }
    }

    this.solveConstraints(false);
  }

  /**
   * Retrocede un fotograma en el historial grabado
   */
  stepBackward() {
    if (this.history.length === 0) return false;
    if (this.historyIndex > 0) {
      this.historyIndex--;
      this.applyHistoryFrame(this.history[this.historyIndex]);
      return true;
    } else if (this.historyIndex === 0) {
      this.applyHistoryFrame(this.history[0]);
      return false;
    }
    return false;
  }

  /**
   * Avanza un fotograma: desde el historial si existe o simulando física si estamos al final
   */
  stepForward(dt) {
    if (this.historyIndex < this.history.length - 1) {
      this.historyIndex++;
      this.applyHistoryFrame(this.history[this.historyIndex]);
      return true;
    } else {
      this.step(dt, true);
      return true;
    }
  }

  /**
   * Salta a un fotograma específico en el historial
   */
  seekHistoryIndex(index) {
    if (index < 0 || index >= this.history.length) return;
    this.historyIndex = index;
    this.applyHistoryFrame(this.history[this.historyIndex]);
  }

  /**
   * Limpia el búfer de historial
   */
  clearHistory() {
    this.history = [];
    this.historyIndex = -1;
    this.simulationTime = 0;
    this.dissipatedEnergy = 0;
    this.externalWork = 0;
    this.trails = new Map();
    for (const inst of this.instruments) {
      if (inst.resetReadings) inst.resetReadings();
    }
    for (const node of this.nodes) {
      if (node.resetReadings) node.resetReadings();
    }
  }

  /**
   * Evalúa las fuerzas físicas netas y calcula las aceleraciones instantáneas
   * correspondientes a las posiciones actuales (Gravedad, Resortes, Amortiguamiento, Tensiones)
   */
  computeForcesAndAccelerations(subDt = (1 / 60) / this.subSteps) {
    const ppmF = this.pixelsPerMeter;
    let dissPower = 0;
    // 1. Resetear fuerzas acumuladas y aplicar gravedad / amortiguamiento
    for (let i = 0; i < this.nodes.length; i++) {
      const node = this.nodes[i];
      node.force.set(0, 0);
      if (node.isStatic || node.isDragging) continue;

      if (node.type !== "slider") {
        let cancelsGravityY = false;
        let cancelsForceX = false;
        for (let j = 0; j < this.connectors.length; j++) {
          const conn = this.connectors[j];
          if (conn.type === "spring" && (conn.nodeA === node || conn.nodeB === node)) {
            if (conn.lockY) cancelsGravityY = true;
            if (conn.lockX) cancelsForceX = true;
          }
        }

        if (!cancelsGravityY) {
          node.applyForce(Vector2D.mult(this.gravity, node.mass));
        }

        if (this.defaultDamping > 0) {
          const fDamp = Vector2D.mult(node.velocity, -this.defaultDamping);
          if (cancelsGravityY) fDamp.y = 0;
          if (cancelsForceX) fDamp.x = 0;
          node.applyForce(fDamp);
          dissPower += -(fDamp.x * node.velocity.x + fDamp.y * node.velocity.y) / (ppmF * ppmF);
        }
      }
    }

    // 2. Fuerzas elásticas de resortes y conectores
    for (let i = 0; i < this.connectors.length; i++) {
      const conn = this.connectors[i];
      if (conn.update) {
        conn.update(subDt, this.pixelsPerMeter);
      }
      if (conn.type === "damper") dissPower += conn.power || 0;
    }

    // 2b. Campos y medios del laboratorio: Coulomb, gravitación central, empuje y arrastre
    dissPower += applyLabForces(this);

    // 3. Fuerzas sobre carros en rieles
    for (let i = 0; i < this.nodes.length; i++) {
      const node = this.nodes[i];
      if (node.type === "slider" && !node.isDragging && (!node.isMotorized || !node.motorEnabled)) {
        if (node.computeForces) {
          node.computeForces(this.gravity, this.defaultDamping);
          dissPower += (node._dissPower || 0) / (ppmF * ppmF);
        }
      }
    }

    // 4. Cancelación de componente radial para varillas rígidas y cuerdas en tensión
    // La tensión interna anula la fuerza normal, garantizando conservación estricta de energía
    for (let i = 0; i < this.connectors.length; i++) {
      const conn = this.connectors[i];
      if ((conn.type === "rod" && !conn._shake) || (conn.type === "rope" && !conn._shake && (!conn.pulleyNodes || conn.pulleyNodes.length === 0))) {
        conn._radialForceN = 0;
        const delta = Vector2D.sub(conn.nodeB.position, conn.nodeA.position);
        const r = delta.mag();
        // Una cuerda floja (r < L) no ejerce fuerza: sólo la varilla o la cuerda tensa absorben la carga radial
        const ropeIsTaut = conn.type !== "rope" || r >= conn.length - 1e-3;
        if (r > 0.0001 && ropeIsTaut) {
          const normal = Vector2D.mult(delta, 1 / r);
          const aPinned = conn.nodeA.isStatic || conn.nodeA.isDragging || (conn.nodeA.isMotorized && conn.nodeA.motorEnabled);
          const bPinned = conn.nodeB.isStatic || conn.nodeB.isDragging || (conn.nodeB.isMotorized && conn.nodeB.motorEnabled);

          if (aPinned && !bPinned) {
            const fRad = conn.nodeB.force.dot(normal);
            if (conn.type === "rod" || fRad > 0) {
              conn.nodeB.force.sub(Vector2D.mult(normal, fRad));
              conn._radialForceN = fRad / ppmF;
            }
          } else if (bPinned && !aPinned) {
            const fRad = conn.nodeA.force.dot(normal);
            if (conn.type === "rod" || fRad < 0) {
              conn.nodeA.force.sub(Vector2D.mult(normal, fRad));
              conn._radialForceN = -fRad / ppmF;
            }
          }
        }
      }
    }

    // 5. Asignar aceleración a los cuerpos libres
    for (let i = 0; i < this.nodes.length; i++) {
      const node = this.nodes[i];
      if (!node.isStatic && !node.isDragging && node.type !== "slider") {
        node.acceleration.copy(node.force).mult(node.invMass);
      }
    }

    this._dissPower = dissPower;
  }

  /**
   * Bucle de simulación física simpléctica de segundo orden (Velocity Verlet)
   * Conserva de manera estricta la energía mecánica total (E_k + E_p) en ausencia de disipación
   */
  step(dt, force = false) {
    if (this.isPaused && !force) return;

    this.simulationTime += dt;

    // Transición suave y continua de gravedad global al manipular deslizadores
    if (this.targetGravityVal !== undefined && this.gravityVal !== this.targetGravityVal) {
      const factor = 1 - Math.exp(-12.0 * dt);
      this.gravityVal += (this.targetGravityVal - this.gravityVal) * factor;
      if (Math.abs(this.gravityVal - this.targetGravityVal) < 0.01) {
        this.gravityVal = this.targetGravityVal;
      }
      this.gravity.set(0, this.gravityVal * this.pixelsPerMeter);
    }

    const subDt = dt / this.subSteps;
    this._subDt = subDt;
    const tStart = this.simulationTime - dt;

    // Velocidades al inicio del paso para medir la aceleración real a = Δv/Δt
    const vStart = this.nodes.map((n) => ({ n, x: n.velocity.x, y: n.velocity.y }));

    // Asegurar que las aceleraciones iniciales estén sincronizadas
    if (!this._initializedAccelerations) {
      this.computeForcesAndAccelerations(subDt);
      this._initializedAccelerations = true;
    }

    // Varillas entre masas libres y apoyos fijos/cinemáticos: integración SHAKE/RATTLE (simpléctica)
    const anyDragging = this.nodes.some((n) => n.isDragging);
    const isShakeEnd = (n) => n.isStatic || n.type === "body" || (n.type === "slider" && n.isMotorized && n.motorEnabled);
    // También las cuerdas simples (sin poleas): restricción unilateral, activa sólo cuando están tensas
    const shakeRods = [];
    for (const c of this.connectors) {
      const simpleRope = c.type === "rope" && (!c.pulleyNodes || c.pulleyNodes.length === 0);
      if (c.type !== "rod" && !simpleRope) continue;
      c._shake = !anyDragging && isShakeEnd(c.nodeA) && isShakeEnd(c.nodeB);
      if (c._shake) {
        shakeRods.push(c);
        c._radialForceN = 0; // con SHAKE la carga radial la absorbe la propia restricción (no hay cancelación de fuerza)
      } else c._shakeTensionN = 0;
    }
    const oldPos = new Map();

    const halfStep = Math.floor(this.subSteps / 2);
    let vMid = null;
    for (let s = 0; s < this.subSteps; s++) {
      // Velocidades a mitad del fotograma (para medir la aceleración en el instante final)
      if (s === halfStep) vMid = new Map(this.nodes.map((n) => [n, { x: n.velocity.x, y: n.velocity.y }]));
      if (shakeRods.length > 0) {
        for (const n of this.nodes) oldPos.set(n, { x: n.position.x, y: n.position.y });
      }
      // 1. FASE 1: Kick medio de velocidad y drift de posición (Velocity Verlet)
      for (let i = 0; i < this.nodes.length; i++) {
        const node = this.nodes[i];
        if (node.isStatic || node.isDragging) continue;

        if (node.integratePhase1) {
          node.integratePhase1(subDt, this.gravity, this.pixelsPerMeter);
        } else {
          node.integrate(subDt, this.gravity, this.pixelsPerMeter);
        }
      }

      // 2a. Varillas SHAKE: proyección a lo largo de la dirección al inicio del sub-paso + impulso de vínculo
      if (shakeRods.length > 0) {
        this.solveShakeRods(shakeRods, oldPos, subDt);
      }

      // 2b. Restricciones geométricas de posición restantes (Position Based Dynamics)
      for (let iter = 0; iter < this.rodConstraintIterations; iter++) {
        for (let i = 0; i < this.connectors.length; i++) {
          const conn = this.connectors[i];
          if (((conn.type === "rod" || conn.type === "rope") && !conn._shake) || conn.type === "pulley_rope" || (conn.type === "rope" && conn._shake === undefined)) {
            conn.solvePositionConstraint();
          }
        }
      }

      // Imponer restricciones de guía lineal 1D según los resortes con bloqueo uniaxial
      for (let i = 0; i < this.connectors.length; i++) {
        const conn = this.connectors[i];
        if (conn.type === "spring") {
          if (conn.lockY) {
            const ly = (conn.lockedYVal != null) ? conn.lockedYVal : (conn.nodeA.isStatic ? conn.nodeA.position.y : (conn.nodeB.isStatic ? conn.nodeB.position.y : conn.nodeA.position.y));
            conn.lockedYVal = ly;
            if (!conn.nodeA.isStatic && !conn.nodeA.isDragging) conn.nodeA.position.y = ly;
            if (!conn.nodeB.isStatic && !conn.nodeB.isDragging) conn.nodeB.position.y = ly;
          }
          if (conn.lockX) {
            const lx = (conn.lockedXVal != null) ? conn.lockedXVal : (conn.nodeA.isStatic ? conn.nodeA.position.x : (conn.nodeB.isStatic ? conn.nodeB.position.x : conn.nodeA.position.x));
            conn.lockedXVal = lx;
            if (!conn.nodeA.isStatic && !conn.nodeA.isDragging) conn.nodeA.position.x = lx;
            if (!conn.nodeB.isStatic && !conn.nodeB.isDragging) conn.nodeB.position.x = lx;
          }
        }
      }

      // Restricción de riel estricto para Soportes de Riel
      for (let i = 0; i < this.nodes.length; i++) {
        const node = this.nodes[i];
        if (node.type === "slider" && !node.isDragging && (!node.isMotorized || !node.motorEnabled)) {
          if (node.projectOnRail) node.projectOnRail();
        }
      }

      // Restricción de límites de la hoja finita
      this.resolveBounds();

      // 3. Evaluación de fuerzas y aceleraciones en las nuevas posiciones x(t + dt)
      this.computeForcesAndAccelerations(subDt);
      this.dissipatedEnergy += this._dissPower * subDt;
      this.externalWork += (this._extPower || 0) * subDt;

      // 4. FASE 2: Kick final de velocidad v(t + dt) en fase con la posición
      for (let i = 0; i < this.nodes.length; i++) {
        const node = this.nodes[i];
        if (node.isStatic || node.isDragging) continue;

        if (node.integratePhase2) {
          node.integratePhase2(subDt);
          if (node._impactLoss) {
            this.dissipatedEnergy += node._impactLoss / (this.pixelsPerMeter * this.pixelsPerMeter);
            node._impactLoss = 0;
          }
        }
        // Apoyo en el suelo: la normal también anula el segundo medio impulso del peso (reposo exacto, v = 0)
        if (node._restingOnFloor && node.velocity.y > 0) node.velocity.y = 0;
      }

      // Fuerza magnética de Lorentz: rotación exacta de la velocidad (no realiza trabajo)
      applyMagneticRotation(this, subDt);

      // Energía cinética previa a las ligaduras de velocidad (para registrar choques contra topes de cuerda)
      const ppm2 = this.pixelsPerMeter * this.pixelsPerMeter;
      let keBeforeConstraints = 0;
      for (const n of this.nodes) {
        if (!n.isStatic && isFinite(n.mass)) keBeforeConstraints += 0.5 * n.mass * n.velocity.magSq();
      }
      let ropeStopEvent = false;

      // 5. Restricciones cinemáticas de velocidad (RATTLE / Varillas / Cuerdas / Rieles)
      // Varillas acopladas (cadenas): iteraciones de Gauss-Seidel previas para no disipar energía espuria
      if (this.velocityIterations > 1) {
        for (let it = 1; it < this.velocityIterations; it++) {
          for (let i = 0; i < this.connectors.length; i++) {
            const conn = this.connectors[i];
            if (conn.type === "rod") conn.solveVelocityConstraint();
          }
        }
      }
      for (let i = 0; i < this.connectors.length; i++) {
        const conn = this.connectors[i];
        if (conn.type === "rod" || conn.type === "rope" || conn.type === "pulley_rope") {
          conn.solveVelocityConstraint(subDt, this.pixelsPerMeter);
          if (conn._stopLoss || conn._stopActive) {
            ropeStopEvent = true;
            conn._stopLoss = 0;
          }
        }
        if (conn.type === "spring") {
          if (conn.lockY) {
            if (!conn.nodeA.isStatic && !conn.nodeA.isDragging) conn.nodeA.velocity.y = 0;
            if (!conn.nodeB.isStatic && !conn.nodeB.isDragging) conn.nodeB.velocity.y = 0;
          }
          if (conn.lockX) {
            if (!conn.nodeA.isStatic && !conn.nodeA.isDragging) conn.nodeA.velocity.x = 0;
            if (!conn.nodeB.isStatic && !conn.nodeB.isDragging) conn.nodeB.velocity.x = 0;
          }
        }
      }

      for (let i = 0; i < this.nodes.length; i++) {
        const node = this.nodes[i];
        if (node.type === "slider" && !node.isDragging && (!node.isMotorized || !node.motorEnabled)) {
          if (node.projectVelocityOnRail) node.projectVelocityOnRail();
        }
      }

      // Choque inelástico de una masa contra su polea: la E_k que pierde todo el sistema se disipa
      // También el tirón impulsivo de cuerdas/varillas tras un choque (ligadura inextensible: absorbe la
      // componente de velocidad a lo largo del hilo). Se ignora el contacto en reposo, donde la ligadura
      // sólo anula el impulso del peso de cada sub-paso.
      const impulsive = this._impulseEvent;
      this._impulseEvent = false;
      if ((ropeStopEvent || impulsive) && keBeforeConstraints / ppm2 > 0.1) {
        let keAfter = 0;
        for (const n of this.nodes) {
          if (!n.isStatic && isFinite(n.mass)) keAfter += 0.5 * n.mass * n.velocity.magSq();
        }
        if (keAfter < keBeforeConstraints) this.dissipatedEnergy += (keBeforeConstraints - keAfter) / ppm2;
      }

      // 6. Instrumentos de medición (fotopuertas, lanzadores, astro) con resolución de sub-paso
      const tSub = tStart + (s + 1) * subDt;
      for (let i = 0; i < this.instruments.length; i++) {
        const inst = this.instruments[i];
        if (inst.onSubStep) inst.onSubStep(this, tSub, subDt);
      }
      for (let i = 0; i < this.nodes.length; i++) {
        const node = this.nodes[i];
        if (node.onSubStep) node.onSubStep(this, tSub, subDt);
      }
    }

    // Aceleración real medida (incluye tensiones, normales y choques), referida al instante final del
    // fotograma con una derivada hacia atrás de 2.º orden: a(t) ≈ (3·v(t) − 4·v(t−Δt/2) + v(t−Δt)) / Δt.
    // (Δv/Δt sobre todo el fotograma sería la aceleración de medio fotograma antes.)
    for (const item of vStart) {
      if (!this.nodes.includes(item.n)) continue;
      const vm = vMid && vMid.get(item.n);
      if (vm && this.subSteps % 2 === 0) {
        item.n.aMeasX = (3 * item.n.velocity.x - 4 * vm.x + item.x) / dt;
        item.n.aMeasY = (3 * item.n.velocity.y - 4 * vm.y + item.y) / dt;
      } else {
        item.n.aMeasX = (item.n.velocity.x - item.x) / dt;
        item.n.aMeasY = (item.n.velocity.y - item.y) / dt;
      }
      // Sólo es una medida física si el cuerpo evolucionó libremente durante todo el paso
      item.n.aMeasValid = !item.n.isDragging && !item.n._wasDragged;
      item.n._wasDragged = item.n.isDragging;
    }

    // Medios ondulatorios 2D (cubeta de ondas): avance por fotograma
    for (const inst of this.instruments) {
      if (inst.onFrame) inst.onFrame(this, dt);
    }

    // Rastro de trayectorias
    for (const node of this.nodes) {
      if (node.isStatic) continue;
      let pts = this.trails.get(node);
      if (!pts) {
        pts = [];
        this.trails.set(node, pts);
      }
      pts.push({ x: node.position.x, y: node.position.y, t: this.simulationTime });
      while (pts.length > (node.trailMax || this.maxTrailPoints)) pts.shift();
    }

    // Hoja infinita: lo que se pierde en el vacío se elimina para que no siga interactuando
    this.removeLostInVoid();

    // Registrar fotograma en el historial de movimiento
    this.recordHistoryState();
  }

  /* ---------------- Objetos perdidos en el vacío (hoja infinita) ---------------- */

  /**
   * En la hoja infinita, una masa libre que se aleja más de VOID_MARGIN de la escena (la zona de trabajo
   * inicial más todos los objetos fijos e instrumentos) se elimina junto con sus conectores, para que no
   * siga actuando (Coulomb, gravitación, choques...). Al reiniciar o rebobinar vuelve a su sitio.
   */
  removeLostInVoid() {
    if (!this.sheet || !this.sheet.infinite) return;
    const M = this.voidMargin || 4000; // 40 m con la escala por defecto
    let x0 = 0;
    let y0 = 0;
    let x1 = this.sheet.width;
    let y1 = this.sheet.height;
    const grow = (x, y) => {
      if (!isFinite(x) || !isFinite(y)) return;
      if (x < x0) x0 = x;
      if (x > x1) x1 = x;
      if (y < y0) y0 = y;
      if (y > y1) y1 = y;
    };
    for (const n of this.nodes) if (n.isStatic || n.type === "slider") grow(n.position.x, n.position.y);
    for (const i of this.instruments) {
      if (i.hidden) continue;
      if (i.position) grow(i.position.x, i.position.y);
      if (i.x !== undefined && i.width !== undefined) {
        grow(i.x, i.y !== undefined ? i.y : i.top);
        grow(i.x + i.width, i.y !== undefined ? i.y + i.height : i.bottom);
      }
      if (i.x0 !== undefined && i.length !== undefined) grow(i.x0 + i.length, i.y0);
    }
    for (const n of this.nodes.slice()) {
      if (n.isStatic || n.isDragging || n.type === "slider") continue;
      const p = n.position;
      if (p.x < x0 - M || p.x > x1 + M || p.y < y0 - M || p.y > y1 + M) this.loseNode(n);
    }
  }

  /** Elimina un nodo perdido guardando sus conectores para poder restaurarlo */
  loseNode(node) {
    const conns = this.connectors.filter((c) =>
      c.nodeA === node || c.nodeB === node || c.pulleyNode === node ||
      (c.nodes && c.nodes.includes(node)) || (c.pulleyNodes && c.pulleyNodes.includes(node))
    );
    this.removeNode(node);
    if (!this.lostNodes) this.lostNodes = new Map();
    this.lostNodes.set(node, conns);
    if (this.onNodeLost) this.onNodeLost(node);
  }

  /** Devuelve a la escena los nodos perdidos que aparecen en un estado guardado (reinicio o rebobinado) */
  reviveLost(wanted) {
    if (!this.lostNodes || this.lostNodes.size === 0) return;
    let revived = false;
    for (const n of wanted) {
      if (this.lostNodes.has(n) && !this.nodes.includes(n)) {
        this.nodes.push(n);
        revived = true;
      }
    }
    if (!revived) return;
    const present = (n) => !n || this.nodes.includes(n);
    for (const [n, conns] of this.lostNodes) {
      if (!this.nodes.includes(n)) continue;
      for (const c of conns) {
        const ends = [c.nodeA, c.nodeB, c.pulleyNode, ...(c.nodes || []), ...(c.pulleyNodes || [])];
        if (ends.every(present) && !this.connectors.includes(c)) this.connectors.push(c);
      }
      this.lostNodes.delete(n);
    }
  }

  /**
   * SHAKE: resuelve |x_B − x_A| = L desplazando los extremos a lo largo de la dirección de la varilla
   * al inicio del sub-paso (r_old). El desplazamiento de corrección equivale a un impulso de vínculo,
   * por lo que se suma Δx/Δt a la velocidad (RATTLE). Conserva la energía con error acotado O(Δt²).
   */
  solveShakeRods(rods, oldPos, subDt) {
    const start = new Map();
    for (const c of rods) {
      for (const n of [c.nodeA, c.nodeB]) {
        if (!start.has(n)) start.set(n, { x: n.position.x, y: n.position.y });
      }
    }
    const weight = (n) => (n.isStatic || n.type === "slider" ? 0 : n.invMass);
    for (const c of rods) c._shakeLambda = 0;
    for (let iter = 0; iter < 30; iter++) {
      let maxErr = 0;
      for (const c of rods) {
        const A = c.nodeA;
        const B = c.nodeB;
        const wA = weight(A);
        const wB = weight(B);
        const W = wA + wB;
        if (W === 0) continue;
        const oA = oldPos.get(A) || A.position;
        const oB = oldPos.get(B) || B.position;
        const rx = oB.x - oA.x;
        const ry = oB.y - oA.y;
        const dx = B.position.x - A.position.x;
        const dy = B.position.y - A.position.y;
        const cErr = dx * dx + dy * dy - c.length * c.length;
        // Cuerda: sólo resiste el estiramiento (si está floja no hay restricción ni tensión)
        if (c.type === "rope" && cErr <= 0) continue;
        const err = Math.abs(cErr) / Math.max(1, c.length);
        if (err > maxErr) maxErr = err;
        const denom = 2 * W * (dx * rx + dy * ry);
        if (Math.abs(denom) < 1e-9) continue;
        const lambda = -cErr / denom;
        c._shakeLambda += lambda;
        A.position.x -= wA * lambda * rx;
        A.position.y -= wA * lambda * ry;
        B.position.x += wB * lambda * rx;
        B.position.y += wB * lambda * ry;
      }
      if (maxErr < 1e-7) break;
    }
    for (const [n, p0] of start) {
      if (n.isStatic || n.type === "slider") continue;
      n.velocity.x += (n.position.x - p0.x) / subDt;
      n.velocity.y += (n.position.y - p0.y) / subDt;
    }
    // Tensión de las cuerdas a partir del multiplicador: impulso = −λ·|r|/Δt ⇒ T = −λ·|r| / (Δt²·ppm)
    for (const c of rods) {
      if (c.type !== "rope") continue;
      const oA = oldPos.get(c.nodeA) || c.nodeA.position;
      const oB = oldPos.get(c.nodeB) || c.nodeB.position;
      const rLen = Math.hypot(oB.x - oA.x, oB.y - oA.y);
      c._shakeTensionN = Math.max(0, (-c._shakeLambda * rLen) / (subDt * subDt * this.pixelsPerMeter));
    }
  }

  /**
   * Resuelve restricciones geométricas y cinemáticas de varillas rígidas y cuerdas inelásticas
   * (Position Based Dynamics con sub-iteraciones)
   */
  solveConstraints(solveVelocity = true) {
    const rigidConnectors = this.connectors.filter(
      (c) => c.type === "rod" || c.type === "rope" || c.type === "pulley_rope"
    );
    if (rigidConnectors.length === 0) return;

    for (let iter = 0; iter < this.rodConstraintIterations; iter++) {
      for (let i = 0; i < rigidConnectors.length; i++) {
        rigidConnectors[i].solvePositionConstraint();
      }
    }
    if (solveVelocity) {
      for (let i = 0; i < rigidConnectors.length; i++) {
        rigidConnectors[i].solveVelocityConstraint(this._subDt, this.pixelsPerMeter);
      }
    }
  }

  /**
   * Restricciones mientras se arrastra un objeto (en pausa o en marcha): varillas y cuerdas son
   * inextensibles, así que el objeto arrastrado no puede llevarlas más allá de su longitud. Si el
   * puntero pide un punto inalcanzable, el objeto se queda en el alcance máximo (sólo el resorte,
   * que es elástico, se estira).
   */
  solveDragConstraints(node) {
    this.solveConstraints(false);
    if (!node || node.isStatic) return;
    const stretched = () => this.connectors.some((c) => {
      if (c.type === "rod") return Math.abs(c.nodeA.position.dist(c.nodeB.position) - c.length) > 0.5;
      if (c.type === "rope" || c.type === "pulley_rope") {
        const len = c.getGeometry ? c.getGeometry().totalLength : c.nodeA.position.dist(c.nodeB.position);
        return isFinite(len) && len - c.length > 0.5;
      }
      return false;
    });
    if (!stretched()) return;
    const was = node.isDragging;
    node.isDragging = false; // el objeto deja de ser «fijo»: las ligaduras lo devuelven a su alcance
    for (let k = 0; k < 30 && stretched(); k++) this.solveConstraints(false);
    node.isDragging = was;
  }

  solveRodConstraints(solveVelocity = true) {
    this.solveConstraints(solveVelocity);
  }

  /* ---------------- Límites de la hoja (finita o infinita) ---------------- */

  /** Activa o desactiva la hoja infinita (reversible en cualquier momento) */
  setInfiniteSheet(on) {
    this.sheet.infinite = !!on;
  }

  /** ¿Hay suelo? Sólo en la hoja finita (su borde inferior); la infinita no tiene límites */
  hasGround() {
    return !this.sheet || !this.sheet.infinite;
  }

  /** Límites del espacio de trabajo: la hoja infinita no tiene bordes ni suelo */
  limits() {
    const s = this.sheet || { width: 1400, height: 900, padding: 20 };
    const floor = s.height - s.padding;
    if (s.infinite) return { minX: -Infinity, maxX: Infinity, minY: -Infinity, maxY: Infinity };
    return { minX: s.padding, maxX: s.width - s.padding, minY: s.padding, maxY: floor };
  }

  /** Acota x a la hoja dejando márgenes (izquierdo mLo y derecho mHi); en la hoja infinita no acota */
  clampX(x, mLo = 0, mHi = mLo) {
    const L = this.limits();
    return Math.max(L.minX + mLo, Math.min(L.maxX - mHi, x));
  }

  /** Acota y a la hoja (superior mLo, inferior mHi); en la hoja infinita sólo por el suelo */
  clampY(y, mLo = 0, mHi = mLo) {
    const L = this.limits();
    return Math.max(L.minY + mLo, Math.min(L.maxY - mHi, y));
  }

  resolveBounds() {
    const { minX, maxX, minY, maxY } = this.limits();

    for (let i = 0; i < this.nodes.length; i++) {
      const node = this.nodes[i];
      if (node.isStatic) continue;

      // Si es un Soporte de Riel, su plataforma se mantiene fiel al recorrido del riel
      if (node.type === "slider") {
        if (node.projectOnRail) {
          node.projectOnRail();
        }
        continue;
      }

      if (node.isDragging) continue;

      const r = node.radius || 20;
      const ppmB = this.pixelsPerMeter;
      node._restingOnFloor = false;
      const keBefore = 0.5 * node.mass * node.velocity.magSq() / (ppmB * ppmB);

      // 1. Límite inferior (suelo de la hoja)
      if (node.position.y + r >= maxY) {
        node.position.y = maxY - r;

        // Impulso normal por unidad de masa: rebote (1+e)·|v_y| o, en apoyo, la velocidad anulada (≈ g·Δt)
        let normalImpulse = 0;
        if (node.velocity.y > 0) {
          if (node.velocity.y < 0.25 * this.pixelsPerMeter) {
            // En apoyo la normal anula los dos medios impulsos del sub-paso (éste y el de la fase 2): J_n = 2·v_y
            normalImpulse += 2 * node.velocity.y;
            node.velocity.y = 0;
            node._restingOnFloor = true;
          } else {
            normalImpulse += (1 + this.restitution) * node.velocity.y;
            node.velocity.y = -node.velocity.y * this.restitution;
          }
        }

        // Rozamiento cinético de Coulomb con el suelo: |Δv_x| = μ_k · J_n / m (sin invertir el sentido)
        const dvFric = this.floorFriction * normalImpulse;
        if (Math.abs(node.velocity.x) <= dvFric) {
          node.velocity.x = 0;
        } else {
          node.velocity.x -= Math.sign(node.velocity.x) * dvFric;
        }
      }

      // 2. Límite superior (borde superior de la hoja)
      if (node.position.y - r <= minY) {
        node.position.y = minY + r;
        if (node.velocity.y < 0) {
          node.velocity.y = -node.velocity.y * this.restitution;
        }
      }

      // 3. Límite izquierdo (borde lateral izquierdo)
      if (node.position.x - r <= minX) {
        node.position.x = minX + r;
        if (node.velocity.x < 0) {
          node.velocity.x = -node.velocity.x * this.restitution;
        }
      }

      // 4. Límite derecho (borde lateral derecho)
      if (node.position.x + r >= maxX) {
        node.position.x = maxX - r;
        if (node.velocity.x > 0) {
          node.velocity.x = -node.velocity.x * this.restitution;
        }
      }

      const keAfter = 0.5 * node.mass * node.velocity.magSq() / (ppmB * ppmB);
      if (keAfter < keBefore) this.dissipatedEnergy += keBefore - keAfter;
    }

    // Choques entre masas, con astros/cargas fijas y con las paredes de tanques
    this.dissipatedEnergy += resolveLabCollisions(this);

    // 5. Colisión física entre masas y poleas para impedir penetración en el disco
    for (let i = 0; i < this.nodes.length; i++) {
      const node = this.nodes[i];
      if (node.type !== "body" || node.isDragging) continue;
      const nodeR = node.radius || 20;

      for (let j = 0; j < this.nodes.length; j++) {
        const other = this.nodes[j];
        if (other.type !== "pulley" || other === node) continue;

        // Si el nodo está conectado a esta polea (vía varilla o cuerda de polea),
        // el contacto y tope de fin de carrera lo gestiona la restricción del ramal
        let isConnectedToPulley = false;
        for (let k = 0; k < this.connectors.length; k++) {
          const c = this.connectors[k];
          if ((c.type === "pulley_rope" || c.type === "rope") && (c.pulleyNode === other || (c.pulleyNodes && c.pulleyNodes.includes(other))) && (c.nodeA === node || c.nodeB === node || (c.nodes && c.nodes.includes(node)))) {
            isConnectedToPulley = true;
            break;
          }
          if (c.type === "rod" && ((c.nodeA === node && c.nodeB === other) || (c.nodeA === other && c.nodeB === node))) {
            isConnectedToPulley = true;
            break;
          }
        }
        if (isConnectedToPulley) continue;

        const pulleyR = other.radius || 22;
        const minDist = nodeR + pulleyR;
        const delta = Vector2D.sub(node.position, other.position);
        const dist = delta.mag();
        if (dist < minDist && dist > 0.0001) {
          const normal = Vector2D.mult(delta, 1 / dist);
          const overlap = minDist - dist;

          const wNode = node.isStatic || node.isDragging ? 0 : node.invMass;
          const wOther = other.isStatic || other.isDragging ? 0 : other.invMass;
          const wSum = wNode + wOther;
          if (wSum > 0) {
            if (wNode > 0) {
              node.position.add(Vector2D.mult(normal, overlap * (wNode / wSum)));
            }
            if (wOther > 0) {
              other.position.sub(Vector2D.mult(normal, overlap * (wOther / wSum)));
            }

            const vRel = Vector2D.sub(node.velocity, other.velocity);
            const vDotN = vRel.dot(normal);
            if (vDotN < 0) {
              const imp = -vDotN * (1 + this.restitution) / wSum;
              if (wNode > 0) node.velocity.add(Vector2D.mult(normal, imp * wNode));
              if (wOther > 0) other.velocity.sub(Vector2D.mult(normal, imp * wOther));
            }
          }
        }
      }
    }
  }

  /**
   * Búsqueda espacial de nodos bajo el puntero
   */
  findNodeAt(point, margin = 6) {
    margin *= this.hitScale || 1;
    for (let i = this.nodes.length - 1; i >= 0; i--) {
      const node = this.nodes[i];
      if (node.containsPoint && node.containsPoint(point)) {
        return node;
      }
      const radius = (node.radius || 16) + margin;
      if (node.position.dist(point) <= radius) {
        return node;
      }
    }
    return null;
  }

  /**
   * Búsqueda espacial de conectores bajo el puntero
   */
  /**
   * Conector bajo el puntero. Un resorte y un amortiguador entre los mismos nodos se dibujan en paralelo,
   * desplazados 11 px a cada lado; aquí se usa esa misma geometría y se elige el conector más cercano,
   * para poder seleccionar (y editar) cada uno aunque estén muy juntos.
   */
  findConnectorAt(point, tolerance = 12) {
    tolerance *= this.hitScale || 1;
    const pairKey = (c) => (c.nodeA && c.nodeB ? [c.nodeA.id, c.nodeB.id].sort().join("|") : "");
    const springPairs = new Set(this.connectors.filter((c) => c.type === "spring").map(pairKey));
    const damperPairs = new Set(this.connectors.filter((c) => c.type === "damper").map(pairKey));
    const segDist = (p, a, b) => {
      const abx = b.x - a.x;
      const aby = b.y - a.y;
      const L2 = abx * abx + aby * aby;
      const t = L2 > 0 ? Math.max(0, Math.min(1, ((p.x - a.x) * abx + (p.y - a.y) * aby) / L2)) : 0;
      return Math.hypot(p.x - (a.x + t * abx), p.y - (a.y + t * aby));
    };
    let best = null;
    let bestD = Infinity;
    for (let i = this.connectors.length - 1; i >= 0; i--) {
      const conn = this.connectors[i];
      const twoNode = conn.nodeA && conn.nodeB && !(conn.pulleyNodes && conn.pulleyNodes.length) && conn.type !== "pulley_rope" && conn.type !== "spring2d";
      let d;
      if (twoNode) {
        const a = conn.nodeA.position;
        const b = conn.nodeB.position;
        let ox = 0;
        let oy = 0;
        const parallel = (conn.type === "damper" && springPairs.has(pairKey(conn))) || (conn.type === "spring" && damperPairs.has(pairKey(conn)));
        if (parallel) {
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const len = Math.hypot(dx, dy) || 1;
          const sgn = (conn.type === "damper" ? 1 : -1) * (conn.nodeA.id < conn.nodeB.id ? 1 : -1);
          ox = (-dy / len) * 11 * sgn;
          oy = (dx / len) * 11 * sgn;
        }
        d = segDist(point, { x: a.x + ox, y: a.y + oy }, { x: b.x + ox, y: b.y + oy });
        if (d > tolerance) continue;
      } else {
        if (!conn.isPointNear(point, tolerance)) continue;
        d = tolerance * 0.5;
      }
      if (d < bestD) {
        bestD = d;
        best = conn;
      }
    }
    return best;
  }

  /**
   * Cálculo de telemetría de energía mecánica exacta (Joules en SI)
   * E_total = E_cinética + E_elástica + E_gravitatoria
   */
  calculateTelemetry() {
    const ppm = this.pixelsPerMeter;
    const maxY = (this.sheet ? this.sheet.height : 900) - (this.sheet ? this.sheet.padding : 20);

    let kineticEnergy = 0;
    let elasticEnergy = 0;
    let gravitationalEnergy = 0;
    let movingBodies = 0;
    let avgSpeed = 0;

    for (const node of this.nodes) {
      if (!node.isStatic) {
        // Velocidad en m/s
        const speedM = node.velocity.mag() / ppm;
        kineticEnergy += 0.5 * node.mass * speedM * speedM;
        avgSpeed += speedM;

        // Altura respecto al nivel cero de energía potencial gravitatoria (Datum) en metros
        const heightM = this.referenceFrame
          ? this.referenceFrame.getGravitationalHeight(node.position.y)
          : (maxY - node.position.y) / ppm;
        gravitationalEnergy += node.mass * this.gravityVal * heightM;

        movingBodies++;
      }
    }

    for (const conn of this.connectors) {
      if (conn.type === "spring") {
        const elongM = (conn.currentLength - conn.restLength) / ppm;
        elasticEnergy += 0.5 * conn.stiffness * elongM * elongM;
      } else if (conn.type === "spring2d") {
        elasticEnergy += conn.energy(ppm);
      }
    }

    if (movingBodies > 0) avgSpeed /= movingBodies;

    // Momento lineal total p = Σ m·v (ejes físicos: +Y hacia arriba)
    let momentumX = 0;
    let momentumY = 0;
    for (const node of this.nodes) {
      if (node.isStatic || !isFinite(node.mass)) continue;
      momentumX += node.mass * node.velocity.x / ppm;
      momentumY += -node.mass * node.velocity.y / ppm;
    }

    const lab = computeLabPotentials(this);
    const potentialEnergy = elasticEnergy + gravitationalEnergy + lab.electric + lab.orbital + lab.buoyancy;
    const totalEnergy = kineticEnergy + potentialEnergy;

    return {
      nodeCount: this.nodes.length,
      connectorCount: this.connectors.length,
      kineticEnergy,
      elasticEnergy,
      gravitationalEnergy,
      electricEnergy: lab.electric,
      orbitalEnergy: lab.orbital,
      buoyancyEnergy: lab.buoyancy,
      potentialEnergy,
      totalEnergy,
      dissipatedEnergy: this.dissipatedEnergy,
      externalWork: this.externalWork,
      momentumX,
      momentumY,
      avgSpeed
    };
  }
}
