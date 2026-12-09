import { StrictMode, useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import '../../index.css'
// shared styles, in the same cascade order as the home page (App.jsx)
import '../../components/ui/actions.css'
import '../../components/Navbar/Navbar.css'
import '../../components/Footer/Footer.css'
import '../../glass.css'
import 'lenis/dist/lenis.css'
import '../../motion/motion.css'
import DimensionPage from './DimensionPage.jsx'
import { initCurtain, liftCurtain, markIntroSeen } from '../../transition/curtain.js'
import { isAr } from '../../i18n/lang.js'

/*
 * Mounts a dimension page (physical-wellness.html, …) with its content.
 * Like the other inner pages: no intro loader, the page shows at once,
 * then the motion runtime (smooth scroll + reveals) loads in the background.
 */
function Root({ content }) {
  // links to the other pages: the curtain transition
  useEffect(() => initCurtain(), [])

  useEffect(() => {
    let stop = null
    let cancelled = false
    import('../../motion/runtime.js').then((m) => {
      if (cancelled) return
      stop = m.startMotion({ hero: false })
      liftCurtain() // built and measured: reveal the page
    })
    return () => {
      cancelled = true
      stop?.()
    }
  }, [])

  return <DimensionPage content={content} />
}

export function mountDimension(content) {
  // opening the site here counts as the visit's start: no intro on the
  // home page afterwards
  markIntroSeen()

  if (isAr) {
    document.title = `${content.name} — صحتي مستقبلي`
    document.querySelector('meta[name="description"]')?.setAttribute('content', content.definition.lead)
  }

  createRoot(document.getElementById('root')).render(
    <StrictMode>
      <Root content={content} />
    </StrictMode>,
  )
}
