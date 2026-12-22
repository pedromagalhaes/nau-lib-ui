import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { resolve, join } from 'node:path'
import { describe, expect, it } from 'vitest'

const srcDir = resolve(__dirname, '../..')
const tokensCss = readFileSync(resolve(__dirname, '../tokens.css'), 'utf8')
const baseCssPath = resolve(__dirname, '../base.css')

function collectVueFiles(dir: string): string[] {
  if (!existsSync(dir)) return []
  return readdirSync(dir, { recursive: true })
    .map((entry) => String(entry))
    .filter((entry) => entry.endsWith('.vue'))
    .map((entry) => join(dir, entry))
}

// Returns the text from the first occurrence of `marker` up to its matching closing brace.
function extractBlock(css: string, marker: string): string {
  const start = css.indexOf(marker)
  if (start === -1) return ''
  const open = css.indexOf('{', start)
  if (open === -1) return ''
  let depth = 0
  for (let i = open; i < css.length; i++) {
    if (css[i] === '{') depth++
    else if (css[i] === '}') {
      depth--
      if (depth === 0) return css.slice(start, i + 1)
    }
  }
  return ''
}

type Rgb = [number, number, number]

function tokenValue(block: string, token: string): string {
  const match = new RegExp(`${token}\\s*:\\s*([^;]+);`).exec(block)
  if (!match?.[1]) throw new Error(`${token} is not defined`)
  return match[1].trim()
}

function hexValue(block: string, token: string): string {
  const value = tokenValue(block, token)
  if (!/^#[0-9a-fA-F]{6}$/.test(value)) throw new Error(`${token} is not a #rrggbb value`)
  return value
}

function hexToRgb(hex: string): Rgb {
  return [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)) as Rgb
}

// Resolves a #rrggbb or rgb(r g b / a) token to an opaque colour, blending over `under`.
function solidColour(block: string, token: string, under: Rgb): Rgb {
  const value = tokenValue(block, token)
  if (value.startsWith('#')) return hexToRgb(hexValue(block, token))
  const match = /^rgb\(\s*(\d+)\s+(\d+)\s+(\d+)\s*\/\s*([\d.]+)\s*\)$/.exec(value)
  if (!match) throw new Error(`${token} is neither #rrggbb nor rgb(r g b / a)`)
  const [r, g, b, a] = match.slice(1).map(Number) as [number, number, number, number]
  return [r, g, b].map((c, i) => c * a + under[i]! * (1 - a)) as Rgb
}

function luminance(colour: Rgb): number {
  const [r, g, b] = colour.map((channel) => {
    const c = channel / 255
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  }) as Rgb
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

function contrast(a: string | Rgb, b: string | Rgb): number {
  const toRgb = (c: string | Rgb) => (typeof c === 'string' ? hexToRgb(c) : c)
  const [hi, lo] = [luminance(toRgb(a)), luminance(toRgb(b))].sort((x, y) => y - x) as [
    number,
    number,
  ]
  return (hi + 0.05) / (lo + 0.05)
}

const statuses = ['success', 'attention', 'severe', 'danger', 'neutral']

const colourBlocks = {
  'dark selector': extractBlock(tokensCss, ":root,\n:root[data-theme='dark']"),
  'light selector': extractBlock(tokensCss, ":root[data-theme='light']"),
  'system light media': extractBlock(tokensCss, '@media (prefers-color-scheme: light)'),
}

describe('theme tokens', () => {
  it('every custom property used is defined', () => {
    const files = [...collectVueFiles(srcDir), baseCssPath]
    const used = new Set<string>()
    for (const file of files) {
      const text = readFileSync(file, 'utf8')
      for (const match of text.matchAll(/var\(--([\w-]+)/g)) {
        if (match[1]) used.add(match[1])
      }
    }
    const defined = new Set<string>()
    for (const match of tokensCss.matchAll(/--([\w-]+)\s*:/g)) {
      if (match[1]) defined.add(match[1])
    }
    const undefinedNames = [...used].filter((name) => !defined.has(name))
    expect(undefinedNames).toEqual([])
  })

  it('defines the colour tokens for light and dark', () => {
    const blocks = {
      'light selector': extractBlock(tokensCss, ":root[data-theme='light']"),
      'dark selector': extractBlock(tokensCss, ":root,\n:root[data-theme='dark']"),
      'system light media': extractBlock(tokensCss, '@media (prefers-color-scheme: light)'),
    }
    for (const block of Object.values(blocks)) {
      for (const token of ['--color-bg', '--color-text', '--color-accent']) {
        const defined = new RegExp(`${token}\\s*:`).test(block)
        expect(defined).toBe(true)
      }
    }
  })

  it.each(Object.entries(colourBlocks))('%s has no glow', (_name, block) => {
    expect(block).toMatch(/--shadow-glow:\s*none\s*;/)
    expect(block).toMatch(/--glow-opacity:\s*0\s*;/)
  })

  it.each(Object.entries(colourBlocks))('%s meets WCAG AA contrast', (_name, block) => {
    const pairs: [string, string][] = [
      ['--color-text', '--color-bg'],
      ['--color-text-muted', '--color-bg'],
      ['--color-accent', '--color-bg'],
      ['--color-on-accent', '--color-accent'],
    ]
    for (const [fg, bg] of pairs) {
      const ratio = contrast(hexValue(block, fg), hexValue(block, bg))
      expect(ratio, `${fg} on ${bg}`).toBeGreaterThanOrEqual(4.5)
    }
  })

  it.each(Object.entries(colourBlocks))(
    '%s status colours meet WCAG AA contrast',
    (_name, block) => {
      const surfaces = ['--color-bg', '--color-surface'].map(
        (token) => [token, hexToRgb(hexValue(block, token))] as const,
      )
      for (const status of statuses) {
        const fg = hexValue(block, `--color-${status}`)
        for (const [surface, surfaceRgb] of surfaces) {
          expect(
            contrast(fg, surfaceRgb),
            `--color-${status} on ${surface}`,
          ).toBeGreaterThanOrEqual(4.5)
          const subtle = solidColour(block, `--color-${status}-subtle`, surfaceRgb)
          expect(
            contrast(fg, subtle),
            `--color-${status} on --color-${status}-subtle over ${surface}`,
          ).toBeGreaterThanOrEqual(4.5)
        }
      }
    },
  )

  it.each(Object.entries(colourBlocks))(
    '%s keeps --color-danger equal to --color-error',
    (_name, block) => {
      expect(hexValue(block, '--color-danger')).toBe(hexValue(block, '--color-error'))
    },
  )

  it('defines a monospace font', () => {
    expect(tokensCss).toMatch(/--font-mono\s*:/)
  })

  it('base.css imports tokens.css', () => {
    const firstLine = readFileSync(baseCssPath, 'utf8').split('\n')[0]
    expect(firstLine).toBe("@import './tokens.css';")
  })
})
