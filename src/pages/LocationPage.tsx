import { useParams, Navigate } from 'react-router'
import { CheckCircle2, MapPin } from 'lucide-react'
import PageChrome from '@/components/PageChrome'
import { usePageMeta } from '@/hooks/use-page-meta'
import { useI18n } from '@/i18n'
import { getLocationPage } from '@/data/locationPages'
import { servicePages } from '@/data/servicePages'

export default function LocationPage() {
  const { slug } = useParams<{ slug: string }>()
  const page = getLocationPage(slug)
  const { lang } = useI18n()

  if (!page) return <Navigate to="/" replace />

  const loc = page[lang]
  const basePath = lang === 'ar' ? `/ar/locations/${page.slug}` : `/locations/${page.slug}`
  const altPath = lang === 'ar' ? `/locations/${page.slug}` : `/ar/locations/${page.slug}`
  const canonical = `https://eliteproeventsksa.com${basePath}`
  const title = lang === 'ar' ? `إدارة الفعاليات في ${loc.city}` : `Event Management in ${loc.city}`

  usePageMeta({
    title: loc.metaTitle,
    description: loc.metaDescription,
    canonical,
    alternateUrl: `https://eliteproeventsksa.com${altPath}`,
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'LocalBusiness',
      name: `ElitePro Events & Advertising — ${loc.city}`,
      parentOrganization: { '@id': 'https://eliteproeventsksa.com/#organization' },
      address: { '@type': 'PostalAddress', addressLocality: loc.city, addressRegion: loc.region },
      url: canonical,
      description: loc.metaDescription,
      inLanguage: lang,
    },
  })

  return (
    <PageChrome kicker={page.isHQ ? (lang === 'ar' ? 'المقر الرئيسي' : 'HEAD OFFICE') : (lang === 'ar' ? 'مكتب فرعي' : 'BRANCH OFFICE')} title={title} intro={loc.intro} crumb={loc.city}>
      <div className="glass flex items-center gap-3 rounded-2xl p-5">
        <MapPin size={20} className="shrink-0 text-[#d4af37]" />
        <div>
          <div className="font-display text-base font-bold text-white">{loc.city}</div>
          <div className="text-sm text-white/60">{loc.region} — {page.isHQ ? (lang === 'ar' ? 'المقر الرئيسي' : 'Head Office') : (lang === 'ar' ? 'فرع' : 'Branch')}</div>
        </div>
      </div>

      <section>
        <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
          {lang === 'ar' ? `الخدمات المتوفرة في ${loc.city}` : `Services available in ${loc.city}`}
        </h2>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-white/65 sm:text-base">
          {lang === 'ar'
            ? `كل قدرة يقدّمها مقرنا الرئيسي في الدمام متوفرة عبر فرع ${loc.city} — تُدار تحت قيادة واحدة بدلاً من عمليات محلية منفصلة.`
            : `Every capability delivered from our Dammam head office is available through the ${loc.city} branch — coordinated under one command structure rather than run as separate local operations.`}
        </p>
        <ul className="mt-5 grid gap-3 sm:grid-cols-2">
          {servicePages.slice(0, 6).map((s) => (
            <li key={s.slug}>
              <a
                href={lang === 'ar' ? `/ar/services/${s.slug}` : `/services/${s.slug}`}
                className="group flex items-start gap-2.5 rounded-xl border border-white/8 bg-white/[0.02] p-3.5 text-sm text-white/75 transition-all hover:border-[#d4af37]/40 hover:bg-white/[0.04]"
              >
                <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-[#00e6a1]" />
                <span>
                  <span className="font-semibold text-white/90 group-hover:text-[#d4af37]">{s[lang].crumb}</span>
                  <span className="block text-xs text-white/50">{s[lang].kicker}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
        <a
          href={lang === 'ar' ? '/ar/services' : '/services'}
          className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-[#d4af37] transition-colors hover:text-[#f5e6b8]"
        >
          {lang === 'ar' ? `عرض جميع الخدمات الـ${servicePages.length} ←` : `View all ${servicePages.length} services →`}
        </a>
      </section>
    </PageChrome>
  )
}
