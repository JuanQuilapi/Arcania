export type AppRoute =
  | { name: 'menu' }
  | { name: 'grimoire' }
  | { name: 'lesson'; lessonId: string }

const lessonsSection = 'lecciones'
const grimoireSection = 'grimorio'

export function parseHashRoute(hash: string): AppRoute {
  const path = hash.replace(/^#/, '').replace(/^\/+/, '')
  const [section, rawId, ...rest] = path.split('/')

  if (section === grimoireSection) {
    return !rawId && rest.length === 0 ? { name: 'grimoire' } : { name: 'menu' }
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
  if (route.name === 'grimoire') return `#/${grimoireSection}`
  return `#/${lessonsSection}/${encodeURIComponent(route.lessonId)}`
}
