import type { Meta, StoryObj } from '@storybook/react-vite';
import { EvidenceMargin, RevisionTrace } from './components';
const meta = {
  title: 'Patterns/Evidence margin',
  component: EvidenceMargin,
  args: {
    kind: 'Proposed method',
    context: 'Illustrative specimen, not a measured finding.',
    limitations: 'No independent trials or measured outcomes.',
  },
  parameters: {
    docs: {
      description: {
        component:
          'Use beside important claims to disclose evidence type, context, sources and limitations. Never use colour alone as a reliability signal.',
      },
    },
  },
} satisfies Meta<typeof EvidenceMargin>;
export default meta;
type Story = StoryObj<typeof meta>;
export const ProposedMethod: Story = {
  args: { revision: <RevisionTrace updated="2026-11-29" change="Initial design example." /> },
};
export const ExternalFinding: Story = {
  args: {
    kind: 'External finding',
    context: 'Accessibility requirements are defined in WCAG 2.2.',
    limitations: 'This example identifies the standard; conformance requires evaluation.',
    source: { label: 'WCAG 2.2', href: 'https://www.w3.org/TR/WCAG22/' },
  },
};
export const Opinion: Story = {
  args: {
    kind: 'Opinion',
    context: 'Review effort should be visible in evaluation.',
    limitations: 'Author judgement, not an experiment result.',
  },
};
