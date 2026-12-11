/**
 * ============================================================================
 * ui_minimal.js — Estilo minimalista para toda la página (el mismo del espacio «Circuitos»)
 *
 * - Barra superior, barra de tiempo, zoom y deshacer: botones sin caja (el borde aparece al pasar el
 *   ratón, negro el activo), sólo iconos (también los menús «Agregar» y «Experimentos»).
 * - Menús: cada objeto y cada experimento lleva un símbolo de trazo fino, como un esquema técnico,
 *   en lugar de un carácter tipográfico (⏚ ◎ ⊕ ∼…).
 *
 * Es reversible: FEATURES.minimalUI = false en js/features.js (y node build.js) devuelve el aspecto
 * anterior. Todo el CSS está bajo body.ui-min (bloque «ESTILO MINIMALISTA» de style.css).
 * ============================================================================
 */

/** Símbolos 16×16 de trazo 1.5 (los mismos criterios que la paleta de circuitos) */
const UI_SYMBOLS = {
  // Objetos del menú «Agregar»
  anchor: '<path d="M2 12.5h12M4 12.5 2.8 14.5M7 12.5l-1.2 2M10 12.5l-1.2 2M13 12.5l-1.2 2M8 12.5V8"/><circle cx="8" cy="6.3" r="1.7"/>',
  pulley: '<path d="M8 1.5V3"/><circle cx="8" cy="8" r="5"/><circle cx="8" cy="8" r="1"/>',
  slider: '<path d="M1.5 13.5h13L1.5 5.5z"/><path d="M4.6 6.9l2.7 1.6-1.3 2.2-2.7-1.6z"/>',
  motorized_slider: '<path d="M1.5 12h13"/><rect x="6" y="9.5" width="4" height="2.5"/><path d="M3.5 5.5h9M3.5 5.5 5.3 4M3.5 5.5 5.3 7M12.5 5.5 10.7 4M12.5 5.5 10.7 7"/>',
  mass: '<circle cx="8" cy="8" r="5"/><circle cx="8" cy="8" r="1.2" fill="currentColor"/>',
  mobile_pulley: '<path d="M4 7V1.5M12 7V1.5M8 11v3.5"/><circle cx="8" cy="7" r="4"/><circle cx="8" cy="7" r=".9"/>',
  attractor: '<circle cx="8" cy="8" r="2.8"/><ellipse cx="8" cy="8" rx="6.6" ry="3.2"/>',
  spring: '<path d="M1 8h2.3c0-3.2 2.1-3.2 2.1 0s2.1 3.2 2.1 0 2.1-3.2 2.1 0 2.1 3.2 2.1 0H15"/>',
  damper: '<path d="M1 8h4.5M10.5 4.5h-5v7h5M8 6v4M8 8h7"/>',
  rod: '<circle cx="3" cy="8" r="1.6"/><circle cx="13" cy="8" r="1.6"/><path d="M4.6 8h6.8"/>',
  rope: '<path d="M2 12.5c2.5-7 4-1 6-4.5s3.5 1.5 6-5.5"/>',
  fixed_charge: '<circle cx="8" cy="8" r="5"/><path d="M8 5.5v5M5.5 8h5"/>',
  charged_mass: '<circle cx="8" cy="6.5" r="4"/><path d="M8 4.8v3.4M6.3 6.5h3.4M8 10.5v4M6.5 13l1.5 1.5 1.5-1.5"/>',
  particle: '<circle cx="7" cy="9" r="2" fill="currentColor"/><path d="M12 2.5v3.5M10.25 4.25h3.5"/>',
  efield: '<path d="M2.5 2v12M13.5 2v12M5 5.5h5.5M9 4l1.5 1.5L9 7M5 10.5h5.5M9 9l1.5 1.5L9 12"/>',
  bfield: '<rect x="2" y="2" width="12" height="12"/><circle cx="5.5" cy="5.5" r=".9" fill="currentColor"/><circle cx="10.5" cy="5.5" r=".9" fill="currentColor"/><circle cx="5.5" cy="10.5" r=".9" fill="currentColor"/><circle cx="10.5" cy="10.5" r=".9" fill="currentColor"/>',
  capacitor: '<path d="M1 8h5M10 8h5M6 3.5v9M10 3.5v9"/>',
  string: '<path d="M1.5 4v8M14.5 4v8M1.5 8c2-4 4.5-4 6.5 0s4.5 4 6.5 0"/>',
  ripple: '<circle cx="8" cy="8" r="1.2" fill="currentColor"/><circle cx="8" cy="8" r="3.6"/><circle cx="8" cy="8" r="6.2"/>',
  launcher: '<path d="M1.5 14h13M2.5 12.5C4 5 10 3 13.5 9"/><path d="M11.4 8.7l2.1.3.3-2.1"/>',
  photogate: '<path d="M4 14V2h8v12"/><path d="M5.5 8h5" stroke-dasharray="1.4 1.4"/>',
  ruler: '<rect x="1.5" y="5.5" width="13" height="5"/><path d="M4 5.5v2M6.5 5.5V7M9 5.5v2M11.5 5.5V7"/>',
  // Experimentos guiados (laboratorio)
  caida_libre: '<circle cx="8" cy="4" r="2.3"/><path d="M8 7.5v7M5.8 12.3 8 14.5l2.2-2.2"/>',
  tiro_parabolico: '<path d="M1.5 14h13"/><path d="M2.5 13C4.5 3 11 3 13.8 13" stroke-dasharray="2 1.6"/><circle cx="2.5" cy="13" r="1.1" fill="currentColor"/>',
  plano_inclinado: '<path d="M1.5 13.5h13L1.5 5.5z"/><path d="M4.6 6.9l2.7 1.6-1.3 2.2-2.7-1.6z"/>',
  atwood: '<circle cx="8" cy="4" r="2.6"/><path d="M5.4 4v6M10.6 4v3.5"/><rect x="3.9" y="10" width="3" height="3.5"/><rect x="9.1" y="7.5" width="3" height="3.5"/>',
  polea_movil: '<path d="M4 7V1.5M12 7V1.5M8 11v3.5"/><circle cx="8" cy="7" r="4"/><circle cx="8" cy="7" r=".9"/>',
  pendulo_simple: '<path d="M2.5 1.5h11M8 1.5l3 9"/><circle cx="11.5" cy="12" r="2"/>',
  masa_resorte: '<path d="M4 1.5h8M8 1.5V3l-2.5 1 5 1.5-5 1.5 5 1.5L8 9.5V11"/><rect x="5.5" y="11" width="5" height="3.5"/>',
  amortiguado: '<path d="M1 8h14" opacity=".35"/><path d="M1 8c1.4-6.5 2.8-6.5 3.8 0s2.2 4.2 3 0 1.6-2.6 2.2 0 1.2 1.4 1.7 0 .9-.7 1.3 0"/>',
  pendulo_doble: '<path d="M2.5 1.5h11M8 1.5 6 7l5 3.8"/><circle cx="6" cy="7" r="1.5"/><circle cx="11.6" cy="11.4" r="1.9"/>',
  masas_acopladas: '<path d="M1.5 4v8M14.5 4v8M1.5 8h1.2l.6-1.2.8 2.4.6-1.2M6.7 8h.6l.6-1.2.8 2.4.6-1.2h.4"/><circle cx="5" cy="8" r="1.4"/><circle cx="11" cy="8" r="1.4"/><path d="M12.4 8h2.1"/>',
  lissajous: '<path d="M8 8C6 4 2 4 2 8s4 4 6 0 6-4 6 0-4 4-6 0z"/>',
  choques: '<circle cx="4.5" cy="9" r="2.8"/><circle cx="11.5" cy="9" r="2.8"/><path d="M1.5 4.5h4M4 3l1.5 1.5L4 6"/>',
  cuna_newton: '<path d="M1.5 2h13M3.5 2v8M6.5 2v8M9.5 2v8M12.5 2v8"/><circle cx="3.5" cy="11.5" r="1.5"/><circle cx="6.5" cy="11.5" r="1.5"/><circle cx="9.5" cy="11.5" r="1.5"/><circle cx="12.5" cy="11.5" r="1.5"/>',
  orbita: '<circle cx="8" cy="8" r="2.4"/><ellipse cx="8" cy="8" rx="6.6" ry="4"/><circle cx="14.2" cy="9.2" r="1" fill="currentColor"/>',
  arquimedes: '<path d="M2.5 3v10.5h11V3M2.5 7h11"/><rect x="6" y="5" width="4" height="4"/>',
  coulomb: '<circle cx="4.5" cy="8" r="2.9"/><circle cx="11.5" cy="8" r="2.9"/><path d="M3.2 8h2.6M4.5 6.7v2.6M10.2 8h2.6"/>',
  lineas_campo: '<circle cx="3.5" cy="8" r="1.6"/><circle cx="12.5" cy="8" r="1.6"/><path d="M5.1 8h5.8M5 6.8c2-3 4-3 6 0M5 9.2c2 3 4 3 6 0"/>',
  capacitancia: '<path d="M1 8h5M10 8h5M6 3.5v9M10 3.5v9"/>',
  deflexion_electrica: '<path d="M3 3h10M3 13h10"/><path d="M1 8c5 0 8-.5 14-4" stroke-dasharray="2 1.5"/>',
  ciclotron: '<path d="M8 8a1 1 0 0 1 2 0 2 2 0 0 1-4 0 3 3 0 0 1 6 0 4 4 0 0 1-8 0 5 5 0 0 1 10 0"/>',
  selector_velocidades: '<path d="M3 3h10M3 13h10M1 8h14"/><circle cx="5.5" cy="5.6" r=".8" fill="currentColor"/><circle cx="10.5" cy="5.6" r=".8" fill="currentColor"/><circle cx="5.5" cy="10.4" r=".8" fill="currentColor"/><circle cx="10.5" cy="10.4" r=".8" fill="currentColor"/>',
  cuerda_tensa: '<path d="M1.5 4v8M14.5 4v8M1.5 8c2-4 4.5-4 6.5 0s4.5 4 6.5 0"/>',
  cubeta_ondas: '<circle cx="8" cy="8" r="1.2" fill="currentColor"/><circle cx="8" cy="8" r="3.6"/><circle cx="8" cy="8" r="6.2"/>',
  // Experimentos de circuitos
  ohm: '<path d="M1 8h2.5l1-3 2 6 2-6 2 6 1-3H15"/>',
  divisor_tension: '<path d="M8 1v2l-2 .8 4 1.4-4 1.4L8 7.4V8.6l-2 .8 4 1.4-4 1.4 2 .8V15M8 8h5"/><circle cx="13" cy="8" r=".9" fill="currentColor"/>',
  serie_paralelo: '<circle cx="8" cy="8" r="4.5"/><path d="M1 8h2.5M12.5 8H15M5 5l6 6M11 5l-6 6"/>',
  kirchhoff: '<path d="M1.5 3h13v10h-13zM8 3v10"/><circle cx="8" cy="3" r="1" fill="currentColor"/><circle cx="8" cy="13" r="1" fill="currentColor"/>',
  resistencia_interna: '<path d="M1 8h3M4 4.5v7M6.5 6.2v3.6M6.5 8h1.5l.8-2 1.4 4 1.4-4 .8 2H15"/>',
  diodo_led: '<path d="M1 9h4M10 9h5M4 5.5v7l5.5-3.5zM9.5 5.5v7M10 4.5l2-2M12 4.5l2-2"/>',
  carga_condensador: '<path d="M1 8h5.5M9.5 8H15M6.5 3.5v9M9.5 3.5v9"/>',
  multimetro: '<rect x="3.5" y="1.5" width="9" height="13" rx="1.5"/><path d="M5.5 3.5h5v3h-5z"/><circle cx="8" cy="10.5" r="2"/><path d="M8 10.5l1.2-1.2"/>',
  efecto_carga: '<path d="M1 4h14M1 12h14M5 4v8M11 4v8"/><circle cx="11" cy="8" r="1.8"/>',
  fuente_laboratorio: '<rect x="1.5" y="3" width="13" height="10" rx="1"/><path d="M4 6h4v2.5H4z"/><circle cx="11" cy="6.5" r="1"/><circle cx="5" cy="11" r=".6" fill="currentColor"/><circle cx="11" cy="11" r=".6" fill="currentColor"/>',
  // Archivo y controles
  file_save: '<path d="M8 2v8M4.5 6.5 8 10l3.5-3.5M2.5 12v1.5h11V12"/>',
  file_open: '<path d="M2 4h4l1.3 1.5H14V13H2z"/>',
  file_share: '<circle cx="4" cy="8" r="1.6"/><circle cx="12" cy="4" r="1.6"/><circle cx="12" cy="12" r="1.6"/><path d="M5.4 7.2l5.2-2.4M5.4 8.8l5.2 2.4"/>',
  help: '<circle cx="8" cy="8" r="6.2"/><path d="M6.2 6.3a1.9 1.9 0 1 1 2.6 1.8c-.5.2-.8.6-.8 1.1v.5"/><circle cx="8" cy="11.6" r=".5" fill="currentColor"/>',
  minus: '<path d="M3.5 8h9"/>',
  plus: '<path d="M8 3.5v9M3.5 8h9"/>',
  fit: '<path d="M2 6V2h4M10 2h4v4M14 10v4h-4M6 14H2v-4"/>'
};

const sym = (k) => `<svg class="ico ui-sym" viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${UI_SYMBOLS[k]}</svg>`;

/** Cambia el carácter de cada icono de menú por su símbolo (si lo hay) */
function applySymbols(root = document) {
  const set = (el, k) => {
    if (!el || !UI_SYMBOLS[k] || el.dataset.uiSym === k) return;
    el.innerHTML = sym(k);
    el.dataset.uiSym = k;
  };
  root.querySelectorAll(".dropdown-item[data-tool]").forEach((b) => set(b.querySelector(".item-icon"), b.dataset.tool));
  root.querySelectorAll(".dropdown-item[data-exp]").forEach((b) => set(b.querySelector(".item-icon"), b.dataset.exp));
  root.querySelectorAll(".dropdown-item[data-cexp]").forEach((b) => set(b.querySelector(".item-icon"), b.dataset.cexp));
  set(root.querySelector("#btn-scene-save .item-icon"), "file_save");
  set(root.querySelector("#btn-scene-open .item-icon"), "file_open");
  set(root.querySelector("#btn-scene-share .item-icon"), "file_share");
}

export function initMinimalUI(app) {
  document.body.classList.add("ui-min");
  applySymbols();
  // Botones de texto → símbolos (el texto sigue en title / aria-label)
  const swap = (id, k, label) => {
    const b = document.getElementById(id);
    if (!b) return;
    if (label && !b.getAttribute("aria-label")) b.setAttribute("aria-label", label);
    b.innerHTML = sym(k);
  };
  swap("btn-tool-guide", "help", "Ayuda");
  swap("btn-zoom-out", "minus", "Alejar");
  swap("btn-zoom-in", "plus", "Acercar");
  swap("cw-zoom-out", "minus", "Alejar");
  swap("cw-zoom-in", "plus", "Acercar");
  swap("cw-fit", "fit", "Encuadrar el circuito");
  // Los menús que se rehacen (experimentos, circuitos) vuelven a recibir sus símbolos
  if (typeof MutationObserver !== "undefined") {
    const mo = new MutationObserver(() => applySymbols());
    for (const id of ["experiments-menu", "add-menu", "cw-exp-menu"]) {
      const el = document.getElementById(id);
      if (el) mo.observe(el, { childList: true, subtree: true });
    }
  }
  return app;
}
