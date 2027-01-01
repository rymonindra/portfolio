import { cvUrl, rotatingWords, socialLinks } from '../data/portfolioData.js'
import useRotatingWord from '../hooks/useRotatingWord.js'
import DeskScene from './DeskScene.jsx'; import SocialIcon, { CvIcon } from './SocialIcon.jsx'

export default function Hero() {
  const word = useRotatingWord(rotatingWords)

  return (
    <header className="hero">
      <img src={`${import.meta.env.BASE_URL}profile.jpg`} alt="Monindra Roy" className="profile-photo" />
      <h1>Monindra Roy</h1>
      <p className="subtitle">ML Student | Computer Vision, Python & React</p>
      <p className="rotating-line">
        I am learning{' '}
        <span className="rotating-word" key={word}>{word}</span>
      </p>
      <p className="hero-text">I build machine learning and computer vision projects and web apps, and I am learning Azure ML.</p>
      <div className="hero-buttons">
        <a className="btn btn-primary" href="#projects">View Projects</a>
        <a className="btn btn-secondary" href="#contact">Contact Me</a> <a className="btn btn-secondary btn-cv" href={cvUrl} download="Monindra_Roy_CV.pdf" target="_blank" rel="noreferrer" aria-label="Download CV" title="Download CV"><CvIcon /> Download CV</a>
      </div>
      <div className="social-links">
        {socialLinks.map((link) => (
          <a key={link.href} className="social-icon-link" href={link.href} target="_blank" rel="noreferrer" aria-label={link.label} title={link.label}><SocialIcon label={link.label} /></a>
        ))}
      </div>
      <DeskScene />
    </header>
  )
}
