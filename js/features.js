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
  energyBars: true,
  // Espacio aparte «Circuitos» (js/circuit_*.js): circuitos de corriente continua con su propia hoja,
  // componentes, mediciones y experimentos. false lo quita por completo (y node build.js).
  circuits: true,
  // Laboratorio realista dentro de «Circuitos» (js/circuit_dmm.js y el modo realista de js/circuit_lab.js):
  // multímetro con puntas, fuente de laboratorio, fusible, instrumentos no ideales, resistencias con
  // tolerancia y código de colores, componentes que se queman y pilas que se gastan.
  // false lo quita (y node build.js); los circuitos siguen funcionando en modo ideal.
  realLab: true,
  // Estilo minimalista (el del espacio «Circuitos») en toda la página: botones sin caja, sólo iconos y
  // símbolos de trazo fino en los menús (js/ui_minimal.js y el bloque «ESTILO MINIMALISTA» de style.css).
  // false devuelve el aspecto anterior (y node build.js).
  minimalUI: true,
  // Experimento «Masas acopladas»: elegir la orientación de la cadena de resortes (horizontal o vertical, entre
  // techo y suelo). false la deja sólo en horizontal y quita el parámetro «Orientación» (y node build.js).
  coupledOrientation: true,
  // Modelo matemático de cada experimento (js/models.js y js/circuit_models.js): sección «Modelo matemático»
  // en la guía (variables, hipótesis, ecuaciones, solución y valores actuales) y la solución dibujada como
  // línea discontinua en la gráfica. false lo quita (y node build.js).
  mathModels: true,
  // Guía breve: sólo la teoría y el modelo matemático (general y con los valores usados), sin objetivo, tabla
  // teoría–simulación ni actividad sugerida. Se abre con su propio botón (libro) de la barra superior, sin pasar
  // por el recorrido de «?». false devuelve la guía completa y el acceso desde el recorrido (y node build.js).
  compactGuide: true
};
