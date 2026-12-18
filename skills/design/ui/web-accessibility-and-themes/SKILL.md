---
name: web-accessibility-and-themes
description: "Design or audit Web accessibility and theme behavior, including HTML semantics, ARIA, non-color cues, contrast, zoom and reflow, readable states, real screen-reader checks, timing, distraction, dark mode, high contrast, forced colors, and reduced transparency; use when specifying or reviewing inclusive Web UI."
metadata:
  author: "devcui"
  version: "1.0.0"
---

# Web accessibility and themes

Source markers `[S#]` resolve in `web-review-and-handoff`.

## Semantics, perception, and readable state

- Prefer HTML semantics and use ARIA only as a supplement. [S2]
- Use native elements for buttons, links, inputs, table headers, lists, and landmarks. ARIA repairs gaps in native semantics; a wrong `role` is worse than no role. [S2]
- Keep the accessible name consistent with the visible label, give icon-only buttons a text name, and make decorative images ignorable by assistive technology. [S2]
- Never rely on color, shape, or position alone. [S1; WCAG SC 1.4.1]
- Distinguish errors, required fields, selection, success, and chart series with text, icons, line styles, patterns, or an accessible name as well. [S1; WCAG SC 1.4.1]
- Use contrast measured against the actual background: at least 4.5:1 for ordinary body text and at least 3:1 for large text. [S1; WCAG SC 1.4.3]
- Interface controls, icons, focus indicators, meaningful chart graphics, and adjacent colors need at least 3:1. [S1]
- For translucent surfaces, gradients, and text over images, measure the composited real background. A value of 4.499 must not be rounded up to passing. [S1]
- Support zoom and reflow. Text can be enlarged to 200% without losing content or functionality. [S1; WCAG SC 1.4.4]
- At an equivalent 320 CSS px wide by 256 CSS px high viewport or zoom condition, page content requires only one-dimensional scrolling. [S1][S7; WCAG SC 1.4.10]
- Only genuinely two-dimensional regions such as data tables and maps may scroll locally; surrounding headings, filters, and pagination must still reflow. [S7; WCAG SC 1.4.10]
- Do not block zoom with `user-scalable=no` or fixed-height containers. [S1][S7]
- Make state readable. Declare the page language correctly, and keep heading levels and landmarks clear.
- Expose dynamic validation, dialog, menu, tab, sort, selection, expanded/collapsed, and similar states through the right names and programmatic states. Do not rely on a CSS class to change appearance while leaving assistive semantics behind.
- Verify with real assistive technology and input. Automated scans cannot replace real keyboard and screen-reader testing.
- Cover the core path with at least one real screen-reader and browser combination from the target users' environment, a keyboard-only walkthrough, maximum browser zoom, forced-colors/high-contrast mode, and reduced motion where the product supports it. Record the actual environment, steps, and results.
- Respect time and avoid distraction. Never let an important task disappear inside an unannounced countdown; a user who needs more time must be able to extend the limit or dismiss the time restriction. [S1][S4]
- Autoplaying media, carousels, animations, and unnecessary sound must be pausable, stoppable, or hideable, and must honor `prefers-reduced-motion`. [S1]
- Flashing content must not cause danger. [S1]
- Motion design and transition details are owned by `interaction-motion`; this skill states the accessibility constraints they must preserve.

## Dark mode, high contrast, forced colors, and reduced transparency

- If the product supports dark mode, follow the system appearance by default and let the user choose Auto, Light, or Dark. Save that choice and do not make every page switch independently. [S1]
- Dark mode is not a simple inversion of light-mode colors: surfaces, body text, status colors, graphics, image borders, shadows, and overlays must be rechecked for contrast and hierarchy. [S1]
- The ToB and ToC visual skills provide only the light baseline and brand direction (`tob-color-and-brand` and related ToB visual skills; `toc-brand-and-color` and related ToC visual skills).
- Dark values must come from the project's existing design system, platform semantic colors, or a reviewed dark-role table. Never move light values or translucent light materials directly into dark mode.
- If there is no design system, take the light baseline from the matching ToB or ToC light layer; for Web/H5 dark, high-contrast, and reduced-transparency roles, use the shared fallback in `app-visual-roles-and-icons` as the single shared fallback.
- This skill defines theme triggers and acceptance only; do not define a custom hex palette here.
- If brand visuals are not final, flag that in the handoff, but "TBD" must never replace the fallback and readability acceptance.
- Honor `prefers-color-scheme`, `prefers-contrast`, and `forced-colors`.
- In forced-colors mode, do not rely on background images, hard-coded color blocks, shadows alone, or similar effects to express selection, error, or focus. Borders, icons, text, and system colors must still communicate state.
- When reduced transparency or high contrast is active, replace translucent and glass-style surfaces with opaque surfaces and strengthen boundaries while preserving hierarchy and text readability.
- In high-contrast mode, preserve this priority order: body text and status first, then control boundaries and focus, then decoration. Removing decoration must never remove meaning or an operable path.

## Related skills

- `web-task-flows-and-states` is the Web family entry for task scope and page-state coverage; `web-review-and-handoff` owns the `[S#]` source table and review route.
- `web-keyboard-focus-and-dialogs` covers keyboard reachability, focus visibility, overlays, and status messages; `web-responsive-and-input` covers responsive layouts and hybrid input.
- `interaction-motion` owns motion and transition design; `ui-evidence-and-recheck` and `evidence-and-troubleshooting` cover rendered evidence and current-fact checks.
- `tob-visual-review` or `toc-visual-review` checks the light visual layer; `app-visual-roles-and-icons` holds the shared semantic fallback for dark, high-contrast, and reduced-transparency roles when no design system exists.
