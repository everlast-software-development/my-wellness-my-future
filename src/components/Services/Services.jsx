'use client'

import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { useServicesContent } from './servicesContent.js'
import { useContent, useLocalePath } from '../../i18n/LangProvider.jsx'
import { PATHS } from '../../site/paths.js'
import './Services.css'

const COPY = {
  en: {
    eyebrow: 'Our services',
    title: ['How we ', 'care.'],
    all: 'View all services',
    more: 'Learn more',
  },
  ar: {
    eyebrow: 'خدماتنا',
    title: ['كيف ', 'نهتم بك.'],
    all: 'عرض جميع الخدمات',
    more: 'اعرف المزيد',
  },
}

/*
 * "How we care" — 12-column grid with alternating 5/7 and 7/5 card
 * widths. Each card shows its photo with a title pill; on hover/focus a
 * light frosted panel fades up at the bottom with the title, description
 * and a "Learn more" link. On the cream page; the heading sharpens word by word and
 * the cards rise in (motion/scenes.js).
 */
function Services() {
  const T = useContent(COPY.en, COPY.ar)
  const { SERVICES } = useServicesContent()
  const to = useLocalePath()
  return (
    <section className="services" id="services" aria-labelledby="services-title">
      <div className="services__inner">
        <header className="services__head">
          <div>
            <p className="eyebrow" data-rise>
              {T.eyebrow}
            </p>
            <h2 className="services__title" id="services-title" data-blur-words>
              {T.title[0]}
              <em>{T.title[1]}</em>
            </h2>
          </div>
          <a href={to(PATHS.programs)} className="services__all" data-rise>
            {T.all}
            <span className="services__all-icon" aria-hidden="true">
              <ArrowRight size={18} strokeWidth={1.75} />
            </span>
          </a>
        </header>

        <div className="services__grid">
          {SERVICES.map((s) => (
            <a key={s.id} href={`${to(PATHS.programs)}#${s.id}`} className="services__card">
              <img
                className="services__photo"
                src={s.image}
                style={s.position ? { objectPosition: s.position } : undefined}
                alt=""
                width="1376"
                height="768"
                loading="lazy"
                decoding="async"
              />

              {/* resting state: title pill */}
              <div className="services__bar" aria-hidden="true">
                <span className="services__pill">{s.title}</span>
              </div>

              {/* hover state: slides up from the bottom */}
              <div className="services__panel">
                <h3 className="services__card-title">{s.title}</h3>
                <p className="services__card-text">{s.text}</p>
                <span className="services__more">
                  {T.more}
                  <span className="services__more-icon" aria-hidden="true">
                    <ArrowUpRight size={15} strokeWidth={1.75} />
                  </span>
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Services
