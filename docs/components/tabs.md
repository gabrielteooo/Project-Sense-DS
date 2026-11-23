# Component: Tabs

Status: `ready`  
Catalog id: `tabs`  
Public export: `FmsTabs`

## References

| Source | Location |
| --- | --- |
| Figma — `*Tabs* / Basic` | [`512:65398`](https://www.figma.com/design/eQ5MZ0P3yMk6SMjGtfBbmS/Project-Sense-Master-Design-System?node-id=512-65398) — Position Top/Bottom/Left/Right × Size Default/Large/Small |
| Figma — Tabs (top default sample) | [`512:65397`](https://www.figma.com/design/eQ5MZ0P3yMk6SMjGtfBbmS/Project-Sense-Master-Design-System?node-id=512-65397) — `Position=Top, Size=Default` |
| Figma — Tab Item | [`412:12091`](https://www.figma.com/design/eQ5MZ0P3yMk6SMjGtfBbmS/Project-Sense-Master-Design-System?node-id=412-12091) — `Tab Item / Basic` |
| Tokens | `tokens/dist/components/tabs.resolved.json` |
| Code | `packages/fms-ui/src/tabs/` |
| Storybook | `Components/Tabs` |
| Code Connect | `packages/fms-ui/src/tabs/FmsTabs.figma.ts`, `FmsTabItem.figma.ts` |

Review: approved.

## Use cases

- Switch between related views in the same context (settings sections, record detail areas).
- **Top** tabs — horizontal section switcher under a page title.
- **Left** tabs — vertical rail for settings or sub-navigation.
- Optional leading icon on a tab via `icon` + `iconName` (Figma Tab Item `Icon`).
- Do **not** use bottom/right positions (not in product scope). Do **not** use raw `antd` `Tabs` in product screens.

The Figma **Tabs Content** slot on `512:65397` is optional chrome — panels are `children` on each `items[]` entry in code.

## Figma → code properties

| Figma property / variant | Code prop | Values | Ant mapping |
| --- | --- | --- | --- |
| Position=Top | `position` | `top` (default) | `tabPosition="top"` |
| Position=Left | `position` | `left` | `tabPosition="left"` |
| Size=Default | `size` | `default` | `size="middle"` |
| Size=Large | `size` | `large` | `size="large"` |
| Size=Small | `size` | `small` | `size="small"` |
| Text | `item.label` | string | tab label |
| Icon | `item.icon`, `item.iconName` | boolean + FA name | `FmsIconFrame` in label |
| State=Active | `activeKey` / `defaultActiveKey` | key string | Ant selection + ink bar |
| State=Disabled | `item.disabled` | boolean | `disabled` |
| Panel body | `item.children` | `ReactNode` | tab pane content |

## States and behaviour

| State | Figma | Code | Notes |
| --- | --- | --- | --- |
| Default | Default | inactive tab | `itemColor` |
| Hover | Default hover | CSS | `itemHoverColor` `#008585` |
| Active | Active | `activeKey` | `itemSelectedColor` + ink bar `linkBarColor`. **Left only:** selected fill `#CBE8E7` — no Tabs component token; Ant has no `itemSelectedBg`; foundation `colorSecondaryBgHover` |
| Disabled | Disabled | `item.disabled` | Ant disabled tab |
| Keyboard | — | Arrow keys, Home/End | Ant `rc-tabs` roving focus |

Native behaviour to **keep**: keyboard navigation, `onChange`, controlled/uncontrolled active key, overflow “more” menu when tabs exceed width (Ant).

Behaviour that **differs**: only **line** tabs (not card/editable). **Top** and **left** only.

## Public import

```tsx
import { FmsTabs } from '@fms/ui';
```

## Usage examples

Top section tabs:

```tsx
import { FmsTabs } from '@fms/ui';

<FmsTabs
  defaultActiveKey="users"
  items={[
    { key: 'users', label: 'Users', children: <UsersTable /> },
    { key: 'roles', label: 'Roles', children: <RolesPanel /> },
  ]}
/>
```

Left settings rail with icon tab:

```tsx
<FmsTabs
  position="left"
  items={[
    {
      key: 'notifications',
      label: 'Notifications',
      icon: true,
      iconName: 'bell',
      children: <NotificationSettings />,
    },
  ]}
/>
```

## Token exceptions

See [token-mapping.md](../token-mapping.md) — Tabs row. Component theme from `tabs.resolved.json` (`inkBarColor` / `linkBarColor`, item colours, `horizontalItemGutter` 32, title sizes 12/14/16).

## Open questions

- [x] Full Tabs component-set node id — `*Tabs* / Basic` `512:65398` (includes Position=Left).
- [x] Bottom/right Tab Item variants exist in Figma but are **out of scope** — Code Connect maps them to `position="top"`.
- [x] Code Connect published for Tab Item `412:12091` and `*Tabs* / Basic` `512:65398`.