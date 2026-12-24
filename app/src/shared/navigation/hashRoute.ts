export type AppRoute =
  | { name: 'menu' }
  | { name: 'grimoire' }
  | { name: 'mixed-practice' }
  | { name: 'spreads' }
  | { name: 'lesson'; lessonId: string }

const lessonsSection = 'lecciones'
const grimoireSection = 'grimorio'
const spreadsSection = 'tiradas'

export function parseHashRoute(hash: string): AppRoute {
  const path = hash.replace(/^#/, '').replace(/^\/+/, '')
  const [section, rawId, ...rest] = path.split('/')

  if (section === 'practica-libre') {
    return !rawId && rest.length === 0 ? { name: 'mixed-practice' } : { name: 'menu' }
  }

  if (section === grimoireSection) {
    return !rawId && rest.length === 0 ? { name: 'grimoire' } : { name: 'menu' }
  }

  if (section === spreadsSection) {
    return !rawId && rest.length === 0 ? { name: 'spreads' } : { name: 'menu' }
  }

  if (section !== lessonsSection) {
    return { name: 'menu' }
  }

  if (!rawId || rest.length > 0) {
    return { name: 'menu' }
  }

  try {
    return { name: 'lesson', lessonId: decodeURIComponent(rawId) }
  } catch {
    return { name: 'menu' }
  }
}

export function routeToHash(route: AppRoute): string {
  if (route.name === 'menu') return '#/'
  if (route.name === 'mixed-practice') return '#/practica-libre'
  if (route.name === 'grimoire') return `#/${grimoireSection}`
  if (route.name === 'spreads') return `#/${spreadsSection}`
  return `#/${lessonsSection}/${encodeURIComponent(route.lessonId)}`
}
