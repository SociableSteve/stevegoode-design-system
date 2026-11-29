import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';
import { TextField } from './components';
const meta = {
  title: 'Controls/Text field',
  component: TextField,
  parameters: {
    docs: {
      description: {
        component:
          'Use for short single-line values. Always provide a visible label; keep hints and errors attached to their field. Native required, disabled and read-only states are supported.',
      },
    },
  },
  args: { label: 'Workflow name', placeholder: 'e.g. Review documentation' },
} satisfies Meta<typeof TextField>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {
  play: async ({ canvas, userEvent }) => {
    const field = canvas.getByRole('textbox');
    await userEvent.type(field, 'Documentation review');
    await expect(field).toHaveValue('Documentation review');
  },
};
export const WithHint: Story = { args: { hint: 'Choose an existing delivery activity.' } };
export const Invalid: Story = {
  args: { label: 'Outcome', required: true, error: 'Enter an outcome.' },
  play: async ({ canvas }) => {
    const field = canvas.getByRole('textbox');
    await expect(field).toHaveAttribute('aria-invalid', 'true');
    await expect(field).toHaveAccessibleDescription('Enter an outcome.');
  },
};
export const ReadOnly: Story = { args: { label: 'Identifier', value: 'EXP-001', readOnly: true } };
export const Disabled: Story = { args: { disabled: true } };
