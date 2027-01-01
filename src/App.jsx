import { useEffect, useRef, useState } from 'react'

const words = ['Machine Learning', 'React', 'Python', 'Azure ML']

const seasonOptions = [
  { value: 'winter', label: 'Snow' },
  { value: 'rain', label: 'Rain' },
  { value: 'spring', label: 'Spring' },
  { value: 'autumn', label: 'Autumn' },
  { value: 'off', label: 'Off' },
]

function autoSeason() {
  const month = new Date().getMonth()
  if (month === 11 || month <= 1) return 'winter'
  if (month <= 4) return 'spring'
  if (month <= 8) return 'rain'
  return 'autumn'
}

function initialSeason() {
  try {
    const saved = localStorage.getItem('portfolio-season')
    if (['winter', 'rain', 'spring', 'autumn', 'off'].includes(saved)) return saved
  } catch {
    // localStorage may be unavailable; fall through to auto season.
  }
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return 'off'
  return autoSeason()
}

function App() {
  const [wordIndex, setWordIndex] = useState(0)
  const [season, setSeason] = useState(initialSeason)
  const canvasRef = useRef(null)

  const chooseSeason = (value) => {
    setSeason(value)
    try {
      localStorage.setItem('portfolio-season', value)
    } catch {
      // Ignore storage errors; the season still applies for this visit.
    }
  }

  useEffect(() => {
    const id = setInterval(() => {
      setWordIndex((prev) => (prev + 1) % words.length)
    }, 2000)
    return () => clearInterval(id)
  }, [])

  useEffect(() => {
    const elements = document.querySelectorAll('.reveal')
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.15 }
    )
    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let width = 0
    let height = 0
    let particles = []
    let frame = 0

    const colors =
      season === 'spring'
        ? ['#f9a8d4', '#f472b6', '#fbcfe8', '#86efac']
        : ['#fb923c', '#f59e0b', '#b45309', '#dc2626']

    const makeParticle = () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: season === 'rain' ? 1 : 2 + Math.random() * 4,
      speed:
        season === 'rain'
          ? 9 + Math.random() * 6
          : season === 'winter'
            ? 0.6 + Math.random() * 1.4
            : 0.7 + Math.random() * 1.2,
      sway: Math.random() * Math.PI * 2,
      swaySpeed: 0.008 + Math.random() * 0.02,
      rotation: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.03,
      opacity: 0.35 + Math.random() * 0.6,
      length: 12 + Math.random() * 14,
      color: colors[Math.floor(Math.random() * colors.length)],
    })

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const count = Math.min(120, Math.max(40, Math.floor(width / 12)))
      particles = Array.from({ length: season === 'off' ? 0 : count }, makeParticle)
    }

    const draw = () => {
      ctx.clearRect(0, 0, width, height)
      particles.forEach((p) => {
        p.sway += p.swaySpeed
        p.rotation += p.spin
        p.y += p.speed
        if (season !== 'rain') p.x += Math.sin(p.sway) * 0.8
        if (p.y > height + 20) {
          p.y = -20
          p.x = Math.random() * width
        }
        if (p.x > width + 20) p.x = -20
        if (p.x < -20) p.x = width + 20

        if (season === 'winter') {
          ctx.beginPath()
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
          ctx.fillStyle = `rgba(255, 255, 255, ${p.opacity})`
          ctx.fill()
        } else if (season === 'rain') {
          ctx.beginPath()
          ctx.moveTo(p.x, p.y)
          ctx.lineTo(p.x - 3, p.y + p.length)
          ctx.strokeStyle = `rgba(125, 211, 252, ${p.opacity})`
          ctx.lineWidth = 1.4
          ctx.stroke()
        } else {
          ctx.save()
          ctx.translate(p.x, p.y)
          ctx.rotate(p.rotation)
          ctx.beginPath()
          ctx.ellipse(0, 0, p.size + 2, (p.size + 2) * 0.55, 0, 0, Math.PI * 2)
          ctx.globalAlpha = p.opacity
          ctx.fillStyle = p.color
          ctx.fill()
          ctx.restore()
          ctx.globalAlpha = 1
        }
      })
      frame = requestAnimationFrame(draw)
    }

    resize()
    if (season !== 'off') frame = requestAnimationFrame(draw)
    window.addEventListener('resize', resize)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
      ctx.clearRect(0, 0, width, height)
    }
  }, [season])

  const handleTilt = (event) => {
    const rect = event.currentTarget.getBoundingClientRect()
    const x = (event.clientX - rect.left) / rect.width - 0.5
    const y = (event.clientY - rect.top) / rect.height - 0.5
    event.currentTarget.style.setProperty('--ry', `${x * 14}deg`)
    event.currentTarget.style.setProperty('--rx', `${-y * 10}deg`)
  }

  const resetTilt = (event) => {
    event.currentTarget.style.setProperty('--ry', '0deg')
    event.currentTarget.style.setProperty('--rx', '0deg')
  }

  return (
    <div className="portfolio" data-season={season}>
      <canvas ref={canvasRef} className="season-canvas" aria-hidden="true"></canvas>
      <nav className="nav">
        <span className="logo">Monindra Roy</span>
        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>
        <div className="season-switcher" role="group" aria-label="Season mode">
          {seasonOptions.map((option) => (
            <button
              key={option.value}
              type="button"
              className={season === option.value ? 'season-btn active' : 'season-btn'}
              aria-label={`${option.label} season mode`}
              aria-pressed={season === option.value}
              onClick={() => chooseSeason(option.value)}
            >
              {option.label}
            </button>
          ))}
        </div>
      </nav>

      <header className="hero">
        <img src={`${import.meta.env.BASE_URL}profile.jpg`} alt="Monindra Roy" className="profile-photo" />
        <h1>Monindra Roy</h1>
        <p className="subtitle">ML Student | Python, Machine Learning & React</p>
        <p className="rotating-line">
          I am learning{' '}
          <span className="rotating-word" key={words[wordIndex]}>{words[wordIndex]}</span>
        </p>
        <p className="hero-text">I build machine learning projects and web apps, and I am learning Azure ML.</p>
        <div className="hero-buttons">
          <a className="btn btn-primary" href="#projects">View Projects</a>
          <a className="btn btn-secondary" href="#contact">Contact Me</a>
        </div>
        <div className="social-links">
          <a href="https://github.com/rymonindra" target="_blank" rel="noreferrer">GitHub</a>
          <a href="https://www.linkedin.com/in/monindra-roy/" target="_blank" rel="noreferrer">LinkedIn</a>
        </div>

        <div className="desk-scene" aria-hidden="true" onMouseMove={handleTilt} onMouseLeave={resetTilt}>
          <div className="desk-3d">
            <span className="chip chip-python">Python</span>
            <span className="chip chip-react">React</span>
            <span className="chip chip-ml">ML</span>
            <div className="monitor">
              <div className="screen">
                <div className="screen-bar">
                  <span className="dot dot-red"></span>
                  <span className="dot dot-yellow"></span>
                  <span className="dot dot-green"></span>
                </div>
                <p className="code-line code-purple">model.fit(X, y)</p>
                <div className="code-bar bar-wide"></div>
                <div className="code-bar bar-medium"></div>
                <p className="code-line code-blue">predictions = model.predict(X_test)</p>
                <div className="code-bar bar-short"></div>
                <p className="code-line code-green">ROC-AUC: 0.692<span className="cursor"></span></p>
              </div>
              <div className="monitor-stand"></div>
            </div>
            <div className="plant">
              <span className="leaf leaf-1"></span>
              <span className="leaf leaf-2"></span>
              <span className="leaf leaf-3"></span>
              <div className="pot"></div>
            </div>
            <div className="desk-top"></div>
            <div className="keyboard"></div>
            <div className="mouse"></div>
            <div className="coffee">
              <div className="coffee-top"></div>
            </div>
            <div className="desk-leg leg-left"></div>
            <div className="desk-leg leg-right"></div>
          </div>
        </div>
      </header>

      <main className="container">
        <section id="about" className="section reveal">
          <h2 className="section-title">About Me</h2>
          <p className="about-text">
            I am an ML student from Bangladesh, learning machine learning from scratch along with Azure ML and React. I am interested in applying machine learning to real problems in Bangladesh, such as agriculture and telecom. I build projects to practice what I learn and share them on GitHub.
          </p>
        </section>

        <section id="skills" className="section reveal">
          <h2 className="section-title">Skills</h2>
          <div className="skills-grid">
            <div className="skill-card reveal">
              <h3>Programming</h3>
              <ul>
                <li>Python</li>
                <li>JavaScript</li>
              </ul>
            </div>
            <div className="skill-card reveal">
              <h3>Machine Learning</h3>
              <ul>
                <li>scikit-learn</li>
                <li>Data Analysis</li>
              </ul>
            </div>
            <div className="skill-card reveal">
              <h3>Web</h3>
              <ul>
                <li>React</li>
                <li>HTML</li>
                <li>CSS</li>
              </ul>
            </div>
            <div className="skill-card reveal">
              <h3>Tools</h3>
              <ul>
                <li>GitHub</li>
                <li>VS Code</li>
                <li>Azure ML (learning)</li>
              </ul>
            </div>
          </div>
        </section>

        <section id="projects" className="section reveal">
          <h2 className="section-title">Projects</h2>
          <div className="projects-grid">
            <article className="project-card reveal">
              <h3>Telecom Churn Prediction</h3>
              <p>Machine learning project predicting which telecom customers will leave. I found a one-year renewal cliff, with 63.7% churn at 11-12 months, and my HistGradientBoosting model reached a ROC-AUC of 0.692.</p>
              <div className="tags">
                <span className="tag">Python</span>
                <span className="tag">scikit-learn</span>
                <span className="tag">Machine Learning</span>
              </div>
              <a className="project-link" href="https://github.com/rymonindra/telecom-churn-prediction" target="_blank" rel="noreferrer">View on GitHub</a>
            </article>

            <article className="project-card reveal">
              <h3>Personal Portfolio Website</h3>
              <p>This portfolio website, built with React and Vite and deployed on GitHub Pages. It presents my skills, projects, and contact information.</p>
              <div className="tags">
                <span className="tag">React</span>
                <span className="tag">Vite</span>
                <span className="tag">CSS</span>
              </div>
              <a className="project-link" href="https://github.com/rymonindra/portfolio" target="_blank" rel="noreferrer">View on GitHub</a>
            </article>
          </div>
        </section>

        <section id="contact" className="section contact reveal">
          <h2 className="section-title">Contact</h2>
          <p>Feel free to reach out to me.</p>
          <div className="contact-links">
            <a href="mailto:monindraroy2000@gmail.com">monindraroy2000@gmail.com</a>
            <a href="https://github.com/rymonindra" target="_blank" rel="noreferrer">GitHub</a>
            <a href="https://www.linkedin.com/in/monindra-roy/" target="_blank" rel="noreferrer">LinkedIn</a>
          </div>
        </section>
      </main>

      <footer className="footer">
        <p>© {new Date().getFullYear()} Monindra Roy. Built with React.</p>
      </footer>
    </div>
  )
}

export default App
