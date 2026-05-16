# shadcn/ui monorepo — agent reference

## Overview

Monorepo for the `shadcn` CLI (npm `shadcn@4.7.0`) and the [ui.shadcn.com](https://ui.shadcn.com) website. Built with pnpm 9.0.6 workspaces + Turborepo.

## Workspaces

| Path | What |
|---|---|
| `apps/v4/` | Next.js 16 app (website + component registry) |
| `packages/shadcn/` | CLI package (published to npm) — built with tsup → `dist/index.js` |
| `packages/tests/` | Integration tests (need dev server running) |
| `templates/*/` | 10 project templates (next/vite/astro/react-router/start, each with app + monorepo variant) |

## First-time setup

```
pnpm install
```

Node 20 required (`.nvmrc`). CI uses Node 20 for checks, 22 for tests.

## Key commands

| Command | What it does |
|---|---|
| `pnpm dev` | Turbo parallel dev — runs v4 (Next.js on `:4000`) + shadcn CLI watch |
| `pnpm build` | Turbo build all packages |
| `pnpm lint` | Turbo lint |
| `pnpm typecheck` | Turbo typecheck |
| `pnpm check` | lint + typecheck + format:check |
| `pnpm format:write` | Prettier with sorted imports + Tailwind plugin |
| `pnpm registry:build` | Build shadcn CLI + generate registry JSON (run after editing registry) |
| `pnpm shadcn` | Run built CLI against local registry, e.g. `pnpm shadcn init -c ~/my-app` |
| `pnpm shadcn:dev` | Watch-mode CLI dev with `SHADCN_TEMPLATE_DIR=../../templates` |
| `pnpm shadcn:test` | Unit tests for the CLI package |
| `pnpm test` | Full test: registry:build → start v4:dev on `:4000` → integration tests |

Run focused: `pnpm --filter=v4 dev`, `pnpm --filter=shadcn build`, etc.

## Registry & components

- Component source: `apps/v4/registry/new-york-v4/ui/`
- Blocks: `apps/v4/registry/new-york-v4/blocks/`
- Charts: `apps/v4/registry/new-york-v4/charts/`
- Registry index: `registry.json` (must be regenerated via `pnpm registry:build` after changes)
- **Base/Radix parity**: `apps/v4/registry/bases/base/` and `apps/v4/registry/bases/radix/` are parallel trees that must stay in sync. Edit both unless scoped to one base. See `.cursor/rules/registry-bases-parity.mdc`.

## Testing quirks

- Integration tests (`packages/tests/`) have 120s timeouts and need the dev server on `:4000`
- The full `pnpm test` command rebuilds the registry, starts the server, then waits for it before running tests
- For just CLI unit tests: `pnpm shadcn:test` or `pnpm --filter=shadcn test`
- Unit tests exclude `fixtures/` and `templates/` directories
- Vitest workspace includes both root config and `packages/tests/` config

## Code style

- No semicolons, single quotes → false, trailingComma: es5, tabWidth: 2
- Import groups: react → next → third-party → `@workspace/*` → types → `@/*` internal → relative
- `cn()` for conditional classes (never raw ternaries)
- Tailwind: `size-*` (not `w-* h-*`), `gap-*` (not `space-*`), `truncate` shorthand
- ESLint: `tailwindcss/classnames-order` is error; `tailwindcss/no-custom-classname` is off
- Commits: conventional commits via commitlint

## Release

- Changesets workflow (`.changeset/config.json` — ignores `v4` and `tests` from version bumps)
- Beta: label PR with `🚀 autorelease` → publishes to npm tag `beta`
- Stable: push to `main` → changesets creates/updates version PR or publishes stable

## Skill file

The authoritative skill definition for agent behavior is at `skills/shadcn/SKILL.md` — read it when working on CLI features or component patterns.
