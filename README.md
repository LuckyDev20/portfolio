# Portfolio — Loukman Ouedraogo

Portfolio personnel de développeur web et mobile : bilingue (français / anglais), responsive et animé, conçu de la maquette au déploiement.

### 🌐 [Voir le site en ligne → loukman-ouedraogo.vercel.app](https://loukman-ouedraogo.vercel.app)

## Fonctionnalités

- Sections : accueil, compétences, projets, contact
- Version française et anglaise, avec changement de langue instantané
- Mise en page adaptée au mobile, à la tablette et à l'ordinateur
- Animations au défilement, titre « machine à écrire », navigation qui suit la lecture
- Formulaire de contact avec validation des champs
- Contact direct par WhatsApp
- Accessibilité : textes alternatifs, navigation au clavier, respect du réglage « réduire les animations »

## Technologies

- **React 19** pour l'interface, découpée en composants
- **Vite** pour le développement et la compilation
- **CSS** sans framework : variables CSS, Flexbox, Grid, media queries
- **ESLint** pour la qualité du code
- **Vercel** pour l'hébergement, avec déploiement automatique à chaque `git push`

## Lancer le projet en local

```bash
npm install
npm run dev
```

Puis ouvrir http://localhost:5173

## Organisation du code

```
src/
├── main.jsx          Point d'entrée : affiche <App /> dans #root
├── App.jsx           Assemble les sections et gère la langue
├── index.css         Charte graphique (variables CSS), mise en page et animations
├── data/             Contenus : textes FR/EN, compétences, projets
└── components/       Un composant par section de la maquette
```

Pour ajouter un projet, il suffit d'ajouter un objet dans `src/data/projets.js`.

## Conception

- 📄 [Cahier des charges](docs/cahier-des-charges.md)
- 🎨 [Charte graphique](docs/charte-graphique.md)
- 🖌️ [Maquettes sur Figma](https://www.figma.com/design/y5owS9XV2MmFOzNcDU5FTF/portfolio-Loukman?node-id=7-7&t=rhbJ3YvDG67aJhU1-1)

### Aperçu des maquettes

<table>
  <tr>
    <th>Mobile</th>
    <th>Ordinateur</th>
  </tr>
  <tr>
    <td valign="top"><img src="docs/maquettes/accueil-mobile.png" alt="Maquette mobile" width="250"></td>
    <td valign="top"><img src="docs/maquettes/accueil-desktop.png" alt="Maquette ordinateur"></td>
  </tr>
</table>

## Contact

- Email : ouedraogoloukman54@gmail.com
- GitHub : [LuckyDev20](https://github.com/LuckyDev20)
