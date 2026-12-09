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
import AboutPage from './AboutPage.jsx'
import { initCurtain, liftCurtain, markIntroSeen } from '../../transition/curtain.js'
import { isAr } from '../../i18n/lang.js'

// the Arabic page's title and description (the html has the English)
if (isAr) {
  document.title = 'من نحن — صحتي مستقبلي'
  document.querySelector('meta[name="description"]')?.setAttribute(
    'content',
    'من نحن: مجتمع متنامٍ تأسّس بالشراكة مع مركز إيفرلاست ويلنس الطبي في أبوظبي، يمكّن المرأة من الإمساك بزمام عافيتها.',
  )
}

// opening the site here counts as the visit's start: no intro on the
// home page afterwards
markIntroSeen()

/*
 * Entry for about.html. No intro loader here: the page shows at once,
 * then the motion runtime (smooth scroll + reveals) loads in the
 * background — the same runtime as the home page, without the hero.
 */
function Root() {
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

  return <AboutPage />
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Root />
  </StrictMode>,
)
