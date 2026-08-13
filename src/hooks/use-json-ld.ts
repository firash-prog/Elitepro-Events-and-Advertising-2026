import { useEffect } from 'react'

/** Injects JSON-LD <script> block(s) into <head> for the lifetime of the
 * mounted component. Used where title/description/canonical are already
 * correct and static (e.g. the homepage) and only structured data needs to
 * be added or swapped per-route. */
export function useJsonLd(jsonLd: object | object[]) {
  useEffect(() => {
    const blocks = Array.isArray(jsonLd) ? jsonLd : [jsonLd]
    // Defense in depth: remove any stray JSON-LD from a previous mount/shell
    // before adding this page's own, so duplicates can never stack up.
    document.head.querySelectorAll('script[data-page-jsonld]').forEach((s) => s.remove())
    const injected: HTMLScriptElement[] = []
    for (const block of blocks) {
      const script = document.createElement('script')
      script.type = 'application/ld+json'
      script.setAttribute('data-page-jsonld', 'true')
      script.text = JSON.stringify(block)
      document.head.appendChild(script)
      injected.push(script)
    }
    return () => injected.forEach((s) => s.remove())
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [JSON.stringify(jsonLd)])
}
