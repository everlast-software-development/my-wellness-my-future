'use client'

import { useEffect, useId, useRef, useState } from 'react'
import { MessagesSquare, Phone, Plus } from 'lucide-react'
import Pill from '../ui/Pill.jsx'
import { useContent, useLocalePath } from '../../i18n/LangProvider.jsx'
import { PATHS } from '../../site/paths.js'
import { useFaqContent } from './faqContent.js'
import { useFooterContent } from '../Footer/footerContent.js'
import './Faq.css'

const COPY = {
  en: {
    eyebrow: 'FAQs',
    title: ['Everything you need to know ', 'before starting your journey'],
    contactTitle: 'Still have questions?',
    contactText: 'Our team is happy to help you find the right program.',
    contact: 'Contact us',
    call: 'Call',
  },
  ar: {
    eyebrow: 'الأسئلة الشائعة',
    title: ['كل ما تحتاج إلى معرفته ', 'قبل أن تبدأ رحلتك'],
    contactTitle: 'ما زالت لديك أسئلة؟',
    contactText: 'يسعد فريقنا مساعدتك في اختيار البرنامج المناسب لك.',
    contact: 'تواصل معنا',
    call: 'اتصل',
  },
}

/*
 * FAQs — the photo fills the section behind a navy tint.
 * Left: heading, short intro and the contact prompt.
 * Right: frosted-glass accordion; one answer open at a time (the first
 * starts open), answers slide open smoothly.
 */
function Faq() {
  const T = useContent(COPY.en, COPY.ar)
  const to = useLocalePath()
  const { CONTACT } = useFooterContent()
  const { FAQS } = useFaqContent()
  const [open, setOpen] = useState(0)
  const baseId = useId()
  const listRef = useRef(null)
  const [listHeight, setListHeight] = useState()

  // Reserve room for the longest answer, so opening / switching questions
  // never changes the section's height (nothing below it jumps).
  useEffect(() => {
    const list = listRef.current
    const measure = () => {
      const answers = [...list.querySelectorAll('.faq__a-inner')]
      const currentOpen = answers.reduce((sum, el) => sum + el.offsetHeight, 0)
      const longest = Math.max(...answers.map((el) => el.scrollHeight))
      setListHeight(list.scrollHeight - currentOpen + longest)
    }
    let frame
    const remeasure = () => {
      cancelAnimationFrame(frame)
      setListHeight(undefined) // let it size naturally, then measure
      frame = requestAnimationFrame(() => requestAnimationFrame(measure))
    }
    remeasure()
    // (not `document.fonts.ready`: just reading it forces a page layout)
    document.fonts?.addEventListener('loadingdone', remeasure)
    window.addEventListener('resize', remeasure)
    return () => {
      cancelAnimationFrame(frame)
      document.fonts?.removeEventListener('loadingdone', remeasure)
      window.removeEventListener('resize', remeasure)
    }
    // measured with the first answer open (the resting state); widths only
    // change on resize, which re-measures
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <section className="faq" id="faq" aria-labelledby="faq-title">
      <img
        className="faq__bg"
        src="/faq/faq-bg.webp"
        alt=""
        width="1600"
        height="1067"
        loading="lazy"
        decoding="async"
      />
      <div className="faq__tint" aria-hidden="true" />

      <div className="faq__inner">
        <div className="faq__intro">
          <p className="eyebrow">{T.eyebrow}</p>
          <h2 className="faq__title" id="faq-title">
            {T.title[0]}
            <em>{T.title[1]}</em>
          </h2>

          {/* the one navy card here: someone to talk to */}
          <div className="faq__contact">
            <span className="faq__contact-icon" aria-hidden="true">
              <MessagesSquare size={22} strokeWidth={1.5} />
            </span>
            <p className="faq__contact-title">{T.contactTitle}</p>
            <p className="faq__contact-text">{T.contactText}</p>
            <div className="faq__contact-actions">
              <Pill variant="light" href={to(PATHS.contact)} className="faq__contact-button">
                {T.contact}
              </Pill>
              <a className="leaf-link faq__call" href={CONTACT.phoneHref}>
                <Phone size={15} strokeWidth={1.75} aria-hidden="true" />
                <span>
                  {T.call} <bdi dir="ltr">{CONTACT.phone}</bdi>
                </span>
              </a>
            </div>
          </div>
        </div>

        <ul className="faq__list" ref={listRef} style={{ minHeight: listHeight }}>
          {FAQS.map((item, i) => {
            const isOpen = open === i
            const qId = `${baseId}-q${i}`
            const aId = `${baseId}-a${i}`
            return (
              <li key={item.q} className={`faq__item${isOpen ? ' is-open' : ''}`}>
                <h3 className="faq__q">
                  <button
                    type="button"
                    id={qId}
                    aria-expanded={isOpen}
                    aria-controls={aId}
                    onClick={() => setOpen(isOpen ? -1 : i)}
                  >
                    <span className="faq__num" aria-hidden="true">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className="faq__q-text">{item.q}</span>
                    <span className="faq__toggle" aria-hidden="true">
                      <Plus size={18} strokeWidth={2} />
                    </span>
                  </button>
                </h3>
                <div className="faq__a" id={aId} role="region" aria-labelledby={qId}>
                  <div className="faq__a-inner">
                    <p>{item.a}</p>
                  </div>
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

export default Faq
