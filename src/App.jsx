import Navbar from './components/Navbar.jsx'
import SeasonCanvas from './components/SeasonCanvas.jsx'
import CursorGlow from './components/CursorGlow.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Skills from './components/Skills.jsx'
import Projects from './components/Projects.jsx'
import TechStack from './components/TechStack.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import BackToTop from './components/BackToTop.jsx'
import useSeason from './hooks/useSeason.js'
import useReveal from './hooks/useReveal.js'
import './styles/App.css'

function App() {
  const [season, chooseSeason] = useSeason()
  useReveal()

  return (
    <div className="portfolio" data-season={season}>
      <SeasonCanvas season={season} />
      <CursorGlow />
      <Navbar season={season} onChooseSeason={chooseSeason} />
      <Hero />
      <main className="container">
        <About />
        <Skills />
        <Projects />
        <TechStack />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </div>
  )
}

export default App
