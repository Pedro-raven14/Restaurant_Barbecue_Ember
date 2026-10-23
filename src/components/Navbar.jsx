import { useState, useEffect } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { Menu, X } from 'lucide-react'

/* SVG Instagram inline — lucide-react v1 ne l'exporte pas */
function InstagramIcon({ size = 20 }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
      <circle cx="12" cy="12" r="4"/>
      <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none"/>
    </svg>
  )
}

const NAV_LINKS = [
  { label: 'Menu',       to: '/menu' },
  { label: 'Histoire',   to: '/histoire' },
  { label: 'Galerie',    to: '/galerie' },
  { label: 'Réservation', to: '/reservation' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen]         = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Fermer le menu mobile au changement de route
  const closeMenu = () => setOpen(false)

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-black/95 backdrop-blur-sm' : 'bg-black'
      }`}
    >
      <nav className="max-w-screen-xl mx-auto px-6 flex items-center justify-between h-16 md:h-18">

        {/* Logo */}
        <Link to="/" onClick={closeMenu} className="flex items-center gap-2">
          <span
            className="font-display font-black text-2xl tracking-tight text-white uppercase leading-none"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            EMBER
          </span>
          <span
            className="w-2 h-2 rounded-full mt-0.5"
            style={{ backgroundColor: 'var(--ember-orange)' }}
          />
        </Link>

        {/* Desktop nav */}
        <ul className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map(({ label, to }) => (
            <li key={to}>
              <NavLink
                to={to}
                className={({ isActive }) =>
                  `font-display font-bold text-sm tracking-widest uppercase transition-colors duration-200 ${
                    isActive
                      ? 'text-[var(--ember-orange)]'
                      : 'text-white hover:text-[var(--ember-orange)]'
                  }`
                }
              >
                {label}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Right actions */}
        <div className="hidden md:flex items-center gap-4">
          <Link
            to="/reservation"
            className="font-display font-black text-sm tracking-widest uppercase px-5 py-2.5 text-white transition-opacity hover:opacity-90"
            style={{ backgroundColor: 'var(--ember-orange)' }}
          >
            Book a Table
          </Link>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="text-white hover:text-[var(--ember-orange)] transition-colors"
          >
            <InstagramIcon size={20} />
          </a>
        </div>

        {/* Mobile burger */}
        <button
          className="md:hidden text-white p-1"
          aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile drawer */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 bg-black ${
          open ? 'max-h-screen py-4' : 'max-h-0'
        }`}
      >
        <ul className="flex flex-col gap-1 px-6 pb-4">
          {NAV_LINKS.map(({ label, to }) => (
            <li key={to}>
              <NavLink
                to={to}
                onClick={closeMenu}
                className={({ isActive }) =>
                  `block font-display font-black text-2xl uppercase tracking-wide py-2 border-b border-white/10 transition-colors ${
                    isActive
                      ? 'text-[var(--ember-orange)]'
                      : 'text-white'
                  }`
                }
              >
                {label}
              </NavLink>
            </li>
          ))}
          <li className="pt-4">
            <Link
              to="/reservation"
              onClick={closeMenu}
              className="block text-center font-display font-black text-sm tracking-widest uppercase px-5 py-3 text-white"
              style={{ backgroundColor: 'var(--ember-orange)' }}
            >
              Book a Table
            </Link>
          </li>
        </ul>
      </div>
    </header>
  )
}
