# CLAUDE.md — Exposé SOA, Thème 5 : « Les 6 contraintes de REST » (Slidev)

## 1. Ta mission

Tu construis une présentation **Slidev** en **français** pour un exposé étudiant de 3ème année ingénieur, module SOA (Architectures Orientées Services), Bloc 2, chapitre 4 « Services Web RESTful ».

Sujet : **les 6 contraintes architecturales de REST**. Ce sont 5 contraintes obligatoires et 1 optionnelle, chacune avec les propriétés qu'elle garantit et le prix qu'elle coûte.

Tu produis trois choses :
1. la présentation Slidev (`slides.md` + composants Vue animés) ;
2. le discours complet en français (`discours.md`), slide par slide ;
3. une démo concrète en 4 parties : une API REST réelle testée dans Postman, plus des démos animées dans les slides.

Avant de coder, lis tout ce fichier. Si un fichier `server.js` ou `*.postman_collection.json` existe déjà dans le dépôt, réutilise-le au lieu de le réécrire.

---

## 2. Règles non négociables

- **Langue** : tout est en français, slides, notes, discours et commentaires visibles. Les termes techniques gardent leur nom anglais entre parenthèses la première fois, par exemple « sans état (stateless) ».
- **Aucun nom d'étudiant**, nulle part : ni slides, ni notes, ni discours. Pour parler des orateurs, écris « Partie 1 », « Partie 2 », etc. Les passages de parole s'écrivent « Je passe la parole à la partie suivante ».
- **Organisation par partie** : chaque partie a sa slide d'ouverture, ses slides de contenu, puis **sa démo à la fin de la partie**. Pas de grosse démo regroupée à la fin.
- **Thèmes 4 et 6** : n'en parle que pour montrer le lien. Une seule slide dans l'introduction, une phrase dans la conclusion, et une mention dans la slide « Interface uniforme ». Pas de contenu détaillé sur ces thèmes.
- **Thème clair** : `colorSchema: light`. Pas de fond sombre sur les slides de contenu.
- **Peu de texte à l'écran** : 6 lignes au maximum par slide et 12 mots au maximum par ligne. Les explications vont dans les notes et le discours, pas sur la slide.
- **Le présentateur contrôle tout** : aucune animation ne défile toute seule. Chaque étape d'une démo animée se déclenche par un clic (`v-click`, `$clicks`).
- **Notes invisibles pour le public** : toutes les notes sont des commentaires Slidev, visibles seulement dans la vue présentateur (`/presenter`).

---

## 3. Contenu scientifique de référence

Respecte exactement ce contenu, sans rien inventer. Source : R. T. Fielding, thèse de doctorat, UC Irvine, 2000, chapitre 5.

**Méthode** : partir du « style nul » (aucune contrainte) et ajouter les contraintes une à une. L'ordre de Fielding est :
**Client-Serveur → Sans état → Cache → Interface uniforme → Système en couches → Code à la demande.**

| # | Contrainte | Règle | Propriétés gagnées | Prix / compromis |
|---|---|---|---|---|
| 1 | Client-Serveur | Séparer l'interface utilisateur (client) du stockage et de la logique des données (serveur). | Portabilité de l'interface, évolution indépendante, scalabilité (serveur simplifié) | Un contrat d'interface stable à respecter |
| 2 | Sans état (Stateless) | Chaque requête contient toute l'information nécessaire. Le serveur ne garde aucun contexte de session entre deux requêtes. L'état de l'application est côté client ; l'état des ressources reste côté serveur (BD). | Visibilité, fiabilité, scalabilité | Données répétées à chaque requête (jeton, en-têtes), donc plus de trafic |
| 3 | Mise en cache | Chaque réponse s'étiquette comme cacheable ou non, explicitement (`Cache-Control`, `Expires`, `ETag`) ou implicitement. | Efficacité, latence perçue réduite, charge serveur réduite (interactions supprimées) | Risque de données périmées ; `no-store` pour les données sensibles |
| 4 | Interface uniforme | 4 sous-contraintes : (a) identification des ressources par URI ; (b) manipulation par représentations ; (c) messages auto-descriptifs ; (d) HATEOAS (l'hypermédia pilote l'état de l'application). | Simplicité, visibilité, évolution indépendante (découplage) | Forme standard, moins optimale qu'une interface sur mesure |
| 5 | Système en couches | Architecture hiérarchique : chaque composant ne voit que la couche voisine (répartiteur de charge, cache partagé, pare-feu, API Gateway). | Équilibrage de charge, caches partagés, sécurité centralisée, encapsulation de l'existant | Latence ajoutée à chaque saut |
| 6 | Code à la demande (optionnelle) | Le serveur peut étendre temporairement le client en lui envoyant du code exécutable (JavaScript, autrefois applets Java). | Extensibilité | Moins de visibilité, d'où son caractère optionnel |

Exemples obligatoires, à reprendre tels quels :
- **Sans état** : `GET /books/nextBook` (avec état, mauvais) contre `GET /books/1`, `/books/2`, `/books/3` (sans état, bon). Ajoute aussi un scénario bancaire : une session de login perdue, opposée à un jeton `Authorization: Bearer …` envoyé à chaque requête.
- **Cache** : 1er appel `MISS`, 2e appel `HIT` avec l'en-tête `Age`, puis requête conditionnelle `If-None-Match` qui renvoie `304 Not Modified`.
- **HATEOAS** : un livre disponible propose le lien « emprunter » (POST) ; une fois emprunté, il propose « rendre » (DELETE).

**Lien avec les autres thèmes** (une slide, sans détailler) :
- Thème 4 = **pourquoi** : REST est un style d'architecture défini par des contraintes, selon la méthode de Fielding.
- Thème 5 (nous) = **quoi** : quelles sont ces contraintes.
- Thème 6 = **comment** : ressources, URI, verbes HTTP, représentations JSON. Il détaille concrètement notre interface uniforme.

---

## 4. Plan de la présentation, organisé par partie

Environ 26 à 30 slides, pour environ 20 minutes de parole plus les démos. Pour chaque slide, le tableau donne l'intention ; tu restes libre de la mise en page et des animations, dans le respect des règles de la section 2.

### Introduction

| Slide | Titre | Contenu à l'écran | Idée d'animation |
|---|---|---|---|
| 1 | Les 6 contraintes de REST | Titre, « Groupe 05 — Thème 5 », module, enseignant : Dr. BOULAHIA Said Yacine | Le titre se construit, puis la ligne des 6 contraintes se dessine |
| 2 | Pourquoi → Quoi → Comment | 3 blocs : Thème 4, Thème 5 (mis en avant), Thème 6, reliés par des flèches | Les blocs apparaissent au clic, celui du Thème 5 en dernier, avec `v-mark` |
| 3 | Du style nul à REST | La « ligne de métro » des 6 contraintes dans l'ordre de Fielding, en distinguant 5 obligatoires et 1 optionnelle | Une station s'allume à chaque clic |
| 4 | Plan | 4 parties, chacune terminée par sa démo | Une partie par clic |
| 5 | Le terrain de jeu : BiblioREST | Schéma : client Postman → passerelle :3000 → instances A :3001 et B :3002 → BD partagée | Le schéma se construit couche par couche |

### Partie 1 : Client-Serveur & Système en couches

| Slide | Titre | Contenu | Animation |
|---|---|---|---|
| 6 | Partie 1 (section) | Grand « 1 », titre de la partie | Transition marquée |
| 7 | Client-Serveur | Client (interface) │ contrat HTTP │ Serveur (données), puis 3 mots-clés de gains | La séparation « coupe » le schéma en deux ; les gains apparaissent au clic |
| 8 | Système en couches | Client → Répartiteur → Cache → Sécurité → Serveur, avec la phrase « le client ne voit que la couche voisine » | Les couches s'insèrent une à une ; le prix « latence » apparaît en dernier |
| 9 | **Démo 1 : Qui me répond ?** | Composant animé (section 5) + panneau type Postman | 5 clics, 5 requêtes |

### Partie 2 : Sans état

| Slide | Titre | Contenu | Animation |
|---|---|---|---|
| 10 | Partie 2 (section) | Grand « 2 » | |
| 11 | Tout le contexte voyage dans la requête | Requête HTTP annotée : URI, `Authorization`, `Accept`, `If-None-Match` | Annotation ligne par ligne au clic (surlignage Shiki `{1|2|3|4}`) |
| 12 | « Le livre suivant » ? | Deux colonnes : `nextBook` contre `/books/1..3` | Magic-move (`md magic-move`) de la version avec état vers la version sans état |
| 13 | Ce qu'on gagne, ce qu'on paie | Gains (3) contre prix (1) | Balance visuelle qui penche du côté des gains |
| 14 | **Démo 2 : La session perdue** | Composant animé | 6 clics |

### Partie 3 : Cache & Code à la demande

| Slide | Titre | Contenu | Animation |
|---|---|---|---|
| 15 | Partie 3 (section) | Grand « 3 » | |
| 16 | Chaque réponse dit si elle est réutilisable | 3 couloirs : 1er appel MISS, 2e appel HIT, après 30 s 304 ; mots-clés `Cache-Control`, `ETag`, `no-store` | Chaque couloir se trace au clic ; la barre du HIT s'arrête au cache |
| 17 | Code à la demande (optionnelle) | Serveur → `.js` → Client étendu ; + Extensibilité / − Visibilité | Le fichier `.js` voyage jusqu'au client |
| 18 | **Démo 3 : Le serveur se repose** | Composant animé | 5 clics |

### Partie 4 : Interface uniforme & HATEOAS

| Slide | Titre | Contenu | Animation |
|---|---|---|---|
| 19 | Partie 4 (section) | Grand « 4 » | |
| 20 | Une interface, quatre règles | 4 tuiles a/b/c/d, avec la mention « a, b, c détaillés au Thème 6 » | Une tuile par clic |
| 21 | Les liens changent avec l'état | JSON « emprunter » → POST → JSON « rendre » | Magic-move entre les deux JSON |
| 22 | **Démo 4 : Suivre les liens** | Composant animé avec carte de représentation | 6 clics |

### Conclusion

| Slide | Titre | Contenu | Animation |
|---|---|---|---|
| 23 | Une contrainte, un gain, un prix | Tableau à 6 lignes : contrainte, gain, prix | Une ligne par clic |
| 24 | La suite | Une phrase : « Thème 4 : pourquoi. Nous : quoi. Thème 6 : comment. » | |
| 25 | Merci, des questions ? | | |

---

## 5. Les démos

### 5.1 Démos animées dans les slides (composants Vue)

Crée un composant réutilisable `components/RequestFlow.vue`, piloté par les clics de Slidev :
- props : `nodes` (id, libellé, position, style), `wires` (liens entre nœuds, éventuellement en pointillés), `steps` (liste d'étapes) ;
- une étape contient : `method`, `url`, `reqHeaders`, `path` (liste d'ids de nœuds), `status`, `kind` (`ok | err | hit | code`), `resHeaders`, `caption`, `set` (textes de badges à modifier) ;
- l'étape affichée = `$clicks` (via `useSlideContext()`). Déclare `clicks: N` dans le frontmatter de la slide ;
- au passage à l'étape *k*, un « paquet » portant la méthode HTTP voyage le long de `path`, puis la réponse revient en sens inverse avec la couleur de son code de statut ;
- à droite, un panneau qui imite Postman : la requête s'écrit lettre par lettre, puis le statut, les en-têtes et l'historique des requêtes s'affichent ;
- en bas, une légende « k/N » avec l'explication en une ligne ;
- revenir en arrière (←) affiche directement l'état de l'étape précédente, sans rejouer l'animation ;
- respecte `prefers-reduced-motion`.

Les étapes à implémenter :

**Démo 1 (Client-Serveur + couches), 5 clics**
1. `GET /books/1` → passerelle → A → `200`, `X-Served-By: instance-A`, `Via: 1.1 passerelle-soa`
2. même requête → B → `200`, `X-Served-By: instance-B` (le client ne voit aucune différence)
3. `GET :3001/books/1` en direct sur A → même représentation, sans `Via`
4. `DELETE /books/4` sans clé → `403`, bloqué par la passerelle (le serveur n'est jamais contacté)
5. même `DELETE` avec `X-Api-Key: soa-groupe5` → `204`

**Démo 2 (Sans état), 6 clics**
1. `GET /books/nextBook` → A crée une session (badge : « session 9de5 · curseur 1 »)
2. même requête avec le cookie → B : session inconnue, encore le livre 1, avertissement
3. `GET /books/2` → A → livre 2
4. `GET /books/3` → B → livre 3
5. `GET /comptes/42` + `Authorization: Bearer jeton-compte-42` → A → `200`
6. même requête → B → `200`

**Démo 3 (Cache + code à la demande), 5 clics**
1. `GET /books` → `MISS`, `Cache-Control: public, max-age=30`, `ETag` ; badge de la passerelle : « cache : /books · 30 s »
2. `GET /books` → `HIT` + `Age`, le paquet s'arrête à la passerelle
3. `GET /books/3` + `If-None-Match` → `304`, sans corps
4. `POST /books` (avec la clé) → `201` ; badge « cache : invalidé »
5. `GET /code/format-prix.js` → le badge du client passe de « prix : 1200 » à « prix : 1 200,00 DA »

**Démo 4 (Interface uniforme), 6 clics**, avec une carte qui affiche la représentation reçue :
1. `GET /books/2`, `Accept: application/json` → JSON avec `_links.emprunter`
2. même URI, `Accept: application/xml` → XML
3. `Accept: image/png` → `406`
4. `POST /books/2/emprunt` → `201`, le lien devient « rendre »
5. même `POST` → `409 Conflict` + liens valides
6. `DELETE /books/2/emprunt` → `200`, retour à l'état initial

### 5.2 Démo réelle (backend + Postman)

S'il n'existe pas déjà, crée `demo/server.js` en **Node.js ≥ 18, sans aucune dépendance** (module `http` uniquement), lancé avec `node demo/server.js`. Il démarre :
- une **passerelle :3000** qui fait de la répartition round-robin vers A/B, garde en cache les réponses `public, max-age` (en-têtes `X-Cache: HIT/MISS` et `Age`), exige `X-Api-Key: soa-groupe5` pour les écritures (sinon `403`), ajoute `Via` et invalide le cache après une écriture ;
- **deux instances A :3001 et B :3002**, avec le même code, une « BD » en mémoire partagée et des sessions en mémoire **locales** à chaque instance (pour l'anti-exemple) ;
- les routes : `GET /`, `GET|POST /books`, `GET|PUT|DELETE /books/:id` (avec négociation JSON/XML/texte, sinon `406`), `POST|DELETE /books/:id/emprunt` (avec `_links` HATEOAS, `409`), `GET /books/nextBook` (avec état), `POST /stateful/login` et `GET /stateful/solde` (avec état), `GET /comptes/:id` (sans état, avec jeton), `GET /code/format-prix.js` et `GET /demo` (page de code à la demande) ;
- `ETag` et `If-None-Match` → `304` ; en-tête `X-Served-By` sur chaque réponse.

Crée aussi `demo/BiblioREST.postman_collection.json` avec 4 dossiers, « Démo 1 » à « Démo 4 », dont les requêtes suivent **exactement** les étapes des démos animées, ainsi que les variables `base` et `apiKey`.

Teste chaque route avec `curl` avant de déclarer la démo terminée.

---

## 6. Direction artistique (thème clair)

- **Base** : thème Slidev `default` ou `seriph`, `colorSchema: light`, transitions `slide-left` (et `fade` pour les slides de section).
- **Couleurs** : fond blanc ou papier très clair, texte presque noir, **un seul accent fort** (rouge signal `#e4002b`, ou un autre accent si tu le justifies) et un gris. Les slides de section peuvent être un aplat de la couleur d'accent avec un texte blanc.
- **Polices** (Google Fonts via `fonts:`) : un titrage large et affirmé (par exemple Archivo en 800), et JetBrains Mono pour le HTTP. Évite Inter, Roboto et Arial.
- **Motif récurrent** : la « ligne de métro » des 6 contraintes. Elle apparaît en petit en haut de chaque démo, avec la contrainte démontrée en couleur d'accent.
- **Animations** : la créativité est encouragée, à condition que chaque animation explique quelque chose (une requête qui voyage, une couche qui s'insère, un lien qui change). Outils Slidev : `v-click`, `v-clicks`, `v-after`, `v-mark`, `v-motion`, `md magic-move`, surlignage de lignes Shiki, Mermaid si utile. Pas d'effets gratuits ni de clignotements, et aucune animation automatique en boucle.
- **Lisibilité au datashow** : corps de texte d'au moins 24 px à l'échelle de la slide, code d'au moins 20 px, fort contraste.

---

## 7. Le discours (`discours.md`) et les notes

### 7.1 `discours.md`

En tête du fichier :
- un tableau de répartition par partie (Introduction, Parties 1 à 4, Conclusion), avec la durée estimée (130 mots par minute) ;
- une checklist « avant de présenter » (lancer le serveur, importer Postman, ouvrir `/presenter` sur le PC et la vue public sur le datashow en mode « Étendre »).

Puis, **pour chaque slide**, exactement ce gabarit :

```markdown
## Slide N — Titre
**Partie :** Introduction | Partie 1 | … | Conclusion

**Contenu à l'écran :** description précise de ce que voit le public (textes, schéma, positions).

**Animations et clics :**
- Clic 1 : ce qui apparaît ou se passe
- Clic 2 : …

**Discours :**
Texte à dire, en français simple et oral, avec des phrases courtes (60 à 130 mots, environ 200 pour une démo).
Tutoiement interdit ; on s'adresse à la classe (« vous », « nous »).

**Aide-mémoire :**
- 2 à 5 puces de 10 mots au maximum
```

Style du discours : simple, direct, sans jargon inutile, sans remplissage. Une idée par phrase. Termine chaque partie par une phrase de transition, sans nom (« Je passe la parole à la partie 2 »).

### 7.2 Notes dans `slides.md`

À la fin de chaque slide, ajoute un commentaire de notes avec l'**aide-mémoire clic par clic**, en utilisant les marqueurs `[click]` de Slidev pour que la vue présentateur surligne le bon passage :

```markdown
<!--
Dire : le serveur ne garde aucune session.

[click] URI + paramètres : quelle ressource.
[click] Authorization : qui demande.
[click] Accept : quel format.
[click] If-None-Match : quelle version.
-->
```

Les notes restent courtes, essentielles et en langage simple. Le texte long va dans `discours.md`.

---

## 8. Arborescence attendue

```
.
├── CLAUDE.md
├── package.json            # scripts : dev, build, export
├── slides.md               # la présentation
├── style.css               # styles globaux (thème clair)
├── components/
│   ├── RequestFlow.vue     # moteur des démos animées
│   ├── MetroLine.vue       # ligne des 6 contraintes
│   └── PostmanPanel.vue    # panneau type Postman
├── demo/
│   ├── server.js
│   ├── BiblioREST.postman_collection.json
│   └── README.md           # lancer et dérouler les 4 démos
└── discours.md
```

Scripts de `package.json` : `"dev": "slidev"`, `"build": "slidev build"`, `"export": "slidev export --with-clicks"` (installe `playwright-chromium` pour l'export).

---

## 9. Méthode de travail

1. Initialise Slidev (`npm init slidev@latest` ou dépendances `@slidev/cli` et `@slidev/theme-default`), avec un thème clair.
2. Écris d'abord le **plan complet** dans `slides.md` (titres et contenus), puis les composants de démo.
3. Implémente et teste `demo/server.js` avec `curl`, puis génère la collection Postman.
4. Rédige `discours.md` à partir des slides finales, pour que les numéros, clics et contenus correspondent exactement.
5. Lance `npm run build` : aucune erreur n'est tolérée.
6. Lance `npm run export` et vérifie le PDF : aucun texte ne déborde, aucune slide n'est surchargée, le thème est bien clair.

---

## 10. Définition de « terminé »

- [ ] Toutes les slides sont en français, en thème clair, organisées en Introduction, Parties 1 à 4 et Conclusion.
- [ ] Chaque partie se termine par sa démo, et chaque étape de démo se déclenche par un clic.
- [ ] Le nombre de clics de chaque démo animée correspond aux requêtes du dossier Postman du même nom.
- [ ] Les Thèmes 4 et 6 n'apparaissent que pour montrer le lien (introduction, conclusion, mention dans l'interface uniforme).
- [ ] Aucun nom d'étudiant n'apparaît dans aucun fichier (vérifier avec `grep`).
- [ ] `discours.md` contient pour chaque slide : contenu à l'écran, animations et clics, discours, aide-mémoire.
- [ ] Les notes de `slides.md` utilisent `[click]` et restent courtes.
- [ ] `npm run build` et `npm run export` réussissent.
- [ ] `node demo/server.js` démarre sans dépendance, et toutes les requêtes Postman donnent le résultat annoncé.
