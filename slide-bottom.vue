<!-- Numéro de slide, en bas à droite de chaque slide -->
<template>
  <div class="numero-slide">{{ $page }} / {{ $nav.total }}</div>
</template>

<style scoped>
.numero-slide {
  position: absolute;
  right: 14px;
  bottom: 8px;
  padding: 1px 9px;
  border-radius: 6px;
  background: #fff;
  color: var(--encre);
  border: 1px solid var(--gris-clair);
  font-family: var(--slidev-code-font-family);
  font-size: 16px;
  font-weight: 700;
}
</style>
