'use client'

import { useEffect, useRef, useState } from 'react'
import { Check, ShieldCheck } from 'lucide-react'
import Pill from '../ui/Pill.jsx'
import { useContent } from '../../i18n/LangProvider.jsx'
import { useMembershipContent } from './membershipContent.js'
import './Membership.css'

const COPY = {
  en: {
    eyebrow: 'Go deeper',
    title: ['Prioritize your healing with ', 'flexible therapy plans'],
    lead: 'Our membership options are built to support your well-being at every stage.',
    billing: 'Billing period',
    monthly: 'Monthly',
    yearly: 'Yearly',
    ideal: 'Ideal for: ',
    free: 'Free',
    perMonth: 'AED / month',
    perYear: 'AED / year',
    secure: 'Secure payments guaranteed',
    benefits: 'Benefits',
  },
  ar: {
    eyebrow: 'تعمّق أكثر',
    title: ['اجعل تعافيك أولوية مع ', 'خطط علاجية مرنة'],
    lead: 'صُمّمت خيارات العضوية لدينا لتدعم رفاهك في كل مرحلة.',
    billing: 'فترة الدفع',
    monthly: 'شهري',
    yearly: 'سنوي',
    ideal: 'الفئة المستهدفة: ',
    free: 'مجانًا',
    perMonth: 'درهم / شهريًا',
    perYear: 'درهم / سنويًا',
    secure: 'مدفوعات آمنة ومضمونة',
    benefits: 'المزايا',
  },
}

/*
 * Membership / subscription plans — dark section with three plan cards
 * (Premium highlighted) and a monthly / yearly billing switch.
 */
function Membership() {
  const T = useContent(COPY.en, COPY.ar)
  const { PLANS } = useMembershipContent()
  const [billing, setBilling] = useState('monthly')


  return (
    <section className="plans" id="membership" aria-labelledby="plans-title">
      <div className="plans__inner">
        <header className="plans__head">
          <p className="eyebrow eyebrow--center plans__eyebrow" data-reveal>
            {T.eyebrow}
          </p>
          <h2 className="plans__title" id="plans-title" data-reveal>
            {T.title[0]}
            <em>{T.title[1]}</em>
          </h2>
          <p className="plans__lead" data-reveal>
            {T.lead}
          </p>

          <div className="plans__switch" role="group" aria-label={T.billing} data-reveal>
            <span className="plans__switch-thumb" data-billing={billing} aria-hidden="true" />
            {['monthly', 'yearly'].map((b) => (
              <button
                key={b}
                type="button"
                className="plans__switch-option"
                aria-pressed={billing === b}
                onClick={() => setBilling(b)}
              >
                {b === 'monthly' ? T.monthly : T.yearly}
              </button>
            ))}
          </div>
        </header>

        <div className="plans__grid m-swipe">
          {PLANS.map((plan) => {
            const price = plan[billing]
            return (
              <article
                key={plan.id}
                className={`plans__card${plan.featured ? ' plans__card--featured' : ''}`}
                data-reveal
              >
                <h3 className="plans__name">{plan.name}</h3>
                <p className="plans__ideal">{T.ideal}
                  {plan.idealFor}</p>

                {/* key change re-runs the little fade when the billing period switches */}
                <p className="plans__price">
                  {price === 0 ? (
                    <span className="plans__amount">{T.free}</span>
                  ) : (
                    <>
                      <AnimatedPrice value={price} longest={Math.max(plan.monthly, plan.yearly)} />
                      <span className="plans__currency" key={billing}>
                        {billing === 'monthly' ? T.perMonth : T.perYear}
                      </span>
                    </>
                  )}
                </p>

                <Pill href="#contact" variant="ghost" className="plans__cta">
                  {plan.cta}
                </Pill>

                <p className="plans__secure">
                  <ShieldCheck size={16} strokeWidth={1.75} aria-hidden="true" />
                  {T.secure}
                </p>

                <h4 className="plans__benefits-title">{T.benefits}</h4>
                <ul className="plans__benefits">
                  {plan.benefits.map((b) => (
                    <li key={b}>
                      <span className="plans__check" aria-hidden="true">
                        <Check size={13} strokeWidth={2.5} />
                      </span>
                      {b}
                    </li>
                  ))}
                </ul>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/*
 * Price that counts to its new value when the billing period changes.
 * Digits are tabular and the box reserves room for the longest price, so
 * nothing around it moves while it counts.
 */
// room for the longest price: tabular digits ≈ 0.6em, a comma ≈ 0.25em
const priceWidth = (n) => {
  const s = n.toLocaleString('en-US')
  const commas = (s.match(/,/g) || []).length
  return `${(s.length - commas) * 0.6 + commas * 0.25}em`
}

function AnimatedPrice({ value, longest }) {
  const ref = useRef(null)
  const shown = useRef(value)

  useEffect(() => {
    const el = ref.current
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const state = { n: shown.current }
    let tween = null
    let cancelled = false
    // GSAP is lazy-loaded (it is not needed to first paint the page)
    import('gsap').then(({ gsap }) => {
      if (cancelled) return
      tween = gsap.to(state, {
        n: value,
        duration: reduce ? 0 : 0.9,
        ease: 'power3.out',
        onUpdate: () => {
          el.textContent = Math.round(state.n).toLocaleString('en-US')
        },
        onComplete: () => {
          shown.current = value
        },
      })
      if (!reduce && value !== shown.current) {
        gsap.fromTo(el, { yPercent: 12, opacity: 0.4 }, { yPercent: 0, opacity: 1, duration: 0.6, ease: 'power3.out' })
      }
    })
    return () => {
      cancelled = true
      tween?.kill()
      shown.current = value
    }
  }, [value])

  return (
    <span
      className="plans__amount plans__amount--num"
      ref={ref}
      style={{ minWidth: priceWidth(longest) }}
    >
      {value.toLocaleString('en-US')}
    </span>
  )
}

export default Membership
