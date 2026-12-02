import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'

// When the visitor moves to another page: scroll to the top, move focus to the main content,
// and announce the new page title to screen readers. Changing only the filters does nothing.
export default function RouteAnnouncer() {
  const { pathname } = useLocation()
  const previous = useRef(pathname)
  const [message, setMessage] = useState('')

  useEffect(() => {
    if (previous.current === pathname) return
    previous.current = pathname
    const id = setTimeout(() => {
      window.scrollTo(0, 0)
      document.getElementById('main')?.focus({ preventScroll: true })
      setMessage(document.title)
    }, 100)
    return () => clearTimeout(id)
  }, [pathname])

  return (
    <div role="status" aria-live="polite" className="sr-only">
      {message}
    </div>
  )
}
