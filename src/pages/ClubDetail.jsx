import { CalendarDays, Clock, Mail, MapPin, Users } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import usePageTitle from '../hooks/usePageTitle.js'
import { useClubs } from '../context/ClubsContext.jsx'
import { ClubsError, ClubsLoading } from '../components/DataStatus.jsx'
import { getActivity } from '../data/activities.js'
import { useAuth } from '../context/AuthContext.jsx'
import { usePlan } from '../context/PlanContext.jsx'
import { clashesWith, timeRange } from '../lib/plan.js'
import AddToPlanButton from '../components/AddToPlanButton.jsx'

const money = new Intl.NumberFormat('en-US')

export default function ClubDetail() {
  const { id } = useParams()
  const { status, clubs, error, reload } = useClubs()
  const club = clubs.find((c) => c.id === id)
  const { user } = useAuth()
  const { ids, has } = usePlan()
  usePageTitle(
    club
      ? `${club.name} | AfterClass Kigali`
      : status === 'ready'
        ? 'Club not found | AfterClass Kigali'
        : 'Club | AfterClass Kigali',
  )

  if (status !== 'ready') {
    return (
      <div className="mx-auto max-w-6xl px-4 pb-4 pt-4 md:px-6">
        {status === 'error' ? <ClubsError error={error} onRetry={reload} /> : <ClubsLoading count={2} />}
      </div>
    )
  }

  if (!club) {
    return (
      <div className="mx-auto max-w-6xl px-4 pb-4 pt-4 md:px-6">
        <h1 className="text-4xl font-semibold">Club not found</h1>
        <p className="mt-3 text-lg">We could not find that club. It may have been removed.</p>
        <Link to="/clubs" className="mt-6 inline-block font-semibold text-raspberry-dark underline underline-offset-4">
          Back to all clubs
        </Link>
      </div>
    )
  }

  const activity = getActivity(club.activity)
  const Icon = activity?.icon
  const time = timeRange(club)

  // Preview what adding this club would do to the signed-in visitor's plan
  const planClubs = ids.map((planId) => clubs.find((c) => c.id === planId)).filter(Boolean)
  const clashes = user && !has(club.id) ? clashesWith(club, planClubs) : []

  return (
    <div className="mx-auto max-w-6xl px-4 pb-4 pt-4 md:px-6">
      <Link to="/clubs" className="font-semibold text-raspberry-dark underline underline-offset-4">
        Back to all clubs
      </Link>

      <div className="mt-6 grid gap-8 lg:grid-cols-[1fr_22rem]">
        <article>
          <div aria-hidden="true" className={`grid h-40 place-items-center rounded-3xl ${activity?.tint ?? 'bg-rose text-cocoa'}`}>
            {Icon && <Icon size={64} strokeWidth={1.5} />}
          </div>

          <h1 className="mt-6 text-4xl font-semibold md:text-5xl">{club.name ?? 'Unnamed club'}</h1>

          <ul className="mt-4 flex flex-wrap gap-2 text-sm">
            <li className="rounded-full bg-butter px-3 py-1 font-semibold text-cocoa">{activity?.label ?? club.activity}</li>
            {club.ageMin != null && club.ageMax != null && (
              <li className="rounded-full bg-rose px-3 py-1">Ages {club.ageMin}-{club.ageMax}</li>
            )}
          </ul>

          {club.description && <p className="mt-6 max-w-prose text-lg">{club.description}</p>}

          <h2 className="mt-8 text-2xl font-semibold">Details</h2>
          <dl className="mt-3 space-y-3 text-lg">
            {club.days?.length > 0 && (
              <div className="flex items-start gap-3">
                <CalendarDays aria-hidden="true" size={22} className="mt-1 shrink-0" />
                <div><dt className="font-semibold">Days</dt><dd>{club.days.join(', ')}</dd></div>
              </div>
            )}
            {time && (
              <div className="flex items-start gap-3">
                <Clock aria-hidden="true" size={22} className="mt-1 shrink-0" />
                <div><dt className="font-semibold">Time</dt><dd>{time}</dd></div>
              </div>
            )}
            {club.area && (
              <div className="flex items-start gap-3">
                <MapPin aria-hidden="true" size={22} className="mt-1 shrink-0" />
                <div><dt className="font-semibold">Area</dt><dd>{club.area}</dd></div>
              </div>
            )}
            {club.ageMin != null && club.ageMax != null && (
              <div className="flex items-start gap-3">
                <Users aria-hidden="true" size={22} className="mt-1 shrink-0" />
                <div><dt className="font-semibold">Ages</dt><dd>{club.ageMin} to {club.ageMax} years</dd></div>
              </div>
            )}
            {club.contact && (
              <div className="flex items-start gap-3">
                <Mail aria-hidden="true" size={22} className="mt-1 shrink-0" />
                <div>
                  <dt className="font-semibold">Contact</dt>
                  <dd><a href={`mailto:${club.contact}`} className="break-words hover:underline">{club.contact}</a></dd>
                </div>
              </div>
            )}
          </dl>
        </article>

        <aside aria-label="Price and plan" className="h-fit rounded-3xl bg-rose p-6 lg:sticky lg:top-28">
          {Number.isFinite(club.priceMonthly) && (
            <p className="text-3xl font-semibold">
              RWF {money.format(club.priceMonthly)}
              <span className="text-base font-normal"> / month</span>
            </p>
          )}

          <div className="mt-4">
            <AddToPlanButton club={club} />
          </div>

          {clashes.length > 0 && (
            <div className="mt-4 rounded-2xl border-2 border-brick bg-white p-3 text-sm text-brick" role="status">
              <p className="font-semibold">Time clash if you add this club:</p>
              <ul className="mt-1 list-disc pl-5">
                {clashes.map((c) => (
                  <li key={`${c.other.id}-${c.day}`}>
                    {c.day} {c.window}, with {c.other.name}
                  </li>
                ))}
              </ul>
            </div>
          )}
          {user && !has(club.id) && clashes.length === 0 && planClubs.length > 0 && (
            <p className="mt-4 text-sm" role="status">This club does not clash with your plan.</p>
          )}
          {!user && <p className="mt-4 text-sm">Sign in to build your weekly plan and see time clashes.</p>}
        </aside>
      </div>
    </div>
  )
}
