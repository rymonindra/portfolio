import { projects } from '../data/portfolioData.js'
import useTilt from '../hooks/useTilt.js'

export default function Projects() {
  const tilt = useTilt()

  return (
    <section id="projects" className="section reveal">
      <p className="section-eyebrow">03 - Projects</p>
      <h2 className="section-title">Projects</h2>
      <div className="projects-grid">
        {projects.map((project) => (
          <article className="project-card reveal" key={project.title} {...tilt}>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <div className="tags">
              {project.tags.map((tag) => (
                <span className="tag" key={tag}>{tag}</span>
              ))}
            </div>
            {project.link && (
              <a className="project-link" href={project.link} target="_blank" rel="noreferrer">View on GitHub</a>
            )}
          </article>
        ))}
      </div>
    </section>
  )
}
