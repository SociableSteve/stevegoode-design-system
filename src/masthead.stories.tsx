import type { Meta, StoryObj } from '@storybook/react-vite';
import { Masthead } from './components';
const meta = {
  title: 'Patterns/Masthead',
  component: Masthead,
  args: {
    links: [
      { label: 'Writing', href: '#writing', current: true },
      { label: 'Resources', href: '#resources' },
    ],
  },
  parameters: {
    docs: {
      description: {
        component:
          'Use once at the top of a page. Keep the author identity consistent across domains; indicate the current location with aria-current and an underline.',
      },
    },
  },
  render: (args, context) => <Masthead {...args} domain={context.globals.domain} />,
} satisfies Meta<typeof Masthead>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Minimal: Story = { args: { links: [] } };
export const Narrow: Story = { globals: { viewport: { value: 'small', isRotated: false } } };
