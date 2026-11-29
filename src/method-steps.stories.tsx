import type { Meta, StoryObj } from '@storybook/react-vite';
import { MethodSteps } from './components';
const meta = {
  title: 'Patterns/Method steps',
  component: MethodSteps,
  args: {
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
          'Use for ordered procedures where sequence matters. Each step has a concise instruction and optional explanatory detail.',
      },
    },
  },
} satisfies Meta<typeof MethodSteps>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Detailed: Story = {};
export const Compact: Story = {
  args: {
    steps: [
      { title: 'Define the outcome' },
      { title: 'Establish the baseline' },
      { title: 'Evaluate the evidence' },
    ],
  },
};
