import type { Meta, StoryObj } from '@storybook/react-vite';
import { TextArea } from './components';
const meta = {
  title: 'Controls/Text area',
  component: TextArea,
  parameters: {
    docs: {
      description: {
        component:
          'Use for multi-line explanations, baselines and criteria. Allow vertical resizing; provide a visible label and relevant hint or error.',
      },
    },
  },
  args: { label: 'Acceptance criteria', hint: 'Describe the quality bar.' },
} satisfies Meta<typeof TextArea>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Invalid: Story = { args: { required: true, error: 'Describe the criteria.' } };
export const Disabled: Story = { args: { disabled: true } };
