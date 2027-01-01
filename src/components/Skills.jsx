import { skillGroups } from '../data/portfolioData.js'
import useTilt from '../hooks/useTilt.js'

export default function Skills() {
  const tilt = useTilt()

  return (
    <section id="skills" className="section reveal">
      <p className="section-eyebrow">02 - Skills</p>
      <h2 className="section-title">Skills</h2>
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
