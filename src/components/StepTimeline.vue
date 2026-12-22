<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import BaseIcon from './BaseIcon.vue'
import ReplayButton from './ReplayButton.vue'

const props = defineProps<{
  topic: string
  replayLabel: string
  items: { title: string; text: string; phase?: string; icon: string }[]
  label: string
}>()
const steps = computed(() => Math.max(1, props.items.length))
const selected = ref(0)
const replay = ref(0)
watch(steps, (count) => {
  if (selected.value >= count) selected.value = 0
})
</script>
<template>
  <div class="timeline" :data-timeline="topic">
    <ol :key="replay" class="nau-diagram" :aria-label="label">
      <li v-for="(item, index) in items" :key="index">
        <button
          type="button"
          :aria-pressed="selected === index"
          :aria-controls="topic + '-info'"
          @click="selected = index"
        >
          <BaseIcon :name="topic + '-' + index"><path :d="item.icon" /></BaseIcon>
          <span>
            <small v-if="item.phase">{{ item.phase }}</small>
            {{ item.title }}
          </span>
        </button>
      </li>
    </ol>
    <ReplayButton :label="replayLabel" @click="replay++" />
    <p :id="topic + '-info'" aria-live="polite">
      <span :key="selected">{{ items[selected]?.text }}</span>
    </p>
  </div>
</template>
<style scoped>
.timeline {
  position: relative;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  overflow: hidden;
  background: var(--color-bg);
  container-type: inline-size;
}
ol {
  display: grid;
  grid-template-columns: repeat(v-bind(steps), minmax(0, 1fr));
  padding: var(--space-8) var(--space-6) var(--space-6);
  margin: 0;
  list-style: none;
}
li {
  position: relative;
}
li + li::before {
  content: '';
  position: absolute;
  top: var(--space-6);
  width: 100%;
  right: 50%;
  height: 2px;
  background: var(--color-accent);
  transform-origin: left;
}
button {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
  width: 100%;
  padding: 0 var(--space-2);
  background: none;
  border: none;
  align-items: center;
  cursor: pointer;
  font: 600 var(--text-base)/1.35 var(--font-display);
  color: var(--color-text);
}
.icon {
  box-sizing: border-box;
  width: var(--space-12);
  height: var(--space-12);
  padding: var(--space-3);
  background: var(--color-bg);
  border: 1px solid var(--color-accent);
  color: var(--color-accent);
  border-radius: var(--radius-md);
  position: relative;
  z-index: 1;
  transition: transform var(--transition);
}
button:is(:hover, :focus-visible) .icon {
  transform: translateY(-3px);
}
button[aria-pressed='true'] .icon {
  background: var(--color-accent);
  color: var(--color-on-accent);
  box-shadow: 0 0 0 var(--space-1) var(--color-accent-wash);
}
button[aria-pressed='true'] span {
  color: var(--color-accent-strong);
}
small {
  display: block;
  color: var(--color-text-muted);
  font: 600 var(--text-xs)/1.5 var(--font-sans);
  margin-bottom: var(--space-1);
}
li:first-child small {
  color: var(--color-success);
}
p {
  margin: 0;
  padding: var(--space-4);
  border-top: 1px solid var(--color-border);
  font-size: var(--text-sm);
  line-height: 1.55;
  text-align: center;
}
p span {
  display: block;
  max-width: 76ch;
  margin: auto;
}
@container (max-width:620px) {
  ol {
    grid-template-columns: 1fr;
    padding: var(--space-4);
    gap: var(--space-4);
  }
  button {
    flex-direction: row;
    text-align: left;
    padding: 0 var(--space-6) 0 0;
    font-size: var(--text-sm);
  }
  li + li::before {
    top: auto;
    bottom: 50%;
    left: var(--space-6);
    width: 2px;
    height: calc(100% + var(--space-4));
    transform-origin: top;
  }
  p {
    text-align: left;
  }
}
@media (prefers-reduced-motion: no-preference) {
  li + li::before {
    animation: connect 0.65s 0.2s backwards;
  }
  li:last-child::before {
    animation-delay: 1s;
  }
  .icon {
    animation: pulse 0.5s;
  }
  li:nth-child(2) .icon {
    animation-delay: 0.75s;
  }
  li:last-child .icon {
    animation-delay: 1.55s;
  }
  p span {
    animation: enter 0.25s;
  }
}
@keyframes connect {
  from {
    transform: scale(0);
  }
}
@keyframes pulse {
  50% {
    transform: scale(1.09);
    box-shadow: 0 0 0 var(--space-2) var(--color-accent-wash);
  }
}
@keyframes enter {
  from {
    opacity: 0;
    transform: translateY(4px);
  }
}
</style>

<style src="../theme/diagram.css"></style>
