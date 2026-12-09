import { pageMetadata } from '@/site/meta.js'
import { PATHS } from '@/site/paths.js'
import PageShell from '@/site/PageShell.jsx'
import EventsPage from '@/views/events/EventsPage.jsx'

export const metadata = pageMetadata('events', 'ar', PATHS.events)

export default function Page() {
  return (
    <PageShell>
      <EventsPage />
    </PageShell>
  )
}
