# Steve Goode design system

React/TypeScript component library and Storybook for Steve Goode's independent engineering knowledge platform. See the [design principles](DESIGN.md) and [live Storybook](https://design.stevegoode.dev). The source is shared for inspection; a reuse licence has not yet been selected.

## Run locally

From this repository root in PowerShell (Node 22.12+):

```powershell
npm.cmd ci
npm.cmd exec playwright install chromium
npm.cmd run lint
npm.cmd run format:check
npm.cmd test
npm.cmd run typecheck
npm.cmd run test:coverage
npm.cmd run storybook
```

Open http://localhost:6006. Use the Domain and Appearance toolbars to review the themes independently. The accessibility addon provides individual story checks; these are not a full audit. Use the Docs and Canvas tabs to inspect components, and resize the browser to check narrow layouts. `npm.cmd run build-storybook` produces `storybook-static/` for local static review.

On 29 November 2026, TypeScript checking, both token tests and the static Storybook 10.0.8 build passed. Keep the lockfile and Storybook packages on the same release line.

Live review and follow-up in Chrome, 29 November: fixed the homepage heading order (`h2` styled as a compact heading); rerun reported 22 passes and zero violations. The working resource reported zero violations (26 passes). Planner validation/success/reset play story passed, with zero accessibility violations. Each of the six fixed domain/mode combinations in Quality reported zero violations (19 passes each); viewports include 320, 390, 768 and 1280px. These are representative fixture scans, not a comprehensive WCAG audit. The catalogue now contains 52 stories and 19 Docs entries; isolated examples are compact, page and quality Canvas previews use full height. TypeScript, both token tests and the static build passed. Static build emitted a third-party deprecation warning and a large-chunk advisory; neither prevented compilation.

## Repeatable quality review

1. Run `npm.cmd run lint`, `npm.cmd run format:check`, `npm.cmd test`, `npm.cmd run typecheck`, `npm.cmd run test:coverage` and `npm.cmd run build-storybook`.
2. In Storybook, open **Quality / Theme and viewport matrix**. Run all six fixed combinations in Canvas; the play function checks visible content, accessible error descriptions and horizontal overflow, and the Accessibility panel runs an axe scan. Inspect the visual layout separately. Use toolbar viewports on other stories for additional width coverage.
3. Open **Patterns / Example planner / Validation And Reset** and review the Interactions panel. The play function checks empty input, successful completion and reset. Button, text field, appearance and homepage stories also include play assertions.
4. Before v1, review representative layouts against the design rubric, including keyboard-only operation, text zoom/reflow, print and cross-browser/assistive technology checks. The Vitest addon runs story play functions and accessibility checks in Chromium; the viewport stories remain useful for visual review in the full Storybook UI.

## Engineering baseline

CI runs lint, formatting, token tests, type checking, browser story tests and the static build. Coverage and JUnit output are retained as CI artefacts; CI requires at least 90% line, statement, function and branch coverage for the component source. Coverage is not a measure of test quality or accessibility conformance. A separate audit job fails for high or critical dependency findings. Weekly Dependabot updates are reviewed through pull requests, not automatically merged. The `storybook-static` artefact is the deployable output for [production Storybook](https://design.stevegoode.dev) and [pull request previews](https://github.com/SociableSteve/stevegoode-design-system/blob/main/PREVIEWS.md).

The initial baseline on 29 November 2026 was 52 passing browser stories across 19 files, with 100% statements, functions and lines and 98.76% branches. The audit gate passed; four moderate findings remain for review. See the [baseline CI run](https://github.com/SociableSteve/stevegoode-design-system/actions/runs/46273815773). Use the CI summary, JUnit/coverage artefacts, and PR checklist to record regressions and prioritise improvements. Revisit the threshold when real component complexity or coverage changes, rather than weakening it to make a failing run pass.

Run `npm.cmd run format` to apply formatting and review the resulting diff. Changes should use pull requests and pass the `checks` and `dependency-audit` jobs before merge. The pull request template records outcome, evidence and outstanding risks. A green automated accessibility report does not establish complete WCAG conformance.

## Structure

### Consuming the design system

`npm run test:package` builds and tests an installable ESM package with TypeScript declarations and a CSS export. The archive contains only the component distribution and documentation, not Storybook, test infrastructure or development dependencies. React and React DOM are peer dependencies so the application owns its React runtime.

Once the versioned draft release has been reviewed and published, install its exact archive URL (example for v0.6.0):

```sh
npm install https://github.com/SociableSteve/stevegoode-design-system/releases/download/v0.6.0/stevegoode-design-system-0.6.0.tgz
```

```tsx
import { Button, Theme } from '@stevegoode/design-system';
import '@stevegoode/design-system/styles.css';

export function Example() {
  return (
    <Theme domain="ai" appearance="system">
      <Button>Start</Button>
    </Theme>
  );
}
```

Use the `engineer` domain for the engineering site. Keep the consumer lockfile committed and update the exact release URL through a reviewed dependency PR. The package remains private in npm metadata; no npm registry publication or implied reuse licence.

### Release process

The version in `package.json` is the source of truth. For a release-worthy change, run `npm.cmd version patch --no-git-tag-version` (or `minor`/`major` for the appropriate scope) and include both manifests in the pull request. After merging into `main`, successful quality and dependency checks prepare a GitHub draft release for the version, targeting the tested commit and attaching the same verified package archive from CI. Existing releases are left unchanged. Review the generated notes, asset and intended commit, then publish the draft deliberately. No npm registry publication is enabled; a reuse licence is still pending. While the package is at version 0.x, breaking changes should be documented explicitly.

### Storybook hosting

Cloudflare Workers Static Assets hosts the prebuilt Storybook without a server or Worker script. CI validates the Wrangler configuration with a dry run; deployment downloads the exact static artifact from the successful checks job. It only runs on `main` after both required jobs pass and the repository variable `DEPLOY_STORYBOOK` is set to `true`. Create the `storybook-production` GitHub environment, add its `CLOUDFLARE_API_TOKEN` secret and `CLOUDFLARE_ACCOUNT_ID` variable, and restrict deployments to `main`. Never commit credentials. After configuring the account and reviewing public publication, enable deployment and manually run Design system checks on `main`. Verify the `workers.dev` URL before attaching `design.stevegoode.dev`. Roll back through the Cloudflare deployment history if needed. No Git-connected Cloudflare build is required.

### Source layout

The `KnowledgeHome` component supplies the shared author-led homepage layout. Sites provide their own introduction, featured perspective, active/planned topics, contributions and about content; `Masthead` supports an optional home link and appearance control. See **Layouts / Representative pages / Home** for a rendered example. The domain and appearance themes remain independent.

- `src/styles.css`: semantic CSS tokens, theme handling, layout and component styles.
- `src/components.tsx`: reusable components and isolated example planner; `src/index.ts` is the export surface.
- `src/*.stories.tsx`: foundations, controls, evidence patterns and representative layouts.
- `tests/tokens.test.mjs`: dependency-free contrast checks for both modes and all domain accents.

Use the [visual review rubric](DESIGN.md) when reviewing layouts; add stories for component states, keyboard and narrow-screen behaviour as components evolve. No actual experiment findings are represented. The example planner uses in-memory state, not an application backend.
