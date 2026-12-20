# INSFP 2026/2027 | Cisco de A à Z

Application de révision en français pour le BTS réseaux. Version 0.5 (phases 1 à 9) : accueil et parcours en quatre niveaux, avec 37 cours publiés. L’aperçu de l’accueil mène au simulateur IOS : il modélise quelques modes, VLAN et interfaces sans accéder au réseau. Les configurations et sauvegardes de ce simulateur sont limitées à la session ouverte. 22 fiches de travaux pratiques, 10 questions par chapitre et un examen blanc chronométré avec correction et historique local. Les fichiers de topologie Packet Tracer ne sont pas fournis. Les outils d’adressage paraîtront dans une version suivante. Ce site pédagogique n’est pas une certification Cisco ou un programme officiel de l’INSFP.

## Démarrage local

Utilisez Node.js 22. Depuis le dossier qui contient `package.json` :

```sh
npm ci
npm run dev
```

Ouvrez `http://localhost:3000`. Pour valider et essayer la version de production :

```sh
npm run build
npm run start
```

Pour refaire les vérifications Chromium locales :

```sh
npx playwright install chromium
npm test
```

`npm test` démarre `next start` après une compilation en mode production. Le thème, les favoris et la reprise sont stockés dans le navigateur. Changer de navigateur ou effacer les données du site réinitialise ces préférences. Il n’y a pas de compte ni de base de données.

## Mettre en ligne sur Vercel

1. Décompressez le ZIP et créez un dépôt Git. Poussez le contenu du dossier `insfp-cisco`, avec `package.json` et `package-lock.json` à la racine. Ne poussez pas `node_modules` ni `.next`.
2. Dans Vercel, choisissez **Add New > Project**, puis importez ce dépôt. Vérifiez que le dossier racine sélectionné contient `package.json` et que le framework détecté est **Next.js**. Node.js 22 est déclaré dans `package.json`.
3. Ne renseignez aucune variable d’environnement. Cliquez **Deploy**, puis vérifiez la page d’accueil, `/parcours` et un chapitre sur l’URL attribuée. Aucun déploiement Vercel n’a été exécuté pour ce ZIP.

Sources : [Next.js sur Vercel](https://vercel.com/docs/frameworks/full-stack/nextjs) · [Déploiement depuis Git](https://vercel.com/docs/git).

## Contenu et exemples

Le catalogue est dans `data/chapters/index.ts`. Chaque cours publié est dans un fichier TypeScript. Testez les exemples dans Packet Tracer sur une topologie isolée et sur le modèle d’équipement prévu. La syntaxe et les fonctions peuvent varier selon le modèle et la version d’IOS. Les sources Cisco de chaque chapitre sont listées sur sa page.
