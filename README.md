# camelia-logistics.com

Site vitrine de **Camelia Logistics** (livraison, déménagement et transport au Cameroun).
HTML, CSS et JavaScript statiques, sans framework ni étape de build, servis par le nginx d'entrée du VPS
(voir « Déploiement »).

## Le concept : « le trajet »

Sur la page d'accueil, une route SVG traverse toute la page. Un véhicule vu de dessus la parcourt au rythme du
défilement, s'arrête aux cinq étapes d'une commande (commande reçue → chauffeur assigné → colis récupéré → en route
→ livré), change de modèle selon la section (tricycle, fourgonnette, camion Dina) et arrive sur le téléchargement
de l'application. Sans JavaScript, la page reste un document complet et lisible.

Référence de direction artistique validée : `docs/prototype-trajet.html`. Contenu validé : `CONTENT.md`.

## Arborescence

```
index.html                 Accueil (le trajet)
api-partenaires.html       Documentation API partenaires      ┐
legal.html                 À propos & mentions légales        │
privacy-policy/            Politique de confidentialité       │ URLs déclarées dans
terms-of-service/          Conditions d'utilisation           │ App Store Connect et
account-deletion/          Suppression de compte              │ Google Play Console :
support/                   Support                            ┘ ne jamais les changer
suivi/                     Suivi d'une livraison et paiement (lien privé, voir plus bas)
404.html                   Page introuvable
assets/css/site.css        Charte commune (couleurs, typo, nav, pied de page)
assets/css/home.css        Accueil : route, véhicule, arrêts, sections
assets/css/page.css        Pages secondaires
assets/css/track.css       Page de suivi
assets/js/site.js          Menu mobile, apparitions, copie de code (toutes les pages)
assets/js/journey.js       Route, véhicule, statut, animations Lottie (accueil)
assets/js/track.js         Page de suivi : lecture du statut, bouton « Payer »
assets/lottie/             Animations .lottie auto-hébergées
assets/vendor/             GSAP, lottie-web light (versions dans CREDITS.md)
assets/fonts/              Polices WOFF2 auto-hébergées
tools/set-contact-email.sh Remplacement de l'adresse email partout
```

## Email de contact

L'adresse affichée partout est **`camelialogisticss@gmail.com`** (provisoire). Pour la remplacer par une adresse
du domaine, en une commande :

```sh
tools/set-contact-email.sh contact@camelia-logistics.com
```

## Prévisualiser en local

```sh
python3 -m http.server 8000   # puis http://localhost:8000
```

## Page de suivi

`https://camelia-logistics.com/suivi/#<tracking_token>` : statut d'une livraison et, pour une commande partenaire,
bouton « Payer ». C'est la seule page qui appelle l'API, par `/v1/track/…` **sur le domaine du site** : le nginx du
VPS relaie ce chemin, et lui seul (dépôt backend, `deploy/nginx/conf.d/30-*.conf`). Contrat : dépôt backend,
`docs/specs/07-api.md` § 7.6.6.

- Le jeton est dans le fragment (`#…`) : il n'arrive pas dans les journaux avec l'adresse de la page.
- La page n'affiche jamais le code de remise ni un numéro complet : le lien circule. Le total ne s'affiche que tant
  que le paiement est ouvert.
- Avec `python3 -m http.server`, l'API n'est pas relayée : la page affiche « Aucune livraison ».

## Déploiement

Le site est servi par le nginx d'entrée du VPS (stack `camelia-edge`, dépôt backend `deploy/nginx/`), sur
`camelia-logistics.com` ; `www.` redirige en 301 vers le domaine nu. Aucun conteneur dédié, aucun build.

```sh
# sur le VPS
git -C /var/www/camelia-website pull --ff-only
```

Le dossier est monté en lecture seule dans nginx (`/srv/www/website`) : un `git pull` suffit, sans redémarrage.
Ne pas ajouter de fichier `CNAME` (inutile hors GitHub Pages).

## Points d'attention

- Les cinq URLs de la colonne de droite ci-dessus sont déclarées dans les stores : ne pas les renommer.
  Elles sont servies telles quelles par nginx (`try_files $uri $uri/`).
- Le dépôt entier est cloné sur le VPS : `.git/`, `docs/`, `tools/` et les `*.md` ne doivent jamais être servis.
  Le nginx les refuse (404) ; ne pas retirer ces règles.
- Couleurs du logo (bleu ciel, magenta, jaune, rouge, vert) : **uniquement pour les statuts**, jamais en aplat.
- Aucune mention de suivi en temps réel, de position en direct ou d'offres à comparer : l'application V2 ne
  fonctionne pas ainsi (voir `CONTENT.md`, § 1).
- Bibliothèques, polices, animations et licences : `CREDITS.md`.
