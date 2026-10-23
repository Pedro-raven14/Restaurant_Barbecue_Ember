import { Link } from 'react-router-dom'
import { ArrowRight, ChevronDown, Flame } from 'lucide-react'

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
import heroImg    from '../assets/hero (1).jpg'
import chefImg    from '../assets/chef (1).jpg'
import cocktailImg from '../assets/cocktail.jpg'
import interiorImg from '../assets/interior.jpg'

/* ─── Data ──────────────────────────────────────────────────── */
const TICKER_ITEMS = [
  'FEU DE BOIS', 'COCKTAILS FUMÉS', 'PRODUITS LOCAUX', 'AMBIANCE GUARANTEED',
  'FEU DE BOIS', 'COCKTAILS FUMÉS', 'PRODUITS LOCAUX', 'AMBIANCE GUARANTEED',
]

const STATS = [
  { value: '120°C', label: 'Fumoir maison' },
  { value: '48H',   label: 'Maturation minimum' },
  { value: '100%',  label: 'Produits locaux' },
]

const MENU_PREVIEW = [
  { num: '01', name: 'Beef Brisket 12H',  desc: 'Fumé au chêne, pickles maison',       price: '24€' },
  { num: '02', name: 'Poulet Brûlé',      desc: 'Marinade miso, purée fumée',           price: '19€' },
  { num: '03', name: 'Légumes au Feu',    desc: 'Sauce tahini, herbes brûlées',         price: '16€' },
  { num: '04', name: 'Côte de Boeuf 1KG', desc: 'Maturée 48h, à partager, chimichurri', price: '78€' },
]

/* ─── Sub-components ────────────────────────────────────────── */

/** Badge rotatif type "WOOD FIRE · SINCE 2019" */
function SpinBadge({ dark = false }) {
  const circleText = 'WOOD FIRE · SINCE 2019 · WOOD FIRE · SINCE 2019 · '
  const chars = circleText.split('')
  const total = chars.length

  return (
    <div className={`relative w-24 h-24 md:w-28 md:h-28 flex-shrink-0`}>
      {/* Rotating text ring */}
      <svg
        viewBox="0 0 100 100"
        className="spin-slow absolute inset-0 w-full h-full"
        aria-hidden="true"
      >
        <defs>
          <path id="circle" d="M 50,50 m -37,0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0" />
        </defs>
        <text
          fontSize="9"
          fontFamily="var(--font-display)"
          fontWeight="800"
          fill={dark ? '#111' : '#E8490F'}
          letterSpacing="1.5"
        >
          <textPath href="#circle">{circleText}</textPath>
        </text>
      </svg>
      {/* Center icon */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div
          className="w-10 h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center"
          style={{ backgroundColor: 'var(--ember-orange)' }}
        >
          <Flame size={20} className="text-white" />
        </div>
      </div>
    </div>
  )
}

/* ─── Sections ──────────────────────────────────────────────── */

function HeroSection() {
  return (
    <section className="relative min-h-screen flex flex-col justify-end overflow-hidden">
      {/* Background image */}
      <img
        src={heroImg}
        alt="Viande grillée au feu de bois chez Ember"
        className="absolute inset-0 w-full h-full object-cover object-center"
        loading="eager"
      />
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-black/20" />

      {/* Opening badge — top right */}
      <div className="absolute top-24 right-6 md:right-12">
        <div className="relative">
          {/* Outer rotating ring */}
          <svg
            viewBox="0 0 120 120"
            className="spin-slow w-28 h-28 md:w-32 md:h-32"
            aria-hidden="true"
          >
            <defs>
              <path id="badge-circle" d="M 60,60 m -44,0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0" />
            </defs>
            <circle cx="60" cy="60" r="48" fill="var(--ember-orange)" />
            <text
              fontSize="9"
              fontFamily="var(--font-display)"
              fontWeight="900"
              fill="black"
              letterSpacing="2"
            >
              <textPath href="#badge-circle">SAT · 19H · OPEN · TUES ·&nbsp;&nbsp;SAT · 19H · OPEN · TUES ·&nbsp;&nbsp;</textPath>
            </text>
          </svg>
          {/* Center flame */}
          <div className="absolute inset-0 flex items-center justify-center">
            <Flame size={22} className="text-black" />
          </div>
        </div>
      </div>

      {/* Hero content */}
      <div className="relative z-10 px-6 md:px-12 pb-16 md:pb-20">
        <h1
          className="font-display font-black uppercase leading-none text-white"
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(64px, 12vw, 160px)',
            lineHeight: 0.9,
          }}
        >
          CUISINE
          <br />
          <em
            className="not-italic"
            style={{ color: 'var(--ember-orange)', fontStyle: 'italic' }}
          >
            DU FEU
          </em>
          <br />
          A BORDEAUX
        </h1>

        <p
          className="mt-6 text-white/80 text-lg md:text-xl max-w-sm"
          style={{ fontFamily: 'var(--font-body)' }}
        >
          Grillades sauvages, cocktails fumés,
          <br />bonne humeur.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-6">
          <Link
            to="/menu"
            className="inline-flex items-center gap-3 font-display font-black text-sm tracking-widest uppercase px-7 py-4 text-white transition-opacity hover:opacity-90"
            style={{ backgroundColor: 'var(--ember-orange)', fontFamily: 'var(--font-display)' }}
          >
            VOIR LE MENU <ArrowRight size={16} />
          </Link>
          <Link
            to="/reservation"
            className="font-display font-black text-sm tracking-widest uppercase text-white border-b-2 pb-0.5 transition-colors hover:text-[var(--ember-orange)] hover:border-[var(--ember-orange)]"
            style={{ borderColor: 'white', fontFamily: 'var(--font-display)' }}
          >
            RÉSERVER
          </Link>
        </div>

        {/* Scroll hint */}
        <div className="mt-12 flex items-center gap-3 text-white/50">
          <div className="flex flex-col items-center">
            <span className="font-display text-xs tracking-widest uppercase mb-2">SCROLL</span>
            <ChevronDown size={18} className="animate-bounce" />
          </div>
          <span
            className="w-2 h-2 rounded-full"
            style={{ backgroundColor: 'var(--ember-orange)' }}
          />
        </div>
      </div>
    </section>
  )
}

function TickerSection() {
  return (
    <div
      className="py-5 overflow-hidden"
      style={{ backgroundColor: 'var(--ember-orange)' }}
    >
      <div className="ticker-track">
        {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, i) => (
          <span
            key={i}
            className="font-display font-black text-2xl md:text-3xl uppercase tracking-widest text-black flex-shrink-0 mx-6"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {item}
            <Flame
              size={20}
              className="inline-block mx-4 text-black/60"
              aria-hidden="true"
            />
          </span>
        ))}
      </div>
    </div>
  )
}

function AboutSection() {
  return (
    <section className="bg-black py-20 md:py-28">
      <div className="max-w-screen-xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center">

          {/* Image + badge */}
          <div className="relative">
            <div
              className="relative overflow-hidden"
              style={{ aspectRatio: '4/5' }}
            >
              <img
                src={chefImg}
                alt="Max, chef et pyromane chez Ember"
                className="w-full h-full object-cover"
              />
              {/* Orange accent border */}
              <div
                className="absolute bottom-0 left-0 right-0 h-1"
                style={{ backgroundColor: 'var(--ember-orange)' }}
              />
            </div>
            {/* Spin badge overlapping */}
            <div className="absolute -top-6 -left-6 md:-top-8 md:-left-8">
              <SpinBadge />
            </div>
          </div>

          {/* Text */}
          <div>
            <p
              className="font-display font-bold text-sm tracking-widest uppercase mb-4"
              style={{ color: 'var(--ember-orange)', fontFamily: 'var(--font-display)' }}
            >
              — L'esprit Ember
            </p>
            <h2
              className="font-display font-black uppercase leading-none text-white mb-6"
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(42px, 7vw, 90px)',
                lineHeight: 0.92,
              }}
            >
              PAS DE CHICHI.
              <br />
              <em
                className="not-italic"
                style={{ color: 'var(--ember-orange)', fontStyle: 'italic' }}
              >
                JUSTE LE FEU.
              </em>
            </h2>
            <p
              className="text-white/70 text-base md:text-lg leading-relaxed mb-8 max-w-md"
              style={{ fontFamily: 'var(--font-body)' }}
            >
              On ne fait pas dans la demi-mesure. Ici, tout passe par le feu&nbsp;:
              viandes maturées, légumes brûlés, cocktails fumés au bois de chêne.{' '}
              <strong className="text-white font-semibold">
                Pas de chichi, juste du goût, de la chaleur et des gens qui se marrent.
              </strong>
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 mb-8">
              {STATS.map(({ value, label }) => (
                <div key={label}>
                  <p
                    className="font-display font-black leading-none"
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: 'clamp(28px, 4vw, 48px)',
                      color: 'var(--ember-orange)',
                    }}
                  >
                    {value}
                  </p>
                  <p
                    className="text-white/50 text-xs uppercase tracking-widest mt-1"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {label}
                  </p>
                </div>
              ))}
            </div>

            <p
              className="text-white/60 text-lg italic"
              style={{ fontFamily: 'var(--font-body)' }}
            >
              Alex, chef &amp; pyromane
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

function MenuPreviewSection() {
  return (
    <section style={{ backgroundColor: 'var(--ember-cream)' }} className="py-20 md:py-28">
      <div className="max-w-screen-xl mx-auto px-6 md:px-12">

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between mb-10 gap-4">
          <h2
            className="font-display font-black uppercase leading-none"
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(60px, 12vw, 160px)',
              color: 'transparent',
              WebkitTextStroke: '2px #111',
              lineHeight: 0.9,
            }}
          >
            LE MENU<span style={{ color: 'var(--ember-orange)', WebkitTextStroke: 'none' }}>.</span>
          </h2>
          <div
            className="inline-block font-display font-black text-sm tracking-widest uppercase text-white px-5 py-3 -rotate-3 flex-shrink-0"
            style={{ backgroundColor: 'var(--ember-orange)', fontFamily: 'var(--font-display)' }}
          >
            FORMULE MIDI 27€
          </div>
        </div>

        {/* Category tabs */}
        <div className="flex gap-2 mb-8 flex-wrap">
          {['DU FEU', 'POUR COMMENCER', 'POUR FINIR'].map((tab, i) => (
            <span
              key={tab}
              className={`font-display font-black text-sm uppercase tracking-wider px-5 py-2.5 border-2 border-black cursor-default transition-colors ${
                i === 0
                  ? 'bg-black text-white'
                  : 'bg-transparent text-black hover:bg-black hover:text-white'
              }`}
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {tab}
            </span>
          ))}
        </div>

        {/* Items */}
        <div className="divide-y-2 divide-black/20">
          {MENU_PREVIEW.map(({ num, name, desc, price }) => (
            <div
              key={num}
              className="flex items-baseline justify-between gap-4 py-5"
            >
              <div className="flex items-baseline gap-5 min-w-0">
                <span
                  className="font-display font-bold text-sm text-black/30 flex-shrink-0"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {num}
                </span>
                <div className="min-w-0">
                  <p
                    className="font-display font-black uppercase text-black leading-tight"
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: 'clamp(20px, 3vw, 32px)',
                    }}
                  >
                    {name}
                  </p>
                  <p
                    className="text-black/50 text-sm mt-0.5"
                    style={{ fontFamily: 'var(--font-body)' }}
                  >
                    {desc}
                  </p>
                </div>
              </div>
              <span
                className="font-display font-black flex-shrink-0"
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(20px, 2.5vw, 28px)',
                  color: 'var(--ember-orange)',
                }}
              >
                {price}
              </span>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-10 border-t-2 border-black/20 pt-8">
          <Link
            to="/menu"
            className="inline-flex items-center gap-3 font-display font-black text-2xl md:text-3xl uppercase text-black hover:text-[var(--ember-orange)] transition-colors group"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            VOIR LA CARTE COMPLÈTE
            <ArrowRight
              size={28}
              className="group-hover:translate-x-1 transition-transform"
            />
          </Link>
        </div>
      </div>
    </section>
  )
}

function GalleryPreviewSection() {
  const photos = [
    { src: interiorImg, alt: 'Ambiance intérieure du restaurant Ember', className: 'col-span-2 row-span-2' },
    { src: chefImg,     alt: 'Le chef au travail sur le grill',          className: 'col-span-1 row-span-1' },
    { src: heroImg,     alt: 'Grillade au feu de bois',                  className: 'col-span-1 row-span-1' },
    { src: cocktailImg, alt: 'Cocktail fumé signature',                   className: 'col-span-1 row-span-2' },
    { src: heroImg,     alt: 'Viande saisie sur braises',                 className: 'col-span-1 row-span-1' },
    { src: chefImg,     alt: 'Préparation en cuisine',                    className: 'col-span-1 row-span-1' },
  ]

  return (
    <section className="bg-black py-16 md:py-24">
      <div className="max-w-screen-xl mx-auto px-6 md:px-12">

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between mb-10 gap-2">
          <h2
            className="font-display font-black uppercase leading-none"
            style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(52px, 10vw, 130px)', lineHeight: 0.9 }}
          >
            <span className="text-white">LA </span>
            <em
              className="not-italic"
              style={{ color: 'var(--ember-orange)', fontStyle: 'italic' }}
            >
              GALERIE
            </em>
          </h2>
          <div className="flex items-center gap-2 text-white/50">
            <InstagramIcon size={16} />
            <span className="font-body text-sm tracking-widest">@ember.bordeaux</span>
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 md:gap-3" style={{ gridAutoRows: '200px' }}>
          {photos.map((photo, i) => (
            <div
              key={i}
              className={`overflow-hidden ${photo.className}`}
            >
              <img
                src={photo.src}
                alt={photo.alt}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-8 text-center">
          <Link
            to="/galerie"
            className="inline-flex items-center gap-2 font-display font-black text-sm tracking-widest uppercase text-white border border-white/30 px-8 py-4 hover:border-[var(--ember-orange)] hover:text-[var(--ember-orange)] transition-colors"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            VOIR TOUTES LES PHOTOS <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  )
}

/* ─── Page ──────────────────────────────────────────────────── */
export default function Home() {
  return (
    <>
      <HeroSection />
      <TickerSection />
      <AboutSection />
      <MenuPreviewSection />
      <GalleryPreviewSection />
    </>
  )
}
