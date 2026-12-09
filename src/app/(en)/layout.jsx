import RootLayout, { viewport as rootViewport } from '@/site/RootLayout.jsx'

// the English pages' <html> (/…): site/RootLayout.jsx
export const viewport = rootViewport

export default function Layout({ children }) {
  return <RootLayout lang="en">{children}</RootLayout>
}
