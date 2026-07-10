export default function Footer() {
  return (
    <footer className="footer-custom">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-md-6 text-center text-md-start mb-2 mb-md-0">
            <p className="mb-0">
              <i className="bi bi-code-slash me-1"></i>
              Construido con <span style={{color:'var(--accent-primary)'}}>Vite</span> +{' '}
              <span style={{color:'var(--accent-secondary)'}}>Bootstrap</span>
            </p>
          </div>
          <div className="col-md-6 text-center text-md-end">
            <p className="mb-0">
              &copy; {new Date().getFullYear()} Ing. José Paredes
              <span className="mx-2">·</span>
              <a href="https://github.com/darthgabriel" target="_blank" rel="noopener noreferrer" className="text-decoration-none"><i className="bi bi-github me-1"></i>GitHub</a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
