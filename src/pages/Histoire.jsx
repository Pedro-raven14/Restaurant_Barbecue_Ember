import { Flame } from 'lucide-react'
import { Link } from 'react-router-dom'
import chefImg    from '../assets/chef (1).jpg'
import interiorImg from '../assets/interior.jpg'
import heroImg     from '../assets/hero (1).jpg'

const TIMELINE = [
  {
    year: '2019',
    title: 'L\'étincelle',
    text: 'Alex quitte une étoile parisienne avec une seule idée en tête : cuisiner au feu, sans fioritures. Il pose ses valises à Bordeaux et ouvre Ember dans une ancienne chaudronnerie du quai des Chartrons.',
  },
  {
    year: '2020',
    title: 'Le fumoir',
    text: 'Construction du fumoir maison en briques réfractaires. Premier brisket 12h sorti à 7h du matin. La file d\'attente commence à 11h45.',
  },
  {
    year: '2022',
    title: 'Le bar à cocktails',
    text: 'Ouverture du comptoir cocktails fumés. Léa rejoint l\'aventure et signe une carte de 12 cocktails, tous passés par le feu ou la fumée.',
  },
  {
    year: '2024',
    title: 'Ember aujourd\'hui',
    text: 'Toujours au même endroit, toujours le même principe. Le menu change avec les saisons, le feu ne s\'éteint jamais.',
  },
]

const VALUES = [
  {
    title: 'Le feu avant tout',
    text: 'Chaque technique de cuisson passe par le bois. Chêne pour les viandes, hêtre pour les légumes, cerisier pour les cocktails.',
  },
  {
    title: 'Local, vraiment',
    text: 'Nos producteurs sont à moins de 80 km. On les connait par leurs prénoms et on se raconte nos semaines le lundi matin.',
  },
  {
    title: 'Pas de show-off',
    text: 'Pas de sous-vide, pas de siphons, pas de cuisine moléculaire. Si on ne peut pas l\'expliquer à notre grand-mère, on ne le fait pas.',
  },
]

export default function Histoire() {
  return (
    <div className="bg-black min-h-screen">

      {/* ── Hero section ── */}
      <section className="relative h-[50vh] md:h-[60vh] flex items-end overflow-hidden">
        <img
          src={interiorImg}
          alt="Intérieur d'Ember — briques et lumières tamisées"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
        <div className="relative z-10 max-w-screen-xl mx-auto px-6 md:px-12 pb-12 w-full">
          <p
            className="font-display font-bold text-sm tracking-widest uppercase mb-3"
            style={{ color: 'var(--ember-orange)', fontFamily: 'var(--font-display)' }}
          >
            — Depuis 2019
          </p>
          <h1
            className="font-display font-black uppercase leading-none text-white"
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(52px, 10vw, 130px)',
              lineHeight: 0.9,
            }}
          >
            L'HISTOIRE
            <br />
            <em className="not-italic" style={{ color: 'var(--ember-orange)' }}>D'EMBER</em>
          </h1>
        </div>
      </section>

      {/* ── Intro ── */}
      <section className="max-w-screen-xl mx-auto px-6 md:px-12 py-16 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center">
          <div>
            <h2
              className="font-display font-black uppercase leading-none text-white mb-6"
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(42px, 6vw, 80px)',
                lineHeight: 0.92,
              }}
            >
              PAS DE CHICHI.
              <br />
              <em className="not-italic" style={{ color: 'var(--ember-orange)' }}>JUSTE LE FEU.</em>
            </h2>
            <p
              className="text-white/70 text-base md:text-lg leading-relaxed mb-6"
              style={{ fontFamily: 'var(--font-body)' }}
            >
              On ne fait pas dans la demi-mesure. Ici, tout passe par le feu&nbsp;:
              viandes maturées, légumes brûlés, cocktails fumés au bois de chêne.
            </p>
            <p
              className="text-white/70 text-base md:text-lg leading-relaxed"
              style={{ fontFamily: 'var(--font-body)' }}
            >
              <strong className="text-white">Pas de chichi, juste du goût, de la chaleur et des gens qui se marrent.</strong>
            </p>
            <p
              className="mt-8 text-white/50 text-lg italic"
              style={{ fontFamily: 'var(--font-body)' }}
            >
              Alex, chef &amp; pyromane
            </p>
          </div>
          <div className="relative">
            <img
              src={chefImg}
              alt="Alex, chef d'Ember, devant son four à bois"
              className="w-full object-cover"
              style={{ aspectRatio: '4/5' }}
            />
            <div
              className="absolute bottom-0 left-0 right-0 h-1"
              style={{ backgroundColor: 'var(--ember-orange)' }}
            />
          </div>
        </div>
      </section>

      {/* ── Timeline ── */}
      <section style={{ backgroundColor: 'var(--ember-cream)' }} className="py-16 md:py-24">
        <div className="max-w-screen-xl mx-auto px-6 md:px-12">
          <h2
            className="font-display font-black uppercase leading-none text-black mb-12 md:mb-16"
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(48px, 8vw, 100px)',
              lineHeight: 0.9,
            }}
          >
            L'AVENTURE
            <span style={{ color: 'var(--ember-orange)' }}>.</span>
          </h2>

          <div className="relative">
            {/* Vertical line — desktop */}
            <div
              className="absolute left-16 top-0 bottom-0 w-px hidden md:block"
              style={{ backgroundColor: 'var(--ember-orange)', opacity: 0.3 }}
            />

            <div className="space-y-12 md:space-y-0">
              {TIMELINE.map(({ year, title, text }, i) => (
                <div
                  key={year}
                  className="relative md:grid md:grid-cols-[128px_1fr] md:gap-8 md:pb-12 group"
                >
                  {/* Year */}
                  <div className="flex items-center gap-4 mb-4 md:mb-0 md:flex-col md:items-end md:pt-1">
                    <div
                      className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 md:order-2 md:self-start md:ml-auto md:relative md:z-10"
                      style={{ backgroundColor: 'var(--ember-orange)' }}
                    >
                      <Flame size={14} className="text-white" />
                    </div>
                    <span
                      className="font-display font-black text-2xl md:text-xl"
                      style={{ color: 'var(--ember-orange)', fontFamily: 'var(--font-display)' }}
                    >
                      {year}
                    </span>
                  </div>

                  {/* Content */}
                  <div className="md:pl-8 border-l-2 border-black/10 md:border-l-0 pl-6 md:pl-0">
                    <h3
                      className="font-display font-black uppercase text-black text-2xl md:text-3xl mb-2"
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      {title}
                    </h3>
                    <p
                      className="text-black/60 leading-relaxed"
                      style={{ fontFamily: 'var(--font-body)' }}
                    >
                      {text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Values ── */}
      <section className="bg-black py-16 md:py-24">
        <div className="max-w-screen-xl mx-auto px-6 md:px-12">
          <h2
            className="font-display font-black uppercase leading-none text-white mb-12"
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(40px, 6vw, 80px)',
              lineHeight: 0.9,
            }}
          >
            NOS VALEURS
            <span style={{ color: 'var(--ember-orange)' }}>.</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {VALUES.map(({ title, text }) => (
              <div key={title} className="border-t-2 pt-6" style={{ borderColor: 'var(--ember-orange)' }}>
                <h3
                  className="font-display font-black uppercase text-white text-2xl mb-3"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {title}
                </h3>
                <p
                  className="text-white/60 leading-relaxed"
                  style={{ fontFamily: 'var(--font-body)' }}
                >
                  {text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Photo + CTA ── */}
      <section className="relative overflow-hidden">
        <img
          src={heroImg}
          alt="Grillade au feu de bois chez Ember"
          className="w-full h-64 md:h-96 object-cover"
        />
        <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
          <div className="text-center">
            <p
              className="font-display font-black uppercase text-white mb-6"
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(28px, 4vw, 52px)',
              }}
            >
              Venez vivre l'expérience.
            </p>
            <Link
              to="/reservation"
              className="inline-flex items-center gap-3 font-display font-black text-sm tracking-widest uppercase px-8 py-4 text-white transition-opacity hover:opacity-90"
              style={{ backgroundColor: 'var(--ember-orange)', fontFamily: 'var(--font-display)' }}
            >
              RÉSERVER UNE TABLE
            </Link>
          </div>
        </div>
      </section>

    </div>
  )
}
