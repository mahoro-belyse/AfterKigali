import { Link } from 'react-router-dom'
import ClubCard from './ClubCard.jsx'
import { useClubs } from '../context/ClubsContext.jsx'
import { ClubsLoading} from './DataStatus.jsx'


export default function FeaturedClubs() {
  const { status, clubs, error, reload } = useClubs()
    const featured = clubs.slice(0, 3)

  return (
    <section aria-labelledby="featured-title" className="mx-auto max-w-6xl px-4 py-8">
      <h2 id="featured-title" className="text-center text-3xl font-semibold">Featured clubs</h2>
      <p className="mt-2 text-center text-sm">Choose best club for kid so they can gain knowledge and entertained at the same time.</p>

{status === 'loading' && <div className="mt-8"><ClubsLoading count={3} /></div>}
    {status === 'error' && <div className="mt-8"><ClubsError error={error} onRetry={reload} /></div>}
    {status === 'ready' && featured.length === 0 && (
      <p className="mt-8 text-center">No clubs are listed yet. Please check back soon.</p>
    )}
      <ul className="mt-8 grid gap-6 md:grid-cols-3">
        {featured.map((club) => (
          <li key={club.id}>
            <ClubCard club={club} />
          </li>
        ))}
      </ul>

      <div className="mt-8 text-center">
        <Link
          to="/clubs"
          className="inline-block rounded-xl border-2 border-raspberry-dark px-6 py-3 font-semibold text-raspberry-dark hover:bg-rose"
        >
          See all clubs
        </Link>
      </div>
    </section>
  )
}
