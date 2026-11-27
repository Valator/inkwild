import { resolve } from 'node:path'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    sourcemap: false,
    // Two static pages: the home page and /privacy/ (GitHub Pages has no SPA fallback, so each is a real file).
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        privacy: resolve(import.meta.dirname, 'privacy/index.html'),
        // One real file per locale in PRIVACY_PAGE_LOCALES (src/config/privacy.ts).
        privacyZh: resolve(import.meta.dirname, 'zh/privacy/index.html'),
        // Little Fortuna's own policy, likewise one file per locale (fortunaPrivacyPath).
        privacyFortuna: resolve(import.meta.dirname, 'privacy/little-fortuna/index.html'),
        privacyFortunaZh: resolve(import.meta.dirname, 'zh/privacy/little-fortuna/index.html'),
        // Short store link: /magical-garden/ (Android redirects to Google Play, everyone else sees a badge page).
        storeLink: resolve(import.meta.dirname, 'magical-garden/index.html'),
      },
    },
  },
  test: {
    environment: 'jsdom',
    globals: false,
    setupFiles: ['./src/test/setup.ts'],
    include: ['src/**/*.test.{ts,tsx}'],
    css: false,
  },
})
