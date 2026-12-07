import { useState } from 'react'
import { ApiError, USE_BACKEND, api } from '../lib/api.js'

const fieldClass = 'w-full rounded-xl border border-cocoa/20 bg-white px-3 py-2.5 text-cocoa'
const labelClass = 'mb-1 block text-sm font-semibold'

// Backend mode: the message is saved on the sample server. No email is ever sent.
// Without the backend: nothing is sent or saved anywhere.
export default function ContactForm() {
  const [status, setStatus] = useState('idle') // idle | sending | sample | saved | error
  const [errors, setErrors] = useState({})
  const [formError, setFormError] = useState('')

  async function handleSubmit(e) {
    e.preventDefault()
    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form))
    setErrors({})
    setFormError('')

    if (!USE_BACKEND) {
      form.reset()
      setStatus('sample')
      return
    }

    setStatus('sending')
    try {
      await api('/contact', {
        method: 'POST',
        body: { name: String(data.name).trim(), email: String(data.email).trim(), message: String(data.message).trim() },
      })
      form.reset()
      setStatus('saved')
    } catch (error) {
      setErrors(error instanceof ApiError ? error.fields : {})
      setFormError(error.message)
      setStatus('error')
    }
  }

  const field = (name) => ({
    'aria-invalid': Boolean(errors[name]),
    'aria-describedby': errors[name] ? `c-${name}-error` : undefined,
  })
  const fieldError = (name) =>
    errors[name] ? (
      <p id={`c-${name}-error`} className="mt-1 text-sm font-semibold text-brick">{errors[name]}</p>
    ) : null

  return (
    <form
      aria-labelledby="contact-title"
      onSubmit={handleSubmit}
      className="space-y-4 rounded-2xl border border-rose bg-white p-5"
    >
      <div>
        <label htmlFor="c-name" className={labelClass}>Name</label>
        <input id="c-name" name="name" type="text" required autoComplete="off" className={fieldClass} {...field('name')} />
        {fieldError('name')}
      </div>
      <div>
        <label htmlFor="c-email" className={labelClass}>Email</label>
        <input id="c-email" name="email" type="email" required autoComplete="off" className={fieldClass} {...field('email')} />
        {fieldError('email')}
      </div>
      <div>
        <label htmlFor="c-message" className={labelClass}>Message</label>
        <textarea id="c-message" name="message" rows={4} required className={fieldClass} {...field('message')} />
        {fieldError('message')}
      </div>

      <button
        type="submit"
        disabled={status === 'sending'}
        className="rounded-xl bg-raspberry px-6 py-3 font-semibold text-white hover:bg-raspberry-dark disabled:opacity-60"
      >
        {status === 'sending' ? 'Sending...' : 'Send message'}
      </button>

      <p className="text-sm">
        {USE_BACKEND
          ? 'This is a sample form. Your message is saved on the sample server and no email is sent. Please do not enter real personal details.'
          : 'This is a sample form and does not send your message anywhere. Please do not enter real personal details.'}
      </p>

      {/* Announced to screen readers when the form is submitted */}
      <div role="status" aria-live="polite">
        {status === 'sample' && (
          <p className="rounded-xl bg-rose p-3 font-semibold">Thanks for trying the form. Nothing was sent, because this is a sample.</p>
        )}
        {status === 'saved' && (
          <p className="rounded-xl bg-rose p-3 font-semibold">Thank you. Your message was saved on the sample server. No email is sent.</p>
        )}
        {status === 'error' && formError && (
          <p role="alert" className="rounded-xl border-2 border-brick bg-white p-3 font-semibold text-brick">{formError}</p>
        )}
      </div>
    </form>
  )
}
