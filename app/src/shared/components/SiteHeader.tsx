import './site.css'

type SiteHeaderProps = {
  onHome?: () => void
  onBack?: () => void
  backLabel?: string
}

export function SiteHeader({
  onHome,
  onBack,
  backLabel = 'Volver',
}: SiteHeaderProps) {
  return (
    <header className="site-header" aria-label="Arcania">
      {onBack ? (
        <button className="app-bar-button" type="button" onClick={onBack} aria-label={backLabel}>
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
