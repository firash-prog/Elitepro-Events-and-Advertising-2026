import { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Pause, Play, Tag, User, Star } from 'lucide-react'
import { useI18n, type DictKey } from '@/i18n'

interface Work {
  n: 1 | 2 | 3 | 4 | 5
  img: string
  video?: string
  poster?: string
  tall?: boolean
}

const WORKS: Work[] = [
  { n: 1, img: '/media/case-flags.webp', tall: false },
  { n: 2, img: '/media/case-ballroom.webp', video: '/media/case-ballroom-960.mp4', poster: '/media/case-ballroom-video-poster.webp', tall: true },
  { n: 3, img: '/media/case-lounge-video-poster.webp', video: '/media/case-lounge-720.mp4', poster: '/media/case-lounge-video-poster.webp', tall: true },
  { n: 4, img: '/media/case-graphus-live.webp', tall: true },
  { n: 5, img: '/media/catering-poster.jpg', tall: false },
]

function WorkMedia({ w, t }: { w: Work; t: (k: DictKey) => string }) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)

  const toggle = async () => {
    const v = videoRef.current
    if (!v) return
    if (playing) {
      v.pause()
      setPlaying(false)
      return
    }
    try {
      await v.play()
      setPlaying(true)
    } catch {
      setPlaying(false)
    }
  }

  return (
    <div className="group/img relative overflow-hidden rounded-3xl border border-white/10">
      {w.video ? (
        <>
          <video
            ref={videoRef}
            className={`w-full object-cover ${w.tall ? 'aspect-[3/4] sm:aspect-[4/5]' : 'aspect-[16/10]'}`}
            muted
            loop
            playsInline
            preload="none"
            poster={w.poster}
            src={w.video}
          />
          <button
            type="button"
            onClick={toggle}
            aria-label={`${playing ? t('works.stop') : t('works.watch')}: ${t(`works.${w.n}.title` as DictKey)}`}
            className="absolute bottom-4 end-4 flex items-center gap-2 rounded-full bg-black/60 px-4 py-2 text-xs font-bold text-white backdrop-blur-md transition-colors hover:bg-[#d4af37] hover:text-black"
          >
            {playing ? <Pause size={13} /> : <Play size={13} />}
            {playing ? t('works.stop') : t('works.watch')}
          </button>
        </>
      ) : (
        <img
          src={w.img}
          alt={t(`works.${w.n}.title` as DictKey)}
          loading="lazy"
          decoding="async"
          width={1200}
          height={900}
          className={`w-full object-cover transition-transform duration-700 group-hover/img:scale-105 ${
            w.tall ? 'aspect-[3/4] sm:aspect-[4/5]' : 'aspect-[16/10]'
          }`}
        />
      )}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
      <span className="glass absolute start-4 top-4 rounded-full px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-[#00e6a1]">
        {t(`works.${w.n}.type` as DictKey)}
      </span>
    </div>
  )
}

export default function SelectedWorks() {
  const { t } = useI18n()

  return (
    <section id="work" className="relative scroll-mt-20 overflow-hidden py-16 sm:py-24 lg:py-28">
      <div className="pointer-events-none absolute start-0 top-0 h-72 w-72 rounded-full bg-[#d4af37]/8 blur-[100px]" />
      <div className="mx-auto max-w-7xl px-4 sm:px-5 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="mb-14 max-w-2xl"
        >
          <span className="mb-4 inline-block rounded-full border border-[#00e6a1]/30 bg-[#00e6a1]/10 px-4 py-1.5 text-[11px] font-bold tracking-[0.24em] text-[#00e6a1]">
            {t('works.kicker')}
          </span>
          <h2 className="font-display text-3xl font-extrabold text-white sm:text-5xl">{t('works.title')}</h2>
          <p className="mt-4 text-white/60">{t('works.sub')}</p>
        </motion.div>

        <div className="space-y-12 sm:space-y-16 lg:space-y-20">
          {WORKS.map((w, i) => {
            const flipped = i % 2 === 1
            return (
              <motion.article
                key={w.n}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.75 }}
                className={`grid items-center gap-6 sm:gap-8 lg:grid-cols-2 lg:gap-12 ${
                  flipped ? 'lg:[&>*:first-child]:order-2' : ''
                }`}
              >
                <WorkMedia w={w} t={t} />

                <div className={flipped ? 'lg:pe-4' : 'lg:ps-4'}>
                  <h3 className="font-display text-2xl font-extrabold text-white sm:text-3xl lg:text-4xl">
                    {t(`works.${w.n}.title` as DictKey)}
                  </h3>

                  <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
                    <span className="flex items-center gap-2 text-sm text-[#d4af37]">
                      <Tag size={13} />
                      <span className="text-white/50">{t('works.type')}:</span>
                      <span className="font-semibold text-white/85">{t(`works.${w.n}.type` as DictKey)}</span>
                    </span>
                  </div>
                  <div className="mt-2 flex items-center gap-2 text-sm text-[#d4af37]">
                    <User size={13} />
                    <span className="text-white/50">{t('works.client')}:</span>
                    <span className="font-semibold text-white/85">{t(`works.${w.n}.client` as DictKey)}</span>
                  </div>

                  <p className="mt-4 leading-relaxed text-white/60">{t(`works.${w.n}.desc` as DictKey)}</p>

                  <div className="mt-5">
                    <span className="mb-2.5 block text-[10px] font-bold uppercase tracking-[0.22em] text-[#00e6a1]">
                      {t('works.highlights')}
                    </span>
                    <ul className="space-y-2">
                      {([1, 2, 3] as const).map((h) => (
                        <li key={h} className="flex items-start gap-2.5 text-sm text-white/75">
                          <Star size={13} className="mt-0.5 shrink-0 fill-[#d4af37] text-[#d4af37]" />
                          {t(`works.${w.n}.h${h}` as DictKey)}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
