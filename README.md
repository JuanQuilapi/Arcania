# Arcania

Arcania es un prototipo educativo en español. Sigue estos pasos para instalar las herramientas, ejecutar la aplicación y verificar el piloto localmente.

El menú principal ofrece **Mi Grimorio** y **Tiradas**. Mi Grimorio es un libro interactivo con las 22 cartas de los Arcanos Mayores, doce por página. Las cartas empiezan boca abajo y se voltean al pulsarlas; una vez reveladas no vuelven al dorso, y un segundo toque abre su lección. Las estrellas de cada carta revelada aparecen en la esquina superior izquierda de la carta. Puedes cambiar de página deslizando, con las flechas o con las teclas `←`/`→`.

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
- `app/src/features/menu/`: menú principal temático con las entradas «Mi Grimorio» y «Tiradas».
- `app/src/features/spreads/`: guía y ejemplos de tiradas.
  - `data/tutorials.ts`: contenido de Una carta, Temporal y Cruz Celta, tres preguntas de ejemplo con su lectura por posición y fuentes.
  - `components/`: pantalla, pestañas, diagrama interactivo de 1/3/10 cartas y vista de ejemplo reutilizable.
- `app/src/features/lessons/`: todo el feature de lecciones (datos, lógica, hook, componentes, estilos y tests).
  - `data/cards/`: cada carta conserva sus datos, atribución, símbolos y léxico de interpretación.
  - `data/exerciseBank.ts`: compone ejercicios bajo demanda a partir de esos datos.
  - `data/cards/<id>/lexicon.ts` y `reversedPractice.ts`: respuestas y lecturas de práctica por carta. `data/cards/<id>/reversal.ts` contiene el resumen y los significados invertidos de los símbolos.
  - `domain/`: reglas de selección de nivel, muestreo, evaluación, repaso y práctica libre.
  - `components/`: pestañas, tiradas, retroalimentación y resultados.
  - `observe.css`: ilustración interactiva, indicadores, progreso y ventana de significado.
  - `useSmartPractice.ts`, `usePracticeSession.ts` y `useLessonProgress.ts`: estado de las rondas y progreso local.
- `app/src/shared/components/`: header y estilos compartidos; `arcane.css` define el tema violeta/dorado, `ArcaneBook` la página fija de Mi Grimorio, `GrimoirePage` el fondo extensible de las fichas (tres segmentos del mismo PNG, con repetición vertical del papel central) y `CardDetailDialog` el modal reutilizable de posición y mensaje de carta que usan las lecciones y los ejemplos de Tiradas.
- `app/public/images/grimoire/`: libro del menú, página del grimorio y dorso de carta.
- `app/content/major-arcana/`: contenido generado desde Wikimedia Commons y Wikisource; no edites las imágenes a mano.
- `app/scripts/fetch-wiki-content.mjs`: script de desarrollo que obtiene imágenes, licencias y textos fuente.
- `app/src/App.test.tsx` y `app/src/features/**/*.test.*`: pruebas de integración, dominio y vistas. Añade o ajusta pruebas junto con cada comportamiento o pregunta nueva.

Las rutas directas `#/lecciones/<id>` y `#/tiradas` siguen disponibles; el menú principal enlaza el grimorio y la sección Tiradas, y las lecciones se abren desde sus cartas.

La ficha de autoría, fuente y licencia de cada imagen se conserva en los datos (`data/cards/.../card.ts` y el manifiesto) y se muestra debajo de la ilustración en la vista de la carta. No presupongas una licencia general del proyecto: no se especifica una licencia de repositorio en esta guía.

## Estudiar y repasar

1. Revela una carta y consulta **Descubrir** y **Observar**. Alterna **Al derecho** e **Invertida**: la imagen gira, pero los nombres y las características físicas de los símbolos no cambian. Sus interpretaciones sí cambian; son lecturas posibles, no predicciones.
2. Abre la ficha de una carta revelada y elige cualquiera de sus tres niveles. No necesitas completar niveles anteriores. Cambiar de nivel durante una ronda la abandona.
3. En **Lección**, pulsa **Practicar**. Una sesión completa habilita **Evaluación** para ese nivel. Ambas rondas tienen siete preguntas; una evaluación con al menos 6 de 7 correctas concede solo la estrella de ese nivel. Puedes repetir ambas sin perder estrellas.

Cada una de las 22 cartas tiene 20 ejercicios de una carta, 45 de tirada temporal y 40 de Cruz Celta: **2.310 ejercicios** en total. Las dos primeras modalidades incluyen casos invertidos; la Cruz Celta permanece al derecho. Las rondas mezclan el orden y evitan repetir escenarios. **Práctica libre** combina cartas estudiadas sin conceder estrellas. El aviso **Repaso pendiente** indica ejercicios que ya corresponde revisar en la práctica; los intervalos son de 1, 3, 7, 14 y 30 días.

Durante las rondas, las cartas de la tirada son tocables: abren el modal compartido con la posición, su significado y el mensaje de la carta, sin mostrar la interpretación de la respuesta para que la persona la elabore.

## Tiradas y ejemplos

La sección **Tiradas** (`#/tiradas`) reúne tres tutoriales en pestañas: **Una carta** (nivel 1), **Temporal** (nivel 2) y **Cruz Celta** (nivel 3). Cada uno explica cómo funciona la tirada, muestra un ejemplo de pregunta con las cartas reales, ofrece una lectura por posición y una síntesis, y enlaza las fuentes de Joan Bunning utilizadas.

El botón **Ver las 3 preguntas de ejemplo** permite cambiar entre tres preguntas preparadas para cada tirada. Cada una tiene su tirada completa, contexto, lectura por posición y síntesis. Al tocar una carta se abre el modal compartido con **La posición: [nombre]**, el significado de la posición, el **Mensaje de la carta** y la **Lectura** del ejemplo. No hay tiradas aleatorias ni progreso guardado: la selección se reinicia al cambiar de pestaña, volver al tutorial o salir de la sección.

## Escalar Observar a otras cartas

**Observar** permite consultar los símbolos sobre la ilustración. El Loco tiene coordenadas; los símbolos sin coordenadas se muestran en una lista. Para ampliar la interacción, edita los datos de la carta y añade pruebas sin reconstruir la ficha ni el grimorio.

### Dónde editar

- [El Loco: `card.ts`](app/src/features/lessons/data/cards/fool/card.ts): ejemplo completo de símbolos con `id` y `position`.
- Las demás cartas tienen su propio `card.ts` en `app/src/features/lessons/data/cards/<id>/`. Conserva los nombres y textos físicos de `observe`; añade las interpretaciones invertidas correspondientes en `reversal.ts`.
- [Modelo `CardSymbol`](app/src/features/lessons/data/types.ts): admite `id?`, `symbol`, `meaning`, `reversedMeaning?`, `additionalInfo?` y `position?`. `additionalInfo` es opcional y solo debe usarse si la información ya existe y corresponde al símbolo; no se debe inventar.
- [Lógica de exploración](app/src/features/lessons/domain/observation.ts): si un símbolo no tiene `id`, usa el nombre existente como identificador de respaldo. Al añadir un `id`, usa un valor estable y único dentro de esa carta, por ejemplo `white-dog`; no cambies el nombre visible ni reutilices un identificador para otro símbolo.

Ejemplo real de El Loco (no copies estas coordenadas a otras cartas):

```ts
{
  id: 'white-dog',
  symbol: 'Perro blanco',
  meaning: 'Instinto protector que acompaña y advierte durante el camino.',
  position: { x: 80, y: 71.5 },
}
```

### Método y alcance

1. Abre la ilustración indicada por `image.localPath` de esa carta. Usa la ruta de imagen declarada en el archivo de esa carta. No edites ni sustituyas la imagen original.
2. Inspecciona visualmente esa imagen y localiza cada símbolo del arreglo `observe`. Usa las dimensiones originales y calcula `x = (pixelX / ancho) * 100` e `y = (pixelY / alto) * 100`. El origen `(0, 0)` es la esquina superior izquierda y `(100, 100)` la inferior derecha. No bases las posiciones solo en el texto ni en otras versiones de la carta.
3. Añade `position: { x, y }` al símbolo correspondiente; no uses coordenadas en píxeles ni inventes posiciones. Si no puedes inspeccionar visualmente la imagen, deja `position` ausente e informa qué queda pendiente de revisión manual. Si solo identificas algunos símbolos, añade solo esos y deja los demás en la lista.
4. Para zonas amplias (como un precipicio), elige un punto reconocible dentro del símbolo y registra el criterio en la entrega si hay ambigüedad. Si dos indicadores quedan demasiado cerca, revisa sus centros con la imagen real: el círculo visible es de 22 px y el área táctil de 44 × 44 px.
5. No cambies las reglas de los niveles ni el progreso global para añadir coordenadas. Al invertir, los indicadores se reflejan sobre ambos ejes. El progreso de Observar cuenta los símbolos de la carta una única vez y no bloquea Continuar.

### Validación de cada nueva carta

- Desde `app/`: `npm test -- --run`, `npm run lint` y `npm run build`.
- Abre `#/lecciones/<id>-basic` (por ejemplo, `#/lecciones/magician-basic`), entra en **Observar** y comprueba cada indicador y su significado. Verifica también los símbolos sin coordenadas, si los hay.
- Revisa 360 × 800, 390 × 844, 430 × 932 y escritorio. Comprueba proporción de la carta, estabilidad de los puntos, ausencia de desbordamiento horizontal, apertura y reapertura del significado, contador sin duplicados, cierres del bottom sheet y navegación entre pestañas.
- Añade pruebas junto al feature en [ObserveView.test.tsx](app/src/features/lessons/components/ObserveView.test.tsx) o en una prueba co-localizada; para datos nuevos, verifica posiciones y que los significados existentes no hayan cambiado. Genera capturas del estado inicial, de un significado abierto y de todos los símbolos explorados si la validación visual está disponible.

### Solicitar coordenadas para otra carta

> Implementa las coordenadas de Observar para **[nombre]** (`id`: **[id]**). Sigue esta sección, revisa la ilustración real y conserva los textos e imágenes existentes. Añade solo posiciones verificadas; informa qué símbolos quedan pendientes y ejecuta las comprobaciones indicadas.

## Progreso y límites

El navegador guarda las cartas reveladas, los niveles completados y el estado de práctica en `localStorage`. El progreso anterior compatible se conserva al volver a abrir la aplicación. Si el almacenamiento está bloqueado, el progreso sigue disponible durante la sesión, pero puede perderse al recargar. Borrar los datos del navegador también borra el progreso local.

No se requiere una cuenta ni un servidor para guardar el progreso. Esto **no** garantiza que la aplicación funcione sin conexión; la instalación PWA y la exportación de progreso no están disponibles.

## Verificación manual

- [ ] Revela una carta, recarga y comprueba que permanece revelada.
- [ ] Elige el nivel 3 sin completar los anteriores. Practica, aprueba una evaluación con 6/7 y comprueba que solo se ilumina su estrella.
- [ ] Repasa un nivel dominado sin perder estrellas y comprueba los avisos de repaso.
- [ ] Tras estudiar dos cartas, inicia **Práctica libre** y verifica que no desbloquea niveles.
- [ ] Abre **Tiradas** desde el menú, recorre las tres pestañas, entra en **Ver las 3 preguntas de ejemplo**, cambia entre las tres y toca una carta: el modal muestra **La posición**, **Mensaje de la carta** y **Lectura**, se cierra con `Escape` y devuelve el foco.
- [ ] En una lección de Una carta, Temporal y Cruz Celta, toca una carta de la tirada y comprueba que el modal muestra posición y mensaje de la carta, sin revelar la interpretación; cierra con `Escape` o el botón de cerrar.
- [ ] En una pantalla estrecha, revisa las posiciones de la tirada, las opciones y la retroalimentación.

## Despliegue

El sitio se publica en GitHub Pages desde `main` con el workflow `.github/workflows/deploy-pages.yml`, que se ejecuta al hacer merge o push a `main` (también puede lanzarse a mano con `workflow_dispatch`). El flujo instala dependencias en `app/`, ejecuta los tests, compila con `base: '/Arcania/'` y publica `app/dist`.

- URL: https://juanquilapi.github.io/Arcania/
- En **Settings → Pages**, la fuente debe ser **GitHub Actions**. Las rutas usan `#/`, así que no hace falta un `404.html` para el enrutado.
- El build local ya genera rutas bajo `/Arcania/`; `npm run dev` sigue sirviendo en `/`.
