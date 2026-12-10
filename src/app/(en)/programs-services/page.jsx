import { pageMetadata } from '@/site/meta.js'
import { PATHS } from '@/site/paths.js'
import PageShell from '@/site/PageShell.jsx'
import ProgramsPage from '@/views/programs/ProgramsPage.jsx'

export const metadata = pageMetadata('programs', 'en', PATHS.programs)

export default function Page() {
  return (
    <PageShell>
      <ProgramsPage />
    </PageShell>
  )
}
