# Laboratorio de Física 2D

Simulador interactivo en 2D orientado a la experimentación y enseñanza de conceptos fundamentales de física clásica, electromagnetismo y fenómenos ondulatorios. Diseñado con interfaz de plano técnico, integración simpléctica (Velocity Verlet) y herramientas de análisis en tiempo real.

---

## Ejecución

El proyecto puede ejecutarse directamente en el navegador o mediante un servidor HTTP local:

```bash
# Servidor local con Node.js
node server.js
```

Por defecto el servidor inicia en `http://localhost:8080/`.

Para compilar los módulos de `js/` en `bundle.js`:

```bash
node build.js
```

También es posible cargar experimentos específicos añadiendo el parámetro `exp` a la URL:
`http://localhost:8080/?exp=pendulo_simple`

---

## Características principales

- **Mecánica clásica:** cuerpos puntuales, apoyos fijos, poleas ideales (fijas y móviles), rieles con rozamiento de Coulomb y topes elásticos, rieles motorizados y campos gravitatorios centrales (órbitas de Kepler).
- **Conectores mecánicos:** resortes lineales (ley de Hooke), amortiguadores viscosos, varillas rígidas y cuerdas inelásticas resueltas mediante algoritmos de dinámica basada en posiciones (PBD).
- **Electromagnetismo:** cargas fijas y móviles (fuerza de Coulomb), placas con campo eléctrico uniforme y regiones con campo magnético transversal (fuerza de Lorentz integrada mediante el algoritmo de Boris).
- **Ondas:** simulación 1D de cuerda tensa con solución exacta por diferencias finitas (condición de Courant C = 1) y cubeta de ondas 2D para estudio de reflexión, refracción, difracción e interferencia.
- **Instrumentación:** lanzador de proyectiles con ajuste de ángulo y velocidad, fotopuertas con cálculo de tiempo de bloqueo y cinta métrica.
- **Visualización didáctica:** vectores de velocidad y aceleración en escala normalizada, diagramas de cuerpo libre (DCL), líneas de campo eléctrico y curvas equipotenciales.
- **Control temporal:** simulación en tiempo real, pausa interactiva con conservación estricta de ligaduras y rebobinado fotograma a fotograma.

---

## Experimentos guiados

El simulador incluye 20 montajes preconfigurados organizados por área:

### Mecánica
- Caída libre y tiro vertical (`caida_libre`)
- Tiro parabólico (`tiro_parabolico`)
- Plano inclinado con rozamiento (`plano_inclinado`)
- Máquina de Atwood (`atwood`)
- Polipasto con polea móvil (`polea_movil`)
- Choques elásticos e inelásticos en 1D (`choques`)
- Cuna de Newton (`cuna_newton`)
- Órbitas gravitatorias y leyes de Kepler (`orbita`)

### Oscilaciones y Ondas
- Péndulo simple (`pendulo_simple`)
- Sistema masa-resorte (`masa_resorte`)
- Oscilador armónico amortiguado (`amortiguado`)
- Péndulo doble caótico (`pendulo_doble`)
- Ondas estacionarias y armónicos (`ondas_estacionarias`)
- Reflexión y transmisión de pulsos (`pulso_reflexion`)
- Interferencia de dos fuentes puntuales (`interferencia`)
- Experimento de la doble rendija de Young (`doble_rendija`)
- Difracción por rendija simple (`difraccion`)

### Electromagnetismo
- Ley de Coulomb y equilibrio electrostático (`coulomb`)
- Líneas de campo y superficies equipotenciales (`lineas_campo`)
- Deflexión de partículas en placas paralelas (`deflexion_electrica`)
- Movimiento en ciclotrón (`ciclotron`)
- Selector de velocidades de Wien (`selector_velocidades`)

---

## Validación física

El proyecto incluye suites de pruebas automáticas para comprobar la precisión numérica del motor frente a las soluciones analíticas:

```bash
# Validación de leyes físicas fundamentales
node tests/physics_validation.mjs

# Validación de los experimentos guiados
node tests/experiments_validation.mjs
```

---

## Estructura del código

- `index.html`: Estructura de la interfaz gráfica y paneles del simulador.
- `style.css`: Estilos visuales con estética de plano técnico.
- `server.js`: Servidor HTTP básico sin dependencias externas.
- `build.js`: Script de empaquetado que genera `bundle.js`.
- `js/`:
  - `vector.js`: Operaciones de álgebra vectorial 2D.
  - `physics.js`: Motor de integración física, ligaduras y resolvedores.
  - `entities.js`: Definición de cuerpos, resortes, varillas y cuerdas.
  - `lab_entities.js`: Entidades de electromagnetismo, instrumentos y campos.
  - `lab_waves.js`: Simulador de ondas 1D y 2D.
  - `renderer.js`: Renderizado en lienzo 2D y capas vectoriales.
  - `lab_renderer.js`: Dibujo de líneas de campo, equipotenciales y diagramas.
  - `lab_labels.js`: Sistema de posicionamiento y legibilidad de rótulos.
  - `input.js`: Control de eventos de ratón, gestos táctiles y selección.
  - `experiments.js`: Definición y parámetros de los experimentos predeterminados.
  - `main.js`: Bucle de animación y control general de la aplicación.
- `tests/`: Pruebas de integración numérica y contraste con modelos analíticos.
