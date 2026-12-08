import { useState } from 'react'

// Une carte de projet : c'est le composant "Carte projet" de la maquette Figma.
export default function CarteProjet({ projet, t, langue }) {
  // Si l'image est absente ou introuvable, on affiche le cadre "Capture d'écran du projet".
  const [imageIndisponible, setImageIndisponible] = useState(false)
  const afficherImage = projet.image && !imageIndisponible

  return (
    <article className="carte-projet">
      <div className="carte-projet__apercu">
        {afficherImage ? (
          <img
            src={projet.image}
            alt={`${t.projets.apercu} : ${projet.titre[langue]}`}
            loading="lazy"
            onError={() => setImageIndisponible(true)}
          />
        ) : (
          <>
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M7 8l-4 4 4 4M17 8l4 4-4 4M14 4l-4 16" />
            </svg>
            <span>{t.projets.apercu}</span>
          </>
        )}
      </div>

      <div className="carte-projet__contenu">
        <span className="statut">{projet.statut[langue]}</span>
        <h3 className="carte__titre">{projet.titre[langue]}</h3>
        <p className="carte-projet__description">{projet.description[langue]}</p>

        <ul className="chips">
          {projet.technos.map((techno) => (
            <li key={techno} className="chip">{techno}</li>
          ))}
        </ul>

        <div className="carte-projet__actions">
          <a href={projet.demo} className="bouton bouton--secondaire" target="_blank" rel="noreferrer">
            {t.projets.demo}
          </a>
          <a href={projet.code} className="bouton bouton--secondaire" target="_blank" rel="noreferrer">
            {t.projets.code}
          </a>
        </div>
      </div>
    </article>
  )
}
