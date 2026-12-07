<!-- En-tête de partie : affiché sur les slides qui ont « partie: N » -->
<script setup>
import { useSlideContext } from '@slidev/client'

const { $frontmatter } = useSlideContext()

const titres = {
  1: 'Client-Serveur & Système en couches',
  2: 'Sans état (stateless)',
  3: 'Mise en cache & Code à la demande',
  4: 'Interface uniforme & HATEOAS',
}
</script>

<template>
  <div v-if="titres[$frontmatter.partie]" class="entete-partie">
    <b>Partie {{ $frontmatter.partie }}</b> · {{ titres[$frontmatter.partie] }}
  </div>
</template>

<style scoped>
.entete-partie {
  position: absolute;
  top: 5px;
  left: 40px;
  z-index: 10;
  font-size: 15px;
  line-height: 1.3;
  color: var(--gris);
}
.entete-partie b {
  color: var(--accent);
  font-weight: 800;
}
</style>
