import { PHASE_DEVELOPMENT_SERVER } from 'next/constants.js'

/*
 * The site is built ahead of time into plain files (out/), for any static
 * host. URLs end in a slash, like the live WordPress site's.
 *
 * In development (`npm run dev`) the forms' backend runs on its own port
 * (`npm run api`, server/index.js): /api/* is passed on to it, as Caddy
 * does in production, so the forms work locally with no extra setup. (A
 * static export can't have rewrites, so they're for the dev server only.)
 */
export default function config(phase) {
  /** @type {import('next').NextConfig} */
  const nextConfig = {
    trailingSlash: true,
    images: { unoptimized: true },
  }

  if (phase === PHASE_DEVELOPMENT_SERVER) {
    const api = `http://localhost:${process.env.API_PORT || 3001}`
    nextConfig.rewrites = async () => [{ source: '/api/:path*', destination: `${api}/api/:path*` }]
  } else {
    nextConfig.output = 'export'
  }

  return nextConfig
}
