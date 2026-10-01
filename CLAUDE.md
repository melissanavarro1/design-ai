# Design AI — librería React del Material 3 Design Kit

Librería de componentes React construida a partir del **Material 3 Design Kit** de Figma,
usada para diseñar pantallas directamente en código.

- Figma (fuente de verdad visual): https://www.figma.com/design/RpN8wnLTVCQHhArDJDKuQp/Material-3-Design-Kit--Community-
- La usuaria es diseñadora UX/UI, no desarrolladora: explica los cambios en lenguaje de diseño
  (variantes, tokens, espaciados), no en jerga técnica. Responde en español.

## Estructura

- `src/tokens/tokens.ts` — colores (light/dark), tipografía, radios, sombras y espaciado. Única fuente de valores.
- `src/theme/` — tema de Material UI (MUI) generado a partir de los tokens. `theme.m3.*` expone todos los tokens.
- `src/components/<Nombre>/` — un componente por carpeta: `<Nombre>.tsx` + `<Nombre>.stories.tsx`.
- `src/index.ts` — exporta todo lo que se puede usar al diseñar.
- `src/App.tsx` — área de pruebas para diseñar pantallas.

## Reglas

1. **Nunca uses valores sueltos.** Colores, tamaños de texto, radios y sombras salen siempre de
   `src/tokens/tokens.ts` (o de `theme.m3.*`). Si falta un token, agrégalo ahí primero.
2. **Al diseñar pantallas, usa solo componentes de `src/index.ts`.** Si se necesita un componente
   que no existe, créalo primero como componente de la librería (a partir de Figma) y luego úsalo.
3. **Nuevos componentes**: lee el nodo en Figma (screenshot + medidas), usa los mismos nombres de
   propiedades y valores que las variantes de Figma (por ejemplo `variant`, `size`, `shape`),
   construye sobre MUI cuando exista un equivalente y agrega una story `AllVariants` que replique
   la página de Figma. Compara visualmente con el screenshot de Figma antes de terminar.
4. Todo componente debe funcionar en tema claro y oscuro, y tener estados hover, focus, pressed y disabled.
5. Texto de interfaz en español salvo que se pida otra cosa.

## Comandos

- `npm run storybook` — catálogo de componentes en http://localhost:6006
- `npm run dev` — área de pruebas en http://localhost:5173
- `npx tsc -b` — revisar errores de tipos
