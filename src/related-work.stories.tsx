import type { Meta, StoryObj } from '@storybook/react-vite';
import { RelatedWork } from './components';
const meta = {
  title: 'Patterns/Related work',
  component: RelatedWork,
  args: { href: '#rationale', children: 'Read the rationale →' },
  render: (args) => (
    <>
      <RelatedWork {...args} />
      <p id="rationale">Example rationale.</p>
    </>
  ),
  parameters: {
    docs: {
      description: {
        component:
          'Use to offer a meaningful next step, not generic recommendations. Describe the relationship to the current resource.',
      },
    },
  },
} satisfies Meta<typeof RelatedWork>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Rationale: Story = {};
export const Application: Story = { args: { children: 'Apply the method →' } };
