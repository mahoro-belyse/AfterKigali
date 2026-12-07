import { ACTIVITIES, AGE_GROUPS, AREAS, getActivity } from '../data/activities.js'

export const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
export const PRICE_MIN = 10000
export const PRICE_MAX = 25000 
export const PRICE_STEP = 1000
export const MAX_QUERY_LENGTH = 60

export const SORT_OPTIONS = [
  { value: '', label: 'Default order' },
  { value: 'price-asc', label: 'Price: low to high' },
  { value: 'price-desc', label: 'Price: high to low' },
  { value: 'name', label: 'Name: A to Z' },
]

export const FILTER_KEYS = ['q', 'activity', 'age', 'day', 'area', 'price']

const money = new Intl.NumberFormat('en-US')
export const formatPrice = (n) => `RWF ${money.format(n)}`


export function parseFilters(params) {
  const pick = (key, allowed) => {
    const value = params.get(key) ?? ''
    return allowed.includes(value) ? value : ''
  }

  const rawPrice = params.get('price')
  let price = ''
  if (rawPrice) {
    const n = Number(rawPrice)
    if (Number.isFinite(n) && n < PRICE_MAX) price = String(Math.max(PRICE_MIN, Math.round(n)))
  }

  return {
    q: (params.get('q') ?? '').slice(0, MAX_QUERY_LENGTH),
    activity: pick('activity', ACTIVITIES.map((a) => a.id)),
    age: pick('age', AGE_GROUPS),
    day: pick('day', DAYS),
    area: pick('area', AREAS),
    price,
    sort: pick('sort', SORT_OPTIONS.map((s) => s.value).filter(Boolean)),
  }
}

export function filterClubs(clubs, filters) {
  
  const words = filters.q.trim().toLowerCase().split(/\s+/).filter(Boolean)
  const group = filters.age ? filters.age.split('-').map(Number) : null
  const maxPrice = filters.price ? Number(filters.price) : null

  return clubs.filter((club) => {
    if (filters.activity && club.activity !== filters.activity) return false
    if (filters.day && !(club.days ?? []).includes(filters.day)) return false
    if (filters.area && club.area !== filters.area) return false

    
    if (group) {
      if (club.ageMin == null || club.ageMax == null) return false
      if (!(club.ageMin <= group[1] && club.ageMax >= group[0])) return false
    }

    if (maxPrice !== null) {
      if (!Number.isFinite(club.priceMonthly) || club.priceMonthly > maxPrice) return false
    }

    if (words.length > 0) {
      const text = [club.name, club.description, getActivity(club.activity)?.label, club.area, ...(club.days ?? [])]
        .filter(Boolean)
        .join(' ')
        .toLowerCase()
      if (!words.every((word) => text.includes(word))) return false
    }
    return true
  })
}

export function sortClubs(clubs, sort) {
  const list = [...clubs]
  if (sort === 'price-asc') list.sort((a, b) => (a.priceMonthly ?? Infinity) - (b.priceMonthly ?? Infinity))
  if (sort === 'price-desc') list.sort((a, b) => (b.priceMonthly ?? -1) - (a.priceMonthly ?? -1))
  if (sort === 'name') list.sort((a, b) => (a.name ?? '').localeCompare(b.name ?? ''))
  return list
}


export function describeFilters(filters) {
  const chips = []
  if (filters.q.trim()) chips.push({ key: 'q', label: `Search: ${filters.q.trim()}` })
  if (filters.activity) chips.push({ key: 'activity', label: getActivity(filters.activity)?.label ?? filters.activity })
  if (filters.age) chips.push({ key: 'age', label: `Ages ${filters.age}` })
  if (filters.day) chips.push({ key: 'day', label: filters.day })
  if (filters.area) chips.push({ key: 'area', label: filters.area })
  if (filters.price) chips.push({ key: 'price', label: `Up to ${formatPrice(Number(filters.price))} / month` })
  return chips
}
