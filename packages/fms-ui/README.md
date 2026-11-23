# `@fms/ui`

Product React library for the FMS design system (Ant Design 5 wrappers + theme).

Designers review components in **Storybook**. Product screens and Cursor agents import from `@fms/ui`. Agent instructions: repo-root [`AGENTS.md`](../../AGENTS.md).

## Setup

From the repository root. Font Awesome Kit **`cb852485b6`** is a dependency (`@awesome.me/kit-cb852485b6`). Copy `.npmrc.example` to `.npmrc` with your Font Awesome npm token, then:

```bash
npm install
npm run storybook          # http://localhost:6006
npm run fms-ui:typecheck
```

`FmsThemeProvider` loads the kit CSS (Pro Regular / Solid / Light). Use Figma class names such as `fa-regular fa-pen`.

If a Vite app fails to resolve `@awesome.me/kit-cb852485b6/icons/css/all.min.css`, alias it to that file in `node_modules` (Storybook does this in `.storybook/main.ts`).

## Public API

```tsx
import { FmsThemeProvider, FmsButton } from '@fms/ui';

<FmsThemeProvider>
  <FmsButton variant="primary" size="base">
    Save
  </FmsButton>
</FmsThemeProvider>
```

Storybook: **Components / Button**. Catalog: `src/componentCatalog.ts`. Remaining Phase 1 (Dropdown, Input, Side Menu Bar, App Shell) is still planned. Global header (`FmsHeaderBar`) is **ready**.

## Figma Code Connect

Button maps to [component set `376:26847`](https://www.figma.com/design/eQ5MZ0P3yMk6SMjGtfBbmS/Project-Sense-Master-Design-System?node-id=376-26847) via `src/button/FmsButton.figma.ts`. Badge maps to [`399:66`](https://www.figma.com/design/eQ5MZ0P3yMk6SMjGtfBbmS/Project-Sense-Master-Design-System?node-id=399-66) via `src/badge/FmsBadge.figma.ts`. Avatar maps to [`398:11741`](https://www.figma.com/design/eQ5MZ0P3yMk6SMjGtfBbmS/Project-Sense-Master-Design-System?node-id=398-11741) via `src/avatar/FmsAvatar.figma.ts`. Tabs maps to [`*Tabs* / Basic` `512:65398`](https://www.figma.com/design/eQ5MZ0P3yMk6SMjGtfBbmS/Project-Sense-Master-Design-System?node-id=512-65398) and Tab Item [`412:12091`](https://www.figma.com/design/eQ5MZ0P3yMk6SMjGtfBbmS/Project-Sense-Master-Design-System?node-id=412-12091) via `src/tabs/FmsTabs.figma.ts` and `src/tabs/FmsTabItem.figma.ts`. Global header maps to [`700:84831`](https://www.figma.com/design/eQ5MZ0P3yMk6SMjGtfBbmS/Project-Sense-Master-Design-System?node-id=700-84831) via `src/header-bar/FmsHeaderBar.figma.ts`. After editing a template, publish from repo root (needs `FIGMA_ACCESS_TOKEN` or `--token`):

```bash
npx figma connect publish -c figma.config.json
```
