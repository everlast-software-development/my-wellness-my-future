import { pageMetadata } from '@/site/meta.js'
import { PATHS } from '@/site/paths.js'
import PageShell from '@/site/PageShell.jsx'
import BlogPage from '@/views/blog/BlogPage.jsx'

export const metadata = pageMetadata('blog', 'ar', PATHS.blog)

export default function Page() {
  return (
    <PageShell>
      <BlogPage />
    </PageShell>
  )
}
