// Rules for the weekly plan: saving it, the monthly total, and finding time clashes.
// A plan is just a list of club IDs, saved per signed-in user in this browser.

const planKey = (userId) => `afterclass.plan.${userId}`

export const WEEK_DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']

export function loadPlan(userId) {
  try {
    const raw = JSON.parse(localStorage.getItem(planKey(userId)) ?? '[]')
    return Array.isArray(raw) ? [...new Set(raw.filter((id) => typeof id === 'string'))] : []
  } catch {
    return []
  }
}

export function savePlan(userId, ids) {
  try {
    localStorage.setItem(planKey(userId), JSON.stringify(ids))
  } catch {
    /* saving is best effort */
  }
}

const toMinutes = (time) => {
  const match = /^(\d{1,2}):(\d{2})$/.exec(time ?? '')
  return match ? Number(match[1]) * 60 + Number(match[2]) : null
}

const toClock = (minutes) =>
  `${String(Math.floor(minutes / 60)).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}`

export function timeRange(club) {
  return toMinutes(club.startTime) != null && toMinutes(club.endTime) != null
    ? `${club.startTime}-${club.endTime}`
    : ''
}

// Two clubs clash when they share a day and each one starts before the other ends.
// A club with no times can never be reported as a clash, because we cannot know.
export function overlapBetween(a, b) {
  const aStart = toMinutes(a.startTime)
  const aEnd = toMinutes(a.endTime)
  const bStart = toMinutes(b.startTime)
  const bEnd = toMinutes(b.endTime)
  if ([aStart, aEnd, bStart, bEnd].includes(null)) return []
  if (!(aStart < bEnd && bStart < aEnd)) return []

  const from = Math.max(aStart, bStart)
  const to = Math.min(aEnd, bEnd)
  const sharedDays = (a.days ?? []).filter((day) => (b.days ?? []).includes(day))
  return sharedDays.map((day) => ({ day, window: `${toClock(from)}-${toClock(to)}` }))
}

export function findClashes(planClubs) {
  const clashes = []
  for (let i = 0; i < planClubs.length; i++) {
    for (let j = i + 1; j < planClubs.length; j++) {
      overlapBetween(planClubs[i], planClubs[j]).forEach((o) => clashes.push({ ...o, a: planClubs[i], b: planClubs[j] }))
    }
  }
  return clashes
}

// What would happen if this club were added to the plan
export function clashesWith(candidate, planClubs) {
  return planClubs
    .filter((club) => club.id !== candidate.id)
    .flatMap((club) => overlapBetween(candidate, club).map((o) => ({ ...o, other: club })))
}

export const totalMonthly = (planClubs) =>
  planClubs.reduce((sum, club) => sum + (Number.isFinite(club.priceMonthly) ? club.priceMonthly : 0), 0)

export function planByDay(planClubs) {
  const days = {}
  planClubs.forEach((club) => {
    ;(club.days ?? []).forEach((day) => {
      days[day] = [...(days[day] ?? []), club]
    })
  })
  Object.values(days).forEach((list) => list.sort((a, b) => (a.startTime ?? '').localeCompare(b.startTime ?? '')))
  return days
}
