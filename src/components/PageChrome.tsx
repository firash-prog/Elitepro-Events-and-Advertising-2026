import type { ReactNode } from 'react'
import { ArrowUpRight, ChevronRight } from 'lucide-react'
import Navbar from '@/components/Navbar'
import Footer from '@/sections/Footer'
import WhatsAppFab from '@/components/WhatsAppFab'
import { useI18n } from '@/i18n'

/**
 * Shared shell for standalone pages (services, locations) that aren't the
 * homepage — same Navbar/Footer/WhatsApp CTA for brand consistency, without
 * the homepage-only preloader/hero video weight these pages don't need.
 */
export default function PageChrome({
  kicker,
  title,
  intro,
  crumb,
  children,
}: {
  kicker: string
  title: string
  intro: string
  crumb: string
  children: ReactNode
}) {
  const { lang } = useI18n()
  const home = lang === 'ar' ? '/ar' : '/'

  return (
    <div className="min-h-screen text-white">
      <a href="#main-content" className="skip-link">Skip to content</a>
      <Navbar />
      <main id="main-content" tabIndex={-1} className="bg-grid-tech relative pb-24 pt-32 sm:pt-40">
        <div className="mx-auto max-w-5xl px-5 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-1.5 text-xs font-semibold text-white/50">
            <a href={home} className="hover:text-white">{lang === 'ar' ? 'الرئيسية' : 'Home'}</a>
            <ChevronRight size={13} className="rtl:rotate-180" />
            <span className="text-white/80">{crumb}</span>
          </nav>

          <span className="mb-4 inline-block rounded-full border border-[#d4af37]/30 bg-[#d4af37]/10 px-4 py-1.5 text-[11px] font-bold tracking-[0.24em] text-[#d4af37]">
            {kicker}
          </span>
          <h1 className="font-display text-3xl font-extrabold leading-tight text-white sm:text-5xl">{title}</h1>
          <p className="mt-5 max-w-3xl text-base leading-relaxed text-white/70 sm:text-lg">{intro}</p>

          <div className="mt-10 flex flex-wrap gap-3">
            <a
              href={`${home}#rfp`}
              className="magnetic-btn group flex items-center gap-2 rounded-full bg-[#d4af37] px-6 py-3.5 font-display text-sm font-extrabold text-black transition-all hover:bg-[#f5e6b8]"
            >
              {lang === 'ar' ? 'اطلب عرض سعر' : 'Request Proposal'}
              <ArrowUpRight size={16} className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 rtl:rotate-180" />
            </a>
            <a
              href="tel:+966537060245"
              className="glass flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-bold text-white/85 transition-all hover:border-[#d4af37]/40 hover:text-white"
            >
              <span dir="ltr">+966 53 706 0245</span>
            </a>
          </div>

          <div className="mt-16 space-y-16">{children}</div>
        </div>
      </main>
      <Footer />
      <WhatsAppFab />
    </div>
  )
}
