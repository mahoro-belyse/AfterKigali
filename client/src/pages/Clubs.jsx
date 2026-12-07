import { useMemo, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { ChevronDown, SlidersHorizontal } from 'lucide-react'
import usePageTitle from '../hooks/usePageTitle.js'
import { useClubs } from '../context/ClubsContext.jsx'
import ClubCard from '../components/ClubCard.jsx'
import FilterPanel from '../components/FilterPanel.jsx'
import ActiveFilters from '../components/ActiveFilters.jsx'
import { ClubsEmptyData, ClubsError, ClubsLoading, SkippedNotice } from '../components/DataStatus.jsx'
import {
  FILTER_KEYS,
  SORT_OPTIONS,
  describeFilters,
  filterClubs,
  parseFilters,
  sortClubs,
} from '../lib/filterClubs.js'

export default function Clubs() {
  usePageTitle('Clubs | AfterClass Kigali', 'Search and filter after-school clubs in Kigali by activity, age group, day, area, and monthly budget.')
  const { status, clubs, skipped, error, reload } = useClubs()
  const [params, setParams] = useSearchParams()
  const [filtersOpen, setFiltersOpen] = useState(false)
  const buttonRef = useRef(null)

  // The filters live in the page address, so links can be shared and the Home search works.
  const filters = useMemo(() => parseFilters(params), [params])
  const results = useMemo(() => sortClubs(filterClubs(clubs, filters), filters.sort), [clubs, filters])
  const chips = describeFilters(filters)

  function update(name, value) {
    const next = new URLSearchParams(params)
    if (value === '' || value == null) next.delete(name)
    else next.set(name, value)
    setParams(next, { replace: true })
  }

  // Clears search and filters. The chosen sort order is kept.
  function clearFilters() {
    const next = new URLSearchParams(params)
    FILTER_KEYS.forEach((key) => next.delete(key))
    setParams(next, { replace: true })
  }

  // Escape closes the filters panel on phones and returns focus to its button
  function handleKeyDown(e) {
    if (e.key === 'Escape' && filtersOpen) {
      setFiltersOpen(false)
      buttonRef.current?.focus()
    }
  }

  return (
    <div className="mx-auto max-w-6xl px-4 pb-4 pt-4 md:px-6" onKeyDown={handleKeyDown}>
      <div>
        <h1 className="text-4xl font-semibold md:text-5xl">Find your club</h1>
        <p className="mt-3 max-w-prose text-lg">
          Search the directory and compare clubs by age, day, area, and monthly price.
        </p>
      </div>

      {status === 'loading' && (
        <div className="mt-8">
          <ClubsLoading />
        </div>
      )}
      {status === 'error' && (
        <div className="mt-8">
          <ClubsError error={error} onRetry={reload} />
        </div>
      )}
      {status === 'ready' && clubs.length === 0 && (
        <div className="mt-8">
          <ClubsEmptyData onRetry={reload} />
        </div>
      )}
      {status === 'ready' && clubs.length > 0 && (
        <>
        {/* Phones and tablets: the filters sit behind a button */}
        <div className="mt-6 lg:hidden">
          <button
            ref={buttonRef}
            type="button"
            aria-expanded={filtersOpen}
            aria-controls="filters-panel"
            onClick={() => setFiltersOpen((o) => !o)}
            className="flex items-center gap-2 rounded-xl border-2 border-raspberry-dark px-4 py-2 font-semibold text-raspberry-dark hover:bg-rose"
          >
            <SlidersHorizontal aria-hidden="true" size={18} />
            Filters{chips.length > 0 ? ` (${chips.length})` : ''}
            <ChevronDown
              aria-hidden="true"
              size={18}
              className={`transition-transform ${filtersOpen ? 'rotate-180' : ''}`}
            />
          </button>
        </div>

        <div className="mt-4 grid gap-6 lg:mt-8 lg:grid-cols-[18rem_1fr]">
          {/* Desktop: always visible sidebar. Phones: opens and closes. */}
          <div
            id="filters-panel"
            className={`${filtersOpen ? 'block' : 'hidden'} lg:sticky lg:top-28 lg:block lg:self-start`}
          >
            <FilterPanel
              filters={filters}
              onChange={update}
              onClear={clearFilters}
              onApply={() => setFiltersOpen(false)}
              count={results.length}
            />
          </div>

          <section aria-labelledby="results-title">
            <h2 id="results-title" className="sr-only">Club results</h2>

            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <p aria-live="polite" className="font-semibold">
                Showing {results.length} of {clubs.length} clubs
              </p>
              <div className="flex items-center gap-2">
                <label htmlFor="sort" className="text-sm font-semibold">Sort by</label>
                <select
                  id="sort"
                  value={filters.sort}
                  onChange={(e) => update('sort', e.target.value)}
                  className="rounded-xl border border-cocoa/20 bg-white px-3 py-2 text-cocoa"
                >
                  {SORT_OPTIONS.map((s) => (
                    <option key={s.value} value={s.value}>{s.label}</option>
                  ))}
                </select>
              </div>
            </div>

            <SkippedNotice count={skipped.length} />

            <ActiveFilters chips={chips} onRemove={(key) => update(key, '')} />

            {results.length > 0 ? (
              <ul className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {results.map((club) => (
                  <li key={club.id}>
                    <ClubCard club={club} />
                  </li>
                ))}
              </ul>
            ) : (
              <div className="rounded-2xl bg-rose p-6">
                <h3 className="text-2xl font-semibold">No clubs match your search</h3>
                <p className="mt-2 max-w-prose">
                  Try a different word, choose a wider age group, or raise your monthly budget.
                </p>
                <button
                  type="button"
                  onClick={clearFilters}
                  className="mt-4 rounded-xl bg-raspberry px-5 py-2.5 font-semibold text-white hover:bg-raspberry-dark"
                >
                  Clear filters
                </button>
              </div>
            )}
          </section>
        </div>
        </>
      )}
    </div>
  )
}
