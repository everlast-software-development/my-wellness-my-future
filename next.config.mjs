/*
 * The site is built ahead of time into plain files (out/), for any static
 * host. URLs end in a slash, like the live WordPress site's.
 */
/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
}

export default nextConfig
