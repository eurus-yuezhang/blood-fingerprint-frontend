function Header({ title, subtitle, badge }) {
  return (
    <header className="topbar">
      <div>
        <p className="eyebrow">Forensic Dashboard</p>
        <h2>{title}</h2>
        <p className="topbar__subtitle">{subtitle}</p>
      </div>
      <div className="topbar__status">
        <span className="status-dot"></span>
        <span>{badge}</span>
      </div>
    </header>
  )
}

export default Header
