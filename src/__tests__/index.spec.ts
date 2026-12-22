import { describe, expect, it } from 'vitest'
import * as ui from '../index'

describe('package entry', () => {
  it('exports the public components', () => {
    expect(Object.keys(ui).sort()).toEqual([
      'BaseButton',
      'BaseDisclosure',
      'BaseIcon',
      'CountdownTimer',
      'DataTable',
      'FilterField',
      'InfoStrip',
      'ReplayButton',
      'RevealOnScroll',
      'SectionHeading',
      'SegmentedControl',
      'StatCard',
      'StatusLabel',
      'StepTimeline',
      'ThemeSwitcher',
    ])
  })
})
