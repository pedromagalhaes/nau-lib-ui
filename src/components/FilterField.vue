<script setup lang="ts">
defineProps<{ label: string }>()
</script>
<template>
  <label class="field"
    ><span>{{ label }}</span
    ><slot
  /></label>
</template>
<style scoped>
.field {
  display: flex;
  flex-direction: column;
  gap: var(--space-1);
  font-size: var(--text-sm);
  color: var(--color-text-muted);
}

.field :slotted(input),
.field :slotted(select) {
  min-width: 0;
  min-height: var(--space-12);
  padding: var(--space-2) var(--space-3);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  background: var(--color-surface);
  color: var(--color-text);
  font: inherit;
}

.field :slotted(select:focus-visible) {
  outline: 2px solid var(--color-accent-strong);
  outline-offset: 2px;
}
.field :slotted(input:hover),
.field :slotted(select:hover) {
  border-color: var(--color-accent);
  color: var(--color-accent-strong);
}
</style>
