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

  it('base.css imports tokens.css', () => {
    const firstLine = readFileSync(baseCssPath, 'utf8').split('\n')[0]
    expect(firstLine).toBe("@import './tokens.css';")
  })
})
