<script setup>
// Trois couloirs : MISS, HIT, 304. `step` = nombre de couloirs tracés.
defineProps({ step: { type: Number, default: 0 } })

const colonnes = [
  { x: 270, nom: 'Client' },
  { x: 560, nom: 'Cache' },
  { x: 850, nom: 'Serveur' },
]
const couloirs = [
  { y: 80, titre: '1er appel', tag: 'MISS', classe: 'miss', fin: 850, texte: '200 + ETag' },
  { y: 160, titre: '2e appel', tag: 'HIT', classe: 'hit', fin: 560, texte: '200 + Age' },
  { y: 240, titre: 'Après 30 s', tag: '304', classe: 'revalide', fin: 850, texte: 'If-None-Match → 304' },
]
</script>

<template>
  <svg viewBox="0 0 900 275" width="100%" class="couloirs">
    <g v-for="c in colonnes" :key="c.nom">
      <text :x="c.x" y="26" class="entete">{{ c.nom }}</text>
      <line :x1="c.x" y1="40" :x2="c.x" y2="270" class="pilier" />
    </g>
    <g v-for="(c, i) in couloirs" :key="c.tag" class="couloir" :class="[c.classe, { on: step > i }]">
      <text x="0" :y="c.y + 8" class="titre">{{ c.titre }}</text>
      <rect x="148" :y="c.y - 18" width="78" height="36" rx="7" class="tag" />
      <text x="187" :y="c.y + 8" class="tag-texte">{{ c.tag }}</text>
      <line x1="270" :y1="c.y" :x2="c.fin" :y2="c.y" class="trait" :style="{ strokeDasharray: c.fin - 270, strokeDashoffset: step > i ? 0 : c.fin - 270 }" />
      <rect v-if="c.classe === 'hit'" :x="c.fin - 6" :y="c.y - 22" width="12" height="44" rx="3" class="butee" />
      <circle v-else :cx="c.fin" :cy="c.y" r="10" class="bout" />
      <text x="415" :y="c.y - 12" class="texte">{{ c.texte }}</text>
    </g>
  </svg>
</template>

<style scoped>
.entete { text-anchor: middle; font-size: 24px; font-weight: 800; fill: var(--encre); }
.pilier { stroke: var(--gris-clair); stroke-width: 4; }
.couloir { opacity: 0; transition: opacity 0.2s; }
.couloir.on { opacity: 1; }
.titre { font-size: 23px; font-weight: 600; fill: var(--encre); }
.tag-texte { text-anchor: middle; font-size: 22px; font-weight: 800; fill: #fff; font-family: var(--slidev-code-font-family); }
.texte { text-anchor: middle; font-size: 20px; fill: var(--encre); font-family: var(--slidev-code-font-family); }
.trait { stroke-width: 7; transition: stroke-dashoffset 0.8s ease; }
.miss .tag, .miss .bout { fill: var(--encre); }
.miss .trait { stroke: var(--encre); }
.hit .tag, .hit .butee { fill: var(--hit); }
.hit .trait { stroke: var(--hit); }
.revalide .tag, .revalide .bout { fill: var(--ok); }
.revalide .trait { stroke: var(--ok); }
@media (prefers-reduced-motion: reduce) { * { transition: none !important; } }
</style>
