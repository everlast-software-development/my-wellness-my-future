import { useCallback, useEffect, useState } from 'react'
import Preloader from './components/Preloader/Preloader.jsx'
import Navbar from './components/Navbar/Navbar.jsx'
import Hero from './components/Hero/Hero.jsx'
import useHeroAssets from './hooks/useHeroAssets.js'
import { initCurtain, introSeen, liftCurtain, markIntroSeen } from './transition/curtain.js'

// the intro loader plays on the first page of a visit only
const SKIP_INTRO = introSeen()

// All stylesheets stay in the main bundle, in cascade order. The sections
// are loaded lazily below, but their CSS must still come before the theme
// layers (light / fit-screen / glass).
import './components/ui/actions.css' // default buttons + links (sections tune them)
import './components/Navbar/Navbar.css'
import './components/Hero/Hero.css'
import './components/Approach/Approach.css'
import './components/Services/Services.css'
import './components/Testimonials/Testimonials.css'
import './components/Membership/Membership.css'
import './components/Faq/Faq.css'
import './components/Footer/Footer.css'
import './light.css' // cream pages: testimonials, membership, FAQ
import './fit-screen.css' // one screen per section
import './glass.css' // glass on the dark footer
import 'lenis/dist/lenis.css'
import './motion/motion.css'

/*
 * Everything below the hero, in page order. Each is its own small chunk:
 * they all start downloading at once, then mount one per frame while the
 * intro logo draws, so no single main-thread task is long enough to make
 * the drawing stutter.
 */
const SECTIONS = [
  () => import('./components/Approach/Intro.jsx'), // statement + drifting photos
  () => import('./components/Services/Services.jsx'), // "How we care" row
  () => import('./components/Approach/Approach.jsx'), // promise (with mission + vision)
  () => import('./components/Testimonials/Testimonials.jsx'),
  () => import('./components/Membership/Membership.jsx'),
  () => import('./components/Faq/Faq.jsx'),
  () => import('./components/Footer/Footer.jsx'),
]
const FOOTER = SECTIONS.length - 1

const nextFrame = () => new Promise((r) => requestAnimationFrame(() => setTimeout(r, 0)))

function useProgressiveSections() {
  const [sections, setSections] = useState([])

  useEffect(() => {
    let cancelled = false
    const pending = SECTIONS.map((load) => load()) // download in parallel
    ;(async () => {
      for (const p of pending) {
        const mod = await p
        await nextFrame() // one section per task
        if (cancelled) return
        setSections((prev) => [...prev, mod.default])
      }
    })()
    return () => {
      cancelled = true
    }
  }, [])

  return { sections, allMounted: sections.length === SECTIONS.length }
}

function App() {
  const { progress, ready: loaded, markVideoReady } = useHeroAssets()
  const { sections, allMounted } = useProgressiveSections()

  // GSAP + Lenis + scroll animations: fetched once the logo has drawn
  // (or straight away when there's no intro)
  const [motion, setMotion] = useState(null)
  const onDrawn = useCallback(() => {
    import('./motion/runtime.js').then((m) => setMotion(m))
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
    // before the curtain lifts
    const target = location.hash && document.querySelector(location.hash)
    if (target) {
      if (window.__lenis) window.__lenis.scrollTo(target, { immediate: true, force: true })
      else target.scrollIntoView()
    }
    liftCurtain()
    return stop
  }, [ready, motion])

  // no scrolling while the loader is up
  useEffect(() => {
    document.body.style.overflow = ready ? '' : 'hidden'
  }, [ready])

  const mainSections = sections.slice(0, FOOTER)
  const Footer = sections[FOOTER]

  return (
    <>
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
          {mainSections.map((Section, i) => (
            <Section key={i} />
          ))}
        </main>
        {Footer && <Footer />}
      </div>
    </>
  )
}

export default App
