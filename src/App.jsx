import { useState } from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Projects from './pages/Projects'
import About from './pages/About'

export default function App() {
  const [page, setPage] = useState('home')

  const renderPage = () => {
    switch (page) {
      case 'home':
        return <Home onNavigate={setPage} />
      case 'projects':
        return <Projects />
      case 'about':
        return <About />
      default:
        return <Home onNavigate={setPage} />
    }
  }

  return (
    <div className="d-flex flex-column min-vh-100">
      <Navbar page={page} onNavigate={setPage} />
      <main className="flex-grow-1">
        {renderPage()}
      </main>
      <Footer />
    </div>
  )
}
