import './site.css'

type SiteHeaderProps = {
  onHome?: () => void
}

export function SiteHeader({ onHome }: SiteHeaderProps) {
  return (
    <header className="site-header" aria-label="Arcania">
      {onHome ? (
        <button className="app-bar-button" type="button" onClick={onHome} aria-label="Volver al menú">
          <span aria-hidden="true">‹</span>
        </button>
      ) : (
        <span className="app-bar-slot" aria-hidden="true" />
      )}

      <a className="brand-mark" href="#/" onClick={onHome}>
        <span className="brand-symbol" aria-hidden="true">✳</span>
        <span>Arcania</span>
      </a>

      <span className="app-bar-slot" aria-hidden="true" />
    </header>
  )
}
