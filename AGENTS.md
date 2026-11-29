# Design system agent instructions

This repository is the shared React/TypeScript design system for the Steve Goode sites. It owns components, tokens, stories, documentation and their verified distribution. It does not own application content, private strategy or other repositories.

## Working rules

- Read `README.md`, `DESIGN.md` and the relevant source, stories and tests before changing behaviour. Use British English in user-facing documentation.
- Keep changes small, explain the intended outcome and preserve the public API unless a deliberate versioned change is agreed. Use semantic CSS tokens and the existing visual language; avoid introducing duplicate primitives or dependencies.
- Support all domain and appearance combinations. Prefer native semantics, accessible names, keyboard operation, focus visibility, logical reading order and responsive reflow. Automated accessibility checks are evidence, not proof of conformance.
- Keep React and React DOM as peer dependencies. Consumers import the package entry point and exported stylesheet; do not rely on Storybook or source paths in released packages. Verify the actual extracted archive, including resolved JS/CSS paths and declarations.
- Do not include generated outputs, credentials, private content or fabricated findings in commits. Preserve unrelated changes. Never bypass protected branches, checks or review requirements.
- Treat dependencies and workflows as production code: use the lockfile, verify compatibility before upgrades, do not force peer resolution or weaken audit/coverage gates to make CI green. Keep permissions narrowly scoped and actions on approved supported major versions.

## Verification and delivery

Use Node 24 and `npm ci`. On Windows use `npm.cmd` if PowerShell blocks the shim. Run the relevant checks locally; full CI includes:

```sh
npm run lint
npm run format:check
npm test
npm run typecheck
npm run test:package
npx playwright install chromium
npm run test:coverage
npm run build-storybook
npm audit --audit-level=high
```

Add meaningful regression tests or stories for changed behaviour. The component coverage gate is 90% for lines, statements, functions and branches; do not reduce it without an explicit decision. Review dark/light, responsive and keyboard behaviour where relevant. Report commands run, actual outcomes and any unverified paths.

Open a PR with scope, evidence, risks and follow-up. Use the verified CI artefacts for release and deployment. Preview deployment runs from trusted `main` configuration against same-repository PR artefacts; never execute PR code with deployment credentials. Preserve production/preview separation, stale-head checks, queueing and exact PR cleanup. A green CI build alone does not imply a successful hosted deployment. Draft releases are published deliberately; do not change production settings, secrets, licences, or publication state unless authorised.

For review, treat automated findings as hypotheses until supported by code, a reproduction or CI evidence. Respond with rationale and verify fixes; do not approve or merge on the basis of automated approval alone.
