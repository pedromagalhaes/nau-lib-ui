import { afterEach, describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import { useTheme } from '@pedromagalhaes/nau-lib-core'
import ThemeSwitcher from '../ThemeSwitcher.vue'
import type { ThemeSwitcherLabels } from '../labels'

const labels: ThemeSwitcherLabels = {
  label: 'Colour theme',
  system: 'System theme',
  light: 'Light theme',
  dark: 'Dark theme',
}

describe('ThemeSwitcher', () => {
  afterEach(() => {
    useTheme().setTheme('system')
  })

  it('labels the group and each option from the labels prop', () => {
    const wrapper = mount(ThemeSwitcher, { props: { labels } })
    expect(wrapper.get('[role="radiogroup"]').attributes('aria-label')).toBe('Colour theme')
    expect(wrapper.findAll('[role="radio"]').map((o) => o.attributes('aria-label'))).toEqual([
      'System theme',
      'Light theme',
      'Dark theme',
    ])
    expect(wrapper.get('[data-testid="theme-system"]').attributes('aria-checked')).toBe('true')
  })

  it('switches the theme on click', async () => {
    const wrapper = mount(ThemeSwitcher, { props: { labels } })
    await wrapper.get('[data-testid="theme-light"]').trigger('click')
    expect(document.documentElement.dataset.theme).toBe('light')
    expect(wrapper.get('[data-testid="theme-light"]').attributes('aria-checked')).toBe('true')
    expect(wrapper.get('[data-testid="theme-system"]').attributes('aria-checked')).toBe('false')
  })
})
