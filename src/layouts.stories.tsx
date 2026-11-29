import type { Meta, StoryObj } from '@storybook/react-vite';
import {
  ActionLink,
  Container,
  DecisionLens,
  EvidenceMargin,
  Eyebrow,
  FieldNote,
  Masthead,
  MethodSteps,
  Section,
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
  { label: 'Start here', href: '#main' },
  { label: 'Guidance', href: '#guidance' },
  { label: 'Method', href: '#method' },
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
      <a className="sg-skip" href="#main">
        Skip to content
      </a>
      <Masthead domain={context.globals.domain as Domain} links={links} />
      <Container>
        <main id="main">
          <div className="sg-hero">
            <Split
              aside={
                <>
                  <Eyebrow>Working approach</Eyebrow>
                  <h2 className="sg-compact-heading">From a decision to evidence</h2>
                  <MethodSteps
                    steps={[
                      { title: 'Define the outcome' },
                      { title: 'Establish the baseline' },
                      { title: 'Evaluate the evidence' },
                    ]}
                  />
                </>
              }
            >
              <Eyebrow>Engineering practice</Eyebrow>
              <h1>Beyond AI adoption. Towards AI effectiveness.</h1>
              <p className="sg-lede">
                Methods, experiments and guidance for engineering leaders introducing AI.
              </p>
              <div className="sg-actions">
                <ActionLink variant="primary" href="#method">
                  Explore the practical method
                </ActionLink>
                <ActionLink href="#guidance">Read the reasoning →</ActionLink>
              </div>
            </Split>
          </div>
          <Section id="guidance">
            <div className="sg-stack">
              <h2>From understanding to application</h2>
              <div>
                <FieldNote
                  category="Perspective"
                  title="What should AI adoption achieve?"
                  summary="Distinguish usage from outcomes."
                />
                <FieldNote
                  category="Method"
                  title="Plan a bounded experiment"
                  summary="Define outcome, baseline and review effort."
                  href="#method"
                />
              </div>
            </div>
          </Section>
          <Section id="method">
            <DecisionLens
              decision="Which workflow is worth testing?"
              outcome="A bounded experiment plan."
            />
          </Section>
        </main>
      </Container>
    </>
  ),
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole('heading', { level: 2, name: 'From a decision to evidence' }),
    ).toBeVisible();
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
