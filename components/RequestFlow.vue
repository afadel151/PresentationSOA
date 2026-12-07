<script setup>
// Moteur des démos animées : une étape par clic du présentateur.
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import { useNav, useSlideContext } from '@slidev/client'

const props = defineProps({
  nodes: { type: Array, required: true }, // { id, label, x, y, w, style, badge }
  wires: { type: Array, default: () => [] }, // { from, to, dashed }
  steps: { type: Array, required: true },
  width: { type: Number, default: 480 },
  height: { type: Number, default: 390 },
  card: { type: Boolean, default: false }, // affiche la représentation reçue
})

const { $clicks, $renderContext } = useSlideContext()
const { isPrintMode } = useNav()

const k = computed(() => Math.max(0, Math.min($clicks.value, props.steps.length)))
const step = computed(() => (k.value ? props.steps[k.value - 1] : null))

const typed = ref(Infinity)
const answered = ref(true)
const packet = ref(null)
let run = 0

const node = (id) => props.nodes.find((n) => n.id === id)

function tween(ms, id, fn) {
  return new Promise((resolve) => {
    const start = performance.now()
    const frame = (now) => {
      if (id !== run) return resolve()
      const p = Math.min(1, (now - start) / ms)
      fn(p)
      p < 1 ? requestAnimationFrame(frame) : resolve()
    }
    requestAnimationFrame(frame)
  })
}

// Position à la fraction p le long d'une suite de nœuds
function along(ids, p) {
  const pts = ids.map(node)
  const lengths = pts.slice(1).map((b, i) => Math.hypot(b.x - pts[i].x, b.y - pts[i].y))
  let d = p * lengths.reduce((a, b) => a + b, 0)
  let i = 0
  while (i < lengths.length - 1 && d > lengths[i]) d -= lengths[i++]
  const t = lengths[i] ? d / lengths[i] : 0
  return { x: pts[i].x + (pts[i + 1].x - pts[i].x) * t, y: pts[i].y + (pts[i + 1].y - pts[i].y) * t }
}

function settle() {
  run++
  typed.value = Infinity
  answered.value = true
  packet.value = null
}

async function play(s) {
  const id = ++run
  answered.value = false
  packet.value = null
  typed.value = 0
  await tween(400, id, (p) => (typed.value = Math.ceil(p * s.url.length)))
  await tween(800, id, (p) => (packet.value = { ...along(s.path, p), label: s.method, kind: 'req' }))
  const retour = [...s.path].reverse()
  await tween(800, id, (p) => (packet.value = { ...along(retour, p), label: String(s.status), kind: s.kind }))
  if (id === run) settle()
}

// On anime seulement quand on avance d'un clic ; en arrière, état direct.
watch(k, (now, before) => {
  const calme =
    isPrintMode.value ||
    $renderContext.value === 'previewNext' ||
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (now === before + 1 && !calme) play(props.steps[now - 1])
  else settle()
})
onBeforeUnmount(() => run++)

const done = computed(() => (answered.value ? k.value : k.value - 1))
const passed = computed(() => props.steps.slice(0, Math.max(0, done.value)))
const badges = computed(() => {
  const out = Object.fromEntries(props.nodes.filter((n) => n.badge).map((n) => [n.id, n.badge]))
  for (const s of passed.value) Object.assign(out, s.set || {})
  return out
})
const representation = computed(() => [...passed.value].reverse().find((s) => s.body) || null)
const activeNodes = computed(() => new Set(step.value?.path || []))
const badgeWidth = (text) => text.length * 9.7 + 18
</script>

<template>
  <div class="flux">
    <div class="corps">
      <div class="schema">
        <svg :viewBox="`0 0 ${width} ${height}`" :width="width" :height="height">
          <line
            v-for="w in wires" :key="w.from + w.to"
            :x1="node(w.from).x" :y1="node(w.from).y" :x2="node(w.to).x" :y2="node(w.to).y"
            class="fil" :class="{ pointille: w.dashed }"
          />
          <g v-for="n in nodes" :key="n.id">
            <rect
              :x="n.x - (n.w || 120) / 2" :y="n.y - 27" :width="n.w || 120" height="54" rx="9"
              class="noeud" :class="[n.style, { actif: activeNodes.has(n.id) }]"
            />
            <text :x="n.x" :y="n.y + 7" class="libelle" :class="n.style">{{ n.label }}</text>
            <g v-if="badges[n.id]">
              <rect :x="n.x - badgeWidth(badges[n.id]) / 2" :y="n.y + 32" :width="badgeWidth(badges[n.id])" height="28" rx="14" class="badge" />
              <text :x="n.x" :y="n.y + 52" class="badge-texte">{{ badges[n.id] }}</text>
            </g>
          </g>
          <g v-if="packet" :transform="`translate(${packet.x}, ${packet.y})`">
            <rect x="-42" y="-17" width="84" height="34" rx="17" class="paquet" :class="packet.kind" />
            <text y="6" class="paquet-texte">{{ packet.label }}</text>
          </g>
        </svg>
        <div v-if="card" class="carte">
          <template v-if="representation">
            <div
              v-for="(line, i) in representation.body.split('\n')" :key="i"
              class="ligne" :class="{ lien: representation.mark && line.includes(representation.mark) }"
            >{{ line }}</div>
          </template>
          <div v-else class="vide">Représentation reçue</div>
        </div>
      </div>
      <PostmanPanel
        class="panneau-droit"
        :step="step" :typed="typed" :answered="answered" :total="steps.length"
        :history="passed.map((s) => ({ status: s.status, kind: s.kind }))"
      />
    </div>
    <div class="legende">
      <span class="compteur">{{ k }}/{{ steps.length }}</span>
      <span v-if="step" :class="{ cache: !answered }">{{ step.caption }}</span>
      <span v-else class="indice">Un clic = une requête</span>
    </div>
  </div>
</template>

<style scoped>
.flux { display: flex; flex-direction: column; gap: 10px; }
.corps { display: flex; gap: 14px; height: 384px; }
.schema { width: 480px; flex: none; display: flex; flex-direction: column; justify-content: center; }
.schema svg { max-height: 100%; flex: none; overflow: visible; }
.panneau-droit { flex: 1; min-width: 0; }
.fil { stroke: var(--gris-clair); stroke-width: 4; }
.pointille { stroke-dasharray: 8 7; }
.noeud { fill: #fff; stroke: var(--encre); stroke-width: 2.5; }
.noeud.client { fill: var(--encre); }
.noeud.db { fill: #f1f1ef; stroke: var(--gris); }
.noeud.gateway { stroke-width: 4; }
.noeud.actif { stroke: var(--accent); stroke-width: 4; }
.libelle { text-anchor: middle; font-size: 20px; font-weight: 800; fill: var(--encre); }
.libelle.client { fill: #fff; }
.badge { fill: #fff4d6; stroke: #b98900; stroke-width: 1.5; }
.badge-texte { text-anchor: middle; font-size: 16px; font-family: var(--slidev-code-font-family); fill: var(--encre); }
.paquet { fill: var(--encre); }
.paquet.ok { fill: var(--ok); }
.paquet.err { fill: var(--accent); }
.paquet.hit { fill: var(--hit); }
.paquet.code { fill: var(--code); }
.paquet-texte { text-anchor: middle; font-size: 17px; font-weight: 700; fill: #fff; font-family: var(--slidev-code-font-family); }
.carte {
  flex: 1; margin-top: 8px; padding: 10px 12px; border: 2px solid var(--gris-clair); border-radius: 10px;
  background: #fafaf8; font-family: var(--slidev-code-font-family); font-size: 20px; line-height: 1.35; overflow: hidden;
}
.ligne { white-space: pre; }
.lien { background: #ffe3e7; color: var(--accent); font-weight: 700; }
.vide { color: var(--gris); }
.legende { display: flex; align-items: center; gap: 14px; font-size: 22px; font-weight: 600; min-height: 36px; }
.compteur { background: var(--accent); color: #fff; border-radius: 6px; padding: 0 10px; font-family: var(--slidev-code-font-family); }
.indice { color: var(--gris); }
.cache { opacity: 0; }
</style>
