import { pageMetadata } from '@/site/meta.js'
import { PATHS } from '@/site/paths.js'
import PageShell from '@/site/PageShell.jsx'
import CategoriesPage from '@/views/categories/CategoriesPage.jsx'

export const metadata = pageMetadata('categories', 'ar', PATHS.categories)

export default function Page() {
  return (
    <PageShell>
      <CategoriesPage />
    </PageShell>
  )
}
