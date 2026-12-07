<script setup>
// La « ligne de métro » des 6 contraintes, dans l'ordre de Fielding.
const props = defineProps({
  lit: { type: Number, default: 0 }, // nombre de stations allumées (grand format)
  active: { type: Array, default: () => [] }, // stations démontrées (mini)
  mini: { type: Boolean, default: false },
})

const stations = ['Client-Serveur', 'Sans état', 'Cache', 'Interface uniforme', 'En couches', 'Code à la demande']
const x = (i) => 90 + i * 144
const allumee = (i) => (props.mini ? props.active.includes(i + 1) : i < props.lit)
</script>

<template>
  <div v-if="mini" class="metro-mini">
    <svg viewBox="0 0 160 20" width="160" height="20" aria-hidden="true">
      <line x1="8" y1="10" x2="122" y2="10" class="rail" />
      <line x1="122" y1="10" x2="150" y2="10" class="rail pointille" />
      <circle v-for="(s, i) in stations" :key="s" :cx="10 + i * 28" cy="10" r="7" class="station" :class="{ on: allumee(i), option: i === 5 }" />
    </svg>
    <span class="noms">{{ active.map((i) => stations[i - 1]).join(' · ') }}</span>
  </div>

  <svg v-else viewBox="-10 0 940 200" width="100%" class="metro" role="img" aria-label="Les six contraintes de REST">
    <line :x1="x(0)" y1="100" :x2="x(4)" y2="100" class="rail" />
    <line :x1="x(4)" y1="100" :x2="x(5)" y2="100" class="rail pointille" />
    <line :x1="x(0)" y1="100" :x2="x(Math.max(0, Math.min(lit, 5) - 1))" y2="100" class="trace" :class="{ vide: lit < 2 }" />
    <g v-for="(s, i) in stations" :key="s" :style="{ transitionDelay: lit === 6 ? `${i * 90}ms` : '0ms' }" class="arret" :class="{ on: allumee(i) }">
      <circle :cx="x(i)" cy="100" r="17" class="station" :class="{ on: allumee(i), option: i === 5 }" />
      <text :x="x(i)" y="106" class="numero">{{ i + 1 }}</text>
      <text :x="x(i)" :y="i % 2 ? 152 : 58" class="nom">{{ s }}</text>
      <text v-if="i === 5" :x="x(i)" y="178" class="optionnelle">optionnelle</text>
    </g>
  </svg>
</template>

<style scoped>
.rail { stroke: var(--gris-clair); stroke-width: 6; }
.metro-mini .rail { stroke-width: 3; }
.pointille { stroke-dasharray: 6 6; }
.trace { stroke: var(--accent); stroke-width: 8; stroke-linecap: round; transition: all 0.4s ease; }
.trace.vide { opacity: 0; }
.station { fill: #fff; stroke: var(--gris); stroke-width: 4; transition: fill 0.3s, stroke 0.3s; }
.metro-mini .station { stroke-width: 2.5; }
.station.option { stroke-dasharray: 5 3; }
.station.on { fill: var(--accent); stroke: var(--accent); }
.numero { text-anchor: middle; font-size: 17px; font-weight: 800; fill: var(--gris); }
.arret.on .numero { fill: #fff; }
.nom { text-anchor: middle; font-size: 21px; font-weight: 600; fill: var(--gris); transition: fill 0.3s; }
.arret { transition: opacity 0.3s; }
.arret.on .nom { fill: var(--encre); font-weight: 800; }
.optionnelle { text-anchor: middle; font-size: 18px; fill: var(--gris); font-style: italic; }
.metro-mini { display: flex; align-items: center; gap: 10px; }
.noms { font-size: 18px; font-weight: 800; color: var(--accent); }
@media (prefers-reduced-motion: reduce) { * { transition: none !important; } }
</style>
