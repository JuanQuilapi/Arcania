# Arcania

Arcania es un prototipo educativo en español. Sigue estos pasos para instalar las herramientas, ejecutar la aplicación y verificar el piloto localmente.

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

- `app/src/App.tsx`: composición de la aplicación; resuelve rutas, progreso y pantallas de menú, lecciones y repaso.
- `app/src/features/lessons/`: todo el feature de lecciones (datos, lógica, hook, componentes, estilos y tests).
  - `data/cards/fool/`: contenido de la carta del Loco en tres niveles. `basicLesson.ts`, `intermediateLesson.ts` y `advancedLesson.ts` guardan las preguntas, opciones, explicaciones y fuentes; `card.ts` conserva identidad, imagen y atribución. Mantén las fuentes verificables al editar.
  - `domain/`: reducer puro, selectores, estados de desbloqueo y etiquetas de dificultad.
  - `components/`: menú de lecciones, recorrido y vistas presentacionales que reciben los datos por props.
  - `lessons.css`: estilos de la lección; `app/src/index.css` mantiene tokens y estilos globales.
  - `useLessonProgress.ts`: guarda en `localStorage` los niveles completados.
- `app/src/shared/components/`: header y footer compartidos.
- `app/content/major-arcana/`: contenido generado desde Wikimedia Commons y Wikisource; no edites las imágenes a mano.
- `app/scripts/fetch-wiki-content.mjs`: script de desarrollo que obtiene imágenes, licencias y textos fuente.
- `app/src/App.test.tsx` y `app/src/features/lessons/**/*.test.*`: pruebas de integración, dominio, contenido y vistas. Añade o ajusta pruebas junto con cada comportamiento o pregunta nueva.

La carta usada en el piloto conserva su ficha y referencia de derechos junto a la atribución en la aplicación. No presupongas una licencia general del proyecto: no se especifica una licencia de repositorio en esta guía.

## Prueba manual del piloto

- [ ] El menú principal abre la lista de los tres niveles de El Loco.
- [ ] Solo el nivel 1 está disponible al empezar; los niveles 2 y 3 aparecen bloqueados.
- [ ] Cada nivel tiene cinco preguntas y muestra retroalimentación, explicación y enlace a la fuente.
- [ ] Al completar un nivel se desbloquea el siguiente y el progreso se conserva al recargar.
- [ ] Los niveles 1, 2 y 3 comparten el mismo estilo visual y se pueden repetir.

La aplicación actual es un piloto local. La instalación de PWA, el uso sin conexión, el guardado de progreso, un mazo completo y el despliegue siguen pendientes; no forman parte de los pasos anteriores.
