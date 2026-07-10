export default function About() {
  return (
    <div className="container py-5">
      <div className="row g-5">
        <div className="col-lg-4">
          <div className="about-card text-center">
            <div className="about-avatar mx-auto mb-3">
              JP
            </div>
            <h3 className="text-light fs-5 mb-1">Ing. José Paredes</h3>
            <p className="text-muted small mb-3">Ingeniero de Computación</p>

            <div className="d-flex justify-content-center gap-3 mb-3">
              <a href="https://github.com/darthgabriel" target="_blank" rel="noopener noreferrer" className="text-decoration-none text-secondary fs-5" style={{transition:'color 0.2s'}} onMouseEnter={e=>e.target.style.color='var(--accent-primary)'} onMouseLeave={e=>e.target.style.color=''}>
                <i className="bi bi-github"></i>
              </a>
              <a href="mailto:gabriel.changed@gmail.com" className="text-decoration-none text-secondary fs-5" style={{transition:'color 0.2s'}} onMouseEnter={e=>e.target.style.color='var(--accent-primary)'} onMouseLeave={e=>e.target.style.color=''}>
                <i className="bi bi-envelope"></i>
              </a>
            </div>

            <div className="d-flex flex-wrap gap-1 justify-content-center">
              <span className="badge-tech font-mono">disponible</span>
              <span className="badge-tech font-mono">remoto</span>
              <span className="badge-tech font-mono">full-time</span>
            </div>
          </div>
        </div>
        <div className="col-lg-8">
          <h2 className="section-title">Sobre mí</h2>

          <div className="about-card mb-4">
            <p className="text-secondary mb-0" style={{ lineHeight: 1.8 }}>
              Ingeniero de Computación con experiencia construyendo aplicaciones web
              modernas y escalables. Especializado en el ecosistema JavaScript/TypeScript
              con React, Next.js y Node.js.
            </p>
          </div>

          <div className="about-card mb-4">
            <p className="text-secondary mb-0" style={{ lineHeight: 1.8 }}>
              He desarrollado sistemas CRM completos, plataformas e-commerce, aplicaciones
              de gestión empresarial y herramientas de automatización. Me apasiona resolver
              problemas reales con código limpio y bien estructurado.
            </p>
          </div>

          <div className="row g-3">
            <div className="col-sm-6">
              <div className="about-card h-100">
                <h6 className="text-light mb-3 d-flex align-items-center gap-2">
                  <i className="bi bi-window-stack" style={{color:'var(--accent-primary)'}}></i>
                  Frontend
                </h6>
                <ul className="feature-list">
                  <li>React / Next.js</li>
                  <li>Vite</li>
                  <li>Bootstrap / Sass</li>
                  <li>TanStack Query</li>
                  <li>Zustand / Redux</li>
                </ul>
              </div>
            </div>
            <div className="col-sm-6">
              <div className="about-card h-100">
                <h6 className="text-light mb-3 d-flex align-items-center gap-2">
                  <i className="bi bi-server"></i>
                  Backend
                </h6>
                <ul className="feature-list">
                  <li>Node.js / Express</li>
                  <li>Next.js API Routes</li>
                  <li>Prisma ORM</li>
                  <li>MySQL / PostgreSQL</li>
                  <li>REST APIs</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="about-card mt-3">
            <p className="text-muted small mb-0">
              <i className="bi bi-info-circle me-1"></i>
              Este portfolio fue construido con Vite + Bootstrap, las tecnologías
              que demuestran versatilidad y potencia en el desarrollo moderno.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
