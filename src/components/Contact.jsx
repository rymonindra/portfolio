import { contactEmail, cvUrl, socialLinks } from '../data/portfolioData.js'
import SocialIcon, { CvIcon } from './SocialIcon.jsx'

export default function Contact() {
  return (
    <section id="contact" className="section contact reveal">
      <p className="section-eyebrow">05 - Contact</p>
      <h2 className="section-title">Contact</h2>
      <p>Feel free to reach out to me.</p>
      <div className="contact-links">
        <a className="contact-email-link" href={`mailto:${contactEmail}`} aria-label="Email" title="Email">
          <SocialIcon label="Email" /> {contactEmail}
        </a>
        {socialLinks.map((link) => (
          <a
            key={link.href}
            className="social-icon-link"
            href={link.href}
            target="_blank"
            rel="noreferrer"
            aria-label={link.label}
            title={link.label}
          >
            <SocialIcon label={link.label} />
          </a>
        ))}
        <a
          className="btn btn-secondary btn-cv"
          href={cvUrl}
          download="Monindra_Roy_CV.pdf"
          target="_blank"
          rel="noreferrer"
          aria-label="Download CV"
          title="Download CV"
        >
          <CvIcon /> Download CV
        </a>
      </div>
    </section>
  )
}
