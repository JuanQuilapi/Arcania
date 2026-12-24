# Arcania

Arcania es un prototipo educativo en español. Sigue estos pasos para instalar las herramientas, ejecutar la aplicación y verificar el piloto localmente.

El menú principal abre **Mi Grimorio**: un libro interactivo con las 22 cartas de los Arcanos Mayores, hasta doce por página. Las cartas empiezan boca abajo y se voltean al pulsarlas; una vez reveladas no vuelven al dorso, y un segundo toque abre su lección cuando existe. Puedes cambiar de página deslizando, con las flechas o con las teclas `←`/`→`.

Cada carta ofrece **Descubrir**, **Observar** y **Lección** dentro del libro abierto. Las rondas incluyen lecturas de una carta, tiradas temporales y la Cruz Celta; el contenido se desplaza verticalmente cuando es necesario.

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
  - `domain/`: paginación pura (12 cartas por página).
  - `components/`: `GrimoireScreen`, la carta con volteo 3D y sus tests.
  - `useGrimoirePager.ts`: página actual, dirección de la animación y navegación.
  - `grimoire.css`: estilos y animaciones del libro.
- `app/src/features/menu/`: menú principal temático y su entrada única «Mi Grimorio».
- `app/src/features/lessons/`: todo el feature de lecciones (datos, lógica, hook, componentes, estilos y tests).
  - `data/cards/`: cada carta conserva sus datos, atribución, símbolos y léxico de interpretación.
  - `data/exerciseBank.ts`: compone ejercicios bajo demanda a partir de esos datos.
  - `domain/`: reglas de desbloqueo, muestreo, dominio, repaso y práctica libre.
  - `components/`: pestañas, tiradas, retroalimentación y resultados.
  - `useSmartPractice.ts`, `usePracticeSession.ts` y `useLessonProgress.ts`: estado de las rondas y progreso local.
- `app/src/shared/components/`: header y estilos compartidos; `arcane.css` define el tema violeta/dorado, `ArcaneBook` la página fija de Mi Grimorio y `GrimoirePage` el fondo extensible de las fichas (tres segmentos del mismo PNG, con repetición vertical del papel central).
- `app/public/images/grimoire/`: libro del menú, página del grimorio y dorso de carta.
- `app/content/major-arcana/`: contenido generado desde Wikimedia Commons y Wikisource; no edites las imágenes a mano.
- `app/scripts/fetch-wiki-content.mjs`: script de desarrollo que obtiene imágenes, licencias y textos fuente.
- `app/src/App.test.tsx` y `app/src/features/**/*.test.*`: pruebas de integración, dominio y vistas. Añade o ajusta pruebas junto con cada comportamiento o pregunta nueva.

La ruta directa `#/lecciones/<id>` sigue disponible para abrir una lección concreta; el menú principal solo enlaza el grimorio y las lecciones se abren desde sus cartas.

La ficha de autoría, fuente y licencia de cada imagen se conserva en los datos (`data/cards/.../card.ts` y el manifiesto) y se muestra debajo de la ilustración en la vista de la carta. No presupongas una licencia general del proyecto: no se especifica una licencia de repositorio en esta guía.

## Estudiar y repasar

1. Revela una carta y consulta **Descubrir** y **Observar**.
2. En **Lección**, completa una práctica de cinco ejercicios. Después aprueba dos evaluaciones distintas con al menos 4 de 5 respuestas correctas cada una.
3. Cada nivel dominado concede una estrella y habilita el siguiente nivel de esa carta. Los niveles anteriores se pueden repasar sin perder estrellas.

Cada carta tiene bancos de 15 ejercicios de una carta, 30 de tirada temporal y 40 de Cruz Celta. Las rondas seleccionan cinco ejercicios; la práctica libre combina cartas ya estudiadas y no concede estrellas ni desbloqueos. El aviso **Repaso pendiente** señala ejercicios cuya revisión corresponde; los intervalos son de 1, 3, 7, 14 y 30 días.

## Progreso y límites

El navegador guarda las cartas reveladas, los niveles completados y el estado de práctica en `localStorage`. El progreso anterior compatible se conserva al volver a abrir la aplicación. Si el almacenamiento está bloqueado, el progreso sigue disponible durante la sesión, pero puede perderse al recargar. Borrar los datos del navegador también borra el progreso local.

No se requiere una cuenta ni un servidor para guardar el progreso. Esto **no** garantiza que la aplicación funcione sin conexión; la instalación PWA y la exportación de progreso no están disponibles.

## Verificación manual

- [ ] Revela una carta, recarga y comprueba que permanece revelada.
- [ ] Completa una práctica y dos evaluaciones aprobadas; verifica la estrella y el siguiente nivel.
- [ ] Repasa un nivel dominado sin perder estrellas y comprueba los avisos de repaso.
- [ ] Tras estudiar dos cartas, inicia **Práctica libre** y verifica que no desbloquea niveles.
- [ ] En una pantalla estrecha, revisa las posiciones de la tirada, las opciones y la retroalimentación.

## Despliegue

El sitio se publica en GitHub Pages desde `main` con el workflow `.github/workflows/deploy-pages.yml`, que se ejecuta al hacer merge o push a `main` (también puede lanzarse a mano con `workflow_dispatch`). El flujo instala dependencias en `app/`, ejecuta los tests, compila con `base: '/Arcania/'` y publica `app/dist`.

- URL: https://juanquilapi.github.io/Arcania/
- En **Settings → Pages**, la fuente debe ser **GitHub Actions**. Las rutas usan `#/`, así que no hace falta un `404.html` para el enrutado.
- El build local ya genera rutas bajo `/Arcania/`; `npm run dev` sigue sirviendo en `/`.
