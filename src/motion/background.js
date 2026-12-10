import { ScrollTrigger, gsap } from './core.js'

/*
 * Page colour + theme.
 *
 * The hero is dark (it paints its own navy), everything after it sits on
 * cream paper, and near the footer the page turns a soft green (the
 * footer's painted sky takes the same colour, then its green ground). The page colour is one CSS
 * variable (--night, an "R G B" triplet) used by every light section's
 * background, shifting gently between creams as you scroll.
 *
 * Only on the home page: its sections are what the palette follows. Inner
 * pages and posts keep one cream page down to the footer (whose sky
 * starts from the page colour, so the join stays seamless). Before, the
 * footer's green was the only stop there, so reaching the footer turned
 * the whole page green, and with nothing above to switch back, it stayed.
 *
 * `html[data-page]` says which theme is under the menu ("dark" | "light"),
 * so the navbar can switch its colours. The hero sets it while it shrinks
 * into a card (motion/hero.js); the sections below set it here.
 */
// each light section's own tone — soft enough for navy text, different
// enough that the page visibly changes as you move between sections
const PALETTE = {
  '#about': '243 233 220', // warm cream — the sky in the intro photo
  '#services': '239 230 216', // warm sand
  '#promise': '242 235 224', // light sand
  '#testimonials': '247 243 236', // cream
  '#membership': '233 238 228', // pale sage
  '#faq': '241 234 223', // sand
  '#contact': '204 219 190', // soft sage green — the footer's sky as you near it
}

export function setPageTheme(theme) {
  const root = document.documentElement
  if (root.dataset.page !== theme) root.dataset.page = theme
}

export function backgroundMotion() {
  const root = document.documentElement
  const instant = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const triggers = []

  let current = null
  const fadeTo = (rgb) => {
    if (rgb === current) return
    current = rgb
    gsap.to(root, { '--night': rgb, duration: instant ? 0 : 1, ease: 'power2.inOut', overwrite: 'auto' })
  }

  // the page's own cream: where it returns when no coloured section is
  // under the middle of the screen (e.g. scrolled back above them)
  const base = getComputedStyle(root).getPropertyValue('--night').trim()
  const home = Boolean(document.querySelector('#home'))
  const stops = []

  if (home) {
    Object.entries(PALETTE).forEach(([sel, rgb]) => {
      const el = document.querySelector(sel)
      if (!el) return
      const st = ScrollTrigger.create({
        trigger: el,
        start: 'top 55%',
        end: 'bottom 55%',
        onToggle: (self) => {
          if (self.isActive) fadeTo(rgb)
          else if (!stops.some((t) => t.isActive)) fadeTo(base)
        },
      })
      stops.push(st)
      triggers.push(st)
    })
  }

  // the footer opens on cream sky and hills; switch the menu once its
  // navy ground reaches it
  const footer = document.querySelector('#contact .footer__body') || document.querySelector('#contact')
  if (footer) {
    triggers.push(
      ScrollTrigger.create({
        trigger: footer,
        start: 'top 60px',
        onToggle: (self) => setPageTheme(self.isActive ? 'dark' : 'light'),
      }),
    )
  }

  return {
    revert() {
      triggers.forEach((t) => t.kill())
      gsap.killTweensOf(root)
      root.style.removeProperty('--night')
      current = null
    },
  }
}
