'use client'

import { useEffect } from 'react'
import { initCurtain, liftCurtain, markIntroSeen } from '../transition/curtain.js'
// shared styles, in the same cascade order as the home page
import '../components/ui/actions.css'
import '../components/Navbar/Navbar.css'
import '../components/Footer/Footer.css'
import '../glass.css'
import 'lenis/dist/lenis.css'
import '../motion/motion.css'

/*
 * Every page but the home page: no intro loader, the page shows at once,
 * then the motion runtime (smooth scroll + reveals) loads in the
 * background — the same runtime as the home page, without the hero.
 */
export default function PageShell({ children }) {
  useEffect(() => {
    // opening the site here counts as the visit's start: no intro on the
    // home page afterwards
    markIntroSeen()
    // links to the other pages: the curtain transition
    return initCurtain()
  }, [])

  useEffect(() => {
    let stop = null
    let cancelled = false
    import('../motion/runtime.js').then((m) => {
      if (cancelled) return
      stop = m.startMotion({ hero: false })
      liftCurtain() // built and measured: reveal the page
    })
    return () => {
      cancelled = true
      stop?.()
    }
  }, [])

  return children
}
