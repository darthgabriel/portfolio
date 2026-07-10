const navItems = [
  { id: 'home', label: 'Inicio', icon: 'bi-terminal' },
  { id: 'projects', label: 'Proyectos', icon: 'bi-grid' },
  { id: 'about', label: 'Sobre mí', icon: 'bi-person' }
]

export default function Navbar({ page, onNavigate }) {
  return (
    <nav className="navbar navbar-expand-lg navbar-custom sticky-top">
      <div className="container">
        <button
          className="navbar-brand btn btn-link text-decoration-none"
          onClick={() => onNavigate('home')}
        >
          <span className="text-secondary font-mono me-2" style={{ fontSize: '0.8rem' }}>~/$</span>
          <span className="gradient">portfolio</span>
        </button>
        <button
          className="navbar-toggler border-0"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-label="Toggle navigation"
        >
          <i className="bi bi-list text-white fs-4"></i>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto align-items-lg-center gap-1">
            {navItems.map(item => (
              <li className="nav-item" key={item.id}>
                <button
                  className={`nav-link btn btn-link ${page === item.id ? 'active' : ''}`}
                  onClick={() => onNavigate(item.id)}
                >
                  <i className={`bi ${item.icon} me-1`}></i>
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  )
}
