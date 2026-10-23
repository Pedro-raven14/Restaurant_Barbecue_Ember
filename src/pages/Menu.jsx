import { useState } from 'react'
import { ArrowRight, Flame } from 'lucide-react'
import { Link } from 'react-router-dom'

/* ─── Data ──────────────────────────────────────────────────── */
const CATEGORIES = [
  {
    id: 'feu',
    label: 'Du Feu',
    items: [
      { num: '01', name: 'Beef Brisket 12H',   desc: 'Fumé au chêne, pickles maison',              price: '24€' },
      { num: '02', name: 'Poulet Brûlé',        desc: 'Marinade miso, purée fumée',                price: '19€' },
      { num: '03', name: 'Légumes au Feu',      desc: 'Sauce tahini, herbes brûlées',              price: '16€' },
      { num: '04', name: 'Côte de Boeuf 1KG',  desc: 'Maturée 48h, à partager, chimichurri',      price: '78€' },
      { num: '05', name: 'Travers de Porc',     desc: 'Lacqué miel-moutarde, slaw maison',         price: '22€' },
      { num: '06', name: 'Agneau aux Braises',  desc: 'Épices ras-el-hanout, yaourt fumé',         price: '27€' },
    ],
  },
  {
    id: 'commencer',
    label: 'Pour Commencer',
    items: [
      { num: '01', name: 'Os à Moelle Brûlé',  desc: 'Gremolata, pain au levain grillé',          price: '11€' },
      { num: '02', name: 'Burrata Fumée',       desc: 'Tomates charbonnées, huile de piment',      price: '13€' },
      { num: '03', name: 'Ailes au Feu',        desc: 'Glaze miel-chipotle, oignons pickles',      price: '10€' },
      { num: '04', name: 'Huîtres Flambées',    desc: 'Beurre noisette, citron brûlé',             price: '15€' },
      { num: '05', name: 'Tartare de Boeuf',    desc: 'Câpres, jaune d\'œuf, toast charbonné',     price: '14€' },
    ],
  },
  {
    id: 'finir',
    label: 'Pour Finir',
    items: [
      { num: '01', name: 'Crème Brûlée Fumée', desc: 'Vanille bourbon, caramel au chalumeau',     price: '9€' },
      { num: '02', name: 'Fondant Chocolat',   desc: 'Coeur coulant, glace noix de pécan',        price: '10€' },
      { num: '03', name: 'Tarte Tatin',        desc: 'Pommes flambées calvados, crème fraîche',   price: '8€' },
      { num: '04', name: 'Fromages du Jour',   desc: 'Sélection affinée, confit de figue',        price: '12€' },
    ],
  },
]

/* ─── Component ─────────────────────────────────────────────── */
export default function Menu() {
  const [activeTab, setActiveTab] = useState('feu')
  const active = CATEGORIES.find((c) => c.id === activeTab)

  return (
    <div style={{ backgroundColor: 'var(--ember-cream)', minHeight: '100vh' }}>

      {/* ── Page header ── */}
      <section className="pt-16 pb-0 max-w-screen-xl mx-auto px-6 md:px-12">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 pt-8">
          <h1
            className="font-display font-black uppercase leading-none"
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(72px, 14vw, 180px)',
              color: 'transparent',
              WebkitTextStroke: '2px #111111',
              lineHeight: 0.88,
            }}
          >
            LE MENU
            <span style={{ color: 'var(--ember-orange)', WebkitTextStroke: 'none' }}>.</span>
          </h1>
          <div
            className="inline-block self-start sm:self-end font-display font-black text-sm tracking-widest uppercase text-white px-5 py-3 -rotate-3 flex-shrink-0 whitespace-nowrap"
            style={{ backgroundColor: 'var(--ember-orange)', fontFamily: 'var(--font-display)' }}
          >
            FORMULE MIDI 27€
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mt-8 flex-wrap">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveTab(cat.id)}
              className={`font-display font-black text-sm uppercase tracking-wider px-5 py-3 border-2 border-black transition-colors ${
                activeTab === cat.id
                  ? 'bg-black text-white'
                  : 'bg-transparent text-black hover:bg-black/10'
              }`}
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </section>

      {/* ── Menu items ── */}
      <section className="max-w-screen-xl mx-auto px-6 md:px-12 pb-16 mt-2">
        <div className="divide-y-2 divide-black/15">
          {active?.items.map(({ num, name, desc, price }) => (
            <div
              key={num}
              className="flex items-center justify-between gap-4 py-5 group"
            >
              <div className="flex items-baseline gap-5 min-w-0">
                <span
                  className="font-display font-bold text-sm text-black/25 flex-shrink-0 w-6"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {num}
                </span>
                <div className="min-w-0">
                  <p
                    className="font-display font-black uppercase text-black leading-tight group-hover:text-[var(--ember-orange)] transition-colors"
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: 'clamp(22px, 3.5vw, 36px)',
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
                className="font-display font-black flex-shrink-0 text-2xl md:text-3xl"
                style={{ fontFamily: 'var(--font-display)', color: 'var(--ember-orange)' }}
              >
                {price}
              </span>
            </div>
          ))}
        </div>

        {/* Full menu CTA */}
        <div className="mt-10 pt-6 border-t-2 border-black/15">
          <Link
            to="/reservation"
            className="inline-flex items-center gap-3 font-display font-black text-2xl md:text-3xl uppercase text-black hover:text-[var(--ember-orange)] transition-colors group"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            RÉSERVER UNE TABLE
            <ArrowRight size={28} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>

      {/* ── Info banner ── */}
      <section className="bg-black py-12">
        <div className="max-w-screen-xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
            <div className="flex flex-col md:flex-row items-center md:items-start gap-3">
              <Flame size={24} className="flex-shrink-0" style={{ color: 'var(--ember-orange)' }} />
              <div>
                <p
                  className="font-display font-black text-white uppercase text-lg"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  Tout passe par le feu
                </p>
                <p className="text-white/50 text-sm mt-1" style={{ fontFamily: 'var(--font-body)' }}>
                  Cuisson au bois de chêne, chaque plat est unique
                </p>
              </div>
            </div>
            <div className="flex flex-col md:flex-row items-center md:items-start gap-3">
              <Flame size={24} className="flex-shrink-0" style={{ color: 'var(--ember-orange)' }} />
              <div>
                <p
                  className="font-display font-black text-white uppercase text-lg"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  Produits locaux
                </p>
                <p className="text-white/50 text-sm mt-1" style={{ fontFamily: 'var(--font-body)' }}>
                  Éleveurs et maraîchers de la région bordelaise
                </p>
              </div>
            </div>
            <div className="flex flex-col md:flex-row items-center md:items-start gap-3">
              <Flame size={24} className="flex-shrink-0" style={{ color: 'var(--ember-orange)' }} />
              <div>
                <p
                  className="font-display font-black text-white uppercase text-lg"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  Carte du moment
                </p>
                <p className="text-white/50 text-sm mt-1" style={{ fontFamily: 'var(--font-body)' }}>
                  La carte évolue selon les saisons et les arrivages
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  )
}
