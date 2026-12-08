import { useState } from 'react'
import EnTeteSection from './EnTeteSection.jsx'
import Apparition from './Apparition.jsx'

// Adresse du formulaire sur Formspree : les messages arrivent par email.
const FORMSPREE_URL = 'https://formspree.io/f/xgayvjrd'

// Les moyens de contact directs.
// Lien WhatsApp : indicatif 226 + numéro, sans + ni espaces.
const coordonnees = [
  { libelle: 'Email', valeur: 'ouedraogoloukman54@gmail.com', lien: 'mailto:ouedraogoloukman54@gmail.com', icone: 'M3 7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7zM3 7l9 6 9-6' },
  { libelle: 'WhatsApp', valeur: '+226 67 70 98 71', lien: 'https://wa.me/22667709871', icone: 'M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21' },
  { libelle: 'GitHub', valeur: 'github.com/LuckyDev20', lien: 'https://github.com/LuckyDev20', icone: 'M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21' },
]

export default function Contact({ t }) {
  // L'état du formulaire : ce que la personne a tapé dans chaque champ.
  const [champs, setChamps] = useState({ nom: '', email: '', message: '' })
  const [erreurs, setErreurs] = useState({})
  // statut : 'repos' (rien en cours), 'envoi', 'succes' ou 'erreur'
  const [statut, setStatut] = useState('repos')

  // Appelée à chaque frappe : on met à jour le champ modifié.
  function gererChangement(evenement) {
    const { name, value } = evenement.target
    setChamps({ ...champs, [name]: value })
    setErreurs({ ...erreurs, [name]: undefined })
    if (statut !== 'envoi') setStatut('repos')
  }

  // Appelée à l'envoi : on vérifie les champs, puis on envoie à Formspree.
  // "async" permet d'attendre la réponse du serveur avec "await".
  async function gererEnvoi(evenement) {
    evenement.preventDefault() // empêche le rechargement de la page

    const nouvellesErreurs = {}
    if (champs.nom.trim() === '') nouvellesErreurs.nom = t.contact.erreurNom
    if (!/^\S+@\S+\.\S+$/.test(champs.email)) nouvellesErreurs.email = t.contact.erreurEmail
    if (champs.message.trim().length < 10) nouvellesErreurs.message = t.contact.erreurMessage

    setErreurs(nouvellesErreurs)
    if (Object.keys(nouvellesErreurs).length > 0) return // on s'arrête s'il y a des erreurs

    setStatut('envoi')

    try {
      // fetch envoie une requête HTTP POST avec le message au format JSON.
      const reponse = await fetch(FORMSPREE_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          nom: champs.nom,
          email: champs.email, // Formspree l'utilise comme adresse de réponse
          message: champs.message,
          _subject: `Portfolio : nouveau message de ${champs.nom}`,
        }),
      })

      if (!reponse.ok) throw new Error(`Erreur ${reponse.status}`)

      setStatut('succes')
      setChamps({ nom: '', email: '', message: '' }) // on vide le formulaire
    } catch {
      // Pas de connexion, ou Formspree a refusé le message
      setStatut('erreur')
    }
  }

  return (
    <section id="contact" className="section">
      <div className="conteneur contact">
        <div className="contact__infos">
          <EnTeteSection surtitre={t.contact.surtitre} titre={t.contact.titre} intro={t.contact.intro} />

          <Apparition as="ul" className="coordonnees" delai={100}>
            {coordonnees.map((c) => (
              <li key={c.libelle}>
                <a href={c.lien} className="coordonnee" target="_blank" rel="noreferrer">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d={c.icone} />
                  </svg>
                  <span>
                    <span className="coordonnee__libelle">{c.libelle}</span>
                    <span className="coordonnee__valeur">{c.valeur}</span>
                  </span>
                </a>
              </li>
            ))}
          </Apparition>
        </div>

        <Apparition className="contact__formulaire" delai={200}>
        <form className="formulaire" onSubmit={gererEnvoi} noValidate>
          <div className="champ">
            <label htmlFor="nom">{t.contact.nom}</label>
            <input id="nom" name="nom" type="text" placeholder={t.contact.nomExemple} value={champs.nom} onChange={gererChangement} />
            {erreurs.nom && <p className="champ__erreur">{erreurs.nom}</p>}
          </div>

          <div className="champ">
            <label htmlFor="email">{t.contact.email}</label>
            <input id="email" name="email" type="email" placeholder="vous@exemple.com" value={champs.email} onChange={gererChangement} />
            {erreurs.email && <p className="champ__erreur">{erreurs.email}</p>}
          </div>

          <div className="champ">
            <label htmlFor="message">{t.contact.message}</label>
            <textarea id="message" name="message" rows="5" placeholder={t.contact.messageExemple} value={champs.message} onChange={gererChangement} />
            {erreurs.message && <p className="champ__erreur">{erreurs.message}</p>}
          </div>

          <button type="submit" className="bouton bouton--principal bouton--plein" disabled={statut === 'envoi'}>
            {statut === 'envoi' ? t.contact.envoiEnCours : t.contact.envoyer}
          </button>

          {/* aria-live : les lecteurs d'écran annoncent le message quand il apparaît */}
          <div aria-live="polite">
            {statut === 'succes' && <p className="formulaire__succes">{t.contact.succes}</p>}
            {statut === 'erreur' && <p className="champ__erreur">{t.contact.erreurEnvoi}</p>}
          </div>
        </form>
        </Apparition>
      </div>
    </section>
  )
}
