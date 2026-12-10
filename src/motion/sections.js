import { DUR, MQ, PHONE, blurWords, gsap, riseIn } from './core.js'

/*
 * Per-section reveals for Testimonials, Membership and FAQ (the footer
 * reveals itself once its hills are painted: Footer.jsx; the new light chapters live in scenes.js). Headings on the light pages
 * sharpen word by word like the rest of the light chapters; then
 * supporting text, then the cards. Desktop gets the full choreography; phones get shorter,
 * lighter versions of the same moves.
 */
// right to left: list items slide in from the right
const rtl = document.documentElement.dir === 'rtl'

export function sectionMotion() {
  const mm = gsap.matchMedia()
  const splits = []
  // light pages: word-by-word blur, tied to the scroll
  const blurHeading = (sel) => {
    const r = blurWords(document.querySelector(sel))
    if (r) splits.push(r.split)
  }

  mm.add({ desktop: MQ.desktop, mobile: MQ.mobile }, ({ conditions }) => {
    const d = conditions.desktop
    const y = d ? 48 : 28


    /* ---------------- Testimonials ---------------- */
    blurHeading('.voices__title')
    riseIn(['.voices__eyebrow', '.voices__lead'], { trigger: '.voices__head', y: 20, stagger: 0.15, delay: 0.15 })
    // cards arrive at different moments and depths
    const cardMoves = [
      { y: 90, delay: 0 },
      { y: 140, delay: 0.18 },
      { y: 110, delay: 0.32 },
    ]
    gsap.utils.toArray('.voices__card').forEach((card, i) => {
      const m = cardMoves[i % cardMoves.length]
      const body = card.querySelector('.voices__body')
      gsap
        .timeline({ scrollTrigger: { trigger: '.voices__grid', start: d ? 'top 85%' : PHONE.start, once: true }, delay: d ? m.delay : 0 })
        .from(card, { y: d ? m.y : PHONE.y, opacity: 0, duration: d ? 1.3 : 0.8, ease: 'cinema', clearProps: 'transform,opacity' })
        // quote text: masked upward reveal
        .fromTo(
          body,
          { clipPath: 'inset(100% 0% 0% 0%)' },
          { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.1, ease: 'chapter', clearProps: 'clipPath' },
          0.35,
        )
    })
    /* ---------------- Membership ---------------- */
    blurHeading('.plans__title')
    riseIn(['.plans__eyebrow', '.plans__lead', '.plans__switch'], { trigger: '.plans__head', y: 20, stagger: 0.12, delay: 0.15 })
    // only on the home page: elsewhere GSAP would warn about every missing target
    const featured = document.querySelector('.plans__card--featured')
    if (featured) {
      gsap
        .timeline({ scrollTrigger: { trigger: '.plans__grid', start: d ? 'top 85%' : PHONE.start, once: true } })
        .from('.plans__card:not(.plans__card--featured)', { y, opacity: 0, duration: d ? 1.2 : 0.7, ease: 'cinema', stagger: d ? 0.16 : 0.06, clearProps: 'transform,opacity' })
        // Premium arrives last, from a little further, then lights up
        .from(featured, { y: y * 1.6, scale: 0.94, opacity: 0, duration: d ? 1.4 : 0.8, ease: 'cinema', clearProps: 'transform,opacity' }, d ? 0.2 : 0.05)
        .add(() => featured.classList.add('is-lit'), '-=0.5')
        .from('.plans__benefits li', { x: rtl ? 10 : -10, opacity: 0, duration: 0.6, ease: 'cinema', stagger: 0.03, clearProps: 'transform,opacity' }, '-=0.9')
    }

    /* ---------------- FAQ ---------------- */
    blurHeading('.faq__title')
    riseIn(['.faq__intro .eyebrow', '.faq__contact'], { trigger: '.faq__intro', y: 24, stagger: 0.2, delay: 0.3 })
    riseIn('.faq__item', { trigger: '.faq__list', start: 'top 82%', y: 30, stagger: 0.09, duration: 0.9 })


    return () => {
      splits.forEach((s) => s.revert())
      splits.length = 0
    }
  })

  return mm
}

export { DUR }
