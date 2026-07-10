import { projects } from '../data/projects'
import ProjectCard from '../components/ProjectCard'
import TerminalHero from '../components/TerminalHero'
import TechMarquee from '../components/TechMarquee'

export default function Home({ onNavigate }) {
  return (
    <>
      <TerminalHero onNavigate={onNavigate} />

      <section className="py-4">
        <div className="container">
          <div className="d-flex flex-wrap gap-3 justify-content-center">
            <div className="stat-pill">
              <i className="bi bi-folder text-muted"></i>
              <span className="number">{projects.length}</span>
              <span className="label">proyectos</span>
            </div>
            <div className="stat-pill">
              <i className="bi bi-lightning text-muted"></i>
              <span className="number">{projects.filter(p => p.category === 'nextjs').length}</span>
              <span className="label">Next.js</span>
            </div>
            <div className="stat-pill">
              <i className="bi bi-rocket-takeoff text-muted"></i>
              <span className="number">{projects.filter(p => p.category === 'vite').length}</span>
              <span className="label">Vite</span>
            </div>
            <div className="stat-pill">
              <i className="bi bi-server text-muted"></i>
              <span className="number">{projects.filter(p => p.category === 'express').length}</span>
              <span className="label">Express</span>
            </div>
          </div>
        </div>
      </section>

      <section className="py-5">
        <div className="container">
          <h2 className="section-title">Proyectos destacados</h2>
          <div className="row g-4 mt-2">
            {projects.slice(0, 4).map((project, i) => (
              <div className="col-md-6 col-lg-3 fade-in-up" key={project.id}
                style={{ animationDelay: `${0.1 + i * 0.1}s` }}>
                <ProjectCard project={project} />
              </div>
            ))}
          </div>
          <div className="text-center mt-4">
            <button
              className="btn-outline-custom"
              onClick={() => onNavigate('projects')}
            >
              Ver todos los proyectos
              <i className="bi bi-arrow-right"></i>
            </button>
          </div>
        </div>
      </section>

      <TechMarquee />
    </>
  )
}
