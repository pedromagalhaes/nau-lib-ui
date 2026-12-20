# nau-lib-ui

Design system for the nau projects: design tokens, base styles and generic Vue 3 components. Built on `@pedromagalhaes/nau-lib-core`.

## Install

```sh
pnpm add @pedromagalhaes/nau-lib-ui @pedromagalhaes/nau-lib-core vue
```

`vue` and `@pedromagalhaes/nau-lib-core` are peer dependencies: the app provides them, so there is only one copy of each. That matters for core's shared state, such as the theme preference.

## Usage

```ts
import '@pedromagalhaes/nau-lib-ui/base.css' // tokens and base styles
import '@pedromagalhaes/nau-lib-ui/components.css' // component styles
import { BaseButton, ThemeSwitcher } from '@pedromagalhaes/nau-lib-ui'
```

| Import | Contents |
|---|---|
| `@pedromagalhaes/nau-lib-ui` | Components |
| `@pedromagalhaes/nau-lib-ui/tokens.css` | Design tokens only (colours, type, spacing, light and dark themes) |
| `@pedromagalhaes/nau-lib-ui/base.css` | Tokens plus base element styles |
| `@pedromagalhaes/nau-lib-ui/components.css` | Styles for the components |

Components never read an app's content: every visible string, such as the theme switcher's labels, is passed in as a prop.

Types are checked for apps that use `moduleResolution: "bundler"` (Vite and similar). `node16`/`nodenext` resolution is not supported, because the published types import `.vue` declaration files.

## Development

```sh
pnpm install
pnpm lint && pnpm format:check && pnpm type-check && pnpm test
pnpm build && pnpm verify:dist
```

## Releasing

1. Bump `version` in `package.json` in a PR and merge it.
2. Tag the merge commit with `vX.Y.Z` (matching `package.json`) and push the tag.
3. The `Release` workflow checks that the tag matches `package.json`, runs every check, installs the packed package in a scratch app to check its types (`pnpm check:consumer`), and publishes to npm with provenance. No npm token is stored: npm trusts this repo's `release.yml` workflow (trusted publishing).
