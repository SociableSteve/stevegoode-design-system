import type { Meta, StoryObj } from '@storybook/react-vite';
import { RevisionTrace } from './components';
const meta = {
  title: 'Patterns/Revision trace',
  component: RevisionTrace,
  parameters: {
    docs: {
      description: {
        component:
          'Record publication, substantive updates and actual review dates separately. Use ISO dates; do not imply that a review validates a method.',
      },
    },
  },
} satisfies Meta<typeof RevisionTrace>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Updated: Story = {
  args: { updated: '2026-11-29', change: 'Initial design example.' },
};
export const FullHistory: Story = {
  args: {
    published: '2026-11-20',
    updated: '2026-11-25',
    reviewed: '2026-11-29',
    change: 'Illustrative revision metadata.',
  },
};
