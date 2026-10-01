import { styled } from '@mui/material/styles';

export type IconProps = {
  /** URL of an SVG icon (e.g. `import searchIcon from '../assets/icons/search.svg'`). */
  src: string;
  /** Size in px. */
  size?: number;
  className?: string;
};

const Root = styled('span')({
  display: 'inline-block',
  flexShrink: 0,
  backgroundColor: 'currentColor',
  maskRepeat: 'no-repeat',
  maskPosition: 'center',
  maskSize: 'contain',
});

/**
 * Renders an SVG icon in the current text color, so it follows the theme
 * (light/dark, error, disabled) regardless of the color baked into the file.
 */
export function Icon({ src, size = 24, className }: IconProps) {
  return <Root aria-hidden className={className} style={{ width: size, height: size, maskImage: `url("${src}")` }} />;
}
