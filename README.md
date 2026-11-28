# Laboratorio de Física 2D 🧪📐

**Laboratorio de Física 2D**: un laboratorio interactivo para **aprender física haciendo simulaciones**. Conserva el estilo de plano técnico, el motor simpléctico y las herramientas originales (sistema de referencia, control temporal con rebobinado), e incorpora objetos mecánicos, electromagnéticos y de ondas, interacciones, instrumentos de medida y 20 experimentos guiados con su marco teórico.

---

## 🚀 Ejecución

```bash
# Opción 1: abrir directamente index.html en el navegador (bundle.js ya está compilado)

# Opción 2: servidor local
node server.js          # http://localhost:8080
```

Para recompilar `bundle.js` tras editar `js/`:

```bash
node build.js
```

Atajo: `index.html?exp=pendulo_simple` abre directamente un experimento (ver los identificadores abajo).

---

## 🟦 Estado inicial

La web arranca con el **lienzo en blanco**: sin ningún montaje y sin el sistema de referencia visible (ejes, cuadrícula, origen, nivel cero de E_p y coordenadas del cursor están desactivados). Se activan desde **📐 Referencia**; los montajes se crean desde **➕ Agregar** o **🧪 Experimentos** (`index.html?exp=<id>` abre uno directamente).

## 🧭 Alcance actual: Mecánica · Electromagnetismo · Ondas

Los menús «Agregar» y «Experimentos» se organizan en estas tres áreas. **Los fluidos (tanque, Arquímedes) están desactivados de momento**; su código se conserva (`FluidTank`, experimento `arquimedes` con `disabled: true`) para reactivarlo más adelante.

## ➕ Menú «Agregar»

| Área | Objetos | Física |
|---|---|---|
| **Mecánica · Soportes y guías** | Soporte fijo · Polea fija · Riel / plano inclinado · Riel motorizado | Apoyos de masa infinita; polea ideal; rozamiento de Coulomb (μ) |
| **Mecánica · Cuerpos** | Masa libre · Polea móvil · Astro central | 2ª ley de Newton; ventaja mecánica 2:1; F = GMm/r² |
| **Mecánica · Conectores** | Resorte · Amortiguador · Varilla · Cuerda (multi-polea) | Hooke; F = −c·v_rel; ligadura rígida; cuerda inextensible |
| **Electromagnetismo** | Carga fija · Esfera cargada · **Partícula cargada (1 g, 1 mC)** · **Placas paralelas (E uniforme)** · **Campo magnético B** | Coulomb; F = q·E, ΔV = E·d; **fuerza de Lorentz F = q·v × B** |
| **Ondas** | **Cuerda tensa** · **Cubeta de ondas** | ∂²y/∂t² = v²∂²y/∂x², v = √(T/μ); ecuación de onda 2D con fuentes y rendijas |
| **Medición** | Lanzador · Fotopuerta · Cinta métrica | Tiro parabólico; tiempos, rapidez y periodo; distancias |

- Cuerda tensa: generador senoidal o de pulsos, extremo derecho fijo / libre / absorbente, botones de armónicos f₁…f₅, y se puede **pulsar arrastrando** un punto.
- Cubeta de ondas: dos fuentes (con desfase), una fuente, doble rendija o rendija simple; vista instantánea o de **intensidad media ⟨u²⟩**, con las direcciones teóricas superpuestas.

## 🧪 Experimentos guiados (20)

| Área | Experimentos (`?exp=`) |
|---|---|
| Mecánica | `caida_libre`, `tiro_parabolico`, `plano_inclinado`, `atwood`, `polea_movil`, `choques`, `cuna_newton`, `orbita` |
| Oscilaciones y Ondas | `pendulo_simple`, `masa_resorte`, `amortiguado`, `pendulo_doble`, **`ondas_estacionarias`**, **`pulso_reflexion`**, **`interferencia`**, **`doble_rendija`**, **`difraccion`** |
| Electromagnetismo | `coulomb`, **`lineas_campo`**, **`deflexion_electrica`**, **`ciclotron`**, **`selector_velocidades`** |

Resultados de validación (teoría → simulación): desviación en placas 1.000 → 0.999 m; ciclotrón r = 1.500 → 1.500 m y T = 3.142 → 3.142 s; selector v = E/B sin desviación; |E| = m·a/q exacto; pulso v = 10.00 → 9.99 m/s, reflejado invertido en extremo fijo y no invertido en libre; 4º armónico con λ = 3.500 m y 3 nodos internos; máximos de interferencia a 0° y 30° (teoría 0°, 30°).

## 👁 Visualizar · Telemetría

Capas activables desde el menú 👁 o con atajos de teclado. Una **leyenda en pantalla** muestra las capas activas con barras de escala en unidades físicas.

| Capa | Atajo | Comportamiento |
|---|---|---|
| Vectores **v** | V | Escala automática común (valores 1-2-5, con histéresis para que no salten); rótulos sólo si hay ≤ 3 cuerpos o en el seleccionado / señalado |
| Vectores **a** | A | Aceleración real Δv/Δt (incluye tensiones y normales). No se dibuja hasta que exista una medida válida (tras ▶) y se conserva al rebobinar |
| **Trayectorias** | T | Se desvanecen con la antigüedad (6 s) y marcan un punto cada 0.1 s (vista estroboscópica) |
| **Diagrama de cuerpo libre** | F | Masa seleccionada, la señalada con el puntero, o todas si son ≤ 4; escala de fuerzas común y rótulos sin solapamiento. La fuerza de vínculo (m·a − ΣF) sólo aparece con aceleración medida, sin falsas normales en t = 0 |
| **Líneas de campo E** | L | Integradas desde las cargas (nº ∝ \|q\|, de + a −), recalculadas al mover las fuentes con un límite de frecuencia |
| **Equipotenciales V** | E | Rotuladas en voltios, perpendiculares a las líneas; también entre las placas paralelas (V = 0 en la placa −) |
| Vectores de campo E | — | Malla de flechas en escala logarítmica |

### Interfaz limpia y minimalista

Menús, paneles y lienzo muestran sólo **nombres, controles y valores**; las explicaciones viven en los tooltips (`title`) y en la guía del experimento:

- Menús «Agregar», «Experimentos» y «Visualizar» sin subtítulos, etiquetas de área ni indicadores de atajo (el atajo aparece en el tooltip).
- Inspector sin notas «💡», sin filas de fórmulas/modelos y con interruptores sin subtítulos entre corchetes; sin insignias en las cabeceras.
- Telemetría con 4 filas esenciales; «Energía disipada», «Trabajo externo» y «Balance» aparecen sólo cuando hay disipación o trabajo externo.
- Lienzo: rótulos de objetos sin corchetes (sólo el valor), sin rótulos de comentario («Hoja finita», «Guía resorte», «Polea fija»), recuadros de instrumentos en una línea y leyenda reducida a las escalas de v, a y F.

### Rótulos legibles y sin obstrucciones (`js/lab_labels.js`)

Todo texto del lienzo (valores de objetos, lecturas de instrumentos, vectores, DCL, ejes, niveles de equipotenciales) se captura durante el dibujo y se ubica al final del fotograma:

- se dibuja **por encima** de cuerpos, conectores y vectores, con fondo blanco translúcido;
- tiene un **tamaño mínimo de 9 px en pantalla** a cualquier zoom;
- se **recoloca** alrededor de su punto de anclaje (anillos de hasta 220 px; 420 px para recuadros de instrumentos) para no tapar ni quedar tapado por cuerpos, conectores, vectores, paneles flotantes, la leyenda u otros rótulos, con **línea guía** si se desplaza;
- es **estable al animar**: conserva su posición mientras siga siendo aceptable (histéresis), permanece al menos 40 fotogramas en un sitio antes de volver a cambiar, busca primero huecos cercanos a donde estaba y se **desliza** (≤ 5 px por fotograma) en lugar de saltar; los rótulos homónimos se siguen por la cercanía de su anclaje y los secundarios se ocultan/muestran sólo tras 12 fotogramas seguidos. Medido en 17 experimentos con v, a y DCL activos: desplazamiento medio 0.2–0.8 px/fotograma y ningún salto > 7 px;
- los rótulos secundarios (marcas de ejes, niveles de equipotenciales, direcciones teóricas) se **omiten** si no caben; los de objetos ocultos bajo un panel o fuera de la vista también;
- cada cuerpo tiene un único rótulo (masa y carga juntas) y la leyenda de capas elige la zona más despejada.

Verificación (auditoría por fotograma en `renderer.labelAudit`): 22 experimentos + un montaje de usuario muy denso, animados con todas las capas activas → **0 rótulos en conflicto** en 1380 fotogramas a 1440×900 y en 660 fotogramas a 1024×768.

- **Fuentes del mapa de campo**: si hay cargas fijas o placas, se representa su campo (las cargas móviles actúan como cargas de prueba); si sólo hay cargas móviles, todas son fuentes.
- Las capas elegidas en modo libre se recuerdan en el navegador; cada experimento activa sus capas recomendadas.
- Telemetría ampliada: **energía disipada**, **trabajo de campos externos** (placas), balance **E_mec + E_dis − W_ext = constante** y **momento lineal p**; energías pequeñas en mJ.
- Parámetros globales nuevos: presets de gravedad (Tierra, Luna, Marte, Júpiter, 0 g), **coeficiente de restitución e**, **rozamiento con el suelo μ_k** y choques entre masas.
- Inspector (doble clic) para todos los objetos nuevos, y para las masas: carga, **condición inicial v₀ y θ₀**, aceleración, momento y densidad.

## 🔬 Correcciones físicas respecto al proyecto base

- **Tensión real de la cuerda**: T = impulso/(Δt·ppm) + carga radial (antes se multiplicaba por 60). En el péndulo da 21.99 N frente a 21.99 N teóricos.
- **Cuerda floja**: ya no anula la componente radial del peso (antes una masa con la cuerda floja «flotaba»).
- **Varillas con SHAKE/RATTLE**: proyección según la dirección al inicio del sub-paso; el péndulo doble conserva la energía (antes perdía ~17 % en 8 s).
- **Rozamiento del riel**: modelo de Coulomb estático/cinético que nunca invierte el movimiento.
- **Rozamiento con el suelo**: Coulomb (|Δv| = μ·J_n) en lugar de un factor 0.96 por sub-paso.
- **Cuerdas con SHAKE/RATTLE** (como las varillas) mientras están tensas: el péndulo de cuerda a 70° conserva la energía (antes perdía ~1.8 % en 10 s) y la tensión se obtiene del multiplicador de la restricción. La cuerda sólo se considera tensa al alcanzar su longitud (antes una banda de 0.5 px permitía que una bola «flotara»).
- **Reposo exacto sobre el suelo** (v = 0, sin el residuo ½·g·Δt) y rozamiento con el suelo calculado con el impulso normal completo.
- **Fotopuerta**: los instantes de entrada y salida del haz se interpolan dentro del sub-paso (tiempo de bloqueo exacto).
- **Balance energético**: el tirón impulsivo de cuerdas y varillas tras un choque se registra como energía disipada.
- Polea móvil: se añadió la polea fija de reenvío (en el original la cuerda tiraba de la masa de esfuerzo hacia abajo).
- Se corrigieron errores de interfaz: la variable `rf` sin definir en el inspector del riel, las coordenadas del cursor vacías y la grabación en vivo de la tabla (hoy desactivada).
- **Cuerda tensa**: la ecuación de onda se integra con número de Courant **C = v·Δt/Δx = 1 exacto** (acumulador de tiempo propio), con el que el esquema reproduce exactamente la solución de d'Alembert: los pulsos no se deforman ni dejan rizado, las resonancias caen en f_n = n·v/2L, el extremo absorbente no refleja y la energía discreta se conserva exactamente con γ = 0. El amortiguamiento se discretiza de forma centrada (estable para cualquier γ) y la llegada del pulso se interpola dentro del paso.
- **Ondas estacionarias**: el experimento arranca ya en el régimen estacionario forzado (solución analítica con k complejo), con un generador de amplitud pequeña y poco amortiguamiento, y 160 segmentos para que los nodos caigan sobre la malla: los nodos están en 1.75 / 3.50 / 5.25 m (teoría λ/2 = 1.75 m) y se mueven 0.6 px frente a 28.6 px de los vientres (antes ≈ 3 px frente a 12–30 px, con un transitorio de 20 s).
- La fuerza magnética se integra como **rotación exacta de la velocidad** (método de Boris): no realiza trabajo y la rapidez se conserva.

Los 14 experimentos se validaron numéricamente frente a sus fórmulas teóricas (diferencias < 1 % salvo los efectos de amplitud o los transitorios que la propia guía explica).

## 🗂 Estructura

- `js/lab_entities.js` — Amortiguador, carga fija, astro, lanzador, tanque de fluido, fotopuerta, cinta métrica, placas paralelas y campo magnético.
- `js/lab_waves.js` — Cuerda tensa y cubeta de ondas.
- `js/lab_physics.js` — Coulomb, Lorentz, campo uniforme, gravitación, empuje/arrastre, choques, energías potenciales, líneas de campo, potencial y desglose de fuerzas.
- `js/lab_renderer.js` — Dibujo esquemático de los nuevos objetos y capas didácticas.
- `js/lab_labels.js` — Capa de rótulos: ubicación sin solapamientos, tamaño legible y auditoría.
- `js/experiments.js` — Catálogo de experimentos con teoría y comparación en vivo.
- `js/graph.js` — Gráfica en tiempo real (desactivada, ver Ideas a futuro).
- `js/features.js` — Interruptores de funciones (tabla y gráfica).
- `js/lab_ui.js` — Menús, guía, parámetros y secciones del inspector.
- Archivos base ampliados: `entities.js`, `physics.js`, `renderer.js`, `input.js`, `table.js`, `main.js`, `index.html`, `style.css`, `build.js`.

## ✅ Verificación física automática

```bash
node tests/physics_validation.mjs      # 87 comprobaciones: cada objeto creable frente a su ley física
node tests/experiments_validation.mjs  # 44 comparaciones teoría–simulación de los experimentos guiados
```

`physics_validation.mjs` construye cada objeto con los parámetros del menú «Agregar» y compara lo medido con la teoría (tolerancia explícita en cada línea): caída libre y tiro, amortiguamiento viscoso, rozamiento y rebote con el suelo, choques frontales y oblicuos (momento y energía), resorte (periodo, equilibrio, masa reducida, péndulo elástico), amortiguador, varilla, cuerda (tensión, cuerda floja), poleas fijas y móvil, riel (rozamiento estático, topes, resorte), riel motorizado, astro (Kepler: L, E y T), Coulomb (magnitud, signo, 3ª ley, órbita), placas (trabajo), campo magnético (radio, periodo, sentido, |v| = cte), lanzador, fotopuerta, cinta métrica, cuerda tensa (rapidez, modo fundamental, energía, extremo absorbente), cubeta (λ = c/f), reproducibilidad, rebobinado y nivel cero de E_p.

## 💡 Ideas a futuro

**Extracción de datos** (código conservado, desactivado en `js/features.js`):

- **Tabla de datos temporales** (`js/table.js`): muestreo a saltos Δt configurables, grabación en vivo, tabulación retroactiva desde el historial y exportación CSV.
- **Gráfica en tiempo real** (`js/graph.js`): cualquier magnitud frente a t, con una segunda serie de comparación y recorte al rebobinar.

Para reactivarlas: poner `dataTable: true` y/o `liveGraph: true` en `js/features.js` y ejecutar `node build.js`.
