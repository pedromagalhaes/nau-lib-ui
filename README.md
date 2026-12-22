# nau-lib-ui

Design tokens, base styles and reusable Vue 3 components for NAU.
The [public API](src/index.ts) exposes the components and their shared types.

## Component gallery

After installing dependencies, run `pnpm exec vite --host 127.0.0.1 --port 5187`
and open [the gallery](http://127.0.0.1:5187/examples/). Try the theme switcher,
timeline, filters and sortable table. The [examples](examples/ComponentGallery.vue)
use source components and stay outside the published package.

| Component | How to use it |
|---|---|
| `BaseButton` | Select primary or ghost, use `compact` for smaller actions and supply `href` for links. |
| `BaseIcon` | Provide a name and decorative SVG paths through the default slot. |
| `BaseDisclosure` | Set a title, optional description and initial open state. Supply an icon and body through slots. |
| `StepTimeline` | Give each timeline a unique topic, a label, a replay label and steps with title, text, SVG path and optional phase. |
| `ReplayButton` | Place inside a positioned container and handle clicks to restart motion. Supply an accessible label. |
| `InfoStrip` | Supply an icon and explanatory content through slots. |
| `StatusLabel`, `StatCard` | Choose a `StatusTone`. Supply text for a label or a label and formatted value for a card. |
| `FilterField` | Wrap an input or select with its visible label. |
| `SegmentedControl` | Bind a string with `v-model` and provide labelled options. |
| `DataTable` | Provide a caption, columns, labels and sort state. Handle `sort` in the parent and slot in table rows. |
| `ThemeSwitcher`, `CountdownTimer` | Pass translated labels for the theme options or time units. |
| `SectionHeading`, `RevealOnScroll` | Compose section headings and scroll reveals. |

Use `.nau-diagram` for the dotted surface and `.nau-flow-highlight` for the
arrival animation. Set the delay with `--arrival`. Reduced motion disables the highlight.

## Role in NAU

For clipped countdown labels, check `CountdownTimer` here. The calculation
lives in [nau-lib-core](https://github.com/pedromagalhaes/nau-lib-core).
The application supplies the deadline and translated labels.

[nau-web](https://github.com/pedromagalhaes/nau-web) consumes the package through its public entry points.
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
