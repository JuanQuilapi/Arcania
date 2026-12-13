export type AppRoute =
  | { name: 'menu' }
  | { name: 'lessons' }
  | { name: 'tome'; tomeId: string }
  | { name: 'lesson'; lessonId: string }

const lessonsSection = 'lecciones'
const tomesSection = 'tomos'

export function parseHashRoute(hash: string): AppRoute {
  const path = hash.replace(/^#/, '').replace(/^\/+/, '')
  const [section, rawId, ...rest] = path.split('/')

  if (section !== lessonsSection) {
    if (section === tomesSection && rawId && rest.length === 0) {
      try {
        return { name: 'tome', tomeId: decodeURIComponent(rawId) }
      } catch {
        return { name: 'menu' }
      }
    }

    return { name: 'menu' }
  }

  if (rawId === undefined || rawId === '') {
    return rest.length === 0 ? { name: 'lessons' } : { name: 'menu' }
  }

  if (rest.length > 0) {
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
  if (route.name === 'lessons') return `#/${lessonsSection}`
  if (route.name === 'tome') return `#/${tomesSection}/${encodeURIComponent(route.tomeId)}`
  return `#/${lessonsSection}/${encodeURIComponent(route.lessonId)}`
}
