import { useMemo, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUpRight, MapPin, Users, Ruler, MoveHorizontal } from 'lucide-react'
import { useI18n, type DictKey } from '@/i18n'

type Cat = 'all' | 'gala' | 'expo' | 'brand' | 'fab'

interface CaseItem {
  id: number
  cat: Exclude<Cat, 'all'>
  img: string
  footprint: string
  attendees: string
}

const CASES: CaseItem[] = [
  { id: 1, cat: 'expo', img: '/media/case-aramco-stand.webp', footprint: '220 m²', attendees: '1,400' },
  { id: 2, cat: 'brand', img: '/media/case-flags.webp', footprint: '3,800 m²', attendees: '25,000' },
  { id: 3, cat: 'gala', img: '/media/catering-poster.jpg', footprint: '2,600 m²', attendees: '800' },
  { id: 4, cat: 'fab', img: '/media/case-bhutani.webp', footprint: '180 m²', attendees: '9,500' },
  { id: 5, cat: 'expo', img: '/media/case-minimal-stand.webp', footprint: '96 m²', attendees: '3,200' },
  { id: 6, cat: 'fab', img: '/media/booth-render.webp', footprint: '1,450 m²', attendees: '620' },
  { id: 7, cat: 'brand', img: '/media/case-merch.webp', footprint: '—', attendees: '12,000' },
]

const FILTERS: { key: Cat; label: DictKey }[] = [
  { key: 'all', label: 'case.filter.all' },
  { key: 'gala', label: 'case.filter.gala' },
  { key: 'expo', label: 'case.filter.expo' },
  { key: 'brand', label: 'case.filter.brand' },
  { key: 'fab', label: 'case.filter.fab' },
]

export default function CaseStudies() {
  const { t } = useI18n()
  const [filter, setFilter] = useState<Cat>('all')
  const trackRef = useRef<HTMLDivElement>(null)
  const [dragging, setDragging] = useState(false)
  const drag = useRef({ startX: 0, scrollLeft: 0, moved: false })

  const items = useMemo(
    () => CASES.filter((c) => filter === 'all' || c.cat === filter),
    [filter]
  )

  const onDown = (e: React.PointerEvent) => {
    const el = trackRef.current!
    drag.current = { startX: e.clientX, scrollLeft: el.scrollLeft, moved: false }
    setDragging(true)
  }
  const onMove = (e: React.PointerEvent) => {
    if (!dragging) return
    const dx = e.clientX - drag.current.startX
    if (Math.abs(dx) > 6) drag.current.moved = true
    trackRef.current!.scrollLeft = drag.current.scrollLeft - dx
  }
  const onUp = () => setDragging(false)

  return (
    <section id="work" className="relative scroll-mt-16 overflow-hidden py-16 sm:py-24 lg:py-32">
      <div className="pointer-events-none absolute start-0 top-0 h-72 w-72 rounded-full bg-[#d4af37]/8 blur-[100px]" />
      <div className="mx-auto max-w-7xl px-4 sm:px-5 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between"
        >
          <div className="max-w-2xl">
            <span className="mb-4 inline-block rounded-full border border-[#00e6a1]/30 bg-[#00e6a1]/10 px-4 py-1.5 text-[11px] font-bold tracking-[0.24em] text-[#00e6a1]">
              {t('case.kicker')}
            </span>
            <h2 className="font-display text-3xl font-extrabold text-white sm:text-5xl">{t('case.title')}</h2>
            <p className="mt-4 text-white/60">{t('case.sub')}</p>
          </div>
          <div className="hidden items-center gap-2 text-xs text-white/40 lg:flex">
            <MoveHorizontal size={14} />
            {t('case.drag')}
          </div>
        </motion.div>

        {/* Filters */}
        <div className="mb-8 flex flex-wrap gap-2">
          {FILTERS.map((f) => (
            <button
              key={f.key}
              onClick={() => {
                setFilter(f.key)
                trackRef.current?.scrollTo({ left: 0, behavior: 'smooth' })
              }}
              className={`rounded-full px-5 py-2.5 text-xs font-bold transition-all duration-300 ${
                filter === f.key
                  ? 'bg-[#d4af37] text-black shadow-[0_0_24px_-6px_rgba(212,175,55,0.7)]'
                  : 'glass text-white/60 hover:text-white'
              }`}
            >
              {t(f.label)}
            </button>
          ))}
        </div>
      </div>

      {/* Horizontal carousel */}
      <div
        ref={trackRef}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerLeave={onUp}
        className={`no-scrollbar flex gap-4 overflow-x-auto px-4 pb-4 sm:gap-5 sm:px-5 lg:px-[max(2rem,calc((100vw-80rem)/2+2rem))] ${
          dragging ? 'cursor-grabbing' : 'cursor-grab'
        }`}
        style={{ scrollBehavior: dragging ? 'auto' : 'smooth' }}
      >
        <AnimatePresence mode="popLayout">
          {items.map((c) => (
            <motion.article
              key={`${c.id}-${filter}`}
              layout
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.92 }}
              transition={{ duration: 0.4 }}
              className="group relative h-[400px] w-[80vw] max-w-[340px] shrink-0 select-none overflow-hidden rounded-3xl border border-white/8 bg-[#0d2137] shadow-[0_24px_60px_-24px_rgba(0,0,0,0.9)] sm:h-[420px] sm:w-[360px] sm:max-w-none"
            >
              <img
                src={c.img}
                alt={t(`case.${c.id}.title` as DictKey)}
                draggable={false}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />

              {/* Category chip */}
              <span className="glass absolute start-4 top-4 rounded-full px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-[#00e6a1]">
                {t(FILTERS.find((f) => f.key === c.cat)!.label)}
              </span>

              {/* Bottom content */}
              <div className="absolute inset-x-0 bottom-0 p-5">
                <h3 className="font-display text-lg font-bold text-white">
                  {t(`case.${c.id}.title` as DictKey)}
                </h3>
                <p className="mt-1 line-clamp-2 text-xs text-white/60">
                  {t(`case.${c.id}.desc` as DictKey)}
                </p>
              </div>

              {/* Hover glass overlay */}
              <div className="glass absolute inset-x-4 bottom-4 translate-y-[130%] rounded-2xl p-4 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                <div className="grid grid-cols-3 gap-2 text-center">
                  <div>
                    <Ruler size={13} className="mx-auto mb-1 text-[#d4af37]" />
                    <div className="text-xs font-bold text-white">{c.footprint}</div>
                    <div className="text-[9px] uppercase tracking-wider text-white/50">{t('case.footprint')}</div>
                  </div>
                  <div>
                    <Users size={13} className="mx-auto mb-1 text-[#d4af37]" />
                    <div className="text-xs font-bold text-white">{c.attendees}</div>
                    <div className="text-[9px] uppercase tracking-wider text-white/50">{t('case.attendees')}</div>
                  </div>
                  <div>
                    <MapPin size={13} className="mx-auto mb-1 text-[#d4af37]" />
                    <div className="truncate text-xs font-bold text-white" dir="ltr">
                      {t(`case.${c.id}.loc` as DictKey).split('،')[0].split(',')[0]}
                    </div>
                    <div className="text-[9px] uppercase tracking-wider text-white/50">{t('case.location')}</div>
                  </div>
                </div>
                <a
                  href="#rfp"
                  onClick={(e) => drag.current.moved && e.preventDefault()}
                  className="mt-3 flex items-center justify-center gap-1.5 rounded-xl bg-[#d4af37] py-2.5 text-xs font-bold text-black transition-colors hover:bg-[#f5e6b8]"
                >
                  {t('case.view')}
                  <ArrowUpRight size={13} />
                </a>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </div>
    </section>
  )
}
