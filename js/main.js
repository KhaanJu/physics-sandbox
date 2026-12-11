/**
 * ============================================================================
 * main.js — Inicialización, bucle principal, gestión de UI y presets
 * ============================================================================
 */

import { Vector2D } from "./vector.js";
import { Body, Anchor, Slider, MotorizedSlider, Spring, Rod, Rope, Pulley, PulleyRope } from "./entities.js";
import { ReferenceFrame } from "./reference_frame.js";
import { PhysicsEngine } from "./physics.js";
import { Renderer } from "./renderer.js";
import { InputController, PLACEMENT_TOOLS, CONNECTOR_TOOLS } from "./input.js";
import { DataTableManager } from "./table.js";
import { Damper, PointCharge, Attractor, Launcher, FluidTank, Photogate, Ruler } from "./lab_entities.js";
import "./lab_renderer.js";
import { installLabUI } from "./lab_ui.js";
import { FEATURES } from "./features.js";

if (typeof window !== "undefined") {
  window.Slider = Slider;
  window.MotorizedSlider = MotorizedSlider;
  window.Body = Body;
  window.Anchor = Anchor;
  window.Spring = Spring;
  window.Rod = Rod;
  window.Rope = Rope;
  window.Pulley = Pulley;
  window.PulleyRope = PulleyRope;
  window.Vector2D = Vector2D;
  window.ReferenceFrame = ReferenceFrame;
  window.Damper = Damper;
  window.PointCharge = PointCharge;
  window.Attractor = Attractor;
  window.Launcher = Launcher;
  window.FluidTank = FluidTank;
  window.Photogate = Photogate;
  window.Ruler = Ruler;
}

// Iconos de las burbujas de las ventanas minimizadas
const PANEL_ICONS = {
  "telemetry-panel": "<svg class=\"ico\" viewBox=\"0 0 16 16\" aria-hidden=\"true\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M1.5 9h3l2-5 3 9 2-6h3\"/></svg>",
  "hud-panel": "<svg class=\"ico\" viewBox=\"0 0 16 16\" aria-hidden=\"true\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3 4h10M3 8h10M3 12h10\"/><circle cx=\"6\" cy=\"4\" r=\"1.3\" fill=\"#fff\"/><circle cx=\"10\" cy=\"8\" r=\"1.3\" fill=\"#fff\"/><circle cx=\"5\" cy=\"12\" r=\"1.3\" fill=\"#fff\"/></svg>",
  "object-inspector-panel": "<svg class=\"ico\" viewBox=\"0 0 16 16\" aria-hidden=\"true\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M10.5 2.5l3 3-8 8H2.5v-3z\"/></svg>",
  "reference-frame-panel": "<svg class=\"ico\" viewBox=\"0 0 16 16\" aria-hidden=\"true\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3.5 13V2.5M3.5 13H14M2 4l1.5-1.5L5 4M12.5 11.5 14 13l-1.5 1.5\"/></svg>",
  "guide-panel": "<svg class=\"ico\" viewBox=\"0 0 16 16\" aria-hidden=\"true\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M2.5 3.5h4.5a1.5 1.5 0 0 1 1 .5 1.5 1.5 0 0 1 1-.5h4.5v9H9a1.5 1.5 0 0 0-1 .5 1.5 1.5 0 0 0-1-.5H2.5zM8 4v9\"/></svg>",
  "graph-panel": "<svg class=\"ico\" viewBox=\"0 0 16 16\" aria-hidden=\"true\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M2.5 2.5v11h11M4.5 11l3-4 2.5 2 3.5-5\"/></svg>",
  "settings-panel": "<svg class=\"ico\" viewBox=\"0 0 16 16\" aria-hidden=\"true\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.4\" stroke-linejoin=\"round\"><path d=\"M13.05 6.75 L14.93 7.01 L14.93 8.99 L13.05 9.25 L12.45 10.68 L13.60 12.20 L12.20 13.60 L10.68 12.45 L9.25 13.05 L8.99 14.93 L7.01 14.93 L6.75 13.05 L5.32 12.45 L3.80 13.60 L2.40 12.20 L3.55 10.68 L2.95 9.25 L1.07 8.99 L1.07 7.01 L2.95 6.75 L3.55 5.32 L2.40 3.80 L3.80 2.40 L5.32 3.55 L6.75 2.95 L7.01 1.07 L8.99 1.07 L9.25 2.95 L10.68 3.55 L12.20 2.40 L13.60 3.80 L12.45 5.32Z\"/><circle cx=\"8\" cy=\"8\" r=\"2.2\"/></svg>",
  "exp-params-panel": "<svg class=\"ico\" viewBox=\"0 0 16 16\" aria-hidden=\"true\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M6 1.8h4M6.6 1.8v4.4L3 13a1.3 1.3 0 0 0 1.2 1.8h7.6A1.3 1.3 0 0 0 13 13L9.4 6.2V1.8M4.6 10h6.8\"/></svg>",
  "data-table-panel": "<svg class=\"ico\" viewBox=\"0 0 16 16\" aria-hidden=\"true\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M2.5 3.5h11v9h-11zM2.5 6.5h11M2.5 9.5h11M6.5 3.5v9\"/></svg>"
};

// Iconos de reproducir / pausar (SVG de trazo simple, sin emojis)
const ICON_PLAY = '<svg class="ico" viewBox="0 0 16 16" aria-hidden="true" fill="currentColor" stroke="none" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 2.5v11l9-5.5z"/></svg>';
const ICON_PAUSE = '<svg class="ico" viewBox="0 0 16 16" aria-hidden="true" fill="currentColor" stroke="none" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 2.5h3v11H4zM9 2.5h3v11H9z"/></svg>';

class PhysicsSandboxApp {
  constructor() {
    this.canvas = document.getElementById("canvas");
    this.engine = new PhysicsEngine();
    // Estado inicial: lienzo en blanco, sin sistema de referencia visible (se activa desde Referencia)
    const rfInit = this.engine.referenceFrame;
    if (rfInit) {
      rfInit.showAxes = false;
      rfInit.showGrid = false;
      rfInit.showPotentialZero = false;
      rfInit.showCursorCoords = false;
    }
    this.renderer = new Renderer(this.canvas);
    // Objetos perdidos en el vacío (hoja infinita): se quitan de la selección y de las listas
    this.engine.onNodeLost = (node) => {
      if (this.input && this.input.selectedEntity === node) this.input.selectEntity(null);
      if (this.input && this.input.hoveredNode === node) this.input.hoveredNode = null;
      if (this.graph) this.graph.updateTargetList();
      if (this.tableManager) this.tableManager.updateTargetList();
    };
    // El motor y el dibujo comparten la misma hoja (finita o infinita)
    this.renderer.sheet = this.engine.sheet;
    let infinitePref = FEATURES.infiniteSheet;
    try {
      const saved = localStorage.getItem("lab.infiniteSheet");
      if (saved === "0" || saved === "1") infinitePref = saved === "1";
    } catch (e) { /* almacenamiento no disponible */ }
    this.engine.setInfiniteSheet(infinitePref);
    this.renderer.camera.minZoom = infinitePref ? 0.2 : 0.45;
    this.input = new InputController(
      this.canvas,
      this.engine,
      (activeTool) => this.syncToolbarUI(activeTool),
      this.renderer
    );
    this.tableManager = new DataTableManager(this.engine, this.input, this);
    this.editingEntity = null;
    this.input.onZoomChange = (zoom) => {
      this.updateZoomUI(zoom);
    };
    this.input.onEntityDoubleClicked = (entity) => this.openInspector(entity);
    this.input.onEntityPropertyChange = (entity) => {
      this.updateInspectorValues(entity);
    };
    this.input.onReferenceFrameChange = (rf) => {
      this.updateReferenceFrameUI();
      this.updateTelemetry();
      if (this.input.selectedEntity) {
        this.updateInspectorValues(this.input.selectedEntity);
      }
    };
    this.input.onCursorWorldMove = (pos) => {
      this.updateCursorCoordinates(pos);
    };
    this.hasModifiedSetup = false;

    this.input.onSceneModified = () => {
      this.hasModifiedSetup = true;
      if (this.engine.isPaused) {
        this.engine.saveSnapshot();
      }
      this.updateDynamicParametersUI();
      if (this.tableManager) this.tableManager.updateTargetList();
      if (this.graph) this.graph.updateTargetList();
    };

    this.lastTime = performance.now();
    this.fixedDelta = 1 / 60;
    this.isRewinding = false;

    this.initDOM();
    installLabUI(this);
    // Idioma de la interfaz (español por defecto; inglés desde Configuración)
    I18N.init();
    // Sin montaje predeterminado: el laboratorio arranca con el lienzo vacío
    this.engine.saveSnapshot();
    this.centerView();
    this.updateZoomUI(this.renderer.camera.zoom);
    if (this.tableManager) this.tableManager.updateTargetList();
    if (this.graph) this.graph.updateTargetList();
    this.showWelcome();

    const urlParams = typeof window !== "undefined" && window.location ? new URLSearchParams(window.location.search) : null;
    if (urlParams) {
      if (urlParams.get("scene") === "horizontal") {
        this.engine.clear();
        const anchor = new Anchor({ position: new Vector2D(350, 380), hatchAngle: Math.PI });
        const mass = new Body({ position: new Vector2D(650, 380), mass: 2.0 });
        const spring = new Spring(anchor, mass, { stiffness: 35, damping: 0, restLength: 210 });
        this.engine.addNode(anchor);
        this.engine.addNode(mass);
        this.engine.addConnector(spring);
        this.engine.saveSnapshot();
        this.input.selectEntity(spring);
        this.openInspector(spring);
      } else if (urlParams.get("pendulum") === "1") {
        this.setupSimplePendulumScene();
      } else if (this.engine.nodes.length > 0) {
        if (urlParams.get("selectAnchor") === "1") {
          this.input.selectEntity(this.engine.nodes[0]);
          this.openInspector(this.engine.nodes[0]);
        } else if (urlParams.get("selectBody") === "1") {
          const body = this.engine.nodes.find((n) => n.type === "body");
          if (body) {
            this.input.selectEntity(body);
            this.openInspector(body);
          }
        } else if (urlParams.get("selectSpring") === "1") {
          const spring = this.engine.connectors.find((c) => c.type === "spring");
          if (spring) {
            this.input.selectEntity(spring);
            this.openInspector(spring);
          }
        }
      }

      if (urlParams.get("table") === "1" && this.tableManager && FEATURES.dataTable) {
        this.tableManager.open();
        if (urlParams.get("tabulate") === "1") {
          setTimeout(() => {
            this.tableManager.generateFromHistory();
          }, 1400);
        }
      }

      if (urlParams.get("exp")) {
        this.loadExperiment(urlParams.get("exp"));
      }

      if (urlParams.get("refFrame") === "1") {
        const btnRef = document.getElementById("btn-tool-ref-frame");
        if (btnRef) btnRef.click();
      }
    }

    // Estado inicial: simulación en pausa (se inicia con ▶ o la barra espaciadora)
    this.pauseSimulation();
    this.startLoop();
  }

  setupDefaultScene() {
    const cx = this.engine.sheet ? Math.floor(this.engine.sheet.width / 2) : 700;
    const mRail = new MotorizedSlider({
      railCenter: new Vector2D(cx, 240),
      railLength: 460,
      railAngle: 0,
      mass: 8.0,
      motorSpeed: 1.5,
      motorAmplitude: 0.90
    });
    const bob = new Body({
      position: new Vector2D(cx, 420),
      mass: 2.0,
      radius: 20
    });
    const rod = new Rod(mRail, bob, { length: 180 });
    this.engine.addNode(mRail);
    this.engine.addNode(bob);
    this.engine.addConnector(rod);
  }

  setupSimplePendulumScene() {
    this.engine.clear();
    const cx = this.engine.sheet ? Math.floor(this.engine.sheet.width / 2) : 700;
    const cy = 200;
    const lengthPx = 200; // 2.0 m a 100 px/m
    const angleInitDeg = 45; // Ángulo inicial de 45°
    const angleRad = (angleInitDeg * Math.PI) / 180;

    const anchor = new Anchor({
      position: new Vector2D(cx, cy),
      radius: 12
    });

    const bobX = cx + lengthPx * Math.sin(angleRad);
    const bobY = cy + lengthPx * Math.cos(angleRad);

    const bob = new Body({
      position: new Vector2D(bobX, bobY),
      mass: 2.0,
      radius: 20
    });

    const rope = new Rope(anchor, bob, { length: lengthPx });

    this.engine.addNode(anchor);
    this.engine.addNode(bob);
    this.engine.addConnector(rope);

    // Configurar sistema de referencia:
    // El punto más bajo de la trayectoria es Y = cy + lengthPx = 400
    const lowestY = cy + lengthPx;
    if (this.engine.referenceFrame) {
      this.engine.referenceFrame.setOrigin(cx, lowestY);
      this.engine.referenceFrame.setPotentialZeroY(lowestY);
      this.updateReferenceFrameUI();
    }

    // Configurar parámetros ideales (sin amortiguamiento) para conservación perfecta de energía
    this.engine.damping = 0;
    const sliderDamping = document.getElementById("slider-damping");
    const valDamping = document.getElementById("val-damping");
    if (sliderDamping) sliderDamping.value = 0;
    if (valDamping) valDamping.textContent = "0.00 N·s/m";

    // La escena arranca en pausa con el tiempo en 0
    this.pauseSimulation();
    this.engine.simulationTime = 0;
    this.engine.history = [];
    this.engine.historyIndex = -1;
    this.updateTimelineUI();
    this.updateDynamicParametersUI();

    // Seleccionar el péndulo para el inspector y la tabla
    this.input.selectedEntity = rope;
    if (this.tableManager) {
      this.tableManager.updateTargetList();
      this.tableManager.selectedTargetId = rope.id;
      const select = document.getElementById("table-target-select");
      if (select) select.value = rope.id;
      this.tableManager.updateColumns();
      this.tableManager.clearTable();
    }

    this.updateInspectorValues(rope);
    this.updateTelemetry();
    this.renderer.render(this.engine, this.input);
  }

  setupAtwoodMachineScene() {
    this.engine.clear();
    const cx = this.engine.sheet ? Math.floor(this.engine.sheet.width / 2) : 700;
    const cy = 200;
    const r = 24;

    // Polea fija anclada al techo
    const pulley = new Pulley({
      position: new Vector2D(cx, cy),
      isStatic: true,
      radius: r,
      mountAngle: -Math.PI / 2
    });

    // Masa 1 a la izquierda: m1 = 2.0 kg
    const mass1 = new Body({
      position: new Vector2D(cx - r, cy + 180),
      mass: 2.0,
      radius: 20
    });

    // Masa 2 a la derecha: m2 = 3.0 kg
    const mass2 = new Body({
      position: new Vector2D(cx + r, cy + 120),
      mass: 3.0,
      radius: 20
    });

    // Cuerda continua pasando por la polea fija
    const totalLen = (180) + (120);
    const rope = new PulleyRope(mass1, pulley, mass2, { length: totalLen });

    this.engine.addNode(pulley);
    this.engine.addNode(mass1);
    this.engine.addNode(mass2);
    this.engine.addConnector(rope);

    // Sistema de referencia
    if (this.engine.referenceFrame) {
      this.engine.referenceFrame.setOrigin(cx, cy + 200);
      this.engine.referenceFrame.setPotentialZeroY(cy + 300);
      this.updateReferenceFrameUI();
    }

    this.engine.damping = 0;
    const sliderDamping = document.getElementById("slider-damping");
    const valDamping = document.getElementById("val-damping");
    if (sliderDamping) sliderDamping.value = 0;
    if (valDamping) valDamping.textContent = "0.00 N·s/m";

    this.pauseSimulation();
    this.engine.simulationTime = 0;
    this.engine.history = [];
    this.engine.historyIndex = -1;
    this.updateTimelineUI();
    this.updateDynamicParametersUI();

    this.input.selectedEntity = rope;
    if (this.tableManager) {
      this.tableManager.updateTargetList();
      this.tableManager.selectedTargetId = rope.id;
      const select = document.getElementById("table-target-select");
      if (select) select.value = rope.id;
      this.tableManager.updateColumns();
      this.tableManager.clearTable();
    }

    this.updateInspectorValues(rope);
    this.updateTelemetry();
    this.renderer.render(this.engine, this.input);
  }

  setupMovablePulleyScene() {
    this.engine.clear();
    const cx = this.engine.sheet ? Math.floor(this.engine.sheet.width / 2) : 700;
    const cy = 180;

    // Soporte fijo en el techo a la izquierda
    const ceilingAnchor = new Anchor({
      position: new Vector2D(cx - 50, cy),
      hatchAngle: -Math.PI / 2
    });

    // Polea móvil suspendida con carga
    const movablePulley = new Pulley({
      position: new Vector2D(cx, cy + 180),
      isStatic: false,
      mass: 0.5,
      radius: 22
    });

    // Carga suspendida de la polea móvil: 3.5 kg (carga total = 4.0 kg)
    const loadMass = new Body({
      position: new Vector2D(cx, cy + 260),
      mass: 3.5,
      radius: 22
    });
    const rod = new Rod(movablePulley, loadMass, { length: 80 });

    // Masa de contrapeso / esfuerzo a la derecha: m = 2.5 kg (para levantar carga de 4.0 kg con ventaja 2:1)
    const effortMass = new Body({
      position: new Vector2D(cx + 60, cy + 80),
      mass: 2.5,
      radius: 20
    });

    // Cuerda continua de polea: Techo -> Polea Móvil -> Masa de Esfuerzo
    const d1 = ceilingAnchor.position.dist(movablePulley.position);
    const d2 = effortMass.position.dist(movablePulley.position);
    const rope = new PulleyRope(ceilingAnchor, movablePulley, effortMass, { length: d1 + d2 });

    this.engine.addNode(ceilingAnchor);
    this.engine.addNode(movablePulley);
    this.engine.addNode(loadMass);
    this.engine.addNode(effortMass);
    this.engine.addConnector(rod);
    this.engine.addConnector(rope);

    if (this.engine.referenceFrame) {
      this.engine.referenceFrame.setOrigin(cx, cy + 300);
      this.engine.referenceFrame.setPotentialZeroY(cy + 350);
      this.updateReferenceFrameUI();
    }

    this.engine.damping = 0;
    const sliderDamping = document.getElementById("slider-damping");
    const valDamping = document.getElementById("val-damping");
    if (sliderDamping) sliderDamping.value = 0;
    if (valDamping) valDamping.textContent = "0.00 N·s/m";

    this.pauseSimulation();
    this.engine.simulationTime = 0;
    this.engine.history = [];
    this.engine.historyIndex = -1;
    this.updateTimelineUI();
    this.updateDynamicParametersUI();

    this.input.selectedEntity = movablePulley;
    if (this.tableManager) {
      this.tableManager.updateTargetList();
      this.tableManager.selectedTargetId = movablePulley.id;
      const select = document.getElementById("table-target-select");
      if (select) select.value = movablePulley.id;
      this.tableManager.updateColumns();
      this.tableManager.clearTable();
    }

    this.updateInspectorValues(movablePulley);
    this.updateTelemetry();
    this.renderer.render(this.engine, this.input);
  }

  syncToolbarUI(activeTool) {
    const btnHand = document.getElementById("btn-tool-hand");
    const btnDelete = document.getElementById("btn-tool-delete");
    const btnAddToggle = document.getElementById("btn-add-toggle");
    const addToggleText = document.getElementById("add-toggle-text");
    const dropdown = document.getElementById("dropdown-add");

    // 1. Estado de la mano (Arrastrar): activa por defecto si no se agrega ni borra
    if (btnHand) {
      if (activeTool === "select") {
        btnHand.classList.add("active");
      } else {
        btnHand.classList.remove("active");
      }
    }

    // 2. Estado de borrar
    if (btnDelete) {
      if (activeTool === "delete") {
        btnDelete.classList.add("active");
      } else {
        btnDelete.classList.remove("active");
      }
    }

    // 3. Estado del menú de agregar objetos
    const isAdding = PLACEMENT_TOOLS.includes(activeTool) || CONNECTOR_TOOLS.includes(activeTool);
    if (btnAddToggle && addToggleText) {
      if (isAdding) {
        btnAddToggle.classList.add("active");
        const labels = {
          anchor: "Soporte Fijo",
          slider: "Riel",
          motorized_slider: "Riel Motorizado",
          mass: "Masa Libre",
          charged_mass: "Masa con Carga",
          pulley: "Polea Fija",
          mobile_pulley: "Polea Móvil",
          fixed_charge: "Carga Fija",
          attractor: "Astro Central",
          fluid: "Tanque de Fluido",
          particle: "Partícula Cargada",
          efield: "Placas Paralelas",
          bfield: "Campo Magnético",
          string: "Cuerda Tensa",
          ripple: "Cubeta de Ondas",
          launcher: "Lanzador",
          photogate: "Fotopuerta",
          ruler: "Cinta Métrica",
          capacitor: "Capacitor",
          spring: "Resorte",
          damper: "Amortiguador",
          rod: "Varilla",
          rope: "Cuerda"
        };
        addToggleText.textContent = labels[activeTool] || "Agregar";
      } else {
        btnAddToggle.classList.remove("active");
        addToggleText.textContent = "Agregar";
        if (dropdown) dropdown.classList.remove("is-open");
      }
    }

    // Resaltar ítem del dropdown si aplica
    const dropdownItems = document.querySelectorAll("#add-menu .dropdown-item");
    dropdownItems.forEach((item) => {
      if (item.dataset.tool === activeTool) {
        item.classList.add("active");
      } else {
        item.classList.remove("active");
      }
    });
  }

  initDOM() {
    this.initDropdown();
    this.initDraggablePanels();
    this.initZoomUI();

    // 1. Botón Mano (Arrastrar)
    const btnHand = document.getElementById("btn-tool-hand");
    if (btnHand) {
      btnHand.addEventListener("click", () => {
        this.input.setTool("select");
      });
    }

    // 2. Botón Borrar (Toggle)
    const btnDelete = document.getElementById("btn-tool-delete");
    if (btnDelete) {
      btnDelete.addEventListener("click", () => {
        if (this.input.activeTool === "delete") {
          this.input.setTool("select");
        } else {
          this.input.setTool("delete");
        }
      });
    }

    // 3. Sliders de parámetros físicos globales (entorno)
    const sliderG = document.getElementById("slider-gravity");
    const sliderC = document.getElementById("slider-damping");

    const valG = document.getElementById("val-gravity");
    const valC = document.getElementById("val-damping");

    if (sliderG && valG) {
      sliderG.addEventListener("input", (e) => {
        const val = parseFloat(e.target.value);
        this.engine.setGravity(val, this.engine.isPaused);
        valG.textContent = `${val.toFixed(2)} m/s²`;
        document.querySelectorAll("#gravity-presets .preset-btn").forEach((b) => b.classList.toggle("active", Math.abs(parseFloat(b.dataset.g) - val) < 0.005));
      });
    }

    if (sliderC && valC) {
      sliderC.addEventListener("input", (e) => {
        const val = parseFloat(e.target.value);
        this.engine.setDamping(val);
        valC.textContent = `${val.toFixed(2)} N·s/m`;
      });
    }

    // 4. Control de Escala Temporal (Cámara Lenta: 0.1x, 0.25x, 0.5x, 1.0x)
    const sliderTime = document.getElementById("slider-timescale");
    const valTime = document.getElementById("val-timescale");
    const timescalePresetBtns = document.querySelectorAll("#timescale-presets .preset-btn");

    const setTimeScale = (scale) => {
      if (isNaN(scale) || scale <= 0) return;
      this.engine.setTimeScale(scale);
      if (sliderTime) sliderTime.value = scale.toFixed(2);
      if (valTime) valTime.textContent = `${scale.toFixed(2)}x`;
      timescalePresetBtns.forEach((btn) => {
        const bScale = parseFloat(btn.dataset.scale);
        if (!isNaN(bScale)) {
          btn.classList.toggle("active", Math.abs(bScale - scale) < 0.01);
        }
      });
    };

    if (sliderTime) {
      sliderTime.addEventListener("input", (e) => {
        const val = parseFloat(e.target.value);
        if (!isNaN(val)) setTimeScale(val);
      });
    }

    timescalePresetBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const scale = parseFloat(btn.dataset.scale);
        if (!isNaN(scale)) setTimeScale(scale);
      });
    });

    // 5. Scrubber de Línea de Tiempo (Historial de movimiento)
    const sliderTimeline = document.getElementById("slider-timeline");
    if (sliderTimeline) {
      sliderTimeline.addEventListener("input", (e) => {
        this.pauseSimulation();
        const idx = parseInt(e.target.value, 10);
        this.engine.seekHistoryIndex(idx);
        this.renderer.render(this.engine, this.input);
        this.updateTelemetry();
        this.updateTimelineUI();
      });
    }

    // 6. Botones de Transporte Temporal
    const btnPause = document.getElementById("btn-pause");
    const btnRewind = document.getElementById("btn-rewind");
    const btnStepBack = document.getElementById("btn-step-back");
    const btnStep = document.getElementById("btn-step");
    const btnResetState = document.getElementById("btn-reset-state");

    if (btnPause) {
      btnPause.addEventListener("click", () => this.togglePause());
    }

    if (btnRewind) {
      btnRewind.addEventListener("click", () => this.toggleRewind());
    }

    if (btnStepBack) {
      btnStepBack.addEventListener("click", () => this.doStepBack());
    }

    if (btnStep) {
      btnStep.addEventListener("click", () => this.doStepForward());
    }

    if (btnResetState) {
      btnResetState.addEventListener("click", () => this.doResetState());
    }

    // 7. Botón Limpiar Lienzo
    const btnClear = document.getElementById("btn-clear");
    if (btnClear) {
      btnClear.addEventListener("click", () => {
        this.engine.clear();
        this.pauseSimulation();
        this.hasModifiedSetup = true;
        if (this.graph) {
          this.graph.updateTargetList();
          this.graph.clear();
        }
        if (this.showWelcome) this.showWelcome();
        this.input.selectedNodeA = null;
        this.input.setTool("select");
        this.updateDynamicParametersUI();
        this.updateTimelineUI();
        if (this.tableManager) {
          this.tableManager.updateTargetList();
          this.tableManager.clearTable();
        }
        this.renderer.render(this.engine, this.input);
        this.updateTelemetry();
      });
    }

    // 8. Ventana Cerrable de Inspección de Parámetros de Objeto (Doble clic)
    const btnCloseInspector = document.getElementById("btn-close-inspector");
    const btnDeleteInspector = document.getElementById("btn-insp-delete");
    const btnSpringLockX = document.getElementById("btn-spring-lock-x");
    const btnSpringLockY = document.getElementById("btn-spring-lock-y");

    const sliderAnchorAngle = document.getElementById("slider-insp-anchor-angle");
    const sliderAnchorWidth = document.getElementById("slider-insp-anchor-width");
    const btnAnchorRotateStep = document.getElementById("btn-insp-anchor-rotate");
    const anchorPresets = document.querySelectorAll("#inspector-anchor-presets .preset-btn");

    const sliderSelectedMass = document.getElementById("slider-insp-mass");
    const sliderSelectedRadius = document.getElementById("slider-insp-radius");
    const sliderSelectedStiffness = document.getElementById("slider-insp-stiffness");
    const sliderSelectedRestLength = document.getElementById("slider-insp-restlength");
    const sliderSelectedLength = document.getElementById("slider-insp-length");

    if (btnCloseInspector) {
      btnCloseInspector.addEventListener("click", () => this.closeInspector());
    }

    if (btnDeleteInspector) {
      btnDeleteInspector.addEventListener("click", () => {
        const ent = this.editingEntity || this.input.selectedEntity;
        if (!ent) return;
        this.closeInspector();
        this.input.selectEntity(null);
        if (ent.type === "spring2d") {
          this.input.removeLissajous(ent);
        } else if (this.engine.nodes.includes(ent)) {
          this.engine.removeNode(ent);
        } else if (this.engine.instruments.includes(ent)) {
          this.engine.removeInstrument(ent);
        } else {
          this.engine.removeConnector(ent);
        }
        this.hasModifiedSetup = true;
        if (this.engine.isPaused) this.engine.saveSnapshot();
        if (this.tableManager) this.tableManager.updateTargetList();
        if (this.graph) this.graph.updateTargetList();
        this.updateDynamicParametersUI();
        this.renderer.render(this.engine, this.input);
        this.updateTelemetry();
      });
    }

    // Bloqueo de Eje X del Resorte (guía vertical / oscilación puramente en Y)
    if (btnSpringLockX) {
      btnSpringLockX.addEventListener("click", () => {
        const ent = this.editingEntity || this.input.selectedEntity;
        if (ent && ent.type === "spring") {
          ent.setLockX(!ent.lockX);
          this.updateInspectorValues(ent);
          this.hasModifiedSetup = true;
          if (this.engine.isPaused) this.engine.saveSnapshot();
          this.renderer.render(this.engine, this.input);
        }
      });
    }

    // Bloqueo de Eje Y del Resorte (guía horizontal / oscilación acoplada 1D en X equilibrando gravedad)
    if (btnSpringLockY) {
      btnSpringLockY.addEventListener("click", () => {
        const ent = this.editingEntity || this.input.selectedEntity;
        if (ent && ent.type === "spring") {
          ent.setLockY(!ent.lockY);
          if (ent.lockY && Math.abs(ent.currentLength - ent.restLength) < 2) {
            // Si estaba en equilibrio estático exacto, calibrar L0 para proporcionar elongación inicial
            ent.restLength = Math.max(50, Math.round(ent.currentLength * 0.75));
          }
          this.updateInspectorValues(ent);
          this.hasModifiedSetup = true;
          if (this.engine.isPaused) this.engine.saveSnapshot();
          this.renderer.render(this.engine, this.input);
        }
      });
    }

    // Orientación del soporte: Presets rápidos
    anchorPresets.forEach((btn) => {
      btn.addEventListener("click", () => {
        const ent = this.editingEntity || this.input.selectedEntity;
        if (ent && ent.type === "anchor") {
          const deg = parseFloat(btn.dataset.angle);
          if (!isNaN(deg)) {
            ent.hatchAngle = deg * Math.PI / 180;
            this.updateInspectorValues(ent);
            this.hasModifiedSetup = true;
            if (this.engine.isPaused) this.engine.saveSnapshot();
            this.renderer.render(this.engine, this.input);
          }
        }
      });
    });

    // Orientación del soporte: Slider de ángulo continuo
    if (sliderAnchorAngle) {
      sliderAnchorAngle.addEventListener("input", (e) => {
        const ent = this.editingEntity || this.input.selectedEntity;
        if (ent && ent.type === "anchor") {
          const deg = parseFloat(e.target.value);
          ent.hatchAngle = deg * Math.PI / 180;
          this.updateInspectorValues(ent);
          this.hasModifiedSetup = true;
          if (this.engine.isPaused) this.engine.saveSnapshot();
          this.renderer.render(this.engine, this.input);
        }
      });
    }

    // Orientación del soporte: Botón de giro por pasos (+45°)
    if (btnAnchorRotateStep) {
      btnAnchorRotateStep.addEventListener("click", () => {
        this.rotateSelectedAnchor(Math.PI / 4);
      });
    }

    // Ancho de placa del soporte
    if (sliderAnchorWidth) {
      sliderAnchorWidth.addEventListener("input", (e) => {
        const ent = this.editingEntity || this.input.selectedEntity;
        if (ent && ent.type === "anchor") {
          ent.hatchWidth = parseInt(e.target.value, 10);
          this.updateInspectorValues(ent);
          this.hasModifiedSetup = true;
          if (this.engine.isPaused) this.engine.saveSnapshot();
          this.renderer.render(this.engine, this.input);
        }
      });
    }

    // Masa seleccionada
    if (sliderSelectedMass) {
      sliderSelectedMass.addEventListener("input", (e) => {
        const ent = this.editingEntity || this.input.selectedEntity;
        if (ent && ent.type === "body") {
          const val = parseFloat(e.target.value);
          ent.setMass(val, this.engine.isPaused);
          this.updateInspectorValues(ent);
          this.hasModifiedSetup = true;
          if (this.engine.isPaused) this.engine.saveSnapshot();
          this.renderer.render(this.engine, this.input);
          this.updateTelemetry();
        }
      });
    }

    // Radio de la masa seleccionada
    if (sliderSelectedRadius) {
      sliderSelectedRadius.addEventListener("input", (e) => {
        const ent = this.editingEntity || this.input.selectedEntity;
        if (ent && ent.type === "body") {
          const val = parseInt(e.target.value, 10);
          ent.radius = val;
          this.updateInspectorValues(ent);
          this.hasModifiedSetup = true;
          if (this.engine.isPaused) this.engine.saveSnapshot();
          this.renderer.render(this.engine, this.input);
        }
      });
    }

    // Rigidez del resorte seleccionado
    if (sliderSelectedStiffness) {
      sliderSelectedStiffness.addEventListener("input", (e) => {
        const ent = this.editingEntity || this.input.selectedEntity;
        if (ent && ent.type === "spring") {
          const val = parseFloat(e.target.value);
          if (ent.setStiffness) ent.setStiffness(val, this.engine.isPaused);
          else ent.stiffness = val;
          this.updateInspectorValues(ent);
          this.hasModifiedSetup = true;
          if (this.engine.isPaused) this.engine.saveSnapshot();
          this.renderer.render(this.engine, this.input);
        }
      });
    }

    // Longitud natural del resorte seleccionado
    if (sliderSelectedRestLength) {
      sliderSelectedRestLength.addEventListener("input", (e) => {
        const ent = this.editingEntity || this.input.selectedEntity;
        if (ent && ent.type === "spring") {
          const val = parseFloat(e.target.value);
          if (ent.setRestLength) ent.setRestLength(val, this.engine.isPaused);
          else ent.restLength = val;
          this.updateInspectorValues(ent);
          this.hasModifiedSetup = true;
          if (this.engine.isPaused) this.engine.saveSnapshot();
          this.renderer.render(this.engine, this.input);
        }
      });
    }

    // Longitud nominal de varilla o cuerda seleccionada
    if (sliderSelectedLength) {
      sliderSelectedLength.addEventListener("input", (e) => {
        const ent = this.editingEntity || this.input.selectedEntity;
        if (ent && (ent.type === "rod" || ent.type === "rope")) {
          const val = parseFloat(e.target.value);
          if (ent.setLength) ent.setLength(val, this.engine.isPaused);
          else ent.length = val;
          if (this.engine.isPaused) {
            this.engine.solveConstraints(false);
            this.engine.saveSnapshot();
          }
          this.updateInspectorValues(ent);
          this.hasModifiedSetup = true;
          this.renderer.render(this.engine, this.input);
        }
      });
    }

    // Propiedades del Riel con Plataforma Deslizante (Slider)
    const sliderSelectedSliderMass = document.getElementById("slider-insp-slider-mass");
    if (sliderSelectedSliderMass) {
      sliderSelectedSliderMass.addEventListener("input", (e) => {
        const ent = this.editingEntity || this.input.selectedEntity;
        if (ent && ent.type === "slider") {
          ent.setMass(parseFloat(e.target.value), this.engine.isPaused);
          this.updateInspectorValues(ent);
          this.hasModifiedSetup = true;
          if (this.engine.isPaused) this.engine.saveSnapshot();
          this.renderer.render(this.engine, this.input);
        }
      });
    }

    const sliderRailLength = document.getElementById("slider-insp-rail-length");
    if (sliderRailLength) {
      sliderRailLength.addEventListener("input", (e) => {
        const ent = this.editingEntity || this.input.selectedEntity;
        if (ent && ent.type === "slider") {
          ent.setRailLength(parseFloat(e.target.value), this.engine.isPaused);
          this.updateInspectorValues(ent);
          this.hasModifiedSetup = true;
          if (this.engine.isPaused) this.engine.saveSnapshot();
          this.renderer.render(this.engine, this.input);
        }
      });
    }

    const sliderRailAngle = document.getElementById("slider-insp-rail-angle");
    if (sliderRailAngle) {
      sliderRailAngle.addEventListener("input", (e) => {
        const ent = this.editingEntity || this.input.selectedEntity;
        if (ent && ent.type === "slider") {
          const rad = parseFloat(e.target.value) * (Math.PI / 180);
          ent.setRailAngle(rad, this.engine.isPaused);
          this.updateInspectorValues(ent);
          this.hasModifiedSetup = true;
          if (this.engine.isPaused) this.engine.saveSnapshot();
          this.renderer.render(this.engine, this.input);
        }
      });
    }

    const railPresets = document.querySelectorAll("#inspector-rail-presets .preset-btn");
    railPresets.forEach((btn) => {
      btn.addEventListener("click", () => {
        const ent = this.editingEntity || this.input.selectedEntity;
        if (ent && ent.type === "slider") {
          const deg = parseFloat(btn.getAttribute("data-angle"));
          if (!isNaN(deg)) {
            ent.setRailAngle(deg * (Math.PI / 180), this.engine.isPaused);
            this.updateInspectorValues(ent);
            this.hasModifiedSetup = true;
            if (this.engine.isPaused) this.engine.saveSnapshot();
            this.renderer.render(this.engine, this.input);
          }
        }
      });
    });

    const btnRailRotate = document.getElementById("btn-insp-rail-rotate");
    if (btnRailRotate) {
      btnRailRotate.addEventListener("click", () => {
        const ent = this.editingEntity || this.input.selectedEntity;
        if (ent && ent.type === "slider") {
          let deg = Math.round((ent.railAngle || 0) * (180 / Math.PI)) + 45;
          if (isNaN(deg)) deg = 45;
          if (deg > 180) deg -= 360;
          ent.setRailAngle(deg * (Math.PI / 180), this.engine.isPaused);
          this.updateInspectorValues(ent);
          this.hasModifiedSetup = true;
          if (this.engine.isPaused) this.engine.saveSnapshot();
          this.renderer.render(this.engine, this.input);
        }
      });
    }

    const sliderRailFriction = document.getElementById("slider-insp-rail-friction");
    if (sliderRailFriction) {
      sliderRailFriction.addEventListener("input", (e) => {
        const ent = this.editingEntity || this.input.selectedEntity;
        if (ent && ent.type === "slider") {
          ent.railFriction = parseFloat(e.target.value);
          this.updateInspectorValues(ent);
          this.hasModifiedSetup = true;
          if (this.engine.isPaused) this.engine.saveSnapshot();
          this.renderer.render(this.engine, this.input);
        }
      });
    }

    const sliderRailRestitution = document.getElementById("slider-insp-rail-restitution");
    if (sliderRailRestitution) {
      sliderRailRestitution.addEventListener("input", (e) => {
        const ent = this.editingEntity || this.input.selectedEntity;
        if (ent && ent.type === "slider") {
          ent.restitution = parseFloat(e.target.value);
          this.updateInspectorValues(ent);
          this.hasModifiedSetup = true;
          if (this.engine.isPaused) this.engine.saveSnapshot();
          this.renderer.render(this.engine, this.input);
        }
      });
    }

    // Controles del motor para el Riel Motorizado
    const sliderMotorSpeed = document.getElementById("slider-insp-motor-speed");
    if (sliderMotorSpeed) {
      sliderMotorSpeed.addEventListener("input", (e) => {
        const ent = this.editingEntity || this.input.selectedEntity;
        if (ent && ent.isMotorized) {
          ent.setMotorSpeed(parseFloat(e.target.value), this.engine.isPaused);
          this.updateInspectorValues(ent);
          this.hasModifiedSetup = true;
          if (this.engine.isPaused) this.engine.saveSnapshot();
          this.renderer.render(this.engine, this.input);
        }
      });
    }

    const sliderMotorAmp = document.getElementById("slider-insp-motor-amp");
    if (sliderMotorAmp) {
      sliderMotorAmp.addEventListener("input", (e) => {
        const ent = this.editingEntity || this.input.selectedEntity;
        if (ent && ent.isMotorized) {
          ent.setMotorAmplitude(parseFloat(e.target.value) / 100, this.engine.isPaused);
          this.updateInspectorValues(ent);
          this.hasModifiedSetup = true;
          if (this.engine.isPaused) this.engine.saveSnapshot();
          this.renderer.render(this.engine, this.input);
        }
      });
    }

    const btnMotorToggle = document.getElementById("btn-insp-motor-toggle");
    if (btnMotorToggle) {
      btnMotorToggle.addEventListener("click", () => {
        const ent = this.editingEntity || this.input.selectedEntity;
        if (ent && ent.isMotorized) {
          ent.setMotorEnabled(!ent.motorEnabled);
          this.updateInspectorValues(ent);
          this.hasModifiedSetup = true;
          if (this.engine.isPaused) this.engine.saveSnapshot();
          this.renderer.render(this.engine, this.input);
        }
      });
    }

    // Controles de inspección de Polea (Fija / Móvil)
    const btnPulleyToggleStatic = document.getElementById("btn-insp-pulley-toggle-static");
    if (btnPulleyToggleStatic) {
      btnPulleyToggleStatic.addEventListener("click", () => {
        const ent = this.editingEntity || this.input.selectedEntity;
        if (ent && ent.type === "pulley") {
          ent.setStatic(!ent.isStatic);
          this.updateInspectorValues(ent);
          this.hasModifiedSetup = true;
          if (this.engine.isPaused) this.engine.saveSnapshot();
          this.renderer.render(this.engine, this.input);
        }
      });
    }

    const sliderPulleyMass = document.getElementById("slider-insp-pulley-mass");
    if (sliderPulleyMass) {
      sliderPulleyMass.addEventListener("input", (e) => {
        const ent = this.editingEntity || this.input.selectedEntity;
        if (ent && ent.type === "pulley" && !ent.isStatic) {
          ent.setMass(parseFloat(e.target.value), this.engine.isPaused);
          this.updateInspectorValues(ent);
          this.hasModifiedSetup = true;
          if (this.engine.isPaused) this.engine.saveSnapshot();
          this.renderer.render(this.engine, this.input);
        }
      });
    }

    const sliderPulleyRadius = document.getElementById("slider-insp-pulley-radius");
    if (sliderPulleyRadius) {
      sliderPulleyRadius.addEventListener("input", (e) => {
        const ent = this.editingEntity || this.input.selectedEntity;
        if (ent && ent.type === "pulley") {
          ent.radius = parseFloat(e.target.value);
          this.updateInspectorValues(ent);
          this.hasModifiedSetup = true;
          if (this.engine.isPaused) this.engine.saveSnapshot();
          this.renderer.render(this.engine, this.input);
        }
      });
    }

    const sliderPulleyAngle = document.getElementById("slider-insp-pulley-angle");
    if (sliderPulleyAngle) {
      sliderPulleyAngle.addEventListener("input", (e) => {
        const ent = this.editingEntity || this.input.selectedEntity;
        if (ent && ent.type === "pulley") {
          ent.mountAngle = parseFloat(e.target.value) * (Math.PI / 180);
          this.updateInspectorValues(ent);
          this.hasModifiedSetup = true;
          if (this.engine.isPaused) this.engine.saveSnapshot();
          this.renderer.render(this.engine, this.input);
        }
      });
    }

    const btnPulleyRotate = document.getElementById("btn-insp-pulley-rotate");
    if (btnPulleyRotate) {
      btnPulleyRotate.addEventListener("click", () => {
        const ent = this.editingEntity || this.input.selectedEntity;
        if (ent && ent.type === "pulley") {
          let deg = Math.round((ent.mountAngle || -Math.PI / 2) * (180 / Math.PI)) + 45;
          if (deg > 180) deg -= 360;
          ent.mountAngle = deg * (Math.PI / 180);
          this.updateInspectorValues(ent);
          this.hasModifiedSetup = true;
          if (this.engine.isPaused) this.engine.saveSnapshot();
          this.renderer.render(this.engine, this.input);
        }
      });
    }

    const pulleyPresets = document.querySelectorAll("#inspector-pulley-presets .preset-btn");
    pulleyPresets.forEach((btn) => {
      btn.addEventListener("click", () => {
        const ent = this.editingEntity || this.input.selectedEntity;
        if (ent && ent.type === "pulley") {
          const deg = parseFloat(btn.dataset.angle);
          if (!isNaN(deg)) {
            ent.mountAngle = deg * (Math.PI / 180);
            this.updateInspectorValues(ent);
            this.hasModifiedSetup = true;
            if (this.engine.isPaused) this.engine.saveSnapshot();
            this.renderer.render(this.engine, this.input);
          }
        }
      });
    });

    const sliderPulleyRopeLen = document.getElementById("slider-insp-pulley-rope-len");
    if (sliderPulleyRopeLen) {
      sliderPulleyRopeLen.addEventListener("input", (e) => {
        const ent = this.editingEntity || this.input.selectedEntity;
        if (ent && (ent.type === "pulley_rope" || ent.type === "rope")) {
          const val = parseFloat(e.target.value);
          if (ent.setLength) ent.setLength(val, this.engine.isPaused);
          else ent.length = val;
          if (this.engine.isPaused) {
            this.engine.solveConstraints(false);
            this.engine.saveSnapshot();
          }
          this.updateInspectorValues(ent);
          this.hasModifiedSetup = true;
          this.renderer.render(this.engine, this.input);
        }
      });
    }

    // Inicializar Gestor de Tabla de Datos Temporales
    if (this.tableManager) {
      this.tableManager.initDOM();
    }

    // Inicializar Sistema de Referencia Global
    this.initReferenceFrameUI();

    // Actualizar disponibilidad de parámetros en el inicio
    this.updateDynamicParametersUI();
    this.updateTimelineUI();

    // Atajos de teclado: Barra espaciadora para pausar y reanudar la simulación
    window.addEventListener("keydown", (e) => {
      const t = e.target;
      const typing = t && (t.tagName === "TEXTAREA" || (t.tagName === "INPUT" && !["range", "checkbox", "radio", "button"].includes(t.type)));
      if (e.code === "Space" && !typing) {
        e.preventDefault();
        this.togglePause();
      } else if (e.key === "Escape") {
        this.closeInspector();
        if (this.tableManager) this.tableManager.close();
        const panelRef = document.getElementById("reference-frame-panel");
        if (panelRef && !panelRef.classList.contains("is-hidden")) {
          panelRef.classList.add("is-hidden");
          const btnToolRef = document.getElementById("btn-tool-ref-frame");
          if (btnToolRef) btnToolRef.classList.remove("active");
        }
      }
    });

    // Ajuste responsivo del lienzo
    window.addEventListener("resize", () => {
      this.engine.bounds.width = this.renderer.width;
      this.engine.bounds.height = this.renderer.height;
    });
    this.engine.bounds.width = this.renderer.width;
    this.engine.bounds.height = this.renderer.height;
  }

  /**
   * Inicializa controles de navegación y zoom (Tablero Digital)
   */
  initZoomUI() {
    const btnIn = document.getElementById("btn-zoom-in");
    const btnOut = document.getElementById("btn-zoom-out");
    const btnReset = document.getElementById("btn-zoom-reset");

    const getCenter = () => {
      const rect = this.canvas.getBoundingClientRect();
      return { x: rect.width / 2, y: rect.height / 2 };
    };

    if (btnIn) {
      btnIn.addEventListener("click", () => {
        const c = getCenter();
        this.renderer.zoomAt(c.x, c.y, 1.25);
        this.updateZoomUI(this.renderer.camera.zoom);
      });
    }

    if (btnOut) {
      btnOut.addEventListener("click", () => {
        const c = getCenter();
        this.renderer.zoomAt(c.x, c.y, 0.8);
        this.updateZoomUI(this.renderer.camera.zoom);
      });
    }

    if (btnReset) {
      btnReset.addEventListener("click", () => {
        this.centerView();
        this.updateZoomUI(this.renderer.camera.zoom);
      });
    }
  }

  updateZoomUI(zoom) {
    const btnReset = document.getElementById("btn-zoom-reset");
    if (btnReset) {
      btnReset.textContent = `${Math.round(zoom * 100)}%`;
    }
  }

  centerView() {
    this.renderer.resetView();
    // Pantallas verticales (teléfonos): la hoja de 14 × 9 m quedaría diminuta; se encuadra el montaje
    const R = this.renderer;
    const W = R.width, H = R.height;
    // También en teléfonos en horizontal (poca altura): la hoja entera quedaría diminuta
    const shortLandscape = H < 520 && W > H;
    if (!(H > W * 1.15 || shortLandscape) || !this.input || !this.input.alignPointsOf) return;
    const pts = [];
    for (const n of this.engine.nodes) {
      const r = (n.radius || 20) + 40;
      pts.push({ x: n.position.x - r, y: n.position.y - r }, { x: n.position.x + r, y: n.position.y + r });
      if (n.type === "slider" && n.railCenter) {
        const L = (n.railLength || 300) / 2;
        pts.push({ x: n.railCenter.x - L, y: n.railCenter.y }, { x: n.railCenter.x + L, y: n.railCenter.y });
      }
    }
    for (const i of this.engine.instruments) {
      if (i.hidden) continue;
      if (i.layout) { const p = i.position; pts.push({ x: p.x - 340, y: p.y - 200 }, { x: p.x + 260, y: p.y + 200 }); continue; }
      // Lanzador: también su trayectoria prevista, para que el proyectil no salga de la vista al disparar
      if (typeof i.getMuzzle === "function" && typeof i.getDir === "function" && isFinite(i.speed)) {
        const m = i.getMuzzle(), d = i.getDir(), ppm = this.engine.pixelsPerMeter || 100;
        const g = (this.engine.gravity && this.engine.gravity.y) || 981;
        const sh = R.sheet; // hasta el suelo de la hoja (o un poco por debajo del lanzador)
        const yEnd = sh && isFinite(sh.height) ? sh.height - (sh.padding || 0) : i.position.y + 80;
        const vx = d.x * i.speed * ppm, vy = d.y * i.speed * ppm;
        for (let t = 0; t < 10; t += 0.05) {
          const x = m.x + vx * t, y = m.y + vy * t + 0.5 * g * t * t;
          pts.push({ x, y: y - 20 });
          if (t > 0 && y > yEnd) break;
        }
      }
      for (const p of this.input.alignPointsOf(i)) pts.push({ x: p.x - 40, y: p.y - 60 }, { x: p.x + 40, y: p.y + 60 });
    }
    if (pts.length < 2) return;
    const x0 = Math.min(...pts.map((p) => p.x)), x1 = Math.max(...pts.map((p) => p.x));
    const y0 = Math.min(...pts.map((p) => p.y)), y1 = Math.max(...pts.map((p) => p.y));
    const top = 70, bottom = shortLandscape ? 110 : 150; // barra de herramientas / barra de tiempo
    const z = Math.max(R.camera.minZoom, Math.min(1.4, (W - 24) / (x1 - x0), (H - top - bottom) / (y1 - y0)));
    R.camera.zoom = z;
    R.camera.x = W / 2 - (z * (x0 + x1)) / 2;
    R.camera.y = top + (H - top - bottom) / 2 - (z * (y0 + y1)) / 2;
    R._autoFit = false;
    R.clampCamera();
  }

  /**
   * Menú plegable para agregar objetos
   */
  initDropdown() {
    const dropdown = document.getElementById("dropdown-add");
    const toggleBtn = document.getElementById("btn-add-toggle");
    const items = document.querySelectorAll("#add-menu .dropdown-item");

    if (!dropdown || !toggleBtn) return;

    // Abrir/cerrar al hacer clic en el botón de toggle
    toggleBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      dropdown.classList.toggle("is-open");
      const isOpen = dropdown.classList.contains("is-open");
      toggleBtn.setAttribute("aria-expanded", isOpen);
    });

    // Seleccionar herramienta desde el menú plegable
    items.forEach((item) => {
      item.addEventListener("click", (e) => {
        e.stopPropagation();
        const tool = item.dataset.tool;
        if (tool) {
          this.input.setTool(tool);
        }
        dropdown.classList.remove("is-open");
        toggleBtn.setAttribute("aria-expanded", "false");
      });
    });

    // Cerrar al hacer clic en cualquier parte fuera del menú
    document.addEventListener("click", (e) => {
      if (!dropdown.contains(e.target)) {
        dropdown.classList.remove("is-open");
        toggleBtn.setAttribute("aria-expanded", "false");
      }
    });
  }

  /**
   * Ventanas flotantes deslizables por toda la pantalla y minimizables (Parámetros y Telemetría)
   */
  initDraggablePanels() {
    this.setupDraggableWindow("hud-panel", "panel-header", "btn-minimize-panel");
    this.setupDraggableWindow("telemetry-panel", "telemetry-header", "btn-minimize-telemetry");
    this.setupDraggableWindow("object-inspector-panel", "inspector-header", "btn-minimize-inspector");
    this.setupDraggableWindow("data-table-panel", "data-table-header", "btn-minimize-data-table");
    this.setupDraggableWindow("reference-frame-panel", "reference-frame-header", "btn-minimize-ref-frame");
  }

  /**
   * Altura mínima de una ventana flotante: nunca por debajo de la barra de herramientas
   * cuando se superpone con ella en horizontal (en el teléfono la barra ocupa todo el ancho).
   * Las ventanas sí pueden superponerse entre ellas.
   */
  panelMinTop(left, width) {
    const tb = document.querySelector(".toolbar");
    if (!tb) return 10;
    const r = tb.getBoundingClientRect();
    if (r.width && left < r.right && left + width > r.left) return Math.round(r.bottom + 6);
    return 10;
  }

  /**
   * En la app Android las ventanas pueden salirse de la pantalla por abajo: sólo su cabecera
   * (donde se arrastra y se hace doble toque para minimizar) debe quedar siempre visible.
   */
  panelsMayLeaveScreen() {
    const cap = typeof window !== "undefined" ? window.Capacitor : null;
    return !!(cap && typeof cap.isNativePlatform === "function" && cap.isNativePlatform());
  }

  /** Borde inferior útil para la cabecera: encima de la barra de control del tiempo si se superponen en horizontal */
  panelMaxBottom(left, width) {
    const H = window.innerHeight;
    const bar = document.querySelector(".time-bar");
    if (!bar) return H;
    const r = bar.getBoundingClientRect();
    if (r.width && r.height && left < r.right && left + width > r.left) return Math.min(H, Math.round(r.top - 4));
    return H;
  }

  /** Alto de la cabecera de una ventana (en una burbuja minimizada, la burbuja entera) */
  panelHeaderHeight(panel) {
    if (panel.classList.contains("is-minimized")) return panel.getBoundingClientRect().height;
    const h = panel.querySelector(".panel-header");
    return h ? h.getBoundingClientRect().height : 40;
  }

  /** Mantiene una ventana en pantalla y con la cabecera bajo la barra de herramientas */
  clampPanel(panel) {
    if (!panel || panel.classList.contains("is-hidden")) return;
    const W = window.innerWidth;
    const H = window.innerHeight;
    let r = panel.getBoundingClientRect();
    let left = Math.max(8, Math.min(W - 8 - r.width, r.left));
    const minTop = this.panelMinTop(left, r.width);
    if (this.panelsMayLeaveScreen()) {
      // App Android: la ventana conserva su alto y puede quedar cortada por abajo; la cabecera siempre se ve
      panel.style.maxHeight = "";
      panel.style.overflowY = "";
      const maxTop = Math.max(minTop, this.panelMaxBottom(left, r.width) - this.panelHeaderHeight(panel) - 4);
      const top = Math.max(minTop, Math.min(maxTop, r.top));
      if (Math.round(top) !== Math.round(r.top) || Math.round(left) !== Math.round(r.left)) {
        panel.style.left = `${Math.round(left)}px`;
        panel.style.top = `${Math.round(top)}px`;
        panel.style.right = "auto";
        panel.style.bottom = "auto";
      }
      return;
    }
    // Si no cabe en alto, se limita su altura y su contenido se desplaza
    const room = H - minTop - 8;
    if (!panel.classList.contains("is-minimized") && r.height > room) {
      panel.style.maxHeight = `${room}px`;
      panel.style.overflowY = "auto";
      r = panel.getBoundingClientRect();
    } else if (panel.classList.contains("is-minimized")) {
      panel.style.maxHeight = "";
      panel.style.overflowY = "";
    }
    const top = Math.max(minTop, Math.min(H - 8 - r.height, r.top));
    if (Math.round(top) !== Math.round(r.top) || Math.round(left) !== Math.round(r.left)) {
      panel.style.left = `${Math.round(left)}px`;
      panel.style.top = `${Math.round(top)}px`;
      panel.style.right = "auto";
      panel.style.bottom = "auto";
    }
  }

  setupDraggableWindow(panelId, headerId, btnMinimizeId) {
    const panel = document.getElementById(panelId);
    const header = document.getElementById(headerId);
    const btnMinimize = document.getElementById(btnMinimizeId);

    if (!panel || !header) return;

    // Minimizada, la ventana se reduce a una burbuja flotante con su icono (como las vistas emergentes
    // de las apps móviles): se arrastra a cualquier lugar y un toque la vuelve a abrir
    const left = header.querySelector(".panel-header-left") || header;
    if (!left.querySelector(".panel-bubble")) {
      const bubble = document.createElement("span");
      bubble.className = "panel-bubble";
      bubble.innerHTML = PANEL_ICONS[panelId] || PANEL_ICONS["hud-panel"];
      const t = header.querySelector(".panel-header-title");
      bubble.title = `${t ? t.textContent.trim() : "Ventana"} — toca para abrir`;
      left.prepend(bubble);
    }
    let lastToggle = 0;

    // --- 1. Lógica de Minimizar / Restaurar ---
    const toggleMinimize = (e) => {
      if (e) e.stopPropagation();
      // Un doble clic que sigue a un toque de restauración no debe volver a minimizar
      if (e && e.type === "dblclick" && performance.now() - lastToggle < 500) return;
      lastToggle = performance.now();
      const r0 = panel.getBoundingClientRect();
      const rightSide = r0.left + r0.width / 2 > window.innerWidth / 2;
      panel.classList.toggle("is-minimized");
      // Las ventanas del lado derecho se recogen hacia su borde derecho (y se abren hacia la izquierda)
      if (panel.classList.contains("is-minimized") && rightSide && panel.style.left) {
        panel.style.left = `${Math.round(r0.right - 44)}px`;
      }
      const isMin = panel.classList.contains("is-minimized");
      if (btnMinimize) {
        btnMinimize.textContent = isMin ? "□" : "—";
        btnMinimize.title = isMin ? "Restaurar ventana" : "Minimizar ventana";
        btnMinimize.setAttribute("aria-label", isMin ? "Restaurar ventana" : "Minimizar ventana");
      }
      // Al minimizar o restaurar, la ventana queda entera en pantalla y bajo la barra de herramientas
      requestAnimationFrame(() => {
        if (!isMin && rightSide && panel.style.left) {
          panel.style.left = `${Math.round(r0.right - panel.getBoundingClientRect().width)}px`;
        }
        this.clampPanel(panel);
      });
      // Tras la animación de tamaño (burbuja ↔ ventana) se vuelve a ajustar con las medidas finales
      setTimeout(() => this.clampPanel(panel), 320);
    };

    if (btnMinimize) {
      btnMinimize.addEventListener("click", toggleMinimize);
    }
    // Doble clic en la cabecera para minimizar/expandir
    header.addEventListener("dblclick", toggleMinimize);

    // Traer la ventana al frente (z-index) al interactuar con ella
    const bringToFront = () => {
      document.querySelectorAll(".hud-panel").forEach((p) => {
        p.style.zIndex = "30";
      });
      panel.style.zIndex = "35";
    };

    panel.addEventListener("pointerdown", () => bringToFront());

    // --- 2. Lógica de Desplazamiento por toda la pantalla (Draggable) ---
    let isDraggingPanel = false;
    let startPointerX = 0;
    let startPointerY = 0;
    let initialLeft = 0;
    let initialTop = 0;

    let movedPanel = false;
    const onPointerDown = (e) => {
      // Ignorar si se hace clic en botones de la cabecera
      if (e.target.closest("button") || e.target.closest(".badge")) return;

      isDraggingPanel = true;
      movedPanel = false;
      startPointerX = e.clientX;
      startPointerY = e.clientY;

      const rect = panel.getBoundingClientRect();
      initialLeft = rect.left;
      initialTop = rect.top;

      // Fijar posición exacta en coordenadas absolutas
      panel.style.right = "auto";
      panel.style.bottom = "auto";
      panel.style.left = `${initialLeft}px`;
      panel.style.top = `${initialTop}px`;
      header.style.cursor = "grabbing";
      bringToFront();

      window.addEventListener("pointermove", onPointerMove);
      window.addEventListener("pointerup", onPointerUp);
    };

    const onPointerMove = (e) => {
      if (!isDraggingPanel) return;

      const deltaX = e.clientX - startPointerX;
      const deltaY = e.clientY - startPointerY;
      if (Math.hypot(deltaX, deltaY) > 5) movedPanel = true;

      let newLeft = initialLeft + deltaX;
      let newTop = initialTop + deltaY;

      // Limitar dentro de los bordes visibles de la pantalla
      const panelWidth = panel.offsetWidth;
      const panelHeight = panel.offsetHeight;
      const maxLeft = Math.max(10, window.innerWidth - panelWidth - 10);
      // En la app Android la ventana puede salir por abajo dejando visible sólo su cabecera
      const maxTop = this.panelsMayLeaveScreen()
        ? this.panelMaxBottom(Math.max(10, Math.min(maxLeft, newLeft)), panelWidth) - this.panelHeaderHeight(panel) - 4
        : Math.max(10, window.innerHeight - panelHeight - 10);

      newLeft = Math.max(10, Math.min(maxLeft, newLeft));
      // La cabecera nunca pasa por detrás de la barra de herramientas
      const minTop = this.panelMinTop(newLeft, panelWidth);
      newTop = Math.max(minTop, Math.min(Math.max(minTop, maxTop), newTop));

      panel.style.left = `${newLeft}px`;
      panel.style.top = `${newTop}px`;
    };

    const onPointerUp = () => {
      if (isDraggingPanel) {
        isDraggingPanel = false;
        header.style.cursor = "grab";
        window.removeEventListener("pointermove", onPointerMove);
        window.removeEventListener("pointerup", onPointerUp);
        // Burbuja: un toque sin arrastrar la abre
        if (!movedPanel && panel.classList.contains("is-minimized")) toggleMinimize();
      }
    };

    header.addEventListener("pointerdown", onPointerDown);

    // Al abrirse (o cambiar de tamaño la pantalla) también se mantiene bajo la barra de herramientas
    if (typeof MutationObserver !== "undefined") {
      let wasHidden = panel.classList.contains("is-hidden");
      new MutationObserver(() => {
        const hidden = panel.classList.contains("is-hidden");
        if (wasHidden && !hidden) requestAnimationFrame(() => this.clampPanel(panel));
        wasHidden = hidden;
      }).observe(panel, { attributes: true, attributeFilter: ["class"] });
    }
    window.addEventListener("resize", () => requestAnimationFrame(() => this.clampPanel(panel)));
  }


  /**
   * Detecta y actualiza dinámicamente qué parámetros pueden variarse en el HUD
   */
  updateDynamicParametersUI() {
    const params = this.engine.getDetectableParameters();

    const groupGravity = document.getElementById("group-gravity");
    const groupDamping = document.getElementById("group-damping");
    const emptyNotice = document.getElementById("params-empty-notice");
    const title = document.getElementById("params-section-title");

    // 1. Mostrar/Ocultar parámetro de gravedad global según la presencia de masas móviles
    if (groupGravity) {
      groupGravity.classList.toggle("is-hidden", !params.canVaryGravity);
    }

    // 2. Mostrar/Ocultar amortiguamiento (c) siempre que haya cuerpos con movimiento en el sistema
    if (groupDamping) {
      groupDamping.classList.toggle("is-hidden", !params.canVaryDamping);
    }

    // 2b. Choques y rozamiento con el suelo (sólo con masas libres)
    ["group-restitution", "group-floor-friction", "group-collisions"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.classList.toggle("is-hidden", !params.canVaryCollisions);
    });

    // 3. Aviso de estado vacío y contador dinámico de parámetros globales activos
    const totalActive = (params.canVaryGravity ? 1 : 0) +
                        (params.canVaryDamping ? 1 : 0) +
                        (params.canVaryCollisions ? 3 : 0);

    if (emptyNotice) {
      emptyNotice.classList.toggle("is-hidden", totalActive > 0);
    }

    if (title) title.textContent = "Parámetros globales";
    // Parámetros propios del experimento cargado (p. ej. número de masas), en lab_ui.js
    if (this.renderExpParams) this.renderExpParams();
  }

  /**
   * Rota el soporte actualmente seleccionado o en edición (por defecto +45°)
   */
  rotateSelectedAnchor(deltaAngle = Math.PI / 4) {
    const ent = this.editingEntity || this.input.selectedEntity;
    if (ent && ent.type === "anchor") {
      let cur = (ent.hatchAngle !== undefined ? ent.hatchAngle : -Math.PI / 2) + deltaAngle;
      while (cur > Math.PI) cur -= 2 * Math.PI;
      while (cur < -Math.PI) cur += 2 * Math.PI;
      ent.hatchAngle = cur;
      this.updateInspectorValues(ent);
      this.hasModifiedSetup = true;
      if (this.engine.isPaused) this.engine.saveSnapshot();
      this.renderer.render(this.engine, this.input);
    }
  }

  /**
   * Despliega la ventana/menú cerrable de inspección y edición de parámetros específicos del objeto
   */
  openInspector(entity) {
    if (!entity) return;
    this.editingEntity = entity;
    const panel = document.getElementById("object-inspector-panel");
    const title = document.getElementById("inspector-title");
    const badge = document.getElementById("inspector-badge");
    const secAnchor = document.getElementById("inspector-sec-anchor");
    const secSlider = document.getElementById("inspector-sec-slider");
    const secBody = document.getElementById("inspector-sec-body");
    const secSpring = document.getElementById("inspector-sec-spring");
    const secConn = document.getElementById("inspector-sec-connector");
    const secPulley = document.getElementById("inspector-sec-pulley");
    const secPulleyRope = document.getElementById("inspector-sec-pulley-rope");

    if (!panel) return;

    if (secAnchor) secAnchor.classList.add("is-hidden");
    if (secSlider) secSlider.classList.add("is-hidden");
    if (secBody) secBody.classList.add("is-hidden");
    if (secSpring) secSpring.classList.add("is-hidden");
    if (secConn) secConn.classList.add("is-hidden");
    if (secPulley) secPulley.classList.add("is-hidden");
    if (secPulleyRope) secPulleyRope.classList.add("is-hidden");

    if (entity.type === "anchor") {
      if (title) title.textContent = "SOPORTE FIJO";
      if (badge) badge.textContent = "ANCLAJE";
      if (secAnchor) secAnchor.classList.remove("is-hidden");
    } else if (entity.type === "slider") {
      if (entity.isMotorized) {
        if (title) title.textContent = "RIEL MOTORIZADO";
        if (badge) badge.textContent = "ACTUADOR";
      } else {
        if (title) title.textContent = "RIEL CON PLATAFORMA";
        if (badge) badge.textContent = "GUÍA LINEAL";
      }
      if (secSlider) secSlider.classList.remove("is-hidden");
      const motorControls = document.getElementById("inspector-motor-controls");
      if (motorControls) {
        if (entity.isMotorized) {
          motorControls.classList.remove("is-hidden");
        } else {
          motorControls.classList.add("is-hidden");
        }
      }
    } else if (entity.type === "body") {
      if (title) title.textContent = "MASA PUNTUAL";
      if (badge) badge.textContent = "PARTÍCULA";
      if (secBody) secBody.classList.remove("is-hidden");
    } else if (entity.type === "spring") {
      if (title) title.textContent = "RESORTE ELÁSTICO";
      if (badge) badge.textContent = "HOOKE";
      if (secSpring) secSpring.classList.remove("is-hidden");
    } else if (entity.type === "rod") {
      if (title) title.textContent = "VARILLA RÍGIDA";
      if (badge) badge.textContent = "CONST-L";
      if (secConn) secConn.classList.remove("is-hidden");
    } else if (entity.type === "rope" || entity.type === "pulley_rope") {
      if (title) title.textContent = "CUERDA INELÁSTICA";
      if (badge) badge.textContent = "LIGADURA";
      if (secPulleyRope) secPulleyRope.classList.remove("is-hidden");
    }

    this.updateInspectorValues(entity);
    panel.classList.remove("is-hidden");
    // Traer al frente z-index
    document.querySelectorAll(".hud-panel").forEach((p) => {
      p.style.zIndex = "30";
    });
    panel.style.zIndex = "45";
    this.renderer.render(this.engine, this.input);
  }

  /**
   * Cierra el menú/ventana del inspector de objeto
   */
  closeInspector() {
    const panel = document.getElementById("object-inspector-panel");
    if (panel) {
      panel.classList.add("is-hidden");
    }
    this.editingEntity = null;
    this.renderer.render(this.engine, this.input);
  }

  /**
   * Sincroniza los valores y estados de bloqueo dentro del inspector con la entidad inspeccionada
   */
  updateInspectorValues(entity) {
    if (!entity) return;

    if (entity.type === "body") {
      const sliderMass = document.getElementById("slider-insp-mass");
      const valMass = document.getElementById("val-insp-mass");
      const sliderRadius = document.getElementById("slider-insp-radius");
      const valRadius = document.getElementById("val-insp-radius");
      const valPos = document.getElementById("val-insp-body-pos");
      const valVel = document.getElementById("val-insp-body-vel");

      if (sliderMass) sliderMass.value = entity.mass.toFixed(1);
      if (valMass) valMass.textContent = `${entity.mass.toFixed(2)} kg`;
      if (sliderRadius) sliderRadius.value = entity.radius || 20;
      if (valRadius) valRadius.textContent = `${entity.radius || 20} px`;

      const ppm = this.engine.pixelsPerMeter || 100;
      const rf = this.engine.referenceFrame;
      if (valPos) {
        if (rf) {
          const xM = rf.toPhysicalX(entity.position.x);
          const yM = rf.toPhysicalY(entity.position.y);
          valPos.textContent = `X: ${xM >= 0 ? "+" : ""}${xM.toFixed(2)} m, Y: ${yM >= 0 ? "+" : ""}${yM.toFixed(2)} m`;
        } else {
          const xM = (entity.position.x / ppm).toFixed(2);
          const yM = (entity.position.y / ppm).toFixed(2);
          valPos.textContent = `X: ${xM}m, Y: ${yM}m`;
        }
      }
      if (valVel) {
        const speed = (entity.velocity.mag() / ppm).toFixed(2);
        valVel.textContent = `${speed} m/s`;
      }
    } else if (entity.type === "anchor") {
      const sliderAngle = document.getElementById("slider-insp-anchor-angle");
      const valAngle = document.getElementById("val-insp-anchor-angle");
      const sliderWidth = document.getElementById("slider-insp-anchor-width");
      const valWidth = document.getElementById("val-insp-anchor-width");
      const presets = document.querySelectorAll("#inspector-anchor-presets .preset-btn");

      let deg = Math.round((entity.hatchAngle !== undefined ? entity.hatchAngle : -Math.PI / 2) * 180 / Math.PI);
      while (deg > 180) deg -= 360;
      while (deg < -180) deg += 360;

      let orient = "";
      if (Math.abs(deg - (-90)) <= 8) orient = " (Techo)";
      else if (Math.abs(deg - 90) <= 8) orient = " (Suelo)";
      else if (Math.abs(deg - 0) <= 8) orient = " (Pared Der)";
      else if (Math.abs(Math.abs(deg) - 180) <= 8) orient = " (Pared Izq)";

      if (valAngle) valAngle.textContent = `${deg}°${orient}`;
      if (sliderAngle) sliderAngle.value = deg;

      presets.forEach((btn) => {
        const bAngle = parseInt(btn.dataset.angle, 10);
        const match = Math.abs(bAngle - deg) < 8 || (Math.abs(bAngle) === 180 && Math.abs(deg) === 180);
        btn.classList.toggle("active", match);
      });

      const w = entity.hatchWidth || 44;
      if (sliderWidth) sliderWidth.value = w;
      if (valWidth) valWidth.textContent = `${w} px`;
    } else if (entity.type === "spring") {
      const btnSpringLockX = document.getElementById("btn-spring-lock-x");
      const springLockXIndicator = document.getElementById("spring-lock-x-indicator");
      const springLockXText = document.getElementById("spring-lock-x-text");
      const btnSpringLockY = document.getElementById("btn-spring-lock-y");
      const springLockYIndicator = document.getElementById("spring-lock-y-indicator");
      const springLockYText = document.getElementById("spring-lock-y-text");

      if (btnSpringLockX) {
        btnSpringLockX.classList.toggle("is-locked", !!entity.lockX);
        if (springLockXIndicator) springLockXIndicator.textContent = entity.lockX ? "[ACTIVO]" : "[INACTIVO]";
        if (springLockXText) springLockXText.textContent = entity.lockX ? "Eje X Bloqueado" : "Bloquear Eje X";
      }

      if (btnSpringLockY) {
        btnSpringLockY.classList.toggle("is-locked", !!entity.lockY);
        if (springLockYIndicator) springLockYIndicator.textContent = entity.lockY ? "[ACTIVO]" : "[INACTIVO]";
        if (springLockYText) springLockYText.textContent = entity.lockY ? "Eje Y Bloqueado" : "Bloquear Eje Y";
      }

      const sliderStiff = document.getElementById("slider-insp-stiffness");
      const valStiff = document.getElementById("val-insp-stiffness");
      const sliderRest = document.getElementById("slider-insp-restlength");
      const valRest = document.getElementById("val-insp-restlength");
      const valDx = document.getElementById("val-insp-spring-dx");
      const valForce = document.getElementById("val-insp-spring-force");

      const ppm = this.engine.pixelsPerMeter || 100;
      if (sliderStiff) sliderStiff.value = entity.stiffness.toFixed(0);
      if (valStiff) valStiff.textContent = `${entity.stiffness.toFixed(1)} N/m`;
      if (sliderRest) sliderRest.value = entity.restLength.toFixed(0);
      if (valRest) valRest.textContent = `${(entity.restLength / ppm).toFixed(2)} m (${Math.round(entity.restLength)} px)`;

      if (entity.nodeA && entity.nodeB) {
        const currentDist = Vector2D.dist(entity.nodeA.position, entity.nodeB.position);
        const dxM = (currentDist - entity.restLength) / ppm;
        const forceN = Math.abs(dxM * entity.stiffness);
        if (valDx) valDx.textContent = `${dxM >= 0 ? "+" : ""}${dxM.toFixed(2)} m`;
        if (valForce) valForce.textContent = `${forceN.toFixed(2)} N`;
      }
    } else if (entity.type === "rod" || entity.type === "rope") {
      const sliderLen = document.getElementById("slider-insp-length");
      const valLen = document.getElementById("val-insp-length");
      const valType = document.getElementById("val-insp-conn-type");

      const ppm = this.engine.pixelsPerMeter || 100;
      if (sliderLen) sliderLen.value = entity.length.toFixed(0);
      if (valLen) valLen.textContent = `${(entity.length / ppm).toFixed(2)} m (${Math.round(entity.length)} px)`;
      if (valType) {
        valType.textContent = entity.type === "rod" ? "Varilla Rígida" : "Cuerda Inelástica";
      }
    } else if (entity.type === "slider") {
      const ppm = this.engine.pixelsPerMeter || 100;
      const rf = this.engine.referenceFrame;

      const sliderMass = document.getElementById("slider-insp-slider-mass");
      const valMass = document.getElementById("val-insp-slider-mass");
      if (sliderMass) sliderMass.value = entity.mass.toFixed(1);
      if (valMass) valMass.textContent = `${entity.mass.toFixed(1)} kg`;

      const sliderRailLen = document.getElementById("slider-insp-rail-length");
      const valRailLen = document.getElementById("val-insp-rail-length");
      if (sliderRailLen) sliderRailLen.value = entity.railLength.toFixed(0);
      if (valRailLen) valRailLen.textContent = `${(entity.railLength / ppm).toFixed(2)} m (${Math.round(entity.railLength)} px)`;

      const deg = Math.round(entity.railAngle * (180 / Math.PI));
      const sliderRailAngle = document.getElementById("slider-insp-rail-angle");
      const valRailAngle = document.getElementById("val-insp-rail-angle");
      if (sliderRailAngle) sliderRailAngle.value = deg;
      if (valRailAngle) valRailAngle.textContent = `${deg}°`;

      // Actualizar estado visual de los presets de ángulo
      const railPresets = document.querySelectorAll("#inspector-rail-presets .preset-btn");
      railPresets.forEach((btn) => {
        const pDeg = parseInt(btn.getAttribute("data-angle"), 10);
        if (Math.abs(pDeg - deg) <= 1) {
          btn.classList.add("active");
        } else {
          btn.classList.remove("active");
        }
      });

      const sliderRailFric = document.getElementById("slider-insp-rail-friction");
      const valRailFric = document.getElementById("val-insp-rail-friction");
      const fric = entity.railFriction != null ? entity.railFriction : 0.02;
      if (sliderRailFric) sliderRailFric.value = fric.toFixed(2);
      if (valRailFric) valRailFric.textContent = fric.toFixed(2);

      const sliderRailRest = document.getElementById("slider-insp-rail-restitution");
      const valRailRest = document.getElementById("val-insp-rail-restitution");
      const rest = entity.restitution != null ? entity.restitution : 0.60;
      if (sliderRailRest) sliderRailRest.value = rest.toFixed(2);
      if (valRailRest) valRailRest.textContent = rest.toFixed(2);

      const valPos = document.getElementById("val-insp-slider-pos");
      const valVs = document.getElementById("val-insp-slider-vs");
      const valAngle = document.getElementById("val-insp-slider-angle");
      if (valPos) {
        const sM = ((entity.s || 0) / ppm).toFixed(2);
        if (rf) {
          const xM = rf.toPhysicalX(entity.position.x);
          const yM = rf.toPhysicalY(entity.position.y);
          valPos.textContent = `s: ${entity.s >= 0 ? '+' : ''}${sM} m | X: ${xM.toFixed(2)} m, Y: ${yM.toFixed(2)} m`;
        } else {
          valPos.textContent = `${entity.s >= 0 ? '+' : ''}${sM} m (${Math.round(entity.s || 0)} px)`;
        }
      }
      if (valVs) {
        const vsM = ((entity.sVel || 0) / ppm).toFixed(2);
        valVs.textContent = `${vsM} m/s`;
      }
      if (valAngle) {
        valAngle.textContent = `${deg}°`;
      }

      if (entity.isMotorized) {
        const sliderMotorSpeed = document.getElementById("slider-insp-motor-speed");
        const valMotorSpeed = document.getElementById("val-insp-motor-speed");
        if (sliderMotorSpeed) sliderMotorSpeed.value = (entity.motorSpeed || 1.5).toFixed(1);
        if (valMotorSpeed) valMotorSpeed.textContent = `${(entity.motorSpeed || 1.5).toFixed(2)} m/s`;

        const sliderMotorAmp = document.getElementById("slider-insp-motor-amp");
        const valMotorAmp = document.getElementById("val-insp-motor-amp");
        const ampPct = Math.round((entity.motorAmplitude !== undefined ? entity.motorAmplitude : 0.90) * 100);
        if (sliderMotorAmp) sliderMotorAmp.value = ampPct;
        if (valMotorAmp) valMotorAmp.textContent = `${ampPct}%`;

        const btnMotorToggle = document.getElementById("btn-insp-motor-toggle");
        const indMotor = document.getElementById("motor-toggle-indicator");
        const txtMotor = document.getElementById("motor-toggle-text");
        if (btnMotorToggle) {
          if (entity.motorEnabled) {
            btnMotorToggle.classList.add("is-locked");
            if (indMotor) indMotor.textContent = "[EN MARCHA]";
            if (txtMotor) txtMotor.textContent = "Motor Activo";
          } else {
            btnMotorToggle.classList.remove("is-locked");
            if (indMotor) indMotor.textContent = "[DETENIDO]";
            if (txtMotor) txtMotor.textContent = "Motor Pausado";
          }
        }
      }
    } else if (entity.type === "pulley") {
      const btnToggleStatic = document.getElementById("btn-insp-pulley-toggle-static");
      const indStatic = document.getElementById("pulley-type-indicator");
      const txtStatic = document.getElementById("pulley-type-text");
      const subStatic = document.getElementById("pulley-type-sub");
      const grpMass = document.getElementById("grp-insp-pulley-mass");
      const sliderMass = document.getElementById("slider-insp-pulley-mass");
      const valMass = document.getElementById("val-insp-pulley-mass");
      const sliderRadius = document.getElementById("slider-insp-pulley-radius");
      const valRadius = document.getElementById("val-insp-pulley-radius");
      const grpMount = document.getElementById("grp-insp-pulley-mount");
      const sliderAngle = document.getElementById("slider-insp-pulley-angle");
      const valAngle = document.getElementById("val-insp-pulley-angle");
      const presets = document.querySelectorAll("#inspector-pulley-presets .preset-btn");
      const valPos = document.getElementById("val-insp-pulley-pos");
      const valVel = document.getElementById("val-insp-pulley-vel");

      if (btnToggleStatic) {
        btnToggleStatic.classList.toggle("is-locked", !!entity.isStatic);
        if (indStatic) indStatic.textContent = entity.isStatic ? "[ANCLADA]" : "[MÓVIL]";
        if (txtStatic) txtStatic.textContent = entity.isStatic ? "Polea Fija" : "Polea Móvil";
        if (subStatic) subStatic.textContent = entity.isStatic ? "[Redirige fuerza 1:1]" : "[Ventaja mecánica 2:1]";
      }

      if (grpMass) {
        if (entity.isStatic) grpMass.classList.add("is-hidden");
        else grpMass.classList.remove("is-hidden");
      }
      if (sliderMass && !entity.isStatic) sliderMass.value = (entity.mass || 1.0).toFixed(1);
      if (valMass && !entity.isStatic) valMass.textContent = `${(entity.mass || 1.0).toFixed(2)} kg`;

      if (sliderRadius) sliderRadius.value = entity.radius || 22;
      if (valRadius) valRadius.textContent = `${entity.radius || 22} px`;

      if (grpMount) {
        if (entity.isStatic) grpMount.classList.remove("is-hidden");
        else grpMount.classList.add("is-hidden");
      }

      let deg = Math.round((entity.mountAngle !== undefined ? entity.mountAngle : -Math.PI / 2) * 180 / Math.PI);
      while (deg > 180) deg -= 360;
      while (deg < -180) deg += 360;

      let orient = "";
      if (Math.abs(deg - (-90)) <= 8) orient = " (Techo)";
      else if (Math.abs(deg - 90) <= 8) orient = " (Suelo)";
      else if (Math.abs(deg - 0) <= 8) orient = " (Pared Der)";
      else if (Math.abs(Math.abs(deg) - 180) <= 8) orient = " (Pared Izq)";

      if (valAngle) valAngle.textContent = `${deg}°${orient}`;
      if (sliderAngle) sliderAngle.value = deg;

      presets.forEach((btn) => {
        const bAngle = parseInt(btn.dataset.angle, 10);
        const match = Math.abs(bAngle - deg) < 8 || (Math.abs(bAngle) === 180 && Math.abs(deg) === 180);
        btn.classList.toggle("active", match);
      });

      const ppm = this.engine.pixelsPerMeter || 100;
      const rf = this.engine.referenceFrame;
      if (valPos) {
        if (rf) {
          const xM = rf.toPhysicalX(entity.position.x);
          const yM = rf.toPhysicalY(entity.position.y);
          valPos.textContent = `X: ${xM >= 0 ? "+" : ""}${xM.toFixed(2)} m, Y: ${yM >= 0 ? "+" : ""}${yM.toFixed(2)} m`;
        } else {
          valPos.textContent = `X: ${(entity.position.x / ppm).toFixed(2)} m, Y: ${(entity.position.y / ppm).toFixed(2)} m`;
        }
      }
      if (valVel) {
        const speed = (entity.velocity.mag() / ppm).toFixed(2);
        valVel.textContent = `${speed} m/s`;
      }
    } else if (entity.type === "rope" || entity.type === "pulley_rope") {
      const sliderLen = document.getElementById("slider-insp-pulley-rope-len");
      const valLen = document.getElementById("val-insp-pulley-rope-len");
      const valTension = document.getElementById("val-insp-pulley-rope-tension");
      const valState = document.getElementById("val-insp-pulley-rope-state");
      const valPulleys = document.getElementById("val-insp-pulley-rope-pulleys");

      const ppm = this.engine.pixelsPerMeter || 100;
      if (sliderLen) sliderLen.value = entity.length.toFixed(0);
      if (valLen) valLen.textContent = `${(entity.length / ppm).toFixed(2)} m (${Math.round(entity.length)} px)`;
      if (valTension) valTension.textContent = `${(entity.tension || 0).toFixed(2)} N`;
      if (valState) valState.textContent = entity.isTaut ? "Tensa" : "Floja (Slack)";
      if (valPulleys) {
        valPulleys.textContent = "0";
      }
    }
  }

  updateTelemetry() {
    const data = this.engine.calculateTelemetry();

    const elNodes = document.getElementById("tel-nodes");
    const elConns = document.getElementById("tel-connectors");
    const elEk = document.getElementById("tel-ek");
    const elEp = document.getElementById("tel-ep");
    const elEnergy = document.getElementById("tel-energy");
    const elSpeed = document.getElementById("tel-speed");

    if (elNodes) elNodes.textContent = `${data.nodeCount}`;
    if (elConns) elConns.textContent = `${data.connectorCount}`;
    if (elEk) elEk.textContent = `${data.kineticEnergy.toFixed(2)} J`;
    if (elEp) elEp.textContent = `${data.potentialEnergy.toFixed(2)} J`;
    if (elEnergy) elEnergy.textContent = `${data.totalEnergy.toFixed(2)} J`;
    if (elSpeed) elSpeed.textContent = `${data.avgSpeed.toFixed(2)} m/s`;
    const elDiss = document.getElementById("tel-diss");
    const elTot = document.getElementById("tel-etotal");
    const elP = document.getElementById("tel-momentum");
    const fE = (v) => {
      const a = Math.abs(v);
      return a >= 100 ? `${v.toFixed(1)} J` : (a >= 1 || a === 0 ? `${v.toFixed(2)} J` : `${(v * 1000).toFixed(2)} mJ`);
    };
    if (elEk) elEk.textContent = fE(data.kineticEnergy);
    if (elEp) elEp.textContent = fE(data.potentialEnergy);
    if (elEnergy) elEnergy.textContent = fE(data.totalEnergy);
    if (elDiss) elDiss.textContent = fE(data.dissipatedEnergy);
    const elW = document.getElementById("tel-wext");
    if (elW) elW.textContent = fE(data.externalWork || 0);
    if (elTot) elTot.textContent = fE(data.totalEnergy + data.dissipatedEnergy - (data.externalWork || 0));
    if (elP) {
      const pm = Math.hypot(data.momentumX, data.momentumY);
      elP.textContent = `${pm.toFixed(2)} kg·m/s`;
      elP.title = `p = (${data.momentumX.toFixed(3)}, ${data.momentumY.toFixed(3)}) kg·m/s`;
    }
    // Filas de balance energético: sólo cuando hay disipación o trabajo externo que mostrar
    const hasDiss = Math.abs(data.dissipatedEnergy) > 1e-6;
    const hasW = Math.abs(data.externalWork || 0) > 1e-6;
    const toggleRow = (id, show) => { const el = document.getElementById(id); if (el) el.classList.toggle("is-hidden", !show); };
    toggleRow("row-diss", hasDiss);
    toggleRow("row-wext", hasW);
    toggleRow("row-balance", hasDiss || hasW);

    // Sincronizar parámetros detectables en tiempo real
    this.updateDynamicParametersUI();
  }

  /**
   * Inicializa la interfaz y listeners para el Sistema de Referencia Global
   */
  initReferenceFrameUI() {
    const btnTool = document.getElementById("btn-tool-ref-frame");
    const panel = document.getElementById("reference-frame-panel");
    const btnClose = document.getElementById("btn-close-ref-frame");

    if (btnTool && panel) {
      btnTool.addEventListener("click", () => {
        panel.classList.toggle("is-hidden");
        btnTool.classList.toggle("active", !panel.classList.contains("is-hidden"));
        if (!panel.classList.contains("is-hidden")) {
          this.updateReferenceFrameUI();
        }
      });
    }

    if (btnClose && panel) {
      btnClose.addEventListener("click", () => {
        panel.classList.add("is-hidden");
        if (btnTool) btnTool.classList.remove("active");
      });
    }

    const rf = this.engine.referenceFrame;
    if (!rf) return;

    // Hoja finita / infinita
    document.querySelectorAll("#rf-sheet-mode .preset-btn").forEach((b) => {
      b.addEventListener("click", () => this.setInfiniteSheet(b.dataset.sheet === "infinite"));
    });
    this.syncSheetUI();

    // Checkboxes de visualización
    const chkAxes = document.getElementById("chk-rf-axes");
    const chkGrid = document.getElementById("chk-rf-grid");
    const chkDatum = document.getElementById("chk-rf-datum");
    const chkCursor = document.getElementById("chk-rf-cursor");

    if (chkAxes) {
      chkAxes.checked = rf.showAxes;
      chkAxes.addEventListener("change", (e) => {
        rf.showAxes = e.target.checked;
        this.syncScaleAvailability();
        this.renderer.render(this.engine, this.input);
      });
    }

    if (chkGrid) {
      chkGrid.checked = rf.showGrid;
      chkGrid.addEventListener("change", (e) => {
        rf.showGrid = e.target.checked;
        this.syncScaleAvailability();
        this.renderer.render(this.engine, this.input);
      });
    }

    if (chkDatum) {
      chkDatum.checked = rf.showPotentialZero;
      chkDatum.addEventListener("change", (e) => {
        rf.showPotentialZero = e.target.checked;
        this.renderer.render(this.engine, this.input);
      });
    }

    if (chkCursor) {
      chkCursor.checked = rf.showCursorCoords;
      chkCursor.addEventListener("change", (e) => {
        rf.showCursorCoords = e.target.checked;
        const pill = document.getElementById("cursor-coords-pill");
        if (pill) pill.classList.toggle("is-hidden", !rf.showCursorCoords);
      });
    }

    // Entradas numéricas para el Origen (X0, Y0)
    const inputOrigX = document.getElementById("input-rf-origin-x");
    const inputOrigY = document.getElementById("input-rf-origin-y");

    if (inputOrigX) {
      inputOrigX.addEventListener("input", (e) => {
        const val = parseFloat(e.target.value);
        if (!isNaN(val)) {
          rf.setOrigin(val, rf.origin.y);
          this.renderer.render(this.engine, this.input);
          this.updateReferenceFrameUI(true);
        }
      });
    }

    if (inputOrigY) {
      inputOrigY.addEventListener("input", (e) => {
        const val = parseFloat(e.target.value);
        if (!isNaN(val)) {
          rf.setOrigin(rf.origin.x, val);
          this.renderer.render(this.engine, this.input);
          this.updateReferenceFrameUI(true);
        }
      });
    }

    // Presets del Origen
    const btnOrigCenter = document.getElementById("btn-rf-origin-center");
    const btnOrigBottomLeft = document.getElementById("btn-rf-origin-bottom-left");
    const btnOrigAlignObj = document.getElementById("btn-rf-origin-align-obj");

    if (btnOrigCenter) {
      btnOrigCenter.addEventListener("click", () => {
        const sheet = this.engine.sheet || { width: 1400, height: 900 };
        if (sheet.infinite) {
          // Hoja infinita: centro de la vista actual
          const V = this.renderer.viewRect();
          rf.setOrigin(Math.round((V.l + V.r) / 2), Math.round((V.t + V.b) / 2));
        } else {
          rf.setOrigin(sheet.width / 2, sheet.height / 2);
        }
        this.updateReferenceFrameUI();
        this.renderer.render(this.engine, this.input);
      });
    }

    if (btnOrigBottomLeft) {
      btnOrigBottomLeft.addEventListener("click", () => {
        const sheet = this.engine.sheet || { width: 1400, height: 900, padding: 20 };
        if (sheet.infinite) {
          const V = this.renderer.viewRect();
          rf.setOrigin(Math.round(V.l + 80), Math.round(V.b - 80));
        } else {
          rf.setOrigin(sheet.padding + 50, sheet.height - sheet.padding - 50);
        }
        this.updateReferenceFrameUI();
        this.renderer.render(this.engine, this.input);
      });
    }

    if (btnOrigAlignObj) {
      btnOrigAlignObj.addEventListener("click", () => {
        const ent = this.input.selectedEntity;
        if (ent && ent.position) {
          rf.setOrigin(ent.position.x, ent.position.y);
          this.updateReferenceFrameUI();
          this.renderer.render(this.engine, this.input);
        }
      });
    }

    const btnOrigLowest = document.getElementById("btn-rf-origin-lowest");
    if (btnOrigLowest) {
      btnOrigLowest.addEventListener("click", () => {
        rf.alignOriginWithLowestPoint(this.input.selectedEntity);
        this.updateReferenceFrameUI();
        this.renderer.render(this.engine, this.input);
        this.updateTelemetry();
        if (this.tableManager) this.tableManager.renderFullTable();
      });
    }

    // Escala PPM (Píxeles por Metro)
    const sliderPpm = document.getElementById("slider-rf-ppm");
    const ppmPresets = document.querySelectorAll("#rf-ppm-presets .preset-btn");

    const setScalePpm = (ppm) => {
      if (isNaN(ppm) || ppm < 20 || ppm > 400) return;
      this.engine.setPixelsPerMeter(ppm);
      this.updateReferenceFrameUI();
      this.renderer.render(this.engine, this.input);
      this.updateTelemetry();
      if (this.tableManager) this.tableManager.renderFullTable();
      if (this.input.selectedEntity) this.updateInspectorValues(this.input.selectedEntity);
    };

    if (sliderPpm) {
      sliderPpm.addEventListener("input", (e) => {
        setScalePpm(parseFloat(e.target.value));
      });
    }

    ppmPresets.forEach((btn) => {
      btn.addEventListener("click", () => {
        const ppm = parseFloat(btn.dataset.ppm);
        if (!isNaN(ppm)) setScalePpm(ppm);
      });
    });

    // Nivel Cero de Energía Potencial Gravitatoria (Datum line)
    const inputDatum = document.getElementById("input-rf-datum-phys");
    const btnDatumOrigin = document.getElementById("btn-rf-datum-align-origin");
    const btnDatumFloor = document.getElementById("btn-rf-datum-align-floor");
    const btnDatumObj = document.getElementById("btn-rf-datum-align-obj");
    const btnDatumLowest = document.getElementById("btn-rf-datum-lowest");
    const btnDatumZeroDirect = document.getElementById("btn-rf-datum-zero-direct");

    const setZeroDatum = () => {
      rf.setPotentialZeroPhysical(0);
      this.updateReferenceFrameUI();
      this.renderer.render(this.engine, this.input);
      this.updateTelemetry();
      if (this.tableManager) this.tableManager.renderFullTable();
    };

    if (btnDatumZeroDirect) {
      btnDatumZeroDirect.addEventListener("click", setZeroDatum);
    }

    if (inputDatum) {
      inputDatum.addEventListener("input", (e) => {
        const val = parseFloat(e.target.value);
        if (!isNaN(val)) {
          rf.setPotentialZeroPhysical(val);
          this.updateReferenceFrameUI(true);
          this.renderer.render(this.engine, this.input);
          this.updateTelemetry();
          if (this.tableManager) this.tableManager.renderFullTable();
        }
      });
    }

    if (btnDatumOrigin) {
      btnDatumOrigin.addEventListener("click", setZeroDatum);
    }

    if (btnDatumFloor) {
      btnDatumFloor.addEventListener("click", () => {
        const sheet = this.engine.sheet || { height: 900, padding: 20 };
        rf.setPotentialZeroY(sheet.height - sheet.padding);
        this.updateReferenceFrameUI();
        this.renderer.render(this.engine, this.input);
        this.updateTelemetry();
        if (this.tableManager) this.tableManager.renderFullTable();
      });
    }

    if (btnDatumObj) {
      btnDatumObj.addEventListener("click", () => {
        const ent = this.input.selectedEntity;
        if (ent && ent.position) {
          rf.setPotentialZeroY(ent.position.y);
          this.updateReferenceFrameUI();
          this.renderer.render(this.engine, this.input);
          this.updateTelemetry();
          if (this.tableManager) this.tableManager.renderFullTable();
        }
      });
    }

    if (btnDatumLowest) {
      btnDatumLowest.addEventListener("click", () => {
        rf.alignPotentialZeroWithLowestPoint(this.input.selectedEntity);
        this.updateReferenceFrameUI();
        this.renderer.render(this.engine, this.input);
        this.updateTelemetry();
        if (this.tableManager) this.tableManager.renderFullTable();
      });
    }

    this.updateReferenceFrameUI();
  }

  /**
   * Sincroniza la visualización de los controles con el estado actual del ReferenceFrame
   */
  /**
   * La escala sólo se ve en los ejes y la cuadrícula: si ambos están ocultos, sus controles se desactivan
   */
  syncScaleAvailability() {
    const rf = this.engine.referenceFrame;
    const sec = document.getElementById("rf-scale-section");
    if (!rf || !sec) return;
    const enabled = !!(rf.showAxes || rf.showGrid);
    sec.classList.toggle("is-disabled", !enabled);
    sec.title = enabled ? "" : "Activa los ejes o la cuadrícula para cambiar la escala";
    sec.querySelectorAll("input, button").forEach((el) => { el.disabled = !enabled; });
  }

  updateReferenceFrameUI(skipActiveInputs = false) {
    this.syncScaleAvailability();
    const rf = this.engine.referenceFrame;
    if (!rf) return;

    const chkAxes = document.getElementById("chk-rf-axes");
    const chkGrid = document.getElementById("chk-rf-grid");
    const chkDatum = document.getElementById("chk-rf-datum");
    const chkCursor = document.getElementById("chk-rf-cursor");

    if (chkAxes) chkAxes.checked = rf.showAxes;
    if (chkGrid) chkGrid.checked = rf.showGrid;
    if (this.syncSheetUI) this.syncSheetUI();
    if (chkDatum) chkDatum.checked = rf.showPotentialZero;
    if (chkCursor) chkCursor.checked = rf.showCursorCoords;

    const inputOrigX = document.getElementById("input-rf-origin-x");
    const inputOrigY = document.getElementById("input-rf-origin-y");
    if (!skipActiveInputs) {
      if (inputOrigX && document.activeElement !== inputOrigX) inputOrigX.value = Math.round(rf.origin.x);
      if (inputOrigY && document.activeElement !== inputOrigY) inputOrigY.value = Math.round(rf.origin.y);
    }

    const sliderPpm = document.getElementById("slider-rf-ppm");
    const valPpm = document.getElementById("val-rf-ppm");
    if (sliderPpm) sliderPpm.value = rf.pixelsPerMeter;
    if (valPpm) valPpm.textContent = `${Math.round(rf.pixelsPerMeter)} px/m`;

    const ppmPresets = document.querySelectorAll("#rf-ppm-presets .preset-btn");
    ppmPresets.forEach((btn) => {
      const p = parseFloat(btn.dataset.ppm);
      btn.classList.toggle("active", Math.abs(p - rf.pixelsPerMeter) < 1);
    });

    const datumPhys = rf.getPotentialZeroPhysical();
    const valDatum = document.getElementById("val-rf-datum-phys");
    const inputDatum = document.getElementById("input-rf-datum-phys");
    if (valDatum) valDatum.textContent = `${datumPhys >= 0 ? "+" : ""}${datumPhys.toFixed(2)} m`;
    if (inputDatum && (!skipActiveInputs || document.activeElement !== inputDatum)) {
      inputDatum.value = datumPhys.toFixed(2);
    }
  }

  /**
   * Actualiza la pastilla flotante con las coordenadas físicas del puntero del ratón
   */
  updateCursorCoordinates(pos) {
    const rf = this.engine.referenceFrame;
    const pill = document.getElementById("cursor-coords-pill");
    if (!rf || !rf.showCursorCoords || !pill) return;
    const xM = rf.toPhysicalX(pos.x);
    const yM = rf.toPhysicalY(pos.y);
    const elX = document.getElementById("cursor-coord-x");
    const elY = document.getElementById("cursor-coord-y");
    if (elX) elX.textContent = `${xM >= 0 ? "+" : ""}${xM.toFixed(2)} m`;
    if (elY) elY.textContent = `${yM >= 0 ? "+" : ""}${yM.toFixed(2)} m`;
  }

  setRewindMode(enable) {
    this.isRewinding = enable;
    const btnRewind = document.getElementById("btn-rewind");
    const badgeStatus = document.getElementById("badge-status");
    const btnPauseText = document.getElementById("btn-pause-text");

    if (btnRewind) {
      btnRewind.classList.toggle("active", this.isRewinding);
    }

    if (this.isRewinding) {
      this.engine.isPaused = false;
      if (btnPauseText) btnPauseText.innerHTML = ICON_PAUSE;
      if (badgeStatus) {
        badgeStatus.textContent = "REWINDING";
        badgeStatus.style.background = "#e1f5fe";
      }
    } else {
      if (this.engine.isPaused) {
        if (btnPauseText) btnPauseText.innerHTML = ICON_PLAY;
        if (badgeStatus) {
          badgeStatus.textContent = "PAUSED";
          badgeStatus.style.background = "#fff3cd";
        }
      } else {
        if (btnPauseText) btnPauseText.innerHTML = ICON_PAUSE;
        if (badgeStatus) {
          badgeStatus.textContent = "RUNNING";
          badgeStatus.style.background = "#f0f0f0";
        }
      }
    }
  }

  toggleRewind() {
    this.setRewindMode(!this.isRewinding);
  }

  /**
   * Cambia entre hoja finita e infinita (reversible). Al volver a la hoja finita, los objetos que
   * quedaron fuera se traen dentro de sus bordes y la vista se recentra.
   */
  setInfiniteSheet(on) {
    on = !!on;
    this.engine.setInfiniteSheet(on);
    this.renderer.sheet = this.engine.sheet;
    this.renderer.camera.minZoom = on ? 0.2 : 0.45;
    if (!on) {
      const E = this.engine;
      for (const n of E.nodes) {
        if (n.type === "slider" && n.railCenter) {
          n.railCenter.x = E.clampX(n.railCenter.x, 40);
          n.railCenter.y = E.clampY(n.railCenter.y, 40);
          if (n.updatePositionFromS) n.updatePositionFromS();
        } else if (n.position) {
          const r = n.radius || 20;
          n.position.x = E.clampX(n.position.x, r);
          n.position.y = E.clampY(n.position.y, r);
        }
      }
      for (const inst of E.instruments || []) {
        if (inst.position) {
          inst.position.x = E.clampX(inst.position.x, 20);
          inst.position.y = E.clampY(inst.position.y, 20);
        } else if (inst.x0 !== undefined && inst.length !== undefined) {
          inst.x0 = E.clampX(inst.x0, 20, inst.length + 10);
          inst.y0 = E.clampY(inst.y0, 60, 60);
        } else if (inst.x !== undefined && inst.width !== undefined) {
          inst.x = E.clampX(inst.x, 0, inst.width);
          if (inst.y !== undefined && inst.height !== undefined) inst.y = E.clampY(inst.y, 0, inst.height);
        }
      }
      if (E.referenceFrame) E.referenceFrame.setOrigin(E.referenceFrame.origin.x, E.referenceFrame.origin.y);
      E.solveConstraints(false);
      this.renderer.resetView();
    }
    try { localStorage.setItem("lab.infiniteSheet", on ? "1" : "0"); } catch (e) { /* sin almacenamiento */ }
    this.syncSheetUI();
    this.hasModifiedSetup = true;
    if (this.wakeRender) this.wakeRender();
    this.renderer.render(this.engine, this.input);
  }

  /** Refleja en el menú de referencia el tipo de hoja */
  syncSheetUI() {
    const sheet = this.engine.sheet;
    document.querySelectorAll("#rf-sheet-mode .preset-btn").forEach((b) => b.classList.toggle("active", (b.dataset.sheet === "infinite") === !!sheet.infinite));
  }

  pauseSimulation() {
    this.engine.isPaused = true;
    this.isRewinding = false;
    const btnRewind = document.getElementById("btn-rewind");
    const btnPauseText = document.getElementById("btn-pause-text");
    const badgeStatus = document.getElementById("badge-status");

    if (btnRewind) btnRewind.classList.remove("active");
    if (btnPauseText) btnPauseText.innerHTML = ICON_PLAY;
    if (badgeStatus) {
      badgeStatus.textContent = "PAUSED";
      badgeStatus.style.background = "#fff3cd";
    }
  }

  playForward() {
    if (isNaN(this.accumulator)) this.accumulator = 0;
    if (isNaN(this.engine.timeScale) || this.engine.timeScale <= 0) this.engine.timeScale = 1.0;
    if (this.hasModifiedSetup || !this.engine.snapshot) {
      this.engine.saveSnapshot();
      this.hasModifiedSetup = false;
    }
    this.engine.isPaused = false;
    this.isRewinding = false;
    for (const node of this.engine.nodes) {
      if (node !== this.input.draggedNode) {
        node.isDragging = false;
      }
    }
    const btnRewind = document.getElementById("btn-rewind");
    const btnPauseText = document.getElementById("btn-pause-text");
    const badgeStatus = document.getElementById("badge-status");

    if (btnRewind) btnRewind.classList.remove("active");
    if (btnPauseText) btnPauseText.innerHTML = ICON_PAUSE;
    if (badgeStatus) {
      badgeStatus.textContent = "RUNNING";
      badgeStatus.style.background = "#f0f0f0";
    }
  }

  togglePause() {
    if (this.isRewinding) {
      this.pauseSimulation();
    } else if (this.engine.isPaused) {
      this.playForward();
    } else {
      this.pauseSimulation();
    }
  }

  doStepBack() {
    this.pauseSimulation();
    this.engine.stepBackward();
    this.renderer.render(this.engine, this.input);
    this.updateTelemetry();
    this.updateTimelineUI();
  }

  doStepForward() {
    this.pauseSimulation();
    const dt = this.fixedDelta * (this.engine.timeScale || 1.0);
    this.engine.stepForward(dt);
    this.renderer.render(this.engine, this.input);
    this.updateTelemetry();
    this.updateTimelineUI();
  }

  doResetState() {
    // Los proyectiles disparados durante la ejecución no forman parte del montaje inicial
    if (this.engine.snapshot && this.engine.snapshot.nodes) {
      const initial = new Set(this.engine.snapshot.nodes.map((it) => it.node));
      this.engine.nodes.filter((n) => n.isProjectile && !initial.has(n)).forEach((n) => this.engine.removeNode(n));
      if (this.tableManager) this.tableManager.updateTargetList();
      if (this.graph) this.graph.updateTargetList();
    }
    this.engine.restoreSnapshot();
    if (this.graph) this.graph.clear();
    this.pauseSimulation();
    this.hasModifiedSetup = false;
    this.renderer.render(this.engine, this.input);
    this.updateTelemetry();
    this.updateTimelineUI();
  }

  updateTimelineUI() {
    const sliderTimeline = document.getElementById("slider-timeline");
    const valSimTime = document.getElementById("val-sim-time");

    if (sliderTimeline) {
      const maxFrames = Math.max(0, this.engine.history.length - 1);
      sliderTimeline.max = maxFrames;
      sliderTimeline.value = Math.max(0, this.engine.historyIndex);
    }
    if (valSimTime) {
      valSimTime.textContent = `${this.engine.simulationTime.toFixed(2)} s`;
    }
  }

  startLoop() {
    this.accumulator = 0;
    const fixedDt = 1 / 60;

    const loop = (timestamp) => {
      try {
        let dt = (timestamp - this.lastTime) / 1000;
        this.lastTime = timestamp;
        if (dt > 0.1) dt = 0.1; // Protección contra lag spikes o pestañas en segundo plano

        if (isNaN(this.engine.timeScale) || this.engine.timeScale <= 0) {
          this.engine.timeScale = 1.0;
        }
        if (isNaN(this.accumulator)) {
          this.accumulator = 0;
        }

        // Acumulador escalado según la velocidad actual
        const scaledDt = dt * this.engine.timeScale;
        this.accumulator += scaledDt;
        while (this.accumulator >= fixedDt) {
          if (this.isRewinding) {
            const hasMore = this.engine.stepBackward();
            if (!hasMore) {
              this.pauseSimulation();
              break;
            }
          } else if (!this.engine.isPaused) {
            // Modelo matemático: se toma el montaje justo antes de empezar a correr el tiempo
            if (this.mathModel && this.engine.simulationTime < 1e-9) this.mathModel();
            this.engine.step(fixedDt);
            if (this.tableManager) {
              this.tableManager.onSimulationStep();
            }
            if (this.graph && FEATURES.liveGraph) {
              this.graph.onSimulationStep();
            }
          }
          this.accumulator -= fixedDt;
        }

        // 2. Renderizado esquemático con previsualizaciones.
        // Con la simulación en pausa y sin interacción reciente no cambia nada: se omite el redibujado
        // (ahorra CPU/batería, sobre todo en móviles).
        const idle = this.engine.isPaused && !this.isRewinding && timestamp - (this._lastInteraction || 0) > 400;
        if (idle && this._idleRendered) return;
        this._idleRendered = idle;
        this.renderer.render(this.engine, this.input);
        if (this.editingEntity) {
          this.updateInspectorValues(this.editingEntity);
        }

        // 3. Telemetría, gráfica y scrubber de tiempo
        this.updateTelemetry();
        this.updateTimelineUI();
        if (this.graph && this.graph.isOpen) {
          this.graph.syncWithTime();
          this.graph.draw();
        }
      } catch (loopErr) {
        console.error("LOOP EXCEPTION:", loopErr);
      } finally {
        requestAnimationFrame(loop);
      }
    };

    // Cualquier interacción (puntero, teclado, controles, cambio de tamaño) reactiva el redibujado
    const wake = () => { this._lastInteraction = performance.now(); this._idleRendered = false; };
    ["pointerdown", "pointermove", "pointerup", "wheel", "keydown", "input", "change", "click", "resize"].forEach((ev) =>
      window.addEventListener(ev, wake, { capture: true, passive: true })
    );
    this.wakeRender = wake;
    requestAnimationFrame(loop);
  }
}

// Arrancar cuando el DOM esté listo en entorno navegador
if (typeof window !== "undefined") {
  window.Physics = { Vector2D, Body, Anchor, Spring, Rod, Rope, Slider, MotorizedSlider, Pulley, PulleyRope, Damper, PointCharge, Attractor, Launcher, FluidTank, Photogate, Ruler };
  if (document.readyState === "loading") {
    window.addEventListener("DOMContentLoaded", () => {
      window.app = new PhysicsSandboxApp();
    });
  } else {
    window.app = new PhysicsSandboxApp();
  }
}

export { PhysicsSandboxApp };
