import { useState } from 'react'
import Apparition from './Apparition.jsx'
import TexteDefilant from './TexteDefilant.jsx'

// Le CV est dans public/cv.pdf (exporté depuis la maquette du CV)
const CV_DISPONIBLE = true

// Section d'accueil (le "hero") : la première chose que voit le visiteur.
export default function Accueil({ t }) {
  // Si la photo n'existe pas encore (public/photo.jpg), on affiche les initiales.
  const [photoIndisponible, setPhotoIndisponible] = useState(false)

  return (
    <section id="accueil" className="accueil">
      {/* Halos lumineux décoratifs en arrière-plan */}
      <div className="accueil__halo accueil__halo--1" aria-hidden="true"></div>
      <div className="accueil__halo accueil__halo--2" aria-hidden="true"></div>

      <div className="conteneur accueil__interieur">
        <Apparition className="accueil__texte">
          <p className="badge-dispo">
            <span className="badge-dispo__point" aria-hidden="true"></span>
            {t.accueil.dispo}
          </p>

          <h1 className="accueil__nom">Loukman Ouedraogo</h1>
          <p className="accueil__titre">
            {/* key : on repart de zéro quand la langue change */}
            <TexteDefilant key={t.accueil.titres[0]} textes={t.accueil.titres} />
          </p>
          <p className="accueil__accroche">{t.accueil.accroche}</p>

          <div className="accueil__boutons">
            <a href="#projets" className="bouton bouton--principal">{t.accueil.voirProjets}</a>
            <a href="#contact" className="bouton bouton--secondaire">{t.accueil.contact}</a>
            {/* Le bouton n'apparaît que si le CV est disponible */}
            {CV_DISPONIBLE && (
            <a href="/cv.pdf" className="lien-cv" download>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2M7 11l5 5 5-5M12 4v12" />
              </svg>
              {t.accueil.cv}
            </a>
            )}
          </div>
        </Apparition>

        <Apparition delai={200}>
          <div className="accueil__photo">
            {photoIndisponible ? (
              <span aria-hidden="true">LO</span>
            ) : (
              <img src="/photo.jpg" alt="Loukman Ouedraogo" onError={() => setPhotoIndisponible(true)} />
            )}
          </div>
        </Apparition>
      </div>
    </section>
  )
}
