import { useEffect, useRef } from 'react'

/** Animated audio spectrum visualizer (canvas). Gold/emerald gradient bars. */
export default function Equalizer({ barCount = 48, className = '' }: { barCount?: number; className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current!
    const ctx = canvas.getContext('2d')!
    let raf = 0
    let w = 0, h = 0
    const dpr = Math.min(window.devicePixelRatio || 1, 2)

    const resize = () => {
      const r = canvas.getBoundingClientRect()
      w = r.width; h = r.height
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(canvas)

    const bars = Array.from({ length: barCount }, (_, i) => ({
      phase: Math.random() * Math.PI * 2,
      speed: 1.2 + Math.random() * 2.2,
      // center-weighted energy distribution like a real spectrum
      base: 0.25 + 0.75 * Math.exp(-Math.pow((i / barCount - 0.35) * 3.2, 2)),
    }))

    let t = 0
    const draw = () => {
      t += 0.016
      ctx.clearRect(0, 0, w, h)
      const gap = 3
      const bw = (w - gap * (barCount - 1)) / barCount
      for (let i = 0; i < barCount; i++) {
        const b = bars[i]
        const energy =
          b.base *
          (0.45 + 0.3 * Math.sin(t * b.speed + b.phase) + 0.25 * Math.sin(t * b.speed * 2.7 + b.phase * 1.7))
        const bh = Math.max(3, Math.abs(energy) * h * 0.92)
        const x = i * (bw + gap)
        const y = (h - bh) / 2
        const grad = ctx.createLinearGradient(0, y, 0, y + bh)
        const mix = i / barCount
        grad.addColorStop(0, mix < 0.5 ? '#00e6a1' : '#d4af37')
        grad.addColorStop(1, mix < 0.5 ? '#d4af37' : '#00e6a1')
        ctx.fillStyle = grad
        ctx.globalAlpha = 0.85
        const rad = Math.min(bw / 2, 3)
        ctx.beginPath()
        ctx.roundRect(x, y, bw, bh, rad)
        ctx.fill()
      }
      raf = requestAnimationFrame(draw)
    }
    raf = requestAnimationFrame(draw)

    return () => { cancelAnimationFrame(raf); ro.disconnect() }
  }, [barCount])

  return <canvas ref={canvasRef} className={className} aria-hidden />
}
