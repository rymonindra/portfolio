import { useEffect, useRef } from 'react'

export default function SeasonCanvas({ season }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let width = 0
    let height = 0
    let particles = []
    let bursts = []
    let frame = 0

    const colors =
      season === 'spring'
        ? ['#f9a8d4', '#f472b6', '#fbcfe8', '#86efac']
        : ['#fb923c', '#f59e0b', '#b45309', '#dc2626']

    const burstColor = () => {
      if (season === 'winter') return '#ffffff'
      if (season === 'rain' || season === 'off') return '#7dd3fc'
      return colors[Math.floor(Math.random() * colors.length)]
    }

    const makeParticle = () => {
      const size = season === 'rain' ? 1 : season === 'winter' ? 1.2 + Math.random() * 3.8 : 2 + Math.random() * 4
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        size,
        speed:
          season === 'rain'
            ? 6.5 + Math.random() * 4
            : season === 'winter'
              ? 0.25 + size * 0.16 + Math.random() * 0.25
              : 0.35 + Math.random() * 0.7,
        sway: Math.random() * Math.PI * 2,
        swaySpeed: 0.004 + Math.random() * 0.012,
        rotation: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 0.015,
        opacity:
          season === 'rain'
            ? 0.18 + Math.random() * 0.45
            : season === 'winter'
              ? Math.min(0.95, 0.25 + size * 0.14)
              : 0.35 + Math.random() * 0.6,
        length: 18 + Math.random() * 20,
        color: colors[Math.floor(Math.random() * colors.length)],
      }
    }

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const count = Math.min(120, Math.max(40, Math.floor(width / 12)))
      particles = Array.from({ length: season === 'off' ? 0 : count }, makeParticle)
    }

    const onClick = (event) => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
      for (let i = 0; i < 14; i += 1) {
        const angle = (Math.PI * 2 * i) / 14 + Math.random() * 0.4
        const velocity = 0.8 + Math.random() * 1.8
        bursts.push({
          x: event.clientX,
          y: event.clientY,
          vx: Math.cos(angle) * velocity,
          vy: Math.sin(angle) * velocity - 0.6,
          size: 1.5 + Math.random() * 3,
          life: 1,
          color: burstColor(),
        })
      }
      if (bursts.length > 220) bursts = bursts.slice(-220)
    }

    const draw = () => {
      ctx.clearRect(0, 0, width, height)
      particles.forEach((p) => {
        p.sway += p.swaySpeed
        p.rotation += p.spin
        p.y += p.speed
        if (season === 'winter') p.x += Math.sin(p.sway) * 1.0 + 0.12
        else if (season !== 'rain') p.x += Math.sin(p.sway) * 0.7
        if (p.y > height + 20) {
          p.y = -20
          p.x = Math.random() * width
        }
        if (p.x > width + 20) p.x = -20
        if (p.x < -20) p.x = width + 20

        if (season === 'winter') {
          ctx.beginPath()
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
          ctx.fillStyle = `rgba(255, 255, 255, ${p.opacity})`
          ctx.fill()
        } else if (season === 'rain') {
          ctx.beginPath()
          ctx.moveTo(p.x, p.y)
          ctx.lineTo(p.x - 3, p.y + p.length)
          ctx.strokeStyle = `rgba(125, 211, 252, ${p.opacity})`
          ctx.lineWidth = 1.4
          ctx.stroke()
        } else if (season !== 'off') {
          ctx.save()
          ctx.translate(p.x, p.y)
          ctx.rotate(p.rotation)
          ctx.beginPath()
          ctx.ellipse(0, 0, p.size + 2, (p.size + 2) * 0.55, 0, 0, Math.PI * 2)
          ctx.globalAlpha = p.opacity
          ctx.fillStyle = p.color
          ctx.fill()
          ctx.restore()
          ctx.globalAlpha = 1
        }
      })

      bursts = bursts.filter((b) => b.life > 0)
      bursts.forEach((b) => {
        b.x += b.vx
        b.y += b.vy
        b.vy += 0.03
        b.vx *= 0.985
        b.life -= 0.014
        ctx.beginPath()
        ctx.arc(b.x, b.y, b.size, 0, Math.PI * 2)
        ctx.globalAlpha = Math.max(0, b.life)
        ctx.fillStyle = b.color
        ctx.fill()
        ctx.globalAlpha = 1
      })

      frame = requestAnimationFrame(draw)
    }

    resize()
    frame = requestAnimationFrame(draw)
    window.addEventListener('resize', resize)
    window.addEventListener('click', onClick)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
      window.removeEventListener('click', onClick)
      ctx.clearRect(0, 0, width, height)
    }
  }, [season])

  return <canvas ref={canvasRef} className="season-canvas" aria-hidden="true"></canvas>
}
