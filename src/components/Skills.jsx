import { skillGroups, techStack } from '../data/portfolioData.js'
import useTilt from '../hooks/useTilt.js'

export default function Skills() {
  const tilt = useTilt()

  return (
    <section id="skills" className="section reveal">
      <h2 className="section-title">Skills</h2>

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

      <div className="skills-grid skills-groups">
        {skillGroups.map((group) => (
          <div className="skill-card reveal" key={group.title} {...tilt}>
            <h3>{group.title}</h3>
            <ul>
              {group.skills.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
