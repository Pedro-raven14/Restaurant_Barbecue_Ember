export default function Plats({ plats }) {
  return (
    <ul className="plats">
      {plats.map((p) => (
        <li key={p.nom}>
          <div>
            <h3>{p.nom}</h3>
            <p>{p.desc}</p>
          </div>
          <span className="prix">{p.prix} €</span>
        </li>
      ))}
    </ul>
  )
}
