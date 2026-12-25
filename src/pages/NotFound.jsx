import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="page perdu">
      <title>Page introuvable, Ember</title>
      <div className="wrap">
        <h1>Parti en fumée</h1>
        <p>Cette page n’existe pas ou n’existe plus.</p>
        <Link to="/" className="btn">Retour à l’accueil</Link>
      </div>
    </div>
  )
}
