<template>
  <div class="rule">
    <slot name="icon" />
    <div><slot /></div>
  </div>
</template>

<style scoped>
.rule {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  text-align: left;
  justify-content: center;
  background: var(--color-bg);
  padding: var(--space-3);
  border-top: 1px solid var(--color-border);
  font-weight: 600;
}
:slotted(svg) {
  color: var(--color-accent);
}
</style>
