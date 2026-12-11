// La liste des projets affichés sur le site.
// Exigence du cahier des charges : ajouter un projet = ajouter un objet ici,
// sans toucher à la mise en page.
// Le champ "image" est facultatif : sans image, la carte affiche un cadre neutre.
export const projets = [
  {
    id: 'e-tontine',
    statut: { fr: 'En ligne', en: 'Live' },
    titre: { fr: 'E-Tontine', en: 'E-Tontine' },
    description: {
      fr: 'Application mobile (PWA) pour gérer une tontine : cotisations, calendrier des tours, '
        + 'paiements Orange Money confirmés par le bénéficiaire, pénalités et rappels automatiques. '
        + 'Conçue avec de vrais utilisateurs au Burkina Faso.',
      en: 'Mobile app (PWA) to run a rotating savings group: contributions, payout calendar, '
        + 'Orange Money payments confirmed by the recipient, late fees and automatic reminders. '
        + 'Built with real users in Burkina Faso.',
    },
    technos: ['React', 'Node.js', 'Express', 'PostgreSQL', 'PWA'],
    image: '/projets/e-tontine.jpg',
    demo: 'https://ebf-tontine.vercel.app',
    code: 'https://github.com/LuckyDev20/tontine',
  },
  {
    id: 'portfolio',
    statut: { fr: 'En ligne', en: 'Live' },
    titre: { fr: 'Portfolio personnel', en: 'Personal portfolio' },
    description: {
      fr: 'Mon site de présentation, bilingue et responsive, conçu de la maquette au déploiement.',
      en: 'My bilingual, responsive personal website, built from mockup to deployment.',
    },
    technos: ['React', 'CSS', 'Vite'],
    image: '/projets/portfolio.png', // capture d'écran, dans public/projets/
    demo: 'https://loukman-ouedraogo.vercel.app',
    code: 'https://github.com/LuckyDev20/portfolio',
  },
]
