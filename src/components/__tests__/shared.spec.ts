import { mount } from '@vue/test-utils'
import { it, expect } from 'vitest'
import {
  BaseButton,
  BaseDisclosure,
  BaseIcon,
  DataTable,
  FilterField,
  InfoStrip,
  ReplayButton,
  SegmentedControl,
  StatCard,
  StepTimeline,
} from '../../index'

it('renders compact links without changing regular buttons', () => {
  expect(
    mount(BaseButton, { props: { href: '#demo', compact: true } })
      .get('a')
      .classes(),
  ).toContain('btn--compact')
  expect(mount(BaseButton).classes()).not.toContain('btn--compact')
})
it('uses a native disclosure and preserves supplied content', async () => {
  const panel = mount(BaseDisclosure, {
    props: { title: 'Title', description: 'What happens', open: true },
    slots: { default: 'Content', icon: 'Icon' },
  })
  expect(panel.get('summary').text()).toContain('Title')
  expect(panel.get('details').attributes('open')).toBeDefined()
  await panel.setProps({ open: false })
  expect(panel.get('details').attributes('open')).toBeUndefined()
  expect(panel.text()).toContain('Content')
})
it('exposes decorative icons, values and strip content', () => {
  const icon = mount(BaseIcon, {
    props: { name: 'arrow' },
    slots: { default: '<path d="M1 1h2"/>' },
  })
  expect(icon.attributes('aria-hidden')).toBe('true')
  expect(icon.find('path').exists()).toBe(true)
  const stat = mount(StatCard, { props: { tone: 'success', value: '7', label: 'Items' } })
  expect(stat.attributes('data-tone')).toBe('success')
  expect(stat.text()).toContain('7')
  expect(mount(InfoStrip, { slots: { icon: 'Icon', default: 'Text' } }).text()).toBe('IconText')
})
it('uses a translated replay label and forwards activation', async () => {
  const replay = mount(ReplayButton, { props: { label: 'Restart' } })
  expect(replay.attributes('aria-label')).toBe('Restart')
  await replay.trigger('click')
  expect(replay.emitted('click')).toHaveLength(1)
})
it('connects each timeline step to its description', async () => {
  const timeline = mount(StepTimeline, {
    props: {
      topic: 'plan',
      label: 'Plan',
      replayLabel: 'Restart',
      items: ['A', 'B'].map((title) => ({ title, icon: 'M0 0h3', text: title + ' details' })),
    },
  })
  const button = timeline.findAll('li button')[1]!
  await button.trigger('click')
  expect(button.attributes('aria-controls')).toBe('plan-info')
  expect(button.attributes('aria-pressed')).toBe('true')
  expect(timeline.get('#plan-info').text()).toBe('B details')
  await timeline.setProps({ items: [{ title: 'C', text: 'C details', icon: 'M0 0h3' }] })
  expect(timeline.get('#plan-info').text()).toBe('C details')
  expect(timeline.get('li button').attributes('aria-pressed')).toBe('true')
})
it('groups fields and emits selected values', async () => {
  const field = mount(FilterField, { props: { label: 'Filter' }, slots: { default: '<input />' } })
  expect(field.get('label').text()).toBe('Filter')
  expect(field.find('label input').exists()).toBe(true)
  const group = mount(SegmentedControl, {
    props: {
      label: 'Range',
      modelValue: 'a',
      options: [
        { label: 'A', value: 'a' },
        { label: 'B', value: 'b' },
      ],
    },
  })
  expect(group.get('button').attributes('aria-pressed')).toBe('true')
  await group.findAll('button')[1]!.trigger('click')
  expect(group.emitted('update:modelValue')).toEqual([['b']])
})
it('keeps sorting accessible and renders custom table rows', async () => {
  const table = mount(DataTable, {
    props: {
      caption: 'List',
      columns: ['name', 'date'],
      labels: { name: 'Name', date: 'Date' },
      sortable: ['date'],
      sort: 'date',
      direction: 'desc',
    },
    slots: { default: '<tr><td>Item</td><td>Today</td></tr>' },
  })
  expect(table.get('caption').text()).toBe('List')
  expect(table.get('tbody').text()).toContain('Item')
  expect(table.findAll('button')).toHaveLength(1)
  await table.get('[aria-sort="descending"] button').trigger('click')
  expect(table.emitted('sort')).toEqual([['date']])
})
