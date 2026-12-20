import { describe, expect, it } from 'vitest'
import * as ui from '../index'

describe('package entry', () => {
  it('exports the five components', () => {
    expect(Object.keys(ui).sort()).toEqual([
      'BaseButton',
      'CountdownTimer',
      'RevealOnScroll',
      'SectionHeading',
      'ThemeSwitcher',
    ])
  })
})
