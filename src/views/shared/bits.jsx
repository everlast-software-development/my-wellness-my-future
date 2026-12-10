'use client'

import { useEffect, useRef, useState } from 'react'

/*
 * Small pieces shared by the inner pages.
 */

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/* "Services designed for *Emirati employees*" → text + italic accent */
export function Title({ text, as: Tag = 'h2', ...rest }) {
  const [lead, accent, tail] = text.split(/\*(.+?)\*/)
  return (
    <Tag {...rest}>
      {lead}
      {accent && <em>{accent}</em>}
      {tail}
    </Tag>
  )
}

/** true once the element has been `threshold` on screen (at once with reduced motion) */
export function useSeen(threshold = 0.5) {
  const ref = useRef(null)
  const [seen, setSeen] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (reducedMotion()) {
      setSeen(true)
      return
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e?.isIntersecting) return
        io.disconnect()
        setSeen(true)
      },
      { threshold },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [threshold])
  return [ref, seen]
}

/* counts up to `value` once it's on screen (straight to it with reduced motion) */
export function CountUp({ value, suffix = '', duration = 1600 }) {
  const [ref, seen] = useSeen(0.6)
  const [n, setN] = useState(value)
  useEffect(() => {
    if (reducedMotion()) return
    if (!seen) {
      setN(0)
      return
    }
    let raf = 0
    const t0 = performance.now()
    const step = (now) => {
      const t = Math.min(1, (now - t0) / duration)
      setN(Math.round(value * (1 - Math.pow(1 - t, 3))))
      if (t < 1) raf = requestAnimationFrame(step)
    }
    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [seen, value, duration])
  return (
    <span ref={ref}>
      {n}
      {suffix}
    </span>
  )
}
