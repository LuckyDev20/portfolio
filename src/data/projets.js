// La liste des projets affichés sur le site.
// Exigence du cahier des charges : ajouter un projet = ajouter un objet ici,
// sans toucher à la mise en page.
export const projets = [
  {
    id: 'portfolio',
    statut: { fr: 'En cours', en: 'In progress' },
    titre: { fr: 'Portfolio personnel', en: 'Personal portfolio' },
    description: {
      fr: 'Mon site de présentation, bilingue et responsive, conçu de la maquette au déploiement.',
      en: 'My bilingual, responsive personal website, built from mockup to deployment.',
    },
    technos: ['React', 'CSS', 'Vite'],
    demo: 'https://loukman-ouedraogo.vercel.app',
    code: 'https://github.com/LuckyDev20/portfolio',
  },
  {
    id: 'tontine',
    statut: { fr: 'Bientôt', en: 'Coming soon' },
    titre: { fr: 'Gestion de tontine', en: 'Tontine manager' },
    description: {
      fr: 'Application pour gérer les membres, les cotisations et les tours de bénéficiaires.',
      en: 'An app to manage members, contributions and payout rounds of a savings group.',
    },
    technos: ['React', 'Node.js', 'PostgreSQL'],
    demo: '#',
    code: '#',
  },
]
