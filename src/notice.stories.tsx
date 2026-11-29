import type { Meta, StoryObj } from '@storybook/react-vite';
import { Notice } from './components';
const meta = {
  title: 'Patterns/Notice',
  component: Notice,
  args: { children: 'Use an existing workflow to establish a comparable baseline.' },
  parameters: {
    docs: {
      description: {
        component:
          'Use sparingly for contextual instructions or limitations. Cautions have a text label as well as a different semantic colour.',
      },
    },
  },
} satisfies Meta<typeof Notice>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Information: Story = { args: { kind: 'info' } };
export const Caution: Story = {
  args: {
    kind: 'caution',
    children: 'Illustrative method only. No productivity gains have been demonstrated.',
  },
};
