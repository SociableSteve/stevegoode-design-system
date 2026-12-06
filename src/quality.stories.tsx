import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';
import {
  ActionLink,
  Button,
  DecisionLens,
  EvidenceMargin,
  Notice,
  Split,
  TextField,
} from './components';

const meta = {
  title: 'Quality/Theme and viewport matrix',
  parameters: {
    docs: {
      description: {
        component:
          'Fixed theme and viewport combinations for repeatable review. Open each Canvas to run the interaction assertions and Accessibility addon scan. The matrix exercises representative controls, text, links and evidence patterns; it is not a full WCAG audit.',
      },
    },
  },
  render: () => (
    <main className="sg-stack">
      <h1>Review an engineering workflow</h1>
      <Split
        aside={
          <EvidenceMargin
            kind="Proposed method"
            context="A review fixture."
            limitations="No measured findings."
          />
        }
      >
        <div className="sg-stack">
          <DecisionLens decision="Which workflow is worth testing?" />
          <Notice kind="caution">Review the applicable constraints.</Notice>
          <TextField label="Workflow" hint="Use an existing workflow." />
          <TextField label="Outcome" error="Enter an outcome." />
          <div className="sg-actions">
            <Button>Check draft</Button>
            <Button variant="secondary">Reset</Button>
            <ActionLink href="#next">Next step</ActionLink>
          </div>
          <p id="next">Next step</p>
        </div>
      </Split>
    </main>
  ),
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
const verify: NonNullable<Story['play']> = async ({ canvas, canvasElement }) => {
  await expect(canvas.getByRole('heading', { level: 1 })).toBeVisible();
  await expect(canvas.getByRole('textbox', { name: 'Outcome' })).toHaveAccessibleDescription(
    'Enter an outcome.',
  );
  const root = canvasElement.ownerDocument.documentElement;
  await expect(root.scrollWidth).toBeLessThanOrEqual(root.clientWidth + 1);
};
export const AiLight: Story = {
  globals: { domain: 'ai', appearance: 'light', viewport: { value: 'desktop', isRotated: false } },
  play: verify,
};
export const AiDark: Story = {
  globals: { domain: 'ai', appearance: 'dark', viewport: { value: 'small', isRotated: false } },
  play: verify,
};
export const EngineerLight: Story = {
  globals: {
    domain: 'engineer',
    appearance: 'light',
    viewport: { value: 'mobile', isRotated: false },
  },
  play: verify,
};
export const EngineerDark: Story = {
  globals: {
    domain: 'engineer',
    appearance: 'dark',
    viewport: { value: 'desktop', isRotated: false },
  },
  play: verify,
};
export const DevLight: Story = {
  globals: { domain: 'dev', appearance: 'light', viewport: { value: 'tablet', isRotated: false } },
  play: verify,
};
export const DevDark: Story = {
  globals: { domain: 'dev', appearance: 'dark', viewport: { value: 'mobile', isRotated: false } },
  play: verify,
};
