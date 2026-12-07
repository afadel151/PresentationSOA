<script setup>
import { computed } from 'vue'

const props = defineProps({
  step: { type: Object, default: null },
  typed: { type: Number, default: Infinity }, // nombre de caractères déjà « tapés »
  answered: { type: Boolean, default: false },
  history: { type: Array, default: () => [] },
  total: { type: Number, default: 0 },
})

const url = computed(() => (props.step ? props.step.url.slice(0, props.typed) : ''))
</script>

<template>
  <div class="panneau">
    <div class="barre">Postman</div>
    <div v-if="!step" class="attente">{{ total }} requêtes à envoyer</div>
    <template v-else>
      <div class="requete">
        <span class="methode">{{ step.method }}</span>
        <span class="url">{{ url }}</span>
      </div>
      <div class="entetes">
        <div v-for="h in step.reqHeaders || []" :key="h">{{ h }}</div>
      </div>
      <div class="reponse" :class="{ visible: answered }">
        <div class="statut" :class="step.kind">{{ step.status }} {{ step.statusText }}</div>
        <div class="entetes">
          <div v-for="h in step.resHeaders || []" :key="h">{{ h }}</div>
        </div>
      </div>
    </template>
    <div class="historique">
      <span v-for="(h, i) in history" :key="i" class="puce" :class="h.kind">{{ h.status }}</span>
    </div>
  </div>
</template>

<style scoped>
.panneau {
  display: flex; flex-direction: column; height: 100%; overflow: hidden;
  border: 2px solid var(--encre); border-radius: 10px; background: #fff;
  font-family: var(--slidev-code-font-family); font-size: 20px; line-height: 1.3;
}
.barre { background: var(--encre); color: #fff; padding: 4px 14px; font-size: 16px; font-weight: 700; }
.attente { padding: 14px; color: var(--gris); }
.requete { padding: 10px 14px 4px; font-weight: 700; word-break: break-all; }
.methode { color: var(--accent); margin-right: 8px; }
.entetes { padding: 0 14px; font-size: 20px; color: #3d3d3d; overflow-wrap: anywhere; }
.entetes > div { padding-left: 1.2em; text-indent: -1.2em; }
.reponse { margin-top: 8px; border-top: 2px dashed var(--gris-clair); padding-top: 8px; opacity: 0; }
.reponse.visible { opacity: 1; transition: opacity 0.25s; }
.statut { display: inline-block; margin: 0 14px 6px; padding: 2px 10px; border-radius: 6px; color: #fff; font-weight: 700; }
.historique { margin-top: auto; display: flex; gap: 6px; padding: 8px 14px; min-height: 44px; border-top: 1px solid var(--gris-clair); }
.puce { font-size: 17px; font-weight: 700; color: #fff; border-radius: 5px; padding: 1px 7px; }
.ok { background: var(--ok); }
.err { background: var(--accent); }
.hit { background: var(--hit); }
.code { background: var(--code); }
</style>
