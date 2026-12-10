'use client'

/*
 * The site's action button: a pill with a round arrow badge.
 * On hover a circle of colour grows out from the pointer, the arrow flies
 * out to the top right while a second one comes in from the bottom left,
 * and the pill leans a little toward the pointer. Styles: ./actions.css.
 *
 *   <Pill href="#contact">Contact us</Pill>
 *   <Pill href="#contact" variant="ghost" className="plans__cta">Choose</Pill>
 *   <Pill as="button" type="submit">Send</Pill>
 */

const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
const finePointer = () => window.matchMedia('(hover: hover) and (pointer: fine)').matches

function onMove(e) {
  const el = e.currentTarget
  const r = el.getBoundingClientRect()
  const fx = e.clientX - r.left
  const fy = e.clientY - r.top
  el.style.setProperty('--fx', `${fx}px`)
  el.style.setProperty('--fy', `${fy}px`)
  if (reduced() || !finePointer()) return
  el.style.setProperty('--mx', `${((fx / r.width - 0.5) * 10).toFixed(2)}px`)
  el.style.setProperty('--my', `${((fy / r.height - 0.5) * 8).toFixed(2)}px`)
}

function onLeave(e) {
  e.currentTarget.style.setProperty('--mx', '0px')
  e.currentTarget.style.setProperty('--my', '0px')
}

export function PillArrow({ className }) {
  return (
    <svg className={className} viewBox="0 0 16 16" width="12" height="12" aria-hidden="true">
      <path
        d="M4.5 11.5l7-7M5.5 4.5h6v6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

/** the round badge with the two arrows (also usable on its own) */
export function PillDot({ className = '' }) {
  return (
    <span className={`pill__dot ${className}`.trim()} aria-hidden="true">
      <PillArrow className="pill__a1" />
      <PillArrow className="pill__a2" />
    </span>
  )
}

export default function Pill({ as: Tag = 'a', variant, className = '', children, ...rest }) {
  const cls = ['pill', variant && `pill--${variant}`, className].filter(Boolean).join(' ')
  return (
    <Tag className={cls} onPointerMove={onMove} onPointerLeave={onLeave} {...rest}>
      <span className="pill__label">{children}</span>
      <PillDot />
    </Tag>
  )
}
