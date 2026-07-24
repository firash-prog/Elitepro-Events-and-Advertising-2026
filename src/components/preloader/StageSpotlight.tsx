import { motion } from 'framer-motion'

const MOTES = Array.from({ length: 14 }, (_, i) => ({
  left: 38 + ((i * 17) % 24),
  top: 8 + ((i * 29) % 70),
  delay: (i * 0.43) % 6,
  duration: 5 + ((i * 0.71) % 5),
  size: 1.5 + ((i * 0.37) % 2),
}))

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
      {MOTES.map((mote, i) => (
        <span
          key={i}
          className="preloader-mote"
          style={{
            left: `${mote.left}%`,
            top: `${mote.top}%`,
            animationDelay: `${mote.delay}s`,
            animationDuration: `${mote.duration}s`,
            width: `${mote.size}px`,
            height: `${mote.size}px`,
          }}
        />
      ))}
    </div>
  )
}
