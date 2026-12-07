// The one place that talks to the backend.
// Backend mode is switched on with VITE_USE_BACKEND=true (see .env.local).
// Without it, the site works on its own, as before, so it still runs for reviewers and on Netlify.
export const USE_BACKEND = import.meta.env.VITE_USE_BACKEND === 'true'

export class ApiError extends Error {
  constructor(status, code, message, fields = {}) {
    super(message)
    this.status = status
    this.code = code
    this.fields = fields // field messages, for example { username: '...' }
  }
}

// Calls /api/... on the backend. The sign-in cookie is sent automatically.
export async function api(path, { method = 'GET', body } = {}) {
  let response
  try {
    response = await fetch(`/api${path}`, {
      method,
      credentials: 'include',
      headers: body ? { 'Content-Type': 'application/json' } : undefined,
      body: body ? JSON.stringify(body) : undefined,
    })
  } catch {
    throw new ApiError(0, 'NETWORK', 'We could not reach the server. Please try again.')
  }

  if (response.status === 204) return null

  let data = null
  try {
    data = await response.json()
  } catch {
    /* the answer was not JSON */
  }

  if (!response.ok) {
    throw new ApiError(
      response.status,
      data?.error?.code ?? 'ERROR',
      data?.error?.message ?? 'Something went wrong. Please try again.',
      data?.error?.fields ?? {},
    )
  }
  return data
}
