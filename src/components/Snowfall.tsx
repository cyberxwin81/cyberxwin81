import { useEffect, useRef } from 'react'

/** Падающий снег на canvas — по мотивам сайта колеса CyberX */
export default function Snowfall() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let w = window.innerWidth
    let h = window.innerHeight
    const dpr = window.devicePixelRatio || 1
    const resize = () => {
      w = window.innerWidth
      h = window.innerHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    window.addEventListener('resize', resize)

    const flakes = Array.from({ length: reduced ? 40 : 90 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: 1 + Math.random() * 2.6,
      speed: (reduced ? 0.2 : 0.4) + Math.random() * (reduced ? 0.5 : 1.1),
      drift: 0.3 + Math.random() * 0.8,
      phase: Math.random() * Math.PI * 2,
      opacity: 0.25 + Math.random() * 0.55,
    }))

    let raf = 0
    let t = 0
    const tick = () => {
      if (canvas.width === 0 && window.innerWidth > 0) {
        resize()
        for (const f of flakes) {
          f.x = Math.random() * w
          f.y = Math.random() * h
        }
      }
      t += 0.016
      ctx.clearRect(0, 0, w, h)
      for (const f of flakes) {
        f.y += f.speed
        f.x += Math.sin(t * f.drift + f.phase) * 0.4
        if (f.y > h + 6) {
          f.y = -6
          f.x = Math.random() * w
        }
        if (f.x < -6) f.x = w + 6
        if (f.x > w + 6) f.x = -6
        ctx.beginPath()
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(226, 240, 255, ${f.opacity})`
        ctx.fill()
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return <canvas ref={ref} className="cx-snow" aria-hidden="true" />
}
