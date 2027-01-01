import { contactEmail, socialLinks } from '../data/portfolioData.js'

export default function Contact() {
  return (
    <section id="contact" className="section contact reveal">
      <h2 className="section-title">Contact</h2>
      <p>Feel free to reach out to me.</p>
      <div className="contact-links">
        <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
        {socialLinks.map((link) => (
          <a key={link.href} href={link.href} target="_blank" rel="noreferrer">{link.label}</a>
        ))}
      </div>
    </section>
  )
}
