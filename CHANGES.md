# SEO / AEO / GEO Changes — ElitePro Website Repo

## 1. Fixed the JS-shell problem (the big one)
Added `scripts/prerender.mjs` and wired it into `pnpm run build`. After Vite builds the SPA, this script:
- Spins up a local static server for `dist/`
- Loads the page in headless Chrome, waits for the preloader + animations to finish
- Captures the fully-rendered HTML and writes it back into `dist/index.html`

**Result:** the HTML that ships to Vercel now contains your real headings, copy, and FAQ text — not an empty `<div id="root">`. AI crawlers (GPTBot, ClaudeBot, PerplexityBot) that don't execute JavaScript will now see the actual page. Nothing about how the site behaves for real visitors changes — React still takes over and runs normally once the JS bundle loads.

No new deploy step needed — it runs automatically as part of `pnpm run build`, which is what `vercel.json` already calls.

## 2. Added `public/robots.txt`
Explicitly allows all crawlers including GPTBot, ClaudeBot, PerplexityBot, and Google-Extended, and points to the sitemap.

## 3. Added `public/sitemap.xml`
Lists the homepage. Expand this if/when you add distinct routed pages (e.g. individual service pages).

## 4. Fixed canonical domain mismatch
Your JSON-LD and `og:url` referenced `www.eliteproeventsksa.com`, but that subdomain 307-redirects to the apex domain — so signals disagreed. Everything now consistently points to `https://eliteproeventsksa.com/`, and I added the missing `<link rel="canonical">` tag.

## 5. Added FAQPage schema
Pulled directly from your existing (already well-written, answer-engine-oriented) FAQ copy in `src/i18n.tsx` — no invented content. This is the single highest-value schema type for AI citation.

## 6. Enriched Organization/LocalBusiness schema
Added `image`, `priceRange`, and expanded `sameAs` to include your Facebook and Vimeo profiles.
**Action needed on your end:** your Facebook page currently lists `eliteproeventsksa.odoo.com` as its website instead of your real domain, and shows 0 reviews — worth fixing directly in Facebook's page settings, since that's outside what the codebase can control.

## 7. Rewrote the meta description
Old version was a keyword list. New version leads with citable facts (500+ events, 15+ years, real city names) — the kind of sentence an AI answer engine will actually quote.

## 8. Removed a production data leak
`vite.config.ts` was running the `kimi-plugin-inspect-react` dev-tool plugin in production builds too, which injected a `code-path="src/sections/Hero.tsx:151:9"`-style attribute onto every single element — bloating the HTML and exposing your internal file structure to anyone viewing source. It's now gated to `mode === 'development'` only.

## 9. Made Arabic content real and crawlable
Previously the `ar` language was an in-memory-only toggle — no distinct URL, so search engines and AI crawlers never saw it. Now:
- `/ar` is a real, distinct, crawlable document with its own static `dist/ar/index.html` (prerendered the same way as the homepage — real Arabic text, `dir="rtl"`, correct self-referencing `<link rel="canonical">` pointing at `/ar`).
- `index.html` now declares `hreflang` alternates (`en`, `ar`, `x-default`) so Google/AI engines know the two pages are language variants of each other, not duplicate content.
- `sitemap.xml` lists both URLs with matching hreflang annotations.
- `vercel.json` adds a rewrite so a direct visit to `/ar` (not just in-app navigation) correctly serves the Arabic page instead of 404ing.
- The in-app EN/AR toggle now also updates the URL (via `history.replaceState`), so the language you're viewing always matches what's in the address bar — bookmarkable and shareable.
- `vite.config.ts` base path changed from relative (`./`) to absolute (`/`) — required for `/ar/index.html`'s asset references to resolve correctly; relative paths would have looked for assets under `/ar/assets/` instead of `/assets/`.

## 10. Prerender-server bug fix
While testing `/ar`, the local prerender server treated the `dist/ar` *directory* as if it were a file and threw an error instead of falling back to the SPA shell. Fixed — now correctly checks `isFile()`, not just existence.

## 11. Built 7 new pages (3 services + 4 locations)
Real, routed, indexable pages using `react-router` (a dependency that was already installed but unused):
- `/services/exhibition-stands`, `/services/event-management`, `/services/catering-hospitality`
- `/locations/dammam`, `/locations/riyadh`, `/locations/jeddah`, `/locations/dubai`

Each page has its own `<title>`, meta description, canonical URL, and JSON-LD (`Service` schema for service pages, `LocalBusiness` schema for location pages, plus a page-specific `FAQPage` block). All copy is paraphrased from content **already on the site** (Services.tsx, CapabilitiesPillars.tsx, the i18n dictionary) — real stats like "850+ Events Delivered," "12,000+ m² Structures Built," "250K+ Guests Served" — nothing invented. Location pages cross-link to all 3 service pages.

All 9 routes (`/`, `/ar`, 3 services, 4 locations) now get their own prerendered static snapshot via the same pipeline as before, so AI/search crawlers see real content on every page, not just the homepage. `vercel.json` and `sitemap.xml` were updated to include and correctly serve all of them.

**Caught and fixed along the way:** the homepage's sitewide FAQ schema was initially leaking onto every new subpage too (since they all share one `index.html` build shell) — every service/location page was shipping 2 FAQPage blocks, its own plus the homepage's generic one. Moved that schema out of the static HTML and into a homepage-only injection (`src/hooks/use-json-ld.ts` + `src/data/homeFaq.ts`), verified every page now has exactly one FAQPage block.

**Corrected a mistake from an earlier pass:** the meta description I'd written previously claimed "500+ events across 15+ years" — that stat doesn't actually exist anywhere in your codebase, I'd extrapolated it. Replaced with a description built only from verified content.

### New pages are English-only for now
The `ar` language toggle works safely from these pages (it navigates you to the Arabic *homepage* rather than showing a broken half-translated subpage), but the service/location pages themselves don't have Arabic copy yet. Translating them is a contained follow-up — the content data lives in `src/data/servicePages.ts` and `src/data/locationPages.ts`, structured so adding an `ar` variant per field is straightforward.

### If you add more pages later
Update these 4 places: `src/data/servicePages.ts` or `locationPages.ts` (content), `scripts/prerender.mjs` (add the new slug to the `serviceSlugs`/`locationSlugs` arrays so it gets snapshotted), `public/sitemap.xml` (add the URL), and `vercel.json` already has a generic `:slug` rewrite so new slugs under `/services/` or `/locations/` don't need new rewrite rules.


---

## Not changed (flagged for your decision, not code fixes)

- **Large JS bundle** (`index-*.js` ~492 KB gzip ~155 KB) — this is React + Framer Motion + Lenis + the rest of the UI layer; `jspdf` and `html2canvas` are already lazy-loaded as separate chunks so they don't add to this. Doesn't affect AI crawlers now that prerendering is in place, but still affects real-user load time on slow connections. Worth a closer look if Core Web Vitals become a priority.
- **`src/components/ThreeViewer.tsx` appears unused** — not imported anywhere in the app. Harmless (tree-shaken out of the build either way) but worth confirming it's not meant to be wired up somewhere, or removing it to reduce repo clutter.

## How to deploy
1. `pnpm install`
2. `pnpm run build` — this now runs `tsc -b && vite build && npx puppeteer browsers install chrome && node scripts/prerender.mjs`. The explicit `npx puppeteer browsers install chrome` step downloads headless Chrome itself rather than relying on a postinstall hook (pnpm blocks those by default for security, including on Vercel), so this works the same way locally and in CI/Vercel without extra config.
3. Deploy `dist/` as usual — no changes to `vercel.json` were needed since it already runs `pnpm run build`.

If your first Vercel deploy after this change shows a build error from Puppeteer/Chrome (some serverless build images restrict binary downloads), let me know and I'll swap in `@sparticuz/chromium`, which is purpose-built for that kind of restricted environment.

## 12. Built the remaining 14 service pages + a /services index (17 total now)
Using the service descriptions doc you provided, plus your uploaded event photography and video, every service is now a real page:

**New pages:** `/services/brand-activation`, `/conference-forum-management`, `/tents-modular-structures`, `/power-cooling-climate-control`, `/av-led-screen-rental`, `/crowd-control-security`, `/event-logistics-installation`, `/photography-videography`, `/custom-trophies-awards`, `/event-collateral-print`, `/branding-vinyl-graphics`, `/event-technology-digital`, `/vip-protocol-management`, `/permitting-hse-venue-sourcing`.

**New index page:** `/services` — lists all 17 services with `ItemList` schema, since a flat nav dropdown can't reasonably hold 17 links.

**Copy:** rewritten from your source doc rather than pasted verbatim — each page leads with an answer-first paragraph (what the service is, in one sentence), has 2 grounded sections with bullets, and 3 FAQ entries targeting real long-tail search queries. Titles/descriptions are unique per page (no templated duplication, which Google and AI engines both penalize).

**Real media, not stock:** your uploaded photos and videos were reviewed and assigned to the pages they actually depict:
- AV & LED Screen Rental → the Aramco triple-LED-wall banquet photo
- Brand Activation → the lantern-tunnel thematic entrance video (compressed from source)
- Conference & Forum Management → the audience-applause video
- Tents & Modular Structures → the night marquee/buffet video
- Custom Trophies & Awards → the crystal award lineup + illuminated acrylic signage photos
- Event Technology & Digital Solutions → the interactive kiosk hallway photo
- Branding & Large-Format Graphics → the Lamastand design proposal render
- Existing Exhibition Stands / Event Management / Catering pages each got one additional gallery photo (Aramco booth, Ezz El Watan stage, gala table setting)

All video was re-encoded (muted, ~720p, faststart) since the original files ranged up to 290MB — unusable for a website. Final sizes: 1.5MB–19MB per clip.

**One file excluded on purpose:** `Gemini_Generated_Image_54gnrr...png` (the "Bushara Al Otaibi — You Will Be Missed / JOUDCON Dammam 2026" farewell plaque mockup) was **not** used anywhere on the ElitePro site. It names a specific individual and belongs to JoudCon — a separate project of yours — not ElitePro's public service pages. Publishing it here would be both irrelevant and a privacy issue for that named person. Let me know if you want it used somewhere in the JoudCon project instead.

**One thing worth flagging:** the crystal-trophy photo (now on the Custom Trophies & Awards page) shows real Aramco employees' names engraved on the awards. This is standard portfolio practice for an events company, but if you'd rather not have named individuals visible on a public marketing page, let me know and I'll swap in a cropped/blurred version or a different piece.

**Pipeline:** `scripts/prerender.mjs`, `public/sitemap.xml`, and `vercel.json` were all updated to snapshot, list, and correctly serve all 24 total routes (was 9). Full clean build tested end-to-end (`rm -rf node_modules dist && pnpm install && pnpm run build`) — reproducible, zero FAQ-schema duplication, zero `code-path` leaks, all media resolving correctly, verified page by page.

## 13. Full Arabic language support across every page (46 pages total, up from 24)
Previously, only the homepage had a real Arabic version — the language toggle on service/location pages just redirected to the Arabic homepage. That's fixed: **every route now has a genuine, fully-translated Arabic counterpart.**

**Routing:** every page now exists at two URLs — `/services/exhibition-stands` and `/ar/services/exhibition-stands`, `/locations/dubai` and `/ar/locations/dubai`, and so on. Added `src/lib/lang-path.ts` — small shared helpers (`isArabicPath`, `toArabicPath`, `toEnglishPath`) so the language toggle and route detection work generically across the whole site instead of homepage-only special-casing.

**Content:** restructured `servicePages.ts` and `locationPages.ts` so every field (title, meta description, intro, section headings/body/bullets, FAQs, stat labels) has both an `en` and `ar` version. All 17 services and 4 locations were fully translated — not machine-boilerplate, written to match the tone already established in your existing `src/i18n.tsx` dictionary. Numbers with units were localized too (e.g. "72h" → "72 ساعة"), not just labels.

**hreflang:** `usePageMeta` now manages `hreflang` alternate tags dynamically per page (en/ar/x-default), so every English page correctly points to its Arabic twin and vice versa — verified on every one of the 46 pages.

**`sitemap.xml`** was regenerated from scratch with proper hreflang-paired entries for all 46 URLs. **`vercel.json`** got matching rewrites for `/ar/services`, `/ar/services/:slug`, and `/ar/locations/:slug`.

**A real bug found and fixed during this work:** the prerender script writes each page's snapshot back into `dist/` as it captures it — but it was also *serving* pages to the browser straight from that same `dist/` folder. That meant any route processed after the homepage could fall back to an already-mutated `dist/index.html` (with the homepage's JSON-LD baked in) instead of the clean pre-render shell, and my JSON-LD injection had no dedup logic — so duplicate schema silently stacked up on affected pages. Fixed by having the script copy the fresh build to a throwaway temp directory and serve *that* instead, so what gets served during capture is never the same file being written to. Added a defensive dedup as well (clear any existing `[data-page-jsonld]` tags before injecting new ones) so this class of bug can't recur even if the shell is contaminated some other way in the future. Verified by grep-checking FAQPage schema count on all 46 output files individually — every one is now exactly 1 (or 0 on pages that don't have FAQs, like the location and services-index pages).

Full pipeline re-verified end-to-end: clean `rm -rf node_modules dist && pnpm install && pnpm run build` reproduces all 46 pages correctly, zero duplicate schema, zero code-path leaks, real Arabic `dir="rtl"` content confirmed on every Arabic page, hreflang pairs verified bidirectional.
