import { pageMetadata } from '@/site/meta.js'
import { PATHS } from '@/site/paths.js'
import PageShell from '@/site/PageShell.jsx'
import ContactPage from '@/views/contact/ContactPage.jsx'

export const metadata = pageMetadata('contact', 'ar', PATHS.contact)

export default function Page() {
  return (
    <PageShell>
      <ContactPage />
    </PageShell>
  )
}
