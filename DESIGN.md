# Design principles

Engineering rigour, human clarity. This design system supports an independent engineering knowledge platform through a consistent technical visual language.

- Use a single sans-serif hierarchy; reserve monospace for code, identifiers, versions and literal values.
- Use semantic CSS tokens. Domain and appearance are independent; all three domain accents have light and dark variants. Provide labelled states and accessible contrast rather than relying on colour alone.
- Modern Neutral is the shared palette: cool off-white and charcoal canvas/surfaces, with violet for AI, blue for Engineering and teal for Development. Reserve accents for links, focus and purposeful emphasis; layers remain neutral. Print uses the light palette with white paper. Aim for at least 7:1 primary reading contrast and WCAG AA minimums for other text and required controls.
- Maintain shared alignment rails, consistent spacing, proximity and readable line lengths. On narrow screens, reflow into logical document order.
- One primary action per decision context; secondary actions are links or secondary buttons. Use native controls and visible focus.
- Exploit patterns and repetition to make components familiar; vary presentation by task rather than decorative novelty.
- Distinguish evidence, opinion and proposed methods; preserve limitations and meaningful revision information.
- Use the author-led knowledge homepage pattern: compact masthead, purposeful domain introduction, recommended perspective beside a problem-led topic index, and a quieter contribution list below. Planned topics are text, not links. Reflow the layout in reading order on narrow screens; tools sit behind the reasoning rather than competing with it.

Review each representative layout for alignment, hierarchy, contrast, repetition, proximity, balance, colour, negative space, emphasis, proportion, rhythm, pattern, movement, variety, unity, line and shape. Record pass, revise or not applicable with rationale. Automated scans complement rather than replace manual evaluation of keyboard interaction, zoom, reflow, print and assistive technology.

The CSS tokens and component stories are the implementation reference. The system is an early-stage design study; no claim of full WCAG conformance is made.
