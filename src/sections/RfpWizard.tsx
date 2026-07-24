import { useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ArrowLeft, ArrowRight, CalendarRange, Check, Download, MapPin,
  PartyPopper, Presentation, Store, Megaphone, RotateCcw, Sparkles,
} from 'lucide-react'
import { useI18n, type DictKey } from '@/i18n'

type EventType = 'gala' | 'forum' | 'exhibition' | 'activation'
type Location = 'riyadh' | 'jeddah' | 'dhahran' | 'uae' | 'gcc'
type Service = 'av' | 'fab' | 'ush' | '3d' | 'catering' | 'security'

const EVENT_TYPES: { key: EventType; icon: typeof PartyPopper; label: DictKey }[] = [
  { key: 'gala', icon: PartyPopper, label: 'rfp.gala' },
  { key: 'forum', icon: Presentation, label: 'rfp.forum' },
  { key: 'exhibition', icon: Store, label: 'rfp.exhibition' },
  { key: 'activation', icon: Megaphone, label: 'rfp.activation' },
]

const LOCATIONS: { key: Location; label: DictKey }[] = [
  { key: 'riyadh', label: 'rfp.riyadh' },
  { key: 'jeddah', label: 'rfp.jeddah' },
  { key: 'dhahran', label: 'rfp.dhahran' },
  { key: 'uae', label: 'rfp.uae' },
  { key: 'gcc', label: 'rfp.gcc' },
]

const SERVICES: { key: Service; label: DictKey }[] = [
  { key: 'av', label: 'rfp.svc.av' },
  { key: 'fab', label: 'rfp.svc.fab' },
  { key: 'ush', label: 'rfp.svc.ush' },
  { key: '3d', label: 'rfp.svc.3d' },
  { key: 'catering', label: 'rfp.svc.catering' },
  { key: 'security', label: 'rfp.svc.security' },
]

const BASE_COST: Record<EventType, number> = { gala: 480000, forum: 320000, exhibition: 260000, activation: 380000 }
const SVC_COST: Record<Service, number> = { av: 140000, fab: 190000, ush: 45000, '3d': 85000, catering: 95000, security: 60000 }
const LOC_MULT: Record<Location, number> = { riyadh: 1, jeddah: 1.05, dhahran: 1.1, uae: 1.35, gcc: 1.25 }

const EN_EVENT: Record<EventType, string> = { gala: 'Corporate Gala', forum: 'Executive Forum', exhibition: 'Exhibition Stand', activation: 'Brand Activation' }
const EN_LOC: Record<Location, string> = { riyadh: 'Riyadh', jeddah: 'Jeddah', dhahran: 'Dhahran', uae: 'UAE', gcc: 'Rest of GCC' }
const EN_SVC: Record<Service, string> = { av: 'AV & Lighting', fab: 'Fabrication', ush: 'Ushering', '3d': '3D Design', catering: 'Catering', security: 'VIP Security' }

const fmtSAR = (n: number) =>
  'SAR ' + (n >= 1000000 ? (n / 1000000).toFixed(1) + 'M' : Math.round(n / 1000) + 'K')

export default function RfpWizard() {
  const { t } = useI18n()
  const [step, setStep] = useState(0)
  const [dir, setDir] = useState(1)
  const [eventType, setEventType] = useState<EventType | null>(null)
  const [location, setLocation] = useState<Location | null>(null)
  const [services, setServices] = useState<Service[]>([])
  const [guests, setGuests] = useState(500)
  const [form, setForm] = useState({ name: '', company: '', email: '', phone: '' })
  const [done, setDone] = useState(false)

  const estimate = useMemo(() => {
    if (!eventType || !location) return null
    const base = BASE_COST[eventType] + services.reduce((s, k) => s + SVC_COST[k], 0)
    const guestFactor = 1 + Math.min(guests / 5000, 0.8)
    const mid = base * LOC_MULT[location] * guestFactor
    return { low: mid * 0.85, high: mid * 1.25 }
  }, [eventType, location, services, guests])

  const canNext =
    (step === 0 && eventType) ||
    (step === 1 && location) ||
    (step === 2 && services.length > 0) ||
    (step === 3 && form.name && form.company && /.+@.+\..+/.test(form.email))

  const go = (d: number) => {
    setDir(d)
    setStep((s) => Math.min(Math.max(s + d, 0), 3))
  }

  const generatePdf = async () => {
    const { jsPDF } = await import('jspdf')
    const doc = new jsPDF()
    const W = doc.internal.pageSize.getWidth()

    // Header band
    doc.setFillColor(5, 5, 5)
    doc.rect(0, 0, W, 42, 'F')
    doc.setFillColor(212, 175, 55)
    doc.rect(0, 42, W, 1.6, 'F')
    doc.setTextColor(212, 175, 55)
    doc.setFont('helvetica', 'bold')
    doc.setFontSize(20)
    doc.text('ELITEPRO EVENTS & ADVERTISING', 14, 18)
    doc.setTextColor(0, 230, 161)
    doc.setFontSize(9)
    doc.text('TAILORED EVENT SCOPE SUMMARY — CONFIDENTIAL RFP DOCUMENT', 14, 27)
    doc.setTextColor(180, 180, 180)
    doc.setFontSize(8)
    doc.text(`Generated ${new Date().toLocaleDateString('en-GB')} · Ref EP-${Date.now().toString().slice(-6)}`, 14, 34)

    // Client block
    doc.setTextColor(30, 30, 30)
    doc.setFontSize(13)
    doc.text('Client Details', 14, 56)
    doc.setDrawColor(212, 175, 55)
    doc.setLineWidth(0.6)
    doc.line(14, 58.5, 52, 58.5)
    doc.setFont('helvetica', 'normal')
    doc.setFontSize(10)
    doc.text(`Name:      ${form.name}`, 14, 66)
    doc.text(`Company:   ${form.company}`, 14, 72)
    doc.text(`Email:       ${form.email}`, 14, 78)
    doc.text(`Phone:     ${form.phone || '—'}`, 14, 84)

    // Scope block
    doc.setFont('helvetica', 'bold')
    doc.setFontSize(13)
    doc.text('Event Scope', 14, 100)
    doc.line(14, 102.5, 50, 102.5)
    doc.setFont('helvetica', 'normal')
    doc.setFontSize(10)
    doc.text(`Event Type:        ${eventType ? EN_EVENT[eventType] : '—'}`, 14, 110)
    doc.text(`Location:             ${location ? EN_LOC[location] : '—'}`, 14, 116)
    doc.text(`Expected Guests:  ${guests.toLocaleString()}`, 14, 122)
    doc.text('Required Services:', 14, 128)
    services.forEach((s, i) => doc.text(`•  ${EN_SVC[s]}`, 20, 134 + i * 6))

    // Estimate band
    const y = 140 + services.length * 6
    doc.setFillColor(11, 15, 23)
    doc.roundedRect(14, y, W - 28, 26, 3, 3, 'F')
    doc.setTextColor(0, 230, 161)
    doc.setFontSize(9)
    doc.text('ESTIMATED INVESTMENT BAND', 20, y + 9)
    doc.setTextColor(212, 175, 55)
    doc.setFont('helvetica', 'bold')
    doc.setFontSize(16)
    doc.text(estimate ? `${fmtSAR(estimate.low)}  —  ${fmtSAR(estimate.high)}` : '—', 20, y + 19)

    // Footer
    doc.setTextColor(120, 120, 120)
    doc.setFont('helvetica', 'normal')
    doc.setFontSize(8)
    doc.text(
      'This summary is indicative and subject to site survey & technical rider. A high-priority alert has been routed',
      14,
      278
    )
    doc.text('to the ElitePro Event Operations Team · +966 53 706 0245 · firash@eliteproeventsksa.com', 14, 283)

    doc.save(`ElitePro-RFP-Summary-${form.company.replace(/\s+/g, '-') || 'client'}.pdf`)
  }

  const stepTitles: DictKey[] = ['rfp.step1', 'rfp.step2', 'rfp.step3', 'rfp.step4']

  const optionCls = (active: boolean) =>
    `flex w-full cursor-pointer items-center gap-3 rounded-2xl border p-4 text-start transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d4af37] ${
      active
        ? 'border-[#d4af37] bg-[#d4af37]/10 shadow-[0_0_30px_-10px_rgba(212,175,55,0.6)]'
        : 'border-white/10 bg-white/[0.03] hover:border-white/25'
    }`

  return (
    <section id="rfp" className="relative scroll-mt-16 py-16 sm:py-24 lg:py-32">
      <div className="pointer-events-none absolute end-0 top-24 h-80 w-80 rounded-full bg-[#00e6a1]/8 blur-[110px]" />
      <div className="mx-auto max-w-4xl px-4 sm:px-5 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="mb-12 text-center"
        >
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#d4af37]/30 bg-[#d4af37]/10 px-4 py-1.5 text-[11px] font-bold tracking-[0.24em] text-[#d4af37]">
            <Sparkles size={12} />
            {t('rfp.kicker')}
          </span>
          <h2 className="font-display text-3xl font-extrabold text-white sm:text-5xl">{t('rfp.title')}</h2>
          <p className="mx-auto mt-4 max-w-xl text-white/60">{t('rfp.sub')}</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="glass overflow-hidden rounded-3xl"
        >
          {!done ? (
            <div className="p-5 sm:p-8 lg:p-10">
              {/* Progress */}
              <div className="mb-8 flex items-center gap-1.5 sm:gap-2">
                {stepTitles.map((s, i) => (
                  <div key={s} className="flex min-w-0 flex-1 flex-col gap-2">
                    <div
                      className={`h-1 rounded-full transition-all duration-500 ${
                        i <= step ? 'bg-gradient-to-r from-[#d4af37] to-[#00e6a1]' : 'bg-white/10'
                      }`}
                    />
                    <span
                      className={`truncate text-[8px] font-bold uppercase tracking-wide transition-colors sm:text-[10px] sm:tracking-wider ${
                        i <= step ? 'text-[#d4af37]' : 'text-white/35'
                      }`}
                    >
                      {t(s)}
                    </span>
                  </div>
                ))}
              </div>

              <AnimatePresence mode="wait" custom={dir}>
                <motion.div
                  key={step}
                  custom={dir}
                  initial={{ opacity: 0, x: 40 * dir }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -40 * dir }}
                  transition={{ duration: 0.35 }}
                >
                  {step === 0 && (
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {EVENT_TYPES.map((e) => (
                        <button
                          key={e.key}
                          type="button"
                          onClick={() => setEventType(e.key)}
                          aria-pressed={eventType === e.key}
                          className={optionCls(eventType === e.key)}
                        >
                          <e.icon size={22} className={eventType === e.key ? 'text-[#d4af37]' : 'text-white/50'} />
                          <span className="font-semibold text-white">{t(e.label)}</span>
                          {eventType === e.key && <Check size={16} className="ms-auto text-[#00e6a1]" />}
                        </button>
                      ))}
                    </div>
                  )}

                  {step === 1 && (
                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                      {LOCATIONS.map((l) => (
                        <button
                          key={l.key}
                          type="button"
                          onClick={() => setLocation(l.key)}
                          aria-pressed={location === l.key}
                          className={optionCls(location === l.key)}
                        >
                          <MapPin size={18} className={location === l.key ? 'text-[#d4af37]' : 'text-white/50'} />
                          <span className="font-semibold text-white">{t(l.label)}</span>
                          {location === l.key && <Check size={16} className="ms-auto text-[#00e6a1]" />}
                        </button>
                      ))}
                    </div>
                  )}

                  {step === 2 && (
                    <div>
                      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                        {SERVICES.map((s) => {
                          const active = services.includes(s.key)
                          return (
                            <button
                              key={s.key}
                              type="button"
                              onClick={() =>
                                setServices((prev) => (active ? prev.filter((k) => k !== s.key) : [...prev, s.key]))
                              }
                              aria-pressed={active}
                              className={optionCls(active)}
                            >
                              <span className="text-sm font-semibold text-white">{t(s.label)}</span>
                              {active && <Check size={15} className="ms-auto text-[#00e6a1]" />}
                            </button>
                          )
                        })}
                      </div>
                      <div className="mt-6 rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                        <div className="mb-3 flex items-center justify-between">
                          <span className="text-sm font-semibold text-white">{t('rfp.guests')}</span>
                          <span className="rounded-full bg-[#00e6a1]/15 px-3 py-1 text-sm font-bold text-[#00e6a1]">
                            {guests.toLocaleString()}
                          </span>
                        </div>
                        <input
                          type="range"
                          min={50}
                          max={10000}
                          step={50}
                          value={guests}
                          aria-label={t('rfp.guests')}
                          aria-valuetext={guests.toLocaleString()}
                          onChange={(e) => setGuests(+e.target.value)}
                          className="w-full accent-[#d4af37]"
                        />
                        <div className="mt-1 flex justify-between text-[10px] text-white/40">
                          <span>50</span>
                          <span>10,000</span>
                        </div>
                      </div>
                    </div>
                  )}

                  {step === 3 && (
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      {(
                        [
                          { k: 'name', label: 'rfp.name', type: 'text' },
                          { k: 'company', label: 'rfp.company', type: 'text' },
                          { k: 'email', label: 'rfp.email', type: 'email' },
                          { k: 'phone', label: 'rfp.phone', type: 'tel' },
                        ] as const
                      ).map((f) => (
                        <div key={f.k}>
                          <label htmlFor={`rfp-${f.k}`} className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-white/50">
                            {t(f.label)}
                          </label>
                          <input
                            id={`rfp-${f.k}`}
                            name={f.k}
                            type={f.type}
                            required={f.k !== 'phone'}
                            autoComplete={f.k === 'name' ? 'name' : f.k === 'company' ? 'organization' : f.k}
                            value={form[f.k]}
                            onChange={(e) => setForm({ ...form, [f.k]: e.target.value })}
                            className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white outline-none transition-colors placeholder:text-white/25 focus:border-[#d4af37]"
                            dir={f.k === 'email' || f.k === 'phone' ? 'ltr' : undefined}
                          />
                        </div>
                      ))}
                      {estimate && (
                        <div className="glass-gold flex items-center justify-between rounded-2xl p-4 sm:col-span-2">
                          <span className="text-xs font-bold uppercase tracking-wider text-white/60">{t('rfp.est')}</span>
                          <span className="font-display text-lg font-extrabold text-gold-gradient">
                            {fmtSAR(estimate.low)} — {fmtSAR(estimate.high)}
                          </span>
                        </div>
                      )}
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>

              {/* Nav buttons */}
              <div className="mt-8 flex items-center justify-between">
                <button
                  onClick={() => go(-1)}
                  disabled={step === 0}
                  className="flex items-center gap-2 rounded-full px-5 py-3 text-sm font-bold text-white/60 transition-colors hover:text-white disabled:opacity-0"
                >
                  <ArrowLeft size={16} className="rtl:rotate-180" />
                  {t('rfp.back')}
                </button>
                {step < 3 ? (
                  <button
                    onClick={() => canNext && go(1)}
                    disabled={!canNext}
                    className="flex items-center gap-2 rounded-full bg-[#d4af37] px-6 py-3 text-sm font-bold text-black transition-all enabled:hover:bg-[#f5e6b8] disabled:cursor-not-allowed disabled:opacity-30"
                  >
                    {t('rfp.next')}
                    <ArrowRight size={16} className="rtl:rotate-180" />
                  </button>
                ) : (
                  <button
                    onClick={() => canNext && setDone(true)}
                    disabled={!canNext}
                    className="flex items-center gap-2 rounded-full bg-[#00e6a1] px-6 py-3 text-sm font-bold text-black transition-all enabled:hover:shadow-[0_0_30px_-6px_rgba(0,230,161,0.8)] disabled:cursor-not-allowed disabled:opacity-30"
                  >
                    <CalendarRange size={16} />
                    {t('rfp.generate')}
                  </button>
                )}
              </div>
            </div>
          ) : (
            /* Success state */
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              className="p-8 text-center sm:p-14"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', delay: 0.15 }}
                className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-[#00e6a1]/15 ring-1 ring-[#00e6a1]/40"
              >
                <Check size={36} className="text-[#00e6a1]" />
              </motion.div>
              <span className="mb-3 inline-block rounded-full bg-[#d4af37]/15 px-4 py-1.5 text-[10px] font-bold tracking-[0.22em] text-[#d4af37]">
                {t('rfp.priority')}
              </span>
              <h3 className="font-display text-2xl font-extrabold text-white sm:text-3xl">{t('rfp.ready.title')}</h3>
              <p className="mx-auto mt-3 max-w-md text-sm text-white/60">{t('rfp.ready.desc')}</p>

              <div className="mx-auto mt-8 grid max-w-lg grid-cols-2 gap-3 text-start">
                {[
                  { l: t('rfp.summary.event'), v: eventType ? t(EVENT_TYPES.find((e) => e.key === eventType)!.label) : '—' },
                  { l: t('rfp.summary.location'), v: location ? t(LOCATIONS.find((l) => l.key === location)!.label) : '—' },
                  { l: t('rfp.summary.guests'), v: guests.toLocaleString() },
                  { l: t('rfp.est'), v: estimate ? `${fmtSAR(estimate.low)} – ${fmtSAR(estimate.high)}` : '—' },
                ].map((r) => (
                  <div key={r.l} className="rounded-xl border border-white/10 bg-white/[0.03] p-3.5">
                    <div className="text-[10px] font-bold uppercase tracking-wider text-white/40">{r.l}</div>
                    <div className="mt-1 text-sm font-bold text-white">{r.v}</div>
                  </div>
                ))}
                <div className="col-span-2 rounded-xl border border-white/10 bg-white/[0.03] p-3.5">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-white/40">
                    {t('rfp.summary.services')}
                  </div>
                  <div className="mt-1 flex flex-wrap gap-1.5">
                    {services.map((s) => (
                      <span key={s} className="rounded-full bg-[#00e6a1]/12 px-2.5 py-1 text-xs font-semibold text-[#00e6a1]">
                        {t(SERVICES.find((x) => x.key === s)!.label)}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <button
                  onClick={generatePdf}
                  className="flex items-center gap-2 rounded-full bg-[#d4af37] px-7 py-3.5 text-sm font-bold text-black transition-all hover:bg-[#f5e6b8] hover:shadow-[0_0_36px_-8px_rgba(212,175,55,0.8)]"
                >
                  <Download size={16} />
                  {t('rfp.download')}
                </button>
                <button
                  onClick={() => {
                    setDone(false); setStep(0); setEventType(null); setLocation(null)
                    setServices([]); setGuests(500); setForm({ name: '', company: '', email: '', phone: '' })
                  }}
                  className="glass flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-bold text-white transition-colors hover:bg-white/10"
                >
                  <RotateCcw size={16} />
                  {t('rfp.restart')}
                </button>
              </div>
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  )
}
