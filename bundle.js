/**
 * bundle.js — Bundle autónomo universal del Laboratorio de Física 2D
 * Generado automáticamente a partir de los módulos en js/
 * Permite ejecución nativa directa tanto en http:// como en file:/// sin restricciones de CORS.
 */
(function() {
"use strict";


/* ==========================================================================
   FILE: js/features.js
   ========================================================================== */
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
const FEATURES = {
  dataTable: true,
  liveGraph: true,
  // Hoja de trabajo infinita (sin bordes laterales ni techo; el suelo se conserva).
  // Es el modo inicial; se puede cambiar en cualquier momento desde Referencia → Hoja (Finita / Infinita).
  infiniteSheet: true
};


/* ==========================================================================
   FILE: js/i18n_en.js
   ========================================================================== */
/**
 * i18n_en.js — Diccionario español → inglés de la interfaz (ver js/i18n.js).
 * Las cifras de una clave valen como comodín; «{$}» captura texto variable.
 */

const I18N_EN = {
  "Soporte": "Anchor",
  "Riel con Carro": "Rail with Cart",
  "Polea Fija": "Fixed Pulley",
  "Polea Móvil": "Movable Pulley",
  "Carga Fija": "Fixed Charge",
  "Agua de mar": "Seawater",
  "Cuerda tensa": "Taut string",
  "y en la sonda (m)": "y at the probe (m)",
  "y en el generador (m)": "y at the driver (m)",
  "Fuerza elástica": "Spring force",
  "Fuerza eléctrica": "Electric force",
  "Campo uniforme q·E": "Uniform field q·E",
  "Fuerza magnética q·v×B": "Magnetic force q·v×B",
  "Gravitación": "Gravitation",
  "Vínculo (tensión/normal)": "Constraint (tension/normal)",
  "h_máx = {$} m": "h_max = {$} m",
  "CAPACÍMETRO": "CAPACITANCE METER",
  "sonda y = {$} m": "probe y = {$} m",
  "partícula": "particle",
  "Ep = 0 [PUNTO MÁS BAJO]": "Ep = 0 [LOWEST POINT]",
  "Tiempo transcurrido desde el inicio.": "Time elapsed since the start.",
  "E_cinética (J)": "KE (J)",
  "Energía cinética (J)": "Kinetic energy (J)",
  "Energía por estar en movimiento: crece con la rapidez (½·m·v²).": "Energy of motion: it grows with speed (½·m·v²).",
  "Energía potencial (J)": "Potential energy (J)",
  "Energía por la altura: crece cuanto más arriba está (m·g·h).": "Energy due to height: the higher it is, the more it has (m·g·h).",
  "E_mecánica (J)": "ME (J)",
  "Energía mecánica (J)": "Mechanical energy (J)",
  "Cinética + potencial. Sin rozamiento se mantiene constante.": "Kinetic + potential. Without friction it stays constant.",
  "Energía perdida (J)": "Energy lost (J)",
  "Energía convertida en calor por rozamiento, amortiguamiento o choques.": "Energy turned into heat by friction, damping or collisions.",
  "Energía total (J)": "Total energy (J)",
  "Mecánica + perdida: siempre constante (conservación de la energía).": "Mechanical + lost: always constant (conservation of energy).",
  "E_elástica (J)": "Elastic PE (J)",
  "Energía elástica (J)": "Elastic energy (J)",
  "Energía guardada en el resorte al estirarlo o comprimirlo (½·k·Δx²).": "Energy stored in the spring when it is stretched or compressed (½·k·Δx²).",
  "Energía por la altura (J)": "Energy due to height (J)",
  "Energía potencial gravitatoria de la masa (m·g·h).": "Gravitational potential energy of the mass (m·g·h).",
  "Altura sobre el nivel cero de energía.": "Height above the zero level of potential energy.",
  "Posición x (m)": "Position x (m)",
  "Posición horizontal (positiva hacia la derecha).": "Horizontal position (positive to the right).",
  "Posición y (m)": "Position y (m)",
  "Posición vertical (positiva hacia arriba).": "Vertical position (positive upward).",
  "Rapidez (m/s)": "Speed (m/s)",
  "Qué tan rápido va, sin importar hacia dónde (siempre positiva).": "How fast it moves, regardless of direction (always positive).",
  "Rapidez v (m/s)": "Speed v (m/s)",
  "Velocidad horizontal v_x (m/s)": "Horizontal velocity v_x (m/s)",
  "Velocidad hacia la derecha (+) o hacia la izquierda (−).": "Velocity to the right (+) or to the left (−).",
  "Velocidad vertical v_y (m/s)": "Vertical velocity v_y (m/s)",
  "Velocidad hacia arriba (+) o hacia abajo (−).": "Velocity upward (+) or downward (−).",
  "Aceleración horizontal a_x (m/s²)": "Horizontal acceleration a_x (m/s²)",
  "Cuánto cambia la velocidad horizontal cada segundo, con su sentido (+ derecha, − izquierda).": "How much the horizontal velocity changes each second, with its direction (+ right, − left).",
  "Aceleración vertical a_y (m/s²)": "Vertical acceleration a_y (m/s²)",
  "Cuánto cambia la velocidad vertical cada segundo, con su sentido (+ arriba, − abajo). En caída libre vale −9.81.": "How much the vertical velocity changes each second, with its direction (+ up, − down). In free fall it is −9.81.",
  "Velocidad tangencial v_t (m/s)": "Tangential velocity v_t (m/s)",
  "Tangencial: velocidad a lo largo de la trayectoria del péndulo, con sentido (+ hacia la derecha, − hacia la izquierda en la parte baja).": "Tangential: velocity along the pendulum's path, with direction (+ to the right, − to the left near the bottom).",
  "Velocidad de giro ω (rad/s)": "Angular velocity ω (rad/s)",
  "Qué tan rápido gira alrededor del punto de suspensión, con sentido.": "How fast it turns around the pivot, with direction.",
  "Aceleración tangencial a_t (m/s²)": "Tangential acceleration a_t (m/s²)",
  "Tangencial: va a lo largo de la trayectoria y hace ir más rápido o más lento. Siempre empuja hacia el centro del balanceo: es cero abajo y máxima en los extremos.": "Tangential: points along the path and speeds the bob up or slows it down. It always pushes toward the middle of the swing: zero at the bottom and largest at the ends.",
  "Aceleración centrípeta a_c (m/s²)": "Centripetal acceleration a_c (m/s²)",
  "Centrípeta: apunta hacia el punto de suspensión y no cambia la rapidez, sólo dobla la trayectoria. Es máxima abajo y cero en los extremos (v²/L).": "Centripetal: points toward the pivot and doesn't change the speed, it only bends the path. Largest at the bottom and zero at the ends (v²/L).",
  "Posición en el riel s (m)": "Position along the rail s (m)",
  "Distancia recorrida a lo largo del riel desde su centro.": "Distance traveled along the rail from its center.",
  "Velocidad en el riel v_s (m/s)": "Velocity along the rail v_s (m/s)",
  "Velocidad a lo largo del riel, con sentido.": "Velocity along the rail, with direction.",
  "Aceleración en el riel a_s (m/s²)": "Acceleration along the rail a_s (m/s²)",
  "Cuánto cambia la velocidad a lo largo del riel cada segundo, con sentido.": "How much the velocity along the rail changes each second, with direction.",
  "Ángulo θ (°)": "Angle θ (°)",
  "Inclinación respecto de la vertical: + a la derecha, − a la izquierda.": "Tilt from the vertical: + to the right, − to the left.",
  "Tensión T (N)": "Tension T (N)",
  "Tensión de la cuerda T (N)": "String tension T (N)",
  "Fuerza con que la cuerda o varilla tira de la masa.": "Force with which the string or rod pulls on the mass.",
  "Cantidad de movimiento horizontal total (masa × velocidad). Sin fuerzas externas se conserva.": "Total horizontal momentum (mass × velocity). It is conserved when there are no external forces.",
  "Cantidad de movimiento vertical total (masa × velocidad).": "Total vertical momentum (mass × velocity).",
  "Rapidez media (m/s)": "Average speed (m/s)",
  "Promedio de la rapidez de todos los cuerpos.": "Average speed of all the bodies.",
  "Longitud actual del elemento.": "Current length of the element.",
  "Longitud total de la cuerda.": "Total length of the rope.",
  "Cuánto está estirado (+) o comprimido (−) el resorte respecto de su longitud natural.": "How much the spring is stretched (+) or compressed (−) compared with its natural length.",
  "Fuerza del resorte (N)": "Spring force (N)",
  "Fuerza que hace el resorte (ley de Hooke: F = k·Δx).": "Force exerted by the spring (Hooke's law: F = k·Δx).",
  "Fuerza del amortiguador (N)": "Damper force (N)",
  "Fuerza que frena el movimiento (F = c·v).": "Force that resists the motion (F = c·v).",
  "Velocidad relativa (m/s)": "Relative velocity (m/s)",
  "Qué tan rápido se acercan o alejan los extremos del amortiguador.": "How fast the ends of the damper move toward or away from each other.",
  "Energía convertida en calor cada segundo.": "Energy turned into heat each second.",
  "Centro de masas x_cm (m)": "Center of mass x_cm (m)",
  "Posición horizontal del centro de masas del sistema (el «punto promedio» ponderado por las masas).": "Horizontal position of the system's center of mass (the \"average point\" weighted by the masses).",
  "Centro de masas y_cm (m)": "Center of mass y_cm (m)",
  "Posición vertical del centro de masas del sistema.": "Vertical position of the system's center of mass.",
  "Si la cuerda está tensa o floja.": "Whether the rope is taut or slack.",
  "Sistema {$}: {$}": "System {$}: {$}",
  "Máquina de Atwood": "Atwood machine",
  "Sistema de poleas": "Pulley system",
  "Masa–resorte amortiguado": "Damped mass–spring",
  "Masa–resorte": "Mass–spring",
  "Masas y resortes": "Masses and springs",
  "Péndulo": "Pendulum",
  "Péndulo doble": "Double pendulum",
  "Péndulo de {$} masas": "{$}-mass pendulum",
  "{$} cuerda{$} con polea": "{$} rope{$} with pulley",
  "Objeto": "Object",
  "Partícula": "Particle",
  "Masa": "Mass",
  "Polea fija": "Fixed pulley",
  "Polea móvil": "Movable pulley",
  "Carga fija": "Fixed charge",
  "Resorte": "Spring",
  "Cuerda con polea": "Rope over pulley",
  "Péndulo (varilla)": "Pendulum (rod)",
  "Péndulo (cuerda)": "Pendulum (string)",
  "Cuerda": "Rope",
  "Sistema {$}": "System {$}",
  "Ángulo θ (rad)": "Angle θ (rad)",
  "Ángulo θ (× π rad)": "Angle θ (× π rad)",
  "Detener": "Stop",
  "Grabar en Vivo": "Record Live",
  "Sin datos tabulados. Presiona \"Grabar en Vivo\" o \"Tabular Historial\".": "No data yet. Press \"Record Live\" or \"Tabulate History\".",
  "Tabla vacía": "Empty table",
  "No se pudo copiar": "Couldn't copy",
  "Magnitud {$} del eje Y": "Y-axis quantity {$}",
  "+ Añadir curva": "+ Add curve",
  "Pulsa reproducir para registrar datos": "Press play to record data",
  "Laboratorio de Física 2D": "2D Physics Lab",
  "Cinemática": "Kinematics",
  "Caída libre": "Free fall",
  "Comprobar que, sin rozamiento del aire, todos los cuerpos caen con la misma aceleración g, sin importar su masa.": "Check that, without air resistance, all bodies fall with the same acceleration g, whatever their mass.",
  "Un cuerpo soltado desde el reposo sólo siente su peso P = m·g. Por la 2ª ley de Newton a = P/m = g: la masa se cancela. La posición y la velocidad crecen con el tiempo de forma cuadrática y lineal respectivamente.": "A body released from rest feels only its weight W = m·g. By Newton's 2nd law a = W/m = g: the mass cancels out. The position grows quadratically with time and the velocity grows linearly.",
  "t_caída = √(2h/g)": "t_fall = √(2h/g)",
  "Pulsa reproducir (Espacio): ambas masas (1 kg y 8 kg) llegan a la fotopuerta a la vez.": "Press play (Space): both masses (1 kg and 8 kg) reach the photogate at the same time.",
  "La fotopuerta mide el instante de paso y la rapidez v = d/Δt_bloqueo (diámetro / tiempo de bloqueo).": "The photogate measures the moment each mass passes and its speed v = d/Δt_block (diameter / blocking time).",
  "Cambia g en Parámetros Físicos (p. ej. Luna 1.62 m/s²) y repite.": "Change g in Physical Parameters (e.g. Moon 1.62 m/s²) and repeat.",
  "Activa Visualizar → Trayectorias: las marcas (cada 0.1 s) se separan cada vez más, señal de un movimiento acelerado.": "Turn on Visualize → Trails: the marks (every 0.1 s) spread further and further apart, a sign of accelerated motion.",
  "Tiempo hasta la fotopuerta (m = 1 kg)": "Time to the photogate (m = 1 kg)",
  "Tiempo hasta la fotopuerta (m = 8 kg)": "Time to the photogate (m = 8 kg)",
  "Rapidez al pasar (v = √2gh)": "Speed when passing (v = √2gh)",
  "Rapidez por bloqueo (d/Δt)": "Speed from blocking time (d/Δt)",
  "Tiro parabólico": "Projectile motion",
  "Analizar el movimiento de un proyectil como la composición de un MRU horizontal y un MRUA vertical.": "Analyze projectile motion as a combination of uniform horizontal motion and uniformly accelerated vertical motion.",
  "Tras el disparo sólo actúa el peso. En X no hay fuerza: v_x = v₀·cosθ constante. En Y la aceleración es −g. La trayectoria es una parábola (línea discontinua = predicción ideal). Desde el mismo nivel, ángulos complementarios (30° y 60°) dan el mismo alcance y 45° da el máximo.": "After launch only the weight acts. In X there is no force: v_x = v₀·cosθ stays constant. In Y the acceleration is −g. The path is a parabola (dashed line = ideal prediction). From the same height, complementary angles (30° and 60°) give the same range, and 45° gives the maximum.",
  "y(t) = v₀·senθ·t − ½g·t²": "y(t) = v₀·sinθ·t − ½g·t²",
  "h_máx = v₀²·sen²θ / (2g)": "h_max = v₀²·sin²θ / (2g)",
  "Pulsa reproducir para lanzar. Activa Visualizar → Vectores para ver que v_x no cambia y a = g siempre apunta hacia abajo.": "Press play to launch. Turn on Visualize → Vectors to see that v_x doesn't change and a = g always points down.",
  "Doble clic en el lanzador: cambia θ y v₀ y pulsa Disparar (también puedes arrastrar la boca del cañón).": "Double-click the launcher: change θ and v₀ and press Fire (you can also drag the muzzle).",
  "Compara el alcance y el tiempo de vuelo medidos con los teóricos al volver a la altura de la boca (en la hoja finita, también hasta el suelo: el disparo sale 0.8 m por encima).": "Compare the measured range and flight time with the theoretical ones when the ball returns to muzzle height (on the finite sheet, also down to the floor: the shot leaves 0.8 m above it).",
  "Prueba 30° y 60° con la misma v₀.": "Try 30° and 60° with the same v₀.",
  "Altura máxima sobre la boca": "Maximum height above the muzzle",
  "Tiempo de vuelo a nivel de la boca": "Flight time at muzzle height",
  "Alcance a nivel de la boca": "Range at muzzle height",
  "Tiempo de vuelo hasta el suelo": "Flight time to the floor",
  "Alcance hasta el suelo": "Range to the floor",
  "Dinámica": "Dynamics",
  "Plano inclinado con rozamiento": "Inclined plane with friction",
  "Relacionar la aceleración de un bloque en un plano inclinado con el ángulo θ y el coeficiente de rozamiento μ.": "Relate the acceleration of a block on an inclined plane to the angle θ and the friction coefficient μ.",
  "El peso se descompone en una componente paralela al plano m·g·senθ (impulsa el bloque) y una perpendicular m·g·cosθ que equilibra la normal N. El rozamiento cinético vale f = μ·N y se opone al movimiento. Si tanθ ≤ μ, el rozamiento estático mantiene el bloque en reposo.": "The weight splits into a component parallel to the plane, m·g·sinθ (which drives the block), and a perpendicular one, m·g·cosθ, balanced by the normal force N. Kinetic friction is f = μ·N and opposes the motion. If tanθ ≤ μ, static friction keeps the block at rest.",
  "Pulsa reproducir y compara la aceleración medida con la teórica.": "Press play and compare the measured acceleration with the theoretical one.",
  "Doble clic en el riel: cambia la inclinación θ y la fricción μ.": "Double-click the rail: change the incline θ and the friction μ.",
  "Busca el ángulo crítico en el que el bloque empieza a deslizar: θ_c = arctan μ.": "Find the critical angle at which the block starts to slide: θ_c = arctan μ.",
  "Observa en Telemetría cómo la energía disipada compensa la pérdida de energía mecánica.": "Watch in Telemetry how the dissipated energy makes up for the loss of mechanical energy.",
  "Inclinación θ / μ": "Incline θ / μ",
  "Aceleración a lo largo del plano (Δv/Δt)": "Acceleration along the plane (Δv/Δt)",
  "en reposo": "at rest",
  "Ángulo crítico θ_c = arctan μ": "Critical angle θ_c = arctan μ",
  "Medir la aceleración y la tensión en dos masas unidas por una cuerda que pasa por una polea fija ideal.": "Measure the acceleration and the tension of two masses joined by a rope that passes over an ideal fixed pulley.",
  "La cuerda es inextensible y la polea ideal (sin masa ni rozamiento): ambas masas tienen la misma aceleración en módulo y la tensión es igual a ambos lados. Aplicando Newton a cada masa y sumando se elimina T.": "The rope is inextensible and the pulley is ideal (massless and frictionless): both masses have the same magnitude of acceleration and the tension is the same on both sides. Applying Newton's law to each mass and adding the equations eliminates T.",
  "Pulsa reproducir. La masa mayor desciende con aceleración constante.": "Press play. The heavier mass goes down with constant acceleration.",
  "Doble clic en cada masa y cambia sus valores; con m₁ = m₂ el sistema queda en equilibrio.": "Double-click each mass and change its value; with m₁ = m₂ the system stays in equilibrium.",
  "Activa Visualizar → Fuerzas (DCL) y selecciona una masa: verás P y T.": "Turn on Visualize → Forces (FBD) and select a mass: you'll see W and T.",
  "Con el DCL activo, selecciona la otra masa: la tensión T es la misma a ambos lados de la polea.": "With the FBD on, select the other mass: the tension T is the same on both sides of the pulley.",
  "Aceleración de m₂ (↓ +), Δv/Δt": "Acceleration of m₂ (↓ +), Δv/Δt",
  "Tensión media de la cuerda": "Average rope tension",
  "Polea móvil (ventaja mecánica)": "Movable pulley (mechanical advantage)",
  "Comprobar que una polea móvil reparte la carga entre dos tramos de cuerda (ventaja mecánica 2:1).": "Check that a movable pulley shares the load between two segments of rope (2:1 mechanical advantage).",
  "La carga M (polea + objeto) cuelga de dos tramos de la misma cuerda, cada uno con tensión T: 2T = M·g en equilibrio. Por la ligadura de la cuerda, si la carga baja una distancia d, el extremo libre sube 2d, por lo que a_esfuerzo = −2·a_carga. La energía se conserva: lo que se gana en fuerza se pierde en recorrido.": "The load M (pulley + object) hangs from two segments of the same rope, each with tension T: 2T = M·g in equilibrium. Because the rope can't stretch, if the load goes down a distance d, the free end goes up 2d, so a_effort = −2·a_load. Energy is conserved: what you gain in force you lose in distance.",
  "Pulsa reproducir: con m = 1.5 kg y M = 4.0 kg la carga baja y el esfuerzo sube.": "Press play: with m = 1.5 kg and M = 4.0 kg the load goes down and the effort goes up.",
  "Ajusta la masa del esfuerzo a 2.0 kg (M/2): el sistema queda en equilibrio.": "Set the effort mass to 2.0 kg (M/2): the system stays in equilibrium.",
  "Compara las aceleraciones: el esfuerzo se mueve el doble que la carga.": "Compare the accelerations: the effort moves twice as much as the load.",
  "Masa de equilibrio M/2": "Equilibrium mass M/2",
  "Aceleración de la carga (↓ +), Δv/Δt": "Acceleration of the load (↓ +), Δv/Δt",
  "Aceleración del esfuerzo (↓ +), Δv/Δt": "Acceleration of the effort (↓ +), Δv/Δt",
  "Péndulo simple": "Simple pendulum",
  "Medir el periodo de un péndulo y verificar que depende de la longitud y de g, pero no de la masa.": "Measure the period of a pendulum and check that it depends on the length and on g, but not on the mass.",
  "Para oscilaciones pequeñas la fuerza restauradora −m·g·senθ ≈ −m·g·θ es proporcional al desplazamiento: el movimiento es armónico simple. Para amplitudes mayores el periodo crece ligeramente. La energía mecánica se conserva: E_p máxima en los extremos y E_k máxima en el punto más bajo.": "For small swings the restoring force −m·g·sinθ ≈ −m·g·θ is proportional to the displacement: the motion is simple harmonic. For larger amplitudes the period grows slightly. Mechanical energy is conserved: PE is largest at the ends and KE is largest at the lowest point.",
  "v_máx = √(2gL(1 − cosθ₀))": "v_max = √(2gL(1 − cosθ₀))",
  "Pulsa reproducir. La fotopuerta mide el tiempo entre pasos; el periodo es cada 2 pasos.": "Press play. The photogate measures the time between passes; the period is every 2 passes.",
  "Cambia la masa (doble clic en la masa): el periodo no cambia.": "Change the mass (double-click it): the period doesn't change.",
  "Cambia la longitud de la cuerda: T crece como √L.": "Change the length of the string: T grows like √L.",
  "Arrastra la masa a 60° y compara T con la fórmula de amplitud grande.": "Drag the mass to 60° and compare T with the large-amplitude formula.",
  "Periodo (aprox. pequeñas oscilaciones)": "Period (small-angle approximation)",
  "Periodo (corrección de amplitud)": "Period (amplitude correction)",
  "Rapidez en el punto más bajo": "Speed at the lowest point",
  "Tensión en el punto más bajo": "Tension at the lowest point",
  "Estudiar el movimiento armónico simple y verificar que el periodo depende sólo de m y k.": "Study simple harmonic motion and check that the period depends only on m and k.",
  "Ley de Hooke: F = −k·Δx. En vertical, el peso sólo desplaza la posición de equilibrio (Δ = m·g/k); alrededor de ella la fuerza neta es −k·y y el movimiento es armónico con ω = √(k/m). La energía se intercambia entre cinética, elástica y gravitatoria.": "Hooke's law: F = −k·Δx. When vertical, the weight only shifts the equilibrium position (Δ = m·g/k); around it the net force is −k·y and the motion is harmonic with ω = √(k/m). Energy is exchanged between kinetic, elastic and gravitational.",
  "y(t) = A·cos(ωt)": "y(t) = A·cos(ωt)",
  "Pulsa reproducir. La fotopuerta está en la posición de equilibrio (origen Y = 0).": "Press play. The photogate sits at the equilibrium position (origin Y = 0).",
  "Doble clic en el resorte: cambia k. Doble clic en la masa: cambia m.": "Double-click the spring to change k. Double-click the mass to change m.",
  "Activa Visualizar → Vectores: v es máxima al pasar por el equilibrio y a es máxima en los extremos (a = −ω²·y).": "Turn on Visualize → Vectors: v is largest when passing through equilibrium and a is largest at the ends (a = −ω²·y).",
  "Cambia g: el periodo no cambia, sólo la posición de equilibrio.": "Change g: the period doesn't change, only the equilibrium position does.",
  "Elongación de equilibrio m·g/k": "Equilibrium stretch m·g/k",
  "Periodo T = 2π√(m/k)": "Period T = 2π√(m/k)",
  "Fuerza del resorte ahora": "Spring force now",
  "Observar cómo un amortiguador viscoso (F = −c·v) reduce la amplitud y distinguir los regímenes de amortiguamiento.": "See how a viscous damper (F = −c·v) reduces the amplitude and tell apart the damping regimes.",
  "La ecuación m·ÿ + c·ẏ + k·y = 0 tiene solución y = A·e^(−γt)·cos(ω_d t) con γ = c/2m. Si γ < ω₀ (subamortiguado) oscila con un periodo algo mayor; si γ = ω₀ (crítico) vuelve al equilibrio lo más rápido posible sin oscilar; si γ > ω₀ (sobreamortiguado) regresa lentamente.": "The equation m·ÿ + c·ẏ + k·y = 0 has the solution y = A·e^(−γt)·cos(ω_d t) with γ = c/2m. If γ < ω₀ (underdamped) it oscillates with a slightly longer period; if γ = ω₀ (critical) it returns to equilibrium as fast as possible without oscillating; if γ > ω₀ (overdamped) it returns slowly.",
  "c_crítico = 2·√(k·m)": "c_critical = 2·√(k·m)",
  "Pulsa reproducir y observa cómo decae la amplitud de oscilación en cada vaivén.": "Press play and watch the amplitude shrink with every swing.",
  "Doble clic en el amortiguador: prueba c = c_crítico y c = 3·c_crítico.": "Double-click the damper: try c = c_critical and c = 3·c_critical.",
  "En Telemetría, la energía disipada crece mientras la mecánica disminuye: su suma se conserva.": "In Telemetry, the dissipated energy grows while the mechanical energy drops: their sum is conserved.",
  "Crítico": "Critical",
  "Régimen (γ vs ω₀)": "Regime (γ vs ω₀)",
  "Coeficiente crítico c_c": "Critical coefficient c_c",
  "Periodo amortiguado T_d = 2π/ω_d": "Damped period T_d = 2π/ω_d",
  "Energía disipada acumulada": "Accumulated dissipated energy",
  "Péndulo doble (caos)": "Double pendulum (chaos)",
  "Observar un sistema determinista cuyo movimiento es caótico: pequeñas diferencias iniciales producen trayectorias muy distintas.": "Watch a deterministic system whose motion is chaotic: tiny differences at the start lead to very different paths.",
  "El péndulo doble tiene dos grados de libertad acoplados no linealmente. Aunque sus ecuaciones son exactas y la energía se conserva, a ángulos grandes su evolución es extremadamente sensible a las condiciones iniciales (caos determinista). A ángulos pequeños, en cambio, oscila en combinaciones de dos modos normales.": "The double pendulum has two degrees of freedom coupled nonlinearly. Even though its equations are exact and energy is conserved, at large angles its evolution is extremely sensitive to the initial conditions (deterministic chaos). At small angles, on the other hand, it oscillates in combinations of two normal modes.",
  "Sin fricción: E_mecánica se conserva": "No friction: ME is conserved",
  "Pulsa reproducir y observa la trayectoria de la segunda masa (rastro).": "Press play and watch the path of the second mass (trail).",
  "Reinicia (↺), mueve la masa inferior apenas 1–2 px y vuelve a ejecutar: compara.": "Reset (↺), move the lower mass just 1–2 px and run it again: compare.",
  "Verifica en Telemetría que la energía mecánica total permanece constante.": "Check in Telemetry that the total mechanical energy stays constant.",
  "Energía mecánica total": "Total mechanical energy",
  "Energía cinética": "Kinetic energy",
  "Conservación": "Conservation",
  "Choques en mesa de aire": "Collisions on an air table",
  "Verificar la conservación del momento lineal en choques y cómo el coeficiente de restitución e determina la energía cinética perdida.": "Check conservation of linear momentum in collisions and how the coefficient of restitution e sets the kinetic energy lost.",
  "Mesa de aire vista desde arriba (g = 0, sin rozamiento). Durante el choque sólo actúan fuerzas internas: el momento total p = m_A·v_A + m_B·v_B se conserva. e = 1 es elástico (conserva E_k); e = 0 es perfectamente inelástico (los cuerpos quedan unidos en velocidad).": "Air table seen from above (g = 0, no friction). During the collision only internal forces act: the total momentum p = m_A·v_A + m_B·v_B is conserved. e = 1 is elastic (KE is conserved); e = 0 is perfectly inelastic (the bodies end up moving together).",
  "Pulsa reproducir y observa el choque. El momento |p| en Telemetría no cambia.": "Press play and watch the collision. The momentum |p| in Telemetry doesn't change.",
  "Cambia e (Parámetros Físicos) a 0.5 y a 0: compara la energía disipada.": "Change e (Physical Parameters) to 0.5 and to 0: compare the dissipated energy.",
  "Iguala las masas con e = 1: A se detiene y B sale con su velocidad.": "Make the masses equal with e = 1: A stops and B leaves with its velocity.",
  "Doble clic en A: cambia el ángulo de v₀ para un choque oblicuo.": "Double-click A: change the angle of v₀ for an oblique collision.",
  "Momento total p_x (antes → después)": "Total momentum p_x (before → after)",
  "v_A después del choque (frontal)": "v_A after the collision (head-on)",
  "v_B después del choque (frontal)": "v_B after the collision (head-on)",
  "E_k perdida en el choque": "KE lost in the collision",
  "Péndulo de Newton": "Newton's cradle",
  "Ver la conservación simultánea del momento lineal y de la energía cinética en choques elásticos.": "See linear momentum and kinetic energy conserved at the same time in elastic collisions.",
  "Con choques elásticos (e = 1) entre masas iguales, la única solución que conserva a la vez p y E_k es que la bola que golpea se detenga y la siguiente salga con su misma velocidad. El impulso se transmite a lo largo de la fila y sale la última bola.": "With elastic collisions (e = 1) between equal masses, the only outcome that conserves both p and KE is for the striking ball to stop and the next one to leave with the same velocity. The impulse travels along the row and the last ball swings out.",
  "Σ m·v antes = Σ m·v después": "Σ m·v before = Σ m·v after",
  "Σ ½m·v² antes = Σ ½m·v² después": "Σ ½m·v² before = Σ ½m·v² after",
  "Masas iguales, e = 1 ⇒ intercambio de velocidades": "Equal masses, e = 1 ⇒ velocities are exchanged",
  "Pulsa reproducir. Sale una sola bola por el otro extremo.": "Press play. A single ball swings out at the other end.",
  "Reinicia y arrastra dos bolas a la vez (pausa, mueve la 2ª): salen dos.": "Reset and drag two balls at once (pause, move the 2nd one): two swing out.",
  "Baja e a 0.8: observa cómo el movimiento se reparte y se disipa energía.": "Lower e to 0.8: watch the motion spread out and energy get dissipated.",
  "Energía disipada (tirón de las cuerdas)": "Dissipated energy (strings jerking taut)",
  "Coeficiente de restitución e": "Coefficient of restitution e",
  "Órbitas y leyes de Kepler": "Orbits and Kepler's laws",
  "Comprobar la ley de gravitación universal y la 3ª ley de Kepler (T² ∝ a³) con órbitas circulares y elípticas.": "Check the law of universal gravitation and Kepler's 3rd law (T² ∝ a³) with circular and elliptical orbits.",
  "La fuerza gravitatoria F = G·M·m/r² es central: conserva el momento angular (2ª ley de Kepler, áreas iguales en tiempos iguales). Con v = √(GM/r) la órbita es circular; con más velocidad se vuelve elíptica y, si v ≥ √(2GM/r), el cuerpo escapa. El periodo depende sólo del semieje mayor a.": "The gravitational force F = G·M·m/r² is central: it conserves angular momentum (Kepler's 2nd law, equal areas in equal times). With v = √(GM/r) the orbit is circular; with more speed it becomes elliptical and, if v ≥ √(2GM/r), the body escapes. The period depends only on the semi-major axis a.",
  "Pulsa reproducir: órbita circular. Compara el periodo medido con el de Kepler.": "Press play: circular orbit. Compare the measured period with Kepler's.",
  "Doble clic en el planeta: sube v₀ a 7 m/s para una elipse (a crece, T crece).": "Double-click the planet: raise v₀ to 7 m/s for an ellipse (a grows, T grows).",
  "Con v₀ ≥ v_escape el planeta no regresa (E ≥ 0).": "With v₀ ≥ v_escape the planet doesn't come back (E ≥ 0).",
  "Activa Visualizar → Vectores: la aceleración siempre apunta al astro.": "Turn on Visualize → Vectors: the acceleration always points at the star.",
  "v circular / v escape en r actual": "Circular v / escape v at the current r",
  "Periodo orbital T (Kepler)": "Orbital period T (Kepler)",
  "Energía específica E/m": "Specific energy E/m",
  "Principio de Arquímedes": "Archimedes' principle",
  "Relacionar la flotación con la densidad: un cuerpo flota si es menos denso que el fluido y se hunde si es más denso.": "Relate floating to density: a body floats if it is less dense than the fluid and sinks if it is denser.",
  "Todo cuerpo sumergido recibe un empuje vertical hacia arriba igual al peso del fluido desalojado. Un cuerpo que flota en equilibrio desaloja un volumen tal que E = P, de modo que la fracción sumergida (en volumen) es ρ_cuerpo/ρ_fluido. Las tres esferas tienen el mismo volumen pero distinta masa.": "Any submerged body gets an upward buoyant force equal to the weight of the fluid it displaces. A body floating in equilibrium displaces just enough volume for B = W, so the submerged fraction (by volume) is ρ_body/ρ_fluid. The three spheres have the same volume but different masses.",
  "Pulsa reproducir: las esferas caen al agua; el arrastre amortigua el movimiento.": "Press play: the spheres fall into the water; drag damps their motion.",
  "Compara la fracción sumergida medida con ρ_c/ρ_f.": "Compare the measured submerged fraction with ρ_b/ρ_f.",
  "Doble clic en el tanque: cambia el fluido (aceite, glicerina…).": "Double-click the tank: change the fluid (oil, glycerin…).",
  "Activa Visualizar → Fuerzas (DCL) y selecciona una esfera para ver P, E y el arrastre.": "Turn on Visualize → Forces (FBD) and select a sphere to see W, B and the drag.",
  "100 % (se hunde)": "100 % (sinks)",
  "Peso aparente de la esfera 3 (m − ρV)·g": "Apparent weight of sphere 3 (m − ρV)·g",
  "Normal del fondo (DCL)": "Normal force from the bottom (FBD)",
  "Electrostática": "Electrostatics",
  "Ley de Coulomb: péndulos cargados": "Coulomb's law: charged pendulums",
  "Medir la repulsión entre cargas iguales a partir del ángulo de equilibrio de dos péndulos (electroscopio).": "Measure the repulsion between like charges from the equilibrium angle of two pendulums (electroscope).",
  "En equilibrio, cada esfera está sometida a su peso m·g, a la tensión T y a la fuerza de Coulomb horizontal F = k·q₁·q₂/d², con d = 2L·senθ. Del equilibrio: T·cosθ = m·g y T·senθ = F, luego tanθ = F/(m·g). Un pequeño amortiguamiento (aire) permite alcanzar el equilibrio.": "In equilibrium, each sphere feels its weight m·g, the tension T and the horizontal Coulomb force F = k·q₁·q₂/d², with d = 2L·sinθ. From equilibrium: T·cosθ = m·g and T·sinθ = F, so tanθ = F/(m·g). A little damping (air) lets the system settle.",
  "Pulsa reproducir y espera a que las esferas se estabilicen.": "Press play and wait for the spheres to settle.",
  "Doble clic en una esfera: cambia su carga (signo opuesto ⇒ se atraen).": "Double-click a sphere: change its charge (opposite sign ⇒ they attract).",
  "Activa Visualizar → Líneas de campo para ver las líneas de fuerza.": "Turn on Visualize → Field lines to see the lines of force.",
  "Duplica la carga de una esfera: ¿cómo cambia el ángulo?": "Double the charge on one sphere: how does the angle change?",
  "Ángulo de equilibrio θ": "Equilibrium angle θ",
  "se atraen": "they attract",
  "Separación d": "Separation d",
  "Fuerza eléctrica F": "Electric force F",
  "Líneas de campo y equipotenciales": "Field lines and equipotentials",
  "q de prueba": "test q",
  "Visualizar el campo eléctrico de un dipolo mediante líneas de campo y superficies equipotenciales, y comprobar que F = q·E.": "Visualize the electric field of a dipole with field lines and equipotential surfaces, and check that F = q·E.",
  "Cada carga crea un campo E = k·Q/r² radial (saliente si Q > 0). El campo total es la suma vectorial (superposición). Las líneas de campo salen de las cargas positivas y terminan en las negativas, su densidad indica |E| y nunca se cruzan. Las equipotenciales (V = Σ k·Q/r constante) son siempre perpendiculares a las líneas de campo. Una carga de prueba no sigue las líneas: su aceleración es tangente a ellas, pero su velocidad depende de su historia (inercia).": "Each charge creates a radial field E = k·Q/r² (pointing outward if Q > 0). The total field is the vector sum (superposition). Field lines leave positive charges and end on negative ones, their density shows |E|, and they never cross. Equipotentials (V = Σ k·Q/r constant) are always perpendicular to the field lines. A test charge doesn't follow the lines: its acceleration is tangent to them, but its velocity depends on its history (inertia).",
  "E_total = Σ E_i (superposición)": "E_total = Σ E_i (superposition)",
  "Observa las líneas (de + a −) y las equipotenciales punteadas, perpendiculares entre sí.": "Look at the lines (from + to −) and the dotted equipotentials, perpendicular to each other.",
  "Arrastra las cargas fijas: el campo se recalcula al instante.": "Drag the fixed charges: the field is recalculated instantly.",
  "Doble clic en la carga negativa y hazla positiva: compara el patrón de dos cargas iguales (punto de campo nulo).": "Double-click the negative charge and make it positive: compare with the pattern of two equal charges (point of zero field).",
  "Pulsa reproducir: la carga de prueba acelera según F = q·E; compara su trayectoria con las líneas.": "Press play: the test charge accelerates according to F = q·E; compare its path with the lines.",
  "|E| en la carga de prueba (N/C)": "|E| at the test charge (N/C)",
  "▶ para medir": "▶ to measure",
  "Potencial V en la carga de prueba": "Potential V at the test charge",
  "E_k + q·V (se conserva)": "KE + q·V (conserved)",
  "Capacitor de placas paralelas": "Parallel-plate capacitor",
  "Estudiar cómo la capacitancia de un capacitor de placas paralelas depende del área de las placas, de su separación y del dieléctrico, y aprender a usar un capacímetro digital.": "Study how the capacitance of a parallel-plate capacitor depends on the plate area, their separation and the dielectric, and learn to use a digital capacitance meter.",
  "Dos placas conductoras de área A separadas una distancia d almacenan carga ±Q con una diferencia de potencial V; la capacitancia C = Q/V depende sólo de la geometría y del material entre las placas: C = κ·ε₀·A/d. El dieléctrico se polariza y reduce el campo entre las placas, por lo que C aumenta en el factor κ (constante dieléctrica). Cada muestra de material tiene un κ algo distinto del de tabla: mídelo. El capacímetro muestra 3½ dígitos (hasta 1999 cuentas): elige la escala más pequeña que no muestre «1» (fuera de escala) para tener la mejor resolución.": "Two conducting plates of area A separated by a distance d store charge ±Q with a potential difference V; the capacitance C = Q/V depends only on the geometry and on the material between the plates: C = κ·ε₀·A/d. The dielectric becomes polarized and weakens the field between the plates, so C increases by the factor κ (dielectric constant). Each material sample has a κ slightly different from the table value: measure it. The meter shows 3½ digits (up to 1999 counts): pick the smallest range that doesn't show \"1\" (over range) for the best resolution.",
  "Con aire, A = 5000 mm² y d = 0.5 mm, lee C en la escala de 200 pF y compárala con ε₀·A/d.": "With air, A = 5000 mm² and d = 0.5 mm, read C on the 200 pF range and compare it with ε₀·A/d.",
  "Haz clic en el selector del capacímetro (o en su ventana) para cambiar la escala: si aparece «1», la escala es pequeña.": "Click the meter's selector (or its window) to change the range: if \"1\" appears, the range is too small.",
  "Duplica A: C se duplica. Duplica d: C se reduce a la mitad (gráfica C vs 1/d: recta de pendiente κ·ε₀·A).": "Double A: C doubles. Double d: C halves (graph C vs 1/d: a straight line with slope κ·ε₀·A).",
  "Cambia el dieléctrico y calcula κ = C_material / C_aire con la misma A y d; compáralo con la tabla.": "Change the dielectric and work out κ = C_material / C_air with the same A and d; compare it with the table.",
  "1 (fuera de escala)": "1 (over range)",
  "C con aire = ε₀·A/d": "C with air = ε₀·A/d",
  "C con {$} (κ de tabla)": "C with {$} (table κ)",
  "Carga en un campo eléctrico uniforme": "Charge in a uniform electric field",
  "Analizar la desviación parabólica de una partícula cargada que entra perpendicularmente a un campo eléctrico uniforme (como en un tubo de rayos catódicos).": "Analyze the parabolic deflection of a charged particle that enters a uniform electric field at right angles (as in a cathode-ray tube).",
  "Entre dos placas paralelas cargadas el campo es uniforme: E = ΔV/d. La fuerza F = q·E es constante, de modo que, como en el tiro parabólico, la componente paralela a las placas es un MRU y la perpendicular un MRUA con a = q·E/m. El campo realiza trabajo W = q·E·Δy, que se convierte en energía cinética (se desprecian el peso y los efectos de borde).": "Between two charged parallel plates the field is uniform: E = ΔV/d. The force F = q·E is constant, so, as in projectile motion, the component parallel to the plates is uniform motion and the perpendicular one is uniformly accelerated with a = q·E/m. The field does work W = q·E·Δy, which turns into kinetic energy (weight and edge effects are neglected).",
  "Pulsa reproducir: la partícula (1 g, +100 µC) entra a 5 m/s y se curva hacia la placa negativa.": "Press play: the particle (1 g, +100 µC) enters at 5 m/s and curves toward the negative plate.",
  "Doble clic en las placas: cambia E o su sentido; doble clic en la partícula: cambia el signo de q.": "Double-click the plates to change E or its direction; double-click the particle to change the sign of q.",
  "Duplica v₀: la desviación se reduce a la cuarta parte (Δy ∝ 1/v₀²).": "Double v₀: the deflection drops to a quarter (Δy ∝ 1/v₀²).",
  "En Telemetría, ΔE_k coincide con el trabajo de los campos externos.": "In Telemetry, ΔKE matches the work done by the external fields.",
  "Aceleración transversal a = qE/m": "Transverse acceleration a = qE/m",
  "Desviación a la salida Δy (↓ +)": "Deflection at the exit Δy (↓ +)",
  "Ángulo de salida θ": "Exit angle θ",
  "Trabajo del campo W = q·E·Δy": "Work done by the field W = q·E·Δy",
  "Partícula en un campo magnético": "Particle in a magnetic field",
  "Comprobar que una carga que se mueve perpendicular a un campo magnético uniforme describe un movimiento circular uniforme.": "Check that a charge moving perpendicular to a uniform magnetic field follows uniform circular motion.",
  "La fuerza de Lorentz F = q·v × B es siempre perpendicular a la velocidad: no realiza trabajo y la rapidez se mantiene, pero curva la trayectoria. Actúa como fuerza centrípeta: q·v·B = m·v²/r. El periodo (y la frecuencia de ciclotrón) no depende de la velocidad: es el principio del acelerador ciclotrón y del espectrómetro de masas.": "The Lorentz force F = q·v × B is always perpendicular to the velocity: it does no work and the speed stays the same, but it bends the path. It acts as a centripetal force: q·v·B = m·v²/r. The period (and the cyclotron frequency) doesn't depend on the speed: this is the principle behind the cyclotron and the mass spectrometer.",
  "Pulsa reproducir: con B saliente (⊙) una carga positiva gira en sentido horario.": "Press play: with B pointing out of the screen (⊙) a positive charge turns clockwise.",
  "Duplica v₀ (doble clic en la partícula): el radio se duplica, el periodo no cambia.": "Double v₀ (double-click the particle): the radius doubles, the period stays the same.",
  "Cambia el signo de q o el sentido de B: el giro se invierte.": "Change the sign of q or the direction of B: the rotation reverses.",
  "Activa Visualizar → Fuerzas (DCL): F_B apunta siempre al centro.": "Turn on Visualize → Forces (FBD): F_B always points to the center.",
  "Rapidez |v| (constante)": "Speed |v| (constant)",
  "Periodo T = 2π·m/(|q|·B)": "Period T = 2π·m/(|q|·B)",
  "Sentido de giro": "Direction of rotation",
  "Selector de velocidades (E × B)": "Velocity selector (E × B)",
  "Usar campos eléctrico y magnético cruzados para dejar pasar sin desviarse sólo las partículas con una velocidad concreta.": "Use crossed electric and magnetic fields so that only particles with one particular speed pass through undeflected.",
  "En la región actúan a la vez la fuerza eléctrica q·E (hacia arriba) y la magnética q·v·B (hacia abajo para v hacia la derecha y B saliente). Sólo cuando ambas se equilibran, q·E = q·v·B, la partícula sigue en línea recta: v = E/B, independientemente de su carga y su masa. Las más rápidas se desvían hacia la fuerza magnética y las más lentas hacia la eléctrica.": "In this region the electric force q·E (upward) and the magnetic force q·v·B (downward for v to the right and B out of the screen) act at the same time. Only when they balance, q·E = q·v·B, does the particle go straight: v = E/B, regardless of its charge and mass. Faster particles bend toward the magnetic force and slower ones toward the electric force.",
  "Pulsa reproducir: con v₀ = 3 m/s = E/B la partícula atraviesa recta.": "Press play: with v₀ = 3 m/s = E/B the particle goes straight through.",
  "Doble clic en la partícula: prueba v₀ = 2 m/s y v₀ = 4 m/s y observa hacia dónde se desvía.": "Double-click the particle: try v₀ = 2 m/s and v₀ = 4 m/s and see which way it bends.",
  "Cambia la masa o la carga: la velocidad seleccionada no cambia.": "Change the mass or the charge: the selected speed doesn't change.",
  "Velocidad seleccionada v = E/B": "Selected speed v = E/B",
  "Desviación a la salida (↓ +)": "Deflection at the exit (↓ +)",
  "Ondas estacionarias en una cuerda": "Standing waves on a string",
  "Producir ondas estacionarias en una cuerda fija por sus extremos y relacionar los armónicos con la tensión, la densidad y la longitud.": "Produce standing waves on a string fixed at both ends and relate the harmonics to the tension, the density and the length.",
  "La onda que envía el generador se refleja en el extremo fijo y se superpone con la incidente. Sólo para ciertas frecuencias (resonancia) la superposición forma un patrón estable con nodos (amplitud nula) separados λ/2 y vientres entre ellos. La rapidez de la onda depende sólo del medio: v = √(T/μ).": "The wave sent by the driver reflects at the fixed end and overlaps with the incoming one. Only at certain frequencies (resonance) does the overlap form a steady pattern with nodes (zero amplitude) λ/2 apart and antinodes between them. The wave speed depends only on the medium: v = √(T/μ).",
  "Pulsa reproducir: la cuerda vibra en el 4º armónico (4 vientres) con los nodos quietos.": "Press play: the string vibrates in the 4th harmonic (4 antinodes) with the nodes standing still.",
  "Doble clic en la cuerda: usa los botones f₁…f₅ o mueve la frecuencia fuera de resonancia.": "Double-click the string: use the f₁…f₅ buttons or move the frequency off resonance.",
  "Aumenta la tensión: crece v y con ella todas las frecuencias de resonancia.": "Increase the tension: v grows and so do all the resonant frequencies.",
  "Compara λ medido (2 × distancia entre nodos) con λ = v/f.": "Compare the measured λ (2 × distance between nodes) with λ = v/f.",
  "Rapidez de la onda v = √(T/μ)": "Wave speed v = √(T/μ)",
  "Longitud de onda λ": "Wavelength λ",
  "Armónico n = 2L·f/v": "Harmonic n = 2L·f/v",
  "Pulso: rapidez y reflexión": "Pulse: speed and reflection",
  "Medir la rapidez de propagación de un pulso y observar cómo se refleja según el tipo de extremo.": "Measure how fast a pulse travels and see how it reflects depending on the type of end.",
  "Un pulso transversal viaja sin deformarse con rapidez v = √(T/μ), determinada sólo por la tensión y la densidad lineal de la cuerda. En un extremo fijo la cuerda no puede moverse: el pulso se refleja invertido (cambio de fase de 180°). En un extremo libre se refleja sin invertirse, y en un extremo absorbente (impedancia adaptada) no se refleja.": "A transverse pulse travels without changing shape at speed v = √(T/μ), set only by the tension and the linear density of the string. At a fixed end the string can't move: the pulse reflects upside down (a 180° phase change). At a free end it reflects without flipping, and at an absorbing end (matched impedance) it isn't reflected at all.",
  "Pulsa reproducir: el generador emite un pulso; compara la rapidez medida con √(T/μ).": "Press play: the driver sends a pulse; compare the measured speed with √(T/μ).",
  "Observa que regresa invertido. Doble clic en la cuerda: cambia el extremo a «libre» y reinicia (↺).": "Notice that it comes back upside down. Double-click the string: switch the end to \"free\" and reset (↺).",
  "Prueba el extremo «absorbente»: el pulso desaparece al llegar.": "Try the \"absorbing\" end: the pulse disappears when it gets there.",
  "Cuadruplica la tensión: el pulso viaja el doble de rápido.": "Quadruple the tension: the pulse travels twice as fast.",
  "sin reflexión": "no reflection",
  "Rapidez del pulso v": "Pulse speed v",
  "Tiempo de recorrido t = L/v": "Travel time t = L/v",
  "Interferencia de dos fuentes": "Two-source interference",
  "Observar el patrón de interferencia de dos fuentes coherentes y localizar las direcciones de interferencia constructiva.": "Observe the interference pattern of two coherent sources and locate the directions of constructive interference.",
  "Cada fuente emite ondas circulares de igual frecuencia. Donde la diferencia de caminos es un número entero de longitudes de onda, las crestas coinciden (interferencia constructiva); donde es un número semientero, cresta y valle se anulan (destructiva). Lejos de las fuentes, los máximos aparecen en las direcciones d·senθ = m·λ.": "Each source emits circular waves of the same frequency. Where the path difference is a whole number of wavelengths, crests line up (constructive interference); where it is a half-integer number, crest and trough cancel (destructive). Far from the sources, the maxima appear in the directions d·sinθ = m·λ.",
  "Pulsa reproducir y espera unos segundos: las líneas discontinuas marcan los máximos teóricos.": "Press play and wait a few seconds: the dashed lines mark the theoretical maxima.",
  "Doble clic en la cubeta: activa «Intensidad media» para ver las franjas con nitidez.": "Double-click the tank: turn on \"Average intensity\" to see the fringes clearly.",
  "Aumenta la frecuencia: λ disminuye y aparecen más franjas.": "Increase the frequency: λ shrinks and more fringes appear.",
  "Separa las fuentes (d mayor): las franjas se juntan.": "Move the sources apart (larger d): the fringes get closer together.",
  "Longitud de onda λ = c/f": "Wavelength λ = c/f",
  "Separación de las fuentes d": "Source separation d",
  "Máximos θ_m (d·senθ = mλ), θ ≥ 0": "Maxima θ_m (d·sinθ = mλ), θ ≥ 0",
  "▶ y espera 4 s": "▶ and wait 4 s",
  "Reproducir el experimento de Young con ondas en una cubeta: una onda plana atraviesa dos rendijas que actúan como fuentes coherentes.": "Recreate Young's experiment with water waves: a plane wave passes through two slits that act as coherent sources.",
  "Por el principio de Huygens, cada rendija estrecha se convierte en una fuente puntual en fase con la otra. Al otro lado se forma el mismo patrón que con dos fuentes: máximos en d·senθ = m·λ. Young usó este montaje con luz (1801) para demostrar su naturaleza ondulatoria.": "By Huygens' principle, each narrow slit becomes a point source in phase with the other. On the far side the same pattern forms as with two sources: maxima at d·sinθ = m·λ. Young used this setup with light (1801) to show that light is a wave.",
  "Separación de franjas en una pantalla a distancia D: Δy ≈ λ·D / d": "Fringe spacing on a screen at distance D: Δy ≈ λ·D / d",
  "Pulsa reproducir y espera: la intensidad media muestra las franjas brillantes.": "Press play and wait: the average intensity shows the bright fringes.",
  "Doble clic en la cubeta: cambia d o la frecuencia y observa cómo cambia la separación de franjas.": "Double-click the tank: change d or the frequency and see how the fringe spacing changes.",
  "Pasa a «rendija simple» para comparar con la difracción.": "Switch to \"single slit\" to compare with diffraction.",
  "Máximos θ_m (θ ≥ 0)": "Maxima θ_m (θ ≥ 0)",
  "▶ y espera 5 s": "▶ and wait 5 s",
  "Difracción por una rendija": "Single-slit diffraction",
  "Estudiar cómo una onda se abre al atravesar una rendija y cómo la apertura depende de la relación λ/a.": "Study how a wave spreads out after passing through a slit and how the spreading depends on the ratio λ/a.",
  "Cada punto de la rendija emite ondas secundarias (Huygens). Sus contribuciones se cancelan en las direcciones a·senθ = m·λ (m = ±1, ±2…), que son los mínimos de difracción. Cuanto más estrecha es la rendija respecto a λ, más se abre el haz; si a < λ la onda se propaga en todas direcciones.": "Every point in the slit emits secondary wavelets (Huygens). Their contributions cancel in the directions a·sinθ = m·λ (m = ±1, ±2…), which are the diffraction minima. The narrower the slit compared with λ, the more the beam spreads; if a < λ the wave spreads in all directions.",
  "a·senθ_m = m·λ (mínimos)": "a·sinθ_m = m·λ (minima)",
  "Máximo central entre −θ₁ y +θ₁": "Central maximum between −θ₁ and +θ₁",
  "a ≲ λ ⇒ difracción casi total": "a ≲ λ ⇒ almost total diffraction",
  "Pulsa reproducir y espera: las líneas discontinuas marcan los primeros mínimos teóricos.": "Press play and wait: the dashed lines mark the first theoretical minima.",
  "Doble clic en la cubeta: estrecha la rendija y observa cómo se abre el haz.": "Double-click the tank: narrow the slit and watch the beam spread.",
  "Aumenta la frecuencia (λ menor): el haz se vuelve más direccional.": "Increase the frequency (smaller λ): the beam becomes more directional.",
  "Primeros mínimos θ (a·senθ = mλ)": "First minima θ (a·sinθ = mλ)",
  "Mecánica": "Mechanics",
  "Oscilaciones y Ondas": "Oscillations and Waves",
  "Bienvenido al Laboratorio": "Welcome to the Lab",
  "Aprender física construyendo y midiendo montajes de mecánica, electromagnetismo y ondas: cada objeto obedece las leyes físicas correspondientes.": "Learn physics by building and measuring mechanics, electromagnetism and wave setups: every object follows the corresponding laws of physics.",
  "El motor integra las ecuaciones de Newton con el método simpléctico Velocity Verlet (16 sub-pasos por fotograma), que conserva la energía en sistemas sin rozamiento. Las cuerdas, varillas y rieles son ligaduras ideales; los resortes siguen la ley de Hooke; las cargas, la ley de Coulomb y la fuerza de Lorentz; los astros, la gravitación universal. Las ondas resuelven la ecuación de onda en una cuerda y en una cubeta.": "The engine integrates Newton's equations with the symplectic Velocity Verlet method (16 substeps per frame), which conserves energy in frictionless systems. Strings, rods and rails are ideal constraints; springs follow Hooke's law; charges follow Coulomb's law and the Lorentz force; celestial bodies follow universal gravitation. Waves solve the wave equation on a string and in a ripple tank.",
  "E_mecánica + E_disipada = constante": "ME + dissipated energy = constant",
  "Experimentos: carga un montaje guiado con su teoría y comparación teoría–medición.": "Experiments: load a guided setup with its theory and a theory–measurement comparison.",
  "Agregar: construye tus propios montajes por categorías (soportes, cuerpos, conectores, campos, instrumentos).": "Add: build your own setups by category (anchors, bodies, connectors, fields, instruments).",
  "Doble clic sobre cualquier objeto para editar sus propiedades.": "Double-click any object to edit its properties.",
  "Visualizar: vectores v y a con escala automática, trayectorias, diagrama de cuerpo libre, líneas de campo y equipotenciales (atajos V, A, T, F, L, E).": "Visualize: v and a vectors with automatic scaling, trails, free-body diagram, field lines and equipotentials (shortcuts V, A, T, F, L, E).",
  "Energía mecánica": "Mechanical energy",
  "Energía disipada": "Dissipated energy",
  "Barra de herramientas": "Toolbar",
  "Desde aquí se construye, se mide y se visualiza todo. Pasa el puntero sobre un botón para ver qué hace.": "Everything is built, measured and visualized from here. Hover over a button to see what it does.",
  "Agregar": "Add",
  "Elige un objeto (cuerpos, soportes, conectores, cargas, campos, instrumentos) y haz clic en la hoja para colocarlo; puedes colocar varios seguidos hasta pulsar la mano. Las guías punteadas lo alinean o lo centran entre otros dos; Alt las desactiva.": "Pick an object (bodies, anchors, connectors, charges, fields, instruments) and click on the sheet to place it; you can place several in a row until you press the hand. The dotted guides line it up or center it between two others; Alt turns them off.",
  "Carga un montaje listo de mecánica, ondas o electromagnetismo, con su teoría y la comparación teoría–medición.": "Load a ready-made mechanics, waves or electromagnetism setup, with its theory and a theory–measurement comparison.",
  "Arrastra un objeto para moverlo. Doble clic (en pantallas táctiles, doble toque o mantener pulsado) abre su ventana para editar valores con la barra o escribiéndolos. Rueda o pellizco: zoom. Arrastrar el fondo: mover la vista.": "Drag an object to move it. Double-click it (on touch screens, double-tap or press and hold) to open its window and edit values with the slider or by typing them. Wheel or pinch: zoom. Drag the background: move the view.",
  "Actívalo y toca los objetos que quieras quitar. También puedes seleccionar uno y pulsar Supr.": "Turn it on and tap the objects you want to remove. You can also select one and press Delete.",
  "Tabla de datos": "Data table",
  "Elige un objeto y el salto Δt; graba en vivo o tabula lo ya simulado. «Copiar» la deja lista para pegar en una hoja de cálculo y «Exportar CSV» la guarda.": "Pick an object and the time step Δt; record live or tabulate what has already been simulated. \"Copy\" gets it ready to paste into a spreadsheet and \"Export CSV\" saves it.",
  "Gráfica": "Graph",
  "Grafica en tiempo real hasta cuatro magnitudes del objeto que elijas, frente al tiempo o frente a otra magnitud (por ejemplo v frente a x).": "Plot up to four quantities of the object you choose in real time, against time or against another quantity (for example v against x).",
  "Vectores de velocidad y aceleración, trayectorias, fuerzas (DCL), líneas de campo y equipotenciales. Atajos: V, A, T, F, L, E.": "Velocity and acceleration vectors, trails, forces (FBD), field lines and equipotentials. Shortcuts: V, A, T, F, L, E.",
  "Ejes, cuadrícula, origen, escala y nivel cero de energía potencial. También cambia entre hoja finita e infinita.": "Axes, grid, origin, scale and the zero level of potential energy. It also switches between a finite and an infinite sheet.",
  "Control del tiempo": "Time control",
  "Reproducir o pausar (Espacio), avanzar o retroceder fotograma a fotograma, rebobinar, reiniciar y elegir la velocidad.": "Play or pause (Space), step forward or back one frame at a time, rewind, reset and choose the speed.",
  "Telemetría": "Telemetry",
  "Energía cinética, potencial y mecánica del conjunto y momento lineal, en vivo. Los paneles se mueven arrastrando su cabecera y se minimizan con — (quedan como una burbuja; tócala para abrirla).": "Kinetic, potential and mechanical energy of the whole setup and its linear momentum, live. Move a panel by dragging its header and minimize it with — (it turns into a bubble; tap it to open it again).",
  "Parámetros globales": "Global parameters",
  "Gravedad (con presets Tierra, Luna, Marte, Júpiter, 0 g), amortiguamiento del aire, restitución de los choques, rozamiento con el suelo y choques entre masas. También «Limpiar lienzo».": "Gravity (with Earth, Moon, Mars, Jupiter and 0 g presets), air damping, restitution in collisions, floor friction and collisions between masses. Also \"Clear canvas\".",
  "Colocación continua, guías de alineación y centrado entre objetos, precisión del cálculo e idioma (español o inglés). Se guardan en este dispositivo.": "Continuous placement, alignment guides and centering between objects, simulation accuracy and language (Spanish or English). They are saved on this device.",
  "Vuelve a este recorrido cuando quieras. Con un experimento cargado, «Ver guía» abre su teoría y sus pasos.": "Come back to this tour whenever you like. With an experiment loaded, \"View guide\" opens its theory and steps.",
  "Recorrido por el laboratorio": "Lab tour",
  "Ver guía del experimento": "View experiment guide",
  "Atrás": "Back",
  "Siguiente": "Next",
  "Escribe un valor y pulsa Enter": "Type a value and press Enter",
  "POLEA MÓVIL": "MOVABLE PULLEY",
  "ARQUÍMEDES": "ARCHIMEDES",
  "CINTA MÉTRICA": "MEASURING TAPE",
  "CAMPO MAGNÉTICO": "MAGNETIC FIELD",
  "PARTÍCULA CARGADA": "CHARGED PARTICLE",
  "{$} Pa (manométrica)": "{$} Pa (gauge)",
  "mínimos: a·senθ = mλ": "minima: a·sinθ = mλ",
  "máximos: d·senθ = mλ": "maxima: d·sinθ = mλ",
  "Soporte Fijo": "Fixed Anchor",
  "Masa Libre": "Free Mass",
  "Masa con Carga": "Charged Mass",
  "Tanque de Fluido": "Fluid Tank",
  "Partícula Cargada": "Charged Particle",
  "Campo Magnético": "Magnetic Field",
  "Cuerda Tensa": "Taut String",
  "Cubeta de Ondas": "Ripple Tank",
  "Cinta Métrica": "Measuring Tape",
  "{$} — toca para abrir": "{$} — tap to open",
  "Minimizar ventana": "Minimize window",
  "GUÍA LINEAL": "LINEAR GUIDE",
  "PARTÍCULA": "PARTICLE",
  "RESORTE ELÁSTICO": "ELASTIC SPRING",
  "VARILLA RÍGIDA": "RIGID ROD",
  "CUERDA INELÁSTICA": "INEXTENSIBLE ROPE",
  "Varilla Rígida": "Rigid Rod",
  "Cuerda Inelástica": "Inextensible Rope",
  "[MÓVIL]": "[MOVABLE]",
  "[Ventaja mecánica 2:1]": "[Mechanical advantage 2:1]",
  "Activa los ejes o la cuadrícula para cambiar la escala": "Turn on the axes or the grid to change the scale",
  "Ventana de edición de objeto": "Object editing window",
  "Arrastra desde aquí para mover el panel": "Drag from here to move the panel",
  "Arrastrar ventana": "Drag window",
  "PROPIEDADES": "PROPERTIES",
  "OBJETO": "OBJECT",
  "Minimizar / Expandir panel": "Minimize / Expand panel",
  "Minimizar": "Minimize",
  "Cerrar menú [Esc]": "Close menu [Esc]",
  "Cerrar panel": "Close panel",
  "Masa (": "Mass (",
  "Valor exacto (kg)": "Exact value (kg)",
  "Radio (": "Radius (",
  "La masa queda inmóvil en su posición (como un soporte), conservando su masa y su carga": "The mass stays still in place (like an anchor), keeping its mass and charge",
  "Fijar": "Pin",
  "Mostrar u ocultar la trayectoria de esta masa": "Show or hide this mass's trail",
  "Trayectoria": "Trail",
  "Carga": "Charge",
  "Carga (": "Charge (",
  "Valor exacto (µC)": "Exact value (µC)",
  "Velocidad inicial": "Initial velocity",
  "Rapidez inicial (": "Initial speed (",
  "Dirección (": "Direction (",
  "Posición:": "Position:",
  "Rapidez |v|:": "Speed |v|:",
  "Aceleración |a|:": "Acceleration |a|:",
  "Orientación montaje": "Mount orientation",
  "-90° (Techo)": "-90° (Ceiling)",
  "Montaje en techo (-90°)": "Ceiling mount (-90°)",
  "↑ Techo": "↑ Ceiling",
  "Montaje pared der (0°)": "Right wall mount (0°)",
  "→ Pared Der": "→ Right Wall",
  "Montaje en suelo (+90°)": "Floor mount (+90°)",
  "↓ Suelo": "↓ Floor",
  "Montaje pared izq (180°)": "Left wall mount (180°)",
  "← Pared Izq": "← Left Wall",
  "Giro continuo": "Free rotation",
  "Girar +45°": "Rotate +45°",
  "Ancho base": "Base width",
  "Carro": "Cart",
  "Motor": "Motor",
  "Activar / Desactivar motor": "Turn motor on / off",
  "Motor Activo": "Motor On",
  "Velocidad motriz (": "Drive speed (",
  "Recorrido de carrera (": "Stroke length (",
  "Riel": "Rail",
  "Longitud (": "Length (",
  "Inclinación (": "Incline (",
  "Girar riel +45 grados": "Rotate rail +45 degrees",
  "Rotar +45°": "Rotate +45°",
  "Fricción del riel (": "Rail friction (",
  "Rebote en topes (": "Bounce at the stops (",
  "Posición en riel (s):": "Position on rail (s):",
  "Velocidad tangencial (Vs):": "Tangential velocity (Vs):",
  "Inclinación activa:": "Current incline:",
  "Guía": "Guide",
  "Bloqueo de ejes del resorte": "Spring axis lock",
  "Bloquear eje X (guía vertical: oscilación en eje Y)": "Lock X axis (vertical guide: oscillates along Y)",
  "Bloquear Eje X": "Lock X Axis",
  "Bloquear eje Y (guía horizontal: equilibra peso para oscilar en X)": "Lock Y axis (horizontal guide: balances the weight so it oscillates along X)",
  "Bloquear Eje Y": "Lock Y Axis",
  "Rigidez (": "Stiffness (",
  "Longitud natural (": "Natural length (",
  "Deformación Δx:": "Deformation Δx:",
  "Fuerza |F|:": "Force |F|:",
  "Longitud geométrica (": "Geometric length (",
  "Tipo:": "Type:",
  "Longitud total (": "Total length (",
  "Tensión estimada:": "Estimated tension:",
  "Estado:": "State:",
  "Tensa": "Taut",
  "Alternar entre polea fija y móvil": "Switch between fixed and movable pulley",
  "Montaje": "Mount",
  "→ Pared": "→ Wall",
  "← Pared": "← Wall",
  "Coef. viscoso (": "Viscous coeff. (",
  "v_rel (alargamiento):": "v_rel (extension):",
  "Fuerza F:": "Force F:",
  "Potencia disipada:": "Dissipated power:",
  "Campo a 1 m:": "Field at 1 m:",
  "Radio": "Radius",
  "v circular a 2 m:": "Circular v at 2 m:",
  "Último periodo medido:": "Last measured period:",
  "Disparar proyectil": "Fire projectile",
  "Ángulo (": "Angle (",
  "Rapidez de salida (": "Launch speed (",
  "Masa del proyectil": "Projectile mass",
  "Mostrar parábola teórica (sin aire)": "Show theoretical parabola (no air)",
  "Retirar proyectiles": "Remove projectiles",
  "Último disparo — h_máx:": "Last shot — h_max:",
  "Alcance:": "Range:",
  "Tiempo de vuelo:": "Flight time:",
  "Fluido": "Fluid",
  "Densidad (": "Density (",
  "Coef. de arrastre (": "Drag coeff. (",
  "Profundidad": "Depth",
  "Ancho": "Width",
  "Presión en el fondo:": "Pressure at the bottom:",
  "│ Haz vertical": "│ Vertical beam",
  "─ Haz horizontal": "─ Horizontal beam",
  "Longitud del haz": "Beam length",
  "↺ Reiniciar lecturas": "↺ Reset readings",
  "Pasos registrados:": "Passes recorded:",
  "Tiempo de bloqueo Δt_b:": "Blocking time Δt_b:",
  "Rapidez v = d/Δt_b:": "Speed v = d/Δt_b:",
  "Intervalo entre pasos:": "Interval between passes:",
  "Periodo (cada 2 pasos):": "Period (every 2 passes):",
  "Instantes de paso:": "Pass times:",
  "Longitud de la cinta (m)": "Tape length (m)",
  "Ángulo con +X (°)": "Angle from +X (°)",
  "Distancia d:": "Distance d:",
  "Ángulo con +X:": "Angle from +X:",
  "Área de cada placa (": "Area of each plate (",
  "Separación (": "Separation (",
  "Dieléctrico": "Dielectric",
  "Aire": "Air",
  "Mica": "Mica",
  "Papel": "Paper",
  "Parafina": "Paraffin",
  "Porcelana": "Porcelain",
  "Vidrio": "Glass",
  "Escala del capacímetro": "Meter range",
  "OFF": "OFF",
  "Lectura:": "Reading:",
  "Resolución:": "Resolution:",
  "Intensidad (": "Strength (",
  "Sentido del campo (de + a −)": "Field direction (from + to −)",
  "Separación d:": "Separation d:",
  "Diferencia de potencial ΔV = E·d:": "Potential difference ΔV = E·d:",
  "Campo (": "Field (",
  "⊙ Saliente": "⊙ Out of screen",
  "⊗ Entrante": "⊗ Into screen",
  "Generador": "Driver",
  "∿ Senoidal": "∿ Sine wave",
  "⌒ Pulso": "⌒ Pulse",
  "⏚ Fijo": "⏚ Fixed",
  "⌒ Enviar pulso ahora": "⌒ Send a pulse now",
  "Frecuencia (": "Frequency (",
  "Frecuencias de resonancia con ambos extremos fijos": "Resonant frequencies with both ends fixed",
  "Amplitud del generador (": "Driver amplitude (",
  "Medio": "Medium",
  "Tensión (": "Tension (",
  "Densidad lineal (": "Linear density (",
  "Amortiguamiento (": "Damping (",
  "Posición de la sonda": "Probe position",
  "Punto naranja: dónde se mide y(t). También se puede arrastrar sobre la cuerda": "Orange dot: where y(t) is measured. You can also drag it along the string",
  "Extremo": "End",
  "○ Libre": "○ Free",
  "▤ Absorbente": "▤ Absorbing",
  "↺ Cuerda en reposo": "↺ String at rest",
  "Rapidez v = √(T/μ):": "Speed v = √(T/μ):",
  "Longitud de onda λ = v/f:": "Wavelength λ = v/f:",
  "Fundamental f₁ = v/2L:": "Fundamental f₁ = v/2L:",
  "Velocidad medida (pulso):": "Measured speed (pulse):",
  "Energía de la onda:": "Wave energy:",
  "Configuración": "Setup",
  "⁚ 2 fuentes": "⁚ 2 sources",
  "· 1 fuente": "· 1 source",
  "⫼ 2 rendijas": "⫼ 2 slits",
  "⫾ 1 rendija": "⫾ 1 slit",
  "Rapidez de la onda (": "Wave speed (",
  "Ancho de rendija (": "Slit width (",
  "Desfase de la 2ª fuente (": "Phase shift of the 2nd source (",
  "Intensidad media ⟨u²⟩ (franjas)": "Average intensity ⟨u²⟩ (fringes)",
  "Direcciones teóricas": "Theoretical directions",
  "↺ Calmar la cubeta": "↺ Calm the tank",
  "Longitud de onda λ = c/f:": "Wavelength λ = c/f:",
  "Condición:": "Condition:",
  "Eliminar este objeto del montaje": "Remove this object from the setup",
  "Eliminar Objeto": "Delete Object",
  "Herramientas del Sandbox": "Sandbox tools",
  "Mano para interactuar y arrastrar (Activa por defecto)": "Hand to interact and drag (on by default)",
  "Arrastrar": "Drag",
  "Agregar objetos al lienzo, organizados por categorías": "Add objects to the canvas, sorted by category",
  "Soportes y guías": "Anchors and guides",
  "Apoyo rígido articulado (masa infinita)": "Rigid pivot anchor (infinite mass)",
  "Polea fija ideal: cambia la dirección de la fuerza": "Ideal fixed pulley: changes the direction of the force",
  "Guía lineal 1D con inclinación, rozamiento y topes": "1D linear guide with incline, friction and stops",
  "Riel / Plano Inclinado": "Rail / Inclined Plane",
  "Actuador lineal con vaivén armónico": "Linear actuator with harmonic back-and-forth motion",
  "Riel Motorizado": "Motorized Rail",
  "Cuerpos": "Bodies",
  "Masa puntual con peso": "Point mass with weight",
  "Polea móvil: ventaja mecánica 2:1": "Movable pulley: 2:1 mechanical advantage",
  "Cuerpo masivo: gravitación universal": "Massive body: universal gravitation",
  "Astro Central": "Central Body",
  "Conectores": "Connectors",
  "Une dos nodos: ley de Hooke": "Joins two nodes: Hooke's law",
  "Une dos nodos: amortiguador viscoso": "Joins two nodes: viscous damper",
  "Amortiguador": "Damper",
  "Une dos nodos a distancia fija": "Joins two nodes at a fixed distance",
  "Cuerda inextensible. Haz clic en poleas intermedias para enhebrarla; Shift+clic termina en una polea": "Inextensible rope. Click intermediate pulleys to thread it; Shift+click ends it on a pulley",
  "Cargas y campos": "Charges and fields",
  "Carga puntual inmóvil, fuente de campo eléctrico": "Stationary point charge, source of an electric field",
  "Esfera con masa y carga (Coulomb + peso)": "Sphere with mass and charge (Coulomb + weight)",
  "Esfera Cargada": "Charged Sphere",
  "Partícula ligera para campos uniformes (1 g, +1 mC)": "Light particle for uniform fields (1 g, +1 mC)",
  "Condensador de placas paralelas: campo eléctrico uniforme": "Parallel-plate capacitor: uniform electric field",
  "Placas Paralelas (E)": "Parallel Plates (E)",
  "Región de campo magnético uniforme perpendicular al plano": "Region of uniform magnetic field perpendicular to the plane",
  "Campo Magnético (B)": "Magnetic Field (B)",
  "Capacitor de placas paralelas con capacímetro digital: C = κ·ε₀·A/d": "Parallel-plate capacitor with a digital capacitance meter: C = κ·ε₀·A/d",
  "Capacitor y Capacímetro": "Capacitor and Meter",
  "Medios ondulatorios": "Wave media",
  "Cuerda tensa con generador: pulsos, reflexión y ondas estacionarias": "Taut string with a driver: pulses, reflection and standing waves",
  "Cubeta de ondas 2D: interferencia y difracción": "2D ripple tank: interference and diffraction",
  "Dispositivos e instrumentos": "Devices and instruments",
  "Dispara proyectiles con v₀ y θ": "Fires projectiles with v₀ and θ",
  "Lanzador": "Launcher",
  "Mide tiempos de paso, rapidez y periodos": "Measures pass times, speeds and periods",
  "Fotopuerta": "Photogate",
  "Clic y arrastra para medir distancias": "Click and drag to measure distances",
  "Cargar un experimento guiado con su teoría": "Load a guided experiment with its theory",
  "Experimentos": "Experiments",
  "Eliminar nodo, conector o instrumento": "Delete a node, connector or instrument",
  "Borrar": "Delete",
  "Tabla de datos frente al tiempo": "Data table against time",
  "Tabla": "Table",
  "Gráfica en tiempo real de una magnitud frente al tiempo": "Real-time graph of a quantity against time",
  "Mostrar vectores, trayectorias, fuerzas y campos": "Show vectors, trails, forces and fields",
  "Visualizar": "Visualize",
  "Atajo: tecla V": "Shortcut: V key",
  "Velocidad": "Velocity",
  "Atajo: tecla A": "Shortcut: A key",
  "Aceleración": "Acceleration",
  "Atajo: tecla T": "Shortcut: T key",
  "Trayectorias": "Trails",
  "Atajo: tecla F": "Shortcut: F key",
  "Fuerzas (DCL)": "Forces (FBD)",
  "Electromagnetismo": "Electromagnetism",
  "Atajo: tecla L": "Shortcut: L key",
  "Líneas de campo": "Field lines",
  "Atajo: tecla E": "Shortcut: E key",
  "Equipotenciales": "Equipotentials",
  "Vectores de campo": "Field vectors",
  "Sistema de referencia: origen, escala y nivel cero de energía potencial": "Reference frame: origin, scale and zero level of potential energy",
  "Referencia": "Reference",
  "Configuración del laboratorio": "Lab settings",
  "Ajustes": "Settings",
  "Recorrido breve por el laboratorio": "Short tour of the lab",
  "Ayuda": "Help",
  "Gráfica en tiempo real": "Real-time graph",
  "Arrastra desde aquí para mover la gráfica": "Drag from here to move the graph",
  "GRÁFICA": "GRAPH",
  "Minimizar / Expandir": "Minimize / Expand",
  "Cerrar": "Close",
  "Magnitudes del eje Y": "Y-axis quantities",
  "Eje X": "X axis",
  "Ángulos": "Angles",
  "Unidad de los ángulos": "Angle unit",
  "Grados (°)": "Degrees (°)",
  "Radianes": "Radians",
  "Borrar la gráfica": "Clear the graph",
  "Limpiar": "Clear",
  "Exportar los datos graficados (t, eje X y curvas) como tabla CSV": "Export the plotted data (t, X axis and curves) as a CSV table",
  "Datos CSV": "CSV data",
  "Exportar la gráfica como imagen PNG": "Export the graph as a PNG image",
  "Imagen": "Image",
  "Guía del experimento": "Experiment guide",
  "Arrastra desde aquí para mover la guía": "Drag from here to move the guide",
  "GUÍA": "GUIDE",
  "INICIO": "START",
  "Objetivo": "Goal",
  "Fundamento teórico": "Theory",
  "Teoría vs. medición (en vivo)": "Theory vs. measurement (live)",
  "Magnitud": "Quantity",
  "Teoría": "Theory",
  "Simulación": "Simulation",
  "Actividad sugerida": "Suggested activity",
  "↺ Recargar montaje del experimento": "↺ Reload the experiment setup",
  "Ventana de tabulación de datos temporales": "Time-series data window",
  "Arrastra desde aquí para mover la ventana de datos": "Drag from here to move the data window",
  "TABLA DE DATOS": "DATA TABLE",
  "DETENIDO": "STOPPED",
  "Minimizar / Expandir ventana": "Minimize / Expand window",
  "Cerrar tabla [Esc]": "Close table [Esc]",
  "Cerrar ventana": "Close window",
  "Selecciona qué cuerpo o sistema tabular": "Choose which body or system to tabulate",
  "Salto de tiempo": "Time step",
  "Intervalo temporal entre filas sucesivas": "Time interval between consecutive rows",
  "Salto de tiempo en segundos": "Time step in seconds",
  "Magnitudes": "Quantities",
  "Magnitudes de la tabla": "Table quantities",
  "Iniciar o pausar captura continua mientras se ejecuta la simulación": "Start or pause continuous capture while the simulation runs",
  "Generar la tabla muestreando el historial grabado a saltos de Δt": "Build the table by sampling the recorded history every Δt",
  "Tabular historial": "Tabulate history",
  "Vaciar filas de la tabla": "Clear the table rows",
  "Copiar la tabla para pegarla en una hoja de cálculo": "Copy the table to paste it into a spreadsheet",
  "Copiar": "Copy",
  "Descargar archivo CSV compatible con Excel, Google Sheets o Python": "Download a CSV file for Excel, Google Sheets or Python",
  "0 filas registradas": "0 rows recorded",
  "Ventana del sistema de referencia global": "Global reference frame window",
  "Arrastra desde aquí para mover la ventana de referencia": "Drag from here to move the reference window",
  "SISTEMA DE REFERENCIA": "REFERENCE FRAME",
  "Cerrar [Esc]": "Close [Esc]",
  "Mostrar": "Show",
  "Ejes cartesianos X e Y con marcas en metros": "Cartesian X and Y axes with marks in meters",
  "Ejes": "Axes",
  "Cuadrícula métrica": "Metric grid",
  "Cuadrícula": "Grid",
  "Línea del nivel cero de energía potencial (E_p = 0)": "Zero level of potential energy (E_p = 0)",
  "Nivel cero": "Zero level",
  "Coordenadas físicas del puntero": "Physical coordinates of the pointer",
  "Cursor": "Cursor",
  "Hoja": "Sheet",
  "Tipo de hoja": "Sheet type",
  "Hoja de 14 × 9 m con bordes": "14 × 9 m sheet with edges",
  "Finita": "Finite",
  "Sin bordes: desplaza y aleja la vista libremente": "No edges: pan and zoom out freely",
  "∞ Infinita": "∞ Infinite",
  "Origen (0, 0)": "Origin (0, 0)",
  "Centrar el origen en la hoja": "Center the origin on the sheet",
  "Centro": "Center",
  "Origen en la esquina inferior izquierda": "Origin at the bottom-left corner",
  "Esquina": "Corner",
  "Origen en el objeto seleccionado": "Origin at the selected object",
  "Origen en el punto más bajo del sistema": "Origin at the lowest point of the system",
  "Más bajo": "Lowest",
  "Escala": "Scale",
  "Píxeles por metro": "Pixels per meter",
  "Nivel cero E": "Zero level E",
  "Nivel cero en y = 0.00 m": "Zero level at y = 0.00 m",
  "Nivel cero en el origen (y = 0)": "Zero level at the origin (y = 0)",
  "Origen": "Origin",
  "Nivel cero en el punto más bajo del sistema": "Zero level at the lowest point of the system",
  "Nivel cero en el suelo de la hoja": "Zero level at the floor of the sheet",
  "Suelo": "Floor",
  "Nivel cero a la altura del objeto seleccionado": "Zero level at the height of the selected object",
  "Arrastra desde aquí para mover la ventana": "Drag from here to move the window",
  "CONFIGURACIÓN": "SETTINGS",
  "Colocar objetos": "Placing objects",
  "Al elegir un objeto puedes colocar varios seguidos; la mano o Esc terminan": "After picking an object you can place several in a row; the hand or Esc stops it",
  "Colocación continua": "Continuous placement",
  "Seguir colocando el mismo objeto hasta pulsar la mano": "Keep placing the same object until you press the hand",
  "Líneas punteadas al coincidir en x o en y con otro objeto (Alt las desactiva al momento)": "Dotted lines when lining up in x or y with another object (Alt turns them off on the spot)",
  "Guías de alineación": "Alignment guides",
  "Ajustar en horizontal y vertical con otros objetos": "Snap horizontally and vertically to other objects",
  "Ajusta el objeto a la misma distancia de otros dos y muestra las cotas": "Snaps the object to the same distance from two others and shows the measurements",
  "Centrar entre objetos": "Center between objects",
  "Punto medio entre dos objetos, con sus distancias": "Midpoint between two objects, with their distances",
  "Precisión del cálculo": "Simulation accuracy",
  "8 subpasos por fotograma: más ligera en equipos lentos": "8 substeps per frame: lighter on slow devices",
  "Rápida": "Fast",
  "16 subpasos por fotograma (recomendada)": "16 substeps per frame (recommended)",
  "Normal": "Normal",
  "32 subpasos por fotograma: choques y resortes rígidos más exactos": "32 substeps per frame: more accurate collisions and stiff springs",
  "Alta": "High",
  "Idioma": "Language",
  "Volver a los valores de fábrica de esta ventana": "Restore this window's default values",
  "Restablecer ajustes": "Reset settings",
  "Panel de configuración física": "Physics settings panel",
  "Arrastra desde aquí para mover el panel por la pantalla": "Drag from here to move the panel around the screen",
  "PARÁMETROS FÍSICOS": "PHYSICAL PARAMETERS",
  "PAUSED": "PAUSED",
  "Minimizar panel": "Minimize panel",
  "Sin parámetros globales": "No global parameters",
  "Gravedad (": "Gravity (",
  "Tierra": "Earth",
  "Luna": "Moon",
  "Marte": "Mars",
  "Júpiter": "Jupiter",
  "Ingravidez / mesa de aire": "Weightless / air table",
  "Restitución (": "Restitution (",
  "Rozamiento (": "Friction (",
  "Choques entre masas": "Collisions between masses",
  "Limpiar todos los elementos del lienzo": "Remove everything from the canvas",
  "Limpiar Lienzo": "Clear Canvas",
  "Control temporal": "Time control",
  "Reiniciar al estado inicial [Z]": "Reset to the initial state [Z]",
  "Reiniciar": "Reset",
  "Retroceder un fotograma [,]": "Step back one frame [,]",
  "Retroceder un fotograma": "Step back one frame",
  "Rebobinar [B]": "Rewind [B]",
  "Rebobinar": "Rewind",
  "Reproducir / pausar [Espacio]": "Play / pause [Space]",
  "Avanzar un fotograma [.]": "Step forward one frame [.]",
  "Avanzar un fotograma": "Step forward one frame",
  "Desplazarse por el historial grabado": "Scrub through the recorded history",
  "Línea de tiempo": "Timeline",
  "Velocidad de la simulación": "Simulation speed",
  "Cámara lenta 0.1×": "Slow motion 0.1×",
  "Cámara lenta 0.25×": "Slow motion 0.25×",
  "Cámara lenta 0.5×": "Slow motion 0.5×",
  "Velocidad normal": "Normal speed",
  "Ventana de telemetría mecánica": "Mechanical telemetry window",
  "Arrastra desde aquí para mover la telemetría por la pantalla": "Drag from here to move the telemetry around the screen",
  "TELEMETRÍA MECÁNICA": "MECHANICAL TELEMETRY",
  "Minimizar / Expandir telemetría": "Minimize / Expand telemetry",
  "Minimizar telemetría": "Minimize telemetry",
  "Energía potencial": "Potential energy",
  "Trabajo externo": "External work",
  "E_mec + E_disipada − W_externo: se conserva": "ME + dissipated E − external W: conserved",
  "Balance": "Balance",
  "Momento lineal": "Linear momentum",
  "Controles de zoom del tablero digital": "Digital board zoom controls",
  "Alejar (Zoom Out) [−]": "Zoom out [−]",
  "Restablecer al 100% y centrar vista [R]": "Reset to 100% and center the view [R]",
  "Acercar (Zoom In) [+]": "Zoom in [+]",
  "Aceite": "Oil",
  "Aceleración centrípeta a_c": "Centripetal acceleration a_c",
  "Aceleración en el riel a_s": "Acceleration along the rail a_s",
  "Aceleración horizontal a_x": "Horizontal acceleration a_x",
  "Aceleración tangencial a_t": "Tangential acceleration a_t",
  "Aceleración vertical a_y": "Vertical acceleration a_y",
  "Agua": "Water",
  "Alcohol": "Alcohol",
  "Altura h": "Height h",
  "Amplitud ∝ e^(−γt)": "Amplitude ∝ e^(−γt)",
  "Astro": "Star",
  "Bienvenido al laboratorio": "Welcome to the lab",
  "Capacitancia": "Capacitance",
  "Capacitor de placas": "Plate capacitor",
  "Campos uniformes": "Uniform fields",
  "Carga fija {$}": "Fixed charge {$}",
  "Centro de masas x_cm": "Center of mass x_cm",
  "Centro de masas y_cm": "Center of mass y_cm",
  "Doble rendija (Young)": "Double slit (Young)",
  "Distancia entre nodos = λ/2": "Distance between nodes = λ/2",
  "E = E_k + E_p = constante": "E = KE + PE = constant",
  "E_k + q·V = constante": "KE + q·V = constant",
  "E_k = constante": "KE = constant",
  "E_onda": "E_wave",
  "E_onda (J)": "E_wave (J)",
  "Eje Y": "Y axis",
  "Energía elástica": "Elastic energy",
  "Energía perdida": "Energy lost",
  "Energía por la altura": "Energy due to height",
  "Energía total": "Total energy",
  "Equilibrio: m_esfuerzo = M/2": "Equilibrium: m_effort = M/2",
  "Esfera cargada {$}": "Charged sphere {$}",
  "Esfera cargada": "Charged sphere",
  "Estado": "State",
  "Estiramiento Δx": "Stretch Δx",
  "Estiramiento Δx (m)": "Stretch Δx (m)",
  "Extremo fijo: pulso invertido": "Fixed end: inverted pulse",
  "Extremo libre: pulso no invertido": "Free end: upright pulse",
  "Fuerza del amortiguador": "Damper force",
  "Fuerza del resorte": "Spring force",
  "Glicerina": "Glycerin",
  "Inicio": "Start",
  "Longitud L": "Length L",
  "Longitud L (m)": "Length L (m)",
  "Masa {$}": "Mass {$}",
  "Masa carga": "Load mass",
  "Masa esfuerzo": "Effort mass",
  "Masa planeta": "Planet mass",
  "Momento horizontal p_x": "Horizontal momentum p_x",
  "Momento horizontal p_x (kg·m/s)": "Horizontal momentum p_x (kg·m/s)",
  "Momento vertical p_y": "Vertical momentum p_y",
  "Momento vertical p_y (kg·m/s)": "Vertical momentum p_y (kg·m/s)",
  "Ondas": "Waves",
  "Oscilaciones": "Oscillations",
  "Oscilador amortiguado": "Damped oscillator",
  "Oscilador masa-resorte (MAS)": "Mass-spring oscillator (SHM)",
  "Partícula {$}": "Particle {$}",
  "Partícula q de prueba": "Test charge particle",
  "Posición en el riel s": "Position along the rail s",
  "Posición x": "Position x",
  "Posición y": "Position y",
  "Potencia perdida": "Power lost",
  "Potencia perdida (W)": "Power lost (W)",
  "Proyectil": "Projectile",
  "Péndulo (cuerda) {$}": "Pendulum (string) {$}",
  "Péndulo (varilla) {$}": "Pendulum (rod) {$}",
  "Quitar esta curva": "Remove this curve",
  "R (mismo nivel) = v₀²·sen(2θ) / g": "R (same height) = v₀²·sin(2θ) / g",
  "Rapidez": "Speed",
  "Rapidez media": "Average speed",
  "Reposo si tanθ ≤ μ": "At rest if tanθ ≤ μ",
  "Restaurar ventana": "Restore window",
  "Sensibilidad: δ(t) ~ δ₀·e^(λt)": "Sensitivity: δ(t) ~ δ₀·e^(λt)",
  "Soporte {$}": "Anchor {$}",
  "T = m·(g + 2·a_carga)": "T = m·(g + 2·a_load)",
  "T_cuerda(abajo) = m·g·(3 − 2cosθ₀)": "T_string(bottom) = m·g·(3 − 2cosθ₀)",
  "Tensión de la cuerda T": "String tension T",
  "Todo (todos los sistemas)": "Everything (all systems)",
  "Todo el conjunto": "The whole setup",
  "Valor exacto": "Exact value",
  "Varilla": "Rod",
  "Varilla {$}": "Rod {$}",
  "Velocidad de giro ω": "Angular velocity ω",
  "Velocidad en el riel v_s": "Velocity along the rail v_s",
  "Velocidad horizontal v_x": "Horizontal velocity v_x",
  "Velocidad relativa": "Relative velocity",
  "Velocidad tangencial v_t": "Tangential velocity v_t",
  "Velocidad vertical v_y": "Vertical velocity v_y",
  "a = g·(senθ − μ·cosθ)": "a = g·(sinθ − μ·cosθ)",
  "a_carga = (M − 2m)·g / (M + 2m)": "a_load = (M − 2m)·g / (M + 2m)",
  "a_esfuerzo = −2·a_carga": "a_effort = −2·a_load",
  "d = 2·L·senθ": "d = 2·L·sinθ",
  "d·senθ_m = m·λ": "d·sinθ_m = m·λ",
  "p = m_A·v_A + m_B·v_B = cte": "p = m_A·v_A + m_B·v_B = const",
  "tanθ = F / (m·g)": "tanθ = F / (m·g)",
  "tanθ = q·E·L / (m·v₀²)": "tanθ = q·E·L / (m·v₀²)",
  "v_escape = √(2·G·M / r)": "v_escape = √(2·G·M / r)",
  "x(t) = v₀·cosθ·t": "x(t) = v₀·cosθ·t",
  "y en el generador": "y at the driver",
  "y en la sonda": "y at the probe",
  "Ángulo θ": "Angle θ",
  "Δr = (m + ½)·λ (destructiva)": "Δr = (m + ½)·λ (destructive)",
  "Δr = m·λ (constructiva)": "Δr = m·λ (constructive)",
  "κ = C_material / C_aire": "κ = C_material / C_air",
  "< 0 ligada": "< 0 bound",
  "E = ρ_f · V_sumergido · g": "B = ρ_f · V_submerged · g",
  "Escala adecuada": "Suitable range",
  "Flota si ρ_c < ρ_f": "Floats if ρ_b < ρ_f",
  "Fluidos": "Fluids",
  "Frecuencia angular ω": "Angular frequency ω",
  "Frecuencia fundamental f₁ = v/2L": "Fundamental frequency f₁ = v/2L",
  "Longitud L / amplitud θ₀": "Length L / amplitude θ₀",
  "No ligada (escapa)": "Unbound (escapes)",
  "Normal N = m·g·cosθ": "Normal force N = m·g·cosθ",
  "Peso aparente = (m − ρ_f·V)·g": "Apparent weight = (m − ρ_f·V)·g",
  "Pulso reflejado": "Reflected pulse",
  "Radio r = m·v/(|q|·B)": "Radius r = m·v/(|q|·B)",
  "Semieje mayor a": "Semi-major axis a",
  "Sobreamortiguado": "Overdamped",
  "Subamortiguado": "Underdamped",
  "choque oblicuo": "oblique collision",
  "constante si e = 1": "constant if e = 1",
  "esperando choque": "waiting for the collision",
  "esperando salida": "waiting for the exit",
  "hacia F_B (↓)": "toward F_B (↓)",
  "hacia F_E (↑)": "toward F_E (↑)",
  "midiendo…": "measuring…",
  "n = {$} → {$} nodos internos": "n = {$} → {$} inner nodes",
  "ninguno (a < λ)": "none (a < λ)",
  "no invertido": "not inverted",
  "invertido": "inverted",
  "ver intensidad": "see intensity",
  "{$} (no resonante)": "{$} (not resonant)",
  "{$} (ρ = {$} kg/m³): V_sum/V, ahora | media": "{$} (ρ = {$} kg/m³): V_sub/V, now | average",
  "{$} nodos internos": "{$} inner nodes",
  "κ medido = C·d/(ε₀·A)": "measured κ = C·d/(ε₀·A)",
  "— (elige aire)": "— (choose air)",
  "≥ 0 escape": "≥ 0 escape",
  "Sin datos": "No data",
  "Ep = 0 [BASE MASA]": "Ep = 0 [MASS BASE]",
  "Ep = 0 [ORIGEN (0.00 m)]": "Ep = 0 [ORIGIN (0.00 m)]",
  "Ep = 0 [SUELO]": "Ep = 0 [FLOOR]",
  "Arrastre": "Drag",
  "Empuje": "Buoyancy",
  "Peso": "Weight",
  "Rozamiento viscoso": "Viscous friction",
  "Astro central": "Central body",
  "Campo E": "E field",
  "Cubeta de ondas": "Ripple tank",
  "Onda 1D": "1D wave",
  "Onda 2D": "2D wave",
  "Placas paralelas": "Parallel plates",
  "Tanque de fluido": "Fluid tank",
  "La hoja": "The sheet",
  "Sin magnitudes comparables.": "No comparable quantities.",
  "Terminar": "Finish",
  "frentes circulares": "circular wavefronts",
  "Dos fuentes puntuales": "Two point sources",
  "Onda plana + doble rendija": "Plane wave + double slit",
  "Onda plana + rendija simple": "Plane wave + single slit",
  "Una fuente puntual": "One point source",
  "(Pared Der)": "(Right Wall)",
  "(Pared Izq)": "(Left Wall)",
  "Eje X Bloqueado": "X Axis Locked",
  "Eje Y Bloqueado": "Y Axis Locked",
  "Floja (Slack)": "Slack",
  "Masa puntual": "Point mass",
  "Motor Pausado": "Motor Paused",
  "Placas Paralelas": "Parallel Plates",
  "Riel con plataforma": "Rail with platform",
  "Riel motorizado": "Motorized rail",
  "Soporte fijo": "Fixed anchor",
  "[EN MARCHA]": "[RUNNING]",
  "[Redirige fuerza 1:1]": "[Redirects force 1:1]",
  "Riel Motorizado: {$}m | {$}° | v = {$} m/s": "Motorized Rail: {$}m | {$}° | v = {$} m/s",
  "Riel: {$}m | {$}°": "Rail: {$}m | {$}°",
  "motor detenido": "motor stopped",
  "Altura h (m)": "Height h (m)",
  "Conector": "Connector",
  "Deform. Δx (m)": "Deform. Δx (m)",
  "E_disipada (J)": "Dissipated E (J)",
  "E_gravitatoria (J)": "Gravitational PE (J)",
  "E_potencial (J)": "PE (J)",
  "Floja": "Slack",
  "Fuerza F (N)": "Force F (N)",
  "Fuerza |F| (N)": "Force |F| (N)",
  "Instrumentos": "Instruments",
  "Long. L (m)": "Length L (m)",
  "Masas unidas": "Linked masses",
  "Objetos": "Objects",
  "Potencia disipada (W)": "Dissipated power (W)",
  "Sistemas": "Systems",
  "{$} filas copiadas": "{$} rows copied",
  "{$} filas registradas": "{$} rows recorded",
  "|v|_media (m/s)": "|v|_avg (m/s)",
  "P = 1 N": "W = 1 N",
  "P = 1 mN": "W = 1 mN",
  "E = 1 N": "B = 1 N",
  "E = 1 mN": "B = 1 mN",
  "Salto de tiempo Δt": "Time step Δt",
  "Todas": "All",
  "Ninguna": "None",
  "Incluir todas las magnitudes": "Include all quantities",
  "Quitar todas las magnitudes (queda el tiempo)": "Remove all quantities (time stays)",
  "Figuras de Lissajous (oscilador 2D)": "Lissajous figures (2D oscillator)",
  "Componer dos movimientos armónicos perpendiculares y relacionar la forma de la figura de Lissajous con la razón de frecuencias ω_x : ω_y y el desfase φ.": "Combine two perpendicular harmonic motions and relate the shape of the Lissajous figure to the frequency ratio ω_x : ω_y and the phase shift φ.",
  "La masa está unida a dos pares de resortes perpendiculares cuyos extremos se deslizan sobre las guías del marco: los horizontales sólo empujan en x (k_x) y los verticales sólo en y (k_y). Cada eje es un oscilador armónico independiente, x(t) = A·cos(ω_x t) e y(t) = B·cos(ω_y t + φ), con ω = √(k/m). La trayectoria es una figura de Lissajous: si ω_x/ω_y = p/q es una fracción, la curva se cierra y se repite; la figura toca p veces cada borde lateral y q veces el superior y el inferior (con algunos desfases la curva se recorre de ida y vuelta y queda abierta). Con ω_x = ω_y sale una recta (φ = 0), una elipse o una circunferencia (φ = π/2 y A = B). La energía ½k_x·x² + ½k_y·y² + ½m·v² se conserva.": "The mass is attached to two pairs of perpendicular springs whose ends slide along the frame's guides: the horizontal ones only push along x (k_x) and the vertical ones only along y (k_y). Each axis is an independent harmonic oscillator, x(t) = A·cos(ω_x t) and y(t) = B·cos(ω_y t + φ), with ω = √(k/m). The path is a Lissajous figure: if ω_x/ω_y = p/q is a fraction, the curve closes and repeats; it touches each side edge p times and the top and bottom edges q times (for some phase shifts the curve retraces itself and stays open). With ω_x = ω_y you get a straight line (φ = 0), an ellipse, or a circle (φ = π/2 and A = B). The energy ½k_x·x² + ½k_y·y² + ½m·v² is conserved.",
  "ω_x = √(k_x/m), ω_y = √(k_y/m)": "ω_x = √(k_x/m), ω_y = √(k_y/m)",
  "ω_x : ω_y = p : q ⇒ figura cerrada": "ω_x : ω_y = p : q ⇒ closed figure",
  "Pulsa reproducir: con ω_x : ω_y = 2 : 3 y φ = π/4 se dibuja una figura cerrada que toca 2 veces cada lado y 3 veces arriba y abajo.": "Press play: with ω_x : ω_y = 2 : 3 and φ = π/4 a closed figure appears that touches each side twice and the top and bottom three times.",
  "Doble clic en el marco: elige otra relación (1:1, 1:2, 3:4…) y otro desfase φ; la masa se suelta de nuevo con esas condiciones.": "Double-click the frame: pick another ratio (1:1, 1:2, 3:4…) and another phase shift φ; the mass is released again with those conditions.",
  "Con 1:1 compara φ = 0 (recta), π/4 (elipse inclinada) y π/2 (elipse con los ejes alineados; circunferencia si A = B).": "With 1:1 compare φ = 0 (straight line), π/4 (tilted ellipse) and π/2 (ellipse aligned with the axes; a circle if A = B).",
  "Mueve k_y un poco fuera de la relación exacta: la figura gira lentamente y no se cierra.": "Nudge k_y slightly off the exact ratio: the figure slowly rotates and never closes.",
  "Abre la gráfica con X = posición x e Y = posición y para obtener la figura como datos.": "Open the graph with X = position x and Y = position y to get the figure as data.",
  "Periodo en x T_x = 2π/ω_x": "Period in x T_x = 2π/ω_x",
  "Periodo en y T_y = 2π/ω_y": "Period in y T_y = 2π/ω_y",
  "Razón ω_x / ω_y": "Ratio ω_x / ω_y",
  "Energía mecánica (se conserva)": "Mechanical energy (conserved)",
  "Resorte 2D": "2D Spring",
  "Resorte 2D {$}": "2D spring {$}",
  "Une un soporte (centro) con una masa: fuerzas independientes k_x y k_y en cada eje (figuras de Lissajous)": "Joins an anchor (center) to a mass: independent forces k_x and k_y on each axis (Lissajous figures)",
  "RESORTE 2D": "2D SPRING",
  "LISSAJOUS": "LISSAJOUS",
  "Oscilador 2D (Lissajous)": "2D oscillator (Lissajous)",
  "{$} resorte{$} 2D": "{$} 2D spring{$}",
  "Rigidez horizontal (": "Horizontal stiffness (",
  "Rigidez vertical (": "Vertical stiffness (",
  "Relación ω": "Ratio ω",
  "Ajusta k_y para ω_x : ω_y = 1 : 1": "Sets k_y for ω_x : ω_y = 1 : 1",
  "Amplitud en x (": "Amplitude in x (",
  "Amplitud en y (": "Amplitude in y (",
  "Desfase inicial (": "Initial phase shift (",
  "↺ Soltar con A, B y φ": "↺ Release with A, B and φ",
  "Coloca la masa en x = A, y = B·cos φ con la velocidad que corresponde y reinicia": "Places the mass at x = A, y = B·cos φ with the matching velocity and restarts",
  "ω_x = √(k_x/m):": "ω_x = √(k_x/m):",
  "Figura:": "Figure:",
  "Posición (x, y):": "Position (x, y):",
  "Energía elástica:": "Elastic energy:",
  "cerrada ({$} : {$})": "closed ({$} : {$})",
  "abierta (no se repite)": "open (never repeats)",
  "Desplazamiento horizontal desde el centro (positivo hacia la derecha).": "Horizontal displacement from the center (positive to the right).",
  "Desplazamiento vertical desde el centro (positivo hacia arriba).": "Vertical displacement from the center (positive upward).",
  "Fuerza horizontal F_x (N)": "Horizontal force F_x (N)",
  "Fuerza de los resortes horizontales: F_x = −k_x·x, siempre hacia el centro.": "Force of the horizontal springs: F_x = −k_x·x, always toward the center.",
  "Fuerza vertical F_y (N)": "Vertical force F_y (N)",
  "Fuerza de los resortes verticales: F_y = −k_y·y, siempre hacia el centro.": "Force of the vertical springs: F_y = −k_y·y, always toward the center.",
  "Fuerza horizontal F_x": "Horizontal force F_x",
  "Fuerza vertical F_y": "Vertical force F_y",
  "Generar cualquier figura de Lissajous x(t) = A·sen(ω_x t + δ), y(t) = B·sen(ω_y t) controlando sus cuatro parámetros esenciales: las frecuencias ω_x y ω_y, el desfase δ y las amplitudes A y B.": "Generate any Lissajous figure x(t) = A·sin(ω_x t + δ), y(t) = B·sin(ω_y t) by controlling its four essential parameters: the frequencies ω_x and ω_y, the phase shift δ and the amplitudes A and B.",
  "La masa está unida a dos pares de resortes perpendiculares cuyos extremos se deslizan sobre las guías del marco: los horizontales sólo empujan en x y los verticales sólo en y, así que cada eje es un oscilador armónico independiente con ω = √(k/m). Frecuencias: la relación ω_x/ω_y determina la forma y el número de lóbulos; si es racional (p/q) la figura se cierra y se repite, y si es irracional nunca se cierra y va llenando el rectángulo. La figura toca p veces cada borde lateral y q veces el superior y el inferior. Desfase δ (entre 0 y 2π): controla la orientación y el aparente giro de la curva; con 1:1, δ = 0 da una recta, δ = π/2 una elipse con los ejes alineados (circunferencia si A = B) y valores intermedios elipses inclinadas. Con algunos desfases la curva se recorre de ida y vuelta y queda abierta (por ejemplo 2:3 con δ = π/2). Amplitudes: A y B fijan el ancho y el alto; basta su proporción B/A para cambiar la forma. La energía ½k_x·x² + ½k_y·y² + ½m·v² se conserva.": "The mass is attached to two pairs of perpendicular springs whose ends slide along the frame's guides: the horizontal ones only push along x and the vertical ones only along y, so each axis is an independent harmonic oscillator with ω = √(k/m). Frequencies: the ratio ω_x/ω_y sets the shape and the number of lobes; if it is rational (p/q) the figure closes and repeats, and if it is irrational it never closes and gradually fills the rectangle. The figure touches each side edge p times and the top and bottom edges q times. Phase shift δ (between 0 and 2π): controls the orientation and the apparent rotation of the curve; with 1:1, δ = 0 gives a straight line, δ = π/2 an ellipse aligned with the axes (a circle if A = B), and values in between give tilted ellipses. For some phase shifts the curve retraces itself and stays open (for example 2:3 with δ = π/2). Amplitudes: A and B set the width and the height; changing just their ratio B/A changes the shape. The energy ½k_x·x² + ½k_y·y² + ½m·v² is conserved.",
  "x(t) = A·sen(ω_x t + δ)": "x(t) = A·sin(ω_x t + δ)",
  "y(t) = B·sen(ω_y t)": "y(t) = B·sin(ω_y t)",
  "ω_x/ω_y = p/q racional ⇒ figura cerrada": "ω_x/ω_y = p/q rational ⇒ closed figure",
  "ω = √(k/m)  ⇒  k = m·ω²": "ω = √(k/m)  ⇒  k = m·ω²",
  "Pulsa reproducir: con ω_x : ω_y = 2 : 3 y δ = π/4 se dibuja una figura cerrada que toca 2 veces cada lado y 3 veces arriba y abajo.": "Press play: with ω_x : ω_y = 2 : 3 and δ = π/4 a closed figure appears that touches each side twice and the top and bottom three times.",
  "Doble clic en el marco: mueve ω_x, ω_y, δ, A o B; la figura vuelve a empezar al instante con los nuevos valores.": "Double-click the frame: move ω_x, ω_y, δ, A or B; the figure starts over instantly with the new values.",
  "Con 1:1 recorre δ de 0 a 2π: recta, elipses inclinadas, circunferencia (A = B, δ = π/2) y de nuevo recta.": "With 1:1 sweep δ from 0 to 2π: straight line, tilted ellipses, circle (A = B, δ = π/2) and back to a straight line.",
  "Mueve ω_y un poco fuera de la relación exacta: la figura gira lentamente y no se cierra (relación irracional).": "Nudge ω_y slightly off the exact ratio: the figure slowly rotates and never closes (irrational ratio).",
  "Cambia sólo B/A: la figura se estira o se aplana sin cambiar sus lóbulos.": "Change only B/A: the figure stretches or flattens without changing its lobes.",
  "Frecuencia ω_x": "Frequency ω_x",
  "Frecuencia ω_y": "Frequency ω_y",
  "Relación ω_x / ω_y": "Ratio ω_x / ω_y",
  "Desfase δ (× π rad)": "Phase shift δ (× π rad)",
  "Amplitud A (ancho)": "Amplitude A (width)",
  "Amplitud B (alto)": "Amplitude B (height)",
  "Frecuencia": "Frequency",
  "Desfase": "Phase shift",
  "Amplitud": "Amplitude",
  "(ancho)": "(width)",
  "(alto)": "(height)",
  "Ajusta ω_y para ω_x : ω_y = 1 : 1": "Sets ω_y for ω_x : ω_y = 1 : 1",
  "Desfase en múltiplos de π": "Phase shift in multiples of π",
  "↺ Empezar la figura de nuevo": "↺ Start the figure again",
  "Vuelve a empezar la figura desde t = 0 con estos parámetros": "Starts the figure again from t = 0 with these parameters",
  "Proporción B/A:": "Ratio B/A:",
  "k_x = m·ω_x²:": "k_x = m·ω_x²:",
  "{$} (irracional)": "{$} (irrational)",
  "x = A·sen(ω": "x = A·sin(ω",
  "y = B·sen(ω": "y = B·sin(ω",
  "FIGURAS DE LISSAJOUS": "LISSAJOUS FIGURES",
  "Figuras de Lissajous": "Lissajous figures",
  "OSCILADOR 2D": "2D OSCILLATOR",
  "Oscilador de Lissajous": "Lissajous oscillator",
  "Oscilador de Lissajous {$}": "Lissajous oscillator {$}",
  "{$} oscilador{$} de Lissajous": "{$} Lissajous oscillator{$}",
  "Une un soporte (centro) con una masa mediante resortes independientes en x y en y: dibuja figuras de Lissajous": "Joins an anchor (center) to a mass with independent springs in x and y: draws Lissajous figures",
  "cos u = sen(u + π/2)": "cos u = sin(u + π/2)",
  "Función de x": "Function of x",
  "Función de y": "Function of y",
  "sen": "sin",
  "cerrada": "closed",
  "{$} · abierta": "{$} · open",
  "Ajusta ω": "Sets ω",
  "·q/p. Con las barras de ω se obtienen relaciones irracionales (figura abierta).": "·q/p. Use the ω sliders for irrational ratios (open figure).",
  "Periodo de la figura:": "Figure period:",
  "Vista previa de la figura": "Figure preview",
  "Relación de frecuencias": "Frequency ratio",
  "Restar 1 a p": "Subtract 1 from p",
  "Sumar 1 a p": "Add 1 to p",
  "Restar 1 a q": "Subtract 1 from q",
  "Sumar 1 a q": "Add 1 to q",
  "Desfase δ": "Phase shift δ",
  "constante": "constant",
  "Generar figuras de Lissajous x(t) = A·f(ω_x t + δ), y(t) = B·g(ω_y t) eligiendo seno o coseno en cada eje y controlando las frecuencias ω_x y ω_y, el desfase δ y las amplitudes A y B.": "Generate Lissajous figures x(t) = A·f(ω_x t + δ), y(t) = B·g(ω_y t) by choosing sine or cosine on each axis and controlling the frequencies ω_x and ω_y, the phase shift δ and the amplitudes A and B.",
  "La masa está unida a dos pares de resortes perpendiculares cuyos extremos se deslizan sobre las guías del marco: los horizontales sólo empujan en x y los verticales sólo en y, así que cada eje es un oscilador armónico independiente con ω = √(k/m). Su movimiento sólo puede ser una función armónica: seno o coseno, que son el mismo movimiento desfasado un cuarto de vuelta (cos u = sen(u + π/2)); por eso elegir coseno en x equivale a sumar π/2 al desfase. Frecuencias: la relación ω_x/ω_y determina la forma y el número de lóbulos; si es racional (p/q) la figura se cierra y se repite, y si es irracional nunca se cierra y va llenando el rectángulo. La figura toca p veces cada borde lateral y q veces el superior y el inferior (ω_x : ω_y = p : q). Desfase δ (entre 0 y 2π): controla la orientación y el aparente giro de la curva; con 1:1 y seno en ambos ejes, δ = 0 da una recta, δ = π/2 una elipse con los ejes alineados (circunferencia si A = B) y valores intermedios elipses inclinadas. Con algunos desfases la curva se recorre de ida y vuelta y queda abierta (por ejemplo 2:3 con δ = π/2). Amplitudes: A y B fijan el ancho y el alto; basta su proporción B/A para cambiar la forma. La energía ½k_x·x² + ½k_y·y² + ½m·v² se conserva.": "The mass is attached to two pairs of perpendicular springs whose ends slide along the frame's guides: the horizontal ones only push along x and the vertical ones only along y, so each axis is an independent harmonic oscillator with ω = √(k/m). Its motion can only be a harmonic function: sine or cosine, which are the same motion shifted by a quarter turn (cos u = sin(u + π/2)); that is why choosing cosine on x is the same as adding π/2 to the phase shift. Frequencies: the ratio ω_x/ω_y sets the shape and the number of lobes; if it is rational (p/q) the figure closes and repeats, and if it is irrational it never closes and gradually fills the rectangle. The figure touches each side edge p times and the top and bottom edges q times (ω_x : ω_y = p : q). Phase shift δ (between 0 and 2π): controls the orientation and the apparent rotation of the curve; with 1:1 and sine on both axes, δ = 0 gives a straight line, δ = π/2 an ellipse aligned with the axes (a circle if A = B), and values in between give tilted ellipses. For some phase shifts the curve retraces itself and stays open (for example 2:3 with δ = π/2). Amplitudes: A and B set the width and the height; changing just their ratio B/A changes the shape. The energy ½k_x·x² + ½k_y·y² + ½m·v² is conserved.",
  "x(t) = A·f(ω_x t + δ),  f ∈ {sen, cos}": "x(t) = A·f(ω_x t + δ),  f ∈ {sin, cos}",
  "y(t) = B·g(ω_y t),  g ∈ {sen, cos}": "y(t) = B·g(ω_y t),  g ∈ {sin, cos}",
  "Pulsa reproducir: con seno en ambos ejes, ω_x : ω_y = 2 : 3 y δ = π/4 se dibuja una figura cerrada que toca 2 veces cada lado y 3 veces arriba y abajo.": "Press play: with sine on both axes, ω_x : ω_y = 2 : 3 and δ = π/4 a closed figure appears that touches each side twice and the top and bottom three times.",
  "Doble clic en el marco: elige seno o coseno en cada eje y mueve ω_x, ω_y, δ, A o B; la vista previa y la figura cambian al instante.": "Double-click the frame: choose sine or cosine on each axis and move ω_x, ω_y, δ, A or B; the preview and the figure change instantly.",
  "Con 1:1 gira el dial de δ de 0 a 2π: recta, elipses inclinadas, circunferencia (A = B, δ = π/2) y de nuevo recta.": "With 1:1 turn the δ dial from 0 to 2π: straight line, tilted ellipses, circle (A = B, δ = π/2) and back to a straight line.",
  "Cambia seno por coseno en x: es la misma figura que con δ aumentado en π/2.": "Swap sine for cosine on x: you get the same figure as with δ increased by π/2.",
  "Mueve ω_y un poco fuera de la relación exacta: la figura gira lentamente y no se cierra.": "Nudge ω_y slightly off the exact ratio: the figure slowly rotates and never closes.",
  "Estudiar las ondas en una cuerda tensa: la rapidez de propagación, la reflexión de un pulso según el tipo de extremo y las ondas estacionarias con sus armónicos.": "Study waves on a taut string: how fast they travel, how a pulse reflects depending on the type of end, and standing waves with their harmonics.",
  "Una perturbación transversal viaja por la cuerda con rapidez v = √(T/μ), que depende sólo del medio: la tensión T y la densidad lineal μ. Pulso: viaja sin deformarse; en un extremo fijo la cuerda no puede moverse y el pulso se refleja invertido (cambio de fase de 180°); en un extremo libre se refleja sin invertirse, y en uno absorbente (impedancia adaptada) no se refleja. Ondas estacionarias: con el generador senoidal, la onda reflejada en el extremo fijo se superpone con la incidente; sólo para ciertas frecuencias (resonancia) se forma un patrón estable con nodos (amplitud nula) separados λ/2 y vientres entre ellos: f_n = n·v/(2L).": "A transverse disturbance travels along the string at speed v = √(T/μ), which depends only on the medium: the tension T and the linear density μ. Pulse: it travels without changing shape; at a fixed end the string can't move and the pulse reflects upside down (a 180° phase change); at a free end it reflects without flipping, and at an absorbing end (matched impedance) it isn't reflected. Standing waves: with the sine driver, the wave reflected at the fixed end overlaps with the incoming one; only at certain frequencies (resonance) does a steady pattern form, with nodes (zero amplitude) λ/2 apart and antinodes between them: f_n = n·v/(2L).",
  "Extremo fijo: pulso invertido · libre: no invertido": "Fixed end: inverted pulse · free: upright",
  "Pulsa reproducir: con el generador senoidal la cuerda vibra en el 4º armónico (4 vientres) con los nodos quietos.": "Press play: with the sine driver the string vibrates in the 4th harmonic (4 antinodes) with the nodes standing still.",
  "Doble clic en la cuerda: usa los botones f₁…f₅ o mueve la frecuencia fuera de resonancia; aumenta la tensión y observa cómo suben todas las frecuencias de resonancia.": "Double-click the string: use the f₁…f₅ buttons or move the frequency off resonance; increase the tension and watch all the resonant frequencies go up.",
  "Compara λ medido (2 × distancia entre nodos) con λ = v/f.": "Compare the measured λ (2 × distance between nodes) with λ = v/f.",
  "En la ventana de la cuerda elige el generador «Pulso»: sale un pulso; compara su rapidez medida con √(T/μ) y observa que regresa invertido.": "In the string's window choose the «Pulse» driver: a pulse goes out; compare its measured speed with √(T/μ) and notice that it comes back upside down.",
  "Cambia el extremo a «libre» y envía otro pulso: regresa sin invertirse. Con «absorbente» desaparece al llegar.": "Switch the end to «free» and send another pulse: it comes back upright. With «absorbing» it disappears when it gets there.",
  "Cuadruplica la tensión: el pulso viaja el doble de rápido.": "Quadruple the tension: the pulse travels twice as fast.",
  "Estudiar la interferencia y la difracción de ondas en una cubeta: dos fuentes coherentes, la doble rendija de Young y la difracción por una rendija.": "Study the interference and diffraction of waves in a ripple tank: two coherent sources, Young's double slit and single-slit diffraction.",
  "Cada fuente emite ondas circulares de igual frecuencia con λ = c/f. Interferencia: donde la diferencia de caminos es un número entero de longitudes de onda las crestas coinciden (constructiva) y donde es semientero cresta y valle se anulan (destructiva); lejos de las fuentes los máximos aparecen en las direcciones d·senθ = m·λ. Doble rendija: por el principio de Huygens cada rendija estrecha se convierte en una fuente puntual en fase con la otra, y al otro lado se forma el mismo patrón que con dos fuentes; Young usó este montaje con luz (1801) para demostrar su naturaleza ondulatoria. Difracción: cada punto de una rendija ancha emite ondas secundarias que se cancelan en las direcciones a·senθ = m·λ (m = ±1, ±2…), los mínimos de difracción; cuanto más estrecha es la rendija respecto a λ, más se abre el haz, y si a < λ la onda se propaga en todas direcciones.": "Each source emits circular waves of the same frequency with λ = c/f. Interference: where the path difference is a whole number of wavelengths the crests line up (constructive), and where it is a half-integer, crest and trough cancel (destructive); far from the sources the maxima appear in the directions d·sinθ = m·λ. Double slit: by Huygens' principle each narrow slit becomes a point source in phase with the other, and on the far side the same pattern forms as with two sources; Young used this setup with light (1801) to show that light is a wave. Diffraction: every point of a wide slit emits secondary wavelets that cancel in the directions a·sinθ = m·λ (m = ±1, ±2…), the diffraction minima; the narrower the slit compared with λ, the more the beam spreads, and if a < λ the wave spreads in all directions.",
  "d·senθ_m = m·λ  (máximos, dos fuentes o dos rendijas)": "d·sinθ_m = m·λ  (maxima, two sources or two slits)",
  "a·senθ_m = m·λ  (mínimos, una rendija)": "a·sinθ_m = m·λ  (minima, one slit)",
  "Pulsa reproducir y espera unos segundos: con dos fuentes, las líneas discontinuas marcan los máximos teóricos.": "Press play and wait a few seconds: with two sources, the dashed lines mark the theoretical maxima.",
  "Doble clic en la cubeta: activa «Intensidad media» para ver las franjas; aumenta la frecuencia (más franjas) o separa las fuentes (franjas más juntas).": "Double-click the tank: turn on «Average intensity» to see the fringes; increase the frequency (more fringes) or move the sources apart (fringes closer together).",
  "En la ventana de la cubeta elige «2 rendijas» (Young): una onda plana atraviesa dos rendijas y forma el mismo patrón que dos fuentes; activa «Intensidad media» para ver las franjas.": "In the tank's window choose «2 slits» (Young): a plane wave passes through two slits and forms the same pattern as two sources; turn on «Average intensity» to see the fringes.",
  "Elige «1 rendija»: las líneas marcan los primeros mínimos de difracción; estrecha la rendija y observa cómo se abre el haz.": "Choose «1 slit»: the lines mark the first diffraction minima; narrow the slit and watch the beam spread.",
  "Con «1 fuente» compara: sin interferencia, sólo frentes circulares.": "With «1 source» compare: no interference, just circular wavefronts.",
  "Modo": "Mode",
  "Ondas estacionarias": "Standing waves",
  "1 Hz (generador)": "1 Hz (driver)",
  "Generador apagado (extremo izquierdo fijo)": "Driver off (left end fixed)",
  "elige «Senoidal» o «Pulso»": "choose «Sine» or «Pulse»",
  "Dos fuentes": "Two sources",
  "Separación de las rendijas d": "Slit separation d",
  "Una rendija (difracción)": "One slit (diffraction)",
  "Una fuente": "One source",
  "Pulso: rapidez y reflexión": "Pulse: speed and reflection",
  "Doble rendija (Young)": "Double slit (Young)",
  "Guardado en Documentos/LaboratorioFisica/{$}": "Saved to Documents/LaboratorioFisica/{$}",
  "Elige dónde guardar o compartir el archivo": "Choose where to save or share the file",
  "No se pudo guardar el archivo": "Couldn't save the file",
  "Archivo": "File",
  "Guardar (.phys)": "Save (.phys)",
  "Abrir…": "Open…",
  "Archivo de montaje": "Setup file",
  "Guardar el montaje actual (estado inicial, parámetros y vista) en un archivo .phys": "Save the current setup (initial state, parameters and view) to a .phys file",
  "Abrir un montaje guardado (.phys). También puedes arrastrar el archivo sobre la hoja": "Open a saved setup (.phys). You can also drag the file onto the sheet",
  "Montaje abierto «{$}»": "Setup opened «{$}»",
  "Montaje abierto": "Setup opened",
  "Montaje abierto «{$}» (se omitieron objetos desconocidos)": "Setup opened «{$}» (unknown objects were skipped)",
  "El archivo no es un montaje .phys válido (JSON dañado).": "The file is not a valid .phys setup (damaged JSON).",
  "El archivo no es un montaje .phys.": "The file is not a .phys setup.",
  "El archivo es de una versión más nueva del laboratorio.": "The file comes from a newer version of the lab.",
  "No se pudo leer el archivo": "Couldn't read the file",
  "Carga un montaje listo de mecánica, ondas o electromagnetismo, con su teoría y la comparación teoría–medición. Arriba, «Guardar» y «Abrir» guardan tus montajes en archivos .phys (Ctrl+S / Ctrl+O; también puedes arrastrar el archivo sobre la hoja).": "Load a ready-made mechanics, waves or electromagnetism setup, with its theory and a theory–measurement comparison. At the top, «Save» and «Open» keep your setups in .phys files (Ctrl+S / Ctrl+O; you can also drag the file onto the sheet).",
  "Deshacer": "Undo",
  "Rehacer": "Redo",
  "Deshacer [Ctrl+Z]": "Undo [Ctrl+Z]",
  "Rehacer [Ctrl+Y]": "Redo [Ctrl+Y]",
  "Deshacer y rehacer": "Undo and redo",
  "Deshecho": "Undone",
  "Rehecho": "Redone",
  // Enlaces para compartir
  "Compartir enlace": "Share link",
  "Crear un enlace con el montaje dentro, para enviarlo por WhatsApp, Classroom o correo: quien lo abra ve el mismo montaje": "Create a link with the setup inside, to send by WhatsApp, Classroom or email: whoever opens it sees the same setup",
  "Copia el enlace del montaje:": "Copy the setup link:",
  "Compartir montaje": "Share setup",
  "Montaje compartido": "Shared setup",
  "Enlace copiado: pégalo donde quieras compartirlo": "Link copied: paste it wherever you want to share it",
  "Enlace copiado (es largo: algunas apps podrían cortarlo; si falla, envía el archivo .phys)": "Link copied (it is long: some apps may cut it; if it fails, send the .phys file)",
  "Montaje compartido abierto: pulsa ▶ para simular": "Shared setup opened: press ▶ to run it",
  "No se pudo crear el enlace": "Could not create the link",
  "El enlace del montaje está incompleto o dañado.": "The setup link is incomplete or damaged.",
  "El enlace contiene un montaje demasiado grande.": "The link contains a setup that is too large.",
  "Este navegador no puede abrir enlaces de montajes; actualízalo.": "This browser can't open setup links; please update it.",
  "El montaje tiene demasiados objetos para abrirlo.": "The setup has too many objects to open.",
};


/* ==========================================================================
   FILE: js/i18n.js
   ========================================================================== */
/**
 * ============================================================================
 * i18n.js — Idioma de la interfaz (español / inglés)
 *
 * El laboratorio está escrito en español. Para mostrarlo en inglés se traduce
 * lo que llega a la pantalla, sin tocar la lógica:
 *   - Los textos y atributos (title, aria-label, placeholder) del documento,
 *     incluidos los que el programa cambia en vivo (MutationObserver).
 *   - El texto dibujado en el lienzo (fillText / strokeText / measureText).
 * El diccionario está en js/i18n_en.js (español → inglés). Las cifras se
 * tratan como comodines, de modo que «Masa 2» usa la entrada «Masa 1» y
 * «2.50 m» usa la de cualquier número; «{$}» en una clave captura texto
 * variable, que también se traduce. Al volver al español se restaura el
 * texto original de cada nodo.
 * ============================================================================
 */

const I18N_NUM = "";
const I18N_NUM_RE = /\d+(?:\.\d+)?/g;
const I18N_ATTRS = ["title", "aria-label", "placeholder"];
const I18N_STORAGE = "lab.lang";

const I18N = {
  lang: "es",
  _exact: null,
  _raw: null,
  _patterns: null,
  _cache: new Map(),
  _texts: new Map(),
  _attrs: new Map(),
  _observer: null,
  _listeners: [],

  /** Prepara el diccionario (una sola vez) */
  _load() {
    if (this._exact) return;
    this._exact = new Map();
    this._raw = new Map();
    this._patterns = [];
    const dict = typeof I18N_EN !== "undefined" ? I18N_EN : {};
    for (const es of Object.keys(dict)) {
      const en = dict[es];
      if (!en) continue;
      const k = this._norm(es);
      const v = this._norm(en);
      if (k.nums.length !== v.nums.length) {
        // Cifras distintas en la traducción: sólo se usa con el texto exacto
        this._raw.set(this._collapse(es), en);
        continue;
      }
      if (k.text.includes("{$}")) {
        const lit = k.text.replace(/\{\$\}/g, "");
        const src = "^" + k.text.split("{$}").map((p) => p.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("(.+?)") + "$";
        this._patterns.push({ re: new RegExp(src), out: v.text, weight: lit.length });
      } else {
        this._exact.set(k.text, v.text);
      }
    }
    this._patterns.sort((a, b) => b.weight - a.weight);
  },

  _collapse(s) {
    return String(s).replace(/\s+/g, " ").trim();
  },

  /** Texto normalizado: espacios colapsados y cifras sustituidas por un comodín */
  _norm(s) {
    const nums = [];
    const text = this._collapse(s).replace(I18N_NUM_RE, (m) => { nums.push(m); return I18N_NUM; });
    return { text, nums };
  },

  /** Traducción de un texto ya normalizado (devuelve null si no se conoce) */
  _tNorm(n, depth = 0) {
    if (!n || depth > 4) return null;
    let r = this._exact.get(n);
    if (r !== undefined) return r;
    if (!/[A-Za-zÁÉÍÓÚáéíóúÑñ]/.test(n)) return n; // sólo cifras y símbolos
    // Mayúsculas (rótulos): «MÁQUINA DE ATWOOD» → «ATWOOD MACHINE»
    if (n.length > 2 && n === n.toUpperCase() && n !== n.toLowerCase()) {
      if (!this._lower) {
        this._lower = new Map();
        for (const [k, v] of this._exact) if (!this._lower.has(k.toLowerCase())) this._lower.set(k.toLowerCase(), v);
      }
      r = this._lower.get(n.toLowerCase());
      if (r !== undefined) return r.toUpperCase();
    }
    // Dos puntos finales: «Rapidez:» → «Speed:»
    const m = n.match(/^(.*?)(\s*:)$/);
    if (m) {
      r = this._tNorm(m[1], depth + 1);
      if (r !== null) return r + m[2];
    }
    // Plantillas con texto variable
    for (const p of this._patterns) {
      const mm = n.match(p.re);
      if (!mm) continue;
      let i = 1;
      return p.out.replace(/\{\$\}/g, () => {
        const part = mm[i++];
        const tp = this._tNorm(part, depth + 1);
        return tp !== null ? tp : part;
      });
    }
    // Partes separadas por « · », « — », « / », « | », « → », «: »
    const SEP = /( · | — | – | \/ | \| | → |: |; |, )/;
    if (SEP.test(n)) {
      const parts = n.split(SEP);
      let any = false;
      const out = parts.map((p, idx) => {
        if (idx % 2 === 1) return p;
        const tp = this._tNorm(p, depth + 1);
        if (tp !== null && tp !== p) any = true;
        return tp !== null ? tp : p;
      });
      if (any) return out.join("");
    }
    // Corchetes finales: «Masa 2 [1.5 kg]», «Resorte [k = 40 N/m]»
    const bm = n.match(/^(.*\S)(\s*\[[^\[\]]*\])$/);
    if (bm) {
      const a = this._tNorm(bm[1], depth + 1);
      if (a !== null) {
        const inner = bm[2].trim().slice(1, -1);
        const b = this._tNorm(inner, depth + 1);
        return a + bm[2].replace(/\[([^\[\]]*)\]/, () => "[" + (b !== null ? b : inner) + "]");
      }
    }
    // Paréntesis final: «Masa (kg)»
    const pm = n.match(/^(.*\S)(\s*\([^()]*\))$/);
    if (pm) {
      const a = this._tNorm(pm[1], depth + 1);
      if (a !== null) {
        const b = this._tNorm(pm[2].trim().slice(1, -1), depth + 1);
        return a + pm[2].replace(/\(([^()]*)\)/, () => "(" + (b !== null ? b : pm[2].trim().slice(1, -1)) + ")");
      }
    }
    return null;
  },

  /** Traduce un texto al idioma activo (devuelve el original si no hay traducción) */
  t(s) {
    if (this.lang === "es" || s === null || s === undefined) return s;
    const str = String(s);
    if (!str || !/[A-Za-zÁÉÍÓÚáéíóúÑñ]/.test(str)) return str;
    this._load();
    const lead = str.match(/^\s*/)[0];
    const trail = str.slice(lead.length).match(/\s*$/)[0];
    const raw = this._raw.get(this._collapse(str));
    if (raw !== undefined) return lead + raw + trail;
    const { text, nums } = this._norm(str);
    let tr = this._cache.get(text);
    if (tr === undefined) {
      tr = this._tNorm(text);
      if (this._cache.size > 4000) this._cache.clear();
      this._cache.set(text, tr);
    }
    if (tr === null) { if (this._missing) this._missing.add(this._collapse(str)); return str; }
    let i = 0;
    return lead + tr.replace(//g, () => (i < nums.length ? nums[i++] : "")) + trail;
  },

  /* ---------------- Documento ---------------- */

  _skip(node) {
    const p = node.nodeType === 3 ? node.parentNode : node;
    if (!p || !p.closest) return false;
    return !!p.closest("script, style, textarea, [data-no-i18n]");
  },

  _text(node) {
    if (this._skip(node)) return;
    const cur = node.nodeValue;
    let rec = this._texts.get(node);
    if (rec && cur === rec.applied) return;
    if (!rec || cur !== rec.applied) rec = { orig: cur, applied: cur };
    const out = this.lang === "es" ? rec.orig : this.t(rec.orig);
    rec.applied = out;
    if (out !== cur) node.nodeValue = out;
    if (out !== rec.orig) this._texts.set(node, rec);
    else this._texts.delete(node);
  },

  _attr(el, name) {
    if (!el.hasAttribute(name) || this._skip(el)) return;
    const cur = el.getAttribute(name);
    let map = this._attrs.get(el);
    let rec = map && map[name];
    if (rec && cur === rec.applied) return;
    rec = { orig: cur, applied: cur };
    const out = this.lang === "es" ? rec.orig : this.t(rec.orig);
    rec.applied = out;
    if (out !== cur) el.setAttribute(name, out);
    if (out !== rec.orig) {
      if (!map) { map = {}; this._attrs.set(el, map); }
      map[name] = rec;
    } else if (map) {
      delete map[name];
    }
  },

  _walk(root) {
    if (!root) return;
    if (root.nodeType === 3) { this._text(root); return; }
    if (root.nodeType !== 1 && root.nodeType !== 9 && root.nodeType !== 11) return;
    const tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    let n;
    while ((n = tw.nextNode())) if (n.nodeValue.trim()) this._text(n);
    const els = root.querySelectorAll ? root.querySelectorAll("[title], [aria-label], [placeholder]") : [];
    if (root.nodeType === 1) for (const a of I18N_ATTRS) this._attr(root, a);
    for (const el of els) for (const a of I18N_ATTRS) this._attr(el, a);
  },

  /** Restaura el español en todo lo traducido */
  _restore() {
    for (const [node, rec] of this._texts) {
      if (node.isConnected && node.nodeValue === rec.applied) node.nodeValue = rec.orig;
    }
    this._texts.clear();
    for (const [el, map] of this._attrs) {
      for (const name of Object.keys(map)) {
        const rec = map[name];
        if (el.getAttribute(name) === rec.applied) el.setAttribute(name, rec.orig);
      }
    }
    this._attrs.clear();
  },

  _observe() {
    if (this._observer || typeof MutationObserver === "undefined") return;
    this._observer = new MutationObserver((list) => {
      if (this.lang === "es") return;
      for (const m of list) {
        if (m.type === "characterData") this._text(m.target);
        else if (m.type === "attributes") this._attr(m.target, m.attributeName);
        else for (const n of m.addedNodes) this._walk(n);
      }
    });
    this._observer.observe(document.body, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: I18N_ATTRS });
  },

  /** Cambia el idioma de toda la interfaz y lo recuerda */
  setLang(lang) {
    lang = lang === "en" ? "en" : "es";
    try { localStorage.setItem(I18N_STORAGE, lang); } catch (e) { /* sin almacenamiento */ }
    if (lang === this.lang) return;
    this.lang = lang;
    document.documentElement.lang = lang;
    if (lang === "es") this._restore();
    else this._walk(document.body);
    if (!this._titleEs) this._titleEs = document.title;
    document.title = lang === "es" ? this._titleEs : this.t(this._titleEs);
    for (const fn of this._listeners) { try { fn(lang); } catch (e) { /* oyente roto */ } }
  },

  onChange(fn) {
    this._listeners.push(fn);
  },

  /** Arranque: lienzo traducible, observador y el idioma guardado */
  init() {
    if (typeof window !== "undefined") window.I18N = this;
    const proto = typeof CanvasRenderingContext2D !== "undefined" ? CanvasRenderingContext2D.prototype : null;
    if (proto && !proto._i18n) {
      proto._i18n = true;
      const fill = proto.fillText, stroke = proto.strokeText, measure = proto.measureText;
      proto.fillText = function (s, ...a) { return fill.call(this, I18N.lang === "es" ? s : I18N.t(s), ...a); };
      proto.strokeText = function (s, ...a) { return stroke.call(this, I18N.lang === "es" ? s : I18N.t(s), ...a); };
      proto.measureText = function (s) { return measure.call(this, I18N.lang === "es" ? s : I18N.t(s)); };
    }
    this._observe();
    let saved = "es";
    try { saved = localStorage.getItem(I18N_STORAGE) || "es"; } catch (e) { /* sin almacenamiento */ }
    if (saved === "en") this.setLang("en");
  }
};


/* ==========================================================================
   FILE: js/vector.js
   ========================================================================== */
/**
 * ============================================================================
 * vector.js — Clase Vector2D para operaciones de álgebra lineal en 2D
 * ============================================================================
 */

class Vector2D {
  constructor(x = 0, y = 0) {
    this.x = x;
    this.y = y;
  }

  set(x, y) {
    this.x = x;
    this.y = y;
    return this;
  }

  copy(v) {
    this.x = v.x;
    this.y = v.y;
    return this;
  }

  clone() {
    return new Vector2D(this.x, this.y);
  }

  add(v) {
    this.x += v.x;
    this.y += v.y;
    return this;
  }

  sub(v) {
    this.x -= v.x;
    this.y -= v.y;
    return this;
  }

  mult(s) {
    this.x *= s;
    this.y *= s;
    return this;
  }

  div(s) {
    if (s !== 0) {
      this.x /= s;
      this.y /= s;
    }
    return this;
  }

  magSq() {
    return this.x * this.x + this.y * this.y;
  }

  mag() {
    return Math.sqrt(this.magSq());
  }

  normalize() {
    const m = this.mag();
    if (m > 0.000001) {
      this.div(m);
    } else {
      this.set(0, 0);
    }
    return this;
  }

  clampMag(max) {
    const mSq = this.magSq();
    if (mSq > max * max) {
      const m = Math.sqrt(mSq);
      if (m > 0.000001) {
        this.mult(max / m);
      }
    }
    return this;
  }

  dot(v) {
    return this.x * v.x + this.y * v.y;
  }

  dist(v) {
    return Math.hypot(this.x - v.x, this.y - v.y);
  }

  distSq(v) {
    const dx = this.x - v.x;
    const dy = this.y - v.y;
    return dx * dx + dy * dy;
  }

  perpendicular() {
    // Vector unitario perpendicular a la izquierda (-y, x)
    return new Vector2D(-this.y, this.x);
  }

  angle() {
    return Math.atan2(this.y, this.x);
  }

  // Métodos estáticos auxiliares (operaciones puras sin mutación)
  static add(v1, v2) {
    return new Vector2D(v1.x + v2.x, v1.y + v2.y);
  }

  static sub(v1, v2) {
    return new Vector2D(v1.x - v2.x, v1.y - v2.y);
  }

  static mult(v, s) {
    return new Vector2D(v.x * s, v.y * s);
  }

  static div(v, s) {
    return new Vector2D(s !== 0 ? v.x / s : 0, s !== 0 ? v.y / s : 0);
  }

  static dist(v1, v2) {
    return Math.hypot(v1.x - v2.x, v1.y - v2.y);
  }

  static dot(v1, v2) {
    return v1.x * v2.x + v1.y * v2.y;
  }

  static fromAngle(angle, length = 1) {
    return new Vector2D(Math.cos(angle) * length, Math.sin(angle) * length);
  }
}


/* ==========================================================================
   FILE: js/entities.js
   ========================================================================== */
/**
 * ============================================================================
 * entities.js — Clases y modelos de entidades del Sandbox
 * (Body, Anchor, Spring, Rod)
 * ============================================================================
 */


let entityIdCounter = 0;
function generateId(prefix = "entity") {
  return `${prefix}_${++entityIdCounter}`;
}

/**
 * Masa libre puntual con propiedades inerciales
 */
class Body {
  constructor(options = {}) {
    this.id = options.id || generateId("body");
    this.type = "body";

    this.position = options.position ? options.position.clone() : new Vector2D();
    this.prevPosition = this.position.clone();
    this.velocity = options.velocity ? options.velocity.clone() : new Vector2D();
    this.acceleration = new Vector2D();
    this.force = new Vector2D();

    this.mass = options.mass !== undefined ? options.mass : 2.0;
    this.targetMass = this.mass;
    this.invMass = 1 / Math.max(0.0001, this.mass);
    this.isStatic = false;
    this.pinned = false; // masa fijada en el espacio (no se mueve; conserva masa y carga)

    this.radius = options.radius !== undefined ? options.radius : 20;
    this.label = options.label || "m";

    // Carga eléctrica en microcoulombs (µC). 0 = cuerpo neutro
    this.charge = options.charge !== undefined ? options.charge : 0;

    // Condición inicial de velocidad (rapidez en m/s y ángulo en grados medido desde +X, antihorario)
    this.v0Speed = options.v0Speed !== undefined ? options.v0Speed : 0;
    this.v0Angle = options.v0Angle !== undefined ? options.v0Angle : 0;
    this.isProjectile = !!options.isProjectile;
    this.showTrail = !!options.showTrail;

    // Aceleración medida (Δv/Δt real, incluye fuerzas de vínculo) en px/s²
    this.aMeasX = 0;
    this.aMeasY = 0;

    // Estados de interacción
    this.isDragging = false;
    this.dragOffset = new Vector2D();
    this.isHovered = false;
  }

  /** Densidad media del cuerpo modelado como esfera de radio r (kg/m³) */
  getDensity(ppm = 100) {
    const rM = this.radius / ppm;
    const vol = (4 / 3) * Math.PI * rM * rM * rM;
    return vol > 0 ? this.mass / vol : 0;
  }

  /** Fija (o libera) la masa en el espacio: queda inmóvil como un soporte, pero conserva masa y carga */
  setPinned(on) {
    this.pinned = !!on;
    this.isStatic = this.pinned;
    this.velocity.set(0, 0);
    if (this.acceleration) this.acceleration.set(0, 0);
    this.aMeasValid = false;
  }

  setMass(m, isPaused = false) {
    const val = Math.max(0.001, m);
    if (isPaused) {
      this.mass = this.targetMass = val;
      this.invMass = 1 / this.mass;
    } else {
      this.targetMass = val;
    }
  }

  applyForce(f) {
    if (this.isDragging) return;
    this.force.add(f);
  }

  /**
   * Fase 1 de Velocity Verlet: Kick medio de velocidad y drift de posición
   * v(t + 1/2 dt) = v(t) + 1/2 a(t) * dt
   * x(t + dt) = x(t) + v(t + 1/2 dt) * dt
   */
  integratePhase1(dt) {
    if (this.isDragging) return;

    // Transición suave de masa en caliente (evita choques impulsivos al mover sliders)
    if (this.targetMass !== undefined && this.mass !== this.targetMass) {
      const factor = 1 - Math.exp(-12.0 * dt);
      this.mass += (this.targetMass - this.mass) * factor;
      if (Math.abs(this.mass - this.targetMass) < 0.005) {
        this.mass = this.targetMass;
      }
      this.invMass = 1 / Math.max(0.0001, this.mass);
    }

    this.velocity.add(Vector2D.mult(this.acceleration, 0.5 * dt));
    this.prevPosition.copy(this.position);
    this.position.add(Vector2D.mult(this.velocity, dt));
  }

  /**
   * Fase 2 de Velocity Verlet: Kick final de velocidad con aceleración en nueva posición
   * a(t + dt) = F(t + dt) * invMass
   * v(t + dt) = v(t + 1/2 dt) + 1/2 a(t + dt) * dt
   */
  integratePhase2(dt) {
    if (this.isDragging) {
      this.force.set(0, 0);
      return;
    }

    this.acceleration.copy(this.force).mult(this.invMass);
    this.velocity.add(Vector2D.mult(this.acceleration, 0.5 * dt));

    if (this.velocity.clampMag) {
      this.velocity.clampMag(3500);
    }
    this.force.set(0, 0);
  }

  /**
   * Integración numérica simpléctica completa (para compatibilidad de llamada única)
   */
  integrate(dt) {
    this.integratePhase1(dt);
    this.integratePhase2(dt);
  }

  containsPoint(point) {
    // Tolerancia generosa (+10px) para facilitar la captura con ratón o pantalla táctil
    return this.position.dist(point) <= (this.radius + 10);
  }
}

/**
 * Soporte: Soporte rígido fijo al espacio con rayado diagonal (masa infinita, posición estática)
 */
class Anchor {
  constructor(options = {}) {
    this.id = options.id || generateId("anchor");
    this.type = "anchor";

    this.position = options.position ? options.position.clone() : new Vector2D();
    this.prevPosition = this.position.clone();
    this.velocity = new Vector2D();
    this.acceleration = new Vector2D();
    this.force = new Vector2D();

    this.mass = Infinity;
    this.invMass = 0;
    this.isStatic = true;

    this.radius = options.radius !== undefined ? options.radius : 5;
    this.label = options.label || "Soporte";

    // Inclinación o ángulo del soporte rayado (hatching) en radianes (por defecto hacia arriba: -PI/2)
    this.hatchAngle = options.hatchAngle !== undefined ? options.hatchAngle : -Math.PI / 2;
    this.hatchWidth = options.hatchWidth !== undefined ? options.hatchWidth : 44;

    this.isDragging = false;
    this.isHovered = false;
  }

  applyForce() {
    // Los soportes fijos no responden a fuerzas externas
  }

  integrate() {
    // Posición invariable
    this.velocity.set(0, 0);
    this.force.set(0, 0);
  }

  containsPoint(point) {
    // 1. Cerca del pivote articular (tolerancia de 16px)
    if (this.position.dist(point) <= 16) return true;

    // 2. Cerca de la placa base de soporte y la armadura triangular
    const angle = this.hatchAngle !== undefined ? this.hatchAngle : -Math.PI / 2;
    const barAngle = angle + Math.PI / 2;
    const norm = new Vector2D(Math.cos(angle), Math.sin(angle));
    const dir = new Vector2D(Math.cos(barAngle), Math.sin(barAngle));
    const baseCenter = Vector2D.add(this.position, Vector2D.mult(norm, 14));
    const halfW = (this.hatchWidth || 44) / 2;
    const pA = Vector2D.sub(baseCenter, Vector2D.mult(dir, halfW));
    const pB = Vector2D.add(baseCenter, Vector2D.mult(dir, halfW));

    return distPointToSegment(point, pA, pB) <= 12;
  }

  getRotationHandlePos(distance = 38) {
    const angle = this.hatchAngle !== undefined ? this.hatchAngle : -Math.PI / 2;
    return new Vector2D(
      this.position.x + Math.cos(angle) * distance,
      this.position.y + Math.sin(angle) * distance
    );
  }

  containsRotationHandle(point, tolerance = 14) {
    const hPos = this.getRotationHandlePos(38);
    return point.dist(hPos) <= tolerance;
  }
}

/**
 * Riel con Plataforma Deslizante (Linear Rail & Carriage / Slider):
 * Riel lineal con parámetros propios (longitud, inclinación/ángulo, fricción, restitución)
 * a lo largo del cual se desplaza dinámicamente una pequeña plataforma / carro móvil con masa M.
 */
class Slider {
  constructor(options = {}) {
    this.id = options.id || generateId("slider");
    this.type = "slider";

    // Posición del centro geométrico del riel
    const initPos = options.position ? options.position.clone() : new Vector2D(500, 200);
    this.railCenter = options.railCenter ? options.railCenter.clone() : initPos.clone();

    // Parámetros propios del riel
    this.railLength = options.railLength !== undefined ? options.railLength : 400; // Longitud nominal (px)
    this.railAngle = options.railAngle !== undefined ? options.railAngle : 0;       // Inclinación en radianes (0 = horizontal)
    this.railFriction = options.railFriction !== undefined ? options.railFriction : 0; // Coeficiente de rozamiento dinámico
    this.restitution = options.restitution !== undefined ? options.restitution : 0.75; // Coeficiente de rebote en topes

    // Dimensiones de la pequeña plataforma / carro móvil
    this.width = options.width || 46;
    this.height = options.height || 16;
    this.radius = 16;
    this.label = options.label || "Riel con Carro";

    // Masa inercial de la plataforma
    this.mass = options.mass !== undefined ? options.mass : 5.0;
    this.targetMass = this.mass;
    this.invMass = 1 / Math.max(0.0001, this.mass);
    this.isStatic = false;

    this.targetRailLength = this.railLength;
    this.targetRailAngle = this.railAngle;

    // Coordenada s de la plataforma a lo largo del riel: s ∈ [-sMax, sMax]
    this.sMax = Math.max(10, (this.railLength - this.width) / 2);
    this.s = options.s !== undefined ? options.s : 0;
    this.sVel = options.sVel !== undefined ? options.sVel : 0;

    // Posición y velocidad en coordenadas del mundo de la plataforma
    this.position = new Vector2D();
    this.prevPosition = new Vector2D();
    this.velocity = new Vector2D();
    this.acceleration = new Vector2D();
    this.force = new Vector2D();

    this.updatePositionFromS();
    this.prevPosition.copy(this.position);

    // Compatibilidad retroactiva
    this.railY = this.railCenter.y;

    // Estados de interacción
    this.isDragging = false;
    this.dragTarget = "carriage"; // "carriage" | "rail"
    this.dragOffset = new Vector2D();
    this.isHovered = false;
  }

  get carriageLength() {
    return this.width || 46;
  }

  getDir() {
    return new Vector2D(Math.cos(this.railAngle), Math.sin(this.railAngle));
  }

  getNormal() {
    return new Vector2D(-Math.sin(this.railAngle), Math.cos(this.railAngle));
  }

  getRailEndpoints() {
    const dir = this.getDir();
    const halfL = this.railLength / 2;
    return {
      p1: Vector2D.sub(this.railCenter, Vector2D.mult(dir, halfL)),
      p2: Vector2D.add(this.railCenter, Vector2D.mult(dir, halfL))
    };
  }

  setRailLength(len, isPaused = false) {
    const val = Math.max(120, Math.min(1200, len));
    if (isPaused) {
      this.railLength = this.targetRailLength = val;
      this.sMax = Math.max(10, (this.railLength - this.carriageLength) / 2);
      this.s = Math.max(-this.sMax, Math.min(this.sMax, this.s));
      this.updatePositionFromS();
    } else {
      this.targetRailLength = val;
    }
  }

  setRailAngle(angle, isPaused = false) {
    if (isPaused) {
      this.railAngle = this.targetRailAngle = angle;
      this.updatePositionFromS();
    } else {
      this.targetRailAngle = angle;
    }
  }

  setMass(m, isPaused = false) {
    const val = Math.max(0.1, m);
    if (isPaused) {
      this.mass = this.targetMass = val;
      this.invMass = 1 / this.mass;
    } else {
      this.targetMass = val;
    }
  }

  updatePositionFromS() {
    if (isNaN(this.s)) this.s = 0;
    const maxS = this.sMax !== undefined ? this.sMax : Math.max(10, (this.railLength - this.carriageLength) / 2);
    this.s = Math.max(-maxS, Math.min(maxS, this.s));
    const dir = this.getDir();
    this.position.x = this.railCenter.x + dir.x * this.s;
    this.position.y = this.railCenter.y + dir.y * this.s;
    this.velocity.x = dir.x * (this.sVel || 0);
    this.velocity.y = dir.y * (this.sVel || 0);
    this.railY = this.railCenter.y;
  }

  projectOnRail() {
    const dir = this.getDir();
    const relX = this.position.x - this.railCenter.x;
    const relY = this.position.y - this.railCenter.y;
    const maxS = this.sMax !== undefined ? this.sMax : Math.max(10, (this.railLength - this.carriageLength) / 2);
    const rawS = relX * dir.x + relY * dir.y;
    this.s = isNaN(rawS) ? 0 : Math.max(-maxS, Math.min(maxS, rawS));
    this.updatePositionFromS();
  }

  projectVelocityOnRail() {
    const dir = this.getDir();
    this.sVel = this.velocity.dot(dir);
    this.velocity.x = dir.x * this.sVel;
    this.velocity.y = dir.y * this.sVel;
  }

  applyForce(f) {
    if (this.isDragging) return;
    this.force.add(f);
  }

  /**
   * Fase 1 de Velocity Verlet: Kick medio de velocidad tangencial y drift de posición s
   */
  integratePhase1(dt) {
    // Transiciones continuas de parámetros en caliente
    if (this.targetRailAngle !== undefined && this.railAngle !== this.targetRailAngle) {
      let diff = this.targetRailAngle - this.railAngle;
      diff = Math.atan2(Math.sin(diff), Math.cos(diff));
      if (Math.abs(diff) < 0.001) {
        this.railAngle = this.targetRailAngle;
      } else {
        const factor = 1 - Math.exp(-12.0 * dt);
        this.railAngle += diff * factor;
      }
      this.updatePositionFromS();
    }

    if (this.targetRailLength !== undefined && this.railLength !== this.targetRailLength) {
      const factor = 1 - Math.exp(-12.0 * dt);
      this.railLength += (this.targetRailLength - this.railLength) * factor;
      if (Math.abs(this.railLength - this.targetRailLength) < 0.5) {
        this.railLength = this.targetRailLength;
      }
      this.sMax = Math.max(10, (this.railLength - this.carriageLength) / 2);
      this.s = Math.max(-this.sMax, Math.min(this.sMax, this.s));
      this.updatePositionFromS();
    }

    if (this.targetMass !== undefined && this.mass !== this.targetMass) {
      const factor = 1 - Math.exp(-12.0 * dt);
      this.mass += (this.targetMass - this.mass) * factor;
      if (Math.abs(this.mass - this.targetMass) < 0.005) {
        this.mass = this.targetMass;
      }
      this.invMass = 1 / Math.max(0.0001, this.mass);
    }

    if (this.isDragging) {
      this.force.set(0, 0);
      this.sVel = 0;
      this.velocity.set(0, 0);
      this.updatePositionFromS();
      return;
    }

    // Kick medio de velocidad: v_s(t + 1/2 dt) = v_s(t) + 1/2 a * dt
    this.sVel = (this.sVel || 0) + 0.5 * (this.accel || 0) * dt;

    // Drift de posición a lo largo del riel: s(t + dt) = s(t) + v_s(t + 1/2 dt) * dt
    this.s = (this.s || 0) + this.sVel * dt;
    this.prevPosition.copy(this.position);
    this.updatePositionFromS();
  }

  /**
   * Evaluación de aceleración tangencial a lo largo del riel
   */
  computeForces(gravity, defaultDamping = 0) {
    if (this.isDragging) {
      this.accel = 0;
      this.acceleration.set(0, 0);
      return;
    }

    const dir = this.getDir();
    const fParallel = this.force.dot(dir);
    const fgParallel = this.mass * gravity.dot(dir);
    let netF = fParallel + fgParallel;

    // Rozamiento de Coulomb: estático (|F| <= μ·N mantiene el reposo) y cinético (f = μ·N opuesto a v)
    this._kineticFric = false;
    this._dissPower = 0;
    this._isStuck = false;
    if (this.railFriction > 0) {
      const normal = this.getNormal();
      const fn = Math.abs(this.mass * gravity.dot(normal) + this.force.dot(normal));
      const fMax = this.railFriction * fn;
      const restThreshold = 0.5; // px/s (5 mm/s a 100 px/m)
      if (Math.abs(this.sVel) < restThreshold) {
        if (Math.abs(netF) <= fMax) {
          // Reposo estático: la fricción equilibra exactamente la fuerza tangencial
          this._isStuck = true;
          netF = 0;
        } else {
          netF -= fMax * Math.sign(netF);
        }
      } else {
        this._kineticFric = true;
        this._fricSign = Math.sign(this.sVel);
        netF -= fMax * this._fricSign;
        this._dissPower += fMax * Math.abs(this.sVel);
      }
    }

    if (defaultDamping > 0) {
      netF -= defaultDamping * this.sVel;
      this._dissPower += defaultDamping * this.sVel * this.sVel;
    }

    this.accel = netF * this.invMass;
    this.acceleration.copy(dir).mult(this.accel);
  }

  /**
   * Fase 2 de Velocity Verlet: Kick final de velocidad tangencial y topes mecánicos
   */
  integratePhase2(dt) {
    if (this.isDragging) {
      this.force.set(0, 0);
      return;
    }

    // Kick 2: v_s(t + dt) = v_s(t + 1/2 dt) + 1/2 a(t + dt) * dt
    const vBeforeKick = this.sVel || 0;
    this.sVel = vBeforeKick + 0.5 * (this.accel || 0) * dt;

    // La fricción cinética solo puede frenar el movimiento: nunca invertir su sentido
    if (this._kineticFric && Math.sign(this.sVel) !== this._fricSign) {
      this.sVel = 0;
    }
    if (this._isStuck) {
      this.sVel = 0;
    }

    // Rebote contra los topes mecánicos en los extremos del riel (coeficiente de restitución e)
    const maxS = this.sMax !== undefined ? this.sMax : Math.max(10, (this.railLength - this.carriageLength) / 2);
    const e = this.restitution !== undefined ? this.restitution : 0.75;
    this._impactLoss = 0;
    if (this.s >= maxS) {
      this.s = maxS;
      if (this.sVel > 0) {
        const vIn = this.sVel;
        this.sVel = -vIn * e;
        if (Math.abs(this.sVel) < 0.05) this.sVel = 0;
        this._impactLoss = 0.5 * this.mass * (vIn * vIn - this.sVel * this.sVel);
      }
    } else if (this.s <= -maxS) {
      this.s = -maxS;
      if (this.sVel < 0) {
        const vIn = this.sVel;
        this.sVel = -vIn * e;
        if (Math.abs(this.sVel) < 0.05) this.sVel = 0;
        this._impactLoss = 0.5 * this.mass * (vIn * vIn - this.sVel * this.sVel);
      }
    }

    this.updatePositionFromS();
    if (this.velocity && this.velocity.clampMag) {
      this.velocity.clampMag(3500);
    }
    this.force.set(0, 0);
  }

  /**
   * Integración numérica a lo largo del riel considerando fuerzas transmitidas,
   * componente gravitatoria a lo largo de la inclinación del riel, rozamiento y topes elásticos
   */
  integrate(dt, gravity = new Vector2D(0, 981)) {
    this.integratePhase1(dt);
    this.computeForces(gravity, 0);
    this.integratePhase2(dt);
  }

  containsPoint(point) {
    // 1. Verificar si el punto está sobre la plataforma o su perno de conexión
    if (this.position.dist(point) <= 18) return true;
    const halfW = this.width / 2 + 8;
    const halfH = this.height / 2 + 8;
    const dir = this.getDir();
    const normal = this.getNormal();
    const dx = point.x - this.position.x;
    const dy = point.y - this.position.y;
    if (Math.abs(dx * dir.x + dy * dir.y) <= halfW && Math.abs(dx * normal.x + dy * normal.y) <= halfH) {
      return true;
    }

    // 2. Verificar si está cerca de la barra del riel
    const ends = this.getRailEndpoints();
    return distPointToSegment(point, ends.p1, ends.p2) <= 14;
  }

  containsCarriage(point) {
    if (this.position.dist(point) <= 18) return true;
    const halfW = this.width / 2 + 8;
    const halfH = this.height / 2 + 8;
    const dir = this.getDir();
    const normal = this.getNormal();
    const dx = point.x - this.position.x;
    const dy = point.y - this.position.y;
    return Math.abs(dx * dir.x + dy * dir.y) <= halfW && Math.abs(dx * normal.x + dy * normal.y) <= halfH;
  }
}

const Rail = Slider;
const RailSlider = Slider;
const Riel = Slider;

/**
 * Riel Motorizado (Motorized Rail Slider / Linear Actuator):
 * Variante activa que acciona mecánicamente la plataforma mediante un motor eléctrico,
 * desplazándola de extremo a extremo en vaivén continuo armónico con velocidad ajustable
 * sin colisionar con los topes de carrera.
 */
class MotorizedSlider extends Slider {
  constructor(options = {}) {
    super({
      ...options,
      label: options.label || "Riel Motorizado",
      mass: options.mass !== undefined ? options.mass : 8.0
    });
    this.isMotorized = true;
    this.sliderType = "motorized";
    this.motorSpeed = options.motorSpeed !== undefined ? options.motorSpeed : 1.5; // m/s
    this.targetMotorSpeed = this.motorSpeed;
    this.motorAmplitude = options.motorAmplitude !== undefined ? options.motorAmplitude : 0.90; // 90% carrera
    this.targetMotorAmplitude = this.motorAmplitude;
    this.motorEnabled = options.motorEnabled !== undefined ? options.motorEnabled : true;
    this.motorPhase = options.motorPhase !== undefined ? options.motorPhase : 0; // rad
    this.motorProfile = options.motorProfile || "harmonic";
  }

  setMotorSpeed(v, isPaused = false) {
    const val = Math.max(0.05, Math.min(8.0, v));
    if (isPaused) {
      this.motorSpeed = this.targetMotorSpeed = val;
    } else {
      this.targetMotorSpeed = val;
    }
  }

  setMotorAmplitude(ratio, isPaused = false) {
    const val = Math.max(0.3, Math.min(0.95, ratio));
    if (isPaused) {
      this.motorAmplitude = this.targetMotorAmplitude = val;
    } else {
      this.targetMotorAmplitude = val;
    }
  }

  setMotorEnabled(enabled) {
    this.motorEnabled = !!enabled;
    if (!this.motorEnabled) {
      this.sVel = 0;
      this.velocity.set(0, 0);
    }
  }

  integrate(dt, gravity = new Vector2D(0, 981), ppm = 100) {
    // Transiciones continuas de ángulo y longitud del riel
    if (this.targetRailAngle !== undefined && this.railAngle !== this.targetRailAngle) {
      let diff = this.targetRailAngle - this.railAngle;
      diff = Math.atan2(Math.sin(diff), Math.cos(diff));
      if (Math.abs(diff) < 0.001) {
        this.railAngle = this.targetRailAngle;
      } else {
        const factor = 1 - Math.exp(-12.0 * dt);
        this.railAngle += diff * factor;
      }
      this.updatePositionFromS();
    }

    if (this.targetRailLength !== undefined && this.railLength !== this.targetRailLength) {
      const factor = 1 - Math.exp(-12.0 * dt);
      this.railLength += (this.targetRailLength - this.railLength) * factor;
      if (Math.abs(this.railLength - this.targetRailLength) < 0.5) {
        this.railLength = this.targetRailLength;
      }
      this.sMax = Math.max(10, (this.railLength - this.carriageLength) / 2);
    }

    // Transición suave de velocidad y amplitud del actuador lineal
    if (this.targetMotorSpeed !== undefined && this.motorSpeed !== this.targetMotorSpeed) {
      const factor = 1 - Math.exp(-12.0 * dt);
      this.motorSpeed += (this.targetMotorSpeed - this.motorSpeed) * factor;
      if (Math.abs(this.motorSpeed - this.targetMotorSpeed) < 0.005) {
        this.motorSpeed = this.targetMotorSpeed;
      }
    }

    if (this.targetMotorAmplitude !== undefined && this.motorAmplitude !== this.targetMotorAmplitude) {
      const factor = 1 - Math.exp(-12.0 * dt);
      this.motorAmplitude += (this.targetMotorAmplitude - this.motorAmplitude) * factor;
      if (Math.abs(this.motorAmplitude - this.targetMotorAmplitude) < 0.002) {
        this.motorAmplitude = this.targetMotorAmplitude;
      }
    }

    if (this.isDragging) {
      this.force.set(0, 0);
      this.sVel = 0;
      this.velocity.set(0, 0);
      this.updatePositionFromS();
      const maxA = this.sMax * Math.max(0.3, Math.min(0.95, this.motorAmplitude));
      if (maxA > 1) {
        const clampedS = Math.max(-maxA, Math.min(maxA, this.s));
        this.motorPhase = Math.asin(clampedS / maxA);
      }
      return;
    }

    if (!this.motorEnabled) {
      this.sVel = 0;
      this.velocity.set(0, 0);
      this.updatePositionFromS();
      this.force.set(0, 0);
      return;
    }

    // Amplitud de carrera sin chocar contra el límite (extremo a extremo seguro)
    const maxA = this.sMax * Math.max(0.3, Math.min(0.95, this.motorAmplitude));
    const vPeak = this.motorSpeed * ppm;
    const omega = maxA > 1 ? (vPeak / maxA) : 1;

    this.motorPhase += omega * dt;
    if (this.motorPhase > 2 * Math.PI) {
      this.motorPhase -= 2 * Math.PI;
    } else if (this.motorPhase < 0) {
      this.motorPhase += 2 * Math.PI;
    }

    this.s = maxA * Math.sin(this.motorPhase);
    this.sVel = maxA * omega * Math.cos(this.motorPhase);

    this.updatePositionFromS();
    if (this.velocity && this.velocity.clampMag) {
      this.velocity.clampMag(3500);
    }
    this.force.set(0, 0);
  }

  integratePhase1(dt, gravity = new Vector2D(0, 981), ppm = 100) {
    if (this.motorEnabled) {
      this.integrate(dt, gravity, ppm);
    } else {
      super.integratePhase1(dt);
    }
  }

  computeForces(gravity, defaultDamping = 0) {
    if (!this.motorEnabled) {
      super.computeForces(gravity, defaultDamping);
    }
  }

  integratePhase2(dt) {
    if (!this.motorEnabled) {
      super.integratePhase2(dt);
    }
  }
}

const MotorizedRail = MotorizedSlider;
const RielMotorizado = MotorizedSlider;

// Alias exportados para máxima claridad semántica
const Soporte = Anchor;
const Muelle = Anchor; // Alias para compatibilidad retroactiva

/**
 * Resorte: Conector elástico bajo la Ley de Hooke y amortiguamiento lineal
 */
class Spring {
  constructor(nodeA, nodeB, options = {}) {
    this.id = options.id || generateId("spring");
    this.type = "spring";

    this.nodeA = nodeA;
    this.nodeB = nodeB;

    // Longitud en reposo (L0). Por defecto es la distancia de colocación
    this.restLength = options.restLength !== undefined ? options.restLength : nodeA.position.dist(nodeB.position);
    this.targetRestLength = this.restLength;
    this.stiffness = options.stiffness !== undefined ? options.stiffness : 35; // k (N/m)
    this.targetStiffness = this.stiffness;
    this.damping = options.damping !== undefined ? options.damping : 0;        // c (N·s/m), 0 por defecto para MAS conservativo

    // Restricciones de eje propias del resorte para oscilaciones guiadas y acopladas 1D
    this.lockX = !!options.lockX;
    this.lockY = !!options.lockY;
    this.lockedXVal = options.lockedXVal !== undefined ? options.lockedXVal : null;
    this.lockedYVal = options.lockedYVal !== undefined ? options.lockedYVal : null;

    // Parámetros de renderizado en zigzag
    this.coils = options.coils || 12;
    this.amplitude = options.amplitude || 12;
    this.leadLength = options.leadLength || 14;

    this.currentLength = nodeA.position.dist(nodeB.position);
    this.currentForce = 0;
    this.isHovered = false;
  }

  setStiffness(k, isPaused = false) {
    const val = Math.max(1, k);
    if (isPaused) {
      this.stiffness = this.targetStiffness = val;
    } else {
      this.targetStiffness = val;
    }
  }

  setRestLength(L, isPaused = false) {
    const val = Math.max(10, L);
    if (isPaused) {
      this.restLength = this.targetRestLength = val;
    } else {
      this.targetRestLength = val;
    }
  }

  setLockX(locked) {
    this.lockX = !!locked;
    if (this.lockX) {
      // Tomar como referencia X el nodo anclado si existe, o el nodo A
      this.lockedXVal = this.nodeA.isStatic ? this.nodeA.position.x : (this.nodeB.isStatic ? this.nodeB.position.x : this.nodeA.position.x);
      if (!this.nodeA.isStatic) {
        this.nodeA.position.x = this.lockedXVal;
        this.nodeA.velocity.x = 0;
        this.nodeA.force.x = 0;
      }
      if (!this.nodeB.isStatic) {
        this.nodeB.position.x = this.lockedXVal;
        this.nodeB.velocity.x = 0;
        this.nodeB.force.x = 0;
      }
    } else {
      this.lockedXVal = null;
    }
  }

  setLockY(locked) {
    this.lockY = !!locked;
    if (this.lockY) {
      // Tomar como referencia Y el nodo anclado si existe, o el nodo A
      this.lockedYVal = this.nodeA.isStatic ? this.nodeA.position.y : (this.nodeB.isStatic ? this.nodeB.position.y : this.nodeA.position.y);
      if (!this.nodeA.isStatic) {
        this.nodeA.position.y = this.lockedYVal;
        this.nodeA.velocity.y = 0;
        this.nodeA.force.y = 0;
      }
      if (!this.nodeB.isStatic) {
        this.nodeB.position.y = this.lockedYVal;
        this.nodeB.velocity.y = 0;
        this.nodeB.force.y = 0;
      }
    } else {
      this.lockedYVal = null;
    }
  }

  update(dt, ppm = 100) {
    // Transición suave de parámetros en caliente
    if (this.targetRestLength !== undefined && this.restLength !== this.targetRestLength) {
      const factor = 1 - Math.exp(-12.0 * dt);
      this.restLength += (this.targetRestLength - this.restLength) * factor;
      if (Math.abs(this.restLength - this.targetRestLength) < 0.1) {
        this.restLength = this.targetRestLength;
      }
    }
    if (this.targetStiffness !== undefined && this.stiffness !== this.targetStiffness) {
      const factor = 1 - Math.exp(-12.0 * dt);
      this.stiffness += (this.targetStiffness - this.stiffness) * factor;
      if (Math.abs(this.stiffness - this.targetStiffness) < 0.1) {
        this.stiffness = this.targetStiffness;
      }
    }

    // 1. Resorte con eje Y bloqueado (oscilación puramente horizontal en X, gravedad equilibrada por el riel)
    if (this.lockY) {
      const dxPx = this.nodeB.position.x - this.nodeA.position.x;
      const distPx = Math.abs(dxPx);
      this.currentLength = distPx;
      if (distPx < 0.0001) return;

      const sign = dxPx >= 0 ? 1 : -1;
      const elongationM = (distPx - this.restLength) / ppm;
      const fHookeN = -this.stiffness * elongationM;

      const relVxM = (this.nodeB.velocity.x - this.nodeA.velocity.x) / ppm;
      const fDampN = -this.damping * relVxM * sign;

      const totalFN = fHookeN + fDampN;
      this.currentForce = totalFN;

      const fSimX = totalFN * ppm * sign;
      this.nodeB.applyForce(new Vector2D(fSimX, 0));
      this.nodeA.applyForce(new Vector2D(-fSimX, 0));
      return;
    }

    // 2. Resorte con eje X bloqueado (oscilación puramente vertical en Y)
    if (this.lockX) {
      const dyPx = this.nodeB.position.y - this.nodeA.position.y;
      const distPx = Math.abs(dyPx);
      this.currentLength = distPx;
      if (distPx < 0.0001) return;

      const sign = dyPx >= 0 ? 1 : -1;
      const elongationM = (distPx - this.restLength) / ppm;
      const fHookeN = -this.stiffness * elongationM;

      const relVyM = (this.nodeB.velocity.y - this.nodeA.velocity.y) / ppm;
      const fDampN = -this.damping * relVyM * sign;

      const totalFN = fHookeN + fDampN;
      this.currentForce = totalFN;

      const fSimY = totalFN * ppm * sign;
      this.nodeB.applyForce(new Vector2D(0, fSimY));
      this.nodeA.applyForce(new Vector2D(0, -fSimY));
      return;
    }

    // 3. Resorte 2D estándar
    const delta = Vector2D.sub(this.nodeB.position, this.nodeA.position);
    const dist = delta.mag();
    this.currentLength = dist;

    if (dist < 0.0001) return;

    const normal = Vector2D.mult(delta, 1 / dist);
    const elongationMeters = (dist - this.restLength) / ppm;
    const fHookeNewtons = -this.stiffness * elongationMeters;

    const relVelPx = Vector2D.sub(this.nodeB.velocity, this.nodeA.velocity);
    const relVelMeters = relVelPx.dot(normal) / ppm;
    const fDampingNewtons = -this.damping * relVelMeters;

    const totalFNewtons = fHookeNewtons + fDampingNewtons;
    this.currentForce = totalFNewtons;

    const forceSim = totalFNewtons * ppm;
    this.nodeB.applyForce(Vector2D.mult(normal, forceSim));
    this.nodeA.applyForce(Vector2D.mult(normal, -forceSim));
  }

  isPointNear(point, tolerance = 12) {
    return distPointToSegment(point, this.nodeA.position, this.nodeB.position) <= tolerance;
  }
}

function solvePositionConstraintPair(nodeA, nodeB, targetLength, isRope = false) {
  const pA = nodeA.position;
  const pB = nodeB.position;

  const delta = Vector2D.sub(pB, pA);
  const currentDist = delta.mag();
  if (currentDist < 0.0001) {
    return { isTaut: false };
  }

  const diff = currentDist - targetLength;
  if (isRope) {
    if (diff <= 0) {
      return { isTaut: false };
    }
  }

  const normal = Vector2D.mult(delta, 1 / currentDist);

  const aStatic = nodeA.isStatic;
  const bStatic = nodeB.isStatic;
  if (aStatic && bStatic) return { isTaut: true };

  const aIsSlider = nodeA.type === "slider";
  const bIsSlider = nodeB.type === "slider";

  const aDrag = nodeA.isDragging;
  const bDrag = nodeB.isDragging;

  // 1. Si el nodo A es soporte fijo (Anchor)
  if (aStatic) {
    if (bIsSlider) {
      const reqB = Vector2D.mult(normal, -diff);
      const dirB = nodeB.getDir();
      const ds = reqB.dot(dirB);
      const oldS = nodeB.s;
      const maxS = nodeB.sMax;
      nodeB.s = Math.max(-maxS, Math.min(maxS, oldS + ds));
      nodeB.updatePositionFromS();
    } else {
      nodeB.position.sub(Vector2D.mult(normal, diff));
    }
    return { isTaut: true };
  }

  // 2. Si el nodo B es soporte fijo (Anchor)
  if (bStatic) {
    if (aIsSlider) {
      const reqA = Vector2D.mult(normal, diff);
      const dirA = nodeA.getDir();
      const ds = reqA.dot(dirA);
      const oldS = nodeA.s;
      const maxS = nodeA.sMax;
      nodeA.s = Math.max(-maxS, Math.min(maxS, oldS + ds));
      nodeA.updatePositionFromS();
    } else {
      nodeA.position.add(Vector2D.mult(normal, diff));
    }
    return { isTaut: true };
  }

  // 2b. Si el nodo A es un Riel Motorizado activo, su motor gobierna la posición cinemática
  if (aIsSlider && nodeA.isMotorized && nodeA.motorEnabled && !aDrag) {
    if (bIsSlider && !bDrag) {
      const reqB = Vector2D.mult(normal, -diff);
      const dirB = nodeB.getDir();
      const ds = reqB.dot(dirB);
      nodeB.s = Math.max(-nodeB.sMax, Math.min(nodeB.sMax, nodeB.s + ds));
      nodeB.updatePositionFromS();
    } else {
      nodeB.position.sub(Vector2D.mult(normal, diff));
    }
    return { isTaut: true };
  }

  // 2c. Si el nodo B es un Riel Motorizado activo
  if (bIsSlider && nodeB.isMotorized && nodeB.motorEnabled && !bDrag) {
    if (aIsSlider && !aDrag) {
      const reqA = Vector2D.mult(normal, diff);
      const dirA = nodeA.getDir();
      const ds = reqA.dot(dirA);
      nodeA.s = Math.max(-nodeA.sMax, Math.min(nodeA.sMax, nodeA.s + ds));
      nodeA.updatePositionFromS();
    } else {
      nodeA.position.add(Vector2D.mult(normal, diff));
    }
    return { isTaut: true };
  }

  // 3. Si ambos son Sliders pasivos
  if (aIsSlider && bIsSlider) {
    if (!aDrag) {
      const reqA = Vector2D.mult(normal, diff * 0.5);
      const dirA = nodeA.getDir();
      const dsA = reqA.dot(dirA);
      nodeA.s = Math.max(-nodeA.sMax, Math.min(nodeA.sMax, nodeA.s + dsA));
      nodeA.updatePositionFromS();
    }
    if (!bDrag) {
      const reqB = Vector2D.mult(normal, -diff * 0.5);
      const dirB = nodeB.getDir();
      const dsB = reqB.dot(dirB);
      nodeB.s = Math.max(-nodeB.sMax, Math.min(nodeB.sMax, nodeB.s + dsB));
      nodeB.updatePositionFromS();
    }
    return { isTaut: true };
  }

  // 4. Si el nodo A es Slider y el nodo B es masa libre
  if (aIsSlider && !bIsSlider) {
    if (aDrag) {
      // El usuario arrastra el carro: el carro se queda en su posición del riel y la masa se ajusta
      nodeB.position.sub(Vector2D.mult(normal, diff));
      return { isTaut: true };
    }

    let fA = 1.0;
    if (!bDrag) {
      const wA = nodeA.invMass;
      const wB = nodeB.invMass;
      const wSum = wA + wB;
      fA = wSum > 0 ? (wA / wSum) : 0.5;
    }

    const reqDispA = Vector2D.mult(normal, diff * fA);
    const dirA = nodeA.getDir();
    const ds = reqDispA.dot(dirA);
    const oldS = nodeA.s;
    const maxS = nodeA.sMax;
    const newS = Math.max(-maxS, Math.min(maxS, oldS + ds));
    nodeA.s = newS;
    nodeA.updatePositionFromS();

    const actualDeltaA = Vector2D.mult(dirA, newS - oldS);
    const deltaB = Vector2D.sub(actualDeltaA, Vector2D.mult(normal, diff));
    nodeB.position.add(deltaB);
    return { isTaut: true };
  }

  // 5. Si el nodo B es Slider y el nodo A es masa libre
  if (bIsSlider && !aIsSlider) {
    if (bDrag) {
      nodeA.position.add(Vector2D.mult(normal, diff));
      return { isTaut: true };
    }

    let fB = 1.0;
    if (!aDrag) {
      const wA = nodeA.invMass;
      const wB = nodeB.invMass;
      const wSum = wA + wB;
      fB = wSum > 0 ? (wB / wSum) : 0.5;
    }

    const reqDispB = Vector2D.mult(normal, -diff * fB);
    const dirB = nodeB.getDir();
    const ds = reqDispB.dot(dirB);
    const oldS = nodeB.s;
    const maxS = nodeB.sMax;
    const newS = Math.max(-maxS, Math.min(maxS, oldS + ds));
    nodeB.s = newS;
    nodeB.updatePositionFromS();

    const actualDeltaB = Vector2D.mult(dirB, newS - oldS);
    const deltaA = Vector2D.add(actualDeltaB, Vector2D.mult(normal, diff));
    nodeA.position.add(deltaA);
    return { isTaut: true };
  }

  // 6. Dos partículas libres estándar
  if (aDrag && !bDrag) {
    nodeB.position.sub(Vector2D.mult(normal, diff));
    return { isTaut: true };
  }
  if (bDrag && !aDrag) {
    nodeA.position.add(Vector2D.mult(normal, diff));
    return { isTaut: true };
  }

  const wA = nodeA.invMass;
  const wB = nodeB.invMass;
  const wSum = wA + wB;
  if (wSum === 0) return { isTaut: true };

  const corrA = diff * (wA / wSum);
  const corrB = diff * (wB / wSum);
  nodeA.position.add(Vector2D.mult(normal, corrA));
  nodeB.position.sub(Vector2D.mult(normal, corrB));
  return { isTaut: true };
}

/**
 * Varilla rígida inelástica (Rod) que mantiene una distancia fija invariable
 * Implementada mediante resolución de restricción de distancia (Distance Constraint)
 */
class Rod {
  constructor(nodeA, nodeB, options = {}) {
    this.id = options.id || generateId("rod");
    this.type = "rod";

    this.nodeA = nodeA;
    this.nodeB = nodeB;

    // Distancia fija invariable
    this.length = options.length !== undefined ? options.length : nodeA.position.dist(nodeB.position);
    this.targetLength = this.length;
    this.pinRadius = options.pinRadius || 3.5;
    this.isHovered = false;
  }

  /** Vuelve a decidir el sentido de enrollado en cada polea según la posición actual (al editar el montaje) */
  resetWrap() {
    this._wrap = undefined;
  }

  setLength(L, isPaused = false) {
    const val = Math.max(10, L);
    if (isPaused) {
      this.length = this.targetLength = val;
    } else {
      this.targetLength = val;
    }
  }

  update(dt) {
    if (this.targetLength !== undefined && this.length !== this.targetLength) {
      const factor = 1 - Math.exp(-12.0 * dt);
      this.length += (this.targetLength - this.length) * factor;
      if (Math.abs(this.length - this.targetLength) < 0.1) {
        this.length = this.targetLength;
      }
    }
  }

  /**
   * Resuelve la restricción de distancia geométrica (Position Based Dynamics)
   * Garantiza rigidez perfecta tanto en ejecución como al arrastrar en pausa
   */
  solvePositionConstraint() {
    solvePositionConstraintPair(this.nodeA, this.nodeB, this.length, false);
  }

  /**
   * Proyecta velocidades a lo largo del eje de la varilla para eliminar
   * la velocidad radial relativa sin inyectar aceleración tangencial espuria
   */
  solveVelocityConstraint() {
    const delta = Vector2D.sub(this.nodeB.position, this.nodeA.position);
    const currentDist = delta.mag();
    if (currentDist < 0.0001) return;

    const normal = Vector2D.mult(delta, 1 / currentDist);
    const relVel = Vector2D.sub(this.nodeB.velocity, this.nodeA.velocity);
    const normalVel = relVel.dot(normal);

    const aPinned = this.nodeA.isStatic || this.nodeA.isDragging || (this.nodeA.isMotorized && this.nodeA.motorEnabled);
    const bPinned = this.nodeB.isStatic || this.nodeB.isDragging || (this.nodeB.isMotorized && this.nodeB.motorEnabled);

    if (aPinned && !bPinned) {
      this.nodeB.velocity.sub(Vector2D.mult(normal, normalVel));
      if (this.nodeB.type === "slider") {
        if (this.nodeB.projectVelocityOnRail) this.nodeB.projectVelocityOnRail();
        else this.nodeB.velocity.y = 0;
      }
      return;
    }
    if (bPinned && !aPinned) {
      this.nodeA.velocity.add(Vector2D.mult(normal, normalVel));
      if (this.nodeA.type === "slider") {
        if (this.nodeA.projectVelocityOnRail) this.nodeA.projectVelocityOnRail();
        else this.nodeA.velocity.y = 0;
      }
      return;
    }

    const wA = aPinned ? 0 : this.nodeA.invMass;
    const wB = bPinned ? 0 : this.nodeB.invMass;
    const wSum = wA + wB;
    if (wSum === 0) return;

    // Impulso para anular la componente radial de velocidad relativa
    const impulse = normalVel / wSum;
    if (!aPinned) {
      this.nodeA.velocity.add(Vector2D.mult(normal, impulse * wA));
    }
    if (!bPinned) {
      this.nodeB.velocity.sub(Vector2D.mult(normal, impulse * wB));
    }

    if (this.nodeA.type === "slider") {
      if (this.nodeA.projectVelocityOnRail) this.nodeA.projectVelocityOnRail();
      else this.nodeA.velocity.y = 0;
    }
    if (this.nodeB.type === "slider") {
      if (this.nodeB.projectVelocityOnRail) this.nodeB.projectVelocityOnRail();
      else this.nodeB.velocity.y = 0;
    }
  }

  isPointNear(point, tolerance = 12) {
    return distPointToSegment(point, this.nodeA.position, this.nodeB.position) <= tolerance;
  }
}

/**
 * Cuerda ideal flexible inelástica (Rope) para péndulo simple y ligaduras mecánicas
 * - Restricción unilateral: C(r_A, r_B) = ||r_B - r_A|| - L_0 <= 0
 * - Inelástica: no permite elongación superior a L_0 (tensión T > 0)
 * - Flexible: si dist < L_0, la tensión se anula (T = 0) y no resiste compresión ni flexión
 */
class Rope {
  constructor(arg1, arg2, arg3, arg4) {
    let nodes = [];
    let opts = {};

    if (Array.isArray(arg1)) {
      nodes = arg1;
      opts = arg2 || {};
    } else if (arg2 && Array.isArray(arg2)) {
      nodes = [arg1, ...arg2, arg3];
      opts = arg4 || {};
    } else if (arg3 && (arg3.position || arg3.type || typeof arg3.dist === "function")) {
      // Firma de 3 nodos (retrocompatibilidad): nodeA, pulleyNode, nodeB, options
      nodes = [arg1, arg2, arg3];
      opts = arg4 || {};
    } else {
      // Firma clásica de 2 nodos: nodeA, nodeB, options
      nodes = [arg1, arg2];
      opts = arg3 || {};
    }

    this.id = opts.id || generateId("rope");
    this.type = "rope";

    this.nodes = nodes;
    this.nodeA = nodes[0];
    this.nodeB = nodes[nodes.length - 1];
    this.pulleyNodes = nodes.slice(1, -1);
    this.pulleyNode = this.pulleyNodes.length > 0 ? this.pulleyNodes[0] : null;

    const geom = this.getGeometry();
    this.length = opts.length !== undefined ? opts.length : Math.max(10, geom.totalLength);
    this.targetLength = this.length;

    this.isTaut = true;
    this.tension = 0;
    this.isHovered = false;
  }

  setLength(L, isPaused = false) {
    const val = Math.max(10, L);
    if (isPaused) {
      this.length = this.targetLength = val;
    } else {
      this.targetLength = val;
    }
  }

  update(dt) {
    if (this.targetLength !== undefined && this.length !== this.targetLength) {
      const factor = 1 - Math.exp(-12.0 * dt);
      this.length += (this.targetLength - this.length) * factor;
      if (Math.abs(this.length - this.targetLength) < 0.1) {
        this.length = this.targetLength;
      }
    }
  }

  /**
   * Calcula la geometría física tangencial continua para 0, 1 o N poleas
   */
  getGeometry() {
    const pA = this.nodeA.position;
    const pB = this.nodeB.position;
    const k = this.pulleyNodes.length;

    if (k === 0) {
      const delta = Vector2D.sub(pB, pA);
      const dist = delta.mag();
      const u = dist > 0.0001 ? Vector2D.mult(delta, 1 / dist) : new Vector2D(0, 1);
      return {
        k: 0,
        totalLength: dist,
        s0: dist,
        sK: 0,
        uA: Vector2D.mult(u, -1),
        uB: u,
        pulleyData: []
      };
    }

    const pulleyData = [];
    for (let j = 0; j < k; j++) {
      const P = this.pulleyNodes[j];
      const c = P.position;
      const R = Math.max(1.0, P.radius || 22);

      const pPrev = (j === 0) ? pA : this.pulleyNodes[j - 1].position;
      const pNext = (j === k - 1) ? pB : this.pulleyNodes[j + 1].position;

      const vPrev = Vector2D.sub(pPrev, c);
      const vNext = Vector2D.sub(pNext, c);
      const DPrev = vPrev.mag();
      const DNext = vNext.mag();

      // Sentido de enrollado: se decide una vez (al tender la cuerda) y se conserva. Una cuerda no cambia de
      // lado de la polea por sí sola: si las masas se cruzan, los tramos se cruzan (forman una X) en vez de
      // saltar al otro lado, lo que intercambiaría las masas.
      if (!this._wrap) this._wrap = [];
      if (this._wrap[j] === undefined) {
        const cross = vPrev.x * vNext.y - vPrev.y * vNext.x;
        this._wrap[j] = Math.abs(cross) > 1e-6 * Math.max(1, DPrev * DNext) ? cross < 0 : pPrev.x < pNext.x;
      }
      const isClockwise = this._wrap[j];

      const getTan = (v, D, isIncoming) => {
        const theta = Math.atan2(v.y, v.x);
        const alpha = Math.acos(Math.max(-1, Math.min(1, R / Math.max(0.001, D))));
        const sign = isIncoming ? (isClockwise ? 1 : -1) : (isClockwise ? -1 : 1);
        const phi = theta + sign * alpha;
        const tanPoint = new Vector2D(c.x + R * Math.cos(phi), c.y + R * Math.sin(phi));
        const rad = Vector2D.sub(tanPoint, c).normalize();
        const awayDir = isIncoming
          ? (isClockwise ? new Vector2D(rad.y, -rad.x) : new Vector2D(-rad.y, rad.x))
          : (isClockwise ? new Vector2D(-rad.y, rad.x) : new Vector2D(rad.y, -rad.x));
        return { tanPoint, awayDir, phi };
      };

      const tIn = getTan(vPrev, DPrev, true);
      const tOut = getTan(vNext, DNext, false);

      pulleyData.push({
        P,
        c,
        R,
        tIn: tIn.tanPoint,
        awayIn: tIn.awayDir,
        phiIn: tIn.phi,
        tOut: tOut.tanPoint,
        awayOut: tOut.awayDir,
        phiOut: tOut.phi,
        isClockwise
      });
    }

    // Tramo 0: nodo inicial A hasta la primera polea
    const seg0 = Vector2D.sub(pA, pulleyData[0].tIn);
    const s0 = seg0.mag();
    const uA = s0 > 0.5 ? Vector2D.mult(seg0, 1 / s0) : pulleyData[0].awayIn;

    // Tramo K: última polea hasta nodo final B
    const segK = Vector2D.sub(pB, pulleyData[k - 1].tOut);
    const sK = segK.mag();
    const uB = sK > 0.5 ? Vector2D.mult(segK, 1 / sK) : pulleyData[k - 1].awayOut;

    let totalLength = s0 + sK;

    // Tramos intermedios entre poleas consecutivas
    const interSegs = [];
    for (let j = 0; j < k - 1; j++) {
      const seg = Vector2D.sub(pulleyData[j + 1].tIn, pulleyData[j].tOut);
      const s = seg.mag();
      const u = s > 0.5 ? Vector2D.mult(seg, 1 / s) : pulleyData[j].awayOut;
      interSegs.push({ s, u });
      totalLength += s;
    }

    // Gradientes cinemáticos en cada polea
    for (let j = 0; j < k; j++) {
      const uInAway = (j === 0) ? uA : Vector2D.mult(interSegs[j - 1].u, -1);
      const uOutAway = (j === k - 1) ? uB : interSegs[j].u;
      pulleyData[j].grad = Vector2D.add(uInAway, uOutAway).mult(-1);
    }

    // Campos de retrocompatibilidad para 1 sola polea
    const tanA = pulleyData[0].tIn;
    const tanB = pulleyData[k - 1].tOut;
    const d1 = s0;
    const d2 = sK;

    return {
      k,
      pulleyData,
      s0,
      sK,
      uA,
      uB,
      interSegs,
      totalLength,
      tanA,
      tanB,
      d1,
      d2,
      phiA: pulleyData[0].phiIn,
      phiB: pulleyData[k - 1].phiOut,
      isClockwise: pulleyData[0].isClockwise
    };
  }

  /**
   * Resuelve la restricción geométrica de longitud total en la cuerda (PBD)
   * con topes mecánicos en los extremos para evitar penetración
   */
  solvePositionConstraint() {
    const geom = this.getGeometry();
    const { k, s0, sK, uA, uB, pulleyData } = geom;
    let currentLen = geom.totalLength;

    if (k === 0) {
      const res = solvePositionConstraintPair(this.nodeA, this.nodeB, this.length, true);
      this.isTaut = res ? res.isTaut : false;
      return;
    }

    const minD1 = (this.nodeA.type === "body" ? (this.nodeA.radius || 20) : (this.nodeA.type === "slider" ? 6 : 2)) + 1;
    const minD2 = (this.nodeB.type === "body" ? (this.nodeB.radius || 20) : (this.nodeB.type === "slider" ? 6 : 2)) + 1;

    const aStatic = this.nodeA.isStatic || (this.nodeA.isMotorized && this.nodeA.motorEnabled);
    const bStatic = this.nodeB.isStatic || (this.nodeB.isMotorized && this.nodeB.motorEnabled);
    const aDrag = this.nodeA.isDragging;
    const bDrag = this.nodeB.isDragging;

    // Topes de fin de carrera en los extremos de la cuerda
    if (s0 < minD1 && !aStatic) {
      if (this.nodeA.type === "slider") {
        const corrA = Vector2D.mult(uA, minD1 - s0);
        const dirA = this.nodeA.getDir();
        const dsA = corrA.dot(dirA);
        this.nodeA.s = Math.max(-this.nodeA.sMax, Math.min(this.nodeA.sMax, this.nodeA.s + dsA));
        this.nodeA.updatePositionFromS();
      } else {
        this.nodeA.position.add(Vector2D.mult(uA, minD1 - s0));
      }
    }
    if (sK < minD2 && !bStatic) {
      if (this.nodeB.type === "slider") {
        const corrB = Vector2D.mult(uB, minD2 - sK);
        const dirB = this.nodeB.getDir();
        const dsB = corrB.dot(dirB);
        this.nodeB.s = Math.max(-this.nodeB.sMax, Math.min(this.nodeB.sMax, this.nodeB.s + dsB));
        this.nodeB.updatePositionFromS();
      } else {
        this.nodeB.position.add(Vector2D.mult(uB, minD2 - sK));
      }
    }

    const geom1 = (s0 < minD1 || sK < minD2) ? this.getGeometry() : geom;
    const diff = geom1.totalLength - this.length;
    if (diff <= 0.0001) {
      this.isTaut = false;
      return;
    }
    this.isTaut = true;

    let anyPulleyDragging = false;
    for (let j = 0; j < k; j++) {
      if (pulleyData[j].P.isDragging) anyPulleyDragging = true;
    }
    const isDraggingActive = aDrag || bDrag || anyPulleyDragging;

    if (isDraggingActive) {
      // 1. Los nodos libres no arrastrados absorben la elongación hasta topar con sus límites
      const aMovable = !aStatic && !aDrag;
      const bMovable = !bStatic && !bDrag;

      let wA_free = (aMovable && geom1.s0 > minD1 + 0.001) ? this.nodeA.invMass : 0;
      let wB_free = (bMovable && geom1.sK > minD2 + 0.001) ? this.nodeB.invMass : 0;
      let wSum_free = wA_free + wB_free;
      for (let j = 0; j < k; j++) {
        const P = pulleyData[j].P;
        if (!P.isStatic && !P.isDragging) {
          wSum_free += P.invMass * pulleyData[j].grad.magSq();
        }
      }

      if (wSum_free > 0) {
        const lambda = diff / wSum_free;
        if (wA_free > 0) {
          if (this.nodeA.type === "slider") {
            const corrA = Vector2D.mult(geom1.uA, -lambda * wA_free);
            const dirA = this.nodeA.getDir();
            const dsA = corrA.dot(dirA);
            this.nodeA.s = Math.max(-this.nodeA.sMax, Math.min(this.nodeA.sMax, this.nodeA.s + dsA));
            this.nodeA.updatePositionFromS();
          } else {
            const maxMoveA = Math.max(0, geom1.s0 - minD1);
            const reqMoveA = lambda * wA_free;
            const actualMoveA = Math.min(maxMoveA, reqMoveA);
            this.nodeA.position.sub(Vector2D.mult(geom1.uA, actualMoveA));
          }
        }
        if (wB_free > 0) {
          if (this.nodeB.type === "slider") {
            const corrB = Vector2D.mult(geom1.uB, -lambda * wB_free);
            const dirB = this.nodeB.getDir();
            const dsB = corrB.dot(dirB);
            this.nodeB.s = Math.max(-this.nodeB.sMax, Math.min(this.nodeB.sMax, this.nodeB.s + dsB));
            this.nodeB.updatePositionFromS();
          } else {
            const maxMoveB = Math.max(0, geom1.sK - minD2);
            const reqMoveB = lambda * wB_free;
            const actualMoveB = Math.min(maxMoveB, reqMoveB);
            this.nodeB.position.sub(Vector2D.mult(geom1.uB, actualMoveB));
          }
        }
        for (let j = 0; j < k; j++) {
          const P = pulleyData[j].P;
          if (!P.isStatic && !P.isDragging) {
            P.position.add(Vector2D.mult(pulleyData[j].grad, -lambda * P.invMass));
          }
        }
      }

      const geomAfter = this.getGeometry();
      const remDiff = geomAfter.totalLength - this.length;
      if (remDiff <= 0.0001) return;

      // 2. Si aún sobra elongación, restringir directamente el cuerpo arrastrado para que la cuerda no se estire
      if (bDrag && !this.nodeB.isStatic) {
        if (this.nodeB.type === "slider") {
          const dirB = this.nodeB.getDir();
          const uBdotDir = geomAfter.uB.dot(dirB);
          if (Math.abs(uBdotDir) > 0.0001) {
            const dsB = -remDiff / uBdotDir;
            this.nodeB.s = Math.max(-this.nodeB.sMax, Math.min(this.nodeB.sMax, this.nodeB.s + dsB));
            this.nodeB.updatePositionFromS();
          }
        } else {
          this.nodeB.position.sub(Vector2D.mult(geomAfter.uB, remDiff));
        }
        return;
      }

      if (aDrag && !this.nodeA.isStatic) {
        if (this.nodeA.type === "slider") {
          const dirA = this.nodeA.getDir();
          const uAdotDir = geomAfter.uA.dot(dirA);
          if (Math.abs(uAdotDir) > 0.0001) {
            const dsA = -remDiff / uAdotDir;
            this.nodeA.s = Math.max(-this.nodeA.sMax, Math.min(this.nodeA.sMax, this.nodeA.s + dsA));
            this.nodeA.updatePositionFromS();
          }
        } else {
          this.nodeA.position.sub(Vector2D.mult(geomAfter.uA, remDiff));
        }
        return;
      }

      for (let j = 0; j < k; j++) {
        const P = geomAfter.pulleyData[j].P;
        if (P.isDragging && !P.isStatic) {
          const g = geomAfter.pulleyData[j].grad;
          const gMagSq = g.magSq();
          if (gMagSq > 0.0001) {
            P.position.add(Vector2D.mult(g, -remDiff / gMagSq));
          }
          return;
        }
      }
      return;
    }

    // Comportamiento estándar en simulación libre (sin arrastre activo)
    const aPinned = aStatic;
    const bPinned = bStatic;

    let wA = (aPinned || geom1.s0 <= minD1 + 0.001) ? 0 : this.nodeA.invMass;
    let wB = (bPinned || geom1.sK <= minD2 + 0.001) ? 0 : this.nodeB.invMass;

    let wSum = wA + wB;
    for (let j = 0; j < k; j++) {
      const P = pulleyData[j].P;
      const wP = P.isStatic ? 0 : P.invMass * pulleyData[j].grad.magSq();
      wSum += wP;
    }

    if (wSum === 0) return;
    const lambda = diff / wSum;

    if (!aPinned && wA > 0) {
      if (this.nodeA.type === "slider") {
        const corrA = Vector2D.mult(geom1.uA, -lambda * wA);
        const dirA = this.nodeA.getDir();
        const dsA = corrA.dot(dirA);
        this.nodeA.s = Math.max(-this.nodeA.sMax, Math.min(this.nodeA.sMax, this.nodeA.s + dsA));
        this.nodeA.updatePositionFromS();
      } else {
        this.nodeA.position.sub(Vector2D.mult(geom1.uA, lambda * wA));
      }
    }

    if (!bPinned && wB > 0) {
      if (this.nodeB.type === "slider") {
        const corrB = Vector2D.mult(geom1.uB, -lambda * wB);
        const dirB = this.nodeB.getDir();
        const dsB = corrB.dot(dirB);
        this.nodeB.s = Math.max(-this.nodeB.sMax, Math.min(this.nodeB.sMax, this.nodeB.s + dsB));
        this.nodeB.updatePositionFromS();
      } else {
        this.nodeB.position.sub(Vector2D.mult(geom1.uB, lambda * wB));
      }
    }

    for (let j = 0; j < k; j++) {
      const P = pulleyData[j].P;
      if (!P.isStatic) {
        P.position.add(Vector2D.mult(geom1.pulleyData[j].grad, -lambda * P.invMass));
      }
    }
  }

  /**
   * Resuelve la restricción de velocidad en la cuerda continua con 0, 1 o N poleas
   */
  solveVelocityConstraint(subDt = 1 / 960, ppm = 100) {
    const geom = this.getGeometry();
    const { k, s0, sK, uA, uB, pulleyData } = geom;
    const impulseToNewtons = 1 / (Math.max(1e-6, subDt) * ppm);

    if (k === 0) {
      const delta = Vector2D.sub(this.nodeB.position, this.nodeA.position);
      const currentDist = delta.mag();
      // Componente radial de la carga absorbida directamente por la cuerda (péndulo con pivote fijo)
      this.tension = (this._radialForceN || 0) + (this._shakeTensionN || 0);
      if (currentDist < this.length - 1e-3) {
        this.isTaut = false;
        this.tension = 0;
        return;
      }
      const normal = Vector2D.mult(delta, 1 / Math.max(0.0001, currentDist));
      const relVel = Vector2D.sub(this.nodeB.velocity, this.nodeA.velocity);
      const normalVel = relVel.dot(normal);
      if (normalVel <= 0) return;
      const aPinned = this.nodeA.isStatic || this.nodeA.isDragging || (this.nodeA.isMotorized && this.nodeA.motorEnabled);
      const bPinned = this.nodeB.isStatic || this.nodeB.isDragging || (this.nodeB.isMotorized && this.nodeB.motorEnabled);
      const wA = aPinned ? 0 : this.nodeA.invMass;
      const wB = bPinned ? 0 : this.nodeB.invMass;
      const wSum = wA + wB;
      if (wSum === 0) return;
      const impulse = normalVel / wSum;
      if (!aPinned) this.nodeA.velocity.add(Vector2D.mult(normal, impulse * wA));
      if (!bPinned) this.nodeB.velocity.sub(Vector2D.mult(normal, impulse * wB));
      // Tensión = componente radial absorbida + impulso centrípeto por unidad de tiempo
      this.tension = ((this._radialForceN || 0) + (this._shakeTensionN || 0)) + impulse * impulseToNewtons;
      return;
    }

    const minD1 = (this.nodeA.type === "body" ? (this.nodeA.radius || 20) : (this.nodeA.type === "slider" ? 6 : 2)) + 1;
    const minD2 = (this.nodeB.type === "body" ? (this.nodeB.radius || 20) : (this.nodeB.type === "slider" ? 6 : 2)) + 1;
    const aPinned = this.nodeA.isStatic || this.nodeA.isDragging || (this.nodeA.isMotorized && this.nodeA.motorEnabled);
    const bPinned = this.nodeB.isStatic || this.nodeB.isDragging || (this.nodeB.isMotorized && this.nodeB.motorEnabled);

    // Amortiguamiento inelástico en topes de carrera (choque de la masa contra la polea)
    const keEnds = () => {
      let ke = 0;
      if (!this.nodeA.isStatic && isFinite(this.nodeA.mass)) ke += 0.5 * this.nodeA.mass * this.nodeA.velocity.magSq();
      if (!this.nodeB.isStatic && isFinite(this.nodeB.mass)) ke += 0.5 * this.nodeB.mass * this.nodeB.velocity.magSq();
      return ke;
    };
    const keBeforeStops = keEnds();
    if (s0 <= minD1 + 0.5) {
      const vA_in = this.nodeA.velocity.dot(uA);
      if (vA_in < 0) {
        this.nodeA.velocity.sub(Vector2D.mult(uA, vA_in));
        if (!bPinned) {
          const vB_out = this.nodeB.velocity.dot(uB);
          if (vB_out > 0) this.nodeB.velocity.sub(Vector2D.mult(uB, vB_out));
        }
      }
    }
    if (sK <= minD2 + 0.5) {
      const vB_in = this.nodeB.velocity.dot(uB);
      if (vB_in < 0) {
        this.nodeB.velocity.sub(Vector2D.mult(uB, vB_in));
        if (!aPinned) {
          const vA_out = this.nodeA.velocity.dot(uA);
          if (vA_out > 0) this.nodeA.velocity.sub(Vector2D.mult(uA, vA_out));
        }
      }
    }

    this._stopLoss = Math.max(0, keBeforeStops - keEnds());
    // Tope activo: una masa está apoyada contra la polea (choque o contacto persistente)
    this._stopActive = s0 <= minD1 + 0.5 || sK <= minD2 + 0.5;

    if (geom.totalLength < this.length - 1e-3) {
      this.isTaut = false;
      this.tension = 0;
      return;
    }
    this.isTaut = true;
    this.tension = 0;

    let vConstraint = this.nodeA.velocity.dot(uA) + this.nodeB.velocity.dot(uB);
    for (let j = 0; j < k; j++) {
      const P = pulleyData[j].P;
      vConstraint += P.velocity.dot(pulleyData[j].grad);
    }
    if (vConstraint <= 0) return;

    let wA = (aPinned || s0 <= minD1 + 0.5) ? 0 : this.nodeA.invMass;
    let wB = (bPinned || sK <= minD2 + 0.5) ? 0 : this.nodeB.invMass;
    let wSum = wA + wB;
    for (let j = 0; j < k; j++) {
      const P = pulleyData[j].P;
      const pPinned = P.isStatic || P.isDragging;
      const wP = pPinned ? 0 : P.invMass * pulleyData[j].grad.magSq();
      wSum += wP;
    }

    if (wSum === 0) return;
    const impulse = vConstraint / wSum;

    if (!aPinned && wA > 0) {
      this.nodeA.velocity.sub(Vector2D.mult(uA, impulse * wA));
      if (this.nodeA.type === "slider") {
        if (this.nodeA.projectVelocityOnRail) this.nodeA.projectVelocityOnRail();
        else this.nodeA.velocity.y = 0;
      }
    }

    if (!bPinned && wB > 0) {
      this.nodeB.velocity.sub(Vector2D.mult(uB, impulse * wB));
      if (this.nodeB.type === "slider") {
        if (this.nodeB.projectVelocityOnRail) this.nodeB.projectVelocityOnRail();
        else this.nodeB.velocity.y = 0;
      }
    }

    for (let j = 0; j < k; j++) {
      const P = pulleyData[j].P;
      if (!P.isStatic && !P.isDragging) {
        P.velocity.add(Vector2D.mult(pulleyData[j].grad, -impulse * P.invMass));
      }
    }

    this.tension = impulse * impulseToNewtons;
  }

  isPointNear(point, tolerance = 12) {
    const k = this.pulleyNodes.length;
    if (k === 0) {
      return distPointToSegment(point, this.nodeA.position, this.nodeB.position) <= tolerance;
    }
    if (distPointToSegment(point, this.nodeA.position, this.pulleyNodes[0].position) <= tolerance) return true;
    for (let j = 0; j < k - 1; j++) {
      if (distPointToSegment(point, this.pulleyNodes[j].position, this.pulleyNodes[j + 1].position) <= tolerance) return true;
    }
    if (distPointToSegment(point, this.pulleyNodes[k - 1].position, this.nodeB.position) <= tolerance) return true;
    for (let j = 0; j < k; j++) {
      if (point.dist(this.pulleyNodes[j].position) <= (this.pulleyNodes[j].radius || 22) + tolerance) return true;
    }
    return false;
  }
}

/**
 * ============================================================================
 * POLEA (PULLEY): Entidad física de disco acanalado
 * Puede ser Fija (isStatic = true, anclada) o Móvil (isStatic = false, suspendida de masa)
 * ============================================================================
 */
class Pulley {
  constructor(xOrOptions = {}, y = null, options = {}) {
    let opts = {};
    let pos = new Vector2D();
    if (typeof xOrOptions === "number") {
      pos.set(xOrOptions, typeof y === "number" ? y : 0);
      opts = options || {};
    } else {
      opts = xOrOptions || {};
      if (opts.position) pos = opts.position.clone();
      else if (opts.x !== undefined && opts.y !== undefined) pos.set(opts.x, opts.y);
    }

    this.id = opts.id || generateId("pulley");
    this.type = "pulley";

    this.position = pos;
    this.prevPosition = this.position.clone();
    this.velocity = opts.velocity ? opts.velocity.clone() : new Vector2D();
    this.acceleration = new Vector2D();
    this.force = new Vector2D();

    this.isStatic = opts.isStatic !== undefined ? opts.isStatic : true;
    this.mass = opts.mass !== undefined ? opts.mass : (this.isStatic ? Infinity : 1.0);
    this.targetMass = this.mass;
    this.invMass = this.isStatic ? 0 : 1 / Math.max(0.0001, this.mass);

    this.radius = opts.radius !== undefined ? opts.radius : 22;
    this.pinRadius = opts.pinRadius || 4.5;
    this.label = opts.label || (this.isStatic ? "Polea Fija" : "Polea Móvil");

    // Orientación del estribo de montaje o anclaje (-PI/2 hacia arriba)
    this.mountAngle = opts.mountAngle !== undefined ? opts.mountAngle : -Math.PI / 2;

    this.isDragging = false;
    this.dragOffset = new Vector2D();
    this.isHovered = false;
  }

  setMass(m, isPaused = false) {
    if (this.isStatic) return;
    const val = Math.max(0.001, m);
    if (isPaused) {
      this.mass = this.targetMass = val;
      this.invMass = 1 / this.mass;
    } else {
      this.targetMass = val;
    }
  }

  setStatic(st) {
    this.isStatic = !!st;
    if (this.isStatic) {
      this.mass = Infinity;
      this.invMass = 0;
      this.velocity.set(0, 0);
      this.acceleration.set(0, 0);
      this.label = "Polea Fija";
    } else {
      this.mass = 1.0;
      this.targetMass = 1.0;
      this.invMass = 1.0;
      this.label = "Polea Móvil";
    }
  }

  applyForce(f) {
    if (this.isStatic || this.isDragging) return;
    this.force.add(f);
  }

  integratePhase1(dt) {
    if (this.isStatic || this.isDragging) return;
    if (this.targetMass !== undefined && this.mass !== this.targetMass) {
      const factor = 1 - Math.exp(-12.0 * dt);
      this.mass += (this.targetMass - this.mass) * factor;
      if (Math.abs(this.mass - this.targetMass) < 0.005) {
        this.mass = this.targetMass;
      }
      this.invMass = 1 / Math.max(0.0001, this.mass);
    }

    this.velocity.add(Vector2D.mult(this.acceleration, 0.5 * dt));
    this.prevPosition.copy(this.position);
    this.position.add(Vector2D.mult(this.velocity, dt));
  }

  integratePhase2(dt) {
    if (this.isStatic || this.isDragging) {
      this.force.set(0, 0);
      return;
    }
    this.acceleration.copy(this.force).mult(this.invMass);
    this.velocity.add(Vector2D.mult(this.acceleration, 0.5 * dt));
    if (this.velocity.clampMag) {
      this.velocity.clampMag(3500);
    }
    this.force.set(0, 0);
  }

  integrate(dt, gravity) {
    if (this.isStatic) {
      this.velocity.set(0, 0);
      this.force.set(0, 0);
      return;
    }
    if (this.isDragging) return;
    this.applyForce(Vector2D.mult(gravity, this.mass));
    this.acceleration.copy(this.force).mult(this.invMass);
    this.velocity.add(Vector2D.mult(this.acceleration, dt));
    this.prevPosition.copy(this.position);
    this.position.add(Vector2D.mult(this.velocity, dt));
    this.force.set(0, 0);
  }

  containsPoint(point) {
    // Disco de la polea y estribo de montaje
    const d = this.position.dist(point);
    return d <= (this.radius + 6);
  }
}

/**
 * ============================================================================
 * CUERDA CONTINUA DE POLEA (PULLEY ROPE):
 * Conecta dos extremos (nodeA y nodeB) pasando a través de una polea (pulleyNode).
 * Longitud total constante: L_total = dist(nodeA, pulley) + dist(nodeB, pulley)
 * ============================================================================
 */
class PulleyRope extends Rope {
  constructor(nodeA, pulleyNodeOrNodes, nodeB, options = {}) {
    const pulleys = Array.isArray(pulleyNodeOrNodes) ? pulleyNodeOrNodes : [pulleyNodeOrNodes];
    super([nodeA, ...pulleys, nodeB], options);
    this.type = "pulley_rope";
  }
}

/**
 * Función matemática auxiliar: distancia mínima de un punto a un segmento rectilíneo
 */
function distPointToSegment(p, a, b) {
  const ab = Vector2D.sub(b, a);
  const ap = Vector2D.sub(p, a);
  const abLenSq = ab.magSq();

  if (abLenSq === 0) return p.dist(a);

  // Proyección escalar clamped entre [0, 1]
  const t = Math.max(0, Math.min(1, ap.dot(ab) / abLenSq));
  const projection = Vector2D.add(a, Vector2D.mult(ab, t));
  return p.dist(projection);
}



/* ==========================================================================
   FILE: js/lab_entities.js
   ========================================================================== */
/**
 * ============================================================================
 * lab_entities.js — Entidades del Laboratorio de Física
 * Amortiguador viscoso, Carga fija, Astro central (gravitación), Lanzador de
 * proyectiles, Tanque de fluido (Arquímedes), Fotopuerta y Cinta métrica.
 * ============================================================================
 */



/** Constante de Coulomb k = 1/(4πε₀) en N·m²/C² */
const K_COULOMB = 8.9875517923e9;
/** Constante de gravitación universal G en N·m²/kg² */
const G_NEWTON = 6.674e-11;

/**
 * Amortiguador viscoso lineal (Dashpot): F = -c · (v_rel · n̂) n̂
 * Fuerza disipativa proporcional a la velocidad relativa de sus extremos a lo largo de su eje.
 */
class Damper {
  constructor(nodeA, nodeB, options = {}) {
    this.id = options.id || generateId("damper");
    this.type = "damper";
    this.nodeA = nodeA;
    this.nodeB = nodeB;
    this.coefficient = options.coefficient !== undefined ? options.coefficient : 4.0; // c (N·s/m)
    this.refLength = Math.max(40, nodeA.position.dist(nodeB.position));
    this.currentLength = this.refLength;
    this.currentForce = 0;   // N (signo: + tracción, - compresión)
    this.relSpeed = 0;       // m/s (+ alargándose)
    this.power = 0;          // W disipados
    this.isHovered = false;
  }

  setCoefficient(c) {
    this.coefficient = Math.max(0, c);
  }

  update(dt, ppm = 100) {
    const delta = Vector2D.sub(this.nodeB.position, this.nodeA.position);
    const dist = delta.mag();
    this.currentLength = dist;
    if (dist < 0.0001) return;

    const n = Vector2D.mult(delta, 1 / dist);
    const vRel = Vector2D.sub(this.nodeB.velocity, this.nodeA.velocity).dot(n) / ppm; // m/s
    const fN = -this.coefficient * vRel;
    this.relSpeed = vRel;
    this.currentForce = fN;
    this.power = this.coefficient * vRel * vRel;

    const fSim = fN * ppm;
    this.nodeB.applyForce(Vector2D.mult(n, fSim));
    this.nodeA.applyForce(Vector2D.mult(n, -fSim));
  }

  isPointNear(point, tolerance = 12) {
    return distPointToSegment(point, this.nodeA.position, this.nodeB.position) <= tolerance;
  }
}

/**
 * Resorte 2D (oscilador armónico bidimensional): une un centro fijo con una masa y la atrae con
 * fuerzas independientes en cada eje, F_x = −k_x·Δx y F_y = −k_y·Δy. Equivale a dos pares de resortes
 * perpendiculares cuyos extremos se deslizan sobre las guías de un marco, de modo que cada par sólo
 * empuja en su eje. Con k_x ≠ k_y la masa dibuja figuras de Lissajous.
 */
/** Funciones de cada eje de la figura de Lissajous: sólo las armónicas (las que producen los resortes) */
const LISSAJOUS_FNS = {
  sin: { f: Math.sin, d: (u) => Math.cos(u), period: 2 * Math.PI, label: "sen", shift: 0 },
  cos: { f: Math.cos, d: (u) => -Math.sin(u), period: 2 * Math.PI, label: "cos", shift: Math.PI / 2 } // cos u = sen(u + π/2)
};

class Spring2D {
  constructor(nodeA, nodeB, options = {}) {
    this.id = options.id || generateId("spring2d");
    this.type = "spring2d";
    this.nodeA = nodeA; // centro (posición de equilibrio)
    this.nodeB = nodeB; // masa
    this.kx = options.kx !== undefined ? options.kx : 20; // N/m
    this.ky = options.ky !== undefined ? options.ky : 20; // N/m
    // Semilado del marco (px): crece si la masa se aleja más que él
    const d0 = Math.max(Math.abs(nodeB.position.x - nodeA.position.x), Math.abs(nodeB.position.y - nodeA.position.y));
    this.frame = options.frame || Math.max(120, Math.round(d0 * 1.45));
    // Función de cada eje: x = A·fx(ω_x t + δ), y = B·fy(ω_y t), con fx, fy ∈ {sen, cos}
    this.fnX = options.fnX === "cos" ? "cos" : "sin";
    this.fnY = options.fnY === "cos" ? "cos" : "sin";
    this.dx = 0; // m (+ derecha)
    this.dy = 0; // m (+ arriba)
    this.fx = 0; // N
    this.fy = 0; // N
    // La masa guarda un rastro largo para que la figura de Lissajous se vea completa
    if (!nodeB.trailSpan) nodeB.trailSpan = 24;
    if (!nodeB.trailMax) nodeB.trailMax = 2400;
    this.isHovered = false;
  }

  /** Semiancho y semialto de la figura (m): las amplitudes A y B */
  limits() {
    return { lx: this.ampX !== undefined ? this.ampX : 1.2, ly: this.ampY !== undefined ? this.ampY : 1.2 };
  }

  /** Coordenadas teóricas (m, eje Y hacia arriba) y velocidad en el instante t */
  theoretical(t) {
    const m = this.nodeB.mass;
    const wx = Math.sqrt(this.kx / m), wy = Math.sqrt(this.ky / m);
    const A = this.ampX !== undefined ? this.ampX : 1.2, B = this.ampY !== undefined ? this.ampY : 1.2;
    const FX = LISSAJOUS_FNS[this.fnX], FY = LISSAJOUS_FNS[this.fnY];
    const ux = wx * t + (this.phase || 0), uy = wy * t;
    return { x: A * FX.f(ux), y: B * FY.f(uy), vx: A * wx * FX.d(ux), vy: B * wy * FY.d(uy) };
  }

  setKx(k) { this.kx = Math.max(0.1, k); }
  setKy(k) { this.ky = Math.max(0.1, k); }

  /** Energía elástica ½k_x·Δx² + ½k_y·Δy² (J) */
  energy(ppm = 100) {
    const dx = (this.nodeB.position.x - this.nodeA.position.x) / ppm;
    const dy = (this.nodeB.position.y - this.nodeA.position.y) / ppm;
    return 0.5 * this.kx * dx * dx + 0.5 * this.ky * dy * dy;
  }

  update(dt, ppm = 100) {
    const dxPx = this.nodeB.position.x - this.nodeA.position.x;
    const dyPx = this.nodeB.position.y - this.nodeA.position.y;
    this.dx = dxPx / ppm;
    this.dy = -dyPx / ppm;
    this.fx = -this.kx * this.dx;
    this.fy = -this.ky * this.dy;
    // Fuerza en unidades de simulación (px): F_px = F_N · ppm; eje Y de pantalla hacia abajo
    const f = new Vector2D(this.fx * ppm, -this.fy * ppm);
    this.nodeB.applyForce(f);
    this.nodeA.applyForce(Vector2D.mult(f, -1));
    const need = Math.max(Math.abs(dxPx), Math.abs(dyPx)) + 30; // el marco crece si la masa se sale
    if (need > this.frame) this.frame = Math.ceil(need);
  }

  /** Puntos de anclaje de los cuatro resortes sobre las guías del marco */
  framePoints() {
    const c = this.nodeA.position, m = this.nodeB.position, S = this.frame;
    return {
      left: new Vector2D(c.x - S, m.y), right: new Vector2D(c.x + S, m.y),
      top: new Vector2D(m.x, c.y - S), bottom: new Vector2D(m.x, c.y + S)
    };
  }

  isPointNear(point, tolerance = 12) {
    const m = this.nodeB.position;
    const p = this.framePoints();
    const c = this.nodeA.position, S = this.frame;
    const segs = [[p.left, m], [p.right, m], [p.top, m], [p.bottom, m],
      [{ x: c.x - S, y: c.y - S }, { x: c.x + S, y: c.y - S }], [{ x: c.x + S, y: c.y - S }, { x: c.x + S, y: c.y + S }],
      [{ x: c.x + S, y: c.y + S }, { x: c.x - S, y: c.y + S }], [{ x: c.x - S, y: c.y + S }, { x: c.x - S, y: c.y - S }]];
    return segs.some(([a, b]) => distPointToSegment(point, a, b) <= tolerance);
  }
}

/**
 * Nodo estático genérico (masa infinita) reutilizado por la carga fija y el astro central
 */
class StaticNodeBase {
  constructor(prefix, type, options = {}) {
    this.id = options.id || generateId(prefix);
    this.type = type;
    this.position = options.position ? options.position.clone() : new Vector2D();
    this.prevPosition = this.position.clone();
    this.velocity = new Vector2D();
    this.acceleration = new Vector2D();
    this.force = new Vector2D();
    this.mass = Infinity;
    this.invMass = 0;
    this.isStatic = true;
    this.isDragging = false;
    this.isHovered = false;
    this.dragOffset = new Vector2D();
  }
  applyForce() {}
  integrate() {
    this.velocity.set(0, 0);
    this.force.set(0, 0);
  }
  containsPoint(point) {
    return this.position.dist(point) <= this.radius + 6;
  }
}

/**
 * Carga puntual fija Q (µC): fuente de campo eléctrico E = kQ/r² anclada al espacio
 */
class PointCharge extends StaticNodeBase {
  constructor(options = {}) {
    super("charge", "charge", options);
    this.charge = options.charge !== undefined ? options.charge : 30; // µC
    this.radius = options.radius !== undefined ? options.radius : 15;
    this.label = options.label || "Carga Fija";
  }
}

/**
 * Astro central (planeta / estrella): fuente de gravitación newtoniana F = G·M·m/r²
 * Masa M >> m, por lo que se considera inmóvil (marco de referencia del astro).
 */
class Attractor extends StaticNodeBase {
  constructor(options = {}) {
    super("attractor", "attractor", options);
    this.massKg = options.massKg !== undefined ? options.massKg : 1.0e12; // kg
    this.radius = options.radius !== undefined ? options.radius : 26;
    this.label = options.label || "Astro";
    this.resetReadings();
  }

  get mu() {
    return G_NEWTON * this.massKg; // m³/s²
  }

  resetReadings() {
    this.track = null;
    this.periods = [];
    this.rMin = Infinity;
    this.rMax = 0;
  }

  /** Mide el periodo orbital acumulando el ángulo barrido por el primer cuerpo libre */
  onSubStep(engine, t) {
    const body = engine.nodes.find((n) => n.type === "body" && !n.isStatic);
    if (!body) return;
    const dx = body.position.x - this.position.x;
    const dy = body.position.y - this.position.y;
    const ang = Math.atan2(dy, dx);
    const r = Math.hypot(dx, dy);
    if (!this.track || this.track.body !== body) {
      this.track = { body, lastAng: ang, acc: 0, tStart: t };
      this.rMin = r;
      this.rMax = r;
      return;
    }
    let d = ang - this.track.lastAng;
    d = Math.atan2(Math.sin(d), Math.cos(d));
    this.track.acc += d;
    this.track.lastAng = ang;
    if (r < this.rMin) this.rMin = r;
    if (r > this.rMax) this.rMax = r;
    if (Math.abs(this.track.acc) >= 2 * Math.PI) {
      this.periods.push(t - this.track.tStart);
      if (this.periods.length > 20) this.periods.shift();
      this.track.tStart = t;
      this.track.acc -= 2 * Math.PI * Math.sign(this.track.acc);
    }
  }
}

/* ==========================================================================
   INSTRUMENTOS Y DISPOSITIVOS (no forman parte de la red de nodos conectables)
   ========================================================================== */

/**
 * Lanzador de proyectiles: dispara masas con rapidez v₀ y ángulo θ (condiciones iniciales del tiro parabólico)
 */
class Launcher {
  constructor(options = {}) {
    this.id = options.id || generateId("launcher");
    this.type = "launcher";
    this.position = options.position ? options.position.clone() : new Vector2D(200, 700);
    this.angleDeg = options.angleDeg !== undefined ? options.angleDeg : 45;
    this.speed = options.speed !== undefined ? options.speed : 6.0; // m/s
    this.projMass = options.projMass !== undefined ? options.projMass : 1.0; // kg
    this.projRadius = options.projRadius !== undefined ? options.projRadius : 12; // px
    this.barrelLength = 46;
    this.showTheory = options.showTheory !== undefined ? options.showTheory : true;
    this.isDragging = false;
    this.lastShot = null;
  }

  getDir() {
    const a = (this.angleDeg * Math.PI) / 180;
    return new Vector2D(Math.cos(a), -Math.sin(a));
  }

  getMuzzle() {
    return Vector2D.add(this.position, Vector2D.mult(this.getDir(), this.barrelLength));
  }

  fire(engine) {
    const ppm = engine.pixelsPerMeter;
    const muzzle = this.getMuzzle();
    const dir = this.getDir();
    const body = new Body({
      position: muzzle,
      mass: this.projMass,
      radius: this.projRadius,
      v0Speed: this.speed,
      v0Angle: this.angleDeg,
      isProjectile: true,
      showTrail: true,
      label: "proyectil"
    });
    body.velocity.set(dir.x * this.speed * ppm, dir.y * this.speed * ppm);
    engine.addNode(body);
    this.lastShot = { body, t0: null, x0: muzzle.x, y0: muzzle.y, maxH: 0, landed: false, range: null, tFlight: null, levelTime: null, levelRange: null, prev: null };
    return body;
  }

  resetReadings() {
    if (this.lastShot) {
      const b = this.lastShot.body;
      this.lastShot = { body: b, t0: null, x0: this.lastShot.x0, y0: this.lastShot.y0, maxH: 0, landed: false, range: null, tFlight: null, levelTime: null, levelRange: null, prev: null };
    }
  }

  /**
   * Registra altura máxima, alcance y tiempo de vuelo del último proyectil:
   *  · al volver a la altura de la boca (bajando): válido en la hoja finita y en la infinita;
   *  · al tocar el suelo: sólo en la hoja finita (la infinita no tiene suelo).
   */
  onSubStep(engine, t, subDt) {
    const shot = this.lastShot;
    if (!shot) return;
    if (!engine.nodes.includes(shot.body)) {
      // Perdido en el vacío (hoja infinita): se conservan las mediciones ya tomadas
      if (engine.lostNodes && engine.lostNodes.has(shot.body)) return;
      this.lastShot = null;
      return;
    }
    const b = shot.body;
    const ppm = engine.pixelsPerMeter;
    if (shot.t0 === null) shot.t0 = t - subDt;
    const h = (shot.y0 - b.position.y) / ppm;
    if (h > shot.maxH) shot.maxH = h;
    // Paso por la altura de la boca al descender (interpolado dentro del sub-paso)
    const pv = shot.prev;
    if (shot.levelTime === null && pv && t - shot.t0 > 0.03 && pv.y < shot.y0 && b.position.y >= shot.y0) {
      const f = (shot.y0 - pv.y) / Math.max(1e-12, b.position.y - pv.y);
      shot.levelTime = t - subDt + f * subDt - shot.t0;
      shot.levelRange = (pv.x + f * (b.position.x - pv.x) - shot.x0) / ppm;
    }
    shot.prev = { x: b.position.x, y: b.position.y };
    const floorY = engine.limits().maxY;
    if (!shot.landed && t - shot.t0 > 0.03 && b.position.y + b.radius >= floorY - 0.6) {
      shot.landed = true;
      shot.range = (b.position.x - shot.x0) / ppm;
      shot.tFlight = t - shot.t0;
    }
  }

  hitTest(p, k = 1) {
    if (p.dist(this.getMuzzle()) <= 11 * k) return "aim";
    if (p.dist(this.position) <= 24 + 6 * (k - 1)) return "body";
    return null;
  }

  beginDrag() {
    return { pos: this.position.clone() };
  }

  applyDrag(handle, p, delta, state, engine) {
    if (handle === "aim") {
      let deg = Math.atan2(-(p.y - this.position.y), p.x - this.position.x) * 180 / Math.PI;
      deg = Math.max(-80, Math.min(90, Math.round(deg)));
      this.angleDeg = deg;
    } else {
      this.position.set(engine.clampX(state.pos.x + delta.x, 30), engine.clampY(state.pos.y + delta.y, 30, 14));
    }
  }
}

/**
 * Tanque de fluido en reposo (hidrostática): empuje de Arquímedes E = ρ_f · V_sumergido · g
 * y arrastre cuadrático F_d = ½ ρ_f C_d A v². Los cuerpos se modelan como esferas de radio r.
 */
const FLUID_PRESETS = [
  { name: "Agua", density: 1000 },
  { name: "Aceite", density: 920 },
  { name: "Agua de mar", density: 1025 },
  { name: "Glicerina", density: 1260 },
  { name: "Alcohol", density: 789 }
];

class FluidTank {
  constructor(options = {}) {
    this.id = options.id || generateId("fluid");
    this.type = "fluid";
    this.x = options.x !== undefined ? options.x : 400;           // borde izquierdo (px)
    this.width = options.width !== undefined ? options.width : 360;  // px
    this.height = options.height !== undefined ? options.height : 260; // profundidad del fluido (px)
    this.bottom = options.bottom !== undefined ? options.bottom : 880; // fondo (px) = suelo de la hoja
    this.density = options.density !== undefined ? options.density : 1000; // kg/m³
    this.fluidName = options.fluidName || "Agua";
    this.dragCoeff = options.dragCoeff !== undefined ? options.dragCoeff : 0.47; // esfera
    this.rimHeight = 26; // las paredes sobresalen sobre la superficie libre
    this.isDragging = false;
  }

  get top() {
    return this.bottom - this.height;
  }

  /** Profundidad sumergida h (m) del punto más bajo de la esfera bajo la superficie libre (sin acotar) */
  depthOf(node, ppm) {
    if (node.position.x < this.x || node.position.x > this.x + this.width) return 0;
    const r = node.radius || 20;
    return ((node.position.y + r) - this.top) / ppm;
  }

  static capVolume(h, R) {
    if (h <= 0) return 0;
    if (h >= 2 * R) return (4 / 3) * Math.PI * R * R * R;
    return (Math.PI * h * h * (3 * R - h)) / 3;
  }

  /** Energía potencial asociada al empuje: U = ρ g ∫V_sum(h) dh */
  static buoyancyPotential(h, R, rho, g) {
    if (h <= 0) return 0;
    const capInt = (x) => (Math.PI * (R * x * x * x - (x * x * x * x) / 4)) / 3;
    if (h <= 2 * R) return rho * g * capInt(h);
    const V = (4 / 3) * Math.PI * R * R * R;
    return rho * g * (capInt(2 * R) + V * (h - 2 * R));
  }

  hitTest(p, k = 1) {
    const inX = p.x >= this.x - 6 * k && p.x <= this.x + this.width + 6 * k;
    if (Math.abs(p.x - (this.x + this.width)) <= 8 * k && p.y >= this.top - this.rimHeight && p.y <= this.bottom) return "resize-w";
    if (inX && Math.abs(p.y - this.top) <= 7 * k) return "resize-h";
    if (inX && p.y >= this.top - this.rimHeight && p.y <= this.bottom) return "body";
    return null;
  }

  beginDrag() {
    return { x: this.x, width: this.width, height: this.height };
  }

  applyDrag(handle, p, delta, state, engine) {
    const L = engine.limits();
    if (handle === "resize-w") {
      this.width = Math.max(120, Math.min(L.maxX - this.x, state.width + delta.x));
    } else if (handle === "resize-h") {
      this.height = Math.max(60, Math.min(L.maxY - L.minY - 60, state.height - delta.y));
    } else {
      this.x = engine.clampX(state.x + delta.x, 0, this.width);
    }
  }
}

/**
 * Fotopuerta (Photogate): haz que registra el paso de los cuerpos.
 * - Tiempo de bloqueo Δt_b → rapidez media v = 2r / Δt_b (diámetro / tiempo de bloqueo)
 * - Instantes de paso del centro → intervalo entre pasos y periodo (cada 2 pasos)
 */
class Photogate {
  constructor(options = {}) {
    this.id = options.id || generateId("photogate");
    this.type = "photogate";
    this.position = options.position ? options.position.clone() : new Vector2D(700, 450);
    this.angleDeg = options.angleDeg !== undefined ? options.angleDeg : 90; // 90° = haz vertical
    this.beamLength = options.beamLength !== undefined ? options.beamLength : 110;
    this.isDragging = false;
    this.resetReadings();
  }

  resetReadings() {
    this.state = new Map();
    this.crossings = [];
    this.lastBlockTime = null;
    this.lastGateSpeed = null;
    this.lastCenterSpeed = null;
    this.blockedNow = false;
  }

  getEnds() {
    const a = (this.angleDeg * Math.PI) / 180;
    const d = new Vector2D(Math.cos(a), Math.sin(a));
    const h = this.beamLength / 2;
    return {
      p1: Vector2D.sub(this.position, Vector2D.mult(d, h)),
      p2: Vector2D.add(this.position, Vector2D.mult(d, h))
    };
  }

  get period() {
    const n = this.crossings.length;
    return n >= 3 ? this.crossings[n - 1].t - this.crossings[n - 3].t : null;
  }

  get interval() {
    const n = this.crossings.length;
    return n >= 2 ? this.crossings[n - 1].t - this.crossings[n - 2].t : null;
  }

  onSubStep(engine, t, subDt) {
    const ppm = engine.pixelsPerMeter;
    const { p1, p2 } = this.getEnds();
    let anyBlocked = false;
    for (const node of engine.nodes) {
      if (node.isStatic) continue;
      const r = node.type === "slider" ? 8 : (node.radius || 20);
      const pos = node.position;
      const prev = this.state.get(node.id);
      const dist = distPointToSegment(pos, p1, p2);
      const blocked = dist < r;
      // Instante interpolado en que la distancia al haz cruza el radio (resolución inferior al sub-paso)
      const edgeTime = () => {
        if (!prev || prev.dist === undefined || Math.abs(dist - prev.dist) < 1e-12) return t;
        const f = Math.max(0, Math.min(1, (r - prev.dist) / (dist - prev.dist)));
        return t - subDt + f * subDt;
      };
      if (blocked) anyBlocked = true;

      if (prev) {
        // Paso del centro por el haz (intersección de segmentos con interpolación lineal)
        const frac = segmentIntersectionFraction(prev.x, prev.y, pos.x, pos.y, p1.x, p1.y, p2.x, p2.y);
        if (frac !== null) {
          const tc = t - subDt + frac * subDt;
          const last = this.crossings[this.crossings.length - 1];
          if (!last || tc - last.t > 0.004) {
            this.crossings.push({ t: tc, v: node.velocity.mag() / ppm, id: node.id });
            if (this.crossings.length > 40) this.crossings.shift();
            this.lastCenterSpeed = node.velocity.mag() / ppm;
          }
        }
        // Inicio y fin del bloqueo del haz
        if (blocked && !prev.blocked) {
          prev.blockStart = edgeTime();
        } else if (!blocked && prev.blocked && prev.blockStart !== undefined) {
          const tb = edgeTime() - prev.blockStart;
          if (tb > 0) {
            this.lastBlockTime = tb;
            this.lastGateSpeed = (2 * r / ppm) / tb;
          }
        }
        prev.x = pos.x;
        prev.y = pos.y;
        prev.blocked = blocked;
        prev.dist = dist;
      } else {
        this.state.set(node.id, { x: pos.x, y: pos.y, blocked, dist, blockStart: blocked ? t : undefined });
      }
    }
    this.blockedNow = anyBlocked;
  }

  hitTest(p, k = 1) {
    const { p1, p2 } = this.getEnds();
    if (p.dist(p1) <= 14 * k || p.dist(p2) <= 14 * k) return "body";
    if (distPointToSegment(p, p1, p2) <= 9 * k) return "body";
    return null;
  }

  beginDrag() {
    return { pos: this.position.clone() };
  }

  applyDrag(handle, p, delta, state, engine) {
    this.position.set(engine.clampX(state.pos.x + delta.x), engine.clampY(state.pos.y + delta.y));
    this.resetReadings();
  }
}

/**
 * Cinta métrica: mide distancias y ángulos entre dos puntos con imantación a los objetos
 */
class Ruler {
  constructor(options = {}) {
    this.id = options.id || generateId("ruler");
    this.type = "ruler";
    this.p1 = options.p1 ? options.p1.clone() : new Vector2D(500, 500);
    this.p2 = options.p2 ? options.p2.clone() : new Vector2D(700, 500);
    this.isDragging = false;
  }

  hitTest(p, k = 1) {
    if (p.dist(this.p1) <= 10 * k) return "p1";
    if (p.dist(this.p2) <= 10 * k) return "p2";
    if (distPointToSegment(p, this.p1, this.p2) <= 10 * k) return "body";
    return null;
  }

  beginDrag() {
    return { p1: this.p1.clone(), p2: this.p2.clone() };
  }

  applyDrag(handle, p, delta, state, engine) {
    const snap = (pt) => {
      for (const n of engine.nodes) {
        if (n.position.dist(pt) <= 12) return n.position.clone();
      }
      return pt;
    };
    if (handle === "p1") {
      this.p1.copy(snap(p));
    } else if (handle === "p2") {
      this.p2.copy(snap(p));
    } else {
      this.p1.copy(Vector2D.add(state.p1, delta));
      this.p2.copy(Vector2D.add(state.p2, delta));
    }
  }
}

/**
 * Fracción t ∈ [0,1] sobre el segmento A→B en la que cruza al segmento C→D (null si no se cruzan)
 */
function segmentIntersectionFraction(ax, ay, bx, by, cx, cy, dx, dy) {
  const rX = bx - ax, rY = by - ay;
  const sX = dx - cx, sY = dy - cy;
  const denom = rX * sY - rY * sX;
  if (Math.abs(denom) < 1e-12) return null;
  const qpX = cx - ax, qpY = cy - ay;
  const t = (qpX * sY - qpY * sX) / denom;
  const u = (qpX * rY - qpY * rX) / denom;
  if (t > 0 && t <= 1 && u >= 0 && u <= 1) return t;
  return null;
}

/* ==========================================================================
   CAMPOS UNIFORMES (REGIONES)
   ========================================================================== */

/** Región rectangular base, arrastrable por su cuerpo y redimensionable por su esquina inferior derecha */
class FieldRegion {
  constructor(prefix, type, options = {}) {
    this.id = options.id || generateId(prefix);
    this.type = type;
    this.x = options.x !== undefined ? options.x : 400;
    this.y = options.y !== undefined ? options.y : 250;
    this.width = options.width !== undefined ? options.width : 400;
    this.height = options.height !== undefined ? options.height : 260;
    this.isDragging = false;
  }

  contains(p) {
    return p.x >= this.x && p.x <= this.x + this.width && p.y >= this.y && p.y <= this.y + this.height;
  }

  hitTest(p, k = 1) {
    const cx = this.x + this.width;
    const cy = this.y + this.height;
    const t = 7 * k;
    if (Math.abs(p.x - cx) <= 10 * k && Math.abs(p.y - cy) <= 10 * k) return "resize";
    // Toda la región (no sólo su borde) sirve para seleccionarla, editarla, moverla o borrarla;
    // las cargas que estén dentro tienen prioridad porque se buscan antes que los instrumentos
    if (p.x >= this.x - t && p.x <= cx + t && p.y >= this.y - t && p.y <= cy + t) return "body";
    return null;
  }

  beginDrag() {
    return { x: this.x, y: this.y, width: this.width, height: this.height };
  }

  applyDrag(handle, p, delta, state, engine) {
    const L = engine.limits();
    if (handle === "resize") {
      this.width = Math.max(80, Math.min(L.maxX - this.x, state.width + delta.x));
      this.height = Math.max(60, Math.min(L.maxY - this.y, state.height + delta.y));
    } else {
      this.x = engine.clampX(state.x + delta.x, 0, this.width);
      this.y = engine.clampY(state.y + delta.y, 0, this.height);
    }
  }
}

/** Dirección del campo eléctrico uniforme (ejes de pantalla, y hacia abajo) */
const FIELD_DIRECTIONS = {
  down: { x: 0, y: 1, label: "↓" },
  up: { x: 0, y: -1, label: "↑" },
  right: { x: 1, y: 0, label: "→" },
  left: { x: -1, y: 0, label: "←" }
};

/**
 * Campo eléctrico uniforme entre placas paralelas (condensador ideal, sin efectos de borde):
 * F = q·E sobre toda carga cuyo centro esté entre las placas. ΔV = E·d.
 */
class UniformEField extends FieldRegion {
  constructor(options = {}) {
    super("efield", "efield", options);
    this.magnitude = options.magnitude !== undefined ? options.magnitude : 20; // N/C (= V/m)
    this.direction = options.direction || "down";
  }

  get dir() {
    return FIELD_DIRECTIONS[this.direction] || FIELD_DIRECTIONS.down;
  }

  /** Separación entre placas d (px) medida a lo largo del campo */
  get gapPx() {
    return this.dir.x !== 0 ? this.width : this.height;
  }
}

/**
 * Campo magnético uniforme perpendicular al plano: B > 0 saliente (⊙), B < 0 entrante (⊗).
 * Fuerza de Lorentz F = q·v × B (no realiza trabajo: sólo curva la trayectoria).
 */
class UniformBField extends FieldRegion {
  constructor(options = {}) {
    super("bfield", "bfield", options);
    this.bz = options.bz !== undefined ? options.bz : 2.0; // T
  }
}


/* ==========================================================================
   FILE: js/lab_waves.js
   ========================================================================== */
/**
 * ============================================================================
 * lab_waves.js — Ondas mecánicas
 *  - Cuerda tensa (onda transversal 1D): ∂²y/∂t² = v²·∂²y/∂x² − γ·∂y/∂t,  v = √(T/μ)
 *  - Cubeta de ondas (2D): ∂²u/∂t² = c²·∇²u, con fuentes puntuales, onda plana y rendijas
 * Integración por diferencias finitas centradas (esquema explícito estable con número de Courant < 1).
 * ============================================================================
 */



/* ==========================================================================
   CUERDA TENSA
   ========================================================================== */
class WaveString {
  constructor(options = {}) {
    this.id = options.id || generateId("string");
    this.type = "string";
    this.label = "Cuerda tensa";
    this.x0 = options.x0 !== undefined ? options.x0 : 400;   // extremo izquierdo (px)
    this.y0 = options.y0 !== undefined ? options.y0 : 450;   // línea de equilibrio (px)
    this.length = options.length !== undefined ? options.length : 600; // px
    this.segments = options.segments || 150;
    this.tension = options.tension !== undefined ? options.tension : 5.0;  // T (N)
    this.mu = options.mu !== undefined ? options.mu : 0.05;                 // μ (kg/m)
    this.damping = options.damping !== undefined ? options.damping : 0.15;  // γ (1/s)
    this.leftMode = options.leftMode || "sine";      // "sine" | "pulse" | "fixed"
    this.rightMode = options.rightMode || "fixed";   // "fixed" | "free" | "absorb"
    // Por defecto el generador vibra en el 2º armónico (resonancia) con amplitud pequeña, como en el experimento de Melde
    this.frequency = options.frequency !== undefined ? options.frequency : (2 * Math.sqrt(this.tension / this.mu)) / (2 * this.length / 100);
    this.amplitude = options.amplitude !== undefined ? options.amplitude : 0.01; // m
    this.pulseWidth = 0.06; // s
    this.probe = options.probe !== undefined ? options.probe : 0.5; // fracción de L
    this.isDragging = false;
    this.y = new Float64Array(this.segments + 1);
    this.yPrev = new Float64Array(this.segments + 1);
    this.envelope = new Float64Array(this.segments + 1);
    this.time = 0;
    this.pulseStart = options.leftMode === "pulse" ? 0 : null;
    this.resetReadings();
  }

  get speed() {
    return Math.sqrt(this.tension / this.mu); // m/s
  }

  /** Frecuencia del armónico n con ambos extremos fijos: f_n = n·v / (2L) */
  harmonic(n, ppm) {
    return (n * this.speed) / (2 * this.length / ppm);
  }

  resetReadings() {
    this.arrival = { tStart: null, tEnd: null };
    this.envelope && this.envelope.fill(0);
    this.maxProbe = 0;
  }

  /** Lanza un pulso gaussiano desde el extremo izquierdo */
  sendPulse(t) {
    this.leftMode = "pulse";
    this.pulseStart = t;
    this.arrival = { tStart: null, tEnd: null };
  }

  leftDisplacement(t) {
    if (this.leftMode === "sine") return this.amplitude * Math.sin(2 * Math.PI * this.frequency * t);
    if (this.leftMode === "pulse" && this.pulseStart !== null) {
      const s = this.pulseWidth;
      const tc = this.pulseStart + 3 * s;
      return this.amplitude * Math.exp(-((t - tc) * (t - tc)) / (s * s));
    }
    return 0;
  }

  /**
   * Coloca la cuerda directamente en el régimen estacionario forzado (sin transitorio) para el generador
   * senoidal y extremo derecho fijo: solución de y_tt + γ·y_t = v²·y_xx con y(0,t) = A·sen(ωt), y(L,t) = 0,
   * Y(x) = A·sen(k(L−x))/sen(kL) con k² = (ω² − iγω)/v² (k complejo por el amortiguamiento).
   */
  primeSteadyState(ppm) {
    if (this.leftMode !== "sine" || this.rightMode !== "fixed") return;
    const N = this.segments;
    const L = this.length / ppm;
    const dx = L / N;
    const v = this.speed;
    const dt = dx / v;
    const w = 2 * Math.PI * this.frequency;
    // k = sqrt((ω² − iγω)/v²)
    const re2 = (w * w) / (v * v), im2 = -(this.damping * w) / (v * v);
    const mod = Math.sqrt(Math.hypot(re2, im2));
    const arg = 0.5 * Math.atan2(im2, re2);
    const kr = mod * Math.cos(arg), ki = mod * Math.sin(arg);
    // sen(a + ib) = sen a·cosh b + i·cos a·senh b
    const csin = (a, b) => [Math.sin(a) * Math.cosh(b), Math.cos(a) * Math.sinh(b)];
    const [dr, di] = csin(kr * L, ki * L);
    const dd = dr * dr + di * di;
    if (dd < 1e-12) return;
    for (let i = 0; i <= N; i++) {
      const u = L - i * dx;
      const [nr, ni] = csin(kr * u, ki * u);
      // Y = A·(n/d)
      const Yr = (this.amplitude * (nr * dr + ni * di)) / dd;
      const Yi = (this.amplitude * (ni * dr - nr * di)) / dd;
      // y(t) = Im(Y·e^{iωt}) = Yr·sen ωt + Yi·cos ωt
      this.y[i] = Yi;                                            // t = 0
      this.yPrev[i] = Yr * Math.sin(-w * dt) + Yi * Math.cos(-w * dt); // t = −Δt
      this.envelope[i] = Math.hypot(Yr, Yi);
    }
    this.y[N] = 0;
    this.yPrev[N] = 0;
    this._acc = 0;
    this._tInt = 0;
    this._dtInt = dt;
  }

  saveState() {
    return { y: Float64Array.from(this.y), yPrev: Float64Array.from(this.yPrev), time: this.time, pulseStart: this.pulseStart, leftMode: this.leftMode, acc: this._acc, tInt: this._tInt };
  }

  restoreState(st) {
    if (!st || st.y.length !== this.y.length) return;
    this.y.set(st.y);
    this.yPrev.set(st.yPrev);
    this.time = st.time;
    this.pulseStart = st.pulseStart;
    this.leftMode = st.leftMode;
    this._acc = st.acc;
    this._tInt = st.tInt;
  }

  /**
   * Avance temporal con número de Courant C = v·Δt/Δx = 1 exacto: con esa elección el esquema centrado
   * de la ecuación de onda reproduce exactamente la solución de d'Alembert en la malla (sin dispersión
   * ni atenuación numéricas: los pulsos conservan su forma y las resonancias caen en f_n = n·v/2L).
   * Un acumulador de tiempo desacopla el paso interno Δt = Δx/v del sub-paso del motor.
   */
  onSubStep(engine, t, subDt) {
    const ppm = engine.pixelsPerMeter;
    this._ppm = ppm;
    const N = this.segments;
    const dx = this.length / ppm / N;
    const dt = dx / this.speed;
    this._dtInt = dt;
    // Amortiguamiento viscoso γ·∂y/∂t discretizado de forma centrada (estable para cualquier γ ≥ 0)
    const h = 0.5 * this.damping * dt;
    const inv = 1 / (1 + h);
    const y = this.y;
    const yp = this.yPrev;
    const next = this._next || (this._next = new Float64Array(N + 1));
    if (this._acc === undefined || this._tInt === undefined) {
      this._acc = 0;
      this._tInt = t - subDt;
    }
    this._acc += subDt;
    const thr = 0.3 * this.amplitude;
    let guard = 0;
    while (this._acc >= dt - 1e-12 && guard++ < 10000) {
      this._acc -= dt;
      this._tInt += dt;
      const tNow = this._tInt;
      for (let i = 1; i < N; i++) {
        next[i] = (y[i + 1] + y[i - 1] - (1 - h) * yp[i]) * inv;
      }
      // Extremo izquierdo: generador (posición impuesta) o fijo
      next[0] = this.leftMode === "fixed" ? 0 : this.leftDisplacement(tNow);
      // Extremo derecho
      if (this.rightMode === "fixed") {
        next[N] = 0;
      } else if (this.rightMode === "free") {
        // Extremo libre (anillo sin rozamiento en una barra): ∂y/∂x = 0 ⇒ imagen especular
        next[N] = (2 * y[N - 1] - (1 - h) * yp[N]) * inv;
      } else {
        // Extremo absorbente (condición de Mur con C = 1): la onda sale sin reflejarse
        next[N] = y[N - 1];
      }
      yp.set(y);
      y.set(next);
      // Llegada del pulso (instantes con la resolución del paso interno)
      if (this.leftMode === "pulse") {
        // El cruce del umbral se interpola linealmente dentro del paso interno
        const cross = (a, b) => tNow - dt * (Math.abs(b) - thr) / Math.max(1e-12, Math.abs(b) - Math.abs(a));
        // Detectores de paso del frente del pulso (umbral 0.3·A) al 10 % y al 75 % de la cuerda: lejos del
        // generador y del extremo derecho, donde el pulso reflejado se superpondría al incidente y retrasaría
        // el cruce (error que crecía con la tensión, porque el pulso se alarga: ancho ≈ v·Δt_pulso)
        const [iS, iE] = this.detectorCells();
        if (this.arrival.tStart === null && Math.abs(y[iS]) > thr) this.arrival.tStart = cross(yp[iS], y[iS]);
        if (this.arrival.tStart !== null && this.arrival.tEnd === null && Math.abs(y[iE]) > thr) this.arrival.tEnd = cross(yp[iE], y[iE]);
      }
    }
    this.time = t;

    // Envolvente de amplitud (patrón estacionario)
    const decay = Math.exp(-subDt / 1.5);
    for (let i = 0; i <= N; i++) {
      const a = Math.abs(y[i]);
      this.envelope[i] = a > this.envelope[i] ? a : this.envelope[i] * decay;
    }
  }

  /** Elongación mostrada en el punto i, interpolada entre pasos internos (movimiento fluido) */
  displayY(i) {
    const dt = this._dtInt || 1;
    const f = Math.max(0, Math.min(1, (this._acc || 0) / dt));
    // El estado y corresponde al instante t_int; se muestra t_int + acc extrapolando con la velocidad de malla
    return this.y[i] + f * (this.y[i] - this.yPrev[i]);
  }

  /** Velocidad de propagación medida con el pulso entre las celdas 2 y N−10: v = (L − 12Δx) / Δt */
  /** Celdas de los dos detectores de paso del pulso (10 % y 75 % de la longitud) */
  detectorCells() {
    const N = this.segments;
    return [Math.max(2, Math.round(0.1 * N)), Math.round(0.75 * N)];
  }

  /** Rapidez medida: distancia entre detectores / tiempo entre los pasos del frente del pulso */
  measuredSpeed(ppm) {
    const a = this.arrival;
    if (a.tStart === null || a.tEnd === null || a.tEnd <= a.tStart) return null;
    const L = this.length / ppm;
    const [iS, iE] = this.detectorCells();
    return (L * (iE - iS)) / this.segments / (a.tEnd - a.tStart);
  }

  /** Posiciones de los nodos medidos (mínimos locales de la envolvente) en m desde el extremo izquierdo */
  measuredNodes(ppm) {
    const env = this.envelope;
    const N = this.segments;
    let max = 0;
    for (let i = 0; i <= N; i++) max = Math.max(max, env[i]);
    if (max < 1e-4) return [];
    const nodes = [];
    for (let i = 2; i < N - 1; i++) {
      if (env[i] <= env[i - 1] && env[i] <= env[i + 1] && env[i] < 0.25 * max) {
        if (nodes.length === 0 || i - nodes[nodes.length - 1] > 3) nodes.push(i);
      }
    }
    return nodes.map((i) => (i / N) * this.length / ppm);
  }

  /** Energía de la onda: cinética ½μΣv²Δx + elástica ½TΣ(Δy)²/Δx */
  energy(ppm) {
    const N = this.segments;
    const dx = this.length / ppm / N;
    const dt = this._dtInt || dx / this.speed;
    let ek = 0;
    let ep = 0;
    for (let i = 0; i <= N; i++) {
      const vy = (this.y[i] - this.yPrev[i]) / dt;
      ek += 0.5 * this.mu * vy * vy * dx;
      if (i < N) {
        // Energía discreta que el esquema conserva exactamente: producto de las pendientes en t y t − Δt
        const d = this.y[i + 1] - this.y[i];
        const dp = this.yPrev[i + 1] - this.yPrev[i];
        ep += (0.5 * this.tension * d * dp) / dx;
      }
    }
    return { ek, ep, total: ek + ep };
  }

  pointAt(i, ppm) {
    return new Vector2D(this.x0 + (i / this.segments) * this.length, this.y0 - this.displayY(i) * ppm);
  }

  // --- Tabla / gráfica ---
  getColumns() {
    return [
      { key: "t", label: "t (s)", align: "center" },
      { key: "yp", label: "y en la sonda (m)", align: "right" },
      { key: "y0", label: "y en el generador (m)", align: "right" },
      { key: "ew", label: "E_onda (J)", align: "right" }
    ];
  }

  getValues(t, engine) {
    const ppm = engine.pixelsPerMeter;
    const i = Math.round(this.probe * this.segments);
    return {
      t: t.toFixed(2),
      yp: this.y[i].toFixed(4),
      y0: this.y[0].toFixed(4),
      ew: this.energy(ppm, engine._subDt).total.toFixed(4)
    };
  }

  // --- Interacción: arrastrar el cuerpo, o pulsar la cuerda (perfil triangular) ---
  /** Punto de la sonda (en coordenadas del mundo) */
  probePoint(ppm = this._ppm || 100) {
    return this.pointAt(Math.round(this.probe * this.segments), ppm);
  }

  hitTest(p, k = 1) {
    if (p.x < this.x0 - 30 * k || p.x > this.x0 + this.length + 30 * k) return null;
    // La sonda (punto naranja) se arrastra a lo largo de la cuerda
    const pp = this.probePoint();
    if (Math.hypot(p.x - pp.x, p.y - pp.y) <= 9 * k) return "probe";
    if (Math.abs(p.x - this.x0) <= 22 * k && Math.abs(p.y - this.y0) <= 30 * k) return "body";
    if (p.x > this.x0 + 8 && p.x < this.x0 + this.length - 4) {
      const i = Math.round(((p.x - this.x0) / this.length) * this.segments);
      const ppm = this._ppm || 100;
      if (Math.abs(p.y - (this.y0 - this.y[i] * ppm)) <= 10 * k) return "pluck";
    }
    if (Math.abs(p.x - (this.x0 + this.length)) <= 16 * k && Math.abs(p.y - this.y0) <= 30 * k) return "body";
    return null;
  }

  beginDrag() {
    return { x0: this.x0, y0: this.y0 };
  }

  applyDrag(handle, p, delta, state, engine) {
    const ppm = engine.pixelsPerMeter;
    const sheet = engine.sheet;
    if (handle === "probe") {
      // Mover la sonda: sólo cambia el punto donde se mide (fracción de L entre 2 % y 98 %)
      this.probe = Math.max(0.02, Math.min(0.98, (p.x - this.x0) / this.length));
      return;
    }
    if (handle === "pluck") {
      // Perfil triangular con vértice en el puntero y extremos en reposo; velocidad inicial nula
      const N = this.segments;
      const iPeak = Math.max(1, Math.min(N - 1, Math.round(((p.x - this.x0) / this.length) * N)));
      const yPeak = Math.max(-1.5, Math.min(1.5, (this.y0 - p.y) / ppm));
      for (let i = 0; i <= N; i++) {
        let v;
        if (i <= iPeak) v = (yPeak * i) / iPeak;
        else v = this.rightMode === "fixed" ? (yPeak * (N - i)) / (N - iPeak) : yPeak;
        this.y[i] = v;
        this.yPrev[i] = v;
      }
      if (this.leftMode !== "fixed") this.leftMode = "fixed";
      this.y[0] = 0;
      this.yPrev[0] = 0;
    } else {
      this.x0 = engine.clampX(state.x0 + delta.x, 20, this.length + 10);
      this.y0 = engine.clampY(state.y0 + delta.y, 60, 60);
    }
  }

  setRest() {
    this.y.fill(0);
    this.yPrev.fill(0);
    this.envelope.fill(0);
    this._acc = undefined;
    this._tInt = undefined;
  }
}

/* ==========================================================================
   CUBETA DE ONDAS (2D)
   ========================================================================== */
const RIPPLE_MODES = {
  two_sources: "Dos fuentes puntuales",
  one_source: "Una fuente puntual",
  double_slit: "Onda plana + doble rendija",
  single_slit: "Onda plana + rendija simple"
};

class RippleTank {
  constructor(options = {}) {
    this.id = options.id || generateId("ripple");
    this.type = "ripple";
    this.x = options.x !== undefined ? options.x : 300;
    this.y = options.y !== undefined ? options.y : 150;
    this.width = options.width !== undefined ? options.width : 800;
    this.height = options.height !== undefined ? options.height : 600;
    this.cell = 4; // px por celda
    this.speed = options.speed !== undefined ? options.speed : 1.2;       // c (m/s)
    this.frequency = options.frequency !== undefined ? options.frequency : 3.0; // Hz
    this.amplitude = 1.0;
    this.mode = options.mode || "two_sources";
    this.separation = options.separation !== undefined ? options.separation : 0.8; // d (m)
    this.slitWidth = options.slitWidth !== undefined ? options.slitWidth : 0.08;   // a (m)
    this.phase = options.phase !== undefined ? options.phase : 0; // desfase de la 2ª fuente (rad)
    this.showIntensity = options.showIntensity !== undefined ? options.showIntensity : false;
    this.showTheory = options.showTheory !== undefined ? options.showTheory : true;
    this.isDragging = false;
    this.allocate();
  }

  allocate() {
    this.nx = Math.max(20, Math.floor(this.width / this.cell));
    this.ny = Math.max(20, Math.floor(this.height / this.cell));
    const n = this.nx * this.ny;
    this.u = new Float32Array(n);
    this.uPrev = new Float32Array(n);
    this.uNext = new Float32Array(n);
    this.intensity = new Float32Array(n);
    this.wall = new Uint8Array(n);
    this.time = 0;
    this.buildDamping();
    this.buildWalls();
  }

  /** Capa absorbente en los bordes (evita reflexiones en las paredes de la cubeta) */
  buildDamping() {
    const { nx, ny } = this;
    const layer = 14;
    this.damp = new Float32Array(nx * ny);
    for (let j = 0; j < ny; j++) {
      for (let i = 0; i < nx; i++) {
        // Capa absorbente («playa») en los cuatro bordes; la onda plana nace justo dentro de la izquierda
        const dd = Math.min(i, j, nx - 1 - i, ny - 1 - j);
        this.damp[j * nx + i] = dd < layer ? 0.35 * Math.pow(1 - dd / layer, 2) : 0;
      }
    }
  }

  /** Columna de la fuente de la onda plana: justo dentro de la capa absorbente izquierda */
  get planeSourceCol() {
    return 16;
  }

  /** Ganancia de la fuente suave para que la onda plana tenga amplitud ≈ la de las fuentes puntuales */
  get planeGain() {
    // La amplitud de una fuente suave crece como g/ω: g ∝ ω deja la onda plana con amplitud ≈ 1
    return this._planeGain !== undefined ? this._planeGain : 0.8 * 2 * Math.PI * this.frequency;
  }

  /** Columna del obstáculo con rendijas (modo onda plana) */
  get barrierCol() {
    return Math.round(this.nx * 0.3);
  }

  buildWalls() {
    this.wall.fill(0);
    if (this.mode !== "double_slit" && this.mode !== "single_slit") return;
    const { nx, ny } = this;
    const ppmCell = this.cell / 100; // m por celda (escala de 100 px/m)
    const col = this.barrierCol;
    const cy = ny / 2;
    const halfA = Math.max(1, Math.round(this.slitWidth / ppmCell / 2));
    const halfD = Math.round(this.separation / ppmCell / 2);
    for (let j = 0; j < ny; j++) {
      let open = false;
      if (this.mode === "single_slit") open = Math.abs(j - cy) <= halfA;
      else open = Math.abs(j - (cy - halfD)) <= halfA || Math.abs(j - (cy + halfD)) <= halfA;
      if (!open) {
        this.wall[j * nx + col] = 1;
        this.wall[j * nx + col + 1] = 1;
      }
    }
  }

  setMode(mode) {
    this.mode = mode;
    this.buildDamping();
    this.buildWalls();
    this.clear();
  }

  clear() {
    this.u.fill(0);
    this.uPrev.fill(0);
    this.intensity.fill(0);
    this.time = 0;
  }

  resetReadings() {}

  get wavelength() {
    return this.speed / this.frequency; // m
  }

  /** Posición de las fuentes puntuales (celdas) */
  sourceCells() {
    const ppmCell = this.cell / 100;
    const cx = Math.round(this.nx * 0.2);
    const cy = this.ny / 2;
    const half = this.separation / ppmCell / 2;
    if (this.mode === "one_source") return [{ i: cx, j: Math.round(cy), phase: 0 }];
    if (this.mode === "two_sources") {
      return [
        { i: cx, j: Math.round(cy - half), phase: 0 },
        { i: cx, j: Math.round(cy + half), phase: this.phase }
      ];
    }
    return [];
  }

  /** Avance temporal por fotograma, con sub-pasos que respetan c·Δt/Δx ≤ 0.5 */
  onFrame(engine, dt) {
    const dxm = this.cell / engine.pixelsPerMeter;
    const k = Math.max(1, Math.ceil((this.speed * dt) / (0.5 * dxm)));
    const h = dt / k;
    const C2 = (this.speed * h / dxm) * (this.speed * h / dxm);
    const { nx, ny, u, uPrev, uNext, damp, wall } = this;
    const sources = this.sourceCells();
    const plane = this.mode === "double_slit" || this.mode === "single_slit";
    const w = 2 * Math.PI * this.frequency;
    for (let s = 0; s < k; s++) {
      this.time += h;
      for (let j = 1; j < ny - 1; j++) {
        const row = j * nx;
        for (let i = 1; i < nx - 1; i++) {
          const id = row + i;
          if (wall[id]) { uNext[id] = 0; continue; }
          const lap = u[id - 1] + u[id + 1] + u[id - nx] + u[id + nx] - 4 * u[id];
          const d = damp[id];
          uNext[id] = (2 * u[id] - (1 - d) * uPrev[id] + C2 * lap) / (1 + d);
        }
      }
      // Fuentes: desplazamiento impuesto u = A·sen(ωt + φ)
      for (const src of sources) {
        const id = src.j * nx + src.i;
        if (id > 0 && id < nx * ny) uNext[id] = this.amplitude * Math.sin(w * this.time + src.phase);
      }
      if (plane) {
        // Fuente «suave»: suma la onda en lugar de imponerla, así lo que rebota en la barrera la atraviesa
        // y se absorbe en la playa del borde izquierdo (no queda atrapado entre la fuente y las rendijas)
        const i0 = this.planeSourceCol;
        const g = this.planeGain * this.amplitude * Math.sin(w * this.time);
        for (let j = 1; j < ny - 1; j++) uNext[j * nx + i0] += g * h;
      }
      this.uPrev.set(u);
      u.set(uNext);
    }
    // Intensidad media temporal ⟨u²⟩ (media móvil exponencial, τ ≈ 1.5 s)
    const a = Math.min(1, dt / 1.5);
    const I = this.intensity;
    for (let id = 0; id < nx * ny; id++) I[id] += a * (u[id] * u[id] - I[id]);
  }

  /** Ángulos (rad) de los máximos de interferencia d·senθ = mλ, o mínimos de difracción a·senθ = mλ */
  theoryAngles() {
    const lam = this.wavelength;
    const out = [];
    if (this.mode === "single_slit") {
      for (let m = 1; m <= 4; m++) {
        const s = (m * lam) / this.slitWidth;
        if (s < 1) { out.push({ m, th: Math.asin(s), kind: "min" }); out.push({ m: -m, th: -Math.asin(s), kind: "min" }); }
      }
      return out;
    }
    if (this.mode === "one_source") return out;
    for (let m = 0; m <= 6; m++) {
      const s = (m * lam - (this.mode === "two_sources" ? (this.phase / (2 * Math.PI)) * lam : 0)) / this.separation;
      if (Math.abs(s) < 1) {
        out.push({ m, th: Math.asin(s), kind: "max" });
        if (m > 0) {
          const s2 = (-m * lam - (this.mode === "two_sources" ? (this.phase / (2 * Math.PI)) * lam : 0)) / this.separation;
          if (Math.abs(s2) < 1) out.push({ m: -m, th: Math.asin(s2), kind: "max" });
        }
      }
    }
    return out;
  }

  /** Punto de origen (px) de las líneas teóricas: punto medio de las fuentes o de las rendijas */
  theoryOrigin() {
    const col = this.mode === "two_sources" || this.mode === "one_source" ? Math.round(this.nx * 0.2) : this.barrierCol + 1;
    return new Vector2D(this.x + col * this.cell, this.y + (this.ny / 2) * this.cell);
  }

  hitTest(p, k = 1) {
    const cx = this.x + this.width;
    const cy = this.y + this.height;
    if (Math.abs(p.x - cx) <= 10 * k && Math.abs(p.y - cy) <= 10 * k) return "resize";
    if (p.x >= this.x - 6 * k && p.x <= cx + 6 * k && p.y >= this.y - 6 * k && p.y <= cy + 6 * k) {
      const edge = Math.abs(p.x - this.x) <= 8 * k || Math.abs(p.x - cx) <= 8 * k || Math.abs(p.y - this.y) <= 8 * k || Math.abs(p.y - cy) <= 8 * k;
      return edge ? "body" : "inside";
    }
    return null;
  }

  beginDrag() {
    return { x: this.x, y: this.y, width: this.width, height: this.height };
  }

  applyDrag(handle, p, delta, state, engine) {
    const L = engine.limits();
    if (handle === "resize") {
      const w = Math.max(200, Math.min(L.maxX - this.x, state.width + delta.x));
      const h = Math.max(160, Math.min(L.maxY - this.y, state.height + delta.y));
      if (Math.abs(w - this.width) >= this.cell || Math.abs(h - this.height) >= this.cell) {
        this.width = w;
        this.height = h;
        this.allocate();
      }
    } else if (handle === "body" || handle === "inside") {
      this.x = engine.clampX(state.x + delta.x, 0, this.width);
      this.y = engine.clampY(state.y + delta.y, 0, this.height);
    }
  }
}

/**
 * Medición: ángulos (°) de los máximos (o mínimos) de la intensidad media ⟨u²⟩ a lo largo de un arco
 * de radio R centrado en el origen de las líneas teóricas. Ángulo positivo = por encima del eje.
 */
RippleTank.prototype.measureAngles = function (Rpx, kind = "max") {
  const o = this.theoryOrigin();
  const samples = [];
  for (let deg = -84; deg <= 84; deg += 0.5) {
    const th = (deg * Math.PI) / 180;
    const x = o.x + Rpx * Math.cos(th);
    const y = o.y - Rpx * Math.sin(th);
    const i = Math.floor((x - this.x) / this.cell);
    const j = Math.floor((y - this.y) / this.cell);
    if (i < 16 || j < 16 || i >= this.nx - 16 || j >= this.ny - 16) { samples.push(null); continue; }
    samples.push({ deg, I: this.intensity[j * this.nx + i] });
  }
  const valid = samples.filter(Boolean);
  if (valid.length < 5) return [];
  const maxI = Math.max(...valid.map((s) => s.I));
  if (!(maxI > 1e-6)) return [];
  const out = [];
  for (let k = 2; k < samples.length - 2; k++) {
    const a = samples[k - 2], b = samples[k - 1], c = samples[k], d = samples[k + 1], e = samples[k + 2];
    if (!a || !b || !c || !d || !e) continue;
    if (kind === "max" && c.I >= b.I && c.I >= d.I && c.I >= a.I && c.I >= e.I && c.I > 0.35 * maxI) out.push(c.deg);
    if (kind === "min" && c.I <= b.I && c.I <= d.I && c.I <= a.I && c.I <= e.I && c.I < 0.3 * maxI) out.push(c.deg);
  }
  // Fusiona picos contiguos (meseta discretizada) en su valor medio
  const merged = [];
  for (const deg of out) {
    const last = merged[merged.length - 1];
    if (last && deg - last.max <= 2.5) { last.max = deg; last.sum += deg; last.n++; } else merged.push({ max: deg, sum: deg, n: 1 });
  }
  return merged.map((m) => { const v = m.sum / m.n; return Math.abs(v) < 1 ? 0 : v; });
};


/* ==========================================================================
   FILE: js/lab_capacitor.js
   ========================================================================== */
/**
 * ============================================================================
 * lab_capacitor.js — Capacitor de placas paralelas y capacímetro digital
 *
 * Modelo físico:  C = κ·ε₀·A / d   (placas ideales, sin efectos de borde)
 *   - A: área de cada placa, d: separación, κ: constante dieléctrica del material.
 *   - Como en los materiales reales, κ de cada dieléctrico varía un poco de una
 *     muestra a otra: al cargar la página se sortea un valor dentro de ±4 % del
 *     valor de tabla (el aire es prácticamente exacto). Así κ se *mide*.
 *
 * Capacímetro: pantalla de 3½ dígitos (máx. 1999 cuentas) con selector de escala.
 *   - Resolución = fondo de escala / 2000. La lectura se redondea a esa resolución.
 *   - Si C supera el fondo de escala, la pantalla muestra «1» (fuera de escala).
 *   - La mejor lectura es la de la escala más pequeña que no se satura.
 * ============================================================================
 */

const EPS0 = 8.8541878128e-12; // F/m

/** Dieléctricos disponibles: valor de tabla de κ e intervalo típico */
const DIELECTRICS = [
  { key: "air", name: "Aire", k: 1.0006, typical: "1.0006", color: null },
  { key: "mica", name: "Mica", k: 5.4, typical: "5–7", color: "rgba(176, 143, 96, 0.55)" },
  { key: "paper", name: "Papel", k: 3.5, typical: "2–4", color: "rgba(235, 228, 205, 0.85)" },
  { key: "paraffin", name: "Parafina", k: 2.2, typical: "2.0–2.5", color: "rgba(250, 240, 200, 0.75)" },
  { key: "porcelain", name: "Porcelana", k: 6.0, typical: "5–7", color: "rgba(225, 232, 240, 0.9)" },
  { key: "glass", name: "Vidrio", k: 5.6, typical: "4.7–7", color: "rgba(150, 200, 210, 0.45)" }
];

/** Escalas del capacímetro (fondo de escala en faradios); índice -1 = apagado */
const METER_RANGES = [
  { label: "200p", fs: 200e-12, unit: "pF", mult: 1e12, dec: 1 },
  { label: "2000p", fs: 2000e-12, unit: "pF", mult: 1e12, dec: 0 },
  { label: "20n", fs: 20e-9, unit: "nF", mult: 1e9, dec: 2 },
  { label: "200n", fs: 200e-9, unit: "nF", mult: 1e9, dec: 1 },
  { label: "2µ", fs: 2e-6, unit: "µF", mult: 1e6, dec: 3 },
  { label: "20µ", fs: 20e-6, unit: "µF", mult: 1e6, dec: 2 },
  { label: "200µ", fs: 200e-6, unit: "µF", mult: 1e6, dec: 1 }
];

// Valores de κ de esta sesión (una «muestra» de cada material por carga de página)
let SESSION_K = null;
function sessionK() {
  if (!SESSION_K) {
    SESSION_K = {};
    for (const d of DIELECTRICS) {
      SESSION_K[d.key] = d.key === "air" ? d.k : +(d.k * (1 + (Math.random() * 2 - 1) * 0.04)).toFixed(3);
    }
  }
  return SESSION_K;
}

const AREA_MIN = 1000; // mm²
const AREA_MAX = 50000;
const GAP_MIN = 0.5; // mm
const GAP_MAX = 10;

class ParallelPlateCapacitor {
  constructor(options = {}) {
    this.id = options.id || `capacitor_${Math.random().toString(36).slice(2, 9)}`;
    this.type = "capacitor";
    this.position = options.position ? options.position.clone() : new Vector2D(700, 430);
    this.areaMM2 = options.areaMM2 !== undefined ? options.areaMM2 : 5000;
    this.gapMM = options.gapMM !== undefined ? options.gapMM : 0.5;
    this.dielectric = options.dielectric || "air";
    this.rangeIndex = options.rangeIndex !== undefined ? options.rangeIndex : -1; // -1 = OFF
    // κ propios (para pruebas reproducibles); si no, los de la sesión
    this.kTable = options.kValues || null;
    this.isDragging = false;
  }

  /** Datos del dieléctrico actual */
  get material() {
    return DIELECTRICS.find((d) => d.key === this.dielectric) || DIELECTRICS[0];
  }

  /** κ real de la muestra (no se muestra: se obtiene midiendo) */
  get kappa() {
    const t = this.kTable || sessionK();
    return t[this.dielectric] !== undefined ? t[this.dielectric] : this.material.k;
  }

  /** Capacitancia real C = κ·ε₀·A/d (F) */
  capacitance() {
    return (this.kappa * EPS0 * this.areaMM2 * 1e-6) / (this.gapMM * 1e-3);
  }

  /** Capacitancia teórica con el κ de tabla (F) */
  nominalCapacitance(k = this.material.k) {
    return (k * EPS0 * this.areaMM2 * 1e-6) / (this.gapMM * 1e-3);
  }

  /** Escala más pequeña que no se satura (índice) */
  bestRange() {
    const C = this.capacitance();
    for (let i = 0; i < METER_RANGES.length; i++) {
      const r = METER_RANGES[i];
      if (Math.round(C / (r.fs / 2000)) <= 1999) return i;
    }
    return METER_RANGES.length - 1;
  }

  /**
   * Lectura del capacímetro: { off, over, value (en la unidad de la escala), farads, text, unit }
   */
  reading() {
    if (this.rangeIndex < 0) return { off: true, over: false, value: null, farads: null, text: "", unit: "" };
    const r = METER_RANGES[this.rangeIndex];
    const counts = Math.round(this.capacitance() / (r.fs / 2000));
    if (counts > 1999) return { off: false, over: true, value: null, farads: null, text: "1", unit: r.unit };
    const farads = counts * (r.fs / 2000);
    const value = farads * r.mult;
    return { off: false, over: false, value, farads, text: value.toFixed(r.dec), unit: r.unit };
  }

  setRange(i) {
    this.rangeIndex = Math.max(-1, Math.min(METER_RANGES.length - 1, i));
  }

  /* ---------------- Geometría del dibujo (coordenadas de mundo) ---------------- */

  /** Lado dibujado de las placas (px): crece con √A */
  plateSide() {
    const f = (Math.sqrt(this.areaMM2) - Math.sqrt(AREA_MIN)) / (Math.sqrt(AREA_MAX) - Math.sqrt(AREA_MIN));
    return 70 + 130 * Math.max(0, Math.min(1, f));
  }

  /** Separación dibujada (px): proporcional a d (escala exagerada) */
  plateGap() {
    return 10 + 11 * this.gapMM;
  }

  /** Centros del capacitor y del capacímetro */
  layout() {
    const p = this.position;
    return {
      cap: new Vector2D(p.x - 170, p.y - 10),
      meter: new Vector2D(p.x + 150, p.y),
      meterW: 190,
      meterH: 300
    };
  }

  /** Centro del selector y posición de cada marca de escala (OFF + escalas) */
  dialGeometry() {
    const { meter } = this.layout();
    const c = new Vector2D(meter.x, meter.y + 40);
    const R = 44;
    const labelR = 70;
    const n = METER_RANGES.length + 1; // + OFF
    const a0 = (205 * Math.PI) / 180;
    const a1 = (-25 * Math.PI) / 180;
    const marks = [];
    for (let i = 0; i < n; i++) {
      const a = a0 + ((a1 - a0) * i) / (n - 1);
      marks.push({ index: i - 1, angle: a, x: c.x + labelR * Math.cos(a), y: c.y - labelR * Math.sin(a) });
    }
    return { c, R, marks };
  }

  /** Bornes del capacímetro (COM y Cx) */
  terminals() {
    const { meter, meterH } = this.layout();
    const y = meter.y + meterH / 2 - 26;
    return { com: new Vector2D(meter.x - 32, y), cx: new Vector2D(meter.x + 32, y) };
  }

  /* ---------------- Interacción ---------------- */

  hitTest(p, k = 1) {
    const { cap, meter, meterW, meterH } = this.layout();
    const dial = this.dialGeometry();
    for (const m of dial.marks) {
      if (Math.hypot(p.x - m.x, p.y - m.y) <= 14 * Math.min(k, 1.4)) return `range:${m.index}`;
    }
    if (Math.hypot(p.x - dial.c.x, p.y - dial.c.y) <= dial.R) return "dial";
    if (Math.abs(p.x - meter.x) <= meterW / 2 && Math.abs(p.y - meter.y) <= meterH / 2) return "body";
    const s = this.plateSide();
    const g = this.plateGap();
    if (Math.abs(p.x - cap.x) <= g / 2 + s * 0.5 && Math.abs(p.y - cap.y) <= s * 0.75) return "body";
    return null;
  }

  /** Clic en una marca del selector: salta a esa escala. Devuelve true si se trató (no inicia arrastre) */
  onHandleClick(handle) {
    if (handle.startsWith("range:")) {
      this.setRange(parseInt(handle.slice(6), 10));
      return true;
    }
    return false; // la perilla ("dial") se gira arrastrando
  }

  /** Escala cuya marca está más cerca de la dirección del puntero desde el centro de la perilla */
  rangeFromPointer(p) {
    const D = this.dialGeometry();
    const a = Math.atan2(-(p.y - D.c.y), p.x - D.c.x);
    let best = D.marks[0];
    let bestD = Infinity;
    for (const m of D.marks) {
      let d = Math.abs(a - m.angle) % (2 * Math.PI);
      if (d > Math.PI) d = 2 * Math.PI - d;
      if (d < bestD) {
        bestD = d;
        best = m;
      }
    }
    return best.index;
  }

  /** Giro con la rueda del ratón: un paso por muesca (hacia arriba = escala mayor) */
  turnKnob(steps) {
    this.setRange(this.rangeIndex + steps);
  }

  beginDrag() {
    return { pos: this.position.clone(), moved: false, startRange: this.rangeIndex };
  }

  /** Al soltar: un clic sin giro sobre la perilla avanza una escala (y tras la última vuelve a OFF) */
  endDrag(handle, state) {
    if (handle === "dial" && state && !state.moved) {
      this.setRange(this.rangeIndex >= METER_RANGES.length - 1 ? -1 : this.rangeIndex + 1);
    }
  }

  applyDrag(handle, p, delta, state, engine) {
    if (handle === "dial") {
      // Girar la perilla: la escala sigue al ángulo del puntero (se encaja en cada posición)
      if (Math.hypot(delta.x, delta.y) > 3) state.moved = true;
      if (state.moved) this.setRange(this.rangeFromPointer(p));
      return;
    }
    if (handle !== "body") return;
    const x = state.pos.x + delta.x;
    const y = state.pos.y + delta.y;
    this.position.set(engine.clampX ? engine.clampX(x, 320) : x, engine.clampY ? engine.clampY(y, 170) : y);
  }
}


/* ==========================================================================
   FILE: js/reference_frame.js
   ========================================================================== */
/**
 * ============================================================================
 * reference_frame.js — Sistema de Referencia Global Configurable
 * Centraliza las transformaciones de coordenadas, conversión píxeles/metros
 * en el Sistema Internacional (SI) y nivel cero de energía potencial gravitatoria.
 * ============================================================================
 */


class ReferenceFrame {
  constructor(engine, options = {}) {
    this.engine = engine;

    // Dimensiones de la hoja de trabajo técnica
    const sheetW = (engine && engine.sheet) ? engine.sheet.width : 1400;
    const sheetH = (engine && engine.sheet) ? engine.sheet.height : 900;

    // Origen de coordenadas (0, 0) en coordenadas de mundo (píxeles en la hoja técnica)
    // Por defecto: centrado horizontalmente y situado en la base técnica inferior (y = 750)
    const defaultX = options.originX !== undefined ? options.originX : Math.floor(sheetW / 2);
    const defaultY = options.originY !== undefined ? options.originY : Math.floor(sheetH / 2);

    this.origin = new Vector2D(defaultX, defaultY);

    // Escala métrica: cantidad de píxeles que equivalen a 1.0 metro (SI)
    this.pixelsPerMeter = options.pixelsPerMeter !== undefined ? options.pixelsPerMeter : (engine ? engine.pixelsPerMeter : 100);

    // Nivel cero de energía potencial gravitatoria (Datum line) en coordenadas de mundo (Y píxeles)
    // Por defecto: alineado exactamente con la altura del origen de coordenadas (y = 0 m)
    this.potentialZeroY = options.potentialZeroY !== undefined ? options.potentialZeroY : this.origin.y;

    // Visibilidad de elementos de referencia
    this.showAxes = options.showAxes !== undefined ? options.showAxes : true;
    this.showGrid = options.showGrid !== undefined ? options.showGrid : true;
    this.showPotentialZero = options.showPotentialZero !== undefined ? options.showPotentialZero : true;
    this.showCursorCoords = options.showCursorCoords !== undefined ? options.showCursorCoords : true;

    // Convención física clásica: +Y apunta hacia arriba (ascenso), +X hacia la derecha
    this.yAxisUp = options.yAxisUp !== undefined ? options.yAxisUp : true;

    // Estados de interacción directa en lienzo
    this.isDraggingOrigin = false;
    this.isDraggingDatum = false;
    this.isHoveredOrigin = false;
    this.isHoveredDatum = false;
    this.isSnappedDatum = false;
    this.snapLabel = null;

    // Tolerancias de interacción en pantalla (píxeles de mundo)
    this.originHandleRadius = 14;
    this.datumHandleTolerance = 8;
  }

  // ==========================================================================
  // TRANSFORMACIONES DE COORDENADAS (MUNDO PIXELS <-> FÍSICA METROS SI)
  // ==========================================================================

  /**
   * Convierte una coordenada X del mundo (px) a coordenada física X en metros
   */
  toPhysicalX(worldX) {
    const val = (worldX - this.origin.x) / this.pixelsPerMeter;
    return Math.abs(val) < 1e-4 ? 0 : val;
  }

  /**
   * Convierte una coordenada Y del mundo (px) a coordenada física Y en metros
   * Según convención estándar: +Y apunta hacia arriba
   */
  toPhysicalY(worldY) {
    const val = this.yAxisUp
      ? (this.origin.y - worldY) / this.pixelsPerMeter
      : (worldY - this.origin.y) / this.pixelsPerMeter;
    return Math.abs(val) < 1e-4 ? 0 : val;
  }

  /**
   * Convierte un vector de posición de mundo a Vector2D físico en metros (SI)
   */
  toPhysicalPos(worldVecOrX, worldY = null) {
    if (typeof worldVecOrX === "number") {
      return new Vector2D(
        this.toPhysicalX(worldVecOrX),
        this.toPhysicalY(worldY !== null ? worldY : 0)
      );
    }
    if (!worldVecOrX) return new Vector2D(0, 0);
    return new Vector2D(
      this.toPhysicalX(worldVecOrX.x),
      this.toPhysicalY(worldVecOrX.y)
    );
  }

  /**
   * Convierte una coordenada física X en metros a coordenada X de mundo (px)
   */
  toWorldX(physX) {
    return this.origin.x + physX * this.pixelsPerMeter;
  }

  /**
   * Convierte una coordenada física Y en metros a coordenada Y de mundo (px)
   */
  toWorldY(physY) {
    if (this.yAxisUp) {
      return this.origin.y - physY * this.pixelsPerMeter;
    }
    return this.origin.y + physY * this.pixelsPerMeter;
  }

  /**
   * Convierte un vector de posición física en metros a Vector2D de mundo (px)
   */
  toWorldPos(physVecOrX, physY = null) {
    if (typeof physVecOrX === "number") {
      return new Vector2D(
        this.toWorldX(physVecOrX),
        this.toWorldY(physY !== null ? physY : 0)
      );
    }
    if (!physVecOrX) return new Vector2D(this.origin.x, this.origin.y);
    return new Vector2D(
      this.toWorldX(physVecOrX.x),
      this.toWorldY(physVecOrX.y)
    );
  }

  /**
   * Convierte una distancia escalar en píxeles a metros
   */
  toPhysicalDist(pixelDist) {
    return pixelDist / this.pixelsPerMeter;
  }

  /**
   * Convierte una distancia escalar en metros a píxeles
   */
  toWorldDist(physDist) {
    return physDist * this.pixelsPerMeter;
  }

  /**
   * Convierte un vector velocidad en px/s a velocidad vectorial física en m/s (SI)
   */
  toPhysicalVel(worldVel) {
    if (!worldVel) return new Vector2D(0, 0);
    return new Vector2D(
      worldVel.x / this.pixelsPerMeter,
      (this.yAxisUp ? -worldVel.y : worldVel.y) / this.pixelsPerMeter
    );
  }

  /**
   * Convierte un vector aceleración en px/s² a aceleración física en m/s² (SI)
   */
  toPhysicalAccel(worldAccel) {
    if (!worldAccel) return new Vector2D(0, 0);
    return new Vector2D(
      worldAccel.x / this.pixelsPerMeter,
      (this.yAxisUp ? -worldAccel.y : worldAccel.y) / this.pixelsPerMeter
    );
  }

  // ==========================================================================
  // ENERGÍA POTENCIAL GRAVITATORIA Y NIVEL DATUM (Ep = 0)
  // ==========================================================================

  /**
   * Altura física en metros de una coordenada Y respecto al nivel cero de energía potencial (Datum)
   * h > 0 si el cuerpo está por encima del nivel cero
   * h < 0 si el cuerpo está por debajo del nivel cero
   */
  getGravitationalHeight(worldY) {
    // En coordenadas de pantalla, menor Y es mayor altura (arriba)
    const val = (this.potentialZeroY - worldY) / this.pixelsPerMeter;
    return Math.abs(val) < 1e-4 ? 0 : val;
  }

  /**
   * Altura física en metros del nivel cero de energía potencial respecto al origen (0,0)
   */
  getPotentialZeroPhysical() {
    const val = this.toPhysicalY(this.potentialZeroY);
    return Math.abs(val) < 1e-4 ? 0 : val;
  }

  /**
   * Configura la altura física del nivel cero en metros respecto al origen
   */
  setPotentialZeroPhysical(yPhys) {
    if (Math.abs(yPhys) < 1e-4) {
      this.potentialZeroY = this.origin.y;
    } else {
      this.potentialZeroY = this.toWorldY(yPhys);
    }
  }

  /**
   * Configura directamente la posición en píxeles de mundo de la línea de nivel cero
   */
  setPotentialZeroY(yPx) {
    this.potentialZeroY = yPx;
  }

  /**
   * Alinea el nivel cero de energía potencial con el eje horizontal del origen (Y = 0)
   */
  alignPotentialZeroWithOrigin() {
    this.potentialZeroY = this.origin.y;
  }

  /**
   * Alinea el nivel cero de energía potencial con la base inferior de la hoja
   */
  alignPotentialZeroWithGround() {
    const sheetH = (this.engine && this.engine.sheet) ? this.engine.sheet.height : 900;
    const pad = (this.engine && this.engine.sheet) ? this.engine.sheet.padding : 20;
    this.potentialZeroY = sheetH - pad;
  }

  /**
   * Encuentra las coordenadas del punto más bajo alcanzable por un péndulo o cuerpo del sistema
   */
  findLowestSystemPoint(selectedEntity = null) {
    let lowest = null;

    if (selectedEntity && this.engine) {
      if (selectedEntity.type === "rod" || selectedEntity.type === "rope") {
        const pivot = selectedEntity.nodeA.isStatic ? selectedEntity.nodeA : (selectedEntity.nodeB.isStatic ? selectedEntity.nodeB : selectedEntity.nodeA);
        const bob = (pivot === selectedEntity.nodeA) ? selectedEntity.nodeB : selectedEntity.nodeA;
        const len = selectedEntity.length || Math.hypot(bob.position.x - pivot.position.x, bob.position.y - pivot.position.y);
        return { x: pivot.position.x, y: pivot.position.y + len };
      }
      if (selectedEntity.type === "body") {
        for (const conn of this.engine.connectors) {
          if ((conn.type === "rod" || conn.type === "rope") && (conn.nodeA === selectedEntity || conn.nodeB === selectedEntity)) {
            const pivot = (conn.nodeA === selectedEntity) ? conn.nodeB : conn.nodeA;
            const len = conn.length || Math.hypot(selectedEntity.position.x - pivot.position.x, selectedEntity.position.y - pivot.position.y);
            return { x: pivot.position.x, y: pivot.position.y + len };
          }
        }
        return { x: selectedEntity.position.x, y: selectedEntity.position.y };
      }
    }

    if (this.engine) {
      // Buscar cualquier péndulo en los conectores
      for (const conn of this.engine.connectors) {
        if (conn.type === "rod" || conn.type === "rope") {
          const pivot = conn.nodeA.isStatic ? conn.nodeA : (conn.nodeB.isStatic ? conn.nodeB : null);
          if (pivot) {
            const bob = (pivot === conn.nodeA) ? conn.nodeB : conn.nodeA;
            const len = conn.length || Math.hypot(bob.position.x - pivot.position.x, bob.position.y - pivot.position.y);
            const candY = pivot.position.y + len;
            if (!lowest || candY > lowest.y) {
              lowest = { x: pivot.position.x, y: candY };
            }
          }
        }
      }

      // Si no hay péndulos, buscar la masa más baja
      if (!lowest) {
        for (const node of this.engine.nodes) {
          if (!node.isStatic) {
            if (!lowest || node.position.y > lowest.y) {
              lowest = { x: node.position.x, y: node.position.y };
            }
          }
        }
      }
    }

    return lowest || { x: this.origin.x, y: this.origin.y };
  }

  /**
   * Alinea el nivel cero de energía potencial (Ep = 0) con el punto más bajo del péndulo o sistema
   */
  alignPotentialZeroWithLowestPoint(selectedEntity = null) {
    const pt = this.findLowestSystemPoint(selectedEntity);
    if (pt) {
      this.setPotentialZeroY(pt.y);
      return pt;
    }
    return null;
  }

  /**
   * Coloca el origen de coordenadas (0,0) en el punto más bajo del péndulo o sistema
   */
  alignOriginWithLowestPoint(selectedEntity = null) {
    const pt = this.findLowestSystemPoint(selectedEntity);
    if (pt) {
      this.setOrigin(pt.x, pt.y);
      return pt;
    }
    return null;
  }

  // ==========================================================================
  // CONFIGURACIÓN DE ORIGEN Y ESCALA MÉTRICA
  // ==========================================================================

  /**
   * Desplaza o establece el origen de coordenadas (0,0) en píxeles de mundo
   */
  setOrigin(x, y) {
    const sheetW = (this.engine && this.engine.sheet) ? this.engine.sheet.width : 1400;
    const sheetH = (this.engine && this.engine.sheet) ? this.engine.sheet.height : 900;
    const pad = (this.engine && this.engine.sheet) ? this.engine.sheet.padding : 20;

    // Limitar dentro de los bordes técnicos de la hoja (en la hoja infinita, sin límites)
    if (this.engine && this.engine.clampX) {
      this.origin.x = this.engine.clampX(x);
      this.origin.y = this.engine.sheet.infinite ? y : this.engine.clampY(y);
      return;
    }
    this.origin.x = Math.max(pad, Math.min(sheetW - pad, x));
    this.origin.y = Math.max(pad, Math.min(sheetH - pad, y));
  }

  /**
   * Centra el origen de coordenadas exactamente en la hoja técnica
   */
  centerOriginInSheet() {
    const sheetW = (this.engine && this.engine.sheet) ? this.engine.sheet.width : 1400;
    const sheetH = (this.engine && this.engine.sheet) ? this.engine.sheet.height : 900;
    this.setOrigin(Math.floor(sheetW / 2), Math.floor(sheetH / 2));
  }

  /**
   * Sitúa el origen en la esquina inferior izquierda técnica
   */
  setOriginBottomLeft() {
    const sheetH = (this.engine && this.engine.sheet) ? this.engine.sheet.height : 900;
    this.setOrigin(150, sheetH - 120);
  }

  /**
   * Alinea el origen de coordenadas con una entidad física dada (cuerpo, soporte o carro)
   */
  setOriginAtEntity(entity) {
    if (!entity || !entity.position) return;
    this.setOrigin(entity.position.x, entity.position.y);
  }

  /**
   * Modifica la escala de conversión píxeles por metro sin modificar posiciones de entidades
   */
  setPixelsPerMeter(ppm) {
    const val = Math.max(10, Math.min(500, ppm));
    this.pixelsPerMeter = val;
    if (this.engine) {
      this.engine.pixelsPerMeter = val;
      this.engine.gravity.set(0, this.engine.gravityVal * val);
    }
  }

  // ==========================================================================
  // INTERACCIÓN ESPACIAL (DETECCIÓN DE IMPACTO BAJO EL PUNTERO)
  // ==========================================================================

  /**
   * Verifica si un punto en coordenadas de mundo está sobre el manipulador del origen (0,0)
   */
  containsOriginPoint(point, margin = 4) {
    if (!this.showAxes) return false;
    return this.origin.dist(point) <= (this.originHandleRadius + margin);
  }

  /**
   * Verifica si un punto en coordenadas de mundo está sobre la línea o manija de nivel cero Ep=0
   */
  containsDatumLine(point, margin = 6) {
    if (!this.showPotentialZero) return false;
    const sheetW = (this.engine && this.engine.sheet) ? this.engine.sheet.width : 1400;
    const pad = (this.engine && this.engine.sheet) ? this.engine.sheet.padding : 20;

    // Verificar si está dentro de la franja horizontal de la hoja y cerca de la línea Y
    const infinite = this.engine && this.engine.sheet && this.engine.sheet.infinite;
    if (infinite || (point.x >= pad - 10 && point.x <= sheetW - pad + 10)) {
      return Math.abs(point.y - this.potentialZeroY) <= (this.datumHandleTolerance + margin);
    }
    return false;
  }

  // ==========================================================================
  // FORMATEO DE MAGNITUDES FÍSICAS EN EL SISTEMA INTERNACIONAL
  // ==========================================================================

  formatPosition(worldVec) {
    if (!worldVec) return "X: 0.00 m, Y: 0.00 m";
    const xM = this.toPhysicalX(worldVec.x);
    const yM = this.toPhysicalY(worldVec.y);
    return `X: ${xM >= 0 ? "+" : ""}${xM.toFixed(2)} m, Y: ${yM >= 0 ? "+" : ""}${yM.toFixed(2)} m`;
  }

  formatSpeed(worldVel) {
    if (!worldVel) return "0.00 m/s";
    const speed = worldVel.mag() / this.pixelsPerMeter;
    return `${speed.toFixed(2)} m/s`;
  }

  formatVelocityVector(worldVel) {
    if (!worldVel) return "vx: 0.00 m/s, vy: 0.00 m/s";
    const vPhys = this.toPhysicalVel(worldVel);
    return `vx: ${vPhys.x >= 0 ? "+" : ""}${vPhys.x.toFixed(2)} m/s, vy: ${vPhys.y >= 0 ? "+" : ""}${vPhys.y.toFixed(2)} m/s`;
  }

  formatAccelerationVector(worldAccel) {
    if (!worldAccel) return "ax: 0.00 m/s², ay: 0.00 m/s²";
    const aPhys = this.toPhysicalAccel(worldAccel);
    return `ax: ${aPhys.x >= 0 ? "+" : ""}${aPhys.x.toFixed(2)} m/s², ay: ${aPhys.y >= 0 ? "+" : ""}${aPhys.y.toFixed(2)} m/s²`;
  }
}


/* ==========================================================================
   FILE: js/lab_physics.js
   ========================================================================== */
/**
 * ============================================================================
 * lab_physics.js — Interacciones físicas del Laboratorio
 *  - Ley de Coulomb entre cargas puntuales           F = k·q₁·q₂ / r²
 *  - Gravitación universal con un astro central      F = G·M·m / r²
 *  - Empuje de Arquímedes y arrastre cuadrático      E = ρ·V·g,  F_d = ½ρ·C_d·A·v²
 *  - Choques entre masas con coeficiente de restitución e (conservan el momento lineal)
 *  - Energías potenciales asociadas y desglose de fuerzas (diagrama de cuerpo libre)
 * Convenciones: posiciones en px, fuerzas internas del motor en "N·ppm" (kg·px/s²).
 * ============================================================================
 */



const MICRO = 1e-6;

function isChargedNode(n) {
  return (n.type === "body" || n.type === "charge") && n.charge && Math.abs(n.charge) > 0;
}

/** Distancia efectiva (m) acotada al contacto de las superficies para evitar la singularidad r → 0 */
function effectiveDistance(a, b, ppm) {
  const d = a.position.dist(b.position);
  const rMin = ((a.radius || 10) + (b.radius || 10)) / ppm;
  return Math.max(d / ppm, rMin);
}

/**
 * Aplica las fuerzas de campo (eléctrico, gravitatorio central) y del fluido.
 * Devuelve la potencia disipada por el arrastre (W) para el balance energético.
 */
function applyLabForces(engine) {
  const ppm = engine.pixelsPerMeter;
  const nodes = engine.nodes;
  let dissPower = 0;

  // 1. Ley de Coulomb (pares de cargas, 3ª ley de Newton: fuerzas iguales y opuestas)
  const charged = nodes.filter(isChargedNode);
  for (let i = 0; i < charged.length; i++) {
    for (let j = i + 1; j < charged.length; j++) {
      const a = charged[i];
      const b = charged[j];
      if (a.isStatic && b.isStatic) continue;
      const delta = Vector2D.sub(b.position, a.position);
      const dPx = delta.mag();
      if (dPx < 1e-6) continue;
      const n = Vector2D.mult(delta, 1 / dPx);
      const r = effectiveDistance(a, b, ppm);
      const fN = (K_COULOMB * a.charge * MICRO * b.charge * MICRO) / (r * r); // + repulsión
      const fSim = fN * ppm;
      b.applyForce(Vector2D.mult(n, fSim));
      a.applyForce(Vector2D.mult(n, -fSim));
    }
  }

  // 2. Gravitación newtoniana hacia cada astro central
  const attractors = nodes.filter((n) => n.type === "attractor");
  if (attractors.length > 0) {
    for (const node of nodes) {
      if (node.isStatic || node.type === "slider") continue;
      for (const at of attractors) {
        const delta = Vector2D.sub(at.position, node.position);
        const dPx = delta.mag();
        if (dPx < 1e-6) continue;
        const n = Vector2D.mult(delta, 1 / dPx);
        const r = effectiveDistance(node, at, ppm);
        const fN = (at.mu * node.mass) / (r * r);
        node.applyForce(Vector2D.mult(n, fN * ppm));
      }
    }
  }

  // 3. Fluidos: empuje hidrostático y arrastre
  const tanks = engine.instruments.filter((i) => i.type === "fluid");
  if (tanks.length > 0) {
    const g = engine.gravityVal;
    const subDt = engine._subDt || 1 / 960;
    for (const node of nodes) {
      if (node.isStatic || node.isDragging || node.type !== "body") continue;
      const R = (node.radius || 20) / ppm;
      for (const tank of tanks) {
        const h = tank.depthOf(node, ppm);
        if (h <= 0) continue;
        const vSub = FluidTank.capVolume(h, R);
        const vTot = (4 / 3) * Math.PI * R * R * R;
        // Empuje: E = ρ_f · V_sumergido · g (vertical hacia arriba)
        const buoyN = tank.density * vSub * g;
        node.applyForce(new Vector2D(0, -buoyN * ppm));

        // Arrastre cuadrático proporcional a la fracción sumergida
        const vx = node.velocity.x / ppm;
        const vy = node.velocity.y / ppm;
        const speed = Math.hypot(vx, vy);
        if (speed > 1e-5) {
          const frac = vSub / vTot;
          const area = Math.PI * R * R * frac;
          let fD = 0.5 * tank.density * tank.dragCoeff * area * speed * speed;
          // El arrastre puede frenar pero nunca invertir el movimiento en un paso de integración
          const fMax = (node.mass * speed) / subDt;
          if (fD > fMax) fD = fMax;
          node.applyForce(new Vector2D((-vx / speed) * fD * ppm, (-vy / speed) * fD * ppm));
          dissPower += fD * speed;
        }
        break;
      }
    }
  }

  // 4. Campos eléctricos uniformes (placas paralelas): F = q·E. Se registra su potencia como trabajo externo
  let extPower = 0;
  const eRegions = engine.instruments.filter((i) => i.type === "efield");
  if (eRegions.length > 0) {
    for (const node of nodes) {
      if (node.type !== "body" || node.isStatic || node.isDragging || !node.charge) continue;
      for (const reg of eRegions) {
        if (!reg.contains(node.position)) continue;
        const fN = node.charge * MICRO * reg.magnitude;
        const fx = reg.dir.x * fN;
        const fy = reg.dir.y * fN;
        node.applyForce(new Vector2D(fx * ppm, fy * ppm));
        extPower += (fx * node.velocity.x + fy * node.velocity.y) / ppm;
      }
    }
  }
  engine._extPower = extPower;

  return dissPower;
}

/**
 * Fuerza de Lorentz magnética F = q·v × B aplicada como rotación exacta de la velocidad
 * (método de Boris): conserva |v| y la energía cinética, como corresponde a una fuerza que no realiza trabajo.
 * En ejes de pantalla (y hacia abajo) la velocidad gira con Ω = q·B_z/m.
 */
function applyMagneticRotation(engine, dt) {
  const bRegions = engine.instruments.filter((i) => i.type === "bfield");
  if (bRegions.length === 0) return;
  for (const node of engine.nodes) {
    if (node.type !== "body" || node.isStatic || node.isDragging || !node.charge) continue;
    let bz = 0;
    for (const reg of bRegions) if (reg.contains(node.position)) bz += reg.bz;
    if (bz === 0) continue;
    const phi = ((node.charge * MICRO * bz) / node.mass) * dt;
    const c = Math.cos(phi);
    const sn = Math.sin(phi);
    const vx = node.velocity.x;
    const vy = node.velocity.y;
    node.velocity.x = vx * c - vy * sn;
    node.velocity.y = vx * sn + vy * c;
  }
}

/** Campo magnético total B_z (T) en un punto */
function magneticFieldAt(engine, point) {
  let bz = 0;
  for (const reg of engine.instruments) if (reg.type === "bfield" && reg.contains(point)) bz += reg.bz;
  return bz;
}

/**
 * Energías potenciales adicionales del laboratorio (J)
 */
function computeLabPotentials(engine) {
  const ppm = engine.pixelsPerMeter;
  const nodes = engine.nodes;
  let electric = 0;
  let orbital = 0;
  let buoyancy = 0;

  const charged = nodes.filter(isChargedNode);
  for (let i = 0; i < charged.length; i++) {
    for (let j = i + 1; j < charged.length; j++) {
      const a = charged[i];
      const b = charged[j];
      if (a.isStatic && b.isStatic) continue;
      const r = effectiveDistance(a, b, ppm);
      electric += (K_COULOMB * a.charge * MICRO * b.charge * MICRO) / r;
    }
  }

  const attractors = nodes.filter((n) => n.type === "attractor");
  for (const at of attractors) {
    for (const node of nodes) {
      if (node.isStatic || node.type === "slider") continue;
      const r = effectiveDistance(node, at, ppm);
      orbital += (-at.mu * node.mass) / r;
    }
  }

  const tanks = engine.instruments.filter((i) => i.type === "fluid");
  if (tanks.length > 0) {
    for (const node of nodes) {
      if (node.isStatic || node.type !== "body") continue;
      const R = (node.radius || 20) / ppm;
      for (const tank of tanks) {
        const h = tank.depthOf(node, ppm);
        if (h <= 0) continue;
        buoyancy += FluidTank.buoyancyPotential(h, R, tank.density, engine.gravityVal);
        break;
      }
    }
  }

  return { electric, orbital, buoyancy };
}

/**
 * Choques entre masas (impulso con restitución e), con astros y cargas fijas (superficies rígidas)
 * y con las paredes de los tanques. Devuelve la energía cinética disipada (J).
 */
function resolveLabCollisions(engine) {
  const ppm = engine.pixelsPerMeter;
  const e = engine.restitution;
  let lost = 0;
  const nodes = engine.nodes;

  const kinetic = (n) => (n.isStatic || n.isDragging ? 0 : 0.5 * n.mass * n.velocity.magSq() / (ppm * ppm));

  const collidePair = (a, b) => {
    const delta = Vector2D.sub(b.position, a.position);
    const dist = delta.mag();
    const minD = (a.radius || 20) + (b.radius || 20);
    if (dist >= minD || dist < 1e-6) return;
    const wa = a.isStatic || a.isDragging ? 0 : a.invMass;
    const wb = b.isStatic || b.isDragging ? 0 : b.invMass;
    const wSum = wa + wb;
    if (wSum === 0) return;
    const n = Vector2D.mult(delta, 1 / dist);
    // Corrección de penetración suave (con tolerancia) para no inyectar energía en contactos persistentes
    const slop = 0.3;
    const overlap = Math.max(0, minD - dist - slop) * 0.6;
    if (overlap > 0) {
      if (wa > 0) a.position.sub(Vector2D.mult(n, overlap * (wa / wSum)));
      if (wb > 0) b.position.add(Vector2D.mult(n, overlap * (wb / wSum)));
    }

    const vRel = Vector2D.sub(b.velocity, a.velocity).dot(n);
    if (vRel < 0) {
      const before = kinetic(a) + kinetic(b);
      engine._impulseEvent = true; // choque en este sub-paso (las ligaduras pueden absorber energía)
      const J = (-(1 + e) * vRel) / wSum;
      if (wa > 0) a.velocity.sub(Vector2D.mult(n, J * wa));
      if (wb > 0) b.velocity.add(Vector2D.mult(n, J * wb));
      lost += Math.max(0, before - (kinetic(a) + kinetic(b)));
    }
  };

  // Pares conectados por varilla rígida no chocan entre sí (la varilla fija su distancia)
  const rodPairs = new Set();
  for (const c of engine.connectors) {
    if (c.type === "rod") {
      rodPairs.add(c.nodeA.id + "|" + c.nodeB.id);
      rodPairs.add(c.nodeB.id + "|" + c.nodeA.id);
    }
  }

  const bodies = nodes.filter((n) => n.type === "body");
  const solids = nodes.filter((n) => n.type === "attractor" || n.type === "charge");

  if (engine.collisionsEnabled) {
    for (let iter = 0; iter < 2; iter++) {
      for (let i = 0; i < bodies.length; i++) {
        for (let j = i + 1; j < bodies.length; j++) {
          if (rodPairs.has(bodies[i].id + "|" + bodies[j].id)) continue;
          collidePair(bodies[i], bodies[j]);
        }
      }
    }
  }
  for (const s of solids) {
    for (const b of bodies) collidePair(s, b);
  }

  // Paredes laterales de los tanques de fluido (los cuerpos no las atraviesan bajo el borde)
  const tanks = engine.instruments.filter((i) => i.type === "fluid");
  for (const tank of tanks) {
    const rimTop = tank.top - tank.rimHeight;
    for (const b of bodies) {
      if (b.isDragging || b.isStatic) continue;
      const r = b.radius || 20;
      if (b.position.y + r < rimTop) continue;
      const prevX = b.prevPosition ? b.prevPosition.x : b.position.x;
      const wasInside = prevX > tank.x && prevX < tank.x + tank.width;
      const before = kinetic(b);
      if (wasInside) {
        if (b.position.x - r < tank.x) {
          b.position.x = tank.x + r;
          if (b.velocity.x < 0) b.velocity.x = -b.velocity.x * e;
        } else if (b.position.x + r > tank.x + tank.width) {
          b.position.x = tank.x + tank.width - r;
          if (b.velocity.x > 0) b.velocity.x = -b.velocity.x * e;
        }
      } else if (b.position.y > rimTop) {
        if (b.position.x + r > tank.x && b.position.x < tank.x + tank.width / 2) {
          b.position.x = tank.x - r;
          if (b.velocity.x > 0) b.velocity.x = -b.velocity.x * e;
        } else if (b.position.x - r < tank.x + tank.width && b.position.x >= tank.x + tank.width / 2) {
          b.position.x = tank.x + tank.width + r;
          if (b.velocity.x < 0) b.velocity.x = -b.velocity.x * e;
        }
      }
      lost += Math.max(0, before - kinetic(b));
    }
  }

  return lost;
}

/**
 * Desglose de fuerzas sobre un nodo (diagrama de cuerpo libre), en Newtons y ejes de pantalla (y hacia abajo).
 * La fuerza de vínculo (tensión / normal) se obtiene por la 2ª ley de Newton: F_vínculo = m·a − ΣF_aplicadas.
 */
function computeForceBreakdown(engine, node) {
  if (!node || node.isStatic || node.type !== "body") return { forces: [], net: null };
  const ppm = engine.pixelsPerMeter;
  const forces = [];
  const add = (label, sym, fx, fy) => {
    if (Math.hypot(fx, fy) > 1e-7) forces.push({ label, sym, fx, fy });
  };

  // Peso
  add("Peso", "P", 0, node.mass * engine.gravityVal);

  // Amortiguamiento viscoso global
  if (engine.defaultDamping > 0) {
    add("Rozamiento viscoso", "f_c", -engine.defaultDamping * node.velocity.x / ppm, -engine.defaultDamping * node.velocity.y / ppm);
  }

  // Resortes y amortiguadores conectados
  let springSum = new Vector2D();
  let damperSum = new Vector2D();
  for (const c of engine.connectors) {
    if (c.nodeA !== node && c.nodeB !== node) continue;
    const other = c.nodeA === node ? c.nodeB : c.nodeA;
    if (c.type === "spring") {
      let dir;
      let len;
      if (c.lockY) {
        const dx = node.position.x - other.position.x;
        len = Math.abs(dx);
        dir = new Vector2D(Math.sign(dx) || 1, 0);
      } else if (c.lockX) {
        const dy = node.position.y - other.position.y;
        len = Math.abs(dy);
        dir = new Vector2D(0, Math.sign(dy) || 1);
      } else {
        const d = Vector2D.sub(node.position, other.position);
        len = d.mag();
        if (len < 1e-6) continue;
        dir = Vector2D.mult(d, 1 / len);
      }
      const f = -c.stiffness * (len - c.restLength) / ppm; // + aleja del otro extremo
      springSum.add(Vector2D.mult(dir, f));
    } else if (c.type === "spring2d") {
      // Resorte 2D: fuerzas independientes por eje (en N, ejes de pantalla)
      springSum.add(new Vector2D(-c.kx * (node.position.x - other.position.x) / ppm, -c.ky * (node.position.y - other.position.y) / ppm));
    } else if (c.type === "damper") {
      const d = Vector2D.sub(node.position, other.position);
      const len = d.mag();
      if (len < 1e-6) continue;
      const dir = Vector2D.mult(d, 1 / len);
      const vRel = Vector2D.sub(node.velocity, other.velocity).dot(dir) / ppm;
      damperSum.add(Vector2D.mult(dir, -c.coefficient * vRel));
    }
  }
  add("Fuerza elástica", "F_e", springSum.x, springSum.y);
  add("Amortiguador", "F_c", damperSum.x, damperSum.y);

  // Fuerza eléctrica
  if (isChargedNode(node)) {
    let fe = new Vector2D();
    for (const other of engine.nodes) {
      if (other === node || !isChargedNode(other)) continue;
      const delta = Vector2D.sub(node.position, other.position);
      const dPx = delta.mag();
      if (dPx < 1e-6) continue;
      const r = effectiveDistance(node, other, ppm);
      const fN = (K_COULOMB * node.charge * MICRO * other.charge * MICRO) / (r * r);
      fe.add(Vector2D.mult(delta, fN / dPx));
    }
    add("Fuerza eléctrica", "F_q", fe.x, fe.y);
    // Campo uniforme entre placas y fuerza magnética de Lorentz
    let fu = new Vector2D();
    let fb = new Vector2D();
    for (const reg of engine.instruments) {
      if (!reg.contains || !reg.contains(node.position)) continue;
      if (reg.type === "efield") {
        fu.add(new Vector2D(reg.dir.x * node.charge * MICRO * reg.magnitude, reg.dir.y * node.charge * MICRO * reg.magnitude));
      } else if (reg.type === "bfield") {
        // Pantalla: F = q·B_z·(−v_y, v_x)
        const k = node.charge * MICRO * reg.bz / ppm;
        fb.add(new Vector2D(-k * node.velocity.y, k * node.velocity.x));
      }
    }
    add("Campo uniforme q·E", "qE", fu.x, fu.y);
    add("Fuerza magnética q·v×B", "F_B", fb.x, fb.y);
  }

  // Gravitación central
  let fg = new Vector2D();
  for (const at of engine.nodes) {
    if (at.type !== "attractor") continue;
    const delta = Vector2D.sub(at.position, node.position);
    const dPx = delta.mag();
    if (dPx < 1e-6) continue;
    const r = effectiveDistance(node, at, ppm);
    fg.add(Vector2D.mult(delta, (at.mu * node.mass) / (r * r) / dPx));
  }
  add("Gravitación", "F_g", fg.x, fg.y);

  // Fluido
  for (const tank of engine.instruments) {
    if (tank.type !== "fluid") continue;
    const h = tank.depthOf(node, ppm);
    if (h <= 0) continue;
    const R = (node.radius || 20) / ppm;
    const vSub = FluidTank.capVolume(h, R);
    add("Empuje", "E", 0, -tank.density * vSub * engine.gravityVal);
    const vx = node.velocity.x / ppm;
    const vy = node.velocity.y / ppm;
    const speed = Math.hypot(vx, vy);
    if (speed > 1e-4) {
      const frac = vSub / ((4 / 3) * Math.PI * R * R * R);
      const fD = 0.5 * tank.density * tank.dragCoeff * Math.PI * R * R * frac * speed * speed;
      add("Arrastre", "F_d", (-vx / speed) * fD, (-vy / speed) * fD);
    }
    break;
  }

  // Fuerza de vínculo (tensión, normal, guía) = m·a − ΣF
  let sumX = 0;
  let sumY = 0;
  for (const f of forces) {
    sumX += f.fx;
    sumY += f.fy;
  }
  // Sin una aceleración medida válida (t = 0, recién arrastrado) no se puede deducir la fuerza de vínculo
  if (!node.aMeasValid) return { forces, net: null, pending: true };
  const maX = node.mass * (node.aMeasX || 0) / ppm;
  const maY = node.mass * (node.aMeasY || 0) / ppm;
  const cx = maX - sumX;
  const cy = maY - sumY;
  if (Math.hypot(cx, cy) > Math.max(0.05 * node.mass, 0.02 * node.mass * engine.gravityVal)) {
    add("Vínculo (tensión/normal)", "N/T", cx, cy);
  }

  return { forces, net: { fx: maX, fy: maY }, pending: false };
}

/**
 * Campo eléctrico total (N/C) en un punto del mundo, en ejes de pantalla
 */
/**
 * Fuentes que se representan en los mapas de campo (líneas, equipotenciales, vectores):
 * si hay cargas fijas o placas, se muestra el campo externo que crean (las cargas móviles actúan
 * como cargas de prueba); si sólo hay cargas móviles, todas son fuentes.
 */
function fieldSourceCharges(engine) {
  const all = engine.nodes.filter(isChargedNode);
  const hasExternal = all.some((n) => n.isStatic) || engine.instruments.some((i) => i.type === "efield");
  return hasExternal ? all.filter((n) => n.isStatic) : all;
}

function electricFieldAt(engine, point, sources = null) {
  const ppm = engine.pixelsPerMeter;
  let ex = 0;
  let ey = 0;
  for (const n of (sources || engine.nodes)) {
    if (!isChargedNode(n)) continue;
    const dx = point.x - n.position.x;
    const dy = point.y - n.position.y;
    const dPx = Math.hypot(dx, dy);
    if (dPx < (n.radius || 10) + 2) return null;
    const r = dPx / ppm;
    const E = (K_COULOMB * n.charge * MICRO) / (r * r);
    ex += (E * dx) / dPx;
    ey += (E * dy) / dPx;
  }
  for (const reg of engine.instruments) {
    if (reg.type === "efield" && reg.contains(point)) {
      ex += reg.dir.x * reg.magnitude;
      ey += reg.dir.y * reg.magnitude;
    }
  }
  return { ex, ey };
}

/** Potencial eléctrico (V) de las cargas puntuales en un punto: V = Σ k·q / r */
function potentialAt(engine, point, sources = null) {
  const ppm = engine.pixelsPerMeter;
  let V = 0;
  for (const n of (sources || engine.nodes)) {
    if (!isChargedNode(n)) continue;
    const r = Math.max(Math.hypot(point.x - n.position.x, point.y - n.position.y), (n.radius || 10) * 0.6) / ppm;
    V += (K_COULOMB * n.charge * MICRO) / r;
  }
  return V;
}

/**
 * Líneas de campo eléctrico: se integran (RK2) desde las cargas positivas en la dirección de E y,
 * para el flujo que no termina en ellas, desde las negativas en sentido contrario.
 * El número de líneas por carga es proporcional a |q| (ley de Gauss).
 */
function computeFieldLines(engine) {
  const charges = fieldSourceCharges(engine);
  if (charges.length === 0) return [];
  const sheet = engine.sheet;
  // Región donde se trazan las líneas: la hoja, o (hoja infinita) un entorno amplio de las cargas
  let box = { x0: 0, y0: 0, x1: sheet.width, y1: sheet.height };
  if (sheet.infinite) {
    const xs = charges.map((c) => c.position.x);
    const ys = charges.map((c) => c.position.y);
    box = { x0: Math.min(...xs) - 1500, y0: Math.min(...ys) - 1500, x1: Math.max(...xs) + 1500, y1: Math.max(...ys) + 1500 };
  }
  const qMax = Math.max(...charges.map((c) => Math.abs(c.charge)));
  // Proporcional a |q| (Gauss); una carga de prueba pequeña frente a las demás no emite líneas propias
  const linesPer = (q) => Math.min(28, Math.round((16 * Math.abs(q)) / qMax));
  const step = 5;
  const lines = [];
  const arrivals = new Map();

  const trace = (start, sign, origin) => {
    const pts = [{ x: start.x, y: start.y }];
    let x = start.x;
    let y = start.y;
    for (let k = 0; k < 900; k++) {
      const E1 = electricFieldAt(engine, { x, y }, charges);
      if (!E1) break;
      const m1 = Math.hypot(E1.ex, E1.ey);
      if (m1 < 1e-9) break;
      const mx = x + (sign * step * 0.5 * E1.ex) / m1;
      const my = y + (sign * step * 0.5 * E1.ey) / m1;
      const E2 = electricFieldAt(engine, { x: mx, y: my }, charges);
      if (!E2) break;
      const m2 = Math.hypot(E2.ex, E2.ey);
      if (m2 < 1e-9) break;
      x += (sign * step * E2.ex) / m2;
      y += (sign * step * E2.ey) / m2;
      pts.push({ x, y });
      if (x < box.x0 || y < box.y0 || x > box.x1 || y > box.y1) break;
      let hit = null;
      for (const c of charges) {
        if (c !== origin && Math.hypot(x - c.position.x, y - c.position.y) < (c.radius || 10) + 3) { hit = c; break; }
      }
      if (hit) {
        pts.push({ x: hit.position.x, y: hit.position.y });
        arrivals.set(hit, (arrivals.get(hit) || 0) + 1);
        break;
      }
    }
    return pts;
  };

  for (const c of charges.filter((c) => c.charge > 0)) {
    const n = linesPer(c.charge);
    const r0 = (c.radius || 10) + 2;
    for (let k = 0; k < n; k++) {
      const a = (2 * Math.PI * (k + 0.5)) / n;
      const start = { x: c.position.x + r0 * Math.cos(a), y: c.position.y + r0 * Math.sin(a) };
      lines.push({ pts: trace(start, 1, c), sign: 1 });
    }
  }
  for (const c of charges.filter((c) => c.charge < 0)) {
    const n = linesPer(c.charge) - (arrivals.get(c) || 0);
    if (n <= 0) continue;
    const r0 = (c.radius || 10) + 2;
    for (let k = 0; k < n; k++) {
      const a = (2 * Math.PI * (k + 0.5)) / n + 0.13;
      const start = { x: c.position.x + r0 * Math.cos(a), y: c.position.y + r0 * Math.sin(a) };
      lines.push({ pts: trace(start, -1, c), sign: -1 });
    }
  }
  return lines;
}

function sceneHasCharges(engine) {
  return engine.nodes.some(isChargedNode) || engine.instruments.some((i) => i.type === "efield");
}

function sceneHasPointCharges(engine) {
  return fieldSourceCharges(engine).length > 0;
}


/* ==========================================================================
   FILE: js/physics.js
   ========================================================================== */
/**
 * ============================================================================
 * physics.js — Motor de física, fuerzas y resolución de restricciones
 * ============================================================================
 */




class PhysicsEngine {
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


/* ==========================================================================
   FILE: js/gpu_patch.js
   ========================================================================== */
/**
 * ============================================================================
 * gpu_patch.js — Compatibilidad de trazos en Canvas 2D (Skia/WebRender, Linux)
 * ============================================================================
 * Algunas GPUs/drivers descartan ctx.stroke() / ctx.strokeRect() sólidos.
 * Se detecta en tiempo de ejecución y se aplica la estrategia más ligera que funcione:
 *   0) trazo nativo (no se parchea nada)
 *   1) dash continuo imperceptible
 *   2) trazo emulado con rellenos (fill), que siempre se rasterizan
 */
(function () {
  if (typeof CanvasRenderingContext2D === "undefined" || typeof document === "undefined") return;
  const proto = CanvasRenderingContext2D.prototype;
  if (proto._gpuStrokePatched) return;

  const origStroke = proto.stroke;
  const origStrokeRect = proto.strokeRect;

  // Prueba: ¿se ve un trazo horizontal de 4px en un canvas de 16x16?
  function strokeVisible(mode) {
    try {
      const c = document.createElement("canvas");
      c.width = 16; c.height = 16;
      const g = c.getContext("2d", { willReadFrequently: true });
      g.strokeStyle = "#000";
      g.lineWidth = 4;
      if (mode === "dash") g.setLineDash([100000, 0.001]);
      g.beginPath();
      g.moveTo(1, 8);
      g.lineTo(15, 8);
      origStroke.call(g);
      const d = g.getImageData(8, 8, 1, 1).data;
      return d[3] > 40;
    } catch (e) {
      return false;
    }
  }

  let strategy = "native";
  const forced = /[?&]stroke=(native|dash|fill)/.exec(typeof location !== "undefined" ? location.search : "");
  const isFirefox = typeof navigator !== "undefined" && /firefox/i.test(navigator.userAgent);
  if (forced) {
    strategy = forced[1];
  } else if (!strokeVisible("native")) {
    strategy = strokeVisible("dash") ? "dash" : "fill";
  }
  proto._gpuStrokePatched = true;
  proto._gpuStrokeStrategy = strategy;
  if (typeof console !== "undefined") console.info("[gpu_patch] estrategia de trazo:", strategy);
  if (strategy === "native") return;

  if (strategy === "dash") {
    proto.stroke = function () {
      if (this.getLineDash().length === 0) {
        this.save();
        this.setLineDash([100000, 0.001]);
        const r = origStroke.apply(this, arguments);
        this.restore();
        return r;
      }
      return origStroke.apply(this, arguments);
    };
    proto.strokeRect = function () {
      if (this.getLineDash().length === 0) {
        this.save();
        this.setLineDash([100000, 0.001]);
        const r = origStrokeRect.apply(this, arguments);
        this.restore();
        return r;
      }
      return origStrokeRect.apply(this, arguments);
    };
    return;
  }

  // ---------- Estrategia "fill": seguimiento de la ruta y trazo emulado ----------
  const origBegin = proto.beginPath;
  const origMove = proto.moveTo;
  const origLine = proto.lineTo;
  const origArc = proto.arc;
  const origRect = proto.rect;
  const origClose = proto.closePath;
  const origRound = proto.roundRect;
  const origQuad = proto.quadraticCurveTo;
  const origBez = proto.bezierCurveTo;
  const origEllipse = proto.ellipse;

  function P(ctx) {
    if (!ctx._pp) ctx._pp = { subs: [], cur: null };
    return ctx._pp;
  }
  function startSub(pp, x, y) {
    pp.cur = { pts: [[x, y]], closed: false };
    pp.subs.push(pp.cur);
  }
  function addPt(pp, x, y) {
    if (!pp.cur) startSub(pp, x, y);
    else pp.cur.pts.push([x, y]);
  }

  proto.beginPath = function () {
    this._pp = { subs: [], cur: null };
    return origBegin.call(this);
  };
  proto.moveTo = function (x, y) {
    startSub(P(this), x, y);
    return origMove.call(this, x, y);
  };
  proto.lineTo = function (x, y) {
    addPt(P(this), x, y);
    return origLine.call(this, x, y);
  };
  proto.closePath = function () {
    const pp = P(this);
    if (pp.cur) {
      pp.cur.closed = true;
      const f = pp.cur.pts[0];
      pp.cur = { pts: [[f[0], f[1]]], closed: false };
      pp.subs.push(pp.cur);
    }
    return origClose.call(this);
  };
  proto.arc = function (x, y, r, a0, a1, ccw) {
    const pp = P(this);
    let d = a1 - a0;
    const TAU = Math.PI * 2;
    if (!ccw) {
      if (d >= TAU) d = TAU; else if (d < 0) d = ((d % TAU) + TAU) % TAU;
    } else {
      if (d <= -TAU) d = -TAU; else if (d > 0) d = -(((-d) % TAU + TAU) % TAU);
    }
    const n = Math.max(6, Math.ceil(Math.abs(d) / 0.12));
    for (let i = 0; i <= n; i++) {
      const a = a0 + (d * i) / n;
      addPt(pp, x + Math.cos(a) * r, y + Math.sin(a) * r);
    }
    return origArc.call(this, x, y, r, a0, a1, ccw);
  };
  proto.ellipse = function (x, y, rx, ry, rot, a0, a1, ccw) {
    const pp = P(this);
    let d = a1 - a0;
    const TAU = Math.PI * 2;
    if (!ccw) { if (d >= TAU) d = TAU; else if (d < 0) d = ((d % TAU) + TAU) % TAU; }
    else { if (d <= -TAU) d = -TAU; else if (d > 0) d = -(((-d) % TAU + TAU) % TAU); }
    const n = Math.max(8, Math.ceil(Math.abs(d) / 0.12));
    const cr = Math.cos(rot), sr = Math.sin(rot);
    for (let i = 0; i <= n; i++) {
      const a = a0 + (d * i) / n;
      const ex = Math.cos(a) * rx, ey = Math.sin(a) * ry;
      addPt(pp, x + ex * cr - ey * sr, y + ex * sr + ey * cr);
    }
    return origEllipse.apply(this, arguments);
  };
  proto.rect = function (x, y, w, h) {
    const pp = P(this);
    startSub(pp, x, y);
    pp.cur.pts.push([x + w, y], [x + w, y + h], [x, y + h]);
    pp.cur.closed = true;
    pp.cur = null;
    return origRect.call(this, x, y, w, h);
  };
  if (origRound) {
    proto.roundRect = function (x, y, w, h) {
      const pp = P(this);
      startSub(pp, x, y);
      pp.cur.pts.push([x + w, y], [x + w, y + h], [x, y + h]);
      pp.cur.closed = true;
      pp.cur = null;
      return origRound.apply(this, arguments);
    };
  }
  proto.quadraticCurveTo = function (cx, cy, x, y) {
    const pp = P(this);
    const s = pp.cur ? pp.cur.pts[pp.cur.pts.length - 1] : [cx, cy];
    for (let i = 1; i <= 12; i++) {
      const t = i / 12, u = 1 - t;
      addPt(pp, u * u * s[0] + 2 * u * t * cx + t * t * x, u * u * s[1] + 2 * u * t * cy + t * t * y);
    }
    return origQuad.call(this, cx, cy, x, y);
  };
  proto.bezierCurveTo = function (c1x, c1y, c2x, c2y, x, y) {
    const pp = P(this);
    const s = pp.cur ? pp.cur.pts[pp.cur.pts.length - 1] : [c1x, c1y];
    for (let i = 1; i <= 16; i++) {
      const t = i / 16, u = 1 - t;
      addPt(
        pp,
        u * u * u * s[0] + 3 * u * u * t * c1x + 3 * u * t * t * c2x + t * t * t * x,
        u * u * u * s[1] + 3 * u * u * t * c1y + 3 * u * t * t * c2y + t * t * t * y
      );
    }
    return origBez.apply(this, arguments);
  };

  // Emula el trazo con rellenos usando la ruta normal del contexto (sin Path2D).
  // Los cuadriláteros y las circunferencias comparten orientación para que "nonzero" no deje huecos.
  function fillStrokeGeometry(ctx, subs, lw) {
    const h = lw / 2;
    origBegin.call(ctx);
    for (const sub of subs) {
      const pts = sub.pts;
      const n = pts.length;
      if (n < 2 && !sub.closed) continue;
      const segs = sub.closed ? n : n - 1;
      for (let i = 0; i < segs; i++) {
        const a = pts[i], b = pts[(i + 1) % n];
        const dx = b[0] - a[0], dy = b[1] - a[1];
        const len = Math.hypot(dx, dy);
        if (len < 1e-6) continue;
        const nx = (-dy / len) * h, ny = (dx / len) * h;
        origMove.call(ctx, a[0] + nx, a[1] + ny);
        origLine.call(ctx, b[0] + nx, b[1] + ny);
        origLine.call(ctx, b[0] - nx, b[1] - ny);
        origLine.call(ctx, a[0] - nx, a[1] - ny);
        origClose.call(ctx);
      }
      if (lw > 1.2) {
        for (let i = 0; i < n; i++) {
          origMove.call(ctx, pts[i][0] + h, pts[i][1]);
          origArc.call(ctx, pts[i][0], pts[i][1], h, 0, Math.PI * 2, true);
          origClose.call(ctx);
        }
      }
    }
    ctx.fill();
  }

  // Restaura la ruta original del usuario tras usar la ruta para rellenar
  function replayPath(ctx, subs) {
    origBegin.call(ctx);
    for (const sub of subs) {
      if (!sub.pts.length) continue;
      origMove.call(ctx, sub.pts[0][0], sub.pts[0][1]);
      for (let i = 1; i < sub.pts.length; i++) origLine.call(ctx, sub.pts[i][0], sub.pts[i][1]);
      if (sub.closed) origClose.call(ctx);
    }
  }

  proto.stroke = function () {
    if (this.getLineDash().length > 0) return origStroke.apply(this, arguments);
    const pp = P(this);
    if (!pp.subs.length) return;
    const subs = pp.subs.map((s) => ({ pts: s.pts.slice(), closed: s.closed }));
    this.save();
    this.fillStyle = this.strokeStyle;
    fillStrokeGeometry(this, subs, this.lineWidth);
    this.restore();
    replayPath(this, subs);
  };

  proto.strokeRect = function (x, y, w, h) {
    if (this.getLineDash().length > 0) return origStrokeRect.apply(this, arguments);
    const sub = { pts: [[x, y], [x + w, y], [x + w, y + h], [x, y + h]], closed: true };
    const saved = P(this).subs.map((s) => ({ pts: s.pts.slice(), closed: s.closed }));
    this.save();
    this.fillStyle = this.strokeStyle;
    fillStrokeGeometry(this, [sub], this.lineWidth);
    this.restore();
    replayPath(this, saved);
  };
})();


/* ==========================================================================
   FILE: js/renderer.js
   ========================================================================== */
/**
 * ============================================================================
 * renderer.js — Renderizado esquemático vectorial tipo Engineering Schematic
 * ============================================================================
 */



class Renderer {
  constructor(canvas) {
    this.canvas = canvas;
    // willReadFrequently fuerza un canvas por software: evita fallos de rasterizado por GPU en Firefox/Linux
    this.ctx = canvas.getContext("2d", { willReadFrequently: true });
    this.dpr = Math.min(2, (typeof window !== "undefined" && window.devicePixelRatio) ? window.devicePixelRatio : 1);

    // Hoja técnica finita de dibujo (1400 x 900 mm)
    this.sheet = {
      width: 1400,
      height: 900,
      padding: 20
    };

    // Cámara 2D acotada para navegar cómodamente sin demorarse
    this.camera = {
      x: 0,
      y: 0,
      zoom: 1.0,
      minZoom: 0.45,
      maxZoom: 2.5
    };

    this.gridSpacing = 25;
    this.majorGridSpacing = 100;
    this.strokeColor = "#111111";
    this.accentDeleteColor = "#d32f2f";

    // Capas de visualización didáctica (activables desde el menú Visualizar)
    this.viz = {
      velocity: false,
      acceleration: false,
      trails: false,
      freeBody: false,
      efield: false,
      fieldLines: false,
      equipotentials: false
    };

    this.resize();
    if (typeof window !== "undefined") {
      window.addEventListener("resize", () => {
        this.resize();
        // Si la vista sigue en el encuadre automático (sin zoom manual), se re-centra la hoja
        if (this._autoFit) this.resetView();
        else this.clampCamera();
      });

      if (typeof ResizeObserver !== "undefined") {
        this.resizeObserver = new ResizeObserver(() => {
          this.checkResize();
        });
        this.resizeObserver.observe(this.canvas);
      }
    }
  }

  screenToWorld(screenX, screenY) {
    this.validateCamera();
    return new Vector2D(
      (screenX - this.camera.x) / this.camera.zoom,
      (screenY - this.camera.y) / this.camera.zoom
    );
  }

  worldToScreen(worldX, worldY) {
    this.validateCamera();
    return new Vector2D(
      worldX * this.camera.zoom + this.camera.x,
      worldY * this.camera.zoom + this.camera.y
    );
  }

  validateCamera() {
    if (isNaN(this.camera.zoom) || !isFinite(this.camera.zoom) || this.camera.zoom <= 0.1) {
      this.camera.zoom = 1.0;
    }
    if (isNaN(this.camera.x) || !isFinite(this.camera.x) || isNaN(this.camera.y) || !isFinite(this.camera.y)) {
      this.resetView();
    }
    if (isNaN(this.camera.x) || !isFinite(this.camera.x)) this.camera.x = 0;
    if (isNaN(this.camera.y) || !isFinite(this.camera.y)) this.camera.y = 0;
  }

  /**
   * Limita la cámara para que la hoja finita nunca se pierda en el vacío
   */
  clampCamera() {
    this.validateCamera();
    if (this.sheet && this.sheet.infinite) return; // hoja infinita: navegación libre
    const zoom = this.camera.zoom;
    const w = this.width > 0 ? this.width : (typeof window !== "undefined" ? window.innerWidth : 1280);
    const h = this.height > 0 ? this.height : (typeof window !== "undefined" ? window.innerHeight : 800);

    const marginX = Math.min(260, w * 0.35);
    const marginY = Math.min(200, h * 0.35);

    const minX = -(this.sheet.width * zoom - marginX);
    const maxX = w - marginX;
    const minY = -(this.sheet.height * zoom - marginY);
    const maxY = h - marginY;

    if (minX <= maxX) {
      this.camera.x = Math.max(minX, Math.min(maxX, isNaN(this.camera.x) ? 0 : this.camera.x));
    }
    if (minY <= maxY) {
      this.camera.y = Math.max(minY, Math.min(maxY, isNaN(this.camera.y) ? 0 : this.camera.y));
    }
  }

  zoomAt(screenX, screenY, factor) {
    this.validateCamera();
    this._autoFit = false;
    const worldBefore = this.screenToWorld(screenX, screenY);
    const newZoom = Math.min(this.camera.maxZoom, Math.max(this.camera.minZoom, this.camera.zoom * factor));
    this.camera.zoom = newZoom;
    this.camera.x = screenX - worldBefore.x * newZoom;
    this.camera.y = screenY - worldBefore.y * newZoom;
    this.clampCamera();
  }

  resetView() {
    const w = this.width > 0 ? this.width : (typeof window !== "undefined" ? window.innerWidth : 1280);
    const h = this.height > 0 ? this.height : (typeof window !== "undefined" ? window.innerHeight : 800);
    const fitZoom = Math.min(
      1.0,
      Math.min(
        (w - 60) / this.sheet.width,
        (h - 60) / this.sheet.height
      )
    );
    this.camera.zoom = Math.max(this.camera.minZoom, Number(fitZoom.toFixed(2)));
    this.camera.x = Math.round((w - this.sheet.width * this.camera.zoom) / 2);
    this.camera.y = Math.round((h - this.sheet.height * this.camera.zoom) / 2);
    this.clampCamera();
    this._autoFit = true;
  }

  resize() {
    this.dpr = Math.min(2, (typeof window !== "undefined" && window.devicePixelRatio) ? window.devicePixelRatio : 1);
    const rect = this.canvas.getBoundingClientRect();
    const w = rect.width > 0 ? rect.width : (typeof window !== "undefined" ? window.innerWidth : 1280);
    const h = rect.height > 0 ? rect.height : (typeof window !== "undefined" ? window.innerHeight : 800);

    this.canvas.width = Math.floor(w * this.dpr);
    this.canvas.height = Math.floor(h * this.dpr);

    if (this.ctx) {
      this.ctx.setTransform(1, 0, 0, 1, 0, 0);
      this.ctx.scale(this.dpr, this.dpr);
    }
    this.width = w;
    this.height = h;
  }

  checkResize() {
    const rect = this.canvas.getBoundingClientRect();
    const w = rect.width > 0 ? rect.width : (typeof window !== "undefined" ? window.innerWidth : 1280);
    const h = rect.height > 0 ? rect.height : (typeof window !== "undefined" ? window.innerHeight : 800);
    const targetW = Math.floor(w * this.dpr);
    const targetH = Math.floor(h * this.dpr);

    if (this.canvas.width !== targetW || this.canvas.height !== targetH || this.width <= 0 || this.height <= 0) {
      this.resize();
      this.resetView();
    }
  }

  clear() {
    // Fondo de tablero / mesa técnica fuera de la hoja
    this.ctx.setTransform(1, 0, 0, 1, 0, 0);
    this.ctx.fillStyle = "#ebebe7";
    this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
    this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
  }

  /**
   * Renderiza la hoja técnica finita de trabajo con cuadrícula milimetrada y márgenes
   */
  drawSheet(referenceFrame = null) {
    if (this.sheet && this.sheet.infinite) return this.drawInfiniteSheet(referenceFrame);
    const ctx = this.ctx;
    const sheet = this.sheet;
    const zoom = this.camera.zoom;

    ctx.save();

    // 1. Sombra lineal proyectada de la hoja sobre la mesa de dibujo
    ctx.fillStyle = "rgba(17, 17, 17, 0.09)";
    ctx.fillRect(8, 8, sheet.width, sheet.height);

    // 2. Fondo blanco puro de la hoja de dibujo técnico
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, sheet.width, sheet.height);

    // 3. Cuadrícula métrica técnica referenciada al origen de coordenadas
    const showGrid = referenceFrame ? referenceFrame.showGrid : true;
    if (showGrid) {
      const origX = referenceFrame ? referenceFrame.origin.x : this.majorGridSpacing;
      const origY = referenceFrame ? referenceFrame.origin.y : this.majorGridSpacing;
      const ppm = referenceFrame ? referenceFrame.pixelsPerMeter : this.majorGridSpacing;
      const majorStep = ppm; // 1.0 metro
      const minorStep = ppm >= 80 ? ppm / 4 : ppm / 2; // 0.25m o 0.5m

      // Líneas secundarias de cuadrícula
      if (zoom >= 0.45) {
        ctx.lineWidth = 0.5 / zoom;
        ctx.strokeStyle = "rgba(17, 17, 17, 0.05)";
        ctx.beginPath();
        for (let x = origX + minorStep; x < sheet.width; x += minorStep) {
          ctx.moveTo(x, 0); ctx.lineTo(x, sheet.height);
        }
        for (let x = origX - minorStep; x > 0; x -= minorStep) {
          ctx.moveTo(x, 0); ctx.lineTo(x, sheet.height);
        }
        for (let y = origY + minorStep; y < sheet.height; y += minorStep) {
          ctx.moveTo(0, y); ctx.lineTo(sheet.width, y);
        }
        for (let y = origY - minorStep; y > 0; y -= minorStep) {
          ctx.moveTo(0, y); ctx.lineTo(sheet.width, y);
        }
        ctx.stroke();
      }

      // Líneas principales de cuadrícula (cada 1.0 m)
      ctx.lineWidth = 1.0 / zoom;
      ctx.strokeStyle = "rgba(17, 17, 17, 0.12)";
      ctx.beginPath();
      for (let x = origX + majorStep; x < sheet.width; x += majorStep) {
        ctx.moveTo(x, 0); ctx.lineTo(x, sheet.height);
      }
      for (let x = origX - majorStep; x > 0; x -= majorStep) {
        ctx.moveTo(x, 0); ctx.lineTo(x, sheet.height);
      }
      for (let y = origY + majorStep; y < sheet.height; y += majorStep) {
        ctx.moveTo(0, y); ctx.lineTo(sheet.width, y);
      }
      for (let y = origY - majorStep; y > 0; y -= majorStep) {
        ctx.moveTo(0, y); ctx.lineTo(sheet.width, y);
      }
      ctx.stroke();
    }

    // 4. Margen interior técnico de dibujo (recuadro interior)
    const pad = sheet.padding;
    ctx.lineWidth = 1.0 / zoom;
    ctx.strokeStyle = "rgba(17, 17, 17, 0.3)";
    ctx.strokeRect(pad, pad, sheet.width - 2 * pad, sheet.height - 2 * pad);

    // 5. Borde exterior de la hoja finita
    ctx.lineWidth = 2.0 / zoom;
    ctx.strokeStyle = this.strokeColor;
    ctx.strokeRect(0, 0, sheet.width, sheet.height);

    // 6. Rótulo de formato técnico en la esquina inferior derecha
    ctx.font = `bold ${Math.max(8, 9 / zoom)}px monospace`;
    ctx.fillStyle = "rgba(17, 17, 17, 0.45)";
    ctx.textAlign = "right";
    ctx.textBaseline = "bottom";
    // (sin rótulo de formato: interfaz limpia)

    ctx.restore();
  }

  /**
   * Hoja infinita: papel en toda la vista, cuadrícula sin bordes y el suelo como recta horizontal infinita
   */
  drawInfiniteSheet(referenceFrame = null) {
    const ctx = this.ctx;
    const zoom = this.camera.zoom;
    const V = this.viewRect();
    ctx.save();
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(V.l, V.t, V.r - V.l, V.b - V.t);

    const showGrid = referenceFrame ? referenceFrame.showGrid : true;
    if (showGrid) {
      const origX = referenceFrame ? referenceFrame.origin.x : 0;
      const origY = referenceFrame ? referenceFrame.origin.y : 0;
      const ppm = referenceFrame ? referenceFrame.pixelsPerMeter : 100;
      const grid = (step, width, color) => {
        if (step * zoom < 6) return; // demasiado densa para verse
        ctx.lineWidth = width / zoom;
        ctx.strokeStyle = color;
        ctx.beginPath();
        for (let x = origX + Math.ceil((V.l - origX) / step) * step; x <= V.r; x += step) {
          ctx.moveTo(x, V.t);
          ctx.lineTo(x, V.b);
        }
        for (let y = origY + Math.ceil((V.t - origY) / step) * step; y <= V.b; y += step) {
          ctx.moveTo(V.l, y);
          ctx.lineTo(V.r, y);
        }
        ctx.stroke();
      };
      if (zoom >= 0.45) grid(ppm >= 80 ? ppm / 4 : ppm / 2, 0.5, "rgba(17, 17, 17, 0.05)");
      grid(ppm, 1.0, "rgba(17, 17, 17, 0.12)");
    }

    ctx.restore();
  }

  /**
   * Renderiza el Sistema de Referencia Global:
   * Ejes Cartesianos graduados (+X, +Y), Origen (0,0) interactivo y Nivel Cero de Ep Gravitatoria (Datum)
   */
  drawReferenceFrame(referenceFrame, inputState = {}) {
    if (!referenceFrame) return;

    const ctx = this.ctx;
    const sheet = this.sheet;
    const zoom = this.camera.zoom;
    // Límites de dibujo de ejes y nivel cero: el margen de la hoja, o la vista en la hoja infinita
    const B = this.drawBounds();
    const ox = referenceFrame.origin.x;
    const oy = referenceFrame.origin.y;
    const ppm = referenceFrame.pixelsPerMeter;

    ctx.save();

    // 1. Nivel Cero de Energía Potencial Gravitatoria (Datum line)
    if (referenceFrame.showPotentialZero) {
      const zy = referenceFrame.potentialZeroY;
      const isHovered = referenceFrame.isHoveredDatum;
      const isDragging = referenceFrame.isDraggingDatum;

      // Resaltado magnético si está imantado a un punto clave
      if (referenceFrame.isSnappedDatum) {
        ctx.save();
        ctx.lineWidth = 5.0 / zoom;
        ctx.strokeStyle = "rgba(46, 125, 50, 0.4)";
        ctx.beginPath();
        ctx.moveTo(B.l, zy);
        ctx.lineTo(B.r, zy);
        ctx.stroke();
        ctx.restore();
      }

      ctx.save();
      ctx.lineWidth = (isHovered || isDragging) ? 2.4 / zoom : 1.5 / zoom;
      ctx.strokeStyle = referenceFrame.isSnappedDatum ? "#1b5e20" : (isDragging ? "#2e7d32" : (isHovered ? "#2e7d32" : "#388e3c"));
      ctx.setLineDash([8 / zoom, 5 / zoom]);

      ctx.beginPath();
      ctx.moveTo(B.l, zy);
      ctx.lineTo(B.r, zy);
      ctx.stroke();
      ctx.setLineDash([]);

      // Rótulo técnico del datum con retroalimentación de imantación
      const yPhys = referenceFrame.getPotentialZeroPhysical();
      const safeY = Math.abs(yPhys) < 0.005 ? 0 : yPhys;
      let badgeText;
      if (referenceFrame.snapLabel) {
        badgeText = referenceFrame.snapLabel;
      } else if (isHovered && !isDragging) {
        badgeText = `Ep = 0 (${safeY >= 0 ? '+' : ''}${safeY.toFixed(2)} m)`;
      } else {
        badgeText = `Ep = 0 (${safeY >= 0 ? '+' : ''}${safeY.toFixed(2)} m)`;
      }

      const fontSize = Math.max(9, 10 / zoom);
      ctx.font = `bold ${fontSize}px monospace`;
      const textMetrics = ctx.measureText(badgeText);
      const textW = textMetrics.width;
      const badgeH = fontSize + 6 / zoom;
      const badgeX = B.r - textW - 14 / zoom;
      const badgeY = zy - badgeH / 2;

      ctx.fillStyle = referenceFrame.isSnappedDatum ? "#c8e6c9" : ((isHovered || isDragging) ? "#e8f5e9" : "#ffffff");
      ctx.strokeStyle = (referenceFrame.isSnappedDatum || isDragging) ? "#1b5e20" : "#2e7d32";
      ctx.lineWidth = 1.0 / zoom;
      // Con la capa de rótulos activa, el recuadro lo dibuja la propia capa (en su posición final)
      if (!ctx._labelSink) {
        ctx.fillRect(badgeX, badgeY, textW + 10 / zoom, badgeH);
        ctx.strokeRect(badgeX, badgeY, textW + 10 / zoom, badgeH);
      }

      ctx.fillStyle = "#1b5e20";
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      ctx.fillText(badgeText, badgeX + 5 / zoom, zy);

      // Manijas de arrastre en los extremos del datum
      const handleR = (isHovered || isDragging ? 6 : 4.5) / zoom;
      ctx.fillStyle = isDragging ? "#1b5e20" : (isHovered ? "#2e7d32" : "#ffffff");
      ctx.lineWidth = 1.5 / zoom;
      ctx.beginPath();
      ctx.arc(B.l + 10 / zoom, zy, handleR, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(badgeX - 8 / zoom, zy, handleR, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.restore();
    }

    // 2. Ejes Cartesianos Graduados (X e Y)
    if (referenceFrame.showAxes) {
      const isHoveredOrig = referenceFrame.isHoveredOrigin;
      const isDraggingOrig = referenceFrame.isDraggingOrigin;

      ctx.save();
      ctx.lineWidth = 1.8 / zoom;
      ctx.strokeStyle = "#1a237e"; // Azul oscuro técnico
      ctx.lineCap = "square";

      // --- EJE X (Horizontal a y = oy) ---
      if (oy >= B.t && oy <= B.b) {
        ctx.beginPath();
        ctx.moveTo(B.l, oy);
        ctx.lineTo(B.r, oy);
        ctx.stroke();

        // Flecha en extremo derecho (+X)
        const arrowSize = 9 / zoom;
        const arrowX = B.r;
        ctx.beginPath();
        ctx.moveTo(arrowX, oy);
        ctx.lineTo(arrowX - arrowSize, oy - arrowSize * 0.45);
        ctx.lineTo(arrowX - arrowSize, oy + arrowSize * 0.45);
        ctx.closePath();
        ctx.fillStyle = "#1a237e";
        ctx.fill();

        // Rótulo de eje "+X (m)"
        ctx.font = `bold ${Math.max(9, 10 / zoom)}px monospace`;
        ctx.fillStyle = "#1a237e";
        ctx.textAlign = "right";
        ctx.textBaseline = "bottom";
        ctx.fillText("+X (m)", arrowX - 12 / zoom, oy - 4 / zoom);

        // Graduaciones (ticks) y números sobre Eje X
        const tickMajor = 8 / zoom;
        const tickMinor = 4 / zoom;
        const fontSizeTick = Math.max(8, 8.5 / zoom);
        ctx.font = `${fontSizeTick}px monospace`;
        ctx.textAlign = "center";
        ctx.textBaseline = "top";

        // Graduaciones a la derecha del origen (+X)
        let meterX = Math.max(1, Math.floor((B.l - ox) / ppm));
        while (true) {
          const px = ox + meterX * ppm;
          if (px > B.r - 20 / zoom) break;

          ctx.beginPath();
          ctx.moveTo(px, oy - tickMajor);
          ctx.lineTo(px, oy + tickMajor);
          ctx.stroke();

          ctx.fillText(`+${meterX}`, px, oy + tickMajor + 2 / zoom);

          // Submúltiplo a 0.5m
          const halfPx = px - 0.5 * ppm;
          if (halfPx < B.r) {
            ctx.beginPath();
            ctx.moveTo(halfPx, oy - tickMinor);
            ctx.lineTo(halfPx, oy + tickMinor);
            ctx.stroke();
          }

          meterX++;
        }

        // Graduaciones a la izquierda del origen (-X)
        meterX = Math.max(1, Math.floor((ox - B.r) / ppm));
        while (true) {
          const px = ox - meterX * ppm;
          if (px < B.l + 10 / zoom) break;

          ctx.beginPath();
          ctx.moveTo(px, oy - tickMajor);
          ctx.lineTo(px, oy + tickMajor);
          ctx.stroke();

          ctx.fillText(`-${meterX}`, px, oy + tickMajor + 2 / zoom);

          const halfPx = px + 0.5 * ppm;
          if (halfPx > B.l) {
            ctx.beginPath();
            ctx.moveTo(halfPx, oy - tickMinor);
            ctx.lineTo(halfPx, oy + tickMinor);
            ctx.stroke();
          }

          meterX++;
        }
      }

      // --- EJE Y (Vertical a x = ox) ---
      if (ox >= B.l && ox <= B.r) {
        ctx.beginPath();
        ctx.moveTo(ox, B.b);
        ctx.lineTo(ox, B.t);
        ctx.stroke();

        // Flecha en extremo superior (+Y)
        const arrowSize = 9 / zoom;
        const arrowY = B.t;
        ctx.beginPath();
        ctx.moveTo(ox, arrowY);
        ctx.lineTo(ox - arrowSize * 0.45, arrowY + arrowSize);
        ctx.lineTo(ox + arrowSize * 0.45, arrowY + arrowSize);
        ctx.closePath();
        ctx.fillStyle = "#1a237e";
        ctx.fill();

        // Rótulo de eje "+Y (m)"
        ctx.font = `bold ${Math.max(9, 10 / zoom)}px monospace`;
        ctx.fillStyle = "#1a237e";
        ctx.textAlign = "left";
        ctx.textBaseline = "middle";
        ctx.fillText("+Y (m)", ox + 8 / zoom, arrowY + 6 / zoom);

        // Graduaciones (ticks) y números sobre Eje Y
        const tickMajor = 8 / zoom;
        const tickMinor = 4 / zoom;
        const fontSizeTick = Math.max(8, 8.5 / zoom);
        ctx.font = `${fontSizeTick}px monospace`;
        ctx.textAlign = "right";
        ctx.textBaseline = "middle";

        // Graduaciones hacia arriba del origen (+Y físico)
        let meterY = Math.max(1, Math.floor((referenceFrame.yAxisUp ? oy - B.b : B.t - oy) / ppm));
        while (true) {
          const py = referenceFrame.yAxisUp ? (oy - meterY * ppm) : (oy + meterY * ppm);
          if (py < B.t + 20 / zoom) break;

          ctx.beginPath();
          ctx.moveTo(ox - tickMajor, py);
          ctx.lineTo(ox + tickMajor, py);
          ctx.stroke();

          ctx.fillText(`+${meterY}`, ox - tickMajor - 2 / zoom, py);

          const halfPy = referenceFrame.yAxisUp ? (py + 0.5 * ppm) : (py - 0.5 * ppm);
          if (halfPy > B.t) {
            ctx.beginPath();
            ctx.moveTo(ox - tickMinor, halfPy);
            ctx.lineTo(ox + tickMinor, halfPy);
            ctx.stroke();
          }

          meterY++;
        }

        // Graduaciones hacia abajo del origen (-Y físico)
        meterY = Math.max(1, Math.floor((referenceFrame.yAxisUp ? B.t - oy : oy - B.b) / ppm));
        while (true) {
          const py = referenceFrame.yAxisUp ? (oy + meterY * ppm) : (oy - meterY * ppm);
          if (py > B.b - 10 / zoom) break;

          ctx.beginPath();
          ctx.moveTo(ox - tickMajor, py);
          ctx.lineTo(ox + tickMajor, py);
          ctx.stroke();

          ctx.fillText(`-${meterY}`, ox - tickMajor - 2 / zoom, py);

          const halfPy = referenceFrame.yAxisUp ? (py - 0.5 * ppm) : (py + 0.5 * ppm);
          if (halfPy < B.b) {
            ctx.beginPath();
            ctx.moveTo(ox - tickMinor, halfPy);
            ctx.lineTo(ox + tickMinor, halfPy);
            ctx.stroke();
          }

          meterY++;
        }
      }

      // --- MANIPULADOR Y DIANA DEL ORIGEN (0, 0) ---
      ctx.save();
      const targetR = (isHoveredOrig || isDraggingOrig ? 12 : 9) / zoom;

      // Círculo exterior de la diana
      ctx.lineWidth = (isHoveredOrig || isDraggingOrig ? 2.6 : 1.8) / zoom;
      ctx.strokeStyle = isDraggingOrig ? "#d32f2f" : (isHoveredOrig ? "#0d47a1" : "#1a237e");
      ctx.fillStyle = isDraggingOrig ? "rgba(211, 47, 47, 0.18)" : (isHoveredOrig ? "rgba(13, 71, 161, 0.18)" : "#ffffff");
      ctx.beginPath();
      ctx.arc(ox, oy, targetR, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Cruz reticular
      const crossArm = targetR + 4 / zoom;
      ctx.beginPath();
      ctx.moveTo(ox - crossArm, oy); ctx.lineTo(ox + crossArm, oy);
      ctx.moveTo(ox, oy - crossArm); ctx.lineTo(ox, oy + crossArm);
      ctx.stroke();

      // Punto central
      ctx.fillStyle = ctx.strokeStyle;
      ctx.beginPath();
      ctx.arc(ox, oy, 2.5 / zoom, 0, Math.PI * 2);
      ctx.fill();

      // Rótulo pill "(0, 0)"
      const origFontSize = Math.max(8.5, 9.5 / zoom);
      ctx.font = `bold ${origFontSize}px monospace`;
      const origText = "(0, 0)";
      const origTextW = ctx.measureText(origText).width;
      const origPadX = 4 / zoom;
      const origPadY = 2 / zoom;
      const pillX = ox + targetR + 4 / zoom;
      const pillY = oy + 3 / zoom;

      ctx.fillStyle = "rgba(255, 255, 255, 0.94)";
      ctx.strokeStyle = ctx.strokeStyle;
      ctx.lineWidth = 0.8 / zoom;
      if (!ctx._labelSink) {
        ctx.fillRect(pillX - origPadX, pillY - origPadY, origTextW + origPadX * 2, origFontSize + origPadY * 2);
        ctx.strokeRect(pillX - origPadX, pillY - origPadY, origTextW + origPadX * 2, origFontSize + origPadY * 2);
      }

      ctx.fillStyle = ctx.strokeStyle;
      ctx.textAlign = "left";
      ctx.textBaseline = "top";
      ctx.fillText(origText, pillX, pillY);

      ctx.restore();
      ctx.restore();
    }

    ctx.restore();
  }

  /**
   * Soporte fijo: Estructura esquemática técnica de ingeniería (apoyo articulado de base rígida con perno)
   */
  drawAnchor(anchor, isHovered = false, isSelected = false, isDeleteMode = false) {
    const ctx = this.ctx;
    const pos = anchor.position;
    const width = anchor.hatchWidth || 44;
    const halfW = width / 2;

    ctx.save();
    ctx.lineWidth = isHovered || isSelected ? 2.4 : 1.8;
    ctx.strokeStyle = isDeleteMode && isHovered ? this.accentDeleteColor : this.strokeColor;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    // Dirección normal hacia el exterior (hacia el techo/pared, fuera del perno)
    const angle = anchor.hatchAngle !== undefined ? anchor.hatchAngle : -Math.PI / 2;
    const normX = Math.cos(angle);
    const normY = Math.sin(angle);

    // Dirección paralela a la superficie de montaje (pared o techo)
    const barAngle = angle + Math.PI / 2;
    const dirX = Math.cos(barAngle);
    const dirY = Math.sin(barAngle);

    // La base rígida está separada 14px en la dirección normal
    const baseDist = 14;
    const baseX = pos.x + normX * baseDist;
    const baseY = pos.y + normY * baseDist;

    // Extremos de la placa base de apoyo
    const pBaseA_x = baseX - dirX * halfW;
    const pBaseA_y = baseY - dirY * halfW;
    const pBaseB_x = baseX + dirX * halfW;
    const pBaseB_y = baseY + dirY * halfW;

    // 1. Placa base rígida
    ctx.beginPath();
    ctx.moveTo(pBaseA_x, pBaseA_y);
    ctx.lineTo(pBaseB_x, pBaseB_y);
    ctx.stroke();

    // 2. Rayado diagonal a 45° detrás de la placa base (simboliza terreno/empotramiento rígido)
    ctx.lineWidth = 1.2;
    const spacing = 6;
    const hatchLen = 8;
    const hatchCount = Math.floor(width / spacing);
    const hatchDirX = (normX + dirX) * 0.707;
    const hatchDirY = (normY + dirY) * 0.707;

    ctx.beginPath();
    for (let i = 0; i <= hatchCount; i++) {
      const t = (i * spacing) - halfW;
      const ox = baseX + dirX * t;
      const oy = baseY + dirY * t;
      ctx.moveTo(ox, oy);
      ctx.lineTo(ox + hatchDirX * hatchLen, oy + hatchDirY * hatchLen);
    }
    ctx.stroke();

    // 3. Brazos estructurales en "V" / soporte triangular hacia el perno articular
    ctx.lineWidth = isHovered || isSelected ? 2.0 : 1.6;
    const legSpan = Math.min(14, halfW * 0.65);
    ctx.beginPath();
    ctx.moveTo(baseX - dirX * legSpan, baseY - dirY * legSpan);
    ctx.lineTo(pos.x, pos.y);
    ctx.lineTo(baseX + dirX * legSpan, baseY + dirY * legSpan);
    ctx.stroke();

    // 4. Perno articular central (pivote en pos.x, pos.y)
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.arc(pos.x, pos.y, 5, 0, Math.PI * 2);
    ctx.fillStyle = "#ffffff";
    ctx.fill();
    ctx.stroke();

    // Orificio central del perno
    ctx.beginPath();
    ctx.arc(pos.x, pos.y, 1.8, 0, Math.PI * 2);
    ctx.fillStyle = isDeleteMode && isHovered ? this.accentDeleteColor : this.strokeColor;
    ctx.fill();

    // Indicador visual de selección y manija de rotación técnica
    if (isSelected) {
      const handleR = 38;
      ctx.save();
      // Aro de rotación punteado
      ctx.setLineDash([3, 3]);
      ctx.lineWidth = 1.0;
      ctx.strokeStyle = "rgba(17, 17, 17, 0.4)";
      ctx.beginPath();
      ctx.arc(pos.x, pos.y, handleR, 0, Math.PI * 2);
      ctx.stroke();

      // Línea radial hacia la manija de rotación
      const handleX = pos.x + normX * handleR;
      const handleY = pos.y + normY * handleR;
      ctx.beginPath();
      ctx.moveTo(pos.x, pos.y);
      ctx.lineTo(handleX, handleY);
      ctx.stroke();

      // Manija de giro circular (knob interactivo)
      ctx.setLineDash([]);
      ctx.fillStyle = "#ffffff";
      ctx.lineWidth = 1.8;
      ctx.strokeStyle = this.strokeColor;
      ctx.beginPath();
      ctx.arc(handleX, handleY, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Centro de la manija
      ctx.fillStyle = this.strokeColor;
      ctx.beginPath();
      ctx.arc(handleX, handleY, 2, 0, Math.PI * 2);
      ctx.fill();

      // Lectura del ángulo en grados técnicos
      const deg = Math.round(angle * 180 / Math.PI);
      ctx.font = "bold 9px monospace";
      ctx.textAlign = normX >= 0 ? "left" : "right";
      ctx.textBaseline = "middle";
      ctx.fillStyle = this.strokeColor;
      ctx.fillText(`${deg}°`, handleX + (normX >= 0 ? 9 : -9), handleY);

      ctx.restore();
    }

    ctx.restore();
  }

  /**
   * Masa libre puntual: Esfera esquemática técnica con retícula de centro de masa
   */
  drawBody(body, isHovered = false, isSelected = false, isDeleteMode = false) {
    const ctx = this.ctx;
    const pos = body.position;
    const r = body.radius || 20;

    ctx.save();
    ctx.lineWidth = body.isDragging || isHovered || isSelected ? 2.4 : 1.8;
    ctx.strokeStyle = isDeleteMode && isHovered ? this.accentDeleteColor : this.strokeColor;

    // 1. Contorno circular de la masa (fondo blanco opaco para aislar de la rejilla de fondo)
    ctx.beginPath();
    ctx.arc(pos.x, pos.y, r, 0, Math.PI * 2);
    ctx.fillStyle = "#ffffff";
    ctx.fill();
    ctx.stroke();

    // Masa fijada en el espacio: anillo de anclaje y marca de chincheta
    if (body.pinned) {
      ctx.save();
      ctx.setLineDash([3, 3]);
      ctx.lineWidth = 1.2;
      ctx.strokeStyle = "rgba(17, 17, 17, 0.55)";
      ctx.beginPath();
      ctx.arc(pos.x, pos.y, r + 5, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = "#c62828";
      ctx.beginPath();
      ctx.arc(pos.x + r * 0.7, pos.y - r * 0.7, 3.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // 2. Símbolo técnico de centro de masa (retícula ortogonal limpia)
    const arm = r * 0.72;
    ctx.lineWidth = 1.0;
    ctx.strokeStyle = isDeleteMode && isHovered ? this.accentDeleteColor : "rgba(17, 17, 17, 0.7)";
    ctx.beginPath();
    ctx.moveTo(pos.x - arm, pos.y);
    ctx.lineTo(pos.x + arm, pos.y);
    ctx.moveTo(pos.x, pos.y - arm);
    ctx.lineTo(pos.x, pos.y + arm);
    ctx.stroke();

    // Aro central del retículo
    ctx.beginPath();
    ctx.arc(pos.x, pos.y, 2.5, 0, Math.PI * 2);
    ctx.fillStyle = "#ffffff";
    ctx.fill();
    ctx.lineWidth = 1.0;
    ctx.strokeStyle = isDeleteMode && isHovered ? this.accentDeleteColor : this.strokeColor;
    ctx.stroke();

    // Punto exacto del centro de gravedad
    ctx.beginPath();
    ctx.arc(pos.x, pos.y, 1.0, 0, Math.PI * 2);
    ctx.fillStyle = isDeleteMode && isHovered ? this.accentDeleteColor : this.strokeColor;
    ctx.fill();

    // 3. Aro exterior dinámico al arrastrar o estar seleccionado
    if (body.isDragging || isSelected) {
      ctx.save();
      ctx.setLineDash([3, 3]);
      ctx.lineWidth = 1.4;
      ctx.strokeStyle = this.strokeColor;
      ctx.beginPath();
      ctx.arc(pos.x, pos.y, r + 6, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    // 4. Etiqueta técnica minimalista [m = X.X kg]
    ctx.font = '10px "SF Mono", monospace';
    ctx.fillStyle = isDeleteMode && isHovered ? this.accentDeleteColor : "#333333";
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    const massTxt = body.mass < 0.1 ? `${(body.mass * 1000).toFixed(body.mass < 0.01 ? 1 : 0)} g` : `${body.mass.toFixed(1)} kg`;
    // Un único rótulo por cuerpo (masa y, si la tiene, carga) para no multiplicar textos que compitan por espacio
    let qTxt = "";
    if (body.charge) {
      const q = Math.abs(body.charge) >= 1000 ? `${(body.charge / 1000).toFixed(2)} mC` : `${body.charge.toFixed(0)} µC`;
      qTxt = ` · q = ${body.charge > 0 ? "+" : ""}${q}`;
    }
    ctx.fillText(`${massTxt}${qTxt ? " · " + qTxt.replace(" · q = ", "") : ""}`, pos.x + r + 6, pos.y);

    ctx.restore();
  }

  /**
   * Riel con Plataforma Deslizante (Linear Rail & Carriage / Slider):
   * Renderiza el riel con sus topes de carrera, escala métrica, y la plataforma móvil con rodillos y perno.
   */
  drawSlider(slider, isHovered = false, isSelected = false, isDeleteMode = false) {
    const ctx = this.ctx;
    const stroke = isDeleteMode && isHovered ? this.accentDeleteColor : this.strokeColor;
    const center = slider.railCenter || slider.position;
    const len = slider.railLength || 400;
    const angle = slider.railAngle || 0;
    const halfL = len / 2;
    const dir = slider.getDir ? slider.getDir() : new Vector2D(Math.cos(angle), Math.sin(angle));
    const normal = slider.getNormal ? slider.getNormal() : new Vector2D(-Math.sin(angle), Math.cos(angle));

    const p1 = Vector2D.sub(center, Vector2D.mult(dir, halfL));
    const p2 = Vector2D.add(center, Vector2D.mult(dir, halfL));

    ctx.save();

    // 1. Riel guía lineal (Rail Track)
    ctx.save();
    ctx.strokeStyle = stroke;
    ctx.lineWidth = isSelected ? 2.2 : 1.8;

    // Barra principal del riel
    ctx.beginPath();
    ctx.moveTo(p1.x, p1.y);
    ctx.lineTo(p2.x, p2.y);
    ctx.stroke();

    // Segunda guía paralela sutil para dar aspecto de riel técnico ranurado (Air-track / Optical Rail)
    ctx.save();
    ctx.strokeStyle = "rgba(17, 17, 17, 0.4)";
    ctx.lineWidth = 1.0;
    const railOffset = Vector2D.mult(normal, -6);
    ctx.beginPath();
    ctx.moveTo(p1.x + railOffset.x, p1.y + railOffset.y);
    ctx.lineTo(p2.x + railOffset.x, p2.y + railOffset.y);
    ctx.stroke();

    // Graduaciones métricas / tics cada 50 px (0.5 m)
    const tickSpacing = 50;
    const numTicks = Math.floor(len / tickSpacing);
    ctx.strokeStyle = "rgba(17, 17, 17, 0.35)";
    ctx.lineWidth = 1.0;
    for (let i = -Math.floor(numTicks / 2); i <= Math.floor(numTicks / 2); i++) {
      const tPos = Vector2D.add(center, Vector2D.mult(dir, i * tickSpacing));
      ctx.beginPath();
      ctx.moveTo(tPos.x, tPos.y);
      ctx.lineTo(tPos.x + normal.x * -4, tPos.y + normal.y * -4);
      ctx.stroke();
    }
    ctx.restore();

    // Topes mecánicos / parachoques en los extremos del riel (p1 y p2)
    const bumperLen = 10;
    [-1, 1].forEach((sign) => {
      const pt = sign === -1 ? p1 : p2;
      ctx.lineWidth = 2.4;
      ctx.strokeStyle = stroke;
      ctx.beginPath();
      ctx.moveTo(pt.x - normal.x * bumperLen, pt.y - normal.y * bumperLen);
      ctx.lineTo(pt.x + normal.x * bumperLen, pt.y + normal.y * bumperLen);
      ctx.stroke();

      // Placa de tope rayada
      ctx.lineWidth = 1.4;
      const bNorm = Vector2D.mult(dir, sign * 4);
      ctx.beginPath();
      ctx.moveTo(pt.x + bNorm.x - normal.x * (bumperLen - 2), pt.y + bNorm.y - normal.y * (bumperLen - 2));
      ctx.lineTo(pt.x + bNorm.x + normal.x * (bumperLen - 2), pt.y + bNorm.y + normal.y * (bumperLen - 2));
      ctx.stroke();
    });

    // Indicador técnico de cota del riel al estar seleccionado
    if (isSelected) {
      const ppm = 100;
      const lenM = (len / ppm).toFixed(2);
      const deg = Math.round(angle * 180 / Math.PI);
      ctx.font = '9px "SF Mono", monospace';
      ctx.fillStyle = "#666666";
      ctx.textAlign = "center";
      ctx.textBaseline = "bottom";
      const midRail = Vector2D.add(center, Vector2D.mult(normal, -12));
      const desc = slider.isMotorized
        ? `Riel Motorizado: ${lenM}m | ${deg}° | v = ${(slider.motorSpeed || 1.5).toFixed(1)} m/s`
        : `Riel: ${lenM}m | ${deg}°`;
      ctx.fillText(desc, midRail.x, midRail.y);
    }

    // Límites de carrera de vaivén para el riel motorizado (zona de inversión sin choque)
    if (slider.isMotorized) {
      const maxA = slider.sMax * Math.max(0.3, Math.min(0.95, slider.motorAmplitude || 0.90));
      ctx.save();
      ctx.strokeStyle = "rgba(17, 17, 17, 0.4)";
      ctx.lineWidth = 1.0;
      ctx.setLineDash([2, 2]);
      [-maxA, maxA].forEach((sLim) => {
        const limPt = Vector2D.add(center, Vector2D.mult(dir, sLim));
        ctx.beginPath();
        ctx.moveTo(limPt.x - normal.x * 5, limPt.y - normal.y * 5);
        ctx.lineTo(limPt.x + normal.x * 5, limPt.y + normal.y * 5);
        ctx.stroke();
      });
      ctx.restore();
    }
    ctx.restore();

    // 2. Pequeña plataforma / carro móvil (Carriage)
    const pos = slider.position;
    const w = slider.width || 46;
    const h = slider.height || 16;
    const halfW = w / 2;

    ctx.save();
    ctx.translate(pos.x, pos.y);
    ctx.rotate(angle);

    ctx.lineWidth = slider.isDragging || isHovered || isSelected ? 2.2 : 1.6;
    ctx.strokeStyle = stroke;
    ctx.fillStyle = "#ffffff";

    // Bloque del cuerpo de la plataforma
    const blockX = -halfW;
    const blockY = -h - 2;
    const blockH = h - 2;

    ctx.beginPath();
    try {
      if (ctx.roundRect) {
        ctx.roundRect(blockX, blockY, w, blockH, [3]);
      } else {
        ctx.rect(blockX, blockY, w, blockH);
      }
    } catch (e) {
      ctx.rect(blockX, blockY, w, blockH);
    }
    ctx.fill();
    ctx.stroke();

    // Carcasa superior de motor si es un Riel Motorizado
    if (slider.isMotorized) {
      const mBoxW = 20;
      const mBoxH = 7;
      ctx.save();
      ctx.fillStyle = slider.motorEnabled ? "#ffffff" : "#f2f2f2";
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.rect(-mBoxW / 2, blockY - mBoxH, mBoxW, mBoxH);
      ctx.fill();
      ctx.stroke();

      ctx.font = '700 7px "SF Mono", monospace';
      ctx.fillStyle = stroke;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      if (this.withExemptText) this.withExemptText(() => ctx.fillText("M", 0, blockY - mBoxH / 2 + 0.5));
      else ctx.fillText("M", 0, blockY - mBoxH / 2 + 0.5);
      ctx.restore();
    }

    // Cojinetes / ruedas de rodadura apoyadas en el riel
    const rollerR = 3.5;
    const rollerOffset = 13;
    [-rollerOffset, rollerOffset].forEach((rx) => {
      ctx.beginPath();
      ctx.arc(rx, -2, rollerR, 0, Math.PI * 2);
      ctx.fillStyle = "#ffffff";
      ctx.fill();
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(rx, -2, 1.2, 0, Math.PI * 2);
      ctx.fillStyle = stroke;
      ctx.fill();
    });

    // Soporte hacia el perno articular inferior (origen 0,0)
    ctx.beginPath();
    ctx.moveTo(-7, -2);
    ctx.lineTo(0, 0);
    ctx.lineTo(7, -2);
    ctx.stroke();

    // Perno articular inferior de conexión
    ctx.beginPath();
    ctx.arc(0, 0, 4.2, 0, Math.PI * 2);
    ctx.fillStyle = "#ffffff";
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(0, 0, 1.5, 0, Math.PI * 2);
    ctx.fillStyle = stroke;
    ctx.fill();

    // Indicador de traslación 1D en la plataforma
    ctx.lineWidth = 1.0;
    ctx.strokeStyle = "rgba(17, 17, 17, 0.45)";
    ctx.beginPath();
    ctx.moveTo(-9, blockY + blockH / 2);
    ctx.lineTo(9, blockY + blockH / 2);
    ctx.moveTo(-6, blockY + blockH / 2 - 2);
    ctx.lineTo(-9, blockY + blockH / 2);
    ctx.lineTo(-6, blockY + blockH / 2 + 2);
    ctx.moveTo(6, blockY + blockH / 2 - 2);
    ctx.lineTo(9, blockY + blockH / 2);
    ctx.lineTo(6, blockY + blockH / 2 + 2);
    ctx.stroke();

    // Indicador visual de selección / arrastre
    if (slider.isDragging || isSelected) {
      ctx.save();
      ctx.setLineDash([3, 3]);
      ctx.lineWidth = 1.3;
      ctx.strokeStyle = stroke;
      const extraTop = slider.isMotorized ? 11 : 4;
      ctx.strokeRect(blockX - 4, blockY - extraTop, w + 8, h + extraTop + 6);
      ctx.restore();
    }

    // Etiqueta técnica minimalista
    ctx.font = '10px "SF Mono", monospace';
    ctx.fillStyle = isDeleteMode && isHovered ? this.accentDeleteColor : "#333333";
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";

    const labelText = slider.isMotorized
      ? (slider.motorEnabled ? `${(Math.abs(slider.sVel || 0) / 100).toFixed(2)} m/s` : "motor detenido")
      : `${slider.mass.toFixed(1)} kg`;
    ctx.fillText(labelText, halfW + 6, blockY + blockH / 2);

    ctx.restore();

    ctx.restore();
  }

  /**
   * Resorte elástico procedural en zigzag (/\/\/\)
   */
  drawSpring(p1, p2, options = {}, isHovered = false, isDeleteMode = false) {
    const ctx = this.ctx;
    const delta = Vector2D.sub(p2, p1);
    const dist = delta.mag();
    if (dist < 1) return;

    const u = Vector2D.mult(delta, 1 / dist); // Paralelo
    const v = u.perpendicular();              // Perpendicular

    const coils = options.coils || 12;
    const amplitude = options.amplitude !== undefined ? options.amplitude : 12;
    const lead = Math.min(options.leadLength || 14, dist * 0.15);

    ctx.save();
    ctx.lineWidth = isHovered ? 2.5 : 1.8;
    ctx.strokeStyle = isDeleteMode && isHovered ? this.accentDeleteColor : this.strokeColor;
    ctx.lineJoin = "miter";
    ctx.lineCap = "round";
    ctx.miterLimit = 3;

    if (options.isDashed) {
      ctx.setLineDash([4, 4]);
    }

    ctx.beginPath();

    // 1. Origen y tramo recto de inicio (lead-in)
    ctx.moveTo(p1.x, p1.y);
    const startLead = Vector2D.add(p1, Vector2D.mult(u, lead));
    ctx.lineTo(startLead.x, startLead.y);

    // 2. Zigzag dinámico
    const endLeadDist = dist - lead;
    const activeLength = Math.max(0, endLeadDist - lead);
    const stepLength = activeLength / coils;

    for (let i = 1; i <= coils; i++) {
      const t = lead + (i - 0.5) * stepLength;
      const side = (i % 2 === 1) ? 1 : -1;
      const peak = Vector2D.add(
        Vector2D.add(p1, Vector2D.mult(u, t)),
        Vector2D.mult(v, side * amplitude)
      );
      ctx.lineTo(peak.x, peak.y);
    }

    // 3. Tramo recto final (lead-out)
    const endLead = Vector2D.add(p1, Vector2D.mult(u, endLeadDist));
    ctx.lineTo(endLead.x, endLead.y);
    ctx.lineTo(p2.x, p2.y);

    ctx.stroke();

    // Terminales / anillas de sujeción
    ctx.beginPath();
    ctx.arc(p1.x, p1.y, 2.5, 0, Math.PI * 2);
    ctx.arc(p2.x, p2.y, 2.5, 0, Math.PI * 2);
    ctx.stroke();

    // Guía lineal esquemática de restricción de eje del resorte 1D (si lockX o lockY están activos)
    if (options.lockX || options.lockY) {
      ctx.save();
      ctx.setLineDash([5, 5]);
      ctx.lineWidth = 1.0;
      ctx.strokeStyle = "rgba(17, 17, 17, 0.4)";
      // Extensión de la guía: la hoja finita completa o, en la hoja infinita, la vista
      const G = this.sheet && this.sheet.infinite ? this.viewRect() : { l: 0, t: 0, r: this.sheet ? this.sheet.width : 1600, b: this.sheet ? this.sheet.height : 1000 };

      if (options.lockX) {
        // Riel vertical: el resorte guía en Y
        const lx = (options.lockedXVal != null) ? options.lockedXVal : (p1.x + p2.x) / 2;
        ctx.beginPath();
        ctx.moveTo(lx, G.t);
        ctx.lineTo(lx, G.b);
        ctx.stroke();

        // Topes de riel en bordes de hoja
        ctx.setLineDash([]);
        ctx.lineWidth = 2.0;
        ctx.beginPath();
        ctx.moveTo(lx - 6, G.t);
        ctx.lineTo(lx + 6, G.t);
        ctx.moveTo(lx - 6, G.b);
        ctx.lineTo(lx + 6, G.b);
        ctx.stroke();

        // Rótulo técnico
        ctx.font = 'bold 9px "SF Mono", monospace';
        ctx.fillStyle = "#111111";
        ctx.textAlign = "left";
        ctx.textBaseline = "top";
        // (la guía punteada ya indica la restricción; sin rótulo)
      }

      if (options.lockY) {
        // Riel horizontal: el resorte guía en X (ideal para sistemas acoplados 1D)
        const ly = (options.lockedYVal != null) ? options.lockedYVal : (p1.y + p2.y) / 2;
        ctx.setLineDash([5, 5]);
        ctx.lineWidth = 1.0;
        ctx.beginPath();
        ctx.moveTo(G.l, ly);
        ctx.lineTo(G.r, ly);
        ctx.stroke();

        // Topes de riel en bordes de hoja
        ctx.setLineDash([]);
        ctx.lineWidth = 2.0;
        ctx.beginPath();
        ctx.moveTo(G.l, ly - 6);
        ctx.lineTo(G.l, ly + 6);
        ctx.moveTo(G.r, ly - 6);
        ctx.lineTo(G.r, ly + 6);
        ctx.stroke();

        // Rótulo técnico
        ctx.font = 'bold 9px "SF Mono", monospace';
        ctx.fillStyle = "#111111";
        ctx.textAlign = "left";
        ctx.textBaseline = "bottom";
        // (la guía punteada ya indica la restricción; sin rótulo)
      }

      ctx.restore();
    }

    ctx.restore();
  }

  /**
   * Varilla rígida (Rod): Línea continua simple con pivotes articulares
   */
  drawRod(p1, p2, options = {}, isHovered = false, isDeleteMode = false) {
    const ctx = this.ctx;
    ctx.save();
    ctx.lineWidth = isHovered ? 3.0 : 2.2;
    ctx.strokeStyle = isDeleteMode && isHovered ? this.accentDeleteColor : this.strokeColor;
    ctx.lineCap = "round";

    if (options.isDashed) {
      ctx.setLineDash([4, 4]);
    }

    // Línea continua de la barra rígida
    ctx.beginPath();
    ctx.moveTo(p1.x, p1.y);
    ctx.lineTo(p2.x, p2.y);
    ctx.stroke();

    // Pequeños aros pivote en los extremos
    const pinR = options.pinRadius || 3.5;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(p1.x, p1.y, pinR, 0, Math.PI * 2);
    ctx.arc(p2.x, p2.y, pinR, 0, Math.PI * 2);
    ctx.fillStyle = "#ffffff";
    ctx.fill();
    ctx.stroke();

    ctx.restore();
  }

  /**
   * Cuerda flexible inelástica (Rope):
   * - Si está templada/tensa: línea 100% recta y tensada sin ninguna curvatura
   * - Si está destensada (slack): curva combeada hacia abajo por gravedad
   */
  drawRope(p1, p2, options = {}, isHovered = false, isDeleteMode = false) {
    const ctx = this.ctx;
    ctx.save();
    ctx.lineWidth = isHovered ? 2.4 : 1.6;
    ctx.strokeStyle = isDeleteMode && isHovered ? this.accentDeleteColor : this.strokeColor;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    if (options.isDashed) {
      ctx.setLineDash([4, 4]);
    }

    // Evaluación precisa: si la cuerda está templada/tensa o en previsualización, es estrictamente recta
    const isTaut = options.isDashed || options.isTaut === true ||
      (options.nominalLength !== undefined && options.centerDist !== undefined && options.centerDist >= options.nominalLength - 1.0);

    ctx.beginPath();
    if (isTaut) {
      // Cuerda templada / tensada: línea totalmente recta
      ctx.moveTo(p1.x, p1.y);
      ctx.lineTo(p2.x, p2.y);
    } else {
      // Cuerda floja (slack): curvatura catenaria por gravedad únicamente cuando no está completamente estirada
      const centerDist = options.centerDist !== undefined ? options.centerDist : p1.dist(p2);
      const nominalLen = options.nominalLength !== undefined ? options.nominalLength : centerDist;
      const slack = Math.max(0, nominalLen - centerDist);
      const sag = Math.min(120, slack * 0.75 + Math.sqrt(Math.max(0, nominalLen * nominalLen - centerDist * centerDist)) * 0.2);

      const midX = (p1.x + p2.x) / 2;
      const midY = (p1.y + p2.y) / 2 + sag;
      ctx.moveTo(p1.x, p1.y);
      ctx.quadraticCurveTo(midX, midY, p2.x, p2.y);
    }
    ctx.stroke();

    // Gazas / nudos esquemáticos en los extremos
    ctx.fillStyle = isDeleteMode && isHovered ? this.accentDeleteColor : this.strokeColor;
    ctx.beginPath();
    ctx.arc(p1.x, p1.y, 2.0, 0, Math.PI * 2);
    ctx.arc(p2.x, p2.y, 2.0, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }

  /**
   * Polea (Pulley): Disco acanalado vectorial técnico con buje central y estribo de montaje.
   * - Polea Fija: Anclada mediante estribo rígido y placa base con rayado a 45° en la dirección de mountAngle.
   * - Polea Móvil: Suspendida por la cuerda, con estribo en U y gancho/anilla inferior para soportar cargas.
   */
  drawPulley(pulley, isHovered = false, isSelected = false, isDeleteMode = false) {
    const ctx = this.ctx;
    const pos = pulley.position;
    const r = pulley.radius || 22;
    const isStatic = !!pulley.isStatic;

    ctx.save();
    ctx.lineWidth = pulley.isDragging || isHovered || isSelected ? 2.4 : 1.8;
    ctx.strokeStyle = isDeleteMode && isHovered ? this.accentDeleteColor : this.strokeColor;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    // 1. Estribo / Soporte estructural
    if (isStatic) {
      // Soporte rígido de fijación en la dirección de mountAngle (-PI/2 hacia arriba por defecto)
      const angle = pulley.mountAngle !== undefined ? pulley.mountAngle : -Math.PI / 2;
      const normX = Math.cos(angle);
      const normY = Math.sin(angle);
      const barAngle = angle + Math.PI / 2;
      const dirX = Math.cos(barAngle);
      const dirY = Math.sin(barAngle);

      const armDist = r + 14;
      const baseX = pos.x + normX * armDist;
      const baseY = pos.y + normY * armDist;
      const baseW = 36;
      const halfW = baseW / 2;

      // Brazos en "V" desde el perno hacia la placa base
      ctx.beginPath();
      ctx.moveTo(pos.x, pos.y);
      ctx.lineTo(baseX - dirX * 10, baseY - dirY * 10);
      ctx.lineTo(baseX - dirX * halfW, baseY - dirY * halfW);
      ctx.lineTo(baseX + dirX * halfW, baseY + dirY * halfW);
      ctx.lineTo(baseX + dirX * 10, baseY + dirY * 10);
      ctx.lineTo(pos.x, pos.y);
      ctx.fillStyle = "rgba(255, 255, 255, 0.9)";
      ctx.fill();
      ctx.stroke();

      // Placa base
      ctx.beginPath();
      ctx.moveTo(baseX - dirX * halfW, baseY - dirY * halfW);
      ctx.lineTo(baseX + dirX * halfW, baseY + dirY * halfW);
      ctx.stroke();

      // Rayado diagonal a 45° detrás de la placa base
      ctx.lineWidth = 1.2;
      const spacing = 6;
      const hatchLen = 7;
      const hatchCount = Math.floor(baseW / spacing);
      const hatchDirX = (normX + dirX) * 0.707;
      const hatchDirY = (normY + dirY) * 0.707;

      ctx.beginPath();
      for (let i = 0; i <= hatchCount; i++) {
        const t = (i * spacing) - halfW;
        const ox = baseX + dirX * t;
        const oy = baseY + dirY * t;
        ctx.moveTo(ox, oy);
        ctx.lineTo(ox + hatchDirX * hatchLen, oy + hatchDirY * hatchLen);
      }
      ctx.stroke();
    } else {
      // Polea Móvil: Estribo en "U" con horquilla y gancho/anilla inferior para suspender cargas
      const uWidth = r * 1.5;
      const uHalf = uWidth / 2;
      const hookDist = r + 16;
      const hookX = pos.x;
      const hookY = pos.y + hookDist;

      // Horquilla en U
      ctx.beginPath();
      ctx.moveTo(pos.x - uHalf, pos.y);
      ctx.lineTo(pos.x - uHalf * 0.7, hookY - 4);
      ctx.lineTo(hookX, hookY);
      ctx.lineTo(pos.x + uHalf * 0.7, hookY - 4);
      ctx.lineTo(pos.x + uHalf, pos.y);
      ctx.stroke();

      // Anilla / Gancho de suspensión inferior
      ctx.beginPath();
      ctx.arc(hookX, hookY + 4, 4, 0, Math.PI * 2);
      ctx.fillStyle = "#ffffff";
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(hookX, hookY + 4, 1.5, 0, Math.PI * 2);
      ctx.fillStyle = isDeleteMode && isHovered ? this.accentDeleteColor : this.strokeColor;
      ctx.fill();
    }

    // 2. Rueda de la polea (disco con canaladura)
    ctx.lineWidth = pulley.isDragging || isHovered || isSelected ? 2.4 : 1.8;
    ctx.strokeStyle = isDeleteMode && isHovered ? this.accentDeleteColor : this.strokeColor;
    ctx.beginPath();
    ctx.arc(pos.x, pos.y, r, 0, Math.PI * 2);
    ctx.fillStyle = "#ffffff";
    ctx.fill();
    ctx.stroke();

    // Llanta interior (groove rim / canal del cable)
    ctx.lineWidth = 1.0;
    ctx.beginPath();
    ctx.arc(pos.x, pos.y, r - 3.5, 0, Math.PI * 2);
    ctx.stroke();

    // 4 radios técnicos (spokes) cruzados en cruz
    const innerR = r - 5.5;
    const hubR = 6;
    ctx.lineWidth = 1.0;
    ctx.beginPath();
    ctx.moveTo(pos.x - innerR, pos.y);
    ctx.lineTo(pos.x - hubR, pos.y);
    ctx.moveTo(pos.x + hubR, pos.y);
    ctx.lineTo(pos.x + innerR, pos.y);
    ctx.moveTo(pos.x, pos.y - innerR);
    ctx.lineTo(pos.x, pos.y - hubR);
    ctx.moveTo(pos.x, pos.y + hubR);
    ctx.lineTo(pos.x, pos.y + innerR);
    ctx.stroke();

    // Buje central
    ctx.beginPath();
    ctx.arc(pos.x, pos.y, hubR, 0, Math.PI * 2);
    ctx.fillStyle = "#ffffff";
    ctx.fill();
    ctx.lineWidth = 1.4;
    ctx.stroke();

    // Perno central / eje
    ctx.beginPath();
    ctx.arc(pos.x, pos.y, 2.2, 0, Math.PI * 2);
    ctx.fillStyle = isDeleteMode && isHovered ? this.accentDeleteColor : this.strokeColor;
    ctx.fill();

    // 3. Indicador de selección
    if (pulley.isDragging || isSelected) {
      ctx.save();
      ctx.setLineDash([3, 3]);
      ctx.lineWidth = 1.4;
      ctx.strokeStyle = this.strokeColor;
      ctx.beginPath();
      ctx.arc(pos.x, pos.y, r + 7, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    // 4. Rótulo técnico
    ctx.font = '10px "SF Mono", monospace';
    ctx.fillStyle = isDeleteMode && isHovered ? this.accentDeleteColor : "#333333";
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    // Polea fija: sin rótulo (no tiene magnitudes variables); polea móvil: su masa
    if (!isStatic) ctx.fillText(`${(pulley.mass || 1.0).toFixed(1)} kg`, pos.x + r + 8, pos.y);

    ctx.restore();
  }

  /**
   * Cuerda continua de polea (Pulley Rope):
   * Conecta Node A y Node B pasando tangencialmente por 1 o N poleas intermedias.
   */
  drawPulleyRope(nodeA, pulleyNodeOrNodes, nodeB, options = {}, isHovered = false, isDeleteMode = false) {
    if (!nodeA || !pulleyNodeOrNodes || !nodeB) return;
    const pulleys = Array.isArray(pulleyNodeOrNodes) ? pulleyNodeOrNodes : [pulleyNodeOrNodes];
    if (pulleys.length === 0) {
      const endpoints = this.getConnectionEndpoints(nodeA, nodeB);
      this.drawRope(endpoints.p1, endpoints.p2, options, isHovered, isDeleteMode);
      return;
    }

    const ctx = this.ctx;
    const pA = nodeA.position ? nodeA.position : nodeA;
    const pB = nodeB.position ? nodeB.position : nodeB;
    const k = pulleys.length;

    ctx.save();
    ctx.lineWidth = isHovered ? 2.6 : 1.8;
    ctx.strokeStyle = isDeleteMode && isHovered ? this.accentDeleteColor : this.strokeColor;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    if (options.isDashed) {
      ctx.setLineDash([4, 4]);
    }

    const pulleyData = [];
    for (let j = 0; j < k; j++) {
      const P = pulleys[j];
      const pP = P.position ? P.position : P;
      const r = Math.max(1, (P.radius || 22) - 1.5);

      const prevObj = (j === 0) ? pA : pulleys[j - 1];
      const nextObj = (j === k - 1) ? pB : pulleys[j + 1];
      const pPrev = prevObj.position ? prevObj.position : prevObj;
      const pNext = nextObj.position ? nextObj.position : nextObj;

      const vPrev = Vector2D.sub(pPrev, pP);
      const vNext = Vector2D.sub(pNext, pP);
      const DPrev = vPrev.mag();
      const DNext = vNext.mag();

      // Mismo sentido de enrollado que la física (fijado al tender la cuerda): si las masas se cruzan,
      // los tramos se dibujan cruzados en X en lugar de saltar al otro lado de la polea
      const cross = vPrev.x * vNext.y - vPrev.y * vNext.x;
      const isClockwise = options.wrap && options.wrap[j] !== undefined ? options.wrap[j] : cross < 0;

      const thetaPrev = Math.atan2(vPrev.y, vPrev.x);
      const alphaPrev = Math.acos(Math.max(-1, Math.min(1, r / Math.max(0.001, DPrev))));
      const phiIn = thetaPrev + (isClockwise ? alphaPrev : -alphaPrev);
      const tanIn = new Vector2D(pP.x + r * Math.cos(phiIn), pP.y + r * Math.sin(phiIn));

      const thetaNext = Math.atan2(vNext.y, vNext.x);
      const alphaNext = Math.acos(Math.max(-1, Math.min(1, r / Math.max(0.001, DNext))));
      const phiOut = thetaNext + (isClockwise ? -alphaNext : alphaNext);
      const tanOut = new Vector2D(pP.x + r * Math.cos(phiOut), pP.y + r * Math.sin(phiOut));

      pulleyData.push({ pP, r, isClockwise, phiIn, phiOut, tanIn, tanOut });
    }

    // Extremos visuales ajustados en perímetro de masas sin sobrepasar nunca el punto tangente
    const getEnd = (node, p, tan) => {
      if (!node || node.type !== "body") return p.clone ? p.clone() : new Vector2D(p.x, p.y);
      const nodeR = node.radius || 20;
      const seg = Vector2D.sub(tan, p);
      const d = seg.mag();
      if (d <= nodeR + 0.5) {
        return tan.clone ? tan.clone() : new Vector2D(tan.x, tan.y);
      }
      return Vector2D.add(p, Vector2D.mult(seg, nodeR / d));
    };

    const endA = getEnd(nodeA, pA, pulleyData[0].tanIn);
    const endB = getEnd(nodeB, pB, pulleyData[k - 1].tanOut);

    ctx.beginPath();
    ctx.moveTo(endA.x, endA.y);

    for (let j = 0; j < k; j++) {
      const pd = pulleyData[j];
      ctx.lineTo(pd.tanIn.x, pd.tanIn.y);
      ctx.arc(pd.pP.x, pd.pP.y, pd.r, pd.phiIn, pd.phiOut, !pd.isClockwise);
      if (j < k - 1) {
        ctx.lineTo(pulleyData[j + 1].tanIn.x, pulleyData[j + 1].tanIn.y);
      }
    }

    ctx.lineTo(endB.x, endB.y);
    ctx.stroke();

    // Gazas en extremos
    ctx.fillStyle = isDeleteMode && isHovered ? this.accentDeleteColor : this.strokeColor;
    ctx.beginPath();
    ctx.arc(endA.x, endA.y, 2.2, 0, Math.PI * 2);
    ctx.arc(endB.x, endB.y, 2.2, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }

  /**
   * Calcula los puntos de anclaje visuales en el perímetro de masas o el perno del soporte
   */
  getConnectionEndpoints(nodeA, nodeB) {
    if (!nodeA || !nodeB) {
      return { p1: new Vector2D(), p2: new Vector2D() };
    }
    const posA = nodeA.position ? nodeA.position : (nodeA.x !== undefined ? nodeA : new Vector2D());
    const posB = nodeB.position ? nodeB.position : (nodeB.x !== undefined ? nodeB : new Vector2D());
    const delta = Vector2D.sub(posB, posA);
    const dist = delta.mag();
    if (dist < 0.001) {
      return { p1: posA.clone(), p2: posB.clone() };
    }

    const u = Vector2D.mult(delta, 1 / dist);
    const offsetA = (nodeA.type === "body") ? (nodeA.radius || 20) : 0;
    const offsetB = (nodeB.type === "body") ? (nodeB.radius || 20) : 0;

    let p1 = posA.clone();
    let p2 = posB.clone();
    if (dist > offsetA + offsetB + 4) {
      p1 = Vector2D.add(posA, Vector2D.mult(u, offsetA));
      p2 = Vector2D.sub(posB, Vector2D.mult(u, offsetB));
    }

    return { p1, p2 };
  }

  /**
   * Previsualización fantasma al conectar nodos (resorte, varilla o cuerda continua)
   */
  drawConnectingPreview(nodeA, targetPos, type, selectedPulleyNode = null, selectedRopeNodes = null) {
    if (!nodeA || !targetPos) return;

    if (type === "rope" && selectedRopeNodes && selectedRopeNodes.length > 0) {
      const startNode = selectedRopeNodes[0];
      const intermediatePulleys = selectedRopeNodes.slice(1);
      if (intermediatePulleys.length > 0) {
        this.drawPulleyRope(
          startNode,
          intermediatePulleys,
          { position: targetPos, type: "preview" },
          { isDashed: true }
        );
      } else {
        const endpoints = this.getConnectionEndpoints(startNode, { position: targetPos, type: "preview" });
        this.drawRope(endpoints.p1, endpoints.p2, { isDashed: true });
      }
      return;
    }

    if (type === "pulley_rope") {
      if (selectedPulleyNode) {
        this.drawPulleyRope(
          nodeA,
          selectedPulleyNode,
          { position: targetPos, type: "preview" },
          { isDashed: true }
        );
      } else {
        const endpoints = this.getConnectionEndpoints(nodeA, { position: targetPos, type: "preview" });
        this.drawRope(endpoints.p1, endpoints.p2, { isDashed: true });
      }
      return;
    }

    const endpoints = this.getConnectionEndpoints(nodeA, { position: targetPos, type: "preview" });

    if (type === "spring") {
      this.drawSpring(endpoints.p1, endpoints.p2, { isDashed: true, coils: 10, amplitude: 10 });
    } else if (type === "damper") {
      this.drawDamper(endpoints.p1, endpoints.p2, null, false, false);
    } else if (type === "rod") {
      this.drawRod(endpoints.p1, endpoints.p2, { isDashed: true });
    } else if (type === "rope") {
      this.drawRope(endpoints.p1, endpoints.p2, { isDashed: true });
    }
  }

  /**
   * Renderiza el estado completo de la simulación
   */
  /** Contorno punteado y nombre de los objetos o sistemas que se están midiendo */
  drawMeasureTargets(engine) {
    const ctx = this.ctx;
    const z = this.camera.zoom || 1;
    for (const t of this.measureTargets) {
      const nodes = t.nodes.filter((n) => engine.nodes.includes(n));
      if (!nodes.length) continue;
      let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
      for (const n of nodes) {
        const r = (n.radius || 14) + 8;
        x0 = Math.min(x0, n.position.x - r); y0 = Math.min(y0, n.position.y - r);
        x1 = Math.max(x1, n.position.x + r); y1 = Math.max(y1, n.position.y + r);
      }
      ctx.save();
      ctx.strokeStyle = "rgba(21, 101, 192, 0.75)";
      ctx.lineWidth = 1.2 / z;
      ctx.setLineDash([5 / z, 4 / z]);
      ctx.beginPath();
      if (ctx.roundRect) ctx.roundRect(x0, y0, x1 - x0, y1 - y0, 8 / z); else ctx.rect(x0, y0, x1 - x0, y1 - y0);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.font = `700 ${10 / z}px "SF Mono", monospace`;
      ctx.fillStyle = "#1565c0";
      ctx.textAlign = "left";
      ctx.textBaseline = "bottom";
      ctx.fillText(t.label, x0, y0 - 3 / z);
      ctx.restore();
    }
  }

  /** Rectángulo del mundo visible en pantalla */
  viewRect() {
    const z = this.camera.zoom || 1;
    const w = this.width > 0 ? this.width : 1280;
    const h = this.height > 0 ? this.height : 800;
    return { l: -this.camera.x / z, t: -this.camera.y / z, r: (w - this.camera.x) / z, b: (h - this.camera.y) / z };
  }

  /** Límites para dibujar ejes, cuadrícula y mapas de campo: margen de la hoja finita o la vista (hoja infinita) */
  drawBounds() {
    const s = this.sheet;
    if (s && s.infinite) return this.viewRect();
    return { l: s.padding, t: s.padding, r: s.width - s.padding, b: s.height - s.padding };
  }

  /** Líneas punteadas de alineación, con marcas en los puntos que coinciden */
  drawAlignGuides(guides) {
    const ctx = this.ctx;
    const z = this.camera.zoom || 1;
    const ext = 18 / z;
    ctx.save();
    ctx.strokeStyle = "#e91e63";
    ctx.lineWidth = 1 / z;
    ctx.setLineDash([5 / z, 4 / z]);
    for (const g of guides) {
      if (g.kind === "mid" || g.kind === "eqx" || g.kind === "eqy") continue;
      ctx.beginPath();
      if (g.kind === "v") {
        ctx.moveTo(g.x, g.a - ext);
        ctx.lineTo(g.x, g.b + ext);
      } else {
        ctx.moveTo(g.a - ext, g.y);
        ctx.lineTo(g.b + ext, g.y);
      }
      ctx.stroke();
    }
    ctx.setLineDash([]);
    ctx.fillStyle = "#e91e63";
    const m = 2.5 / z;
    for (const g of guides) {
      if (!g.pts) continue;
      for (const p of g.pts) {
        ctx.beginPath();
        ctx.moveTo(p.x - m, p.y - m); ctx.lineTo(p.x + m, p.y + m);
        ctx.moveTo(p.x + m, p.y - m); ctx.lineTo(p.x - m, p.y + m);
        ctx.stroke();
      }
    }
    for (const g of guides) if (g.M) this.drawSpacingGuide(g, z);
    ctx.restore();
  }

  /** Cotas de distancia igual: el objeto que se mueve queda centrado entre otros dos */
  drawSpacingGuide(g, z) {
    const ctx = this.ctx;
    const { A, B, M } = g;
    const col = "#e91e63";
    const fmt = (px) => {
      const m = px / (g.ppm || 100);
      return m >= 1 ? m.toFixed(2) + " m" : (m * 100).toFixed(1) + " cm";
    };
    const tick = 5 / z;
    // Segmento con topes en los extremos y rótulo con la distancia
    const dim = (P, Q) => {
      const L = Math.hypot(Q.x - P.x, Q.y - P.y);
      if (L < 1e-6) return;
      const ux = (Q.x - P.x) / L, uy = (Q.y - P.y) / L;
      const nx = -uy * tick, ny = ux * tick;
      ctx.beginPath();
      ctx.moveTo(P.x, P.y); ctx.lineTo(Q.x, Q.y);
      ctx.moveTo(P.x + nx, P.y + ny); ctx.lineTo(P.x - nx, P.y - ny);
      ctx.moveTo(Q.x + nx, Q.y + ny); ctx.lineTo(Q.x - nx, Q.y - ny);
      ctx.stroke();
      const cx = (P.x + Q.x) / 2 + nx * 2.4, cy = (P.y + Q.y) / 2 + ny * 2.4;
      const txt = fmt(L);
      ctx.font = `${11 / z}px system-ui, sans-serif`;
      const w = ctx.measureText(txt).width + 8 / z, h = 15 / z;
      ctx.fillStyle = "#fff";
      ctx.fillRect(cx - w / 2, cy - h / 2, w, h);
      ctx.strokeRect(cx - w / 2, cy - h / 2, w, h);
      ctx.fillStyle = col;
      ctx.textAlign = "center"; ctx.textBaseline = "middle";
      ctx.fillText(txt, cx, cy);
    };
    const thin = (P, Q) => { ctx.save(); ctx.setLineDash([3 / z, 3 / z]); ctx.globalAlpha = 0.6; ctx.beginPath(); ctx.moveTo(P.x, P.y); ctx.lineTo(Q.x, Q.y); ctx.stroke(); ctx.restore(); };
    ctx.save();
    ctx.strokeStyle = col;
    ctx.lineWidth = 1.2 / z;
    ctx.setLineDash([]);
    if (g.kind === "mid") {
      dim(A, M); dim(M, B);
    } else if (g.kind === "eqx") {
      // Cotas horizontales a la altura del objeto centrado
      const y = M.y;
      const a = { x: A.x, y }, b = { x: B.x, y };
      if (Math.abs(A.y - y) > 1) thin(A, a);
      if (Math.abs(B.y - y) > 1) thin(B, b);
      dim(a.x < b.x ? a : b, M); dim(M, a.x < b.x ? b : a);
    } else {
      const x = M.x;
      const a = { x, y: A.y }, b = { x, y: B.y };
      if (Math.abs(A.x - x) > 1) thin(A, a);
      if (Math.abs(B.x - x) > 1) thin(B, b);
      dim(a.y < b.y ? a : b, M); dim(M, a.y < b.y ? b : a);
    }
    // Marca del punto medio
    ctx.fillStyle = col;
    ctx.beginPath(); ctx.arc(M.x, M.y, 3 / z, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  render(engine, inputState) {
    this.checkResize();
    this.clear();

    const ctx = this.ctx;
    ctx.save();
    // Capa de rótulos: todo texto se encola y se ubica al final, por encima de la escena
    const useLabels = !!this.beginLabelCapture;
    if (useLabels) this.beginLabelCapture();

    try {
      // Aplicar transformación 2D de la cámara (Pan y Zoom)
      this.validateCamera();
      ctx.translate(this.camera.x, this.camera.y);
      ctx.scale(this.camera.zoom, this.camera.zoom);

      const fixedPolicy = { priority: 0, movable: false, droppable: true, refFrame: true };
      if (useLabels) {
        this.withLabelPolicy(fixedPolicy, () => {
          this.drawSheet(engine.referenceFrame);
          this.drawReferenceFrame(engine.referenceFrame, inputState);
        });
      } else {
        this.drawSheet(engine.referenceFrame);
        this.drawReferenceFrame(engine.referenceFrame, inputState);
      }

      const isDeleteMode = inputState.activeTool === "delete";
      const viz = this.viz || {};
      const instruments = engine.instruments || [];

      // 0a. Medios y regiones de campo (fluidos, cubeta de ondas, placas, campo magnético) por detrás de todo
      const BACKGROUND = ["fluid", "ripple", "efield", "bfield"];
      for (const inst of instruments) {
        if (BACKGROUND.includes(inst.type)) {
          this.drawBackgroundInstrument(inst, engine, inputState.hoveredInstrument === inst, inputState.selectedEntity === inst, isDeleteMode);
        }
      }
      // 0b. Campo eléctrico (equipotenciales, líneas, vectores) y rastros de trayectoria
      if (viz.equipotentials) this.drawEquipotentials(engine);
      if (viz.fieldLines) this.drawFieldLines(engine);
      if (viz.efield && this.drawElectricField) this.drawElectricField(engine);
      if (this.drawTrails) this.drawTrails(engine, viz);

      // Pares resorte–amortiguador en paralelo: se dibujan desplazados lateralmente
      const pairKey = (c) => [c.nodeA.id, c.nodeB.id].sort().join("|");
      const springPairs = new Set(engine.connectors.filter((c) => c.type === "spring").map(pairKey));
      const damperPairs = new Set(engine.connectors.filter((c) => c.type === "damper").map(pairKey));

      // 1. Dibujar conectores (resortes, varillas, cuerdas y cuerdas de polea)
      for (const conn of engine.connectors) {
        if (!conn) continue;
        const isHovered = inputState.hoveredConnector === conn;
        const isSelected = inputState.selectedEntity === conn;

        if (conn.type === "spring2d") {
          if (this.drawSpring2D) this.drawSpring2D(conn, isHovered || isSelected, isDeleteMode);
          continue;
        }

        if (conn.type === "damper") {
          let { p1, p2 } = this.getConnectionEndpoints(conn.nodeA, conn.nodeB);
          if (springPairs.has(pairKey(conn))) {
            const d = Vector2D.sub(p2, p1);
            const len = d.mag() || 1;
            // Orientación común del par (por id de nodo): cada elemento queda siempre a su lado
            const fl = conn.nodeA.id < conn.nodeB.id ? 1 : -1;
            const off = new Vector2D((-d.y / len) * 11 * fl, (d.x / len) * 11 * fl);
            p1 = Vector2D.add(p1, off);
            p2 = Vector2D.add(p2, off);
          }
          this.drawDamper(p1, p2, conn, isHovered || isSelected, isDeleteMode);
          continue;
        }

        if (conn.type === "pulley_rope" || (conn.type === "rope" && conn.pulleyNodes && conn.pulleyNodes.length > 0)) {
          const pulleys = (conn.pulleyNodes && conn.pulleyNodes.length > 0)
            ? conn.pulleyNodes
            : (conn.pulleyNode ? [conn.pulleyNode] : []);
          this.drawPulleyRope(
            conn.nodeA,
            pulleys,
            conn.nodeB,
            { isTaut: conn.isTaut, wrap: conn._wrap },
            isHovered || isSelected,
            isDeleteMode
          );
          continue;
        }

        if (!conn.nodeA || !conn.nodeB) continue;
        const endpoints = this.getConnectionEndpoints(conn.nodeA, conn.nodeB);

        if (conn.type === "spring" && damperPairs.has(pairKey(conn))) {
          const d = Vector2D.sub(endpoints.p2, endpoints.p1);
          const len = d.mag() || 1;
          const fl = conn.nodeA.id < conn.nodeB.id ? 1 : -1;
          const off = new Vector2D((d.y / len) * 11 * fl, (-d.x / len) * 11 * fl);
          // Yugos de unión de los elementos en paralelo
          const ctxY = this.ctx;
          ctxY.save();
          ctxY.strokeStyle = this.strokeColor;
          ctxY.lineWidth = 1.6;
          ctxY.beginPath();
          ctxY.moveTo(endpoints.p1.x + off.x, endpoints.p1.y + off.y);
          ctxY.lineTo(endpoints.p1.x - off.x, endpoints.p1.y - off.y);
          ctxY.moveTo(endpoints.p2.x + off.x, endpoints.p2.y + off.y);
          ctxY.lineTo(endpoints.p2.x - off.x, endpoints.p2.y - off.y);
          ctxY.stroke();
          ctxY.restore();
          endpoints.p1 = Vector2D.add(endpoints.p1, off);
          endpoints.p2 = Vector2D.add(endpoints.p2, off);
        }

        if (conn.type === "spring") {
          this.drawSpring(
            endpoints.p1,
            endpoints.p2,
            {
              coils: conn.coils,
              amplitude: conn.amplitude,
              lockX: conn.lockX,
              lockY: conn.lockY,
              lockedXVal: conn.lockedXVal,
              lockedYVal: conn.lockedYVal
            },
            isHovered || isSelected,
            isDeleteMode
          );
        } else if (conn.type === "rod") {
          this.drawRod(
            endpoints.p1,
            endpoints.p2,
            { pinRadius: conn.pinRadius },
            isHovered || isSelected,
            isDeleteMode
          );
        } else if (conn.type === "rope") {
          const centerDist = conn.nodeA.position && conn.nodeB.position ? conn.nodeA.position.dist(conn.nodeB.position) : 0;
          const isTaut = conn.isTaut || centerDist >= (conn.length - 1.2);
          this.drawRope(
            endpoints.p1,
            endpoints.p2,
            {
              isTaut: isTaut,
              centerDist: centerDist,
              nominalLength: conn.length
            },
            isHovered || isSelected,
            isDeleteMode
          );
        }
      }

      // 2. Previsualización de conexión activa (arrastrando hacia nodo B o poleas)
      const hasRopeNodes = inputState.selectedRopeNodes && inputState.selectedRopeNodes.length > 0;
      const previewStart = hasRopeNodes ? inputState.selectedRopeNodes[0] : inputState.selectedNodeA;
      if (previewStart && inputState.currentMousePos) {
        this.drawConnectingPreview(
          previewStart,
          inputState.currentMousePos,
          inputState.activeTool,
          inputState.selectedPulleyNode || null,
          inputState.selectedRopeNodes || null
        );
      }

      // 3. Dibujar nodos (soportes fijos, masas, rieles y poleas)
      for (const node of engine.nodes) {
        if (!node || !node.position) continue;
        const isHovered = inputState.hoveredNode === node;
        const isInRopeChain = inputState.selectedRopeNodes && inputState.selectedRopeNodes.includes(node);
        const isSelected = inputState.selectedNodeA === node || inputState.selectedPulleyNode === node || isInRopeChain || inputState.selectedEntity === node;

        if (node.type === "anchor") {
          // El centro de un resorte 2D se dibuja como la marca del equilibrio, no como un soporte
          if (engine.connectors.some((c) => c.type === "spring2d" && c.nodeA === node)) {
            if (this.drawSpring2DCenter) this.drawSpring2DCenter(node, isHovered, isSelected, isDeleteMode);
          } else {
            this.drawAnchor(node, isHovered, isSelected, isDeleteMode);
          }
        } else if (node.type === "body") {
          this.drawBody(node, isHovered, isSelected, isDeleteMode);
          if (node.charge) this.drawBodyCharge(node);
        } else if (node.type === "slider") {
          this.drawSlider(node, isHovered, isSelected, isDeleteMode);
        } else if (node.type === "pulley") {
          this.drawPulley(node, isHovered, isSelected, isDeleteMode);
        } else if (node.type === "charge") {
          this.drawPointCharge(node, isHovered, isSelected, isDeleteMode);
        } else if (node.type === "attractor") {
          this.drawAttractor(node, isHovered, isSelected, isDeleteMode);
        }
      }

      // 3b. Lo que se mide en la tabla o la gráfica: contorno punteado con su nombre
      if (this.measureTargets && this.measureTargets.length) this.drawMeasureTargets(engine);

      // 4. Instrumentos de medición y dispositivos
      for (const inst of instruments) {
        if (["fluid", "ripple", "efield", "bfield"].includes(inst.type)) continue;
        this.drawInstrument(inst, engine, inputState.hoveredInstrument === inst, inputState.selectedEntity === inst, isDeleteMode);
      }

      // 5. Capas didácticas: vectores, condiciones iniciales y diagrama de cuerpo libre
      this.drawInitialVelocities(engine);
      if (viz.velocity || viz.acceleration) this.drawMotionVectors(engine, viz, inputState);
      if (viz.freeBody) this.drawFreeBodyDiagrams(engine, inputState);
      // 6. Guías de alineación temporales (al colocar o arrastrar objetos)
      if (inputState && inputState.alignGuides && inputState.alignGuides.length) this.drawAlignGuides(inputState.alignGuides);
    } catch (err) {
      console.error("Renderer error during render loop:", err);
    } finally {
      ctx.restore();
      if (useLabels) this.endLabelCapture();
    }
    // Leyenda de capas en coordenadas de pantalla (independiente del zoom y del desplazamiento)
    try {
      this._legendRect = null;
      if (this.drawVizLegend) this.drawVizLegend(engine, inputState);
    } catch (err) {
      console.error("Legend error:", err);
    }
    // Rótulos: por encima de todo, legibles y sin obstrucciones
    try {
      if (useLabels) this.layoutAndDrawLabels(engine);
    } catch (err) {
      console.error("Label layout error:", err);
    }
  }
}


/* ==========================================================================
   FILE: js/lab_renderer.js
   ========================================================================== */
/**
 * ============================================================================
 * lab_renderer.js — Dibujo esquemático de los objetos e indicadores del Laboratorio
 * (mismo lenguaje visual de plano técnico: trazo negro, rellenos blancos, rótulos monoespaciados)
 * ============================================================================
 */






const COLOR_V = "#1565c0";      // velocidad
const COLOR_A = "#e65100";      // aceleración
const COLOR_F = "#6a1b9a";      // fuerzas / campo
const COLOR_FLUID = "21, 101, 192";
const FONT = '10px "SF Mono", monospace';
const FONT_SMALL = '9px "SF Mono", monospace';

function arrow(ctx, x1, y1, x2, y2, color, width = 1.8, dashed = false, head = 7) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy);
  if (len < 2) return;
  // Los vectores físicos son obstáculos para la capa de rótulos (no deben quedar tapados)
  if (ctx._labelSink && width >= 1.8) ctx._labelSink.addArrowObstacle(x1, y1, x2, y2, width);
  const ux = dx / len;
  const uy = dy / len;
  ctx.save();
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = "round";
  if (dashed) ctx.setLineDash([4, 3]);
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2 - ux * head * 0.6, y2 - uy * head * 0.6);
  ctx.stroke();
  ctx.setLineDash([]);
  const h = Math.min(head, len * 0.6);
  ctx.beginPath();
  ctx.moveTo(x2, y2);
  ctx.lineTo(x2 - ux * h - uy * h * 0.45, y2 - uy * h + ux * h * 0.45);
  ctx.lineTo(x2 - ux * h + uy * h * 0.45, y2 - uy * h - ux * h * 0.45);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function labelBox(ctx, x, y, lines, opts = {}) {
  // Con la capa de rótulos activa, el recuadro se ubica y dibuja al final del fotograma
  if (ctx._labelSink) {
    ctx._labelSink.queueBox(x, y, lines, opts);
    return;
  }
  ctx.save();
  ctx.font = opts.font || FONT_SMALL;
  const lh = 12;
  const w = Math.max(...lines.map((l) => ctx.measureText(l).width)) + 10;
  const h = lines.length * lh + 6;
  const bx = opts.alignRight ? x - w : x;
  ctx.fillStyle = "rgba(255,255,255,0.94)";
  ctx.strokeStyle = opts.color || "#111111";
  ctx.lineWidth = 1;
  ctx.fillRect(bx, y, w, h);
  ctx.strokeRect(bx, y, w, h);
  ctx.fillStyle = opts.color || "#111111";
  ctx.textAlign = "left";
  ctx.textBaseline = "top";
  lines.forEach((l, i) => ctx.fillText(l, bx + 5, y + 4 + i * lh));
  ctx.restore();
}

function fixed(v, d = 2) {
  return v === null || v === undefined || !isFinite(v) ? "—" : v.toFixed(d);
}

Object.assign(Renderer.prototype, {
  /**
   * Resorte 2D: marco con cuatro guías; en cada una se desliza el extremo de un resorte,
   * de modo que los resortes horizontales sólo empujan en x (k_x) y los verticales en y (k_y)
   */
  drawSpring2D(conn, isHovered = false, isDeleteMode = false) {
    const ctx = this.ctx;
    const c = conn.nodeA.position, S = conn.frame;
    const col = isDeleteMode && isHovered ? this.accentDeleteColor : this.strokeColor;
    ctx.save();
    // Marco y guías
    ctx.strokeStyle = col;
    ctx.lineWidth = isHovered ? 2 : 1.4;
    ctx.strokeRect(c.x - S, c.y - S, 2 * S, 2 * S);
    ctx.lineWidth = 0.8;
    ctx.globalAlpha = 0.55;
    ctx.strokeRect(c.x - S + 5, c.y - S + 5, 2 * S - 10, 2 * S - 10);
    ctx.globalAlpha = 1;
    // Ejes de equilibrio
    ctx.setLineDash([3, 4]);
    ctx.strokeStyle = "#9a9a94";
    ctx.lineWidth = 0.8;
    ctx.beginPath();
    ctx.moveTo(c.x - S, c.y); ctx.lineTo(c.x + S, c.y);
    ctx.moveTo(c.x, c.y - S); ctx.lineTo(c.x, c.y + S);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();
    // Cuatro resortes desde las guías hasta la masa
    const p = conn.framePoints();
    const m = conn.nodeB.position;
    const r = conn.nodeB.radius || 0;
    const toward = (from) => {
      const d = Vector2D.sub(m, from);
      const L = d.mag();
      return L > r + 2 ? Vector2D.add(from, Vector2D.mult(d, (L - r) / L)) : null;
    };
    for (const [key, k] of [["left", conn.kx], ["right", conn.kx], ["top", conn.ky], ["bottom", conn.ky]]) {
      const a = p[key];
      const b = toward(a);
      const inner = Vector2D.add(a, new Vector2D(key === "left" ? 5 : key === "right" ? -5 : 0, key === "top" ? 5 : key === "bottom" ? -5 : 0));
      if (b) this.drawSpring(inner, b, { coils: Math.max(7, Math.min(16, Math.round(6 + k / 5))), amplitude: 6, leadLength: 10 }, isHovered, isDeleteMode);
      // Corredera sobre la guía
      ctx.save();
      ctx.fillStyle = "#ffffff";
      ctx.strokeStyle = col;
      ctx.lineWidth = 1.2;
      const horiz = key === "top" || key === "bottom";
      ctx.fillRect(inner.x - (horiz ? 6 : 3) - (key === "left" ? 2 : key === "right" ? -2 : 0), inner.y - (horiz ? 3 : 6) - (key === "top" ? 2 : key === "bottom" ? -2 : 0), horiz ? 12 : 6, horiz ? 6 : 12);
      ctx.strokeRect(inner.x - (horiz ? 6 : 3) - (key === "left" ? 2 : key === "right" ? -2 : 0), inner.y - (horiz ? 3 : 6) - (key === "top" ? 2 : key === "bottom" ? -2 : 0), horiz ? 12 : 6, horiz ? 6 : 12);
      ctx.restore();
    }
    if (isHovered) {
      labelBox(ctx, c.x + S + 6, c.y - S, [`k_x = ${conn.kx.toFixed(1)} N/m`, `k_y = ${conn.ky.toFixed(1)} N/m`], { color: col });
    }
  },

  /** Centro (equilibrio) de un resorte 2D */
  drawSpring2DCenter(node, isHovered = false, isSelected = false, isDeleteMode = false) {
    const ctx = this.ctx;
    const c = node.position;
    ctx.save();
    ctx.strokeStyle = isDeleteMode && isHovered ? this.accentDeleteColor : this.strokeColor;
    ctx.lineWidth = isHovered || isSelected ? 2 : 1.3;
    ctx.beginPath();
    ctx.arc(c.x, c.y, 5, 0, Math.PI * 2);
    ctx.moveTo(c.x - 9, c.y); ctx.lineTo(c.x + 9, c.y);
    ctx.moveTo(c.x, c.y - 9); ctx.lineTo(c.x, c.y + 9);
    ctx.stroke();
    if (isSelected) {
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.arc(c.x, c.y, 12, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();
  },

  /**
   * Amortiguador viscoso (dashpot): cilindro con aceite y pistón
   */
  drawDamper(p1, p2, damper, isHovered = false, isDeleteMode = false) {
    const ctx = this.ctx;
    const delta = Vector2D.sub(p2, p1);
    const L = delta.mag();
    if (L < 4) return;
    const u = Vector2D.mult(delta, 1 / L);
    const n = new Vector2D(-u.y, u.x);
    const stroke = isDeleteMode && isHovered ? this.accentDeleteColor : this.strokeColor;
    const ref = damper ? damper.refLength : L;
    const lead = 10;
    const cylLen = Math.max(22, Math.min(L * 0.55, ref * 0.5));
    const rodLen = Math.max(8, ref - lead - cylLen * 0.5);
    const piston = Math.max(lead + 4, Math.min(lead + cylLen - 3, L - rodLen));
    const hw = 8;
    const at = (s, off = 0) => new Vector2D(p1.x + u.x * s + n.x * off, p1.y + u.y * s + n.y * off);

    ctx.save();
    ctx.strokeStyle = stroke;
    ctx.lineWidth = isHovered ? 2.4 : 1.7;
    ctx.lineCap = "round";
    // Vástago del cilindro
    let a = at(0), b = at(lead);
    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.lineTo(b.x, b.y);
    ctx.stroke();
    // Cilindro (fondo cerrado en el lado de A, abierto hacia B) con fluido viscoso
    const c1 = at(lead, -hw), c2 = at(lead, hw), c3 = at(lead + cylLen, hw), c4 = at(lead + cylLen, -hw);
    ctx.fillStyle = "rgba(17,17,17,0.06)";
    ctx.beginPath();
    ctx.moveTo(c1.x, c1.y);
    ctx.lineTo(c2.x, c2.y);
    ctx.lineTo(c3.x, c3.y);
    ctx.lineTo(c4.x, c4.y);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(c4.x, c4.y);
    ctx.lineTo(c1.x, c1.y);
    ctx.lineTo(c2.x, c2.y);
    ctx.lineTo(c3.x, c3.y);
    ctx.stroke();
    // Pistón y vástago hasta B
    const pA = at(piston, -hw + 2.5), pB = at(piston, hw - 2.5);
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(pA.x, pA.y);
    ctx.lineTo(pB.x, pB.y);
    ctx.stroke();
    ctx.lineWidth = isHovered ? 2.4 : 1.7;
    a = at(piston);
    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.lineTo(p2.x, p2.y);
    ctx.stroke();
    // Pernos
    ctx.fillStyle = "#ffffff";
    ctx.lineWidth = 1.4;
    [p1, p2].forEach((p) => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, 3.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    });
    if (damper && isHovered) {
      ctx.font = FONT_SMALL;
      ctx.fillStyle = "#333333";
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      const m = at(lead + cylLen * 0.5, hw + 12);
      ctx.fillText(`c = ${damper.coefficient.toFixed(1)} N·s/m`, m.x, m.y);
    }
    ctx.restore();
  },

  /**
   * Carga puntual fija Q
   */
  drawPointCharge(q, isHovered = false, isSelected = false, isDeleteMode = false) {
    const ctx = this.ctx;
    const p = q.position;
    const r = q.radius || 15;
    const stroke = isDeleteMode && isHovered ? this.accentDeleteColor : this.strokeColor;
    ctx.save();
    // Base de anclaje rayada
    ctx.strokeStyle = stroke;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(p.x - 12, p.y + r + 7);
    ctx.lineTo(p.x + 12, p.y + r + 7);
    ctx.moveTo(p.x, p.y + r);
    ctx.lineTo(p.x, p.y + r + 7);
    ctx.stroke();
    ctx.lineWidth = 1.0;
    ctx.beginPath();
    for (let i = -12; i <= 8; i += 5) {
      ctx.moveTo(p.x + i, p.y + r + 7);
      ctx.lineTo(p.x + i + 5, p.y + r + 13);
    }
    ctx.stroke();
    // Esfera con doble aro
    ctx.lineWidth = isHovered || isSelected ? 2.4 : 1.8;
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.lineWidth = 0.9;
    ctx.beginPath();
    ctx.arc(p.x, p.y, r - 3.5, 0, Math.PI * 2);
    ctx.stroke();
    // Signo
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(p.x - 6, p.y);
    ctx.lineTo(p.x + 6, p.y);
    if (q.charge > 0) {
      ctx.moveTo(p.x, p.y - 6);
      ctx.lineTo(p.x, p.y + 6);
    }
    ctx.stroke();
    if (isSelected || q.isDragging) {
      ctx.setLineDash([3, 3]);
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.arc(p.x, p.y, r + 6, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
    }
    ctx.font = FONT;
    ctx.fillStyle = isDeleteMode && isHovered ? this.accentDeleteColor : "#333333";
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText(`${q.charge > 0 ? "+" : ""}${q.charge.toFixed(0)} µC`, p.x + r + 6, p.y);
    ctx.restore();
  },

  /**
   * Astro central (fuente de gravitación)
   */
  drawAttractor(at, isHovered = false, isSelected = false, isDeleteMode = false) {
    const ctx = this.ctx;
    const p = at.position;
    const r = at.radius || 26;
    const stroke = isDeleteMode && isHovered ? this.accentDeleteColor : this.strokeColor;
    ctx.save();
    // Halo de influencia
    ctx.strokeStyle = "rgba(17,17,17,0.25)";
    ctx.setLineDash([2, 4]);
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(p.x, p.y, r + 10, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
    // Disco con rayado (cuerpo masivo)
    ctx.fillStyle = "#ffffff";
    ctx.strokeStyle = stroke;
    ctx.lineWidth = isHovered || isSelected ? 2.6 : 2.0;
    ctx.beginPath();
    ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.save();
    ctx.clip();
    ctx.lineWidth = 0.9;
    ctx.strokeStyle = "rgba(17,17,17,0.45)";
    ctx.beginPath();
    for (let i = -2 * r; i <= 2 * r; i += 6) {
      ctx.moveTo(p.x + i - r, p.y - r);
      ctx.lineTo(p.x + i + r, p.y + r);
    }
    ctx.stroke();
    ctx.restore();
    ctx.beginPath();
    ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
    ctx.stroke();
    // Centro de masa
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.arc(p.x, p.y, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    if (isSelected || at.isDragging) {
      ctx.setLineDash([3, 3]);
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.arc(p.x, p.y, r + 6, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
    }
    const exp = Math.floor(Math.log10(at.massKg));
    const mant = at.massKg / Math.pow(10, exp);
    ctx.font = FONT;
    ctx.fillStyle = isDeleteMode && isHovered ? this.accentDeleteColor : "#333333";
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText(`${mant.toFixed(1)}×10^${exp} kg`, p.x + r + 12, p.y);
    ctx.restore();
  },

  /**
   * Insignia de carga sobre una masa móvil
   */
  drawBodyCharge(body) {
    if (!body.charge) return;
    const ctx = this.ctx;
    const r = body.radius || 20;
    const cx = body.position.x + r * 0.72;
    const cy = body.position.y - r * 0.72;
    ctx.save();
    ctx.fillStyle = "#ffffff";
    ctx.strokeStyle = COLOR_F;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.arc(cx, cy, 6.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(cx - 3.5, cy);
    ctx.lineTo(cx + 3.5, cy);
    if (body.charge > 0) {
      ctx.moveTo(cx, cy - 3.5);
      ctx.lineTo(cx, cy + 3.5);
    }
    ctx.stroke();
    // El valor de la carga se muestra en el rótulo único del cuerpo (drawBody)
    ctx.restore();
  },

  /**
   * Tanque de fluido con superficie libre (símbolo ▽)
   */
  drawFluid(tank, engine, isHovered = false, isSelected = false, isDeleteMode = false) {
    const ctx = this.ctx;
    const ppm = engine.pixelsPerMeter;
    const top = tank.top;
    const rimTop = top - tank.rimHeight;
    const stroke = isDeleteMode && isHovered ? this.accentDeleteColor : this.strokeColor;
    ctx.save();
    // Fluido
    ctx.fillStyle = `rgba(${COLOR_FLUID}, 0.10)`;
    ctx.fillRect(tank.x, top, tank.width, tank.bottom - top);
    // Líneas de ondulación sutiles
    ctx.strokeStyle = `rgba(${COLOR_FLUID}, 0.25)`;
    ctx.lineWidth = 1;
    for (let y = top + 30; y < tank.bottom - 10; y += 40) {
      ctx.beginPath();
      for (let x = tank.x + 20; x < tank.x + tank.width - 30; x += 60) {
        ctx.moveTo(x, y);
        ctx.quadraticCurveTo(x + 7, y - 3, x + 14, y);
        ctx.quadraticCurveTo(x + 21, y + 3, x + 28, y);
      }
      ctx.stroke();
    }
    // Superficie libre
    ctx.strokeStyle = `rgba(${COLOR_FLUID}, 0.9)`;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(tank.x, top);
    ctx.lineTo(tank.x + tank.width, top);
    ctx.stroke();
    // Símbolo de superficie libre ▽
    const sx = tank.x + tank.width - 40;
    ctx.strokeStyle = stroke;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(sx - 6, top - 11);
    ctx.lineTo(sx + 6, top - 11);
    ctx.lineTo(sx, top - 1);
    ctx.closePath();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(sx - 8, top + 4);
    ctx.lineTo(sx + 8, top + 4);
    ctx.moveTo(sx - 5, top + 8);
    ctx.lineTo(sx + 5, top + 8);
    ctx.stroke();
    // Paredes y fondo
    ctx.lineWidth = isHovered || isSelected ? 3.0 : 2.4;
    ctx.beginPath();
    ctx.moveTo(tank.x, rimTop);
    ctx.lineTo(tank.x, tank.bottom);
    ctx.lineTo(tank.x + tank.width, tank.bottom);
    ctx.lineTo(tank.x + tank.width, rimTop);
    ctx.stroke();
    // Escala de profundidad (cada 0.1 m)
    ctx.lineWidth = 1;
    ctx.strokeStyle = "rgba(17,17,17,0.55)";
    ctx.font = FONT_SMALL;
    ctx.fillStyle = "#555555";
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    const step = 0.1 * ppm;
    for (let i = 1; top + i * step < tank.bottom - 2; i++) {
      const y = top + i * step;
      const major = i % 5 === 0;
      ctx.beginPath();
      ctx.moveTo(tank.x, y);
      ctx.lineTo(tank.x + (major ? 9 : 5), y);
      ctx.stroke();
      if (major) ctx.fillText(`${(i * 0.1).toFixed(1)} m`, tank.x + 12, y);
    }
    ctx.font = FONT;
    ctx.fillStyle = isDeleteMode && isHovered ? this.accentDeleteColor : "#333333";
    ctx.textBaseline = "bottom";
    ctx.fillText(`${tank.fluidName} · ${tank.density.toFixed(0)} kg/m³`, tank.x + 4, rimTop - 4);
    if (isSelected) {
      ctx.setLineDash([3, 3]);
      ctx.lineWidth = 1.2;
      ctx.strokeStyle = this.strokeColor;
      ctx.strokeRect(tank.x - 5, rimTop - 5, tank.width + 10, tank.bottom - rimTop + 5);
      ctx.setLineDash([]);
      ctx.fillStyle = "#ffffff";
      ctx.lineWidth = 1.4;
      [[tank.x + tank.width, (top + tank.bottom) / 2], [tank.x + tank.width / 2, top]].forEach(([hx, hy]) => {
        ctx.fillRect(hx - 4.5, hy - 4.5, 9, 9);
        ctx.strokeRect(hx - 4.5, hy - 4.5, 9, 9);
      });
    }
    ctx.restore();
  },

  /**
   * Fotopuerta: dos postes con haz láser y lecturas
   */
  drawPhotogate(gate, isHovered = false, isSelected = false, isDeleteMode = false) {
    const ctx = this.ctx;
    const { p1, p2 } = gate.getEnds();
    const u = Vector2D.sub(p2, p1);
    const len = u.mag();
    if (len < 1) return;
    u.mult(1 / len);
    const n = new Vector2D(-u.y, u.x);
    const stroke = isDeleteMode && isHovered ? this.accentDeleteColor : this.strokeColor;
    ctx.save();
    // Haz
    ctx.strokeStyle = gate.blockedNow ? "rgba(211,47,47,0.95)" : "rgba(211,47,47,0.55)";
    ctx.lineWidth = gate.blockedNow ? 2.0 : 1.2;
    ctx.setLineDash(gate.blockedNow ? [] : [5, 3]);
    ctx.beginPath();
    ctx.moveTo(p1.x, p1.y);
    ctx.lineTo(p2.x, p2.y);
    ctx.stroke();
    ctx.setLineDash([]);
    // Postes emisor / receptor
    ctx.strokeStyle = stroke;
    ctx.fillStyle = "#ffffff";
    ctx.lineWidth = isHovered || isSelected ? 2.2 : 1.6;
    [[p1, -1], [p2, 1]].forEach(([p, sgn]) => {
      const c = Vector2D.add(p, Vector2D.mult(u, sgn * 7));
      ctx.save();
      ctx.translate(c.x, c.y);
      ctx.rotate(Math.atan2(u.y, u.x));
      ctx.beginPath();
      ctx.rect(-7, -6, 14, 12);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(-sgn * 7, 0, 2, 0, Math.PI * 2);
      ctx.fillStyle = gate.blockedNow ? "#d32f2f" : "#111111";
      ctx.fill();
      ctx.restore();
    });
    if (isSelected) {
      ctx.setLineDash([3, 3]);
      ctx.lineWidth = 1.1;
      ctx.strokeStyle = this.strokeColor;
      ctx.beginPath();
      ctx.moveTo(p1.x + n.x * 12, p1.y + n.y * 12);
      ctx.lineTo(p2.x + n.x * 12, p2.y + n.y * 12);
      ctx.lineTo(p2.x - n.x * 12, p2.y - n.y * 12);
      ctx.lineTo(p1.x - n.x * 12, p1.y - n.y * 12);
      ctx.closePath();
      ctx.stroke();
      ctx.setLineDash([]);
    }
    // Lecturas
    const anchorPt = Vector2D.add(p2, Vector2D.mult(u, 16));
    // Sólo las lecturas disponibles (el detalle completo está en el inspector)
    const parts = [];
    if (gate.lastGateSpeed !== null) parts.push(`v = ${fixed(gate.lastGateSpeed)} m/s`);
    if (gate.period !== null) parts.push(`T = ${fixed(gate.period, 3)} s`);
    else if (gate.crossings.length) parts.push(`t = ${fixed(gate.crossings[gate.crossings.length - 1].t, 3)} s`);
    const lines = [parts.length ? parts.join(" · ") : "—"];
    labelBox(ctx, anchorPt.x + 4, anchorPt.y - 8, lines, { color: isDeleteMode && isHovered ? this.accentDeleteColor : "#111111", fixed: true });
    ctx.restore();
  },

  /**
   * Cinta métrica con graduación en metros
   */
  drawRuler(ruler, engine, isHovered = false, isSelected = false, isDeleteMode = false) {
    const ctx = this.ctx;
    const ppm = engine.pixelsPerMeter;
    const d = Vector2D.sub(ruler.p2, ruler.p1);
    const len = d.mag();
    const stroke = isDeleteMode && isHovered ? this.accentDeleteColor : "#8d6e00";
    ctx.save();
    ctx.strokeStyle = stroke;
    ctx.lineWidth = isHovered || isSelected ? 2.2 : 1.6;
    ctx.beginPath();
    ctx.moveTo(ruler.p1.x, ruler.p1.y);
    ctx.lineTo(ruler.p2.x, ruler.p2.y);
    ctx.stroke();
    if (len > 1) {
      const u = Vector2D.mult(d, 1 / len);
      const n = new Vector2D(-u.y, u.x);
      const step = 0.1 * ppm;
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let i = 0; i * step <= len + 0.01; i++) {
        const t = i * step;
        const s = i % 10 === 0 ? 9 : (i % 5 === 0 ? 6 : 3.5);
        const px = ruler.p1.x + u.x * t;
        const py = ruler.p1.y + u.y * t;
        ctx.moveTo(px, py);
        ctx.lineTo(px + n.x * s, py + n.y * s);
      }
      ctx.stroke();
    }
    ctx.fillStyle = "#ffffff";
    ctx.lineWidth = 1.5;
    [ruler.p1, ruler.p2].forEach((p) => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, 4.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    });
    const dxM = d.x / ppm;
    const dyM = -d.y / ppm;
    const mid = Vector2D.mult(Vector2D.add(ruler.p1, ruler.p2), 0.5);
    void dxM; void dyM;
    labelBox(ctx, mid.x + 8, mid.y + 8, [`${(len / ppm).toFixed(3)} m`], { color: isDeleteMode && isHovered ? this.accentDeleteColor : "#5d4600", fixed: true });
    ctx.restore();
  },

  /**
   * Lanzador de proyectiles con transportador y trayectoria teórica
   */
  drawLauncher(L, engine, isHovered = false, isSelected = false, isDeleteMode = false) {
    const ctx = this.ctx;
    const p = L.position;
    const stroke = isDeleteMode && isHovered ? this.accentDeleteColor : this.strokeColor;
    const th = (L.angleDeg * Math.PI) / 180;
    ctx.save();
    if (L.showTheory) this.drawLauncherTheory(L, engine);
    // Transportador
    ctx.strokeStyle = "rgba(17,17,17,0.4)";
    ctx.lineWidth = 1;
    ctx.setLineDash([2, 3]);
    ctx.beginPath();
    ctx.moveTo(p.x, p.y);
    ctx.lineTo(p.x + 70, p.y);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(p.x, p.y, 30, 0, -th, th > 0);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.font = FONT_SMALL;
    ctx.fillStyle = "#333333";
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText(`θ = ${L.angleDeg.toFixed(0)}°`, p.x + 34 * Math.cos(th / 2), p.y - 34 * Math.sin(th / 2) - 2);
    // Cañón
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(-th);
    ctx.fillStyle = "#ffffff";
    ctx.strokeStyle = stroke;
    ctx.lineWidth = isHovered || isSelected ? 2.2 : 1.7;
    ctx.beginPath();
    ctx.rect(-6, -7, L.barrelLength + 6, 14);
    ctx.fill();
    ctx.stroke();
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(L.barrelLength - 8, -7);
    ctx.lineTo(L.barrelLength - 8, 7);
    ctx.stroke();
    ctx.restore();
    // Montura y ruedas
    ctx.fillStyle = "#ffffff";
    ctx.strokeStyle = stroke;
    ctx.lineWidth = isHovered || isSelected ? 2.2 : 1.7;
    ctx.beginPath();
    ctx.moveTo(p.x - 16, p.y + 14);
    ctx.lineTo(p.x, p.y);
    ctx.lineTo(p.x + 16, p.y + 14);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(p.x, p.y, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    [-11, 11].forEach((wx) => {
      ctx.beginPath();
      ctx.arc(p.x + wx, p.y + 17, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    });
    // Manija de puntería
    const m = L.getMuzzle();
    ctx.beginPath();
    ctx.arc(m.x, m.y, 5, 0, Math.PI * 2);
    ctx.fillStyle = isSelected ? "#111111" : "#ffffff";
    ctx.fill();
    ctx.stroke();
    if (isSelected) {
      ctx.setLineDash([3, 3]);
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(p.x, p.y, 28, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
    }
    ctx.font = FONT;
    ctx.fillStyle = isDeleteMode && isHovered ? this.accentDeleteColor : "#333333";
    ctx.textAlign = "left";
    ctx.textBaseline = "top";
    ctx.fillText(`v₀ = ${L.speed.toFixed(1)} m/s`, p.x - 16, p.y + 26);
    ctx.restore();
  },

  /**
   * Parábola ideal (sin rozamiento) desde la boca del lanzador hasta el suelo
   */
  drawLauncherTheory(L, engine) {
    const ctx = this.ctx;
    const ppm = engine.pixelsPerMeter;
    const g = engine.gravityVal * ppm;
    const m0 = L.getMuzzle();
    const th = (L.angleDeg * Math.PI) / 180;
    const vx = L.speed * ppm * Math.cos(th);
    const vy = -L.speed * ppm * Math.sin(th);
    const floorY = engine.limits().maxY - L.projRadius;
    const maxX = engine.limits().maxX;
    ctx.save();
    ctx.strokeStyle = "rgba(17,17,17,0.45)";
    ctx.lineWidth = 1.1;
    ctx.setLineDash([5, 4]);
    ctx.beginPath();
    ctx.moveTo(m0.x, m0.y);
    let last = m0;
    for (let t = 0.02; t < 20; t += 0.02) {
      const x = m0.x + vx * t;
      const y = m0.y + vy * t + 0.5 * g * t * t;
      if (y > floorY || x > maxX || (!engine.sheet.infinite && x < 0) || y < m0.y - 5000) {
        break;
      }
      ctx.lineTo(x, y);
      last = new Vector2D(x, y);
    }
    ctx.stroke();
    ctx.setLineDash([]);
    // Vértice (altura máxima)
    if (g > 0 && vy < 0) {
      const tA = -vy / g;
      const ax = m0.x + vx * tA;
      const ay = m0.y + vy * tA + 0.5 * g * tA * tA;
      ctx.strokeStyle = "rgba(17,17,17,0.6)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(ax - 4, ay - 4);
      ctx.lineTo(ax + 4, ay + 4);
      ctx.moveTo(ax + 4, ay - 4);
      ctx.lineTo(ax - 4, ay + 4);
      ctx.stroke();
      ctx.font = FONT_SMALL;
      ctx.fillStyle = "#555555";
      ctx.textAlign = "center";
      ctx.textBaseline = "bottom";
      ctx.fillText(`h_máx = ${((m0.y - ay) / ppm).toFixed(2)} m`, ax, ay - 6);
    }
    // Punto de impacto
    ctx.strokeStyle = "rgba(17,17,17,0.6)";
    ctx.beginPath();
    ctx.moveTo(last.x, last.y + L.projRadius - 6);
    ctx.lineTo(last.x, last.y + L.projRadius);
    ctx.stroke();
    ctx.font = FONT_SMALL;
    ctx.fillStyle = "#555555";
    ctx.textAlign = "center";
    ctx.textBaseline = "bottom";
    ctx.fillText(`R = ${((last.x - m0.x) / ppm).toFixed(2)} m`, last.x, last.y - 4);
    ctx.restore();
  },

  /**
   * Escala automática (px por unidad física) con valores 1-2-5 e histéresis:
   * sólo cambia cuando el vector más largo queda fuera de [45, 190] px, para que las flechas no "salten".
   */
  autoScale(key, maxVal, targetPx = 110) {
    this._scales = this._scales || {};
    this._peaks = this._peaks || {};
    // Máximo reciente con olvido lento (≈ 4 s): una oscilación que pasa por cero no cambia la escala
    // en cada ciclo (antes las flechas cambiaban de tamaño de golpe y parecían parpadear)
    const now = typeof performance !== "undefined" ? performance.now() : Date.now();
    const pk = this._peaks[key];
    let peak = isFinite(maxVal) ? maxVal : 0;
    if (pk) peak = Math.max(peak, pk.v * Math.exp(-Math.max(0, now - pk.t) / 4000));
    this._peaks[key] = { v: peak, t: now };
    const cur = this._scales[key];
    // Por debajo de un umbral físico la magnitud se considera nula (evita escalas absurdas como 10⁻⁶)
    const minMeaningful = { v: 1e-3, a: 1e-3, f: 1e-6 }[key] || 1e-9;
    if (!(peak > minMeaningful)) {
      delete this._scales[key];
      return null;
    }
    maxVal = peak;
    if (cur && maxVal * cur >= 40 && maxVal * cur <= 200) return cur;
    const raw = targetPx / maxVal;
    const e = Math.floor(Math.log10(raw));
    const m = raw / Math.pow(10, e);
    const nm = m < 1.5 ? 1 : m < 3.5 ? 2 : m < 7.5 ? 5 : 10;
    this._scales[key] = nm * Math.pow(10, e);
    return this._scales[key];
  },

  resetVizScales() {
    this._scales = {};
    this._peaks = {};
  },

  /**
   * Rastros de trayectoria que se desvanecen con la antigüedad, con marcas estroboscópicas cada 0.1 s
   */
  /**
   * ¿Se dibuja la trayectoria de este objeto? Con «Trayectorias» activado se ven todas salvo las que se
   * ocultaron una a una; desactivado, sólo las que se activaron una a una (p. ej. desde la ventana de la masa).
   */
  trailVisible(node, viz = this.viz) {
    return viz.trails ? !node.hideTrail : !!node.showTrail;
  },

  drawTrails(engine, viz) {
    const ctx = this.ctx;
    const tNow = engine.simulationTime;
    const span = 6; // s visibles con intensidad decreciente
    ctx.save();
    ctx.lineCap = "round";
    for (const [node, pts] of engine.trails) {
      if (!engine.nodes.includes(node) || pts.length < 2) continue;
      if (!this.trailVisible(node, viz)) continue;
      ctx.lineWidth = 1.3;
      const sp = node.trailSpan || span; // figuras de Lissajous: rastro largo para ver la curva completa
      const alphaOf = (t) => Math.max(0.08, 0.6 * (1 - Math.min(1, (tNow - t) / sp)));
      // Segmentos agrupados por tramos de opacidad (eficiente y con degradado temporal)
      const chunk = 12;
      for (let i = 1; i < pts.length; i += chunk) {
        const j0 = i - 1;
        const j1 = Math.min(pts.length - 1, i + chunk - 1);
        ctx.strokeStyle = `rgba(21,101,192,${alphaOf(pts[j1].t).toFixed(3)})`;
        ctx.beginPath();
        ctx.moveTo(pts[j0].x, pts[j0].y);
        for (let k = j0 + 1; k <= j1; k++) ctx.lineTo(pts[k].x, pts[k].y);
        ctx.stroke();
      }
      let nextT = Math.ceil(pts[0].t * 10 - 1e-6) / 10;
      for (let i = 0; i < pts.length; i++) {
        if (pts[i].t + 1e-9 >= nextT) {
          ctx.fillStyle = `rgba(21,101,192,${Math.min(0.9, alphaOf(pts[i].t) + 0.25).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(pts[i].x, pts[i].y, 2, 0, Math.PI * 2);
          ctx.fill();
          nextT += 0.1;
        }
      }
    }
    ctx.restore();
  },

  /**
   * Vectores velocidad y aceleración con escala automática común a todos los cuerpos
   */
  drawMotionVectors(engine, viz, inputState = {}) {
    return this.withLabelPolicy({ priority: 1, droppable: true, maxShift: 46 }, () => this._drawMotionVectors(engine, viz, inputState));
  },

  _drawMotionVectors(engine, viz, inputState = {}) {
    const ctx = this.ctx;
    const ppm = engine.pixelsPerMeter;
    const movers = engine.nodes.filter((n) => !n.isStatic && !n.isDragging);
    // Aceleración mostrada: suavizada levemente (los picos de un solo fotograma, p. ej. en un choque, no
    // hacen saltar la flecha) y conservada en los fotogramas en que la medición no es válida
    const running = !engine.isPaused;
    for (const n of engine.nodes) {
      if (n.isStatic || n.isDragging) { n._aDisp = null; continue; }
      if (n.aMeasValid) {
        const ax = n.aMeasX || 0;
        const ay = n.aMeasY || 0;
        if (!n._aDisp || !running) n._aDisp = { x: ax, y: ay };
        else {
          n._aDisp.x += 0.45 * (ax - n._aDisp.x);
          n._aDisp.y += 0.45 * (ay - n._aDisp.y);
        }
      }
    }
    let maxV = 0;
    let maxA = 0;
    for (const n of movers) {
      maxV = Math.max(maxV, n.velocity.mag() / ppm);
      if (n._aDisp) maxA = Math.max(maxA, Math.hypot(n._aDisp.x, n._aDisp.y) / ppm);
    }
    // Histéresis de visibilidad: una flecha aparece por encima de 3 px y sólo desaparece por debajo de 1.5 px
    const visible = (n, key, len) => {
      const was = n[key];
      const on = was ? len > 1.5 : len > 3;
      n[key] = on;
      return on;
    };
    const sv = viz.velocity ? this.autoScale("v", maxV) : null;
    const sa = viz.acceleration ? this.autoScale("a", maxA) : null;
    const showLabelsFor = (n) => movers.length <= 3 || inputState.selectedEntity === n || inputState.hoveredNode === n;
    ctx.save();
    for (const n of movers) {
      const p = n.position;
      if (sv) {
        const sx = (n.velocity.x / ppm) * sv;
        const sy = (n.velocity.y / ppm) * sv;
        const len = Math.hypot(sx, sy);
        if (visible(n, "_vShown", len)) {
          const k = len > 240 ? 240 / len : 1;
          arrow(ctx, p.x, p.y, p.x + sx * k, p.y + sy * k, COLOR_V, 2.2);
          if (showLabelsFor(n)) {
            ctx.font = FONT_SMALL;
            ctx.fillStyle = COLOR_V;
            ctx.textAlign = "left";
            ctx.textBaseline = "bottom";
            ctx.fillText(`v = ${(n.velocity.mag() / ppm).toFixed(2)} m/s`, p.x + sx * k + 4, p.y + sy * k - 2);
          }
        }
      }
      if (sa && n._aDisp) {
        const ax = (n._aDisp.x / ppm) * sa;
        const ay = (n._aDisp.y / ppm) * sa;
        const len = Math.hypot(ax, ay);
        if (visible(n, "_aShown", len)) {
          const k = len > 240 ? 240 / len : 1;
          arrow(ctx, p.x, p.y, p.x + ax * k, p.y + ay * k, COLOR_A, 2.2, true);
          if (showLabelsFor(n)) {
            ctx.font = FONT_SMALL;
            ctx.fillStyle = COLOR_A;
            ctx.textAlign = "left";
            ctx.textBaseline = "top";
            ctx.fillText(`a = ${(Math.hypot(n._aDisp.x, n._aDisp.y) / ppm).toFixed(2)} m/s²`, p.x + ax * k + 4, p.y + ay * k + 2);
          }
        }
      }
    }
    ctx.restore();
  },

  /**
   * Velocidad inicial v₀ (condición inicial) mientras el montaje está en t = 0, con la misma escala que v
   */
  drawInitialVelocities(engine) {
    if (engine.simulationTime > 1e-9) return;
    const ctx = this.ctx;
    const bodies = engine.nodes.filter((n) => n.type === "body" && n.v0Speed > 0);
    if (bodies.length === 0) return;
    const sv = this.autoScale("v", Math.max(...bodies.map((n) => n.v0Speed))) || 25;
    for (const n of bodies) {
      const a = (n.v0Angle * Math.PI) / 180;
      const len = Math.min(240, n.v0Speed * sv);
      const x2 = n.position.x + Math.cos(a) * len;
      const y2 = n.position.y - Math.sin(a) * len;
      arrow(ctx, n.position.x, n.position.y, x2, y2, COLOR_V, 1.6, true);
      ctx.save();
      ctx.font = FONT_SMALL;
      ctx.fillStyle = COLOR_V;
      ctx.textAlign = "left";
      ctx.textBaseline = "bottom";
      ctx.fillText(`v₀ = ${n.v0Speed.toFixed(2)} m/s`, x2 + 4, y2 - 2);
      ctx.restore();
    }
  },

  /**
   * Cuerpos a los que se dibuja el DCL: la masa seleccionada, la señalada con el puntero,
   * o todas si hay pocas (≤ 4) y ninguna está seleccionada.
   */
  freeBodyTargets(engine, inputState = {}) {
    const sel = inputState.selectedEntity;
    if (sel && sel.type === "body" && engine.nodes.includes(sel)) return [sel];
    const hov = inputState.hoveredNode;
    if (hov && hov.type === "body" && !hov.isStatic) return [hov];
    const bodies = engine.nodes.filter((n) => n.type === "body" && !n.isStatic);
    return bodies.length <= 4 ? bodies : [];
  },

  /**
   * Diagramas de cuerpo libre con una escala de fuerzas común y rótulos sin solapamiento
   */
  drawFreeBodyDiagrams(engine, inputState = {}) {
    const targets = this.freeBodyTargets(engine, inputState);
    this._fbdInfo = { count: targets.length, pending: false };
    if (targets.length === 0) return;
    const sets = targets.map((n) => ({ n, data: computeForceBreakdown(engine, n) })).filter((x) => x.data && x.data.forces.length);
    let maxF = 0;
    for (const { data } of sets) {
      for (const f of data.forces) maxF = Math.max(maxF, Math.hypot(f.fx, f.fy));
      if (data.pending) this._fbdInfo.pending = true;
    }
    const scale = this.autoScale("f", maxF, 95);
    if (!scale) return;
    const ctx = this.ctx;
    ctx.save();
    for (const { n, data } of sets) {
      const p = n.position;
      ctx.strokeStyle = "rgba(106,27,154,0.35)";
      ctx.setLineDash([2, 3]);
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(p.x, p.y, (n.radius || 20) + 10, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.font = FONT_SMALL;
      ctx.textBaseline = "top";
      for (const f of data.forces) {
        const mag = Math.hypot(f.fx, f.fy);
        let k = 1;
        if (mag * scale > 260) k = 260 / (mag * scale);
        const x2 = p.x + f.fx * scale * k;
        const y2 = p.y + f.fy * scale * k;
        arrow(ctx, p.x, p.y, x2, y2, COLOR_F, 2.2);
        const txt = `${f.sym} = ${mag < 0.01 ? (mag * 1000).toFixed(2) + " mN" : mag.toFixed(2) + " N"}`;
        ctx.fillStyle = COLOR_F;
        ctx.textAlign = f.fx >= 0 ? "left" : "right";
        ctx.textBaseline = f.fy >= 0 ? "top" : "bottom";
        ctx.fillText(txt, x2 + (f.fx >= 0 ? 4 : -4), y2 + (f.fy >= 0 ? 3 : -3));
      }
      if (data.net) {
        const nx = data.net.fx * scale;
        const ny = data.net.fy * scale;
        if (Math.hypot(nx, ny) > 3) {
          arrow(ctx, p.x, p.y, p.x + nx, p.y + ny, "rgba(17,17,17,0.6)", 1.4, true);
          const netMag = Math.hypot(data.net.fx, data.net.fy);
          const txt = `ΣF = m·a = ${netMag < 0.01 ? (netMag * 1000).toFixed(2) + " mN" : netMag.toFixed(2) + " N"}`;
          ctx.fillStyle = "#444444";
          ctx.textAlign = "left";
          ctx.textBaseline = "top";
          ctx.fillText(txt, p.x + nx + 6, p.y + ny + 4);
        }
      }
    }
    ctx.restore();
  },

  /** Compatibilidad: DCL de un único cuerpo */
  drawFreeBodyDiagram(engine, node) {
    this.drawFreeBodyDiagrams(engine, { selectedEntity: node });
  },

  /**
   * Leyenda en pantalla de las capas activas, con barras de escala en unidades físicas
   */
  drawVizLegend(engine, inputState = {}) {
    // Sin cuerpos móviles no hay magnitudes que escalar: el lienzo queda limpio
    if (!engine.nodes.some((n) => !n.isStatic)) return;
    const viz = this.viz || {};
    const rows = [];
    const zoom = this.camera.zoom;
    const scaleBar = (key, unit, color, dashed, label, extra) => {
      const s = this._scales && this._scales[key];
      if (!s) { rows.push({ color, label, text: "—" }); return; }
      // Valor de referencia 1-2-5 cuya barra mida entre 30 y 75 px en pantalla
      let U = 1;
      const raw = 50 / (s * zoom);
      const e = Math.floor(Math.log10(raw));
      const m = raw / Math.pow(10, e);
      U = (m < 1.5 ? 1 : m < 3.5 ? 2 : m < 7.5 ? 5 : 10) * Math.pow(10, e);
      rows.push({ color, label, bar: U * s * zoom, dashed, text: `${U >= 1 ? U : U.toPrecision(1)} ${unit}` });
    };
    // Leyenda mínima: sólo las magnitudes con escala (el resto de capas se explica por sí mismo)
    if (viz.velocity) scaleBar("v", "m/s", COLOR_V, false, "v");
    if (viz.acceleration) scaleBar("a", "m/s²", COLOR_A, true, "a", "—");
    if (viz.freeBody && this._fbdInfo && this._fbdInfo.count > 0) scaleBar("f", "N", COLOR_F, false, "F", "—");
    if (rows.length === 0) return;

    const ctx = this.ctx;
    const lh = 15;
    // Ancho según el contenido (columna de nombre + barra + texto), para que nada se desborde
    ctx.save();
    ctx.font = FONT_SMALL;
    let wText = 0;
    for (const r of rows) wText = Math.max(wText, ctx.measureText(r.text).width + (r.bar ? Math.max(8, Math.min(90, r.bar)) + 6 : 0));
    ctx.restore();
    const w = Math.ceil(30 + wText + 10);
    const h = rows.length * lh + 8;
    // Ubicación: la primera esquina/zona libre de objetos y paneles (abajo-izq., abajo-centro, arriba-centro, abajo-der.)
    const W = this.width;
    const H = this.height;
    // Huecos libres junto a las barras fijas (en teléfonos la barra de tiempo ocupa dos filas)
    const cr = this.canvas.getBoundingClientRect();
    const bar = typeof document !== "undefined" ? document.getElementById("timescale-panel") : null;
    const tb = typeof document !== "undefined" ? document.querySelector(".toolbar") : null;
    const barTop = bar ? bar.getBoundingClientRect().top - cr.top : H - 60;
    const tbBottom = tb ? tb.getBoundingClientRect().bottom - cr.top : 56;
    const spots = [
      { x: 12, y: Math.round(barTop - h - 10) },
      { x: W - w - 12, y: Math.round(barTop - h - 10) },
      { x: 12, y: Math.round(tbBottom + 10) },
      { x: 18, y: H - h - 60 },
      { x: Math.round(W / 2 - w / 2), y: H - h - 16 },
      { x: Math.round(W / 2 - w / 2), y: 64 },
      { x: W - w - 18, y: H - h - 60 }
    ];
    let x0 = spots[0].x;
    let y0 = spots[0].y;
    if (this._collectObstacles) {
      const prevLegend = this._legendRect;
      this._legendRect = null;
      const obs = this._collectObstacles(engine);
      let bestScore = Infinity;
      for (const sp of spots) {
        const r = { x: sp.x, y: sp.y, w, h };
        let sc = 0;
        for (const c of obs.circles) {
          const cx = Math.max(r.x, Math.min(c.x, r.x + r.w));
          const cy = Math.max(r.y, Math.min(c.y, r.y + r.h));
          if ((cx - c.x) ** 2 + (cy - c.y) ** 2 < c.r * c.r) sc += 3;
        }
        for (const sg of obs.segs) {
          const mx = (sg.x1 + sg.x2) / 2, my = (sg.y1 + sg.y2) / 2;
          for (const [px, py] of [[sg.x1, sg.y1], [sg.x2, sg.y2], [mx, my]]) {
            if (px >= r.x && px <= r.x + r.w && py >= r.y && py <= r.y + r.h) sc += 1;
          }
        }
        for (const q of obs.rects) {
          if (r.x < q.x + q.w && r.x + r.w > q.x && r.y < q.y + q.h && r.y + r.h > q.y) sc += q.hud ? 5 : 2;
        }
        for (const L of (this._labels || [])) {
          if (L.anchor && L.anchor.x >= r.x && L.anchor.x <= r.x + r.w && L.anchor.y >= r.y && L.anchor.y <= r.y + r.h) sc += L.priority >= 2 ? 2 : 0;
        }
        if (sc < bestScore) { bestScore = sc; x0 = sp.x; y0 = sp.y; }
        if (sc === 0) break;
      }
      this._legendRect = prevLegend;
    }
    this._legendRect = { x: x0 - 3, y: y0 - 3, w: w + 6, h: h + 6 };
    ctx.save();
    ctx.fillStyle = "rgba(255,255,255,0.93)";
    ctx.strokeStyle = "#111111";
    ctx.lineWidth = 1.2;
    ctx.fillRect(x0, y0, w, h);
    ctx.strokeRect(x0, y0, w, h);
    ctx.textAlign = "left";
    ctx.textBaseline = "top";
    ctx.font = 'bold 10px "SF Mono", monospace';
    rows.forEach((r, i) => {
      const y = y0 + 5 + i * lh;
      ctx.fillStyle = r.color;
      ctx.fillText(r.label, x0 + 8, y);
      ctx.font = FONT_SMALL;
      let tx = x0 + 24;
      if (r.bar) {
        const L = Math.max(8, Math.min(90, r.bar));
        arrow(ctx, tx, y + 5, tx + L, y + 5, r.color, 2, r.dashed, 5);
        tx += L + 6;
      }
      ctx.fillStyle = "#333333";
      ctx.fillText(r.text, tx, y);
      ctx.font = 'bold 10px "SF Mono", monospace';
    });
    ctx.restore();
  },

  /**
   * Campo eléctrico: malla de flechas con longitud en escala logarítmica
   */
  drawElectricField(engine) {
    if (!sceneHasCharges(engine)) return;
    const ctx = this.ctx;
    const B = this.drawBounds();
    // En la hoja infinita la malla se ancla a múltiplos del paso (no "baila" al desplazar) y se aclara al alejar
    const step = this.sheet.infinite ? Math.max(44, Math.ceil((B.r - B.l) / 60 / 44) * 44) : 44;
    const x0 = this.sheet.infinite ? Math.floor(B.l / step) * step : B.l;
    const y0 = this.sheet.infinite ? Math.floor(B.t / step) * step : B.t;
    const sources = fieldSourceCharges(engine);
    ctx.save();
    for (let y = y0 + step / 2; y < B.b; y += step) {
      for (let x = x0 + step / 2; x < B.r; x += step) {
        const E = electricFieldAt(engine, { x, y }, sources);
        if (!E) continue;
        const mag = Math.hypot(E.ex, E.ey);
        if (mag < 1e-3) continue;
        const L = Math.max(4, Math.min(19, 5 + 6 * (Math.log10(mag) - 3.5)));
        const alpha = Math.max(0.15, Math.min(0.85, 0.2 + 0.25 * (Math.log10(mag) - 3.5)));
        const ux = E.ex / mag;
        const uy = E.ey / mag;
        arrow(ctx, x - ux * L / 2, y - uy * L / 2, x + ux * L / 2, y + uy * L / 2, `rgba(106,27,154,${alpha.toFixed(2)})`, 1.1, false, 4);
      }
    }
    ctx.restore();
  },

  /**
   * Dibuja un instrumento según su tipo
   */
  drawInstrument(inst, engine, isHovered, isSelected, isDeleteMode) {
    if (inst.hidden) return;
    if (inst.type === "photogate") this.drawPhotogate(inst, isHovered, isSelected, isDeleteMode);
    else if (inst.type === "ruler") this.drawRuler(inst, engine, isHovered, isSelected, isDeleteMode);
    else if (inst.type === "launcher") this.drawLauncher(inst, engine, isHovered, isSelected, isDeleteMode);
    else if (inst.type === "string") this.drawWaveString(inst, engine, isHovered, isSelected, isDeleteMode);
    else if (inst.type === "capacitor") this.drawCapacitor(inst, engine, isHovered, isSelected, isDeleteMode);
  },

  /**
   * Capacitor de placas paralelas (perspectiva caballera, separación exagerada) conectado a un
   * capacímetro digital de 3½ dígitos con selector de escala
   */
  drawCapacitor(C, engine, isHovered = false, isSelected = false, isDeleteMode = false) {
    const ctx = this.ctx;
    const stroke = isDeleteMode && isHovered ? this.accentDeleteColor : this.strokeColor;
    const lw = isHovered || isSelected ? 2.2 : 1.6;
    const exempt = (fn) => (this.withExemptText ? this.withExemptText(fn) : fn());
    const { cap, meter, meterW, meterH } = C.layout();
    const s = C.plateSide();
    const g = C.plateGap();
    const x1 = cap.x - g / 2;
    const x2 = cap.x + g / 2;
    const cy = cap.y;
    // Esquina de la placa en (y, z) proyectada: X = x + 0.5·z, Y = y − 0.35·z
    const P = (x, y, z) => ({ x: x + 0.5 * z, y: cy + y - 0.35 * z });
    const h = s / 2;
    const plate = (x) => [P(x, -h, -h), P(x, h, -h), P(x, h, h), P(x, -h, h)];
    const poly = (pts) => {
      ctx.beginPath();
      ctx.moveTo(pts[0].x, pts[0].y);
      for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
      ctx.closePath();
    };
    const mat = C.material;
    ctx.save();

    // --- Cables (ruta sin cruces): placa izquierda → borne Cx, placa derecha → borne COM ---
    const T = C.terminals();
    const yHigh = T.com.y + 30;
    const yLow = T.com.y + 46;
    const bL = P(x1, h, 0);
    const bR = P(x2, h, 0);
    ctx.lineWidth = 2;
    ctx.lineJoin = "round";
    ctx.strokeStyle = "#c62828";
    ctx.beginPath();
    ctx.moveTo(bL.x, bL.y);
    ctx.lineTo(bL.x, yLow);
    ctx.lineTo(T.cx.x, yLow);
    ctx.lineTo(T.cx.x, T.cx.y);
    ctx.stroke();
    ctx.strokeStyle = "#1a237e";
    ctx.beginPath();
    ctx.moveTo(bR.x, bR.y);
    ctx.lineTo(bR.x, yHigh);
    ctx.lineTo(T.com.x, yHigh);
    ctx.lineTo(T.com.x, T.com.y);
    ctx.stroke();

    // --- Placa del fondo, dieléctrico y placa del frente ---
    const plateFill = "#eceff1";
    ctx.lineWidth = lw;
    ctx.strokeStyle = stroke;
    ctx.fillStyle = plateFill;
    poly(plate(x1));
    ctx.fill();
    ctx.stroke();
    if (mat.color) {
      ctx.fillStyle = mat.color;
      ctx.strokeStyle = "rgba(17,17,17,0.35)";
      ctx.lineWidth = 1;
      // Cara frontal (z = −h) y cara superior (y = −h) del bloque dieléctrico
      poly([P(x1, -h, -h), P(x2, -h, -h), P(x2, h, -h), P(x1, h, -h)]);
      ctx.fill();
      ctx.stroke();
      poly([P(x1, -h, -h), P(x1, -h, h), P(x2, -h, h), P(x2, -h, -h)]);
      ctx.fill();
      ctx.stroke();
    }
    ctx.lineWidth = lw;
    ctx.strokeStyle = stroke;
    ctx.fillStyle = plateFill;
    poly(plate(x2));
    ctx.fill();
    ctx.stroke();
    // Bornes de conexión en las placas
    ctx.fillStyle = "#111";
    for (const b of [bL, bR]) {
      ctx.beginPath();
      ctx.arc(b.x, b.y, 2.6, 0, Math.PI * 2);
      ctx.fill();
    }

    // --- Cotas: separación d (bajo las placas) y datos de la configuración ---
    const yDim = P(0, h, -h).y + 16;
    const fx1 = P(x1, h, -h).x;
    const fx2 = P(x2, h, -h).x;
    ctx.strokeStyle = "rgba(17,17,17,0.6)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(fx1, yDim - 5);
    ctx.lineTo(fx1, yDim + 5);
    ctx.moveTo(fx2, yDim - 5);
    ctx.lineTo(fx2, yDim + 5);
    ctx.moveTo(fx1, yDim);
    ctx.lineTo(fx2, yDim);
    ctx.stroke();
    ctx.font = FONT;
    ctx.fillStyle = "#111";
    ctx.textAlign = "center";
    ctx.textBaseline = "top";
    ctx.fillText(`d = ${C.gapMM.toFixed(1)} mm`, (fx1 + fx2) / 2, yDim + 6);
    ctx.textBaseline = "bottom";
    const top = P(cap.x, -h, h).y - 8;
    ctx.fillText(`A = ${Math.round(C.areaMM2)} mm²`, cap.x + 0.25 * s, top);
    ctx.fillText(`${mat.name}`, cap.x + 0.25 * s, top - 13);

    // --- Capacímetro ---
    const mx = meter.x - meterW / 2;
    const my = meter.y - meterH / 2;
    ctx.lineWidth = isHovered || isSelected ? 2.6 : 2;
    ctx.strokeStyle = stroke;
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    if (ctx.roundRect) ctx.roundRect(mx, my, meterW, meterH, 14);
    else ctx.rect(mx, my, meterW, meterH);
    ctx.fill();
    ctx.stroke();
    ctx.lineWidth = 1;
    ctx.strokeStyle = "rgba(17,17,17,0.35)";
    ctx.beginPath();
    if (ctx.roundRect) ctx.roundRect(mx + 7, my + 7, meterW - 14, meterH - 14, 9);
    else ctx.rect(mx + 7, my + 7, meterW - 14, meterH - 14);
    ctx.stroke();

    // Pantalla LCD de 3½ dígitos
    const R = C.reading();
    const lcd = { x: mx + 20, y: my + 30, w: meterW - 40, h: 56 };
    ctx.fillStyle = R.off ? "#c9cfc3" : "#dfe7d6";
    ctx.strokeStyle = "#111";
    ctx.lineWidth = 1.4;
    ctx.fillRect(lcd.x, lcd.y, lcd.w, lcd.h);
    ctx.strokeRect(lcd.x, lcd.y, lcd.w, lcd.h);
    exempt(() => {
      ctx.fillStyle = "rgba(17,17,17,0.55)";
      ctx.font = '8px "SF Mono", monospace';
      ctx.textAlign = "center";
      ctx.textBaseline = "bottom";
      ctx.fillText("CAPACÍMETRO", meter.x, lcd.y - 6);
      if (!R.off) {
        ctx.fillStyle = "#1b1b1b";
        ctx.font = 'bold 30px "SF Mono", monospace';
        ctx.textBaseline = "middle";
        if (R.over) {
          ctx.textAlign = "left";
          ctx.fillText(R.text, lcd.x + 10, lcd.y + lcd.h / 2 + 1);
        } else {
          ctx.textAlign = "right";
          ctx.fillText(R.text, lcd.x + lcd.w - 34, lcd.y + lcd.h / 2 + 1);
        }
        ctx.font = 'bold 11px "SF Mono", monospace';
        ctx.textAlign = "right";
        ctx.textBaseline = "bottom";
        ctx.fillText(R.unit, lcd.x + lcd.w - 6, lcd.y + lcd.h - 6);
      }
    });

    // Selector de escala
    const D = C.dialGeometry();
    ctx.strokeStyle = stroke;
    ctx.lineWidth = 1.6;
    ctx.fillStyle = "#f4f4f2";
    ctx.beginPath();
    ctx.arc(D.c.x, D.c.y, D.R, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.arc(D.c.x, D.c.y, D.R * 0.55, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    const sel = D.marks.find((m) => m.index === C.rangeIndex) || D.marks[0];
    ctx.strokeStyle = "#111";
    ctx.lineWidth = 4;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(D.c.x - Math.cos(sel.angle) * D.R * 0.35, D.c.y + Math.sin(sel.angle) * D.R * 0.35);
    ctx.lineTo(D.c.x + Math.cos(sel.angle) * (D.R - 6), D.c.y - Math.sin(sel.angle) * (D.R - 6));
    ctx.stroke();
    ctx.lineCap = "butt";
    exempt(() => {
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      for (const m of D.marks) {
        const active = m.index === C.rangeIndex;
        ctx.font = active ? 'bold 10px "SF Mono", monospace' : '9px "SF Mono", monospace';
        ctx.fillStyle = active ? "#111" : "rgba(17,17,17,0.5)";
        const txt = m.index < 0 ? "OFF" : METER_RANGES[m.index].label + "F";
        ctx.fillText(txt, m.x, m.y);
      }
    });

    // Bornes COM y Cx
    for (const [pt, col, txt] of [[T.com, "#1a237e", "COM"], [T.cx, "#c62828", "Cx"]]) {
      ctx.fillStyle = "#111";
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, 8, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = col;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, 8, 0, Math.PI * 2);
      ctx.stroke();
      exempt(() => {
        ctx.fillStyle = "#111";
        ctx.font = '8px "SF Mono", monospace';
        ctx.textAlign = "center";
        ctx.textBaseline = "bottom";
        ctx.fillText(txt, pt.x, pt.y - 11);
      });
    }

    if (isSelected) {
      ctx.setLineDash([4, 4]);
      ctx.strokeStyle = "rgba(17,17,17,0.45)";
      ctx.lineWidth = 1;
      ctx.strokeRect(mx - 6, my - 6, meterW + 12, meterH + 12);
      ctx.setLineDash([]);
    }
    ctx.restore();
  },

  /** Capa de fondo: regiones de campo y cubeta de ondas (por debajo de los cuerpos) */
  drawBackgroundInstrument(inst, engine, isHovered, isSelected, isDeleteMode) {
    if (inst.type === "fluid") this.drawFluid(inst, engine, isHovered, isSelected, isDeleteMode);
    else if (inst.type === "efield") this.drawEFieldRegion(inst, engine, isHovered, isSelected, isDeleteMode);
    else if (inst.type === "bfield") this.drawBFieldRegion(inst, engine, isHovered, isSelected, isDeleteMode);
    else if (inst.type === "ripple") this.drawRippleTank(inst, engine, isHovered, isSelected, isDeleteMode);
  },

  /** Clave del estado de las fuentes de campo (para no recalcular líneas si nada cambió) */
  fieldKey(engine) {
    let k = "";
    for (const n of fieldSourceCharges(engine)) k += `${n.position.x.toFixed(1)},${n.position.y.toFixed(1)},${n.charge};`;
    for (const r of engine.instruments) if (r.type === "efield") k += `E${r.x},${r.y},${r.width},${r.height},${r.magnitude},${r.direction};`;
    return k;
  },

  /**
   * Líneas de campo eléctrico con flechas de sentido (de + a −)
   */
  drawFieldLines(engine) {
    if (!sceneHasPointCharges(engine)) return;
    const key = this.fieldKey(engine);
    const now = typeof performance !== "undefined" ? performance.now() : Date.now();
    // Recalcular cuando cambian las fuentes, como máximo ~14 veces por segundo mientras se mueven
    if (this._fieldLinesKey !== key && (!this._fieldLines || now - (this._fieldLinesT || 0) > 70)) {
      this._fieldLines = computeFieldLines(engine);
      this._fieldLinesKey = key;
      this._fieldLinesT = now;
    }
    const ctx = this.ctx;
    ctx.save();
    ctx.strokeStyle = "rgba(74, 20, 140, 0.62)";
    ctx.fillStyle = "rgba(74, 20, 140, 0.8)";
    ctx.lineWidth = 1.1;
    for (const line of this._fieldLines) {
      const pts = line.pts;
      if (pts.length < 2) continue;
      ctx.beginPath();
      ctx.moveTo(pts[0].x, pts[0].y);
      for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
      ctx.stroke();
      // Flechas de sentido a lo largo de la línea (sentido de E)
      for (let i = 18; i < pts.length - 2; i += 34) {
        const a = pts[i];
        const b = pts[i + 1];
        let dx = b.x - a.x;
        let dy = b.y - a.y;
        const L = Math.hypot(dx, dy) || 1;
        dx = (dx / L) * line.sign;
        dy = (dy / L) * line.sign;
        const h = 5;
        ctx.beginPath();
        ctx.moveTo(a.x + dx * h, a.y + dy * h);
        ctx.lineTo(a.x - dx * h - dy * h * 0.55, a.y - dy * h + dx * h * 0.55);
        ctx.lineTo(a.x - dx * h + dy * h * 0.55, a.y - dy * h - dx * h * 0.55);
        ctx.closePath();
        ctx.fill();
      }
    }
    ctx.restore();
  },

  /**
   * Equipotenciales de las cargas puntuales (marching squares sobre una malla de V)
   * Niveles: V_i = ±k·Q_ref / r_i para radios r_i de referencia, con rótulo en voltios.
   */
  drawEquipotentials(engine) {
    if (!sceneHasPointCharges(engine)) return;
    const sheet = this.sheet;
    // Malla de potencial: toda la hoja finita, o (hoja infinita) la vista ampliada con paso adaptado al zoom
    let step = 8;
    let gx0 = 0;
    let gy0 = 0;
    let gw = sheet.width;
    let gh = sheet.height;
    if (sheet.infinite) {
      const Vw = this.viewRect();
      step = Math.max(8, Math.ceil((Vw.r - Vw.l) / 200 / 8) * 8);
      const blk = step * 16;
      gx0 = Math.floor((Vw.l - 100) / blk) * blk;
      gy0 = Math.floor((Vw.t - 100) / blk) * blk;
      gw = Math.ceil((Vw.r + 100 - gx0) / blk) * blk;
      gh = Math.ceil((Vw.b + 100 - gy0) / blk) * blk;
    }
    const nx = Math.ceil(gw / step) + 1;
    const ny = Math.ceil(gh / step) + 1;
    const key = this.fieldKey(engine) + `|V|${gx0},${gy0},${step},${nx},${ny}`;
    const nowE = typeof performance !== "undefined" ? performance.now() : Date.now();
    if (this._equiKey !== key && (!this._equi || nowE - (this._equiT || 0) > 120)) {
      this._equiT = nowE;
      const V = new Float64Array(nx * ny);
      const sources = fieldSourceCharges(engine);
      for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) V[j * nx + i] = potentialAt(engine, { x: gx0 + i * step, y: gy0 + j * step }, sources);
      const qRef = Math.max(...sources.map((n) => Math.abs(n.charge)));
      const levels = [];
      for (const r of [0.25, 0.4, 0.6, 0.9, 1.3, 1.9, 2.8, 4.0]) {
        const v = (K_COULOMB * qRef * 1e-6) / r;
        levels.push(v, -v);
      }
      levels.push(0);
      const segs = [];
      for (const lv of levels) {
        const list = [];
        for (let j = 0; j < ny - 1; j++) {
          for (let i = 0; i < nx - 1; i++) {
            const v0 = V[j * nx + i], v1 = V[j * nx + i + 1], v2 = V[(j + 1) * nx + i + 1], v3 = V[(j + 1) * nx + i];
            const c = (v0 > lv ? 1 : 0) | (v1 > lv ? 2 : 0) | (v2 > lv ? 4 : 0) | (v3 > lv ? 8 : 0);
            if (c === 0 || c === 15) continue;
            const x = gx0 + i * step, y = gy0 + j * step;
            const lerp = (a, b) => (Math.abs(b - a) < 1e-12 ? 0.5 : (lv - a) / (b - a));
            const e = [
              { x: x + lerp(v0, v1) * step, y },
              { x: x + step, y: y + lerp(v1, v2) * step },
              { x: x + lerp(v3, v2) * step, y: y + step },
              { x, y: y + lerp(v0, v3) * step }
            ];
            const table = { 1: [[3, 0]], 2: [[0, 1]], 3: [[3, 1]], 4: [[1, 2]], 5: [[3, 2], [0, 1]], 6: [[0, 2]], 7: [[3, 2]], 8: [[2, 3]], 9: [[0, 2]], 10: [[0, 3], [1, 2]], 11: [[1, 2]], 12: [[1, 3]], 13: [[0, 1]], 14: [[0, 3]] };
            for (const [a, b] of table[c]) list.push(e[a], e[b]);
          }
        }
        segs.push({ lv, list });
      }
      this._equi = segs;
      this._equiKey = key;
    }
    const ctx = this.ctx;
    ctx.save();
    ctx.lineWidth = 1;
    ctx.setLineDash([3, 3]);
    ctx.font = '8px "SF Mono", monospace';
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    for (const { lv, list } of this._equi) {
      ctx.strokeStyle = lv > 0 ? "rgba(183, 28, 28, 0.45)" : (lv < 0 ? "rgba(21, 101, 192, 0.5)" : "rgba(17,17,17,0.35)");
      ctx.beginPath();
      for (let k = 0; k < list.length; k += 2) {
        ctx.moveTo(list[k].x, list[k].y);
        ctx.lineTo(list[k + 1].x, list[k + 1].y);
      }
      ctx.stroke();
      // Rótulo del nivel en un segmento representativo
      if (list.length > 40) {
        const p = list[Math.floor(list.length / 2) & ~1];
        const txt = `${lv >= 0 ? "+" : ""}${Math.abs(lv) >= 1000 ? (lv / 1000).toFixed(0) + " kV" : lv.toFixed(0) + " V"}`;
        ctx.fillStyle = lv > 0 ? "#b71c1c" : (lv < 0 ? "#0d47a1" : "#333333");
        this.withLabelPolicy({ priority: 0, droppable: true, maxShift: 14 }, () => ctx.fillText(txt, p.x, p.y));
      }
    }
    ctx.restore();
  },

  /**
   * Condensador de placas paralelas: placas con signo, líneas de campo paralelas y ΔV
   */
  drawEFieldRegion(reg, engine, isHovered = false, isSelected = false, isDeleteMode = false) {
    const ctx = this.ctx;
    const ppm = engine.pixelsPerMeter;
    const stroke = isDeleteMode && isHovered ? this.accentDeleteColor : this.strokeColor;
    const d = reg.dir;
    const { x, y, width: w, height: h } = reg;
    ctx.save();
    ctx.fillStyle = "rgba(106, 27, 154, 0.04)";
    ctx.fillRect(x, y, w, h);
    // Líneas de campo uniformes (de la placa + a la placa −)
    ctx.strokeStyle = "rgba(106, 27, 154, 0.38)";
    ctx.fillStyle = "rgba(106, 27, 154, 0.55)";
    ctx.lineWidth = 1;
    const spacing = 40;
    if (d.x === 0) {
      for (let lx = x + spacing / 2; lx < x + w; lx += spacing) {
        ctx.beginPath(); ctx.moveTo(lx, y + 6); ctx.lineTo(lx, y + h - 6); ctx.stroke();
        const my = y + h / 2;
        ctx.beginPath(); ctx.moveTo(lx, my + d.y * 6); ctx.lineTo(lx - 4, my - d.y * 3); ctx.lineTo(lx + 4, my - d.y * 3); ctx.closePath(); ctx.fill();
      }
    } else {
      for (let ly = y + spacing / 2; ly < y + h; ly += spacing) {
        ctx.beginPath(); ctx.moveTo(x + 6, ly); ctx.lineTo(x + w - 6, ly); ctx.stroke();
        const mx = x + w / 2;
        ctx.beginPath(); ctx.moveTo(mx + d.x * 6, ly); ctx.lineTo(mx - d.x * 3, ly - 4); ctx.lineTo(mx - d.x * 3, ly + 4); ctx.closePath(); ctx.fill();
      }
    }
    // Placas: la positiva es la de origen del campo
    ctx.strokeStyle = stroke;
    ctx.lineWidth = isHovered || isSelected ? 4 : 3.2;
    const plates = d.x === 0
      ? [{ a: [x, y], b: [x + w, y], sign: d.y > 0 ? "+" : "−" }, { a: [x, y + h], b: [x + w, y + h], sign: d.y > 0 ? "−" : "+" }]
      : [{ a: [x, y], b: [x, y + h], sign: d.x > 0 ? "+" : "−" }, { a: [x + w, y], b: [x + w, y + h], sign: d.x > 0 ? "−" : "+" }];
    ctx.font = 'bold 12px "SF Mono", monospace';
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    for (const pl of plates) {
      ctx.beginPath(); ctx.moveTo(pl.a[0], pl.a[1]); ctx.lineTo(pl.b[0], pl.b[1]); ctx.stroke();
      ctx.fillStyle = pl.sign === "+" ? "#b71c1c" : "#0d47a1";
      const n = Math.max(2, Math.floor((d.x === 0 ? w : h) / 50));
      for (let k = 0; k < n; k++) {
        const t = (k + 0.5) / n;
        const px = pl.a[0] + (pl.b[0] - pl.a[0]) * t;
        const py = pl.a[1] + (pl.b[1] - pl.a[1]) * t;
        const off = d.x === 0 ? [0, (pl.a[1] === y ? -9 : 9)] : [(pl.a[0] === x ? -9 : 9), 0];
        this.withExemptText(() => ctx.fillText(pl.sign, px + off[0], py + off[1]));
      }
    }
    if (isSelected) {
      ctx.setLineDash([3, 3]);
      ctx.lineWidth = 1.2;
      ctx.strokeStyle = this.strokeColor;
      ctx.strokeRect(x - 4, y - 4, w + 8, h + 8);
      ctx.setLineDash([]);
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(x + w - 5, y + h - 5, 10, 10);
      ctx.strokeRect(x + w - 5, y + h - 5, 10, 10);
    }
    const gap = reg.gapPx / ppm;
    // Equipotenciales entre placas: planos paralelos a ellas, V = E·(d − s) tomando V = 0 en la placa −
    if (this.viz && this.viz.equipotentials && reg.magnitude > 0) {
      const dv = reg.magnitude * gap;
      const raw = dv / 5;
      const e10 = Math.pow(10, Math.floor(Math.log10(raw)));
      const m = raw / e10;
      const step = (m < 1.5 ? 1 : m < 3.5 ? 2 : m < 7.5 ? 5 : 10) * e10;
      ctx.save();
      ctx.strokeStyle = "rgba(183, 28, 28, 0.5)";
      ctx.setLineDash([3, 3]);
      ctx.lineWidth = 1;
      ctx.font = '8px "SF Mono", monospace';
      ctx.fillStyle = "#b71c1c";
      for (let V = step; V < dv - 1e-9; V += step) {
        const sPx = (1 - V / dv) * reg.gapPx; // distancia desde la placa + a lo largo del campo
        ctx.beginPath();
        if (d.x === 0) {
          const ly = d.y > 0 ? y + sPx : y + h - sPx;
          ctx.moveTo(x, ly); ctx.lineTo(x + w, ly);
          ctx.stroke();
          ctx.textAlign = "right";
          ctx.textBaseline = "bottom";
          ctx.fillText(`${+V.toPrecision(3)} V`, x + w - 4, ly - 1);
        } else {
          const lx = d.x > 0 ? x + sPx : x + w - sPx;
          ctx.moveTo(lx, y); ctx.lineTo(lx, y + h);
          ctx.stroke();
          ctx.textAlign = "left";
          ctx.textBaseline = "bottom";
          ctx.fillText(`${+V.toPrecision(3)} V`, lx + 2, y + h - 4);
        }
      }
      ctx.restore();
    }
    labelBox(ctx, x + 6, y + 8, [`E = ${reg.magnitude.toFixed(1)} N/C · ΔV = ${(reg.magnitude * gap).toFixed(1)} V`], { color: isDeleteMode && isHovered ? this.accentDeleteColor : "#4a148c" });
    ctx.restore();
  },

  /**
   * Región de campo magnético uniforme: ⊙ saliente / ⊗ entrante
   */
  drawBFieldRegion(reg, engine, isHovered = false, isSelected = false, isDeleteMode = false) {
    const ctx = this.ctx;
    const { x, y, width: w, height: h } = reg;
    const col = isDeleteMode && isHovered ? this.accentDeleteColor : "rgba(0, 96, 100, 0.55)";
    ctx.save();
    ctx.fillStyle = "rgba(0, 96, 100, 0.035)";
    ctx.fillRect(x, y, w, h);
    ctx.strokeStyle = col;
    ctx.lineWidth = isHovered || isSelected ? 2 : 1.3;
    ctx.setLineDash([7, 4]);
    ctx.strokeRect(x, y, w, h);
    ctx.setLineDash([]);
    const sp = 46;
    ctx.lineWidth = 1;
    for (let py = y + sp / 2; py < y + h; py += sp) {
      for (let px = x + sp / 2; px < x + w; px += sp) {
        ctx.beginPath();
        ctx.arc(px, py, 4.5, 0, Math.PI * 2);
        ctx.stroke();
        if (reg.bz >= 0) {
          ctx.fillStyle = col;
          ctx.beginPath();
          ctx.arc(px, py, 1.4, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.moveTo(px - 3, py - 3); ctx.lineTo(px + 3, py + 3);
          ctx.moveTo(px + 3, py - 3); ctx.lineTo(px - 3, py + 3);
          ctx.stroke();
        }
      }
    }
    if (isSelected) {
      ctx.fillStyle = "#ffffff";
      ctx.strokeStyle = this.strokeColor;
      ctx.lineWidth = 1.2;
      ctx.fillRect(x + w - 5, y + h - 5, 10, 10);
      ctx.strokeRect(x + w - 5, y + h - 5, 10, 10);
    }
    labelBox(ctx, x + w - 6, y + h - 22, [`B = ${Math.abs(reg.bz).toFixed(2)} T ${reg.bz >= 0 ? "⊙" : "⊗"}`], { alignRight: true, color: isDeleteMode && isHovered ? this.accentDeleteColor : "#004d40" });
    ctx.restore();
  },

  /**
   * Cuerda tensa: generador, perfil de la onda, extremo (fijo / libre / absorbente), sonda y envolvente
   */
  drawWaveString(s, engine, isHovered = false, isSelected = false, isDeleteMode = false) {
    const ctx = this.ctx;
    const ppm = engine.pixelsPerMeter;
    const N = s.segments;
    const stroke = isDeleteMode && isHovered ? this.accentDeleteColor : this.strokeColor;
    const xEnd = s.x0 + s.length;
    ctx.save();
    // Línea de equilibrio
    ctx.strokeStyle = "rgba(17,17,17,0.2)";
    ctx.setLineDash([4, 4]);
    ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(s.x0, s.y0); ctx.lineTo(xEnd, s.y0); ctx.stroke();
    ctx.setLineDash([]);
    // Envolvente de amplitud (patrón estacionario)
    ctx.fillStyle = "rgba(21, 101, 192, 0.08)";
    ctx.beginPath();
    for (let i = 0; i <= N; i++) ctx.lineTo(s.x0 + (i / N) * s.length, s.y0 - s.envelope[i] * ppm);
    for (let i = N; i >= 0; i--) ctx.lineTo(s.x0 + (i / N) * s.length, s.y0 + s.envelope[i] * ppm);
    ctx.closePath();
    ctx.fill();
    // Nodos teóricos con extremo fijo (cada λ/2 desde el extremo derecho)
    if (s.leftMode === "sine" && s.rightMode === "fixed" && s.frequency > 0) {
      const halfLam = (s.speed / s.frequency / 2) * ppm;
      ctx.fillStyle = "rgba(183, 28, 28, 0.7)";
      ctx.font = '8px "SF Mono", monospace';
      ctx.textAlign = "center";
      ctx.textBaseline = "top";
      for (let xn = xEnd; xn >= s.x0 - 1; xn -= halfLam) {
        ctx.fillRect(xn - 0.75, s.y0 + 4, 1.5, 7);
        ctx.fillText("N", xn, s.y0 + 12);
      }
    }
    // Cuerda
    ctx.strokeStyle = stroke;
    ctx.lineWidth = isHovered || isSelected ? 2.6 : 2;
    ctx.lineJoin = "round";
    ctx.beginPath();
    for (let i = 0; i <= N; i++) {
      const px = s.x0 + (i / N) * s.length;
      const py = s.y0 - s.y[i] * ppm;
      if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.stroke();
    // Generador (vibrador)
    const gy = s.y0 - s.y[0] * ppm;
    ctx.fillStyle = "#ffffff";
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.rect(s.x0 - 38, s.y0 - 22, 30, 44);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(s.x0 - 31, s.y0);
    for (let k = 0; k <= 16; k++) ctx.lineTo(s.x0 - 31 + k, s.y0 - 6 * Math.sin((k / 16) * 2 * Math.PI));
    ctx.stroke();
    ctx.beginPath(); ctx.moveTo(s.x0 - 8, gy); ctx.lineTo(s.x0, gy); ctx.stroke();
    ctx.beginPath(); ctx.arc(s.x0, gy, 3, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Extremo derecho
    ctx.strokeStyle = stroke;
    if (s.rightMode === "fixed") {
      ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.moveTo(xEnd, s.y0 - 24); ctx.lineTo(xEnd, s.y0 + 24); ctx.stroke();
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      for (let k = -24; k < 24; k += 6) { ctx.moveTo(xEnd, s.y0 + k); ctx.lineTo(xEnd + 7, s.y0 + k + 6); }
      ctx.stroke();
    } else if (s.rightMode === "free") {
      ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(xEnd + 4, s.y0 - 60); ctx.lineTo(xEnd + 4, s.y0 + 60); ctx.stroke();
      const ey = s.y0 - s.y[N] * ppm;
      ctx.beginPath(); ctx.arc(xEnd + 4, ey, 5, 0, Math.PI * 2); ctx.fillStyle = "#ffffff"; ctx.fill(); ctx.stroke();
    } else {
      const grd = ctx.createLinearGradient(xEnd, 0, xEnd + 40, 0);
      grd.addColorStop(0, "rgba(17,17,17,0.05)");
      grd.addColorStop(1, "rgba(17,17,17,0.35)");
      ctx.fillStyle = grd;
      ctx.fillRect(xEnd, s.y0 - 26, 40, 52);
      ctx.lineWidth = 1.2;
      ctx.strokeRect(xEnd, s.y0 - 26, 40, 52);
    }
    // Sonda: punto donde se mide y(t) (se arrastra a lo largo de la cuerda); muestra su elongación
    const ip = Math.round(s.probe * N);
    const pp = s.pointAt(ip, ppm);
    const yp = s.displayY ? s.displayY(ip) : s.y[ip];
    ctx.save();
    ctx.strokeStyle = "rgba(230, 81, 0, 0.55)";
    ctx.lineWidth = 1;
    ctx.setLineDash([3, 3]);
    ctx.beginPath(); ctx.moveTo(pp.x, s.y0); ctx.lineTo(pp.x, pp.y); ctx.stroke();
    ctx.setLineDash([]);
    ctx.beginPath(); ctx.moveTo(pp.x - 4, s.y0); ctx.lineTo(pp.x + 4, s.y0); ctx.stroke();
    ctx.restore();
    ctx.fillStyle = "#e65100";
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.arc(pp.x, pp.y, 4.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.font = FONT_SMALL;
    ctx.fillStyle = "#e65100";
    ctx.textAlign = "left";
    ctx.textBaseline = "bottom";
    ctx.fillText(`sonda y = ${(Math.abs(yp) < 5e-4 ? 0 : yp).toFixed(3)} m`, pp.x + 7, Math.min(pp.y, s.y0) - 6);
    if (isSelected) {
      ctx.setLineDash([3, 3]);
      ctx.strokeStyle = this.strokeColor;
      ctx.lineWidth = 1.1;
      ctx.strokeRect(s.x0 - 44, s.y0 - 70, s.length + 92, 140);
      ctx.setLineDash([]);
    }
    const lam = s.frequency > 0 ? s.speed / s.frequency : null;
    const vals = [`v = ${s.speed.toFixed(2)} m/s`];
    if (s.leftMode === "sine") vals.push(`f = ${s.frequency.toFixed(2)} Hz`, `λ = ${lam ? lam.toFixed(2) : "—"} m`);
    labelBox(ctx, s.x0 - 38, s.y0 + 34, [vals.join(" · ")], { color: isDeleteMode && isHovered ? this.accentDeleteColor : "#111111" });
    ctx.restore();
  },

  /**
   * Cubeta de ondas: mapa de elongación (o intensidad media), obstáculos, fuentes y direcciones teóricas
   */
  drawRippleTank(t, engine, isHovered = false, isSelected = false, isDeleteMode = false) {
    const ctx = this.ctx;
    const { nx, ny } = t;
    if (!this._rippleCanvas) this._rippleCanvas = document.createElement("canvas");
    const off = this._rippleCanvas;
    if (off.width !== nx || off.height !== ny) {
      off.width = nx;
      off.height = ny;
      this._rippleImg = null;
    }
    const octx = off.getContext("2d");
    if (!this._rippleImg) this._rippleImg = octx.createImageData(nx, ny);
    const img = this._rippleImg;
    const data = img.data;
    // Escalas de color. Con rendijas, cada lado de la barrera tiene la suya: la onda que pasa por las
    // rendijas es mucho más débil que la incidente y con una sola escala un lado se satura o el otro no se ve.
    // Se usa el máximo reciente de cada zona (sube al instante, baja despacio: sin parpadeo).
    const slit = t.mode === "double_slit" || t.mode === "single_slit";
    const bc = slit ? t.barrierCol : -1;
    const field = t.showIntensity ? t.intensity : t.u;
    let mL = 0, mR = 0;
    for (let k = 0; k < field.length; k += 2) {
      if (t.damp[k] || t.wall[k]) continue;
      const v = t.showIntensity ? field[k] : Math.abs(field[k]);
      if (slit && (k % nx) < bc) { if (v > mL) mL = v; } else if (!slit || (k % nx) > bc + 6) { if (v > mR) mR = v; }
    }
    const key = t.showIntensity ? "I" : "U";
    if (t._dispKey !== key || t._dispMode !== t.mode) { t._dispL = 0; t._dispR = 0; t._dispKey = key; t._dispMode = t.mode; }
    t._dispL = Math.max(mL, (t._dispL || 0) * 0.985);
    t._dispR = Math.max(mR, (t._dispR || 0) * 0.985);
    // Ondas: sin rendijas se conserva la escala fija (las fuentes puntuales decaen con la distancia)
    const waveScaleR = slit ? (t._dispR > 1e-6 ? 0.95 / t._dispR : 0) : 2.2;
    const waveScaleL = slit ? (t._dispL > 1e-6 ? 0.95 / t._dispL : 0) : 2.2;
    const intScaleR = t._dispR > 0 ? 1 / t._dispR : 1;
    const intScaleL = t._dispL > 0 ? 1 / t._dispL : 1;
    for (let k = 0; k < nx * ny; k++) {
      let r, g, b;
      const left = slit && (k % nx) < bc;
      if (t.wall[k]) { r = 17; g = 17; b = 17; }
      else if (t.showIntensity) {
        const v = Math.min(1, Math.sqrt(t.intensity[k] * (left ? intScaleL : intScaleR)));
        r = 255 - v * 229; g = 255 - v * 220; b = 255 - v * 129;
      } else {
        // Crestas en azul y valles en gris claro: se ve la onda completa, no sólo las crestas
        const v = Math.max(-1, Math.min(1, t.u[k] * (left ? waveScaleL : waveScaleR)));
        if (v >= 0) { r = 245 - v * 219; g = 247 - v * 212; b = 250 - v * 124; }
        else { r = 245 + v * 60; g = 247 + v * 50; b = 250 + v * 35; }
      }
      const o = k * 4;
      data[o] = r; data[o + 1] = g; data[o + 2] = b; data[o + 3] = 255;
    }
    octx.putImageData(img, 0, 0);
    ctx.save();
    ctx.imageSmoothingEnabled = true;
    ctx.drawImage(off, t.x, t.y, nx * t.cell, ny * t.cell);
    // Borde y capa absorbente
    ctx.strokeStyle = isDeleteMode && isHovered ? this.accentDeleteColor : this.strokeColor;
    ctx.lineWidth = isHovered || isSelected ? 2.6 : 2;
    ctx.strokeRect(t.x, t.y, nx * t.cell, ny * t.cell);
    ctx.strokeStyle = "rgba(17,17,17,0.2)";
    ctx.setLineDash([2, 4]);
    ctx.lineWidth = 1;
    ctx.strokeRect(t.x + 14 * t.cell, t.y + 14 * t.cell, (nx - 28) * t.cell, (ny - 28) * t.cell);
    ctx.setLineDash([]);
    // Fuentes
    for (const src of t.sourceCells()) {
      const px = t.x + (src.i + 0.5) * t.cell;
      const py = t.y + (src.j + 0.5) * t.cell;
      ctx.fillStyle = "#ffffff";
      ctx.strokeStyle = "#111111";
      ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.arc(px, py, 5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#e65100";
      ctx.beginPath(); ctx.arc(px, py, 2, 0, Math.PI * 2); ctx.fill();
    }
    // Direcciones teóricas: máximos (d·senθ = mλ) o mínimos de difracción (a·senθ = mλ)
    if (t.showTheory) {
      const o = t.theoryOrigin();
      const R = Math.max(nx, ny) * t.cell;
      ctx.lineWidth = 1.1;
      ctx.font = '9px "SF Mono", monospace';
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      ctx.save();
      ctx.beginPath();
      ctx.rect(t.x, t.y, nx * t.cell, ny * t.cell);
      ctx.clip();
      for (const a of t.theoryAngles()) {
        const isMax = a.kind === "max";
        ctx.strokeStyle = isMax ? "rgba(230, 81, 0, 0.85)" : "rgba(17, 17, 17, 0.7)";
        ctx.setLineDash(isMax ? [8, 5] : [3, 4]);
        const ex = o.x + R * Math.cos(a.th);
        const ey = o.y - R * Math.sin(a.th);
        ctx.beginPath(); ctx.moveTo(o.x, o.y); ctx.lineTo(ex, ey); ctx.stroke();
        const lx = o.x + 0.36 * t.width * Math.cos(a.th);
        const ly = o.y - 0.36 * t.width * Math.sin(a.th);
        ctx.fillStyle = isMax ? "#bf360c" : "#111111";
        this.withLabelPolicy({ priority: 1, droppable: true, maxShift: 22 }, () => ctx.fillText(`${(a.th * 180 / Math.PI).toFixed(0)}°`, lx + 6, ly));
      }
      ctx.setLineDash([]);
      ctx.restore();
    }
    if (isSelected) {
      ctx.fillStyle = "#ffffff";
      ctx.strokeStyle = this.strokeColor;
      ctx.lineWidth = 1.2;
      ctx.fillRect(t.x + nx * t.cell - 5, t.y + ny * t.cell - 5, 10, 10);
      ctx.strokeRect(t.x + nx * t.cell - 5, t.y + ny * t.cell - 5, 10, 10);
    }
    labelBox(ctx, t.x + 6, t.y + 6, [
      `λ = ${t.wavelength.toFixed(2)} m` + (t.mode === "single_slit" ? ` · a = ${t.slitWidth.toFixed(2)} m` : (t.mode === "one_source" ? "" : ` · d = ${t.separation.toFixed(2)} m`))
    ]);
    ctx.restore();
  }
});


/* ==========================================================================
   FILE: js/lab_labels.js
   ========================================================================== */
/**
 * ============================================================================
 * lab_labels.js — Capa de rótulos legibles y sin obstrucciones
 *
 * Durante el dibujo de la escena, todo texto del lienzo se captura en lugar de
 * pintarse. Al final del fotograma se resuelve su ubicación:
 *  - se dibuja por encima de todos los objetos, con fondo blanco translúcido;
 *  - en coordenadas de pantalla y con un tamaño mínimo legible (independiente del zoom);
 *  - se recoloca alrededor de su punto de anclaje para no solaparse con cuerpos,
 *    conectores, vectores, paneles flotantes ni con otros rótulos (línea guía si se desplaza);
 *  - los rótulos secundarios (marcas de ejes, niveles de equipotenciales) se omiten si no caben.
 * ============================================================================
 */



const DEFAULT_POLICY = { priority: 2, movable: true, droppable: false, maxShift: 220 };

function parseFontPx(font) {
  const m = /(\d+(?:\.\d+)?)px/.exec(font || "");
  return m ? parseFloat(m[1]) : 10;
}

function withFontPx(font, px) {
  return (font || '10px monospace').replace(/(\d+(?:\.\d+)?)px/, `${px.toFixed(2)}px`);
}

/* ---------------------- geometría de colisiones (pantalla) ---------------------- */
function rectsOverlap(a, b) {
  return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
}

function rectCircle(r, c) {
  const cx = Math.max(r.x, Math.min(c.x, r.x + r.w));
  const cy = Math.max(r.y, Math.min(c.y, r.y + r.h));
  return (cx - c.x) * (cx - c.x) + (cy - c.y) * (cy - c.y) < c.r * c.r;
}

function segSegDist(ax, ay, bx, by, cx, cy, dx, dy) {
  const pd = (px, py, x1, y1, x2, y2) => {
    const vx = x2 - x1, vy = y2 - y1;
    const L = vx * vx + vy * vy;
    const t = L > 0 ? Math.max(0, Math.min(1, ((px - x1) * vx + (py - y1) * vy) / L)) : 0;
    const qx = x1 + t * vx - px, qy = y1 + t * vy - py;
    return Math.sqrt(qx * qx + qy * qy);
  };
  const cross = (x1, y1, x2, y2, x3, y3) => (x2 - x1) * (y3 - y1) - (y2 - y1) * (x3 - x1);
  const d1 = cross(ax, ay, bx, by, cx, cy), d2 = cross(ax, ay, bx, by, dx, dy);
  const d3 = cross(cx, cy, dx, dy, ax, ay), d4 = cross(cx, cy, dx, dy, bx, by);
  if (((d1 > 0) !== (d2 > 0)) && ((d3 > 0) !== (d4 > 0))) return 0;
  return Math.min(pd(ax, ay, cx, cy, dx, dy), pd(bx, by, cx, cy, dx, dy), pd(cx, cy, ax, ay, bx, by), pd(dx, dy, ax, ay, bx, by));
}

function rectSegment(r, s) {
  const inside = (x, y) => x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h;
  if (inside(s.x1, s.y1) || inside(s.x2, s.y2)) return true;
  const e = [
    [r.x, r.y, r.x + r.w, r.y], [r.x + r.w, r.y, r.x + r.w, r.y + r.h],
    [r.x + r.w, r.y + r.h, r.x, r.y + r.h], [r.x, r.y + r.h, r.x, r.y]
  ];
  for (const [x1, y1, x2, y2] of e) {
    if (segSegDist(s.x1, s.y1, s.x2, s.y2, x1, y1, x2, y2) < s.t) return true;
  }
  return false;
}

Object.assign(Renderer.prototype, {
  /** Inicia la captura de rótulos: ctx.fillText deja de pintar y encola el texto */
  beginLabelCapture() {
    const ctx = this.ctx;
    this._labels = [];
    this._arrowObstacles = [];
    this._labelPolicy = { ...DEFAULT_POLICY };
    this._labelExempt = false;
    if (!this._origFillText) this._origFillText = CanvasRenderingContext2D.prototype.fillText;
    const self = this;
    ctx._labelSink = this;
    ctx.fillText = function (text, x, y, maxW) {
      if (self._labelExempt) return self._origFillText.call(this, text, x, y, maxW);
      self._captureText(String(text), x, y);
    };
  },

  endLabelCapture() {
    const ctx = this.ctx;
    delete ctx.fillText;
    ctx._labelSink = null;
  },

  /** Ejecuta fn con una política de rótulos concreta */
  withLabelPolicy(policy, fn) {
    const prev = this._labelPolicy;
    this._labelPolicy = { ...DEFAULT_POLICY, ...policy };
    try {
      return fn();
    } finally {
      this._labelPolicy = prev;
    }
  },

  /** Ejecuta fn pintando el texto inmediatamente (glifos internos de un objeto: "M", "+", "−") */
  withExemptText(fn) {
    const prev = this._labelExempt;
    this._labelExempt = true;
    try {
      return fn();
    } finally {
      this._labelExempt = prev;
    }
  },

  _screenFromMatrix(m, x, y) {
    const d = this.dpr || 1;
    return { x: (m.a * x + m.c * y + m.e) / d, y: (m.b * x + m.d * y + m.f) / d };
  },

  _captureText(text, x, y) {
    if (!text || !text.trim()) return;
    const ctx = this.ctx;
    const m = ctx.getTransform();
    const scale = Math.hypot(m.a, m.b) / (this.dpr || 1);
    let pol = this._labelPolicy || DEFAULT_POLICY;
    // Rótulos esenciales del sistema de referencia: el origen y el nivel cero nunca se omiten
    if (pol.refFrame && (/^Ep/.test(text) || text === "(0, 0)")) {
      pol = { ...pol, priority: 4, droppable: false, movable: true, maxShift: 150, border: true };
    }
    this._labels.push({
      kind: "text",
      text,
      anchor: this._screenFromMatrix(m, x, y),
      local: { x, y },
      matrix: m,
      scale,
      font: ctx.font,
      color: typeof ctx.fillStyle === "string" ? ctx.fillStyle : "#111111",
      align: ctx.textAlign,
      baseline: ctx.textBaseline,
      ...pol,
      seq: this._labels.length
    });
  },

  /** Encola un recuadro de varias líneas (lecturas de instrumentos) */
  queueBox(x, y, lines, opts = {}) {
    const ctx = this.ctx;
    const m = ctx.getTransform();
    const pol = this._labelPolicy || DEFAULT_POLICY;
    this._labels.push({
      kind: "box",
      lines,
      anchor: this._screenFromMatrix(m, x, y),
      alignRight: !!opts.alignRight,
      font: opts.font || '9px "SF Mono", monospace',
      color: opts.color || "#111111",
      ...pol,
      priority: opts.priority !== undefined ? opts.priority : Math.max(3, pol.priority),
      maxShift: opts.maxShift || 420,
      // Recuadros fijos (lecturas de la fotopuerta): no se desplazan al abrir menús ni ventanas
      ...(opts.fixed ? { movable: false, droppable: false } : {}),
      seq: this._labels.length
    });
  },

  /** Registra un vector dibujado como obstáculo (los rótulos no deben taparlo) */
  addArrowObstacle(x1, y1, x2, y2, width) {
    const m = this.ctx.getTransform();
    const a = this._screenFromMatrix(m, x1, y1);
    const b = this._screenFromMatrix(m, x2, y2);
    this._arrowObstacles.push({ x1: a.x, y1: a.y, x2: b.x, y2: b.y, t: Math.max(2, width * 0.5 + 1.5) });
  },

  /* ---------------------- obstáculos de la escena ---------------------- */
  _collectObstacles(engine) {
    const z = this.camera.zoom;
    const S = (p) => ({ x: p.x * z + this.camera.x, y: p.y * z + this.camera.y });
    const circles = [];
    const segs = [...(this._arrowObstacles || [])];
    const rects = [];
    const seg = (a, b, t) => {
      const A = S(a), B = S(b);
      segs.push({ x1: A.x, y1: A.y, x2: B.x, y2: B.y, t });
    };
    for (const n of engine.nodes) {
      const c = S(n.position);
      if (n.type === "body") circles.push({ x: c.x, y: c.y, r: ((n.radius || 20) + 3) * z });
      else if (n.type === "pulley") circles.push({ x: c.x, y: c.y, r: ((n.radius || 22) + 5) * z });
      else if (n.type === "charge" || n.type === "attractor") circles.push({ x: c.x, y: c.y, r: ((n.radius || 15) + 3) * z });
      else if (n.type === "anchor") circles.push({ x: c.x, y: c.y, r: 16 * z });
      else if (n.type === "slider") {
        circles.push({ x: c.x, y: c.y, r: 26 * z });
        const ends = n.getRailEndpoints ? n.getRailEndpoints() : null;
        if (ends) seg(ends.p1, ends.p2, 5 * z);
      }
    }
    for (const c of engine.connectors) {
      if (c.nodes && c.nodes.length > 2) {
        for (let i = 0; i < c.nodes.length - 1; i++) seg(c.nodes[i].position, c.nodes[i + 1].position, 3 * z);
      } else if (c.nodeA && c.nodeB) {
        const t = c.type === "spring" ? 13 : (c.type === "damper" ? 10 : 3);
        seg(c.nodeA.position, c.nodeB.position, t * z);
      }
    }
    for (const inst of engine.instruments) {
      if (inst.type === "photogate") {
        const { p1, p2 } = inst.getEnds();
        seg(p1, p2, 8 * z);
      } else if (inst.type === "ruler") {
        seg(inst.p1, inst.p2, 6 * z);
      } else if (inst.type === "launcher") {
        const c = S(inst.position);
        circles.push({ x: c.x, y: c.y, r: 26 * z });
        seg(inst.position, inst.getMuzzle(), 9 * z);
      } else if (inst.type === "string") {
        const ppm = engine.pixelsPerMeter;
        const step = Math.max(1, Math.floor(inst.segments / 30));
        for (let i = 0; i < inst.segments; i += step) {
          seg(inst.pointAt(i, ppm), inst.pointAt(Math.min(inst.segments, i + step), ppm), 4 * z);
        }
        const g = S(new Vector2D(inst.x0 - 23, inst.y0 - 22));
        rects.push({ x: g.x, y: g.y, w: 30 * z, h: 44 * z });
      }
    }
    // Paneles flotantes visibles, barra de herramientas, zoom y leyenda
    if (typeof document !== "undefined") {
      const cr = this.canvas.getBoundingClientRect();
      document.querySelectorAll(".hud-panel:not(.is-hidden), .time-bar, .toolbar, .zoom-controls, .history-controls, .cursor-coords-pill:not(.is-hidden), .dropdown.is-open .dropdown-menu").forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.width > 0 && r.height > 0) rects.push({ x: r.left - cr.left - 3, y: r.top - cr.top - 3, w: r.width + 6, h: r.height + 6, hud: true });
      });
    }
    if (this._legendRect) rects.push({ ...this._legendRect, hud: true });
    // Cajas envolventes para el descarte rápido
    for (const sg of segs) {
      sg.bx = Math.min(sg.x1, sg.x2) - sg.t; sg.by = Math.min(sg.y1, sg.y2) - sg.t;
      sg.bw = Math.abs(sg.x2 - sg.x1) + 2 * sg.t; sg.bh = Math.abs(sg.y2 - sg.y1) + 2 * sg.t;
    }
    return { circles, segs, rects };
  },

  /* ---------------------- medición de los rótulos ---------------------- */
  _measureLabel(L) {
    const ctx = this.ctx;
    const z = this.camera.zoom;
    if (L.kind === "box") {
      const base = parseFontPx(L.font);
      const px = Math.max(9, Math.min(base * 1.15, base * Math.max(z, 1)));
      L.drawFont = withFontPx(L.font, px);
      ctx.font = L.drawFont;
      const lh = px + 3;
      L.w = Math.max(...L.lines.map((s) => ctx.measureText(s).width)) + 10;
      L.h = L.lines.length * lh + 6;
      L.lh = lh;
      L.px = px;
      L.ox = L.alignRight ? -L.w : 0;
      L.oy = 0;
      return;
    }
    const base = parseFontPx(L.font);
    if (L.movable) {
      const px = Math.max(9, Math.min(base * 1.2, base * L.scale));
      L.drawFont = withFontPx(L.font, px);
      L.px = px;
    } else {
      L.drawFont = L.font;
      L.px = base * L.scale;
    }
    ctx.font = withFontPx(L.font, L.movable ? L.px : base);
    const tw = ctx.measureText(L.text).width * (L.movable ? 1 : L.scale);
    const pad = 2;
    L.w = tw + pad * 2;
    L.h = L.px + pad * 2;
    // Desplazamiento del rectángulo respecto al punto de anclaje según la alineación original
    const align = L.align === "center" ? -tw / 2 : (L.align === "right" || L.align === "end" ? -tw : 0);
    const bl = L.baseline;
    const vy = bl === "top" || bl === "hanging" ? 0 : bl === "middle" ? -L.px / 2 : (bl === "bottom" || bl === "ideographic" ? -L.px : -L.px * 0.8);
    L.ox = align - pad;
    L.oy = vy - pad;
  },

  /* ---------------------- ubicación y dibujo ---------------------- */
  layoutAndDrawLabels(engine) {
    const labels = this._labels || [];
    if (labels.length === 0) return;
    const ctx = this.ctx;
    const W = this.width;
    const H = this.height;
    const obs = this._collectObstacles(engine);
    for (const L of labels) this._measureLabel(L);

    const order = labels.slice().sort((a, b) => b.priority - a.priority || a.seq - b.seq);
    // Auditoría del fotograma (consultable en renderer.labelAudit): rótulos visibles, omitidos y en conflicto
    const audit = { total: labels.length, visible: 0, dropped: 0, hidden: 0, colliding: [] };
    this.labelAudit = audit;
    const placed = [];
    // Coste de colisión de un rectángulo; se detiene en cuanto supera "limit" (no puede mejorar)
    const hits = (r, limit = Infinity) => {
      let n = 0;
      if (r.x < 2 || r.y < 2 || r.x + r.w > W - 2 || r.y + r.h > H - 2) n += 4;
      for (const q of obs.rects) { if (rectsOverlap(r, q)) { n += q.hud ? 4 : 2; if (n >= limit) return n; } }
      for (const p of placed) { if (rectsOverlap(r, p.rect)) { n += 3; if (n >= limit) return n; } }
      for (const c of obs.circles) {
        if (c.x + c.r < r.x || c.x - c.r > r.x + r.w || c.y + c.r < r.y || c.y - c.r > r.y + r.h) continue;
        if (rectCircle(r, c)) { n += 2; if (n >= limit) return n; }
      }
      for (const sg of obs.segs) {
        if (sg.bx > r.x + r.w || sg.bx + sg.bw < r.x || sg.by > r.y + r.h || sg.by + sg.bh < r.y) continue;
        if (rectSegment(r, sg)) { n += 1; if (n >= limit) return n; }
      }
      return n;
    };
    // Identidad estable de cada rótulo entre fotogramas (texto sin cifras + nº de aparición)
    const prevState = this._labelState || new Map();
    const nextState = new Map();
    const seen = new Map();
    for (const L of labels) {
      // Se usa el nombre de la magnitud (texto antes de la primera cifra) para que un cambio de unidad
      // (mN → N) o de formato no se interprete como un rótulo nuevo
      const raw = L.kind === "box" ? L.lines[0] : L.text;
      const head = raw.split(/[-+]?\d/)[0].replace(/[=≈\s]+$/, "").trim();
      const base = (L.kind === "box" ? "B:" : "T:") + (head.length >= 1 ? head : raw.replace(/[-+]?\d+([.,]\d+)?/g, "#").replace(/\s*[a-zA-Zµ°²³/·]+\s*$/, ""));
      L.baseKey = base;
      if (!seen.has(base)) seen.set(base, []);
      seen.get(base).push(L);
    }
    // Rótulos homónimos (p. ej. "ΣF" de varios cuerpos): cada uno hereda el estado del rótulo anterior
    // cuyo anclaje estaba más cerca, así no intercambian posiciones cuando cambia el orden de dibujo
    for (const [base, group] of seen) {
      const free = [];
      for (const [k, v] of prevState) if (k.startsWith(base + "|") && v.anchor) free.push({ k, a: v.anchor });
      const used = new Set();
      let next = 1;
      for (const L of group) {
        let bestK = null, bestD = 80;
        for (const f of free) {
          if (used.has(f.k)) continue;
          const d = Math.hypot(f.a.x - L.anchor.x, f.a.y - L.anchor.y);
          if (d < bestD) { bestD = d; bestK = f.k; }
        }
        if (bestK) used.add(bestK);
        else {
          // Sin antecesor: primer número libre (que no herede el estado de otro rótulo cercano)
          while (used.has(base + "|" + next) || free.some((f) => f.k === base + "|" + next && !used.has(f.k))) next++;
          bestK = base + "|" + next++;
          used.add(bestK);
        }
        L.key = bestK;
      }
    }
    // Estabilidad temporal (evita que los rótulos "tiemblen" al animar):
    //  · histéresis: se conserva la posición del fotograma anterior mientras siga siendo aceptable;
    //    sólo se cambia si queda claramente tapada, y se vuelve a la natural tras varios fotogramas libre;
    //  · el desplazamiento mostrado se suaviza exponencialmente hacia el elegido;
    //  · los rótulos secundarios se ocultan/muestran sólo tras varios fotogramas seguidos en ese estado.
    const RETURN_FRAMES = 24;
    const DROP_FRAMES = 12;
    const SMOOTH = 0.2;
    const MAX_STEP = 5; // px por fotograma: el rótulo se desliza, nunca salta
    const MIN_DWELL = 40;

    for (const L of order) {
      const ax = L.anchor.x + L.ox;
      const ay = L.anchor.y + L.oy;
      // Si el punto rotulado está fuera de la vista o tapado por un panel, el objeto no se ve: su rótulo tampoco
      const A = L.anchor;
      // (los recuadros de instrumentos grandes —cubeta, placas, cuerda— se reubican en lugar de ocultarse)
      if (L.kind !== "box") {
        if (A.x < 0 || A.y < 0 || A.x > W || A.y > H) { audit.hidden++; continue; }
        if (obs.rects.some((q) => q.hud && A.x >= q.x + 3 && A.x <= q.x + q.w - 3 && A.y >= q.y + 3 && A.y <= q.y + q.h - 3)) { audit.hidden++; continue; }
      } else if (A.x < -L.w || A.y < -L.h || A.x > W + L.w || A.y > H + L.h) { audit.hidden++; continue; }
      const st = prevState.get(L.key);
      const score = (dx, dy, limit) => hits({ x: ax + dx, y: ay + dy, w: L.w, h: L.h }, limit);
      let target = [0, 0];
      let n = score(0, 0);
      let freeNatural = n === 0 ? (st ? st.freeNatural + 1 : RETURN_FRAMES) : 0;
      if (L.movable) {
        const keepPrev = st && (st.target[0] !== 0 || st.target[1] !== 0);
        let nPrev = Infinity;
        if (keepPrev) nPrev = score(st.target[0], st.target[1]);
        // Tras cambiar de sitio, el rótulo permanece al menos MIN_DWELL fotogramas salvo que tape otro rótulo o un panel
        const dwell = st ? st.dwell : 0;
        const tolerable = nPrev <= Math.max(1, n) || (dwell < MIN_DWELL && nPrev < 3);
        if (keepPrev && !(n === 0 && freeNatural >= RETURN_FRAMES) && tolerable) {
          // La posición anterior sigue siendo buena: no se mueve
          target = st.target;
          n = nPrev;
        } else if (n > 0 && st && !keepPrev && (st.dwell || 0) < MIN_DWELL && n < 3) {
          // Recién vuelto a su sitio natural: un roce leve con una flecha o un cuerpo no lo hace saltar otra vez
          target = [0, 0];
        } else if (n > 0) {
          // Búsqueda en anillos crecientes alrededor del anclaje, 12 direcciones por anillo (primero las más cercanas)
          let best = { n, dx: 0, dy: 0 };
          if (keepPrev && nPrev < best.n) best = { n: nPrev, dx: st.target[0], dy: st.target[1] };
          const steps = [8, 14, 22, 32, 44, 58, 74, 92, 112, 132, 150, 180, 215, 255, 300, 360, 420].filter((d) => d <= L.maxShift);
          const cand = [];
          for (const d of steps) {
            for (let k = 0; k < 12; k++) {
              const a = (k * Math.PI) / 6 - Math.PI / 2;
              cand.push([Math.round(d * Math.cos(a)), Math.round(d * Math.sin(a))]);
            }
            if (L.kind === "box") cand.push([0, -d - L.h / 2], [-L.w / 2, d], [-L.w, 0]);
          }
          // Si ya tenía una posición, se prefieren huecos cercanos a ella (el rótulo se desliza poco en vez de saltar)
          if (keepPrev) {
            const [px, py] = st.target;
            const cost = (c) => Math.hypot(c[0] - px, c[1] - py) + 0.35 * Math.hypot(c[0], c[1]);
            cand.sort((a, b) => cost(a) - cost(b));
          }
          for (const [dx, dy] of cand) {
            const c = score(dx, dy, best.n);
            if (c < best.n) best = { n: c, dx, dy };
            if (best.n === 0) break;
          }
          target = [best.dx, best.dy];
          n = best.n;
        }
      }
      // Desplazamiento mostrado: se acerca suavemente al elegido (salta directo si es el primer fotograma)
      // Se suaviza el desplazamiento total respecto del anclaje (incluye el lado que elige el dibujo, p. ej. al invertirse una flecha)
      target = [target[0], target[1]];
      const total = [L.ox + target[0], L.oy + target[1]];
      let shown = st && st.shown ? st.shown : total;
      const goal = total;
      {
        let ddx = (goal[0] - shown[0]) * SMOOTH;
        let ddy = (goal[1] - shown[1]) * SMOOTH;
        const m = Math.hypot(ddx, ddy);
        if (m > MAX_STEP) { ddx *= MAX_STEP / m; ddy *= MAX_STEP / m; }
        shown = [shown[0] + ddx, shown[1] + ddy];
      }
      if (Math.abs(shown[0] - goal[0]) < 0.5 && Math.abs(shown[1] - goal[1]) < 0.5) shown = goal;
      // Visibilidad con histéresis para rótulos secundarios
      let blocked = st ? st.blocked : 0;
      let visible = st ? st.visible : n === 0;
      if (n > 0) blocked = Math.min(DROP_FRAMES, blocked + 1); else blocked = Math.max(0, blocked - 1);
      if (blocked >= DROP_FRAMES) visible = false; else if (blocked === 0) visible = true;
      const changed = !st || st.target[0] !== target[0] || st.target[1] !== target[1];
      nextState.set(L.key, { anchor: { x: L.anchor.x, y: L.anchor.y }, target, shown, freeNatural, blocked, visible, dwell: changed ? 0 : (st.dwell || 0) + 1 });
      if (L.droppable && !visible) { audit.dropped++; continue; } // rótulo secundario: mejor omitirlo que taparlo
      if (n > 0) audit.colliding.push({ text: L.kind === "box" ? L.lines[0] : L.text, score: n });
      audit.visible++;
      L.rect = { x: Math.round(L.anchor.x + shown[0]), y: Math.round(L.anchor.y + shown[1]), w: L.w, h: L.h };
      L.moved = Math.hypot(shown[0] - L.ox, shown[1] - L.oy) > 10;
      placed.push(L);
    }

    this._labelState = nextState;

    // Dibujo en coordenadas de pantalla (por encima de toda la escena), de menor a mayor prioridad
    const fill = this._origFillText || CanvasRenderingContext2D.prototype.fillText;
    ctx.save();
    ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    for (const L of placed.slice().reverse()) {
      const r = L.rect;
      if (L.moved) {
        // Línea guía desde el punto de anclaje hasta el borde más cercano del rótulo
        const px = Math.max(r.x, Math.min(L.anchor.x, r.x + r.w));
        const py = Math.max(r.y, Math.min(L.anchor.y, r.y + r.h));
        ctx.strokeStyle = "rgba(17,17,17,0.35)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(L.anchor.x, L.anchor.y);
        ctx.lineTo(px, py);
        ctx.stroke();
        ctx.fillStyle = "rgba(17,17,17,0.45)";
        ctx.beginPath();
        ctx.arc(L.anchor.x, L.anchor.y, 1.6, 0, Math.PI * 2);
        ctx.fill();
      }
      if (L.kind === "box") {
        ctx.fillStyle = "rgba(255,255,255,0.95)";
        ctx.strokeStyle = L.color;
        ctx.lineWidth = 1;
        ctx.fillRect(r.x, r.y, r.w, r.h);
        ctx.strokeRect(r.x + 0.5, r.y + 0.5, r.w - 1, r.h - 1);
        ctx.font = L.drawFont;
        ctx.fillStyle = L.color;
        ctx.textAlign = "left";
        ctx.textBaseline = "top";
        L.lines.forEach((line, i) => fill.call(ctx, line, r.x + 5, r.y + 4 + i * L.lh));
        continue;
      }
      ctx.fillStyle = "rgba(255,255,255,0.86)";
      ctx.fillRect(r.x, r.y, r.w, r.h);
      if (L.border) {
        ctx.strokeStyle = L.color;
        ctx.lineWidth = 1;
        ctx.strokeRect(r.x + 0.5, r.y + 0.5, r.w - 1, r.h - 1);
      }
      ctx.fillStyle = L.color;
      if (L.movable) {
        ctx.font = L.drawFont;
        ctx.textAlign = "left";
        ctx.textBaseline = "top";
        fill.call(ctx, L.text, r.x + 2, r.y + 2);
      } else {
        // Rótulo fijo (ejes, nivel cero): se respeta su transformación y tipografía originales
        ctx.save();
        ctx.setTransform(L.matrix);
        ctx.font = L.font;
        ctx.textAlign = L.align;
        ctx.textBaseline = L.baseline;
        fill.call(ctx, L.text, L.local.x, L.local.y);
        ctx.restore();
      }
    }
    ctx.restore();
  }
});


/* ==========================================================================
   FILE: js/input.js
   ========================================================================== */
/**
 * ============================================================================
 * input.js — Gestión de herramientas, interacción y eventos del puntero
 * ============================================================================
 */






/** Herramientas que crean un objeto con un solo clic */
const PLACEMENT_TOOLS = ["anchor", "mass", "slider", "motorized_slider", "pulley", "mobile_pulley", "charged_mass", "particle", "fixed_charge", "attractor", "fluid", "efield", "bfield", "string", "ripple", "launcher", "photogate", "ruler", "capacitor"];
/** Herramientas que conectan dos nodos */
const CONNECTOR_TOOLS = ["spring", "rod", "rope", "damper"];

class InputController {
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
      if (this.activeTool === "spring" || this.activeTool === "rod" || this.activeTool === "damper") {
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


/* ==========================================================================
   FILE: js/table.js
   ========================================================================== */
/**
 * ============================================================================
 * table.js — Gestor y Ventana de Tabulación de Datos Temporales
 * Permite registrar y tabular variables físicas respecto al tiempo
 * con saltos temporales configurables (Δt) tanto en vivo como desde historial.
 * ============================================================================
 */


/**
 * Texto de un ángulo expresado en múltiplos de π: fracción simple si lo es (π/9, −2π/3, π), si no «0.1234π»
 */
function piText(v) {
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
function showToast(text, ms = 3200) {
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

function saveFile(blob, fileName, mime = blob.type) {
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

class DataTableManager {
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


/* ==========================================================================
   FILE: js/graph.js
   ========================================================================== */
/**
 * ============================================================================
 * graph.js — Gráfica en tiempo real de las magnitudes que elige el usuario
 *
 * - Objeto medido: el mismo catálogo que la tabla de datos (sistema, masas, resortes, péndulos...).
 * - Eje Y: hasta 4 magnitudes a la vez, cada una con su color (fichas).
 * - Eje X: el tiempo o cualquier otra magnitud (p. ej. v frente a x: diagrama de fase).
 * - Al abrirla o cambiar de objeto se reconstruye con el historial ya simulado; luego se
 *   amplía en vivo mientras corre la simulación. Cambiar las magnitudes no exige repetir nada:
 *   cada muestra guarda todas las magnitudes del objeto.
 * ============================================================================
 */


const SERIES_COLORS = ["#111111", "#1565c0", "#c62828", "#2e7d32"];
const MAX_SERIES = 4;

class GraphPanel {
  constructor(engine, tableManager) {
    this.engine = engine;
    this.table = tableManager;
    this.isOpen = false;
    this.targetId = "system";
    this.series = ["em"]; // magnitudes del eje Y
    this.xKey = "t"; // magnitud del eje X
    this.points = []; // { t, v: { clave: número } }
    this.maxPoints = 4000;
    this.sampleEvery = 2;
    this._stepCounter = 0;
    this.cols = [];
    this.labels = {};
  }

  initDOM() {
    this.panel = document.getElementById("graph-panel");
    this.canvas = document.getElementById("graph-canvas");
    this.targetSelect = document.getElementById("graph-target-select");
    this.seriesBox = document.getElementById("graph-series");
    this.xSelect = document.getElementById("graph-x-select");
    this.readout = document.getElementById("graph-readout");
    if (!this.panel || !this.canvas) return;
    this.ctx = this.canvas.getContext("2d");

    const btnTool = document.getElementById("btn-tool-graph");
    const btnClose = document.getElementById("btn-close-graph");
    const btnClear = document.getElementById("btn-graph-clear");
    if (btnTool) btnTool.addEventListener("click", () => (this.isOpen ? this.close() : this.open()));
    if (btnClose) btnClose.addEventListener("click", () => this.close());
    if (btnClear) btnClear.addEventListener("click", () => this.clear());
    const btnCsv = document.getElementById("btn-graph-csv");
    const btnPng = document.getElementById("btn-graph-png");
    if (btnCsv) btnCsv.addEventListener("click", () => this.exportCSV());
    if (btnPng) btnPng.addEventListener("click", () => this.exportPNG());

    if (this.targetSelect) {
      this.targetSelect.addEventListener("change", (e) => {
        this.targetId = e.target.value;
        this.updateVarOptions(true);
        this.rebuildFromHistory();
        this.highlight();
      });
    }
    if (this.xSelect) {
      this.xSelect.addEventListener("change", (e) => {
        this.xKey = e.target.value;
        if (this.table && this.table.syncAngleUI) this.table.syncAngleUI();
        this.draw();
      });
    }
    this.updateTargetList();
  }

  open() {
    this.isOpen = true;
    if (this.panel) this.panel.classList.remove("is-hidden");
    const btn = document.getElementById("btn-tool-graph");
    if (btn) btn.classList.add("active");
    this.updateTargetList();
    this.rebuildFromHistory();
    this.highlight();
  }

  highlight() {
    const app = this.table && this.table.app;
    if (app && app.updateMeasureHighlight) app.updateMeasureHighlight();
  }

  close() {
    this.isOpen = false;
    if (this.panel) this.panel.classList.add("is-hidden");
    const btn = document.getElementById("btn-tool-graph");
    if (btn) btn.classList.remove("active");
    this.highlight();
  }

  /** Copia la lista de objetos medibles desde la tabla de datos */
  updateTargetList() {
    if (!this.targetSelect || !this.table || !this.table.targetSelect) return;
    this.targetSelect.innerHTML = this.table.targetSelect.innerHTML;
    const has = Array.from(this.targetSelect.options).some((o) => o.value === this.targetId);
    if (!has) this.targetId = "system";
    this.targetSelect.value = this.targetId;
    this.updateVarOptions(false);
  }

  /** Selección programática (experimentos): objeto y una o dos magnitudes frente al tiempo */
  setSelection(targetId, key1, key2 = "") {
    this.targetId = targetId;
    this.updateTargetList();
    const keys = [key1, key2].filter((k) => k && this.labels[k]);
    if (keys.length) this.series = keys;
    this.xKey = "t";
    this.updateVarOptions(false);
    this.clear();
  }

  /** Magnitudes numéricas disponibles para el objeto actual */
  updateVarOptions(resetKeys) {
    if (!this.table) return;
    this.cols = this.table.getColumnsFor(this.targetId).filter((c) => c.key !== "status");
    this.labels = {};
    this.cols.forEach((c) => (this.labels[c.key] = c.label));
    const keys = this.cols.map((c) => c.key).filter((k) => k !== "t");
    this.series = (resetKeys ? [] : this.series).filter((k) => keys.includes(k));
    if (this.series.length === 0) this.series = [keys.includes("em") ? "em" : keys[0]].filter(Boolean);
    if (!(this.xKey === "t" || keys.includes(this.xKey))) this.xKey = "t";
    this.renderSeriesChips();
    if (this.table && this.table.syncAngleUI) setTimeout(() => this.table.syncAngleUI(), 0);
    if (this.xSelect) {
      this.xSelect.innerHTML = this.cols.map((c) => `<option value="${c.key}"${c.desc ? ` title="${c.desc.replace(/"/g, "&quot;")}"` : ""}>${c.label}</option>`).join("");
      this.xSelect.value = this.xKey;
    }
  }

  /**
   * Eje Y: un desplegable por curva, con el mismo diseño que el eje X. La marca de color identifica
   * la curva; «+ Añadir curva» agrega otra (hasta 4) y ✕ la quita (siempre queda una).
   */
  renderSeriesChips() {
    if (!this.seriesBox) return;
    if (this.table && this.table.syncAngleUI) setTimeout(() => this.table.syncAngleUI(), 0);
    this.seriesBox.innerHTML = "";
    const opts = this.cols.filter((c) => c.key !== "t");
    this.series.forEach((key, i) => {
      const row = document.createElement("label");
      row.className = "dt-field gr-x gr-y";
      const lab = document.createElement("span");
      lab.className = "dt-label";
      lab.innerHTML = `<i class="gr-swatch" style="background:${SERIES_COLORS[i]}"></i>${i === 0 ? "Eje Y" : ""}`;
      const sel = document.createElement("select");
      sel.className = "schematic-select dt-select";
      sel.setAttribute("aria-label", `Magnitud ${i + 1} del eje Y`);
      sel.innerHTML = opts.map((c) => `<option value="${c.key}"${c.desc ? ` title="${c.desc.replace(/"/g, "&quot;")}"` : ""}>${c.label}</option>`).join("");
      sel.value = key;
      sel.addEventListener("change", (e) => {
        this.series[i] = e.target.value;
        this.renderSeriesChips();
        this.draw();
      });
      row.appendChild(lab);
      row.appendChild(sel);
      if (this.series.length > 1) {
        const del = document.createElement("button");
        del.type = "button";
        del.className = "gr-del";
        del.textContent = "✕";
        del.title = "Quitar esta curva";
        del.addEventListener("click", (e) => {
          e.preventDefault();
          this.series.splice(i, 1);
          this.renderSeriesChips();
          this.draw();
        });
        row.appendChild(del);
      }
      this.seriesBox.appendChild(row);
      // Qué significa la magnitud elegida, en lenguaje sencillo
      const col = this.cols.find((c) => c.key === key);
      if (col && col.desc) {
        const d = document.createElement("div");
        d.className = "gr-desc";
        d.textContent = col.desc;
        this.seriesBox.appendChild(d);
      }
    });
    if (this.series.length < MAX_SERIES) {
      const add = document.createElement("button");
      add.type = "button";
      add.className = "dt-link gr-add";
      add.textContent = "+ Añadir curva";
      add.addEventListener("click", () => {
        const next = opts.map((c) => c.key).find((k) => !this.series.includes(k));
        if (!next) return;
        this.series.push(next);
        this.renderSeriesChips();
        this.draw();
      });
      this.seriesBox.appendChild(add);
    }
  }

  clear() {
    this.points = [];
    this.draw();
  }

  /** Convierte una fila de la tabla (textos) en números */
  toNumbers(vals) {
    const v = {};
    for (const c of this.cols) {
      const x = parseFloat(vals[c.key]);
      v[c.key] = isFinite(x) ? x : null;
    }
    return v;
  }

  /** Reconstruye la gráfica con el historial ya simulado (mismo muestreo que en vivo) */
  rebuildFromHistory() {
    this.points = [];
    const hist = this.engine.history || [];
    const end = this.engine.historyIndex >= 0 ? this.engine.historyIndex : hist.length - 1;
    if (this.table && this.table.extractValuesFromFrame) {
      for (let i = 0; i <= end && i < hist.length; i += this.sampleEvery) {
        const f = hist[i];
        if (!f || !f.nodes) continue;
        const vals = this.table.extractValuesFromFrame(f, f.time, this.targetId);
        if (vals) this.points.push({ t: f.time, v: this.toNumbers(vals) });
      }
    }
    if (this.points.length > this.maxPoints) this.points = this.points.slice(-this.maxPoints);
    this.draw();
  }

  /** Una muestra tras cada paso de simulación */
  onSimulationStep() {
    if (!this.isOpen) return;
    this._stepCounter++;
    if (this._stepCounter % this.sampleEvery !== 0) return;
    const t = this.engine.simulationTime;
    const vals = this.table.extractValuesFromEngine(t, this.targetId);
    if (!vals) return;
    const last = this.points[this.points.length - 1];
    if (last && t < last.t - 1e-9) this.truncateTo(t);
    this.points.push({ t, v: this.toNumbers(vals) });
    if (this.points.length > this.maxPoints) this.points.shift();
  }

  /** Recorta la serie al retroceder en el tiempo (rebobinado o línea de tiempo) */
  truncateTo(t) {
    while (this.points.length > 0 && this.points[this.points.length - 1].t > t + 1e-9) this.points.pop();
  }

  syncWithTime() {
    const t = this.engine.simulationTime;
    const last = this.points[this.points.length - 1];
    if (last && last.t > t + 1e-6) this.truncateTo(t);
  }

  draw() {
    if (!this.isOpen || !this.canvas || !this.ctx) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const rect = this.canvas.getBoundingClientRect();
    const W = Math.max(200, rect.width);
    const H = Math.max(120, rect.height);
    if (this.canvas.width !== Math.round(W * dpr) || this.canvas.height !== Math.round(H * dpr)) {
      this.canvas.width = Math.round(W * dpr);
      this.canvas.height = Math.round(H * dpr);
    }
    const ctx = this.ctx;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    this.paint(ctx, W, H, false);
    // Leyenda con el valor actual de cada curva
    if (this.readout) {
      const pts = this.points;
      const last = pts[pts.length - 1];
      this.readout.innerHTML = this.series
        .map((k, i) => {
          let val = last && last.v[k] !== null && last.v[k] !== undefined ? last.v[k].toFixed(3) : "—";
          if (k === "angle" && val !== "—" && this.table && this.table.angleUnit === "pi") val = piText(last.v[k]);
          return `<span class="gr-key"><i style="background:${SERIES_COLORS[i]}"></i>${this.labels[k] || k}: <b>${val}</b></span>`;
        })
        .join("");
    }
  }

  /**
   * Dibuja la gráfica en un contexto dado. Al exportar se añaden título y leyenda dentro de la imagen.
   */
  paint(ctx, W, H, exporting) {
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, W, H);

    const m = exporting ? { l: 64, r: 24, t: 58, b: 44 } : { l: 48, r: 10, t: 10, b: 28 };
    const pw = W - m.l - m.r;
    const ph = H - m.t - m.b;
    const pts = this.points;
    const xOf = (p) => (this.xKey === "t" ? p.t : p.v[this.xKey]);

    // Rangos
    let xMin = Infinity, xMax = -Infinity, yMin = Infinity, yMax = -Infinity;
    for (const p of pts) {
      const x = xOf(p);
      if (x === null || x === undefined) continue;
      let any = false;
      for (const k of this.series) {
        const y = p.v[k];
        if (y === null || y === undefined) continue;
        any = true;
        if (y < yMin) yMin = y;
        if (y > yMax) yMax = y;
      }
      if (!any) continue;
      if (x < xMin) xMin = x;
      if (x > xMax) xMax = x;
    }
    const hasData = isFinite(xMin) && isFinite(yMin) && pts.length > 1;
    if (!hasData) { xMin = 0; xMax = 1; yMin = -1; yMax = 1; }
    if (this.xKey === "t") xMax = Math.max(xMax, xMin + 0.5);
    if (xMax - xMin < 1e-9) { xMin -= 0.5; xMax += 0.5; }
    if (yMax - yMin < 1e-9) { yMin -= 0.5; yMax += 0.5; }
    const padY = (yMax - yMin) * 0.08;
    yMin -= padY;
    yMax += padY;
    if (this.xKey !== "t") {
      const padX = (xMax - xMin) * 0.05;
      xMin -= padX;
      xMax += padX;
    }
    const X = (x) => m.l + ((x - xMin) / (xMax - xMin)) * pw;
    const Y = (v) => m.t + ph - ((v - yMin) / (yMax - yMin)) * ph;

    // Cuadrícula, ejes y marcas
    ctx.font = exporting ? '12px "SF Mono", monospace' : '9px "SF Mono", monospace';
    ctx.lineWidth = 1;
    ctx.strokeStyle = "#efefea";
    ctx.fillStyle = "#777777";
    ctx.textAlign = "right";
    ctx.textBaseline = "middle";
    // Con ángulos en múltiplos de π, las marcas de un eje que sólo muestra ángulos llevan «π»
    const piMode = this.table && this.table.angleUnit === "pi";
    const yPi = piMode && this.series.every((k) => k === "angle");
    const xPi = piMode && this.xKey === "angle";
    const tick = (v, pi) => (pi ? (Math.abs(v) < 1e-12 ? "0" : `${formatTick(v)}π`) : formatTick(v));
    for (const v of niceTicks(yMin, yMax, 5)) {
      const y = Y(v);
      ctx.beginPath(); ctx.moveTo(m.l, y); ctx.lineTo(m.l + pw, y); ctx.stroke();
      ctx.fillText(tick(v, yPi), m.l - 5, y);
    }
    ctx.textAlign = "center";
    ctx.textBaseline = "top";
    for (const x of niceTicks(xMin, xMax, 6)) {
      const px = X(x);
      ctx.beginPath(); ctx.moveTo(px, m.t); ctx.lineTo(px, m.t + ph); ctx.stroke();
      ctx.fillText(tick(x, xPi), px, m.t + ph + 4);
    }
    ctx.strokeStyle = "#111111";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(m.l, m.t); ctx.lineTo(m.l, m.t + ph); ctx.lineTo(m.l + pw, m.t + ph);
    ctx.stroke();
    if (yMin < 0 && yMax > 0) {
      ctx.strokeStyle = "rgba(17,17,17,0.3)";
      ctx.beginPath(); ctx.moveTo(m.l, Y(0)); ctx.lineTo(m.l + pw, Y(0)); ctx.stroke();
    }
    ctx.fillStyle = "#333333";
    ctx.textAlign = "right";
    ctx.textBaseline = "top";
    ctx.fillText(this.labels[this.xKey] || "t (s)", m.l + pw, m.t + ph + (exporting ? 20 : 15));

    // Curvas
    if (hasData) {
      this.series.forEach((k, i) => {
        ctx.strokeStyle = SERIES_COLORS[i];
        ctx.lineWidth = exporting ? 2.4 : 1.6;
        ctx.beginPath();
        let started = false;
        for (const p of pts) {
          const x = xOf(p);
          const y = p.v[k];
          if (x === null || x === undefined || y === null || y === undefined) { started = false; continue; }
          if (!started) { ctx.moveTo(X(x), Y(y)); started = true; } else ctx.lineTo(X(x), Y(y));
        }
        ctx.stroke();
        // Punto actual
        const last = pts[pts.length - 1];
        if (last && xOf(last) !== null && last.v[k] !== null && last.v[k] !== undefined) {
          ctx.fillStyle = SERIES_COLORS[i];
          ctx.beginPath(); ctx.arc(X(xOf(last)), Y(last.v[k]), 2.6, 0, Math.PI * 2); ctx.fill();
        }
      });
    } else {
      ctx.fillStyle = "#999999";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("Pulsa reproducir para registrar datos", m.l + pw / 2, m.t + ph / 2);
    }

    if (exporting) {
      // Título (objeto) y leyenda con colores
      const tgt = this.targetSelect && this.targetSelect.selectedOptions[0] ? this.targetSelect.selectedOptions[0].textContent : "";
      ctx.fillStyle = "#111111";
      ctx.textAlign = "left";
      ctx.textBaseline = "alphabetic";
      ctx.font = 'bold 15px "SF Mono", monospace';
      ctx.fillText(tgt, m.l, 24);
      ctx.font = '12px "SF Mono", monospace';
      let lx = m.l;
      this.series.forEach((k, i) => {
        ctx.fillStyle = SERIES_COLORS[i];
        ctx.fillRect(lx, 39, 16, 3);
        ctx.fillStyle = "#333333";
        const txt = this.labels[k] || k;
        ctx.fillText(txt, lx + 22, 44);
        lx += 22 + ctx.measureText(txt).width + 22;
      });
      ctx.fillStyle = "#999999";
      ctx.textAlign = "right";
      ctx.font = '10px "SF Mono", monospace';
      ctx.fillText("Laboratorio de Física 2D", W - m.r, 24);
    }
  }

  /** Datos de la gráfica (t, eje X y curvas) en CSV */
  exportCSV() {
    if (this.points.length === 0) return this.flash("Sin datos");
    const keys = ["t"];
    if (this.xKey !== "t") keys.push(this.xKey);
    for (const k of this.series) if (!keys.includes(k)) keys.push(k);
    const head = keys.map((k) => `"${I18N.t(k === "t" ? "t (s)" : this.labels[k] || k).replace(/"/g, '""')}"`).join(",");
    const rows = this.keyRows(keys);
    const lines = [head];
    for (const r of rows) {
      lines.push(keys.map((k) => {
        const v = r[k];
        return v === null || v === undefined || !isFinite(v) ? "" : (+v.toFixed(6)).toString();
      }).join(","));
    }
    const blob = new Blob(["\ufeff" + lines.join("\n")], { type: "text/csv;charset=utf-8;" });
    saveFile(blob, `${this.fileBase()}.csv`, "text/csv");
    this.flash(`${rows.length} puntos: ceros, máximos y medios`);
  }

  /**
   * Puntos clave para graficar en Excel: bien espaciados y en los instantes que importan.
   *  · inicio y final;
   *  · ceros de cada curva (instante exacto, interpolado);
   *  · máximos y mínimos de cada curva;
   *  · los dos lados de cada salto brusco (choques);
   *  · entre cada par de esos instantes, puntos medios a intervalos iguales (al menos uno; más si el
   *    tramo es largo), de modo que ningún hueco supere 1/24 de la duración total.
   * Los valores en esos instantes se interpolan de los datos registrados (≈ 30 muestras por segundo).
   */
  keyRows(keys) {
    const P = this.points;
    const n = P.length;
    if (n <= 3) return P.map((p) => this.rowAt(p, keys));
    const cols = keys.filter((k) => k !== "t");
    const T = P.map((p) => p.t);
    const val = (k, i) => {
      const v = P[i].v[k];
      return v === null || v === undefined || !isFinite(v) ? null : v;
    };
    const rng = {};
    for (const k of cols) {
      let lo = Infinity, hi = -Infinity;
      for (let i = 0; i < n; i++) { const v = val(k, i); if (v !== null) { if (v < lo) lo = v; if (v > hi) hi = v; } }
      rng[k] = hi > lo ? hi - lo : 1;
    }
    // Instantes clave con prioridad: cero exacto (3) > máximo/mínimo, salto, inicio/final (2) > punto medio (1).
    // Dos instantes más cercanos que media muestra son el mismo suceso (p. ej. a_t = 0 cuando v_t es máxima):
    // se conserva el de mayor prioridad.
    const eps = 0.6 * ((T[n - 1] - T[0]) / (n - 1));
    const marks = []; // { t, pr, row }
    const addT = (t, row = null, pr = row ? 3 : 2) => {
      const near = marks.find((m) => Math.abs(m.t - t) < eps);
      if (!near) { marks.push({ t, pr, row }); return; }
      if (pr > near.pr) { near.t = t; near.pr = pr; near.row = row; }
    };
    addT(T[0]);
    addT(T[n - 1]);
    const jumps = [];
    for (const k of this.series) {
      // Máximos y mínimos significativos (el mayor/menor en ±3 muestras y que sobresale > 0.3 % del rango)
      for (let i = 1; i < n - 1; i++) {
        const a = val(k, i - 1), b = val(k, i), c = val(k, i + 1);
        if (a === null || b === null || c === null) continue;
        const isMax = b > a && b >= c, isMin = b < a && b <= c;
        if (!isMax && !isMin) continue;
        let lo = Infinity, hi = -Infinity;
        for (let j = Math.max(0, i - 3); j <= Math.min(n - 1, i + 3); j++) { const v = val(k, j); if (v === null) continue; if (v < lo) lo = v; if (v > hi) hi = v; }
        if (isMax ? b >= hi && b - lo > 0.003 * rng[k] : b <= lo && hi - b > 0.003 * rng[k]) addT(T[i]);
      }
      for (let i = 1; i < n; i++) {
        const a = val(k, i - 1), b = val(k, i);
        if (a === null || b === null) { if (a === null && b !== null) addT(T[i]); else if (a !== null && b === null) addT(T[i - 1]); continue; }
        // Ceros: instante exacto del cruce
        if (a * b < 0) addT(T[i - 1] + (T[i] - T[i - 1]) * (a / (a - b)), this.interpRow(P[i - 1], P[i], a / (a - b), keys, k));
        else if (b === 0) addT(T[i]);
        // Saltos bruscos: ambos lados
        if (Math.abs(b - a) > 0.08 * rng[k]) { addT(T[i - 1]); addT(T[i]); jumps.push(T[i - 1]); }
      }
    }
    // Puntos medios a intervalos iguales entre instantes clave
    const base = marks.map((m) => m.t).sort((x, y) => x - y);
    const maxGap = (T[n - 1] - T[0]) / 24;
    for (let j = 0; j < base.length - 1; j++) {
      const t0 = base[j], t1 = base[j + 1];
      if (jumps.some((tj) => Math.abs(tj - t0) < 1e-9)) continue; // no rellenar dentro de un salto
      const parts = Math.max(2, Math.ceil((t1 - t0) / maxGap));
      if (t1 - t0 < 1e-6) continue;
      for (let q = 1; q < parts; q++) addT(t0 + ((t1 - t0) * q) / parts, null, 1);
    }
    // Valores en cada instante (interpolados de las muestras registradas)
    const rows = [];
    let i = 0;
    marks.sort((x, y) => x.t - y.t);
    for (const m of marks) {
      const t = m.t;
      const forced = m.row;
      if (forced) { rows.push(forced); continue; }
      while (i < n - 2 && T[i + 1] < t) i++;
      const f = Math.max(0, Math.min(1, (t - T[i]) / ((T[i + 1] - T[i]) || 1)));
      const r = this.interpRow(P[i], P[i + 1], f, keys, null);
      r.t = t;
      rows.push(r);
    }
    return rows;
  }

  rowAt(p, keys) {
    const r = {};
    for (const k of keys) r[k] = k === "t" ? p.t : p.v[k];
    return r;
  }

  /** Fila interpolada entre dos muestras (el cruce por cero de "zeroKey" queda exactamente en 0) */
  interpRow(p0, p1, f, keys, zeroKey) {
    const r = {};
    for (const k of keys) {
      const a = k === "t" ? p0.t : p0.v[k];
      const b = k === "t" ? p1.t : p1.v[k];
      r[k] = a === null || b === null || a === undefined || b === undefined ? null : a + (b - a) * f;
    }
    if (zeroKey) r[zeroKey] = 0;
    return r;
  }

  /** La gráfica como imagen PNG (con título y leyenda) */
  exportPNG() {
    if (this.points.length === 0) return this.flash("Sin datos");
    const W = 1200;
    const H = 700;
    const k = 2;
    const c = document.createElement("canvas");
    c.width = W * k;
    c.height = H * k;
    const ctx = c.getContext("2d");
    ctx.setTransform(k, 0, 0, k, 0, 0);
    this.paint(ctx, W, H, true);
    c.toBlob((blob) => {
      if (!blob) return this.flash("No se pudo exportar");
      saveFile(blob, `${this.fileBase()}.png`, "image/png");
      this.flash("Imagen exportada");
    }, "image/png");
  }

  fileBase() {
    const name = this.targetId === "system" ? "sistema" : this.targetId;
    return `grafica_${name}_${this.series.join("-")}_vs_${this.xKey}`.replace(/[^\w.-]+/g, "_");
  }

  /** Mensaje breve en la leyenda (sin ventanas emergentes) */
  flash(msg) {
    const el = document.getElementById("graph-flash");
    if (!el) return;
    el.textContent = msg;
    clearTimeout(this._flashT);
    this._flashT = setTimeout(() => (el.textContent = ""), 1800);
  }
}

function niceTicks(min, max, count) {
  const span = max - min;
  if (!(span > 0)) return [min];
  const raw = span / count;
  const mag = Math.pow(10, Math.floor(Math.log10(raw)));
  const norm = raw / mag;
  const step = (norm < 1.5 ? 1 : norm < 3 ? 2 : norm < 7 ? 5 : 10) * mag;
  const ticks = [];
  for (let v = Math.ceil(min / step) * step; v <= max + 1e-9; v += step) ticks.push(Math.abs(v) < step * 1e-6 ? 0 : v);
  return ticks;
}

function formatTick(v) {
  const a = Math.abs(v);
  if (a >= 1000 || (a > 0 && a < 0.01)) return v.toExponential(1);
  if (a >= 100) return v.toFixed(0);
  if (a >= 10) return v.toFixed(1);
  return v.toFixed(2);
}


/* ==========================================================================
   FILE: js/experiments.js
   ========================================================================== */
/**
 * ============================================================================
 * experiments.js — Experimentos guiados del Laboratorio de Física
 * Cada experimento construye su montaje, fija los parámetros globales y expone
 * una guía teórica con comparación en vivo entre la predicción y la medición.
 * ============================================================================
 */







const DEG = Math.PI / 180;

/* ---------- utilidades de formato y montaje ---------- */
function fmt(v, unit = "", dec = 2) {
  if (v === null || v === undefined || typeof v !== "number" || !isFinite(v)) return "—";
  return `${v.toFixed(dec)}${unit ? " " + unit : ""}`;
}

function prepare(engine, opts = {}) {
  engine.clear();
  engine.setPixelsPerMeter(100);
  engine.setGravity(opts.g !== undefined ? opts.g : 9.81, true);
  engine.setDamping(opts.c !== undefined ? opts.c : 0);
  engine.restitution = opts.e !== undefined ? opts.e : 0.6;
  engine.floorFriction = opts.mu !== undefined ? opts.mu : 0.2;
  engine.collisionsEnabled = opts.collisions !== undefined ? opts.collisions : true;
  const rf = engine.referenceFrame;
  if (rf) {
    const floorY = engine.sheet.height - engine.sheet.padding;
    rf.setOrigin(opts.originX !== undefined ? opts.originX : 120, opts.originY !== undefined ? opts.originY : floorY);
    rf.setPotentialZeroY(opts.datumY !== undefined ? opts.datumY : floorY);
  }
}

function photogatePeriod(gate) {
  return gate ? gate.period : null;
}

/** Resolución numérica de tanθ·(2L·senθ)² = k·q₁q₂/(m·g) por bisección */
function solveChargedPendulum(L, m, g, q1, q2) {
  const C = (K_COULOMB * q1 * 1e-6 * q2 * 1e-6) / (m * g);
  if (C <= 0) return 0;
  let lo = 1e-6;
  let hi = Math.PI / 2 - 1e-3;
  for (let i = 0; i < 80; i++) {
    const mid = 0.5 * (lo + hi);
    const f = Math.tan(mid) * Math.pow(2 * L * Math.sin(mid), 2) - C;
    if (f > 0) hi = mid;
    else lo = mid;
  }
  return 0.5 * (lo + hi);
}

/** Monitor invisible que registra mediciones con resolución de sub-paso */
class Monitor {
  constructor(onSubStep) {
    this.type = "monitor";
    this.hidden = true;
    this._fn = onSubStep;
    this.resetReadings();
  }
  resetReadings() {
    this.data = {};
  }
  onSubStep(engine, t) {
    this._fn(engine, t, this.data);
  }
}

/* ==========================================================================
   CATÁLOGO DE EXPERIMENTOS
   ========================================================================== */
const EXPERIMENTS = [
  /* ---------------------------- CINEMÁTICA ---------------------------- */
  {
    id: "caida_libre",
    category: "Cinemática",
    icon: "↓",
    title: "Caída libre",
    build(engine) {
      prepare(engine);
      const ball = new Body({ position: new Vector2D(520, 160), mass: 1.0, radius: 14, label: "m₁" });
      const heavy = new Body({ position: new Vector2D(860, 160), mass: 8.0, radius: 22, label: "m₂" });
      engine.addNode(ball);
      engine.addNode(heavy);
      const gate = engine.addInstrument(new Photogate({ position: new Vector2D(520, 560), angleDeg: 0, beamLength: 90 }));
      const gate2 = engine.addInstrument(new Photogate({ position: new Vector2D(860, 560), angleDeg: 0, beamLength: 100 }));
      engine.addInstrument(new Ruler({ p1: new Vector2D(400, 160), p2: new Vector2D(400, 560) }));
      return { ball, heavy, gate, gate2, h: 4.0 };
    },
    guide: {
      objetivo: "Comprobar que, sin rozamiento del aire, todos los cuerpos caen con la misma aceleración g, sin importar su masa.",
      teoria: "Un cuerpo soltado desde el reposo sólo siente su peso P = m·g. Por la 2ª ley de Newton a = P/m = g: la masa se cancela. La posición y la velocidad crecen con el tiempo de forma cuadrática y lineal respectivamente.",
      ecuaciones: ["y(t) = y₀ − ½·g·t²", "v(t) = g·t", "t_caída = √(2h/g)", "v = √(2·g·h)"],
      pasos: [
        "Pulsa reproducir (Espacio): ambas masas (1 kg y 8 kg) llegan a la fotopuerta a la vez.",
        "La fotopuerta mide el instante de paso y la rapidez v = d/Δt_bloqueo (diámetro / tiempo de bloqueo).",
        "Cambia g en Parámetros Físicos (p. ej. Luna 1.62 m/s²) y repite.",
        "Activa Visualizar → Trayectorias: las marcas (cada 0.1 s) se separan cada vez más, señal de un movimiento acelerado."
      ],
      live(engine, ctx) {
        const g = engine.gravityVal;
        const tTheo = g > 0 ? Math.sqrt(2 * ctx.h / g) : null;
        const vTheo = Math.sqrt(2 * g * ctx.h);
        const c1 = ctx.gate.crossings[0];
        const c2 = ctx.gate2.crossings[0];
        return [
          { label: "Tiempo hasta la fotopuerta (m = 1 kg)", theo: fmt(tTheo, "s", 3), meas: fmt(c1 ? c1.t : null, "s", 3) },
          { label: "Tiempo hasta la fotopuerta (m = 8 kg)", theo: fmt(tTheo, "s", 3), meas: fmt(c2 ? c2.t : null, "s", 3) },
          { label: "Rapidez al pasar (v = √2gh)", theo: fmt(vTheo, "m/s"), meas: fmt(c1 ? c1.v : null, "m/s") },
          { label: "Rapidez por bloqueo (d/Δt)", theo: fmt(vTheo, "m/s"), meas: fmt(ctx.gate.lastGateSpeed, "m/s") }
        ];
      }
    }
  },
  {
    id: "tiro_parabolico",
    category: "Cinemática",
    icon: "⤴",
    title: "Tiro parabólico",
    build(engine) {
      prepare(engine, { e: 0.4, mu: 0.4 });
      const launcher = engine.addInstrument(new Launcher({ position: new Vector2D(140, 836), angleDeg: 45, speed: 7.0, projMass: 1.0, projRadius: 12 }));
      launcher.fire(engine);
      const rf = engine.referenceFrame;
      const muzzle = launcher.getMuzzle();
      rf.setOrigin(muzzle.x, muzzle.y);
      return { launcher };
    },
    guide: {
      objetivo: "Analizar el movimiento de un proyectil como la composición de un MRU horizontal y un MRUA vertical.",
      teoria: "Tras el disparo sólo actúa el peso. En X no hay fuerza: v_x = v₀·cosθ constante. En Y la aceleración es −g. La trayectoria es una parábola (línea discontinua = predicción ideal). Desde el mismo nivel, ángulos complementarios (30° y 60°) dan el mismo alcance y 45° da el máximo.",
      ecuaciones: ["x(t) = v₀·cosθ·t", "y(t) = v₀·senθ·t − ½g·t²", "h_máx = v₀²·sen²θ / (2g)", "R (mismo nivel) = v₀²·sen(2θ) / g"],
      pasos: [
        "Pulsa reproducir para lanzar. Activa Visualizar → Vectores para ver que v_x no cambia y a = g siempre apunta hacia abajo.",
        "Doble clic en el lanzador: cambia θ y v₀ y pulsa Disparar (también puedes arrastrar la boca del cañón).",
        "Compara el alcance y el tiempo de vuelo medidos con los teóricos al volver a la altura de la boca (en la hoja finita, también hasta el suelo: el disparo sale 0.8 m por encima).",
        "Prueba 30° y 60° con la misma v₀."
      ],
      live(engine, ctx) {
        const L = ctx.launcher;
        const g = engine.gravityVal;
        const ppm = engine.pixelsPerMeter;
        const th = L.angleDeg * DEG;
        const vx = L.speed * Math.cos(th);
        const vy = L.speed * Math.sin(th);
        const muzzle = L.getMuzzle();
        const shot = L.lastShot;
        // Vuelta a la altura de la boca: T = 2·v₀·senθ/g, R = v₀²·sen(2θ)/g (válido con o sin suelo)
        const rows = [
          { label: "Altura máxima sobre la boca", theo: fmt(g > 0 ? vy * vy / (2 * g) : null, "m"), meas: fmt(shot ? shot.maxH : null, "m") },
          { label: "Tiempo de vuelo a nivel de la boca", theo: fmt(g > 0 ? (2 * vy) / g : null, "s"), meas: fmt(shot ? shot.levelTime : null, "s") },
          { label: "Alcance a nivel de la boca", theo: fmt(g > 0 ? L.speed * L.speed * Math.sin(2 * th) / g : null, "m"), meas: fmt(shot ? shot.levelRange : null, "m") }
        ];
        // Hasta el suelo: sólo en la hoja finita (la infinita no tiene suelo)
        if (engine.hasGround()) {
          const floorY = engine.sheet.height - engine.sheet.padding;
          const H = (floorY - L.projRadius - muzzle.y) / ppm;
          const tF = g > 0 ? (vy + Math.sqrt(vy * vy + 2 * g * H)) / g : null;
          rows.push(
            { label: "Tiempo de vuelo hasta el suelo", theo: fmt(tF, "s"), meas: fmt(shot ? shot.tFlight : null, "s") },
            { label: "Alcance hasta el suelo", theo: fmt(tF !== null ? vx * tF : null, "m"), meas: fmt(shot ? shot.range : null, "m") }
          );
        }
        return rows;
      }
    }
  },

  /* ---------------------------- DINÁMICA ---------------------------- */
  {
    id: "plano_inclinado",
    category: "Dinámica",
    icon: "◺",
    title: "Plano inclinado con rozamiento",
    build(engine) {
      prepare(engine);
      const rail = new Slider({ railCenter: new Vector2D(640, 470), railLength: 700, railAngle: 30 * DEG, mass: 2.0, railFriction: 0.2, restitution: 0.3 });
      rail.s = -rail.sMax + 4;
      rail.updatePositionFromS();
      engine.addNode(rail);
      // Aceleración media durante el deslizamiento: a = Δv / Δt entre dos instantes en movimiento
      const monitor = engine.addInstrument(new Monitor((eng, t, d) => {
        if (d.done) return;
        const ppm = eng.pixelsPerMeter;
        const sliding = Math.abs(rail.sVel) > 2 && Math.abs(rail.s) < rail.sMax - 2;
        if (sliding) {
          if (!d.first) d.first = { t, v: rail.sVel / ppm };
          d.last = { t, v: rail.sVel / ppm };
          if (d.last.t - d.first.t > 0.1) d.a = (d.last.v - d.first.v) / (d.last.t - d.first.t);
        } else if (d.first) {
          d.done = true; // primer descenso completo: se congela la medición
        }
      }));
      return { rail, monitor };
    },
    guide: {
      objetivo: "Relacionar la aceleración de un bloque en un plano inclinado con el ángulo θ y el coeficiente de rozamiento μ.",
      teoria: "El peso se descompone en una componente paralela al plano m·g·senθ (impulsa el bloque) y una perpendicular m·g·cosθ que equilibra la normal N. El rozamiento cinético vale f = μ·N y se opone al movimiento. Si tanθ ≤ μ, el rozamiento estático mantiene el bloque en reposo.",
      ecuaciones: ["N = m·g·cosθ", "f = μ·N", "a = g·(senθ − μ·cosθ)", "Reposo si tanθ ≤ μ"],
      pasos: [
        "Pulsa reproducir y compara la aceleración medida con la teórica.",
        "Doble clic en el riel: cambia la inclinación θ y la fricción μ.",
        "Busca el ángulo crítico en el que el bloque empieza a deslizar: θ_c = arctan μ.",
        "Observa en Telemetría cómo la energía disipada compensa la pérdida de energía mecánica."
      ],
      live(engine, ctx) {
        const r = ctx.rail;
        const g = engine.gravityVal;
        const th = r.railAngle;
        const mu = r.railFriction;
        const aTheo = Math.sin(th) - mu * Math.cos(th) > 0 ? g * (Math.sin(th) - mu * Math.cos(th)) : 0;
        const aMeas = ctx.monitor.data.a;
        return [
          { label: "Inclinación θ / μ", theo: `${fmt(th / DEG, "°", 1)} / ${mu.toFixed(2)}`, meas: "—" },
          { label: "Aceleración a lo largo del plano (Δv/Δt)", theo: fmt(aTheo, "m/s²"), meas: aMeas !== undefined ? fmt(aMeas, "m/s²") : (Math.abs(r.sVel) < 1 ? "en reposo" : "midiendo…") },
          { label: "Normal N = m·g·cosθ", theo: fmt(r.mass * g * Math.cos(th), "N"), meas: "—" },
          { label: "Ángulo crítico θ_c = arctan μ", theo: fmt(Math.atan(mu) / DEG, "°", 1), meas: "—" }
        ];
      }
    }
  },
  {
    id: "atwood",
    category: "Dinámica",
    icon: "⊙",
    title: "Máquina de Atwood",
    build(engine) {
      prepare(engine, { datumY: 880 });
      const cx = 700, cy = 200, r = 24;
      const pulley = new Pulley({ position: new Vector2D(cx, cy), isStatic: true, radius: r, mountAngle: -Math.PI / 2 });
      const m1 = new Body({ position: new Vector2D(cx - r, cy + 300), mass: 2.0, radius: 18, label: "m₁" });
      const m2 = new Body({ position: new Vector2D(cx + r, cy + 200), mass: 3.0, radius: 18, label: "m₂" });
      const rope = new PulleyRope(m1, pulley, m2);
      engine.addNode(pulley);
      engine.addNode(m1);
      engine.addNode(m2);
      engine.addConnector(rope);
      // Aceleración y tensión medias mientras ninguna masa ha tocado el suelo ni la polea
      const monitor = engine.addInstrument(new Monitor((eng, t, d) => {
        const ppm = eng.pixelsPerMeter;
        const floorY = eng.sheet.height - eng.sheet.padding;
        const free = m2.position.y + m2.radius < floorY - 1 && m1.position.y + m1.radius < floorY - 1 && m1.position.y > pulley.position.y + pulley.radius + m1.radius + 4 && m2.position.y > pulley.position.y + pulley.radius + m2.radius + 4;
        if (!free) { d.stopped = true; return; }
        if (d.stopped) return;
        if (!d.first) d.first = { t, v: m2.velocity.y / ppm };
        d.last = { t, v: m2.velocity.y / ppm };
        d.tSum = (d.tSum || 0) + rope.tension;
        d.n = (d.n || 0) + 1;
      }));
      return { m1, m2, rope, monitor };
    },
    guide: {
      objetivo: "Medir la aceleración y la tensión en dos masas unidas por una cuerda que pasa por una polea fija ideal.",
      teoria: "La cuerda es inextensible y la polea ideal (sin masa ni rozamiento): ambas masas tienen la misma aceleración en módulo y la tensión es igual a ambos lados. Aplicando Newton a cada masa y sumando se elimina T.",
      ecuaciones: ["m₂g − T = m₂a", "T − m₁g = m₁a", "a = (m₂ − m₁)·g / (m₁ + m₂)", "T = 2·m₁·m₂·g / (m₁ + m₂)"],
      pasos: [
        "Pulsa reproducir. La masa mayor desciende con aceleración constante.",
        "Doble clic en cada masa y cambia sus valores; con m₁ = m₂ el sistema queda en equilibrio.",
        "Activa Visualizar → Fuerzas (DCL) y selecciona una masa: verás P y T.",
        "Con el DCL activo, selecciona la otra masa: la tensión T es la misma a ambos lados de la polea."
      ],
      live(engine, ctx) {
        const g = engine.gravityVal;
        const { m1, m2, rope } = ctx;
        const M = m1.mass + m2.mass;
        const aTheo = (m2.mass - m1.mass) * g / M;
        const TTheo = 2 * m1.mass * m2.mass * g / M;
        const d = ctx.monitor.data;
        const aMeas = d.first && d.last && d.last.t - d.first.t > 0.05 ? (d.last.v - d.first.v) / (d.last.t - d.first.t) : null;
        return [
          { label: "Aceleración de m₂ (↓ +), Δv/Δt", theo: fmt(aTheo, "m/s²"), meas: aMeas !== null ? fmt(aMeas, "m/s²") : "—" },
          { label: "Tensión media de la cuerda", theo: fmt(TTheo, "N"), meas: d.n ? fmt(d.tSum / d.n, "N") : fmt(rope.tension, "N") }
        ];
      }
    }
  },
  {
    id: "polea_movil",
    category: "Dinámica",
    icon: "⊚",
    title: "Polea móvil (ventaja mecánica)",
    build(engine) {
      prepare(engine);
      const cx = 640, cy = 150, R = 30, R2 = 24;
      const ceiling = new Anchor({ position: new Vector2D(cx - R, cy), hatchAngle: -Math.PI / 2 });
      const pulley = new Pulley({ position: new Vector2D(cx, cy + 260), isStatic: false, mass: 0.5, radius: R });
      const load = new Body({ position: new Vector2D(cx, cy + 400), mass: 3.5, radius: 22, label: "carga" });
      const rod = new Rod(pulley, load, { length: 140 });
      // Polea fija de reenvío: la cuerda sube desde la polea móvil y baja hasta la masa de esfuerzo
      const fixed = new Pulley({ position: new Vector2D(cx + R + R2, cy), isStatic: true, radius: R2, mountAngle: -Math.PI / 2 });
      const effort = new Body({ position: new Vector2D(cx + R + 2 * R2, cy + 330), mass: 1.5, radius: 16, label: "esfuerzo" });
      const rope = new Rope([ceiling, pulley, fixed, effort]);
      engine.addNode(ceiling);
      engine.addNode(fixed);
      engine.addNode(pulley);
      engine.addNode(load);
      engine.addNode(effort);
      engine.addConnector(rod);
      engine.addConnector(rope);
      // Mediciones mientras el esfuerzo no ha llegado a la polea fija (movimiento libre)
      const monitor = engine.addInstrument(new Monitor((eng, t, d) => {
        if (d.stopped) return;
        if (effort.position.y < fixed.position.y + fixed.radius + effort.radius + 8 || load.position.y + load.radius > eng.sheet.height - eng.sheet.padding - 2) { d.stopped = true; return; }
        const ppm = eng.pixelsPerMeter;
        if (!d.first) d.first = { t, vp: pulley.velocity.y / ppm, ve: effort.velocity.y / ppm };
        d.last = { t, vp: pulley.velocity.y / ppm, ve: effort.velocity.y / ppm };
        d.tSum = (d.tSum || 0) + rope.tension;
        d.n = (d.n || 0) + 1;
      }));
      return { pulley, load, effort, rope, monitor };
    },
    guide: {
      objetivo: "Comprobar que una polea móvil reparte la carga entre dos tramos de cuerda (ventaja mecánica 2:1).",
      teoria: "La carga M (polea + objeto) cuelga de dos tramos de la misma cuerda, cada uno con tensión T: 2T = M·g en equilibrio. Por la ligadura de la cuerda, si la carga baja una distancia d, el extremo libre sube 2d, por lo que a_esfuerzo = −2·a_carga. La energía se conserva: lo que se gana en fuerza se pierde en recorrido.",
      ecuaciones: ["Equilibrio: m_esfuerzo = M/2", "a_carga = (M − 2m)·g / (M + 4m)", "T = m·(g + 2·a_carga)", "a_esfuerzo = −2·a_carga"],
      pasos: [
        "Pulsa reproducir: con m = 1.5 kg y M = 4.0 kg la carga baja y el esfuerzo sube.",
        "Ajusta la masa del esfuerzo a 2.0 kg (M/2): el sistema queda en equilibrio.",
        "Compara las aceleraciones: el esfuerzo se mueve el doble que la carga."
      ],
      live(engine, ctx) {
        const g = engine.gravityVal;
        const ppm = engine.pixelsPerMeter;
        const M = ctx.pulley.mass + ctx.load.mass;
        const m = ctx.effort.mass;
        const aP = (M - 2 * m) * g / (M + 4 * m);
        const d = ctx.monitor.data;
        const dt = d.first && d.last ? d.last.t - d.first.t : 0;
        const ok = dt > 0.05;
        void ppm;
        return [
          { label: "Masa de equilibrio M/2", theo: fmt(M / 2, "kg"), meas: fmt(m, "kg"), info: true },
          { label: "Aceleración de la carga (↓ +), Δv/Δt", theo: fmt(aP, "m/s²"), meas: ok ? fmt((d.last.vp - d.first.vp) / dt, "m/s²") : "—" },
          { label: "Aceleración del esfuerzo (↓ +), Δv/Δt", theo: fmt(-2 * aP, "m/s²"), meas: ok ? fmt((d.last.ve - d.first.ve) / dt, "m/s²") : "—" },
          { label: "Tensión media de la cuerda", theo: fmt(m * (g + 2 * aP), "N"), meas: d.n ? fmt(d.tSum / d.n, "N") : "—" }
        ];
      }
    }
  },

  /* ---------------------------- OSCILACIONES ---------------------------- */
  {
    id: "pendulo_simple",
    category: "Oscilaciones",
    icon: "◡",
    title: "Péndulo simple",
    build(engine) {
      const px = 700, py = 150, L = 250, th0 = 20 * DEG;
      prepare(engine, { originX: px, originY: py + L, datumY: py + L });
      const anchor = new Anchor({ position: new Vector2D(px, py) });
      const bob = new Body({ position: new Vector2D(px + L * Math.sin(th0), py + L * Math.cos(th0)), mass: 2.0, radius: 16 });
      const rope = new Rope(anchor, bob, { length: L });
      engine.addNode(anchor);
      engine.addNode(bob);
      engine.addConnector(rope);
      const gate = engine.addInstrument(new Photogate({ position: new Vector2D(px, py + L), angleDeg: 90, beamLength: 70 }));
      // Tensión de la cuerda registrada al pasar por el punto más bajo
      const monitor = engine.addInstrument(new Monitor((eng, t, d) => {
        const dx = bob.position.x - anchor.position.x;
        if (d.lastDx !== undefined && Math.sign(dx) !== Math.sign(d.lastDx) && rope.isTaut) d.tBottom = rope.tension;
        d.lastDx = dx;
      }));
      return { anchor, bob, rope, gate, th0, monitor };
    },
    guide: {
      objetivo: "Medir el periodo de un péndulo y verificar que depende de la longitud y de g, pero no de la masa.",
      teoria: "Para oscilaciones pequeñas la fuerza restauradora −m·g·senθ ≈ −m·g·θ es proporcional al desplazamiento: el movimiento es armónico simple. Para amplitudes mayores el periodo crece ligeramente. La energía mecánica se conserva: E_p máxima en los extremos y E_k máxima en el punto más bajo.",
      ecuaciones: ["T₀ = 2π·√(L/g)", "T ≈ T₀·(1 + θ₀²/16 + 11θ₀⁴/3072)", "v_máx = √(2gL(1 − cosθ₀))", "T_cuerda(abajo) = m·g·(3 − 2cosθ₀)"],
      pasos: [
        "Pulsa reproducir. La fotopuerta mide el tiempo entre pasos; el periodo es cada 2 pasos.",
        "Cambia la masa (doble clic en la masa): el periodo no cambia.",
        "Cambia la longitud de la cuerda: T crece como √L.",
        "Arrastra la masa a 60° y compara T con la fórmula de amplitud grande."
      ],
      live(engine, ctx) {
        const g = engine.gravityVal;
        const ppm = engine.pixelsPerMeter;
        const L = ctx.rope.length / ppm;
        const dx = ctx.bob.position.x - ctx.anchor.position.x;
        const dy = ctx.bob.position.y - ctx.anchor.position.y;
        const T0 = g > 0 ? 2 * Math.PI * Math.sqrt(L / g) : null;
        const th = ctx.th0;
        const Tc = T0 !== null ? T0 * (1 + th * th / 16 + 11 * Math.pow(th, 4) / 3072) : null;
        void dx; void dy;
        return [
          { label: "Longitud L / amplitud θ₀", theo: `${fmt(L, "m")} / ${fmt(th / DEG, "°", 0)}`, meas: "—" },
          { label: "Periodo (aprox. pequeñas oscilaciones)", theo: fmt(T0, "s", 3), meas: fmt(photogatePeriod(ctx.gate), "s", 3), info: true },
          { label: "Periodo (corrección de amplitud)", theo: fmt(Tc, "s", 3), meas: fmt(photogatePeriod(ctx.gate), "s", 3) },
          { label: "Rapidez en el punto más bajo", theo: fmt(Math.sqrt(2 * g * L * (1 - Math.cos(th))), "m/s"), meas: fmt(ctx.gate.lastCenterSpeed, "m/s") },
          { label: "Tensión en el punto más bajo", theo: fmt(ctx.bob.mass * g * (3 - 2 * Math.cos(th)), "N"), meas: fmt(ctx.monitor.data.tBottom, "N") }
        ];
      }
    }
  },
  {
    id: "masa_resorte",
    category: "Oscilaciones",
    icon: "∼",
    title: "Oscilador masa-resorte (MAS)",
    build(engine) {
      const ax = 700, ay = 140, L0 = 150, k = 40, m = 2.0;
      const eq = ay + L0 + (m * 9.81 / k) * 100;
      prepare(engine, { originX: ax, originY: eq, datumY: eq });
      const anchor = new Anchor({ position: new Vector2D(ax, ay) });
      const mass = new Body({ position: new Vector2D(ax, eq + 60), mass: m, radius: 18 });
      const spring = new Spring(anchor, mass, { stiffness: k, restLength: L0 });
      engine.addNode(anchor);
      engine.addNode(mass);
      engine.addConnector(spring);
      const gate = engine.addInstrument(new Photogate({ position: new Vector2D(ax, eq), angleDeg: 0, beamLength: 80 }));
      return { anchor, mass, spring, gate };
    },
    guide: {
      objetivo: "Estudiar el movimiento armónico simple y verificar que el periodo depende sólo de m y k.",
      teoria: "Ley de Hooke: F = −k·Δx. En vertical, el peso sólo desplaza la posición de equilibrio (Δ = m·g/k); alrededor de ella la fuerza neta es −k·y y el movimiento es armónico con ω = √(k/m). La energía se intercambia entre cinética, elástica y gravitatoria.",
      ecuaciones: ["F = −k·Δx", "Δ_eq = m·g / k", "ω = √(k/m),  T = 2π·√(m/k)", "y(t) = A·cos(ωt)"],
      pasos: [
        "Pulsa reproducir. La fotopuerta está en la posición de equilibrio (origen Y = 0).",
        "Doble clic en el resorte: cambia k. Doble clic en la masa: cambia m.",
        "Activa Visualizar → Vectores: v es máxima al pasar por el equilibrio y a es máxima en los extremos (a = −ω²·y).",
        "Cambia g: el periodo no cambia, sólo la posición de equilibrio."
      ],
      live(engine, ctx) {
        const k = ctx.spring.stiffness;
        const m = ctx.mass.mass;
        const g = engine.gravityVal;
        return [
          { label: "Elongación de equilibrio m·g/k", theo: fmt(m * g / k, "m"), meas: "—" },
          { label: "Frecuencia angular ω", theo: fmt(Math.sqrt(k / m), "rad/s"), meas: "—" },
          { label: "Periodo T = 2π√(m/k)", theo: fmt(2 * Math.PI * Math.sqrt(m / k), "s", 3), meas: fmt(photogatePeriod(ctx.gate), "s", 3) },
          { label: "Fuerza del resorte ahora", theo: "—", meas: fmt(Math.abs(ctx.spring.currentForce || 0), "N") }
        ];
      }
    }
  },
  {
    id: "amortiguado",
    category: "Oscilaciones",
    icon: "⫴",
    title: "Oscilador amortiguado",
    build(engine) {
      const ax = 700, ay = 140, L0 = 150, k = 40, m = 2.0;
      const eq = ay + L0 + (m * 9.81 / k) * 100;
      prepare(engine, { originX: ax, originY: eq, datumY: eq });
      const anchor = new Anchor({ position: new Vector2D(ax, ay) });
      const mass = new Body({ position: new Vector2D(ax, eq + 80), mass: m, radius: 18 });
      const spring = new Spring(anchor, mass, { stiffness: k, restLength: L0 });
      const damper = new Damper(anchor, mass, { coefficient: 2.0 });
      engine.addNode(anchor);
      engine.addNode(mass);
      engine.addConnector(spring);
      engine.addConnector(damper);
      const gate = engine.addInstrument(new Photogate({ position: new Vector2D(ax, eq), angleDeg: 0, beamLength: 80 }));
      return { anchor, mass, spring, damper, gate };
    },
    guide: {
      objetivo: "Observar cómo un amortiguador viscoso (F = −c·v) reduce la amplitud y distinguir los regímenes de amortiguamiento.",
      teoria: "La ecuación m·ÿ + c·ẏ + k·y = 0 tiene solución y = A·e^(−γt)·cos(ω_d t) con γ = c/2m. Si γ < ω₀ (subamortiguado) oscila con un periodo algo mayor; si γ = ω₀ (crítico) vuelve al equilibrio lo más rápido posible sin oscilar; si γ > ω₀ (sobreamortiguado) regresa lentamente.",
      ecuaciones: ["γ = c / (2m),  ω₀ = √(k/m)", "ω_d = √(ω₀² − γ²)", "c_crítico = 2·√(k·m)", "Amplitud ∝ e^(−γt)"],
      pasos: [
        "Pulsa reproducir y observa cómo decae la amplitud de oscilación en cada vaivén.",
        "Doble clic en el amortiguador: prueba c = c_crítico y c = 3·c_crítico.",
        "En Telemetría, la energía disipada crece mientras la mecánica disminuye: su suma se conserva."
      ],
      live(engine, ctx) {
        const k = ctx.spring.stiffness;
        const m = ctx.mass.mass;
        const c = ctx.damper.coefficient;
        const w0 = Math.sqrt(k / m);
        const gam = c / (2 * m);
        const cc = 2 * Math.sqrt(k * m);
        const regime = gam < w0 - 1e-6 ? "Subamortiguado" : (Math.abs(gam - w0) < 1e-6 ? "Crítico" : "Sobreamortiguado");
        const wd = gam < w0 ? Math.sqrt(w0 * w0 - gam * gam) : null;
        return [
          { label: "Régimen (γ vs ω₀)", theo: `${regime} (${gam.toFixed(2)} vs ${w0.toFixed(2)})`, meas: "—" },
          { label: "Coeficiente crítico c_c", theo: fmt(cc, "N·s/m"), meas: fmt(c, "N·s/m"), info: true },
          { label: "Periodo amortiguado T_d = 2π/ω_d", theo: fmt(wd ? 2 * Math.PI / wd : null, "s", 3), meas: fmt(photogatePeriod(ctx.gate), "s", 3) },
          { label: "Energía disipada acumulada", theo: "—", meas: fmt(engine.dissipatedEnergy, "J") }
        ];
      }
    }
  },
  {
    id: "pendulo_doble",
    category: "Oscilaciones",
    icon: "∞",
    title: "Péndulo doble (caos)",
    build(engine) {
      const px = 700, py = 260;
      prepare(engine, { originX: px, originY: py, datumY: py + 320 });
      const anchor = new Anchor({ position: new Vector2D(px, py) });
      const a1 = 120 * DEG, a2 = 150 * DEG, L1 = 150, L2 = 150;
      const b1 = new Body({ position: new Vector2D(px + L1 * Math.sin(a1), py + L1 * Math.cos(a1)), mass: 2.0, radius: 15 });
      const b2 = new Body({ position: new Vector2D(b1.position.x + L2 * Math.sin(a2), b1.position.y + L2 * Math.cos(a2)), mass: 2.0, radius: 15, showTrail: true });
      engine.addNode(anchor);
      engine.addNode(b1);
      engine.addNode(b2);
      engine.addConnector(new Rod(anchor, b1, { length: L1 }));
      engine.addConnector(new Rod(b1, b2, { length: L2 }));
      return { b1, b2 };
    },
    guide: {
      objetivo: "Observar un sistema determinista cuyo movimiento es caótico: pequeñas diferencias iniciales producen trayectorias muy distintas.",
      teoria: "El péndulo doble tiene dos grados de libertad acoplados no linealmente. Aunque sus ecuaciones son exactas y la energía se conserva, a ángulos grandes su evolución es extremadamente sensible a las condiciones iniciales (caos determinista). A ángulos pequeños, en cambio, oscila en combinaciones de dos modos normales.",
      ecuaciones: ["E = E_k + E_p = constante", "Sin fricción: E_mecánica se conserva", "Sensibilidad: δ(t) ~ δ₀·e^(λt)"],
      pasos: [
        "Pulsa reproducir y observa la trayectoria de la segunda masa (rastro).",
        "Reinicia (↺), mueve la masa inferior apenas 1–2 px y vuelve a ejecutar: compara.",
        "Verifica en Telemetría que la energía mecánica total permanece constante."
      ],
      live(engine) {
        const tel = engine.calculateTelemetry();
        return [
          { label: "Energía mecánica total", theo: "constante", meas: fmt(tel.totalEnergy, "J") },
          { label: "Energía cinética", theo: "—", meas: fmt(tel.kineticEnergy, "J") }
        ];
      }
    }
  },

  {
    id: "lissajous",
    category: "Oscilaciones",
    icon: "∾",
    title: "Figuras de Lissajous (oscilador 2D)",
    build(engine) {
      // x(t) = A·sen(ω_x t + δ), y(t) = B·sen(ω_y t)
      const cx = 700, cy = 440, m = 1.0, A = 1.2, B = 1.2, wx = 2, wy = 3, delta = Math.PI / 4;
      prepare(engine, { g: 0, c: 0, e: 1.0, mu: 0, collisions: false, originX: cx, originY: cy, datumY: cy });
      const center = new Anchor({ position: new Vector2D(cx, cy) });
      // t = 0: x = A·sen δ, v_x = A·ω_x·cos δ; y = 0, v_y = B·ω_y
      const vx0 = A * wx * Math.cos(delta), vy0 = B * wy;
      const ball = new Body({
        position: new Vector2D(cx + A * Math.sin(delta) * 100, cy),
        mass: m, radius: 14, label: "m", showTrail: true,
        v0Speed: Math.hypot(vx0, vy0), v0Angle: Math.atan2(vy0, vx0) * 180 / Math.PI
      });
      const spring = new Spring2D(center, ball, { kx: m * wx * wx, ky: m * wy * wy, frame: 160, fnX: "sin", fnY: "sin" });
      spring.ampX = A; spring.ampY = B; spring.phase = delta;
      engine.addNode(center);
      engine.addNode(ball);
      engine.addConnector(spring);
      engine.applyInitialVelocities();
      // Periodos (pasos por el equilibrio en sentido positivo, interpolados), amplitudes y desfase medidos
      const monitor = engine.addInstrument(new Monitor((eng, t, d) => {
        const ppm = eng.pixelsPerMeter;
        const x = (ball.position.x - center.position.x) / ppm;
        const y = -(ball.position.y - center.position.y) / ppm;
        d.ax = Math.max(d.ax || 0, Math.abs(x));
        d.ay = Math.max(d.ay || 0, Math.abs(y));
        const cross = (key, v) => {
          const prev = d[key + "Prev"];
          const tp = d.tPrev;
          if (prev !== undefined && prev < 0 && v >= 0 && t > tp) {
            const tc = tp + (t - tp) * (-prev / (v - prev));
            const list = d[key] || (d[key] = []);
            list.push(tc);
            if (list.length > 6) list.shift();
            if (d[key + "First"] === undefined) d[key + "First"] = tc;
          }
          d[key + "Prev"] = v;
        };
        cross("tx", x);
        cross("ty", y);
        d.tPrev = t;
      }));
      return { center, ball, spring, monitor };
    },
    guide: {
      objetivo: "Generar figuras de Lissajous x(t) = A·f(ω_x t + δ), y(t) = B·g(ω_y t) eligiendo seno o coseno en cada eje y controlando las frecuencias ω_x y ω_y, el desfase δ y las amplitudes A y B.",
      teoria: "La masa está unida a dos pares de resortes perpendiculares cuyos extremos se deslizan sobre las guías del marco: los horizontales sólo empujan en x y los verticales sólo en y, así que cada eje es un oscilador armónico independiente con ω = √(k/m). Su movimiento sólo puede ser una función armónica: seno o coseno, que son el mismo movimiento desfasado un cuarto de vuelta (cos u = sen(u + π/2)); por eso elegir coseno en x equivale a sumar π/2 al desfase. Frecuencias: la relación ω_x/ω_y determina la forma y el número de lóbulos; si es racional (p/q) la figura se cierra y se repite, y si es irracional nunca se cierra y va llenando el rectángulo. La figura toca p veces cada borde lateral y q veces el superior y el inferior (ω_x : ω_y = p : q). Desfase δ (entre 0 y 2π): controla la orientación y el aparente giro de la curva; con 1:1 y seno en ambos ejes, δ = 0 da una recta, δ = π/2 una elipse con los ejes alineados (circunferencia si A = B) y valores intermedios elipses inclinadas. Con algunos desfases la curva se recorre de ida y vuelta y queda abierta (por ejemplo 2:3 con δ = π/2). Amplitudes: A y B fijan el ancho y el alto; basta su proporción B/A para cambiar la forma. La energía ½k_x·x² + ½k_y·y² + ½m·v² se conserva.",
      ecuaciones: ["x(t) = A·f(ω_x t + δ),  f ∈ {sen, cos}", "y(t) = B·g(ω_y t),  g ∈ {sen, cos}", "cos u = sen(u + π/2)", "ω_x/ω_y = p/q racional ⇒ figura cerrada", "ω = √(k/m)  ⇒  k = m·ω²"],
      pasos: [
        "Pulsa reproducir: con seno en ambos ejes, ω_x : ω_y = 2 : 3 y δ = π/4 se dibuja una figura cerrada que toca 2 veces cada lado y 3 veces arriba y abajo.",
        "Doble clic en el marco: elige seno o coseno en cada eje y mueve ω_x, ω_y, δ, A o B; la vista previa y la figura cambian al instante.",
        "Con 1:1 gira el dial de δ de 0 a 2π: recta, elipses inclinadas, circunferencia (A = B, δ = π/2) y de nuevo recta.",
        "Cambia seno por coseno en x: es la misma figura que con δ aumentado en π/2.",
        "Mueve ω_y un poco fuera de la relación exacta: la figura gira lentamente y no se cierra.",
        "Abre la gráfica con X = posición x e Y = posición y para obtener la figura como datos."
      ],
      live(engine, ctx) {
        const m = ctx.ball.mass, sp = ctx.spring, d = ctx.monitor.data;
        const wx = Math.sqrt(sp.kx / m), wy = Math.sqrt(sp.ky / m);
        const wait = "midiendo…";
        const per = (list) => (list && list.length >= 2 ? (list[list.length - 1] - list[0]) / (list.length - 1) : null);
        const TxM = per(d.tx), TyM = per(d.ty);
        const wxM = TxM ? 2 * Math.PI / TxM : null, wyM = TyM ? 2 * Math.PI / TyM : null;
        const TAU = 2 * Math.PI;
        const wrap = (v) => ((v % TAU) + TAU) % TAU;
        const dTheo = wrap(sp.phase || 0);
        let dMeas = null;
        if (wxM !== null && wyM !== null && d.txFirst !== undefined && d.tyFirst !== undefined) {
          // Fase de cada eje en forma seno (paso ascendente por cero): φ = −ω·t₀; δ = (φ_x − φ_fx) − (φ_y − φ_fy)
          const offX = LISSAJOUS_FNS[sp.fnX].shift, offY = LISSAJOUS_FNS[sp.fnY].shift;
          dMeas = wrap((-wxM * d.txFirst - offX) - (-wyM * d.tyFirst - offY));
          if (Math.abs(dMeas - dTheo) > Math.PI) dMeas += dMeas < dTheo ? TAU : -TAU; // 2π ≡ 0
        }
        const tel = engine.calculateTelemetry();
        return [
          { label: "Frecuencia ω_x", theo: fmt(wx, "rad/s", 3), meas: wxM !== null ? fmt(wxM, "rad/s", 3) : wait },
          { label: "Frecuencia ω_y", theo: fmt(wy, "rad/s", 3), meas: wyM !== null ? fmt(wyM, "rad/s", 3) : wait },
          { label: "Relación ω_x / ω_y", theo: fmt(wx / wy, "", 3), meas: wxM !== null && wyM !== null ? fmt(wxM / wyM, "", 3) : wait },
          { label: "Desfase δ (× π rad)", theo: fmt(dTheo / Math.PI, "π", 3), meas: dMeas !== null ? fmt(dMeas / Math.PI, "π", 3) : wait },
          { label: "Amplitud A (ancho)", theo: fmt(sp.ampX, "m", 3), meas: TxM !== null ? fmt(d.ax, "m", 3) : wait },
          { label: "Amplitud B (alto)", theo: fmt(sp.ampY, "m", 3), meas: TyM !== null ? fmt(d.ay, "m", 3) : wait },
          { label: "Energía mecánica (se conserva)", theo: "constante", meas: fmt(tel.totalEnergy, "J", 3) }
        ];
      }
    }
  },

  /* ---------------------------- CONSERVACIÓN ---------------------------- */
  {
    id: "choques",
    category: "Conservación",
    icon: "⇄",
    title: "Choques en mesa de aire",
    build(engine) {
      prepare(engine, { g: 0, e: 1.0, mu: 0, originX: 700, originY: 450, datumY: 450 });
      const A = new Body({ position: new Vector2D(320, 450), mass: 2.0, radius: 24, v0Speed: 3.0, v0Angle: 0, label: "A", showTrail: true });
      const B = new Body({ position: new Vector2D(820, 450), mass: 4.0, radius: 30, label: "B", showTrail: true });
      engine.addNode(A);
      engine.addNode(B);
      engine.applyInitialVelocities();
      // Captura las velocidades justo después del primer choque (antes de tocar las paredes)
      const monitor = engine.addInstrument(new Monitor((eng, t, d) => {
        if (d.after) return;
        const dist = A.position.dist(B.position);
        if (!d.contact && dist <= A.radius + B.radius + 0.5) d.contact = true;
        if (d.contact && dist > A.radius + B.radius + 2) {
          const ppm = eng.pixelsPerMeter;
          const tel = eng.calculateTelemetry();
          d.after = { vA: A.velocity.x / ppm, vB: B.velocity.x / ppm, vAy: -A.velocity.y / ppm, vBy: -B.velocity.y / ppm, px: tel.momentumX, py: tel.momentumY, loss: eng.dissipatedEnergy };
        }
      }));
      return { A, B, monitor };
    },
    guide: {
      objetivo: "Verificar la conservación del momento lineal en choques y cómo el coeficiente de restitución e determina la energía cinética perdida.",
      teoria: "Mesa de aire vista desde arriba (g = 0, sin rozamiento). Durante el choque sólo actúan fuerzas internas: el momento total p = m_A·v_A + m_B·v_B se conserva. e = 1 es elástico (conserva E_k); e = 0 es perfectamente inelástico (los cuerpos quedan unidos en velocidad).",
      ecuaciones: ["p = m_A·v_A + m_B·v_B = cte", "e = −(v'_B − v'_A)/(v_B − v_A)", "v'_A = [(m_A − e·m_B)·v_A] / (m_A + m_B)", "v'_B = [(1 + e)·m_A·v_A] / (m_A + m_B)"],
      pasos: [
        "Pulsa reproducir y observa el choque. El momento |p| en Telemetría no cambia.",
        "Cambia e (Parámetros Físicos) a 0.5 y a 0: compara la energía disipada.",
        "Iguala las masas con e = 1: A se detiene y B sale con su velocidad.",
        "Doble clic en A: cambia el ángulo de v₀ para un choque oblicuo."
      ],
      live(engine, ctx) {
        const { A, B } = ctx;
        const ppm = engine.pixelsPerMeter;
        const e = engine.restitution;
        const vA = A.v0Speed * Math.cos(A.v0Angle * DEG);
        const vAf = ((A.mass - e * B.mass) * vA) / (A.mass + B.mass);
        const vBf = ((1 + e) * A.mass * vA) / (A.mass + B.mass);
        const keLoss = 0.5 * (A.mass * B.mass / (A.mass + B.mass)) * (1 - e * e) * vA * vA;
        const after = ctx.monitor.data.after;
        const head = Math.abs(Math.sin(A.v0Angle * DEG)) < 1e-6;
        return [
          { label: "Momento total p_x (antes → después)", theo: fmt(A.mass * vA, "kg·m/s"), meas: after ? fmt(after.px, "kg·m/s") : "esperando choque" },
          { label: "v_A después del choque (frontal)", theo: head ? fmt(vAf, "m/s") : "choque oblicuo", meas: after ? fmt(after.vA, "m/s") : "—" },
          { label: "v_B después del choque (frontal)", theo: head ? fmt(vBf, "m/s") : "choque oblicuo", meas: after ? fmt(after.vB, "m/s") : "—" },
          { label: "E_k perdida en el choque", theo: head ? fmt(keLoss, "J") : "—", meas: after ? fmt(after.loss, "J") : "—" }
        ];
      }
    }
  },
  {
    id: "cuna_newton",
    category: "Conservación",
    icon: "○",
    title: "Péndulo de Newton",
    build(engine) {
      const n = 5, r = 18, gap = 1, L = 260, top = 180, x0 = 700 - (n - 1) * (r + gap / 2);
      prepare(engine, { e: 1.0, originX: 700, originY: top + L, datumY: top + L });
      const balls = [];
      for (let i = 0; i < n; i++) {
        const ax = x0 + i * (2 * r + gap);
        const anchor = new Anchor({ position: new Vector2D(ax, top), hatchWidth: 30 });
        let pos = new Vector2D(ax, top + L);
        if (i === 0) {
          const th = -40 * DEG;
          pos = new Vector2D(ax + L * Math.sin(th), top + L * Math.cos(th));
        }
        const b = new Body({ position: pos, mass: 1.0, radius: r });
        engine.addNode(anchor);
        engine.addNode(b);
        engine.addConnector(new Rope(anchor, b, { length: L }));
        balls.push(b);
      }
      return { balls };
    },
    guide: {
      objetivo: "Ver la conservación simultánea del momento lineal y de la energía cinética en choques elásticos.",
      teoria: "Con choques elásticos (e = 1) entre masas iguales, la única solución que conserva a la vez p y E_k es que la bola que golpea se detenga y la siguiente salga con su misma velocidad. El impulso se transmite a lo largo de la fila y sale la última bola.",
      ecuaciones: ["Σ m·v antes = Σ m·v después", "Σ ½m·v² antes = Σ ½m·v² después", "Masas iguales, e = 1 ⇒ intercambio de velocidades"],
      pasos: [
        "Pulsa reproducir. Sale una sola bola por el otro extremo.",
        "Reinicia y arrastra dos bolas a la vez (pausa, mueve la 2ª): salen dos.",
        "Baja e a 0.8: observa cómo el movimiento se reparte y se disipa energía."
      ],
      live(engine) {
        const tel = engine.calculateTelemetry();
        return [
          { label: "Energía mecánica total", theo: "constante si e = 1", meas: fmt(tel.totalEnergy, "J") },
          { label: "Energía disipada (tirón de las cuerdas)", theo: "≈ 0 J", meas: fmt(engine.dissipatedEnergy, "J"), info: true },
          { label: "Coeficiente de restitución e", theo: "1.00", meas: engine.restitution.toFixed(2) }
        ];
      }
    }
  },

  /* ---------------------------- GRAVITACIÓN ---------------------------- */
  {
    id: "orbita",
    category: "Gravitación",
    icon: "◎",
    title: "Órbitas y leyes de Kepler",
    build(engine) {
      prepare(engine, { g: 0, e: 0.3, originX: 700, originY: 450, datumY: 450 });
      const star = new Attractor({ position: new Vector2D(700, 450), massKg: 1.0e12, radius: 26 });
      const r0 = 2.0;
      const vc = Math.sqrt(star.mu / r0);
      const planet = new Body({ position: new Vector2D(700, 450 - r0 * 100), mass: 1.0, radius: 10, v0Speed: Number(vc.toFixed(2)), v0Angle: 0, label: "planeta", showTrail: true });
      engine.addNode(star);
      engine.addNode(planet);
      engine.applyInitialVelocities();
      return { star, planet, r0 };
    },
    guide: {
      objetivo: "Comprobar la ley de gravitación universal y la 3ª ley de Kepler (T² ∝ a³) con órbitas circulares y elípticas.",
      teoria: "La fuerza gravitatoria F = G·M·m/r² es central: conserva el momento angular (2ª ley de Kepler, áreas iguales en tiempos iguales). Con v = √(GM/r) la órbita es circular; con más velocidad se vuelve elíptica y, si v ≥ √(2GM/r), el cuerpo escapa. El periodo depende sólo del semieje mayor a.",
      ecuaciones: ["F = G·M·m / r²", "v_circular = √(G·M / r)", "v_escape = √(2·G·M / r)", "T = 2π·√(a³ / (G·M))", "E = ½mv² − G·M·m/r = −G·M·m/(2a)"],
      pasos: [
        "Pulsa reproducir: órbita circular. Compara el periodo medido con el de Kepler.",
        "Doble clic en el planeta: sube v₀ a 7 m/s para una elipse (a crece, T crece).",
        "Con v₀ ≥ v_escape el planeta no regresa (E ≥ 0).",
        "Activa Visualizar → Vectores: la aceleración siempre apunta al astro."
      ],
      live(engine, ctx) {
        const ppm = engine.pixelsPerMeter;
        const mu = ctx.star.mu;
        const p = ctx.planet;
        const r = p.position.dist(ctx.star.position) / ppm;
        const v = p.velocity.mag() / ppm;
        const eps = 0.5 * v * v - mu / r;
        const a = eps < 0 ? -mu / (2 * eps) : null;
        const Tk = a ? 2 * Math.PI * Math.sqrt(a * a * a / mu) : null;
        const Tm = ctx.star.periods.length ? ctx.star.periods[ctx.star.periods.length - 1] : null;
        const aMeas = isFinite(ctx.star.rMin) && ctx.star.periods.length ? (ctx.star.rMin + ctx.star.rMax) / 2 / ppm : null;
        return [
          { label: "v circular / v escape en r actual", theo: `${fmt(Math.sqrt(mu / r), "")} / ${fmt(Math.sqrt(2 * mu / r), "m/s")}`, meas: fmt(v, "m/s"), info: true },
          { label: "Semieje mayor a", theo: fmt(a, "m"), meas: fmt(aMeas, "m") },
          { label: "Periodo orbital T (Kepler)", theo: eps < 0 ? fmt(Tk, "s", 3) : "No ligada (escapa)", meas: fmt(Tm, "s", 3) },
          { label: "Energía específica E/m", theo: eps < 0 ? "< 0 ligada" : "≥ 0 escape", meas: fmt(eps, "J/kg") }
        ];
      }
    }
  },

  /* ---------------------------- FLUIDOS ---------------------------- */
  {
    id: "arquimedes",
    disabled: true, // Fluidos: fuera del alcance actual (mecánica, electromagnetismo y ondas)
    category: "Fluidos",
    icon: "≋",
    title: "Principio de Arquímedes",
    build(engine) {
      prepare(engine, { e: 0.2 });
      const floorY = engine.sheet.height - engine.sheet.padding;
      const tank = engine.addInstrument(new FluidTank({ x: 430, width: 560, height: 300, bottom: floorY, density: 1000, fluidName: "Agua" }));
      const masses = [6.0, 12.0, 30.0];
      const balls = masses.map((m, i) => new Body({ position: new Vector2D(530 + i * 170, tank.top - 90), mass: m, radius: 16, label: `esfera ${i + 1}` }));
      balls.forEach((b) => engine.addNode(b));
      // Fracción sumergida promediada en el tiempo (media móvil exponencial, τ = 2 s)
      const monitor = engine.addInstrument(new Monitor((eng, t, d) => {
        const ppm = eng.pixelsPerMeter;
        const alpha = (eng._subDt || 1 / 960) / 2.0;
        d.avg = d.avg || balls.map(() => null);
        balls.forEach((b, i) => {
          const R = b.radius / ppm;
          const f = FluidTank.capVolume(tank.depthOf(b, ppm), R) / ((4 / 3) * Math.PI * R * R * R);
          d.avg[i] = d.avg[i] === null ? f : d.avg[i] + alpha * (f - d.avg[i]);
        });
      }));
      return { tank, balls, monitor };
    },
    guide: {
      objetivo: "Relacionar la flotación con la densidad: un cuerpo flota si es menos denso que el fluido y se hunde si es más denso.",
      teoria: "Todo cuerpo sumergido recibe un empuje vertical hacia arriba igual al peso del fluido desalojado. Un cuerpo que flota en equilibrio desaloja un volumen tal que E = P, de modo que la fracción sumergida (en volumen) es ρ_cuerpo/ρ_fluido. Las tres esferas tienen el mismo volumen pero distinta masa.",
      ecuaciones: ["E = ρ_f · V_sumergido · g", "Flota si ρ_c < ρ_f", "V_sum / V = ρ_c / ρ_f", "Peso aparente = (m − ρ_f·V)·g"],
      pasos: [
        "Pulsa reproducir: las esferas caen al agua; el arrastre amortigua el movimiento.",
        "Compara la fracción sumergida medida con ρ_c/ρ_f.",
        "Doble clic en el tanque: cambia el fluido (aceite, glicerina…).",
        "Activa Visualizar → Fuerzas (DCL) y selecciona una esfera para ver P, E y el arrastre."
      ],
      live(engine, ctx) {
        const ppm = engine.pixelsPerMeter;
        const rows = [];
        for (const b of ctx.balls) {
          const R = b.radius / ppm;
          const V = (4 / 3) * Math.PI * R * R * R;
          const rho = b.mass / V;
          const fracT = rho < ctx.tank.density ? rho / ctx.tank.density : 1;
          const h = ctx.tank.depthOf(b, ppm);
          const fracM = FluidTank.capVolume(h, R) / V;
          const avg = ctx.monitor.data.avg ? ctx.monitor.data.avg[ctx.balls.indexOf(b)] : null;
          rows.push({ label: `${b.label} (ρ = ${rho.toFixed(0)} kg/m³): V_sum/V, ahora | media`, theo: rho < ctx.tank.density ? fmt(fracT * 100, "%", 0) : "100 % (se hunde)", meas: `${fmt(fracM * 100, "%", 0)} | ${fmt(avg !== null ? avg * 100 : null, "%", 0)}` });
        }
        const sunk = ctx.balls[2];
        const Rs = sunk.radius / ppm;
        const Vs = (4 / 3) * Math.PI * Rs * Rs * Rs;
        rows.push({ label: "Peso aparente de la esfera 3 (m − ρV)·g", theo: fmt((sunk.mass - ctx.tank.density * Vs) * engine.gravityVal, "N"), meas: "Normal del fondo (DCL)" });
        return rows;
      }
    }
  },

  /* ---------------------------- ELECTRICIDAD ---------------------------- */
  {
    id: "coulomb",
    category: "Electrostática",
    icon: "±",
    title: "Ley de Coulomb: péndulos cargados",
    build(engine) {
      const px = 700, py = 150, L = 200, th = 6 * DEG;
      prepare(engine, { c: 0.4, collisions: true, originX: px, originY: py, datumY: py + L });
      const anchor = new Anchor({ position: new Vector2D(px, py) });
      const q = 10;
      const left = new Body({ position: new Vector2D(px - L * Math.sin(th), py + L * Math.cos(th)), mass: 0.4, radius: 12, charge: q, label: "q₁" });
      const right = new Body({ position: new Vector2D(px + L * Math.sin(th), py + L * Math.cos(th)), mass: 0.4, radius: 12, charge: q, label: "q₂" });
      engine.addNode(anchor);
      engine.addNode(left);
      engine.addNode(right);
      const r1 = new Rope(anchor, left, { length: L });
      const r2 = new Rope(anchor, right, { length: L });
      engine.addConnector(r1);
      engine.addConnector(r2);
      return { anchor, left, right, L };
    },
    guide: {
      objetivo: "Medir la repulsión entre cargas iguales a partir del ángulo de equilibrio de dos péndulos (electroscopio).",
      teoria: "En equilibrio, cada esfera está sometida a su peso m·g, a la tensión T y a la fuerza de Coulomb horizontal F = k·q₁·q₂/d², con d = 2L·senθ. Del equilibrio: T·cosθ = m·g y T·senθ = F, luego tanθ = F/(m·g). Un pequeño amortiguamiento (aire) permite alcanzar el equilibrio.",
      ecuaciones: ["F = k·q₁·q₂ / d²,  k = 8.99·10⁹ N·m²/C²", "d = 2·L·senθ", "tanθ = F / (m·g)"],
      pasos: [
        "Pulsa reproducir y espera a que las esferas se estabilicen.",
        "Doble clic en una esfera: cambia su carga (signo opuesto ⇒ se atraen).",
        "Activa Visualizar → Líneas de campo para ver las líneas de fuerza.",
        "Duplica la carga de una esfera: ¿cómo cambia el ángulo?"
      ],
      live(engine, ctx) {
        const g = engine.gravityVal;
        const ppm = engine.pixelsPerMeter;
        const L = ctx.L / ppm;
        const thTheo = solveChargedPendulum(L, ctx.left.mass, g, ctx.left.charge, ctx.right.charge);
        const angOf = (b) => Math.abs(Math.atan2(b.position.x - ctx.anchor.position.x, b.position.y - ctx.anchor.position.y));
        const thMeas = 0.5 * (angOf(ctx.left) + angOf(ctx.right));
        const d = ctx.left.position.dist(ctx.right.position) / ppm;
        const F = K_COULOMB * ctx.left.charge * 1e-6 * ctx.right.charge * 1e-6 / (d * d);
        return [
          { label: "Ángulo de equilibrio θ", theo: ctx.left.charge * ctx.right.charge > 0 ? fmt(thTheo / DEG, "°", 1) : "se atraen", meas: fmt(thMeas / DEG, "°", 1) },
          { label: "Separación d", theo: fmt(2 * L * Math.sin(thTheo), "m", 3), meas: fmt(d, "m", 3) },
          { label: "Fuerza eléctrica F", theo: fmt(ctx.left.mass * g * Math.tan(thTheo), "N", 3), meas: fmt(Math.abs(F), "N", 3) }
        ];
      }
    }
  },
  /* ---------------------------- ELECTROMAGNETISMO ---------------------------- */
  {
    id: "lineas_campo",
    category: "Electrostática",
    icon: "⊕",
    title: "Líneas de campo y equipotenciales",
    build(engine) {
      prepare(engine, { g: 0, mu: 0, originX: 700, originY: 450, datumY: 450 });
      const qp = new PointCharge({ position: new Vector2D(520, 450), charge: 30 });
      const qn = new PointCharge({ position: new Vector2D(880, 450), charge: -30 });
      const test = new Body({ position: new Vector2D(700, 250), mass: 0.02, radius: 8, charge: 2, label: "q de prueba", showTrail: true });
      engine.addNode(qp);
      engine.addNode(qn);
      engine.addNode(test);
      return { qp, qn, test };
    },
    guide: {
      objetivo: "Visualizar el campo eléctrico de un dipolo mediante líneas de campo y superficies equipotenciales, y comprobar que F = q·E.",
      teoria: "Cada carga crea un campo E = k·Q/r² radial (saliente si Q > 0). El campo total es la suma vectorial (superposición). Las líneas de campo salen de las cargas positivas y terminan en las negativas, su densidad indica |E| y nunca se cruzan. Las equipotenciales (V = Σ k·Q/r constante) son siempre perpendiculares a las líneas de campo. Una carga de prueba no sigue las líneas: su aceleración es tangente a ellas, pero su velocidad depende de su historia (inercia).",
      ecuaciones: ["E = k·Q / r²", "E_total = Σ E_i (superposición)", "V = Σ k·Q_i / r_i", "F = q·E", "E_k + q·V = constante"],
      pasos: [
        "Observa las líneas (de + a −) y las equipotenciales punteadas, perpendiculares entre sí.",
        "Arrastra las cargas fijas: el campo se recalcula al instante.",
        "Doble clic en la carga negativa y hazla positiva: compara el patrón de dos cargas iguales (punto de campo nulo).",
        "Pulsa reproducir: la carga de prueba acelera según F = q·E; compara su trayectoria con las líneas."
      ],
      live(engine, ctx) {
        const ppm = engine.pixelsPerMeter;
        const t = ctx.test;
        let ex = 0, ey = 0;
        for (const c of [ctx.qp, ctx.qn]) {
          const dx = (t.position.x - c.position.x) / ppm;
          const dy = (t.position.y - c.position.y) / ppm;
          const r = Math.max(Math.hypot(dx, dy), (t.radius + c.radius) / ppm);
          const E = (K_COULOMB * c.charge * 1e-6) / (r * r);
          ex += (E * dx) / Math.hypot(dx, dy);
          ey += (E * dy) / Math.hypot(dx, dy);
        }
        const Eth = Math.hypot(ex, ey);
        const aM = Math.hypot(t.aMeasX || 0, t.aMeasY || 0) / ppm;
        const Emeas = engine.simulationTime > 0 ? (t.mass * aM) / (Math.abs(t.charge) * 1e-6) : null;
        const V = potentialAt(engine, t.position) - (K_COULOMB * t.charge * 1e-6) / (t.radius * 0.6 / ppm);
        const v = t.velocity.mag() / ppm;
        return [
          { label: "|E| en la carga de prueba (N/C)", theo: fmt(Eth, "", 0), meas: Emeas !== null ? fmt(Emeas, "", 0) + " (m·a/q)" : "▶ para medir" },
          { label: "Potencial V en la carga de prueba", theo: fmt(V, "V", 0), meas: "—" },
          { label: "E_k + q·V (se conserva)", theo: "constante", meas: fmt(1000 * (0.5 * t.mass * v * v + t.charge * 1e-6 * V), "mJ", 4) }
        ];
      }
    }
  },
  {
    id: "capacitancia",
    category: "Electrostática",
    icon: "⊣⊢",
    title: "Capacitor de placas paralelas",
    build(engine) {
      prepare(engine, { g: 0, mu: 0, originX: 700, originY: 450, datumY: 450 });
      const cap = engine.addInstrument(new ParallelPlateCapacitor({ position: new Vector2D(800, 470), areaMM2: 5000, gapMM: 0.5, dielectric: "air", rangeIndex: 0 }));
      return { cap };
    },
    guide: {
      objetivo: "Estudiar cómo la capacitancia de un capacitor de placas paralelas depende del área de las placas, de su separación y del dieléctrico, y aprender a usar un capacímetro digital.",
      teoria: "Dos placas conductoras de área A separadas una distancia d almacenan carga ±Q con una diferencia de potencial V; la capacitancia C = Q/V depende sólo de la geometría y del material entre las placas: C = κ·ε₀·A/d. El dieléctrico se polariza y reduce el campo entre las placas, por lo que C aumenta en el factor κ (constante dieléctrica). Cada muestra de material tiene un κ algo distinto del de tabla: mídelo. El capacímetro muestra 3½ dígitos (hasta 1999 cuentas): elige la escala más pequeña que no muestre «1» (fuera de escala) para tener la mejor resolución.",
      ecuaciones: ["C = κ·ε₀·A / d", "ε₀ = 8.854×10⁻¹² F/m", "κ = C_material / C_aire", "C ∝ A   ·   C ∝ 1/d"],
      pasos: [
        "Con aire, A = 5000 mm² y d = 0.5 mm, lee C en la escala de 200 pF y compárala con ε₀·A/d.",
        "Haz clic en el selector del capacímetro (o en su ventana) para cambiar la escala: si aparece «1», la escala es pequeña.",
        "Duplica A: C se duplica. Duplica d: C se reduce a la mitad (gráfica C vs 1/d: recta de pendiente κ·ε₀·A).",
        "Cambia el dieléctrico y calcula κ = C_material / C_aire con la misma A y d; compáralo con la tabla."
      ],
      live(engine, ctx) {
        const c = ctx.cap;
        const R = c.reading();
        const A = c.areaMM2 * 1e-6;
        const d = c.gapMM * 1e-3;
        const best = METER_RANGES[c.bestRange()];
        const rg = R.off || R.over ? best : METER_RANGES[c.rangeIndex];
        const inUnit = (F) => F * rg.mult;
        const measTxt = R.off ? "—" : R.over ? "1 (fuera de escala)" : `${R.text} ${R.unit}`;
        const air = c.dielectric === "air";
        const kMeas = R.farads ? (R.farads * d) / (EPS0 * A) : null;
        return [
          { label: "C con aire = ε₀·A/d", theo: fmt(inUnit(1.0006 * EPS0 * A / d), rg.unit, rg.dec), meas: air ? measTxt : "— (elige aire)" },
          { label: `C con ${c.material.name.toLowerCase()} (κ de tabla)`, theo: fmt(inUnit(c.nominalCapacitance()), rg.unit, rg.dec), meas: measTxt, info: true },
          { label: "κ medido = C·d/(ε₀·A)", theo: `${c.material.typical} (tabla)`, meas: fmt(kMeas, "", 2), info: true },
          { label: "Escala adecuada", theo: `${best.label}F`, meas: c.rangeIndex < 0 ? "OFF" : `${METER_RANGES[c.rangeIndex].label}F`, info: true }
        ];
      }
    }
  },
  {
    id: "deflexion_electrica",
    category: "Campos uniformes",
    icon: "⇊",
    title: "Carga en un campo eléctrico uniforme",
    build(engine) {
      prepare(engine, { g: 0, mu: 0, collisions: false, originX: 400, originY: 450, datumY: 450 });
      const field = engine.addInstrument(new UniformEField({ x: 400, y: 250, width: 500, height: 400, magnitude: 20, direction: "down" }));
      const p = new Body({ position: new Vector2D(250, 450), mass: 0.001, radius: 8, charge: 100, v0Speed: 5, v0Angle: 0, label: "partícula", showTrail: true });
      engine.addNode(p);
      engine.applyInitialVelocities();
      const monitor = engine.addInstrument(new Monitor((eng, t, d) => {
        const x = p.position.x;
        if (d.xIn === undefined && x >= field.x) d.xIn = { t, y: p.position.y };
        if (d.xIn && !d.out && x >= field.x + field.width) {
          const ppm = eng.pixelsPerMeter;
          d.out = { t, dy: (p.position.y - d.xIn.y) / ppm, vx: p.velocity.x / ppm, vy: p.velocity.y / ppm, W: eng.externalWork };
        }
      }));
      return { field, p, monitor };
    },
    guide: {
      objetivo: "Analizar la desviación parabólica de una partícula cargada que entra perpendicularmente a un campo eléctrico uniforme (como en un tubo de rayos catódicos).",
      teoria: "Entre dos placas paralelas cargadas el campo es uniforme: E = ΔV/d. La fuerza F = q·E es constante, de modo que, como en el tiro parabólico, la componente paralela a las placas es un MRU y la perpendicular un MRUA con a = q·E/m. El campo realiza trabajo W = q·E·Δy, que se convierte en energía cinética (se desprecian el peso y los efectos de borde).",
      ecuaciones: ["a = q·E / m", "t = L / v₀", "Δy = q·E·L² / (2·m·v₀²)", "tanθ = q·E·L / (m·v₀²)", "ΔE_k = W = q·E·Δy"],
      pasos: [
        "Pulsa reproducir: la partícula (1 g, +100 µC) entra a 5 m/s y se curva hacia la placa negativa.",
        "Doble clic en las placas: cambia E o su sentido; doble clic en la partícula: cambia el signo de q.",
        "Duplica v₀: la desviación se reduce a la cuarta parte (Δy ∝ 1/v₀²).",
        "En Telemetría, ΔE_k coincide con el trabajo de los campos externos."
      ],
      live(engine, ctx) {
        const ppm = engine.pixelsPerMeter;
        const { field, p } = ctx;
        const L = field.width / ppm;
        const q = p.charge * 1e-6;
        const v0 = p.v0Speed;
        const a = (q * field.magnitude) / p.mass;
        const sgn = field.dir.y;
        const dyTh = sgn * 0.5 * a * (L / v0) * (L / v0);
        const out = ctx.monitor.data.out;
        return [
          { label: "Aceleración transversal a = qE/m", theo: fmt(a, "m/s²"), meas: "—" },
          { label: "Desviación a la salida Δy (↓ +)", theo: fmt(dyTh, "m", 3), meas: out ? fmt(out.dy, "m", 3) : "esperando salida" },
          { label: "Ángulo de salida θ", theo: fmt(Math.atan((a * L) / (v0 * v0)) * 180 / Math.PI, "°", 1), meas: out ? fmt(Math.atan2(Math.abs(out.vy), out.vx) * 180 / Math.PI, "°", 1) : "—" },
          { label: "Trabajo del campo W = q·E·Δy", theo: fmt(q * field.magnitude * Math.abs(dyTh), "J", 5), meas: out ? fmt(out.W, "J", 5) : "—" }
        ];
      }
    }
  },
  {
    id: "ciclotron",
    category: "Campos uniformes",
    icon: "⊙",
    title: "Partícula en un campo magnético",
    build(engine) {
      prepare(engine, { g: 0, mu: 0, collisions: false, originX: 700, originY: 450, datumY: 450 });
      const field = engine.addInstrument(new UniformBField({ x: 150, y: 60, width: 1100, height: 780, bz: 2.0 }));
      const p = new Body({ position: new Vector2D(700, 300), mass: 0.001, radius: 8, charge: 1000, v0Speed: 3, v0Angle: 0, label: "partícula", showTrail: true });
      engine.addNode(p);
      engine.applyInitialVelocities();
      const monitor = engine.addInstrument(new Monitor((eng, t, d) => {
        const ang = Math.atan2(p.velocity.y, p.velocity.x);
        if (d.last === undefined) { d.last = ang; d.acc = 0; d.t0 = t; d.xmin = p.position.x; d.xmax = p.position.x; return; }
        let da = ang - d.last;
        da = Math.atan2(Math.sin(da), Math.cos(da));
        d.acc += da;
        d.last = ang;
        d.xmin = Math.min(d.xmin, p.position.x);
        d.xmax = Math.max(d.xmax, p.position.x);
        if (Math.abs(d.acc) >= 2 * Math.PI) {
          d.T = t - d.t0;
          d.r = (d.xmax - d.xmin) / 2 / eng.pixelsPerMeter;
          d.t0 = t;
          d.acc -= 2 * Math.PI * Math.sign(d.acc);
          d.xmin = d.xmax = p.position.x;
        }
      }));
      return { field, p, monitor };
    },
    guide: {
      objetivo: "Comprobar que una carga que se mueve perpendicular a un campo magnético uniforme describe un movimiento circular uniforme.",
      teoria: "La fuerza de Lorentz F = q·v × B es siempre perpendicular a la velocidad: no realiza trabajo y la rapidez se mantiene, pero curva la trayectoria. Actúa como fuerza centrípeta: q·v·B = m·v²/r. El periodo (y la frecuencia de ciclotrón) no depende de la velocidad: es el principio del acelerador ciclotrón y del espectrómetro de masas.",
      ecuaciones: ["F = q·v × B", "r = m·v / (|q|·B)", "T = 2π·m / (|q|·B)", "ω = |q|·B / m", "E_k = constante"],
      pasos: [
        "Pulsa reproducir: con B saliente (⊙) una carga positiva gira en sentido horario.",
        "Duplica v₀ (doble clic en la partícula): el radio se duplica, el periodo no cambia.",
        "Cambia el signo de q o el sentido de B: el giro se invierte.",
        "Activa Visualizar → Fuerzas (DCL): F_B apunta siempre al centro."
      ],
      live(engine, ctx) {
        const { field, p } = ctx;
        const ppm = engine.pixelsPerMeter;
        const qB = Math.abs(p.charge * 1e-6 * field.bz);
        const v = p.velocity.mag() / ppm;
        const d = ctx.monitor.data;
        return [
          { label: "Rapidez |v| (constante)", theo: fmt(p.v0Speed, "m/s", 3), meas: fmt(v, "m/s", 3) },
          { label: "Radio r = m·v/(|q|·B)", theo: fmt((p.mass * p.v0Speed) / qB, "m", 3), meas: fmt(d.r, "m", 3) },
          { label: "Periodo T = 2π·m/(|q|·B)", theo: fmt((2 * Math.PI * p.mass) / qB, "s", 3), meas: fmt(d.T, "s", 3) },
          { label: "Sentido de giro", theo: p.charge * field.bz > 0 ? "horario" : "antihorario", meas: "—" }
        ];
      }
    }
  },
  {
    id: "selector_velocidades",
    category: "Campos uniformes",
    icon: "⊗",
    title: "Selector de velocidades (E × B)",
    build(engine) {
      prepare(engine, { g: 0, mu: 0, collisions: false, originX: 300, originY: 450, datumY: 450 });
      const ef = engine.addInstrument(new UniformEField({ x: 300, y: 250, width: 800, height: 400, magnitude: 6, direction: "up" }));
      const bf = engine.addInstrument(new UniformBField({ x: 300, y: 250, width: 800, height: 400, bz: 2.0 }));
      const p = new Body({ position: new Vector2D(180, 450), mass: 0.001, radius: 8, charge: 1000, v0Speed: 3, v0Angle: 0, label: "partícula", showTrail: true });
      engine.addNode(p);
      engine.applyInitialVelocities();
      const monitor = engine.addInstrument(new Monitor((eng, t, d) => {
        if (!d.out && p.position.x >= ef.x + ef.width) d.out = { dy: (p.position.y - 450) / eng.pixelsPerMeter };
      }));
      return { ef, bf, p, monitor };
    },
    guide: {
      objetivo: "Usar campos eléctrico y magnético cruzados para dejar pasar sin desviarse sólo las partículas con una velocidad concreta.",
      teoria: "En la región actúan a la vez la fuerza eléctrica q·E (hacia arriba) y la magnética q·v·B (hacia abajo para v hacia la derecha y B saliente). Sólo cuando ambas se equilibran, q·E = q·v·B, la partícula sigue en línea recta: v = E/B, independientemente de su carga y su masa. Las más rápidas se desvían hacia la fuerza magnética y las más lentas hacia la eléctrica.",
      ecuaciones: ["F_E = q·E", "F_B = q·v·B", "q·E = q·v·B ⇒ v = E / B"],
      pasos: [
        "Pulsa reproducir: con v₀ = 3 m/s = E/B la partícula atraviesa recta.",
        "Doble clic en la partícula: prueba v₀ = 2 m/s y v₀ = 4 m/s y observa hacia dónde se desvía.",
        "Cambia la masa o la carga: la velocidad seleccionada no cambia."
      ],
      live(engine, ctx) {
        const vSel = ctx.ef.magnitude / Math.abs(ctx.bf.bz);
        const out = ctx.monitor.data.out;
        return [
          { label: "Velocidad seleccionada v = E/B", theo: fmt(vSel, "m/s", 3), meas: fmt(ctx.p.v0Speed, "m/s", 3) + " (v₀)" },
          { label: "Desviación a la salida (↓ +)", theo: Math.abs(ctx.p.v0Speed - vSel) < 1e-3 ? fmt(0, "m", 3) : (ctx.p.v0Speed > vSel ? "hacia F_B (↓)" : "hacia F_E (↑)"), meas: out ? fmt(out.dy, "m", 3) : "—" }
        ];
      }
    }
  },

  /* ---------------------------- ONDAS ---------------------------- */
  {
    id: "cuerda_tensa",
    category: "Ondas",
    icon: "∿",
    title: "Cuerda tensa",
    // Modos del generador (ventana de la cuerda): al cambiar de modo se aplican sus valores recomendados
    modes: ["sine", "pulse"],
    modeOf: (ctx) => ctx.s.leftMode,
    applyMode(engine, ctx, mode) {
      const s = ctx.s;
      const ppm = engine.pixelsPerMeter;
      s.setRest();
      if (mode === "pulse") {
        // Pulso gaussiano: rapidez y reflexión
        s.amplitude = 0.25;
        s.damping = 0.02;
        s.probe = 0.5;
        s.resetReadings();
        s.sendPulse(engine.simulationTime);
      } else if (mode === "sine") {
        // Ondas estacionarias: generador pequeño (≈ nodo) y poco amortiguamiento, 4º armónico ya establecido
        s.leftMode = "sine";
        s.amplitude = 0.008;
        s.damping = 0.08;
        s.probe = 0.875;
        s.frequency = s.harmonic(4, ppm);
        s.resetReadings();
        s.primeSteadyState(ppm);
      }
      if (ctx.monitor) ctx.monitor.resetReadings();
      ctx.mode = mode;
    },
    build(engine) {
      prepare(engine, { originX: 350, originY: 700, datumY: 880 });
      const s = new WaveString({ x0: 350, y0: 450, length: 700, segments: 160, tension: 5, mu: 0.05, damping: 0.08, frequency: 0, amplitude: 0.008, rightMode: "fixed", probe: 0.875 });
      engine.addInstrument(s);
      const ctx = { s, mode: null };
      const exp = EXPERIMENTS.find((e) => e.id === "cuerda_tensa");
      ctx.monitor = engine.addInstrument(new Monitor((eng, t, d) => {
        // Si se cambia el modo del generador en su ventana, se aplican los valores de ese modo
        if (s.leftMode !== ctx.mode && exp.modes.includes(s.leftMode)) exp.applyMode(eng, ctx, s.leftMode);
        // Polaridad del pulso reflejado: elongación extrema en el centro de la cuerda mientras pasa el pulso
        // reflejado. Su centro pasa por L/2 en t = t₀ + 3·Δt_p + 1.5·L/v; se observa ±3·Δt_p alrededor.
        if (s.leftMode !== "pulse" || s.pulseStart === null) return;
        if (d.ps !== s.pulseStart) { d.ps = s.pulseStart; d.peak = 0; delete d.pol; }
        if (d.pol !== undefined) return;
        const L = s.length / eng.pixelsPerMeter;
        const tc = s.pulseStart + 3 * s.pulseWidth + (1.5 * L) / s.speed;
        const w = 3 * s.pulseWidth + 0.1;
        if (t < tc - w) return;
        const yMid = s.y[Math.round(s.segments / 2)];
        if (Math.abs(yMid) > Math.abs(d.peak)) d.peak = yMid;
        if (t > tc + w) d.pol = d.peak;
      }));
      exp.applyMode(engine, ctx, "sine");
      return ctx;
    },
    guide: {
      objetivo: "Estudiar las ondas en una cuerda tensa: la rapidez de propagación, la reflexión de un pulso según el tipo de extremo y las ondas estacionarias con sus armónicos.",
      teoria: "Una perturbación transversal viaja por la cuerda con rapidez v = √(T/μ), que depende sólo del medio: la tensión T y la densidad lineal μ. Pulso: viaja sin deformarse; en un extremo fijo la cuerda no puede moverse y el pulso se refleja invertido (cambio de fase de 180°); en un extremo libre se refleja sin invertirse, y en uno absorbente (impedancia adaptada) no se refleja. Ondas estacionarias: con el generador senoidal, la onda reflejada en el extremo fijo se superpone con la incidente; sólo para ciertas frecuencias (resonancia) se forma un patrón estable con nodos (amplitud nula) separados λ/2 y vientres entre ellos: f_n = n·v/(2L).",
      ecuaciones: ["v = √(T / μ)", "t = L / v", "Extremo fijo: pulso invertido · libre: no invertido", "λ = v / f", "f_n = n·v / (2L)", "Distancia entre nodos = λ/2"],
      pasos: [
        "Pulsa reproducir: con el generador senoidal la cuerda vibra en el 4º armónico (4 vientres) con los nodos quietos.",
        "Doble clic en la cuerda: usa los botones f₁…f₅ o mueve la frecuencia fuera de resonancia; aumenta la tensión y observa cómo suben todas las frecuencias de resonancia.",
        "Compara λ medido (2 × distancia entre nodos) con λ = v/f.",
        "En la ventana de la cuerda elige el generador «Pulso»: sale un pulso; compara su rapidez medida con √(T/μ) y observa que regresa invertido.",
        "Cambia el extremo a «libre» y envía otro pulso: regresa sin invertirse. Con «absorbente» desaparece al llegar.",
        "Cuadruplica la tensión: el pulso viaja el doble de rápido."
      ],
      live(engine, ctx) {
        const s = ctx.s;
        const ppm = engine.pixelsPerMeter;
        const exp = EXPERIMENTS.find((e) => e.id === "cuerda_tensa");
        if (s.leftMode !== ctx.mode && exp.modes.includes(s.leftMode)) exp.applyMode(engine, ctx, s.leftMode);
        const L = s.length / ppm;
        if (s.leftMode === "pulse") {
          const vm = s.measuredSpeed(ppm);
          const d = ctx.monitor.data;
          let pol = "—";
          if (d.pol !== undefined) pol = Math.abs(d.pol) < 0.2 * s.amplitude ? "sin reflexión" : (d.pol < 0 ? "invertido" : "no invertido");
          const theoPol = s.rightMode === "fixed" ? "invertido" : (s.rightMode === "free" ? "no invertido" : "sin reflexión");
          return [
            { label: "Modo", theo: "Pulso: rapidez y reflexión", meas: "", info: true },
            { label: "Rapidez del pulso v", theo: fmt(s.speed, "m/s"), meas: fmt(vm, "m/s") },
            { label: "Tiempo de recorrido t = L/v", theo: fmt(L / s.speed, "s", 3), meas: vm ? fmt(L / vm, "s", 3) : "—" },
            { label: "Pulso reflejado", theo: theoPol, meas: pol }
          ];
        }
        if (s.leftMode !== "sine") {
          return [{ label: "Generador apagado (extremo izquierdo fijo)", theo: "elige «Senoidal» o «Pulso»", meas: "—", info: true }];
        }
        const v = s.speed;
        const lam = v / s.frequency;
        const n = (2 * L * s.frequency) / v;
        const nodes = s.measuredNodes(ppm);
        let lamMeas = null;
        if (nodes.length >= 2) {
          let sum = 0;
          for (let k = 1; k < nodes.length; k++) sum += nodes[k] - nodes[k - 1];
          lamMeas = (2 * sum) / (nodes.length - 1);
        }
        return [
          { label: "Modo", theo: "Ondas estacionarias", meas: "", info: true },
          { label: "Rapidez de la onda v = √(T/μ)", theo: fmt(v, "m/s"), meas: lamMeas ? fmt(lamMeas * s.frequency, "m/s") + " (λ·f)" : "—" },
          { label: "Longitud de onda λ", theo: fmt(lam, "m", 3), meas: fmt(lamMeas, "m", 3) },
          { label: "Armónico n = 2L·f/v", theo: Math.abs(n - Math.round(n)) < 0.03 ? `n = ${Math.round(n)} → ${Math.round(n) - 1} nodos internos` : `${n.toFixed(2)} (no resonante)`, meas: `${nodes.length} nodos internos`, info: true },
          { label: "Frecuencia fundamental f₁ = v/2L", theo: fmt(s.harmonic(1, ppm), "Hz", 3), meas: fmt(s.frequency, "Hz", 3) + " (generador)", info: true }
        ];
      }
    }
  },
  {
    id: "cubeta_ondas",
    category: "Ondas",
    icon: "◎",
    title: "Cubeta de ondas",
    // Configuraciones de la cubeta: al cambiarla en su ventana se aplican sus valores recomendados
    modes: ["two_sources", "double_slit", "single_slit", "one_source"],
    modeOf: (ctx) => ctx.tank.mode,
    applyMode(engine, ctx, mode) {
      const t = ctx.tank;
      const P = {
        two_sources: { frequency: 3.0, separation: 0.8, showIntensity: false },
        one_source: { frequency: 3.0, showIntensity: false },
        double_slit: { frequency: 4.0, separation: 0.6, slitWidth: 0.08, showIntensity: false },
        single_slit: { frequency: 4.0, slitWidth: 0.5, showIntensity: false }
      }[mode];
      if (P) Object.assign(t, P);
      t.setMode(mode);
      ctx.mode = mode;
    },
    build(engine) {
      prepare(engine, { g: 0 });
      const tank = engine.addInstrument(new RippleTank({ x: 180, y: 110, width: 1040, height: 680, speed: 1.2, frequency: 3.0, separation: 0.8, mode: "two_sources" }));
      const ctx = { tank, mode: null };
      const exp = EXPERIMENTS.find((e) => e.id === "cubeta_ondas");
      engine.addInstrument(new Monitor((eng) => {
        if (tank.mode !== ctx.mode) exp.applyMode(eng, ctx, tank.mode);
      }));
      exp.applyMode(engine, ctx, "two_sources");
      return ctx;
    },
    guide: {
      objetivo: "Estudiar la interferencia y la difracción de ondas en una cubeta: dos fuentes coherentes, la doble rendija de Young y la difracción por una rendija.",
      teoria: "Cada fuente emite ondas circulares de igual frecuencia con λ = c/f. Interferencia: donde la diferencia de caminos es un número entero de longitudes de onda las crestas coinciden (constructiva) y donde es semientero cresta y valle se anulan (destructiva); lejos de las fuentes los máximos aparecen en las direcciones d·senθ = m·λ. Doble rendija: por el principio de Huygens cada rendija estrecha se convierte en una fuente puntual en fase con la otra, y al otro lado se forma el mismo patrón que con dos fuentes; Young usó este montaje con luz (1801) para demostrar su naturaleza ondulatoria. Difracción: cada punto de una rendija ancha emite ondas secundarias que se cancelan en las direcciones a·senθ = m·λ (m = ±1, ±2…), los mínimos de difracción; cuanto más estrecha es la rendija respecto a λ, más se abre el haz, y si a < λ la onda se propaga en todas direcciones.",
      ecuaciones: ["λ = c / f", "Δr = m·λ  (constructiva)", "Δr = (m + ½)·λ  (destructiva)", "d·senθ_m = m·λ  (máximos, dos fuentes o dos rendijas)", "a·senθ_m = m·λ  (mínimos, una rendija)"],
      pasos: [
        "Pulsa reproducir y espera unos segundos: con dos fuentes, las líneas discontinuas marcan los máximos teóricos.",
        "Doble clic en la cubeta: activa «Intensidad media» para ver las franjas; aumenta la frecuencia (más franjas) o separa las fuentes (franjas más juntas).",
        "En la ventana de la cubeta elige «2 rendijas» (Young): una onda plana atraviesa dos rendijas y forma el mismo patrón que dos fuentes; activa «Intensidad media» para ver las franjas.",
        "Elige «1 rendija»: las líneas marcan los primeros mínimos de difracción; estrecha la rendija y observa cómo se abre el haz.",
        "Con «1 fuente» compara: sin interferencia, sólo frentes circulares."
      ],
      live(engine, ctx) {
        const t = ctx.tank;
        const exp = EXPERIMENTS.find((e) => e.id === "cubeta_ondas");
        if (t.mode !== ctx.mode) exp.applyMode(engine, ctx, t.mode);
        const deg = (a) => (a.th * 180 / Math.PI).toFixed(1) + "°";
        if (t.mode === "single_slit") {
          const th = t.theoryAngles().filter((a) => a.m > 0).map(deg);
          return [
            { label: "Modo", theo: "Una rendija (difracción)", meas: "", info: true },
            { label: "λ / a", theo: fmt(t.wavelength / t.slitWidth, "", 2), meas: "—" },
            { label: "Primeros mínimos θ (a·senθ = mλ)", theo: th.length ? th.join(", ") : "ninguno (a < λ)", meas: "ver intensidad" }
          ];
        }
        if (t.mode === "one_source") {
          return [
            { label: "Modo", theo: "Una fuente", meas: "", info: true },
            { label: "Longitud de onda λ = c/f", theo: fmt(t.wavelength, "m", 3), meas: "frentes circulares", info: true }
          ];
        }
        const wait = t.mode === "double_slit" ? 8 : 4; // la onda plana tarda en cruzar la cubeta y estabilizar las franjas
        const th = t.theoryAngles().filter((a) => a.m >= 0).map(deg);
        const meas = t.time > wait ? t.measureAngles(0.42 * t.width, "max").filter((a) => a >= -0.5).map((a) => a.toFixed(1) + "°") : [];
        return [
          { label: "Modo", theo: t.mode === "double_slit" ? "Doble rendija (Young)" : "Dos fuentes", meas: "", info: true },
          { label: "Longitud de onda λ = c/f", theo: fmt(t.wavelength, "m", 3), meas: "—" },
          { label: t.mode === "double_slit" ? "Separación de las rendijas d" : "Separación de las fuentes d", theo: fmt(t.separation, "m", 2), meas: "—" },
          { label: "Máximos θ_m (d·senθ = mλ), θ ≥ 0", theo: th.join(", "), meas: meas.length ? meas.join(", ") : (t.time > wait ? "—" : `▶ y espera ${wait} s`) }
        ];
      }
    }
  }
];

/** Áreas temáticas del laboratorio (agrupan las categorías de experimentos) */
const AREAS = [
  { id: "mecanica", title: "Mecánica", categories: ["Cinemática", "Dinámica", "Conservación", "Gravitación"] },
  { id: "ondas", title: "Oscilaciones y Ondas", categories: ["Oscilaciones", "Ondas"] },
  { id: "electro", title: "Electromagnetismo", categories: ["Electrostática", "Campos uniformes"] }
];

/** Guía de bienvenida (escena por defecto) */
const WELCOME_GUIDE = {
  title: "Bienvenido al Laboratorio",
  category: "Inicio",
  guide: {
    objetivo: "Aprender física construyendo y midiendo montajes de mecánica, electromagnetismo y ondas: cada objeto obedece las leyes físicas correspondientes.",
    teoria: "El motor integra las ecuaciones de Newton con el método simpléctico Velocity Verlet (16 sub-pasos por fotograma), que conserva la energía en sistemas sin rozamiento. Las cuerdas, varillas y rieles son ligaduras ideales; los resortes siguen la ley de Hooke; las cargas, la ley de Coulomb y la fuerza de Lorentz; los astros, la gravitación universal. Las ondas resuelven la ecuación de onda en una cuerda y en una cubeta.",
    ecuaciones: ["ΣF = m·a", "E_mecánica + E_disipada = constante", "p = Σ m·v"],
    pasos: [
      "Experimentos: carga un montaje guiado con su teoría y comparación teoría–medición.",
      "Agregar: construye tus propios montajes por categorías (soportes, cuerpos, conectores, campos, instrumentos).",
      "Doble clic sobre cualquier objeto para editar sus propiedades.",
      "Visualizar: vectores v y a con escala automática, trayectorias, diagrama de cuerpo libre, líneas de campo y equipotenciales (atajos V, A, T, F, L, E)."
    ],
    live(engine) {
      const tel = engine.calculateTelemetry();
      return [
        { label: "Energía mecánica", theo: "—", meas: fmt(tel.totalEnergy, "J") },
        { label: "Energía disipada", theo: "—", meas: fmt(tel.dissipatedEnergy, "J") }
      ];
    }
  }
};


/* ==========================================================================
   FILE: js/scene_io.js
   ========================================================================== */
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






const PHYS_FORMAT = "phys";
const PHYS_VERSION = 1;
const PHYS_EXTENSION = ".phys";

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
function serializeScene(engine, meta = {}) {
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
function sceneToText(engine, meta) {
  return encode(serializeScene(engine, meta));
}

/* -------------------------------- abrir --------------------------------- */
/** Lee y valida el texto de un archivo .phys; lanza un error con un mensaje claro si no lo es */
function parseScene(text) {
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
const SHARE_PREFIX = "#m=";
const MAX_SHARE_TEXT = 4 * 1024 * 1024; // tamaño máximo del montaje descomprimido

/** Texto compacto del montaje (sin sangrías, sin fecha) para incrustarlo en un enlace */
function sceneToCompactText(engine, meta) {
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
async function encodeShare(text) {
  const bytes = new TextEncoder().encode(text);
  if (typeof CompressionStream === "function") {
    try { return "z" + toB64url(await pipeBytes(bytes, new CompressionStream("deflate-raw"), Infinity)); } catch (e) { /* sin compresión */ }
  }
  return "j" + toB64url(bytes);
}

/** Texto del montaje a partir del código de un enlace; lanza un error con mensaje claro si no es válido */
async function decodeShare(code) {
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
function applyWorld(engine, world = {}) {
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
function buildScene(engine, data) {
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
function applyToMatching(engine, data) {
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
function sceneFileName(title) {
  const base = String(title || "montaje").normalize("NFD").replace(/[̀-ͯ]/g, "")
    .replace(/[^A-Za-z0-9]+/g, "_").replace(/^_+|_+$/g, "").toLowerCase() || "montaje";
  return base + PHYS_EXTENSION;
}

/* ---------------------------- deshacer / rehacer ---------------------------- */
/** Estado del montaje para el historial de deshacer: sin fecha ni vista (cámara, capas) */
function captureState(engine, experiment = null) {
  const d = serializeScene(engine, { experiment });
  // Identificadores por posición: al reconstruir, los objetos reciben ids nuevos y el montaje es el mismo
  const idx = new Map(d.nodes.map((n, i) => [n.id, `n${i}`]));
  const nodes = d.nodes.map((n) => ({ ...n, id: idx.get(n.id) }));
  const connectors = d.connectors.map((c) => { const o = { ...c, nodes: c.nodes.map((id) => idx.get(id)) }; delete o.id; return o; });
  const instruments = d.instruments.map((i) => { const o = { ...i }; delete o.id; return o; });
  return encode({ experiment: d.experiment, world: d.world, nodes, connectors, instruments });
}

/** Vuelve a un estado del historial: aplica los valores si la estructura coincide, si no reconstruye */
function restoreState(engine, text) {
  const data = decode(text);
  data.format = PHYS_FORMAT;
  data.version = PHYS_VERSION;
  for (const k of ["nodes", "connectors", "instruments"]) if (!Array.isArray(data[k])) data[k] = [];
  if (applyToMatching(engine, data)) return { rebuilt: false, data };
  buildScene(engine, data);
  return { rebuilt: true, data };
}


/* ==========================================================================
   FILE: js/settings.js
   ========================================================================== */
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


/* ==========================================================================
   FILE: js/lab_ui.js
   ========================================================================== */
/**
 * ============================================================================
 * lab_ui.js — Interfaz del Laboratorio: experimentos guiados, guía teórica,
 * capas de visualización, parámetros de choques/rozamiento e inspector de los
 * objetos nuevos (amortiguador, carga, astro, lanzador, fluido, fotopuerta, cinta).
 * ============================================================================
 */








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

function installLabUI(app) {
  const engine = app.engine;

  // ---------------- Gráfica en tiempo real (idea a futuro: desactivada por FEATURES) ----------------
  app.graph = new GraphPanel(engine, app.tableManager);
  app.graph.initDOM();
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

  app.currentExperiment = null;

  app.loadExperiment = (id) => {
    const def = EXPERIMENTS.find((e) => e.id === id);
    if (!def) return;
    app.closeInspector();
    app.input.setTool("select");
    app.input.selectEntity(null);
    const ctx = def.build(engine);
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
        const ctx = def.build(engine);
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
      app.loadExperiment(def.id);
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

  app.shareScene = async () => {
    let url;
    try { url = await app.buildShareLink(); } catch (e) { showToast("No se pudo crear el enlace"); return; }
    const exp = app.currentExperiment ? app.currentExperiment.def : null;
    const title = I18N.t(exp ? exp.title : "Montaje compartido") + " · " + I18N.t("Laboratorio de Física 2D");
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
  { sel: "#btn-tool-guide", title: "Ayuda", text: "Vuelve a este recorrido cuando quieras. Con un experimento cargado, «Ver guía» abre su teoría y sus pasos." }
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
    root.querySelector(".tour-guide").classList.toggle("is-hidden", !app.currentExperiment);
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

function initGuide(app) {
  const panel = $("guide-panel");
  const btnTool = $("btn-tool-guide");
  const btnClose = $("btn-close-guide");
  const btnReload = $("btn-guide-reload");
  const setVisible = (v) => {
    if (!panel) return;
    panel.classList.toggle("is-hidden", !v);
    if (btnTool) btnTool.classList.toggle("active", v);
    if (v) app.refreshGuide();
  };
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

  app.refreshGuide = () => {
    if (!app._guide || !panel || panel.classList.contains("is-hidden") || panel.classList.contains("is-minimized")) return;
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
      setText("val-insp-rip-cond", e.mode === "single_slit" ? "mínimos: a·senθ = mλ" : (e.mode === "one_source" ? "frentes circulares" : "máximos: d·senθ = mλ"));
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


/* ==========================================================================
   FILE: js/main.js
   ========================================================================== */
/**
 * ============================================================================
 * main.js — Inicialización, bucle principal, gestión de UI y presets
 * ============================================================================
 */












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
    if (!(H > W * 1.15) || !this.input || !this.input.alignPointsOf) return;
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
      for (const p of this.input.alignPointsOf(i)) pts.push({ x: p.x - 40, y: p.y - 60 }, { x: p.x + 40, y: p.y + 60 });
    }
    if (pts.length < 2) return;
    const x0 = Math.min(...pts.map((p) => p.x)), x1 = Math.max(...pts.map((p) => p.x));
    const y0 = Math.min(...pts.map((p) => p.y)), y1 = Math.max(...pts.map((p) => p.y));
    const top = 70, bottom = 150; // barra de herramientas / barra de tiempo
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



})();
