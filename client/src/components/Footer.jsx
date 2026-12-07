import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

const PINK = '#D6336C'
const YELLOW = '#FFE066'

const baseLinks = [
  { to: '/', label: 'Home' },
  { to: '/clubs', label: 'Clubs' },
  { to: '/about', label: 'About' },
  { to: '/plan', label: 'My plan' }, 
]


const guestLinks = [
  { to: '/login', label: 'Sign in' },
  { to: '/register', label: 'Register' },
]

const socials = [
  {
    name: 'Instagram',
    href: 'https://instagram.com/',
    path: 'M7 2h10a5 5 0 015 5v10a5 5 0 01-5 5H7a5 5 0 01-5-5V7a5 5 0 015-5zm0 2a3 3 0 00-3 3v10a3 3 0 003 3h10a3 3 0 003-3V7a3 3 0 00-3-3H7zm5 3.5a4.5 4.5 0 110 9 4.5 4.5 0 010-9zm0 2a2.5 2.5 0 100 5 2.5 2.5 0 000-5zM17.5 6a1 1 0 110 2 1 1 0 010-2z',
  },
  {
    name: 'Facebook',
    href: 'https://facebook.com/',
    path: 'M13.5 22v-8h2.7l.4-3.2h-3.1V8.9c0-.9.3-1.5 1.6-1.5h1.7V4.5c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.5-4 4.1v2.3H7.7V14h2.7v8h3.1z',
  },
  {
    name: 'X',
    href: 'https://x.com/',
    path: 'M17.8 3h3l-6.6 7.5L22 21h-6l-4.7-6.1L5.9 21h-3l7-8L2 3h6.2l4.2 5.6L17.8 3zm-1 16.2h1.7L7.3 4.7H5.5l11.3 14.5z',
  },
  {
    name: 'WhatsApp',
    href: 'https://wa.me/',
    path: 'M12 2a10 10 0 00-8.6 15.1L2 22l505-1.3A10 10 0 1012 2zm0 2a8 8 0 11-4.2 14.8l-.3-.2-3 .8.8-2.9-.2-.3A8 8 0 0112 4zm-3 3.5c-.2 0-.5.1-.7.4-.3.3-1 1-1 2.4s1 2.8 1.2 3c.1.2 2 3.1 4.9 4.3 2.4 1 2.9.8 3.4.7.5-.1 1.7-.7 1.9-1.4.2-.7.2-1.2.2-1.4-.1-.1-.3-.2-.7-.4l-1.8-.9c-.3-.1-.5-.1-.7.1l-.9 1.1c-.1.2-.3.2-.6.1-.3-.1-1.1-.4-2.1-1.3-.8-.7-1.3-1.5-1.5-1.8-.1-.3 0-.4.1-.5l.4-.5.3-.4c.1-.2 0-.4 0-.5l-.8-2c-.2-.5-.4-.4-.6-.4H9z',
  },
]

export default function Footer() {
   const { user } = useAuth()
  const links = user ? baseLinks : [...baseLinks, ...guestLinks]
  
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <footer className="on-dark relative mt-28 bg-cocoa text-white">
      {/* Curved ribbon on top */}
      <div className="pointer-events-none absolute inset-x-0 -top-[99px] h-[100px] overflow-hidden" aria-hidden="true">
        <svg
          viewBox="0 0 1440 160"
          preserveAspectRatio="none"
          className="h-full w-full"
        >
          {/* pink ribbon */}
          <path
            d="M0 30 C 240 -20, 540 30, 840 110 C 1030 155, 1270 150, 1440 60 L1440 160 L0 160 Z"
            fill={PINK}
          />
          {/* cocoa body */}
          <path
            className="text-cocoa"
            fill="currentColor"
            d="M0 62 C 240 12, 540 62, 840 132 C 1040 172, 1280 165, 1440 90 L1440 160 L0 160 Z"
          />
        </svg>
      </div>

      <div className="relative mx-auto grid max-w-6xl gap-10 px-4 pb-10 pt-4 md:grid-cols-2">
        {/* Brand */}
        <div className="max-w-sm">
          <Link to="/" className="inline-flex items-center gap-3 no-underline">
            <span
              className="grid h-10 w-10 place-items-center rounded-xl text-sm font-bold text-white"
              style={{ backgroundColor: PINK }}
            >
              AC
            </span>
            <span className="font-display text-xl font-semibold">AfterClass Kigali</span>
          </Link>

          <p className="mt-3 text-sm leading-relaxed text-white/90">
            After-school clubs for parents and teenagers.
          </p>

          <ul className="mt-4 flex gap-3">
            {socials.map((s) => (
              <li key={s.name}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.name}
                  className="grid h-8 w-8 place-items-center rounded-full bg-white text-cocoa transition hover:scale-110"
                >
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
                    <path d={s.path} />
                  </svg>
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Links + contact */}
        <div className="md:justify-self-end">
          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-6 gap-y-3 text-sm md:max-w-md md:justify-end">
              {links.map((l) => (
                <li key={l.label}>
                  <Link
                    to={l.to}
                    className="no-underline decoration-pink-300 underline-offset-4 transition hover:text-[#FFE066]"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <address className="mt-5 text-sm not-italic text-white/90 md:text-right">
            <p>Kigali, Rwanda</p>
            <p className="mt-1">
              Email:{' '}
              <a className="no-underline decoration-pink-300 underline-offset-4" href="mailto:AfterKigali1@gmail.com">
                AfterKigali1@gmail.com
              </a>
            </p>
          </address>

          <div className="mt-5 md:flex md:justify-end">
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-2 rounded-md px-4 py-2 text-sm font-semibold text-cocoa shadow transition hover:brightness-95"
              style={{ backgroundColor: YELLOW }}
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M6 11l6-6 6 6M6 19l6-6 6 6" />
              </svg>
              Back to top
            </button>
          </div>
        </div>
      </div>

      {/* Bottom strip */}
      <div className="border-t-8 py-4 text-center text-xs text-white/80" style={{ borderColor: PINK }}>
        © {new Date().getFullYear()} AfterClass Kigali. All rights reserved.
      </div>
    </footer>
  )
}