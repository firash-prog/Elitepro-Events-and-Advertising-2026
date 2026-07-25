import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, MessageCircleQuestion } from 'lucide-react'
import { useI18n, type DictKey } from '@/i18n'

const FAQS = [1, 2, 3, 4, 5] as const

export default function Faq() {
  const { t } = useI18n()
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section id="faq" className="relative scroll-mt-20 py-16 sm:py-24 lg:py-28">
      <div className="pointer-events-none absolute end-0 top-16 h-72 w-72 rounded-full bg-[#00e6a1]/7 blur-[110px]" />
      <div className="mx-auto max-w-3xl px-4 sm:px-5 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="mb-12 text-center"
        >
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#00e6a1]/30 bg-[#00e6a1]/10 px-4 py-1.5 text-[11px] font-bold tracking-[0.24em] text-[#00e6a1]">
            <MessageCircleQuestion size={12} />
            {t('faq.kicker')}
          </span>
          <h2 className="font-display text-3xl font-extrabold text-white sm:text-5xl">{t('faq.title')}</h2>
          <p className="mx-auto mt-4 max-w-xl text-white/60">{t('faq.sub')}</p>
        </motion.div>

        <div className="space-y-3">
          {FAQS.map((n, i) => {
            const isOpen = open === i
            return (
              <motion.div
                key={n}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: i * 0.06 }}
                className={`overflow-hidden rounded-2xl border transition-all duration-300 ${
                  isOpen
                    ? 'border-[#d4af37]/35 bg-[#d4af37]/[0.05] shadow-[0_0_40px_-16px_rgba(212,175,55,0.5)]'
                    : 'border-white/10 bg-white/[0.03] hover:border-white/20'
                }`}
              >
                <button
                  id={`faq-trigger-${n}`}
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-4 p-5 text-start sm:p-6"
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${n}`}
                >
                  <span className="text-sm font-bold leading-snug text-white sm:text-base">
                    {t(`faq.${n}.q` as DictKey)}
                  </span>
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                      isOpen ? 'rotate-180 border-[#d4af37] bg-[#d4af37] text-black' : 'border-white/20 text-white/60'
                    }`}
                  >
                    <ChevronDown size={15} />
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
                    >
                      <div
                        id={`faq-panel-${n}`}
                        role="region"
                        aria-labelledby={`faq-trigger-${n}`}
                        className="px-5 pb-5 text-sm leading-relaxed text-white/65 sm:px-6 sm:pb-6"
                      >
                        {t(`faq.${n}.a` as DictKey)}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
