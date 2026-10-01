import type { ReactNode } from 'react';
import { ButtonBase, type ButtonBaseProps } from '@mui/material';
import { alpha, styled } from '@mui/material/styles';
import { stateLayers, type TypeRole } from '../../tokens/tokens';
import { typeStyle } from '../../theme/theme';

export type ButtonVariant = 'filled' | 'tonal' | 'outlined' | 'elevated' | 'text';
export type ButtonSize = 'xsmall' | 'small' | 'medium' | 'large' | 'xlarge';
export type ButtonShape = 'round' | 'square';

export type ButtonProps = Omit<ButtonBaseProps, 'children'> & {
  /** Estilo visual (Figma: Style). */
  variant?: ButtonVariant;
  /** Tamaño (Figma: Size). */
  size?: ButtonSize;
  /** Forma de las esquinas (Figma: Shape). */
  shape?: ButtonShape;
  /** Icono opcional a la izquierda del texto. */
  icon?: ReactNode;
  children: ReactNode;
};

/** Medidas por tamaño, tomadas del Material 3 Design Kit. */
const sizes: Record<
  ButtonSize,
  { height: number; paddingX: number; iconSize: number; gap: number; type: TypeRole; squareRadius: number; outline: number }
> = {
  xsmall: { height: 32, paddingX: 12, iconSize: 20, gap: 4, type: 'labelLarge', squareRadius: 12, outline: 1 },
  small: { height: 40, paddingX: 16, iconSize: 20, gap: 8, type: 'labelLarge', squareRadius: 12, outline: 1 },
  medium: { height: 56, paddingX: 24, iconSize: 24, gap: 8, type: 'titleMedium', squareRadius: 16, outline: 1 },
  large: { height: 96, paddingX: 48, iconSize: 32, gap: 12, type: 'headlineSmall', squareRadius: 28, outline: 2 },
  xlarge: { height: 136, paddingX: 64, iconSize: 40, gap: 16, type: 'headlineLarge', squareRadius: 28, outline: 3 },
};

const Root = styled(ButtonBase, {
  shouldForwardProp: (p) => p !== 'm3Variant' && p !== 'm3Size' && p !== 'm3Shape',
})<{ m3Variant: ButtonVariant; m3Size: ButtonSize; m3Shape: ButtonShape }>(({ theme, m3Variant, m3Size, m3Shape }) => {
  const c = theme.m3.colors;
  const s = sizes[m3Size];

  const variantStyles = {
    filled: { background: c.primary, color: c.onPrimary, border: 'none', shadow: theme.m3.elevation[0], hoverShadow: theme.m3.elevation[1] },
    tonal: { background: c.secondaryContainer, color: c.onSecondaryContainer, border: 'none', shadow: theme.m3.elevation[0], hoverShadow: theme.m3.elevation[1] },
    outlined: { background: 'transparent', color: c.onSurfaceVariant, border: `${s.outline}px solid ${c.outlineVariant}`, shadow: theme.m3.elevation[0], hoverShadow: theme.m3.elevation[0] },
    elevated: { background: c.surfaceContainerLow, color: c.primary, border: 'none', shadow: theme.m3.elevation[1], hoverShadow: theme.m3.elevation[2] },
    text: { background: 'transparent', color: c.primary, border: 'none', shadow: theme.m3.elevation[0], hoverShadow: theme.m3.elevation[0] },
  }[m3Variant];

  return {
    ...typeStyle(s.type),
    position: 'relative',
    overflow: 'hidden',
    boxSizing: 'border-box',
    height: s.height,
    paddingInline: m3Variant === 'text' && m3Size === 'small' ? 12 : s.paddingX,
    gap: s.gap,
    borderRadius: m3Shape === 'round' ? theme.m3.shape.full : s.squareRadius,
    background: variantStyles.background,
    color: variantStyles.color,
    border: variantStyles.border,
    boxShadow: variantStyles.shadow,
    transition: 'box-shadow 150ms, border-radius 150ms',
    '& .m3-icon': { display: 'inline-flex', fontSize: s.iconSize, width: s.iconSize, height: s.iconSize },
    '& .m3-icon > svg': { width: '100%', height: '100%' },
    // State layer: capa del color del contenido encima del fondo.
    '&::before': {
      content: '""',
      position: 'absolute',
      inset: 0,
      background: 'currentColor',
      opacity: 0,
      transition: 'opacity 150ms',
      pointerEvents: 'none',
    },
    '&:hover': { boxShadow: variantStyles.hoverShadow },
    '&:hover::before': { opacity: stateLayers.hover },
    '&.Mui-focusVisible': { outline: `3px solid ${c.secondary}`, outlineOffset: 2 },
    '&.Mui-focusVisible::before': { opacity: stateLayers.focus },
    '&:active::before': { opacity: stateLayers.pressed },
    // Al presionar, las esquinas se vuelven un poco más cuadradas (M3 Expressive).
    '&:active': { borderRadius: s.squareRadius / 1.5 },
    '&.Mui-disabled': {
      color: alpha(c.onSurface, stateLayers.disabledContent),
      background: m3Variant === 'text' || m3Variant === 'outlined' ? 'transparent' : alpha(c.onSurface, stateLayers.disabledContainer),
      borderColor: m3Variant === 'outlined' ? alpha(c.onSurface, stateLayers.disabledContainer) : undefined,
      boxShadow: 'none',
    },
  };
});

/**
 * Botón de Material 3.
 * Figma: Material 3 Design Kit → página "Buttons".
 */
export function Button({ variant = 'filled', size = 'small', shape = 'round', icon, children, ...rest }: ButtonProps) {
  return (
    <Root m3Variant={variant} m3Size={size} m3Shape={shape} {...rest}>
      {icon && <span className="m3-icon" aria-hidden>{icon}</span>}
      {children}
    </Root>
  );
}
