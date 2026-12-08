import { useEffect, useState } from 'react'

const sections = ['competences', 'projets', 'contact']

// Barre de navigation : logo, liens, sélecteur de langue et menu mobile.
export default function Navigation({ t, langue, setLangue }) {
  const [menuOuvert, setMenuOuvert] = useState(false)
  const [progression, setProgression] = useState(0) // pourcentage de la page lue
  const [sectionActive, setSectionActive] = useState('')

  // Barre de progression : on calcule à chaque défilement la part de la page déjà lue.
  useEffect(() => {
    function auDefilement() {
      const hauteurTotale = document.documentElement.scrollHeight - window.innerHeight
      setProgression(hauteurTotale > 0 ? (window.scrollY / hauteurTotale) * 100 : 0)
    }
    window.addEventListener('scroll', auDefilement, { passive: true })
    return () => window.removeEventListener('scroll', auDefilement) // nettoyage
  }, [])

  // Lien actif : on repère la section qui passe au milieu de l'écran.
  useEffect(() => {
    const observateur = new IntersectionObserver(
      (entrees) => {
        entrees.forEach((entree) => {
          if (entree.isIntersecting) setSectionActive(entree.target.id)
        })
      },
      { rootMargin: '-50% 0px -50% 0px' },
    )
    sections.forEach((id) => {
      const element = document.getElementById(id)
      if (element) observateur.observe(element)
    })
    return () => observateur.disconnect()
  }, [])

  const fermerMenu = () => setMenuOuvert(false)
  const classeLien = (id) => (sectionActive === id ? 'nav__lien nav__lien--actif' : 'nav__lien')

  return (
    <header className={progression > 0 ? 'nav nav--defile' : 'nav'}>
      <div className="conteneur nav__interieur">
        <a href="#accueil" className="nav__logo" onClick={fermerMenu}>
          LO<span>.</span>
        </a>

        <nav className={menuOuvert ? 'nav__liens nav__liens--ouvert' : 'nav__liens'}>
          <a href="#competences" className={classeLien('competences')} onClick={fermerMenu}>{t.nav.competences}</a>
          <a href="#projets" className={classeLien('projets')} onClick={fermerMenu}>{t.nav.projets}</a>
          <a href="#contact" className={classeLien('contact')} onClick={fermerMenu}>{t.nav.contact}</a>
        </nav>

        <div className="nav__actions">
          <div className="langue" role="group" aria-label="Langue / Language">
            <button
              className={langue === 'fr' ? 'langue__btn langue__btn--actif' : 'langue__btn'}
              onClick={() => setLangue('fr')}
            >
              FR
            </button>
            <button
              className={langue === 'en' ? 'langue__btn langue__btn--actif' : 'langue__btn'}
              onClick={() => setLangue('en')}
            >
              EN
            </button>
          </div>

          <button
            className="nav__burger"
            aria-label={t.nav.menu}
            aria-expanded={menuOuvert}
            onClick={() => setMenuOuvert(!menuOuvert)}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              {menuOuvert ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 6h16M4 12h16M4 18h16" />}
            </svg>
          </button>
        </div>
      </div>

      {/* Barre de progression de lecture */}
      <div className="nav__progression" style={{ width: `${progression}%` }} aria-hidden="true"></div>
    </header>
  )
}
