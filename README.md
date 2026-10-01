# Design AI

A React component library based on the [Material 3 Design Kit](https://www.figma.com/design/RpN8wnLTVCQHhArDJDKuQp/Material-3-Design-Kit--Community-) in Figma, built for designing screens with Claude Code.

## How to view it

```bash
npm install
npm run storybook
```

Open http://localhost:6006 to browse the component catalog, in light and dark themes.

## Components

| Component | Variants | Status |
|---|---|---|
| Button | filled, tonal, outlined, elevated, text · 5 sizes · round/square | ✅ |
| TextField | filled, outlined · label, placeholder, supporting text · leading/trailing icon · error, disabled | ✅ |
| Icon | Any SVG, tinted with the current theme color | ✅ |

## Tokens

All colors, typography, corner radii and shadows live in [`src/tokens/tokens.ts`](src/tokens/tokens.ts) and come from the Figma kit's variables.
