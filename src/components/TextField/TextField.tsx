import { useId, useState, type ChangeEvent, type InputHTMLAttributes, type ReactNode } from 'react';
import { alpha, styled } from '@mui/material/styles';
import { stateLayers } from '../../tokens/tokens';
import { typeStyle } from '../../theme/theme';
import { Icon } from '../Icon/Icon';
import errorIcon from '../../assets/icons/error.svg';

export type TextFieldVariant = 'filled' | 'outlined';

export type TextFieldProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'size' | 'value' | 'defaultValue'> & {
  /** Visual style (Figma: Style). */
  variant?: TextFieldVariant;
  /** Floating label. */
  label?: string;
  /** Helper text below the field (Figma: Supporting text). */
  supportingText?: string;
  /** Error state (Figma: State=Error). Colors the label, indicator and supporting text. */
  error?: boolean;
  /** Icon at the start of the field (Figma: Leading icon). */
  leadingIcon?: ReactNode;
  /** Icon at the end of the field (Figma: Trailing icon). Replaced by an error icon in the error state if omitted. */
  trailingIcon?: ReactNode;
  value?: string;
  defaultValue?: string;
  /** Field width; defaults to 210px like the Figma component. */
  width?: number | string;
  fullWidth?: boolean;
};

/** Measurements taken from the Material 3 Design Kit "Text field" page. */
const HEIGHT = 56;
const ICON_SLOT = 48;
const GAP = 4;
const PADDING_X = 16;
const FOCUS_INDICATOR = 3;

const Root = styled('div')({ position: 'relative', display: 'inline-flex', flexDirection: 'column' });

const Field = styled('div', { shouldForwardProp: (p) => p !== 'm3Variant' })<{ m3Variant: TextFieldVariant }>(
  ({ theme, m3Variant }) => {
    const c = theme.m3.colors;
    const filled = m3Variant === 'filled';
    return {
      position: 'relative',
      display: 'flex',
      alignItems: 'center',
      gap: GAP,
      height: HEIGHT,
      boxSizing: 'border-box',
      cursor: 'text',
      background: filled ? c.surfaceContainerHighest : 'transparent',
      borderRadius: filled
        ? `${theme.m3.shape.extraSmall}px ${theme.m3.shape.extraSmall}px 0 0`
        : theme.m3.shape.extraSmall,
      color: c.onSurfaceVariant,
      '--m3-indicator': filled ? c.onSurfaceVariant : c.outline,
      '--m3-label-color': c.onSurfaceVariant,
      '--m3-caret': c.primary,
      // State layer (filled only).
      '&::before': {
        content: '""',
        position: 'absolute',
        inset: 0,
        borderRadius: 'inherit',
        background: c.onSurface,
        opacity: 0,
        pointerEvents: 'none',
      },
      // Active indicator (filled) or outline (outlined). Drawn as an overlay so its width never shifts the layout.
      '&::after': {
        content: '""',
        position: 'absolute',
        pointerEvents: 'none',
        borderRadius: 'inherit',
        ...(filled
          ? { left: 0, right: 0, bottom: 0, height: 1, background: 'var(--m3-indicator)', borderRadius: 0 }
          : { inset: 0, border: '1px solid var(--m3-indicator)' }),
      },
      '&:hover': { '--m3-indicator': c.onSurface, '--m3-label-color': c.onSurfaceVariant },
      '&:hover::before': { opacity: filled ? stateLayers.hover : 0 },
      '&:focus-within': { '--m3-indicator': c.primary, '--m3-label-color': c.primary },
      '&:focus-within::after': filled ? { height: FOCUS_INDICATOR } : { borderWidth: FOCUS_INDICATOR },
      '&[data-error]': { '--m3-indicator': c.error, '--m3-label-color': c.error, '--m3-caret': c.error },
      '&[data-error]:hover': { '--m3-indicator': c.onErrorContainer },
      '&[data-error]:focus-within': { '--m3-indicator': c.error },
      '&[data-disabled]': {
        cursor: 'default',
        background: filled ? alpha(c.onSurface, 0.04) : 'transparent',
        color: alpha(c.onSurface, stateLayers.disabledContent),
        '--m3-indicator': alpha(c.onSurface, filled ? stateLayers.disabledContent : 0.12),
        '--m3-label-color': alpha(c.onSurface, stateLayers.disabledContent),
      },
      '&[data-disabled]::before': { opacity: 0 },
      '&[data-error] .m3-trailing': { color: c.error },
    };
  },
);

const IconSlot = styled('span')({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: ICON_SLOT,
  height: ICON_SLOT,
  flexShrink: 0,
  '& > svg': { width: 24, height: 24 },
});

const Content = styled('div', { shouldForwardProp: (p) => p !== 'm3Variant' })<{ m3Variant: TextFieldVariant }>(
  ({ m3Variant }) => ({
    flex: 1,
    minWidth: 0,
    alignSelf: 'stretch',
    display: 'flex',
    alignItems: m3Variant === 'filled' ? 'flex-end' : 'center',
    paddingBottom: m3Variant === 'filled' ? 8 : 0,
  }),
);

const Input = styled('input')(({ theme }) => ({
  ...typeStyle('bodyLarge'),
  width: '100%',
  height: 24,
  padding: 0,
  margin: 0,
  border: 'none',
  outline: 'none',
  background: 'transparent',
  color: theme.m3.colors.onSurface,
  caretColor: 'var(--m3-caret)',
  '&::placeholder': { color: theme.m3.colors.onSurfaceVariant, opacity: 1 },
  // With a label, the placeholder only appears once the label has floated up (on focus).
  '[data-field]:not(:focus-within) &[data-has-label]::placeholder': { opacity: 0 },
  '&:disabled': { color: alpha(theme.m3.colors.onSurface, stateLayers.disabledContent) },
}));

const Label = styled('label', { shouldForwardProp: (p) => p !== 'm3Variant' })<{ m3Variant: TextFieldVariant }>(
  ({ theme, m3Variant }) => ({
    ...typeStyle('bodyLarge'),
    position: 'absolute',
    zIndex: 1, // Above the outline, so the floating label "cuts" the border.
    top: (HEIGHT - 24) / 2,
    left: 'var(--content-start)',
    maxWidth: 'calc(100% - var(--content-start) - 16px)',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
    color: 'var(--m3-label-color)',
    pointerEvents: 'none',
    transition: 'top 150ms, left 150ms, font-size 150ms, line-height 150ms, letter-spacing 150ms',
    // Floating position: when the field has a value or focus.
    '&[data-floating], [data-field]:focus-within > &': {
      ...typeStyle('bodySmall'),
      ...(m3Variant === 'filled'
        ? { top: 8 }
        : {
            top: -8,
            left: PADDING_X - 4,
            paddingInline: 4,
            background: theme.m3.colors.surface,
          }),
    },
  }),
);

const SupportingText = styled('div')(({ theme }) => ({
  ...typeStyle('bodySmall'),
  padding: `4px ${PADDING_X}px 0`,
  color: theme.m3.colors.onSurfaceVariant,
  '&[data-error]': { color: theme.m3.colors.error },
  '&[data-disabled]': { color: alpha(theme.m3.colors.onSurface, stateLayers.disabledContent) },
}));

/**
 * Material 3 text field.
 * Figma: Material 3 Design Kit → "Text field" page.
 */
export function TextField({
  variant = 'filled',
  label,
  supportingText,
  error = false,
  disabled = false,
  leadingIcon,
  trailingIcon,
  value,
  defaultValue,
  onChange,
  placeholder,
  width = 210,
  fullWidth = false,
  id,
  className,
  ...inputProps
}: TextFieldProps) {
  const autoId = useId();
  const inputId = id ?? autoId;
  const supportId = `${inputId}-support`;
  const [innerValue, setInnerValue] = useState(defaultValue ?? '');
  const currentValue = value ?? innerValue;
  const trailing = trailingIcon ?? (error ? <Icon src={errorIcon} /> : undefined);
  const contentStart = leadingIcon ? ICON_SLOT + GAP : PADDING_X;

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (value === undefined) setInnerValue(e.target.value);
    onChange?.(e);
  };

  return (
    <Root className={className} style={{ width: fullWidth ? '100%' : width }}>
      <Field
        data-field
        m3Variant={variant}
        data-error={error || undefined}
        data-disabled={disabled || undefined}
        style={{
          paddingLeft: leadingIcon ? 0 : PADDING_X,
          paddingRight: trailing ? 0 : PADDING_X,
          ['--content-start' as string]: `${contentStart}px`,
        }}
      >
        {leadingIcon && <IconSlot>{leadingIcon}</IconSlot>}
        <Content m3Variant={variant}>
          <Input
            {...inputProps}
            id={inputId}
            value={currentValue}
            onChange={handleChange}
            disabled={disabled}
            placeholder={placeholder}
            data-has-label={label ? true : undefined}
            aria-invalid={error || undefined}
            aria-describedby={supportingText ? supportId : undefined}
          />
        </Content>
        {label && (
          <Label htmlFor={inputId} m3Variant={variant} data-floating={currentValue ? true : undefined}>
            {label}
          </Label>
        )}
        {trailing && <IconSlot className="m3-trailing">{trailing}</IconSlot>}
      </Field>
      {supportingText && (
        <SupportingText id={supportId} data-error={error || undefined} data-disabled={disabled || undefined}>
          {supportingText}
        </SupportingText>
      )}
    </Root>
  );
}
