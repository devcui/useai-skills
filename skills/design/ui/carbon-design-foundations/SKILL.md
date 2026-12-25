---
name: carbon-design-foundations
description: "Use when designing or reviewing digital product or Web UI that explicitly adopts IBM Carbon, covering the 2x Grid and breakpoints, spacing tokens, four themes, color layering, productive and expressive typography, and visual state ownership; pair it with the IBM Design Language and Carbon component, content, implementation, and review skills."
metadata:
  author: "devcui"
  version: "1.0.0"
---

# Carbon Design Foundations (IBM)

This skill turns the official Carbon foundations read on 2026-12-23 into rules for digital product and Web UI. Carbon is IBM's translation of IBM Design Language into code and tokens. This is this library's synthesis, not an IBM publication. It owns the Carbon visual foundation; it does not replace the owning Web behavior or accessibility skills.

## Scope and precedence

- **Choose the system explicitly.** Apply this skill only when the user or product has adopted IBM Carbon or IBM Design Language for a digital interface. Use `ibm-design-language` for IBM brand philosophy and non-product expression. Do not apply Carbon values to a surface that chose `tob-*`, `toc-*`, or Adobe Spectrum.
- **One visual owner.** On a Carbon surface, these rules replace other visual families' colors, type scales, spacing, radii, and shadows. Do not mix Carbon with them. Use Carbon components, tokens, or documented extension points rather than recreating their look.
- **Precedence.** User requirements and the accessibility contract come first; then the installed Carbon version's official guidance and exported tokens; then this summary. If this file disagrees with the installed version, follow the installed guidance and record the discrepancy. Use `carbon-components-and-patterns`, `carbon-content-design`, and `carbon-react` for their owned concerns.
- **Not a token dump.** Token names and values here are orientation from the checked release. Generate or import machine-readable tokens from the project's installed Carbon packages; do not maintain a second hand-written token set. The product's named token owner exports once and records source, version, overrides, and contrast acceptance.

## 2x Grid for UI

The [2x Grid](https://carbondesignsystem.com/building-blocks/foundations/2x-grid/overview) is the geometric foundation for typography, layouts, icons, and illustrations. For Carbon UI the basic unit is the **8px mini unit**; dimensions, margins, and padding are fixed multiples of it, while columns can be fluid between breakpoints. Divide or multiply by two to establish rhythm.

| Breakpoint | Width (px / rem) | Columns | Page margin | Column padding |
|---|---:|---:|---:|---:|
| Small (`sm`) | 320 / 20 | 4 | 0 | 16px |
| Medium (`md`) | 672 / 42 | 8 | 16px | 16px |
| Large (`lg`) | 1056 / 66 | 16 | 16px | 16px |
| X-Large (`xlg`) | 1312 / 82 | 16 | 16px | 16px |
| Max (`max`) | 1584 / 99 | 16 | 24px | 16px |

- Test the layout at every standard breakpoint. Intermediate widths are fluid; between breakpoints column width is a percentage of the grid area rather than a fixed mini-unit multiple.
- **Fluid columns** keep a fixed column count within a breakpoint and scale column width with the viewport. Use for editorial content, dashboards, images, video, and data visualization when showing more within an item matters more than showing more items.
- **Fixed boxes** tile at a consistent size from the sizing scale, with the column count growing and boxes wrapping. Use for icon grids, toolbars, or catalogs where seeing more items is the goal.
- **Hybrid boxes** mix a fixed dimension with a grid-fluid dimension; aspect ratios do not apply. Use when one dimension should stay constant as the viewport changes.
- **Padding and type:** Padding is 16px at the standard breakpoints. Align type to the box padding, not inside it. Gutter modes change the container's relationship to the grid, never the rule that type never hangs into a gutter.
- **Gutter modes:** *Wide* is the 32px default for text-heavy regions, separate destinations, and labeled components such as inputs and dropdowns in default forms. *Narrow* is 16px and common in products: the container, not the type, hangs 16px into the gutter to align headings and copy. *Condensed* is 1px for tiles and dashboards that form one larger picture, and its tiles use the `$border-subtle` layer token. A product mixes these modes as needed; labeled fields stay wide except in the documented fluid forms, which use condensed or narrow gutters as detailed in `carbon-components-and-patterns`.
- **Style models:** For editorial and marketing pages, center the max-width grid. For product and documentation with deep navigation, keep the grid left-aligned with the navigation panel and a max content width. For dense catalogs and dashboards, allow full width and add columns in pairs above Max. Use `carbon-react` for `Grid`, `Column`, `Stack`, and subgrid APIs.
- Carbon's UI aspect ratio set is `1:1`, `2:1`, `2:3`, `3:2`, `4:3`, and `16:9`. Keep repeated tiles and cards on the same ratio unless the content gives a clear reason to change it.

## Spacing

Carbon's spacing scale uses small increments and larger steps in multiples of two, four, and eight. Use tokens instead of raw margins and padding.

| Token | 01 | 02 | 03 | 04 | 05 | 06 | 07 | 08 | 09 | 10 | 11 | 12 | 13 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Pixels | 2 | 4 | 8 | 12 | 16 | 24 | 32 | 40 | 48 | 64 | 80 | 96 | 160 |

- Use smaller steps for items that belong together and larger steps to separate groups or elevate a heading. Spacing communicates hierarchy and grouping before lines do.
- Use the scale inside components and between components. Delegate gaps to layout, such as the `Stack` component, instead of adding repeated margins to every child.
- Spacing tokens do not change at breakpoints. It is acceptable to jump one or more steps at a breakpoint when the layout needs it; do not silently create an arbitrary intermediate value. Percentages are acceptable for page division.
- Prefer `gap`, `center`, or `auto` for fluid alignment where appropriate. White space is part of the design: dense regions are allowed, but the whole page should not be crowded.

## Color, themes, and layering

Carbon's themes are sets of role-based tokens. A token names a use, a role is that systematic use, and a value is the actual color assigned by a theme. **Use semantic tokens, not raw hex or a directly named palette color, in product UI.** Raw palette colors are not theme-aware.

### The four themes

| Theme | Background token value | Mode | Added layers |
|---|---|---|---|
| White | `#ffffff` | Light | Gray 10, White, Gray 10 |
| Gray 10 | `#f4f4f4` | Light | White, Gray 10, White |
| Gray 90 | `#262626` | Dark | Gray 80, Gray 70, Gray 60 |
| Gray 100 | `#161616` | Dark | Gray 90, Gray 80, Gray 70 |

- The default theme is White. There are four layers in a theme: the base background and layers 01, 02, and 03. In light themes, alternating layers switch between White and Gray 10. In dark themes, each layer gets one step lighter. Do not apply components darker than their background except for intended high-contrast moments.
- Grays organize the UI into zones. Core blue is the primary action color; other hues are used sparingly and purposefully. Use semantic roles such as `$background`, `$layer-01` through `$layer-03`, `$field-01` through `$field-03`, `$border-subtle-01`, `$border-strong-01`, `$text-primary`, `$text-secondary`, `$icon-primary`, `$support-error`, `$interactive`, and `$focus`.
- **Explicit layering tokens** carry a set number, for example `$field-02` and `$border-strong-02` for a field inside a layer-01 region. Use the field, border, interactive, and layer tokens from the same set together; do not borrow one set's background and another set's border.
- **Contextual tokens** are code-only and drop the number: `$layer`, `$field`, `$border-subtle`. The `Layer` component maps them to the current depth so one component definition works across layers. Use them for reusable components; use explicit layer sets in design specs.
- **Inline theming** is for a major contrast shift, not a subtle alternative background. A Gray 100 UI Shell or side panel inside a White page is the typical example. A light theme inside another light theme, or Gray 90 inside Gray 100, is not a reason to nest themes. `Theme` and `Layer` are implemented in `carbon-react`.
- **Light/dark modes:** Carbon encourages, but does not require, a user-selectable mode. If offered, pair one light theme (White or Gray 10) with one dark theme (Gray 100 or Gray 90). Every color must come from tokens. Respect the system preference when the user has not chosen, and expose a product control where mode is a user choice. Switch assets such as illustrations and pictograms deliberately; transparent backgrounds are the fallback for single-mode images.
- **Color values move with the theme.** Never hard-code a hex in a component, overlay, or custom illustration container. Never lighten or darken a token to make a new state. If no token fits, record the gap for the token owner.
- **Accessibility boundary.** Use the role pairs the system provides, then measure the rendered result. Do not create a second contrast threshold here; `web-accessibility-and-themes` owns contrast, non-color cues, forced colors, and reduced transparency, and `web-keyboard-focus-and-dialogs` owns focus visibility and operation.

## Typography

Carbon uses IBM Plex Sans, Serif, and Mono with two coordinated type sets. Choose by the user's task, then use the named style token; do not set font size, weight, and line height independently.

### Productive and expressive sets

| Set | Base size | When to use | Headings |
|---|---:|---|---|
| Productive | 14px | Focused task completion: forms, inputs, controls, dense product surfaces, long time on one page. | Fixed across breakpoints. |
| Expressive | 16px | Learning, reading, scanning, editorial pages, and moments with more open space. | Two fixed smaller headings; larger headings and displays are fluid. |

Body and utility styles use the suffix `-01` for productive and `-02` for expressive. Productive headings are fixed: `$heading-01` through `$heading-07` do not change with viewport. Expressive has two fixed smaller headings, `$heading-compact-02` and `$heading-02`, plus the responsive `$fluid-heading-03` to `$fluid-heading-06`; displays are `$fluid-display-01` to `$fluid-display-04`.

- **Stay consistent inside a task, component, or region.** Use productive type for controls and forms even on an expressive page, and keep a discrete component in one set. A full-page or banner moment may use expressive type inside a product; larger fluid headings and display styles must not sit inside a container.
- **Match line height to the style.** Productive body pairings are `$body-compact-01` with `$heading-compact-01` and `$body-01` with `$heading-01`. Expressive fixed pairings are `$body-compact-02` with `$heading-compact-02` and `$body-02` with `$heading-02`.

### Core fixed styles

| Token | Size / line height (px) | Weight | Role |
|---|---:|---:|---|
| `$label-01` / `$helper-text-01` | 12 / 16 | 400 | Productive labels, captions, helper and error copy; not body copy. |
| `$label-02` / `$helper-text-02` | 14 / 18 | 400 | Expressive counterparts. |
| `$body-compact-01` | 14 / 18 | 400 | Short productive paragraphs, up to four lines, and components. |
| `$body-01` | 14 / 20 | 400 | Longer productive copy; always left-aligned. |
| `$body-compact-02` | 16 / 22 | 400 | Short expressive paragraphs and expressive components. |
| `$body-02` | 16 / 24 | 400 | Longer expressive reading copy; always left-aligned. |
| `$heading-compact-01` | 14 / 18 | 600 | Productive component headings; pairs with `$body-compact-01`. |
| `$heading-01` | 14 / 20 | 600 | Productive layout headings; pairs with `$body-01`. |
| `$heading-02` | 16 / 24 | 600 | Expressive smaller layout heading. |
| `$heading-03` / `$heading-04` / `$heading-05` | 20 / 28, 28 / 36, 32 / 40 | 400 | Component and layout headings. |
| `$heading-06` / `$heading-07` | 42 / 50, 54 / 64 | 300 | Large layout headings. |
| `$code-01` | 12 / 16 | 400, IBM Plex Mono | Productive inline code and small code strings. |
| `$code-02` | 14 / 20 | 400, IBM Plex Mono | Expressive code snippets. |

- Use IBM Plex Light (300), Regular (400), and SemiBold (600) for digital UI. SemiBold fits section headings but not long runs of text. Use italics only for genuine emphasis, titles of works, or similar distinctions.
- Keep running text neutral. Blue is for links and primary actions; semantic colors are for states such as error or warning. Availability of a blue text token does not prove contrast on every layer.
- For typography craft, IBM Plex families, tracking, rags, and script-specific scale adjustments, use `ibm-design-language`. For copy, labels, and error wording, use `carbon-content-design`.

## States and surfaces

- Carbon components already define their default, hover, active, focus, selected, disabled, invalid, warning, read-only, skeleton, and loading treatments. Use the component's documented state instead of inventing a new tint or opacity.
- Keep hierarchy in the component: primary action, secondary, tertiary, ghost, and danger treatments are assigned by `carbon-components-and-patterns`. Focus and selection have separate visual and behavioral meanings; do not make focus look like selected.
- Use built-in component shapes, borders, dividers, and elevation where provided; Carbon's foundation does not ask for a new global radius or shadow scale. When a custom surface is unavoidable, derive its border from the appropriate `$border-subtle-*` or `$border-strong-*` token and keep it consistent with neighboring surfaces.
- Do not stack border, fill, and shadow to compensate for weak grouping. Use spacing, alignment, and the layer model first.

## Icons and pictograms

- Use the official IBM UI icon and pictogram libraries, or their Carbon packages, rather than drawing lookalikes or mixing families. Icons are small functional symbols for actions, objects, and navigation; pictograms illustrate broad concepts or categories and never replace action icons. Do not redraw IBM assets.
- **UI icons.** Carbon components normally use 16px artboards; 20, 24, and 32px are permitted. Keep one consistent size throughout a product; use 24 or 32px when a larger icon is needed, and keep the icon-to-text size ratio. The 16px and 20px artwork is optimized for 14px and 16px IBM Plex. Icons are solid and monochromatic; match adjacent text color, center-align rather than baseline-align, and use the same 4.5:1 contrast as typography. An interactive icon's touch target is at least 44px even when the artwork is smaller. Find the import name in the official icon library; React icons use `@carbon/react/icons` as checked in `carbon-react`.
- **Pictograms.** Use Productive for most contexts; reserve Expressive (gradients, layering, transparency) for a moment that needs strong presence. Minimum size is 48px; use original dimensions or accepted scaling increments, circle or square containers only, never crop, and keep clearance of at least one quarter of the scaled grid. Follow the published color-value and theme pairing; where the page's background ranges overlap at value 50, do not silently pick one side. Never use a pictogram as a logo or in a product-header lockup. React pictogram exports are decorative (`aria-hidden="true"`) by default; add a label only when the graphic's meaning needs to be announced.
- **Accessible icon use.** An icon-only control needs an accessible name from its component, not a guessed icon name. Use approved icons from the library; do not download and redraw a system icon. The React API and icon import path belong to `carbon-react`; behavior and contrast acceptance belong to the owning `web-*` skills.

## Accessibility baseline

Carbon publishes an accessibility overview, color, developer, and keyboard page. They state that Carbon components follow the IBM Accessibility Checklist, based on WCAG AA, Section 508, and European standards, and expect support for screen readers, magnification, keyboard-only use, captions or transcripts, and cognitive access. Their guidance includes contrast for text and UI components, never relying on color alone, meaningful alternative text, semantic HTML and landmarks, visible focus, logical focus order, and keyboard-operable controls.

These are shared accessibility requirements, not a second Carbon-only threshold. `web-accessibility-and-themes`, `web-keyboard-focus-and-dialogs`, `web-forms-and-recovery`, `web-tables-and-filters`, and `web-responsive-and-input` own acceptance. The Carbon-specific values kept in this skill are the interactive-icon target and icon contrast rules above. Component-specific accessibility behavior belongs on each component's Accessibility page and in `carbon-components-and-patterns`. Do not claim a screen passes because it uses Carbon components; verify the rendered result with the owning Web skills and `carbon-visual-review`.

## Motion handoff

IBM's animation guidance asks motion to be effective, concise, simple, and engineered. Carbon names productive motion for task-focused, subtle feedback and expressive motion for occasional significant moments. Timing, easing, duration tokens, interruptibility, reduced-motion behavior, and safety are owned by `interaction-motion`, which carries the current Carbon motion reference for a product that adopts Carbon.

## Review check

- Does the page use one Carbon theme and a consistent layer model, with roles rather than hard-coded color?
- Does layout follow the 2x Grid at every standard breakpoint, with the right gutter mode and no type hanging into gutters?
- Are spacing, typography, and color tokens from the installed system? Was any local exception recorded rather than hidden?
- Does productive or expressive typography follow the user's task, stay consistent inside a component, and pair the documented body and heading styles?
- Are interactive states, focus visibility, contrast, color independence, and zoom accepted by the owning Web and accessibility skills under current rendered evidence?
- When a theme switches, do content, illustrations, icons, fields, overlays, and custom surfaces all remain readable and coherent?

## Related skills

- `ibm-design-language`: IBM brand philosophy, typographic craft, iconography, illustration, photography, editorial layout, and data visualization.
- `carbon-components-and-patterns`: component choice, action hierarchy, forms, dialogs, notifications, tables, loading, and empty states.
- `carbon-content-design`: interface copy, capitalization, action labels, errors, empty-state wording, and inclusive language.
- `carbon-react`: Theme, Layer, Grid, Column, Stack, and token implementation with `@carbon/react`.
- `carbon-web-components`: the same implementation responsibilities with `@carbon/web-components`.
- `carbon-for-ai`: Carbon for AI transparency, explainability, AI styling, and the AI label.
- `carbon-data-visualization`: Carbon chart and dashboard rules built on these foundations.
- `carbon-getting-started`: design kits, official resources, and support routes.
- `carbon-visual-review`: evidence-based review of rendered Carbon UI.
- `interaction-motion`: all motion timing, easing, reduced-motion, and autoplay rules, including the Carbon motion reference.
- `web-accessibility-and-themes`, `web-keyboard-focus-and-dialogs`, `web-forms-and-recovery`, `web-tables-and-filters`, `web-responsive-and-input`: owning Web behavior and accessibility constraints.

## Sources

Official Carbon pages consulted on 2026-12-23 (Asia/Shanghai), with the checked package set `@carbon/react` 1.123.0 and `@carbon/styles` 1.122.0:

- [2x Grid overview](https://carbondesignsystem.com/building-blocks/foundations/2x-grid/overview) and [grid guidelines](https://carbondesignsystem.com/building-blocks/foundations/2x-grid/guidelines)
- [Spacing](https://carbondesignsystem.com/building-blocks/foundations/spacing/overview), [Typography overview](https://carbondesignsystem.com/building-blocks/foundations/typography/overview), [Style strategies](https://carbondesignsystem.com/building-blocks/foundations/typography/style-strategies), and [Type sets](https://carbondesignsystem.com/building-blocks/foundations/typography/type-sets)
- [Color overview](https://carbondesignsystem.com/building-blocks/foundations/color/overview), [Color guidelines](https://carbondesignsystem.com/building-blocks/foundations/color/guidelines), [Color tokens](https://carbondesignsystem.com/building-blocks/foundations/color/tokens), and [Themes](https://carbondesignsystem.com/building-blocks/foundations/themes/overview)
- [Motion](https://carbondesignsystem.com/building-blocks/foundations/motion/overview) and [Designing overview](https://carbondesignsystem.com/getting-started/designing/overview)
- [Icons guidelines](https://carbondesignsystem.com/building-blocks/foundations/icons/guidelines), [Icons library](https://carbondesignsystem.com/building-blocks/foundations/icons/library), [Icons code](https://carbondesignsystem.com/building-blocks/foundations/icons/code), [Pictograms guidelines](https://carbondesignsystem.com/building-blocks/foundations/pictograms/guidelines), [Pictograms library](https://carbondesignsystem.com/building-blocks/foundations/pictograms/library), and [Pictograms code](https://carbondesignsystem.com/building-blocks/foundations/pictograms/code), read on 2026-12-25
- [Accessibility overview](https://carbondesignsystem.com/building-blocks/foundations/accessibility/overview), [Accessibility color](https://carbondesignsystem.com/building-blocks/foundations/accessibility/color), [Accessibility developers](https://carbondesignsystem.com/building-blocks/foundations/accessibility/developers), and [Accessibility keyboard](https://carbondesignsystem.com/building-blocks/foundations/accessibility/keyboard), read on 2026-12-25
- [Carbon for AI](https://carbondesignsystem.com/building-blocks/foundations/carbon-for-ai), read on 2026-12-25; its own design and behavior rules live in `carbon-for-ai`
- The `@carbon/react` 1.123.0 package README and exported type declarations, checked from the npm tarball; the foundation pages were updated between 2026-08-12 and 2026-09-30.

The theme values and type sizes are a checked snapshot. Recheck the installed Carbon version and its token API before using a token name or value in a new implementation.
