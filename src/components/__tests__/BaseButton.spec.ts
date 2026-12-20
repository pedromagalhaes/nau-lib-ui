import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import BaseButton from '../BaseButton.vue'

describe('BaseButton', () => {
  it('renders an anchor when href is set', () => {
    const wrapper = mount(BaseButton, { props: { href: '#tickets' } })
    const link = wrapper.find('a')
    expect(link.exists()).toBe(true)
    expect(link.attributes('href')).toBe('#tickets')
    expect(link.classes()).toContain('btn--primary')
  })

  it('renders a button with type "button" when href is not set', () => {
    const wrapper = mount(BaseButton)
    const button = wrapper.find('button')
    expect(button.exists()).toBe(true)
    expect(button.attributes('type')).toBe('button')
  })

  it('applies the ghost variant class', () => {
    const wrapper = mount(BaseButton, { props: { variant: 'ghost' } })
    expect(wrapper.find('button').classes()).toContain('btn--ghost')
  })

  it('passes type and disabled to the button', () => {
    const wrapper = mount(BaseButton, { props: { type: 'submit', disabled: true } })
    const button = wrapper.find('button')
    expect(button.attributes('type')).toBe('submit')
    expect(button.attributes('disabled')).toBeDefined()
  })

  it('renders the slot content', () => {
    const wrapper = mount(BaseButton, { slots: { default: 'Get tickets' } })
    expect(wrapper.text()).toContain('Get tickets')
  })
})
