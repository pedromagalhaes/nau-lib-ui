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

[nau-web](https://github.com/pedromagalhaes/nau-web) supplies translated text,
artwork and delivery-specific state. For example, `DataTable` displays sort
controls and emits a column key. The application chooses the records and
sort order. [Core](https://github.com/pedromagalhaes/nau-lib-core) supplies
shared logic.

The [sandbox](https://github.com/pedromagalhaes/ai-delivery-sandbox) can
check this repository as an explicit Jira target. The website already uses
[version 0.4.0](https://www.npmjs.com/package/@pedromagalhaes/nau-lib-ui/v/0.4.0).
A complete Jira delivery to this library remains on the
[roadmap](https://github.com/pedromagalhaes/ai-delivery-sandbox/blob/main/docs/proposal.md#implementation-order).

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

## Review and merge

Every change to `main` requires a pull request and passing CI. The
[owner check](.github/workflows/owner-review.yml) runs after PR checks and
review events. For changes from a contributor or the delivery App, the
repository owner must approve the latest commit. New commits require fresh
approval. Owner-authored changes still need passing checks.

Only administrators can merge through a PR. The owner is the sole
administrator. Revisit this restriction before adding another administrator.

## Releasing

A maintainer reviews the version bump, checks that npm trusted publishing
is configured for [release.yml](.github/workflows/release.yml), then tags the
reviewed commit with the matching `vX.Y.Z` version. The workflow checks that
the commit is on main, verifies the version and runs lint, type checks, tests,
the build and distribution checks before publishing to npm via OIDC.
It also runs `pnpm check:consumer` against the packed library in a sample app.

Merging a library PR leaves consumers on their existing versions. Update the
dependency and lockfile in a separate consumer PR after publication.
