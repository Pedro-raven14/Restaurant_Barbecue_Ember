import { Link } from 'react-router-dom'
import Photo from '../components/Photo'
import { HISTOIRE } from '../data'
import { SIZES } from '../sizes'

export default function Histoire() {
  return (
    <>
      <title>L’histoire, Ember</title>
      <section className="hero hero-court">
        <Photo nom="interior" alt="La salle d’Ember, briques et lumières basses" sizes={SIZES.histoire} prioritaire />
        <div className="wrap hero-in"><h1>Une chaudronnerie,<br />puis un feu</h1></div>
      </section>
      <section className="wrap recit">
        <Photo nom="chef" alt="Alex au travail devant les flammes" sizes={SIZES.chefHistoire} />
        <ol>
          {HISTOIRE.map(([an, t, d]) => (
            <li key={an} data-anim>
              <time>{an}</time>
              <div><h2>{t}</h2><p>{d}</p></div>
            </li>
          ))}
        </ol>
      </section>
      <section className="appel">
        <div className="wrap">
          <h2>La suite se passe à table</h2>
          <Link to="/reservation" className="btn btn-noir">Réserver une table</Link>
        </div>
      </section>
    </>
  )
}
