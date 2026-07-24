import { motion } from 'framer-motion'
import { ShieldCheck, Building2, Landmark, Flame } from 'lucide-react'
import { useI18n } from '@/i18n'

export default function TrustBanner() {
  const { t } = useI18n()

  const icons = [
    { icon: Flame, label: 'Energy Majors' },
    { icon: Landmark, label: 'Government' },
    { icon: Building2, label: 'Enterprise' },
  ]

  return (
    <section className="relative border-y border-[#d4af37]/20 bg-gradient-to-r from-[#0d2137] via-[#0e2748] to-[#0d2137]">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#d4af37]/50 to-transparent" />
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-5 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7 }}
          className="flex flex-col items-center gap-5 text-center"
        >
          <div className="flex items-center gap-2 text-[#d4af37]">
            <ShieldCheck size={18} />
            <span className="text-[10px] font-bold uppercase tracking-[0.28em] sm:text-xs">
              {t('trust.line')}
            </span>
          </div>
          <p className="max-w-xl text-sm text-white/50">{t('trust.sub')}</p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            {icons.map((x) => (
              <span
                key={x.label}
                className="glass flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold text-white/70"
              >
                <x.icon size={13} className="text-[#00e6a1]" />
                {x.label}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
