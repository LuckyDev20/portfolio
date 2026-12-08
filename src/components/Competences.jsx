import { competences } from '../data/competences.js'
import EnTeteSection from './EnTeteSection.jsx'
import Apparition from './Apparition.jsx'

// Section Compétences : une carte par catégorie.
export default function Competences({ t, langue }) {
  return (
    <section id="competences" className="section">
      <div className="conteneur">
        <EnTeteSection surtitre={t.competences.surtitre} titre={t.competences.titre} />

        <div className="grille-competences">
          {/* map() transforme chaque élément du tableau en une carte.
              index sert à décaler l'apparition des cartes, une par une. */}
          {competences.map((groupe, index) => (
            <Apparition key={groupe.categorie.fr} as="article" className="carte" delai={index * 100}>
              <h3 className="carte__titre">{groupe.categorie[langue]}</h3>
              <ul className="chips">
                {groupe.technos.map((techno) => (
                  <li key={techno} className="chip">{techno}</li>
                ))}
              </ul>
            </Apparition>
          ))}
        </div>
      </div>
    </section>
  )
}
