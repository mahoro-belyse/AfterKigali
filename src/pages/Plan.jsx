import { Link } from 'react-router-dom'
import usePageTitle from '../hooks/usePageTitle.js'
import { useClubs } from '../context/ClubsContext.jsx'
import { ClubsError, ClubsLoading } from '../components/DataStatus.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import { usePlan } from '../context/PlanContext.jsx'
import { WEEK_DAYS, findClashes, planByDay, timeRange, totalMonthly } from '../lib/plan.js'

const money = new Intl.NumberFormat('en-US')

export default function Plan() {
   usePageTitle('My weekly plan | AfterClass Kigali', 'Your weekly club timetable, with the monthly total and a warning when two clubs overlap in time.')
  const { user } = useAuth()
  const { ids, remove, clear } = usePlan()
  const { status, clubs, error, reload } = useClubs()

  if (!user) {
    return (
      <div className="mx-auto max-w-6xl px-4 pb-4 pt-4 md:px-6">
        <h1 className="text-4xl font-semibold md:text-5xl">My weekly plan</h1>
        <p className="mt-3 max-w-prose text-lg">Sign in to build a weekly plan from the clubs you like.</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link to="/login" state={{ from: '/plan' }} className="rounded-xl bg-raspberry px-6 py-3 font-semibold text-white hover:bg-raspberry-dark">
            Sign in
          </Link>
          <Link to="/register" state={{ from: '/plan' }} className="rounded-xl border-2 border-raspberry-dark px-6 py-3 font-semibold text-raspberry-dark hover:bg-rose">
            Create an account
          </Link>
        </div>
      </div>
    )
  }

  if (status !== 'ready') {
    return (
      <div className="mx-auto max-w-6xl px-4 pb-4 pt-4 md:px-6">
        <h1 className="text-4xl font-semibold md:text-5xl">My weekly plan</h1>
        <div className="mt-6">
          {status === 'error' ? <ClubsError error={error} onRetry={reload} /> : <ClubsLoading count={3} />}
        </div>
      </div>
    )
  }

  // Ignore saved IDs that no longer match a club, so old plans never break the page
  const planClubs = ids.map((id) => clubs.find((c) => c.id === id)).filter(Boolean)
  const clashes = findClashes(planClubs)
  const clashKeys = new Set(clashes.flatMap((c) => [`${c.a.id}|${c.day}`, `${c.b.id}|${c.day}`]))
  const byDay = planByDay(planClubs)
  const days = WEEK_DAYS.filter((day) => day !== 'Sunday' || byDay.Sunday)

  return (
    <div className="mx-auto max-w-6xl px-4 pb-4 pt-4 md:px-6">
      <h1 className="text-4xl font-semibold md:text-5xl">My weekly plan</h1>
      <p className="mt-3 max-w-prose text-lg">Hi, {user.username}. Your plan is saved in this browser only.</p>

      {planClubs.length === 0 ? (
        <div className="mt-6 rounded-2xl bg-rose p-6">
          <h2 className="text-2xl font-semibold">Your plan is empty</h2>
          <p className="mt-2 max-w-prose">Open a club and press Add to plan. The timetable and the monthly total will appear here.</p>
          <Link to="/clubs" className="mt-4 inline-block rounded-xl bg-raspberry px-5 py-2.5 font-semibold text-white hover:bg-raspberry-dark">
            Browse clubs
          </Link>
        </div>
      ) : (
        <>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <p className="rounded-full bg-butter px-4 py-2 font-semibold text-cocoa">
              {planClubs.length} {planClubs.length === 1 ? 'club' : 'clubs'}
            </p>
            <p className="rounded-full bg-butter px-4 py-2 font-semibold text-cocoa">
              RWF {money.format(totalMonthly(planClubs))} / month
            </p>
            <button
              type="button"
              onClick={clear}
              className="rounded-xl border-2 border-raspberry-dark px-4 py-2 font-semibold text-raspberry-dark hover:bg-rose"
            >
              Clear plan
            </button>
          </div>

          <div aria-live="polite">
            {clashes.length > 0 && (
              <div className="mt-6 rounded-2xl border-2 border-brick bg-white p-4 text-brick">
                <h2 className="text-xl font-semibold">
                  {clashes.length === 1 ? 'There is a time clash' : `There are ${clashes.length} time clashes`}
                </h2>
                <ul className="mt-2 list-disc space-y-1 pl-5">
                  {clashes.map((c) => (
                    <li key={`${c.a.id}-${c.b.id}-${c.day}`}>
                      {c.day} {c.window}: {c.a.name} and {c.b.name}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <h2 className="mt-10 text-3xl font-semibold">Timetable</h2>
          <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
            {days.map((day) => (
              <section key={day} aria-labelledby={`day-${day}`} className="rounded-2xl border border-rose bg-white p-3">
                <h3 id={`day-${day}`} className="text-lg font-semibold">{day}</h3>
                {byDay[day] ? (
                  <ul className="mt-2 space-y-2">
                    {byDay[day].map((club) => {
                      const clash = clashKeys.has(`${club.id}|${day}`)
                      return (
                        <li key={club.id} className={`rounded-xl p-2 text-sm ${clash ? 'border-2 border-brick bg-white' : 'bg-rose'}`}>
                          <p className="font-semibold">{timeRange(club) || 'Time not set'}</p>
                          <Link to={`/clubs/${club.id}`} className="underline underline-offset-4 hover:text-raspberry-dark">{club.name}</Link>
                          {clash && <p className="mt-1 font-semibold text-brick">Clash</p>}
                        </li>
                      )
                    })}
                  </ul>
                ) : (
                  <p className="mt-2 text-sm">Free</p>
                )}
              </section>
            ))}
          </div>

          <h2 className="mt-10 text-3xl font-semibold">Clubs in my plan</h2>
          <ul className="mt-4 divide-y divide-rose rounded-2xl border border-rose bg-white">
            {planClubs.map((club) => (
              <li key={club.id} className="flex flex-wrap items-center justify-between gap-3 p-4">
                <div>
                  <Link to={`/clubs/${club.id}`} className="font-semibold underline underline-offset-4 hover:text-raspberry-dark">{club.name}</Link>
                  <p className="text-sm">
                    {Number.isFinite(club.priceMonthly) ? `RWF ${money.format(club.priceMonthly)} / month` : 'Price not set'}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => remove(club.id)}
                  className="rounded-xl border-2 border-raspberry-dark px-4 py-2 font-semibold text-raspberry-dark hover:bg-rose"
                >
                  Remove<span className="sr-only"> {club.name} from plan</span>
                </button>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  )
}
