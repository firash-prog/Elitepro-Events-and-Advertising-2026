import { useRef, type ReactNode, type MouseEvent } from 'react'

interface Props {
  children: ReactNode
  className?: string
  href?: string
  onClick?: () => void
  strength?: number
  ariaLabel?: string
}

/**
 * Magnetic hover button: the element gravitates toward the cursor and
 * elevates with a glow. Falls back to a normal link/button on touch.
 */
export default function MagneticButton({
  children,
  className = '',
  href,
  onClick,
  strength = 0.35,
  ariaLabel,
}: Props) {
  const ref = useRef<HTMLElement>(null)

  const onMove = (e: MouseEvent) => {
    const el = ref.current
    if (!el || window.matchMedia('(pointer: coarse)').matches) return
    const r = el.getBoundingClientRect()
    const dx = e.clientX - (r.left + r.width / 2)
    const dy = e.clientY - (r.top + r.height / 2)
    el.style.transform = `translate(${dx * strength}px, ${dy * strength - 3}px)`
  }
  const onLeave = () => {
    const el = ref.current
    if (!el) return
    el.style.transition = 'transform 0.45s cubic-bezier(0.2, 0.8, 0.2, 1)'
    el.style.transform = 'translate(0, 0)'
    setTimeout(() => { if (el) el.style.transition = '' }, 450)
  }

  const cls = `magnetic-btn ${className}`
  if (href) {
    return (
      <a
        ref={ref as React.RefObject<HTMLAnchorElement>}
        href={href}
        onClick={onClick}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        className={cls}
        aria-label={ariaLabel}
      >
        {children}
      </a>
    )
  }
  return (
    <button
      ref={ref as React.RefObject<HTMLButtonElement>}
      onClick={onClick}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className={cls}
      aria-label={ariaLabel}
    >
      {children}
    </button>
  )
}
