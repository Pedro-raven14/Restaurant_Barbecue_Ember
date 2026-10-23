import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="bg-black min-h-screen flex items-center justify-center px-6">
      <div className="text-center">
        <p
          className="font-display font-black uppercase leading-none"
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(100px, 20vw, 240px)',
            color: 'var(--ember-orange)',
            lineHeight: 0.85,
          }}
        >
          404
        </p>
        <h1
          className="font-display font-black uppercase text-white mt-4 mb-6"
          style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(24px, 4vw, 48px)' }}
        >
          Table introuvable.
        </h1>
        <p
          className="text-white/50 mb-8 max-w-sm mx-auto"
          style={{ fontFamily: 'var(--font-body)' }}
        >
          Cette page n'existe pas. Mais notre cuisine, elle, est bien réelle.
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 font-display font-black text-sm tracking-widest uppercase px-7 py-4 text-white"
          style={{ backgroundColor: 'var(--ember-orange)', fontFamily: 'var(--font-display)' }}
        >
          RETOUR À L'ACCUEIL <ArrowRight size={16} />
        </Link>
      </div>
    </div>
  )
}
