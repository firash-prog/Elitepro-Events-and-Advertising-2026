import { useEffect, useMemo, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import SplitPhrase from './SplitPhrase'
import './pyroshield-preloader.css'

/** The four kinetic service words — deep blue, 1.0x scale, character-split. */
export const PYROSHIELD_SERVICES = ['Maintenance', 'Detection', 'Extinguishers', 'Evacuation'] as const

/** The focal line — fiery orange gradient, 1.618x scale. */
export const PYROSHIELD_TAGLINE = 'Ignite Safety, Shield Life.'

export type PyroshieldPreloaderProps = {
  /** Fired once the curtain has cleared the viewport. */
  onDone?: () => void
  /**
   * How long a word sits fully revealed before it slides away — a true hold,
   * measured from the moment its last character lands, not a fixed period.
   * A long word therefore gets the same dwell as a short one.
   */
  wordHoldMs?: number
  /** How long the tagline holds before the curtain rises. */
  taglineHoldMs?: number
  /** Duration of the curtain exit. */
  exitMs?: number
  /** Per-character delay of the reveal wave. */
  charStaggerMs?: number
  /** Duration of a single character's curtain rise. */
  charDurationMs?: number
  words?: readonly string[]
  tagline?: string
}

const REDUCED_HOLD_MS = 900
const REDUCED_EXIT_MS = 420

/** Deterministic jitter, so the ember field is identical on every render. */
function jitter(seed: number) {
  const value = Math.sin(seed * 12.9898) * 43758.5453
  return value - Math.floor(value)
}

export default function PyroshieldPreloader({
  onDone,
  wordHoldMs = 900,
  taglineHoldMs = 1500,
  exitMs = 950,
  charStaggerMs = 42,
  charDurationMs = 620,
  words = PYROSHIELD_SERVICES,
  tagline = PYROSHIELD_TAGLINE,
}: PyroshieldPreloaderProps) {
  // Resolved before first paint, so the reduced-motion path never flashes a
  // frame of the full animation.
  const reduced = useMemo(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    [],
  )

  // `index` walks 0 → words.length. Landing on words.length means the last
  // service word is on its way out and the tagline is taking the slot.
  const [index, setIndex] = useState(reduced ? words.length : 0)
  const [exiting, setExiting] = useState(false)

  // Keep the callback fresh without restarting the timeline on every re-render.
  const onDoneRef = useRef(onDone)
  useEffect(() => {
    onDoneRef.current = onDone
  }, [onDone])

  /**
   * A word is not "held" until its last character has landed, and long words
   * take longer to reveal than short ones. So each word's slot is its own
   * reveal time plus the hold — never a flat period, which would start the
   * swap while the tail of a long word was still rising.
   */
  const schedule = useMemo(() => {
    const revealMs = (word: string) => charDurationMs + Math.max(0, word.length - 1) * charStaggerMs
    const starts: number[] = []
    let t = 0
    for (const word of words) {
      starts.push(t)
      t += revealMs(word) + wordHoldMs
    }
    return { starts, taglineAt: t }
  }, [words, wordHoldMs, charDurationMs, charStaggerMs])

  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = []
    const at = (ms: number, fn: () => void) => timers.push(setTimeout(fn, ms))

    if (reduced) {
      // No cycling, no shimmer — land straight on the tagline and step aside.
      at(REDUCED_HOLD_MS, () => setExiting(true))
      at(REDUCED_HOLD_MS + REDUCED_EXIT_MS, () => onDoneRef.current?.())
    } else {
      for (let i = 1; i < words.length; i += 1) {
        at(schedule.starts[i], () => setIndex(i))
      }
      at(schedule.taglineAt, () => setIndex(words.length))
      at(schedule.taglineAt + taglineHoldMs, () => setExiting(true))
      at(schedule.taglineAt + taglineHoldMs + exitMs, () => onDoneRef.current?.())
    }

    return () => timers.forEach(clearTimeout)
  }, [reduced, words, schedule, taglineHoldMs, exitMs])

  const showingTagline = index >= words.length
  const phase = exiting ? 'exit' : showingTagline ? 'tagline' : 'words'

  /** Total run time before the curtain, used to pace the hairline meter. */
  const runMs = reduced ? REDUCED_HOLD_MS : schedule.taglineAt + taglineHoldMs

  const embers = useMemo(
    () =>
      Array.from({ length: 14 }, (_, i) => ({
        id: i,
        left: `${jitter(i + 1) * 100}%`,
        drift: `${(jitter(i + 7) - 0.5) * 140}px`,
        duration: `${6 + jitter(i + 13) * 5}s`,
        delay: `${jitter(i + 21) * 7}s`,
        scale: 0.6 + jitter(i + 31) * 1.1,
      })),
    [],
  )

  const exitTransition = { duration: (exiting ? exitMs : 0) / 1000, ease: [0.76, 0, 0.24, 1] as const }

  return (
    <motion.div
      className="pyroshield-preloader"
      data-phase={phase}
      style={
        {
          '--pyro-char-stagger': `${charStaggerMs}ms`,
          '--pyro-char-duration': `${charDurationMs}ms`,
        } as React.CSSProperties
      }
      initial={{ y: '0%' }}
      animate={{ y: exiting ? '-100%' : '0%' }}
      transition={exitTransition}
      role="status"
      aria-live="polite"
      aria-busy={!exiting}
    >
      {/* The responder: duotone, feathered, drifting — atmosphere, not a photo. */}
      <div className="pyroshield-preloader__responder" aria-hidden="true">
        <motion.div
          className="pyroshield-preloader__responder-drift"
          initial={{ scale: 1.06, x: 0, y: 0 }}
          animate={{ scale: 1.15, x: -14, y: -10 }}
          transition={{ duration: (runMs + exitMs) / 1000, ease: 'linear' }}
        >
          {/* Lifts a touch as the tagline lands — the humanising beat. */}
          <motion.div
            className="pyroshield-preloader__responder-fade"
            initial={{ opacity: 0 }}
            animate={{ opacity: phase === 'words' ? 0.22 : 0.34 }}
            transition={{ duration: 1.1, ease: 'easeOut' }}
          >
            <img
              className="pyroshield-preloader__responder-img"
              src="/media/pyroshield-responder.webp"
              alt=""
              decoding="async"
              fetchPriority="high"
            />
            <span className="pyroshield-preloader__responder-tint" />
          </motion.div>
        </motion.div>
      </div>

      <div className="pyroshield-preloader__vignette" aria-hidden="true" />

      {/* Ambient halo behind the type — deep blue for the services, ember for
          the tagline. Unclipped, so the per-character glow can stay tight. */}
      <motion.div
        className="pyroshield-preloader__bloom pyroshield-preloader__bloom--blue"
        aria-hidden="true"
        animate={{ opacity: phase === 'words' ? 1 : 0 }}
        transition={{ duration: 0.9, ease: 'easeOut' }}
      />
      <motion.div
        className="pyroshield-preloader__bloom pyroshield-preloader__bloom--ember"
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={{ opacity: phase === 'words' ? 0 : 1 }}
        transition={{ duration: 0.9, ease: 'easeOut' }}
      />

      {/* Embers — the only literal fire reference, kept to a few pixels. */}
      <div aria-hidden="true">
        {embers.map((ember) => (
          <span
            key={ember.id}
            className="pyroshield-preloader__ember"
            style={
              {
                left: ember.left,
                '--pyro-ember-drift': ember.drift,
                '--pyro-ember-duration': ember.duration,
                '--pyro-ember-delay': ember.delay,
                '--pyro-ember-scale': ember.scale,
              } as React.CSSProperties
            }
          />
        ))}
      </div>

      <div className="pyroshield-preloader__mark" aria-hidden="true">
        PYRO<b>SHIELD</b>
      </div>

      {/* Content lags behind the curtain on exit — a parallax pull, not a slide. */}
      <motion.div
        className="pyroshield-preloader__stage"
        animate={{ y: exiting ? '28%' : '0%', opacity: exiting ? 0 : 1 }}
        transition={exitTransition}
      >
        <div className="pyroshield-preloader__words">
          {words.map((word, i) => {
            // Only the word arriving and the word leaving are mounted. Because
            // both run the same left-to-right stagger, mid-swap the line reads
            // as a hybrid — new letters on the left, old ones still on the
            // right — which is the signature of the reference.
            if (i !== index && i !== index - 1) return null
            // Under reduced motion nothing animates, so a leaving word would
            // simply sit on top of the tagline forever. Drop it.
            if (i !== index && reduced) return null
            return <SplitPhrase key={word} className="pyro-word" text={word} state={i === index ? 'in' : 'out'} />
          })}
        </div>

        {showingTagline && <SplitPhrase className="pyro-tagline" text={tagline} state="in" />}

        <span className="sr-only">{showingTagline ? tagline : words[index]}</span>
      </motion.div>

      <div className="pyroshield-preloader__meter" aria-hidden="true">
        <motion.span
          className="pyroshield-preloader__meter-fill"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: runMs / 1000, ease: 'linear' }}
        />
      </div>

      <div className="pyroshield-preloader__edge" aria-hidden="true" />
    </motion.div>
  )
}
