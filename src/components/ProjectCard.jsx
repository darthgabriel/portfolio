const badgeClass = (tech) => {
  const lower = tech.toLowerCase()
  if (lower.includes('next')) return 'badge-nextjs'
  if (lower.includes('vite')) return 'badge-vite'
  if (lower.includes('react')) return 'badge-react'
  if (lower.includes('express') || lower.includes('node')) return 'badge-express'
  return ''
}

export default function ProjectCard({ project }) {
  return (
    <div className="card card-project" style={{ cursor: 'default' }}>
      <div className="card-body d-flex flex-column">
        <div className="d-flex align-items-start gap-3 mb-3">
          <div className="project-icon">
            <i className={`bi bi-${project.icon}`}></i>
          </div>
          <div className="min-w-0">
            <h5 className="card-title mb-1">{project.name}</h5>
            <span className={`badge-status ${project.status === 'Producción' ? 'prod' : 'dev'}`}>
              {project.status}
            </span>
          </div>
        </div>
        <p className="card-text flex-grow-1">{project.description}</p>
        <div className="d-flex flex-wrap gap-1 mb-3">
          {project.tech.slice(0, 5).map(t => (
            <span key={t} className={`badge-tech ${badgeClass(t)}`}>
              <span className="dot"></span>
              {t}
            </span>
          ))}
          {project.tech.length > 5 && (
            <span className="badge-tech">+{project.tech.length - 5}</span>
          )}
        </div>
        <div className="d-flex justify-content-between align-items-center pt-2 border-top border-secondary border-opacity-10">
          <small className="text-muted">
            <i className="bi bi-calendar3 me-1"></i>
            {project.year}
          </small>
          <small className="text-muted font-mono">
            v{project.version}
          </small>
        </div>
      </div>
    </div>
  )
}
