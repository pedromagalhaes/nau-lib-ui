<script setup lang="ts">
withDefaults(
  defineProps<{
    href?: string
    compact?: boolean
    variant?: 'primary' | 'ghost'
    type?: 'button' | 'submit'
    disabled?: boolean
  }>(),
  { variant: 'primary', type: 'button', href: undefined, disabled: false },
)
</script>

<template>
  <a v-if="href" :href="href" class="btn" :class="[`btn--${variant}`, { 'btn--compact': compact }]">
    <slot />
  </a>
  <button
    v-else
    :type="type"
    class="btn"
    :class="[`btn--${variant}`, { 'btn--compact': compact }]"
    :disabled="disabled"
  >
    <slot />
  </button>
</template>

<style scoped>
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-2);
  padding: var(--space-3) var(--space-6);
  border-radius: var(--radius-pill);
  font: 600 var(--text-base) var(--font-sans);
  text-decoration: none;
  border: 1px solid transparent;
  cursor: pointer;
  transition:
    background var(--transition),
    box-shadow var(--transition),
    border-color var(--transition);
}

.btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.btn--primary {
  background: var(--color-accent);
  color: var(--color-on-accent);
}

.btn--primary:hover:not(:disabled) {
  background: var(--color-accent-strong);
  box-shadow: var(--shadow-glow);
}

.btn--ghost {
  background: transparent;
  color: var(--color-text);
  border-color: var(--color-border);
}

.btn--ghost:hover {
  border-color: var(--color-accent-strong);
}

.btn:focus-visible {
  outline: 2px solid var(--color-accent-strong);
  outline-offset: 3px;
}

.btn--compact {
  padding: var(--space-2) var(--space-4);
  border-radius: var(--radius-sm);
  font: inherit;
  font-size: var(--text-sm);
  font-weight: 600;
}
.btn--compact.btn--primary {
  border-color: var(--color-accent);
}
.btn--compact.btn--ghost {
  background: var(--color-surface);
}
.btn--compact.btn--ghost:hover {
  border-color: var(--color-accent);
}
.btn--compact.btn--primary:hover:not(:disabled) {
  box-shadow: none;
}
@media (max-width: 540px) {
  .btn--compact {
    padding-inline: var(--space-2);
  }
}
</style>
