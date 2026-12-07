---
theme: default
title: Les 6 contraintes de REST
info: Exposé SOA, Bloc 2, chapitre 4 « Services Web RESTful », Thème 5
colorSchema: light
transition: slide-left
mdc: true
drawings:
  persist: false
fonts:
  sans: Archivo
  mono: JetBrains Mono
  weights: '400,600,800'
  italic: true
duration: 30min
clicks: 1
class: couverture
---

# Les 6 contraintes<br>de REST

<div class="meta">
<b>Groupe 05 · Thème 5</b><br>
Architectures Orientées Services (SOA)<br>
Enseignant : Dr. BOULAHIA Said Yacine
</div>

<div class="membres">FADEL AKRAM · DJEMMANE YOUCEF · NEDJAR MOHAMMED · MARREF AHMED</div>

<div style="width: 85%">
<MetroLine :lit="$clicks >= 1 ? 6 : 0" />
</div>

<!--
Bonjour à tous. Nous sommes le groupe 05, et nous présentons le thème 5 : les six contraintes de REST. Vous utilisez des API REST tous les jours, avec vos applications mobiles ou vos sites web. 
[click] Mais qu'est-ce qui permet de dire qu'une API est vraiment REST ?
-->

---
clicks: 3
---

# Pourquoi → Quoi → Comment

<div class="rangee" style="margin-top: 110px">
<div v-click="1" class="bloc" style="width: 250px">Thème 4<br><span style="font-size: 34px">Pourquoi</span><small>REST, un style à contraintes</small></div>
<div v-click="2" class="fleche">→</div>
<div v-click="3" class="bloc fort" style="width: 290px">Thème 5 : nous<br><span style="font-size: 34px" v-mark="{ at: 3, type: 'underline', color: '#ffffff', strokeWidth: 4 }">Quoi</span><small>Quelles contraintes</small></div>
<div v-click="2" class="fleche">→</div>
<div v-click="2" class="bloc" style="width: 250px">Thème 6<br><span style="font-size: 34px">Comment</span><small>URI, verbes, JSON</small></div>
</div>

<!--
Avant de commencer, situons notre exposé. Il fait partie d'une suite de trois thèmes.

[click] Le thème 4 répond à la question « pourquoi ». REST est un style d'architecture, défini par des contraintes, selon la méthode de Roy Fielding.

[click] Le thème 6 répond à la question « comment » : les ressources, les URI, les verbes HTTP et le JSON.

[click] Et nous sommes au milieu. Notre question est « quoi » : quelles sont ces contraintes.
-->

---
clicks: 6
---

# Du style nul à REST

Au départ : aucune contrainte. On les ajoute une à une.

<div style="margin-top: 40px">
<MetroLine :lit="$clicks" />
</div>

<div v-click="6" class="pastilles">
<div class="pastille">5 obligatoires</div>
<div class="pastille prix">1 optionnelle</div>
</div>

<!--
En 2000, Roy Fielding décrit REST dans sa thèse de doctorat, au chapitre 5. Sa méthode est simple. On part du style nul, c'est-à-dire un système sans aucune règle. Puis on ajoute les contraintes une par une.

[click] D'abord, client-serveur : on sépare les rôles.

[click] Ensuite, sans état : le serveur ne garde pas de session.

[click] Puis la mise en cache : on réutilise les réponses.

[click] Puis l'interface uniforme : tout le monde parle le même langage.

[click] Puis le système en couches : on peut placer des intermédiaires.

[click] Et enfin le code à la demande. Les cinq premières sont obligatoires. La dernière est optionnelle, et nous verrons pourquoi.
-->

---
clicks: 4
---

# Plan

<div class="plan">
<div v-click><span class="no">1</span> Client-Serveur et Système en couches <span class="demo">Démo 1</span></div>
<div v-click><span class="no">2</span> Sans état (stateless) <span class="demo">Démo 2</span></div>
<div v-click><span class="no">3</span> Mise en cache et Code à la demande <span class="demo">Démo 3</span></div>
<div v-click><span class="no">4</span> Interface uniforme et HATEOAS <span class="demo">Démo 4</span></div>
</div>

<!--
Nous avons regroupé ces six contraintes en quatre parties. Chaque partie se termine par une démonstration.

[click] La première parle de l'organisation : qui parle à qui.

[click] La deuxième parle de la mémoire du serveur, avec la contrainte sans état.

[click] La troisième montre comment réutiliser des réponses, et comment étendre le client.

[click] La quatrième parle du langage commun : l'interface uniforme.
-->

---
clicks: 4
---

# Le terrain de jeu : BiblioREST

Une petite API de bibliothèque, sur notre machine.

<div class="rangee" style="margin-top: 60px">
<div v-click="1" class="bloc plein" style="width: 170px">Client<small>Postman</small></div>
<div v-click="2" class="fleche">→</div>
<div v-click="2" class="bloc" style="width: 190px">Passerelle<small>:3000</small></div>
<div v-click="3" class="fleche">→</div>
<div v-click="3" style="display: grid; gap: 40px">
<div class="bloc" style="width: 180px">Instance A<small>:3001</small></div>
<div class="bloc" style="width: 180px">Instance B<small>:3002</small></div>
</div>
<div v-click="4" class="fleche">→</div>
<div v-click="4" class="bloc" style="width: 140px">BD<small>partagée</small></div>
</div>

<!--
Pour nos démonstrations, nous avons écrit une petite API de bibliothèque, appelée BiblioREST.

[click] Le client, c'est Postman. C'est lui qui envoie les requêtes.

[click] Il parle à une passerelle, sur le port 3000. C'est la porte d'entrée.

[click] La passerelle distribue les requêtes entre deux serveurs identiques, A et B.

[click] Les deux serveurs partagent la même base de données, qui contient les livres.
-->

---
title: 'Partie 1 : Client-Serveur et couches'
class: section
transition: fade
---

<div class="grand">1</div>

# Client-Serveur<br>& Système en couches

<!--
Première partie. Nous allons répondre à une question simple : qui parle à qui ? Deux contraintes y répondent. La première, client-serveur, coupe le système en deux rôles. La deuxième, le système en couches, permet de placer des intermédiaires entre ces deux rôles.
-->

---
partie: 1
clicks: 5
---

# Client-Serveur

Séparer l'interface utilisateur des données.

<div class="coupe" :class="{ on: $clicks >= 1 }">
<div class="bloc plein">Client<small>interface utilisateur</small></div>
<div class="contrat"><span>contrat HTTP</span></div>
<div class="bloc">Serveur<small>données et logique</small></div>
</div>

<div class="pastilles">
<div v-click="2" class="pastille">Portabilité</div>
<div v-click="3" class="pastille">Évolution indépendante</div>
<div v-click="4" class="pastille">Scalabilité</div>
</div>

<div v-click="5" class="pastilles" style="margin-top: 16px">
<div class="pastille prix">Prix : un contrat stable à respecter</div>
</div>

<!--
La première règle est de séparer l'interface utilisateur du stockage et de la logique des données.

[click] On coupe le système en deux. Entre le client et le serveur, il n'y a plus qu'un contrat : HTTP.

[click] Premier gain, la portabilité : la même API sert un site web, un mobile ou un logiciel de bureau.

[click] Deuxième gain : chaque côté évolue seul. On peut refaire l'interface sans toucher aux données.

[click] Troisième gain : le serveur devient plus simple, donc il monte plus facilement en charge. C'est la scalabilité.

[click] Mais il y a un prix : le contrat doit rester stable.
-->

---
partie: 1
clicks: 5
---

# Système en couches

Chaque composant ne voit que la couche voisine.

<div class="couches">
<div class="bloc plein">Client</div>
<div class="fleche">→</div>
<div class="insere" :class="{ on: $clicks >= 1 }"><div class="bloc">Répartiteur<small>de charge</small></div><div class="fleche">→</div></div>
<div class="insere" :class="{ on: $clicks >= 2 }"><div class="bloc">Cache<small>partagé</small></div><div class="fleche">→</div></div>
<div class="insere" :class="{ on: $clicks >= 3 }"><div class="bloc">Sécurité<small>pare-feu</small></div><div class="fleche">→</div></div>
<div class="bloc">Serveur</div>
</div>

<div v-click="4" class="pastilles" style="margin-top: 50px">
<div class="pastille">Charge répartie</div>
<div class="pastille">Sécurité centralisée</div>
<div class="pastille">Existant encapsulé</div>
</div>

<div v-click="5" class="pastilles" style="margin-top: 16px">
<div class="pastille prix">Prix : de la latence à chaque saut</div>
</div>

<!--
Le client croit parler directement au serveur. En réalité, chaque composant ne voit que la couche voisine. On peut donc insérer des intermédiaires sans qu'il le sache.

[click] Par exemple, un répartiteur de charge, qui partage le travail entre plusieurs serveurs.

[click] Ensuite, un cache partagé, qui peut répondre à la place du serveur.

[click] Puis un pare-feu ou une API Gateway, qui filtre les requêtes.

[click] On gagne l'équilibrage de charge et la sécurité centralisée. 

[click] Le prix : chaque saut ajoute un peu de latence. Voyons tout cela en direct.
-->

---
partie: 1
clicks: 5
title: 'Démo 1 : Qui me répond ?'
---

<div class="entete-demo">
<h1>Démo 1 : Qui me répond ?</h1>
<MetroLine mini :active="[1, 5]" />
</div>

<script setup>
import { demo1 } from './components/demos.js'
</script>

<RequestFlow v-bind="demo1" />

<!--
Voici la question de cette démonstration : qui me répond ? À gauche, notre schéma. À droite, Postman.

[click] On demande le livre numéro 1. La requête passe par la passerelle et arrive sur le serveur A. Regardez l'en-tête X-Served-By : instance A. L'en-tête Via prouve qu'un intermédiaire était sur le chemin.

[click] On envoie exactement la même requête. Cette fois, c'est B qui répond. Pour le client, rien n'a changé : même adresse, même livre. La répartition de charge est invisible.

[click] Maintenant, On contourne la passerelle et On appelle A directement. On obtiens la même représentation, mais sans l'en-tête Via.

[click] Passons à la sécurité. On veux supprimer le livre 4, sans clé. La réponse est 403, interdit. La requête s'arrête à la passerelle : le serveur n'a jamais été contacté.

[click] On ajoute la clé dans l'en-tête X-Api-Key. La requête passe, et la réponse est 204 , sans contenu. La sécurité est gérée à un seul endroit. On passe la parole à la partie 2.
-->

---
title: 'Partie 2 : Sans état'
class: section
transition: fade
---

<div class="grand">2</div>

# Sans état (stateless)

<!--
La question est la suivante : est-ce que le serveur doit se souvenir de vous entre deux requêtes ? .
-->

---
partie: 2
clicks: 4
---

# Tout le contexte voyage dans la requête

Le serveur ne garde aucune session entre deux requêtes.

<div class="annote" style="margin-top: 24px">

```http {all|1|2|3|4}
GET /books/2?lang=fr HTTP/1.1
Authorization: Bearer jeton-compte-42
Accept: application/json
If-None-Match: "livre-2-v1"
```

<div class="reperes">
<div v-click="1">← quelle ressource</div>
<div v-click="2">← qui demande</div>
<div v-click="3">← quel format</div>
<div v-click="4">← quelle version</div>
</div>

</div>

<!--
La règle est la suivante : chaque requête contient toute l'information nécessaire. Le serveur ne garde aucune session entre deux requêtes. Lisons une requête ligne par ligne.

[click] La première ligne, l'URI et ses paramètres, dit quelle ressource ON VEUT.

[click] L'en-tête Authorization dit QUI demande?, grâce à un jeton.

[click] L'en-tête Accept dit quel FORMAT on souhaite recevoir.

[click] Et If-None-Match dit quelle version on possède déjà.
-->

---
partie: 2
clicks: 2
---

# « Le livre suivant » ?

<div style="display: grid; grid-template-columns: 1fr 1fr; gap: 40px; margin-top: 30px">
<div>

**Avec état** ✗

```http
GET /books/nextBook
GET /books/nextBook
GET /books/nextBook
```

Suivant de quoi ? Le serveur doit se souvenir.

</div>
<div v-click="1">

**Sans état** ✓

````md magic-move {at: 2}
```http
GET /books/nextBook
GET /books/nextBook
GET /books/nextBook
```
```http
GET /books/1
GET /books/2
GET /books/3
```
````

<div v-click="2">Chaque requête se suffit à elle-même.</div>

</div>
</div>

<!--
Voici un mauvais exemple. Le client demande trois fois « le livre suivant ». Les trois requêtes sont identiques. Alors, suivant de quoi ?.

[click] Comment corriger ces trois requêtes ?

[click] Il suffit de mettre l'information dans la requête : le livre 1, puis le 2, puis le 3. Chaque requête se comprend toute seule. N'importe quel serveur peut répondre, même après un redémarrage.
-->

---
partie: 2
clicks: 4
---

# Ce qu'on gagne, ce qu'on paie

<div class="balance">
<div class="pied"></div>
<div class="fleau" :style="{ transform: `rotate(${[0, -3, -6, -9, -6][Math.min($clicks, 4)]}deg)` }"></div>
<div class="plateau gains" :style="{ top: [112, 130, 148, 166, 148][Math.min($clicks, 4)] + 'px' }">
<h3>Gains</h3>
<p v-click="1">Visibilité</p>
<p v-click="2">Fiabilité</p>
<p v-click="3">Scalabilité</p>
</div>
<div class="plateau couts" :style="{ top: [112, 94, 76, 58, 76][Math.min($clicks, 4)] + 'px' }">
<h3>Prix</h3>
<p v-click="4">Données répétées :<br>plus de trafic</p>
</div>
</div>

<!--
Pesons maintenant le pour et le contre de cette règle.

[click] Premier gain, la visibilité : un serveur comprend une requête en la lisant seule.

[click] Deuxième gain, la fiabilité : après une panne, on renvoie simplement la requête.

[click] Troisième gain, la scalabilité : on ajoute des serveurs sans copier les sessions entre eux.

[click] Le prix : le jeton et les en-têtes sont répétés à chaque appel, donc le trafic augmente.
-->

---
partie: 2
clicks: 6
title: 'Démo 2 : La session perdue'
---

<div class="entete-demo">
<h1>Démo 2 : La session perdue</h1>
<MetroLine mini :active="[2]" />
</div>

<script setup>
import { demo2 } from './components/demos.js'
</script>

<RequestFlow v-bind="demo2" />

<!--
Chacun de nos deux serveurs a sa propre mémoire. Nous allons voir ce que cela provoque.

[click] On demande le livre suivant. Le serveur A répond avec le livre 1 et crée une session. Il note que On en suis au premier livre.

[click] On redemande le livre suivant, 
avec mon cookie. 
La passerelle m'envoie vers B, 
qui ne connaît pas ma session. 
On reçois encore le livre 1 : la session est perdue. 

[click] Voyons la bonne méthode. 
On demande le livre 2 : 
A répond.

[click] On demande le livre 3 : 
B répond. 
Aucun problème, car la requête dit tout.

[click] Dernier cas, mon compte bancaire. Au lieu d'une session, On envoie un jeton dans l'en-tête Authorization. A le vérifie et répond 200.

[click] Même requête : B répond 200 aussi. Aucun serveur ne devait se souvenir de moi. On peut donc en ajouter autant qu'on veut. On passe la parole à la partie 3.
-->

---
title: 'Partie 3 : Cache et code à la demande'
class: section
transition: fade
---

<div class="grand">3</div>

# Mise en cache<br>& Code à la demande

<!--
Troisième partie. La requête la plus rapide est celle qui ne va pas jusqu'au serveur. C'est l'idée de la mise en cache. Nous verrons ensuite  le code à la demande, la seule contrainte optionnelle.
-->

---
partie: 3
clicks: 4
---

# Chaque réponse dit si elle est réutilisable

<CacheLanes :step="$clicks" />

<div v-click="4" class="pastilles" style="margin-top: 14px">
<div class="pastille"><code>Cache-Control</code></div>
<div class="pastille"><code>ETag</code></div>
<div class="pastille prix"><code>no-store</code> : sensible</div>
</div>

<!--
Chaque réponse doit dire si elle peut être réutilisée ou non. Suivons trois appels, entre le client, le cache et le serveur.

[click] Au premier appel, le cache est vide : c'est un MISS. La requête va jusqu'au serveur.

[click] Au deuxième appel, c'est un HIT : le cache répond seul, et l'en-tête Age indique l'âge de la copie.

[click] Après trente secondes, la copie est périmée. On demande : a-t-elle changé ? Sinon, le serveur répond 304, sans corps.

[click] Retenez trois mots. Cache-Control fixe la durée, ETag identifie la version, no-store protège les données sensibles. On gagne en latence et en charge, mais on risque une donnée périmée.
-->

---
partie: 3
clicks: 3
---

# Code à la demande (optionnelle)

Le serveur étend le client avec du code exécutable.

<div class="voyage" :class="{ on: $clicks >= 1 }">
<div class="bloc serveur">Serveur</div>
<div class="fil"></div>
<div class="fichier">code.js</div>
<div class="bloc client" :class="$clicks >= 1 ? 'fort' : 'plein'">{{ $clicks >= 1 ? 'Client étendu' : 'Client' }}</div>
</div>

<div class="pastilles">
<div v-click="2" class="pastille">+ Extensibilité</div>
<div v-click="3" class="pastille prix">− Visibilité</div>
</div>

<!--
La sixième contrainte est particulière : le serveur peut étendre le client pour un moment, avec du code exécutable.

[click] Le fichier voyage jusqu'au client, qui sait maintenant faire plus. Aujourd'hui c'est du JavaScript, autrefois c'étaient les applets Java.

[click] Le gain est l'extensibilité : une nouvelle fonction arrive sans réinstaller le client.

[click] Le prix est la visibilité : un intermédiaire ne sait pas facilement ce que ce code va faire. C'est pourquoi Fielding la rend optionnelle.
-->

---
partie: 3
clicks: 5
title: 'Démo 3 : Le serveur se repose'
---

<div class="entete-demo">
<h1>Démo 3 : Le serveur se repose</h1>
<MetroLine mini :active="[3, 6]" />
</div>

<script setup>
import { demo3 } from './components/demos.js'
</script>

<RequestFlow v-bind="demo3" />

<!--
[click] On demande la liste des livres. Le cache est vide, c'est un MISS. la reponse est garde 30s dans la passerelle.

[click] On redemande la même liste. C'est un HIT : le paquet s'arrête à la passerelle. Le serveur n'a rien fait, et l'en-tête Age donne l'âge de la copie.

[click] On possède déjà le livre 3. On envoie sa version avec If-None-Match. Il n'a pas changé : réponse 304, sans aucun corps.

[click] On ajoute un livre. Réponse 201. La passerelle comprend que sa copie de la liste est fausse, et elle l'invalide.

[click] Enfin, le code à la demande. Le client affiche un prix brut, 1200. Il télécharge un petit fichier JavaScript, et le prix s'affiche proprement en dinars. On passe la parole à la partie 4.
-->

---
title: 'Partie 4 : Interface uniforme'
class: section
transition: fade
---

<div class="grand">4</div>

# Interface uniforme<br>& ses 4 sous contraintes

<!--
Dernière partie : l'interface uniforme. L'idée est que toutes les ressources se manipulent de la même façon. Cette interface repose sur quatre sous-contraintes.
-->

---
partie: 4
clicks: 2
---

# La caractéristique centrale de REST

Ce qui le distingue des autres styles.

<div style="display: grid; grid-template-columns: 1fr 1fr; gap: 30px; margin-top: 24px; text-align: center">
<div v-click="1" class="bloc">Interfaces spécifiques<small style="font-family: var(--slidev-code-font-family); line-height: 1.8">obtenirLivre()<br>creerEmprunt()<br>annulerCommande()</small></div>
<div v-click="2" class="bloc" style="border-color: var(--accent)">REST : une seule interface<small style="font-family: var(--slidev-code-font-family); line-height: 1.8">GET · POST · PUT · DELETE<br>/books · /comptes<br>/commandes</small></div>
</div>


<!--
Voici la caractéristique centrale de REST.

[click] Dans d'autres styles, chaque service invente ses propres opérations. Obtenir un livre, créer un emprunt, annuler une commande : le client doit apprendre chaque operation.

[click] Avec REST, l'interface est la même pour toutes les ressources. Ce sont les méthodes HTTP : GET, POST, PUT et DELETE. on change seulement l'adresse de resource.
-->

---
partie: 4
clicks: 5
---

# Une interface, quatre règles

<div class="tuiles">
<div v-click="1" class="tuile"><b>a</b>Identifier les ressources<small>/books/2</small></div>
<div v-click="2" class="tuile"><b>b</b>Manipuler des représentations<small>JSON, XML</small></div>
<div v-click="3" class="tuile"><b>c</b>Messages auto-descriptifs<small>Content-Type, statut</small></div>
<div v-click="4" class="tuile"><b>d</b>HATEOAS : l'hypermédia pilote<small>_links</small></div>
</div>

<div v-click="5" class="pastilles" style="margin-top: 14px">
<div class="pastille">Simplicité, découplage</div>
<div class="pastille prix">Prix : moins optimale que sur mesure</div>
</div>

<!--
[click] Règle a : chaque ressource a une adresse, son URI.

[click] Règle b : on ne manipule pas la ressource elle-même, mais une représentation, en JSON ou en XML.

[click] Règle c : chaque message se décrit lui-même, avec son type de contenu et son statut. Le thème 6 détaillera ces trois premiers points.

[click] Règle d, HATEOAS (Hypermedia as the engine of application state): La réponse contient les liens vers les actions possibles.

[click] On gagne en simplicité et en découplage. On paie avec une forme standard, moins optimale qu'une interface sur mesure.
-->

---
partie: 4
clicks: 2
---

# Les liens changent avec l'état

<div v-click="1" style="font-weight: 800; color: var(--accent); margin-bottom: 14px"><code>POST /books/2/emprunt</code> → <code>201 Created</code></div>

````md magic-move {at: 2}
```json
{
  "id": 2,
  "disponible": true,
  "_links": {
    "emprunter": { "href": "/books/2/emprunt", "method": "POST" }
  }
}
```
```json
{
  "id": 2,
  "disponible": false,
  "_links": {
    "rendre": { "href": "/books/2/emprunt", "method": "DELETE" }
  }
}
```
````

<!--
Regardons de plus près. Ce livre est disponible. La réponse propose donc un lien « emprunter », avec la méthode POST.

[click] Le client suit ce lien. Le serveur répond 201 : l'emprunt est créé.

[click] Et la représentation change. Le livre n'est plus disponible, et le lien proposé est « rendre », avec la méthode DELETE.
-->

---
partie: 4
clicks: 6
title: 'Démo 4 : Suivre les liens'
---

<div class="entete-demo">
<h1>Démo 4 : Suivre les liens</h1>
<MetroLine mini :active="[4]" />
</div>

<script setup>
import { demo4 } from './components/demos.js'
</script>

<RequestFlow v-bind="demo4" />

<!--
Nous allons maintenant suivre les liens.

[click] On demande le livre 2 en JSON. On vois le livre et un lien « emprunter ».

[click] On demande la même adresse en XML. C'est le même livre, avec une autre représentation.

[click] On demande une image PNG. Le serveur ne sait pas la produire. Il répond 406, et le message est clair.

[click] On emprunte le livre en suivant le lien, avec un POST et la clé, car la passerelle protège les écritures. Réponse 201 : le lien devient « rendre ».

[click] Si On emprunte une deuxième fois, le serveur répond 409, conflit. Et il redonne les liens valides.

[click] Enfin, On rends le livre avec DELETE. Réponse 200, retour à l'état de départ.
-->

---
clicks: 6
---

# Une contrainte, un gain, un prix

<table class="synthese">
<thead><tr><th>Contrainte</th><th>Gain</th><th>Prix</th></tr></thead>
<tbody>
<tr v-click><td>Client-Serveur</td><td class="g">Évolution indépendante</td><td class="p">Contrat stable</td></tr>
<tr v-click><td>Sans état</td><td class="g">Scalabilité</td><td class="p">Plus de trafic</td></tr>
<tr v-click><td>Cache</td><td class="g">Moins de latence</td><td class="p">Données périmées</td></tr>
<tr v-click><td>Interface uniforme</td><td class="g">Simplicité</td><td class="p">Moins optimale</td></tr>
<tr v-click><td>En couches</td><td class="g">Sécurité, répartition</td><td class="p">Latence par saut</td></tr>
<tr v-click><td>Code à la demande</td><td class="g">Extensibilité</td><td class="p">Moins de visibilité</td></tr>
</tbody>
</table>

<!--
Résumons. Chaque contrainte apporte un gain, et chacune a un prix.

[click] Client-serveur : chaque côté évolue seul, mais le contrat doit rester stable.

[click] Sans état : on monte en charge, mais on envoie plus de données.

[click] Cache : la latence baisse, mais une donnée peut être périmée.

[click] Interface uniforme : tout est plus simple, mais moins optimal.

[click] Système en couches : sécurité et répartition, mais de la latence à chaque saut.

[click] Code à la demande : le client s'étend, mais on perd en visibilité. REST est une série de compromis choisis.
-->



---
title: 'Merci, des questions ?'
class: fin
transition: fade
---

# Merci,<br>des questions ?

<MetroLine :lit="6" />

<!--
Merci pour votre attention. Nous sommes prêts à répondre à vos questions.
-->
