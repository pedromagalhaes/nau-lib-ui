<script setup lang="ts" generic="K extends string">
const props = defineProps<{
  caption: string
  columns: readonly K[]
  labels: Record<K, string>
  sortable: readonly K[]
  sort: K
  direction: 'asc' | 'desc'
}>()
const emit = defineEmits<{ sort: [key: K] }>()
function ariaSort(key: K) {
  if (props.sort !== key) return 'none'
  return props.direction === 'asc' ? 'ascending' : 'descending'
}
</script>
<template>
  <div class="data-table">
    <table class="data-table__table">
      <caption class="data-table__caption">
        {{
          caption
        }}
      </caption>
      <thead>
        <tr>
          <th
            v-for="column in columns"
            :key="column"
            scope="col"
            :aria-sort="sortable.includes(column) ? ariaSort(column) : undefined"
          >
            <button
              v-if="sortable.includes(column)"
              type="button"
              class="data-table__sort"
              @click="emit('sort', column)"
            >
              {{ labels[column] }}
              <span aria-hidden="true" class="data-table__arrow">
                {{ sort === column ? (direction === 'asc' ? '↑' : '↓') : '' }}
              </span>
            </button>
            <template v-else>{{ labels[column] }}</template>
          </th>
        </tr>
      </thead>
      <tbody>
        <slot />
      </tbody>
    </table>
  </div>
</template>
<style scoped>
.data-table {
  overflow-x: auto;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
}

.data-table__table {
  width: 100%;
  min-width: 720px;
  border-collapse: collapse;
  font-size: var(--text-sm);
}

.data-table__caption {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
}

th,
:slotted(td) {
  padding: var(--space-3) var(--space-4);
  text-align: left;
  vertical-align: middle;
  border-top: 1px solid var(--color-border);
  color: var(--color-text);
}

tbody :slotted(tr:hover),
tbody :slotted(tr:focus-within) {
  background: var(--color-accent-wash);
}

:slotted(td) {
  overflow-wrap: anywhere;
  font-variant-numeric: tabular-nums;
}
th[aria-sort]:not([aria-sort='none']),
.data-table__sort:hover {
  color: var(--color-accent);
}
th {
  background: var(--color-surface);
  color: var(--color-text-muted);
  font-weight: 600;
}

.data-table__sort,
:slotted(td.numeric) {
  white-space: nowrap;
}
.data-table__sort {
  padding: 0;
  border: none;
  background: none;
  color: inherit;
  font: inherit;
  cursor: pointer;
}

.data-table__sort:focus-visible {
  outline: 2px solid var(--color-accent-strong);
  outline-offset: 2px;
}

.data-table__arrow {
  display: inline-block;
  min-width: 1ch;
}

@media (max-width: 960px) {
  .data-table {
    border: none;
  }

  .data-table__table {
    min-width: 0;
  }

  .data-table__table,
  tbody,
  tr,
  :slotted(tr),
  :slotted(td) {
    display: block;
  }

  th:not([aria-sort]) {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%);
  }
  thead tr {
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-2);
  }

  th {
    border-radius: var(--radius-sm);
    border: none;
    padding: var(--space-1) var(--space-2);
  }

  tbody :slotted(tr) {
    margin-top: var(--space-4);
    border: 1px solid var(--color-border);
    border-radius: var(--radius-sm);
    background: var(--color-surface);
  }

  :slotted(td) {
    display: grid;
    grid-template-columns: minmax(0, 2fr) minmax(0, 3fr);
    justify-items: start;
    gap: var(--space-3);
    border-top: none;
    padding: var(--space-2) var(--space-4);
  }

  :deep(td .status-label) {
    white-space: normal;
  }
  :deep(td)::before {
    content: attr(data-label);
    color: var(--color-text-muted);
  }
}
</style>
