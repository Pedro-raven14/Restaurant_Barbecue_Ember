import { useState } from 'react'
import { Link, NavLink, Outlet, ScrollRestoration, useLocation } from 'react-router-dom'
import { Menu as MenuIcon, X } from 'lucide-react'
import { HORAIRES } from '../data'
import { immediat } from '../immediat'
import { useApparition } from '../useApparition'
import { usePrechargement } from '../usePrechargement'

const LIENS = [
  ['/menu', 'La carte'],
  ['/histoire', 'L’histoire'],
]

function Header() {
  const [ouvert, setOuvert] = useState(false)
  const fermer = () => setOuvert(false)
  return (
    <header className="header">
      <div className="wrap header-in">
        <Link to="/" className="logo" onClick={fermer}>Ember</Link>
        <button
          className="burger"
          aria-expanded={ouvert}
          aria-controls="nav"
          aria-label={ouvert ? 'Fermer le menu' : 'Ouvrir le menu'}
          {...immediat(() => setOuvert((o) => !o))}
        >
          {ouvert ? <X /> : <MenuIcon />}
        </button>
        <nav id="nav" className={ouvert ? 'nav open' : 'nav'}>
          {LIENS.map(([to, label]) => (
            <NavLink key={to} to={to} onClick={fermer}>{label}</NavLink>
          ))}
          <Link to="/reservation" className="btn" onClick={fermer}>Réserver</Link>
        </nav>
      </div>
    </header>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-in">
        <p className="footer-mark" aria-hidden="true">Ember</p>
        <dl className="hours">
          {HORAIRES.map(([j, h]) => (
            <div key={j}><dt>{j}</dt><dd>{h}</dd></div>
          ))}
        </dl>
        <address>
          Bordeaux<br />
          <a href="tel:+33500000000">05 00 00 00 00</a>
        </address>
      </div>
      <div className="wrap footer-legal">
        <span>Site fictif, réalisé pour un portfolio. Le restaurant, les personnes, les prix et les coordonnées sont inventés.</span>
        <Link to="/mentions-legales">Mentions légales</Link>
        <a href="https://pedro-akpaoka.vercel.app">Voir le portfolio</a>
      </div>
    </footer>
  )
}

export default function Layout() {
  useApparition(useLocation().pathname)
  usePrechargement()
  return (
    <>
      <ScrollRestoration />
      <a className="skip" href="#contenu">Aller au contenu</a>
      <Header />
      <main id="contenu"><Outlet /></main>
      <Footer />
    </>
  )
}
