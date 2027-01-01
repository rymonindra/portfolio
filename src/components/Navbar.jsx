import { navLinks } from '../data/portfolioData.js'
import SeasonSwitcher from './SeasonSwitcher.jsx'

export default function Navbar({ season, onChooseSeason }) {
  return (
    <nav className="nav">
      <span className="logo">Monindra Roy</span>
      <div className="nav-links">
        {navLinks.map((link) => (
          <a key={link.href} href={link.href}>{link.label}</a>
        ))}
      </div>
      <SeasonSwitcher season={season} onChooseSeason={onChooseSeason} />
    </nav>
  )
}
