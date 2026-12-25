// scripts/prerender.mjs
//
// This site is a client-rendered React SPA (Vite). Search-engine crawlers that
// execute JavaScript (Googlebot) are fine, but AI answer-engine crawlers
// (GPTBot, ClaudeBot, PerplexityBot) and most social-share scrapers do NOT
// run JavaScript. Without this step, dist/index.html ships as an empty
// `<div id="root"></div>` and those crawlers see nothing but <head> meta tags.
//
// This script runs AFTER `vite build`. It:
//   1. Serves the built dist/ folder locally
//   2. Loads the page in headless Chrome and waits for the real UI to render
//      (the Eli preloader skips itself for automated browsers)
//   3. Captures the fully-rendered HTML
//   4. Writes it back into dist/index.html
//
// The result: crawlers (and users with JS disabled) get real, readable
// content immediately. Once React's JS bundle loads client-side, it takes
// over the DOM as normal — this does not break interactivity.
//
// Run automatically via `pnpm run build` (see package.json).

import { createServer } from 'node:http'
import { readFile, writeFile, mkdir, stat, cp, rm } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import os from 'node:os'
import puppeteer from 'puppeteer'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const distDir = path.resolve(__dirname, '../dist')
const PORT = 4173

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.mp4': 'video/mp4',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
}

function startServer(sourceDir) {
  return new Promise((resolve) => {
    const server = createServer(async (req, res) => {
      try {
        let urlPath = decodeURIComponent(req.url.split('?')[0])
        if (urlPath === '/') urlPath = '/index.html'
        let filePath = path.join(sourceDir, urlPath)
        // Fall back to the SPA shell for anything that isn't an actual file
        // on disk (including directories, e.g. requesting "/ar" before
        // dist/ar/index.html exists yet on the very first pass).
        const isRealFile = existsSync(filePath) && (await stat(filePath)).isFile()
        if (!isRealFile) filePath = path.join(sourceDir, 'index.html')
        const ext = path.extname(filePath)
        const body = await readFile(filePath)
        res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' })
        res.end(body)
      } catch (err) {
        res.writeHead(500)
        res.end(String(err))
      }
    })
    server.listen(PORT, () => resolve(server))
  })
}

async function snapshotRoute(browser, routePath, outFile) {
  const page = await browser.newPage()
  try {
    await page.setViewport({ width: 1440, height: 1600 })
    await page.goto(`http://localhost:${PORT}${routePath}`, { waitUntil: 'networkidle0', timeout: 60000 })

    // Wait for the real hero heading to be present.
    await page.waitForSelector('#main-content h1', { timeout: 15000 }).catch(() => {})
    // Give framer-motion / lenis a moment to settle.
    await new Promise((r) => setTimeout(r, 3200))

    let html = await page.evaluate(() => '<!doctype html>\n' + document.documentElement.outerHTML)

    // The Eli film plays on the homepages only: visitors who land on a service
    // or location page go straight to the content.
    if (routePath !== '/' && routePath !== '/ar') {
      html = html.replace(/\s*<!-- Eli film\.[^>]*-->\s*<script src="\/eli-preloader\/preloader\.js"><\/script>/, '')
    }

    // The <head> canonical/og:url tags are static in source index.html and
    // always say "/". For the /ar snapshot, point them at /ar instead so
    // each document correctly declares itself (not the other language) as
    // canonical.
    if (routePath !== '/') {
      const absoluteRoute = `https://eliteproeventsksa.com${routePath}`
      html = html
        .replace(
          /<link rel="canonical" href="[^"]*">/,
          `<link rel="canonical" href="${absoluteRoute}">`
        )
        .replace(
          /<meta property="og:url" content="[^"]*">/,
          `<meta property="og:url" content="${absoluteRoute}">`
        )
    }

    await writeFile(outFile, html, 'utf-8')
    console.log(`[prerender] wrote ${routePath} -> ${outFile} (${(html.length / 1024).toFixed(1)} KB)`)
  } finally {
    await page.close()
  }
}

async function main() {
  if (!existsSync(distDir)) {
    console.error('[prerender] dist/ not found — run `vite build` first.')
    process.exit(1)
  }

  // Serve from a pristine, untouched copy of the fresh vite build — never
  // from `dist/` itself. This is the fix for a real bug that shipped
  // earlier: since this script also WRITES each page's snapshot back into
  // `dist/` as it goes, serving straight from `dist/` meant every route
  // captured after the first one could fall back to an already-mutated
  // shell (with the previous route's JSON-LD baked into <head>) instead of
  // the original empty SPA shell — causing duplicate/stale schema to stack
  // up on later pages. Serving a frozen copy makes every capture start
  // from the same clean shell, independent of write order.
  const sourceDir = path.join(os.tmpdir(), `elitepro-prerender-src-${Date.now()}`)
  await cp(distDir, sourceDir, { recursive: true })

  const server = await startServer(sourceDir)
  console.log(`[prerender] serving pristine build copy at http://localhost:${PORT} (source: ${sourceDir})`)

  // Vercel's build image lacks the system libraries that regular Chrome needs
  // (libnspr4.so etc.), so there we use @sparticuz/chromium, which bundles
  // them. Everywhere else, Puppeteer's own Chrome (or PRERENDER_CHROME_PATH).
  let launchOptions = {
    headless: true,
    executablePath: process.env.PRERENDER_CHROME_PATH || undefined,
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
  }
  if (process.env.VERCEL && !process.env.PRERENDER_CHROME_PATH) {
    const { default: chromium } = await import('@sparticuz/chromium')
    launchOptions = {
      headless: 'shell',
      executablePath: await chromium.executablePath(),
      args: chromium.args,
    }
  }
  const browser = await puppeteer.launch(launchOptions)

  // Every real route on the site. Service/location slugs are duplicated here
  // rather than imported from src/data/*.ts to keep this script dependency-free
  // (no ts-node/tsx needed) — if you add a new service or location page, add
  // its slug here too, or this script will silently skip it.
  const serviceSlugs = [
    'exhibition-stands', 'event-management', 'catering-hospitality',
    'brand-activation', 'conference-forum-management', 'tents-modular-structures',
    'power-cooling-climate-control', 'av-led-screen-rental', 'crowd-control-security',
    'event-logistics-installation', 'photography-videography', 'custom-trophies-awards',
    'event-collateral-print', 'branding-vinyl-graphics', 'event-technology-digital',
    'vip-protocol-management', 'permitting-hse-venue-sourcing',
  ]
  const locationSlugs = ['dammam', 'riyadh', 'jeddah', 'dubai']

  const routes = [
    { route: '/', out: path.join(distDir, 'index.html') },
    { route: '/ar', out: path.join(distDir, 'ar', 'index.html') },
    { route: '/services', out: path.join(distDir, 'services', 'index.html') },
    { route: '/ar/services', out: path.join(distDir, 'ar', 'services', 'index.html') },
    ...serviceSlugs.flatMap((slug) => [
      { route: `/services/${slug}`, out: path.join(distDir, 'services', slug, 'index.html') },
      { route: `/ar/services/${slug}`, out: path.join(distDir, 'ar', 'services', slug, 'index.html') },
    ]),
    ...locationSlugs.flatMap((slug) => [
      { route: `/locations/${slug}`, out: path.join(distDir, 'locations', slug, 'index.html') },
      { route: `/ar/locations/${slug}`, out: path.join(distDir, 'ar', 'locations', slug, 'index.html') },
    ]),
  ]

  try {
    for (const { route, out } of routes) {
      await mkdir(path.dirname(out), { recursive: true })
      await snapshotRoute(browser, route, out)
    }
  } finally {
    await browser.close()
    server.close()
    await rm(sourceDir, { recursive: true, force: true })
  }
}

main().catch((err) => {
  console.error('[prerender] failed:', err)
  process.exit(1)
})
