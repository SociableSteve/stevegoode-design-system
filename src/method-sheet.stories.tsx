import type { Meta, StoryObj } from '@storybook/react-vite';
import { MethodSheet, RelatedWork } from './components';
const meta = {
  title: 'Patterns/Method sheet',
  component: MethodSheet,
  args: {
    title: 'Plan an experiment',
    steps: [
      { title: 'Define the outcome', detail: 'Describe the change you want to see.' },
      { title: 'Establish the baseline', detail: 'Include review and rework.' },
      { title: 'Evaluate the evidence', detail: 'Compare against acceptance criteria.' },
    ],
  },
  parameters: {
    docs: {
      description: {
        component:
          'Use for a reusable procedure. Include prerequisites, steps, output and review criteria where applicable; retain useful content in print.',
      },
    },
  },
} satisfies Meta<typeof MethodSheet>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const WithRelatedWork: Story = {
  args: {
    children: (
      <>
        <RelatedWork href="#rationale">Read the rationale →</RelatedWork>
        <p id="rationale">Example rationale.</p>
      </>
    ),
  },
};
