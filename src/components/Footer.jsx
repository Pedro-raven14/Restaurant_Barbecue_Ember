import { Link } from 'react-router-dom'
import { Music } from 'lucide-react'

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

const TICKER_ITEMS = [
  'SINCE 2019', 'FEU DE BOIS', 'BORDEAUX', 'SINCE 2019', 'FEU DE BOIS', 'BORDEAUX',
  'SINCE 2019', 'FEU DE BOIS', 'BORDEAUX', 'SINCE 2019', 'FEU DE BOIS', 'BORDEAUX',
]

export default function Footer() {
  return (
    <footer className="bg-black overflow-hidden">

      {/* Newsletter section */}
      <section className="max-w-screen-xl mx-auto px-6 py-16 md:py-20">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8">
          <div className="max-w-sm">
            <h2
              className="font-display font-black text-4xl md:text-5xl uppercase leading-tight text-white mb-3"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              RECOIS LES SOIRÉES
              <br />SPÉCIALES
            </h2>
            <p className="text-white/60 text-sm leading-relaxed">
              DJ sets, dîners à quatre mains, nouveaux cocktails.
              Un mail par mois, pas plus.
            </p>
          </div>
          <form
            onSubmit={(e) => e.preventDefault()}
            className="flex w-full max-w-md border border-white/30"
          >
            <input
              type="email"
              placeholder="ton@email.com"
              aria-label="Adresse email pour la newsletter"
              className="flex-1 bg-transparent px-5 py-4 text-white placeholder-white/40 text-sm outline-none font-body"
            />
            <button
              type="submit"
              aria-label="S'inscrire"
              className="px-5 py-4 text-white transition-opacity hover:opacity-80"
              style={{ backgroundColor: 'var(--ember-orange)' }}
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </button>
          </form>
        </div>
      </section>

      {/* Ticker */}
      <div className="relative py-4 overflow-hidden" style={{ backgroundColor: 'var(--ember-orange)' }}>
        <div className="ticker-track">
          {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, i) => (
            <span
              key={i}
              className="font-display font-black text-2xl md:text-3xl uppercase tracking-widest text-black mx-6 flex-shrink-0"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {item}
              <span className="mx-4 opacity-60">&#x2022;</span>
            </span>
          ))}
        </div>
      </div>

      {/* EMBER giant text */}
      <div
        className="relative overflow-hidden select-none"
        style={{ backgroundColor: 'var(--ember-black)' }}
      >
        <p
          className="font-display font-black uppercase text-center leading-none"
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(100px, 22vw, 320px)',
            color: 'var(--ember-orange)',
            letterSpacing: '-0.02em',
            lineHeight: 0.85,
            padding: '0.05em 0',
          }}
        >
          EMBER
        </p>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10 px-6 py-5">
        <div className="max-w-screen-xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-white/40 text-xs">
          <p style={{ fontFamily: 'var(--font-body)' }}>
            &copy; 2025 EMBER · Restaurant fictif créé à des fins de portfolio
          </p>
          <div className="flex items-center gap-6">
            <Link to="/mentions-legales" className="hover:text-white transition-colors">
              Mentions légales
            </Link>
            <Link to="/confidentialite" className="hover:text-white transition-colors">
              Confidentialité
            </Link>
            <Link to="/cookies" className="hover:text-white transition-colors">
              Cookies
            </Link>
          </div>
          <div className="flex items-center gap-3">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="border border-white/20 p-2 hover:border-[var(--ember-orange)] hover:text-white transition-colors"
            >
            <InstagramIcon size={16} />
            </a>
            <a
              href="https://tiktok.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="TikTok"
              className="border border-white/20 p-2 hover:border-[var(--ember-orange)] hover:text-white transition-colors"
            >
              <Music size={16} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
