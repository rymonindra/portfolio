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
        <img src={`${import.meta.env.BASE_URL}profile.jpg`} alt="Monindra Roy" className="profile-photo" />
        <h1>Monindra Roy</h1>
        <p>ML student from Bangladesh</p>
      </header>

      <section id="about">
        <h2>About Me</h2>
        <p>I am learning machine learning, Azure ML, and React.</p>
      </section>

      <section id="skills">
        <h2>Skills</h2>
        <ul>
          <li>Python</li>
          <li>Machine Learning</li>
          <li>React</li>
          <li>GitHub</li>
        </ul>
      </section>

<section id="projects">
  <h2>Projects</h2>

  <div className="project">
    <h3>Telecom Churn Prediction</h3>
    <p>Machine learning project predicting customer churn using Python and scikit-learn.</p>
  </div>

  <div className="project">
    <h3>Personal Portfolio Website</h3>
    <p>Responsive portfolio website built using React and Vite.</p>
  </div>
</section>

<section id="contact">
  <h2>Contact</h2>
  <p>Email: monindraroy2000@gmail.com</p>
  <p>GitHub: github.com/rymonindra</p>
  <p>LinkedIn: linkedin.com/in/monindra-roy</p>
</section>

<footer>
  <p>© {new Date().getFullYear()} Monindra Roy. Built with React.</p>
</footer>
    </div>
  )
}

export default App
