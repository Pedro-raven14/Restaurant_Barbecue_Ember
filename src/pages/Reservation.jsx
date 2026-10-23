import { useState } from 'react'
import { Clock, Phone, CheckCircle } from 'lucide-react'

const HEURES = [
  '19:00', '19:30', '20:00', '20:30', '21:00', '21:30', '22:00',
]

const HORAIRES = [
  { jour: 'Lundi',    heures: 'Fermé' },
  { jour: 'Mardi',    heures: '19h — 23h' },
  { jour: 'Mercredi', heures: '19h — 23h' },
  { jour: 'Jeudi',    heures: '19h — 23h' },
  { jour: 'Vendredi', heures: '12h — 14h30 · 19h — 23h' },
  { jour: 'Samedi',   heures: '12h — 14h30 · 19h — 23h' },
  { jour: 'Dimanche', heures: 'Fermé' },
]

export default function Reservation() {
  const [form, setForm] = useState({
    date:      '',
    heure:     '',
    personnes: '2',
    nom:       '',
    email:     '',
    telephone: '',
    message:   '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <div style={{ backgroundColor: 'var(--ember-cream)', minHeight: '100vh' }}>

      {/* ── Page header ── */}
      <section className="max-w-screen-xl mx-auto px-6 md:px-12 pt-10 pb-8">
        <h1
          className="font-display font-black uppercase leading-none text-black"
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(56px, 10vw, 130px)',
            lineHeight: 0.88,
          }}
        >
          UNE
          <br />
          <em className="not-italic" style={{ color: 'var(--ember-orange)' }}>TABLE</em>
          <span className="text-black">?</span>
        </h1>
        <p
          className="mt-4 text-black/60 text-lg"
          style={{ fontFamily: 'var(--font-body)' }}
        >
          Réservation en ligne en 30 secondes.
        </p>
      </section>

      {/* ── Main grid ── */}
      <section className="max-w-screen-xl mx-auto px-6 md:px-12 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">

          {/* Left — infos */}
          <div>
            {/* Horaires */}
            <div className="space-y-3 mb-8">
              <div className="flex items-center gap-2 mb-4">
                <Clock size={16} style={{ color: 'var(--ember-orange)' }} />
                <span
                  className="text-black/60 text-sm font-body"
                  style={{ fontFamily: 'var(--font-body)' }}
                >
                  Ouvert mardi-samedi · 19h-23h (et midi ven-sam)
                </span>
              </div>
              {HORAIRES.map(({ jour, heures }) => (
                <div
                  key={jour}
                  className="flex items-baseline justify-between border-b border-black/10 pb-3"
                >
                  <span
                    className="font-display font-black text-black uppercase text-base md:text-lg"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {jour}
                  </span>
                  <span
                    className={`font-body text-sm md:text-base ${
                      heures === 'Fermé' ? 'text-black/30' : 'text-black/70'
                    }`}
                    style={{ fontFamily: 'var(--font-body)' }}
                  >
                    {heures}
                  </span>
                </div>
              ))}
            </div>

            {/* Last call */}
            <div
              className="inline-block font-display font-black text-sm tracking-widest uppercase text-white px-5 py-3 mb-6"
              style={{ backgroundColor: 'var(--ember-orange)', fontFamily: 'var(--font-display)' }}
            >
              LAST CALL COCKTAILS 22H30
            </div>

            {/* Phone */}
            <div className="flex items-center gap-2">
              <Phone size={16} style={{ color: 'var(--ember-orange)' }} />
              <span className="text-black/60 text-sm font-body" style={{ fontFamily: 'var(--font-body)' }}>
                Ou appelez&nbsp;:&nbsp;
              </span>
              <a
                href="tel:+33500000000"
                className="font-display font-black text-black underline hover:text-[var(--ember-orange)] transition-colors"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                05 00 00 00 00
              </a>
            </div>
          </div>

          {/* Right — form */}
          <div className="border-2 border-black bg-[var(--ember-cream)] p-6 md:p-8">
            {submitted ? (
              <div className="flex flex-col items-center justify-center py-12 text-center gap-4">
                <CheckCircle
                  size={48}
                  style={{ color: 'var(--ember-orange)' }}
                />
                <h2
                  className="font-display font-black text-3xl uppercase text-black"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  Réservation envoyée !
                </h2>
                <p
                  className="text-black/60 max-w-xs"
                  style={{ fontFamily: 'var(--font-body)' }}
                >
                  On vous confirme par email sous 24h. On a hâte de vous accueillir.
                </p>
                <button
                  onClick={() => { setSubmitted(false); setForm({ date:'', heure:'', personnes:'2', nom:'', email:'', telephone:'', message:'' }) }}
                  className="mt-4 font-display font-black text-sm uppercase tracking-widest px-6 py-3 border-2 border-black hover:bg-black hover:text-white transition-colors"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  Nouvelle réservation
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <div className="grid grid-cols-2 gap-4 mb-4">
                  {/* Date */}
                  <div className="col-span-1">
                    <label
                      htmlFor="date"
                      className="block font-display font-bold text-xs uppercase tracking-widest text-black/50 mb-2"
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      Date
                    </label>
                    <input
                      id="date"
                      type="date"
                      name="date"
                      required
                      value={form.date}
                      onChange={handleChange}
                      className="w-full border-2 border-black/20 bg-transparent px-4 py-3 text-black text-sm focus:outline-none focus:border-black transition-colors"
                      style={{ fontFamily: 'var(--font-body)' }}
                    />
                  </div>
                  {/* Heure */}
                  <div className="col-span-1">
                    <label
                      htmlFor="heure"
                      className="block font-display font-bold text-xs uppercase tracking-widest text-black/50 mb-2"
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      Heure
                    </label>
                    <select
                      id="heure"
                      name="heure"
                      required
                      value={form.heure}
                      onChange={handleChange}
                      className="w-full border-2 border-black/20 bg-[var(--ember-cream)] px-4 py-3 text-black text-sm focus:outline-none focus:border-black transition-colors appearance-none"
                      style={{ fontFamily: 'var(--font-body)' }}
                    >
                      <option value="">--:--</option>
                      {HEURES.map((h) => (
                        <option key={h} value={h}>{h}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Personnes */}
                <div className="mb-4">
                  <label
                    htmlFor="personnes"
                    className="block font-display font-bold text-xs uppercase tracking-widest text-black/50 mb-2"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    Personnes
                  </label>
                  <input
                    id="personnes"
                    type="number"
                    name="personnes"
                    min="1"
                    max="12"
                    required
                    value={form.personnes}
                    onChange={handleChange}
                    className="w-full border-2 border-black/20 bg-transparent px-4 py-3 text-black text-sm focus:outline-none focus:border-black transition-colors"
                    style={{ fontFamily: 'var(--font-body)' }}
                  />
                </div>

                {/* Nom */}
                <div className="mb-4">
                  <label
                    htmlFor="nom"
                    className="block font-display font-bold text-xs uppercase tracking-widest text-black/50 mb-2"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    Nom
                  </label>
                  <input
                    id="nom"
                    type="text"
                    name="nom"
                    placeholder="Ton nom"
                    required
                    value={form.nom}
                    onChange={handleChange}
                    className="w-full border-2 border-black/20 bg-transparent px-4 py-3 text-black placeholder-black/30 text-sm focus:outline-none focus:border-black transition-colors"
                    style={{ fontFamily: 'var(--font-body)' }}
                  />
                </div>

                <div className="grid grid-cols-2 gap-4 mb-4">
                  {/* Email */}
                  <div>
                    <label
                      htmlFor="email"
                      className="block font-display font-bold text-xs uppercase tracking-widest text-black/50 mb-2"
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      Email
                    </label>
                    <input
                      id="email"
                      type="email"
                      name="email"
                      placeholder="toi@mail.com"
                      required
                      value={form.email}
                      onChange={handleChange}
                      className="w-full border-2 border-black/20 bg-transparent px-4 py-3 text-black placeholder-black/30 text-sm focus:outline-none focus:border-black transition-colors"
                      style={{ fontFamily: 'var(--font-body)' }}
                    />
                  </div>
                  {/* Téléphone */}
                  <div>
                    <label
                      htmlFor="telephone"
                      className="block font-display font-bold text-xs uppercase tracking-widest text-black/50 mb-2"
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      Téléphone
                    </label>
                    <input
                      id="telephone"
                      type="tel"
                      name="telephone"
                      placeholder="06 00 00 00 00"
                      value={form.telephone}
                      onChange={handleChange}
                      className="w-full border-2 border-black/20 bg-transparent px-4 py-3 text-black placeholder-black/30 text-sm focus:outline-none focus:border-black transition-colors"
                      style={{ fontFamily: 'var(--font-body)' }}
                    />
                  </div>
                </div>

                {/* Message */}
                <div className="mb-6">
                  <label
                    htmlFor="message"
                    className="block font-display font-bold text-xs uppercase tracking-widest text-black/50 mb-2"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    Message (optionnel)
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={3}
                    placeholder="Allergie, occasion spéciale..."
                    value={form.message}
                    onChange={handleChange}
                    className="w-full border-2 border-black/20 bg-transparent px-4 py-3 text-black placeholder-black/30 text-sm focus:outline-none focus:border-black transition-colors resize-none"
                    style={{ fontFamily: 'var(--font-body)' }}
                  />
                </div>

                <button
                  type="submit"
                  className="w-full font-display font-black text-base tracking-widest uppercase text-white py-4 transition-opacity hover:opacity-90 active:scale-[0.99]"
                  style={{ backgroundColor: 'var(--ember-orange)', fontFamily: 'var(--font-display)' }}
                >
                  RÉSERVER
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* ── Location section ── */}
      <section className="bg-black py-16">
        <div className="max-w-screen-xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div>
              <h2
                className="font-display font-black uppercase leading-none mb-6"
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(48px, 8vw, 100px)',
                  lineHeight: 0.9,
                }}
              >
                <span className="text-white">ON SE </span>
                <em className="not-italic" style={{ color: 'var(--ember-orange)' }}>TROUVE</em>
              </h2>
              <address
                className="not-italic text-white/70 text-lg mb-6"
                style={{ fontFamily: 'var(--font-body)' }}
              >
                42 quai des Chartrons,
                <br />33000 Bordeaux
              </address>
              <a
                href="https://maps.google.com/?q=42+quai+des+chartrons+bordeaux"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-display font-black text-sm tracking-widest uppercase text-[var(--ember-orange)] border border-[var(--ember-orange)] px-5 py-3 hover:bg-[var(--ember-orange)] hover:text-white transition-colors"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Ouvrir dans Maps
              </a>
            </div>

            {/* Map embed */}
            <div className="aspect-video w-full overflow-hidden border border-white/10">
              <iframe
                title="Localisation Ember — 42 quai des Chartrons, Bordeaux"
                src="https://www.openstreetmap.org/export/embed.html?bbox=-0.5780%2C44.8480%2C-0.5580%2C44.8620&layer=mapnik&marker=44.8550%2C-0.5680"
                className="w-full h-full grayscale"
                loading="lazy"
                style={{ border: 0, filter: 'grayscale(1) invert(0.9) contrast(0.85)' }}
              />
            </div>
          </div>
        </div>
      </section>

    </div>
  )
}
