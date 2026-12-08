// Pied de page. L'année se met à jour toute seule.
export default function PiedDePage({ t }) {
  const annee = new Date().getFullYear()

  return (
    <footer className="pied">
      <div className="conteneur pied__interieur">
        <p>© {annee} {t.pied.droits}</p>
        <p>{t.pied.signature}</p>
      </div>
    </footer>
  )
}
