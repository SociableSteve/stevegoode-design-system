import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';
import { ExamplePlanner } from './components';
const meta = {
  title: 'Patterns/Example planner',
  component: ExamplePlanner,
  parameters: {
    docs: {
      description: {
        component:
          'In-memory demonstration of form composition, validation and reset. Not a production planner; no input is submitted or persisted.',
      },
    },
  },
} satisfies Meta<typeof ExamplePlanner>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const ValidationAndReset: Story = {
  play: async ({ canvas, userEvent }) => {
    const outcome = canvas.getByRole('textbox', { name: 'Desired outcome' });
    const baseline = canvas.getByRole('textbox', { name: 'Current baseline' });
    const check = canvas.getByRole('button', { name: 'Check draft' });
    const reset = canvas.getByRole('button', { name: 'Reset' });
    await userEvent.click(check);
    await expect(outcome).toHaveAccessibleDescription('Enter an outcome.');
    await expect(baseline).toHaveAttribute('aria-invalid', 'true');
    await userEvent.type(outcome, 'Reduce documentation review effort');
    await userEvent.type(baseline, 'Review takes 30 minutes');
    await userEvent.click(check);
    await expect(canvas.getByRole('status')).toHaveTextContent(
      'Draft has the required example fields.',
    );
    await expect(outcome).not.toHaveAttribute('aria-invalid');
    await userEvent.click(reset);
    await expect(outcome).toHaveValue('');
    await expect(baseline).toHaveValue('');
    await expect(canvas.getByRole('status')).toBeEmptyDOMElement();
  },
};
