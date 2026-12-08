import { useState } from 'react'
import { traductions } from './data/traductions.js'
import Navigation from './components/Navigation.jsx'
import Accueil from './components/Accueil.jsx'
import Competences from './components/Competences.jsx'
import Projets from './components/Projets.jsx'
import Contact from './components/Contact.jsx'
import PiedDePage from './components/PiedDePage.jsx'
import BoutonWhatsApp from './components/BoutonWhatsApp.jsx'

// Composant principal : il assemble toutes les sections de la maquette.
export default function App() {
  // "langue" est un état : quand il change, React réaffiche la page.
  const [langue, setLangue] = useState('fr')

  // t contient tous les textes dans la langue choisie.
  const t = traductions[langue]

  return (
    <>
      <Navigation t={t} langue={langue} setLangue={setLangue} />
      <main>
        <Accueil t={t} />
        <Competences t={t} langue={langue} />
        <Projets t={t} langue={langue} />
        <Contact t={t} />
      </main>
      <PiedDePage t={t} />
      <BoutonWhatsApp />
    </>
  )
}
