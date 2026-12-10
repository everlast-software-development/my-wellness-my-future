import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import { CustomEase } from 'gsap/CustomEase'
import { MQ } from './mq.js'

gsap.registerPlugin(ScrollTrigger, SplitText, CustomEase)

/*
 * One motion language for the whole site.
 *   cinema  — long, soft landing (entrances)
 *   chapter — symmetric in-out (scrubbed transitions, masks)
 *   lift    — quick out (micro-interactions)
 */
CustomEase.create('cinema', '0.22, 1, 0.36, 1')
CustomEase.create('chapter', '0.65, 0, 0.35, 1')
CustomEase.create('lift', '0.33, 1, 0.68, 1')

export const DUR = { xs: 0.4, s: 0.7, m: 1, l: 1.4, xl: 2.2 }

export { MQ }

/*
 * Phones: reveals start as soon as something is just inside the screen
 * and finish quickly. A phone shows little at a time, so on desktop
 * timings a block could sit half on screen and still empty.
 */
export const onPhone = () => window.matchMedia(MQ.mobile).matches
export const PHONE = { start: 'top 96%', duration: 0.7, y: 18, stagger: 0.06 }

/*
 * Masked line-by-line heading reveal.
 * Lines rise out of their own mask with a stagger; gradient words then get
 * a slow light sweep. Splits again (and rebuilds the animation) when the
 * width changes or fonts load — SplitText's autoSplit.
 *   start: ScrollTrigger start, or null to return a paused timeline
 */
export function revealHeading(el, { start = 'top 82%', delay = 0, stagger = 0.11, duration = DUR.l, autoSplit = true } = {}) {
  if (!el) return null
  let tl
  let done = false

  const split = SplitText.create(el, {
    type: 'lines',
    mask: 'lines',
    linesClass: 'split-line',
    autoSplit,
    onSplit(self) {
      // re-split after the reveal already played (resize): just show it
      if (done) return null
      // looked up after splitting: a gradient phrase that spans two lines
      // is sliced into one piece per line
      const emphasis = el.querySelectorAll('em, .hero__gradient')
      tl = gsap.timeline({
        delay,
        paused: start === null,
        onComplete: () => { done = true },
        scrollTrigger: start ? { trigger: el, start, once: true } : undefined,
      })
      tl.from(self.lines, { yPercent: 110, duration, ease: 'cinema', stagger })
      if (emphasis.length) {
        tl.fromTo(
          emphasis,
          { backgroundPosition: '100% 0' },
          { backgroundPosition: '0% 0', duration: 2.2, ease: 'chapter' },
          `-=${duration * 0.55}`,
        )
      }
      return tl
    },
  })

  return { split, get timeline() { return tl } }
}

/*
 * Word-by-word blur reveal: once the heading reaches `start`, each word
 * sharpens in turn from faint and out of focus, and plays to the end
 * (it isn't tied to the scroll, so it never stops half-blurred). Italic
 * <em> words split too.
 */
export function blurWords(el, { trigger = el, start = 'top 85%' } = {}) {
  if (!el) return null
  const phone = onPhone()
  if (phone) start = PHONE.start
  const split = SplitText.create(el, { type: 'words', wordsClass: 'blur-word' })
  // plays through once when it's reached (not tied to the scroll position,
  // so a heading is never left half-blurred)
  const tween = gsap.fromTo(
    split.words,
    { opacity: 0.06, filter: 'blur(10px)', yPercent: 14 },
    {
      opacity: 1,
      filter: 'blur(0px)',
      yPercent: 0,
      duration: phone ? 0.8 : 1.1,
      ease: 'cinema',
      // phones: all the words within 0.35s, however long the text (word by
      // word, a long card took ~2s and sat half-empty on screen)
      stagger: phone ? { amount: 0.35 } : 0.07,
      clearProps: 'filter',
      scrollTrigger: { trigger, start, once: true },
    },
  )
  return { split, tween }
}

/* fade + rise for a group of elements, staggered, once */
export function riseIn(targets, { trigger, start = 'top 80%', y = 40, stagger = 0.08, duration = DUR.m, delay = 0, ...rest } = {}) {
  const els = gsap.utils.toArray(targets)
  if (!els.length) return null
  if (onPhone()) {
    start = PHONE.start
    duration = PHONE.duration
    y = PHONE.y
    stagger = PHONE.stagger
    delay = 0
  }
  return gsap.from(els, {
    y,
    opacity: 0,
    duration,
    delay,
    stagger,
    ease: 'cinema',
    clearProps: 'transform,opacity',
    scrollTrigger: { trigger: trigger || els[0], start, once: true },
    ...rest,
  })
}

export { gsap, ScrollTrigger, SplitText }
