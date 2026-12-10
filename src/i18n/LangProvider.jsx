'use client'

import { createContext, useContext } from 'react'
import { contentFor, localePath } from './lang.js'

/*
 * The page's language for every component under it. Set once per page by
 * the root layout, from the URL (English at /, Arabic under /ar).
 */
const LangContext = createContext('en')

export function LangProvider({ lang, children }) {
  return <LangContext.Provider value={lang}>{children}</LangContext.Provider>
}

/** 'en' | 'ar' */
export const useLang = () => useContext(LangContext)

export const useIsAr = () => useContext(LangContext) === 'ar'

/**
 * The English or the Arabic version of a piece of content, for this page.
 * Internal links in it (`href: '/…'`) point to pages in the same language.
 *   const { FAQS } = useContent(en, ar)
 *   const T = useContent({ more: 'Read more' }, { more: 'اقرأ المزيد' })
 */
export function useContent(en, ar) {
  return contentFor(useContext(LangContext), en, ar)
}

/** turns a site path into this page's language: to('/blog/') → '/ar/blog/' on Arabic pages */
export function useLocalePath() {
  const lang = useContext(LangContext)
  return (path) => localePath(lang, path)
}
