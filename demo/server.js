// BiblioREST : démo des 6 contraintes de REST.
// Node.js >= 18, aucune dépendance.  Lancer : node demo/server.js
import http from 'node:http'

const HOTE = '127.0.0.1'
const PORT_PASSERELLE = 3000
const INSTANCES = [
  { nom: 'instance-A', port: 3001 },
  { nom: 'instance-B', port: 3002 },
]
const CLE_API = 'soa-groupe5'

// ───────────────────────── « BD » partagée ─────────────────────────
const LIVRES_INITIAUX = [
  { id: 1, titre: 'Les Misérables', auteur: 'Victor Hugo', prix: 1200, disponible: true },
  { id: 2, titre: 'Le Petit Prince', auteur: 'Saint-Exupéry', prix: 800, disponible: true },
  { id: 3, titre: "L'Étranger", auteur: 'Albert Camus', prix: 950, disponible: true },
  { id: 4, titre: 'Candide', auteur: 'Voltaire', prix: 600, disponible: true },
]
const COMPTES = { 42: { id: 42, solde: 15000, devise: 'DA' } }
const bd = {}
function reinitialiserBD() {
  bd.livres = new Map(LIVRES_INITIAUX.map((l) => [l.id, { ...l, version: 1 }]))
  bd.version = 1
  bd.prochainId = 5
}
reinitialiserBD()

// ───────────────────────── Représentations ─────────────────────────
function liens(livre) {
  const self = `/books/${livre.id}`
  const l = { self: { href: self, method: 'GET' } }
  if (livre.disponible) l.emprunter = { href: `${self}/emprunt`, method: 'POST' }
  else l.rendre = { href: `${self}/emprunt`, method: 'DELETE' }
  return l
}
function representation(livre) {
  const { version, ...donnees } = livre
  return { ...donnees, _links: liens(livre) }
}
const echapper = (v) =>
  String(v).replace(/[<>&"]/g, (c) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;' })[c])

function xmlLivre(l) {
  const champs = ['id', 'titre', 'auteur', 'prix', 'disponible']
    .map((c) => `<${c}>${echapper(l[c])}</${c}>`)
    .join('')
  const refs = Object.entries(l._links)
    .map(([rel, v]) => `<link rel="${rel}" href="${v.href}" method="${v.method}"/>`)
    .join('')
  return `<livre>${champs}${refs}</livre>`
}
const texteLivre = (l) => `${l.id}. ${l.titre} (${l.auteur}), ${l.prix} DA`

// Négociation de contenu : renvoie le type choisi, ou null (=> 406)
function negocier(accept) {
  const offerts = ['application/json', 'application/xml', 'text/plain']
  if (!accept) return offerts[0]
  const demandes = accept
    .split(',')
    .map((morceau) => {
      const [type, ...params] = morceau.trim().split(';')
      const q = params.map((p) => p.trim()).find((p) => p.startsWith('q='))
      return { type: type.trim().toLowerCase(), q: q ? Number(q.slice(2)) : 1 }
    })
    .filter((d) => d.q > 0)
    .sort((a, b) => b.q - a.q)
  for (const { type } of demandes) {
    if (type === '*/*') return offerts[0]
    const trouve = offerts.find((o) => o === type || type === `${o.split('/')[0]}/*`)
    if (trouve) return trouve
  }
  return null
}

// ───────────────────────── Aides HTTP ─────────────────────────
function envoyer(res, statut, corps, entetes = {}) {
  if (corps === null || corps === undefined) {
    res.writeHead(statut, entetes)
    return res.end()
  }
  const texte = typeof corps === 'string' ? corps : JSON.stringify(corps, null, 2)
  res.writeHead(statut, {
    'Content-Type': 'application/json; charset=utf-8',
    ...entetes,
    'Content-Length': Buffer.byteLength(texte),
  })
  res.end(texte)
}

// Réponse négociée + ETag + If-None-Match
function representer(req, res, { json, xml, texte }, { etag, cache, statut = 200, entetes = {} }) {
  const type = negocier(req.headers.accept)
  if (!type) {
    return envoyer(res, 406, {
      erreur: 'Format non disponible',
      formats: ['application/json', 'application/xml', 'text/plain'],
    })
  }
  const suffixe = { 'application/json': '', 'application/xml': '-xml', 'text/plain': '-txt' }[type]
  const tag = `"${etag}${suffixe}"`
  const communs = { ETag: tag, 'Cache-Control': cache, Vary: 'Accept', ...entetes }
  if (req.method === 'GET' && req.headers['if-none-match'] === tag) {
    return envoyer(res, 304, null, communs)
  }
  const corps = type === 'application/json' ? json : type === 'application/xml' ? xml() : texte()
  envoyer(res, statut, corps, { ...communs, 'Content-Type': `${type}; charset=utf-8` })
}

function lireJSON(req) {
  return new Promise((resolve, reject) => {
    let brut = ''
    req.on('data', (d) => {
      brut += d
      if (brut.length > 1e5) req.destroy()
    })
    req.on('end', () => {
      try {
        resolve(brut ? JSON.parse(brut) : {})
      } catch (e) {
        reject(e)
      }
    })
    req.on('error', reject)
  })
}

const cookies = (req) =>
  Object.fromEntries(
    (req.headers.cookie || '')
      .split(';')
      .filter(Boolean)
      .map((c) => c.trim().split('=')),
  )

const CODE_FORMAT_PRIX = `// Code à la demande : envoyé par le serveur, exécuté par le client.
window.formatPrix = (n) =>
  n.toLocaleString('fr-FR', { minimumFractionDigits: 2 }) + ' DA'
`

const PAGE_DEMO = `<!doctype html>
<html lang="fr"><meta charset="utf-8"><title>Code à la demande</title>
<body style="font:24px system-ui;padding:40px">
<h1>Code à la demande</h1>
<p>Prix reçu : <b id="prix">1200</b></p>
<button id="charger">Télécharger format-prix.js</button>
<script>
  document.getElementById('charger').onclick = () => {
    const s = document.createElement('script')
    s.src = '/code/format-prix.js'
    s.onload = () => { document.getElementById('prix').textContent = window.formatPrix(1200) }
    document.body.appendChild(s)
  }
</script>
</body></html>`

// ───────────────────────── Instances A et B ─────────────────────────
function creerInstance({ nom }) {
  // Sessions LOCALES à l'instance : c'est l'anti-exemple « avec état »
  const sessions = new Map()
  let compteur = 0
  const nouvelleSession = (donnees) => {
    const sid = compteur === 0 && nom === 'instance-A' ? '9de5' : `${nom.slice(-1).toLowerCase()}${100 + compteur}`
    compteur++
    sessions.set(sid, donnees)
    return sid
  }

  async function router(req, res) {
    const chemin = new URL(req.url, 'http://x').pathname
    const m = req.method
    let r

    if (m === 'POST' && chemin === '/_reset') {
      sessions.clear()
      compteur = 0
      return envoyer(res, 204, null)
    }

    if (m === 'GET' && chemin === '/') {
      return envoyer(res, 200, {
        service: 'BiblioREST',
        _links: {
          livres: { href: '/books', method: 'GET' },
          demo: { href: '/demo', method: 'GET' },
        },
      })
    }

    // ── Anti-exemple : le serveur se souvient du client ──
    if (m === 'GET' && chemin === '/books/nextBook') {
      const sid = cookies(req).sid
      const connue = sid && sessions.has(sid)
      const id = connue ? sessions.get(sid).curseur + 1 : 1
      const livre = bd.livres.get(id) || bd.livres.get(1)
      const corps = representation(livre)
      const entetes = { 'Cache-Control': 'no-store' }
      if (connue) sessions.get(sid).curseur = id
      else if (sid) {
        corps.avertissement = `Session ${sid} inconnue sur ${nom} : retour au livre 1`
      } else {
        entetes['Set-Cookie'] = `sid=${nouvelleSession({ curseur: 1 })}; Path=/; HttpOnly`
      }
      return envoyer(res, 200, corps, entetes)
    }

    if (m === 'POST' && chemin === '/stateful/login') {
      const sid = nouvelleSession({ compte: 42 })
      return envoyer(res, 200, { message: `Session ouverte sur ${nom}` }, {
        'Set-Cookie': `sid=${sid}; Path=/; HttpOnly`,
        'Cache-Control': 'no-store',
      })
    }
    if (m === 'GET' && chemin === '/stateful/solde') {
      const session = sessions.get(cookies(req).sid)
      if (!session?.compte) {
        return envoyer(res, 401, { erreur: `Session inconnue sur ${nom} : reconnectez-vous` })
      }
      return envoyer(res, 200, COMPTES[session.compte], { 'Cache-Control': 'no-store' })
    }

    // ── Sans état : le jeton voyage dans chaque requête ──
    if (m === 'GET' && (r = chemin.match(/^\/comptes\/(\d+)$/))) {
      const jeton = (req.headers.authorization || '').match(/^Bearer jeton-compte-(\d+)$/)
      if (!jeton) {
        return envoyer(res, 401, { erreur: 'Jeton manquant ou invalide' }, { 'WWW-Authenticate': 'Bearer' })
      }
      if (jeton[1] !== r[1]) return envoyer(res, 403, { erreur: "Ce jeton n'ouvre pas ce compte" })
      const compte = COMPTES[r[1]]
      if (!compte) return envoyer(res, 404, { erreur: 'Compte inconnu' })
      return envoyer(res, 200, compte, { 'Cache-Control': 'no-store' })
    }

    // ── Livres ──
    if (chemin === '/books' && m === 'GET') {
      const liste = [...bd.livres.values()].map(representation)
      return representer(req, res, {
        json: liste,
        xml: () => `<livres>${liste.map(xmlLivre).join('')}</livres>`,
        texte: () => liste.map(texteLivre).join('\n'),
      }, { etag: `livres-v${bd.version}`, cache: 'public, max-age=30' })
    }

    if (chemin === '/books' && m === 'POST') {
      const { titre = 'Nouveau livre', auteur = 'Anonyme', prix = 500 } = await lireJSON(req)
      const livre = { id: bd.prochainId++, titre, auteur, prix, disponible: true, version: 1 }
      bd.livres.set(livre.id, livre)
      bd.version++
      return envoyer(res, 201, representation(livre), { Location: `/books/${livre.id}` })
    }

    if ((r = chemin.match(/^\/books\/(\d+)(\/emprunt)?$/))) {
      const livre = bd.livres.get(Number(r[1]))
      if (!livre) return envoyer(res, 404, { erreur: 'Livre introuvable' })

      if (r[2]) {
        if (m !== 'POST' && m !== 'DELETE') {
          return envoyer(res, 405, { erreur: 'Méthode non autorisée' }, { Allow: 'POST, DELETE' })
        }
        const emprunter = m === 'POST'
        if (livre.disponible !== emprunter) {
          return envoyer(res, 409, {
            erreur: emprunter ? 'Livre déjà emprunté' : 'Livre déjà disponible',
            _links: liens(livre),
          })
        }
        livre.disponible = !emprunter
        livre.version++
        bd.version++
        return envoyer(res, emprunter ? 201 : 200, representation(livre))
      }

      if (m === 'GET') {
        const rep = representation(livre)
        // no-cache : réutilisable seulement après revalidation (ETag)
        return representer(req, res, {
          json: rep,
          xml: () => xmlLivre(rep),
          texte: () => texteLivre(rep),
        }, { etag: `livre-${livre.id}-v${livre.version}`, cache: 'no-cache' })
      }
      if (m === 'PUT') {
        const maj = await lireJSON(req)
        for (const champ of ['titre', 'auteur', 'prix']) if (champ in maj) livre[champ] = maj[champ]
        livre.version++
        bd.version++
        return envoyer(res, 200, representation(livre))
      }
      if (m === 'DELETE') {
        bd.livres.delete(livre.id)
        bd.version++
        return envoyer(res, 204, null)
      }
      return envoyer(res, 405, { erreur: 'Méthode non autorisée' }, { Allow: 'GET, PUT, DELETE' })
    }

    // ── Code à la demande ──
    if (m === 'GET' && chemin === '/code/format-prix.js') {
      return envoyer(res, 200, CODE_FORMAT_PRIX, {
        'Content-Type': 'application/javascript; charset=utf-8',
        'Cache-Control': 'no-cache',
      })
    }
    if (m === 'GET' && chemin === '/demo') {
      return envoyer(res, 200, PAGE_DEMO, { 'Content-Type': 'text/html; charset=utf-8' })
    }

    envoyer(res, 404, { erreur: 'Route inconnue' })
  }

  return http.createServer((req, res) => {
    res.setHeader('X-Served-By', nom)
    router(req, res).catch((e) => {
      const statut = e instanceof SyntaxError ? 400 : 500
      envoyer(res, statut, { erreur: statut === 400 ? 'JSON invalide' : 'Erreur interne' })
    })
  })
}

// ───────────────────────── Passerelle :3000 ─────────────────────────
// Couche intermédiaire : répartition, cache partagé, sécurité.
const cache = new Map()
let tour = 0

// Node met les noms d'en-têtes en minuscules : on garde la casse d'origine
function entetesBruts({ rawHeaders }) {
  const e = {}
  for (let i = 0; i < rawHeaders.length; i += 2) e[rawHeaders[i]] = rawHeaders[i + 1]
  return e
}

function transmettre(req, instance, surReponse, surErreur) {
  const amont = http.request(
    {
      host: HOTE,
      port: instance.port,
      method: req.method,
      path: req.url,
      headers: { ...req.headers, via: '1.1 passerelle-soa' },
    },
    surReponse,
  )
  amont.on('error', surErreur)
  req.pipe(amont)
}

function reinitialiser() {
  reinitialiserBD()
  cache.clear()
  tour = 0
  return Promise.all(
    INSTANCES.map(
      (i) =>
        new Promise((resolve) => {
          http
            .request({ host: HOTE, port: i.port, method: 'POST', path: '/_reset' }, (r) => r.resume().on('end', resolve))
            .on('error', resolve)
            .end()
        }),
    ),
  )
}

const passerelle = http.createServer((req, res) => {
  const ajouts = { Via: '1.1 passerelle-soa' }

  // Remise à zéro entre deux démos (hors API)
  if (req.method === 'POST' && req.url === '/_reset') {
    return reinitialiser().then(() => envoyer(res, 204, null))
  }

  const lecture = req.method === 'GET' || req.method === 'HEAD'
  if (!lecture && req.headers['x-api-key'] !== CLE_API) {
    return envoyer(res, 403, { erreur: 'Clé API requise pour écrire' }, { ...ajouts, 'X-Served-By': 'passerelle' })
  }

  const cle = `${req.url}|${req.headers.accept || '*/*'}`
  const entree = req.method === 'GET' ? cache.get(cle) : undefined
  if (entree && Date.now() < entree.expire) {
    const entetes = {
      ...entree.entetes,
      ...ajouts,
      'X-Cache': 'HIT',
      Age: String(Math.floor((Date.now() - entree.depuis) / 1000)),
    }
    if (req.headers['if-none-match'] === entree.etag) {
      delete entetes['Content-Length']
      res.writeHead(304, entetes)
      return res.end()
    }
    res.writeHead(200, entetes)
    return res.end(entree.corps)
  }

  const instance = INSTANCES[tour++ % INSTANCES.length]
  transmettre(
    req,
    instance,
    (amont) => {
      const morceaux = []
      amont.on('data', (d) => morceaux.push(d))
      amont.on('end', () => {
        const corps = Buffer.concat(morceaux)
        const maxAge = /public.*max-age=(\d+)/.exec(amont.headers['cache-control'] || '')
        if (!lecture && amont.statusCode < 300) cache.clear() // invalidation
        const originaux = entetesBruts(amont)
        const entetes = { ...originaux, ...ajouts }
        if (req.method === 'GET' && maxAge) {
          entetes['X-Cache'] = 'MISS'
          if (amont.statusCode === 200) {
            cache.set(cle, {
              entetes: originaux,
              etag: amont.headers.etag,
              corps,
              depuis: Date.now(),
              expire: Date.now() + Number(maxAge[1]) * 1000,
            })
          }
        }
        res.writeHead(amont.statusCode, entetes)
        res.end(corps)
      })
    },
    () => envoyer(res, 502, { erreur: `${instance.nom} injoignable` }, ajouts),
  )
})

// ───────────────────────── Démarrage ─────────────────────────
function ecouter(serveur, port, libelle) {
  serveur.on('error', (e) => {
    console.error(`Impossible d'ouvrir le port ${port} : ${e.code}`)
    process.exit(1)
  })
  serveur.listen(port, HOTE, () => console.log(`${libelle.padEnd(12)} http://${HOTE}:${port}`))
}
INSTANCES.forEach((i) => ecouter(creerInstance(i), i.port, i.nom))
ecouter(passerelle, PORT_PASSERELLE, 'passerelle')
