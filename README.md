# nau-lib-ui

Design tokens, base styles and reusable Vue 3 components for NAU.
The [public API](src/index.ts) exports `BaseButton`, `CountdownTimer`,
`RevealOnScroll`, `SectionHeading` and `ThemeSwitcher`.

## Role in NAU

For clipped countdown labels, check `CountdownTimer` here. The calculation
lives in [nau-lib-core](https://github.com/pedromagalhaes/nau-lib-core).
The application supplies the deadline and translated labels.

[nau-web](https://github.com/pedromagalhaes/nau-web) uses the published package.
The sandbox can read a fictional Jira request that selects `nau-lib-ui`.
Changes here still go through maintainer PRs. The [delivery roadmap](https://github.com/pedromagalhaes/ai-delivery-sandbox/blob/main/docs/proposal.md#implementation-order)
introduces explicit targets first and AI-assisted selection for **Not sure** later.

## Install

```sh
pnpm add @pedromagalhaes/nau-lib-ui @pedromagalhaes/nau-lib-core vue
```

`vue` and `@pedromagalhaes/nau-lib-core` are peer dependencies. The consuming app supplies both so components can share the same theme state.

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

Pass visible strings such as theme switcher labels through props.

Types are checked for apps that use `moduleResolution: "bundler"` (Vite and similar). `node16`/`nodenext` resolution is not supported, because the published types import `.vue` declaration files.

## Development

Use Node from `.nvmrc` and the pnpm version pinned in `package.json`.

```sh
nvm use
pnpm install --frozen-lockfile
pnpm lint
pnpm format:check
pnpm type-check
pnpm test
pnpm build
pnpm verify:dist
```

## Releasing

A maintainer reviews the version bump, checks that npm trusted publishing
is configured for [release.yml](.github/workflows/release.yml), then tags the
reviewed commit with the matching `vX.Y.Z` version. The workflow checks that
the commit is on main, verifies the version and runs lint, type checks, tests,
the build and distribution checks before publishing to npm via OIDC.
It also runs `pnpm check:consumer` against the packed library in a sample app.

Merging a library PR leaves consumers on their existing versions. Update the
dependency and lockfile in a separate consumer PR after publication.
