import { motion } from 'framer-motion'
import { MapPin, Building } from 'lucide-react'
import { useI18n, type DictKey } from '@/i18n'

const CITIES: { name: DictKey; region: DictKey; hq?: boolean }[] = [
  { name: 'loc.dammam', region: 'loc.dammam.region', hq: true },
  { name: 'loc.riyadh', region: 'loc.riyadh.region' },
  { name: 'loc.jeddah', region: 'loc.jeddah.region' },
  { name: 'loc.dubai', region: 'loc.dubai.region' },
]

export default function Locations() {
  const { t } = useI18n()

  return (
    <section id="locations" className="relative scroll-mt-20 py-16 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-5 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="mb-12 text-center"
        >
          <span className="mb-4 inline-block rounded-full border border-[#d4af37]/30 bg-[#d4af37]/10 px-4 py-1.5 text-[11px] font-bold tracking-[0.24em] text-[#d4af37]">
            {t('loc.kicker')}
          </span>
          <h2 className="font-display text-3xl font-extrabold text-white sm:text-5xl">{t('loc.title')}</h2>
          <p className="mx-auto mt-4 max-w-xl text-white/60">{t('loc.sub')}</p>
        </motion.div>

        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {CITIES.map((c, i) => (
            <motion.div
              key={c.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className={`group relative overflow-hidden rounded-2xl border p-5 text-center transition-all duration-500 hover:-translate-y-1 sm:p-6 ${
                c.hq
                  ? 'border-[#d4af37]/40 bg-[#d4af37]/[0.07] hover:shadow-[0_20px_50px_-20px_rgba(212,175,55,0.5)]'
                  : 'border-white/10 bg-[#0d2137] hover:border-[#00e6a1]/30 hover:shadow-[0_20px_50px_-20px_rgba(0,230,161,0.4)]'
              }`}
            >
              <div
                className={`mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full transition-transform duration-500 group-hover:scale-110 ${
                  c.hq ? 'bg-[#d4af37] text-black' : 'bg-[#00e6a1]/12 text-[#00e6a1]'
                }`}
              >
                {c.hq ? <Building size={20} /> : <MapPin size={20} />}
              </div>
              <h3 className="font-display text-lg font-bold text-white sm:text-xl">{t(c.name)}</h3>
              <p className="mt-1 text-xs text-white/50">{t(c.region)}</p>
              <span
                className={`mt-3 inline-block rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] ${
                  c.hq ? 'bg-[#d4af37] text-black' : 'bg-white/8 text-white/60'
                }`}
              >
                {c.hq ? t('loc.hq') : t('loc.branch')}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
