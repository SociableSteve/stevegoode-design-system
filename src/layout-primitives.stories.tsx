import type { Meta, StoryObj } from '@storybook/react-vite';
import { Container, Eyebrow, Section, Split } from './components';
const meta = {
  title: 'Foundations/Layout primitives',
  parameters: {
    docs: {
      description: {
        component:
          'Container sets the shared page rail; Split uses the common main/support grid and stacks in document order on narrow screens; Section groups content using contextual vertical spacing.',
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const ContainerRail: Story = {
  render: () => (
    <Container>
      <div className="sg-demo">
        <Eyebrow>Container</Eyebrow>
        <h2>Shared alignment rail</h2>
      </div>
    </Container>
  ),
};
export const MainAndSupport: Story = {
  render: () => (
    <Container>
      <Section>
        <Split aside={<p>Supporting evidence and context.</p>}>
          <h2>Primary content</h2>
          <p>Starts at the shared alignment rail.</p>
        </Split>
      </Section>
    </Container>
  ),
};
export const Narrow: Story = {
  ...MainAndSupport,
  globals: { viewport: { value: 'small', isRotated: false } },
};
