import { useEffect, useState } from 'react'
import { navLinks } from '../data/portfolioData.js'
import SeasonSwitcher from './SeasonSwitcher.jsx'

export default function Navbar({ season, onChooseSeason }) {
  const [activeId, setActiveId] = useState('')

  useEffect(() => {
    const sections = navLinks
      .map((link) => document.querySelector(link.href))
      .filter(Boolean)
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id)
        })
      },
      { rootMargin: '-40% 0px -55% 0px' }
    )
    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  return (
    <nav className="nav">
      <span className="logo">Monindra Roy</span>
      <div className="nav-links">
        {navLinks.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className={activeId === link.href.slice(1) ? 'nav-link active' : 'nav-link'}
            aria-current={activeId === link.href.slice(1) ? 'true' : undefined}
          >
            {link.label}
          </a>
        ))}
      </div>
      <SeasonSwitcher season={season} onChooseSeason={onChooseSeason} />
    </nav>
  )
}
