# Discours : Les 6 contraintes de REST (Groupe 05, Thème 5)

## Répartition

| Partie | Slides | Mots | Durée estimée |
|---|---|---|---|
| Introduction | 1 à 5 | 400 | 3 min 05 |
| Partie 1 | 6 à 9 | 424 | 3 min 16 |
| Partie 2 | 10 à 14 | 448 | 3 min 27 |
| Partie 3 | 15 à 18 | 391 | 3 min 00 |
| Partie 4 | 19 à 23 | 417 | 3 min 12 |
| Conclusion | 24 à 25 | 151 | 1 min 10 |
| **Total** | **25 slides** | **2231** | **17 min 10** |

Durées calculées à 130 mots par minute, hors manipulations Postman et questions.

**Comment lire le discours :** « À l'affichage » se dit quand la slide apparaît ; « Clic N » se dit juste après le clic N.
Chaque slide affiche son numéro ; les slides de contenu des parties 1 à 4 ont aussi un en-tête de partie.

## Avant de présenter

- [ ] Connexion internet disponible (les polices viennent de Google Fonts).
- [ ] Lancer le serveur de démo : `node demo/server.js`.
- [ ] Importer `demo/BiblioREST.postman_collection.json` dans Postman et tester la requête 1.
- [ ] Lancer la présentation : `npm run dev`.
- [ ] Régler l'écran sur « Étendre », pas « Dupliquer ».
- [ ] Sur le PC : http://localhost:3030/presenter (notes visibles).
- [ ] Sur le datashow : http://localhost:3030/ en plein écran (touche F).
- [ ] Vérifier un clic de démo sur le datashow, puis revenir à la slide 1.
- [ ] Garder le PDF `slides-export.pdf` en secours.

---

## Slide 1 — Les 6 contraintes de REST
**Partie :** Introduction

**Contenu à l'écran :** barre rouge à gauche. Titre « Les 6 contraintes de REST », puis « Groupe 05 · Thème 5 », le module, l'enseignant et les noms des membres du groupe. En bas, la ligne de métro des 6 contraintes, grise.

**Animations et clics :**
- Clic 1 : la ligne se colore en rouge, station après station.

**Discours :**

**À l’affichage :** Bonjour à tous. Nous sommes le groupe 05, et nous présentons le thème 5 : les six contraintes de REST. Vous utilisez des API REST tous les jours, avec vos applications mobiles ou vos sites web. Mais qu'est-ce qui permet de dire qu'une API est vraiment REST ?

**Clic 1 :** La réponse tient en six règles. Les voici, sous la forme d'une ligne de métro. Nous allons la parcourir ensemble, station par station, avec des démonstrations.

**Aide-mémoire :**
- Groupe 05, thème 5
- Question : qu'est-ce qu'une API REST ?
- Six règles, une ligne de métro

## Slide 2 — Pourquoi → Quoi → Comment
**Partie :** Introduction

**Contenu à l'écran :** trois blocs alignés, reliés par des flèches : Thème 4 « Pourquoi », Thème 5 « Quoi » (rouge), Thème 6 « Comment ».

**Animations et clics :**
- Clic 1 : le bloc Thème 4 apparaît.
- Clic 2 : le bloc Thème 6 et les flèches apparaissent.
- Clic 3 : notre bloc apparaît au centre, et « Quoi » est souligné.

**Discours :**

**À l’affichage :** Avant de commencer, situons notre exposé. Il fait partie d'une suite de trois thèmes.

**Clic 1 :** Le thème 4 répond à la question « pourquoi ». REST est un style d'architecture, défini par des contraintes, selon la méthode de Roy Fielding.

**Clic 2 :** Le thème 6 répond à la question « comment » : les ressources, les URI, les verbes HTTP et le JSON.

**Clic 3 :** Et nous sommes au milieu. Notre question est « quoi » : quelles sont ces contraintes, qu'est-ce qu'elles apportent, et qu'est-ce qu'elles coûtent.

**Aide-mémoire :**
- Thème 4 : pourquoi
- Thème 6 : comment
- Nous : quoi, gains et prix

## Slide 3 — Du style nul à REST
**Partie :** Introduction

**Contenu à l'écran :** une phrase « Au départ : aucune contrainte », puis la ligne de métro en grand.

**Animations et clics :**
- Clics 1 à 5 : les stations Client-Serveur, Sans état, Cache, Interface uniforme et En couches s'allument.
- Clic 6 : la station Code à la demande s'allume ; « 5 obligatoires » et « 1 optionnelle » apparaissent.

**Discours :**

**À l’affichage :** En 2000, Roy Fielding décrit REST dans sa thèse de doctorat, au chapitre 5. Sa méthode est simple. On part du style nul, c'est-à-dire un système sans aucune règle. Puis on ajoute les contraintes une par une.

**Clic 1 :** D'abord, client-serveur : on sépare les rôles.

**Clic 2 :** Ensuite, sans état : le serveur ne garde pas de session.

**Clic 3 :** Puis la mise en cache : on réutilise les réponses.

**Clic 4 :** Puis l'interface uniforme : tout le monde parle le même langage.

**Clic 5 :** Puis le système en couches : on peut placer des intermédiaires.

**Clic 6 :** Et enfin le code à la demande. Les cinq premières sont obligatoires. La dernière est optionnelle, et nous verrons pourquoi.

**Aide-mémoire :**
- Fielding, thèse 2000, chapitre 5
- Style nul, puis une contrainte à la fois
- Cinq obligatoires, une optionnelle

## Slide 4 — Plan
**Partie :** Introduction

**Contenu à l'écran :** quatre lignes numérotées, chacune avec sa démo à droite.

**Animations et clics :**
- Clic 1 : Partie 1, Client-Serveur et Système en couches.
- Clic 2 : Partie 2, Sans état.
- Clic 3 : Partie 3, Mise en cache et Code à la demande.
- Clic 4 : Partie 4, Interface uniforme et HATEOAS.

**Discours :**

**À l’affichage :** Nous avons regroupé ces six contraintes en quatre parties. Chaque partie se termine par une démonstration.

**Clic 1 :** La première parle de l'organisation : qui parle à qui.

**Clic 2 :** La deuxième parle de la mémoire du serveur, avec la contrainte sans état.

**Clic 3 :** La troisième montre comment réutiliser des réponses, et comment étendre le client.

**Clic 4 :** La quatrième parle du langage commun : l'interface uniforme. Vous verrez donc chaque règle en action, juste après la théorie.

**Aide-mémoire :**
- Quatre parties
- Une démo à la fin de chacune
- Théorie puis pratique

## Slide 5 — Le terrain de jeu : BiblioREST
**Partie :** Introduction

**Contenu à l'écran :** schéma de gauche à droite : Client Postman, Passerelle :3000, Instances A :3001 et B :3002, base de données partagée.

**Animations et clics :**
- Clic 1 : le client.
- Clic 2 : la passerelle.
- Clic 3 : les deux instances.
- Clic 4 : la base de données.

**Discours :**

**À l’affichage :** Pour nos démonstrations, nous avons écrit une petite API de bibliothèque, appelée BiblioREST. Elle tourne sur notre machine.

**Clic 1 :** Le client, c'est Postman. C'est lui qui envoie les requêtes.

**Clic 2 :** Il parle à une passerelle, sur le port 3000. C'est la porte d'entrée.

**Clic 3 :** La passerelle distribue les requêtes entre deux serveurs identiques, A et B.

**Clic 4 :** Les deux serveurs partagent la même base de données, qui contient les livres. Retenez ce schéma : il revient dans les démonstrations. Je passe la parole à la partie 1.

**Aide-mémoire :**
- API de bibliothèque BiblioREST
- Passerelle devant deux serveurs identiques
- Une base partagée
- Passer à la partie 1

## Slide 6 — Partie 1 : Client-Serveur et couches
**Partie :** Partie 1

**Contenu à l'écran :** fond rouge, grand « 1 », titre « Client-Serveur & Système en couches ».

**Animations et clics :**
- Aucun clic ; transition en fondu.

**Discours :**

Première partie. Nous allons répondre à une question simple : qui parle à qui ? Deux contraintes y répondent. La première, client-serveur, coupe le système en deux rôles. La deuxième, le système en couches, permet de placer des intermédiaires entre ces deux rôles. Ce sont la première et la cinquième station de notre ligne. Nous les présentons ensemble, parce que l'une prépare le terrain pour l'autre. Commençons par la séparation.

**Aide-mémoire :**
- Question : qui parle à qui ?
- Stations 1 et 5
- La séparation d'abord

## Slide 7 — Client-Serveur
**Partie :** Partie 1

**Contenu à l'écran :** phrase « Séparer l'interface utilisateur des données ». Deux blocs collés : Client et Serveur.

**Animations et clics :**
- Clic 1 : les deux blocs s'écartent ; la ligne « contrat HTTP » apparaît.
- Clic 2 : « Portabilité ».
- Clic 3 : « Évolution indépendante ».
- Clic 4 : « Scalabilité ».
- Clic 5 : « Prix : un contrat stable à respecter ».

**Discours :**

**À l’affichage :** La première règle est de séparer l'interface utilisateur du stockage et de la logique des données.

**Clic 1 :** On coupe le système en deux. Entre le client et le serveur, il n'y a plus qu'un contrat : HTTP.

**Clic 2 :** Premier gain, la portabilité : la même API sert un site web, un mobile ou un logiciel de bureau.

**Clic 3 :** Deuxième gain : chaque côté évolue seul. On peut refaire l'interface sans toucher aux données.

**Clic 4 :** Troisième gain : le serveur devient plus simple, donc il monte plus facilement en charge. C'est la scalabilité.

**Clic 5 :** Mais il y a un prix : le contrat doit rester stable. Si le serveur le change sans prévenir, les clients cassent.

**Aide-mémoire :**
- Interface d'un côté, données de l'autre
- Portabilité, évolution, scalabilité
- Prix : contrat stable

## Slide 8 — Système en couches
**Partie :** Partie 1

**Contenu à l'écran :** phrase « Chaque composant ne voit que la couche voisine ». Au départ, Client → Serveur.

**Animations et clics :**
- Clic 1 : le répartiteur de charge s'insère.
- Clic 2 : le cache partagé s'insère.
- Clic 3 : la couche sécurité (pare-feu) s'insère.
- Clic 4 : trois gains apparaissent.
- Clic 5 : « Prix : de la latence à chaque saut ».

**Discours :**

**À l’affichage :** Le client croit parler directement au serveur. En réalité, chaque composant ne voit que la couche voisine. On peut donc insérer des intermédiaires sans qu'il le sache.

**Clic 1 :** Par exemple, un répartiteur de charge, qui partage le travail entre plusieurs serveurs.

**Clic 2 :** Ensuite, un cache partagé, qui peut répondre à la place du serveur.

**Clic 3 :** Puis un pare-feu ou une API Gateway, qui filtre les requêtes.

**Clic 4 :** On gagne l'équilibrage de charge et la sécurité centralisée. On peut même cacher un ancien système derrière une façade moderne.

**Clic 5 :** Le prix : chaque saut ajoute un peu de latence. Voyons tout cela en direct.

**Aide-mémoire :**
- Chacun ne voit que son voisin
- Répartiteur, cache, pare-feu, Gateway
- Prix : latence

## Slide 9 — Démo 1 : Qui me répond ?
**Partie :** Partie 1

**Contenu à l'écran :** à gauche, le schéma Client, Passerelle, A, B, BD, avec un lien direct en pointillés vers A. À droite, un panneau Postman. En bas, la légende « k/5 ».

**Animations et clics :**
- Clic 1 : `GET /books/1` passe par la passerelle vers A : `200`, `X-Served-By: instance-A`.
- Clic 2 : même requête vers B : `200`, `instance-B`.
- Clic 3 : `GET :3001/books/1` en direct sur A : `200`, sans `Via`.
- Clic 4 : `DELETE /books/4` sans clé : `403`, arrêté à la passerelle.
- Clic 5 : même `DELETE` avec la clé : `204`.

**Discours :**

**À l’affichage :** Voici la question de cette démonstration : qui me répond ? À gauche, notre schéma. À droite, Postman.

**Clic 1 :** Je demande le livre numéro 1. La requête passe par la passerelle et arrive sur le serveur A. Regardez l'en-tête X-Served-By : instance A. L'en-tête Via prouve qu'un intermédiaire était sur le chemin.

**Clic 2 :** J'envoie exactement la même requête. Cette fois, c'est B qui répond. Pour le client, rien n'a changé : même adresse, même livre. La répartition de charge est invisible.

**Clic 3 :** Maintenant, je contourne la passerelle et j'appelle A directement. J'obtiens la même représentation, mais sans l'en-tête Via.

**Clic 4 :** Passons à la sécurité. Je veux supprimer le livre 4, sans clé. La réponse est 403, interdit. La requête s'arrête à la passerelle : le serveur n'a jamais été contacté.

**Clic 5 :** J'ajoute la clé dans l'en-tête X-Api-Key. La requête passe, et la réponse est 204 : supprimé, sans contenu. La sécurité est gérée à un seul endroit. Je passe la parole à la partie 2.

**Aide-mémoire :**
- Montrer X-Served-By et Via
- 403 : le serveur n'est jamais contacté
- Clé : 204
- Passer à la partie 2

## Slide 10 — Partie 2 : Sans état
**Partie :** Partie 2

**Contenu à l'écran :** fond rouge, grand « 2 », titre « Sans état (stateless) ».

**Animations et clics :**
- Aucun clic ; transition en fondu.

**Discours :**

Deuxième partie : la contrainte sans état, en anglais stateless. C'est la deuxième station de la ligne, et sans doute la plus mal comprise. La question est la suivante : est-ce que le serveur doit se souvenir de vous entre deux requêtes ? Un guichetier se rappelle votre phrase précédente. Un serveur REST, lui, ne s'en rappelle pas. Et c'est voulu. Voyons ce que cela change.

**Aide-mémoire :**
- Station 2 : stateless
- Le serveur se souvient-il de vous ?
- Non, et c'est voulu

## Slide 11 — Tout le contexte voyage dans la requête
**Partie :** Partie 2

**Contenu à l'écran :** une requête HTTP de quatre lignes à gauche ; des repères rouges à droite.

**Animations et clics :**
- Clic 1 : ligne de l'URI surlignée, « quelle ressource ».
- Clic 2 : `Authorization`, « qui demande ».
- Clic 3 : `Accept`, « quel format ».
- Clic 4 : `If-None-Match`, « quelle version ».

**Discours :**

**À l’affichage :** La règle est la suivante : chaque requête contient toute l'information nécessaire. Le serveur ne garde aucune session entre deux requêtes. Lisons une requête ligne par ligne.

**Clic 1 :** La première ligne, l'URI et ses paramètres, dit quelle ressource on veut.

**Clic 2 :** L'en-tête Authorization dit qui demande, grâce à un jeton.

**Clic 3 :** L'en-tête Accept dit quel format on souhaite recevoir.

**Clic 4 :** Et If-None-Match dit quelle version on possède déjà. Attention : le serveur garde bien les livres dans sa base. Ce qu'il ne garde pas, c'est votre session.

**Aide-mémoire :**
- Quoi, qui, quel format, quelle version
- Données en base : oui
- Session du client : non

## Slide 12 — « Le livre suivant » ?
**Partie :** Partie 2

**Contenu à l'écran :** à gauche « Avec état » : trois fois `GET /books/nextBook`. À droite, « Sans état », d'abord masqué.

**Animations et clics :**
- Clic 1 : la colonne de droite apparaît, avec le même code.
- Clic 2 : le code se transforme en `/books/1`, `/books/2`, `/books/3`.

**Discours :**

**À l’affichage :** Voici un mauvais exemple. Le client demande trois fois « le livre suivant ». Les trois requêtes sont identiques. Alors, suivant de quoi ? Le serveur doit retenir où vous en êtes.

**Clic 1 :** Comment corriger ces trois requêtes ?

**Clic 2 :** Il suffit de mettre l'information dans la requête : le livre 1, puis le 2, puis le 3. Chaque requête se comprend toute seule. N'importe quel serveur peut répondre, même après un redémarrage.

**Aide-mémoire :**
- nextBook : le serveur doit se souvenir
- Mettre le numéro dans l'URI
- N'importe quel serveur répond

## Slide 13 — Ce qu'on gagne, ce qu'on paie
**Partie :** Partie 2

**Contenu à l'écran :** une balance avec deux plateaux, « Gains » et « Prix ».

**Animations et clics :**
- Clic 1 : « Visibilité » ; la balance penche côté gains.
- Clic 2 : « Fiabilité ».
- Clic 3 : « Scalabilité ».
- Clic 4 : « Données répétées : plus de trafic » côté prix.

**Discours :**

**À l’affichage :** Pesons maintenant le pour et le contre de cette règle.

**Clic 1 :** Premier gain, la visibilité : un outil de surveillance comprend une requête en la lisant seule.

**Clic 2 :** Deuxième gain, la fiabilité : après une panne, on renvoie simplement la requête.

**Clic 3 :** Troisième gain, la scalabilité : on ajoute des serveurs sans copier les sessions entre eux.

**Clic 4 :** Le prix : le jeton et les en-têtes sont répétés à chaque appel, donc le trafic augmente. La balance penche quand même du côté des gains. Passons à la preuve.

**Aide-mémoire :**
- Visibilité, fiabilité, scalabilité
- Prix : plus de trafic
- Les gains l'emportent

## Slide 14 — Démo 2 : La session perdue
**Partie :** Partie 2

**Contenu à l'écran :** schéma Client, Passerelle, A, B. Panneau Postman à droite. Des badges apparaissent sous les serveurs.

**Animations et clics :**
- Clic 1 : `GET /books/nextBook` vers A ; badge « session 9de5 · curseur 1 ».
- Clic 2 : même requête avec le cookie vers B : session inconnue, encore le livre 1.
- Clic 3 : `GET /books/2` vers A : livre 2.
- Clic 4 : `GET /books/3` vers B : livre 3.
- Clic 5 : `GET /comptes/42` avec le jeton vers A : `200`.
- Clic 6 : même requête vers B : `200`.

**Discours :**

**À l’affichage :** Chacun de nos deux serveurs a sa propre mémoire. Nous allons voir ce que cela provoque.

**Clic 1 :** Je demande le livre suivant. Le serveur A répond avec le livre 1 et crée une session, nommée 9de5. Il note que j'en suis au premier livre.

**Clic 2 :** Je redemande le livre suivant, avec mon cookie. La passerelle m'envoie vers B, qui ne connaît pas ma session. Je reçois encore le livre 1 : la session est perdue. Imaginez la même chose avec le login de votre banque.

**Clic 3 :** Voyons la bonne méthode. Je demande le livre 2 : A répond.

**Clic 4 :** Je demande le livre 3 : B répond. Aucun problème, car la requête dit tout.

**Clic 5 :** Dernier cas, mon compte bancaire. Au lieu d'une session, j'envoie un jeton dans l'en-tête Authorization. A le vérifie et répond 200.

**Clic 6 :** Même requête : B répond 200 aussi. Aucun serveur ne devait se souvenir de moi. On peut donc en ajouter autant qu'on veut. Je passe la parole à la partie 3.

**Aide-mémoire :**
- Session 9de5 créée sur A
- B ne la connaît pas
- Jeton envoyé à chaque requête
- Passer à la partie 3

## Slide 15 — Partie 3 : Cache et code à la demande
**Partie :** Partie 3

**Contenu à l'écran :** fond rouge, grand « 3 », titre « Mise en cache & Code à la demande ».

**Animations et clics :**
- Aucun clic ; transition en fondu.

**Discours :**

Troisième partie. La requête la plus rapide est celle qui ne va pas jusqu'au serveur. C'est l'idée de la mise en cache : garder une réponse et la réutiliser. C'est la troisième station. Nous verrons ensuite la sixième, le code à la demande, la seule contrainte optionnelle. Ici, le serveur envoie au client du code à exécuter. Dans les deux cas, on change ce que le client peut faire avec une réponse.

**Aide-mémoire :**
- Station 3 : le cache
- Station 6 : optionnelle
- Réutiliser et étendre

## Slide 16 — Chaque réponse dit si elle est réutilisable
**Partie :** Partie 3

**Contenu à l'écran :** trois colonnes, Client, Cache, Serveur, puis des couloirs horizontaux.

**Animations et clics :**
- Clic 1 : couloir « 1er appel, MISS », jusqu'au serveur.
- Clic 2 : couloir « 2e appel, HIT », arrêté au cache.
- Clic 3 : couloir « Après 30 s, 304 ».
- Clic 4 : mots-clés `Cache-Control`, `ETag`, `no-store`.

**Discours :**

**À l’affichage :** Chaque réponse doit dire si elle peut être réutilisée ou non. Suivons trois appels, entre le client, le cache et le serveur.

**Clic 1 :** Au premier appel, le cache est vide : c'est un MISS. La requête va jusqu'au serveur.

**Clic 2 :** Au deuxième appel, c'est un HIT : le cache répond seul, et l'en-tête Age indique l'âge de la copie.

**Clic 3 :** Après trente secondes, la copie est périmée. On demande : a-t-elle changé ? Sinon, le serveur répond 304, sans corps.

**Clic 4 :** Retenez trois mots. Cache-Control fixe la durée, ETag identifie la version, no-store protège les données sensibles. On gagne en latence et en charge, mais on risque une donnée périmée.

**Aide-mémoire :**
- MISS, HIT avec Age, 304
- Cache-Control, ETag, no-store
- Gains : latence, charge ; risque : périmé

## Slide 17 — Code à la demande (optionnelle)
**Partie :** Partie 3

**Contenu à l'écran :** Serveur à gauche, Client à droite, un fichier `code.js` près du serveur.

**Animations et clics :**
- Clic 1 : le fichier voyage vers le client, qui devient « Client étendu ».
- Clic 2 : « + Extensibilité ».
- Clic 3 : « − Visibilité ».

**Discours :**

**À l’affichage :** La sixième contrainte est particulière : le serveur peut étendre le client pour un moment, avec du code exécutable.

**Clic 1 :** Le fichier voyage jusqu'au client, qui sait maintenant faire plus. Aujourd'hui c'est du JavaScript, autrefois c'étaient les applets Java.

**Clic 2 :** Le gain est l'extensibilité : une nouvelle fonction arrive sans réinstaller le client.

**Clic 3 :** Le prix est la visibilité : un intermédiaire ne sait pas facilement ce que ce code va faire. C'est pourquoi Fielding la rend optionnelle.

**Aide-mémoire :**
- JavaScript, autrefois applets Java
- Gain : extensibilité
- Prix : visibilité, donc optionnelle

## Slide 18 — Démo 3 : Le serveur se repose
**Partie :** Partie 3

**Contenu à l'écran :** schéma vertical Client, Passerelle, Serveur, avec les badges « prix : 1200 » et « cache : vide ». Panneau Postman à droite.

**Animations et clics :**
- Clic 1 : `GET /books` : `MISS` ; badge « cache : /books · 30 s ».
- Clic 2 : `GET /books` : `HIT`, le paquet s'arrête à la passerelle.
- Clic 3 : `GET /books/3` avec `If-None-Match` : `304`.
- Clic 4 : `POST /books` : `201` ; badge « cache : invalidé ».
- Clic 5 : `GET /code/format-prix.js` ; le badge devient « prix : 1 200,00 DA ».

**Discours :**

**À l’affichage :** Le titre de cette démonstration : le serveur se repose. Observez les deux étiquettes, sous le client et sous la passerelle.

**Clic 1 :** Je demande la liste des livres. Le cache est vide, c'est un MISS. La réponse dit : tu peux me garder trente secondes. La passerelle la mémorise.

**Clic 2 :** Je redemande la même liste. C'est un HIT : le paquet s'arrête à la passerelle. Le serveur n'a rien fait, et l'en-tête Age donne l'âge de la copie.

**Clic 3 :** Je possède déjà le livre 3. J'envoie sa version avec If-None-Match. Il n'a pas changé : réponse 304, sans aucun corps.

**Clic 4 :** J'ajoute un livre. Réponse 201. La passerelle comprend que sa copie de la liste est fausse, et elle l'invalide.

**Clic 5 :** Enfin, le code à la demande. Le client affiche un prix brut, 1200. Il télécharge un petit fichier JavaScript, et le prix s'affiche proprement en dinars. Je passe la parole à la partie 4.

**Aide-mémoire :**
- MISS puis HIT
- 304 sans corps
- POST invalide le cache
- Le code formate le prix
- Passer à la partie 4

## Slide 19 — Partie 4 : Interface uniforme
**Partie :** Partie 4

**Contenu à l'écran :** fond rouge, grand « 4 », titre « Interface uniforme & ses 4 sous contraintes ».

**Animations et clics :**
- Aucun clic ; transition en fondu.

**Discours :**

Dernière partie : l'interface uniforme. L'idée est que toutes les ressources se manipulent de la même façon. Cette interface repose sur quatre sous-contraintes.

**Aide-mémoire :**
- Station 4 : interface uniforme
- Toutes les ressources, même façon
- Quatre sous-contraintes

## Slide 20 — La caractéristique centrale de REST
**Partie :** Partie 4

**Contenu à l'écran :** phrase « Ce qui le distingue des autres styles ». Deux blocs : « Interfaces spécifiques » et « REST : une seule interface ».

**Animations et clics :**
- Clic 1 : les interfaces spécifiques, une opération par besoin.
- Clic 2 : l'interface REST, les mêmes méthodes HTTP partout.
- Clic 3 : « Généralisée », « Découplée », « Basée sur HTTP ».

**Discours :**

**À l’affichage :** Voici la caractéristique centrale de REST, celle qui le distingue des autres styles : une interface généralisée et découplée, basée sur HTTP.

**Clic 1 :** Dans d'autres styles, chaque service invente ses propres opérations. Obtenir un livre, créer un emprunt, annuler une commande : le client doit apprendre chacune d'elles.

**Clic 2 :** Avec REST, l'interface est la même pour toutes les ressources. Ce sont les méthodes HTTP : GET, POST, PUT et DELETE. Seule l'adresse de la ressource change.

**Clic 3 :** Elle est généralisée, car elle vaut pour tout. Elle est découplée, car le client ne dépend pas du code du serveur. Chacun évolue de son côté. Cette interface repose sur quatre règles.

**Aide-mémoire :**
- Ce qui distingue REST
- Mêmes méthodes HTTP pour tout
- Généralisée et découplée

## Slide 21 — Une interface, quatre règles
**Partie :** Partie 4

**Contenu à l'écran :** quatre tuiles a, b, c, d.

**Animations et clics :**
- Clic 1 : a, identification des ressources.
- Clic 2 : b, manipulation par représentations.
- Clic 3 : c, messages auto-descriptifs.
- Clic 4 : d, HATEOAS.
- Clic 5 : gain et prix.

**Discours :**

**À l’affichage :** Une interface, quatre règles. Les voici une par une.

**Clic 1 :** Règle a : chaque ressource a une adresse, son URI.

**Clic 2 :** Règle b : on ne manipule pas la ressource elle-même, mais une représentation, en JSON ou en XML.

**Clic 3 :** Règle c : chaque message se décrit lui-même, avec son type de contenu et son statut. Le thème 6 détaillera ces trois premiers points.

**Clic 4 :** Règle d, HATEOAS : l'hypermédia pilote l'état de l'application. La réponse contient les liens vers les actions possibles.

**Clic 5 :** On gagne en simplicité et en découplage. On paie avec une forme standard, moins optimale qu'une interface sur mesure.

**Aide-mémoire :**
- URI, représentations, messages, HATEOAS
- Thème 6 détaille a, b, c
- Simple et découplé, moins optimal

## Slide 22 — Les liens changent avec l'état
**Partie :** Partie 4

**Contenu à l'écran :** le JSON du livre 2, disponible, avec le lien « emprunter ».

**Animations et clics :**
- Clic 1 : la ligne `POST /books/2/emprunt → 201 Created` apparaît.
- Clic 2 : le JSON se transforme : le livre n'est plus disponible, le lien est « rendre ».

**Discours :**

**À l’affichage :** Regardons HATEOAS de plus près. Ce livre est disponible. La réponse propose donc un lien « emprunter », avec la méthode POST.

**Clic 1 :** Le client suit ce lien. Le serveur répond 201 : l'emprunt est créé.

**Clic 2 :** Et la représentation change. Le livre n'est plus disponible, et le lien proposé est « rendre », avec la méthode DELETE. Le client ne devine pas les règles : il lit les liens, comme sur une page web.

**Aide-mémoire :**
- Disponible : lien « emprunter »
- Emprunté : lien « rendre »
- Comme les liens d'une page web

## Slide 23 — Démo 4 : Suivre les liens
**Partie :** Partie 4

**Contenu à l'écran :** schéma Client, Passerelle, Serveur en haut ; dessous, une carte qui affiche la représentation reçue ; panneau Postman à droite.

**Animations et clics :**
- Clic 1 : `GET /books/2` en JSON : lien « emprunter ».
- Clic 2 : même URI en XML.
- Clic 3 : `Accept: image/png` : `406`.
- Clic 4 : `POST /books/2/emprunt` : `201`, lien « rendre ».
- Clic 5 : même `POST` : `409 Conflict`, avec les liens valides.
- Clic 6 : `DELETE /books/2/emprunt` : `200`, retour à l'état initial.

**Discours :**

**À l’affichage :** Nous allons maintenant suivre les liens. La carte à gauche affiche la représentation reçue.

**Clic 1 :** Je demande le livre 2 en JSON. Je vois le livre et un lien « emprunter ».

**Clic 2 :** Je demande la même adresse en XML. C'est le même livre, avec une autre représentation.

**Clic 3 :** Je demande une image PNG. Le serveur ne sait pas la produire. Il répond 406, et le message est clair.

**Clic 4 :** J'emprunte le livre en suivant le lien, avec un POST et la clé, car la passerelle protège les écritures. Réponse 201 : le lien devient « rendre ».

**Clic 5 :** Si j'emprunte une deuxième fois, le serveur répond 409, conflit. Et il redonne les liens valides.

**Clic 6 :** Enfin, je rends le livre avec DELETE. Réponse 200, retour à l'état de départ. J'ai simplement suivi les liens. Je passe la parole à la conclusion.

**Aide-mémoire :**
- JSON, XML, puis 406
- 201 : « rendre » ; 409 : liens
- DELETE : retour au départ
- Passer à la conclusion

## Slide 24 — Une contrainte, un gain, un prix
**Partie :** Conclusion

**Contenu à l'écran :** tableau à trois colonnes : contrainte, gain, prix.

**Animations et clics :**
- Clics 1 à 6 : une ligne par contrainte.

**Discours :**

**À l’affichage :** Résumons. Chaque contrainte apporte un gain, et chacune a un prix.

**Clic 1 :** Client-serveur : chaque côté évolue seul, mais le contrat doit rester stable.

**Clic 2 :** Sans état : on monte en charge, mais on envoie plus de données.

**Clic 3 :** Cache : la latence baisse, mais une donnée peut être périmée.

**Clic 4 :** Interface uniforme : tout est plus simple, mais moins optimal.

**Clic 5 :** Système en couches : sécurité et répartition, mais de la latence à chaque saut.

**Clic 6 :** Code à la demande : le client s'étend, mais on perd en visibilité. REST est une série de compromis choisis.

**Aide-mémoire :**
- Lire gain puis prix, ligne par ligne
- Aucune contrainte n'est gratuite
- REST : des compromis choisis

## Slide 25 — Merci, des questions ?
**Partie :** Conclusion

**Contenu à l'écran :** « Merci, des questions ? » et la ligne de métro complète.

**Animations et clics :**
- Aucun clic ; transition en fondu.

**Discours :**

Merci pour votre attention. Retenez une chose : une API n'est pas REST parce qu'elle utilise HTTP et du JSON. Elle est REST quand elle respecte les cinq contraintes obligatoires. La sixième reste un choix. Notre serveur de démonstration et la collection Postman sont encore ouverts. Si vous voulez revoir une requête en direct, nous pouvons le faire maintenant. Nous sommes prêts à répondre à vos questions.

**Aide-mémoire :**
- HTTP + JSON ne suffit pas
- Cinq obligatoires
- Proposer de rejouer une requête
