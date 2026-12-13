export type MainMenuEntryId = 'lessons'

export type MainMenuEntry = {
  id: MainMenuEntryId
  title: string
  image?: {
    src: string
    alt: string
  }
}
