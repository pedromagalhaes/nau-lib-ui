// @vitest-environment node
import { readFileSync } from 'node:fs'
import { expect, it } from 'vitest'

it('declares the approved Vue ui profile and supplies its required scripts', () => {
  const config = readFileSync('nau.config.yml', 'utf8')
  expect(config.trim().split(/\r?\n/)).toEqual(['version: 1', 'stack: vue', 'profile: ui'])
  const { scripts } = JSON.parse(readFileSync('package.json', 'utf8'))
  for (const check of ['lint', 'format:check', 'type-check', 'test', 'build', 'verify:dist']) {
    expect(scripts[check]).toMatch(/\S/)
  }
})
