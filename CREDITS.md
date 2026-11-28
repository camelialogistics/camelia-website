# Crédits et licences

Tout ce qui est embarqué dans le site est hébergé dans ce dépôt. Rien n'est chargé depuis un CDN.

## Bibliothèques JavaScript

| Fichier | Bibliothèque | Version exacte | Licence | Chargement |
|---|---|---|---|---|
| `assets/vendor/gsap.min.js` | [GSAP](https://gsap.com) (cœur seul, sans plugin) | 3.15.1 | [GSAP Standard License](https://gsap.com/standard-license), gratuite, usage commercial autorisé | Accueil, `defer` |
| `assets/vendor/lottie_light.min.js` | [lottie-web](https://github.com/airbnb/lottie-web), version « light » (rendu SVG seul) | 5.13.0 | MIT | Accueil, **à la demande**, au premier défilement près d'un arrêt |

Lecteurs Lottie comparés (poids compressé gzip) :

| Lecteur | Poids | Décision |
|---|---|---|
| lottie-web complet | 76 Ko | écarté |
| **lottie-web light** | **46 Ko** | **retenu** |
| @lottiefiles/dotlottie-web 0.83.2 | 31 Ko de JS + 492 Ko de WASM | écarté (hors budget) |

Les fichiers `.lottie` (archives zip) sont décompressés avec l'API native du navigateur `DecompressionStream`,
sans bibliothèque supplémentaire.

Lenis n'est pas utilisé : le lissage GSAP sur le défilement natif suffit et ne pèse pas sur l'INP mobile.

## Polices

| Fichier | Police | Licence | Traitement |
|---|---|---|---|
| `assets/fonts/bricolage-grotesque-var-latin.woff2` | Bricolage Grotesque (Ateliertriay), via @fontsource-variable 5.3.0 | SIL Open Font License 1.1 (`assets/fonts/BricolageGrotesque-OFL.txt`) | Sous-ensemble latin + ponctuation française, graisses 600-800, axe `opsz` figé à 72 : 31 Ko |
| `assets/fonts/plus-jakarta-sans-var-latin.woff2` | Plus Jakarta Sans (Tokotype), via @fontsource-variable 5.3.0 | SIL Open Font License 1.1 (`assets/fonts/PlusJakartaSans-OFL.txt`) | Sous-ensemble latin + ponctuation française, graisses 400-700 : 17 Ko |

Sous-ensembles produits avec fontTools (`varLib.instancer` puis `subset`).

## Animations Lottie (LottieFiles)

Animations de la communauté LottieFiles, publiées sous la
[Lottie Simple License](https://lottiefiles.com/page/license) : usage commercial autorisé, attribution non obligatoire
(elle est faite ici par courtoisie). L'API LottieFiles ne renvoie pas de champ de licence par animation :
**à vérifier une fois sur chaque page ci-dessous** avant la mise en ligne.

Toutes ont été recolorées pour la charte (traits `#0E0E10`, une seule couleur d'accent au plus), réenregistrées
au format `.lottie` et hébergées dans `assets/lottie/`.

| Fichier | Moment | Animation d'origine | Auteur | Modification |
|---|---|---|---|---|
| `box.lottie` | 01 · Commande reçue | [Box Package](https://lottiefiles.com/animations/box-package-JPoPQ1BwDf) | Andri Wiranuari | Recoloration |
| `verified.lottie` | 02 · Chauffeur assigné | [Verified](https://lottiefiles.com/animations/verified-1gMs37ii3H) | Denis Willians | Recoloration |
| `camera-yellow.lottie`, `camera-green.lottie` | 03 · Colis récupéré, 05 · Livré | [Camera snapshot](https://lottiefiles.com/animations/camera-snapshot-IqEwzIm9kv) | Oliver Hoffmann | Recoloration, fin coupée à l'image 140 (l'original efface l'appareil) |
| `bell.lottie` | 04 · En route | [bell](https://lottiefiles.com/animations/bell-Bpi9Gt3G9v) | kelachak | Recoloration |
| `payment.lottie` | 05 · Paiement confirmé | [Payment approved](https://lottiefiles.com/animations/payment-approved-q4szNPukCL) | Abdulahi Omotayo Amuda | Recoloration (accent vert) |
| `popper.lottie` | Arrivée | [Party Popper!](https://lottiefiles.com/animations/party-popper-d5EaOntzTn) | Ashley Chung | Recoloration (blanc + indigo, fond noir) |

## Données et images

| Élément | Source | Licence |
|---|---|---|
| Contour du Cameroun (section Villes) | [Natural Earth](https://www.naturalearthdata.com) via [world-atlas](https://github.com/topojson/world-atlas) 2.0.2 (1:50m), projeté avec d3-geo | Domaine public (Natural Earth), ISC (world-atlas) |
| QR code App Store (`assets/img/qr-app-store.svg`) | Généré avec [qrcode](https://github.com/soldair/node-qrcode) 1.5.4 | MIT (outil) |
| QR code Google Play (`image/badges/playstore-qr.svg`) | Fichier existant du site | — |
| Véhicules, route, carte d'interface, favicon, image de partage | Dessins SVG maison | Camelia Logistics SARL |

## Design

Design par Maximilien Pele.
