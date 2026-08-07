import { useCallback, useEffect, useState } from 'react'
import PyroshieldPreloader, {
  PYROSHIELD_SERVICES,
  PYROSHIELD_TAGLINE,
} from '@/components/pyroshield/PyroshieldPreloader'

/**
 * Standalone harness for the Pyroshield preloader, served at /pyroshield.
 *
 * The page behind it is deliberately plain — it exists so the curtain has
 * something to reveal, and so the animation can be replayed without a reload.
 */
export default function PyroshieldPreloaderDemo() {
  const [runId, setRunId] = useState(0)
  const [loading, setLoading] = useState(true)

  const finish = useCallback(() => setLoading(false), [])

  const replay = useCallback(() => {
    setRunId((id) => id + 1)
    setLoading(true)
  }, [])

  // Lock scrolling while the curtain is up.
  useEffect(() => {
    document.documentElement.style.overflow = loading ? 'hidden' : ''
    return () => {
      document.documentElement.style.overflow = ''
    }
  }, [loading])

  return (
    <div className="min-h-screen bg-[#17181b] text-white">
      {loading && <PyroshieldPreloader key={runId} onDone={finish} />}

      <main className="mx-auto flex min-h-screen max-w-3xl flex-col items-center justify-center gap-8 px-6 text-center">
        <p className="text-[0.62rem] font-semibold uppercase tracking-[0.52em] text-white/35">
          Pyro<span className="text-[#f46c49]">shield</span>
        </p>

        <h1
          className="text-[clamp(1.9rem,7vw,4rem)] font-bold leading-[1.06] tracking-tight"
          style={{
            fontFamily: 'Montserrat, Inter, sans-serif',
            backgroundImage: 'linear-gradient(100deg, #e85b3d, #f46c49 42%, #ffc48a 70%, #f46c49)',
            WebkitBackgroundClip: 'text',
            backgroundClip: 'text',
            color: 'transparent',
          }}
        >
          {PYROSHIELD_TAGLINE}
        </h1>

        <p className="max-w-md text-sm leading-relaxed text-white/45">
          {PYROSHIELD_SERVICES.join(' · ')}
        </p>

        <button
          type="button"
          onClick={replay}
          className="rounded-full border border-white/15 px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.24em] text-white/70 transition hover:border-[#f46c49]/60 hover:text-white"
        >
          Replay preloader
        </button>
      </main>
    </div>
  )
}
