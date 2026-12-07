# BiblioREST : démo des 6 contraintes de REST

## Lancer

```bash
node demo/server.js      # Node.js ≥ 18, aucune dépendance
```

| Composant | Adresse |
|---|---|
| Passerelle (répartition, cache, clé API) | http://127.0.0.1:3000 |
| Instance A | http://127.0.0.1:3001 |
| Instance B | http://127.0.0.1:3002 |

Écritures (POST, PUT, DELETE) : en-tête `X-Api-Key: soa-groupe5`.

## Postman

1. **Import** → choisir `demo/BiblioREST.postman_collection.json`.
2. Les variables `base` et `apiKey` sont déjà remplies.
3. Dérouler un dossier **dans l'ordre**, une requête par clic de la slide.

La première requête de chaque dossier remet le serveur à zéro (script de pré-requête).
Pour rejouer une démo, repartir de sa requête 1.

| Dossier | Requêtes | Ce qu'il faut montrer |
|---|---|---|
| Démo 1 | 5 | En-têtes `X-Served-By` et `Via` ; `403` puis `204` |
| Démo 2 | 6 | Session perdue sur B ; jeton accepté par A et B |
| Démo 3 | 5 | `X-Cache` MISS puis HIT, `Age`, `304`, `201` |
| Démo 4 | 6 | `_links`, XML, `406`, `409` |

Démo 2 : Postman garde le cookie `sid` tout seul ; la requête 2 l'envoie aussi explicitement.

Démo 3, requête 2 : à lancer moins de 30 s après la requête 1, sinon le cache a expiré (MISS).

## En plus

**Code à la demande dans un navigateur** : ouvrir http://127.0.0.1:3000/demo et cliquer sur le bouton.

**Login bancaire avec état** (anti-exemple, à partir d'un serveur remis à zéro) :

```bash
K='X-Api-Key: soa-groupe5'
curl -X POST -H "$K" http://127.0.0.1:3000/_reset
curl -i -c jar -X POST -H "$K" http://127.0.0.1:3000/stateful/login   # session ouverte sur A
curl -i -b jar http://127.0.0.1:3000/stateful/solde                   # B : 401
curl -i -b jar http://127.0.0.1:3000/stateful/solde                   # A : 200
```

## En cas de problème

- `EADDRINUSE` : un serveur tourne déjà ; l'arrêter avec `Ctrl+C` dans son terminal.
- Résultats inattendus (A au lieu de B) : relancer la requête 1 du dossier.
