/*
 * The blog's page copy: the listing (/blog/) and the post template
 * (one page per post, /<slug>/). The posts themselves are in posts.en.js / posts.ar.js.
 * `*…*` in a title = the accent.
 */

const BRAND = 'My Wellness My Future'

export const PAGE_HEAD = {
  title: 'Blog',
  crumbs: [
    { label: 'Home', href: '/' },
    { label: 'Blog' }, // current page
  ],
}

/* the post page's trail: Home › Blog › (the post's title) */
export const POST_CRUMBS = [
  { label: 'Home', href: '/' },
  { label: 'Blog', href: '/blog/' },
]

export const META = {
  postTitle: (title) => `${title} — ${BRAND}`,
  notFoundTitle: `Post not found — ${BRAND}`,
}

/* the wellness dimensions a post can belong to, in the site's order */
export const CATEGORIES = {
  physical: 'Physical Wellness',
  emotional: 'Emotional Wellness',
  mental: 'Mental Wellness',
  social: 'Social Wellness',
  quantum: 'Quantum Wellness',
  financial: 'Financial Wellness',
  intellectual: 'Intellectual Wellness',
  cultural: 'Cultural Wellness',
  occupational: 'Occupational Wellness',
  environmental: 'Environmental Wellness',
}

/* the same, shorter, for the filter row */
export const CATEGORY_SHORT = {
  physical: 'Physical',
  emotional: 'Emotional',
  mental: 'Mental',
  social: 'Social',
  quantum: 'Quantum',
  financial: 'Financial',
  intellectual: 'Intellectual',
  cultural: 'Cultural',
  occupational: 'Occupational',
  environmental: 'Environmental',
}

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']

/** '2025-08-04' → '4 August 2025' */
export function formatDate(iso) {
  const [y, m, d] = iso.split('-').map(Number)
  return `${d} ${MONTHS[m - 1]} ${y}`
}

/** 3 → '3 min read' */
export const readingTime = (min) => `${min} min read`

export const LISTING = {
  eyebrow: 'Our journal',
  title: 'Ideas for a *balanced life*',
  text: 'Practical guides, program notes and answers from our team, across the ten dimensions of well-being.',
  featured: 'Latest post',
  filterLabel: 'Filter posts by wellness category',
  all: 'All posts',
  more: 'Read more',
  read: 'Read the article',
  loadMore: 'Load more posts',
  showing: (n, total) => (n === total ? `${total} ${total === 1 ? 'post' : 'posts'}` : `Showing ${n} of ${total} posts`),
  empty: 'No posts in this category yet.',
}

export const POST = {
  listen: 'Listen to this article',
  noAudio: 'Your browser can’t play this audio.',
  untranslated: '',
  back: 'Back to the blog',
  nav: 'More posts',
  older: 'Older post',
  newer: 'Newer post',
  related: { eyebrow: 'Keep reading', title: 'Related *posts*' },
  cta: {
    eyebrow: 'Your next step',
    title: 'Ready to begin your *wellness journey*?',
    text: 'Talk to our team about a plan built around you, in person or online.',
    label: 'Book a consultation',
    href: '#contact',
  },
  notFound: {
    title: 'Post not found',
    text: 'We couldn’t find that article. It may have moved, or the link may be incomplete.',
    back: 'Back to the blog',
  },
}
