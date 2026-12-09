/*
 * Every page's address. They match the live WordPress site, so links and
 * search results keep working after the switch. Arabic pages are the same
 * paths under /ar (i18n/lang.js → localePath).
 */

export const PATHS = {
  home: '/',
  about: '/about-us/',
  programs: '/programs-services/',
  categories: '/wellness-categories/',
  events: '/events-campaigns/',
  contact: '/contact-us/',
  blog: '/blog/',
}

/** the ten dimension pages: content id → slug (the mental page's slug is the live one) */
export const DIMENSION_SLUGS = {
  physical: 'physical-wellness',
  emotional: 'emotional-wellness',
  mental: 'mental-cognitive-wellness',
  social: 'social-wellness',
  quantum: 'quantum-wellness',
  financial: 'financial-wellness',
  intellectual: 'intellectual-wellness',
  cultural: 'cultural-wellness',
  occupational: 'occupational-wellness',
  environmental: 'environmental-wellness',
}

export const dimensionPath = (id) => `/${DIMENSION_SLUGS[id]}/`

/** blog posts live at the root, as on the live site: /introduction-to-physical-wellness/ */
export const postPath = (slug) => `/${slug}/`

export const SITE_URL = 'https://mywellnessmyfuture.com'
