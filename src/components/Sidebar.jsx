const navItems = [
  { id: 'overview', label: 'Overview', short: 'OV' },
  { id: 'analysis', label: 'Fingerprint Analysis', short: 'FA' },
  { id: 'explorer', label: 'Minutiae Explorer', short: 'ME' },
  { id: 'review', label: 'Output Review', short: 'OR' },
]

function Sidebar({ activePage, onNavigate }) {
  return (
    <aside className="sidebar">
      <div className="sidebar__brand">
        <div className="sidebar__emblem">BF</div>
        <div>
          <p className="sidebar__eyebrow">Capstone Project 26</p>
          <h1>Blood Fingerprint</h1>
          <p className="sidebar__brand-subtitle">Analysis Interface</p>
        </div>
      </div>

      <nav className="sidebar__nav" aria-label="Primary navigation">
        {navItems.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`sidebar__nav-item ${activePage === item.id ? 'is-active' : ''}`}
            onClick={() => onNavigate(item.id)}
          >
            <span className="sidebar__nav-mark">{item.short}</span>
            <span>{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="sidebar__footer">
        <p className="sidebar__eyebrow">Current mode</p>
        <strong>UI Prototype / Backend Pending</strong>
        <span>dwsq.exe, mindtct.exe, and nfiq.exe remain mocked in the frontend.</span>
      </div>
    </aside>
  )
}

export default Sidebar
