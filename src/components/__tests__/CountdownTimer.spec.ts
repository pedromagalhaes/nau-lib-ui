import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import { nextTick } from 'vue'
import CountdownTimer from '../CountdownTimer.vue'
import type { CountdownLabels } from '../labels'

const labels: CountdownLabels = {
  days: 'Days',
  hours: 'Hours',
  minutes: 'Minutes',
  seconds: 'Seconds',
  started: 'Started',
}

describe('CountdownTimer', () => {
  beforeEach(() => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date('2027-06-01T10:00:00Z'))
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it('renders days, hours, minutes and seconds until startsAt', () => {
    const wrapper = mount(CountdownTimer, {
      props: { startsAt: '2027-06-02T12:03:04Z', labels },
    })
    expect(wrapper.findAll('.countdown__value').map((v) => v.text())).toEqual([
      '01',
      '02',
      '03',
      '04',
    ])
    expect(wrapper.findAll('.countdown__label').map((l) => l.text())).toEqual([
      'Days',
      'Hours',
      'Minutes',
      'Seconds',
    ])
  })

  it('shows the started label once startsAt has passed', () => {
    const wrapper = mount(CountdownTimer, {
      props: { startsAt: '2027-05-01T00:00:00Z', labels },
    })
    expect(wrapper.text()).toContain('Started')
    expect(wrapper.find('.countdown__unit').exists()).toBe(false)
    expect(wrapper.text()).not.toContain('-')
  })

  it('ticks every second', async () => {
    const wrapper = mount(CountdownTimer, {
      props: { startsAt: '2027-06-02T12:03:04Z', labels },
    })
    vi.advanceTimersByTime(1000)
    await nextTick()
    expect(wrapper.findAll('.countdown__value')[3]?.text()).toBe('03')
  })
})
