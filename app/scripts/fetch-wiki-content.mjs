#!/usr/bin/env node
import { existsSync } from 'node:fs'
import { mkdir, writeFile } from 'node:fs/promises'
import path from 'node:path'
import process from 'node:process'
import { fileURLToPath } from 'node:url'

const appRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const imageDirectory = path.join(appRoot, 'public', 'images', 'major-arcana')
const contentDirectory = path.join(appRoot, 'content', 'major-arcana')
const wikisourceDirectory = path.join(contentDirectory, 'wikisource')

const force = process.argv.includes('--force')
const userAgent =
  'ArcaniaContentFetcher/1.0 (https://github.com/JuanQuilapi/Arcania; development content import)'

const commonsApi = 'https://commons.wikimedia.org/w/api.php'
const wikisourceApi = 'https://en.wikisource.org/w/api.php'
const thumbnailWidth = 300

const cards = [
  { number: 0, name: 'The Fool', spanishName: 'El Loco' },
  { number: 1, name: 'The Magician', spanishName: 'El Mago' },
  { number: 2, name: 'The High Priestess', spanishName: 'La Sacerdotisa' },
  { number: 3, name: 'The Empress', spanishName: 'La Emperatriz' },
  { number: 4, name: 'The Emperor', spanishName: 'El Emperador' },
  { number: 5, name: 'The Hierophant', spanishName: 'El Hierofante' },
  { number: 6, name: 'The Lovers', spanishName: 'Los Enamorados' },
  { number: 7, name: 'The Chariot', spanishName: 'El Carro' },
  { number: 8, name: 'Strength', spanishName: 'La Fuerza' },
  { number: 9, name: 'The Hermit', spanishName: 'El Ermitaño' },
  { number: 10, name: 'Wheel of Fortune', spanishName: 'La Rueda de la Fortuna' },
  { number: 11, name: 'Justice', spanishName: 'La Justicia' },
  { number: 12, name: 'The Hanged Man', spanishName: 'El Colgado' },
  { number: 13, name: 'Death', spanishName: 'La Muerte' },
  { number: 14, name: 'Temperance', spanishName: 'La Templanza' },
  { number: 15, name: 'The Devil', spanishName: 'El Diablo' },
  { number: 16, name: 'The Tower', spanishName: 'La Torre' },
  { number: 17, name: 'The Star', spanishName: 'La Estrella' },
  { number: 18, name: 'The Moon', spanishName: 'La Luna' },
  { number: 19, name: 'The Sun', spanishName: 'El Sol' },
  { number: 20, name: 'Judgement', spanishName: 'El Juicio' },
  { number: 21, name: 'The World', spanishName: 'El Mundo' },
]

const wikisourcePages = [
  { id: 'part-2', title: 'The Pictorial Key to the Tarot/Part 2' },
  { id: 'part-3', title: 'The Pictorial Key to the Tarot/Part 3' },
]

const delay = (milliseconds) => new Promise((resolve) => setTimeout(resolve, milliseconds))

function pad(number) {
  return String(number).padStart(2, '0')
}

function slugify(value) {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

function decodeEntities(value) {
  const named = {
    amp: '&',
    lt: '<',
    gt: '>',
    quot: '"',
    apos: "'",
    nbsp: ' ',
    mdash: '—',
    ndash: '–',
    hellip: '…',
    lsquo: '‘',
    rsquo: '’',
    ldquo: '“',
    rdquo: '”',
  }

  return value
    .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)))
    .replace(/&#x([0-9a-f]+);/gi, (_, code) => String.fromCodePoint(Number.parseInt(code, 16)))
    .replace(/&([a-z]+);/gi, (match, name) => named[name.toLowerCase()] ?? match)
}

function htmlToText(html) {
  return decodeEntities(
    html
      .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, ' ')
      .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, ' ')
      .replace(/<br\s*\/?>/gi, '\n')
      .replace(/<\/(p|div|h[1-6]|li|tr|blockquote|section)>/gi, '\n')
      .replace(/<[^>]+>/g, ' '),
  )
    .replace(/[ \t\f\v]+/g, ' ')
    .replace(/ *\n */g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim()
}

function metadataValue(metadata, key) {
  return htmlToText(metadata[key]?.value ?? '').replace(/\s+/g, ' ').trim()
}

async function request(url, label, { asJson = true } = {}) {
  const attempts = 3
  let lastError

  for (let attempt = 1; attempt <= attempts; attempt += 1) {
    try {
      const response = await fetch(url, {
        headers: {
          'User-Agent': userAgent,
          Accept: asJson ? 'application/json' : '*/*',
        },
      })

      if (response.ok) {
        return asJson ? response.json() : Buffer.from(await response.arrayBuffer())
      }

      if (response.status !== 429 && response.status < 500) {
        throw new Error(`${label}: HTTP ${response.status} ${response.statusText}`)
      }

      lastError = new Error(`${label}: HTTP ${response.status} ${response.statusText}`)
    } catch (error) {
      lastError = error
      if (attempt === attempts) throw error
    }

    await delay(600 * attempt)
  }

  throw lastError
}

function commonsFileTitle(card) {
  return `File:RWS Tarot 1910 - ${pad(card.number)} ${card.name}.png`
}

async function fetchImages() {
  const titles = cards.map(commonsFileTitle)
  const url = new URL(commonsApi)
  url.search = new URLSearchParams({
    action: 'query',
    prop: 'imageinfo',
    iiprop: 'url|size|extmetadata',
    iiurlwidth: String(thumbnailWidth),
    format: 'json',
    formatversion: '2',
    titles: titles.join('|'),
  }).toString()

  const data = await request(url, 'Commons image metadata')
  const pages = data.query?.pages ?? []
  const warnings = []
  const images = []

  for (const card of cards) {
    const title = commonsFileTitle(card)
    const page = pages.find((candidate) => candidate.title === title)
    const info = page?.imageinfo?.[0]

    if (!page || page.missing || !info) {
      throw new Error(`No se encontró la imagen «${title}» en Wikimedia Commons`)
    }

    if (!info.thumburl && !info.url) {
      throw new Error(`La imagen «${title}» no expone una URL de descarga`)
    }

    const license = metadataValue(info.extmetadata ?? {}, 'LicenseShortName')
    if (!license) {
      throw new Error(`La imagen «${title}» no declara licencia en Commons`)
    }

    if (!/public domain|cc0|cc[- ]by/i.test(license)) {
      warnings.push(`${title}: revisar licencia «${license}» antes de usar la imagen`)
    }

    const fileName = `${pad(card.number)}-${slugify(card.name)}.png`
    const filePath = path.join(imageDirectory, fileName)
    const downloadUrl = (info.thumburl || info.url).split('?')[0]

    if (force || !existsSync(filePath)) {
      const image = await request(downloadUrl, `Imagen ${title}`, { asJson: false })
      await writeFile(filePath, image)
      console.log(`Descargada ${fileName}`)
      await delay(150)
    } else {
      console.log(`Conservada ${fileName}`)
    }

    images.push({
      number: card.number,
      name: card.name,
      spanishName: card.spanishName,
      file: fileName,
      publicPath: `images/major-arcana/${fileName}`,
      commonsTitle: title,
      sourceUrl: info.descriptionurl,
      downloadUrl,
      width: info.thumbwidth ?? info.width,
      height: info.thumbheight ?? info.height,
      artist: metadataValue(info.extmetadata ?? {}, 'Artist'),
      credit: metadataValue(info.extmetadata ?? {}, 'Credit'),
      license,
      licenseUrl: info.extmetadata?.LicenseUrl?.value?.trim() ?? '',
      attributionRequired: metadataValue(info.extmetadata ?? {}, 'AttributionRequired') === 'true',
    })
  }

  return { images, warnings }
}

async function fetchWikisourceTexts() {
  const sources = []

  for (const page of wikisourcePages) {
    const url = new URL(wikisourceApi)
    url.search = new URLSearchParams({
      action: 'parse',
      page: page.title,
      prop: 'text',
      format: 'json',
      formatversion: '2',
      disableeditsection: '1',
      disabletoc: '1',
    }).toString()

    const data = await request(url, `Wikisource ${page.title}`)
    const text = htmlToText(data.parse?.text ?? '')

    if (text.length === 0) {
      throw new Error(`Wikisource devolvió un texto vacío para «${page.title}»`)
    }

    const fileName = `${page.id}.txt`
    const sourceUrl = `https://en.wikisource.org/wiki/${page.title.replace(/ /g, '_')}`
    const header = [
      `Title: ${page.title}`,
      `Source: ${sourceUrl}`,
      `Retrieved: ${new Date().toISOString()}`,
      '',
      '',
    ].join('\n')

    await writeFile(path.join(wikisourceDirectory, fileName), `${header}${text}\n`)

    sources.push({
      id: page.id,
      title: page.title,
      sourceUrl,
      file: `wikisource/${fileName}`,
      characters: text.length,
    })
    console.log(`Descargado wikisource/${fileName}`)
  }

  return sources
}

async function main() {
  await mkdir(imageDirectory, { recursive: true })
  await mkdir(wikisourceDirectory, { recursive: true })

  const { images, warnings } = await fetchImages()
  const wikisource = await fetchWikisourceTexts()

  const manifest = {
    generatedAt: new Date().toISOString(),
    commonsCategory: 'Category:Rider-Waite tarot deck',
    imageSource: 'https://commons.wikimedia.org/wiki/Category:Rider-Waite_tarot_deck',
    wikisourceSource: 'https://en.wikisource.org/wiki/The_Pictorial_Key_to_the_Tarot',
    images,
    wikisource,
  }

  await writeFile(
    path.join(contentDirectory, 'manifest.json'),
    `${JSON.stringify(manifest, null, 2)}\n`,
  )

  console.log(`\nContenido generado en ${path.relative(appRoot, contentDirectory)}`)

  if (warnings.length > 0) {
    console.warn('\nAdvertencias de licencia:')
    for (const warning of warnings) console.warn(`- ${warning}`)
  }
}

main().catch((error) => {
  console.error(`\nError al obtener contenido: ${error.message}`)
  process.exitCode = 1
})
