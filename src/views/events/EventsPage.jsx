'use client'

import { Check } from 'lucide-react'
import Navbar from '../../components/Navbar/Navbar.jsx'
import Footer from '../../components/Footer/Footer.jsx'
import Pill from '../../components/ui/Pill.jsx'
import PageHead from '../shared/PageHead.jsx'
import { Title } from '../shared/bits.jsx'
import { useContent, useLocalePath } from '../../i18n/LangProvider.jsx'
import { useEventsContent } from './eventsContent.js'
import './Events.css'

/*
 * Events & Campaigns — the live site's page, re-branded:
 *   head       the shared dark page head (title + breadcrumb)
 *   events     the three monthly awareness events, as alternating
 *              photo | copy rows
 *   campaigns  a navy panel: the three free check-up campaigns as
 *              columns, each with its checklist
 *   closing    a pull-quote, then "Book a consultation" + programs link
 * Then the shared footer.
 */

const COPY = {
  en: { included: 'What’s included' },
  ar: { included: 'ما تتضمّنه' },
}

const num = (i) => String(i + 1).padStart(2, '0')

function Events() {
  const { EVENTS } = useEventsContent()
  const T = useContent(COPY.en, COPY.ar)
  return (
    <section className="ee" id="awareness" aria-labelledby="ee-title">
      <header className="ee__head">
        <p className="eyebrow" data-rise>
          {EVENTS.eyebrow}
        </p>
        <Title className="ee__title" id="ee-title" text={EVENTS.title} data-blur-words />
        <p className="ee__text" data-rise>
          {EVENTS.text}
        </p>
      </header>

      <ol className="ee__list">
        {EVENTS.items.map((e, i) => (
          <li key={e.id} id={e.id} className="ee__row" data-rise>
            <div className="ee__photo">
              <img src={e.image} alt={e.alt} width="1800" height="1300" loading="lazy" decoding="async" />
              <span className="ee__num" aria-hidden="true">
                {num(i)}
              </span>
            </div>
            <div className="ee__body">
              <p className="ee__kicker">{EVENTS.kicker}</p>
              <h3 className="ee__row-title">{e.title}</h3>
              <p className="ee__row-text">{e.text}</p>
              <p className="ee__inc-label">{T.included}</p>
              <ul className="ee__inc">
                {e.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}

function Campaigns() {
  const { CAMPAIGNS } = useEventsContent()
  return (
    <section className="ec" id="campaigns" aria-labelledby="ec-title">
      <header className="ec__head">
        <p className="eyebrow eyebrow--center eyebrow--light" data-rise>
          {CAMPAIGNS.eyebrow}
        </p>
        <Title className="ec__title" id="ec-title" text={CAMPAIGNS.title} />
        <p className="ec__text" data-rise>
          {CAMPAIGNS.text}
        </p>
      </header>

      <ol className="ec__grid" data-rise-stagger>
        {CAMPAIGNS.items.map((c, i) => (
          <li key={c.id} id={c.id} className="ec__col">
            <div className="ec__col-top">
              <p className="eyebrow eyebrow--light ec__col-eyebrow">{c.eyebrow}</p>
              <span className="ec__num" aria-hidden="true">
                {num(i)}
              </span>
            </div>
            <h3 className="ec__col-title">{c.title}</h3>
            <p className="ec__col-text">{c.text}</p>
            <ul className="ec__checks">
              {c.checks.map((x) => (
                <li key={x}>
                  <span className="ec__tick" aria-hidden="true">
                    <Check size={14} strokeWidth={2} />
                  </span>
                  {x}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </section>
  )
}

function Closing() {
  const { CLOSING } = useEventsContent()
  return (
    <section className="eq" id="closing" aria-labelledby="eq-quote">
      <p className="eyebrow eyebrow--center" data-rise>
        {CLOSING.eyebrow}
      </p>
      <blockquote className="eq__quote" id="eq-quote" data-blur-words>
        {CLOSING.quote}
      </blockquote>
      <p className="eq__line" data-rise>
        {CLOSING.line}
      </p>
      <div className="eq__actions" data-rise>
        <Pill href={CLOSING.cta.href}>{CLOSING.cta.label}</Pill>
        <a href={CLOSING.link.href} className="leaf-link eq__link">
          {CLOSING.link.label}
        </a>
      </div>
    </section>
  )
}

function EventsPage() {
  const { PAGE_HEAD } = useEventsContent()
  const to = useLocalePath()

  return (
    <div className="app subpage events-page" data-ready="true">
      <Navbar page="events" />

      <main>
        <PageHead title={PAGE_HEAD.title} crumbs={PAGE_HEAD.crumbs} />
        <Events />
        <Campaigns />
        <Closing />
      </main>

      <Footer base={to('/')} />
    </div>
  )
}

export default EventsPage
