import { useEffect } from 'react'
import Lenis from 'lenis'
import Cursor from '@/components/Cursor'
import Navbar from '@/components/Navbar'
import ScrollProgress from '@/components/ScrollProgress'
import WhatsAppFab from '@/components/WhatsAppFab'
import Hero, { HeroMetrics } from '@/sections/Hero'
import TrustBanner from '@/sections/TrustBanner'
import About from '@/sections/About'
import CapabilitiesPillars from '@/sections/CapabilitiesPillars'
import Services from '@/sections/Services'
import SelectedWorks from '@/sections/SelectedWorks'
import Faq from '@/sections/Faq'
import Locations from '@/sections/Locations'
import RfpWizard from '@/sections/RfpWizard'
import Footer from '@/sections/Footer'
import { useJsonLd } from '@/hooks/use-json-ld'
import { homeFaqs } from '@/data/homeFaq'

export default function HomePage() {
  useJsonLd({
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: homeFaqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  })
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const lenis = new Lenis({ duration: 1.15, smoothWheel: true })

    // Hold smooth scrolling while the Eli film covers the page. Otherwise the
    // wheel moves the page behind it and visitors arrive halfway down.
    const film = document.getElementById('eli-preloader')
    const release = () => lenis.start()
    if (film && film.style.display !== 'none') {
      lenis.stop()
      window.addEventListener('eli-preloader:done', release, { once: true })
    }
    let raf = 0
    const loop = (time: number) => {
      lenis.raf(time)
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)

    // Anchor navigation through Lenis
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest('a[href^="#"]') as HTMLAnchorElement | null
      if (!a) return
      const el = document.querySelector(a.getAttribute('href')!)
      if (el) {
        e.preventDefault()
        lenis.scrollTo(el as HTMLElement, { offset: -70 })
      }
    }
    document.addEventListener('click', onClick)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('eli-preloader:done', release)
      lenis.destroy()
      document.removeEventListener('click', onClick)
    }
  }, [])

  return (
    <div className="min-h-screen text-white">
      <a href="#main-content" className="skip-link">Skip to content</a>
      <Cursor />
      <ScrollProgress />
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <HeroMetrics />
        <TrustBanner />
        <About />
        <CapabilitiesPillars />
        <Services />
        <SelectedWorks />
        <Faq />
        <Locations />
        <RfpWizard />
      </main>
      <Footer />
      <WhatsAppFab />
    </div>
  )
}
