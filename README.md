# INSFP 2026/2027 | Cisco de A à Z

Application de révision en français pour le BTS réseaux. Version 0.7 : cours, maquette interactive, ateliers, révision et outils : accueil et parcours en quatre niveaux, avec 37 cours publiés. L’aperçu de l’accueil mène au simulateur IOS : il modélise quelques modes, VLAN et interfaces sans accéder au réseau. La maquette `/simulateur/topologie` ajoute deux PC, deux commutateurs et un routeur sélectionnables. Les pings modélisés dépendent des liens, adresses, passerelles et réglages des ports. Ni IOS réel, ni topologie libre, ni Packet Tracer complet. Les configurations et sauvegardes de ces simulateurs sont limitées à la session ouverte. 22 fiches de travaux pratiques, 10 questions par chapitre et un examen blanc chronométré avec correction et historique local. Les fichiers de topologie Packet Tracer ne sont pas fournis. Les cinq outils couvrent IPv4, VLSM, wildcard ACL, binaire/décimal/hexadécimal et IPv6. Recherchez un chapitre ou une commande avec Ctrl+K (⌘+K sur Mac). Ce site pédagogique n’est pas une certification Cisco ou un programme officiel de l’INSFP.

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

## Installation Web et vérifications

Sur le site déployé en HTTPS, les navigateurs compatibles peuvent proposer une installation après chargement. La lecture hors ligne se limite aux pages déjà chargées et effectivement mises en cache ; les pages non consultées affichent une page hors connexion. Les liens externes et la mise en cache complète du site ne sont pas disponibles hors ligne. Le service worker n’est pas actif en mode développement.

Après `npm run build`, `npm run lighthouse` lance un audit mobile de l’accueil via Chromium local. Les mesures dépendent de la machine et ne constituent pas un résultat de production Vercel. Lancez `npx playwright install chromium` auparavant. Les scénarios navigateur sont dans `tests/`.

Cette version publie 37 chapitres et 232 chaînes de commandes distinctes. Les guides Cisco servent de références ; les exemples n’ont pas été exécutés sur du matériel ou dans Packet Tracer. Le seuil de 300 commandes du cahier des charges n’est pas atteint dans cette version.
