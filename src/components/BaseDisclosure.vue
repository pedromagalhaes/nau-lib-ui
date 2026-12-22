<script setup lang="ts">
defineProps<{ title: string; description?: string; open?: boolean }>()
</script>
<template>
  <details class="topic" :open="open">
    <summary class="topic-heading">
      <div v-if="$slots.icon" class="symbol"><slot name="icon" /></div>
      <div>
        <h2 class="band__title">{{ title }}</h2>
        <span v-if="description">{{ description }}</span>
      </div>
      <svg
        class="toggle"
        viewBox="0 0 32 32"
        aria-hidden="true"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
      >
        <path d="M10 16h12" />
        <path class="vertical" d="M16 10v12" />
      </svg>
    </summary>
    <slot />
  </details>
</template>
<style scoped>
.topic-heading {
  display: grid;
  grid-template-columns: auto 1fr auto;
  align-items: center;
  gap: var(--space-4);

  cursor: pointer;
  list-style: none;
}
.topic-heading:not(:has(.symbol)) {
  grid-template-columns: 1fr auto;
}
.symbol {
  display: grid;
  place-items: center;
  width: var(--space-12);
  height: var(--space-12);
  border-radius: var(--radius-md);
  color: var(--color-accent);
  background: var(--color-accent-wash);
}
.topic[open] > summary .symbol {
  color: var(--color-on-accent);
  background: var(--color-accent);
}
.topic summary::-webkit-details-marker {
  display: none;
}
.topic .toggle {
  display: block;
  border-radius: var(--radius-pill);
  color: var(--color-accent);
  background: var(--color-accent-wash);
  width: var(--space-8);
  height: var(--space-8);
}
.topic[open] > summary .toggle .vertical {
  display: none;
}
.topic[open] > summary {
  margin-bottom: var(--space-6);
}
.topic-heading h2 {
  margin: 0 0 var(--space-1);
  font: 600 var(--text-xl)/1.2 var(--font-display);
}
.topic summary:hover h2 {
  color: var(--color-accent);
}
.topic-heading span {
  font-size: var(--text-sm);
  color: var(--color-text-muted);
  line-height: 1.5;
}
@media (max-width: 540px) {
  .topic-heading {
    gap: var(--space-3);
  }
  .symbol {
    height: var(--space-8);
    width: var(--space-8);
  }
}
</style>
