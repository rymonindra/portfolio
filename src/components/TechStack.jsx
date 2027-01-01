import { techStack } from '../data/portfolioData.js'
import useTilt from '../hooks/useTilt.js'

export default function TechStack() {
  const tilt = useTilt()

  return (
    <section id="tech-stack" className="section reveal">
      <h2 className="section-title">Tech Stack</h2>
      <div className="tech-grid">
        {techStack.map((tech, index) => (
          <div
            className="tech-tile reveal"
            key={tech.name}
            style={{ transitionDelay: `${index * 60}ms` }}
            {...tilt}
          >
            <span className="tech-icon-chip">
              <img className="tech-icon" src={tech.icon} alt={tech.name} loading="lazy" />
            </span>
            <span className="tech-name">{tech.name}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
