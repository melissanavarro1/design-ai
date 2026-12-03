# Design AI — React library from the Material 3 Design Kit

A React component library built from the **Material 3 Design Kit** in Figma,
used to design screens directly in code.

- Figma (visual source of truth): https://www.figma.com/design/RpN8wnLTVCQHhArDJDKuQp/Material-3-Design-Kit--Community-
- The user is a UX/UI designer, not a developer: explain changes in design language
  (variants, tokens, spacing), not technical jargon.
- **Language**: always talk to the user in **Spanish**. Everything in the project (code, comments,
  docs, instructions, UI copy, commit messages) is written in **English**.

## Structure

- `src/tokens/tokens.ts` — colors (light/dark), typography, corner radii, shadows and spacing. The single source of values.
- `src/theme/` — Material UI (MUI) theme generated from the tokens. `theme.m3.*` exposes every token.
- `src/components/<Name>/` — one component per folder:
  - `<Name>.tsx` — the component.
  - `<Name>.stories.tsx` — Storybook stories (`Playground`, `AllVariants`…).
  - `<Name>.mdx` — human docs page in Storybook (usage, emphasis, anatomy, do/don't, accessibility, code).
  - `<Name>.agents.md` — **agent guide**: when to use it, props contract, Figma ↔ code mapping, MCP workflow,
    anti-patterns and a checklist. Rendered inside the `.mdx` page, so humans and agents read the same text.
- `src/docs/DocBlocks.tsx` — helpers for docs pages (`Preview`, `Do`, `Dont`, `GuidancePair`).
- `src/index.ts` — exports everything available when designing.
- `src/App.tsx` — playground for designing screens.

## Rules

1. **Never use hard-coded values.** Colors, font sizes, radii and shadows always come from
   `src/tokens/tokens.ts` (or `theme.m3.*`). If a token is missing, add it there first.
2. **When designing screens, use only components exported from `src/index.ts`.** If a component
   is missing, first build it as a library component (from Figma), then use it.
3. **New components**: read the node in Figma (screenshot + measurements), use the same property
   names and values as the Figma variants (e.g. `variant`, `size`, `shape`), build on MUI when an
   equivalent exists, and add an `AllVariants` story that mirrors the Figma page. Compare visually
   against the Figma screenshot before finishing.
4. Every component must work in light and dark themes and have hover, focus, pressed and disabled states.
5. **Before using a component in a screen, read its `<Name>.rules.md` and `<Name>.agents.md`** and follow their rules and checklist.
6. **Every component ships with docs**: a `<Name>.mdx` page and a `<Name>.agents.md` guide (use the Button
   ones as the template). Base the content on the component's documentation in Figma when it exists.
   Follow `src/docs/component-docs-template.md`: every rule has a stable ID (USE, EMP, CFG, DD, A11Y), is written
   once in `<Name>.rules.md` (Figma section 07 "Agentic documentation" shows the identical text), and human sections only point to
   it with the "Docs / Agent rule tag" component. Cite rule IDs when reviewing a screen.

## Figma & MCP

- File key: `RpN8wnLTVCQHhArDJDKuQp`. Node IDs for each component live in its `<Name>.agents.md`.
- Read: `get_design_context` on a **single variant node** (a whole page returns sparse metadata), plus
  `get_variable_defs` for tokens. Load the `figma-design-to-code` skill first.
- Write: only to an editable copy of the kit (the Community file is read-only). Load the `figma-use` skill
  before any `use_figma` call.
- The user's main Figma team ("meli vip") is on the Professional plan with a Full seat; other teams are Starter.
  Keep the kit file in "meli vip" for higher MCP rate limits, and still prefer one precise call over many.
- Code Connect requires an Organization or Enterprise plan, so the Figma ↔ code link is kept manually: the
  "08 Code & MCP" docs section, component descriptions, `<Name>.agents.md` and the Storybook Design tab.

## Commands

- `npm run storybook` — component catalog at http://localhost:6006
- `npm run dev` — playground at http://localhost:5173
- `npx tsc -b` — check for type errors
- `npm run build:lib` — build the installable library into `dist/` (React, MUI and Emotion are peer dependencies)
- `npm run build-storybook` — static Storybook (published to GitHub Pages by `.github/workflows/storybook.yml`)

## Library rules

- Everything a consumer can use must be exported from `src/index.ts`.
- The library never loads fonts or global CSS; apps load Roboto themselves (see README).
- Every story file sets `parameters.design` to the component's Figma node (Storybook "Design" tab).
