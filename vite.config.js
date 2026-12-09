import react from '@vitejs/plugin-react'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'

// Puts the logo's path straight into index.html so the intro loader can
// paint (and start drawing) before any JavaScript has loaded.
function inlineLogo() {
  return {
    name: 'inline-logo',
    transformIndexHtml(html) {
      const svg = readFileSync(new URL('./src/assets/logo.svg', import.meta.url), 'utf8')
      const d = svg.match(/\sd="([^"]+)"/)[1]
      const fill = (svg.match(/fill="(#[0-9a-fA-F]{3,6})"/) || [])[1] || '#d2e8ff'
      return html.replace('%LOGO_D%', d).replace('%LOGO_FILL%', fill)
    },
  }
}

// The page-transition curtain (src/transition): its styles, the tiny
// first-paint script and its markup go straight into every page, so a page
// opened from another one paints already covered — no flash.
function pageCurtain() {
  const read = (f) => readFileSync(new URL(`./src/transition/${f}`, import.meta.url), 'utf8')
  return {
    name: 'page-curtain',
    transformIndexHtml(html) {
      const head = `<style>${read('curtain.css')}</style>
<script>${read('curtain-boot.js')}</script>
`
      // the logo is inlined too (an <img> could blink in a frame late)
      const svg = read('../assets/logo.svg')
      const d = svg.match(/\sd="([^"]+)"/)[1]
      const view = (svg.match(/viewBox="([^"]+)"/) || [])[1] || '0 0 1200 1174'
      const body =
        '<div id="curtain" aria-hidden="true"><div class="curtain__mark">' +
        `<svg viewBox="${view}" width="64" height="64"><path d="${d}" fill="#ece5db" fill-rule="evenodd"/></svg>` +
        '<span class="curtain__rule"></span></div></div>'
      return html.replace('</head>', `${head}</head>`).replace(/<body>/, `<body>
${body}`)
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), inlineLogo(), pageCurtain()],
  build: {
    rollupOptions: {
      // the pages: home, About (about.html), Programs & Services
      // (programs.html), Wellness Categories (categories.html), and one
      // page per wellness dimension (physical-wellness.html, …)
      input: {
        main: fileURLToPath(new URL('./index.html', import.meta.url)),
        about: fileURLToPath(new URL('./about.html', import.meta.url)),
        programs: fileURLToPath(new URL('./programs.html', import.meta.url)),
        categories: fileURLToPath(new URL('./categories.html', import.meta.url)),
        contact: fileURLToPath(new URL('./contact.html', import.meta.url)),
        events: fileURLToPath(new URL('./events.html', import.meta.url)),
        blog: fileURLToPath(new URL('./blog.html', import.meta.url)),
        post: fileURLToPath(new URL('./post.html', import.meta.url)),
        physical: fileURLToPath(new URL('./physical-wellness.html', import.meta.url)),
        emotional: fileURLToPath(new URL('./emotional-wellness.html', import.meta.url)),
        mental: fileURLToPath(new URL('./mental-wellness.html', import.meta.url)),
        social: fileURLToPath(new URL('./social-wellness.html', import.meta.url)),
        quantum: fileURLToPath(new URL('./quantum-wellness.html', import.meta.url)),
        financial: fileURLToPath(new URL('./financial-wellness.html', import.meta.url)),
        intellectual: fileURLToPath(new URL('./intellectual-wellness.html', import.meta.url)),
        cultural: fileURLToPath(new URL('./cultural-wellness.html', import.meta.url)),
        occupational: fileURLToPath(new URL('./occupational-wellness.html', import.meta.url)),
        environmental: fileURLToPath(new URL('./environmental-wellness.html', import.meta.url)),
      },
    },
  },
})
