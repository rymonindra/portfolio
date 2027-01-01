export default function useTilt() {
  const onMouseMove = (event) => {
    const el = event.currentTarget
    const rect = el.getBoundingClientRect()
    const px = (event.clientX - rect.left) / rect.width
    const py = (event.clientY - rect.top) / rect.height
    el.style.setProperty('--mx', `${px * 100}%`)
    el.style.setProperty('--my', `${py * 100}%`)
    el.style.setProperty('--tilt-x', `${(px - 0.5) * 8}deg`)
    el.style.setProperty('--tilt-y', `${(0.5 - py) * 8}deg`)
  }

  const onMouseLeave = (event) => {
    const el = event.currentTarget
    el.style.setProperty('--mx', '50%')
    el.style.setProperty('--my', '50%')
    el.style.setProperty('--tilt-x', '0deg')
    el.style.setProperty('--tilt-y', '0deg')
  }

  return { onMouseMove, onMouseLeave }
}
