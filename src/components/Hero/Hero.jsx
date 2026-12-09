'use client'

import { ArrowRight } from 'lucide-react'
import { useContent } from '../../i18n/LangProvider.jsx'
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
  },
  ar: {
    eyebrow: 'عِش بصحة أفضل. لعمر أطول.',
    line1: 'صحتي.',
    line2: 'مستقبلي.',
    sub1: 'نهجٌ أكثر عناية بصحتك،',
    sub2: 'لحياة أكثر صحة وتوازنًا.',
    scroll: 'مرّر للاستكشاف',
    cta: 'اكتشف برامجنا',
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
 */
function Hero({ onReady }) {
  const T = useContent(COPY.en, COPY.ar)
  return (
    <section className="hero" id="home">
      <div className="hero__paper" aria-hidden="true" />
      <div className="hero__scene" aria-hidden="true">
        <div className="hero__layer hero__layer--image">
          {/* clips 1 + 2 joined, with crossfaded seams so the loop never cuts
              (public/hero/tree-loop.mp4); poster = its exact first frame */}
          <video
            className="hero__image"
            src="/hero/tree-loop.mp4"
            poster="/hero/tree-loop-poster.webp"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            onCanPlayThrough={onReady}
            onError={onReady}
          />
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
