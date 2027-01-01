import { seasonOptions } from '../data/portfolioData.js'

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
          {option.label}
        </button>
      ))}
    </div>
  )
}
