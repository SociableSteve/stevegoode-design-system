import type { Meta, StoryObj } from '@storybook/react-vite';
import { Container, Eyebrow } from './components';

const meta = {
  title: 'Foundations/Design tokens',
  parameters: {
    docs: {
      description: {
        component:
          'Engineering rigour, human clarity. Use the Domain and Appearance toolbar selectors to explore the six light/dark combinations.',
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Colour: Story = {
  render: () => (
    <Container>
      <div className="sg-demo sg-stack">
        <h2>Semantic colour</h2>
        <div className="sg-tokens">
          {[
            'canvas',
            'surface',
            'ink',
            'muted',
            'accent',
            'ai',
            'engineer',
            'dev',
            'on-accent',
            'rule',
            'control',
            'caution',
          ].map((token) => (
            <div className="sg-token" key={token}>
              <div className="sg-token-sample" style={{ background: `var(--${token})` }} />
              <code>--{token}</code>
            </div>
          ))}
        </div>
      </div>
    </Container>
  ),
};
export const Typography: Story = {
  render: () => (
    <Container>
      <div className="sg-demo sg-stack">
        <Eyebrow>Technical competency</Eyebrow>
        <h1>Engineering rigour, human clarity.</h1>
        <h2>Section heading</h2>
        <h3>Task subheading</h3>
        <p className="sg-reading">
          Readable technical explanation with a deliberate measure, clear hierarchy and consistent
          spacing. Evidence and practice belong together.
        </p>
        <p className="sg-meta">Supporting metadata · 29 November 2026</p>
        <p>
          <code>experiment.v0.1</code>
        </p>
      </div>
    </Container>
  ),
};
export const Spacing: Story = {
  render: () => (
    <Container>
      <div className="sg-demo sg-stack">
        <h2>Spacing and rhythm</h2>
        {[4, 8, 12, 16, 24, 32, 48, 64, 96].map((value, i) => (
          <div key={value}>
            <code>
              --space-{i + 1} · {value}px equivalent
            </code>
            <div className="sg-spacing-sample" style={{ width: `var(--space-${i + 1})` }} />
          </div>
        ))}
      </div>
    </Container>
  ),
};
