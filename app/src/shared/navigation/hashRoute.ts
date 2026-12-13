export type AppRoute =
  | { name: 'menu' }
  | { name: 'lesson'; lessonId: string }

const lessonsSection = 'lecciones'

export function parseHashRoute(hash: string): AppRoute {
  const path = hash.replace(/^#/, '').replace(/^\/+/, '')
  const [section, rawId, ...rest] = path.split('/')

  if (section !== lessonsSection || !rawId || rest.length > 0) {
    return { name: 'menu' }
  }

  try {
    return { name: 'lesson', lessonId: decodeURIComponent(rawId) }
  } catch {
    return { name: 'menu' }
  }
}

export function routeToHash(route: AppRoute): string {
  return route.name === 'menu'
    ? '#/'
    : `#/${lessonsSection}/${encodeURIComponent(route.lessonId)}`
}
