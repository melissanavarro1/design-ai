# Button — agent guide

> Machine-oriented spec for AI agents (Claude Code, Figma MCP, Copilot…) that generate UI with this library.
> Humans: see the **Docs** tab in Storybook. Read this file **before** placing a `Button` in any screen.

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
| M3 reference | https://m3.material.io/components/buttons/overview |

## 2. Use it when — and when not

A `Button` **starts an action**: create, submit, save, change something, or open a dialog.

| The user needs to… | Use | Available here? |
|---|---|---|
| Perform an action | `Button` | ✅ |
| Go to another page or resource | A link (`<a>`), even if it looks prominent | — (plain link) |
| Set a persistent value (on/off, choice) | Checkbox, radio, switch or toggle button | ❌ not built yet |
| A compact, recognizable action with no label | Icon button | ❌ not built yet |
| The single most prominent action on a screen | FAB | ❌ not built yet |
| A main action plus a menu of related actions | Split button | ❌ not built yet |
| Several coordinated adjacent actions | Button group | ❌ not built yet |

**If the right pattern is not built yet, do not fake it with `Button`.** Stop and build the missing
component from Figma first (see §8), or tell the user it is missing.

## 3. Choose the variant by emphasis

Start from the action hierarchy of the region (card, dialog, form, toolbar…), not from decoration.

| `variant` | Emphasis | Use for | Avoid |
|---|---|---|---|
| `filled` | High | The single most important next step (Submit, Publish, Continue). | More than **one** filled button per region. |
| `tonal` | Medium | A meaningful supporting action (Save draft). | Letting it overpower the primary action. |
| `outlined` | Medium | A secondary or alternative action next to a filled one (Preview, Back). | Making it look like an input or a selected state. |
| `elevated` | Depth | An action that must separate from a busy or patterned background. | Using the shadow to signal priority. |
| `text` | Low | Cancel, dismiss, minor commands in dialogs and cards. | Hiding the key next step among several text buttons. |

Default when unsure: `filled` for the primary action, `text` for Cancel, `outlined` or `tonal` for anything in between.

## 4. Props contract

| Prop | Type | Default | Figma property | Notes |
|---|---|---|---|---|
| `variant` | `'filled' \| 'tonal' \| 'outlined' \| 'elevated' \| 'text'` | `'filled'` | Component family: Button / tonal / outline / elevated / text | See §3. |
| `size` | `'xsmall' \| 'small' \| 'medium' \| 'large' \| 'xlarge'` | `'small'` | Size: XSmall / Small / Medium / Large / XLarge | Heights 32 / 40 / 56 / 96 / 136 px. |
| `shape` | `'round' \| 'square'` | `'round'` | Type: Round / Square | Keep the same shape within a group. |
| `icon` | `ReactNode` | — | Show icon + Icon swap | Leading icon only. 20–40 px, set by `size`. |
| `children` | `ReactNode` | **required** | Label text | The visible action label. |
| `disabled` | `boolean` | `false` | State: Disabled | See §6. |
| `onClick`, `type`, `href`, `aria-*`… | MUI `ButtonBase` props | — | — | Passed through. |

States **Hovered / Focused / Pressed** in Figma are interaction states. They are **automatic** in code: never
simulate them with props or custom styles. Figma's "Show focus indicator" is a documentation toggle only.

**Size guidance:** `small` is the default for app UI (forms, dialogs, cards). `xsmall` for dense toolbars.
`medium` and up are for hero or expressive moments; never mix sizes inside one action group.

## 5. Label rules

- Verb + object, sentence case: “Save changes”, “Create project”, “Add to cart”.
- Never “OK”, “Click here”, “Submit form now please”, or ALL CAPS.
- Short enough to fit on one line; let the label set the width (no fixed widths).
- The icon reinforces the label; it never replaces it. For icon-only, use an Icon button (§2).

## 6. States and accessibility

- Renders a native `<button>`: Tab focus, Enter / Space activation come for free. Keep a logical order.
- Keyboard focus shows a 3 px `secondary` outline with 2 px offset. Never remove it; leave room so it is not clipped (no `overflow: hidden` right at the button's edge).
- `disabled` = the action is **unavailable**. Always place the reason or next step nearby
  (e.g. “Add a delivery address to continue.”). Never rely on a tooltip on a disabled button.
- `disabled` is **not** a loading state. While an action runs, prevent double submission and announce progress.
- The accessible name must include the visible label. Pass `aria-label` only when it adds context.
- Contrast is guaranteed by the tokens (labels ≥ 4.5:1, focus ≥ 3:1). Never override colors.
- Target size: WCAG 2.2 AA minimum 24 × 24 px; aim for 48 × 48 on touch. `xsmall` (32 px tall) in touch UIs needs extra spacing around it.

## 7. Composition

```tsx
// Dialog / form footer: low → high emphasis, primary last, aligned to the end.
<div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
  <Button variant="text">Cancel</Button>
  <Button variant="tonal">Save draft</Button>
  <Button>Publish</Button>
</div>

// Unavailable action with an explanation.
<div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
  <Button disabled>Continue</Button>
  <Typography variant="body2" color="text.secondary">Add a delivery address to continue.</Typography>
</div>

// Leading icon (use the library's Icon component for SVG files).
<Button variant="outlined" icon={<Icon src={addIcon} />}>Create project</Button>
```

### Do / don't rules (DD-n)

These rules mirror the **Agent rule** boxes in Figma section **05 Do / don't** (frame `60838:28103`).
Keep the IDs and wording in sync on both sides.

| ID | Rule | Fails when | Correct code |
|---|---|---|---|
| DD-1 | Label = verb + object, sentence case, one line. | “OK”, “Yes”, “Submit”, “Click here”, ALL CAPS, full sentences. | `<Button>Save changes</Button>` |
| DD-2 | Max **1** `filled` per action group. Supporting = `tonal` (or `outlined`), dismiss / Cancel = `text`. Order low → high emphasis, primary last. Same `size` and `shape` in the group. | Two or more `filled` buttons side by side. | `text` Cancel · `tonal` Save draft · `filled` Publish |
| DD-3 | Every `disabled` button has a visible text reason or next step in the same row or directly below it. | No text nearby, the reason only in a tooltip, or `disabled` used as a loading state. | `<Button disabled>Continue</Button>` + “Add a delivery address to continue.” |

### Anti-patterns

```tsx
<Button>Cancel</Button><Button>Save draft</Button><Button>Publish</Button>   // ❌ three filled = no hierarchy
<Button>OK</Button>                                                           // ❌ vague label
<Button onClick={() => navigate('/settings')}>View settings</Button>         // ❌ navigation → use a link
<Button icon={<Icon src={heart} />}>{''}</Button>                            // ❌ icon-only → Icon button
<Button style={{ background: '#ff0000', height: 44 }}>Delete</Button>        // ❌ hard-coded values, breaks tokens
<Button disabled>Continue</Button>                                            // ❌ silent dead end, no reason
```

## 8. Figma ↔ code workflow (MCP)

Use the **Figma MCP server** to keep this component in sync with the design kit.

1. **Read the design**: `get_design_context` with `fileKey=RpN8wnLTVCQHhArDJDKuQp` and the node of the family you are changing:
   - Button (filled) `57994:2227` · tonal `58651:11237` · outline `58650:10213` · elevated `58650:9294` · text `58650:8094`
   - Use one variant node (not the whole page) to get full-fidelity code and a screenshot.
2. **Read the tokens**: `get_variable_defs` on the same node. Any color, type or radius change goes into
   `src/tokens/tokens.ts` first — never into `Button.tsx`.
3. **Implement**: translate the Figma output into this component's styled API. Do not paste the generated
   Tailwind code; do not add new props unless the Figma component has a matching property.
4. **Verify**: run `npx tsc -b`, open Storybook (`npm run storybook` → `Components/Button`), compare
   `AllVariants` against the Figma screenshot in light and dark themes.
5. **Document**: update this file and `Button.mdx` when behavior or props change.

To push a design back **into** Figma (`use_figma`), the target file must be an editable copy — the
Community kit is read-only. Load the `figma-use` skill before any write.

### Known Figma ↔ code differences (to validate)

- Figma set "Button - outline" spells its State option `Presssed` (typo). Code has no such prop; rename in Figma.
- Figma's `Show icon` defaults to **on**; in code the icon is opt-in (no `icon` prop = no icon). This is intentional:
  only add an icon when it reinforces the label.
- The Figma "Button documentation" frame mirrors this guide in sections **07 Agentic documentation** and
  **08 Code & MCP**, and each Button component set description points back to this file. Keep them in sync.

## 9. Agent checklist before finishing

- [ ] DD-2: exactly one `filled` button per action group (or none).
- [ ] DD-1: every label is a verb + object in sentence case.
- [ ] Navigation uses links; selection uses selection controls.
- [ ] DD-3: every `disabled` button has a visible reason nearby.
- [ ] No hard-coded colors, sizes or radii; only `variant` / `size` / `shape`.
- [ ] Same `size` and `shape` within each action group.
- [ ] Checked in Storybook in light and dark themes.
