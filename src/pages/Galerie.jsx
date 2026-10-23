import { useState } from 'react'
import { X } from 'lucide-react'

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
import heroImg     from '../assets/hero (1).jpg'
import chefImg     from '../assets/chef (1).jpg'
import cocktailImg from '../assets/cocktail.jpg'
import interiorImg from '../assets/interior.jpg'

/* ─── Data ──────────────────────────────────────────────────── */
const PHOTOS = [
  { src: interiorImg, alt: 'Salle principale — ambiance tamisée et briques apparentes', category: 'ambiance' },
  { src: cocktailImg, alt: 'Cocktail fumé signature sous cloche de verre',              category: 'cocktails' },
  { src: chefImg,     alt: 'Alex, chef, en plein travail sur le grill à bois',          category: 'cuisine' },
  { src: heroImg,     alt: 'Côte de boeuf saisie sur braises vives',                   category: 'cuisine' },
  { src: interiorImg, alt: 'Détail — comptoir bar en bois brûlé',                      category: 'ambiance' },
  { src: cocktailImg, alt: 'Old Fashioned fumé, signature Ember',                       category: 'cocktails' },
  { src: heroImg,     alt: 'Beef brisket 12h sorti du fumoir',                          category: 'cuisine' },
  { src: chefImg,     alt: 'Préparation des accompagnements',                            category: 'cuisine' },
  { src: interiorImg, alt: 'Terrasse extérieure — soir d\'été',                        category: 'ambiance' },
  { src: cocktailImg, alt: 'Mezcal sour avec fumée de cerisier',                        category: 'cocktails' },
  { src: heroImg,     alt: 'Agneau sur la broche, cuisson lente',                       category: 'cuisine' },
  { src: chefImg,     alt: 'Le four à bois — coeur battant d\'Ember',                  category: 'cuisine' },
]

const FILTERS = [
  { id: 'tous',      label: 'Tous' },
  { id: 'cuisine',   label: 'Cuisine' },
  { id: 'cocktails', label: 'Cocktails' },
  { id: 'ambiance',  label: 'Ambiance' },
]

/* ─── Page ──────────────────────────────────────────────────── */
export default function Galerie() {
  const [filter, setFilter]   = useState('tous')
  const [lightbox, setLightbox] = useState(null)  // index ou null

  const visible = filter === 'tous'
    ? PHOTOS
    : PHOTOS.filter((p) => p.category === filter)

  const openLightbox = (i) => setLightbox(i)
  const closeLightbox = () => setLightbox(null)
  const prev = () => setLightbox((i) => (i - 1 + visible.length) % visible.length)
  const next = () => setLightbox((i) => (i + 1) % visible.length)

  return (
    <div className="bg-black min-h-screen">

      {/* ── Header ── */}
      <section className="max-w-screen-xl mx-auto px-6 md:px-12 pt-10 pb-8">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <h1
            className="font-display font-black uppercase leading-none"
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(60px, 12vw, 150px)',
              lineHeight: 0.88,
            }}
          >
            <span className="text-white">LA </span>
            <em className="not-italic" style={{ color: 'var(--ember-orange)' }}>GALERIE</em>
          </h1>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-white/50 hover:text-[var(--ember-orange)] transition-colors mb-2"
          >
            <InstagramIcon size={18} />
            <span className="text-sm tracking-widest font-body">@ember.bordeaux</span>
          </a>
        </div>

        {/* Filters */}
        <div className="flex gap-2 mt-8 flex-wrap">
          {FILTERS.map(({ id, label }) => (
            <button
              key={id}
              onClick={() => setFilter(id)}
              className={`font-display font-black text-sm uppercase tracking-widest px-5 py-2.5 border transition-colors ${
                filter === id
                  ? 'border-[var(--ember-orange)] text-[var(--ember-orange)] bg-transparent'
                  : 'border-white/20 text-white/50 hover:border-white hover:text-white'
              }`}
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {label}
            </button>
          ))}
        </div>
      </section>

      {/* ── Grid ── */}
      <section className="max-w-screen-xl mx-auto px-6 md:px-12 pb-20">
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-3 space-y-3">
          {visible.map((photo, i) => (
            <div
              key={i}
              className="break-inside-avoid overflow-hidden cursor-pointer group relative"
              onClick={() => openLightbox(i)}
            >
              <img
                src={photo.src}
                alt={photo.alt}
                className="w-full object-cover group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
              {/* Hover overlay */}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-300 flex items-end p-4 opacity-0 group-hover:opacity-100">
                <p
                  className="text-white text-sm font-body leading-snug"
                  style={{ fontFamily: 'var(--font-body)' }}
                >
                  {photo.alt}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Lightbox ── */}
      {lightbox !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Visionneuse de photo"
          onClick={closeLightbox}
        >
          {/* Image */}
          <div
            className="relative max-w-5xl w-full max-h-[90vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={visible[lightbox].src}
              alt={visible[lightbox].alt}
              className="w-full max-h-[80vh] object-contain"
            />
            <p
              className="text-white/60 text-sm mt-3 text-center"
              style={{ fontFamily: 'var(--font-body)' }}
            >
              {visible[lightbox].alt}
            </p>

            {/* Close */}
            <button
              onClick={closeLightbox}
              aria-label="Fermer"
              className="absolute -top-4 -right-4 md:top-0 md:right-0 w-10 h-10 flex items-center justify-center bg-black border border-white/20 text-white hover:text-[var(--ember-orange)] transition-colors"
            >
              <X size={20} />
            </button>

            {/* Prev */}
            <button
              onClick={prev}
              aria-label="Photo précédente"
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-full pl-3 pr-4 py-4 text-white hover:text-[var(--ember-orange)] transition-colors hidden md:flex items-center gap-1"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M19 12H5M12 5l-7 7 7 7"/></svg>
            </button>

            {/* Next */}
            <button
              onClick={next}
              aria-label="Photo suivante"
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-full pr-3 pl-4 py-4 text-white hover:text-[var(--ember-orange)] transition-colors hidden md:flex items-center gap-1"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </button>
          </div>

          {/* Mobile nav */}
          <div className="absolute bottom-6 left-0 right-0 flex justify-center gap-8 md:hidden">
            <button
              onClick={(e) => { e.stopPropagation(); prev() }}
              aria-label="Photo précédente"
              className="text-white hover:text-[var(--ember-orange)] transition-colors p-2"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M19 12H5M12 5l-7 7 7 7"/></svg>
            </button>
            <span className="text-white/40 self-center font-body text-sm">
              {lightbox + 1} / {visible.length}
            </span>
            <button
              onClick={(e) => { e.stopPropagation(); next() }}
              aria-label="Photo suivante"
              className="text-white hover:text-[var(--ember-orange)] transition-colors p-2"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
