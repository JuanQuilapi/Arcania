type SiteHeaderProps = {
  onHome: () => void
}

export function SiteHeader({ onHome }: SiteHeaderProps) {
  return (
    <header className="site-header" aria-label="Arcania">
      <a className="brand-mark" href="#home" onClick={onHome}>
        <span className="brand-symbol" aria-hidden="true">✳</span>
        <span>Arcania</span>
      </a>
      <span className="header-note">Un estudio sereno de las cartas</span>
    </header>
  )
}
