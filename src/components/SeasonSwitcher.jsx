import { seasonOptions } from '../data/portfolioData.js'

const seasonIcons = {
  winter: '❄',
  rain: '🌧',
  spring: '🌸',
  autumn: '🍂',
  off: '✕',
}

export default function SeasonSwitcher({ season, onChooseSeason }) {
  return (
    <div className="season-switcher" role="group" aria-label="Season mode">
      {seasonOptions.map((option) => (
        <button
          key={option.value}
          type="button"
          className={season === option.value ? 'season-btn active' : 'season-btn'}
          aria-label={`${option.label} season mode`}
          aria-pressed={season === option.value}
          onClick={() => onChooseSeason(option.value)}
        >
          <span className="season-icon" aria-hidden="true">{seasonIcons[option.value]}</span>
          <span className="season-label">{option.label}</span>
        </button>
      ))}
    </div>
  )
}
