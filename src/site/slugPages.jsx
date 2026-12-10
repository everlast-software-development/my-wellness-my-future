import { contentFor } from '../i18n/lang.js'
import { buildMetadata, DIMENSION_DESCRIPTIONS, titleWithBrand } from './meta.js'
import { DIMENSION_SLUGS, dimensionPath, postPath } from './paths.js'
import PageShell from './PageShell.jsx'
import DimensionPage from '../views/dimension/DimensionPage.jsx'
import PostPage from '../views/blog/PostPage.jsx'
import { blogContentFor } from '../views/blog/blogContent.js'
import { getPost, getPosts } from '../views/blog/posts.js'
import * as dimensionsEn from '../views/dimension/content/index.js'
import * as dimensionsAr from '../views/dimension/content/ar/index.js'

/*
 * The pages at the root with a slug, as on the live site: the ten
 * dimension pages (/physical-wellness/) and the blog posts
 * (/introduction-to-physical-wellness/). Used by app/(en)/[slug] and
 * app/(ar)/ar/[slug]; runs only while the pages are built.
 */

const SLUG_TO_DIMENSION = Object.fromEntries(Object.entries(DIMENSION_SLUGS).map(([id, slug]) => [slug, id]))

/** every slug to build */
export const slugParams = () => [
  ...Object.values(DIMENSION_SLUGS).map((slug) => ({ slug })),
  ...getPosts('en').map((p) => ({ slug: p.slug })),
]

const dimensionContent = (id, lang) => contentFor(lang, dimensionsEn[id], dimensionsAr[id])

export function slugMetadata(slug, lang) {
  const id = SLUG_TO_DIMENSION[slug]
  if (id) {
    const content = dimensionContent(id, lang)
    return buildMetadata({
      lang,
      path: dimensionPath(id),
      title: titleWithBrand(lang, content.name),
      description: lang === 'ar' ? content.definition.lead : DIMENSION_DESCRIPTIONS[id],
      image: content.definition?.image,
    })
  }
  const post = getPost(lang, slug)
  const { META } = blogContentFor(lang)
  return buildMetadata({
    lang,
    path: postPath(slug),
    title: META.postTitle(post.title),
    description: post.excerpt,
    image: post.image,
    type: 'article',
  })
}

export function SlugPage({ slug, lang }) {
  const id = SLUG_TO_DIMENSION[slug]
  return (
    <PageShell>
      {id ? <DimensionPage content={dimensionContent(id, lang)} /> : <PostPage slug={slug} />}
    </PageShell>
  )
}
