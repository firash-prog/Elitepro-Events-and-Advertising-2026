import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import ParticleField from '@/components/preloader/ParticleField'
import StageSpotlight from '@/components/preloader/StageSpotlight'

// Timing (ms)
const GATHER_MS = 700 // particles assemble into monogram
const HOLD_MS = 650 // monogram holds, then phrase plays
const TOTAL_MS = 2400 // shutter exit begins

type Phase = 'gather' | 'phrase' | 'exit'

export default function Preloader({ onDone }: { onDone: () => void }) {
  const [phase, setPhase] = useState<Phase>('gather')

  useEffect(() => {
    const t1 = setTimeout(() => setPhase('phrase'), GATHER_MS + HOLD_MS)
    const t2 = setTimeout(() => setPhase('exit'), TOTAL_MS)
    const t3 = setTimeout(onDone, TOTAL_MS + 550)
    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
      clearTimeout(t3)
    }
  }, [onDone])

  const words = [
    { t: 'BE', cls: 'text-white' },
    { t: 'GOOD', cls: 'text-[#00e6a1] preloader-glow-emerald' },
    { t: 'TO', cls: 'text-white' },
    { t: 'SOMEONE', cls: 'text-gold-gradient' },
    { t: 'TODAY', cls: 'text-white' },
  ]

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-[#0a192f]"
      role="status"
      aria-label="Loading ElitePro Events & Advertising"
    >
      {/* Vignette */}
      <div className="preloader-vignette absolute inset-0" aria-hidden />

      <StageSpotlight />

      {/* Particles: gather → halo → scatter */}
      <ParticleField mode={phase === 'exit' ? 'scatter' : 'gather'} glow={phase !== 'exit'} />

      {/* Official logo materializes inside the particle halo */}
      <AnimatePresence>
        {phase === 'gather' && (
          <motion.div
            key="brandlogo"
            className="relative z-10 flex flex-col items-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.06, filter: 'blur(8px)', transition: { duration: 0.4 } }}
          >
            <motion.img
              src="/media/brand-lockup.png"
              alt="ElitePro Events & Advertising"
              width={854}
              height={908}
              decoding="async"
              className="relative h-auto w-[min(46vw,220px)] sm:w-[min(38vw,260px)]"
              initial={{ opacity: 0, scale: 0.82, filter: 'blur(10px)' }}
              animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
              transition={{ duration: 1, delay: GATHER_MS / 1000, ease: [0.16, 1, 0.3, 1] }}
            />
            <motion.div
              className="mt-6 h-px w-28 bg-gradient-to-r from-transparent via-[#d4af37] to-transparent"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.8, delay: GATHER_MS / 1000 + 0.5 }}
            />
            <motion.span
              className="mt-3 text-[9px] font-bold tracking-[0.4em] text-white/40"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: GATHER_MS / 1000 + 0.7 }}
            >
              LIVE EVENT ECOSYSTEMS
            </motion.span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Act 2 — the phrase, masked-line reveals */}
      <AnimatePresence>
        {phase === 'phrase' && (
          <motion.h1
            key="phrase"
            className="relative z-10 max-w-6xl px-5 text-center font-display text-[clamp(2.4rem,8.4vw,6.5rem)] font-extrabold leading-[1.04] tracking-tight"
            exit={{ opacity: 0, scale: 0.96, filter: 'blur(6px)', transition: { duration: 0.45 } }}
          >
            {words.map((w, i) => (
              <span key={w.t} className="inline-block overflow-hidden pb-1 align-bottom">
                <motion.span
                  className={`inline-block ${w.cls}`}
                  initial={{ y: '110%' }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.62, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] }}
                >
                  {w.t}
                  {i < words.length - 1 ? ' ' : ''}
                </motion.span>
              </span>
            ))}
            {/* Underline flourish */}
            <motion.span
              className="mx-auto mt-5 block h-[3px] w-40 rounded-full bg-gradient-to-r from-[#d4af37] via-[#f5e6b8] to-[#00e6a1]"
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.72, ease: [0.16, 1, 0.3, 1] }}
            />
          </motion.h1>
        )}
      </AnimatePresence>

      {/* Corner accents — top */}
      <motion.div
        className="absolute inset-x-0 top-0 flex items-center justify-between px-6 py-5 sm:px-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.4 }}
      >
        <span className="text-[9px] font-bold tracking-[0.34em] text-white/30">
          EST. DAMMAM — KSA
        </span>
        <span className="text-[9px] font-bold tracking-[0.34em] text-white/30">
          LIVE EVENT ECOSYSTEMS
        </span>
      </motion.div>

      {/* Corner accents — bottom */}
      <motion.div
        className="absolute inset-x-0 bottom-0 flex items-center justify-between px-6 py-5 sm:px-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.4 }}
      >
        <div className="flex items-center gap-2">
          <span className="anim-pulse-dot h-1.5 w-1.5 rounded-full bg-[#00e6a1]" />
          <span className="text-[9px] font-bold tracking-[0.34em] text-white/30">
            CURTAIN RISES
          </span>
        </div>
        <span className="text-[9px] font-bold tracking-[0.34em] text-[#d4af37]/60">
          VISION 2030
        </span>
      </motion.div>

      {/* Shutter exit — five vertical blades */}
      {phase === 'exit' && (
        <div className="absolute inset-0 z-20 flex" aria-hidden>
          {[0, 1, 2, 3, 4].map((i) => (
            <motion.div
              key={i}
              className="preloader-blade h-full flex-1"
              initial={{ scaleY: 0 }}
              animate={{ scaleY: 1 }}
              transition={{ duration: 0.5, delay: i * 0.06, ease: [0.76, 0, 0.24, 1] }}
            />
          ))}
        </div>
      )}
    </motion.div>
  )
}
