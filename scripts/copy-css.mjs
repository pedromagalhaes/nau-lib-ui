// Ships the theme CSS as plain files so base.css can keep importing tokens.css.
import { copyFileSync, existsSync } from 'node:fs'

for (const name of ['tokens.css', 'base.css']) {
  const from = `src/theme/${name}`
  if (existsSync(from)) copyFileSync(from, `dist/${name}`)
}
