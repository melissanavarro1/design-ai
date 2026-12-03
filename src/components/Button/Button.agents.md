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
| Rules | `src/components/Button/Button.rules.md` — identical to Figma section **07 Agentic documentation** (frame `60998:7245`) |
| Repository | https://github.com/melissanavarro1/design-ai |
| Storybook | https://melissanavarro1.github.io/design-ai/ |
| M3 reference | https://m3.material.io/components/buttons/overview |

## 2. Rules

**Read [`Button.rules.md`](./Button.rules.md) first.** It holds every rule (USE, EMP, CFG, DD, A11Y) with a stable
ID, how it fails and the correct code. Figma section 07 "Agentic documentation" shows the exact same text.

- Cite the ID when you flag a problem (e.g. "this dialog breaks DD-2").
- To change a rule: edit `Button.rules.md`, then paste the file into the Rules block of Figma section 07
  (text node `60999:7255`) so both stay identical. Never edit the rule text only in Figma.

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
5. **Document**: when a rule changes, edit `Button.rules.md` and paste it into Figma section 07 (see §2).

Writing to Figma (`use_figma`) needs an editable copy of the kit and the `figma-use` skill.

## 7. Agent checklist before finishing

- [ ] USE-1…4: the action is really a button (not a link, selection or missing pattern).
- [ ] EMP-1, DD-2: exactly one `filled` per action group, the rest by emphasis.
- [ ] DD-1: every label is a verb + object in sentence case.
- [ ] DD-3: every `disabled` button has a visible reason nearby.
- [ ] CFG-1, CFG-2: only props, no style overrides; same `size` and `shape` per group.
- [ ] A11Y-2: focus ring not clipped.
- [ ] Checked in Storybook in light and dark themes.
