# CONTENT.md — Inventaire de contenu, refonte « le trajet » 2026

> **Statut : validé le 28/11/2026.** Les questions du § 11 ont été tranchées par moi, à ta demande (« prends les meilleures décisions »).
> **Source** : `index.html`, `api-partenaires.html`, `legal.html`, `privacy-policy/`, `terms-of-service/`,
> `account-deletion/`, `support/` de la branche `main` (commit `9e12fca`), relus le 28/11/2026.
> **Branche** : `refonte-trajet-2026`, créée depuis `main`.
> **Les corrections de la section 2 de la mission sont appliquées partout ci-dessous.**
> Les mentions *(corrigé)* signalent un texte modifié par rapport à `main` ; *(nouveau)* un texte écrit pour la
> nouvelle structure ; *(inchangé)* un texte repris mot pour mot. Les points à trancher sont regroupés au § 11.

---

## 0. Identité, coordonnées, liens — source unique de vérité

Ces valeurs sont écrites **exactement ainsi** partout : pied de page, données structurées, page support, mentions légales.

| Clé | Valeur |
|---|---|
| Nom commercial | **Camelia Logistics** |
| Raison sociale | **Camelia Logistics SARL**, société à responsabilité limitée de droit camerounais |
| Fondation | **2024**, à Douala |
| Adresse | **Entrée Casa, Douala, Cameroun** |
| Téléphone / WhatsApp (affiché) | **+237 6 57 51 97 44** |
| Téléphone (`tel:`) | `tel:+237657519744` |
| WhatsApp | `https://wa.me/237657519744` |
| Email | `camelialogisticss@gmail.com` — **provisoire, isolé** (voir § 9.1) |
| Domaine | `https://camelia-logistics.com/` |
| Directeur de la publication | **Monsieur Abraham**, Fondateur et Directeur Général |
| Crédit (pied de page) | **Design par Maximilien Pele** |
| Copyright | © *(année courante)* **Camelia Logistics SARL**. Tous droits réservés. |

### Applications (toutes deux disponibles)

| Plateforme | Lien |
|---|---|
| Android | `https://play.google.com/store/apps/details?id=com.camelia.logistics` |
| iOS | `https://apps.apple.com/cm/app/camelia-logistics/id6766570890` |

Supprimés : tout « bientôt disponible », la fonction `comingSoon()`, les deux boutons App Store désactivés,
l'`alt` « Bientôt disponible sur l'App Store ».

### Réseaux sociaux (profils réels uniquement)

| Réseau | Lien |
|---|---|
| Facebook | `https://www.facebook.com/p/Camelia-logistics-100085180665945/` |
| TikTok | `https://www.tiktok.com/@camelia.logistics` |
| WhatsApp | `https://wa.me/237657519744` |
| ~~Instagram~~ | **Retiré** (pointait vers `#`) |

### Chiffres (les seuls du site)

| Chiffre | Libellé | Où |
|---|---|---|
| **2024** | fondée à Douala | Hero |
| **24/7** | support client | Hero, page support |
| **95 %** | livraisons à l'heure | Hero |
| **3+** | villes couvertes | Section villes |

### Villes desservies
**Douala**, **Yaoundé**, **Bafoussam**.

---

## 1. Fonctionnement réel de l'application V2 (texte de référence)

C'est la version qui fait foi. Toute phrase du site doit pouvoir s'y rattacher.

**Les cinq étapes = les cinq arrêts de la route = le ruban de statut de l'app**

| # | Statut | Couleur de statut |
|---|---|---|
| 1 | Commande reçue | Bleu ciel `#30B4FC` |
| 2 | Chauffeur assigné | Magenta `#C018D8` |
| 3 | Colis récupéré | Jaune `#FCC00C` |
| 4 | En route | Rouge `#FC3018` |
| 5 | Livré | Vert `#48D818` |

- **Prix** : calculé automatiquement (distance, type de véhicule, type de service), **affiché avant de commander**. Pas d'offres, pas de comparaison, pas de frais cachés.
- **Attribution** : un chauffeur vérifié, disponible à proximité, accepte la course.
- **Vérification des chauffeurs** : pièce d'identité, permis de conduire et carte grise contrôlés **avant activation** du compte.
- **Preuves** : photo à la collecte, photo à la livraison.
- **Suivi** : **étape par étape**, une notification à chaque changement. **Aucune position en direct, aucune carte de suivi.**
- **Paiement** : **Mobile Money dans l'application (Orange Money, MTN Mobile Money), à la livraison**, quand le client confirme avoir reçu son colis. Rien n'est payé avant la course.
- **Connexion** : numéro de téléphone et email, **ou compte Google**.
- **Annulation** : depuis l'app ; frais possibles selon l'avancement, affichés avant confirmation. **Aucun montant, aucun délai.**

**Canal par service**

| Service | Canal |
|---|---|
| Livraison | Dans l'application |
| Déménagement | Dans l'application |
| Expédition (intervilles) | **Sur demande · WhatsApp**, traité par l'équipe |
| Transport international | **Sur demande · WhatsApp**, traité par l'équipe |
| Stockage | **Sur demande · WhatsApp** *(décision du 27/11 — à reconfirmer, § 11 Q2)* |

**Mots bannis du site** (textes, FAQ, JSON-LD, meta, `alt`) : « temps réel », « en direct », « position »
(au sens du suivi), « suivez votre livraison sur la carte », « offres », « comparez », « sélectionnez votre
transporteur », « confirmez et payez », « bientôt » (App Store).

---

## 2. Page d'accueil (`/`)

### 2.1 Métadonnées *(corrigé)*

| Balise | Valeur |
|---|---|
| `<title>` | `Camelia Logistics — Livraison & transport au Cameroun` |
| `meta description` | `Commandez une livraison, un déménagement ou un transport à Douala, Yaoundé et Bafoussam. Prix affiché avant la commande, paiement Mobile Money à la livraison.` |
| `canonical` | `https://camelia-logistics.com/` |
| `lang` / `og:locale` | `fr` / `fr_CM` |
| OG / Twitter | mêmes titre et description, image `og-cover` **1200×630** noir et blanc (§ 9.2) |

Ancien titre et ancienne description supprimés (« nouvelle génération », « meilleurs transporteurs », « partout au Cameroun », « suivi en temps réel »).

### 2.2 En-tête et navigation *(nouveau)*

- Marque : **Camelia Logistics** en texte (comme le prototype), lien vers `/`.
- Liens : **Le trajet** · **Services** · **Villes** · **Avis** · **Développeurs** · **FAQ** · bouton **Télécharger l'app** (→ `#telecharger`).
- Mobile : bouton **Menu** (`aria-expanded`).
- Lien d'évitement : **Aller au contenu**.

### 2.3 Hero (noir) *(nouveau, validé sur le prototype)*

- **Aucun surtitre** (le badge « Réseau actif · Douala, Yaoundé, Bafoussam » de `main` est supprimé).
- **H1** : **Votre colis prend la route.** *(le point en indigo ; jamais masqué avant le JS)*
- **Phrase d'appui** :
  > Colis, déménagement, expédition : commandez un transporteur vérifié, voyez le prix avant de valider et payez par Mobile Money à la livraison.
- **Boutons** : **App Store** (lien iOS) · **Google Play** (lien Android).
- **Chiffres** : **2024** fondée à Douala · **24/7** support client · **95 %** livraisons à l'heure.
- **Repère sur la route** : `Départ` *(décoratif, `aria-hidden`)*.
- **Pastille de statut** (fixe, bas d'écran) : `Défilez pour démarrer` · `0/5`.

### 2.4 Les arrêts de la livraison (blanc) *(nouveau)*

Surtitre `Le trajet` · **H2 : Cinq arrêts, de la commande au paiement.**

Chaque arrêt : numéro en filigrane (décoratif), libellé de statut, **H3**, paragraphe, carte d'interface
fidèle à l'app V2 (décorative, `aria-hidden`, son contenu est déjà dit dans le paragraphe).
La pastille passe à `<statut> · n/5` quand le véhicule atteint l'arrêt.

#### 01 · Commande reçue — bleu ciel
- **H3** : **Vous commandez. Le prix est déjà là.**
- **Texte** :
  > Posez l'épingle sur la carte, décrivez le colis, choisissez le véhicule. Le prix est calculé automatiquement selon la distance, le véhicule et le type de service, et s'affiche avant que vous validiez : pas de négociation, pas de surprise.
- **Carte d'interface** : `Akwa, Douala` → `Bonamoussadi, Douala` · Véhicule : `Tricycle` · Prix total : ✓ `Affiché avant validation` · bouton `Commander` *(aucun montant inventé)*.
- **Lottie** : carton qui se ferme.

#### 02 · Chauffeur assigné — magenta
- **H3** : **Un transporteur vérifié accepte la course.**
- **Texte** :
  > Le chauffeur disponible le plus proche prend la commande. Sa pièce d'identité, son permis de conduire et sa carte grise ont été contrôlés avant qu'il puisse rouler pour Camelia Logistics.
- **Carte d'interface** : `Votre chauffeur` · `Tricycle · à proximité` · pastille `Course acceptée` · `Pièce d'identité ✓ Vérifiée` · `Permis de conduire ✓ Vérifié` · `Carte grise ✓ Vérifiée` *(aucun nom ni photo de chauffeur)*.
- **Lottie** : badge de vérification.

#### 03 · Colis récupéré — jaune
- **H3** : **Le colis est pris en charge, photo à l'appui.**
- **Texte** :
  > Au point d'enlèvement, le chauffeur photographie votre colis. Cette preuve de collecte est ajoutée à votre commande et vous êtes notifié.
- **Carte d'interface** : vignette photo (pictogramme, pas de vraie photo) · `Preuve de collecte ✓ Photo ajoutée` · statut `Colis récupéré`.
- **Lottie** : appareil photo.

#### 04 · En route — rouge
- **H3** : **En route. Vous êtes prévenu à chaque étape.**
- **Texte** :
  > Pas de carte à surveiller : l'application vous envoie une notification à chaque changement d'étape. Vous savez toujours où en est votre commande, de la prise en charge à la remise.
- **Carte d'interface** : une notification `Camelia Logistics — Votre colis est en route` au-dessus d'une liste d'étapes (Commande reçue ✓ · Chauffeur assigné ✓ · Colis récupéré ✓ · **En route** · Livré). **Aucune carte, aucun point GPS, aucune heure d'arrivée.**
- **Lottie** : notification qui sonne.

#### 05 · Livré — vert
- **H3** : **Livré. Vous confirmez, puis vous payez.**
- **Texte** :
  > À la remise, le chauffeur prend une photo de livraison. Vous confirmez avoir reçu votre colis, puis vous payez dans l'application par Orange Money ou MTN Mobile Money. Rien n'est payé avant la course.
- **Carte d'interface** : `Preuve de livraison ✓ Photo ajoutée` · `Colis reçu ✓ Confirmé` · moyens : `Orange Money` · `MTN Mobile Money` · bouton indigo `Payer par Mobile Money` → état final `Paiement confirmé`.
- **Lottie** : appareil photo, puis validation du paiement.

### 2.5 Services *(corrigé)*

- **Surtitre** : `Services`
- **H2** : **Cinq façons de faire bouger vos marchandises.**
- Le véhicule change sur la route : **tricycle** → **fourgonnette** → **camion Dina** (illustration uniquement,
  le texte ne promet aucun type de véhicule précis).

| H3 | Texte | Mention | Bouton |
|---|---|---|---|
| **Livraison** | Colis de quartier à quartier, à Douala, Yaoundé ou Bafoussam. Prix affiché avant la commande, notification à chaque étape jusqu'à la remise. | `Dans l'application` | → `#telecharger` |
| **Déménagement** | Camion adapté et équipe disponible, pour un logement ou un local professionnel. Commandé depuis l'application, prix affiché avant validation. *(cf. § 11 Q1)* | `Dans l'application` | → `#telecharger` |
| **Expédition** | Envoi de marchandises entre les villes du Cameroun. Notre équipe organise l'enlèvement et la livraison avec vous. | `Sur demande · WhatsApp` | WhatsApp pré-rempli : `Bonjour Camelia Logistics, je souhaite organiser une expédition entre deux villes.` |
| **Stockage** | Entreposage court ou long terme dans nos entrepôts sécurisés, avec accès facilité à vos marchandises. *(inchangé)* | `Sur demande · WhatsApp` | WhatsApp pré-rempli : `Bonjour Camelia Logistics, je souhaite un devis de stockage.` |
| **Transport international** | Marchandises à l'étranger, formalités et suivi douanier pris en charge de bout en bout. *(inchangé)* | `Sur demande · WhatsApp` | WhatsApp pré-rempli : `Bonjour Camelia Logistics, je souhaite un devis de transport international.` |

Supprimé : « d'une ville à l'autre » (Livraison), « Suivi en temps réel jusqu'à la remise », « avec suivi national ».

### 2.6 Villes *(corrigé)*

- **Surtitre** : `Zones couvertes`
- **H2** : **Trois villes, un même service.**
- **Chiffre** : **3+** villes couvertes.
- **Texte** :
  > Camelia Logistics opère à Douala, Yaoundé et Bafoussam. Dans chaque ville, vous commandez une livraison ou un déménagement depuis l'application ; les expéditions entre ces villes sont organisées par notre équipe, sur demande.
- Carte du Cameroun **stylisée en SVG**, les trois villes comme arrêts de la route. Aucun service de cartographie.

Supprimé : « livraisons interurbaines vers les principaux axes du Cameroun », « la couverture s'élargit progressivement ».

### 2.7 Deux portes *(nouveau, contenu de `main` réorganisé)*

| | Client | Transporteur |
|---|---|---|
| **H3** | **Envoyer ou déménager** | **Devenir transporteur** |
| **Texte** | Téléchargez l'application, décrivez votre besoin, voyez le prix et commandez. | Vous avez un véhicule et vos papiers en règle ? Rejoignez le réseau Camelia Logistics à Douala, Yaoundé ou Bafoussam. Pièce d'identité, permis de conduire et carte grise sont vérifiés avant l'activation de votre compte. |
| **Bouton** | `Télécharger l'application` → `#telecharger` | `Postuler sur WhatsApp` → `https://wa.me/237657519744?text=` + `Bonjour Camelia Logistics, je souhaite devenir transporteur partenaire. Voici mon véhicule et ma zone d'activité :` |

### 2.8 Développeurs (noir, style terminal) *(inchangé sur le fond)*

- **Surtitre** : `API Partenaires`
- **H2** : **Branchez vos commandes sur Camelia Logistics.**
- **Texte** :
  > API REST, authentification par clé API, idempotence garantie et webhooks signés HMAC-SHA256 à chaque changement de statut.
- **Exemple** (repris tel quel de `api-partenaires.html`) :

```
# Création d'une commande, idempotente via partnerOrderRef
curl -X POST "https://us-central1-camelia-89667.cloudfunctions.net/partnerApi/v1/orders" \
  -H "Authorization: Bearer sk_live_VOTRE_CLE_API_SECRETE" \
  -H "Content-Type: application/json" \
  -d '{
    "partnerOrderRef": "CMD-2026-00042",
    "serviceType": "LIVRAISON",
    "pickupAddress": "Entrepôt Zone Industrielle, Douala",
    "dropoffAddress": "12 Rue des Jardins, Douala",
    "packageNature": "Pièces détachées",
    "vehicleType": "Camionnette",
    "contactName": "Awa Diop",
    "contactPhone": "+237600000000",
    "additionalDetails": { "poids_kg": 40 }
  }'
```

- **Bouton** : `Lire la documentation` → `api-partenaires.html`

### 2.9 Témoignages *(conservés — confirmés le 28/11/2026 : vrais clients, accord donné)*

- **Surtitre** : `Avis`
- **H2** : **Ce qu'en disent nos clients.**

| Auteur | Qualité | Citation |
|---|---|---|
| **Jean-Pierre Mbarga** | Commerçant, Douala | « J'envoie mes colis de Douala à Bafoussam toutes les semaines. Avec Camelia Logistics, c'est devenu simple et fiable. Je ne pourrais plus m'en passer ! » |
| **Mélanie Fotso** | Vendeuse de vêtements | « Rapide, professionnel et transparent sur les tarifs. J'ai déménagé sans stress. L'équipe est à l'écoute et mon mobilier est arrivé intact. » |
| **Alex Tchoumi** | Artisan, Yaoundé | « J'ai choisi le pick-up pour transporter mes matériaux à Bafoussam. Aucun souci, professionnel ! Je recommande vivement Camelia Logistics. » |

- Seule retouche : la faute « **tous** les semaines » → « **toutes** les semaines » *(cf. § 11 Q4)*.
- Affichage : trois citations fixes, **pas de carrousel**, pas de photo, pas d'étoiles, pas de note.
- **JSON-LD** : aucun `Review` ni `aggregateRating`.

### 2.10 FAQ *(corrigé — 12 questions, reprises mot pour mot dans le JSON-LD `FAQPage`)*

- **Surtitre** : `Questions fréquentes` · **H2** : **Tout ce qu'il faut savoir.**
- Accordéons `<details>` / `<summary>`.

1. **Comment fonctionne l'application Camelia Logistics ?**
   Vous décrivez votre besoin (type de service, adresses, marchandise) depuis l'application. Le prix est calculé automatiquement selon la distance, le type de véhicule et le type de service, et affiché avant que vous commandiez. Un chauffeur vérifié disponible à proximité accepte la course, puis vous recevez une notification à chaque étape jusqu'à la livraison.

2. **Dans quelles villes Camelia Logistics est-elle disponible ?**
   Le service est actif à Douala, Yaoundé et Bafoussam. Les expéditions entre ces villes sont organisées par notre équipe, sur demande via WhatsApp.

3. **Comment sont calculés les tarifs ?**
   Le prix est calculé automatiquement selon la distance, le type de véhicule et le type de service. Le montant est affiché avant que vous commandiez, sans frais cachés.

4. **Comment suivre ma commande ?**
   L'application affiche l'avancement étape par étape (commande reçue, chauffeur assigné, colis récupéré, en route, livré) et vous envoie une notification à chaque changement.

5. **Quels moyens de paiement sont acceptés ?**
   Le paiement se fait par Mobile Money dans l'application, avec Orange Money ou MTN Mobile Money, à la livraison : quand vous confirmez avoir reçu votre colis.

6. **Comment les transporteurs sont-ils vérifiés ?**
   Avant l'activation d'un compte transporteur, nous contrôlons sa pièce d'identité, son permis de conduire et la carte grise du véhicule. À la collecte puis à la livraison, le chauffeur prend une photo du colis.

7. **Comment créer un compte ?**
   Depuis l'application, avec votre numéro de téléphone et votre adresse email, ou directement avec votre compte Google.

8. **Puis-je annuler une commande ?**
   Oui, depuis l'application, tant que la course n'est pas terminée. Des frais peuvent s'appliquer selon l'avancement ; ils sont affichés avant la confirmation de l'annulation.

9. **L'application est-elle disponible sur iPhone ?**
   Oui. Camelia Logistics est disponible sur l'App Store et sur Google Play.

10. **Comment supprimer mon compte et mes données ?** *(inchangé)*
    La suppression est possible directement depuis les paramètres de l'application, ou en nous contactant. Le détail de la procédure est expliqué sur notre page dédiée. *(lien → `/account-deletion/`)*

11. **Comment devenir transporteur partenaire ?** *(inchangé)*
    Contactez-nous via WhatsApp ou email avec vos informations (véhicule, zone d'activité) ; notre équipe vous accompagne pour l'intégration au réseau.

12. **Que faire en cas de problème avec ma livraison ?** *(inchangé)*
    Notre support est disponible 24/7 par email ou WhatsApp. Consultez notre page support pour les coordonnées et l'assistance. *(lien → `/support/`)*

**Retirées** : « Mes colis sont-ils en sécurité pendant le transport ? » (reposait sur le suivi en direct, remplacée par la n° 6) et « Comment suivre ma livraison en temps réel ? » (remplacée par la n° 4). **Ajoutée** : n° 7 (connexion Google).

### 2.11 Arrivée — téléchargement (noir) *(corrigé)*

- **Surtitre** : `Arrivée`
- **H2** : **Téléchargez l'application.**
- **Texte** :
  > Commandez depuis votre téléphone en quelques secondes. Prix affiché avant la commande, notification à chaque étape, paiement Mobile Money à la livraison.
- **Boutons** : App Store · Google Play.
- **QR codes** : Google Play (`image/badges/playstore-qr.svg`, existant) + App Store (SVG statique à générer, § 9.2). Légende : `Scannez pour télécharger`.
- Le véhicule s'arrête au bout de la route ; petite célébration Lottie.

Supprimé : « Suivi en direct, paiement sécurisé, tout en un », « Bientôt sur App Store ».

### 2.12 Pied de page (identique sur toutes les pages)

- **Accroche** : `Votre partenaire de confiance pour le transport au Cameroun.`
- **Navigation** : Accueil · Le trajet · Services · Villes · Avis · FAQ · Télécharger
- **Légal** : À propos · Politique de confidentialité · Conditions d'utilisation · Suppression de compte · Support
- **Développeurs** : API Partenaires · Webhooks (`api-partenaires.html#webhooks`) · Devenir partenaire API (`mailto:` objet « Devenir partenaire API »)
- **Contact** : Entrée Casa, Douala, Cameroun · +237 6 57 51 97 44 · email (§ 0)
- **Réseaux** : Facebook · TikTok · WhatsApp
- **Bas** : © *(année)* Camelia Logistics SARL. Tous droits réservés. · Design par Maximilien Pele

Liens internes : on utilise les formes canoniques `/privacy-policy/`, etc., au lieu de `privacy-policy/index.html`
(même fichier servi, chemin inchangé).

---

## 3. `legal.html` — À propos & mentions légales

- **`<title>`** : `À propos et mentions légales — Camelia Logistics SARL`
- **`meta description`** : `Camelia Logistics SARL, start-up de transport fondée en 2024 à Douala : notre mission, ce qui nous différencie, les mentions légales et nos documents.`
- **H1** : À propos & mentions légales · **Chapô** *(inchangé)* : Qui nous sommes, les mentions légales de Camelia Logistics SARL, et l'accès à tous nos documents de conformité.
- **Dernière mise à jour** : Novembre 2026
- **Fil d'Ariane** : Accueil › À propos & mentions légales

**À propos de Camelia Logistics** *(légèrement corrigé)*
> Camelia Logistics est une start-up camerounaise fondée en 2024, dont la mission est de révolutionner le transport de marchandises au Cameroun en le rendant aussi simple, rapide et transparent qu'une commande en ligne. Notre plateforme technologique connecte les particuliers et les professionnels à un réseau de transporteurs vérifiés, à Douala, Yaoundé et Bafoussam.

**Notre mission** *(corrigé : « recevez des offres en temps réel » supprimé)*
> Rendre le transport accessible, fiable et transparent pour tous. Grâce à notre application, il n'est plus nécessaire de passer des heures à chercher un véhicule disponible : décrivez votre besoin, choisissez le type de véhicule adapté, voyez le prix avant de commander et suivez l'avancement étape par étape depuis votre téléphone.

**Ce qui nous différencie** *(corrigé)*
- **Prix connu d'avance :** calculé automatiquement selon la distance, le type de véhicule et le type de service, et affiché avant la commande. *(remplace « Tarification juste … nature du chargement »)*
- **Transporteurs contrôlés :** pièce d'identité, permis de conduire et carte grise vérifiés avant activation. *(remplace « Sécurité garantie »)*
- **Paiement à la livraison :** Mobile Money dans l'application, une fois le colis reçu. *(remplace « Technologie temps réel : algorithmes d'optimisation de trajets »)*
- **Économie locale :** une solution 100 % camerounaise, conçue pour booster le commerce local et créer de l'emploi. *(inchangé)*

**Notre équipe** *(inchangé)*
> Pilotée par des passionnés de technologie et d'innovation basés à Douala, notre équipe travaille chaque jour pour faire de Camelia Logistics la référence du transport sécurisé en Afrique centrale.

**Mentions légales** *(inchangé, mot pour mot)* : phrase d'introduction · Éditeur · Directeur de la publication ·
Hébergement (Contabo GmbH, Aschauer Straße 32a, 81549 Munich, Allemagne ; données applicatives Google Firebase, Google LLC) ·
Propriété intellectuelle · Limitation de responsabilité · Droit applicable.

**Autres documents** *(inchangé)* : quatre liens vers `/privacy-policy/` (« Données collectées, finalités, vos droits »),
`/terms-of-service/` (« Règles d'accès et d'usage du service »), `/account-deletion/` (« Depuis l'application ou par email »),
`/support/` (« Contact et centre d'aide »).

---

## 4. `/privacy-policy/` — Politique de confidentialité *(URL protégée)*

- **`<title>`** : `Politique de confidentialité — Camelia Logistics`
- **`meta description`** : `Données collectées par l'application Camelia Logistics, finalités, partage, durée de conservation et vos droits : accès, rectification, effacement, portabilité.`
- **H1** : Politique de confidentialité · **Chapô** *(inchangé)* · **Mise à jour** : Novembre 2026
- **Sommaire** *(inchangé)* : Responsable · Données collectées · Finalités · Partage des données · Conservation · Vos droits · Cookies

Tout le texte est repris mot pour mot, **sauf** :

| Endroit | `main` | Nouveau texte |
|---|---|---|
| Données — Localisation | « …pour le suivi des courses en temps réel. » | « **Localisation :** position précise (avec votre consentement explicite) pour attribuer votre course au chauffeur vérifié disponible le plus proche et établir la preuve de livraison. Pour les transporteurs partenaires, cette donnée peut être collectée en arrière-plan pendant une course active. » *(décision du 27/11 : la collecte reste déclarée, seule la finalité change)* |
| Finalités, 3ᵉ puce | « Assurer le suivi en temps réel de vos livraisons (calcul ETA, preuve de livraison) ; » | « Vous informer de l'avancement de votre commande étape par étape et établir la preuve de collecte et de livraison ; » |
| Partage, 1ʳᵉ puce | « Aux transporteurs partenaires sélectionnés pour l'exécution de votre commande ; » | « Au transporteur partenaire qui accepte votre course, pour son exécution ; » |
| Partage, 3ᵉ puce | « Aux prestataires de paiement certifiés pour le traitement des transactions ; » | « Aux prestataires de paiement Mobile Money certifiés (Orange Money, MTN Mobile Money) pour le traitement des transactions ; » |

Inchangés : Responsable, Identifiants, Contenu utilisateur, Données de transaction (« …jamais stockés en clair sur nos serveurs »),
Données techniques, Sécurité applicative (Firebase App Check), Conservation (3 ans max), Droits (réponse sous 30 jours), Cookies.

---

## 5. `/terms-of-service/` — Conditions générales d'utilisation *(URL protégée)*

- **`<title>`** : `Conditions générales d'utilisation — Camelia Logistics`
- **`meta description`** : `Conditions d'utilisation de Camelia Logistics : accès, obligations, rôle d'intermédiaire, tarifs, paiement Mobile Money, annulations et droit applicable.`
- **H1** : Conditions générales d'utilisation · **Chapô** *(inchangé)* · **Mise à jour** : Novembre 2026

Articles 1, 2, 3, 7, 8 : **inchangés, mot pour mot**. Articles corrigés :

- **4. Rôle de Camelia Logistics** — « …incombe au transporteur indépendant **sélectionné** » → « …incombe au transporteur indépendant **qui a accepté la course** ». Le reste est inchangé.
- **5. Tarifs et paiements** — nouveau texte :
  > Les tarifs sont calculés automatiquement selon la distance, le type de véhicule et le type de service. Le prix est affiché avant la commande et constitue le montant définitif. Le paiement s'effectue par Mobile Money dans l'application (Orange Money, MTN Mobile Money), à la livraison, lorsque l'utilisateur confirme avoir reçu sa marchandise.
- **6. Annulations** — nouveau texte (aucun montant, aucun délai) :
  > Une commande peut être annulée depuis l'application tant que la course n'est pas terminée. Des frais peuvent s'appliquer selon l'avancement de la course ; leur montant est affiché dans l'application avant la confirmation de l'annulation.

---

## 6. `/account-deletion/` — Suppression de compte *(URL protégée)*

- **`<title>`** : `Supprimer votre compte et vos données — Camelia Logistics`
- **`meta description`** : `Supprimez votre compte Camelia Logistics et vos données depuis l'application ou par email : la marche à suivre, les données concernées et le délai de 48 heures.`
- **Contenu : intégralement inchangé** (H1, chapô, 4 étapes Profil → Paramètres du compte → Supprimer mon compte → confirmer,
  alternative email avec objet « Suppression de compte » ou WhatsApp, données supprimées, délai **48 heures**).
- **Mise à jour** : Août 2026 (fond inchangé).

---

## 7. `/support/` — Support & centre d'aide *(URL protégée)*

- **`<title>`** : `Support et centre d'aide 24/7 — Camelia Logistics`
- **`meta description`** : `Une question ou un souci avec une commande Camelia Logistics ? Support 24/7 par email et WhatsApp au +237 6 57 51 97 44. Signalez un retard ou un colis abîmé.`
- **Contenu : inchangé** : encadré « Notre support est disponible 24/7 par email et WhatsApp. » · Email · WhatsApp +237 6 57 51 97 44 ·
  Adresse Entrée Casa, Douala, Cameroun · renvoi vers la FAQ (`/#faq`) · « Signaler un problème avec une livraison ».
- **Mise à jour** : Août 2026.
- JSON-LD : `ContactPage` + `BreadcrumbList`.

---

## 8. `api-partenaires.html` — API Partenaires *(URL protégée)*

- **`<title>`** : `API Partenaires : créer des commandes — Camelia Logistics`
- **`meta description`** : `API REST Camelia Logistics pour les entreprises : créez et suivez vos commandes de transport, clé API, idempotence, webhooks signés HMAC-SHA256.`
- **Structure technique conservée intégralement** : Authentification · Créer une commande · Consulter · Lister · Statuts ·
  Webhooks · Bonnes pratiques · Devenir partenaire, avec tous les tableaux, codes HTTP, exemples curl, JSON et l'exemple Node.js.

Inventaire technique (inchangé) :
- Base URL `https://us-central1-camelia-89667.cloudfunctions.net/partnerApi` ; clé `sk_live_…` en `Authorization: Bearer`, affichée une seule fois, HTTPS obligatoire.
- Erreurs `401 unauthorized`, `403 forbidden`, `429 rate_limited` (> 60 req/min).
- `POST /v1/orders` : `partnerOrderRef` (requis, idempotence), `serviceType`, `pickupAddress`, `dropoffAddress`, `packageNature`, `vehicleType`, `contactName`, `contactPhone` (requis), `description` (≤ 1000 car.), `photoUrls` (≤ 10), `additionalDetails` (optionnels). `201` / `200`, `400 invalid_request`.
- `GET /v1/orders/{id}` → `200` / `404 not_found`. `GET /v1/orders?status=&limit=` (défaut 20, max 100).
- Statuts `PENDING`, `ACCEPTED`, `ASSIGNED`, `IN_PROGRESS`, `COMPLETED`, `CANCELLED`.
- Webhooks : `POST` signé `X-Camelia-Signature` = HMAC-SHA256 (corps brut, `webhookSecret`) en hexadécimal ; réponse `2xx` en < 5 s ; 3 tentatives puis abandon.

**Seule modification de texte** : le chapô dit « notifications de statut **en temps réel** via webhooks signés »
→ « notifications de statut **à chaque changement**, via webhooks signés ». Points techniques signalés : § 11 Q3.

---

## 9. Ressources et décisions techniques

### 9.1 Email — remplacement en un point

Le site est statique sans étape de build et l'email doit rester écrit en clair dans le HTML (lisible sans JS,
SEO). La « constante unique » sera donc :
- la valeur déclarée une seule fois en tête du `README.md` ;
- un script `tools/set-contact-email.sh <nouvel-email>` qui remplace toutes les occurrences (HTML, `mailto:`, JSON-LD) en une commande.

### 9.2 Images et fichiers

| Fichier | Décision |
|---|---|
| `image/logo.webp` (807×777, 34 Ko) | **Conservé** pour JSON-LD (`logo`). Pas affiché dans la navigation : logo 3D sur fond blanc, multicolore, illisible en petit et contraire à la charte noir et blanc. La navigation utilise le nom en texte, comme le prototype. |
| `image/logo1.webp`, `image/app.webp`, `image/warehouse_09.webp` | **Non utilisés** (capture d'app remplacée par les cartes d'interface en HTML, photo d'entrepôt hors charte). |
| `image/badges/playstore-qr.svg` | **Conservé** (arrivée). |
| `image/badges/app-store-badge.svg`, `google-play-badge.png` | **Non utilisés** : les boutons stores sont redessinés dans la charte (texte + pictogramme). |
| `style.css`, Bootstrap 5.3.3, Bootstrap Icons, Google Fonts, script de thème + `localStorage` | **Supprimés**. |

**À produire** : `og-cover` 1200×630 noir et blanc (WebP + JPEG), QR App Store en SVG statique, favicon SVG + PNG 32 + PNG 180
(cf. § 11 Q5), `site.webmanifest`, `404.html`, polices WOFF2 auto-hébergées, lecteur Lottie et animations `.lottie` locales.

### 9.3 Fichiers techniques

- **`sitemap.xml`** : 7 URL publiques (`/`, `/api-partenaires.html`, `/legal.html`, `/privacy-policy/`, `/terms-of-service/`,
  `/account-deletion/`, `/support/`), `lastmod` à jour. Les `…/index.html` actuels passent à la forme `…/` (même fichier, chemin inchangé).
- **`robots.txt`** : conservé tel quel (tout autorisé, GPTBot, ChatGPT-User, ClaudeBot, Claude-Web, PerplexityBot, Google-Extended autorisés, sitemap déclaré).
- **`404.html`** : à créer (une route qui s'arrête net, liens de retour), `noindex`.
- **`README.md`** : à réécrire (il décrit un autre produit : « Real-time shipment tracking », « Route optimization », dossier `docs/` et `LICENSE` inexistants).

---

## 10. Données structurées prévues (cohérentes avec le texte visible)

| Page | Blocs |
|---|---|
| Accueil | `LocalBusiness` (nom, logo, URL, téléphone, email, adresse, `areaServed` : Douala, Yaoundé, Bafoussam, `sameAs` : Facebook, TikTok, `makesOffer` : 5 services) · `MobileApplication` Android · `MobileApplication` iOS (`applicationCategory: "BusinessApplication"`, offre gratuite `price: 0`, `XAF`) · `FAQPage` (12 Q/R du § 2.10, mot pour mot) |
| Pages secondaires | `BreadcrumbList` ; `ContactPage` sur `/support/` |

Supprimés par rapport à `main` : `"applicationCategory": "TravelApplication"`, `"priceRange": "$$"` (aucune base factuelle),
WhatsApp dans `sameAs` (ce n'est pas un profil), réponses FAQ contenant « temps réel » et « vous recevez une offre ».
Jamais d'`aggregateRating` ni de `Review`.

---

## 11. Décisions (28/11/2026)

| # | Sujet | Décision |
|---|---|---|
| Q1 | Déménagement, « devis avec photos » | **Mot « devis » retiré.** Texte du § 2.5 : prix calculé et affiché avant validation, comme tout ce qui se commande dans l'app. |
| Q2 | Stockage | **Sur demande · WhatsApp** (décision du 27/11 maintenue). |
| Q3 | `api-partenaires.html` | **Contenu technique laissé tel quel** : tu réécriras la documentation plus tard. Seul le chapô perd « en temps réel » (règle du site). La page reçoit le nouveau design. |
| Q4 | Témoignages | Faute corrigée : « toutes les semaines ». |
| Q5 | Favicon | **Option (a)** : « C » blanc sur `#0E0E10`, point indigo. |
| Q6 | Dates de mise à jour | Novembre 2026 pour `legal.html`, `/privacy-policy/`, `/terms-of-service/` ; Août 2026 conservé ailleurs. |
| — | Skill `frontend-design` | Indisponible dans la session : je fais les choix visuels moi-même et je les justifie au fil des étapes. |

---

## 12. Points hors contenu (pour information)

- **Pas de fichier `CNAME`** dans le dépôt. Si le domaine est configuré dans les réglages GitHub Pages, tout va bien ; sinon il en faut un. Je n'y touche pas sans ton accord.
- **GitHub Pages ne fait pas de 301 côté serveur.** Aucune URL ne change dans cette refonte, donc aucune redirection n'est nécessaire.
- **Branche précédente `refonte-site-2026`** (style « flat vector ») : ses commits sont intacts. Ses suppressions non commitées ont disparu au changement de branche, mais tous ces fichiers restent dans ses commits. Rien n'en est repris.

---

## 13. Textes de liaison ajoutés pendant la construction (28/11/2026)

Écrits pour la mise en page, sans aucun fait nouveau (tout se rattache au § 1) :

| Endroit | Texte |
|---|---|
| Services, chapô | Livraison et déménagement se commandent dans l'application. Expédition, transport international et stockage se traitent sur demande avec notre équipe, sur WhatsApp. |
| Services, liens | « Commander dans l'app » (→ `#telecharger`) · « Demander sur WhatsApp » (message pré-rempli par service) |
| Services, ordre | Livraison · Expédition · Transport international · Déménagement · Stockage (suit le changement de véhicule : tricycle → fourgonnette → camion Dina) |
| Deux portes | Surtitre `Commencer` · H2 **Vous envoyez, ou vous conduisez ?** · boutons « Télécharger l'application » et « Postuler sur WhatsApp » |
| Avis | Surtitre `Avis` · H2 **Ce qu'en disent nos clients.** |
| FAQ, sous le titre | Une autre question ? Notre support répond 24/7 par email et WhatsApp. (lien → `/support/`) |
| Carte d'interface 04 | Notification « Camelia Logistics — Votre colis est en route. » |
| Carte d'interface 05 | Bouton « Payer par Mobile Money », puis « Paiement confirmé » après l'animation |
| 404 | H1 **Cette route s'arrête ici.** · La page demandée n'existe pas ou a changé d'adresse. Reprenez le trajet depuis l'un de ces arrêts : Accueil · Services · FAQ · Support |
| Pages secondaires | Fil d'Ariane « Accueil / … » ; page API : schéma « Votre système → API sécurisée → Camelia Logistics → Livraison suivie » conservé |
