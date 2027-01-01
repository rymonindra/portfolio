import { useState } from 'react'

function autoSeason() {
  const month = new Date().getMonth()
  if (month === 11 || month <= 1) return 'winter'
  if (month <= 4) return 'spring'
  if (month <= 8) return 'rain'
  return 'autumn'
}

function initialSeason() {
  try {
    const saved = localStorage.getItem('portfolio-season')
    if (['winter', 'rain', 'spring', 'autumn', 'off'].includes(saved)) return saved
  } catch {
    // localStorage may be unavailable; fall through to auto season.
  }
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return 'off'
  return autoSeason()
}

export default function useSeason() {
  const [season, setSeason] = useState(initialSeason)

  const chooseSeason = (value) => {
    setSeason(value)
    try {
      localStorage.setItem('portfolio-season', value)
    } catch {
      // Ignore storage errors; the season still applies for this visit.
    }
  }

  return [season, chooseSeason]
}
