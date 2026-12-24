# Arcania

Arcania es un prototipo educativo en español. Sigue estos pasos para instalar las herramientas, ejecutar la aplicación y verificar el piloto localmente.

El menú principal abre **Mi Grimorio**: un libro interactivo con las 22 cartas de los Arcanos Mayores, cuatro por página. Las cartas empiezan boca abajo y se voltean al pulsarlas; una vez reveladas no vuelven al dorso, y un segundo toque abre su lección cuando existe. Puedes cambiar de página deslizando, con las flechas o con las teclas `←`/`→`.

La lección también se lee dentro del libro abierto y el arte de la carta es el elemento principal de la vista. Sus secciones **Descubrir**, **Observar** y **Lección**, las preguntas y el resumen final comparten la página de pergamino y la paleta violeta/dorada del grimorio. La ficha crece según el contenido; **Continuar** en Descubrir abre Observar, y el botón de volver regresa siempre a Mi Grimorio.

## Requisitos

- **Node.js** y npm. El proyecto usa Vite 8, que requiere Node.js `^20.19.0` o `>=22.12.0`; la prueba local se ejecutó con Node `v26.0.0` y npm `11.12.1`.
- **Git**, para clonar el repositorio.

Descarga Node.js desde [nodejs.org](https://nodejs.org/en/download/) e instala Git desde [git-scm.com](https://git-scm.com/downloads). Comprueba la instalación:

```bash
node --version
npm --version
git --version
```

## Instalación y ejecución

```bash
git clone https://github.com/JuanQuilapi/Arcania.git
cd Arcania
git switch --track origin/codex/fool-pilot
cd app
npm ci
npm run dev
```

Abre en el navegador la URL `Local` que muestra Vite (normalmente `http://localhost:5173/`). Para detener el servidor, pulsa `Ctrl+C` en la terminal.

> **Importante:** `package.json` y `package-lock.json` están dentro de `app/`. Ejecuta allí todos los comandos de npm. Si ejecutas `npm ci` en la raíz y recibes `ENOENT` por falta de `package.json`, vuelve a `cd app` y repite el comando.

No se requiere base de datos, cuenta, archivo `.env` ni clave de API para ejecutar el estado actual del proyecto.

## Comprobaciones

Desde `app/`:

```bash
npm test -- --run
npm run lint
npm run build
npm run preview
```

La compilación genera los archivos en `app/dist/`. `npm run preview` sirve esa compilación localmente; abre la URL `Local` que indique el comando y termina con `Ctrl+C`.

## Contenido desde Wikimedia

Desde `app/`:

```bash
npm run fetch:content
```

El script descarga las 22 imágenes de los Arcanos Mayores de Rider–Waite–Smith desde Wikimedia Commons como miniaturas y el texto de *The Pictorial Key to the Tarot*, partes II y III, desde Wikisource. Genera:

- `app/public/images/major-arcana/`: imágenes con nombre `NN-carta.png`.
- `app/content/major-arcana/manifest.json`: fuente, autoría, licencia y ruta pública de cada imagen, además de las fuentes de Wikisource.
- `app/content/major-arcana/wikisource/`: texto plano de las fuentes para redactar y revisar preguntas.

Las imágenes existentes se conservan; usa `npm run fetch:content -- --force` para volver a descargarlas. Revisa el manifiesto y las licencias antes de incorporar contenido nuevo.

## Dónde hacer cambios

- `app/src/App.tsx`: composición de la aplicación; resuelve rutas, progreso y pantallas de menú, grimorio y lecciones.
- `app/src/features/grimoire/`: libro interactivo de cartas.
  - `domain/`: paginación pura (4 cartas por página).
  - `components/`: `GrimoireScreen`, la carta con volteo 3D y sus tests.
  - `useGrimoirePager.ts`: página actual, dirección de la animación y navegación.
  - `grimoire.css`: estilos y animaciones del libro.
- `app/src/features/menu/`: menú principal temático y su entrada única «Mi Grimorio».
- `app/src/features/lessons/`: todo el feature de lecciones (datos, lógica, hook, componentes, estilos y tests).
  - `data/cards/`: una carpeta por carta de los Arcanos Mayores. El Loco conserva tres niveles (`basicLesson.ts`, `intermediateLesson.ts` y `advancedLesson.ts`); el resto de las cartas usa `index.ts` con un nivel básico de cinco preguntas. `createBasicLesson.ts` arma la lección y `data/sources.ts` centraliza las fuentes de Waite. `card.ts` y `majorArcanaCards.ts` conservan identidad, imagen, atribución y las secciones `discover` (resumen y palabras clave) y `observe` (símbolos y significados) que alimentan las pestañas Descubrir y Observar. Mantén las fuentes verificables al editar.
  - `domain/`: reducer puro, selectores, estados de desbloqueo por carta, estrellas y etiquetas de dificultad.
  - `components/`: bienvenida con pestañas, preguntas, retroalimentación y resumen final; reciben los datos por props.
  - `lesson-book.css`: adaptación de la ficha al libro abierto y variables visuales `--card-*`; `lessons.css` conserva los estilos base.
  - `observe.css`: estilos y variables `--observe-*` de la ilustración interactiva, indicadores, progreso y ventana de significado. `InteractiveTarotCard` (exportado por el feature) recibe la carta, símbolos y estado por props; `ObserveView` presenta el progreso y los símbolos sin coordenadas, y `SymbolSheet` (también exportado) gestiona la consulta accesible.
  - `data/cards/fool/card.ts`: coordenadas porcentuales editables de El Loco (referidas a la imagen original, desde la esquina superior izquierda); las demás cartas siguen consultables en lista hasta disponer de sus propias coordenadas.
  - `useLessonProgress.ts`: guarda en `localStorage` los niveles completados; las estrellas de cada carta se calculan a partir de ese progreso al recargar.
- `app/src/shared/components/`: header y estilos compartidos; `arcane.css` define el tema violeta/dorado, `ArcaneBook` la página fija de Mi Grimorio y `GrimoirePage` el fondo extensible de las fichas (tres segmentos del mismo PNG, con repetición vertical del papel central).
- `app/public/images/grimoire/`: libro del menú, página del grimorio y dorso de carta.
- `app/content/major-arcana/`: contenido generado desde Wikimedia Commons y Wikisource; no edites las imágenes a mano.
- `app/scripts/fetch-wiki-content.mjs`: script de desarrollo que obtiene imágenes, licencias y textos fuente.
- `app/src/App.test.tsx` y `app/src/features/**/*.test.*`: pruebas de integración, dominio y vistas. Añade o ajusta pruebas junto con cada comportamiento o pregunta nueva.

La ruta directa `#/lecciones/<id>` sigue disponible para abrir una lección concreta; el menú principal solo enlaza el grimorio y las lecciones se abren desde sus cartas.

La ficha de autoría, fuente y licencia de cada imagen se conserva en los datos (`data/cards/.../card.ts` y el manifiesto) y se muestra debajo de la ilustración en la vista de la carta. No presupongas una licencia general del proyecto: no se especifica una licencia de repositorio en esta guía.

## Secciones de cada carta

Antes de empezar el cuestionario, cada carta muestra tres pestañas: **Descubrir** (resumen y palabras clave), **Observar** (símbolos de la imagen y su significado) y **Lección** (introducción y botón para continuar). Si una carta no tuviera símbolos propios, la pestaña Observar recurre a la primera pregunta como punto de atención.

El contenido de la vista se desplaza verticalmente cuando no cabe en la pantalla, tanto en móvil como en la ventana de escritorio, sin recortar el inicio del contenido; el fondo de papel se extiende junto con la ficha.

## Escalar Observar a otras cartas

El componente de Observar ya está implementado. Actualmente solo **El Loco** tiene coordenadas; las demás cartas muestran sus símbolos en una lista de consulta. Para incorporar otra carta normalmente basta con editar sus datos y añadir pruebas de validación: no hace falta reconstruir la ficha, el grimorio ni los componentes visuales.

### Dónde editar

- [El Loco: `card.ts`](app/src/features/lessons/data/cards/fool/card.ts): ejemplo completo de símbolos con `id` y `position`.
- [Las demás cartas: `majorArcanaCards.ts`](app/src/features/lessons/data/cards/majorArcanaCards.ts): localiza la carta por su `id` (por ejemplo, `magician`) y edita únicamente los objetos de su arreglo `observe`. Los nombres, significados y textos educativos existentes se conservan tal como están.
- [Modelo `CardSymbol`](app/src/features/lessons/data/types.ts): admite `id?`, `symbol`, `meaning`, `additionalInfo?` y `position?`. `additionalInfo` es opcional y solo debe usarse si la información ya existe y corresponde al símbolo; no se debe inventar.
- [Lógica de exploración](app/src/features/lessons/domain/observation.ts): si un símbolo no tiene `id`, usa el nombre existente como identificador de respaldo. Al añadir un `id`, usa un valor estable y único dentro de esa carta, por ejemplo `white-dog`; no cambies el nombre visible ni reutilices un identificador para otro símbolo.

Ejemplo real de El Loco (no copiar estas coordenadas a otras cartas):

```ts
{
  id: 'white-dog',
  symbol: 'Perro blanco',
  meaning: 'Instinto protector que acompaña y advierte durante el camino.',
  position: { x: 80, y: 71.5 },
}
```

### Método y alcance

1. Abre la ilustración indicada por `image.localPath` de esa carta. Para las cartas del registro, se genera a partir de `file` en `app/public/images/major-arcana/`; El Loco usa `app/public/images/the-fool-rws.png`. No edites ni sustituyas la imagen original.
2. Inspecciona visualmente esa imagen y localiza cada símbolo del arreglo `observe`. Usa las dimensiones originales y calcula `x = (pixelX / ancho) * 100` e `y = (pixelY / alto) * 100`. El origen `(0, 0)` es la esquina superior izquierda y `(100, 100)` la inferior derecha. No bases las posiciones solo en el texto ni en otras versiones de la carta.
3. Añade `position: { x, y }` al símbolo correspondiente; no uses coordenadas en píxeles ni inventes posiciones. Si no puedes inspeccionar visualmente la imagen, deja `position` ausente e informa qué queda pendiente de revisión manual. Si solo identificas algunos símbolos, añade solo esos y deja los demás en la lista.
4. Para zonas amplias (como un precipicio), elige un punto reconocible dentro del símbolo y registra el criterio en la entrega si hay ambigüedad. Si dos indicadores quedan demasiado cerca, revisa sus centros con la imagen real: el círculo visible es de 22 px y el área táctil de 44 × 44 px.
5. No cambies `Descubrir`, `Lección`, las reglas de desbloqueo, el progreso global ni la experiencia (XP). El progreso de Observar cuenta los símbolos de la carta una única vez y no bloquea Continuar.

### Validación de cada nueva carta

- Desde `app/`: `npm test -- --run`, `npm run lint` y `npm run build`.
- Abre `#/lecciones/<id>-basic` (por ejemplo, `#/lecciones/magician-basic`), entra en **Observar** y comprueba cada indicador y su significado. Verifica también los símbolos sin coordenadas, si los hay.
- Revisa 360 × 800, 390 × 844, 430 × 932 y escritorio. Comprueba proporción de la carta, estabilidad de los puntos, ausencia de desbordamiento horizontal, apertura y reapertura del significado, contador sin duplicados, cierres del bottom sheet y navegación entre pestañas.
- Añade pruebas junto al feature en [ObserveView.test.tsx](app/src/features/lessons/components/ObserveView.test.tsx) o en una prueba co-localizada; para datos nuevos, verifica posiciones y que los significados existentes no hayan cambiado. Genera capturas del estado inicial, de un significado abierto y de todos los símbolos explorados si la validación visual está disponible.

### Plantilla para un futuro prompt

> Implementa las coordenadas de Observar para **[nombre de la carta]** (`id`: **[id]**). Sigue la sección «Escalar Observar a otras cartas» del README. Revisa sus símbolos existentes y la ilustración real del repositorio; no modifiques nombres, significados, textos educativos ni imágenes. Añade solo posiciones verificadas con identificadores estables y deja pendientes las que no puedas inspeccionar. Reutiliza los componentes actuales; no cambies el progreso global, XP ni las otras pestañas. Ejecuta pruebas, lint, build y validación visual en los viewports indicados. Entrega archivos, coordenadas, método, pendientes y capturas.

## Progreso y estrellas

Mi Grimorio muestra, para cada carta revelada, su nivel disponible y hasta tres estrellas. Cada nivel completado suma una estrella; una carta de un solo nivel obtiene las tres estrellas al completarlo. El progreso se guarda en `localStorage` (`arcania.lesson-progress.v1`), de modo que las estrellas se conservan al recargar.

El desbloqueo es por carta: el nivel 1 de cada carta está disponible desde el inicio y los niveles siguientes se habilitan al completar el anterior. Así puedes estudiar cualquier carta sin recorrer antes las demás.

## Prueba manual del piloto

- [ ] El menú principal muestra «Mi Grimorio» con el libro morado.
- [ ] Al abrirlo aparece el libro con 4 cartas boca abajo y el indicador «Página 1 de 6».
- [ ] Deslizar, usar las flechas o pulsar `←`/`→` cambia de página con animación.
- [ ] Tocar una carta la voltea y ya no vuelve al dorso; muestra su arte, su nivel y sus estrellas.
- [ ] Un segundo toque abre la lección cuando la carta tiene una disponible o completada.
- [ ] Las cartas bloqueadas se marcan como tales.
- [ ] Cada carta muestra las pestañas Descubrir, Observar y Lección con su resumen, palabras clave y símbolos.
- [ ] La lección se muestra dentro de la página del libro abierto, con el arte de la carta como elemento principal.
- [ ] La ficha muestra los créditos de ilustración y el enlace de licencia.
- [ ] El botón de volver de la lección regresa a Mi Grimorio, no a una grilla.
- [ ] El nivel 1 de cada carta está disponible al empezar; los niveles siguientes de El Loco aparecen bloqueados.
- [ ] Cada nivel tiene cinco preguntas y muestra retroalimentación, explicación y enlace a la fuente.
- [ ] Al completar un nivel se desbloquea el siguiente y se suma una estrella a la carta.
- [ ] Las estrellas y los niveles completados se conservan al recargar; las lecciones se pueden repetir.

La aplicación actual es un piloto. La instalación de PWA, el uso sin conexión y la exportación de progreso siguen pendientes; no forman parte de los pasos anteriores.

## Despliegue

El sitio se publica en GitHub Pages desde `main` con el workflow `.github/workflows/deploy-pages.yml`, que se ejecuta al hacer merge o push a `main` (también puede lanzarse a mano con `workflow_dispatch`). El flujo instala dependencias en `app/`, ejecuta los tests, compila con `base: '/Arcania/'` y publica `app/dist`.

- URL: https://juanquilapi.github.io/Arcania/
- En **Settings → Pages**, la fuente debe ser **GitHub Actions**. Las rutas usan `#/`, así que no hace falta un `404.html` para el enrutado.
- El build local ya genera rutas bajo `/Arcania/`; `npm run dev` sigue sirviendo en `/`.
