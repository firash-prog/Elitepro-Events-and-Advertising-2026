import { motion } from 'framer-motion'

const MOTES = Array.from({ length: 14 }, (_, i) => {
  const seed = (i * 37) % 101
  const size = 1.5 + (seed % 20) / 10
  return {
    left: `${38 + (seed % 24)}%`,
    top: `${8 + ((seed * 3) % 70)}%`,
    animationDelay: `${(seed % 60) / 10}s`,
    animationDuration: `${5 + (seed % 50) / 10}s`,
    width: `${size}px`,
    height: `${size}px`,
  }
})

/**
 * Cinematic stage spotlight: soft cone from above, elliptical ground
 * glow, faint haze, and drifting dust motes inside the beam.
 */
export default function StageSpotlight() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {/* Haze field */}
      <div className="preloader-haze" />

      {/* Light cone */}
      <motion.div
        className="preloader-cone"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.4, ease: 'easeOut' }}
      />

      {/* Ground glow ellipse */}
      <motion.div
        className="preloader-groundglow"
        initial={{ opacity: 0, scaleX: 0.4 }}
        animate={{ opacity: 1, scaleX: 1 }}
        transition={{ duration: 1.6, delay: 0.3, ease: [0.2, 0.7, 0.2, 1] }}
      />

      {/* Dust motes inside the beam */}
      {MOTES.map((style, i) => (
        <span key={i} className="preloader-mote" style={style} />
      ))}
    </div>
  )
}
