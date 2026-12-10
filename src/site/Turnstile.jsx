'use client'

import { useEffect, useImperativeHandle, useRef } from 'react'

/*
 * Cloudflare Turnstile: the "are you human?" check. Usually it passes on
 * its own with no puzzle; the token it hands over goes with the form, and
 * the backend confirms it with Cloudflare (server/index.js).
 *
 * <Turnstile siteKey lang onToken ref /> — ref.current.reset() asks for a
 * fresh token (each one works once: after every send, ok or not).
 */

const SCRIPT = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'

let loading = null
function loadTurnstile() {
  if (window.turnstile) return Promise.resolve(window.turnstile)
  loading ||= new Promise((resolve, reject) => {
    const s = document.createElement('script')
    s.src = SCRIPT
    s.async = true
    s.onload = () => resolve(window.turnstile)
    s.onerror = () => {
      loading = null // let a later visit try again
      reject(new Error('Turnstile did not load'))
    }
    document.head.appendChild(s)
  })
  return loading
}

export default function Turnstile({ siteKey, lang, onToken, ref }) {
  const box = useRef(null)
  const widget = useRef(null)
  // the latest callback, without re-rendering the widget when it changes
  const tokenCb = useRef(onToken)
  tokenCb.current = onToken

  useImperativeHandle(ref, () => ({
    reset() {
      tokenCb.current('')
      if (widget.current != null) window.turnstile?.reset(widget.current)
    },
  }))

  useEffect(() => {
    if (!siteKey) return
    let gone = false
    loadTurnstile()
      .then((t) => {
        if (gone || !box.current) return
        widget.current = t.render(box.current, {
          sitekey: siteKey,
          language: lang,
          theme: 'light',
          size: 'flexible',
          callback: (token) => tokenCb.current(token),
          'expired-callback': () => tokenCb.current(''),
          'error-callback': () => tokenCb.current(''),
        })
      })
      .catch(() => tokenCb.current(''))
    return () => {
      gone = true
      if (widget.current != null) window.turnstile?.remove(widget.current)
      widget.current = null
    }
  }, [siteKey, lang])

  return <div ref={box} className="turnstile" />
}
