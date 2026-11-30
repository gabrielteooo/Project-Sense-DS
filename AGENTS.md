# FMS Design System — agent instructions (handbook + tokens)

> **Branch `main`** — handbook site and token pipeline. **`@fms/ui`**, Storybook, and component-building agents are on **`ds/storybook`**. See [docs/BRANCHING.md](docs/BRANCHING.md).

| Layer | Path | Who uses it |
| --- | --- | --- |
| Tokens | `tokens/` → `tokens/dist/` | Handbook CSS, Nimbus sync, `@fms/ui` on `ds/storybook` |
| Handbook site | `handbook/` | Designers, PMs, testers — **not** product UI |
| Component contracts | `docs/components/*.md` | Reference; implementation in `packages/fms-ui` on **`ds/storybook`** |

**Figma sources**

- Handbook: file `6kT7I28zU5LC7cedwE87Ce`.
- Product component variables: **Project Sense DS (original)** (`eQ5MZ0P3yMk6SMjGtfBbmS`) — wrappers built on **`ds/storybook`**, not required for Nimbus.

Do not implement from the unused ds-sandbox-storybook file.

---

## Handbook content agents

- Page copy lives in `handbook/content/` JSON; routes and React pages under `handbook/src/`.
- Use `npm run tokens:build` when Figma token exports under `tokens/source/` change; commit `tokens/dist` on **`main`**, then merge `main` → `ds/storybook`.
- Handbook previews (`FmsDoc*`, design-tab demos) are **documentation only** — not product UI.

---

## Token and mapping agents

- Read [docs/token-mapping.md](docs/token-mapping.md) and [tokens/README.md](tokens/README.md).
- Runtime Ant adapter for wrappers: `packages/fms-ui/src/theme/antdTheme.ts` on branch **`ds/storybook`** (not present on `main`).

---

## Product UI (`@fms/ui`)

Screen-building and component wrappers: checkout **`ds/storybook`** and follow the full agent table in `AGENTS.md` on that branch (`componentCatalog.ts`, Storybook, Code Connect).

Product apps such as **Nimbus** use foundation tokens + Ant Design; see `docs/nimbus-fms-foundations.mdc` when copied into those repos.

---

## Commands (`main`)

```bash
npm run tokens:build
npm run handbook:dev        # install in handbook/ first
npm run handbook:build
```

Further reading: [docs/BRANCHING.md](docs/BRANCHING.md), [docs/token-mapping.md](docs/token-mapping.md).