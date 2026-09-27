# Magda — Accompagnement au bien vieillir

Site vitrine statique (Astro) pour l'accompagnement de seniors autonomes à Bayonne, Ondres et Capbreton.

## Démarrer

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # génère dist/
npm run preview  # sert dist/ en local
```

## À compléter avant la mise en ligne

Tout se trouve dans [`src/config.ts`](src/config.ts) :

- **Photo de Magda** : déposer le fichier dans `public/images/` (format portrait, ~1000×1250 px) et renseigner `photo.src`.
- **Mentions légales** : nom complet, statut, SIRET, adresse, n° de déclaration Services à la personne.
- **Hébergeur** : Netlify par défaut ; remplacer par Cloudflare, Inc. si le site est déployé sur Cloudflare Pages.
- **E-mail** (optionnel) : renseigner `contact.email` pour afficher un lien mailto.
- **Formulaire** (optionnel) : créer un formulaire sur formspree.io et coller son identifiant dans `formspreeId`. La mention RGPD s'affiche automatiquement.

Et le nom de domaine réel dans [`astro.config.mjs`](astro.config.mjs) (`site`) et [`public/robots.txt`](public/robots.txt).

## Déployer

- **Netlify** : connecter le dépôt, la configuration est lue depuis `netlify.toml`.
- **Cloudflare Pages** : preset « Astro », commande `npm run build`, dossier de sortie `dist`.
