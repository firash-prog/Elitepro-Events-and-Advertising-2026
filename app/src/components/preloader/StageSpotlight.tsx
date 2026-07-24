import { motion } from 'framer-motion'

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
      {Array.from({ length: 14 }).map((_, i) => (
        <span
          key={i}
          className="preloader-mote"
          style={{
            left: `${38 + Math.random() * 24}%`,
            top: `${8 + Math.random() * 70}%`,
            animationDelay: `${Math.random() * 6}s`,
            animationDuration: `${5 + Math.random() * 5}s`,
            width: `${1.5 + Math.random() * 2}px`,
            height: `${1.5 + Math.random() * 2}px`,
          }}
        />
      ))}
    </div>
  )
}
