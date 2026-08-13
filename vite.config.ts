import path from "path"
import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"
import { inspectAttr } from 'kimi-plugin-inspect-react'

// https://vite.dev/config/
export default defineConfig(({ mode }) => ({
  // Absolute base: the site deploys at the domain root, and we now also ship
  // a static /ar/index.html snapshot (see scripts/prerender.mjs). Asset URLs
  // must resolve the same way regardless of how deep the current path is —
  // a relative base ('./') breaks under /ar/ because './assets/x.js' would
  // resolve to /ar/assets/x.js, which doesn't exist.
  base: '/',
  // inspectAttr() injects data-code-path attributes onto every element for the
  // visual editor — dev-only. Shipping it to production bloats the HTML and
  // exposes internal file paths to anyone (or any crawler) viewing source.
  plugins: [mode === 'development' && inspectAttr(), react()].filter(Boolean),
  server: {
    port: 3000,
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
