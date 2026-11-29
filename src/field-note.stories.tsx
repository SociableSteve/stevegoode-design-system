import type { Meta, StoryObj } from '@storybook/react-vite';
import { FieldNote } from './components';
const meta = {
  title: 'Patterns/Field note',
  component: FieldNote,
  args: {
    category: 'Method',
    title: 'Plan a bounded experiment',
    summary: 'Define outcome, baseline, quality and review effort.',
    href: '#method',
  },
  parameters: {
    docs: {
      description: {
        component:
          'Use in a guidance index to group a type, title and summary. Use a link only when a real destination exists; optional metadata identifies author/date.',
      },
    },
  },
} satisfies Meta<typeof FieldNote>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Linked: Story = {};
export const Preview: Story = {
  args: {
    category: 'Perspective',
    title: 'What should AI adoption achieve?',
    href: undefined,
    metadata: 'Draft',
  },
};
export const LongTitle: Story = {
  args: {
    title:
      'How should engineering leaders evaluate the total effort required to introduce and improve an existing AI-assisted workflow?',
  },
  globals: { viewport: { value: 'small', isRotated: false } },
};
