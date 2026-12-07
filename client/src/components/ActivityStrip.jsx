import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ACTIVITIES } from '../data/activities.js'

const PER_PAGE = 2 

export default function ActivityStrip() {
  const listRef = useRef(null)
  const [page, setPage] = useState(0)
  const pages = Math.ceil(ACTIVITIES.length / PER_PAGE)

 
  function pageOffsets() {
    return [...listRef.current.children].filter((_, i) => i % PER_PAGE === 0).map((li) => li.offsetLeft)
  }

  
  useEffect(() => {
    const list = listRef.current
    let frame = 0
    function onScroll() {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const offsets = pageOffsets()
        const nearest = offsets.reduce(
          (best, x, i) => (Math.abs(x - list.scrollLeft) < Math.abs(offsets[best] - list.scrollLeft) ? i : best),
          0,
        )
        setPage(nearest)
      })
    }
    list.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      list.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(frame)
    }
  }, [])

  function goToPage(index) {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    listRef.current.scrollTo({ left: pageOffsets()[index], behavior: reduce ? 'auto' : 'smooth' })
  }

  return (
    <section aria-labelledby="activities-title" className="mx-auto max-w-6xl px-4 py-8">
      <h2 id="activities-title" className="text-center text-3xl font-semibold">Browse by activity</h2>

      <ul
        ref={listRef}
        className="relative mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-1 [scrollbar-width:none] md:flex-wrap md:justify-center md:gap-3 md:overflow-visible md:pb-0 [&::-webkit-scrollbar]:hidden"
      >
        {ACTIVITIES.map(({ id, label, icon: Icon }, i) => (
          <li
            key={id}
            className={`w-[calc(50%-0.5rem)] shrink-0 md:w-auto ${i % PER_PAGE === 0 ? 'snap-start' : ''}`}
          >
            <Link
              to={`/clubs?activity=${id}`}
              className="flex h-full flex-col items-center gap-2 rounded-2xl border-2 border-cocoa bg-white px-3 py-5 text-center font-semibold hover:bg-rose md:flex-row md:rounded-full md:px-4 md:py-2"
            >
              <span aria-hidden="true" className="grid h-12 w-12 place-items-center rounded-full bg-rose md:h-auto md:w-auto md:bg-transparent">
                <Icon size={24} className="md:h-5 md:w-5" />
              </span>
              {label}
            </Link>
          </li>
        ))}
      </ul>

      {/* Phones only: one dot for each page. Tap a dot to jump there. */}
      <div role="group" aria-label="Pages of activities" className="mt-4 flex justify-center gap-1 md:hidden">
        {Array.from({ length: pages }, (_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => goToPage(i)}
            aria-label={`Show activities page ${i + 1} of ${pages}`}
            aria-current={i === page ? 'true' : undefined}
            className="grid h-6 min-w-6 place-items-center"
          >
            <span
              className={`block h-2.5 rounded-full transition-all ${i === page ? 'w-6 bg-raspberry' : 'w-2.5 bg-cocoa/60'}`}
            />
          </button>
        ))}
      </div>
    </section>
  )
}