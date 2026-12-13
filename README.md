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

- `app/src/App.tsx`: composición de la aplicación; elige la lección y monta su pantalla.
- `app/src/features/lessons/`: todo el feature de lecciones (datos, lógica, hook, componentes, estilos y tests).
  - `data/cards/fool/`: contenido de la carta del Loco. `card.ts` guarda identidad, imagen y atribución; `lesson.ts`, las preguntas, opciones, explicaciones y fuentes. Conserva fuentes verificables y sus enlaces al editar.
  - `domain/`: reducer puro y selectores del recorrido de la lección.
  - `components/`: vistas presentacionales que reciben la lección y la carta por props.
  - `lessons.css`: estilos de la lección; `app/src/index.css` mantiene tokens y estilos globales.
- `app/src/shared/components/`: header y footer compartidos.
- `app/content/major-arcana/`: contenido generado desde Wikimedia Commons y Wikisource; no edites las imágenes a mano.
- `app/scripts/fetch-wiki-content.mjs`: script de desarrollo que obtiene imágenes, licencias y textos fuente.
- `app/src/App.test.tsx` y `app/src/features/lessons/**/*.test.*`: pruebas de integración, dominio, contenido y vistas. Añade o ajusta pruebas junto con cada comportamiento o pregunta nueva.

La carta usada en el piloto conserva su ficha y referencia de derechos junto a la atribución en la aplicación. No presupongas una licencia general del proyecto: no se especifica una licencia de repositorio en esta guía.

## Prueba manual del piloto

- [ ] La página inicial presenta la lección «El Loco» y la atribución de la imagen.
- [ ] Se puede comenzar y avanzar por las cinco preguntas.
- [ ] Cada respuesta muestra retroalimentación, explicación y enlace a la fuente.
- [ ] Al terminar, se muestra la conclusión y se puede reiniciar la lección.

La aplicación actual es un piloto local. La instalación de PWA, el uso sin conexión, el guardado de progreso, un mazo completo y el despliegue siguen pendientes; no forman parte de los pasos anteriores.
