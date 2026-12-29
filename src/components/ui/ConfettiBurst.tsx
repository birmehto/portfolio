import { useEffect, useRef } from 'react'

interface ConfettiBurstProps {
  trigger: number
  accent: string
}

interface Particle {
  x: number
  y: number
  vx: number
  vy: number
  size: number
  color: string
  rot: number
  vRot: number
  life: number
}

export function ConfettiBurst({ trigger, accent }: ConfettiBurstProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    if (trigger === 0) return
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const w = window.innerWidth
    const h = window.innerHeight
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    canvas.width = w * dpr
    canvas.height = h * dpr
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

    const palette = [accent, '#ffffff', '#ff642d', '#60a5fa', '#f472b6']
    const particles: Particle[] = Array.from({ length: 85 }, () => {
      const angle = Math.random() * Math.PI * 2
      const speed = 4 + Math.random() * 11
      return {
        x: w / 2,
        y: h * 0.42,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 4,
        size: 5 + Math.random() * 7,
        color: palette[Math.floor(Math.random() * palette.length)],
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.35,
        life: 1,
      }
    })

    let raf = 0
    const tick = () => {
      ctx.clearRect(0, 0, w, h)
      let alive = 0
      for (const p of particles) {
        if (p.life <= 0) continue
        alive++
        p.x += p.vx
        p.y += p.vy
        p.vy += 0.28
        p.vx *= 0.985
        p.rot += p.vRot
        p.life -= 0.013

        ctx.save()
        ctx.translate(p.x, p.y)
        ctx.rotate(p.rot)
        ctx.globalAlpha = Math.max(0, p.life)
        ctx.fillStyle = p.color
        ctx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.6)
        ctx.restore()
      }
      if (alive > 0) raf = requestAnimationFrame(tick)
      else ctx.clearRect(0, 0, w, h)
    }

    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [trigger, accent])

  return <canvas ref={canvasRef} className="confetti-canvas" aria-hidden="true" />
}
