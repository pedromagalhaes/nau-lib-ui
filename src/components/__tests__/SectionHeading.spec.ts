import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import SectionHeading from '../SectionHeading.vue'

describe('SectionHeading', () => {
  it('renders the title as an h2 with the section-heading class', () => {
    const wrapper = mount(SectionHeading, { props: { title: 'Programme' } })
    const heading = wrapper.find('h2')
    expect(heading.exists()).toBe(true)
    expect(heading.classes()).toContain('section-heading')
    expect(heading.text()).toBe('Programme')
  })
})
