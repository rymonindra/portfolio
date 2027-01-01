function App() {
  return (
    <div className="portfolio">
      <nav className="nav">
        <span className="logo">Monindra Roy</span>
        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <header className="hero">
        <img src={`${import.meta.env.BASE_URL}profile.jpg`} alt="Monindra Roy" className="profile-photo" />
        <h1>Monindra Roy</h1>
        <p className="subtitle">ML Student | Python, Machine Learning & React</p>
        <p className="hero-text">I build machine learning projects and web apps, and I am learning Azure ML.</p>
        <div className="hero-buttons">
          <a className="btn btn-primary" href="#projects">View Projects</a>
          <a className="btn btn-secondary" href="#contact">Contact Me</a>
        </div>
        <div className="social-links">
          <a href="https://github.com/rymonindra" target="_blank" rel="noreferrer">GitHub</a>
          <a href="https://www.linkedin.com/in/monindra-roy/" target="_blank" rel="noreferrer">LinkedIn</a>
        </div>
      </header>

      <main className="container">
        <section id="about" className="section">
          <h2 className="section-title">About Me</h2>
          <p className="about-text">
            I am an ML student from Bangladesh, learning machine learning from scratch along with Azure ML and React. I am interested in applying machine learning to real problems in Bangladesh, such as agriculture and telecom. I build projects to practice what I learn and share them on GitHub.
          </p>
        </section>

        <section id="skills" className="section">
          <h2 className="section-title">Skills</h2>
          <div className="skills-grid">
            <div className="skill-card">
              <h3>Programming</h3>
              <ul>
                <li>Python</li>
                <li>JavaScript</li>
              </ul>
            </div>
            <div className="skill-card">
              <h3>Machine Learning</h3>
              <ul>
                <li>scikit-learn</li>
                <li>Data Analysis</li>
              </ul>
            </div>
            <div className="skill-card">
              <h3>Web</h3>
              <ul>
                <li>React</li>
                <li>HTML</li>
                <li>CSS</li>
              </ul>
            </div>
            <div className="skill-card">
              <h3>Tools</h3>
              <ul>
                <li>GitHub</li>
                <li>VS Code</li>
                <li>Azure ML (learning)</li>
              </ul>
            </div>
          </div>
        </section>

        <section id="projects" className="section">
          <h2 className="section-title">Projects</h2>
          <div className="projects-grid">
            <article className="project-card">
              <h3>Telecom Churn Prediction</h3>
              <p>Machine learning project predicting which telecom customers will leave. I found a one-year renewal cliff, with 63.7% churn at 11-12 months, and my HistGradientBoosting model reached a ROC-AUC of 0.692.</p>
              <div className="tags">
                <span className="tag">Python</span>
                <span className="tag">scikit-learn</span>
                <span className="tag">Machine Learning</span>
              </div>
              <a className="project-link" href="https://github.com/rymonindra/telecom-churn-prediction" target="_blank" rel="noreferrer">View on GitHub</a>
            </article>

            <article className="project-card">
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

        <section id="contact" className="section contact">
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
