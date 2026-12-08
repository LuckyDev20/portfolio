import Apparition from './Apparition.jsx'

// Petit composant réutilisé en haut de chaque section.
// Ses "props" (surtitre, titre, intro) changent selon la section.
export default function EnTeteSection({ surtitre, titre, intro }) {
  return (
    <Apparition className="entete-section">
      <p className="entete-section__surtitre">{surtitre}</p>
      <h2 className="entete-section__titre">{titre}</h2>
      {/* L'intro est facultative : on ne l'affiche que si elle existe */}
      {intro && <p className="entete-section__intro">{intro}</p>}
    </Apparition>
  )
}
