import type { ReactNode } from 'react';
import { styled } from '@mui/material/styles';
import { ThemeProvider } from '../theme/ThemeProvider';
import { typeStyle } from '../theme/theme';

/** Live preview area for docs pages, themed with the M3 tokens. */
export function Preview({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider>
      <PreviewBox>{children}</PreviewBox>
    </ThemeProvider>
  );
}

const PreviewBox = styled('div')(({ theme }) => ({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  gap: 12,
  padding: 24,
  margin: '16px 0',
  borderRadius: theme.m3.shape.medium,
  background: theme.m3.colors.surfaceContainerLow,
}));

type GuidanceProps = { title: string; children: ReactNode; example: ReactNode };

/** A "Do" card: a recommended usage with a live example. */
export function Do(props: GuidanceProps) {
  return <Guidance kind="do" {...props} />;
}

/** A "Don't" card: a discouraged usage with a live example. */
export function Dont(props: GuidanceProps) {
  return <Guidance kind="dont" {...props} />;
}

function Guidance({ kind, title, children, example }: GuidanceProps & { kind: 'do' | 'dont' }) {
  return (
    <ThemeProvider>
      <Card data-kind={kind}>
        <Tag>{kind === 'do' ? 'DO' : 'DON’T'}</Tag>
        <Example>{example}</Example>
        <Title>{title}</Title>
        <Body>{children}</Body>
      </Card>
    </ThemeProvider>
  );
}

/** Two guidance cards side by side. */
export const GuidancePair = styled('div')({
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
  gap: 24,
  margin: '16px 0 32px',
});

const Card = styled('div')(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  gap: 12,
  '--m3-guidance-color': theme.m3.colors.primary,
  '&[data-kind="dont"]': { '--m3-guidance-color': theme.m3.colors.error },
}));

const Tag = styled('span')({
  ...typeStyle('labelMedium'),
  color: 'var(--m3-guidance-color)',
  borderTop: '3px solid var(--m3-guidance-color)',
  paddingTop: 8,
});

const Example = styled('div')(({ theme }) => ({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  gap: 12,
  minHeight: 112,
  boxSizing: 'border-box',
  padding: 24,
  borderRadius: theme.m3.shape.medium,
  background: theme.m3.colors.surfaceContainerLow,
}));

const Title = styled('span')(({ theme }) => ({ ...typeStyle('titleMedium'), color: theme.m3.colors.onSurface }));

const Body = styled('span')(({ theme }) => ({ ...typeStyle('bodyMedium'), color: theme.m3.colors.onSurfaceVariant }));
