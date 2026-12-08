import { projets } from '../data/projets.js'
import EnTeteSection from './EnTeteSection.jsx'
import CarteProjet from './CarteProjet.jsx'
import Apparition from './Apparition.jsx'

// Section Projets : affiche une CarteProjet pour chaque projet de la liste.
export default function Projets({ t, langue }) {
  return (
    <section id="projets" className="section">
      <div className="conteneur">
        <EnTeteSection surtitre={t.projets.surtitre} titre={t.projets.titre} intro={t.projets.intro} />

        <div className="grille-projets">
          {projets.map((projet, index) => (
            <Apparition key={projet.id} className="grille-projets__element" delai={index * 150}>
              <CarteProjet projet={projet} t={t} langue={langue} />
            </Apparition>
          ))}
        </div>
      </div>
    </section>
  )
}
