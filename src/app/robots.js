import { SITE_URL } from '@/site/paths.js'

// robots.txt (built with the site)
export const dynamic = 'force-static'

export default function robots() {
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: `${SITE_URL}/sitemap.xml`,
  }
}
