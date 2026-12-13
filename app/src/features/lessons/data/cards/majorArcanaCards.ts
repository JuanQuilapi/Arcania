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
}

const majorArcanaCardSeeds: MajorArcanaCardSeed[] = [
  { id: 'magician', name: 'El Mago', number: 1, file: '01-the-magician.png', sourceUrl: 'https://commons.wikimedia.org/wiki/File:RWS_Tarot_1910_-_01_The_Magician.png' },
  { id: 'high-priestess', name: 'La Sacerdotisa', number: 2, file: '02-the-high-priestess.png', sourceUrl: 'https://commons.wikimedia.org/wiki/File:RWS_Tarot_1910_-_02_The_High_Priestess.png' },
  { id: 'empress', name: 'La Emperatriz', number: 3, file: '03-the-empress.png', sourceUrl: 'https://commons.wikimedia.org/wiki/File:RWS_Tarot_1910_-_03_The_Empress.png' },
  { id: 'emperor', name: 'El Emperador', number: 4, file: '04-the-emperor.png', sourceUrl: 'https://commons.wikimedia.org/wiki/File:RWS_Tarot_1910_-_04_The_Emperor.png' },
  { id: 'hierophant', name: 'El Hierofante', number: 5, file: '05-the-hierophant.png', sourceUrl: 'https://commons.wikimedia.org/wiki/File:RWS_Tarot_1910_-_05_The_Hierophant.png' },
  { id: 'lovers', name: 'Los Enamorados', number: 6, file: '06-the-lovers.png', sourceUrl: 'https://commons.wikimedia.org/wiki/File:RWS_Tarot_1910_-_06_The_Lovers.png' },
  { id: 'chariot', name: 'El Carro', number: 7, file: '07-the-chariot.png', sourceUrl: 'https://commons.wikimedia.org/wiki/File:RWS_Tarot_1910_-_07_The_Chariot.png' },
  { id: 'strength', name: 'La Fuerza', number: 8, file: '08-strength.png', sourceUrl: 'https://commons.wikimedia.org/wiki/File:RWS_Tarot_1910_-_08_Strength.png' },
  { id: 'hermit', name: 'El Ermitaño', number: 9, file: '09-the-hermit.png', sourceUrl: 'https://commons.wikimedia.org/wiki/File:RWS_Tarot_1910_-_09_The_Hermit.png' },
  { id: 'wheel-of-fortune', name: 'La Rueda de la Fortuna', number: 10, file: '10-wheel-of-fortune.png', sourceUrl: 'https://commons.wikimedia.org/wiki/File:RWS_Tarot_1910_-_10_Wheel_of_Fortune.png' },
  { id: 'justice', name: 'La Justicia', number: 11, file: '11-justice.png', sourceUrl: 'https://commons.wikimedia.org/wiki/File:RWS_Tarot_1910_-_11_Justice.png' },
  { id: 'hanged-man', name: 'El Colgado', number: 12, file: '12-the-hanged-man.png', sourceUrl: 'https://commons.wikimedia.org/wiki/File:RWS_Tarot_1910_-_12_The_Hanged_Man.png' },
  { id: 'death', name: 'La Muerte', number: 13, file: '13-death.png', sourceUrl: 'https://commons.wikimedia.org/wiki/File:RWS_Tarot_1910_-_13_Death.png' },
  { id: 'temperance', name: 'La Templanza', number: 14, file: '14-temperance.png', sourceUrl: 'https://commons.wikimedia.org/wiki/File:RWS_Tarot_1910_-_14_Temperance.png' },
  { id: 'devil', name: 'El Diablo', number: 15, file: '15-the-devil.png', sourceUrl: 'https://commons.wikimedia.org/wiki/File:RWS_Tarot_1910_-_15_The_Devil.png' },
  { id: 'tower', name: 'La Torre', number: 16, file: '16-the-tower.png', sourceUrl: 'https://commons.wikimedia.org/wiki/File:RWS_Tarot_1910_-_16_The_Tower.png' },
  { id: 'star', name: 'La Estrella', number: 17, file: '17-the-star.png', sourceUrl: 'https://commons.wikimedia.org/wiki/File:RWS_Tarot_1910_-_17_The_Star.png' },
  { id: 'moon', name: 'La Luna', number: 18, file: '18-the-moon.png', sourceUrl: 'https://commons.wikimedia.org/wiki/File:RWS_Tarot_1910_-_18_The_Moon.png' },
  { id: 'sun', name: 'El Sol', number: 19, file: '19-the-sun.png', sourceUrl: 'https://commons.wikimedia.org/wiki/File:RWS_Tarot_1910_-_19_The_Sun.png' },
  { id: 'judgement', name: 'El Juicio', number: 20, file: '20-judgement.png', sourceUrl: 'https://commons.wikimedia.org/wiki/File:RWS_Tarot_1910_-_20_Judgement.png' },
  { id: 'world', name: 'El Mundo', number: 21, file: '21-the-world.png', sourceUrl: 'https://commons.wikimedia.org/wiki/File:RWS_Tarot_1910_-_21_The_World.png' },
]

export const majorArcanaCards: Card[] = majorArcanaCardSeeds.map((seed) => ({
  id: seed.id,
  name: seed.name,
  number: String(seed.number),
  numberLabel: String(seed.number),
  tomeId: 'major-arcana',
  tomeTitle: 'Arcanos mayores',
  edition: majorArcanaEdition,
  image: {
    alt: `${seed.name}, carta del tarot Rider-Waite-Smith ilustrada por ${majorArcanaArtist}`,
    localPath: `${import.meta.env.BASE_URL}images/major-arcana/${seed.file}`,
    creator: majorArcanaArtist,
    sourceUrl: seed.sourceUrl,
    licenseName: majorArcanaLicenseName,
    licenseUrl: majorArcanaLicenseUrl,
  },
}))
