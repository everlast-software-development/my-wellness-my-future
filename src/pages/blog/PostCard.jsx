import { isAr } from '../../i18n/lang.js'
import { CATEGORIES, formatDate, LISTING, readingTime } from './blogContent.js'

/*
 * Pieces shared by the blog listing (BlogPage) and the post page
 * (PostPage): links, reading time, the meta line and the post card.
 */

/** the post page for a slug (one template, post.html, for every post) */
export const postHref = (slug) => `/post.html?slug=${encodeURIComponent(slug)}`

/** the dimension page a category id belongs to */
export const categoryHref = (id) => `/${id}-wellness.html`

/** minutes to read the body, at about 200 words a minute */
export function minutes(post) {
  const text = post.body.map((b) => (b.items ? b.items.join(' ') : b.text)).join(' ')
  return Math.max(1, Math.round(text.split(/\s+/).filter(Boolean).length / 200))
}

/** on Arabic pages, a post that isn't translated yet is marked as English, left to right */
export const textProps = (post) => (isAr && post.lang === 'en' ? { lang: 'en', dir: 'ltr' } : {})

/* category · date · reading time */
export function PostMeta({ post, linkCategory = false, className = '' }) {
  const label = post.category && CATEGORIES[post.category]
  return (
    <p className={`pmeta ${className}`.trim()}>
      {label &&
        (linkCategory ? (
          <a className="pmeta__chip" href={categoryHref(post.category)}>
            {label}
          </a>
        ) : (
          <span className="pmeta__chip">{label}</span>
        ))}
      {/* date and reading time wrap together */}
      <span className="pmeta__when">
        <time dateTime={post.date}>{formatDate(post.date)}</time>
        <span className="pmeta__time">{readingTime(minutes(post))}</span>
      </span>
    </p>
  )
}

/* a card: photo, meta, title, excerpt, "Read more" */
export function PostCard({ post, as: Heading = 'h3', linkRef }) {
  const href = postHref(post.slug)
  const text = textProps(post)
  return (
    <article className="pc">
      {/* the photo repeats the title link: out of the tab order */}
      <a className="pc__photo" href={href} tabIndex={-1} aria-hidden="true">
        <img src={post.image} alt="" width="1800" height="1300" loading="lazy" decoding="async" />
      </a>
      <div className="pc__body">
        <PostMeta post={post} />
        <Heading className="pc__title" {...text}>
          <a href={href} ref={linkRef}>
            {post.title}
          </a>
        </Heading>
        <p className="pc__excerpt" {...text}>
          {post.excerpt}
        </p>
        <a className="leaf-link pc__more" href={href}>
          {LISTING.more}
          <span className="sr-only" {...text}>
            : {post.title}
          </span>
        </a>
      </div>
    </article>
  )
}
