import { useEffect } from 'react'

/**
 * Lightweight per-page <head> manager — sets document.title, meta description,
 * canonical link, and one or more JSON-LD blocks for a route. No dependency
 * needed (react-helmet etc.) since this is a small, single-purpose app.
 *
 * Runs client-side, but the prerender script (scripts/prerender.mjs) waits
 * for the page to fully settle before capturing HTML, so these tags DO end up
 * in the static snapshot crawlers see — not just in the live DOM after JS.
 */
export function usePageMeta(opts: {
  title: string
  description: string
  canonical: string
  /** The other-language URL for this same page, if one exists (hreflang). */
  alternateUrl?: string
  jsonLd?: object | object[]
}) {
  useEffect(() => {
    const prevTitle = document.title
    document.title = opts.title

    const setMeta = (selector: string, attr: string, value: string, content: string) => {
      let el = document.head.querySelector<HTMLMetaElement>(selector)
      const prevContent = el?.getAttribute('content') ?? null
      if (!el) {
        el = document.createElement('meta')
        el.setAttribute(attr, value)
        document.head.appendChild(el)
      }
      el.setAttribute('content', content)
      return { el, prevContent }
    }

    const { el: descEl, prevContent: prevDesc } = setMeta('meta[name="description"]', 'name', 'description', opts.description)
    const { el: ogTitleEl, prevContent: prevOgTitle } = setMeta('meta[property="og:title"]', 'property', 'og:title', opts.title)
    const { el: ogDescEl, prevContent: prevOgDesc } = setMeta('meta[property="og:description"]', 'property', 'og:description', opts.description)
    const { el: ogUrlEl, prevContent: prevOgUrl } = setMeta('meta[property="og:url"]', 'property', 'og:url', opts.canonical)

    let canonicalEl = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    const prevCanonical = canonicalEl?.getAttribute('href') ?? null
    if (!canonicalEl) {
      canonicalEl = document.createElement('link')
      canonicalEl.setAttribute('rel', 'canonical')
      document.head.appendChild(canonicalEl)
    }
    canonicalEl.setAttribute('href', opts.canonical)

    // hreflang alternates: existing homepage tags (en/ar/x-default) are
    // static in index.html and get overwritten here per-page; other routes
    // get theirs created fresh since index.html only has the homepage's.
    const injectedAlternates: HTMLLinkElement[] = []
    const prevAlternates: { el: HTMLLinkElement; href: string }[] = []
    if (opts.alternateUrl) {
      const thisLang = opts.canonical.includes('/ar') ? 'ar' : 'en'
      const otherLang = thisLang === 'ar' ? 'en' : 'ar'
      const pairs: [string, string][] = [
        [thisLang, opts.canonical],
        [otherLang, opts.alternateUrl],
        ['x-default', thisLang === 'en' ? opts.canonical : opts.alternateUrl],
      ]
      for (const [hreflang, href] of pairs) {
        let el = document.head.querySelector<HTMLLinkElement>(`link[rel="alternate"][hreflang="${hreflang}"]`)
        if (el) {
          prevAlternates.push({ el, href: el.getAttribute('href') ?? '' })
        } else {
          el = document.createElement('link')
          el.setAttribute('rel', 'alternate')
          el.setAttribute('hreflang', hreflang)
          document.head.appendChild(el)
          injectedAlternates.push(el)
        }
        el.setAttribute('href', href)
      }
    }

    const jsonLdBlocks = opts.jsonLd ? (Array.isArray(opts.jsonLd) ? opts.jsonLd : [opts.jsonLd]) : []
    // Defense in depth: remove any stray JSON-LD from a previous mount/shell
    // before adding this page's own, so duplicates can never stack up.
    document.head.querySelectorAll('script[data-page-jsonld]').forEach((s) => s.remove())
    const injected: HTMLScriptElement[] = []
    for (const block of jsonLdBlocks) {
      const script = document.createElement('script')
      script.type = 'application/ld+json'
      script.setAttribute('data-page-jsonld', 'true')
      script.text = JSON.stringify(block)
      document.head.appendChild(script)
      injected.push(script)
    }

    return () => {
      document.title = prevTitle
      if (prevDesc !== null) descEl.setAttribute('content', prevDesc)
      if (prevOgTitle !== null) ogTitleEl.setAttribute('content', prevOgTitle)
      if (prevOgDesc !== null) ogDescEl.setAttribute('content', prevOgDesc)
      if (prevOgUrl !== null) ogUrlEl.setAttribute('content', prevOgUrl)
      if (prevCanonical) canonicalEl!.setAttribute('href', prevCanonical)
      prevAlternates.forEach(({ el, href }) => el.setAttribute('href', href))
      injectedAlternates.forEach((el) => el.remove())
      injected.forEach((s) => s.remove())
    }
  }, [opts.title, opts.description, opts.canonical, opts.alternateUrl, JSON.stringify(opts.jsonLd)])
}
