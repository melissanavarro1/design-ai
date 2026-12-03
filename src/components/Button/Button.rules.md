## Rules

Source of truth: src/components/Button/Button.rules.md. Figma section 07 shows this exact text.
Figma names first; (code: …) gives the React equivalent.
IDs are stable: never renumber; retire an ID instead of reusing it.

### USE · Choose the right interaction (Figma section 01)

- USE-1 · A Button starts an action: create, submit, save, change, open a dialog.
- USE-2 · Going to another page or resource is a link, even when prominent.
  - Fail: a Button that navigates (code: `<Button onClick={navigate}>`).
- USE-3 · A persistent value (on/off, choice) is a checkbox, radio, switch or toggle, never a Button.
  - Fail: a Button that stays "selected".
- USE-4 · Icon-only → Icon button · main action + menu → Split button · screen-level → FAB · coordinated actions → Button group.
  - Fail: faking any of these with a Button. If one is not built yet, stop and flag it.

### EMP · Choose emphasis, not decoration (Figma section 02)

- EMP-1 · Pick the variant by importance: Filled = primary next step · Tonal = supporting · Outline = secondary or alternative · Text = cancel, dismiss, minor · Elevated = busy background only.
  - Code: `variant="filled" | "tonal" | "outlined" | "text" | "elevated"`
  - Fail: variant chosen for looks or available space.
- EMP-2 · A shadow (Elevated) never signals priority.
- EMP-3 · Never hide the key next step among several Text buttons.

### CFG · Configure the instance (Figma section 03)

- CFG-1 · Use an attached instance and change only its exposed properties (code: only the props `variant`, `size`, `shape`, `icon`, `disabled`).
  - Fail: detached, resized or recolored (code: `style`, `sx` or `className` overrides).
- CFG-2 · Same Size and Type inside an action group (code: `size`, `shape`). Default Size = Small; XSmall for dense toolbars; Medium and up only for hero or expressive moments.
- CFG-3 · Hovered / Focused / Pressed are interaction states, automatic in code. Never set them by hand.
- CFG-4 · Icon only when it reinforces the label; leading position; never instead of the label (code: `icon` prop).

### DD · Do / don't (Figma section 05)

- DD-1 · Label = verb + object, sentence case, one line.
  - Fail: "OK", "Yes", "Submit", "Click here", ALL CAPS, full sentences.
  - Code: `<Button>Save changes</Button>`
- DD-2 · Max 1 Filled button per action group; supporting = Tonal (or Outline), Cancel = Text; order low → high emphasis, primary last.
  - Fail: 2+ Filled buttons side by side.
  - Code: `<Button variant="text">Cancel</Button> <Button variant="tonal">Save draft</Button> <Button>Publish</Button>`
- DD-3 · Every Disabled button has a visible text reason or next step in the same row or directly below.
  - Fail: no text nearby, reason only in a tooltip, Disabled used as loading.
  - Code: `<Button disabled>Continue</Button>` + "Add a delivery address to continue."
- DD-4 · Related actions stay together; labels don't change between states; a destructive action that is hard to undo asks for confirmation.

### A11Y · States and accessibility (Figma section 06)

- A11Y-1 · Native button: Tab focus, Enter / Space activation, logical focus order (code: built in; never a clickable div).
- A11Y-2 · Keyboard focus indicator always visible and never clipped; leave room around the button (code: 3 px secondary outline, 2 px offset; no `overflow: hidden` at the edge).
- A11Y-3 · Accessible name includes the visible label; aria-label only to add context.
- A11Y-4 · Contrast comes from tokens (label 4.5:1, focus 3:1). Never override colors; never use color alone.
- A11Y-5 · Target at least 24 × 24 px (WCAG 2.2 AA); aim for 48 × 48 on touch; XSmall (32 px) on touch needs extra spacing.
- A11Y-6 · Disabled ≠ loading: while an action runs, block double submission and announce progress.
