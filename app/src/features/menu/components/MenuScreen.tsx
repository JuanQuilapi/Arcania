import '../../../shared/components/arcane.css'
import { SiteHeader } from '../../../shared/components/SiteHeader'
import type { MainMenuEntry, MainMenuEntryId } from '../data/types'
import '../menu.css'

type MenuScreenProps = {
  entries: MainMenuEntry[]
  onOpenEntry: (id: MainMenuEntryId) => void
}

export function MenuScreen({ entries, onOpenEntry }: MenuScreenProps) {
  return (
    <main className="app-shell arcane-shell menu-shell">
      <SiteHeader />

      <section className="menu-layout" id="home" aria-labelledby="menu-title">
        <div className="menu-intro">
          <p className="eyebrow">Tu estudio</p>
          <h1 id="menu-title">Aprende tarot.</h1>
          <p className="menu-subtitle">
            Abre tu grimorio, estudia las cartas y aprende a leer cada tirada.
          </p>
        </div>

        <nav className="menu-nav" aria-label="Menú principal">
          <ul className="menu-list">
            {entries.map((entry) => (
              <li key={entry.id}>
                <button
                  className="menu-entry"
                  type="button"
                  aria-label={`Abrir ${entry.title}`}
                  onClick={() => onOpenEntry(entry.id)}
                >
                  <span className="menu-entry-halo" aria-hidden="true" />
                  {entry.image ? (
                    <span className="menu-entry-book">
                      <img
                        className="menu-entry-image"
                        src={entry.image.src}
                        alt={entry.image.alt}
                        draggable={false}
                      />
                    </span>
                  ) : (
                    <span className="menu-entry-symbol" aria-hidden="true">
                      {entry.symbol ?? '✳'}
                    </span>
                  )}
                  <span className="menu-entry-copy">
                    <span className="menu-entry-title">{entry.title}</span>
                    {entry.subtitle && (
                      <span className="menu-entry-subtitle">{entry.subtitle}</span>
                    )}
                  </span>
                  <span className="menu-entry-arrow" aria-hidden="true">
                    →
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </section>
    </main>
  )
}
