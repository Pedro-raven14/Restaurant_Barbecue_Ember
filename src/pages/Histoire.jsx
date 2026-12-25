import { Link } from 'react-router-dom'
import { HISTOIRE } from '../data'
import salle from '../assets/interior.jpg'
import chef from '../assets/chef.jpg'

export default function Histoire() {
  return (
    <>
      <title>L’histoire, Ember</title>
      <section className="hero hero-court">
        <img src={salle} alt="La salle d’Ember, briques et lumières basses" />
        <div className="wrap hero-in"><h1>Une chaudronnerie,<br />puis un feu</h1></div>
      </section>
      <section className="wrap recit">
        <img src={chef} alt="Alex au travail devant les flammes" loading="lazy" />
        <ol>
          {HISTOIRE.map(([an, t, d]) => (
            <li key={an}>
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
