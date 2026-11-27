// What the visitor sees while the club list loads, when it fails, when it is empty,
// and when some records had to be left out.

const buttonClass = 'mt-4 rounded-xl bg-raspberry px-5 py-2.5 font-semibold text-white hover:bg-raspberry-dark'

export function ClubsLoading({ count = 6 }) {
  return (
    <div role="status" aria-live="polite">
      <p className="mb-4 font-semibold">Loading clubs...</p>
      <ul aria-hidden="true" className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: count }, (_, i) => (
          <li key={i} className="h-72 animate-pulse rounded-2xl border border-rose bg-white p-5">
            <div className="h-24 rounded-xl bg-rose" />
            <div className="mt-4 h-5 w-2/3 rounded bg-rose" />
            <div className="mt-3 h-4 w-full rounded bg-rose" />
            <div className="mt-2 h-4 w-3/4 rounded bg-rose" />
          </li>
        ))}
      </ul>
    </div>
  )
}

const ERROR_TEXT = {
  network: 'We could not reach the club list. Please check your connection.',
  timeout: 'The club list took too long to load.',
  http: 'The club list is not available right now.',
  parse: 'The club list could not be read.',
  shape: 'The club list is not in the format we expected.',
}

export function ClubsError({ error, onRetry }) {
  return (
    <div role="alert" className="rounded-2xl border-2 border-brick bg-white p-6">
      <h2 className="text-2xl font-semibold text-brick">We could not load the clubs</h2>
      <p className="mt-2 max-w-prose">{ERROR_TEXT[error?.kind] ?? 'Something went wrong while loading the clubs.'}</p>
      <p className="mt-2 max-w-prose text-sm">Your filters and your plan are safe. Try again in a moment.</p>
      <button type="button" onClick={onRetry} className={buttonClass}>Try again</button>
    </div>
  )
}

export function ClubsEmptyData({ onRetry }) {
  return (
    <div className="rounded-2xl bg-rose p-6">
      <h2 className="text-2xl font-semibold">No clubs are listed yet</h2>
      <p className="mt-2 max-w-prose">The club list is empty at the moment. Please check back soon.</p>
      <button type="button" onClick={onRetry} className={buttonClass}>Check again</button>
    </div>
  )
}

export function SkippedNotice({ count }) {
  if (!count) return null
  return (
    <p role="status" className="mb-4 rounded-xl bg-butter px-4 py-3 text-sm font-semibold text-cocoa">
      {count} {count === 1 ? 'club' : 'clubs'} could not be shown because some details were missing or not valid.
    </p>
  )
}
