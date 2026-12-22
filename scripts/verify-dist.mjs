// Checks the built package: Vue and core stay external, styles and types are shipped.
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'

const CORE = '@pedromagalhaes/nau-lib-core'
// Selectors that must reach dist/components.css, one per exported styled component.
const REQUIRED_SELECTORS = [
  '.btn',
  '.section-heading',
  '.theme__option',
  '.countdown',
  '.icon',
  '.stat-card',
  '.status-label',
  '.topic-heading',
  '.field',
  '.data-table',
  '.segments',
  '.timeline',
  '.rule',
  '.replay',
  '.nau-diagram',
  '.nau-flow-highlight',
  '.btn--compact',
]
const REQUIRED_CSS = ['tokens.css', 'base.css']

const indexPath = process.argv[2] ?? 'dist/index.js'
const failures = []

if (!existsSync(indexPath)) {
  failures.push(`${indexPath} is missing - run pnpm build first`)
} else {
  const code = readFileSync(indexPath, 'utf8')
  const importsFrom = (pkg) => new RegExp(`^import .* from "${pkg}";?$`, 'm').test(code)
  const usesVue = code.trim() !== '' && code.trim() !== 'export {};'
  if (usesVue && !importsFrom('vue')) {
    failures.push(`${indexPath} does not import from "vue" - Vue may be bundled`)
  }
  for (const marker of ['__v_isRef', '__v_skip', 'createRenderer']) {
    if (code.includes(marker)) failures.push(`${indexPath} contains Vue internals (${marker})`)
  }
  if (code.includes('nau-theme')) failures.push(`${indexPath} contains a bundled copy of ${CORE}`)
  if (/useScrollReveal|useTheme|useCountdown/.test(code) && !importsFrom(CORE)) {
    failures.push(`${indexPath} uses core composables without importing from "${CORE}"`)
  }
}

if (!process.argv[2]) {
  if (!existsSync('dist/index.d.ts')) failures.push('dist/index.d.ts is missing')
  for (const name of REQUIRED_CSS) {
    if (!existsSync(`dist/${name}`)) failures.push(`dist/${name} is missing`)
  }
  if (REQUIRED_SELECTORS.length) {
    const css = existsSync('dist/components.css') ? readFileSync('dist/components.css', 'utf8') : ''
    if (!css) failures.push('dist/components.css is missing')
    for (const sel of REQUIRED_SELECTORS) {
      if (css && !css.includes(sel)) failures.push(`dist/components.css has no ${sel} rule`)
    }
  }

  // node16/nodenext consumers need explicit extensions on relative imports in .d.ts files.
  const dts = readdirSync('dist', { recursive: true })
    .map(String)
    .filter((f) => f.endsWith('.d.ts'))
  for (const file of dts) {
    const text = readFileSync(join('dist', file), 'utf8')
    for (const [, spec] of text.matchAll(/from ['"](\.{1,2}\/[^'"]+)['"]/g)) {
      if (!spec.endsWith('.js') && !spec.endsWith('.vue')) {
        failures.push(`dist/${file} imports '${spec}' without an extension`)
      }
    }
  }
}

if (failures.length) {
  for (const f of failures) console.error(`verify:dist: ${f}`)
  process.exit(1)
}
console.log('verify:dist: ok')
