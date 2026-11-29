import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { expect } from 'storybook/test';
import { AppearanceSelect, Theme } from './components';
import type { Appearance } from './components';
function Demo() {
  const [appearance, setAppearance] = useState<Appearance>('system');
  return (
    <Theme appearance={appearance}>
      <div className="sg-demo">
        <AppearanceSelect value={appearance} onChange={setAppearance} />
        <p>Preview of the native appearance control.</p>
      </div>
    </Theme>
  );
}
const meta = {
  title: 'Controls/Appearance select',
  component: AppearanceSelect,
  parameters: {
    docs: {
      description: {
        component:
          'Use for changing colour mode independently of domain. The host owns state and preference persistence.',
      },
    },
  },
  render: () => <Demo />,
  args: { value: 'system', onChange: () => {} },
} satisfies Meta<typeof AppearanceSelect>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Interactive: Story = {
  play: async ({ canvas, userEvent }) => {
    const select = canvas.getByRole('combobox');
    await userEvent.selectOptions(select, 'light');
    await expect(select).toHaveValue('light');
    await userEvent.selectOptions(select, 'dark');
    await expect(select).toHaveValue('dark');
    await userEvent.selectOptions(select, 'system');
    await expect(select).toHaveValue('system');
  },
};
