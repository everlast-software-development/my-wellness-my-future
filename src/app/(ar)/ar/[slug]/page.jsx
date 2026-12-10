import { slugMetadata, slugParams, SlugPage } from '@/site/slugPages.jsx'

// the ten dimension pages and the blog posts (site/slugPages.jsx), all built ahead of time
export const dynamicParams = false
export const generateStaticParams = slugParams

export async function generateMetadata({ params }) {
  const { slug } = await params
  return slugMetadata(slug, 'ar')
}

export default async function Page({ params }) {
  const { slug } = await params
  return <SlugPage slug={slug} lang="ar" />
}
