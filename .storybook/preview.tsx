import type { Preview } from '@storybook/react-vite';
import { Theme } from '../src';
import '../src/styles.css';

const preview: Preview = {
  globalTypes: {
    domain: {
      description: 'Domain theme',
      toolbar: { title: 'Domain', items: ['ai', 'engineer', 'dev'], dynamicTitle: true },
    },
    appearance: {
      description: 'Colour mode',
      toolbar: { title: 'Appearance', items: ['system', 'light', 'dark'], dynamicTitle: true },
    },
  },
  initialGlobals: { domain: 'ai', appearance: 'system' },
  decorators: [
    (Story, context) => {
      const page = context.title.startsWith('Layouts/');
      const full = page || context.title.startsWith('Quality/');
      return (
        <Theme
          domain={context.globals.domain}
          appearance={context.globals.appearance}
          fullHeight={context.viewMode === 'story' && full}
        >
          {page || context.title.startsWith('Foundations/') ? (
            <Story />
          ) : (
            <div className="sg-story">
              <Story />
            </div>
          )}
        </Theme>
      );
    },
  ],
  parameters: {
    layout: 'fullscreen',
    a11y: { test: 'error' },
    viewport: {
      options: {
        small: {
          name: 'Small mobile (320px)',
          styles: { width: '320px', height: '800px' },
          type: 'mobile',
        },
        mobile: {
          name: 'Mobile (390px)',
          styles: { width: '390px', height: '844px' },
          type: 'mobile',
        },
        tablet: {
          name: 'Tablet (768px)',
          styles: { width: '768px', height: '1024px' },
          type: 'tablet',
        },
        desktop: {
          name: 'Desktop (1280px)',
          styles: { width: '1280px', height: '900px' },
          type: 'desktop',
        },
      },
    },
    options: {
      storySort: { order: ['Foundations', 'Controls', 'Patterns', 'Layouts', 'Quality'] },
    },
  },
  tags: ['autodocs'],
};
export default preview;
