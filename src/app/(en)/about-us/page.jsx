import { pageMetadata } from '@/site/meta.js'
import { PATHS } from '@/site/paths.js'
import PageShell from '@/site/PageShell.jsx'
import AboutPage from '@/views/about/AboutPage.jsx'

export const metadata = pageMetadata('about', 'en', PATHS.about)

export default function Page() {
  return (
    <PageShell>
      <AboutPage />
    </PageShell>
  )
}
