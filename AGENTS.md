# nau-lib-ui

A Vue 3 component library and design system: tokens, base CSS and generic components. Published to npm as `@pedromagalhaes/nau-lib-ui`.

During local development, also read the shared workspace rules in `../AGENTS.md` when present.

## Rules

- Generic components only. Anything specific to one site belongs in that app.
- The library never reads an app's content or configuration. Every visible string is a prop.
- `vue` and `@pedromagalhaes/nau-lib-core` stay peer dependencies. Never add them to `dependencies` and never bundle them.
- Colours, spacing and type come from the tokens in `src/theme/tokens.css`. Do not hardcode values in components.
- Every change comes with a unit test next to the code, in `__tests__/`.
- Public API changes go through `src/index.ts`.

## Checks

Run these commands separately: `pnpm lint`, `pnpm format:check`, `pnpm type-check`,
`pnpm test`, `pnpm build`, `pnpm verify:dist`.
