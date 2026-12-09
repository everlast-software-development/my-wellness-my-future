'use client'

import { ArrowRight } from 'lucide-react'
import Navbar from '../../components/Navbar/Navbar.jsx'
import Footer from '../../components/Footer/Footer.jsx'
import PageHead from '../shared/PageHead.jsx'
import { useContent, useLocalePath } from '../../i18n/LangProvider.jsx'
import { useAboutContent } from './aboutContent.js'
import './About.css'

const COPY = {
  en: { teamAlt: 'The My Wellness My Future team' },
  ar: { teamAlt: 'فريق «صحتي – مستقبلي»' },
}

/*
 * About page — same layout and content as the live site's "About Us":
 *   head:  "About Us" + breadcrumb inside a curved line (dark, like the
 *          home hero)
 *   body:  "Who We Are" — the team photo on the left; the pill, title,
 *          text and an "Our Story" card on the right (cream, like the
 *          home page's light sections)
 * Then the shared footer.
 */
function Goal({ title, text, icon: Icon }) {
  return (
    <li className="goal">
      <span className="goal__icon" aria-hidden="true">
        <Icon size={34} strokeWidth={1.3} />
      </span>
      <div className="goal__body">
        <h3 className="goal__title">{title}</h3>
        <p className="goal__text">{text}</p>
      </div>
      <span className="goal__arrow" aria-hidden="true">
        <ArrowRight size={14} strokeWidth={1.75} />
      </span>
    </li>
  )
}

/* small lotus for the closing divider */
function Lotus() {
  return (
    <svg className="goals__lotus" viewBox="0 0 48 28" aria-hidden="true">
      <path d="M24 3c4 4.5 5.5 10 4 16.5-1 3.8-2.4 5.5-4 6.5-1.6-1-3-2.7-4-6.5C18.5 13 20 7.5 24 3Z" />
      <path d="M22.6 25.6C17 24.5 12 21 9.8 13.4c5.4.2 9.5 2.6 11.6 6.4" />
      <path d="M25.4 25.6C31 24.5 36 21 38.2 13.4c-5.4.2-9.5 2.6-11.6 6.4" />
      <path d="M21.4 26c-6.6 1.2-13.5-.4-18.4-5.4 4-1.8 8.6-1.8 12.6.2" />
      <path d="M26.6 26c6.6 1.2 13.5-.4 18.4-5.4-4-1.8-8.6-1.8-12.6.2" />
    </svg>
  )
}

function AboutPage() {
  const { GOALS, MISSION_VISION, PAGE_HEAD, WHO_WE_ARE } = useAboutContent()
  const T = useContent(COPY.en, COPY.ar)
  const to = useLocalePath()

  // "…a *lifetime*" → the lead text, the italic word and any text after it
  const [lead, accent, tail] = GOALS.title.split(/\*(.+?)\*/)
  const [mvLead, mvAccent, mvTail] = MISSION_VISION.title.split(/\*(.+?)\*/)

  return (
    <div className="app subpage about-page" data-ready="true">
      <Navbar page="about" />

      <main>
        <PageHead title={PAGE_HEAD.title} crumbs={PAGE_HEAD.crumbs} />

        <section className="who" id="who-we-are" aria-labelledby="who-title">
          <div className="who__media" data-rise>
            <img
              className="who__photo"
              src={WHO_WE_ARE.image}
              alt={T.teamAlt}
              width="1800"
              height="1200"
              decoding="async"
            />
          </div>

          <div className="who__copy">
            <p className="eyebrow" data-rise>
              {WHO_WE_ARE.eyebrow}
            </p>
            <h2 className="who__title" id="who-title" data-blur-words>
              {WHO_WE_ARE.title}
            </h2>
            <p className="who__text" data-rise>
              {WHO_WE_ARE.text}
            </p>

            <figure className="who__story" data-rise>
              <h3 className="eyebrow who__story-title">{WHO_WE_ARE.story.title}</h3>
              <blockquote className="who__story-text">
                <p>{WHO_WE_ARE.story.text}</p>
              </blockquote>
            </figure>
          </div>
        </section>

        <section className="goals" id="goals" aria-labelledby="goals-title">
          {/* the heading on top, centred */}
          <header className="goals__head">
            <p className="eyebrow eyebrow--center eyebrow--light goals__eyebrow" data-rise>
              {GOALS.eyebrow}
            </p>
            <h2 className="goals__title" id="goals-title">
              {lead}
              <em>
                {accent}
                {/* hand-drawn swash under the italic word */}
                <svg className="goals__swash" viewBox="0 0 240 40" preserveAspectRatio="none" aria-hidden="true">
                  <path d="M4 36C60 14 130 4 236 6" />
                </svg>
              </em>
              {tail}
            </h2>
            <p className="goals__text" data-rise>
              {GOALS.text}
            </p>
          </header>

          {/* three goals | the photo (an arch) | three goals */}
          <div className="goals__row">
            <ul className="goals__list" data-rise-stagger>
              {GOALS.items.slice(0, 3).map((g) => (
                <Goal key={g.title} {...g} />
              ))}
            </ul>
            <div className="goals__photo">
              <img src={GOALS.image} alt="" width="1800" height="1200" loading="lazy" decoding="async" />
            </div>
            <ul className="goals__list" data-rise-stagger>
              {GOALS.items.slice(3).map((g) => (
                <Goal key={g.title} {...g} />
              ))}
            </ul>
          </div>

          <div className="goals__end" aria-hidden="true">
            <Lotus />
          </div>
        </section>

        <section className="mv" id="mission-vision" aria-labelledby="mv-title">
          <header className="mv__head">
            <p className="eyebrow eyebrow--center" data-rise>
              {MISSION_VISION.eyebrow}
            </p>
            <h2 className="mv__title" id="mv-title">
              {mvLead}
              <em>{mvAccent}</em>
              {mvTail}
            </h2>
            <p className="mv__intro" data-rise>
              {MISSION_VISION.intro}
            </p>
          </header>

          {/* two chapters, each in its own tone; the photo swaps sides */}
          <div className="mv__chapters">
            {MISSION_VISION.items.map((m, i) => {
              // split after the first sentence: ".", "!", "?" or the Arabic "؟"
              const [first, ...rest] = m.text.split(/(?<=[.!?؟])\s+/)
              return (
                <article key={m.title} className={`mv__chapter mv__chapter--${i % 2 ? 'vision' : 'mission'}`} data-rise>
                  <div className="mv__photo">
                    <img src={m.image} alt="" width="1800" height="1200" loading="lazy" decoding="async" />
                  </div>
                  <div className="mv__body">
                    <div className="mv__meta">
                      <span className="mv__num" aria-hidden="true">
                        {m.label}
                      </span>
                      <h3 className="mv__chapter-title">{m.title}</h3>
                    </div>
                    {/* the first sentence as a serif lead, the rest as body */}
                    <p className="mv__lead">{first}</p>
                    {rest.length > 0 && <p className="mv__text">{rest.join(' ')}</p>}
                  </div>
                </article>
              )
            })}
          </div>
        </section>
      </main>

      <Footer base={to('/')} />
    </div>
  )
}

export default AboutPage
