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
import PostPage, { currentPost } from './PostPage.jsx'
import { META } from './blogContent.js'
import { initCurtain, liftCurtain, markIntroSeen } from '../../transition/curtain.js'

// opening the site here counts as the visit's start: no intro on the
// home page afterwards
markIntroSeen()

// one template for every post: the title and description are the post's
// own, in the page's language
{
  const { post } = currentPost()
  document.title = post ? META.postTitle(post.title) : META.notFoundTitle
  if (post) document.querySelector('meta[name="description"]')?.setAttribute('content', post.excerpt)
}

/*
 * Entry for post.html (?slug=…). No intro loader here: the page shows at once,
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

  return <PostPage />
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Root />
  </StrictMode>,
)
