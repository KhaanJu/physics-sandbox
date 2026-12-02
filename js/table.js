/**
 * ============================================================================
 * table.js — Gestor y Ventana de Tabulación de Datos Temporales
 * Permite registrar y tabular variables físicas respecto al tiempo
 * con saltos temporales configurables (Δt) tanto en vivo como desde historial.
 * ============================================================================
 */

import { Vector2D } from "./vector.js";

/**
 * Texto de un ángulo expresado en múltiplos de π: fracción simple si lo es (π/9, −2π/3, π), si no «0.1234π»
 */
export function piText(v) {
  const x = parseFloat(v);
  if (!isFinite(x)) return String(v);
  if (Math.abs(x) < 5e-5) return "0";
  for (let d = 1; d <= 12; d++) {
    const nmr = Math.round(x * d);
    if (nmr !== 0 && Math.abs(x * d - nmr) < 5e-4 * d) {
      const g = gcd(Math.abs(nmr), d);
      const a = nmr / g, b = d / g;
      const num = a === 1 ? "π" : a === -1 ? "−π" : `${a < 0 ? "−" : ""}${Math.abs(a)}π`;
      return b === 1 ? num : `${num}/${b}`;
    }
  }
  return `${x.toFixed(4).replace("-", "−")}π`;
}
function gcd(a, b) { return b ? gcd(b, a % b) : a; }

// Nombres claros y explicación de cada magnitud (para quien no sabe física)
const COLUMN_NAMES = {
  "t (s)": [
    "t (s)",
    "Tiempo transcurrido desde el inicio."
  ],
  "E_cinética (J)": [
    "Energía cinética (J)",
    "Energía por estar en movimiento: crece con la rapidez (½·m·v²)."
  ],
  "E_potencial (J)": [
    "Energía potencial (J)",
    "Energía por la altura: crece cuanto más arriba está (m·g·h)."
  ],
  "E_mecánica (J)": [
    "Energía mecánica (J)",
    "Cinética + potencial. Sin rozamiento se mantiene constante."
  ],
  "E_disipada (J)": [
    "Energía perdida (J)",
    "Energía convertida en calor por rozamiento, amortiguamiento o choques."
  ],
  "E_mec + E_dis (J)": [
    "Energía total (J)",
    "Mecánica + perdida: siempre constante (conservación de la energía)."
  ],
  "x (m)": [
    "Posición x (m)",
    "Desplazamiento horizontal desde el centro (positivo hacia la derecha)."
  ],
  "y (m)": [
    "Posición y (m)",
    "Desplazamiento vertical desde el centro (positivo hacia arriba)."
  ],
  "F_x (N)": [
    "Fuerza horizontal F_x (N)",
    "Fuerza de los resortes horizontales: F_x = −k_x·x, siempre hacia el centro."
  ],
  "F_y (N)": [
    "Fuerza vertical F_y (N)",
    "Fuerza de los resortes verticales: F_y = −k_y·y, siempre hacia el centro."
  ],
  "E_elástica (J)": [
    "Energía elástica (J)",
    "Energía guardada en el resorte al estirarlo o comprimirlo (½·k·Δx²)."
  ],
  "E_gravitatoria (J)": [
    "Energía por la altura (J)",
    "Energía potencial gravitatoria de la masa (m·g·h)."
  ],
  "h (m)": [
    "Altura h (m)",
    "Altura sobre el nivel cero de energía."
  ],
  "X (m)": [
    "Posición x (m)",
    "Posición horizontal (positiva hacia la derecha)."
  ],
  "Y (m)": [
    "Posición y (m)",
    "Posición vertical (positiva hacia arriba)."
  ],
  "|v| (m/s)": [
    "Rapidez (m/s)",
    "Qué tan rápido va, sin importar hacia dónde (siempre positiva)."
  ],
  "Rapidez v (m/s)": [
    "Rapidez (m/s)",
    "Qué tan rápido va, sin importar hacia dónde (siempre positiva)."
  ],
  "v_x (m/s)": [
    "Velocidad horizontal v_x (m/s)",
    "Velocidad hacia la derecha (+) o hacia la izquierda (−)."
  ],
  "v_y (m/s)": [
    "Velocidad vertical v_y (m/s)",
    "Velocidad hacia arriba (+) o hacia abajo (−)."
  ],
  "a_x (m/s²)": [
    "Aceleración horizontal a_x (m/s²)",
    "Cuánto cambia la velocidad horizontal cada segundo, con su sentido (+ derecha, − izquierda)."
  ],
  "a_y (m/s²)": [
    "Aceleración vertical a_y (m/s²)",
    "Cuánto cambia la velocidad vertical cada segundo, con su sentido (+ arriba, − abajo). En caída libre vale −9.81."
  ],
  "v_t (m/s)": [
    "Velocidad tangencial v_t (m/s)",
    "Tangencial: velocidad a lo largo de la trayectoria del péndulo, con sentido (+ hacia la derecha, − hacia la izquierda en la parte baja)."
  ],
  "ω (rad/s)": [
    "Velocidad de giro ω (rad/s)",
    "Qué tan rápido gira alrededor del punto de suspensión, con sentido."
  ],
  "a_t (m/s²)": [
    "Aceleración tangencial a_t (m/s²)",
    "Tangencial: va a lo largo de la trayectoria y hace ir más rápido o más lento. Siempre empuja hacia el centro del balanceo: es cero abajo y máxima en los extremos."
  ],
  "a_c (m/s²)": [
    "Aceleración centrípeta a_c (m/s²)",
    "Centrípeta: apunta hacia el punto de suspensión y no cambia la rapidez, sólo dobla la trayectoria. Es máxima abajo y cero en los extremos (v²/L)."
  ],
  "s (m)": [
    "Posición en el riel s (m)",
    "Distancia recorrida a lo largo del riel desde su centro."
  ],
  "v_s (m/s)": [
    "Velocidad en el riel v_s (m/s)",
    "Velocidad a lo largo del riel, con sentido."
  ],
  "a_s (m/s²)": [
    "Aceleración en el riel a_s (m/s²)",
    "Cuánto cambia la velocidad a lo largo del riel cada segundo, con sentido."
  ],
  "Ángulo θ (°)": [
    "Ángulo θ (°)",
    "Inclinación respecto de la vertical: + a la derecha, − a la izquierda."
  ],
  "Tensión T (N)": [
    "Tensión de la cuerda T (N)",
    "Fuerza con que la cuerda o varilla tira de la masa."
  ],
  "p_x (kg·m/s)": [
    "Momento horizontal p_x (kg·m/s)",
    "Cantidad de movimiento horizontal total (masa × velocidad). Sin fuerzas externas se conserva."
  ],
  "p_y (kg·m/s)": [
    "Momento vertical p_y (kg·m/s)",
    "Cantidad de movimiento vertical total (masa × velocidad)."
  ],
  "|v|_media (m/s)": [
    "Rapidez media (m/s)",
    "Promedio de la rapidez de todos los cuerpos."
  ],
  "Long. L (m)": [
    "Longitud L (m)",
    "Longitud actual del elemento."
  ],
  "Longitud L (m)": [
    "Longitud L (m)",
    "Longitud total de la cuerda."
  ],
  "Deform. Δx (m)": [
    "Estiramiento Δx (m)",
    "Cuánto está estirado (+) o comprimido (−) el resorte respecto de su longitud natural."
  ],
  "Fuerza |F| (N)": [
    "Fuerza del resorte (N)",
    "Fuerza que hace el resorte (ley de Hooke: F = k·Δx)."
  ],
  "Fuerza F (N)": [
    "Fuerza del amortiguador (N)",
    "Fuerza que frena el movimiento (F = c·v)."
  ],
  "v_rel (m/s)": [
    "Velocidad relativa (m/s)",
    "Qué tan rápido se acercan o alejan los extremos del amortiguador."
  ],
  "Potencia disipada (W)": [
    "Potencia perdida (W)",
    "Energía convertida en calor cada segundo."
  ],
  "x_cm (m)": [
    "Centro de masas x_cm (m)",
    "Posición horizontal del centro de masas del sistema (el «punto promedio» ponderado por las masas)."
  ],
  "y_cm (m)": [
    "Centro de masas y_cm (m)",
    "Posición vertical del centro de masas del sistema."
  ],
    "Estado": [
    "Estado",
    "Si la cuerda está tensa o floja."
  ]
};

/**
 * Guarda un archivo generado en el navegador: en móviles (y la app) abre el menú de compartir del sistema
 * si admite archivos; en el resto, lo descarga.
 */
/** Aviso breve en pantalla (p. ej. dónde se guardó un archivo en la app) */
export function showToast(text, ms = 3200) {
  if (typeof document === "undefined") return;
  let el = document.getElementById("app-toast");
  if (!el) {
    el = document.createElement("div");
    el.id = "app-toast";
    el.className = "app-toast";
    el.setAttribute("role", "status");
    document.body.appendChild(el);
  }
  el.textContent = typeof I18N !== "undefined" ? I18N.t(text) : text;
  el.classList.add("is-visible");
  clearTimeout(el._t);
  el._t = setTimeout(() => el.classList.remove("is-visible"), ms);
}

/** Plugins nativos de Capacitor (sólo dentro de la app Android): archivos y compartir */
function nativeFilePlugins() {
  const C = typeof window !== "undefined" ? window.Capacitor : null;
  if (!C || typeof C.isNativePlatform !== "function" || !C.isNativePlatform()) return null;
  const P = C.Plugins || {};
  const get = (n) => P[n] || (typeof C.registerPlugin === "function" ? C.registerPlugin(n) : null);
  const fs = get("Filesystem"), share = get("Share");
  return fs && share ? { fs, share } : null;
}

function blobToBase64(blob) {
  return new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(String(r.result).split(",")[1] || "");
    r.onerror = () => reject(r.error);
    r.readAsDataURL(blob);
  });
}

/**
 * App Android: el WebView no descarga archivos. Se guarda una copia en Documentos/LaboratorioFisica
 * (visible en la app Archivos) y se abre el menú nativo de compartir (Drive, WhatsApp, correo, guardar en…).
 */
async function saveFileNative(P, blob, fileName) {
  const data = await blobToBase64(blob);
  let saved = false;
  try {
    const perm = P.fs.checkPermissions ? await P.fs.checkPermissions() : null;
    if (perm && perm.publicStorage && perm.publicStorage !== "granted" && P.fs.requestPermissions) await P.fs.requestPermissions();
    await P.fs.writeFile({ path: `LaboratorioFisica/${fileName}`, data, directory: "DOCUMENTS", recursive: true });
    saved = true;
  } catch (e) { /* sin acceso a Documentos: queda el menú de compartir */ }
  try {
    const tmp = await P.fs.writeFile({ path: fileName, data, directory: "CACHE" });
    showToast(saved ? `Guardado en Documentos/LaboratorioFisica/${fileName}` : "Elige dónde guardar o compartir el archivo");
    await P.share.share({ title: fileName, files: [tmp.uri], dialogTitle: fileName });
  } catch (e) {
    // Cerrar el menú de compartir sin elegir también llega aquí: no es un error si ya se guardó
    if (!saved) showToast("No se pudo guardar el archivo");
  }
}

export function saveFile(blob, fileName, mime = blob.type) {
  const native = nativeFilePlugins();
  if (native) {
    saveFileNative(native, blob, fileName);
    return;
  }
  try {
    const file = new File([blob], fileName, { type: mime });
    if (navigator.canShare && navigator.canShare({ files: [file] }) && /Android|iPhone|iPad/i.test(navigator.userAgent)) {
      navigator.share({ files: [file], title: fileName }).catch(() => {});
      return;
    }
  } catch (e) { /* sin Web Share: descarga normal */ }
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.setAttribute("href", url);
  link.setAttribute("download", fileName);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export class DataTableManager {
  constructor(engine, input, app) {
    this.engine = engine;
    this.input = input;
    this.app = app;

    this.isOpen = false;
    this.isRecording = false;
    // Unidad de los ángulos en la tabla y la gráfica: "deg" (grados), "rad" (radianes) o "pi" (múltiplos de π rad)
    this.angleUnit = "deg";
    try {
      const u = localStorage.getItem("lab.angleUnit");
      if (u === "rad" || u === "pi") this.angleUnit = u;
    } catch (e) { /* sin almacenamiento */ }
    this.dtSample = 0.10; // Salto temporal por defecto (100 ms)
    this.nextSampleTime = 0.0;
    this.selectedTargetId = "system"; // "system" | entity.id

    // Almacenamiento de filas de datos
    this.columns = [];
    this.rows = [];
    this.maxRows = 3000;

    // Elementos DOM
    this.panel = null;
    this.targetSelect = null;
    this.dtInput = null;
    this.presetBtns = [];
    this.btnRecord = null;
    this.btnRecordIcon = null;
    this.btnRecordText = null;
    this.btnGenHistory = null;
    this.btnClear = null;
    this.btnExport = null;
    this.badgeStatus = null;
    this.tableHead = null;
    this.tableBody = null;
    this.rowCountEl = null;
    this.timeRangeEl = null;
  }

  initDOM() {
    this.panel = document.getElementById("data-table-panel");
    this.targetSelect = document.getElementById("table-target-select");
    this.dtInput = document.getElementById("table-dt-input");
    this.presetBtns = Array.from(document.querySelectorAll("#table-dt-presets .preset-btn"));
    this.btnRecord = document.getElementById("btn-table-record");
    this.btnRecordIcon = document.getElementById("btn-table-record-icon");
    this.btnRecordText = document.getElementById("btn-table-record-text");
    this.btnGenHistory = document.getElementById("btn-table-generate-history");
    this.btnClear = document.getElementById("btn-table-clear");
    this.btnExport = document.getElementById("btn-table-export-csv");
    this.badgeStatus = document.getElementById("badge-table-status");
    this.tableHead = document.getElementById("data-table-head");
    this.tableBody = document.getElementById("data-table-body-rows");
    this.rowCountEl = document.getElementById("table-row-count");
    this.timeRangeEl = document.getElementById("table-time-range");

    const btnClose = document.getElementById("btn-close-data-table");
    const btnToolTable = document.getElementById("btn-tool-table");

    if (btnClose) {
      btnClose.addEventListener("click", () => this.close());
    }
    document.querySelectorAll(".angle-unit .preset-btn").forEach((b) => b.addEventListener("click", () => this.setAngleUnit(b.dataset.unit)));
    const btnCopy = document.getElementById("btn-table-copy");
    if (btnCopy) btnCopy.addEventListener("click", () => this.copyToClipboard());

    if (btnToolTable) {
      btnToolTable.addEventListener("click", () => this.toggle());
    }

    if (this.targetSelect) {
      this.targetSelect.addEventListener("change", (e) => {
        this.selectedTargetId = e.target.value;
        if (this.app && this.app.updateMeasureHighlight) this.app.updateMeasureHighlight();
        this.updateColumns();
        // Si hay historial grabado, re-tabular automáticamente con el nuevo target
        if (this.engine.history && this.engine.history.length > 1) {
          this.generateFromHistory();
        } else {
          this.clearTable();
        }
      });
    }

    if (this.dtInput) {
      this.dtInput.addEventListener("change", (e) => {
        const val = parseFloat(e.target.value);
        if (!isNaN(val) && val > 0) {
          this.setDtSample(val);
        }
      });
    }

    this.presetBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const dt = parseFloat(btn.dataset.dt);
        if (!isNaN(dt)) {
          this.setDtSample(dt);
        }
      });
    });

    if (this.btnRecord) {
      this.btnRecord.addEventListener("click", () => this.toggleRecording());
    }

    if (this.btnGenHistory) {
      this.btnGenHistory.addEventListener("click", () => this.generateFromHistory());
    }

    if (this.btnClear) {
      this.btnClear.addEventListener("click", () => this.clearTable());
    }

    if (this.btnExport) {
      this.btnExport.addEventListener("click", () => this.exportCSV());
    }

    this.updateColumns();
    this.updateTargetList();
  }

  setDtSample(dt) {
    this.dtSample = Math.max(0.005, Math.min(10.0, dt));
    if (this.dtInput) {
      this.dtInput.value = this.dtSample.toFixed(2);
    }
    this.presetBtns.forEach((btn) => {
      const bDt = parseFloat(btn.dataset.dt);
      btn.classList.toggle("active", Math.abs(bDt - this.dtSample) < 0.001);
    });

    if (this.engine.history && this.engine.history.length > 1) {
      this.generateFromHistory();
    }
  }

  open() {
    if (!this.panel) return;
    this.isOpen = true;
    this.panel.classList.remove("is-hidden");
    const btnToolTable = document.getElementById("btn-tool-table");
    if (btnToolTable) btnToolTable.classList.add("active");

    // Traer al frente
    document.querySelectorAll(".hud-panel").forEach((p) => {
      p.style.zIndex = "30";
    });
    this.panel.style.zIndex = "40";

    this.updateTargetList();
    if (this.app && this.app.updateMeasureHighlight) this.app.updateMeasureHighlight();

    // Si la tabla está vacía y hay historial acumulado, tabularlo automáticamente
    if (this.rows.length === 0 && this.engine.history && this.engine.history.length > 10) {
      this.generateFromHistory();
    }
  }

  close() {
    if (!this.panel) return;
    this.isOpen = false;
    this.panel.classList.add("is-hidden");
    const btnToolTable = document.getElementById("btn-tool-table");
    if (btnToolTable) btnToolTable.classList.remove("active");
    if (this.app && this.app.updateMeasureHighlight) this.app.updateMeasureHighlight();
  }

  toggle() {
    if (this.isOpen) {
      this.close();
    } else {
      this.open();
    }
  }

  updateTargetList() {
    if (!this.targetSelect) return;
    const currentVal = this.selectedTargetId;
    const esc = (t) => String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;");
    const cat = this.catalog();
    let html = `<optgroup label="General"><option value="system">${cat.systems.length > 1 ? "Todo (todos los sistemas)" : "Todo el conjunto"}</option></optgroup>`;
    const group = (label, items) => {
      if (!items.length) return;
      html += `<optgroup label="${label}">` + items.map((it) => `<option value="${it.id}">${esc(it.name)}</option>`).join("") + "</optgroup>";
    };
    group("Sistemas", cat.systems);
    group("Objetos", cat.objects);
    group("Conectores", cat.connectors);
    group("Instrumentos", cat.instruments);
    this.targetSelect.innerHTML = html;
    const has = Array.from(this.targetSelect.options).some((o) => o.value === currentVal);
    this.selectedTargetId = has ? currentVal : "system";
    this.targetSelect.value = this.selectedTargetId;
    this.updateColumns();
    if (this.app && this.app.updateMeasureHighlight) this.app.updateMeasureHighlight();
  }

  /* ---------------- Catálogo de lo que se puede medir: sistemas, objetos, conectores ---------------- */

  /**
   * Sistemas: grupos de objetos móviles unidos entre sí por conectores (cuerdas, varillas, resortes,
   * amortiguadores, poleas). Los soportes y cargas fijas son el entorno: no unen sistemas distintos.
   */
  findSystems() {
    const E = this.engine;
    const dyn = (n) => n && !n.isStatic;
    const parent = new Map();
    for (const n of E.nodes) if (dyn(n)) parent.set(n, n);
    const find = (x) => { while (parent.get(x) !== x) { parent.set(x, parent.get(parent.get(x))); x = parent.get(x); } return x; };
    const connNodes = (c) => [c.nodeA, c.nodeB, c.pulleyNode, ...(c.nodes || []), ...(c.pulleyNodes || [])].filter(Boolean);
    for (const c of E.connectors) {
      const ns = [...new Set(connNodes(c))].filter(dyn);
      for (let i = 1; i < ns.length; i++) { const ra = find(ns[0]), rb = find(ns[i]); if (ra !== rb) parent.set(ra, rb); }
    }
    const groups = new Map();
    for (const n of parent.keys()) { const r = find(n); if (!groups.has(r)) groups.set(r, { nodes: [], conns: [] }); groups.get(r).nodes.push(n); }
    for (const c of E.connectors) {
      const d = connNodes(c).find(dyn);
      if (d && groups.has(find(d))) groups.get(find(d)).conns.push(c);
    }
    const out = [...groups.values()].filter((g) => g.conns.length > 0);
    const cx = (g) => Math.min(...g.nodes.map((n) => n.position.x));
    out.sort((x, y) => cx(x) - cx(y));
    out.forEach((g, i) => {
      g.id = "sys:" + g.nodes.map((n) => n.id).sort()[0];
      g.kind = this.systemKind(g);
      g.name = `Sistema ${i + 1}: ${g.kind}`;
    });
    return out;
  }

  /** Nombre descriptivo de un sistema según lo que contiene */
  systemKind(g) {
    const bodies = g.nodes.filter((n) => n.type === "body").length;
    const t = (ty) => g.conns.filter((c) => c.type === ty).length;
    const pulleys = g.conns.filter((c) => c.type === "pulley_rope" || (c.pulleyNodes && c.pulleyNodes.length)).length;
    const links = t("rod") + t("rope") - g.conns.filter((c) => c.type === "rope" && c.pulleyNodes && c.pulleyNodes.length).length;
    const springs = t("spring"), dampers = t("damper");
    const touchesFixed = g.conns.some((c) => [c.nodeA, c.nodeB].some((n) => n && n.isStatic));
    let kind;
    const s2d = t("spring2d");
    if (s2d && !pulleys && !links && !springs) kind = "Oscilador de Lissajous";
    else if (pulleys) kind = bodies === 2 && pulleys === 1 ? "Máquina de Atwood" : "Sistema de poleas";
    else if (springs && !links) kind = dampers ? "Masa–resorte amortiguado" : bodies === 1 ? "Masa–resorte" : "Masas y resortes";
    else if (links && !springs && touchesFixed) kind = bodies === 1 ? "Péndulo" : bodies === 2 ? "Péndulo doble" : `Péndulo de ${bodies} masas`;
    else kind = "Masas unidas";
    const parts = [];
    parts.push(`${bodies} masa${bodies !== 1 ? "s" : ""}`);
    const ropes = t("rope") - g.conns.filter((c) => c.type === "rope" && c.pulleyNodes && c.pulleyNodes.length).length;
    const rods = t("rod");
    if (ropes) parts.push(`${ropes} cuerda${ropes !== 1 ? "s" : ""}`);
    if (rods) parts.push(`${rods} varilla${rods !== 1 ? "s" : ""}`);
    if (springs) parts.push(`${springs} resorte${springs !== 1 ? "s" : ""}`);
    if (dampers) parts.push(`${dampers} amortiguador${dampers !== 1 ? "es" : ""}`);
    if (s2d) parts.push(`${s2d} oscilador${s2d !== 1 ? "es" : ""} de Lissajous`);
    if (pulleys) parts.push(`${pulleys} cuerda${pulleys !== 1 ? "s" : ""} con polea`);
    return `${kind} (${parts.join(", ")})`;
  }

  /**
   * Catálogo con nombres únicos: si hay varios del mismo tipo se numeran de izquierda a derecha
   * (Masa 1, Masa 2...). Si el objeto tiene rótulo propio (A, B, planeta...) se usa.
   */
  catalog() {
    const E = this.engine;
    const ppm = E.pixelsPerMeter || 100;
    const byX = (a, b) => (a.x - b.x) || (a.y - b.y);
    const numbered = (items) => {
      const counts = {};
      for (const it of items) counts[it.base] = (counts[it.base] || 0) + 1;
      const seen = {};
      items.sort(byX);
      for (const it of items) {
        seen[it.base] = (seen[it.base] || 0) + 1;
        const own = it.own && it.own.toLowerCase() !== it.base.toLowerCase() ? it.own : "";
        const nm = own ? `${it.base} ${own}` : counts[it.base] > 1 ? `${it.base} ${seen[it.base]}` : it.base;
        it.short = nm;
        it.name = it.info ? `${nm} [${it.info}]` : nm;
      }
      return items;
    };
    const ownLabel = (n) => (n.label && !/^(masa|m|proyectil|soporte|polea.*)$/i.test(n.label) ? n.label : "");
    const objects = numbered(E.nodes.map((n) => {
      let base = "Objeto", info = "";
      if (n.type === "body") {
        base = n.charge ? (n.mass < 0.1 ? "Partícula" : "Esfera cargada") : "Masa";
        if (n.isProjectile) base = "Proyectil";
        info = `${n.mass < 0.1 ? (n.mass * 1000).toFixed(1) + " g" : n.mass.toFixed(2) + " kg"}${n.charge ? `, ${n.charge > 0 ? "+" : ""}${n.charge.toFixed(0)} µC` : ""}${n.pinned ? ", fija" : ""}`;
      } else if (n.type === "anchor") base = "Soporte";
      else if (n.type === "slider") { base = n.isMotorized ? "Riel motorizado" : "Riel"; info = `${n.mass.toFixed(1)} kg`; }
      else if (n.type === "pulley") { base = n.isStatic ? "Polea fija" : "Polea móvil"; if (!n.isStatic) info = `${n.mass.toFixed(1)} kg`; }
      else if (n.type === "charge") { base = "Carga fija"; info = `${n.charge > 0 ? "+" : ""}${n.charge.toFixed(0)} µC`; }
      else if (n.type === "attractor") base = "Astro";
      return { id: n.id, base, own: n.type === "body" ? ownLabel(n) : "", info, x: n.position.x, y: n.position.y, nodes: [n] };
    }));
    const connectors = numbered(E.connectors.map((c) => {
      const a = c.nodeA, b = c.nodeB;
      const mid = a && b ? { x: (a.position.x + b.position.x) / 2, y: (a.position.y + b.position.y) / 2 } : { x: 0, y: 0 };
      const pend = (a && a.isStatic) || (b && b.isStatic);
      let base = "Conector", info = "";
      const L = ((c.length || 0) / ppm).toFixed(2);
      if (c.type === "spring") { base = "Resorte"; info = `k = ${c.stiffness.toFixed(0)} N/m`; }
      else if (c.type === "damper") { base = "Amortiguador"; info = `c = ${c.coefficient.toFixed(1)} N·s/m`; }
      else if (c.type === "spring2d") { base = "Oscilador de Lissajous"; info = `k_x = ${c.kx.toFixed(1)}, k_y = ${c.ky.toFixed(1)} N/m`; }
      else if (c.type === "pulley_rope" || (c.pulleyNodes && c.pulleyNodes.length)) { base = "Cuerda con polea"; info = `L = ${L} m`; }
      else if (c.type === "rod") { base = pend ? "Péndulo (varilla)" : "Varilla"; info = `L = ${L} m`; }
      else if (c.type === "rope") { base = pend ? "Péndulo (cuerda)" : "Cuerda"; info = `L = ${L} m`; }
      return { id: c.id, base, own: "", info, x: mid.x, y: mid.y, nodes: [a, b, ...(c.pulleyNodes || [])].filter(Boolean) };
    }));
    const instruments = numbered((E.instruments || []).filter((i) => i.getValues && !i.hidden).map((i) => ({
      id: i.id, base: i.label || i.type, own: "", info: "", x: i.x0 !== undefined ? i.x0 : (i.position ? i.position.x : 0), y: 0, nodes: []
    })));
    const systems = this.findSystems().map((g) => ({ id: g.id, name: g.name, short: `Sistema ${g.name.split(":")[0].replace("Sistema ", "")}`, nodes: g.nodes, group: g }));
    this._catalog = { systems, objects, connectors, instruments };
    return this._catalog;
  }

  /** Nodos y nombre corto de un objetivo (para resaltarlo en el lienzo) */
  targetInfo(id) {
    const cat = this._catalog || this.catalog();
    for (const list of [cat.systems, cat.objects, cat.connectors]) {
      const it = list.find((x) => x.id === id);
      if (it) return { nodes: it.nodes, label: it.short || it.name };
    }
    return null;
  }

  /** Sistema (grupo de nodos y conectores) a partir de su id «sys:...» */
  systemById(id) {
    return this.findSystems().find((g) => g.id === id) || null;
  }

  /**
   * Magnitudes de un sistema a partir de un proveedor de estado (vivo o fotograma del historial):
   * energía cinética, potencial (gravitatoria + elástica de sus resortes + eléctrica/orbital con las
   * cargas y astros fijos y entre sus propias cargas), mecánica, momento, centro de masas y rapidez media.
   */
  systemValues(g, stateOf) {
    const E = this.engine;
    const ppm = E.pixelsPerMeter;
    const rf = E.referenceFrame;
    const gval = E.gravityVal || 0;
    const K = 8.9875517923e9, MICRO = 1e-6;
    let ek = 0, ep = 0, px = 0, py = 0, mt = 0, xs = 0, ys = 0, vsum = 0, nb = 0;
    const inSys = new Set(g.nodes);
    for (const n of g.nodes) {
      if (n.isStatic || !isFinite(n.mass)) continue;
      const st = stateOf(n);
      if (!st) continue;
      const v = Math.hypot(st.vx, st.vy) / ppm;
      ek += 0.5 * n.mass * v * v;
      ep += n.mass * gval * (rf ? rf.getGravitationalHeight(st.y) : -st.y / ppm);
      px += (n.mass * st.vx) / ppm;
      py += (-n.mass * st.vy) / ppm;
      mt += n.mass;
      xs += n.mass * (rf ? rf.toPhysicalX(st.x) : st.x / ppm);
      ys += n.mass * (rf ? rf.toPhysicalY(st.y) : -st.y / ppm);
      vsum += v;
      nb++;
    }
    for (const c of g.conns) {
      if (c.type === "spring2d") {
        const a = stateOf(c.nodeA), b = stateOf(c.nodeB);
        if (a && b) ep += 0.5 * c.kx * ((b.x - a.x) / ppm) ** 2 + 0.5 * c.ky * ((b.y - a.y) / ppm) ** 2;
        continue;
      }
      if (c.type !== "spring") continue;
      const a = stateOf(c.nodeA), b = stateOf(c.nodeB);
      if (!a || !b) continue;
      const dx = (Math.hypot(b.x - a.x, b.y - a.y) - c.restLength) / ppm;
      ep += 0.5 * c.stiffness * dx * dx;
    }
    // Interacción eléctrica (con cargas fijas y entre cargas del sistema) y orbital (astros fijos)
    const charged = E.nodes.filter((n) => n.charge && (inSys.has(n) || n.isStatic));
    for (let i = 0; i < charged.length; i++) {
      for (let j = i + 1; j < charged.length; j++) {
        const a = charged[i], b = charged[j];
        if (a.isStatic && b.isStatic) continue;
        const sa = stateOf(a), sb = stateOf(b);
        if (!sa || !sb) continue;
        const r = Math.max(Math.hypot(sb.x - sa.x, sb.y - sa.y), (a.radius || 10) + (b.radius || 10)) / ppm;
        ep += (K * a.charge * MICRO * b.charge * MICRO) / r;
      }
    }
    for (const at of E.nodes.filter((n) => n.type === "attractor")) {
      const sa = stateOf(at);
      for (const n of g.nodes) {
        if (n.isStatic) continue;
        const sn = stateOf(n);
        if (!sa || !sn) continue;
        const r = Math.max(Math.hypot(sn.x - sa.x, sn.y - sa.y), (at.radius || 10) + (n.radius || 10)) / ppm;
        ep += (-at.mu * n.mass) / r;
      }
    }
    return { ek, ep, em: ek + ep, px, py, xcm: mt ? xs / mt : null, ycm: mt ? ys / mt : null, vavg: nb ? vsum / nb : 0 };
  }

  /** Fila de un sistema con el formato de la tabla */
  systemRow(g, stateOf, t) {
    const v = this.systemValues(g, stateOf);
    const f = (x, d = 3) => (x === null || !isFinite(x) ? "—" : (Math.abs(x) < Math.pow(10, -d) / 2 ? 0 : x).toFixed(d));
    return { t: t.toFixed(2), ek: f(v.ek), ep: f(v.ep), em: f(v.em), px: f(v.px), py: f(v.py), xcm: f(v.xcm), ycm: f(v.ycm), vavg: f(v.vavg) };
  }

  /**
   * Columnas visibles: el usuario elige qué magnitudes medir (t siempre se incluye). La elección se
   * recuerda por tipo de objeto (masa, resorte, péndulo, sistema...) en este navegador.
   */
  updateColumns() {
    this.allColumns = this.getColumnsFor(this.selectedTargetId);
    this.colKind = this.allColumns.map((c) => c.key).join(",");
    if (!this.hiddenCols) {
      try { this.hiddenCols = JSON.parse(localStorage.getItem("lab.tableHiddenCols") || "{}"); } catch (e) { this.hiddenCols = {}; }
    }
    const hidden = new Set(this.hiddenCols[this.colKind] || []);
    this.columns = this.allColumns.filter((c) => c.key === "t" || !hidden.has(c.key));
    this.renderColumnPicker();
    this.renderHeader();
    this.syncAngleUI();
    if (this.rows && this.rows.length && this.renderFullTable) this.renderFullTable();
  }

  /** Casillas para activar/desactivar cada magnitud de la tabla */
  renderColumnPicker() {
    const box = document.getElementById("table-cols");
    if (!box) return;
    const hidden = new Set(this.hiddenCols[this.colKind] || []);
    const cols = this.allColumns.filter((c) => c.key !== "t");
    const save = (set) => {
      this.hiddenCols[this.colKind] = [...set];
      try { localStorage.setItem("lab.tableHiddenCols", JSON.stringify(this.hiddenCols)); } catch (e) { /* sin almacenamiento */ }
      this.updateColumns();
    };
    box.innerHTML = "";
    for (const c of cols) {
      const on = !hidden.has(c.key);
      const unit = (c.label.match(/\(([^()]*)\)\s*$/) || [])[1];
      const b = document.createElement("button");
      b.type = "button";
      b.className = "col-opt" + (on ? " active" : "");
      b.setAttribute("role", "checkbox");
      b.setAttribute("aria-checked", on ? "true" : "false");
      b.title = c.desc ? `${c.label}: ${c.desc}` : c.label;
      const box1 = document.createElement("span");
      box1.className = "col-opt-box";
      box1.setAttribute("aria-hidden", "true");
      const name = document.createElement("span");
      name.className = "col-opt-name";
      name.textContent = c.label.replace(/\s*\(.*\)\s*$/, "");
      b.append(box1, name);
      if (unit) {
        const u = document.createElement("span");
        u.className = "col-opt-unit";
        u.textContent = unit;
        b.appendChild(u);
      }
      b.addEventListener("click", () => {
        const set = new Set(this.hiddenCols[this.colKind] || []);
        if (set.has(c.key)) set.delete(c.key); else set.add(c.key);
        save(set);
      });
      box.appendChild(b);
    }
    const count = document.getElementById("table-cols-count");
    if (count) count.textContent = `${cols.filter((c) => !hidden.has(c.key)).length} / ${cols.length}`;
    const all = document.getElementById("btn-table-cols-all");
    const none = document.getElementById("btn-table-cols-none");
    if (all) all.onclick = () => save(new Set());
    if (none) none.onclick = () => save(new Set(cols.map((c) => c.key)));
  }

  /** Columnas (magnitudes) disponibles para un objetivo dado */
  /** Columnas con nombres claros y una explicación en lenguaje sencillo (desc) */
  getColumnsFor(targetId) {
    return this.getRawColumnsFor(targetId).map((c) => {
      const n = COLUMN_NAMES[c.label];
      const col = n ? { ...c, label: n[0], desc: n[1] } : c;
      if (col.key === "angle" && this.angleUnit === "rad") col.label = "Ángulo θ (rad)";
      if (col.key === "angle" && this.angleUnit === "pi") col.label = "Ángulo θ (× π rad)";
      return col;
    });
  }

  /** Ángulo (dado en grados) en la unidad elegida, como texto */
  angleOut(deg) {
    if (typeof deg !== "number" || !isFinite(deg)) return "—";
    if (this.angleUnit === "rad") return ((deg * Math.PI) / 180).toFixed(4);
    if (this.angleUnit === "pi") return (deg / 180).toFixed(4); // θ / π
    return deg.toFixed(1);
  }

  /**
   * Cambia la unidad de los ángulos (grados ↔ radianes) en la tabla y la gráfica, convirtiendo los
   * datos ya registrados (no hace falta repetir el experimento)
   */
  setAngleUnit(unit) {
    if (unit !== "deg" && unit !== "rad" && unit !== "pi") return;
    if (unit === this.angleUnit) { this.syncAngleUI(); return; }
    const perDeg = { deg: 1, rad: Math.PI / 180, pi: 1 / 180 }; // valor en la unidad por cada grado
    const k = perDeg[unit] / perDeg[this.angleUnit];
    this.angleUnit = unit;
    try { localStorage.setItem("lab.angleUnit", unit); } catch (e) { /* sin almacenamiento */ }
    for (const r of this.rows || []) {
      if (typeof r._deg === "number") { r.angle = this.angleOut(r._deg); continue; }
      const v = parseFloat(r.angle);
      if (isFinite(v)) r.angle = (v * k).toFixed(unit === "deg" ? 1 : 4);
    }
    this.updateColumns();
    const g = this.app && this.app.graph;
    if (g) {
      for (const p of g.points) if (p.v && typeof p.v.angle === "number") p.v.angle *= k;
      g.updateVarOptions(false);
      g.draw();
    }
    this.syncAngleUI();
  }

  /** Estado de los selectores «Ángulos: Grados / Radianes» y si se muestran (sólo si hay ángulos) */
  syncAngleUI() {
    document.querySelectorAll(".angle-unit .preset-btn").forEach((b) => b.classList.toggle("active", b.dataset.unit === this.angleUnit));
    // Sólo cuando el ángulo se está usando: columna visible en la tabla / curva o eje X en la gráfica
    const tHas = (this.columns || []).some((c) => c.key === "angle");
    const tbl = document.getElementById("table-angle-unit");
    if (tbl) tbl.classList.toggle("is-hidden", !tHas);
    const g = this.app && this.app.graph;
    const gr = document.getElementById("graph-angle-unit");
    if (gr) gr.classList.toggle("is-hidden", !(g && (g.series.includes("angle") || g.xKey === "angle")));
  }

  getRawColumnsFor(targetId) {
    let columns;
    const instT = (this.engine.instruments || []).find((i) => i.id === targetId && i.getColumns);
    if (instT) return instT.getColumns();
    if (typeof targetId === "string" && targetId.startsWith("sys:")) {
      return [
        { key: "t", label: "t (s)", align: "center" },
        { key: "ek", label: "E_cinética (J)", align: "right" },
        { key: "ep", label: "E_potencial (J)", align: "right" },
        { key: "em", label: "E_mecánica (J)", align: "right" },
        { key: "px", label: "p_x (kg·m/s)", align: "right" },
        { key: "py", label: "p_y (kg·m/s)", align: "right" },
        { key: "xcm", label: "x_cm (m)", align: "right" },
        { key: "ycm", label: "y_cm (m)", align: "right" },
        { key: "vavg", label: "|v|_media (m/s)", align: "right" }
      ];
    }
    if (targetId === "system") {
      columns = [
        { key: "t", label: "t (s)", align: "center" },
        { key: "ek", label: "E_cinética (J)", align: "right" },
        { key: "ep", label: "E_potencial (J)", align: "right" },
        { key: "em", label: "E_mecánica (J)", align: "right" },
        { key: "ed", label: "E_disipada (J)", align: "right" },
        { key: "et", label: "E_mec + E_dis (J)", align: "right" },
        { key: "px", label: "p_x (kg·m/s)", align: "right" },
        { key: "py", label: "p_y (kg·m/s)", align: "right" },
        { key: "vavg", label: "|v|_media (m/s)", align: "right" }
      ];
    } else {
      const node = this.engine.nodes.find(n => n.id === targetId);
      const conn = this.engine.connectors.find(c => c.id === targetId);

      if (node) {
        if (node.type === "slider") {
          columns = [
            { key: "t", label: "t (s)", align: "center" },
            { key: "s", label: "s (m)", align: "right" },
            { key: "vs", label: "v_s (m/s)", align: "right" },
            { key: "as", label: "a_s (m/s²)", align: "right" },
            { key: "x", label: "X (m)", align: "right" },
            { key: "y", label: "Y (m)", align: "right" },
            { key: "h", label: "h (m)", align: "right" },
            { key: "v", label: "|v| (m/s)", align: "right" },
            { key: "ek", label: "E_cinética (J)", align: "right" },
            { key: "ep", label: "E_potencial (J)", align: "right" },
            { key: "em", label: "E_mecánica (J)", align: "right" }
          ];
        } else {
          // Masa puntual o soporte
          columns = [
            { key: "t", label: "t (s)", align: "center" },
            { key: "x", label: "X (m)", align: "right" },
            { key: "y", label: "Y (m)", align: "right" },
            { key: "h", label: "h (m)", align: "right" },
            { key: "vx", label: "v_x (m/s)", align: "right" },
            { key: "vy", label: "v_y (m/s)", align: "right" },
            { key: "v", label: "|v| (m/s)", align: "right" },
            { key: "ax", label: "a_x (m/s²)", align: "right" },
            { key: "ay", label: "a_y (m/s²)", align: "right" },
            { key: "ek", label: "E_cinética (J)", align: "right" },
            { key: "ep", label: "E_potencial (J)", align: "right" },
            { key: "em", label: "E_mecánica (J)", align: "right" }
          ];
        }
      } else if (conn) {
        if (conn.type === "damper") {
          columns = [
            { key: "t", label: "t (s)", align: "center" },
            { key: "l", label: "Long. L (m)", align: "right" },
            { key: "vrel", label: "v_rel (m/s)", align: "right" },
            { key: "f", label: "Fuerza F (N)", align: "right" },
            { key: "pw", label: "Potencia disipada (W)", align: "right" }
          ];
        } else if (conn.type === "spring2d") {
          columns = [
            { key: "t", label: "t (s)", align: "center" },
            { key: "x", label: "x (m)", align: "right" },
            { key: "y", label: "y (m)", align: "right" },
            { key: "fx", label: "F_x (N)", align: "right" },
            { key: "fy", label: "F_y (N)", align: "right" },
            { key: "ep", label: "E_elástica (J)", align: "right" },
            { key: "ek", label: "E_cinética (J)", align: "right" },
            { key: "em", label: "E_mecánica (J)", align: "right" }
          ];
        } else if (conn.type === "spring") {
          columns = [
            { key: "t", label: "t (s)", align: "center" },
            { key: "l", label: "Long. L (m)", align: "right" },
            { key: "dx", label: "Deform. Δx (m)", align: "right" },
            { key: "f", label: "Fuerza |F| (N)", align: "right" },
            { key: "ep", label: "E_elástica (J)", align: "right" },
            { key: "epg", label: "E_gravitatoria (J)", align: "right" },
            { key: "ek", label: "E_cinética (J)", align: "right" },
            { key: "em", label: "E_mecánica (J)", align: "right" }
          ];
        } else if (conn.type === "pulley_rope" || (conn.type === "rope" && conn.pulleyNodes && conn.pulleyNodes.length > 0)) {
          columns = [
            { key: "t", label: "t (s)", align: "center" },
            { key: "l", label: "Longitud L (m)", align: "right" },
            { key: "tension", label: "Tensión T (N)", align: "right" },
            { key: "status", label: "Estado", align: "center" }
          ];
        } else {
          // Péndulo (Cuerda o Varilla Rígida)
          columns = [
            { key: "t", label: "t (s)", align: "center" },
            { key: "angle", label: "Ángulo θ (°)", align: "right" },
            { key: "h", label: "h (m)", align: "right" },
            { key: "v", label: "Rapidez v (m/s)", align: "right" },
            { key: "vt", label: "v_t (m/s)", align: "right" },
            { key: "w", label: "ω (rad/s)", align: "right" },
            { key: "at", label: "a_t (m/s²)", align: "right" },
            { key: "ac", label: "a_c (m/s²)", align: "right" },
            { key: "ek", label: "E_cinética (J)", align: "right" },
            { key: "ep", label: "E_potencial (J)", align: "right" },
            { key: "em", label: "E_mecánica (J)", align: "right" },
            { key: "tension", label: "Tensión T (N)", align: "right" }
          ];
        }
      } else {
        columns = [
          { key: "t", label: "t (s)", align: "center" },
          { key: "em", label: "E_mecánica (J)", align: "right" }
        ];
      }
    }
    return columns;
  }

  renderHeader() {
    if (!this.tableHead) return;
    let html = "<tr>";
    for (const col of this.columns) {
      const style = col.align === "center" ? ' style="text-align:center;"' : "";
      html += `<th${style}${col.desc ? ` title="${col.desc.replace(/"/g, "&quot;")}"` : ""}>${col.label}</th>`;
    }
    html += "</tr>";
    this.tableHead.innerHTML = html;
  }

  toggleRecording() {
    this.isRecording = !this.isRecording;
    if (this.isRecording) {
      // Las filas caen en múltiplos exactos de Δt (0, Δt, 2Δt…): la primera, en el siguiente múltiplo
      this.sampleIndex = Math.ceil(this.engine.simulationTime / this.dtSample - 1e-6);
      this.nextSampleTime = this.sampleIndex * this.dtSample;
      if (this.btnRecord) this.btnRecord.classList.add("is-recording");
      if (this.btnRecordIcon) this.btnRecordIcon.textContent = "■";
      if (this.btnRecordText) this.btnRecordText.textContent = "Detener";
      if (this.badgeStatus) {
        this.badgeStatus.textContent = "GRABANDO";
        this.badgeStatus.style.background = "#ffebee";
        this.badgeStatus.style.color = "#c62828";
      }
      // Si el instante actual ya es un múltiplo de Δt, la primera fila se toma ahora mismo
      this.collectDueSamples();
    } else {
      if (this.btnRecord) this.btnRecord.classList.remove("is-recording");
      if (this.btnRecordIcon) this.btnRecordIcon.textContent = "●";
      if (this.btnRecordText) this.btnRecordText.textContent = "Grabar en Vivo";
      if (this.badgeStatus) {
        this.badgeStatus.textContent = "PAUSADO";
        this.badgeStatus.style.background = "#f0f0f0";
        this.badgeStatus.style.color = "#111111";
      }
    }
  }

  /**
   * Se ejecuta en cada ciclo de simulación para recolectar datos a saltos de dtSample
   */
  onSimulationStep() {
    if (!this.isRecording || this.engine.isPaused) return;
    this.collectDueSamples();
  }

  /**
   * Toma todas las filas cuyo instante t = k·Δt ya se alcanzó. La simulación avanza en fotogramas de
   * 1/60 s, así que cada fila se interpola entre los dos fotogramas que rodean su instante exacto:
   * el salto entre filas es siempre el Δt pedido (también 0.02 s, 0.03 s…), sin acumular retrasos.
   */
  collectDueSamples() {
    const cur = this.engine.simulationTime;
    const dt = this.dtSample;
    if (this.sampleIndex === undefined || !isFinite(this.nextSampleTime)) {
      this.sampleIndex = Math.ceil(cur / dt - 1e-6);
      this.nextSampleTime = this.sampleIndex * dt;
    }
    let guard = 0;
    while (this.nextSampleTime <= cur + 1e-6 && guard++ < 1000) {
      const row = this.rowAtTime(this.nextSampleTime);
      if (row) {
        this.rows.push(row);
        if (this.rows.length > this.maxRows) this.rows.shift();
        this.renderRowAppend(row);
      }
      this.sampleIndex++;
      this.nextSampleTime = this.sampleIndex * dt;
    }
    this.updateStatusInfo();
  }

  /** Decimales del tiempo en la tabla: los que necesita Δt (al menos 2) */
  timeDecimals() {
    const d = this.dtSample;
    for (let k = 2; k <= 4; k++) if (Math.abs(d * 10 ** k - Math.round(d * 10 ** k)) < 1e-6) return k;
    return 4;
  }

  /**
   * Fila de la magnitud elegida en el instante exacto t, a partir del historial grabado:
   * interpolación lineal entre los fotogramas anterior y posterior (o el estado actual si no hay historial).
   */
  rowAtTime(t, hint) {
    const H = this.engine.history || [];
    const tTxt = t.toFixed(this.timeDecimals());
    if (!H.length) {
      const r = this.extractValuesFromEngine(t);
      if (r) r.t = tTxt;
      return r;
    }
    // Fotograma B: el primero con tiempo ≥ t (búsqueda hacia atrás desde el final, o hacia delante desde la pista)
    let b;
    if (hint && hint.idx !== undefined) {
      b = hint.idx;
      while (b < H.length - 1 && H[b].time < t - 1e-9) b++;
      hint.idx = b;
    } else {
      b = H.length - 1;
      while (b > 0 && H[b - 1].time >= t - 1e-9) b--;
    }
    const B = H[b];
    const A = b > 0 ? H[b - 1] : B;
    if (Math.abs(B.time - t) < 1e-6 || B === A || t >= B.time) {
      const r = this.extractValuesFromFrame(B, t);
      if (r) r.t = tTxt;
      return r;
    }
    if (t <= A.time) {
      const r = this.extractValuesFromFrame(A, t);
      if (r) r.t = tTxt;
      return r;
    }
    const f = (t - A.time) / (B.time - A.time);
    const ra = this.extractValuesFromFrame(A, t);
    const rb = this.extractValuesFromFrame(B, t);
    if (!ra || !rb) return ra || rb;
    const out = {};
    for (const k of Object.keys(ra)) {
      const a = ra[k], bb = rb[k];
      const na = typeof a === "number" ? a : (typeof a === "string" && /^[+-]?(\d|\.\d)/.test(a) ? parseFloat(a) : NaN);
      const nb = typeof bb === "number" ? bb : (typeof bb === "string" && /^[+-]?(\d|\.\d)/.test(bb) ? parseFloat(bb) : NaN);
      if (isFinite(na) && isFinite(nb)) {
        const v = na + (nb - na) * f;
        if (typeof a === "number") out[k] = v;
        else {
          const dec = (a.split(".")[1] || "").replace(/[^0-9].*$/, "").length;
          const txt = Math.abs(v) < 0.5 * 10 ** -dec ? (0).toFixed(dec) : v.toFixed(dec);
          out[k] = a.startsWith("+") && v >= 0 ? "+" + txt : txt;
        }
      } else out[k] = f < 0.5 ? a : bb;
    }
    out.t = tTxt;
    return out;
  }

  extractValuesFromEngine(simTime, targetId = this.selectedTargetId) {
    const instT = (this.engine.instruments || []).find((i) => i.id === targetId && i.getValues);
    if (instT) return instT.getValues(simTime, this.engine);
    const ppm = this.engine.pixelsPerMeter;
    const rf = this.engine.referenceFrame;
    const g = this.engine.gravityVal;
    const maxY = (this.engine.sheet ? this.engine.sheet.height : 900) - 20;

    const safeDec = (val, dec = 3) => {
      if (typeof val !== "number" || isNaN(val)) return (0).toFixed(dec);
      const limit = Math.pow(10, -dec) / 2;
      return Math.abs(val) < limit ? (0).toFixed(dec) : val.toFixed(dec);
    };

    if (typeof targetId === "string" && targetId.startsWith("sys:")) {
      const g = this.systemById(targetId);
      if (!g) return null;
      return this.systemRow(g, (n) => ({ x: n.position.x, y: n.position.y, vx: n.velocity.x, vy: n.velocity.y }), simTime);
    }
    if (targetId === "system") {
      const tel = this.engine.calculateTelemetry();
      return {
        t: safeDec(simTime, 2),
        ek: safeDec(tel.kineticEnergy, 3),
        ep: safeDec(tel.potentialEnergy, 3),
        em: safeDec(tel.totalEnergy, 3),
        ed: safeDec(tel.dissipatedEnergy, 3),
        et: safeDec(tel.totalEnergy + tel.dissipatedEnergy, 3),
        px: safeDec(tel.momentumX, 3),
        py: safeDec(tel.momentumY, 3),
        vavg: safeDec(tel.avgSpeed, 3)
      };
    }

    const node = this.engine.nodes.find(n => n.id === targetId);
    if (node) {
      const xM = rf ? rf.toPhysicalX(node.position.x) : (node.position.x / ppm);
      const yM = rf ? rf.toPhysicalY(node.position.y) : (node.position.y / ppm);
      const hM = rf ? rf.getGravitationalHeight(node.position.y) : (Math.max(0, maxY - (node.radius || 20) - node.position.y) / ppm);
      const vPhys = rf ? rf.toPhysicalVel(node.velocity) : { x: node.velocity.x / ppm, y: node.velocity.y / ppm };
      const vM = node.velocity.mag() / ppm;
      const mass = node.isStatic ? 0 : (node.mass || 2.0);
      const ek = 0.5 * mass * vM * vM;

      // Ep gravitatoria + elástica de resortes conectados a esta masa
      let ep = mass * g * hM;
      for (const c of this.engine.connectors) {
        if (c.type === "spring" && (c.nodeA === node || c.nodeB === node)) {
          const curL = (c.currentLength !== undefined ? c.currentLength : c.nodeA.position.dist(c.nodeB.position)) / ppm;
          const restL = c.restLength / ppm;
          const dx = curL - restL;
          const other = (c.nodeA === node) ? c.nodeB : c.nodeA;
          const factor = other.isStatic ? 1.0 : 0.5;
          ep += factor * 0.5 * c.stiffness * dx * dx;
        } else if (c.type === "spring2d" && (c.nodeA === node || c.nodeB === node)) {
          const other = (c.nodeA === node) ? c.nodeB : c.nodeA;
          ep += (other.isStatic ? 1.0 : 0.5) * c.energy(ppm);
        }
      }
      const em = ek + ep;

      if (node.type === "slider") {
        const sM = (node.s || 0) / ppm;
        const vsM = (node.sVel || 0) / ppm;
        // Aceleración a lo largo del riel (con signo: positiva en el sentido en que crece s)
        const dirS = node.getDir ? node.getDir() : { x: 1, y: 0 };
        const asM = node.aMeasValid ? ((node.aMeasX || 0) * dirS.x + (node.aMeasY || 0) * dirS.y) / ppm : null;
        return {
          t: safeDec(simTime, 2),
          s: safeDec(sM, 3),
          vs: safeDec(vsM, 3),
          as: asM === null ? "—" : safeDec(asM, 3),
          x: safeDec(xM, 3),
          y: safeDec(yM, 3),
          h: safeDec(hM, 3),
          v: safeDec(vM, 3),
          ek: safeDec(ek, 3),
          ep: safeDec(ep, 3),
          em: safeDec(em, 3)
        };
      } else {
        return {
          t: safeDec(simTime, 2),
          x: safeDec(xM, 3),
          y: safeDec(yM, 3),
          h: safeDec(hM, 3),
          vx: safeDec(vPhys.x, 3),
          vy: safeDec(vPhys.y, 3),
          v: safeDec(vM, 3),
          // Aceleración medida a = Δv/Δt (eje Y hacia arriba, como v_y)
          ax: node.aMeasValid ? safeDec((node.aMeasX || 0) / ppm, 3) : "—",
          ay: node.aMeasValid ? safeDec(-(node.aMeasY || 0) / ppm, 3) : "—",
          ek: safeDec(ek, 3),
          ep: safeDec(ep, 3),
          em: safeDec(em, 3)
        };
      }
    }

    const conn = this.engine.connectors.find(c => c.id === targetId);
    if (conn) {
      if (conn.type === "damper") {
        return {
          t: safeDec(simTime, 2),
          l: safeDec(conn.currentLength / ppm, 3),
          vrel: safeDec(conn.relSpeed, 3),
          f: safeDec(conn.currentForce, 3),
          pw: safeDec(conn.power, 3)
        };
      }
      if (conn.type === "spring2d") {
        const x = (conn.nodeB.position.x - conn.nodeA.position.x) / ppm;
        const y = -(conn.nodeB.position.y - conn.nodeA.position.y) / ppm;
        const ep = conn.energy(ppm);
        let ek = 0;
        for (const n of [conn.nodeA, conn.nodeB]) {
          if (n.isStatic || !isFinite(n.mass)) continue;
          const vN = n.velocity.mag() / ppm;
          ek += 0.5 * n.mass * vN * vN;
        }
        return {
          t: safeDec(simTime, 2), x: safeDec(x, 3), y: safeDec(y, 3),
          fx: safeDec(-conn.kx * x, 3), fy: safeDec(-conn.ky * y, 3),
          ep: safeDec(ep, 3), ek: safeDec(ek, 3), em: safeDec(ep + ek, 3)
        };
      }
      if (conn.type === "spring") {
        const curL = (conn.currentLength !== undefined ? conn.currentLength : conn.nodeA.position.dist(conn.nodeB.position)) / ppm;
        const restL = conn.restLength / ppm;
        const deltaX = curL - restL;
        const forceN = Math.abs(conn.currentForce !== undefined ? conn.currentForce : conn.stiffness * deltaX);
        const ep = 0.5 * conn.stiffness * deltaX * deltaX;

        // E_mecánica = cinética + elástica + gravitatoria de las masas que se mueven (resorte vertical incluido)
        let ek = 0;
        let epg = 0;
        const gval = this.engine.gravityVal || 0;
        for (const n of [conn.nodeA, conn.nodeB]) {
          if (n.isStatic || !isFinite(n.mass)) continue;
          const vN = n.velocity.mag() / ppm;
          ek += 0.5 * n.mass * vN * vN;
          const hN = rf ? rf.getGravitationalHeight(n.position.y) : -n.position.y / ppm;
          epg += n.mass * gval * hN;
        }
        const em = ek + ep + epg;

        return {
          t: safeDec(simTime, 2),
          l: safeDec(curL, 3),
          dx: (deltaX >= 0 ? `+${safeDec(deltaX, 3)}` : safeDec(deltaX, 3)),
          f: safeDec(forceN, 2),
          ep: safeDec(ep, 3),
          epg: safeDec(epg, 3),
          ek: safeDec(ek, 3),
          em: safeDec(em, 3)
        };
      } else if (conn.type === "pulley_rope" || (conn.type === "rope" && conn.pulleyNodes && conn.pulleyNodes.length > 0)) {
        const lM = (conn.length || 0) / ppm;
        const tension = conn.tension || 0;
        const status = conn.isTaut ? "Tensa" : "Floja";
        return {
          t: safeDec(simTime, 2),
          l: safeDec(lM, 3),
          tension: safeDec(tension, 2),
          status: status
        };
      } else {
        // Péndulo (Cuerda o Varilla Rígida)
        const pivot = (conn.nodeA.isStatic || (!conn.nodeB.isStatic && conn.nodeA.position.y <= conn.nodeB.position.y))
          ? conn.nodeA : conn.nodeB;
        const bob = (pivot === conn.nodeA) ? conn.nodeB : conn.nodeA;

        const dxPx = bob.position.x - pivot.position.x;
        const dyPx = bob.position.y - pivot.position.y;
        // Ángulo de deflexión theta: 0° vertical hacia abajo, positivo derecha, negativo izquierda
        const angleRad = Math.atan2(dxPx, dyPx);
        const angleDeg = angleRad * (180 / Math.PI);

        const lengthM = (conn.length || Math.hypot(dxPx, dyPx)) / ppm;
        const vM = bob.velocity.mag() / ppm;
        const mass = bob.isStatic ? 0 : (bob.mass || 2.0);

        const hM = rf ? rf.getGravitationalHeight(bob.position.y) : (Math.max(0, maxY - (bob.radius || 20) - bob.position.y) / ppm);
        const ek = 0.5 * mass * vM * vM;
        const ep = mass * g * hM;
        const em = ek + ep;

        let tension = 0;
        if (lengthM > 0.001 && mass > 0) {
          tension = mass * (g * Math.cos(angleRad) + (vM * vM) / lengthM);
          if (conn.type === "rope" && tension < 0) tension = 0;
        }
        // Componentes con signo en la dirección en que crece θ (e_θ = (cos θ, −sen θ) en pantalla):
        // v_t = v·e_θ, ω = v_t / r, a_t = a·e_θ, a_c = v_t² / r (hacia el pivote)
        const rM = Math.max(1e-6, Math.hypot(dxPx, dyPx) / ppm);
        const eX = Math.cos(angleRad);
        const eY = -Math.sin(angleRad);
        const vt = (bob.velocity.x * eX + bob.velocity.y * eY) / ppm;
        const at = bob.aMeasValid ? ((bob.aMeasX || 0) * eX + (bob.aMeasY || 0) * eY) / ppm : null;

        return {
          t: safeDec(simTime, 2),
          angle: this.angleOut(angleDeg),
          _deg: angleDeg, // valor exacto en grados (para cambiar de unidad sin perder precisión)
          h: safeDec(hM, 3),
          v: safeDec(vM, 3),
          vt: safeDec(vt, 3),
          w: safeDec(vt / rM, 3),
          at: at === null ? "—" : safeDec(at, 3),
          ac: safeDec((vt * vt) / rM, 3),
          ek: safeDec(ek, 3),
          ep: safeDec(ep, 3),
          em: safeDec(em, 3),
          tension: safeDec(tension, 2)
        };
      }
    }

    return null;
  }

  /**
   * Extrae del búfer del historial todas las muestras a intervalos exactos de dtSample
   */
  generateFromHistory() {
    const history = this.engine.history;
    if (!history || history.length === 0) {
      this.clearTable();
      return;
    }

    this.rows = [];
    const tStart = history[0].time;
    const tEnd = history[history.length - 1].time;
    const dt = this.dtSample;

    // Instantes exactos k·Δt dentro del historial, interpolados entre fotogramas
    const hint = { idx: 0 };
    for (let k = Math.ceil(tStart / dt - 1e-6); k * dt <= tEnd + 1e-6; k++) {
      const row = this.rowAtTime(k * dt, hint);
      if (row) this.rows.push(row);
      if (this.rows.length >= this.maxRows) break;
    }
    // La grabación en vivo continúa desde el siguiente múltiplo de Δt
    this.sampleIndex = Math.floor(tEnd / dt + 1e-6) + 1;
    this.nextSampleTime = this.sampleIndex * dt;

    this.renderFullTable();
    this.updateStatusInfo();
  }

  extractValuesFromFrame(frame, displayTime, targetId = this.selectedTargetId) {
    if (frame.instValues && frame.instValues.has(targetId)) {
      return { ...frame.instValues.get(targetId), t: displayTime.toFixed(2) };
    }
    const ppm = this.engine.pixelsPerMeter;
    const rf = this.engine.referenceFrame;
    const g = this.engine.gravityVal;
    const maxY = (this.engine.sheet ? this.engine.sheet.height : 900) - 20;

    const safeDec = (val, dec = 3) => {
      if (typeof val !== "number" || isNaN(val)) return (0).toFixed(dec);
      const limit = Math.pow(10, -dec) / 2;
      return Math.abs(val) < limit ? (0).toFixed(dec) : val.toFixed(dec);
    };

    if (typeof targetId === "string" && targetId.startsWith("sys:")) {
      const g = this.systemById(targetId);
      if (!g) return null;
      const byNode = new Map(frame.nodes.map((it) => [it.node, it]));
      return this.systemRow(g, (n) => {
        const it = byNode.get(n);
        return it ? { x: it.x, y: it.y, vx: it.vx, vy: it.vy } : (n.isStatic ? { x: n.position.x, y: n.position.y, vx: 0, vy: 0 } : null);
      }, displayTime);
    }
    if (targetId === "system" && frame.tel) {
      const ed = frame.diss || 0;
      return {
        t: safeDec(displayTime, 2),
        ek: safeDec(frame.tel.ek, 3),
        ep: safeDec(frame.tel.ep, 3),
        em: safeDec(frame.tel.em, 3),
        ed: safeDec(ed, 3),
        et: safeDec(frame.tel.em + ed, 3),
        px: safeDec(frame.tel.px, 3),
        py: safeDec(frame.tel.py, 3),
        vavg: safeDec(frame.tel.vavg, 3)
      };
    }

    if (targetId === "system") {
      let kineticEnergy = 0;
      let gravitationalEnergy = 0;
      let movingBodies = 0;
      let avgSpeed = 0;

      for (const item of frame.nodes) {
        if (!item.isStatic) {
          const speedM = Math.hypot(item.vx, item.vy) / ppm;
          const mass = item.node ? item.node.mass : 2.0;
          kineticEnergy += 0.5 * mass * speedM * speedM;
          avgSpeed += speedM;
          const heightM = rf ? rf.getGravitationalHeight(item.y) : (Math.max(0, maxY - 20 - item.y) / ppm);
          gravitationalEnergy += mass * g * heightM;
          movingBodies++;
        }
      }

      let elasticEnergy = 0;
      for (const conn of this.engine.connectors) {
        if (conn.type === "spring") {
          const nA = frame.nodes.find(n => n.node === conn.nodeA);
          const nB = frame.nodes.find(n => n.node === conn.nodeB);
          if (nA && nB) {
            const dist = Math.hypot(nB.x - nA.x, nB.y - nA.y);
            const deltaM = (dist - conn.restLength) / ppm;
            elasticEnergy += 0.5 * conn.stiffness * deltaM * deltaM;
          }
        } else if (conn.type === "spring2d") {
          const nA = frame.nodes.find(n => n.node === conn.nodeA);
          const nB = frame.nodes.find(n => n.node === conn.nodeB);
          if (nA && nB) elasticEnergy += 0.5 * conn.kx * ((nB.x - nA.x) / ppm) ** 2 + 0.5 * conn.ky * ((nB.y - nA.y) / ppm) ** 2;
        }
      }

      const potEnergy = gravitationalEnergy + elasticEnergy;
      const totEnergy = kineticEnergy + potEnergy;
      const vAvg = movingBodies > 0 ? (avgSpeed / movingBodies) : 0;

      return {
        t: safeDec(displayTime, 2),
        ek: safeDec(kineticEnergy, 2),
        ep: safeDec(potEnergy, 2),
        em: safeDec(totEnergy, 2),
        vavg: safeDec(vAvg, 2)
      };
    }

    const nodeItem = frame.nodes.find(n => n.node && n.node.id === targetId);
    if (nodeItem) {
      const xM = rf ? rf.toPhysicalX(nodeItem.x) : (nodeItem.x / ppm);
      const yM = rf ? rf.toPhysicalY(nodeItem.y) : (nodeItem.y / ppm);
      const hM = rf ? rf.getGravitationalHeight(nodeItem.y) : (Math.max(0, maxY - 20 - nodeItem.y) / ppm);
      const vPhys = rf ? rf.toPhysicalVel({ x: nodeItem.vx, y: nodeItem.vy }) : { x: nodeItem.vx / ppm, y: nodeItem.vy / ppm };
      const vM = Math.hypot(nodeItem.vx, nodeItem.vy) / ppm;
      const mass = nodeItem.isStatic ? 0 : (nodeItem.node ? nodeItem.node.mass : 2.0);
      const ek = 0.5 * mass * vM * vM;

      let ep = mass * g * hM;
      for (const c of this.engine.connectors) {
        if (c.type === "spring" && (c.nodeA === nodeItem.node || c.nodeB === nodeItem.node)) {
          const nA = frame.nodes.find(n => n.node === c.nodeA);
          const nB = frame.nodes.find(n => n.node === c.nodeB);
          if (nA && nB) {
            const dist = Math.hypot(nB.x - nA.x, nB.y - nA.y);
            const deltaM = (dist - c.restLength) / ppm;
            const otherIsStatic = (c.nodeA === nodeItem.node) ? c.nodeB.isStatic : c.nodeA.isStatic;
            const factor = otherIsStatic ? 1.0 : 0.5;
            ep += factor * 0.5 * c.stiffness * deltaM * deltaM;
          }
        } else if (c.type === "spring2d" && (c.nodeA === nodeItem.node || c.nodeB === nodeItem.node)) {
          const nA = frame.nodes.find(n => n.node === c.nodeA);
          const nB = frame.nodes.find(n => n.node === c.nodeB);
          if (nA && nB) {
            const otherIsStatic = (c.nodeA === nodeItem.node) ? c.nodeB.isStatic : c.nodeA.isStatic;
            ep += (otherIsStatic ? 1.0 : 0.5) * (0.5 * c.kx * ((nB.x - nA.x) / ppm) ** 2 + 0.5 * c.ky * ((nB.y - nA.y) / ppm) ** 2);
          }
        }
      }
      const em = ek + ep;

      if (nodeItem.node && nodeItem.node.type === "slider") {
        const sM = (nodeItem.s !== null ? nodeItem.s : 0) / ppm;
        const vsM = (nodeItem.sVel !== null ? nodeItem.sVel : 0) / ppm;
        const ang = nodeItem.railAngle !== undefined ? nodeItem.railAngle : (nodeItem.node.railAngle || 0);
        const asM = nodeItem.av ? ((nodeItem.ax || 0) * Math.cos(ang) + (nodeItem.ay || 0) * Math.sin(ang)) / ppm : null;
        return {
          t: safeDec(displayTime, 2),
          s: safeDec(sM, 3),
          vs: safeDec(vsM, 3),
          as: asM === null ? "—" : safeDec(asM, 3),
          x: safeDec(xM, 3),
          y: safeDec(yM, 3),
          h: safeDec(hM, 3),
          v: safeDec(vM, 3),
          ek: safeDec(ek, 3),
          ep: safeDec(ep, 3),
          em: safeDec(em, 3)
        };
      } else {
        return {
          t: safeDec(displayTime, 2),
          x: safeDec(xM, 3),
          y: safeDec(yM, 3),
          h: safeDec(hM, 3),
          vx: safeDec(vPhys.x, 3),
          vy: safeDec(vPhys.y, 3),
          v: safeDec(vM, 3),
          ax: nodeItem.av ? safeDec((nodeItem.ax || 0) / ppm, 3) : "—",
          ay: nodeItem.av ? safeDec(-(nodeItem.ay || 0) / ppm, 3) : "—",
          ek: safeDec(ek, 3),
          ep: safeDec(ep, 3),
          em: safeDec(em, 3)
        };
      }
    }

    const conn = this.engine.connectors.find(c => c.id === targetId);
    if (conn) {
      if (conn.type === "pulley_rope" || (conn.type === "rope" && conn.pulleyNodes && conn.pulleyNodes.length > 0)) {
        const lM = (conn.length || 0) / ppm;
        const tension = conn.tension || 0;
        const status = conn.isTaut ? "Tensa" : "Floja";
        return {
          t: safeDec(displayTime, 2),
          l: safeDec(lM, 3),
          tension: safeDec(tension, 2),
          status: status
        };
      }
      const nA = frame.nodes.find(n => n.node === conn.nodeA);
      const nB = frame.nodes.find(n => n.node === conn.nodeB);
      if (nA && nB) {
        const dist = Math.hypot(nB.x - nA.x, nB.y - nA.y);
        const curL = dist / ppm;

        if (conn.type === "spring2d") {
          const x = (nB.x - nA.x) / ppm, y = -(nB.y - nA.y) / ppm;
          const ep = 0.5 * conn.kx * x * x + 0.5 * conn.ky * y * y;
          let ek = 0;
          for (const it of [nA, nB]) {
            if (!it.node || it.node.isStatic || !isFinite(it.node.mass)) continue;
            const vN = Math.hypot(it.vx, it.vy) / ppm;
            ek += 0.5 * it.node.mass * vN * vN;
          }
          return {
            t: safeDec(displayTime, 2), x: safeDec(x, 3), y: safeDec(y, 3),
            fx: safeDec(-conn.kx * x, 3), fy: safeDec(-conn.ky * y, 3),
            ep: safeDec(ep, 3), ek: safeDec(ek, 3), em: safeDec(ep + ek, 3)
          };
        }

        if (conn.type === "damper") {
          const ux = dist > 0 ? (nB.x - nA.x) / dist : 0;
          const uy = dist > 0 ? (nB.y - nA.y) / dist : 0;
          const vrel = ((nB.vx - nA.vx) * ux + (nB.vy - nA.vy) * uy) / ppm;
          return {
            t: safeDec(displayTime, 2),
            l: safeDec(curL, 3),
            vrel: safeDec(vrel, 3),
            f: safeDec(-conn.coefficient * vrel, 3),
            pw: safeDec(conn.coefficient * vrel * vrel, 3)
          };
        }

        if (conn.type === "spring") {
          const restL = conn.restLength / ppm;
          const deltaX = curL - restL;
          const forceN = Math.abs(conn.stiffness * deltaX);
          const ep = 0.5 * conn.stiffness * deltaX * deltaX;

          let ek = 0;
          let epg = 0;
          const gval = this.engine.gravityVal || 0;
          for (const [item, node] of [[nA, conn.nodeA], [nB, conn.nodeB]]) {
            if (item.isStatic || !node || !isFinite(node.mass)) continue;
            const vN = Math.hypot(item.vx, item.vy) / ppm;
            ek += 0.5 * node.mass * vN * vN;
            const hN = rf ? rf.getGravitationalHeight(item.y) : -item.y / ppm;
            epg += node.mass * gval * hN;
          }
          const em = ek + ep + epg;

          return {
            t: safeDec(displayTime, 2),
            l: safeDec(curL, 3),
            dx: (deltaX >= 0 ? `+${safeDec(deltaX, 3)}` : safeDec(deltaX, 3)),
            f: safeDec(forceN, 2),
            ep: safeDec(ep, 3),
            epg: safeDec(epg, 3),
            ek: safeDec(ek, 3),
            em: safeDec(em, 3)
          };
        } else {
          // Péndulo (Cuerda o Varilla Rígida)
          const pivot = (nA.isStatic || (!nB.isStatic && nA.y <= nB.y)) ? nA : nB;
          const bob = (pivot === nA) ? nB : nA;
          const bobNode = (pivot === nA) ? conn.nodeB : conn.nodeA;

          const dxPx = bob.x - pivot.x;
          const dyPx = bob.y - pivot.y;
          const angleRad = Math.atan2(dxPx, dyPx);
          const angleDeg = angleRad * (180 / Math.PI);

          const lengthM = (conn.length || dist) / ppm;
          const vM = Math.hypot(bob.vx, bob.vy) / ppm;
          const mass = bob.isStatic ? 0 : (bobNode ? bobNode.mass : 2.0);

          const hM = rf ? rf.getGravitationalHeight(bob.y) : (Math.max(0, maxY - 20 - bob.y) / ppm);
          const ek = 0.5 * mass * vM * vM;
          const ep = mass * g * hM;
          const em = ek + ep;

          let tension = 0;
          if (lengthM > 0.001 && mass > 0) {
            tension = mass * (g * Math.cos(angleRad) + (vM * vM) / lengthM);
            if (conn.type === "rope" && tension < 0) tension = 0;
          }
          const rM = Math.max(1e-6, Math.hypot(dxPx, dyPx) / ppm);
          const eX = Math.cos(angleRad);
          const eY = -Math.sin(angleRad);
          const vt = (bob.vx * eX + bob.vy * eY) / ppm;
          const at = bob.av ? ((bob.ax || 0) * eX + (bob.ay || 0) * eY) / ppm : null;

          return {
            t: safeDec(displayTime, 2),
            angle: this.angleOut(angleDeg),
          _deg: angleDeg, // valor exacto en grados (para cambiar de unidad sin perder precisión)
            h: safeDec(hM, 3),
            v: safeDec(vM, 3),
            vt: safeDec(vt, 3),
            w: safeDec(vt / rM, 3),
            at: at === null ? "—" : safeDec(at, 3),
            ac: safeDec((vt * vt) / rM, 3),
            ek: safeDec(ek, 3),
            ep: safeDec(ep, 3),
            em: safeDec(em, 3),
            tension: safeDec(tension, 2)
          };
        }
      }
    }

    return null;
  }

  renderFullTable() {
    if (!this.tableBody) return;
    if (this.rows.length === 0) {
      this.tableBody.innerHTML = `
        <tr class="table-empty-row">
          <td colspan="${this.columns.length}">Sin datos tabulados. Presiona "Grabar en Vivo" o "Tabular Historial".</td>
        </tr>`;
      return;
    }

    let html = "";
    for (let i = 0; i < this.rows.length; i++) {
      html += this.buildRowHTML(this.rows[i]);
    }
    this.tableBody.innerHTML = html;

    // Scroll automático al final
    const container = this.panel ? this.panel.querySelector(".table-scroll-container") : null;
    if (container) {
      container.scrollTop = container.scrollHeight;
    }
  }

  renderRowAppend(row) {
    if (!this.tableBody) return;
    // Si estaba el mensaje vacío, limpiarlo
    if (this.rows.length === 1) {
      this.tableBody.innerHTML = "";
    }

    const tr = document.createElement("tr");
    tr.innerHTML = this.buildRowCells(row);
    this.tableBody.appendChild(tr);

    const container = this.panel ? this.panel.querySelector(".table-scroll-container") : null;
    if (container) {
      container.scrollTop = container.scrollHeight;
    }
  }

  buildRowHTML(row) {
    return `<tr>${this.buildRowCells(row)}</tr>`;
  }

  buildRowCells(row) {
    let cells = "";
    for (const col of this.columns) {
      let val = row[col.key] !== undefined ? row[col.key] : "—";
      if (col.key === "angle" && this.angleUnit === "pi") val = piText(val);
      const style = col.align === "center" ? ' style="text-align:center;"' : "";
      cells += `<td${style}>${val}</td>`;
    }
    return cells;
  }

  clearTable() {
    this.rows = [];
    if (this.tableBody) {
      this.tableBody.innerHTML = `
        <tr class="table-empty-row">
          <td colspan="${this.columns.length}">Sin datos tabulados. Presiona "Grabar en Vivo" o "Tabular Historial".</td>
        </tr>`;
    }
    this.updateStatusInfo();
  }

  updateStatusInfo() {
    if (this.rowCountEl) {
      this.rowCountEl.textContent = `${this.rows.length} filas registradas`;
    }
    if (this.timeRangeEl) {
      if (this.rows.length > 0) {
        const tFirst = this.rows[0].t;
        const tLast = this.rows[this.rows.length - 1].t;
        this.timeRangeEl.textContent = `t ∈ [${tFirst}s .. ${tLast}s]`;
      } else {
        this.timeRangeEl.textContent = `Δt = ${this.dtSample.toFixed(2)} s`;
      }
    }
  }

  /** Texto de la tabla separado por tabuladores (se pega directo en una hoja de cálculo) */
  toTSV() {
    const lines = [this.columns.map((c) => I18N.t(c.label)).join("\t")];
    for (const row of this.rows) lines.push(this.columns.map((c) => (row[c.key] !== undefined ? I18N.t(row[c.key]) : "")).join("\t"));
    return lines.join("\n");
  }

  /** Mensaje breve en la barra de estado de la tabla (sin ventanas emergentes) */
  flash(msg) {
    const el = document.getElementById("table-time-range");
    if (!el) return;
    const prev = `Δt = ${this.dtSample.toFixed(2)} s`;
    el.textContent = msg;
    clearTimeout(this._flashT);
    this._flashT = setTimeout(() => (el.textContent = prev), 1800);
  }

  async copyToClipboard() {
    if (this.rows.length === 0) return this.flash("Tabla vacía");
    const text = this.toTSV();
    try {
      await navigator.clipboard.writeText(text);
      this.flash(`${this.rows.length} filas copiadas`);
    } catch (e) {
      // Respaldo para navegadores sin API de portapapeles
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand && document.execCommand("copy");
      document.body.removeChild(ta);
      this.flash(ok ? `${this.rows.length} filas copiadas` : "No se pudo copiar");
    }
  }

  exportCSV() {
    if (this.rows.length === 0) return this.flash("Tabla vacía");

    const headers = this.columns.map(c => `"${I18N.t(c.label).replace(/"/g, '""')}"`);
    const csvLines = [headers.join(",")];

    for (const row of this.rows) {
      const line = this.columns.map(c => {
        const val = row[c.key] !== undefined ? I18N.t(row[c.key]) : "";
        return `"${val}"`;
      });
      csvLines.push(line.join(","));
    }

    const csvContent = csvLines.join("\n");
    const blob = new Blob(["\ufeff" + csvContent], { type: "text/csv;charset=utf-8;" });
    const targetName = this.selectedTargetId === "system" ? "sistema" : `objeto_${this.selectedTargetId}`;
    const fileName = `datos_fisica_${targetName}_dt${this.dtSample.toFixed(2)}s.csv`;
    saveFile(blob, fileName, "text/csv");
  }
}
