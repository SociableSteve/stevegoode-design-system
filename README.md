# Steve Goode design system

React/TypeScript component library and Storybook for Steve Goode's independent engineering knowledge platform. See the [design principles](DESIGN.md). No deployment or package publication is configured. The source is shared for inspection; a reuse licence has not yet been selected.

## Run locally

From this repository root in PowerShell (Node 22.12+):

```powershell
npm.cmd ci
npm.cmd test
npm.cmd run typecheck
npm.cmd run storybook
```

Open http://localhost:6006. Use the Domain and Appearance toolbars to review the themes independently. The accessibility addon provides individual story checks; these are not a full audit. Use the Docs and Canvas tabs to inspect components, and resize the browser to check narrow layouts. `npm.cmd run build-storybook` produces `storybook-static/` for local static review.

On 29 November 2026, TypeScript checking, both token tests and the static Storybook 10.0.8 build passed. Keep the lockfile and Storybook packages on the same release line.

Live review and follow-up in Chrome, 29 November: fixed the homepage heading order (`h2` styled as a compact heading); rerun reported 22 passes and zero violations. The working resource reported zero violations (26 passes). Planner validation/success/reset play story passed, with zero accessibility violations. Each of the six fixed domain/mode combinations in Quality reported zero violations (19 passes each); viewports include 320, 390, 768 and 1280px. These are representative fixture scans, not a comprehensive WCAG audit. The catalogue now contains 52 stories and 19 Docs entries; isolated examples are compact, page and quality Canvas previews use full height. TypeScript, both token tests and the static build passed. Static build emitted a third-party deprecation warning and a large-chunk advisory; neither prevented compilation.

## Repeatable quality review

1. Run `npm.cmd test`, `npm.cmd run typecheck` and `npm.cmd run build-storybook`.
2. In Storybook, open **Quality / Theme and viewport matrix**. Run all six fixed combinations in Canvas; the play function checks visible content, accessible error descriptions and horizontal overflow, and the Accessibility panel runs an axe scan. Inspect the visual layout separately. Use toolbar viewports on other stories for additional width coverage.
3. Open **Patterns / Example planner / Validation And Reset** and review the Interactions panel. The play function checks empty input, successful completion and reset. Button, text field, appearance and homepage stories also include play assertions.
4. Before v1, review representative layouts against the design rubric, including keyboard-only operation, text zoom/reflow, print and cross-browser/assistive technology checks. CI browser automation is not configured yet; Storybook play tests are executable in the live Canvas.

## Structure

- `src/styles.css`: semantic CSS tokens, theme handling, layout and component styles.
- `src/components.tsx`: reusable components and isolated example planner; `src/index.ts` is the export surface.
- `src/*.stories.tsx`: foundations, controls, evidence patterns and representative layouts.
- `tests/tokens.test.mjs`: dependency-free contrast checks for both modes and all domain accents.

Use the [visual review rubric](DESIGN.md) when reviewing layouts; add stories for component states, keyboard and narrow-screen behaviour as components evolve. No actual experiment findings are represented. The example planner uses in-memory state, not an application backend.
