# Design AI

A React component library built from the [Material 3 Design Kit](https://www.figma.com/design/RpN8wnLTVCQHhArDJDKuQp/Material-3-Design-Kit--Community-) in Figma, documented in Storybook and designed to be used by AI agents (Claude Code + Figma MCP).

- **Storybook:** https://melissanavarro1.github.io/design-ai/
- **Figma:** [Material 3 Design Kit](https://www.figma.com/design/RpN8wnLTVCQHhArDJDKuQp/Material-3-Design-Kit--Community-) (Button page → "Button documentation", sections 07 and 08)

## How Figma, code and Storybook connect

```
Figma (design source of truth)
  │  Figma MCP: read variants, tokens and docs ─────────────┐
  │  "Button documentation" → 08 Code & MCP points to code  │
  ▼                                                         ▼
GitHub repo (this library)                       Claude Code / agents
  │  src/tokens  → colors, type, shape from Figma variables
  │  src/components/<Name>/  → .tsx · .stories.tsx · .mdx · .agents.md
  │  GitHub Actions on every push to main
  ▼
Storybook (GitHub Pages)
     Docs tab: usage, do/don't, accessibility, agent guide
     Design tab: the matching Figma component, embedded
```

| Link | From → to |
|---|---|
| Figma component description + docs section 08 | Figma → code and agent guide |
| `parameters.design` in each story (Design tab) | Storybook → Figma |
| `<Name>.agents.md` | Code → Figma node IDs and MCP workflow |
| GitHub Actions (`.github/workflows/storybook.yml`) | Code → published Storybook |

## View the catalog locally

```bash
npm install
npm run storybook
```

Open http://localhost:6006 (light and dark themes in the toolbar).

## Use the library in another project

```bash
npm install github:melissanavarro1/design-ai @mui/material @emotion/react @emotion/styled @fontsource/roboto
```

```tsx
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
import { ThemeProvider, Button, TextField } from 'design-ai';

export function App() {
  return (
    <ThemeProvider mode="light">
      <TextField label="Email" supportingText="We'll never share it." />
      <Button>Save changes</Button>
    </ThemeProvider>
  );
}
```

`npm run build:lib` builds the library into `dist/` (it also runs automatically on install).

## Components

| Component | Variants | Docs |
|---|---|---|
| Button | filled, tonal, outlined, elevated, text · 5 sizes · round/square | Storybook docs + `Button.agents.md` |
| TextField | filled, outlined · label, placeholder, supporting text · leading/trailing icon · error, disabled | Storybook stories |
| Icon | Any SVG, tinted with the current theme color | — |

## Tokens

All colors, typography, corner radii and shadows live in [`src/tokens/tokens.ts`](src/tokens/tokens.ts) and come from the Figma kit's variables (M3 collection, modes "Light" and "Dark").
