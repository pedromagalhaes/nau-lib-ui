import { mount } from '@vue/test-utils'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { nextTick } from 'vue'
import RevealOnScroll from '../RevealOnScroll.vue'

afterEach(() => {
  vi.unstubAllGlobals()
})

describe('RevealOnScroll', () => {
  it('stays hidden until the element intersects', () => {
    class FakeObserver {
      observe() {}
      disconnect() {}
    }
    vi.stubGlobal('IntersectionObserver', FakeObserver)

    const wrapper = mount(RevealOnScroll, { slots: { default: '<p>Hi</p>' } })
    expect(wrapper.classes()).toContain('reveal')
    expect(wrapper.text()).toContain('Hi')
    expect(wrapper.classes()).not.toContain('is-visible')
  })

  it('shows immediately when IntersectionObserver is unavailable', async () => {
    vi.stubGlobal('IntersectionObserver', undefined)

    const wrapper = mount(RevealOnScroll, { slots: { default: '<p>Hi</p>' } })
    await nextTick()
    expect(wrapper.classes()).toContain('is-visible')
  })
})
