import { Link } from 'react-router-dom'
import Plats from '../components/Plats'
import { CARTE } from '../data'
import hero from '../assets/hero.jpg'
import chef from '../assets/chef.jpg'
import cocktail from '../assets/cocktail.jpg'
import salle from '../assets/interior.jpg'

const NUIT = [
  ['19 h', 'On allume', 'Le chêne prend pendant que la salle se remplit.'],
  ['23 h', 'On ferme la porte', 'La salle se vide, le fumoir se cale à 120 °C.'],
  ['3 h', 'On veille', 'Une bûche de temps en temps. Rien d’autre à faire.'],
  ['7 h', 'On sort la viande', 'Croûte noire, cœur fondant. Il n’y en aura pas deux fournées.'],
]

export default function Home() {
  const signatures = CARTE.find((c) => c.id === 'feu').plats.slice(0, 4)
  return (
    <>
      <section className="hero">
        <img src={hero} alt="Pièce de bœuf sur la grille, au milieu des flammes" fetchPriority="high" />
        <div className="wrap hero-in">
          <h1>Cuisine<br />du feu</h1>
          <div className="hero-side">
            <p>Viandes fumées, légumes brûlés et cocktails sous cloche. Tout passe par le bois, à Bordeaux depuis 2019.</p>
            <div className="actions">
              <Link to="/reservation" className="btn">Réserver une table</Link>
              <Link to="/menu" className="lien">Voir la carte</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="nuit">
        <div className="wrap">
          <h2>Le brisket passe<br />la nuit au fumoir</h2>
          <ol>
            {NUIT.map(([h, t, d]) => (
              <li key={h}>
                <time>{h}</time>
                <h3>{t}</h3>
                <p>{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="clair">
        <div className="wrap duo">
          <div>
            <h2>À la carte</h2>
            <p className="chapo">Formule du midi à 27 €, le vendredi et le samedi.</p>
            <Link to="/menu" className="btn btn-noir">Toute la carte</Link>
          </div>
          <Plats plats={signatures} />
        </div>
      </section>

      <section className="esprit">
        <img src={chef} alt="Alex, le chef, devant la grille" loading="lazy" />
        <div className="esprit-txt">
          <h2>Pas de chichi. Juste le feu.</h2>
          <p>Pas de sous-vide, pas de siphon. Si on ne peut pas l’expliquer à notre grand-mère, on ne le fait pas. Chêne pour les viandes, hêtre pour les légumes, cerisier pour les cocktails.</p>
          <p className="signe">Alex, chef et pyromane</p>
          <Link to="/histoire" className="lien">Lire l’histoire</Link>
        </div>
      </section>

      <section className="bar">
        <div className="bar-txt">
          <h2>Au bar, ça fume aussi</h2>
          <p>Douze cocktails signés Léa, tous passés par la flamme ou la cloche. Dernière commande à 22&nbsp;h&nbsp;30.</p>
        </div>
        <img src={cocktail} alt="Cocktail à l’orange sous une cloche pleine de fumée" loading="lazy" />
        <img src={salle} alt="La salle un soir de service" loading="lazy" className="bar-salle" />
      </section>

      <section className="appel">
        <div className="wrap">
          <h2>Il reste une place près du feu</h2>
          <Link to="/reservation" className="btn btn-noir">Réserver une table</Link>
        </div>
      </section>
    </>
  )
}
