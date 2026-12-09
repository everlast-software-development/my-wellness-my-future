'use client'

import { useEffect, useRef } from 'react'
import { ArrowRight } from 'lucide-react'
import { useContent, useLocalePath } from '../../i18n/LangProvider.jsx'
import { PATHS } from '../../site/paths.js'
import Pill from '../ui/Pill.jsx'
import { MQ } from '../../motion/mq.js'
import './Hero.css'

const COPY = {
  en: {
    eyebrow: 'Live healthier. Longer.',
    line1: 'My Wellness.',
    line2: 'My Future.',
    sub1: 'A more thoughtful approach to your health,',
    sub2: 'for a healthier and more balanced life.',
    scroll: 'Scroll to explore',
    cta: 'Discover our programs',
    contact: 'Get in touch',
  },
  ar: {
    eyebrow: 'عِش بصحة أفضل. لعمر أطول.',
    line1: 'صحتي.',
    line2: 'مستقبلي.',
    sub1: 'نهجٌ أكثر عناية بصحتك،',
    sub2: 'لحياة أكثر صحة وتوازنًا.',
    scroll: 'مرّر للاستكشاف',
    cta: 'اكتشف برامجنا',
    contact: 'تواصل معنا',
  },
}

/*
 * Hero — the tree-of-life lake video.
 *
 *   scene (back → front): looping lake video · warm sun glow
 *   (breathing) · readability shade
 *   content (left): eyebrow + rule · serif title · subtitle
 *   bottom-left: "scroll to explore" cue
 *
 * On scroll (desktop) the hero pins and the video shrinks into a rounded
 * card on cream paper, the text fades, and a small button appears inside
 * the card — the page below is light from there on.
 *
 * Entrance and scroll parallax live in motion/hero.js; the idle loops are
 * CSS (transform/opacity only, so they stay smooth).
 *
 * The video (6.7 MB) plays only on desktop with motion allowed: its <source>
 * carries that media condition, so phones never download it, even before
 * any JavaScript runs. Underneath is a still of its first frame: a portrait
 * crop around the tree for phones (71 KB), the full frame elsewhere.
 */
function Hero({ onReady }) {
  const T = useContent(COPY.en, COPY.ar)
  const to = useLocalePath()
  const still = useRef(null)

  // no video here (phone, or reduced motion): the hero is ready once its
  // still is in. With the video, it reports itself (canplaythrough).
  useEffect(() => {
    if (window.matchMedia(MQ.desktop).matches) return
    const img = still.current
    if (!img || img.complete) return onReady?.()
    img.addEventListener('load', onReady, { once: true })
    img.addEventListener('error', onReady, { once: true })
    return () => {
      img.removeEventListener('load', onReady)
      img.removeEventListener('error', onReady)
    }
  }, [onReady])

  return (
    <section className="hero" id="home">
      <div className="hero__paper" aria-hidden="true" />
      <div className="hero__scene" aria-hidden="true">
        <div className="hero__layer hero__layer--image">
          {/* the video's first frame: a portrait crop for phones held upright */}
          <picture>
            <source media="(max-width: 700px) and (orientation: portrait)" srcSet="/hero/tree-loop-poster-portrait.webp" width="576" height="720" />
            <img
              ref={still}
              className="hero__image hero__still"
              src="/hero/tree-loop-poster.webp"
              width="1280"
              height="720"
              alt=""
              fetchPriority="high"
              decoding="async"
            />
          </picture>
          {/* clips 1 + 2 joined, with crossfaded seams so the loop never cuts
              (public/hero/tree-loop.mp4). Desktop only (see above); until
              its first frame it's see-through, so the still shows */}
          <video className="hero__image" autoPlay muted loop playsInline preload="auto" onCanPlayThrough={onReady}>
            <source src="/hero/tree-loop.mp4" type="video/mp4" media={MQ.desktop} onError={onReady} />
          </video>
        </div>
        <div className="hero__sun" />
        <div className="hero__shade" />
      </div>

      <div className="hero__content">
        <p className="hero__eyebrow">
          <span>{T.eyebrow}</span>
          <i className="hero__rule" />
        </p>

        <h1 className="hero__title">
          <span className="hero__mask">
            <span className="hero__line">{T.line1}</span>
          </span>
          <span className="hero__mask">
            <span className="hero__line hero__line--accent">{T.line2}</span>
          </span>
        </h1>

        <p className="hero__subtitle">
          {T.sub1}{' '}
          <br />
          {T.sub2}
        </p>

        {/* phones: something to do right away (desktop has the card button
            once the hero shrinks: .hero__card-cta) */}
        <div className="hero__actions">
          <Pill variant="light" href={to(PATHS.programs)}>
            {T.cta}
          </Pill>
          <a className="leaf-link hero__contact" href={to(PATHS.contact)}>
            {T.contact}
          </a>
        </div>
      </div>

      {/* wrapper: the scroll animation fades this, the entrance animates
          the children — separate elements so the two never fight */}
      <div className="hero__cue">
        <a href="#about" className="hero__scroll">
          <span className="hero__mouse" aria-hidden="true">
            <i />
          </span>
          {T.scroll}
        </a>
        <span className="hero__trail" aria-hidden="true" />
      </div>

      {/* shown inside the card once the hero has shrunk */}
      <a href="#services" className="hero__card-cta" tabIndex={-1}>
        {T.cta}
        <ArrowRight size={14} strokeWidth={1.75} aria-hidden="true" />
      </a>
    </section>
  )
}

export default Hero
