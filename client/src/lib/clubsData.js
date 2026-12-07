// Loads the club list from public/data/clubs.json and checks every record.
// Text from the file is only ever shown as plain text, never as HTML.
// Nothing secret belongs in this file or in the data file: everything here is public.
import { ACTIVITIES } from '../data/activities.js'
import { WEEK_DAYS } from './plan.js'
import { USE_BACKEND } from './api.js'

export const DATA_URL = `${import.meta.env.BASE_URL}data/clubs.json`
const TIMEOUT_MS = 8000

const ACTIVITY_IDS = ACTIVITIES.map((a) => a.id)

export class DataError extends Error {
  constructor(kind, message) {
    super(message)
    this.kind = kind // 'network' | 'http' | 'parse' | 'shape' | 'timeout'
  }
}

const text = (value, max) => typeof value === 'string' && value.trim().length > 0 && value.trim().length <= max
const isTime = (v) => typeof v === 'string' && /^([01]\d|2[0-3]):[0-5]\d$/.test(v)
const isEmail = (v) => typeof v === 'string' && v.length <= 80 && /^[^\s@<>"']+@[^\s@<>"']+\.[^\s@<>"']+$/.test(v)
const isAge = (v) => Number.isInteger(v) && v >= 0 && v <= 25

// Checks one record. Required fields decide whether the club can be shown at all.
// Optional fields that are wrong are dropped, so one bad field never breaks the page.
export function validateClub(raw) {
  const problems = []
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return { problems: ['record is not an object'] }

  if (typeof raw.id !== 'string' || !/^[A-Za-z0-9_-]{1,40}$/.test(raw.id)) problems.push('missing or invalid id')
  if (!text(raw.name, 80)) problems.push('missing or invalid name')
  if (!ACTIVITY_IDS.includes(raw.activity)) problems.push('missing or unknown activity')
  if (problems.length > 0) return { problems }

  const club = { id: raw.id, name: raw.name.trim(), activity: raw.activity }

  if (text(raw.description, 300)) club.description = raw.description.trim()
  if (text(raw.area, 60)) club.area = raw.area.trim()
  if (isAge(raw.ageMin) && isAge(raw.ageMax) && raw.ageMin <= raw.ageMax) {
    club.ageMin = raw.ageMin
    club.ageMax = raw.ageMax
  }
  club.days = Array.isArray(raw.days) ? [...new Set(raw.days.filter((d) => WEEK_DAYS.includes(d)))] : []
  if (typeof raw.priceMonthly === 'number' && Number.isFinite(raw.priceMonthly) && raw.priceMonthly >= 0 && raw.priceMonthly <= 1000000) {
    club.priceMonthly = raw.priceMonthly
  }
  if (isTime(raw.startTime) && isTime(raw.endTime) && raw.startTime < raw.endTime) {
    club.startTime = raw.startTime
    club.endTime = raw.endTime
  }
  if (isEmail(raw.contact)) club.contact = raw.contact

  return { club, problems: [] }
}

export function validateClubs(raw) {
  if (!Array.isArray(raw)) throw new DataError('shape', 'The club data is not a list.')

  const clubs = []
  const skipped = []
  const seen = new Set()

  raw.forEach((record, index) => {
    const { club, problems } = validateClub(record)
    if (club && seen.has(club.id)) problems.push('duplicate id')
    if (!club || problems.length > 0) {
      skipped.push({ index, id: record?.id ?? null, problems })
      return
    }
    seen.add(club.id)
    clubs.push(club)
  })

  return { clubs, skipped }
}

export async function loadClubs() {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS)
  try {
    const response = await fetch(USE_BACKEND ? '/api/clubs' : DATA_URL, { signal: controller.signal, cache: 'no-store' })
    if (!response.ok) throw new DataError('http', `The server answered ${response.status}.`)

    let json
    try {
      json = await response.json()
    } catch {
      throw new DataError('parse', 'The club file is not valid JSON.')
    }
    // The backend answers { count, clubs }. The static file is a plain list.
    return validateClubs(USE_BACKEND ? json?.clubs : json)
  } catch (error) {
    if (error instanceof DataError) throw error
    if (error?.name === 'AbortError') throw new DataError('timeout', 'The request took too long.')
    throw new DataError('network', 'The club list could not be reached.')
  } finally {
    clearTimeout(timer)
  }
}
