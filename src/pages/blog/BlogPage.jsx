import { useEffect, useRef, useState } from 'react'
import Navbar from '../../components/Navbar/Navbar.jsx'
import Footer from '../../components/Footer/Footer.jsx'
import Pill from '../../components/ui/Pill.jsx'
import PageHead from '../shared/PageHead.jsx'
import { Title } from '../shared/bits.jsx'
import { CATEGORIES, CATEGORY_SHORT, LISTING, PAGE_HEAD } from './blogContent.js'
import { POSTS } from './posts.js'
import { PostCard, PostMeta, postHref, textProps } from './PostCard.jsx'
import './Blog.css'

/*
 * The blog (blog.html):
 *   head      the shared dark page head (title + breadcrumb)
 *   intro     eyebrow, title, one line
 *   featured  the newest post, large (only with no filter on)
 *   filter    one toggle per wellness category that has posts
 *   grid      the other posts as cards, 9 at a time ("Load more")
 * Then the shared footer. The filter is kept in the URL (?category=),
 * so a filtered view can be shared or come back to.
 */

const PAGE = 9

// the categories that have posts, in the site's order
const FILTERS = Object.keys(CATEGORIES).filter((id) => POSTS.some((p) => p.category === id))

function readFilter() {
  const c = new URLSearchParams(window.location.search).get('category')
  return FILTERS.includes(c) ? c : 'all'
}

function Featured({ post }) {
  const href = postHref(post.slug)
  const text = textProps(post)
  return (
    <article className="bf" data-rise>
      <a className="bf__photo" href={href} tabIndex={-1} aria-hidden="true">
        <img src={post.image} alt="" width="1800" height="1300" fetchPriority="high" decoding="async" />
      </a>
      <div className="bf__body">
        <p className="eyebrow">{LISTING.featured}</p>
        <PostMeta post={post} />
        <h2 className="bf__title" {...text}>
          <a href={href}>{post.title}</a>
        </h2>
        <p className="bf__excerpt" {...text}>
          {post.excerpt}
        </p>
        <Pill href={href} className="bf__cta">
          {LISTING.read}
        </Pill>
      </div>
    </article>
  )
}

function Listing() {
  const [filter, setFilter] = useState(readFilter)
  const [count, setCount] = useState(PAGE)
  // after "Load more", focus moves to the first new card's link
  const focusFrom = useRef(-1)
  const links = useRef([])

  const all = filter === 'all'
  const featured = all ? POSTS[0] : null
  const list = all ? POSTS.slice(1) : POSTS.filter((p) => p.category === filter)
  const shown = list.slice(0, count)

  useEffect(() => {
    if (focusFrom.current < 0) return
    links.current[focusFrom.current]?.focus()
    focusFrom.current = -1
  }, [count])

  function choose(id) {
    setFilter(id)
    setCount(PAGE)
    const url = new URL(window.location.href)
    if (id === 'all') url.searchParams.delete('category')
    else url.searchParams.set('category', id)
    window.history.replaceState(null, '', url)
  }

  function more() {
    focusFrom.current = count
    setCount((c) => c + PAGE)
  }

  return (
    <section className="bl" id="posts" aria-labelledby="bl-title">
      <header className="bl__head">
        <p className="eyebrow" data-rise>
          {LISTING.eyebrow}
        </p>
        <Title className="bl__title" id="bl-title" text={LISTING.title} data-blur-words />
        <p className="bl__text" data-rise>
          {LISTING.text}
        </p>
      </header>

      {featured && <Featured post={featured} />}

      <div className="bl__filters" role="group" aria-label={LISTING.filterLabel}>
        {['all', ...FILTERS].map((id) => (
          <button key={id} type="button" className="bl__filter" aria-pressed={filter === id} onClick={() => choose(id)}>
            {id === 'all' ? LISTING.all : CATEGORY_SHORT[id]}
          </button>
        ))}
      </div>

      <p className="bl__count" aria-live="polite">
        {list.length ? LISTING.showing(shown.length, list.length) : LISTING.empty}
      </p>

      <ul className="bl__grid">
        {shown.map((post, i) => (
          <li key={post.slug}>
            <PostCard post={post} linkRef={(el) => (links.current[i] = el)} />
          </li>
        ))}
      </ul>

      {shown.length < list.length && (
        <div className="bl__more">
          <Pill as="button" type="button" variant="ghost" onClick={more}>
            {LISTING.loadMore}
          </Pill>
        </div>
      )}
    </section>
  )
}

function BlogPage() {
  return (
    <div className="app subpage blog-page" data-ready="true">
      <Navbar page="blog" />

      <main>
        <PageHead title={PAGE_HEAD.title} crumbs={PAGE_HEAD.crumbs} />
        <Listing />
      </main>

      <Footer base="/" />
    </div>
  )
}

export default BlogPage
