import { useEffect, useRef } from 'react'

/** Minimal cursor: a slim gold ring that trails the pointer. */
export default function Cursor() {
  const ringRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return
    const ring = ringRef.current!
    let mx = -500, my = -500, rx = -500, ry = -500
    let raf = 0

    const onMove = (e: MouseEvent) => { mx = e.clientX; my = e.clientY }
    const loop = () => {
      rx += (mx - rx) * 0.22
      ry += (my - ry) * 0.22
      ring.style.transform = `translate(${rx - 14}px, ${ry - 14}px)`
      raf = requestAnimationFrame(loop)
    }
    window.addEventListener('mousemove', onMove, { passive: true })
    raf = requestAnimationFrame(loop)
    return () => {
      window.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(raf)
    }
  }, [])

  return <div ref={ringRef} className="cursor-ring" aria-hidden />
}
