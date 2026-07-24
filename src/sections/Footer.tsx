import { Mail, MapPin, Phone, ShieldCheck } from 'lucide-react'
import { useI18n } from '@/i18n'

export default function Footer() {
  const { t, lang } = useI18n()

  const hubs = [t('loc.dammam') + ' — ' + t('loc.hq'), t('loc.riyadh'), t('loc.jeddah'), t('loc.dubai') + ', UAE']
  const services = [
    t('cap.p1.t'),
    t('cap.p2.t'),
    t('cap.p3.t'),
    t('cap.p4.t'),
    t('cap.p5.t'),
  ]

  return (
    <footer id="contact" className="relative border-t border-white/8 bg-[#081222]">
      {/* gold hairline */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#d4af37]/60 to-transparent" />

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-5 sm:py-16 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3">
              <img src="/media/logo.png" alt="ElitePro" className="h-12 w-auto" />
              <div className="leading-tight">
                <span className="font-display text-base font-bold tracking-[0.2em] text-white">ELITEPRO</span>
                <span className="block text-[10px] tracking-[0.16em] text-white/50">
                  {lang === 'ar' ? 'للفعاليات والإعلان' : 'EVENTS & ADVERTISING'}
                </span>
              </div>
            </div>
            <p className="mt-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#d4af37]">{t('footer.tag')}</p>
            <p className="mt-3 text-sm leading-relaxed text-white/55">{t('footer.desc')}</p>
          </div>

          {/* Hubs */}
          <div>
            <h4 className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-[#00e6a1]">{t('footer.hubs')}</h4>
            <ul className="space-y-2.5">
              {hubs.map((h) => (
                <li key={h} className="flex items-center gap-2 text-sm text-white/65">
                  <MapPin size={13} className="text-[#d4af37]" />
                  {h}
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-[#00e6a1]">{t('footer.services')}</h4>
            <ul className="space-y-2.5">
              {services.map((s) => (
                <li key={s}>
                  <a href="#capabilities" className="text-sm text-white/65 transition-colors hover:text-[#d4af37]">
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & compliance */}
          <div>
            <h4 className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-[#00e6a1]">{t('footer.contact')}</h4>
            <ul className="space-y-2.5">
              <li>
                <a href="tel:+966537060245" className="flex items-center gap-2 text-sm text-white/65 transition-colors hover:text-[#d4af37]">
                  <Phone size={13} className="text-[#d4af37]" />
                  <span dir="ltr">+966 53 706 0245</span>
                </a>
              </li>
              <li>
                <a href="mailto:firash@eliteproeventsksa.com" className="flex items-center gap-2 text-sm text-white/65 transition-colors hover:text-[#d4af37]">
                  <Mail size={13} className="text-[#d4af37]" />
                  firash@eliteproeventsksa.com
                </a>
              </li>
            </ul>
            <h4 className="mb-3 mt-6 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#00e6a1]">
              <ShieldCheck size={14} />
              {t('footer.compliance')}
            </h4>
            <p className="text-xs leading-relaxed text-white/45">{t('footer.cr')}</p>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/8 pt-8 sm:flex-row">
          <p className="text-xs text-white/40">{t('footer.rights')}</p>
          <p className="flex items-center gap-2 text-xs text-white/40">
            <span className="h-1.5 w-1.5 rounded-full bg-[#00e6a1]" />
            {t('footer.made')}
          </p>
        </div>
      </div>
    </footer>
  )
}
