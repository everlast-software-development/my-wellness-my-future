import { ArrowLeft, ArrowRight, Headphones } from 'lucide-react'
import Navbar from '../../components/Navbar/Navbar.jsx'
import Footer from '../../components/Footer/Footer.jsx'
import Pill from '../../components/ui/Pill.jsx'
import PageHead from '../shared/PageHead.jsx'
import { Title } from '../shared/bits.jsx'
import { POST, POST_CRUMBS } from './blogContent.js'
import { POSTS } from './posts.js'
import { PostCard, PostMeta, postHref, textProps } from './PostCard.jsx'
import './Blog.css'

/*
 * One template for every post (post.html?slug=…):
 *   head     the shared dark page head: the post's title, Home › Blog › title
 *   article  meta (category, date, reading time), the photo, the audio
 *            version when there is one, the body in a reading column
 *   nav      older / newer post
 *   related  three posts, same category first
 *   cta      a navy panel: "Book a consultation"
 * An unknown slug gets a short "post not found" with a way back.
 */

/** the slug in the URL, and its post (undefined if there's none) */
export function currentPost() {
  const slug = new URLSearchParams(window.location.search).get('slug')
  const index = POSTS.findIndex((p) => p.slug === slug)
  return { post: POSTS[index], index }
}

/* three more posts: the same category first, then the newest of the rest */
function related(post) {
  const others = POSTS.filter((p) => p.slug !== post.slug)
  const same = post.category ? others.filter((p) => p.category === post.category) : []
  return [...same, ...others.filter((p) => !same.includes(p))].slice(0, 3)
}

/* one block of a post's body */
function Block({ block }) {
  switch (block.type) {
    case 'h2':
      return <h2 className="pb__h2">{block.text}</h2>
    case 'h3':
      return <h3 className="pb__h3">{block.text}</h3>
    case 'quote':
      return (
        <blockquote className="pb__quote">
          <p>{block.text}</p>
        </blockquote>
      )
    case 'list': {
      const List = block.ordered ? 'ol' : 'ul'
      return (
        <List className={`pb__list${block.ordered ? ' pb__list--ordered' : ''}`}>
          {block.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </List>
      )
    }
    default:
      return <p className="pb__p">{block.text}</p>
  }
}

function Article({ post }) {
  const text = textProps(post)
  return (
    <article className="po" aria-labelledby="po-title">
      <div className="po__top" data-rise>
        <PostMeta post={post} linkCategory className="po__meta" />
        <figure className="po__photo">
          <img src={post.image} alt="" width="1800" height="1300" fetchPriority="high" decoding="async" />
        </figure>
      </div>

      <div className="po__column">
        {post.audio && (
          <div className="po__audio">
            <p className="po__audio-label">
              <Headphones size={18} strokeWidth={1.6} aria-hidden="true" />
              {POST.listen}
            </p>
            <audio controls preload="none" src={post.audio}>
              {POST.noAudio}
            </audio>
          </div>
        )}

        {/* an untranslated post on an Arabic page: say so, then the English */}
        {text.lang && POST.untranslated && <p className="po__note">{POST.untranslated}</p>}

        <div className="pb" {...text}>
          {post.body.map((b, i) => (
            <Block key={i} block={b} />
          ))}
        </div>

        <p className="po__back">
          <a className="leaf-link" href="/blog.html">
            {POST.back}
          </a>
        </p>
      </div>
    </article>
  )
}

/* older / newer: POSTS is newest first */
function PostNav({ index }) {
  const newer = POSTS[index - 1]
  const older = POSTS[index + 1]
  if (!newer && !older) return null
  return (
    <nav className="pn" aria-label={POST.nav}>
      {older ? (
        <a className="pn__link pn__link--older" href={postHref(older.slug)}>
          <span className="pn__dir">
            <ArrowLeft size={16} strokeWidth={1.75} aria-hidden="true" />
            {POST.older}
          </span>
          <span className="pn__title" {...textProps(older)}>
            {older.title}
          </span>
        </a>
      ) : (
        <span />
      )}
      {newer && (
        <a className="pn__link pn__link--newer" href={postHref(newer.slug)}>
          <span className="pn__dir">
            {POST.newer}
            <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
          </span>
          <span className="pn__title" {...textProps(newer)}>
            {newer.title}
          </span>
        </a>
      )}
    </nav>
  )
}

function Related({ post }) {
  return (
    <section className="pr" aria-labelledby="pr-title">
      <p className="eyebrow" data-rise>
        {POST.related.eyebrow}
      </p>
      <Title className="pr__title" id="pr-title" text={POST.related.title} data-blur-words />
      <ul className="bl__grid pr__grid" data-rise-stagger>
        {related(post).map((p) => (
          <li key={p.slug}>
            <PostCard post={p} />
          </li>
        ))}
      </ul>
    </section>
  )
}

function Cta() {
  return (
    <section className="pcta" aria-labelledby="pcta-title">
      <p className="eyebrow eyebrow--center eyebrow--light" data-rise>
        {POST.cta.eyebrow}
      </p>
      <Title className="pcta__title" id="pcta-title" text={POST.cta.title} />
      <p className="pcta__text" data-rise>
        {POST.cta.text}
      </p>
      <Pill href={POST.cta.href} variant="light" className="pcta__cta">
        {POST.cta.label}
      </Pill>
    </section>
  )
}

function NotFound() {
  return (
    <section className="pnf" aria-labelledby="pnf-text">
      <p className="pnf__text" id="pnf-text">
        {POST.notFound.text}
      </p>
      <Pill href="/blog.html" variant="ghost">
        {POST.notFound.back}
      </Pill>
    </section>
  )
}

function PostPage() {
  const { post, index } = currentPost()
  // an English title on an Arabic page keeps its own direction
  const title = post ? <span {...textProps(post)} id="po-title">{post.title}</span> : POST.notFound.title
  const crumb = post ? <span {...textProps(post)}>{post.title}</span> : POST.notFound.title

  return (
    <div className="app subpage blog-page post-page" data-ready="true">
      <Navbar page="blog" />

      <main>
        <PageHead title={title} crumbs={[...POST_CRUMBS, { label: crumb }]} />
        {post ? (
          <>
            <Article post={post} />
            <PostNav index={index} />
            <Related post={post} />
            <Cta />
          </>
        ) : (
          <NotFound />
        )}
      </main>

      <Footer base="/" />
    </div>
  )
}

export default PostPage
