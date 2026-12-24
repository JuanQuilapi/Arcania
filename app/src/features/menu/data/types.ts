export type MainMenuEntryId = 'grimoire' | 'spreads'

export type MainMenuEntry = {
  id: MainMenuEntryId
  title: string
  subtitle?: string
  symbol?: string
  image?: {
    src: string
    alt: string
  }
}
