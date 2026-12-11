# Laboratorio de Física 2D

Simulador interactivo en 2D orientado a la experimentación y enseñanza de conceptos fundamentales de física clásica, electromagnetismo y fenómenos ondulatorios. Diseñado con interfaz de plano técnico, integración simpléctica (Velocity Verlet) y herramientas de análisis en tiempo real.

---

## Primeros pasos (para estudiantes y docentes)

1. **Elegir un experimento:** menú *Experimentos*. Cada uno trae su montaje, una guía con el objetivo, la teoría y los pasos, y una tabla que compara la teoría con lo que se mide.
2. **Armar un montaje propio:** menú *Agregar*. Se elige un objeto y se toca la hoja para colocarlo; los conectores (resortes, varillas, cuerdas) se tienden de un objeto a otro. Doble clic o doble toque sobre un objeto abre su ventana para cambiar sus valores.
3. **Controlar el tiempo:** reproducir, pausar, avanzar o rebobinar fotograma a fotograma, y ↺ para volver al estado inicial. En pausa se puede mover el montaje.
4. **Medir:** botones de *tabla* y *gráfica* en la barra; se elige el objeto y las magnitudes. Se exportan a CSV (hoja de cálculo) o PNG.
5. **Guardar o compartir:** *Experimentos → Archivo* guarda el montaje en un archivo `.phys` o crea un enlace para enviarlo.
6. **Circuitos:** el selector *Laboratorio | Circuitos* (arriba a la izquierda) abre el espacio de circuitos, con su propio tutorial interactivo.
7. **Guía y ayuda:** el botón del libro abre la guía del experimento cargado (teoría y modelo matemático); el botón «?» hace un recorrido breve por la interfaz; el engranaje abre los ajustes (idioma, tema, precisión).

---

## Ejecución

El proyecto puede ejecutarse directamente en el navegador o mediante un servidor HTTP local:

```bash
# Servidor local con Node.js
node server.js
```

Por defecto el servidor inicia en `http://localhost:8080/` y sólo acepta conexiones de este equipo; para probar desde otro dispositivo de la red: `HOST=0.0.0.0 node server.js` (no lo dejes así en redes públicas). No sirve archivos ocultos (`.git`, `.env`…) ni nada fuera de la carpeta del proyecto.

Para compilar los módulos de `js/` en `bundle.js`:

```bash
node build.js
```

También es posible cargar experimentos específicos añadiendo el parámetro `exp` a la URL:
`http://localhost:8080/?exp=pendulo_simple`

---

## Publicación web (Cloudflare Workers)

La web es estática: `npm run build:www` genera `www/` (código minificado, estilos, manifiesto, iconos, `_headers` y `robots.txt`). Se publica como Worker de Cloudflare con archivos estáticos en `physics-sandbox.camilobueno2020.workers.dev`, y Cloudflare la compila y publica sola en cada push a GitHub.

- `wrangler.jsonc` indica el nombre del Worker (`physics-sandbox`) y que sólo se sube la carpeta `www/`.
- `npx wrangler deploy` (el comando de despliegue de Cloudflare) ejecuta antes `npm run build:www` por su cuenta (`build.command` en `wrangler.jsonc`), y además `npm run build` (el comando de compilación del panel) ya genera `www/`: basta con cualquiera de los dos. Para compilar sólo `bundle.js` en desarrollo: `npm run build:bundle` o `node build.js`. Node 22 (`.nvmrc`).
- Comprobar la configuración sin publicar: `npx wrangler deploy --dry-run`.
- Seguridad de la web: `web/_headers` aplica una política de contenido estricta (CSP: sólo código y estilos propios, sin scripts externos ni en línea), `nosniff`, política de referencias y permisos (sin cámara, micrófono, ubicación ni pagos). Si se activa en Cloudflare algún servicio que inyecte scripts (analítica, etc.), hay que permitirlo en la CSP.
- `web/_headers`: cabeceras de seguridad básicas y caché (la página se revalida siempre; `bundle.js` y `style.css` se guardan un día y se renuevan antes porque `index.html` los pide con `?v=labNN`, que hay que subir en cada cambio). No bloquea que la web se inserte en otras páginas (Moodle, Classroom).
- Dominio propio: en el panel de Cloudflare, en el Worker `physics-sandbox`, *Settings → Domains & Routes → Add → Custom domain*.
- Los iconos `.png` de `assets/icons/` y de `android/app/src/main/res/` deben estar en el repositorio (el `.gitignore` los exceptúa); sin ellos la compilación falla.

---

## Aplicación Android

La app se empaqueta con [Capacitor](https://capacitorjs.com): la misma web, minificada, dentro de una app nativa que funciona sin conexión. Requiere Node.js, JDK 21 y el Android SDK (`ANDROID_HOME`, o `android/local.properties` con `sdk.dir=...`).

```bash
npm install            # Capacitor y esbuild (una sola vez)
npm run android:apk    # genera www/, sincroniza y compila el APK de depuración
```

El APK de depuración queda en `android/app/build/outputs/apk/debug/app-debug.apk`.

- `npm run build:www` — sólo genera `www/` (bundle y CSS minificados, manifiesto e iconos).
- `npx cap open android` — abre el proyecto en Android Studio.
- La app gira libremente (`fullSensor`): en vertical la barra de herramientas se compacta en una fila y la vista se ajusta al contenido; los iconos están en `assets/icons/`.
- Exportar tablas (CSV) y gráficas (CSV, PNG) en la app: el WebView de Android no descarga archivos, así que se usan los plugins oficiales `@capacitor/filesystem` y `@capacitor/share`. El archivo se guarda en *Documentos/LaboratorioFisica* (visible en la app Archivos; en Android 9 o anterior se pide permiso de almacenamiento) y se abre el menú de compartir para enviarlo a Drive, correo, WhatsApp o guardarlo en otra carpeta. En la web la descarga sigue igual.
- `package.json` fuerza `tar@^8` (`overrides`) para la herramienta de línea de comandos de Capacitor, que aún pide la 7 con avisos de seguridad; no forma parte de la app ni de la web.

### Optimización para móviles

- El lienzo se dibuja como máximo a 2× la densidad de píxeles (en pantallas 3× ahorra ~55 % de píxeles sin pérdida visible).
- En pausa y sin interacción, no se redibuja (0 fotogramas por segundo en reposo: menos batería).
- Gestos táctiles: un dedo usa la herramienta activa; dos dedos hacen zoom (pellizco) y desplazan la vista.
- En pantallas pequeñas o bajas los paneles arrancan minimizados y, al abrirse, se ajustan a la pantalla y se desplazan por dentro.
- El bundle minificado pasa de 631 KB a 337 KB. Sin recursos externos: funciona sin conexión.

---

## Características principales

- **Mecánica clásica:** cuerpos puntuales, apoyos fijos, poleas ideales (fijas y móviles), rieles con rozamiento de Coulomb y topes elásticos, rieles motorizados y campos gravitatorios centrales (órbitas de Kepler).
- **Conectores mecánicos:** resortes lineales (ley de Hooke), amortiguadores viscosos, varillas rígidas y cuerdas inelásticas resueltas mediante algoritmos de dinámica basada en posiciones (PBD).
- **Electromagnetismo:** cargas fijas y móviles (fuerza de Coulomb), placas con campo eléctrico uniforme y regiones con campo magnético transversal (fuerza de Lorentz integrada mediante el algoritmo de Boris).
- **Ondas:** simulación 1D de cuerda tensa con solución exacta por diferencias finitas (condición de Courant C = 1) y cubeta de ondas 2D para estudio de reflexión, refracción, difracción e interferencia.
- **Instrumentación:** lanzador de proyectiles con ajuste de ángulo y velocidad, fotopuertas con cálculo de tiempo de bloqueo y cinta métrica.
- **Visualización didáctica:** vectores de velocidad y aceleración en escala normalizada, diagramas de cuerpo libre (DCL), líneas de campo eléctrico y curvas equipotenciales. Las flechas no parpadean al moverse rápido: la escala se basa en el máximo reciente (se olvida en ≈ 4 s), la aceleración mostrada se suaviza levemente y aparecen/desaparecen con histéresis.
- **Hoja infinita (reversible):** por defecto la hoja no tiene bordes ni suelo; la vista se desplaza y aleja libremente (zoom mínimo 20 %) y la cuadrícula, los ejes, los mapas de campo y las guías se extienden por toda la vista. El origen de coordenadas arranca centrado. Una masa que se pierde en el vacío (a más de 40 m de la escena) se elimina con sus conectores para que no siga interactuando; al reiniciar o rebobinar vuelve a su sitio. Lo que depende del suelo (reposo, rozamiento y rebote contra el suelo) sólo existe en la hoja finita; el tiro parabólico mide el tiempo de vuelo y el alcance al volver a la altura de la boca en ambas hojas (y, en la finita, también hasta el suelo). Se cambia en *Referencia → Hoja (Finita / Infinita)*; al volver a la finita, los objetos que quedaron fuera se traen dentro de sus bordes. El modo inicial se define en `js/features.js` (`infiniteSheet`) y la elección se recuerda en el navegador.
- **Valores con teclado:** cada barra reguladora (ventanas de objetos, parámetros globales, escala) tiene al lado un campo para escribir el valor exacto (Enter para aplicar, Esc para cancelar), en las mismas unidades que muestra (las longitudes en metros). La cinta métrica admite longitud y ángulo exactos.
- **Poleas:** el sentido en que la cuerda abraza cada polea se fija al tenderla; si las masas se cruzan, los tramos se cruzan en X en vez de saltar al otro lado de la polea (antes las masas se intercambiaban).
- **Sonda de la cuerda tensa:** el punto naranja marca dónde se mide y(t); muestra su elongación («sonda y = … m», con una línea punteada desde el reposo), se arrastra a lo largo de la cuerda o se ubica en la ventana de la cuerda («Posición de la sonda»), y es la columna «y en la sonda» de la tabla de datos.
- **Ángulos en grados o radianes:** en la tabla y en la gráfica, «Ángulos: Grados (°) / Radianes / × π rad» cambia la unidad del ángulo θ (en múltiplos de π la tabla muestra fracciones exactas como π/9 y el eje de la gráfica marca 0.05π, 0.10π…; el CSV guarda el número sin π para que Excel lo trate como número) (y lo ya registrado se convierte; la elección es común a ambos paneles y se recuerda). Sólo aparece cuando el ángulo se está usando: como curva o eje X en la gráfica, o como columna incluida en la tabla.
- **Velocidad y aceleración con signo:** además de la rapidez |v|, los péndulos ofrecen v_t (velocidad tangencial), ω, a_t (aceleración tangencial) y a_c = v²/r, con signo positivo en el sentido en que crece θ; los rieles ofrecen v_s y a_s a lo largo del riel, y las masas v_x, v_y, a_x, a_y (eje Y hacia arriba). La aceleración medida se refiere al instante mostrado (derivada hacia atrás de 2.º orden dentro del fotograma): en el péndulo a_t = −g·sen θ con error < 0.001 m/s².
- **Gráfica en tiempo real:** botón de gráfica en la barra. Elige el objeto, las magnitudes del eje Y en desplegables como el del eje X (hasta cuatro curvas con «+ Añadir curva», cada una con su color) y la magnitud del eje X: el tiempo u otra cualquiera (p. ej. v frente a x o E frente a θ). Al abrirla se dibuja lo ya simulado y sigue en vivo; se recorta al rebobinar y se vacía al reiniciar. Desde la propia gráfica se exportan los datos graficados como tabla CSV de puntos clave bien espaciados para graficar en Excel (t, eje X y cada curva): inicio y final, los ceros exactos, los máximos y mínimos, los dos lados de cada choque y puntos medios a intervalos iguales entre ellos (ningún hueco mayor que 1/24 de la duración) y la gráfica como imagen PNG con título y leyenda.
- **Sistemas y objetos con nombre (tabla y gráfica):** la lista «Objeto» se agrupa en *General* (todo el conjunto), *Sistemas* (grupos de masas unidas por cuerdas, varillas, resortes o poleas, nombrados por su tipo: péndulo, péndulo doble, masa–resorte, máquina de Atwood…), *Objetos*, *Conectores* e *Instrumentos*. Los repetidos se numeran de izquierda a derecha (Masa 1, Masa 2…) o usan su rótulo (m₁, q₂). Cada sistema tiene su energía (cinética, potencial y mecánica), momento, centro de masas y rapidez media, y lo que se mide se resalta en el lienzo con su nombre.
- **Tabla de datos:** botón de tabla en la barra. Elige el objeto (sistema, una masa, un resorte, un péndulo, una cuerda…) y el salto Δt; graba en vivo mientras corre la simulación o tabula el historial ya grabado. En «Magnitudes a medir» se eligen las columnas (se recuerda por tipo de objeto); las masas ofrecen posición, velocidad, aceleración medida (a = Δv/Δt) y energías, los resortes incluyen también la energía gravitatoria para que la mecánica se conserve en un resorte vertical. «Copiar» la deja lista para pegar en una hoja de cálculo; «Exportar CSV» la descarga (en el móvil abre el menú de compartir).
- **Ventanas minimizadas como burbujas:** al minimizar un panel (—) queda una burbuja circular con su icono, como las vistas emergentes de las apps móviles; se arrastra a cualquier lugar y un toque la vuelve a abrir, ajustada a la pantalla.
- **Recorrido breve (botón «?»):** diez tarjetas cortas que resaltan cada parte de la interfaz (agregar, experimentos, hoja, borrar, visualizar, referencia, control del tiempo, paneles); se avanza con Siguiente / Atrás o con las flechas y se cierra con Esc. La guía del experimento tiene su propio botón (libro) en la barra superior.
- **Guía breve** (`FEATURES.compactGuide`, reversible): la guía de cada experimento, en el laboratorio y en Circuitos, muestra sólo el fundamento teórico y el modelo matemático: el *modelo general* (ecuaciones y solución) y el modelo *con los valores usados*. Se abre con el botón del libro de la barra superior, sin pasar por el recorrido. Con `compactGuide: false` (y `node build.js`) vuelven el objetivo, la tabla teoría vs. medición, la actividad sugerida y el acceso desde «Ver guía del experimento» del recorrido; las funciones `live` de cada experimento se conservan (las usan las pruebas).
- **Objetos fáciles de tocar:** las regiones de campo (placas E y campo B) se seleccionan, editan, mueven o borran desde cualquier punto de su interior, no sólo desde el borde; las tolerancias de clic crecen al alejar la vista y con el dedo, y si dos objetos se superponen cada doble clic en el mismo lugar pasa al siguiente.
- **Trayectorias a elección:** cada masa tiene en su ventana el interruptor «Trayectoria» para mostrar u ocultar la suya; *Visualizar → Trayectorias* (o la tecla T) las pone todas o las quita todas, y se marca a medias cuando sólo algunas están activas.
- **Fijar una masa en el espacio:** en la ventana de la masa (doble clic), «📌 Fijar» la deja inmóvil como un soporte, conservando su masa y su carga (una masa cargada fija actúa como fuente del campo). Se marca con un anillo punteado.
- **Guías de alineación:** al colocar o arrastrar objetos aparecen líneas punteadas temporales y el objeto se ajusta exactamente a la x o la y de otros objetos visibles en pantalla, como en Word o PowerPoint. Si queda entre otros dos objetos, se centra en el punto medio (en horizontal, en vertical o en la línea que los une) y muestra con cotas las dos distancias iguales. Mantener Alt pulsado desactiva el ajuste.
- **Deshacer / rehacer:** botones ↶ ↷ abajo a la izquierda (Ctrl+Z, Ctrl+Y o Ctrl+Shift+Z). Cada edición del montaje (colocar, mover, conectar, borrar, cambiar un valor, limpiar el lienzo, cargar un experimento o abrir un archivo) guarda una foto en el formato `.phys` (hasta 80); correr la simulación no agrega pasos. Si se deshace el borrado de un objeto de un experimento, el experimento vuelve con su guía.
- **Archivos de montaje `.phys`:** *Experimentos → Archivo → Guardar (.phys)* guarda el montaje en su estado inicial (el de ↺): todos los objetos con sus parámetros, la hoja, la escala, la gravedad y demás parámetros globales, el sistema de referencia, la vista y las capas visibles. *Abrir…* (o arrastrar el archivo sobre la hoja; Ctrl+S / Ctrl+O) lo reconstruye. Si el archivo viene de un experimento guiado y conserva su estructura, se abre como ese experimento (con su guía y su comparación teoría–medición) con los valores guardados. En la app Android se guarda en *Documentos/LaboratorioFisica* y se abre con el selector de archivos del sistema. El formato es JSON legible (`format: "phys"`, `version: 1`; ver `js/scene_io.js`); los archivos de versiones futuras se rechazan con un aviso. `tests/scene_io_validation.mjs` guarda y reabre cada experimento y modo y comprueba que la simulación siga exactamente igual.
- **Barras de energía:** bajo la telemetría, *Ec* (cinética), *Ep* (potencial total: gravitatoria + elástica + eléctrica + gravitación + empuje), *Q* (disipada, si la hay), *W* (trabajo externo, si lo hay) y *Total* = Ec + Ep + Q − W, con una línea discontinua en su nivel. Ep va en una sola barra porque lo que garantiza la física es Ec + Ep = constante: la barra Ec sube exactamente lo que baja Ep (por separado, la gravitatoria y la elástica de un resorte vertical cambian a la vez y no son opuestas a Ec); su desglose aparece en texto. El cero de Ep depende del nivel de referencia, por eso puede ser negativa. `tests/energy_bars_validation.mjs` comprueba con experimentos reales (con y sin gravedad, con pérdidas) que el Total se conserva y que el máximo de Ec coincide con el mínimo de Ep. Todo está en `js/energy_bars.js`; se quita con `FEATURES.energyBars = false` en `js/features.js` (y `node build.js`).
- **Compartir por enlace:** *Experimentos → Archivo → Compartir enlace* crea un enlace a la web con el montaje dentro (tras `#m=`, en JSON comprimido con deflate y base64url; un montaje típico ocupa menos de 1 000 caracteres). En el teléfono abre el menú de compartir; en el ordenador lo copia al portapapeles. Quien lo abre ve el mismo montaje (con su guía, si viene de un experimento). Lo que va tras `#` no se envía al servidor, así que el montaje no pasa por ningún sitio intermedio. La app Android y las copias locales generan enlaces a la web pública. Los montajes que llegan por enlace o archivo se validan: se rechazan los dañados o enormes, y se ignoran los valores que no tienen el tipo esperado o intentan sustituir métodos.
- **Oscilador de Lissajous (sólo en el experimento `lissajous`):** une un centro fijo con una masa mediante dos pares de resortes perpendiculares que se deslizan sobre las guías de un marco (F_x = −k_x·x y F_y = −k_y·y, independientes). La figura sigue x(t) = A·f(ω_x t + δ), y(t) = B·g(ω_y t) y en su ventana «Figuras de Lissajous» (doble clic o doble toque en cualquier parte) se elige seno o coseno en cada eje —las únicas funciones armónicas, las que producen los resortes; cos u = sen(u + π/2)— y se ajustan ω_x y ω_y (barras exactas, k = m·ω²), la relación p : q con botones −/+ (ω_y = ω_x·q/p; indica si la figura es cerrada o abierta y su periodo), el desfase δ con un dial circular (pasos de π/24, rótulos cada π/4 que se eligen con un toque, flechas del teclado) y las amplitudes A y B; una vista previa dibuja la curva teórica completa con la posición actual. Cada cambio vuelve a empezar la figura desde t = 0 y la energía se conserva. Es un solo objeto: la masa y el centro no se editan ni se arrastran por separado, y borrarlo quita el conjunto. El experimento `lissajous` compara en vivo ω_x, ω_y, su relación, δ, A y B medidos con los fijados.
- **Colocación continua:** al elegir un objeto en *Agregar* se pueden colocar tantos como se quiera (y los conectores siguen uniendo pares) hasta pulsar la mano o Esc.
- **Configuración (botón de engranaje):** colocación continua, guías de alineación y centrado entre objetos (cada uno se activa por separado), precisión del cálculo (Rápida 8 / Normal 16 / Alta 32 subpasos por fotograma) e idioma. Se guarda en el navegador (`lab.settings`, `lab.lang`) y «Restablecer ajustes» vuelve a los valores de fábrica. La hoja finita/infinita sigue en *Referencia* y la unidad de los ángulos en la tabla y la gráfica.
- **Idioma español / inglés:** *Configuración → Idioma* cambia toda la interfaz al momento, sin recargar ni perder el montaje: menús, ventanas, recorrido, guías y teoría de los experimentos, tabla, gráfica, rótulos del lienzo y cabeceras de los CSV exportados. `js/i18n.js` traduce lo que llega a la pantalla (textos, atributos y texto del lienzo) con el diccionario `js/i18n_en.js` (español → inglés); las cifras valen como comodín y `{$}` captura texto variable. Para añadir un texto nuevo basta con agregar su par al diccionario.
- **Control temporal:** simulación en tiempo real, pausa interactiva con conservación estricta de ligaduras y rebobinado fotograma a fotograma.

---

## Experimentos guiados

El laboratorio principal incluye 22 montajes preconfigurados organizados por área (los 11 de Circuitos están en [su sección](#circuitos-espacio-aparte)). Hay uno más, el principio de Arquímedes (`arquimedes`), desactivado (`disabled: true` en `js/experiments.js`) porque los fluidos quedan fuera del alcance actual.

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
- Masas acopladas y modos normales (`masas_acopladas`): de 2 a 8 masas unidas por resortes (cadena horizontal entre dos paredes; los resortes tienen el eje Y bloqueado, con su guía punteada, así que las masas sólo se mueven a lo largo del eje y cambiar la gravedad no descoloca el montaje), por cuerdas (cadena colgante) o por cuerdas y resortes (péndulos acoplados). Se arranca en un modo normal puro o desplazando sólo m₁, y se compara el periodo medido con el de cada modo. En la cadena colgante la amplitud es la mayor que sigue siendo lineal en cada modo (θ ≈ 0.2/√(ω²l/g) entre tramos, hasta 17°, con un error del periodo ≤ 2 %; con más, la cuerda se afloja y el periodo cambia) y cada masa deja su rastro, que marca la forma del modo. **Orientación de los resortes** (`FEATURES.coupledOrientation`, reversible): el parámetro «Orientación» pone la cadena de resortes en vertical, entre techo y suelo, con el eje X bloqueado; la gravedad sólo baja el equilibrio (y_J = m·g·J(N+1−J)/2k) y las frecuencias no cambian. Con cuerdas, «Horizontal» monta una cuerda tensa entre dos paredes con N cuentas que oscilan arriba y abajo (modos de una cuerda de guitarra con cuentas, ω_n = 2·√(T/(m·a))·sen(nπ / 2(N+1))): cada tramo es un `Spring` con `taut: true` (se dibuja como cuerda) y longitud natural 0, así que la fuerza transversal es exactamente (T/a)·Δy con T = k·a; la tensión se elige para que la flecha por el peso no pase de 0.15 m. Con `coupledOrientation: false` (y `node build.js`) desaparece el parámetro y quedan la cadena de resortes horizontal y la colgante de cuerdas
- Figuras de Lissajous con un oscilador 2D (`lissajous`)
- Cuerda tensa (`cuerda_tensa`): ondas estacionarias y armónicos con el generador senoidal; rapidez y reflexión de un pulso (extremo fijo, libre o absorbente) con el generador de pulso
- Cubeta de ondas (`cubeta_ondas`): interferencia de dos fuentes, doble rendija de Young, difracción por una rendija y una fuente y fuente en movimiento: los frentes se apiñan delante, λ = (c − v)/f, y se separan detrás, λ = (c + v)/f, con las longitudes de onda medidas sobre el eje; si v > c aparece el cono de Mach (senθ = c/v)

En los experimentos con varios modos (cuerda tensa, cubeta de ondas) el modo se elige en la ventana del instrumento; al cambiarlo se aplican sus valores recomendados y la comparación teoría–medición se adapta. `tests/experiments_validation.mjs` verifica cada modo por separado.

**Parámetros propios de un experimento:** un experimento puede declarar `params` en `js/experiments.js` (elecciones con botones o un número entre un mínimo y un máximo). Aparecen en una ventana propia con el nombre del experimento (`#exp-params-panel`, título `paramsTitle`), separada de los parámetros globales, sólo mientras ese experimento está cargado: se abre a la izquierda bajo la telemetría, o a su lado si no cabe debajo, y la sigue cuando cambia de alto hasta que se arrastra (en el teléfono, como burbuja), se arrastra y se minimiza como las demás. Cada cambio vuelve a montar el experimento con `build(engine, params)`. Un parámetro con `visible(p)` se oculta cuando no aplica. Con `paramsFromData(data)` el experimento deduce sus parámetros de un montaje guardado (número de masas, tipo de acoplamiento), así que los archivos `.phys`, los enlaces y deshacer lo recuperan con su guía. Hoy lo usa `masas_acopladas` (acoplamiento, orientación de los resortes, número de masas y condición inicial); `experiments_validation.mjs` prueba variantes de sus parámetros y `scene_io_validation.mjs` que un archivo guardado los recupera.

**Modelo matemático** (`FEATURES.mathModels`, reversible): cada experimento del laboratorio y de Circuitos tiene su modelo en `js/models.js` y `js/circuit_models.js`. La guía muestra la sección *Modelo matemático*: con la guía breve, el modelo general (ecuaciones y solución) y el modelo con los valores usados; con la guía completa, además, variables e hipótesis. Los valores usados son los del montaje en t = 0 (se recalculan al cargar, reiniciar o rebobinar al principio). La gráfica dibuja esa solución como línea discontinua del color de cada magnitud, frente a t, y la prolonga un poco por delante de lo medido (predicción); vale sólo hasta donde vale el modelo (suelo, paredes, choque, salida del campo). Las soluciones son analíticas: el péndulo simple usa la solución exacta con funciones elípticas de Jacobi, la órbita la ecuación de Kepler y las cargas en campos E y B el movimiento con deriva E/B más giro de ciclotrón. Donde no hay solución cerrada (péndulo doble, líneas de campo, ondas) el modelo lo dice y, si se conserva algo (la energía), lo dibuja. En Circuitos, la gráfica de «Datos» dibuja la curva del modelo para los ejes elegidos (por ejemplo V frente a I, V₂ frente a R₂ o V_C frente a t) con el resto del circuito como está. `tests/models_validation.mjs` compara cada curva con la simulación. Con `mathModels: false` (y `node build.js`) desaparecen la sección y las curvas.

### Electromagnetismo
- Ley de Coulomb y equilibrio electrostático (`coulomb`)
- Capacitor de placas paralelas y capacímetro digital (`capacitancia`): C = κ·ε₀·A/d con área (1000–50000 mm²), separación (0.5–10 mm) y seis dieléctricos (aire, mica, papel, parafina, porcelana, vidrio). El capacímetro de 3½ dígitos tiene una perilla de escala (200 pF–200 µF, «1» = fuera de escala) que se gira arrastrándola, con la rueda del ratón, con un clic (siguiente escala) o tocando la marca deseada y el κ de cada material varía ±4 % en cada carga de página, como las muestras reales, para medirlo
- Líneas de campo y superficies equipotenciales (`lineas_campo`)
- Deflexión de partículas en placas paralelas (`deflexion_electrica`)
- Movimiento en ciclotrón (`ciclotron`)
- Selector de velocidades de Wien (`selector_velocidades`)

---

## Interfaz

### Estilo minimalista
Toda la página usa el aspecto del espacio de circuitos: botones sin caja (el borde aparece al pasar el ratón y el activo va en negro), barra superior sólo con iconos (también los menús «Agregar» y «Experimentos», en los dos espacios; su nombre queda en la descripción emergente), separadores finos y, en los menús, un símbolo de trazo fino para cada objeto y cada experimento, como en un esquema técnico. Está en `js/ui_minimal.js` y en el bloque «ESTILO MINIMALISTA» de `style.css` (todo bajo `body.ui-min`); `FEATURES.minimalUI = false` (y `node build.js`) devuelve el aspecto anterior.

### Modo oscuro
En **Ajustes → Tema**: Claro, Oscuro o Sistema (sigue al sistema operativo). El modo oscuro invierte la página entera y gira el tono 180° (`html.theme-dark` en `style.css`), así los lienzos también se oscurecen y los colores conservan su tono. Se guarda con los demás ajustes.

---

## Circuitos (espacio aparte)
Los circuitos eléctricos tienen su **propio espacio de trabajo**, separado de mecánica, ondas y campos para que no se mezclen objetos incompatibles. Se cambia de espacio con el selector **Laboratorio | Circuitos** (arriba a la izquierda; en el móvil, bajo la barra), que está en el mismo sitio en los dos espacios. Cada espacio conserva su montaje; el circuito y el último espacio usado se guardan en el navegador y se recuperan al volver.

- Los cables doblan en ángulo recto (con Mayús, rectos en diagonal) y los componentes quedan horizontales o verticales; si un borne cae en medio de un cable, el cable se parte allí y quedan conectados. Asas en los extremos del elemento elegido, marca «+» en los medidores y atajos (1–9 herramientas, R girar, Supr borrar, P mapa de potencial).
- **Mapa de potencial:** colorea cada tramo de cable según su potencial (azul bajo → rojo alto, 0 V en el borne − de la pila) y rotula su valor. Su escala de colores se coloca siempre por encima del zoom de la hoja (en la app de Android el zoom sube por la zona segura de la pantalla).
- Hoja cuadriculada con pila (fem ε y resistencia interna r), resistencia, bombilla (brilla según P/P_nominal), diodo (caída Vf ajustable), LED (rojo, amarillo, verde o azul; brilla según la corriente y avisa si se fundiría), condensador (se carga y descarga en el tiempo, τ = R·C), interruptor, cables, amperímetro, voltímetro y óhmetro (mide con las pilas apagadas, como uno real; «OL» = abierto). Los componentes se eligen en el menú desplegable **Agregar** de la paleta, por categorías, como en el laboratorio principal. Cada componente se coloca tocando la cuadrícula o arrastrándolo de un punto a otro; dos elementos están conectados si comparten un punto.
- Motor por análisis nodal modificado (`js/circuit_solver.js`): diodos con modelo lineal a tramos (se corrige su estado hasta que es coherente) y condensadores integrados en el tiempo (Euler implícito); tabla «Mediciones» con V, I y P de cada elemento, puntos animados que muestran el sentido y la intensidad de la corriente, y aviso de cortocircuito.
- Experimentos guiados con su guía (teoría y modelo matemático; con `compactGuide: false`, también la tabla teoría vs. medición): Ley de Ohm (`ohm`), Divisor de tensión (`divisor_tension`), Bombillas en serie y en paralelo (`serie_paralelo`), Leyes de Kirchhoff (`kirchhoff`), Resistencia interna y potencia máxima (`resistencia_interna`), Diodo LED y su resistencia (`diodo_led`), Carga de un condensador (`carga_condensador`, con la curva V_C(t) en la tabla de datos), Medir con el multímetro (`multimetro`), Efecto de carga del voltímetro (`efecto_carga`), Fuente de laboratorio y fusible (`fuente_laboratorio`) y Montaje en protoboard (`protoboard`).
- Deshacer/rehacer, guardar/abrir `.phys` (con `"workspace": "circuits"`) y compartir por enlace, igual que en el laboratorio principal.
- **Tabla de datos y gráfica** (botón «Datos», `js/circuit_data.js`): se eligen magnitudes de cada elemento (ε, r, R, V, I, P), se registra un punto cada vez que se cambia un valor («Registrar punto» o Intro; «Automático» registra en cada cambio) y se representa cualquier magnitud frente a otra (por ejemplo V frente a I para la resistencia interna). Cada experimento trae sus columnas y ejes. Copiar (para hoja de cálculo), CSV y PNG.
- **Copiar y pegar:** Mayús + arrastrar (o mantener pulsado el fondo y arrastrar) selecciona un área; Ctrl+A todo; Ctrl+C / Ctrl+V copian y pegan (botón «Pegar» en pantallas táctiles); Ctrl+D duplica a la derecha; un grupo se mueve arrastrando cualquiera de sus elementos y se borra con Supr. Los nombres repetidos se renumeran (R1 → R2).
- **Tutorial interactivo** (`js/circuit_tour.js`): se ofrece la primera vez que se entra en «Circuitos» y desde la guía («Tutorial interactivo»). Cada paso espera a que se haga (colocar la pila y la bombilla, cerrar el circuito, cambiar ε, registrar datos) y avanza solo.
- **Ajustes propios de Circuitos** (engranaje en la barra superior de Circuitos): colocación continua, puntos de corriente, valores en el esquema, cuadrícula, cifras decimales (2, 3 o 4) en Mediciones y en el inspector, sonido del multímetro y modo realista; además idioma y tema, que son los mismos del laboratorio principal. Se guardan en `lab.circuitSettings` y «Restablecer ajustes» vuelve a los de fábrica.
- **Modo realista y multímetro** (botón de la resistencia con bandas en la barra superior de Circuitos; se recuerda en el navegador):
  - **Multímetro digital** (`js/circuit_dmm.js`, en **Agregar → Medidores**): de escalas manuales, como los de los laboratorios de estudiantes: selector giratorio con una posición por escala (V⎓ 200m·2·20·200·600, A⎓ 2m·20m·200m·10A, Ω 200·2k·20k·200k·2M y ▷|•))) diodo y continuidad; se gira tocando una posición, la perilla o con la rueda del ratón), bornes COM / VΩ / mA / 10A y pantalla de 3½ dígitos (1999 cuentas) con el punto decimal fijo de cada escala, sin unidades (se leen en el selector) y HOLD. Si la medida no cabe aparece sólo un «1» a la izquierda; en una escala demasiado alta se pierden cifras. Cada escala de mA tiene su derivación (100, 10 y 1 Ω), así que el amperímetro también perturba un poco. Sus dos puntas se arrastran a cualquier borne o cable del circuito y entran en él como un elemento más (10 MΩ en voltios, derivación de 100 Ω a 0,01 Ω en corriente, fuente de prueba en Ω). Con la punta roja en mA o 10A es casi un cable: puesto en paralelo con una fuente se funde su fusible (200 mA / 10 A) hasta pulsar «Cambiar fusible». En Ω con el circuito con tensión la lectura no tiene sentido, como en uno real. Su lectura se puede registrar en la tabla de datos («DMM»).
  - **Instrumentos reales:** voltímetro de 10 MΩ y amperímetro de 0,1 Ω (efecto de carga).
  - **Resistencias** con valor nominal de la serie E12, código de colores, tolerancia (±1, 2, 5 o 10 %: su valor real hay que medirlo) y potencia máxima (0,25 a 25 W).
  - **Componentes que se queman:** resistencias por encima del doble de su potencia, bombillas sobrecargadas y LED con demasiada corriente (con humo; «Reemplazar» los repara y se puede deshacer).
  - **Pilas que se gastan** según su capacidad (Ah): su fem baja y su resistencia interna sube; «Recargar».
  - **Protoboard** (`js/circuit_board.js`, en **Agregar → Montaje**, sólo en modo realista): placa de 20, 30, 45 o 60 columnas. Cada columna de 5 agujeros (a–e y f–j) está unida por dentro, el canal central separa las dos mitades y los rieles + / − recorren la placa (en grupos de 5; opción «Rieles partidos a la mitad»). Los componentes y cables se pinchan en los agujeros; al pasar el puntero se resalta todo lo que está unido y se ve el nombre del agujero (c19, + arriba…). «Ver conexiones internas» muestra las láminas. Se cometen los errores típicos: dos patas en la misma columna dejan el componente en cortocircuito, un riel partido sin puente no conduce y un cable sólo conecta por sus puntas. Con «Seleccionar», la placa se elige tocándola y se arrastra con todo lo que tiene pinchado; Supr la quita (los componentes se quedan). Se guarda en el archivo `.phys` (`circuit.boards`). Experimento **Montaje en protoboard** (`protoboard`): fuente, resistencia y LED en la placa, con el multímetro midiendo el LED.
  - Fuera del modo realista también hay **fuente de laboratorio** (voltaje y límite de corriente, modos CV/CC con su luz) y **fusible** (0,1 a 5 A).
  - **Reversible:** `FEATURES.realLab = false` en `js/features.js` (y `node build.js`) quita el botón, el multímetro, la fuente, el fusible, la protoboard y sus cuatro experimentos; los circuitos vuelven a ser ideales. Para borrarlo del todo: `js/circuit_dmm.js` y `js/circuit_board.js` y sus líneas en `build.js`.
- **Pendiente para más adelante:** osciloscopio.
- `tests/circuit_validation.mjs` comprueba el motor (Ohm, serie, paralelo, resistencia interna, interruptor, cortocircuito, Kirchhoff, partición de cables, diodos y LED, carga RC, óhmetro), fuente con límite de corriente (CV/CC), fusibles, instrumentos reales, tolerancia, pilas que se gastan, el multímetro (cada escala de V, A y Ω, «1» fuera de escala, continuidad, diodo, fusible que se funde), la protoboard (columnas, canal, rieles partidos, cortocircuito en una columna, puentes), las tablas de los once experimentos y que las columnas de su tabla de datos existen.
- **Reversible:** `FEATURES.circuits = false` en `js/features.js` (y `node build.js`) lo quita por completo. Para borrarlo del todo: `js/circuit_*.js`, sus siete líneas en `build.js`, la llamada `initCircuits` y el desvío de archivos «circuits» en `js/lab_ui.js`, el bloque «Circuitos» de `style.css` y su prueba.

---

## Validación física

El proyecto incluye seis baterías de pruebas automáticas que comparan el motor con las soluciones analíticas. `npm test` las ejecuta todas en orden y se detiene en la primera que falle:

```bash
npm test
```

| Prueba | Qué comprueba |
| --- | --- |
| `tests/physics_validation.mjs` | Cada objeto y conector por separado: masas, choques, resortes, amortiguadores, varillas, cuerdas, poleas, rieles, gravitación, cargas, campos E y B, instrumentos, ondas, capacitor, oscilador de Lissajous y sistema de referencia. |
| `tests/experiments_validation.mjs` | Cada experimento guiado (y cada modo de la cuerda tensa y la cubeta de ondas) frente a su teoría. |
| `tests/scene_io_validation.mjs` | Guardar y reabrir cada experimento en `.phys` deja la simulación exactamente igual. |
| `tests/energy_bars_validation.mjs` | Las barras de energía: el Total se conserva y el máximo de Ec coincide con el mínimo de Ep. |
| `tests/circuit_validation.mjs` | El motor de circuitos, los instrumentos, el multímetro, la protoboard y las tablas de los experimentos de Circuitos. |
| `tests/models_validation.mjs` | Las curvas del modelo matemático de cada experimento frente a la simulación (laboratorio: en el tiempo; Circuitos: variando un parámetro). |

Cada una también se puede ejecutar sola, por ejemplo `node tests/circuit_validation.mjs`. Las comprobaciones contra el suelo (reposo, frenado por rozamiento y rebote) requieren hoja finita: con la hoja infinita se muestran como omitidas en lugar de fallar.

---

## Estructura del código

`build.js` une los módulos de `js/` en `bundle.js` en el orden en que aparecen abajo, quitando `import` y `export`: todos comparten un mismo ámbito, así que dos archivos no pueden declarar el mismo nombre de primer nivel.

- `index.html`: estructura de la interfaz y paneles (carga `style.css` y `bundle.js` con `?v=labNN`).
- `style.css`: estilos (plano técnico, estilo minimalista, modo oscuro y espacio «Circuitos»).
- `server.js`: servidor HTTP local sin dependencias externas.
- `build.js`: empaquetado de `js/` en `bundle.js`.
- `scripts/build-www.mjs`: genera `www/` (versión minificada para la web y la app).
- `web/`: `_headers` (seguridad y caché) y `robots.txt` del hosting web.
- `wrangler.jsonc`: configuración del Worker de Cloudflare.
- `capacitor.config.json`, `android/`: proyecto Android (Capacitor).
- `manifest.webmanifest`, `assets/icons/`: manifiesto web e iconos.
- `js/` — base:
  - `features.js`: interruptores para activar o quitar funciones (`circuits`, `realLab`, `energyBars`, `minimalUI`, `infiniteSheet`, `coupledOrientation`, `mathModels`, `compactGuide`…).
  - `i18n_en.js`, `i18n.js`: diccionario español → inglés y cambio de idioma en vivo.
  - `vector.js`: operaciones de álgebra vectorial 2D.
  - `settings.js`: configuración del usuario guardada en el navegador.
- `js/` — laboratorio principal:
  - `entities.js`: cuerpos, resortes, varillas y cuerdas.
  - `lab_entities.js`: entidades de electromagnetismo, instrumentos y campos.
  - `lab_waves.js`: cuerda tensa (1D) y cubeta de ondas (2D).
  - `lab_capacitor.js`: capacitor de placas paralelas y capacímetro digital.
  - `reference_frame.js`: sistema de referencia configurable.
  - `lab_physics.js`: interacciones físicas del laboratorio (campos, cargas, rozamiento…).
  - `physics.js`: motor de integración, fuerzas y resolución de ligaduras.
  - `gpu_patch.js`: compatibilidad de trazos de Canvas 2D en algunos navegadores de Linux.
  - `renderer.js`: dibujo en el lienzo 2D.
  - `lab_renderer.js`: líneas de campo, equipotenciales, diagramas y objetos del laboratorio.
  - `lab_labels.js`: colocación legible de los rótulos.
  - `input.js`: herramientas, ratón, gestos táctiles y selección.
  - `table.js`: tabla de datos.
  - `graph.js`: gráfica en tiempo real.
  - `experiments.js`: experimentos guiados (montaje, guía y comparación teoría–medición).
  - `models.js`: modelo matemático de cada experimento del laboratorio (texto de la guía y curvas de la gráfica).
  - `scene_io.js`: formato de archivo `.phys` y enlaces para compartir.
  - `energy_bars.js`: barras de energía.
- `js/` — Circuitos:
  - `circuit_solver.js`: análisis nodal modificado (resistencias, fuentes, diodos, condensadores).
  - `circuit_experiments.js`: experimentos guiados de Circuitos.
  - `circuit_models.js`: modelo matemático de cada experimento de Circuitos.
  - `circuit_data.js`: tabla de datos y gráfica X–Y.
  - `circuit_dmm.js`: multímetro digital del modo realista.
  - `circuit_board.js`: protoboard del modo realista.
  - `circuit_tour.js`: tutorial interactivo.
  - `circuit_lab.js`: espacio de trabajo (editor, dibujo, inspector y ajustes).
- `js/` — interfaz general:
  - `ui_minimal.js`: estilo minimalista e iconos de los menús.
  - `lab_ui.js`: menús, guías de los experimentos, recorrido, ventanas y cambio de espacio.
  - `main.js`: inicialización y bucle principal.
- `tests/`: las seis baterías de [Validación física](#validación-física).
