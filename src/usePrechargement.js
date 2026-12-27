import { useEffect } from 'react'
import { precharger } from './photos'
import { SIZES } from './sizes'

/* Photos visibles à l’ouverture de chaque page */
const PAGES = {
  '/histoire': [['interior', SIZES.histoire], ['chef', SIZES.chefHistoire]],
}

/* Dès que le visiteur survole, touche ou atteint au clavier un lien, les photos de la page suivante se chargent. */
export function usePrechargement() {
  useEffect(() => {
    const anticiper = ({ target }) => {
      const lien = target.closest?.('a[href]')
      if (lien?.origin === location.origin) PAGES[lien.pathname]?.forEach(([nom, sizes]) => precharger(nom, sizes))
    }
    const signaux = ['pointerover', 'touchstart', 'focusin']
    signaux.forEach((s) => document.addEventListener(s, anticiper, { passive: true }))
    return () => signaux.forEach((s) => document.removeEventListener(s, anticiper))
  }, [])
}
