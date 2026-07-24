import { useEffect, useRef } from 'react'

/** Gold glow cursor: soft radial glow + lagging dot with trail. */
export default function Cursor() {
  const glowRef = useRef<HTMLDivElement>(null)
  const dotRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return
    const glow = glowRef.current!
    const dot = dotRef.current!
    let mx = -500, my = -500, gx = -500, gy = -500, dx = -500, dy = -500
    let raf = 0

    const onMove = (e: MouseEvent) => { mx = e.clientX; my = e.clientY }

    const loop = () => {
      gx += (mx - gx) * 0.12
      gy += (my - gy) * 0.12
      dx += (mx - dx) * 0.4
      dy += (my - dy) * 0.4
      glow.style.transform = `translate(${gx - 210}px, ${gy - 210}px)`
      dot.style.transform = `translate(${dx - 4}px, ${dy - 4}px)`
      raf = requestAnimationFrame(loop)
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    raf = requestAnimationFrame(loop)
    return () => {
      window.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <>
      <div ref={glowRef} className="cursor-glow" aria-hidden />
      <div ref={dotRef} className="cursor-dot" aria-hidden />
    </>
  )
}
