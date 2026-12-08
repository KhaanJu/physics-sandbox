/**
 * ============================================================================
 * features.js — Interruptores de funciones del laboratorio
 *
 * IDEAS A FUTURO (desactivadas por ahora, el código se conserva intacto):
 *  - dataTable: Tabla de datos temporales con muestreo Δt, tabulación desde el
 *    historial y exportación CSV (js/table.js).
 *  - liveGraph: Gráfica en tiempo real de cualquier magnitud frente a t con una
 *    segunda serie de comparación (js/graph.js).
 * Para reactivarlas basta con poner su valor a true y recompilar (node build.js).
 * ============================================================================
 */
export const FEATURES = {
  dataTable: true,
  liveGraph: true,
  // Hoja de trabajo infinita (sin bordes laterales ni techo; el suelo se conserva).
  // Es el modo inicial; se puede cambiar en cualquier momento desde Referencia → Hoja (Finita / Infinita).
  infiniteSheet: true,
  // Barras de energía en vivo bajo la telemetría (js/energy_bars.js): Ec, Ep total, Q, W y Total.
  // false las quita (y node build.js).
  energyBars: true
};
