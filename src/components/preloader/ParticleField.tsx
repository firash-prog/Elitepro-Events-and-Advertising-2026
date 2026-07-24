import { useEffect, useRef } from 'react'

export type ParticleMode = 'gather' | 'scatter'

interface Props {
  mode: ParticleMode
  glow?: boolean // gold burst when monogram completes
}

const COLORS = ['#d4af37', '#f5e6b8', '#e9c85e', '#d4af37', '#00e6a1', '#ffffff']

/**
 * Particle halo — two concentric rings the swarm gathers into,
 * framing the official ElitePro logo at center stage.
 */
const RING_POINTS = 220

/**
 * Gold particle swarm: gathers from a scattered field into the ElitePro
 * "E" monogram, then scatters upward like stage sparks on exit.
 */
export default function ParticleField({ mode, glow = false }: Props) {
  const ref = useRef<HTMLCanvasElement>(null)
  const modeRef = useRef(mode)
  const glowRef = useRef(glow)

  useEffect(() => {
    modeRef.current = mode
  }, [mode])

  useEffect(() => {
    glowRef.current = glow
  }, [glow])

  useEffect(() => {
    const canvas = ref.current!
    const ctx = canvas.getContext('2d')!
    let w = 0, h = 0
    const dpr = Math.min(window.devicePixelRatio || 1, 2)

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      w = rect.width || window.innerWidth
      h = rect.height || window.innerHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()

    // ---- Targets: concentric halo rings ----
    let targets: { x: number; y: number }[] = []
    const buildTargets = () => {
      targets = []
      const cy = h / 2 - h * 0.03
      const cx = w / 2
      const R = Math.min(w, h) * 0.30
      const R2 = R * 1.14
      for (let i = 0; i < RING_POINTS; i++) {
        const ring = i % 3 === 2 ? R2 : R
        const a = (i / RING_POINTS) * Math.PI * 2 * (ring === R2 ? 0.94 : 1) + (ring === R2 ? 0.12 : 0)
        targets.push({
          x: cx + Math.cos(a) * ring + (Math.random() - 0.5) * 4,
          y: cy + Math.sin(a) * ring + (Math.random() - 0.5) * 4,
        })
      }
    }
    buildTargets()

    // ---- Particles ----
    interface P {
      x: number; y: number; vx: number; vy: number
      tx: number; ty: number; size: number; c: string
      phase: number; alpha: number
    }
    const particles: P[] = targets.map((t) => {
      // start scattered across the whole stage (with some off-edge)
      const x = Math.random() * w * 1.3 - w * 0.15
      const y = Math.random() * h * 1.3 - h * 0.15
      return {
        x, y,
        vx: 0, vy: 0,
        tx: t.x, ty: t.y,
        size: 1.8 + Math.random() * 2.0,
        c: COLORS[(Math.random() * COLORS.length) | 0],
        phase: Math.random() * Math.PI * 2,
        alpha: 0.5 + Math.random() * 0.5,
      }
    })

    // Ambient dust (never forms the glyph)
    const dust = Array.from({ length: 28 }, () => ({
      x: Math.random() * w, y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.25, vy: -0.08 - Math.random() * 0.2,
      size: 0.6 + Math.random() * 1.2, alpha: 0.08 + Math.random() * 0.2,
      c: COLORS[(Math.random() * COLORS.length) | 0],
    }))

    const rebuild = () => {
      resize()
      buildTargets()
      particles.forEach((p, i) => {
        p.tx = targets[i % targets.length].x
        p.ty = targets[i % targets.length].y
      })
    }
    const ro = new ResizeObserver(rebuild)
    ro.observe(canvas)

    let raf = 0
    let scatterT = 0
    const draw = () => {
      ctx.clearRect(0, 0, w, h)

      // ambient dust
      for (const d of dust) {
        d.x += d.vx; d.y += d.vy
        if (d.y < -6) { d.y = h + 6; d.x = Math.random() * w }
        ctx.globalAlpha = d.alpha
        ctx.fillStyle = d.c
        ctx.beginPath()
        ctx.arc(d.x, d.y, d.size, 0, Math.PI * 2)
        ctx.fill()
      }

      const gathering = modeRef.current === 'gather'
      if (!gathering) scatterT += 1

      const glowOn = glowRef.current
      for (const p of particles) {
        if (gathering) {
          p.phase += 0.05
          // strong critically-damped spring — locks fast on any device
          p.vx += (p.tx - p.x) * 0.09
          p.vy += (p.ty - p.y) * 0.09
          p.vx *= 0.78
          p.vy *= 0.78
          // fine shimmer once near target
          const dx = p.tx - p.x, dy = p.ty - p.y
          if (dx * dx + dy * dy < 900) {
            p.x += Math.sin(p.phase * 2.1) * 0.3
            p.y += Math.cos(p.phase * 1.7) * 0.3
          }
        } else {
          // scatter: ignite upward with random impulses
          if (scatterT === 1) {
            p.vx = (Math.random() - 0.5) * 3.4
            p.vy = -1.6 - Math.random() * 4.4
          }
          p.vy -= 0.05
          p.vx *= 0.995
          p.alpha *= 0.984
        }
        p.x += p.vx
        p.y += p.vy

        ctx.globalAlpha = Math.max(p.alpha, 0)
        ctx.fillStyle = p.c
        if (glowOn) {
          ctx.shadowColor = p.c
          ctx.shadowBlur = 10
        }
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
        ctx.fill()
        ctx.shadowBlur = 0
      }
      ctx.globalAlpha = 1
      raf = requestAnimationFrame(draw)
    }
    raf = requestAnimationFrame(draw)

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
    }
  }, [])

  return <canvas ref={ref} className="absolute inset-0 h-full w-full" aria-hidden />
}
