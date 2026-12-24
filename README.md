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
