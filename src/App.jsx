function App() {
  return (
    <div className="portfolio">
      <nav>
  <span className="logo">MR</span>
  <div className="nav-links">
    <a href="#about">About</a>
    <a href="#skills">Skills</a>
    <a href="#projects">Projects</a>
    <a href="#contact">Contact</a>
  </div>
</nav>
      <header>
        <img src="/profile.jpg" alt="Monindra Roy" className="profile-photo" />
        <h1>Monindra Roy</h1>
        <p>ML student from Bangladesh</p>
      </header>

      <section>
        <h2>About Me</h2>
        <p>I am learning machine learning, Azure ML, and React.</p>
      </section>

      <section>
        <h2>Skills</h2>
        <ul>
          <li>Python</li>
          <li>Machine Learning</li>
          <li>React</li>
          <li>GitHub</li>
        </ul>
      </section>

      <section>
        <h2>Projects</h2>
        <p>Telecom Churn Prediction — machine learning project on GitHub.</p>
      </section>

      <section>
        <h2>Contact</h2>
        <p>GitHub: github.com/rymonindra</p>
      </section>

      <section>
  <h2>Projects</h2>
  <div className="project">
    <h3>Telecom Churn Prediction</h3>
    <p>Machine learning project that predicts which telecom customers will leave. Found a one-year renewal cliff: 63.7% churn at 11–12 months.</p>
    <a href="https://github.com/rymonindra/telecom-churn-prediction" target="_blank" rel="noreferrer">
      View on GitHub
    </a>
  </div>
</section>

<section>
  <h2>Contact</h2>
  <p>
    GitHub: <a href="https://github.com/rymonindra" target="_blank" rel="noreferrer">github.com/rymonindra</a>
  </p>
  <p>
    LinkedIn: <a href="https://www.linkedin.com/in/monindra-roy/" target="_blank" rel="noreferrer">linkedin.com/in/monindra-roy</a>
  </p>
</section>
    
    <footer>
  <p>© 2026 Monindra Roy. Built with React.</p>
</footer>
  </div>
  )
}

export default App