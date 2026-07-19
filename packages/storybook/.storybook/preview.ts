import type { Preview } from '@storybook/web-components-vite';
import { defineCustomElements } from '@anyware/core/loader';
import '@anyware/core/global.css';

// Registers every Anyware custom element once, globally, so any story
// can reference tags like <anyware-button> without a per-file import.
// This is the same registration step React/Vue/Svelte consumers use --
// Storybook here is exercising the real Custom Elements, not a
// framework-specific reimplementation.
defineCustomElements();

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
  globalTypes: {
    theme: {
      description: 'Anyware theme',
      toolbar: {
        title: 'Theme',
        icon: 'circlehollow',
        items: [
          { value: 'light', title: 'Light' },
          { value: 'dark', title: 'Dark' },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: {
    theme: 'light',
  },
  decorators: [
    (story, context) => {
      document.documentElement.dataset.theme = context.globals.theme;
      document.body.style.background = 'var(--anyware-color-background)';
      document.body.style.color = 'var(--anyware-color-foreground)';
      return story();
    },
  ],
};

export default preview;
