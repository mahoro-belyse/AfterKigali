// Sample sign-in that lives entirely in this browser (localStorage).
// It is for practice: there is no server, so it is NOT real security.
// Passwords are never stored as plain text: each one is salted and hashed first.

const USERS_KEY = 'afterclass.users'
const SESSION_KEY = 'afterclass.session'

export const USERNAME_RULE = /^[A-Za-z0-9_-]{3,20}$/
export const MIN_PASSWORD = 8

function readJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback // broken or blocked storage must not crash the site
  }
}

function writeValue(key, value) {
  try {
    localStorage.setItem(key, value)
    return true
  } catch {
    return false
  }
}

function readUsers() {
  const users = readJSON(USERS_KEY, [])
  if (!Array.isArray(users)) return []
  return users.filter(
    (u) => u && typeof u.id === 'string' && typeof u.username === 'string' && typeof u.salt === 'string' && typeof u.hash === 'string',
  )
}

const toHex = (bytes) => [...new Uint8Array(bytes)].map((b) => b.toString(16).padStart(2, '0')).join('')
const fromHex = (hex) => Uint8Array.from(hex.match(/.{2}/g).map((h) => parseInt(h, 16)))

async function hashPassword(password, saltHex) {
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(password), 'PBKDF2', false, ['deriveBits'])
  const bits = await crypto.subtle.deriveBits(
    { name: 'PBKDF2', salt: fromHex(saltHex), iterations: 100000, hash: 'SHA-256' },
    key,
    256,
  )
  return toHex(bits)
}

const hasCrypto = () => typeof crypto !== 'undefined' && Boolean(crypto.subtle) && Boolean(crypto.getRandomValues)

const NO_CRYPTO = 'This browser cannot create sample accounts on this address. Try http://localhost or an https address.'

export function validateRegistration({ username, password, confirm }) {
  const errors = {}
  if (!USERNAME_RULE.test(username.trim())) {
    errors.username = 'Choose a nickname of 3 to 20 characters, using letters, numbers, dashes, or underscores.'
  }
  if (password.length < MIN_PASSWORD) {
    errors.password = `Use at least ${MIN_PASSWORD} characters for your password.`
  }
  if (confirm !== password) {
    errors.confirm = 'The two passwords do not match.'
  }
  return errors
}

export async function registerUser(values) {
  const errors = validateRegistration(values)
  if (Object.keys(errors).length > 0) return { ok: false, errors }
  if (!hasCrypto()) return { ok: false, formError: NO_CRYPTO }

  const username = values.username.trim()
  const users = readUsers()
  if (users.some((u) => u.username.toLowerCase() === username.toLowerCase())) {
    return { ok: false, errors: { username: 'That nickname is already taken. Please choose another.' } }
  }

  const salt = toHex(crypto.getRandomValues(new Uint8Array(16)))
  const user = {
    id: crypto.randomUUID ? crypto.randomUUID() : toHex(crypto.getRandomValues(new Uint8Array(12))),
    username,
    salt,
    hash: await hashPassword(values.password, salt),
  }

  const saved = writeValue(USERS_KEY, JSON.stringify([...users, user]))
  if (!saved || !writeValue(SESSION_KEY, user.id)) {
    return { ok: false, formError: 'Your browser blocked saving, so the account could not be created.' }
  }
  return { ok: true, user: { id: user.id, username: user.username } }
}

export async function loginUser({ username, password }) {
  if (!username.trim() || !password) {
    return { ok: false, formError: 'Enter your nickname and password.' }
  }
  if (!hasCrypto()) return { ok: false, formError: NO_CRYPTO }

  const user = readUsers().find((u) => u.username.toLowerCase() === username.trim().toLowerCase())
  // One message for both cases, so it does not reveal which nicknames exist
  const wrong = { ok: false, formError: 'The nickname or password is not correct.' }
  if (!user) return wrong
  if ((await hashPassword(password, user.salt)) !== user.hash) return wrong

  writeValue(SESSION_KEY, user.id)
  return { ok: true, user: { id: user.id, username: user.username } }
}

export function getSessionUser() {
  try {
    const id = localStorage.getItem(SESSION_KEY)
    const user = readUsers().find((u) => u.id === id)
    return user ? { id: user.id, username: user.username } : null
  } catch {
    return null
  }
}

export function signOut() {
  try {
    localStorage.removeItem(SESSION_KEY)
  } catch {
    /* nothing to do */
  }
}
