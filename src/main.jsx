import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { isAr } from './i18n/lang.js'

// Arabic title + description (index.html holds the English)
if (isAr) {
  document.title = 'صحتي مستقبلي — العافية أسلوب حياة'
  document
    .querySelector('meta[name="description"]')
    ?.setAttribute('content', 'اكتشف أبعاد حياة أكثر صحة وتوازنًا ومعنى.')
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
