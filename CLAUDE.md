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
- `src/components/<Name>/` — one component per folder: `<Name>.tsx` + `<Name>.stories.tsx`.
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

## Commands

- `npm run storybook` — component catalog at http://localhost:6006
- `npm run dev` — playground at http://localhost:5173
- `npx tsc -b` — check for type errors
