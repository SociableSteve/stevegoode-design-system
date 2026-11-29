# Copilot review instructions

Apply `AGENTS.md` and `DESIGN.md`. Review the changed paths and their relevant callers, tests and delivery configuration.

- Prioritise correctness, regressions, accessibility, security, package compatibility and maintainability. Skip formatting and stylistic advice already enforced by lint or Prettier unless material behaviour is affected.
- For each finding, identify the exact code path, the condition that triggers it and the user or operational impact. Distinguish a confirmed defect from an unverified concern; suggest a focused fix or a test that would establish it. Avoid claiming a guaranteed failure when the evidence does not support it. A passing CI check may rule out a claimed failure but does not necessarily prove the test exercised the intended code.
- For React, check semantic HTML, accessible names, keyboard/focus, theme/contrast, reflow and interaction states. Check the package export surface, declaration paths, React peer compatibility and actual archive contents; ensure documentation links work for package consumers.
- For dependencies, check peer ranges, lockfile consistency and release/migration impact. Do not recommend force-installing incompatible versions or weakening quality gates.
- For CI/CD, check least privilege, trusted checkout and artefact provenance, secret isolation, stale PR heads, concurrent runs, close/reopen/retarget races, cleanup scope, idempotence and error handling. Test whether the proposed sequence could actually occur, and distinguish successful build, upload, reachable preview and production deployment.
- Label impact clearly (blocking defect, non-blocking improvement or question). Prefer a small number of actionable, evidence-backed findings; avoid speculative duplication. Do not propose bypassing the PR or deployment controls.
