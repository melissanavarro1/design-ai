# Button — agent guide

> Machine-oriented spec for AI agents (Claude Code, Figma MCP, Copilot…) that generate UI with this library.
> Humans: see the **Docs** tab in Storybook. Read this file **before** placing a `Button` in any screen.
> Structure follows [`src/docs/component-docs-template.md`](../../docs/component-docs-template.md).

## 1. Identity

| | |
|---|---|
| Component | `Button` |
| Import | `import { Button } from '../index';` (always import from the library entry point, `src/index.ts`) |
| Source | `src/components/Button/Button.tsx` |
| Stories | `src/components/Button/Button.stories.tsx` (`Components/Button`) |
| Built on | MUI `ButtonBase` (ripple, keyboard, `disabled`, `type`, `onClick`, `href`) |
| Figma file | `RpN8wnLTVCQHhArDJDKuQp` (Material 3 Design Kit) |
| Figma page | Buttons — node `55141:14168` |
| Figma docs frame | "Button documentation" — node `60838:27770` |
| Figma agent rules | Section **07 Agentic documentation** — frame `60998:7245` (same rule IDs as §2) |
| Repository | https://github.com/melissanavarro1/design-ai |
| Storybook | https://melissanavarro1.github.io/design-ai/ |
| M3 reference | https://m3.material.io/components/buttons/overview |

## 2. Rules

Every rule has a **stable ID**. The same IDs appear in Figma section 07, and each human-facing section in
Figma has an "Agent rule" tag pointing to them. Never renumber; retire an ID instead of reusing it.
Cite the ID when you flag a problem (e.g. "this dialog breaks DD-2").

### USE · Choose the right interaction (Figma section 01)

| ID | Rule | Fails when |
|---|---|---|
| USE-1 | A `Button` starts an action: create, submit, save, change, open a dialog. | — |
| USE-2 | Going to another page or resource is a link (`<a>`), even when prominent. | `<Button onClick={() => navigate(…)}>` |
| USE-3 | A persistent value (on/off, choice) is a checkbox, radio, switch or toggle. | A `Button` that stays "selected". |
| USE-4 | Icon-only → Icon button · main action + menu → Split button · screen-level → FAB · coordinated actions → Button group. | Faking any of these with `Button`. They are **not built yet**: stop and build it from Figma (§6) or tell the user. |

### EMP · Choose emphasis, not decoration (Figma section 02)

| ID | Rule | Fails when |
|---|---|---|
| EMP-1 | Pick `variant` by importance: `filled` = primary next step · `tonal` = supporting · `outlined` = secondary / alternative · `text` = cancel, dismiss, minor · `elevated` = only on a busy or patterned background. | Variant picked for looks or available space. |
| EMP-2 | A shadow (`elevated`) never signals priority. | `elevated` used as "the important one". |
| EMP-3 | Never hide the key next step among several `text` buttons. | Primary action rendered as `text`. |

Default when unsure: `filled` for the primary action, `text` for Cancel, `tonal` or `outlined` in between.

### CFG · Configure the instance (Figma section 03)

| ID | Rule | Fails when |
|---|---|---|
| CFG-1 | Configure only through props: `variant`, `size`, `shape`, `icon`, `disabled`. | `style`, `sx` or `className` overriding color, size, radius or padding. |
| CFG-2 | Same `size` and `shape` inside an action group. Default `size="small"`; `xsmall` for dense toolbars; `medium`+ only for hero / expressive moments. | Mixed sizes or shapes in one group. |
| CFG-3 | Hovered / Focused / Pressed are automatic interaction states. | Simulating them with props or styles. |
| CFG-4 | `icon` only when it reinforces the label; leading only; never replaces the label. | Decorative icons, icon-only `Button`. |

### DD · Do / don't (Figma section 05)

| ID | Rule | Fails when | Correct code |
|---|---|---|---|
| DD-1 | Label = verb + object, sentence case, one line. | “OK”, “Yes”, “Submit”, “Click here”, ALL CAPS, full sentences. | `<Button>Save changes</Button>` |
| DD-2 | Max **1** `filled` per action group. Supporting = `tonal` (or `outlined`), Cancel = `text`. Order low → high emphasis, primary last. | Two or more `filled` buttons side by side. | `text` Cancel · `tonal` Save draft · `filled` Publish |
| DD-3 | Every `disabled` button has a visible text reason or next step in the same row or directly below it. | No text nearby, reason only in a tooltip, `disabled` used as loading. | `<Button disabled>Continue</Button>` + “Add a delivery address to continue.” |
| DD-4 | Related actions stay together; labels don't change between states; a destructive action that is hard to undo asks for confirmation. | “Delete” runs immediately with no confirmation. | — |

### A11Y · States and accessibility (Figma section 06)

| ID | Rule | Fails when |
|---|---|---|
| A11Y-1 | Native `<button>` (built in): Tab focus, Enter / Space activation, logical focus order. | Clickable `div`; `tabIndex` hacks. |
| A11Y-2 | Keyboard focus indicator (3 px `secondary`, 2 px offset) always visible. | `overflow: hidden` right at the button edge, `outline: none`. |
| A11Y-3 | Accessible name includes the visible label; `aria-label` only to add context. | `aria-label` that differs from the label. |
| A11Y-4 | Contrast comes from tokens (label ≥ 4.5:1, focus ≥ 3:1); never color alone. | Overridden colors. |
| A11Y-5 | Target ≥ 24 × 24 px (WCAG 2.2 AA); aim for 48 × 48 on touch. `xsmall` (32 px) on touch needs extra spacing. | Cramped `xsmall` buttons in touch UIs. |
| A11Y-6 | `disabled` ≠ loading: while an action runs, block double submission and announce progress. | `disabled` as the only loading feedback. |

## 3. Props contract

| Prop | Type | Default | Figma property | Notes |
|---|---|---|---|---|
| `variant` | `'filled' \| 'tonal' \| 'outlined' \| 'elevated' \| 'text'` | `'filled'` | Component family: Button / tonal / outline / elevated / text | EMP-1. |
| `size` | `'xsmall' \| 'small' \| 'medium' \| 'large' \| 'xlarge'` | `'small'` | Size: XSmall / Small / Medium / Large / XLarge | Heights 32 / 40 / 56 / 96 / 136 px. CFG-2. |
| `shape` | `'round' \| 'square'` | `'round'` | Type: Round / Square | CFG-2. |
| `icon` | `ReactNode` | — | Show icon + Icon swap | Leading icon, 20–40 px set by `size`. CFG-4. |
| `children` | `ReactNode` | **required** | Label text | DD-1. |
| `disabled` | `boolean` | `false` | State: Disabled | DD-3, A11Y-6. |
| `onClick`, `type`, `href`, `aria-*`… | MUI `ButtonBase` props | — | — | Passed through. |

Figma's "Show focus indicator" is a documentation toggle only (CFG-3).

## 4. Composition

```tsx
// Dialog / form footer: low → high emphasis, primary last, aligned to the end (DD-2).
<div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
  <Button variant="text">Cancel</Button>
  <Button variant="tonal">Save draft</Button>
  <Button>Publish</Button>
</div>

// Unavailable action with an explanation (DD-3).
<div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
  <Button disabled>Continue</Button>
  <Typography variant="body2" color="text.secondary">Add a delivery address to continue.</Typography>
</div>

// Leading icon (CFG-4). Use the library's Icon component for SVG files.
<Button variant="outlined" icon={<Icon src={addIcon} />}>Create project</Button>
```

### Anti-patterns

```tsx
<Button>Cancel</Button><Button>Save draft</Button><Button>Publish</Button>   // ❌ DD-2
<Button>OK</Button>                                                           // ❌ DD-1
<Button onClick={() => navigate('/settings')}>View settings</Button>         // ❌ USE-2
<Button icon={<Icon src={heart} />}>{''}</Button>                            // ❌ USE-4
<Button style={{ background: '#ff0000', height: 44 }}>Delete</Button>        // ❌ CFG-1
<Button disabled>Continue</Button>                                            // ❌ DD-3
```

## 5. Known Figma ↔ code differences (to validate)

- Figma set "Button - outline" spells its State option `Presssed` (typo). Code has no such prop; rename in Figma.
- Figma's `Show icon` defaults to **on**; in code the icon is opt-in (no `icon` prop = no icon). Intentional (CFG-4).

## 6. Figma ↔ code workflow (MCP)

1. **Read the design**: `get_design_context` with `fileKey=RpN8wnLTVCQHhArDJDKuQp` on one variant node:
   Button (filled) `57994:2227` · tonal `58651:11237` · outline `58650:10213` · elevated `58650:9294` · text `58650:8094`.
2. **Read the tokens**: `get_variable_defs` on the same node. Color, type or radius changes go into
   `src/tokens/tokens.ts` first — never into `Button.tsx`.
3. **Implement**: translate the Figma output into this component's styled API. Do not paste generated
   Tailwind code; do not add props without a matching Figma property.
4. **Verify**: `npx tsc -b`, then Storybook (`npm run storybook` → `Components/Button`); compare
   `AllVariants` with the Figma screenshot in light and dark themes.
5. **Document**: when a rule changes, update **both** this file (§2) and Figma section 07 with the same ID.

Writing to Figma (`use_figma`) needs an editable copy of the kit and the `figma-use` skill.

## 7. Agent checklist before finishing

- [ ] USE-1…4: the action is really a button (not a link, selection or missing pattern).
- [ ] EMP-1, DD-2: exactly one `filled` per action group, the rest by emphasis.
- [ ] DD-1: every label is a verb + object in sentence case.
- [ ] DD-3: every `disabled` button has a visible reason nearby.
- [ ] CFG-1, CFG-2: only props, no style overrides; same `size` and `shape` per group.
- [ ] A11Y-2: focus ring not clipped.
- [ ] Checked in Storybook in light and dark themes.
