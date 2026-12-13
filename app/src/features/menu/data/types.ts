export type MainMenuEntryId = 'grimoire'

export type MainMenuEntry = {
  id: MainMenuEntryId
  title: string
  subtitle?: string
  image?: {
    src: string
    alt: string
  }
}
