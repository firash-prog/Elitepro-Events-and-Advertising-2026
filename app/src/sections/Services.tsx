import { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { BadgeCheck, Pause, Play, ShieldCheck, Languages, FileCheck } from 'lucide-react'
import Equalizer from '@/components/Equalizer'
import { useIsMobile } from '@/hooks/use-mobile'
import { useI18n } from '@/i18n'

const cardAnim = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
}

export default function Services() {
  const { t } = useI18n()
  const isMobile = useIsMobile()
  const videoRef = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)

  const toggleVideo = () => {
    const v = videoRef.current
    if (!v) return
    if (playing) { v.pause() } else { v.play() }
    setPlaying(!playing)
  }

  const badges = [
    { icon: BadgeCheck, label: t('svc.log.b1') },
    { icon: Languages, label: t('svc.log.b2') },
    { icon: ShieldCheck, label: t('svc.log.b3') },
    { icon: FileCheck, label: t('svc.log.b4') },
  ]

  return (
    <section id="services" className="bg-grid-tech relative scroll-mt-16 py-16 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-5 lg:px-8">
        {/* Heading */}
        <motion.div {...cardAnim} transition={{ duration: 0.7 }} className="mb-10 max-w-2xl sm:mb-14">
          <span className="mb-4 inline-block rounded-full border border-[#d4af37]/30 bg-[#d4af37]/10 px-4 py-1.5 text-[11px] font-bold tracking-[0.24em] text-[#d4af37]">
            {t('svc.kicker')}
          </span>
          <h2 className="font-display text-3xl font-extrabold text-white sm:text-5xl">{t('svc.title')}</h2>
          <p className="mt-4 text-sm text-white/60 sm:text-base">{t('svc.sub')}</p>
        </motion.div>

        {/* 3-card bento */}
        <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2 lg:grid-cols-3">
          {/* Card 1 — Live Production video toggle */}
          <motion.div
            {...cardAnim}
            transition={{ duration: 0.7, delay: 0.05 }}
            className="card-border-light group relative flex flex-col overflow-hidden rounded-3xl border border-white/8 bg-[#0d2137] transition-all duration-500 md:col-span-2 lg:col-span-1"
          >
            <div className="relative h-52 w-full shrink-0 overflow-hidden sm:h-56">
              <video
                ref={videoRef}
                className="h-full w-full object-cover"
                muted
                loop
                playsInline
                preload="none"
                poster="/media/catering-poster.jpg"
                src="/media/catering-540.mp4"
              />
              <button
                onClick={toggleVideo}
                className="absolute bottom-3 end-3 z-[2] flex items-center gap-2 rounded-full bg-black/60 px-4 py-2 text-xs font-bold text-white backdrop-blur-md transition-colors hover:bg-[#d4af37] hover:text-black"
              >
                {playing ? <Pause size={13} /> : <Play size={13} />}
                {playing ? t('svc.live.stop') : t('svc.live.play')}
              </button>
            </div>
            <div className="flex flex-1 flex-col justify-center p-5 sm:p-6">
              <h3 className="font-display text-lg font-bold text-white sm:text-xl">{t('svc.live.title')}</h3>
              <p className="mt-2 text-[13px] leading-relaxed text-white/60 sm:text-sm">{t('svc.live.desc')}</p>
            </div>
          </motion.div>

          {/* Card 2 — AV & Lighting with EQ */}
          <motion.div
            {...cardAnim}
            transition={{ duration: 0.7, delay: 0.12 }}
            className="card-border-light group relative flex min-h-[300px] flex-col overflow-hidden rounded-3xl border border-white/8 bg-[#0d2137] p-5 transition-all duration-500 sm:p-6"
          >
            <h3 className="font-display text-lg font-bold leading-snug text-white">{t('svc.av.title')}</h3>
            <p className="mt-2 text-[13px] leading-relaxed text-white/60 sm:text-sm">{t('svc.av.desc')}</p>
            <div className="mt-auto pt-5">
              <div className="mb-2 flex items-center justify-between">
                <span className="text-[9px] font-bold tracking-[0.22em] text-[#00e6a1]">{t('svc.av.db')}</span>
                <span className="anim-pulse-dot h-1.5 w-1.5 rounded-full bg-[#00e6a1]" />
              </div>
              <Equalizer className="h-14 w-full sm:h-16" barCount={isMobile ? 20 : 36} />
            </div>
          </motion.div>

          {/* Card 3 — Logistics & Compliance */}
          <motion.div
            {...cardAnim}
            transition={{ duration: 0.7, delay: 0.18 }}
            className="card-border-light group relative flex min-h-[300px] flex-col overflow-hidden rounded-3xl border border-white/8 bg-[#0d2137] p-5 transition-all duration-500 sm:p-6"
          >
            <h3 className="font-display text-lg font-bold leading-snug text-white">{t('svc.log.title')}</h3>
            <p className="mt-2 text-[13px] leading-relaxed text-white/60 sm:text-sm">{t('svc.log.desc')}</p>
            <div className="mt-auto flex flex-wrap gap-2 pt-5">
              {badges.map((b) => (
                <span
                  key={b.label}
                  className="flex items-center gap-1.5 rounded-full border border-[#d4af37]/25 bg-[#d4af37]/8 px-3 py-1.5 text-[11px] font-semibold text-[#d4af37]"
                >
                  <b.icon size={12} />
                  {b.label}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
