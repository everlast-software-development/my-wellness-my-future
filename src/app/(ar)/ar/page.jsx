import { preload } from 'react-dom'
import { pageMetadata } from '@/site/meta.js'
import { PATHS } from '@/site/paths.js'
import HomePage from '@/views/home/HomePage.jsx'

// each route imports only its own page (and so only its own stylesheets)
export const metadata = pageMetadata('home', 'ar', PATHS.home, '/hero/tree-loop-poster.webp')

export default function Page() {
  // the intro's logo: fetched first
  preload('/brand/logo.svg', { as: 'image', type: 'image/svg+xml' })
  // the hero's still is an <img fetchpriority="high"> in the HTML: found early
  // without a preload, and a preload would fetch the desktop size on phones too
  return <HomePage />
}
