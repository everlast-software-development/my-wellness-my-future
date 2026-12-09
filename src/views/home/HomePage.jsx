'use client'

import { useCallback, useEffect, useState } from 'react'
import Preloader, { BootMarkup } from '../../components/Preloader/Preloader.jsx'
import Navbar from '../../components/Navbar/Navbar.jsx'
import Hero from '../../components/Hero/Hero.jsx'
import Intro from '../../components/Approach/Intro.jsx'
import Services from '../../components/Services/Services.jsx'
import Approach from '../../components/Approach/Approach.jsx'
import Testimonials from '../../components/Testimonials/Testimonials.jsx'
import Membership from '../../components/Membership/Membership.jsx'
import Faq from '../../components/Faq/Faq.jsx'
import Footer from '../../components/Footer/Footer.jsx'
import useHeroAssets from '../../hooks/useHeroAssets.js'
import { initCurtain, introSeen, liftCurtain, markIntroSeen } from '../../transition/curtain.js'

// the intro loader plays on the first page of a visit only (curtain-boot.js
// marks the page before it paints). Read in the browser only: while the
// page is pre-rendered there is no visit yet. It changes nothing in the
// markup (Preloader renders nothing), so the two never disagree.
const SKIP_INTRO = typeof document !== 'undefined' && introSeen()

// Stylesheets in cascade order: the sections' own CSS must come before the
// theme layers (light / fit-screen / glass).
import '../../components/ui/actions.css' // default buttons + links (sections tune them)
import '../../components/Navbar/Navbar.css'
import '../../components/Hero/Hero.css'
import '../../components/Approach/Approach.css'
import '../../components/Services/Services.css'
import '../../components/Testimonials/Testimonials.css'
import '../../components/Membership/Membership.css'
import '../../components/Faq/Faq.css'
import '../../components/Footer/Footer.css'
import '../../light.css' // cream pages: testimonials, membership, FAQ
import '../../fit-screen.css' // one screen per section
import '../../glass.css' // glass on the dark footer
import 'lenis/dist/lenis.css'
import '../../motion/motion.css'

/*
 * The home page. Every section is in the page's HTML (pre-rendered), so
 * it reads and indexes without JavaScript; the intro loader covers the
 * page while the browser makes it interactive and the motion is built.
 */
function HomePage() {
  const { progress, ready: loaded, markVideoReady } = useHeroAssets()
  // all sections are rendered with the page (they used to mount one by one)
  const allMounted = true

  // GSAP + Lenis + scroll animations: fetched once the logo has drawn
  // (or straight away when there's no intro)
  const [motion, setMotion] = useState(null)
  const onDrawn = useCallback(() => {
    import('../../motion/runtime.js').then((m) => setMotion(m))
  }, [])

  // the page "starts" when the overlay lifts
  const [ready, setReady] = useState(false)
  const onReveal = useCallback(() => {
    markIntroSeen()
    setReady(true)
  }, [])

  // links to the other pages: the curtain transition
  useEffect(() => initCurtain(), [])

  // no intro: drop the loader markup, start as soon as the page is built
  useEffect(() => {
    if (!SKIP_INTRO) return
    document.getElementById('boot')?.remove()
    onDrawn()
  }, [onDrawn])
  useEffect(() => {
    if (SKIP_INTRO && allMounted && motion) setReady(true)
  }, [allMounted, motion])

  useEffect(() => {
    if (!ready || !motion) return
    const stop = motion.startMotion()
    // arrived with a #section (e.g. from the About page's menu): go there
    // before the curtain lifts. curtain-boot.js kept the hash aside so the
    // browser wouldn't jump there mid-load; put it back in the address.
    const hash = window.__pendingHash || location.hash
    window.__pendingHash = null
    const target = hash && document.querySelector(hash)
    let unhold = () => {}
    if (target) {
      const align = () => {
        const lenis = window.__lenis
        if (!lenis) return target.scrollIntoView()
        // Lenis caches the scroll limit: re-measure first, or a section near
        // the bottom gets clamped short of its place
        lenis.resize()
        lenis.scrollTo(target, { immediate: true, force: true })
      }
      align()
      if (location.hash !== hash) history.replaceState(history.state, '', location.pathname + location.search + hash)
      // images decoding and the on-load ScrollTrigger refresh grow the page
      // above the target: stay on it while it settles, until the user scrolls
      const ro = new ResizeObserver(align)
      ro.observe(document.body)
      const inputs = ['wheel', 'touchstart', 'keydown', 'pointerdown']
      const timer = setTimeout(() => unhold(), 4000)
      unhold = () => {
        ro.disconnect()
        clearTimeout(timer)
        inputs.forEach((e) => window.removeEventListener(e, unhold))
      }
      inputs.forEach((e) => window.addEventListener(e, unhold, { passive: true }))
    }
    liftCurtain()
    return () => {
      unhold()
      stop()
    }
  }, [ready, motion])

  // no scrolling while the loader is up
  useEffect(() => {
    document.body.style.overflow = ready ? '' : 'hidden'
  }, [ready])

  return (
    <>
      {/* the intro loader: painted from the HTML, before any JavaScript */}
      <BootMarkup />
      {!SKIP_INTRO && (
        <Preloader
          progress={progress}
          ready={loaded && allMounted && !!motion}
          onDrawn={onDrawn}
          onReveal={onReveal}
        />
      )}

      {/* The page renders (and loads) behind the loader; its entrance
          animations are held until data-ready flips to true. */}
      <div className="app" data-ready={ready}>
        <Navbar sectionsReady={allMounted} />
        <main>
          <Hero onReady={markVideoReady} />
          <Intro /> {/* statement + drifting photos */}
          <Services /> {/* "How we care" row */}
          <Approach /> {/* promise (with mission + vision) */}
          <Testimonials />
          <Membership />
          <Faq />
        </main>
        <Footer />
      </div>
    </>
  )
}

export default HomePage
