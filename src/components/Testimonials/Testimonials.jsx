'use client'

import { Quote } from 'lucide-react'
import { useContent } from '../../i18n/LangProvider.jsx'
import { useTestimonialsContent } from './testimonialsContent.js'
import VideoCard from './VideoCard.jsx'
import './Testimonials.css'

const COPY = {
  en: {
    eyebrow: 'Testimonials & Success Stories',
    title: ['Voices of ', 'Transformation'],
    lead: 'Hear real stories from people who found clarity, strength, and healing.',
  },
  ar: {
    eyebrow: 'آراء أعضائنا وقصص النجاح',
    title: ['أصوات ', 'التحوّل'],
    lead: 'استمع إلى قصص حقيقية لأشخاص وجدوا الوضوح والقوة والتعافي.',
  },
}

/*
 * "Voices of Transformation" — centered heading and a row of tall cards.
 * Photo reviews: photo with a dark fade and the quote on top.
 * Video reviews: see VideoCard.jsx (short excerpt + Read more, video plays
 * inside the card).
 */
function Testimonials() {
  const T = useContent(COPY.en, COPY.ar)
  const { TESTIMONIALS } = useTestimonialsContent()
  return (
    <section className="voices" id="testimonials" aria-labelledby="voices-title">
      <div className="voices__inner">
        <header className="voices__head">
          <p className="eyebrow eyebrow--center voices__eyebrow" data-reveal>
            {T.eyebrow}
          </p>
          <h2 className="voices__title" id="voices-title" data-reveal>
            {T.title[0]}
            <em>{T.title[1]}</em>
          </h2>
          <p className="voices__lead" data-reveal>
            {T.lead}
          </p>
        </header>

        <div className="voices__grid m-swipe">
          {TESTIMONIALS.map((t) =>
            t.youtubeId ? <VideoCard key={t.id} t={t} /> : <PhotoCard key={t.id} t={t} />,
          )}
        </div>
      </div>
    </section>
  )
}

function PhotoCard({ t }) {
  return (
    <figure className="voices__card" data-reveal>
      <img
        className="voices__photo"
        src={t.image}
        alt={t.name}
        width="475"
        height="500"
        loading="lazy"
        decoding="async"
      />
      <div className="voices__shade" aria-hidden="true" />
      <div className="voices__body">
        <Quote className="voices__quote-icon" aria-hidden="true" />
        <blockquote className="voices__quote">{t.quote}</blockquote>
        <figcaption className="voices__author">
          — {t.name}
        </figcaption>
      </div>
    </figure>
  )
}

export default Testimonials
