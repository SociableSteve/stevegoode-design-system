import type { Meta, StoryObj } from '@storybook/react-vite';
import { ActionLink } from './components';
const meta = {
  title: 'Controls/Action link',
  component: ActionLink,
  parameters: {
    docs: {
      description: {
        component:
          'Use for navigation to an actual destination. The primary variant is reserved for a prominent navigation action; ordinary links remain underlined.',
      },
    },
  },
  args: { href: '#destination', children: 'Read the reasoning →' },
  render: (args) => (
    <>
      <ActionLink {...args} />
      <p id="destination">Example destination</p>
    </>
  ),
} satisfies Meta<typeof ActionLink>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Text: Story = { args: { variant: 'text' } };
export const Primary: Story = { args: { variant: 'primary', children: 'Explore method' } };
