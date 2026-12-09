import { preload } from 'react-dom'
import { pageMetadata } from '@/site/meta.js'
import { PATHS } from '@/site/paths.js'
import HomePage from '@/views/home/HomePage.jsx'

// each route imports only its own page (and so only its own stylesheets)
export const metadata = pageMetadata('home', 'ar', PATHS.home, '/hero/tree-loop-poster.webp')

export default function Page() {
  // the intro's logo and the hero's first frame: fetched first
  preload('/brand/logo.svg', { as: 'image', type: 'image/svg+xml' })
  preload('/hero/tree-loop-poster.webp', { as: 'image', type: 'image/webp', fetchPriority: 'high' })
  return <HomePage />
}
