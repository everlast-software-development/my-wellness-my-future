import Lenis from 'lenis'
import { ScrollTrigger, gsap } from './core.js'
import { heroMotion } from './hero.js'
import { sceneMotion } from './scenes.js'
import { sectionMotion } from './sections.js'
import { microMotion } from './micro.js'
import { backgroundMotion, setPageTheme } from './background.js'
import { vineMotion } from './vine.js'

/*
 * Motion runtime: GSAP, Lenis and every scroll animation.
 *
 * Loaded as its own chunk (import('./motion/runtime.js') in App.jsx) only
 * once the intro logo has finished drawing, so starting up GSAP can never
 * stall the drawing. Its CSS (motion.css, lenis.css) stays in the main
 * stylesheet so the page looks right before this arrives.
 */

/**
 * Starts smooth scrolling and builds the whole motion system. Call once the
 * page is revealed (fonts and the hero image are in, so measurements are
 * right). Returns a cleanup function that reverts everything.
 *
 * Order matters for ScrollTrigger: pins first (top → bottom), then the
 * reveals, then a sort + refresh so every trigger knows its real position.
 * Each module uses gsap.matchMedia(), so animations rebuild themselves at
 * breakpoint changes and vanish for prefers-reduced-motion.
 */
export function startMotion({ hero = true } = {}) {
  // Lenis smooth scrolling, driven by GSAP's ticker so ScrollTrigger stays
  // in sync with the smoothed scroll (skipped for reduced motion)
  let lenis = null
  let tick = null
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    lenis = new Lenis({
      // every scroll glides for 1.2s on an ease-out "expo" curve: quick to
      // respond, long soft settle (wheel distance itself is left as-is)
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      anchors: true, // smooth-scroll for in-page links like #about
    })
    window.__lenis = lenis // the Promise pin settles through it (scenes.js)
    lenis.on('scroll', ScrollTrigger.update)
    tick = (time) => lenis.raf(time * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)
  }

  // pins first, top to bottom: hero, then the scenes (promise)
  // (pages without the hero — About — get a dark page head instead)
  const modules = [hero ? heroMotion() : pageHeadMotion(), sceneMotion(), sectionMotion(), microMotion(), backgroundMotion()]
  // after the pins, so it measures the page's full scroll length
  if (hero) modules.push(vineMotion())

  ScrollTrigger.sort()
  ScrollTrigger.refresh()

  // late layout shifts (images decoding, fonts) → re-measure once
  const onLoad = () => ScrollTrigger.refresh()
  window.addEventListener('load', onLoad)

  return () => {
    window.removeEventListener('load', onLoad)
    modules.forEach((m) => m?.revert())
    gsap.set('.nav > *', { clearProps: 'all' })
    if (tick) gsap.ticker.remove(tick)
    lenis?.destroy()
    delete window.__lenis
  }
}

/* pages without the hero: the menu is light-on-dark over the dark page
   head and any other dark section ([data-dark]), dark-on-light elsewhere
   (the footer switches it itself, in background.js) */
function pageHeadMotion() {
  const darks = gsap.utils.toArray('.page-head, [data-dark]')
  if (!darks.length) return null
  setPageTheme('dark')
  const underFooter = () => (document.querySelector('#contact')?.getBoundingClientRect().top ?? Infinity) <= 60
  const triggers = darks.map((el) =>
    ScrollTrigger.create({
      trigger: el,
      start: 'top 60px',
      end: 'bottom 60px',
      onToggle: (self) => !underFooter() && setPageTheme(self.isActive ? 'dark' : 'light'),
    }),
  )
  return { revert: () => triggers.forEach((t) => t.kill()) }
}

export { gsap }
