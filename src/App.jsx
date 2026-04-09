import './App.css'
import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Contact from './components/Contact'

function App() {
  return (
    <div className="App">
      <div className="bg-blob blob-1"></div>
      <div className="bg-blob blob-2"></div>
      
      <nav className="navbar">
        <div className="container">
          <a href="#" className="nav-logo">Tiago A. <span className="gradient-text">Bernardis</span></a>
          <div className="nav-links">
            <a href="#about" className="nav-link">Sobre Mí</a>
            <a href="#projects" className="nav-link">Proyectos</a>
            <a href="#skills" className="nav-link">Habilidades</a>
            <a href="#contact" className="nav-link">Contacto</a>
          </div>
        </div>
      </nav>

      <main>
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Contact />
      </main>

      <footer style={{ padding: '2rem 0', textAlign: 'center', color: 'var(--text-muted)', borderTop: '1px solid var(--border-color)', fontSize: '0.9rem' }}>
        <p>© {new Date().getFullYear()} Tiago A. Bernardis.</p>
      </footer>
    </div>
  )
}

export default App
