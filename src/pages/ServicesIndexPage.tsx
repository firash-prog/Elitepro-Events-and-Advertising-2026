import { ArrowUpRight } from 'lucide-react'
import Navbar from '@/components/Navbar'
import Footer from '@/sections/Footer'
import WhatsAppFab from '@/components/WhatsAppFab'
import { usePageMeta } from '@/hooks/use-page-meta'
import { useI18n } from '@/i18n'
import { servicePages } from '@/data/servicePages'

export default function ServicesIndexPage() {
  const { lang } = useI18n()
  const canonical = lang === 'ar' ? 'https://eliteproeventsksa.com/ar/services' : 'https://eliteproeventsksa.com/services'
  const altUrl = lang === 'ar' ? 'https://eliteproeventsksa.com/services' : 'https://eliteproeventsksa.com/ar/services'

  usePageMeta({
    title: lang === 'ar' ? 'خدمات الفعاليات — إليت برو للفعاليات والإعلان' : 'Event Services — ElitePro Events & Advertising',
    description: lang === 'ar'
      ? 'خدمات فعاليات متكاملة في السعودية ودول الخليج: إدارة، أجنحة معرضية، صوتيات وLED، تموين، خيام وبنية تحتية، أمن، لوجستيات، علامة تجارية، والمزيد — كل ذلك ينفذه فريق إليت برو الداخلي.'
      : 'Full-stack event services across KSA and the GCC: management, exhibition stands, AV & LED, catering, tents & infrastructure, security, logistics, branding, and more — all delivered in-house by ElitePro.',
    canonical,
    alternateUrl: altUrl,
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      itemListElement: servicePages.map((s, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        url: `https://eliteproeventsksa.com${lang === 'ar' ? '/ar' : ''}/services/${s.slug}`,
        name: s[lang].crumb,
      })),
    },
  })

  return (
    <div className="min-h-screen text-white">
      <a href="#main-content" className="skip-link">Skip to content</a>
      <Navbar />
      <main id="main-content" tabIndex={-1} className="bg-grid-tech relative pb-24 pt-32 sm:pt-40">
        <div className="mx-auto max-w-6xl px-5 lg:px-8">
          <span className="mb-4 inline-block rounded-full border border-[#d4af37]/30 bg-[#d4af37]/10 px-4 py-1.5 text-[11px] font-bold tracking-[0.24em] text-[#d4af37]">
            {lang === 'ar' ? 'خدمات فعاليات متكاملة' : 'FULL-STACK EVENT SERVICES'}
          </span>
          <h1 className="font-display text-3xl font-extrabold leading-tight text-white sm:text-5xl">
            {lang === 'ar' ? 'كل تخصص فعاليات، مُنفَّذ داخلياً' : 'Every Event Discipline, Delivered In-House'}
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-relaxed text-white/70 sm:text-lg">
            {lang === 'ar'
              ? 'من الأجنحة المعرضية إلى بروتوكول كبار الشخصيات، تدير إليت برو كل تخصص تحتاجه فعاليتك تحت قيادة واحدة — تنفذه فرقنا الخاصة في الدمام والرياض وجدة ودبي، لا يُوزَّع بين مقاولين.'
              : 'From exhibition stands to VIP protocol, ElitePro runs every discipline your event needs under one command structure — engineered by our own teams across Dammam, Riyadh, Jeddah and Dubai, not handed off between vendors.'}
          </p>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {servicePages.map((s) => (
              <a
                key={s.slug}
                href={lang === 'ar' ? `/ar/services/${s.slug}` : `/services/${s.slug}`}
                className="group flex flex-col rounded-2xl border border-white/8 bg-white/[0.02] p-5 transition-all hover:border-[#d4af37]/40 hover:bg-white/[0.04]"
              >
                <span className="text-[10px] font-bold tracking-[0.2em] text-[#d4af37]/80">{s[lang].kicker}</span>
                <span className="mt-2 flex items-start justify-between gap-2 font-display text-lg font-bold text-white group-hover:text-[#d4af37]">
                  {s[lang].crumb}
                  <ArrowUpRight size={18} className="mt-1 shrink-0 text-white/30 transition-all group-hover:text-[#d4af37] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 rtl:rotate-180" />
                </span>
                <span className="mt-2 text-sm leading-relaxed text-white/55">{s[lang].intro}</span>
              </a>
            ))}
          </div>
        </div>
      </main>
      <Footer />
      <WhatsAppFab />
    </div>
  )
}
