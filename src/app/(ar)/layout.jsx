import RootLayout, { viewport as rootViewport } from '@/site/RootLayout.jsx'

// the Arabic pages' <html> (/ar/…): site/RootLayout.jsx
export const viewport = rootViewport

export default function Layout({ children }) {
  return <RootLayout lang="ar">{children}</RootLayout>
}
