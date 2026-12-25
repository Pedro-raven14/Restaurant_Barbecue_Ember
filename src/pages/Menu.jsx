import { Link } from 'react-router-dom'
import Plats from '../components/Plats'
import { CARTE } from '../data'

export default function Menu() {
  return (
    <div className="clair page">
      <title>La carte, Ember</title>
      <div className="wrap">
        <div className="page-tete">
          <h1>La carte</h1>
          <p className="chapo">Elle bouge avec les saisons et les arrivages. Nos éleveurs et maraîchers sont à moins de 80 km. Formule du midi à 27 €.</p>
        </div>
        <nav className="ancres" aria-label="Rubriques de la carte">
          {CARTE.map((c) => <a key={c.id} href={`#${c.id}`}>{c.titre}</a>)}
        </nav>
        {CARTE.map((c) => (
          <section key={c.id} id={c.id} className="duo rubrique">
            <h2>{c.titre}</h2>
            <Plats plats={c.plats} />
          </section>
        ))}
        <p className="page-fin"><Link to="/reservation" className="btn">Réserver une table</Link></p>
      </div>
    </div>
  )
}
