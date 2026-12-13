import type { Card } from '../types'

const majorArcanaEdition = 'Rider-Waite-Smith · 1910'
const majorArcanaLicenseName = 'Etiqueta de dominio público 1.0 Universal'
const majorArcanaLicenseUrl = 'https://creativecommons.org/publicdomain/mark/1.0/deed.es'
const majorArcanaArtist = 'Pamela Colman Smith'

type MajorArcanaCardSeed = {
  id: string
  name: string
  number: number
  file: string
  sourceUrl: string
  summary: string
  keywords: string[]
  observe: Array<{ symbol: string; meaning: string }>
}

const majorArcanaCardSeeds: MajorArcanaCardSeed[] = [
  {
    id: 'magician',
    name: 'El Mago',
    number: 1,
    file: '01-the-magician.png',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:RWS_Tarot_1910_-_01_The_Magician.png',
    summary:
      'El Mago representa la voluntad consciente y la capacidad de canalizar los recursos disponibles para manifestar un propósito.',
    keywords: ['Voluntad', 'Habilidad', 'Manifestación', 'Poder'],
    observe: [
      { symbol: 'Vara alzada', meaning: 'Conecta la voluntad con lo alto y dirige la energía hacia la manifestación.' },
      { symbol: 'Símbolos de los cuatro palos', meaning: 'Los elementos de la vida natural quedan a disposición del adepto.' },
      { symbol: 'Lemniscata sobre la cabeza', meaning: 'Signo de vida y eternidad del espíritu que se renueva.' },
      { symbol: 'Rosas y lirios', meaning: 'Cultivo de la aspiración y equilibrio entre deseo y pureza.' },
    ],
  },
  {
    id: 'high-priestess',
    name: 'La Sacerdotisa',
    number: 2,
    file: '02-the-high-priestess.png',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:RWS_Tarot_1910_-_02_The_High_Priestess.png',
    summary:
      'La Sacerdotisa representa el conocimiento intuitivo, los misterios aún no revelados y la escucha interior.',
    keywords: ['Intuición', 'Misterio', 'Sabiduría', 'Silencio'],
    observe: [
      { symbol: 'Rollo Tora', meaning: 'La Ley secreta se muestra parcialmente: hay cosas dichas y cosas implícitas.' },
      { symbol: 'Columnas J. y B.', meaning: 'Los pares opuestos del templo que equilibran el conocimiento.' },
      { symbol: 'Velo con palmas y granadas', meaning: 'Umbral del santuario que separa lo manifiesto de lo oculto.' },
      { symbol: 'Media luna a sus pies', meaning: 'La luz reflejada de la intuición y el mundo lunar.' },
    ],
  },
  {
    id: 'empress',
    name: 'La Emperatriz',
    number: 3,
    file: '03-the-empress.png',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:RWS_Tarot_1910_-_03_The_Empress.png',
    summary:
      'La Emperatriz representa la fertilidad, la creatividad y el cuidado que hace crecer la vida.',
    keywords: ['Fertilidad', 'Creatividad', 'Abundancia', 'Cuidado'],
    observe: [
      { symbol: 'Corona de doce estrellas', meaning: 'Ciclos cósmicos y plenitud de la creación.' },
      { symbol: 'Campo de trigo', meaning: 'La cosecha que nace del cuidado y la paciencia.' },
      { symbol: 'Escudo de Venus', meaning: 'Amor, belleza y atracción que fecundan la materia.' },
      { symbol: 'Caída de agua', meaning: 'Flujo constante de vida y emoción.' },
    ],
  },
  {
    id: 'emperor',
    name: 'El Emperador',
    number: 4,
    file: '04-the-emperor.png',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:RWS_Tarot_1910_-_04_The_Emperor.png',
    summary:
      'El Emperador representa la estructura, la autoridad y la capacidad de sostener un orden con voluntad.',
    keywords: ['Autoridad', 'Estructura', 'Estabilidad', 'Voluntad'],
    observe: [
      { symbol: 'Cetro con cruz ansada', meaning: 'Poder que une lo espiritual y lo material en el gobierno.' },
      { symbol: 'Cabezas de carnero en el trono', meaning: 'Energía iniciadora y firmeza del mando.' },
      { symbol: 'Globo en la mano', meaning: 'Dominio y responsabilidad sobre el mundo concreto.' },
      { symbol: 'Corona y trono', meaning: 'Autoridad instituida y límites que dan seguridad.' },
    ],
  },
  {
    id: 'hierophant',
    name: 'El Hierofante',
    number: 5,
    file: '05-the-hierophant.png',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:RWS_Tarot_1910_-_05_The_Hierophant.png',
    summary:
      'El Hierofante representa la tradición, la enseñanza formal y los vínculos que ordenan la vida en comunidad.',
    keywords: ['Tradición', 'Enseñanza', 'Fe', 'Comunidad'],
    observe: [
      { symbol: 'Corona triple', meaning: 'Los planos del conocimiento y la autoridad doctrinal.' },
      { symbol: 'Llaves cruzadas', meaning: 'Acceso al conocimiento y poder de interpretar la doctrina.' },
      { symbol: 'Signo de esoterismo', meaning: 'Distingue lo manifiesto de lo oculto en la enseñanza.' },
      { symbol: 'Dos ministros arrodillados', meaning: 'La transmisión de la fe dentro de una jerarquía.' },
    ],
  },
  {
    id: 'lovers',
    name: 'Los Enamorados',
    number: 6,
    file: '06-the-lovers.png',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:RWS_Tarot_1910_-_06_The_Lovers.png',
    summary:
      'Los Enamorados representan la atracción, la unión y las decisiones que nacen del vínculo afectivo.',
    keywords: ['Amor', 'Unión', 'Elección', 'Armonía'],
    observe: [
      { symbol: 'Ángel con alas extendidas', meaning: 'Influencia superior que bendice y guía la unión.' },
      { symbol: 'Árbol de la Vida', meaning: 'Plenitud y continuidad del vínculo.' },
      { symbol: 'Árbol del Conocimiento y serpiente', meaning: 'La experiencia del límite y la tentación.' },
      { symbol: 'Dos figuras desnudas', meaning: 'Inocencia y transparencia antes del deseo posesivo.' },
    ],
  },
  {
    id: 'chariot',
    name: 'El Carro',
    number: 7,
    file: '07-the-chariot.png',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:RWS_Tarot_1910_-_07_The_Chariot.png',
    summary:
      'El Carro representa el triunfo de la voluntad que aprende a conducir fuerzas opuestas.',
    keywords: ['Triunfo', 'Impulso', 'Control', 'Determinación'],
    observe: [
      { symbol: 'Espada desenvainada', meaning: 'Decisión y claridad para abrir camino.' },
      { symbol: 'Dos esfinges', meaning: 'Fuerzas contrarias que avanzan cuando se las dirige.' },
      { symbol: 'Coraza y piedra cúbica', meaning: 'Disciplina y estructura interior del conductor.' },
      { symbol: 'Ciudad al fondo', meaning: 'La meta conquistada tras el esfuerzo.' },
    ],
  },
  {
    id: 'strength',
    name: 'La Fuerza',
    number: 8,
    file: '08-strength.png',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:RWS_Tarot_1910_-_08_Strength.png',
    summary:
      'La Fuerza representa el coraje sereno que doma los impulsos sin violencia.',
    keywords: ['Coraje', 'Paciencia', 'Dominio', 'Compasión'],
    observe: [
      { symbol: 'Mujer que cierra las fauces del león', meaning: 'El dominio amable de la pasión por la naturaleza superior.' },
      { symbol: 'Cadena de flores', meaning: 'La ley divina como yugo suave que libera.' },
      { symbol: 'Lemniscata sobre la cabeza', meaning: 'Energía vital que se renueva en calma.' },
      { symbol: 'León', meaning: 'Impulso instintivo que se integra, no se destruye.' },
    ],
  },
  {
    id: 'hermit',
    name: 'El Ermitaño',
    number: 9,
    file: '09-the-hermit.png',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:RWS_Tarot_1910_-_09_The_Hermit.png',
    summary:
      'El Ermitaño representa la búsqueda interior, la prudencia y la luz que se comparte desde la experiencia.',
    keywords: ['Introspección', 'Prudencia', 'Soledad', 'Guía'],
    observe: [
      { symbol: 'Linterna con estrella', meaning: 'La luz interior que orienta en la oscuridad.' },
      { symbol: 'Faro en la eminencia', meaning: 'La experiencia que sirve de referencia a otros.' },
      { symbol: 'Manto y bastón', meaning: 'Retiro, protección y apoyo para el camino.' },
      { symbol: 'Cumbre nevada', meaning: 'La altura que se alcanza tras la renuncia.' },
    ],
  },
  {
    id: 'wheel-of-fortune',
    name: 'La Rueda de la Fortuna',
    number: 10,
    file: '10-wheel-of-fortune.png',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:RWS_Tarot_1910_-_10_Wheel_of_Fortune.png',
    summary:
      'La Rueda de la Fortuna representa los ciclos, el cambio y la oportunidad que llega con el movimiento.',
    keywords: ['Ciclos', 'Cambio', 'Destino', 'Oportunidad'],
    observe: [
      { symbol: 'Rueda con Rota', meaning: 'El giro constante de la vida y la fortuna.' },
      { symbol: 'Esfinge', meaning: 'Equilibrio y enigma en medio del movimiento.' },
      { symbol: 'Cuatro criaturas de Ezequiel', meaning: 'Los elementos y las estaciones que sostienen el ciclo.' },
      { symbol: 'Typhon en forma de serpiente', meaning: 'La fuerza descendente que arrastra y transforma.' },
    ],
  },
  {
    id: 'justice',
    name: 'La Justicia',
    number: 11,
    file: '11-justice.png',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:RWS_Tarot_1910_-_11_Justice.png',
    summary:
      'La Justicia representa el equilibrio, la verdad y la responsabilidad de cada acto.',
    keywords: ['Equilibrio', 'Verdad', 'Responsabilidad', 'Claridad'],
    observe: [
      { symbol: 'Balanza', meaning: 'Pesar los actos y sus consecuencias.' },
      { symbol: 'Espada', meaning: 'Decisión firme y corte con lo que no es justo.' },
      { symbol: 'Columnas', meaning: 'El umbral entre dos mundos que la figura custodia.' },
      { symbol: 'Corona y manto', meaning: 'Autoridad moral que no se impone por la fuerza.' },
    ],
  },
  {
    id: 'hanged-man',
    name: 'El Colgado',
    number: 12,
    file: '12-the-hanged-man.png',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:RWS_Tarot_1910_-_12_The_Hanged_Man.png',
    summary:
      'El Colgado representa la pausa fecunda, el cambio de perspectiva y el sacrificio que abre otra mirada.',
    keywords: ['Pausa', 'Perspectiva', 'Sacrificio', 'Revelación'],
    observe: [
      { symbol: 'Cruz Tau', meaning: 'El árbol del sacrificio que está vivo y florece.' },
      { symbol: 'Postura invertida', meaning: 'La mirada que se transforma al cambiar de posición.' },
      { symbol: 'Nimbo sobre la cabeza', meaning: 'Iluminación que llega en la suspensión.' },
      { symbol: 'Cuerda y piernas cruzadas', meaning: 'Aceptación voluntaria del límite.' },
    ],
  },
  {
    id: 'death',
    name: 'La Muerte',
    number: 13,
    file: '13-death.png',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:RWS_Tarot_1910_-_13_Death.png',
    summary:
      'La Muerte representa el cierre de una etapa y la transformación que abre paso a lo que sigue.',
    keywords: ['Cierre', 'Transformación', 'Renacimiento', 'Desapego'],
    observe: [
      { symbol: 'Jinete con estandarte negro', meaning: 'El cambio que avanza sin detenerse.' },
      { symbol: 'Rosa mística', meaning: 'La vida que persiste dentro de la transformación.' },
      { symbol: 'Sol entre las columnas', meaning: 'La inmortalidad que se asoma al final del ciclo.' },
      { symbol: 'Figuras que caen', meaning: 'Todo lo que debe dejar su lugar para que lo nuevo nazca.' },
    ],
  },
  {
    id: 'temperance',
    name: 'La Templanza',
    number: 14,
    file: '14-temperance.png',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:RWS_Tarot_1910_-_14_Temperance.png',
    summary:
      'La Templanza representa la moderación, la armonía y la integración paciente de los contrarios.',
    keywords: ['Moderación', 'Armonía', 'Paciencia', 'Integración'],
    observe: [
      { symbol: 'Dos cálices', meaning: 'La mezcla medida de las esencias de la vida.' },
      { symbol: 'Pie en tierra y pie en agua', meaning: 'Equilibrio entre lo concreto y lo emocional.' },
      { symbol: 'Signo del sol en la frente', meaning: 'Claridad interior que guía la medida.' },
      { symbol: 'Sendero hacia la luz', meaning: 'El camino gradual hacia la plenitud.' },
    ],
  },
  {
    id: 'devil',
    name: 'El Diablo',
    number: 15,
    file: '15-the-devil.png',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:RWS_Tarot_1910_-_15_The_Devil.png',
    summary:
      'El Diablo representa los apegos, los miedos y las ataduras que se sostienen por decisión propia.',
    keywords: ['Apego', 'Tentación', 'Sombra', 'Libertad'],
    observe: [
      { symbol: 'Macho cabrío con alas de murciélago', meaning: 'La energía instintiva que se impone sobre el altar.' },
      { symbol: 'Cadenas flojas', meaning: 'Ataduras que pueden soltarse si se reconoce el poder propio.' },
      { symbol: 'Antorcha invertida', meaning: 'El deseo que se dirige hacia la materia.' },
      { symbol: 'Pentagrama invertido', meaning: 'El orden espiritual trastocado por el apego.' },
    ],
  },
  {
    id: 'tower',
    name: 'La Torre',
    number: 16,
    file: '16-the-tower.png',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:RWS_Tarot_1910_-_16_The_Tower.png',
    summary:
      'La Torre representa la crisis que derriba lo falso y obliga a reconstruir sobre bases reales.',
    keywords: ['Crisis', 'Ruptura', 'Verdad', 'Reconstrucción'],
    observe: [
      { symbol: 'Rayo', meaning: 'La sacudida súbita que revela lo que no sostenía.' },
      { symbol: 'Corona que cae', meaning: 'El orgullo y el poder mal fundados que se derrumban.' },
      { symbol: 'Personas que caen', meaning: 'Las certezas y las identidades que se pierden.' },
      { symbol: 'Torre sobre la roca', meaning: 'La estructura que se creía firme y se muestra frágil.' },
    ],
  },
  {
    id: 'star',
    name: 'La Estrella',
    number: 17,
    file: '17-the-star.png',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:RWS_Tarot_1910_-_17_The_Star.png',
    summary:
      'La Estrella representa la esperanza, la sanación y la confianza que vuelve después de la tormenta.',
    keywords: ['Esperanza', 'Sanación', 'Inspiración', 'Confianza'],
    observe: [
      { symbol: 'Gran estrella de ocho rayos', meaning: 'La luz que guía y renueva la fe.' },
      { symbol: 'Dos jarras de agua', meaning: 'La energía que se reparte entre lo consciente y lo profundo.' },
      { symbol: 'Desnudez serena', meaning: 'Autenticidad y transparencia después de la crisis.' },
      { symbol: 'Siete estrellas menores', meaning: 'Los ciclos y las promesas que acompañan la esperanza.' },
    ],
  },
  {
    id: 'moon',
    name: 'La Luna',
    number: 18,
    file: '18-the-moon.png',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:RWS_Tarot_1910_-_18_The_Moon.png',
    summary:
      'La Luna representa la intuición, los temores y el camino incierto que se recorre con luz reflejada.',
    keywords: ['Intuición', 'Temor', 'Incertidumbre', 'Sueño'],
    observe: [
      { symbol: 'Luna creciente', meaning: 'La luz indirecta que ilumina solo una parte.' },
      { symbol: 'Perro y lobo', meaning: 'Los miedos de la mente natural ante lo desconocido.' },
      { symbol: 'Camino entre torres', meaning: 'El umbral hacia lo que aún no se comprende.' },
      { symbol: 'Cangrejo que emerge', meaning: 'Lo profundo que asoma desde el inconsciente.' },
    ],
  },
  {
    id: 'sun',
    name: 'El Sol',
    number: 19,
    file: '19-the-sun.png',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:RWS_Tarot_1910_-_19_The_Sun.png',
    summary:
      'El Sol representa la claridad, la alegría y la confianza que brota de la sencillez.',
    keywords: ['Claridad', 'Alegría', 'Vitalidad', 'Sencillez'],
    observe: [
      { symbol: 'Niño desnudo', meaning: 'Inocencia y sabiduría que no necesitan defensas.' },
      { symbol: 'Caballo blanco', meaning: 'Impulso vital limpio y disponible.' },
      { symbol: 'Estandarte rojo', meaning: 'Valor y deseo de vivir con plenitud.' },
      { symbol: 'Girasoles', meaning: 'La orientación natural hacia la luz.' },
    ],
  },
  {
    id: 'judgement',
    name: 'El Juicio',
    number: 20,
    file: '20-judgement.png',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:RWS_Tarot_1910_-_20_Judgement.png',
    summary:
      'El Juicio representa el despertar, la llamada interior y la renovación que responde a una verdad más honda.',
    keywords: ['Despertar', 'Renovación', 'Llamado', 'Conciencia'],
    observe: [
      { symbol: 'Ángel con trompeta', meaning: 'La llamada que despierta y convoca.' },
      { symbol: 'Cruz en el estandarte', meaning: 'El centro espiritual que orienta la transformación.' },
      { symbol: 'Figuras que se levantan', meaning: 'La vida que responde desde lo más profundo.' },
      { symbol: 'Montañas y agua', meaning: 'El paso de lo antiguo a una conciencia renovada.' },
    ],
  },
  {
    id: 'world',
    name: 'El Mundo',
    number: 21,
    file: '21-the-world.png',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:RWS_Tarot_1910_-_21_The_World.png',
    summary:
      'El Mundo representa la plenitud, el cierre de un ciclo y la integración de todo lo aprendido.',
    keywords: ['Plenitud', 'Cierre', 'Integración', 'Logro'],
    observe: [
      { symbol: 'Corona de laurel', meaning: 'El ciclo completo que se abraza y se celebra.' },
      { symbol: 'Figura central', meaning: 'La danza del yo reconciliado consigo mismo.' },
      { symbol: 'Cuatro criaturas en las esquinas', meaning: 'Los elementos que sostienen la totalidad.' },
      { symbol: 'Varas y guirnalda', meaning: 'La continuidad del viaje que vuelve a empezar.' },
    ],
  },
]

export const majorArcanaCards: Card[] = majorArcanaCardSeeds.map((seed) => ({
  id: seed.id,
  name: seed.name,
  number: String(seed.number),
  numberLabel: String(seed.number),
  tomeId: 'major-arcana',
  tomeTitle: 'Arcanos mayores',
  edition: majorArcanaEdition,
  discover: {
    summary: seed.summary,
    keywords: seed.keywords,
  },
  observe: seed.observe,
  image: {
    alt: `${seed.name}, carta del tarot Rider-Waite-Smith ilustrada por ${majorArcanaArtist}`,
    localPath: `${import.meta.env.BASE_URL}images/major-arcana/${seed.file}`,
    creator: majorArcanaArtist,
    sourceUrl: seed.sourceUrl,
    licenseName: majorArcanaLicenseName,
    licenseUrl: majorArcanaLicenseUrl,
  },
}))
