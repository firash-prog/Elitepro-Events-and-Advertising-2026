import { useParams, Navigate } from 'react-router'
import { CheckCircle2 } from 'lucide-react'
import PageChrome from '@/components/PageChrome'
import { usePageMeta } from '@/hooks/use-page-meta'
import { useI18n } from '@/i18n'
import { getServicePage } from '@/data/servicePages'

export default function ServicePage() {
  const { slug } = useParams<{ slug: string }>()
  const page = getServicePage(slug)
  const { lang } = useI18n()

  if (!page) return <Navigate to="/" replace />

  const loc = page[lang]
  const basePath = lang === 'ar' ? `/ar/services/${page.slug}` : `/services/${page.slug}`
  const altPath = lang === 'ar' ? `/services/${page.slug}` : `/ar/services/${page.slug}`
  const canonical = `https://eliteproeventsksa.com${basePath}`

  usePageMeta({
    title: loc.metaTitle,
    description: loc.metaDescription,
    canonical,
    alternateUrl: `https://eliteproeventsksa.com${altPath}`,
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: loc.crumb,
        serviceType: loc.crumb,
        provider: { '@id': 'https://eliteproeventsksa.com/#organization' },
        areaServed: ['SA', 'AE', 'GCC'],
        url: canonical,
        description: loc.metaDescription,
        inLanguage: lang,
        ...(page.heroImage || page.galleryImages?.length
          ? { image: page.heroImage ?? page.galleryImages![0].src }
          : {}),
      },
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: loc.faqs.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
    ],
  })

  return (
    <PageChrome kicker={loc.kicker} title={loc.title} intro={loc.intro} crumb={loc.crumb}>
      {/* Hero media — real project photography/video, when available */}
      {page.heroVideo && (
        <div className="overflow-hidden rounded-2xl border border-white/8">
          <video
            className="h-64 w-full object-cover sm:h-96"
            src={page.heroVideo}
            poster={page.heroVideoPoster}
            autoPlay
            muted
            loop
            playsInline
            preload="none"
          />
        </div>
      )}
      {!page.heroVideo && page.heroImage && (
        <div className="overflow-hidden rounded-2xl border border-white/8">
          <img src={page.heroImage} alt={loc.crumb} className="h-64 w-full object-cover sm:h-96" loading="lazy" />
        </div>
      )}

      {/* Stats */}
      {page.stats && (
        <div className="grid grid-cols-3 gap-3 sm:gap-5">
          {page.stats.map((s) => (
            <div key={s.labelEn} className="glass rounded-2xl p-4 text-center sm:p-6">
              <div className="font-display text-xl font-extrabold text-[#d4af37] sm:text-3xl">
                {lang === 'ar' ? s.valueAr : s.valueEn}
              </div>
              <div className="mt-1 text-[11px] font-semibold text-white/60 sm:text-xs">
                {lang === 'ar' ? s.labelAr : s.labelEn}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Sections */}
      {loc.sections.map((s) => (
        <section key={s.heading}>
          <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">{s.heading}</h2>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-white/65 sm:text-base">{s.body}</p>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {s.bullets.map((b) => (
              <li key={b} className="flex items-start gap-2.5 rounded-xl border border-white/8 bg-white/[0.02] p-3.5 text-sm text-white/75">
                <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-[#00e6a1]" />
                {b}
              </li>
            ))}
          </ul>
        </section>
      ))}

      {/* Gallery — real project photography, when available */}
      {page.galleryImages && page.galleryImages.length > 0 && (
        <section>
          <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
            {lang === 'ar' ? 'من أعمالنا' : 'From Our Portfolio'}
          </h2>
          <div className={`mt-5 grid gap-4 ${page.galleryImages.length > 1 ? 'sm:grid-cols-2' : ''}`}>
            {page.galleryImages.map((g) => (
              <img
                key={g.src}
                src={g.src}
                alt={lang === 'ar' ? g.altAr : g.altEn}
                loading="lazy"
                className="aspect-[4/3] w-full rounded-2xl border border-white/8 object-cover"
              />
            ))}
          </div>
        </section>
      )}

      {/* FAQs */}
      <section>
        <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
          {lang === 'ar' ? 'الأسئلة الشائعة' : 'Frequently Asked Questions'}
        </h2>
        <div className="mt-5 space-y-3">
          {loc.faqs.map((f) => (
            <div key={f.q} className="rounded-xl border border-white/8 bg-white/[0.02] p-4 sm:p-5">
              <h3 className="font-display text-sm font-bold text-white sm:text-base">{f.q}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/65">{f.a}</p>
            </div>
          ))}
        </div>
      </section>
    </PageChrome>
  )
}
