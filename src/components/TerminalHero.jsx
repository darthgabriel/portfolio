import { useState, useEffect } from 'react'

const lines = [
  { text: 'npx about-jose', isCommand: true, delay: 500 },
  { text: '', delay: 200 },
  { text: '{', delay: 300 },
  { text: '  role: "Computer Engineer",', delay: 400 },
  { text: '  stack: ["React", "Next.js", "Vite", "Node.js"],', delay: 400 },
  { text: '  location: "Venezuela",', delay: 400 },
  { text: '  focus: "building tools that solve real problems",', delay: 400 },
  { text: '  status: "open to work"', delay: 400 },
  { text: '}', delay: 300 }
]

export default function TerminalHero({ onNavigate }) {
  const [visibleLines, setVisibleLines] = useState(0)
  const [showCursor, setShowCursor] = useState(true)

  useEffect(() => {
    if (visibleLines < lines.length) {
      const timer = setTimeout(() => {
        setVisibleLines(prev => prev + 1)
      }, lines[visibleLines].delay)
      return () => clearTimeout(timer)
    } else {
      const timer = setTimeout(() => setShowCursor(false), 2000)
      return () => clearTimeout(timer)
    }
  }, [visibleLines])

  const highlight = (text) => {
    const parts = text.split(/(["][^"]*["]|true|false|null|Computer Engineer|Venezuela|open to work)/g)
    return parts.map((part, i) => {
      if (part.startsWith('"')) return <span key={i} className="output-string">{part}</span>
      if (part === 'true' || part === 'false' || part === 'null') return <span key={i} className="output-bool">{part}</span>
      if (['"Computer Engineer"', '"Venezuela"', '"open to work"'].includes(part)) return <span key={i} className="output-string">{part}</span>
      return <span key={i}>{part}</span>
    })
  }

  return (
    <section className="hero-section">
      <div className="container text-center">
        <div className="terminal-window mb-5 fade-in" role="img" aria-label="Terminal interactivo mostrando información del desarrollador">
          <div className="terminal-header">
            <span className="terminal-dot red"></span>
            <span className="terminal-dot yellow"></span>
            <span className="terminal-dot green"></span>
            <span className="terminal-title">bash — jose@portfolio:~/about</span>
          </div>
          <div className="terminal-body text-start">
            {lines.slice(0, visibleLines).map((line, i) => (
              line.isCommand ? (
                <div key={i} className="terminal-line mb-1">
                  <span className="prompt">$ </span>
                  <span className="command">{line.text}</span>
                </div>
              ) : (
                <div key={i} className="terminal-line">
                  {highlight(line.text)}
                </div>
              )
            ))}
            {showCursor && visibleLines >= lines.length && (
              <span className="terminal-cursor"></span>
            )}
          </div>
        </div>

        <h1 className="hero-title fade-in-up stagger-2">
          Ing. José <span className="gradient">Paredes</span>
        </h1>
        <p className="hero-subtitle fade-in-up stagger-3">
          Construyendo aplicaciones web modernas con foco en experiencia de usuario,
          rendimiento y código limpio.
        </p>
        <div className="d-flex gap-3 justify-content-center fade-in-up stagger-4">
          <button className="btn-primary-custom" onClick={() => onNavigate('projects')}>
            <i className="bi bi-grid"></i>
            Ver proyectos
          </button>
          <button className="btn-outline-custom" onClick={() => onNavigate('about')}>
            <i className="bi bi-person"></i>
            Sobre mí
          </button>
        </div>
      </div>
    </section>
  )
}
