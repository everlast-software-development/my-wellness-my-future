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
import ContactPage from './ContactPage.jsx'
import { initCurtain, liftCurtain, markIntroSeen } from '../../transition/curtain.js'
import { isAr } from '../../i18n/lang.js'

if (isAr) {
  document.title = 'تواصل معنا — صحتي مستقبلي'
  document
    .querySelector('meta[name="description"]')
    ?.setAttribute('content', 'تواصل مع «صحتي – مستقبلي» في أبوظبي: أرسل لنا رسالة، أو اتصل بنا، أو زرنا في 446 شارع الخليج العربي، البطين. نحن هنا لنصغي إليك.')
}

// opening the site here counts as the visit's start: no intro on the
// home page afterwards
markIntroSeen()

/*
 * Entry for contact.html. No intro loader here: the page shows at once,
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

  return <ContactPage />
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Root />
  </StrictMode>,
)
