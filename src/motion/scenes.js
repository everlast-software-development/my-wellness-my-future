import { MQ, PHONE, ScrollTrigger, blurWords, gsap } from './core.js'

/*
 * Scroll scenes for the light chapters (after the hero shrinks):
 *   - every [data-blur-words] heading: word-by-word blur reveal
 *   - every [data-rise] block: soft fade + rise once
 *   - every [data-rise-stagger] group: its children rise one by one
 *   - "How we care": photo cards rise in, opening from a clipped edge
 *   - Promise (desktop): the section pins; the panels (promise, mission +
 *     vision) clear and the photo opens to full screen with the closing
 *     line over it; it never rests half-open (settles on either end)
 * Phones get the reveals but no pinning (the chapters stack); reduced
 * motion gets none of it (everything is simply visible).
 */

export function sceneMotion() {
  const mm = gsap.matchMedia()

  mm.add({ desktop: MQ.desktop, mobile: MQ.mobile }, ({ conditions }) => {
    const d = conditions.desktop
    const cleanups = []
    const promise = document.querySelector('.promise')

    /* ---------- blur reveals + rises ---------- */
    gsap.utils.toArray('[data-blur-words]').forEach((el) => {
      // the Promise cards pin with their section: their lines sharpen as
      // the section arrives, so they're clear by the time it pins
      const inPin = d && promise?.contains(el)
      const r = blurWords(el, inPin ? { trigger: promise, start: 'top 60%' } : undefined)
      if (r) cleanups.push(() => r.split.revert())
    })

    // phones: earlier and quicker (core.js, PHONE)
    const rise = d ? { start: 'top 88%', duration: 1.1, y: 26, stagger: 0.12 } : PHONE

    gsap.utils.toArray('[data-rise]').forEach((el) => {
      gsap.from(el, {
        y: rise.y,
        opacity: 0,
        duration: rise.duration,
        ease: 'cinema',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: el, start: rise.start, once: true },
      })
    })

    // groups whose children rise one after another
    gsap.utils.toArray('[data-rise-stagger]').forEach((el) => {
      gsap.from(el.children, {
        y: d ? 30 : rise.y,
        opacity: 0,
        duration: rise.duration,
        ease: 'cinema',
        stagger: rise.stagger,
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: el, start: rise.start, once: true },
      })
    })

    /* ---------- Intro: headline lines + the photo fading in ---------- */
    const introLines = gsap.utils.toArray('.intro__line')
    if (introLines.length) {
      // the lines rise out of their masks as the title comes into view
      gsap.from(introLines, {
        yPercent: 105,
        duration: 1.3,
        ease: 'cinema',
        stagger: 0.1,
        clearProps: 'transform',
        scrollTrigger: { trigger: '.intro__title', start: 'top 80%', once: true },
      })
      // the photo fades in over the page as the section scrolls in
      gsap.fromTo(
        '.intro__bg',
        { opacity: 0 },
        { opacity: 1, ease: 'none', scrollTrigger: { trigger: '.intro', start: 'top 80%', end: 'top 15%', scrub: true } },
      )
    }

    /* ---------- How we care: photo cards rise in ---------- */
    gsap.utils.toArray('.services__card').forEach((card, i) => {
      const photo = card.querySelector('.services__photo')
      gsap
        .timeline({ scrollTrigger: { trigger: card, start: d ? 'top 90%' : PHONE.start, once: true }, delay: d ? (i % 2) * 0.12 : 0 })
        .fromTo(
          card,
          { y: d ? 70 : 24, opacity: 0, clipPath: 'inset(14% 0% 0% 0% round 24px)' },
          { y: 0, opacity: 1, clipPath: 'inset(0% 0% 0% 0% round 24px)', duration: d ? 1.3 : 0.8, ease: 'cinema', clearProps: 'transform,opacity,clipPath' },
        )
        .from(photo, { scale: d ? 1.3 : 1.12, duration: d ? 1.8 : 1, ease: 'cinema', clearProps: 'transform' }, 0)
    })

    /* ---------- Promise: pins, then the photo opens up (desktop) ---------- */
    if (promise && d) {
      // which way is "outward" for a card: towards the screen edge it sits
      // nearest (so it follows the layout in Arabic too)
      const out = (el) => {
        const r = el.getBoundingClientRect()
        return r.left + r.width / 2 < window.innerWidth / 2 ? -1 : 1
      }
      const vw = (n) => (i, el) => out(el) * window.innerWidth * (n / 100)

      /*
       * Scrolling changes something from the first step, but the words
       * leave last (no snapping: it stays wherever you stop):
       *   1. the photo grows (mostly taller) and the cards ease outward,
       *      still fully readable
       *   2. the cards slide on off the edges and fade; the photo takes
       *      the space they leave, up to full screen
       *   3. the closing line appears, then a short hold
       *
       * The woman stands right of centre in the photo: while it's a card
       * the photo is slid left (xPercent) so she sits inside it, and the
       * cut-out is shifted right by the same amount, so the card itself
       * stays centred. Both return to 0 as it opens.
       */
      gsap
        .timeline({
          defaults: { ease: 'none' },
          scrollTrigger: {
            trigger: promise,
            start: 'top top',
            end: '+=220%',
            pin: true,
            // follows the scroll directly: Lenis already smooths it, and
            // a second delay on top made the photo drag behind the hand
            scrub: true,
            invalidateOnRefresh: true,
          },
        })
        // 1. card 36% from each side → 30%, nearly full height
        .fromTo(
          '.promise__photo',
          { clipPath: 'inset(9% 17% 9% 55% round 22px)', xPercent: -19 },
          { clipPath: 'inset(3% 18% 3% 42% round 18px)', xPercent: -12, duration: 0.45 },
        )
        .fromTo('.promise__panel', { x: 0 }, { x: vw(5), duration: 0.45 }, '<')
        // 2. the cards go off the edges, fading only in the last stretch
        // (autoAlpha hides them once faded: a see-through card still
        // re-blurs what's behind it every frame)
        .addLabel('open')
        .to('.promise__photo', { clipPath: 'inset(0% 0% 0% 0% round 0px)', xPercent: 0, duration: 0.45 }, 'open')
        .to('.promise__panel', { x: vw(30), duration: 0.45, ease: 'power1.in' }, 'open')
        .to('.promise__panel', { autoAlpha: 0, duration: 0.2 }, 'open+=0.25')
        // 3.
        .to('.promise__closing', { opacity: 1, duration: 0.25 })
        .fromTo('.promise__closing em', { opacity: 0.2, filter: 'blur(8px)' }, { opacity: 1, filter: 'blur(0px)', duration: 0.2 })
        // hold the full-screen photo before the page moves on
        .to({}, { duration: 0.4 })

      cleanups.push(() => {
        gsap.set(['.promise__panel', '.promise__photo', '.promise__closing'], { clearProps: 'all' })
      })
    }

    return () => cleanups.forEach((fn) => fn())
  })

  return mm
}

export { ScrollTrigger }
