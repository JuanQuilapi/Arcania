import type { MainMenuEntry } from './types'

export const mainMenuEntries: MainMenuEntry[] = [
  {
    id: 'grimoire',
    title: 'Mi Grimorio',
    subtitle: '22 arcanos mayores',
    image: {
      src: `${import.meta.env.BASE_URL}images/grimoire/menu-book.webp`,
      alt: '',
    },
  },
  {
    id: 'spreads',
    title: 'Tiradas',
    subtitle: 'Guía y práctica',
    symbol: '✦',
  },
]
