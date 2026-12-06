import type { Meta, StoryObj } from '@storybook/react-vite';
import {
  Container,
  DecisionLens,
  EvidenceMargin,
  Eyebrow,
  KnowledgeHome,
  Masthead,
  Split,
  ExamplePlanner,
  Notice,
  RelatedWork,
} from './components';
import type { Domain } from './components';
import { expect } from 'storybook/test';

const meta = {
  title: 'Layouts/Representative pages',
  parameters: {
    docs: {
      description: {
        component:
          'Illustrative composition studies only. These stories do not publish content or commit to a production application.',
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
const links = [
  { label: 'Start here', href: '#start-here' },
  { label: 'Topics', href: '#topics' },
  { label: 'Contributions', href: '#contributions' },
];
const evidence = (
  <EvidenceMargin
    kind="Proposed method"
    context="Illustrative design example."
    limitations="No independent reader trials or measured results."
  />
);
export const Home: Story = {
  render: (_, context) => (
    <>
      <nav aria-label="Skip navigation">
        <a className="sg-skip" href="#main">
          Skip to content
        </a>
      </nav>
      <Masthead domain={context.globals.domain as Domain} homeHref="#main" links={links} />
      <Container>
        <main id="main">
          <KnowledgeHome
            eyebrow="Engineering practice · Perspectives and practice"
            title="Building effective engineering organisations."
            introduction="Perspectives and practical methods for leaders improving delivery and developing teams."
            author="I work across technical leadership, software delivery and engineering capability."
            featured={{
              category: 'Perspective · Illustrative',
              title: 'Activity is not value',
              summary: 'Understand the system, not just its output.',
              href: '#contributions',
            }}
            topics={[
              {
                title: 'Delivery effectiveness',
                summary: 'Understand constraints and flow.',
                href: '#contributions',
              },
              { title: 'Technical leadership', summary: 'Develop judgement and capability.' },
            ]}
            contributions={[
              {
                category: 'Guide · Example',
                title: 'Observe the workflow',
                summary: 'Identify a constraint and inspect the evidence.',
                href: '#about',
              },
            ]}
          >
            <p>Illustrative author introduction for this component.</p>
          </KnowledgeHome>
        </main>
      </Container>
    </>
  ),
  play: async ({ canvas }) => {
    const navigation = canvas.getByRole('navigation', { name: 'Main navigation' });
    for (const link of navigation.querySelectorAll('a')) {
      const destination = link.getAttribute('href');
      await expect(destination).toMatch(/^#/);
      await expect(navigation.ownerDocument.querySelector(destination!)).toBeInTheDocument();
    }
    await expect(canvas.getByRole('heading', { level: 1 })).toHaveTextContent(
      'Building effective engineering organisations.',
    );
    await expect(canvas.getByRole('link', { name: 'Activity is not value' })).toHaveAttribute(
      'href',
      '#contributions',
    );
    await expect(canvas.getByText('Planned', { exact: true })).toBeVisible();
    await expect(
      canvas.queryByRole('link', { name: 'Technical leadership' }),
    ).not.toBeInTheDocument();
    await expect(canvas.getByRole('link', { name: /Steve Goode/ })).toHaveAttribute(
      'href',
      '#main',
    );
  },
};
export const Article: Story = {
  render: (_, context) => (
    <>
      <Masthead domain={context.globals.domain as Domain} />
      <Container>
        <main className="sg-demo sg-stack">
          <Eyebrow>Method / Illustrative</Eyebrow>
          <h1>Plan a bounded AI experiment</h1>
          <p className="sg-meta">Steve Goode · Design specimen · Not yet validated</p>
          <Split aside={evidence}>
            <article className="sg-reading">
              <DecisionLens
                decision="Which existing workflow is worth testing with AI?"
                prerequisites="Defined workflow and acceptance criteria."
              />
              <h2>Define the outcome</h2>
              <p>
                Describe what would improve for the team or users. Record how the work is performed
                today, including review and rework.
              </p>
              <h2>Define acceptance criteria</h2>
              <p>
                Agree how the team will judge quality and whether the outcome is worth the effort.
              </p>
              <RelatedWork href="#rationale">Explore the rationale →</RelatedWork>
            </article>
          </Split>
        </main>
      </Container>
    </>
  ),
};
export const WorkingResource: Story = {
  render: (_, context) => (
    <>
      <Masthead domain={context.globals.domain as Domain} />
      <Container>
        <main className="sg-demo sg-stack">
          <Eyebrow>Working resource / Demonstration</Eyebrow>
          <h1>Experiment planner</h1>
          <Split aside={evidence}>
            <div className="sg-stack">
              <Notice>
                This form demonstrates component behaviour only. It does not send or store
                information.
              </Notice>
              <ExamplePlanner />
            </div>
          </Split>
        </main>
      </Container>
    </>
  ),
};
