import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
import type { Preview } from '@storybook/react-vite';
import { ThemeProvider } from '../src/theme/ThemeProvider';

const preview: Preview = {
  globalTypes: {
    mode: {
      description: 'Light or dark theme',
      toolbar: { title: 'Theme', icon: 'contrast', items: ['light', 'dark'], dynamicTitle: true },
    },
  },
  initialGlobals: { mode: 'light' },
  decorators: [
    (Story, context) => (
      <ThemeProvider mode={context.globals.mode}>
        <div style={{ padding: 24 }}>
          <Story />
        </div>
      </ThemeProvider>
    ),
  ],
  parameters: {
    layout: 'fullscreen',
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
};

export default preview;
