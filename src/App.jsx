import Navbar from './components/Navbar.jsx'
import SeasonCanvas from './components/SeasonCanvas.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Skills from './components/Skills.jsx'
import Projects from './components/Projects.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import useSeason from './hooks/useSeason.js'
import useReveal from './hooks/useReveal.js'
import './styles/App.css'

function App() {
  const [season, chooseSeason] = useSeason()
  useReveal()

  return (
    <div className="portfolio" data-season={season}>
      <SeasonCanvas season={season} />
      <Navbar season={season} onChooseSeason={chooseSeason} />
      <Hero />
      <main className="container">
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default App
