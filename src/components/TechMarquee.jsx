const techStack = [
  'JavaScript', 'TypeScript', 'React', 'Next.js', 'Vite',
  'Node.js', 'Express', 'Bootstrap', 'Sass', 'Prisma',
  'MySQL', 'PostgreSQL', 'TanStack Query', 'Zustand', 'Redux',
  'Git', 'REST APIs', 'Vercel', 'Docker', 'Figma'
]

export default function TechMarquee() {
  return (
    <section className="tech-marquee-section">
      <div className="container mb-3">
        <h2 className="section-title" style={{ fontSize: '1.2rem', marginBottom: '1.5rem' }}>
          Tecnologías
        </h2>
      </div>
      <div className="tech-marquee">
        {[...techStack, ...techStack].map((tech, i) => (
          <span key={i} className="tech-chip">
            <span className="dot"></span>
            {tech}
          </span>
        ))}
      </div>
    </section>
  )
}
