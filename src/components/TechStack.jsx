import { techStack } from '../data/portfolioData.js'

export default function TechStack() {
  return (
    <section id="tech-stack" className="section reveal">
      <p className="section-eyebrow">04 - Tech Stack</p>
      <h2 className="section-title">Tech Stack</h2>
      <div className="tech-row">
        {techStack.map((tech, index) => (
          <div
            className="tech-item reveal"
            key={tech.name}
            style={{ transitionDelay: `${index * 60}ms` }}
          >
            <img className="tech-icon" src={tech.icon} alt={tech.name} loading="lazy" />
            <span className="tech-name">{tech.name}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
