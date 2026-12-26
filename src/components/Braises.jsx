/* Position (%), dérive (px), taille (px), durée et décalage (s) de chaque étincelle.
   Plus nombreuses à droite : sur les flammes, à gauche, on ne les verrait pas. */
const ETINCELLES = [
  [8, 40, 4, 7, 0], [22, -30, 5, 9, 3.5], [36, 55, 4, 6, 1.2], [46, -20, 5, 8, 5], [52, 35, 4, 7.5, 2.4], [58, -45, 7, 10, 0.6],
  [63, 25, 4, 6.5, 4.2], [68, -35, 5, 8.5, 1.8], [72, 50, 4, 7, 5.6], [77, -25, 6, 9.5, 2.9], [81, 45, 4, 6.2, 0.9], [85, 30, 4, 6.8, 3.3],
  [89, -50, 5, 8, 4.7], [92, 20, 4, 7.4, 6.1], [96, -40, 6, 9, 1.5],
]

export default function Braises() {
  return (
    <span className="braises" aria-hidden="true">
      {ETINCELLES.map(([x, derive, taille, duree, retard]) => (
        <i key={x} style={{ left: `${x}%`, width: taille, height: taille, '--derive': `${derive}px`, animationDuration: `${duree}s`, animationDelay: `${-retard}s` }} />
      ))}
    </span>
  )
}
