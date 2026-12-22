<script setup lang="ts" generic="T extends string">
defineProps<{ label: string; options: ReadonlyArray<{ value: T; label: string }> }>()
const value = defineModel<T>({ required: true })
</script>
<template>
  <div role="group" :aria-label="label" class="segments">
    <button
      v-for="option in options"
      :key="option.value"
      type="button"
      :aria-pressed="value === option.value"
      @click="value = option.value"
    >
      {{ option.label }}
    </button>
  </div>
</template>
<style scoped>
.segments {
  display: inline-flex;
  gap: var(--space-1);
  padding: var(--space-1);

  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background: var(--color-surface);
}
.segments button {
  font: 600 var(--text-sm) var(--font-sans);
  background: transparent;
  color: var(--color-text-muted);
  border: 0;
  border-radius: var(--radius-sm);
  padding: var(--space-2) var(--space-4);
  cursor: pointer;
}
.segments button:hover {
  color: var(--color-text);
}
.segments button[aria-pressed='true'] {
  background: var(--color-accent);
  color: var(--color-on-accent);
}
@media (max-width: 760px) {
  .segments button {
    padding-inline: var(--space-2);
  }
}
</style>
