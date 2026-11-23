# Component: Global header

Status: `ready`  
Catalog id: `header-bar`  
Public export: `FmsHeaderBar`

## References

| Source | Location |
| --- | --- |
| Figma — Global header set | [`700:84831`](https://www.figma.com/design/eQ5MZ0P3yMk6SMjGtfBbmS/Project-Sense-Master-Design-System?node-id=700-84831) — `Global header_base` |
| Figma — Type=Default | [`1109:172976`](https://www.figma.com/design/eQ5MZ0P3yMk6SMjGtfBbmS/Project-Sense-Master-Design-System?node-id=1109-172976) |
| Figma — Type=Tabs | [`26863:97862`](https://www.figma.com/design/eQ5MZ0P3yMk6SMjGtfBbmS/Project-Sense-Master-Design-System?node-id=26863-97862) |
| Token files | No `tokens/dist/components/header-bar.resolved.json`. Layout uses foundation colour / space / type + Ant seed (`colorBgContainer`, `colorSplit`, `boxShadow`, Heading/3). Nested pieces use their own wrappers (`FmsBreadcrumbs`, `FmsButton`, `FmsAvatar`, `FmsTabs`, `FmsIconFrame`). |
| Code | `packages/fms-ui/src/header-bar/` |
| Storybook | `Components/Global header` |
| Code Connect | `packages/fms-ui/src/header-bar/FmsHeaderBar.figma.ts` → Figma `700:84831` |

Review: approved.

## Use cases

- Product **page header** under the app chrome: breadcrumbs, account utilities, H3 title, optional subtitle, last-retrieved timestamp, and trailing actions.
- **Type=Default** — title + subtitle, no in-header tabs.
- **Type=Tabs** — title without subtitle, plus a top tab list for section switching. Put pane bodies on the page, not inside the header.
- **Hide filters** (Figma “Hide filters”) — toggles visibility of the **filter block on the page below** the header. The header does not own that UI; wire `onCollapseFilters` and toggle filter section state in the screen. Icon stays `chevrons-up`; change `collapseFiltersLabel` when expanded vs collapsed (`Collapse filters` / `Expand filters`).
- Do **not** use Ant `Layout.Header` for this slot (`Layout.Header` is app chrome for a future `FmsAppShell`). **Type=Search** ships when `FmsInput` is built (not in this pass).

## Figma → code properties

| Figma property / variant | Code prop | Values | Ant mapping |
| --- | --- | --- | --- |
| Type=Default | `type` | `default` (default) | Composition; not `Layout.Header` |
| Type=Tabs | `type` | `tabs` | `FmsTabs` tab list under the title row |
| Type=Search | — | **deferred** | With `FmsInput`; Figma `5937:21709` |
| Show Top Row | `showTopRow` | `boolean`, default `true` | Breadcrumbs + utilities row |
| Show Breadcrumbs | `showBreadcrumbs` | `boolean`, default `true` | `FmsBreadcrumbs` |
| Show Page Title | `showPageTitle` | `boolean`, default `true` | `Typography.Title` `level={3}` |
| Show Data Last Retrieved | `showDataLastRetrieved` | `boolean`, default `true` | Timestamp text |
| Show Collapsible Button | `showCollapsibleButton` | `boolean`, default `true` | `FmsButton` icon-only secondary small |
| Header Title text | `title` | `ReactNode` | Heading/3 |
| Subtitle | `subtitle` | `ReactNode` | Shown on Type=Default when set |
| Timestamp | `lastRetrievedAt`, `lastRetrievedPrefix` | string / node | SM/Normal + SM/Strong |
| View in Qlik / extra actions | `actions` | `ReactNode` | Pass `FmsButton`s |
| Hide filters | `onCollapseFilters`, `collapseFiltersLabel` | click handler + `aria-label` | Icon-only secondary small; controls page filter section below header |
| Notification bell | `onNotificationsClick` | click handler | `FmsIconFrame` solid `bell` 16px in 32px hit target |
| Help centre | `onHelpClick` | click handler | solid `question-circle` |
| Avatar | `avatarInitials` / `avatar` | default `JD` | `FmsAvatar` `size="default"` **32px** — Figma layer says Small but instance is 32px |
| Tab Item list | `tabItems`, `activeTabKey`, `onTabChange` | `FmsTabItem[]` | `FmsTabs` `type="line"` |

Default values: all Show* booleans `true`; `type="default"`; breadcrumb sample matches Figma (Home + three links); `lastRetrievedPrefix="Data last retrieved on"`.

## States and behaviour

| State | Figma | Code | Notes (a11y / Ant) |
| --- | --- | --- | --- |
| Default | Type=Default | `type="default"` | Subtitle visible when `subtitle` is set |
| Tabs | Type=Tabs | `type="tabs"` | Tab list; pane `children` on items are not rendered in the header |
| Hover | Utility icons / buttons | Icon `colorIconHover`; `FmsButton` hover | Keep Ant button hover |
| Collapse filters | Hide filters | `onCollapseFilters` | Screen toggles filter region under header; icon stays `chevrons-up` (no chevrons-down in Figma set) |
| Focus | — | `:focus-visible` ring on utilities | Do not remove outlines |
| Keyboard | — | Tab through links, utilities, actions, tabs | Breadcrumb / Button / Tabs native behaviour |

Native / Ant behaviour to **keep**: `FmsBreadcrumbs` keyboard, `FmsButton` press/disabled, `FmsTabs` arrow keys and `onChange`.

Behaviour that **differs** from Ant defaults: not `Layout.Header` (64px app bar). Horizontal padding **40px** (foundation `padding2XL`; Ant has no 40). Subtitle / timestamp use `colorTextTertiary` (`#0000008c`) — Figma `colorTextDescription` is 55% black, not Ant’s `colorTextDescription` (alias of secondary 65%).

## Public import

```tsx
import { FmsHeaderBar } from '@fms/ui';
```

## Usage examples

Default page header:

```tsx
import { FmsButton, FmsHeaderBar } from '@fms/ui';

<FmsHeaderBar
  type="default"
  title="Current page title"
  subtitle="Subtitle"
  lastRetrievedAt="01 Oct 2024, 09:15 SGT"
  avatarInitials="JD"
  actions={
    <FmsButton variant="secondary" size="small">
      View in Qlik
    </FmsButton>
  }
/>
```

Tabs section switcher (panes live on the page):

```tsx
<FmsHeaderBar
  type="tabs"
  title="Facilities overview"
  lastRetrievedAt="01 Oct 2024, 09:15 SGT"
  tabItems={[
    { key: 'overview', label: 'Overview' },
    { key: 'assets', label: 'Assets' },
  ]}
  activeTabKey={tab}
  onTabChange={setTab}
/>
```

## Token exceptions

No header component JSON. Map: **Ant seed / nested wrappers** → **FMS foundation**. See [token-mapping.md](../token-mapping.md) — Global header row.

- Background `colorBgContainer` `#FFFFFF` (Ant seed).
- Bottom border foundation `Colors.Neutral.Border.colorSplit` `#E2E2E2` via seed `colorSplit` (not on generated `theme.json`).
- Shadow Ant / effects `boxShadow`.
- Padding block `--ant-padding-lg` 24; inline **40** foundation `Space.Padding.padding2XL`.
- Title Typography Heading/3 24/32/600 (`components.Typography` + `Typography.Title` level 3).
- Subtitle / timestamp `colorTextTertiary` + 14/22 (SM/Normal; Strong on the date).

## Open questions

- [x] **Type=Search** (`5937:21709`) — ship with `FmsInput` later; no placeholder search in the header wrapper.
- [x] **Avatar 32px** — use `FmsAvatar` `size="default"` (not `small` 24) despite Figma variant name.
- [x] **Help badge** — not implemented for now (Figma badge hidden).
- [x] **Collapse** — `onCollapseFilters` hides/shows the filter section **below** the header on the page; `chevrons-up` only.
- [x] Code Connect published for `Global header_base` `700:84831` (Type Default / Tabs / Search → `default` until Input).
