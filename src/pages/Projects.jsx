import { useState } from 'react'
import { projects, categories } from '../data/projects'
import ProjectCard from '../components/ProjectCard'

export default function Projects() {
  const [filter, setFilter] = useState('all')
  const [search, setSearch] = useState('')

  const filtered = projects.filter(p => {
    const matchCategory = filter === 'all' || p.category === filter
    const matchSearch = !search ||
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.description.toLowerCase().includes(search.toLowerCase()) ||
      p.tech.some(t => t.toLowerCase().includes(search.toLowerCase()))
    return matchCategory && matchSearch
  })

  return (
    <div className="container py-5">
      <div className="d-flex flex-wrap align-items-center justify-content-between mb-1">
        <h1 className="section-title mb-0">Proyectos</h1>
      </div>

      <div className="d-flex flex-wrap align-items-center gap-3 mb-4">
        <div className="d-flex gap-2 flex-wrap">
          {categories.map(cat => (
            <button
              key={cat.id}
              className={`filter-btn ${filter === cat.id ? 'active' : ''}`}
              onClick={() => setFilter(cat.id)}
            >
              {cat.label}
              {cat.id !== 'all' && (
                <span className="count ms-1">
                  ({projects.filter(p => p.category === cat.id).length})
                </span>
              )}
            </button>
          ))}
        </div>
        <div className="ms-auto">
          <div className="d-flex align-items-center">
            <span className="search-icon input-group-text px-3">
              <i className="bi bi-search"></i>
            </span>
            <input
              type="text"
              className="form-control search-input border-start-0"
              placeholder="Buscar proyecto..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              style={{ borderTopLeftRadius: 0, borderBottomLeftRadius: 0 }}
            />
          </div>
        </div>
      </div>

      <div className="row g-4">
        {filtered.map((project, i) => (
          <div className="col-md-6 col-lg-4 fade-in-up" key={project.id}
            style={{ animationDelay: `${0.05 * i}s` }}>
            <ProjectCard project={project} />
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-5">
          <i className="bi bi-search text-muted" style={{ fontSize: '3rem' }}></i>
          <p className="text-secondary mt-3">No se encontraron proyectos</p>
          <button className="btn-outline-custom" onClick={() => { setFilter('all'); setSearch('') }}>
            Limpiar filtros
          </button>
        </div>
      )}
    </div>
  )
}
