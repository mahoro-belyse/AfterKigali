import { ACTIVITIES, AGE_GROUPS, AREAS } from '../data/activities.js'
import { DAYS, MAX_QUERY_LENGTH, PRICE_MAX, PRICE_MIN, PRICE_STEP, formatPrice } from '../lib/filterClubs.js'

const fieldClass = 'w-full rounded-xl border border-cocoa/20 bg-white px-3 py-2.5 text-cocoa'
const labelClass = 'mb-1 block text-sm font-semibold'

export default function FilterPanel({ filters, onChange, onClear, onApply, count }) {
  const budget = filters.price ? Number(filters.price) : PRICE_MAX
  const budgetText = budget >= PRICE_MAX ? 'Any price' : `Up to ${formatPrice(budget)} / month`

  function handleSubmit(e) {
    e.preventDefault()
    onApply?.()
  }

  return (
    <form aria-label="Filter clubs" onSubmit={handleSubmit} className="space-y-4 rounded-2xl bg-rose p-4">
      <h2 className="font-display text-xl font-semibold">Filters</h2>

      <div>
        <label htmlFor="f-q" className={labelClass}>Search</label>
        <input
          id="f-q"
          name="q"
          type="search"
          maxLength={MAX_QUERY_LENGTH}
          placeholder="Club name or keyword"
          value={filters.q}
          onChange={(e) => onChange('q', e.target.value)}
          className={fieldClass}
        />
      </div>

      <div>
        <label htmlFor="f-activity" className={labelClass}>Activity</label>
        <select id="f-activity" value={filters.activity} onChange={(e) => onChange('activity', e.target.value)} className={fieldClass}>
          <option value="">Any activity</option>
          {ACTIVITIES.map((a) => (
            <option key={a.id} value={a.id}>{a.label}</option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="f-age" className={labelClass}>Age group</label>
        <select id="f-age" value={filters.age} onChange={(e) => onChange('age', e.target.value)} className={fieldClass}>
          <option value="">Any age</option>
          {AGE_GROUPS.map((g) => (
            <option key={g} value={g}>Ages {g}</option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="f-day" className={labelClass}>Day</label>
        <select id="f-day" value={filters.day} onChange={(e) => onChange('day', e.target.value)} className={fieldClass}>
          <option value="">Any day</option>
          {DAYS.map((d) => (
            <option key={d} value={d}>{d}</option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="f-area" className={labelClass}>Area</label>
        <select id="f-area" value={filters.area} onChange={(e) => onChange('area', e.target.value)} className={fieldClass}>
          <option value="">Any area</option>
          {AREAS.map((a) => (
            <option key={a} value={a}>{a}</option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="f-price" className={labelClass}>Monthly budget</label>
        <input
          id="f-price"
          type="range"
          min={PRICE_MIN}
          max={PRICE_MAX}
          step={PRICE_STEP}
          value={budget}
          aria-valuetext={budgetText}
          onChange={(e) => {
            const value = Number(e.target.value)
            onChange('price', value >= PRICE_MAX ? '' : String(value))
          }}
          className="w-full accent-raspberry"
        />
        <p className="mt-1 text-sm">{budgetText}</p>
      </div>

      <div className="flex flex-col gap-2">
       
        <button
          type="submit"
          className="rounded-xl bg-raspberry px-4 py-2.5 font-semibold text-white hover:bg-raspberry-dark lg:hidden"
        >
          Show {count} {count === 1 ? 'club' : 'clubs'}
        </button>
        <button
          type="button"
          onClick={onClear}
          className="rounded-xl border-2 border-raspberry-dark px-4 py-2.5 font-semibold text-raspberry-dark hover:bg-white"
        >
          Clear filters
        </button>
      </div>
    </form>
  )
}
