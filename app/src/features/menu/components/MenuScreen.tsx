import { SiteHeader } from '../../../shared/components/SiteHeader'
import type { MainMenuEntry, MainMenuEntryId } from '../data/types'
import '../menu.css'

type MenuScreenProps = {
  entries: MainMenuEntry[]
  onOpenEntry: (id: MainMenuEntryId) => void
}

export function MenuScreen({ entries, onOpenEntry }: MenuScreenProps) {
  return (
    <main className="app-shell">
      <SiteHeader />

      <section className="menu-layout" id="home" aria-labelledby="menu-title">
        <p className="eyebrow">Tu estudio</p>
        <h1 id="menu-title">Aprende tarot.</h1>

        <nav className="menu-nav" aria-label="Menú principal">
          <ul className="menu-list">
            {entries.map((entry) => (
              <li key={entry.id}>
                <button className="menu-entry" onClick={() => onOpenEntry(entry.id)}>
                  {entry.image ? (
                    <img className="menu-entry-image" src={entry.image.src} alt={entry.image.alt} />
                  ) : (
                    <span className="menu-entry-symbol" aria-hidden="true">✳</span>
                  )}
                  <span className="menu-entry-title">{entry.title}</span>
                  <span className="menu-entry-arrow" aria-hidden="true">→</span>
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </section>
    </main>
  )
}
