// Installs the packed library in a scratch app and checks that component props are typed for consumers.
import { execFileSync } from 'node:child_process'
import { mkdtempSync, readdirSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'

const run = (cmd, args, cwd) => execFileSync(cmd, args, { cwd, stdio: 'pipe', encoding: 'utf8' })
const dir = mkdtempSync(join(tmpdir(), 'nau-lib-ui-consumer-'))

run('npm', ['pack', '--pack-destination', dir], resolve('.'))
const tarball = readdirSync(dir).find((f) => f.endsWith('.tgz'))
const pkg = JSON.parse(
  run('node', ['-p', 'JSON.stringify(require("./package.json"))'], resolve('.')),
)

writeFileSync(
  join(dir, 'package.json'),
  JSON.stringify({
    name: 'consumer',
    private: true,
    type: 'module',
    dependencies: {
      [pkg.name]: `file:./${tarball}`,
      '@pedromagalhaes/nau-lib-core': pkg.devDependencies['@pedromagalhaes/nau-lib-core'],
      vue: pkg.devDependencies.vue,
      typescript: pkg.devDependencies.typescript,
    },
  }),
)
const imports = `import { h } from 'vue'\nimport { BaseButton, ThemeSwitcher, type ThemeSwitcherLabels } from '${pkg.name}'\n`
writeFileSync(
  join(dir, 'ok.ts'),
  `${imports}const labels: ThemeSwitcherLabels = { label: 'a', system: 'b', light: 'c', dark: 'd' }\nexport const a = h(BaseButton, { variant: 'ghost' })\nexport const b = h(ThemeSwitcher, { labels })\n`,
)
writeFileSync(
  join(dir, 'bad.ts'),
  `${imports}export const a = h(BaseButton, { variant: 'loud' })\n`,
)

run('npm', ['install', '--no-audit', '--no-fund', '--registry', 'https://registry.npmjs.org/'], dir)
for (const css of ['tokens.css', 'base.css', 'components.css']) {
  run('node', ['-e', `import.meta.resolve('${pkg.name}/${css}')`, '--input-type=module'], dir)
}

const tsc = join(dir, 'node_modules', '.bin', 'tsc')
const check = (file) => {
  try {
    run(
      tsc,
      [
        '--noEmit',
        '--strict',
        '--module',
        'ESNext',
        '--moduleResolution',
        'bundler',
        '--target',
        'ES2022',
        '--lib',
        'ES2022,DOM',
        file,
      ],
      dir,
    )
    return { ok: true, out: '' }
  } catch (error) {
    return { ok: false, out: String(error.stdout) }
  }
}

const ok = check('ok.ts')
const bad = check('bad.ts')
const failures = []
if (!ok.ok) failures.push(`ok.ts should type-check:\n${ok.out}`)
if (bad.ok)
  failures.push('bad.ts should fail: an invalid prop value was accepted, so props are untyped')

if (failures.length) {
  for (const f of failures) console.error(`check:consumer: ${f}`)
  process.exit(1)
}
console.log(`check:consumer: ok (${dir})`)
