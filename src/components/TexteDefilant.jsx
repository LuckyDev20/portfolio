import { useEffect, useState } from 'react'

// L'utilisateur a-t-il demandé à réduire les animations dans son système ?
const animationsReduites =
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

// Effet "machine à écrire" : écrit un texte, l'efface, puis passe au suivant.
export default function TexteDefilant({ textes }) {
  const [index, setIndex] = useState(0)
  const [texte, setTexte] = useState(animationsReduites ? textes[0] : '')
  const [efface, setEfface] = useState(false)

  useEffect(() => {
    if (animationsReduites) return

    const cible = textes[index % textes.length]
    let attente = efface ? 35 : 70 // vitesse d'effacement et d'écriture
    if (!efface && texte === cible) attente = 1800 // pause quand le texte est complet
    if (efface && texte === '') attente = 300

    const minuteur = setTimeout(() => {
      if (!efface && texte === cible) {
        setEfface(true)
      } else if (efface && texte === '') {
        setEfface(false)
        setIndex((i) => i + 1)
      } else {
        setTexte(efface ? cible.slice(0, texte.length - 1) : cible.slice(0, texte.length + 1))
      }
    }, attente)

    return () => clearTimeout(minuteur) // on nettoie le minuteur à chaque changement
  }, [texte, efface, index, textes])

  return (
    <>
      {/* Les lecteurs d'écran lisent le premier texte, sans l'animation */}
      <span className="sr-only">{textes[0]}</span>
      <span aria-hidden="true">
        {texte}
        <span className="curseur">|</span>
      </span>
    </>
  )
}
