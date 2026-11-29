import type { Meta, StoryObj } from '@storybook/react-vite';
import { DecisionLens } from './components';
const meta = {
  title: 'Patterns/Decision lens',
  component: DecisionLens,
  args: {
    decision: 'Which workflow is worth testing with AI?',
    prerequisites: 'An agreed workflow and acceptance criteria.',
    outcome: 'A bounded experiment plan.',
  },
  parameters: {
    docs: {
      description: {
        component:
          'Use near the start of an actionable guide. Frame a concrete decision, necessary conditions and useful output; omit unsupported claims.',
      },
    },
  },
} satisfies Meta<typeof DecisionLens>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Complete: Story = {};
export const QuestionOnly: Story = { args: { prerequisites: undefined, outcome: undefined } };
