# Component: Avatar

Status: `ready`  
Catalog id: `avatar`  
Public export: `FmsAvatar`

## References

| Source | Location |
| --- | --- |
| Figma — Avatar set | [`398:11741`](https://www.figma.com/design/eQ5MZ0P3yMk6SMjGtfBbmS/Project-Sense-Master-Design-System?node-id=398-11741) — `*Avatar*` |
| Tokens | `tokens/dist/components/avatar.resolved.json` |
| Code | `packages/fms-ui/src/avatar/` |
| Code Connect | `packages/fms-ui/src/avatar/FmsAvatar.figma.ts` → Figma `398:11741` |
| Storybook | `Components/Avatar` |

Review: **Approved** (design sign-off).

## Use cases

- Represent a person or entity in compact UI (global header profile, lists, comments).
- **Type=Text** — initials on primary teal (default for signed-in user in header).
- **Type=Image** — photo `src`.
- **Type=Icon** — placeholder glyph (`user`) on `colorTextPlaceholder` surface.
- Prefer **Shape=Circle**; square is rare (tables or dense grids).
- Optional **Badge** dot for online / attention state on the avatar corner.
- Do **not** use raw `antd` `Avatar` in product screens.

## Figma → code properties

| Figma property / variant | Code prop | Values | Ant mapping |
| --- | --- | --- | --- |
| Type=Text | `children` | string / initials | Avatar children |
| Type=Image | `src` | image URL | `src` |
| Type=Icon | `iconName`, `iconType` | FA name + `solid` \| `regular` \| `brand` | `icon` → `FmsIconFrame` |
| Size=Small | `size` | `small` | 24px |
| Size=Default | `size` | `default` (default) | 32px |
| Size=Large | `size` | `large` | 40px |
| Shape=Circle | `shape` | `circle` (default) | `shape="circle"` |
| Shape=Square | `shape` | `square` | `shape="square"` |
| Badge | `badge` | `boolean` | Wraps `FmsBadge` `dot` (default colour) |
| Text (property) | `children` | e.g. `Avat`, `MK` | Figma `Text#507:221` |

Provide **one** content mode: `children`, `src`, or `iconName` (not multiple).

## States and behaviour

| State | Figma | Code | Notes |
| --- | --- | --- | --- |
| Text | Primary bg, white type | `.fmsAvatarText` | `colorPrimary` + `colorTextLightSolid` |
| Icon | Placeholder surface | `.fmsAvatarIcon` | Ant `avatarBg` / `colorTextPlaceholder` |
| Image | Photo | default Ant image avatar | `object-fit: cover` |
| Badge dot | Badge=True | `badge` | `FmsBadge` on avatar child |
| Clickable | — | `onClick` (passthrough) | Ant adds `cursor: pointer` when set |

Native / Ant behaviour to **keep**: image `onError` fallback, `alt` on images, keyboard when `onClick` is used.

Behaviour that **differs** from Ant defaults: **text** avatars use **brand primary** fill, not grey placeholder bg.

## Public import

```tsx
import { FmsAvatar } from '@fms/ui';
```

## Usage examples

Header profile (text, default size, optional dot):

```tsx
import { FmsAvatar } from '@fms/ui';

<FmsAvatar size="default" badge>
  MK
</FmsAvatar>
```

Placeholder icon:

```tsx
<FmsAvatar size="default" iconName="user" iconType="regular" />
```

Photo:

```tsx
<FmsAvatar src="/api/users/1/photo.jpg" alt="Morgan Kim" />
```

## Token exceptions

See [token-mapping.md](../token-mapping.md) — Avatar row. Metrics from `avatar.resolved.json` (`containerSize` 32 / SM 24 / LG 40, 12px text on text variants). `Avatar.groupSpace` / `groupOverlapping` from `marginXXS` / `marginXS`. Text fill is **not** an Ant Avatar token — scoped CSS on the wrapper.

## Open questions

- [x] **Size=Custom** (64px) is not published — Figma Custom maps to `large` in Code Connect only.
- [ ] **Avatar.Group** not wrapped yet — use Ant group only if product needs stacked avatars before `FmsAvatar.Group` ships.
- [x] Code Connect — `FmsAvatar.figma.ts` (`398:11741`); re-run `npm run figma:connect:publish` after template edits.