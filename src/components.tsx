import { useId, useState } from 'react';
import type {
  ButtonHTMLAttributes,
  InputHTMLAttributes,
  ReactNode,
  TextareaHTMLAttributes,
} from 'react';

export type Domain = 'ai' | 'engineer' | 'dev';
export type Appearance = 'system' | 'light' | 'dark';
export const domainNames: Record<Domain, string> = {
  ai: 'AI effectiveness',
  engineer: 'Engineering practice',
  dev: 'Shared infrastructure',
};

export function Theme({
  domain = 'ai',
  appearance = 'system',
  fullHeight = false,
  children,
}: {
  domain?: Domain;
  appearance?: Appearance;
  fullHeight?: boolean;
  children: ReactNode;
}) {
  return (
    <div
      className={`sg-theme${fullHeight ? ' sg-theme--full' : ''}`}
      data-domain={domain}
      data-appearance={appearance}
    >
      {children}
    </div>
  );
}

export function Container({ children }: { children: ReactNode }) {
  return <div className="sg-container">{children}</div>;
}
export function Split({ children, aside }: { children: ReactNode; aside: ReactNode }) {
  return (
    <div className="sg-split">
      <div>{children}</div>
      <div>{aside}</div>
    </div>
  );
}
export function Section({ children, id }: { children: ReactNode; id?: string }) {
  return (
    <section className="sg-section" id={id}>
      {children}
    </section>
  );
}
export function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="sg-eyebrow">{children}</p>;
}
export function Button({
  variant = 'primary',
  type = 'button',
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'secondary' }) {
  return <button className={`sg-button sg-button--${variant}`} type={type} {...props} />;
}
export function ActionLink({
  href,
  children,
  variant = 'text',
}: {
  href: string;
  children: ReactNode;
  variant?: 'text' | 'primary';
}) {
  return (
    <a href={href} className={variant === 'primary' ? 'sg-button sg-button--primary' : 'sg-action'}>
      {children}
    </a>
  );
}
type FieldProps = { label: string; hint?: string; error?: string };
export function TextField({
  label,
  hint,
  error,
  id: providedId,
  ...props
}: FieldProps & InputHTMLAttributes<HTMLInputElement>) {
  const generated = useId();
  const id = providedId ?? generated;
  return (
    <div className="sg-field">
      <label htmlFor={id}>{label}</label>
      {hint && (
        <p className="sg-hint" id={`${id}-hint`}>
          {hint}
        </p>
      )}
      <input
        {...props}
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={
          [hint && `${id}-hint`, error && `${id}-error`, props['aria-describedby']]
            .filter(Boolean)
            .join(' ') || undefined
        }
      />
      {error && (
        <p id={`${id}-error`} className="sg-error">
          {error}
        </p>
      )}
    </div>
  );
}
export function TextArea({
  label,
  hint,
  error,
  id: providedId,
  ...props
}: FieldProps & TextareaHTMLAttributes<HTMLTextAreaElement>) {
  const generated = useId();
  const id = providedId ?? generated;
  return (
    <div className="sg-field">
      <label htmlFor={id}>{label}</label>
      {hint && (
        <p className="sg-hint" id={`${id}-hint`}>
          {hint}
        </p>
      )}
      <textarea
        rows={4}
        {...props}
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={
          [hint && `${id}-hint`, error && `${id}-error`, props['aria-describedby']]
            .filter(Boolean)
            .join(' ') || undefined
        }
      />
      {error && (
        <p id={`${id}-error`} className="sg-error">
          {error}
        </p>
      )}
    </div>
  );
}
export function AppearanceSelect({
  value,
  onChange,
}: {
  value: Appearance;
  onChange: (value: Appearance) => void;
}) {
  return (
    <label className="sg-appearance">
      Appearance{' '}
      <select value={value} onChange={(e) => onChange(e.target.value as Appearance)}>
        <option value="system">System</option>
        <option value="light">Light</option>
        <option value="dark">Dark</option>
      </select>
    </label>
  );
}
export function Masthead({
  domain = 'ai',
  links = [],
  appearanceControl,
}: {
  domain?: Domain;
  links?: { label: string; href: string; current?: boolean }[];
  appearanceControl?: ReactNode;
}) {
  return (
    <header className="sg-masthead">
      <Container>
        <div className="sg-masthead-inner">
          <div className="sg-wordmark">
            Steve Goode<small>{domainNames[domain]}</small>
          </div>
          {links.length > 0 && (
            <nav aria-label="Main navigation">
              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  aria-current={link.current ? 'page' : undefined}
                >
                  {link.label}
                </a>
              ))}
            </nav>
          )}
          {appearanceControl}
        </div>
      </Container>
    </header>
  );
}
export function FieldNote({
  category,
  title,
  summary,
  href,
  metadata,
}: {
  category: string;
  title: string;
  summary: string;
  href?: string;
  metadata?: string;
}) {
  return (
    <div className="sg-note sg-split">
      <div>
        <p className="sg-meta">
          {category}
          {metadata ? ` · ${metadata}` : ''}
        </p>
        <h3>{href ? <a href={href}>{title}</a> : title}</h3>
      </div>
      <p className="sg-summary">{summary}</p>
    </div>
  );
}
export function DecisionLens({
  decision,
  prerequisites,
  outcome,
}: {
  decision: string;
  prerequisites?: string;
  outcome?: string;
}) {
  return (
    <section className="sg-lens" aria-label="Decision lens">
      <Eyebrow>Decision lens</Eyebrow>
      <p className="sg-lens-question">{decision}</p>
      {prerequisites && <p className="sg-meta">Prerequisites: {prerequisites}</p>}
      {outcome && <p className="sg-meta">Outcome: {outcome}</p>}
    </section>
  );
}
export type EvidenceKind =
  'External finding' | 'Independent observation' | 'Proposed method' | 'Opinion' | 'Speculation';
export function EvidenceMargin({
  kind,
  context,
  limitations,
  source,
  revision,
}: {
  kind: EvidenceKind;
  context: string;
  limitations: string;
  source?: { label: string; href: string };
  revision?: ReactNode;
}) {
  return (
    <aside className="sg-evidence" aria-label="Evidence and limitations">
      <Eyebrow>Evidence margin</Eyebrow>
      <dl>
        <dt>{kind}</dt>
        <dd>{context}</dd>
        {source && (
          <>
            <dt>Source</dt>
            <dd>
              <a href={source.href}>{source.label}</a>
            </dd>
          </>
        )}
        <dt>Limitations</dt>
        <dd>{limitations}</dd>
        {revision && (
          <>
            <dt>Revision trace</dt>
            <dd>{revision}</dd>
          </>
        )}
      </dl>
    </aside>
  );
}
export function RevisionTrace({
  published,
  updated,
  reviewed,
  change,
}: {
  published?: string;
  updated?: string;
  reviewed?: string;
  change?: string;
}) {
  return (
    <div className="sg-revision sg-meta">
      {published && (
        <p>
          Published: <time dateTime={published}>{published}</time>
        </p>
      )}
      {updated && (
        <p>
          Updated: <time dateTime={updated}>{updated}</time>
        </p>
      )}
      {reviewed && (
        <p>
          Reviewed: <time dateTime={reviewed}>{reviewed}</time>
        </p>
      )}
      {change && <p>{change}</p>}
    </div>
  );
}
export function MethodSteps({ steps }: { steps: { title: string; detail?: string }[] }) {
  return (
    <ol className="sg-steps" role="list">
      {steps.map((step, i) => (
        <li key={i}>
          <span aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
          <div>
            <strong>{step.title}</strong>
            {step.detail && <p>{step.detail}</p>}
          </div>
        </li>
      ))}
    </ol>
  );
}
export function Notice({
  kind = 'info',
  children,
}: {
  kind?: 'info' | 'caution';
  children: ReactNode;
}) {
  return (
    <div className={`sg-notice sg-notice--${kind}`}>
      <strong>{kind === 'caution' ? 'Caution' : 'Note'}</strong>
      <div>{children}</div>
    </div>
  );
}
export function RelatedWork({ href, children }: { href: string; children: ReactNode }) {
  return (
    <div className="sg-related">
      <ActionLink href={href}>{children}</ActionLink>
    </div>
  );
}
export function MethodSheet({
  title,
  steps,
  children,
}: {
  title: string;
  steps: { title: string; detail?: string }[];
  children?: ReactNode;
}) {
  return (
    <section className="sg-method">
      <h2>{title}</h2>
      <MethodSteps steps={steps} />
      {children}
    </section>
  );
}

export function ExamplePlanner() {
  const [outcome, setOutcome] = useState('');
  const [baseline, setBaseline] = useState('');
  const [attempted, setAttempted] = useState(false);
  const [saved, setSaved] = useState(false);
  return (
    <form
      className="sg-form"
      noValidate
      onSubmit={(event) => {
        event.preventDefault();
        setAttempted(true);
        setSaved(Boolean(outcome.trim() && baseline.trim()));
      }}
    >
      <TextField
        label="Desired outcome"
        required
        value={outcome}
        onChange={(e) => {
          setOutcome(e.target.value);
          setSaved(false);
        }}
        error={attempted && !outcome.trim() ? 'Enter an outcome.' : undefined}
      />
      <TextArea
        label="Current baseline"
        required
        hint="Include review and rework."
        value={baseline}
        onChange={(e) => {
          setBaseline(e.target.value);
          setSaved(false);
        }}
        error={attempted && !baseline.trim() ? 'Describe the baseline.' : undefined}
      />
      <div className="sg-actions">
        <Button type="submit">Check draft</Button>
        <Button
          variant="secondary"
          onClick={() => {
            setOutcome('');
            setBaseline('');
            setAttempted(false);
            setSaved(false);
          }}
        >
          Reset
        </Button>
      </div>
      <p role="status">
        {saved
          ? 'Draft has the required example fields. Nothing has been submitted or stored.'
          : ''}
      </p>
    </form>
  );
}
