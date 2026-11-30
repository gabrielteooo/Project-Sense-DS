# Git branches

This repository uses two long-lived branches:

| Branch | Purpose | Default deploy |
| --- | --- | --- |
| **`main`** | Design tokens, handbook site (`handbook/`), shared `docs/` for token mapping | Vercel → handbook |
| **`ds/storybook`** | `@fms/ui`, Storybook, Figma Code Connect, component agent docs | Storybook / library review (local or separate Vercel project) |

## Workflow

- **Handbook** content (Foundations, Get started, component doc pages in the handbook Figma file): branch **`main`**.
- **Ant wrappers**, Storybook stories, `componentCatalog.ts`, `.figma.ts` Code Connect: branch **`ds/storybook`**.
- **Tokens** (`tokens/source`, `npm run tokens:build`): land on **`main`** first, then merge or cherry-pick into **`ds/storybook`** so both branches stay aligned.

```bash
# Handbook / tokens
git checkout main

# Storybook / @fms/ui
git checkout ds/storybook
npm install                    # workspace @fms/ui
npm run storybook              # http://localhost:6006
```

## Syncing tokens between branches

After token changes on `main`:

```bash
git checkout ds/storybook
git merge main                 # prefer merge for tokens/ + shared docs
# resolve conflicts in packages/fms-ui only if both sides changed theme
```

Or cherry-pick the token commit(s) if you need a minimal sync.

## Vercel

- **Handbook:** connect the project to **`main`**, root `vercel.json` (builds `handbook/dist`).
- **Storybook (optional):** second Vercel project on **`ds/storybook`**, build command `npm run storybook:build`, output `packages/fms-ui/storybook-static` — set Root Directory empty and ensure install runs at repo root with Font Awesome token.

## Product apps (e.g. Nimbus)

Nimbus does **not** consume `@fms/ui` from this repo by default. Use foundation tokens from `tokens/dist` and team Ant components. For reference implementations, check out **`ds/storybook`** or read `docs/components/*.md` on either branch.
