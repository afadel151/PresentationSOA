// Données des 4 démos animées : mêmes étapes que la collection Postman.
const VIA = 'Via: 1.1 passerelle-soa'
const CLE = 'X-Api-Key: soa-groupe5'
const JETON = 'Authorization: Bearer jeton-compte-42'

export const demo1 = {
  nodes: [
    { id: 'client', label: 'Client', x: 55, y: 195, w: 100, style: 'client' },
    { id: 'gw', label: 'Passerelle', x: 215, y: 195, w: 136, style: 'gateway' },
    { id: 'A', label: 'A :3001', x: 400, y: 65, w: 130 },
    { id: 'bd', label: 'BD', x: 400, y: 195, w: 90, style: 'db' },
    { id: 'B', label: 'B :3002', x: 400, y: 325, w: 130 },
  ],
  wires: [
    { from: 'client', to: 'gw' },
    { from: 'gw', to: 'A' },
    { from: 'gw', to: 'B' },
    { from: 'A', to: 'bd' },
    { from: 'B', to: 'bd' },
    { from: 'client', to: 'A', dashed: true },
  ],
  steps: [
    { method: 'GET', url: '/books/1', path: ['client', 'gw', 'A'], status: 200, statusText: 'OK', kind: 'ok',
      resHeaders: ['X-Served-By: instance-A', VIA], caption: 'La passerelle choisit l’instance A.' },
    { method: 'GET', url: '/books/1', path: ['client', 'gw', 'B'], status: 200, statusText: 'OK', kind: 'ok',
      resHeaders: ['X-Served-By: instance-B', VIA], caption: 'Cette fois B répond : le client ne voit rien.' },
    { method: 'GET', url: ':3001/books/1', path: ['client', 'A'], status: 200, statusText: 'OK', kind: 'ok',
      resHeaders: ['X-Served-By: instance-A', '(pas de Via)'], caption: 'En direct : même représentation, sans intermédiaire.' },
    { method: 'DELETE', url: '/books/4', path: ['client', 'gw'], status: 403, statusText: 'Forbidden', kind: 'err',
      resHeaders: ['X-Served-By: passerelle', VIA], caption: 'Sans clé, la passerelle bloque : le serveur ignore tout.' },
    { method: 'DELETE', url: '/books/4', reqHeaders: [CLE], path: ['client', 'gw', 'A'], status: 204, statusText: 'No Content', kind: 'ok',
      resHeaders: ['X-Served-By: instance-A', VIA], caption: 'Avec la clé, la requête atteint le serveur.' },
  ],
}

export const demo2 = {
  nodes: [
    { id: 'client', label: 'Client', x: 55, y: 195, w: 100, style: 'client' },
    { id: 'gw', label: 'Passerelle', x: 205, y: 195, w: 136, style: 'gateway' },
    { id: 'A', label: 'A :3001', x: 355, y: 70, w: 130 },
    { id: 'B', label: 'B :3002', x: 355, y: 300, w: 130 },
  ],
  wires: [
    { from: 'client', to: 'gw' },
    { from: 'gw', to: 'A' },
    { from: 'gw', to: 'B' },
  ],
  steps: [
    { method: 'GET', url: '/books/nextBook', path: ['client', 'gw', 'A'], status: 200, statusText: 'livre 1', kind: 'ok',
      resHeaders: ['Set-Cookie: sid=9de5', 'X-Served-By: instance-A'], set: { A: 'session 9de5 · curseur 1' },
      caption: 'A ouvre une session et retient où nous sommes.' },
    { method: 'GET', url: '/books/nextBook', reqHeaders: ['Cookie: sid=9de5'], path: ['client', 'gw', 'B'], status: 200, statusText: 'livre 1 ⚠', kind: 'err',
      resHeaders: ['X-Served-By: instance-B', '"avertissement": session inconnue'], set: { B: 'session 9de5 inconnue' },
      caption: '⚠ B ne connaît pas la session : encore le livre 1.' },
    { method: 'GET', url: '/books/2', path: ['client', 'gw', 'A'], status: 200, statusText: 'livre 2', kind: 'ok',
      resHeaders: ['X-Served-By: instance-A'], caption: 'L’URI dit quel livre : plus besoin de mémoire.' },
    { method: 'GET', url: '/books/3', path: ['client', 'gw', 'B'], status: 200, statusText: 'livre 3', kind: 'ok',
      resHeaders: ['X-Served-By: instance-B'], caption: 'B répond aussi bien que A.' },
    { method: 'GET', url: '/comptes/42', reqHeaders: [JETON], path: ['client', 'gw', 'A'], status: 200, statusText: 'OK', kind: 'ok',
      resHeaders: ['X-Served-By: instance-A'], caption: 'Le jeton voyage avec la requête.' },
    { method: 'GET', url: '/comptes/42', reqHeaders: [JETON], path: ['client', 'gw', 'B'], status: 200, statusText: 'OK', kind: 'ok',
      resHeaders: ['X-Served-By: instance-B'], caption: 'Aucune session à perdre : n’importe quelle instance.' },
  ],
}

export const demo3 = {
  nodes: [
    { id: 'client', label: 'Client', x: 240, y: 40, w: 150, style: 'client', badge: 'prix : 1200' },
    { id: 'gw', label: 'Passerelle', x: 240, y: 188, w: 150, style: 'gateway', badge: 'cache : vide' },
    { id: 'srv', label: 'Serveur', x: 240, y: 340, w: 150 },
  ],
  wires: [
    { from: 'client', to: 'gw' },
    { from: 'gw', to: 'srv' },
  ],
  steps: [
    { method: 'GET', url: '/books', path: ['client', 'gw', 'srv'], status: 200, statusText: 'MISS', kind: 'ok',
      resHeaders: ['X-Cache: MISS', 'Cache-Control: public, max-age=30', 'ETag: "livres-v1"'], set: { gw: 'cache : /books · 30 s' },
      caption: 'Le cache est vide : le serveur travaille.' },
    { method: 'GET', url: '/books', path: ['client', 'gw'], status: 200, statusText: 'HIT', kind: 'hit',
      resHeaders: ['X-Cache: HIT', 'Age: 4'], caption: 'La passerelle répond seule : le serveur se repose.' },
    { method: 'GET', url: '/books/3', reqHeaders: ['If-None-Match: "livre-3-v1"'], path: ['client', 'gw', 'srv'], status: 304, statusText: 'Not Modified', kind: 'hit',
      resHeaders: ['ETag: "livre-3-v1"', '(aucun corps)'], caption: 'Rien n’a changé : pas de corps à renvoyer.' },
    { method: 'POST', url: '/books', reqHeaders: [CLE], path: ['client', 'gw', 'srv'], status: 201, statusText: 'Created', kind: 'ok',
      resHeaders: ['Location: /books/5'], set: { gw: 'cache : invalidé' }, caption: 'Une écriture invalide le cache.' },
    { method: 'GET', url: '/code/format-prix.js', path: ['client', 'gw', 'srv'], status: 200, statusText: 'OK', kind: 'code',
      resHeaders: ['Content-Type: application/javascript'], set: { client: 'prix : 1 200,00 DA' },
      caption: 'Le client reçoit du code et sait faire plus.' },
  ],
}

const JSON_LIBRE = `{ "id": 2,
  "titre": "Le Petit Prince",
  "disponible": true,
  "_links": {
    "emprunter": {
      "href": "/books/2/emprunt",
      "method": "POST" } } }`

const JSON_PRIS = `{ "id": 2,
  "titre": "Le Petit Prince",
  "disponible": false,
  "_links": {
    "rendre": {
      "href": "/books/2/emprunt",
      "method": "DELETE" } } }`

export const demo4 = {
  card: true,
  height: 84,
  nodes: [
    { id: 'client', label: 'Client', x: 62, y: 42, w: 110, style: 'client' },
    { id: 'gw', label: 'Passerelle', x: 240, y: 42, w: 136, style: 'gateway' },
    { id: 'srv', label: 'Serveur', x: 418, y: 42, w: 110 },
  ],
  wires: [
    { from: 'client', to: 'gw' },
    { from: 'gw', to: 'srv' },
  ],
  steps: [
    { method: 'GET', url: '/books/2', reqHeaders: ['Accept: application/json'], path: ['client', 'gw', 'srv'], status: 200, statusText: 'OK', kind: 'ok',
      resHeaders: ['Content-Type: application/json'], body: JSON_LIBRE, mark: 'emprunter',
      caption: 'La réponse dit ce qu’on peut faire : emprunter.' },
    { method: 'GET', url: '/books/2', reqHeaders: ['Accept: application/xml'], path: ['client', 'gw', 'srv'], status: 200, statusText: 'OK', kind: 'ok',
      resHeaders: ['Content-Type: application/xml'], mark: 'emprunter',
      body: `<livre>
  <id>2</id>
  <titre>Le Petit Prince</titre>
  <disponible>true</disponible>
  <link rel="emprunter"
    href="/books/2/emprunt"/>
</livre>`,
      caption: 'Même ressource, autre représentation.' },
    { method: 'GET', url: '/books/2', reqHeaders: ['Accept: image/png'], path: ['client', 'gw', 'srv'], status: 406, statusText: 'Not Acceptable', kind: 'err',
      resHeaders: ['Content-Type: application/json'], caption: 'Format inconnu du serveur : il le dit clairement.' },
    { method: 'POST', url: '/books/2/emprunt', reqHeaders: [CLE], path: ['client', 'gw', 'srv'], status: 201, statusText: 'Created', kind: 'ok',
      resHeaders: ['Content-Type: application/json'], body: JSON_PRIS, mark: 'rendre',
      caption: 'L’état change, le lien change : rendre.' },
    { method: 'POST', url: '/books/2/emprunt', reqHeaders: [CLE], path: ['client', 'gw', 'srv'], status: 409, statusText: 'Conflict', kind: 'err',
      resHeaders: ['Content-Type: application/json'], mark: 'rendre',
      body: `{ "erreur":
    "Livre déjà emprunté",
  "_links": {
    "rendre": {
      "href": "/books/2/emprunt",
      "method": "DELETE" } } }`,
      caption: 'Déjà emprunté : l’erreur propose les liens valides.' },
    { method: 'DELETE', url: '/books/2/emprunt', reqHeaders: [CLE], path: ['client', 'gw', 'srv'], status: 200, statusText: 'OK', kind: 'ok',
      resHeaders: ['Content-Type: application/json'], body: JSON_LIBRE, mark: 'emprunter',
      caption: 'Livre rendu : retour à l’état initial.' },
  ],
}
