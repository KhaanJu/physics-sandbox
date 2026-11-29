/**
 * Configuración del laboratorio: preferencias del usuario guardadas en el navegador.
 * Colocación continua, guías de alineación, centrado entre objetos, precisión del cálculo
 * e idioma de la interfaz (ver js/i18n.js).
 */

const SETTINGS_KEY = "lab.settings";
const SETTINGS_DEFAULTS = {
  continuousPlacement: true,
  alignGuides: true,
  midpointSnap: true,
  substeps: 16
};

function loadSettings() {
  let saved = {};
  try { saved = JSON.parse(localStorage.getItem(SETTINGS_KEY) || "{}") || {}; } catch (e) { saved = {}; }
  return Object.assign({}, SETTINGS_DEFAULTS, saved);
}

function saveSettings(s) {
  try { localStorage.setItem(SETTINGS_KEY, JSON.stringify(s)); } catch (e) { /* sin almacenamiento */ }
}

function initSettings(app) {
  const panel = document.getElementById("settings-panel");
  const btn = document.getElementById("btn-tool-settings");
  if (!panel || !btn) return;

  const settings = loadSettings();
  app.settings = settings;

  // Aplicar las preferencias al motor y a la entrada
  const apply = () => {
    Object.assign(app.input.prefs, {
      continuousPlacement: !!settings.continuousPlacement,
      alignGuides: !!settings.alignGuides,
      midpointSnap: !!settings.midpointSnap
    });
    app.input.alignGuides = [];
    const n = [8, 16, 32].includes(+settings.substeps) ? +settings.substeps : 16;
    app.engine.subSteps = n;
  };

  // Reflejar el estado actual en los controles
  const sync = () => {
    panel.querySelectorAll("[data-setting]").forEach((c) => { c.checked = !!settings[c.dataset.setting]; });
    panel.querySelectorAll("#st-precision .preset-btn").forEach((b) => b.classList.toggle("active", +b.dataset.substeps === app.engine.subSteps));
    panel.querySelectorAll("#st-lang .preset-btn").forEach((b) => b.classList.toggle("active", b.dataset.lang === I18N.lang));
  };
  app.syncSettingsUI = sync;

  panel.querySelectorAll("[data-setting]").forEach((c) => {
    c.addEventListener("change", () => {
      settings[c.dataset.setting] = c.checked;
      saveSettings(settings);
      apply();
    });
  });
  panel.querySelectorAll("#st-precision .preset-btn").forEach((b) => {
    b.addEventListener("click", () => {
      settings.substeps = +b.dataset.substeps;
      saveSettings(settings);
      apply();
      sync();
    });
  });
  panel.querySelectorAll("#st-lang .preset-btn").forEach((b) => {
    b.addEventListener("click", () => { I18N.setLang(b.dataset.lang); sync(); });
  });

  const reset = document.getElementById("btn-settings-reset");
  if (reset) {
    reset.addEventListener("click", () => {
      Object.assign(settings, SETTINGS_DEFAULTS);
      saveSettings(settings);
      apply();
      sync();
    });
  }

  // Abrir / cerrar
  const close = () => { panel.classList.add("is-hidden"); btn.classList.remove("active"); };
  btn.addEventListener("click", () => {
    const open = panel.classList.toggle("is-hidden") === false;
    btn.classList.toggle("active", open);
    if (open) sync();
  });
  const btnClose = document.getElementById("btn-close-settings");
  if (btnClose) btnClose.addEventListener("click", close);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !panel.classList.contains("is-hidden")) close();
  });

  apply();
  sync();
}
