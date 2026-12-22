<script setup lang="ts">
import { computed, ref } from 'vue'
import {
  BaseButton,
  BaseDisclosure,
  BaseIcon,
  DataTable,
  FilterField,
  InfoStrip,
  SegmentedControl,
  StatCard,
  StatusLabel,
  StepTimeline,
  ThemeSwitcher,
} from '../src/index'

const tones = ['success', 'accent', 'attention', 'severe', 'danger', 'neutral'] as const
const steps = [
  { title: 'Draft', text: 'Write a first version.', icon: 'M4 20l5-1L21 7l-4-4L5 15zM14 6l4 4' },
  {
    title: 'Review',
    text: 'Ask a colleague for feedback.',
    icon: 'M21 21l-5-5M18 11a7 7 0 1 1-14 0 7 7 0 1 1 14 0',
  },
  { title: 'Publish', text: 'Share the approved version.', icon: 'M4 12l5 5L20 6' },
]
const query = ref('')
const scope = ref('all')
const direction = ref<'asc' | 'desc'>('asc')
const rows = computed(() =>
  tones
    .filter((tone) => scope.value === 'all' || tone === 'success')
    .filter((tone) => tone.includes(query.value.trim().toLowerCase()))
    .sort((a, b) => (direction.value === 'asc' ? a.localeCompare(b) : b.localeCompare(a))),
)
function reset() {
  query.value = ''
  scope.value = 'all'
  direction.value = 'asc'
}
</script>
<template>
  <main>
    <header>
      <h1>NAU component gallery</h1>
      <ThemeSwitcher :labels="{ label: 'Theme', system: 'System', light: 'Light', dark: 'Dark' }" />
    </header>
    <BaseDisclosure
      title="Disclosure and timeline"
      description="Choose a step or replay the animation."
      open
    >
      <template #icon
        ><BaseIcon name="steps"><path d="M4 6h16M4 12h10M4 18h6" /></BaseIcon
      ></template>
      <StepTimeline
        topic="editorial"
        label="Editorial stages"
        replay-label="Replay animation"
        :items="steps"
      />
    </BaseDisclosure>
    <section>
      <h2>Filters and status labels</h2>
      <div class="controls">
        <FilterField label="Find a tone"><input v-model="query" type="search" /></FilterField>
        <SegmentedControl
          v-model="scope"
          label="Show tones"
          :options="[
            { value: 'all', label: 'All' },
            { value: 'success', label: 'Success' },
          ]"
        />
        <BaseButton compact variant="ghost" @click="reset">Reset</BaseButton>
      </div>
      <StatCard label="Matching tones" :value="String(rows.length)" tone="accent" />
      <DataTable
        caption="Status tones"
        :columns="['name', 'preview']"
        :labels="{ name: 'Name', preview: 'Preview' }"
        :sortable="['name']"
        sort="name"
        :direction="direction"
        @sort="direction = direction === 'asc' ? 'desc' : 'asc'"
      >
        <tr v-for="tone in rows" :key="tone">
          <td>{{ tone }}</td>
          <td><StatusLabel :tone="tone" :text="tone" /></td>
        </tr>
        <tr v-if="!rows.length">
          <td colspan="2">No matching tones</td>
        </tr>
      </DataTable>
      <InfoStrip
        ><template #icon
          ><BaseIcon name="check"><path d="M4 12l5 5L20 6" /></BaseIcon></template
        >Use the theme switcher to check contrast in both themes.</InfoStrip
      >
    </section>
  </main>
</template>
<style scoped>
main,
section {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: var(--space-6);
}
main {
  max-width: var(--content-width);
  margin: auto;
  padding: var(--space-8) var(--space-4);
  gap: var(--space-12);
}
header,
.controls {
  display: flex;
  align-items: center;
  gap: var(--space-4);
  flex-wrap: wrap;
}
header {
  justify-content: space-between;
}
.controls {
  align-items: flex-end;
}
</style>
