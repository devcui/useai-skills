---
name: spectrum-design-foundations
description: "Use when designing or reviewing a Web interface that explicitly follows Adobe Spectrum or Spectrum 2 visual guidance, covering attention hierarchy, color and gray roles, typography, states, spacing tokens, border and corner values, elevation, and the visual design-data model; do not use it for generic ToB/ToC styling."
metadata:
  author: "devcui"
  version: "1.1.0"
---

# Spectrum Design Foundations (Adobe Spectrum 2)

This skill turns the official Adobe Spectrum design guidance read on 2026-12-18 into rules an agent can apply. It is a summary for this library, not an Adobe publication. Where a rule depends on a Spectrum value or threshold, the value comes from the cited page; where this file describes how to apply it, that wording is this library's synthesis.

## Scope and precedence

- **Choose this system explicitly.** Apply this skill only when the user or product has chosen Adobe Spectrum, Spectrum 2, or React Spectrum 2. Use `react-spectrum-2` for the React implementation and `react-aria-accessibility` for unstyled React behavior. Do not use it as the default visual layer for a generic ToB or ToC product.
- **One visual owner.** On a Spectrum surface, these rules replace the `tob-*` and `toc-*` visual values. Never combine two families' colors, type scales, spacing, radii, or shadows on the same surface.
- **Precedence.** User requirements and the product's accessibility contract come first; then the installed Spectrum version's official guidance and tokens; then this summary. If this file and the official documentation disagree, follow the official source for the installed version and record the discrepancy. If a needed rule is absent, say so instead of inventing a Spectrum value.
- **Boundary.** This skill owns the visual system: color, type, state treatment, spacing scale, shape, border, elevation, and design-data roles. App frame, navigation sizing, containers, density presets, inclusive layout, icons, illustrations, and brand composition are owned by `spectrum-s2-composition`. Which component to use and its content/feedback behavior are owned by `spectrum-component-guidance`; voice and wording by `spectrum-content-design`; implementation by `react-spectrum-2` and `spectrum-web-components`. Keyboard, focus, form recovery, table behavior, and complete accessibility stay with the relevant `web-*` skills and `react-aria-accessibility`. All motion guidance, including Spectrum timing, easing, and reduced-motion acceptance, stays with `interaction-motion`.
- **Not covered here.** This skill does not define Spectrum data visualization, chart palettes, native mobile app UI, or a custom brand theme beyond the documented brand-color cautions. Do not claim Spectrum conformance for those areas from this skill, and do not fill a gap with another family's values. A design-only page, an H1-only stub, or a page marked in progress is not a complete rule set.

## Attention hierarchy

Spectrum treats the interface as a communication system: reduce noise and spend attention only where it helps the user.

- Aim for **at most one high-attention element or group per view**. It is normally the main action or the outcome the task is centered on. Make everything else low or medium attention.
- The official example assigns low attention to Cancel, medium attention to a neutral Edit button, and high attention to an accent Publish button with an icon. Treat that as an example of relative treatment, not a rule that every screen has those three buttons.
- If two regions compete, demote one instead of making the other louder. Do not add size, weight, fill, shadow, an icon, and color emphasis at once to many controls.
- Color is only one signal. Emphasis can come from placement, spacing, size, weight, fill, a border, elevation, or an icon. Use the smallest combination that makes the priority clear.
- In a review, remove decorative devices that draw more attention than the main action: extra accent fills, gradients, oversized headings, heavy shadows, or repeated callout boxes. This is an application of the hierarchy rule, not a separate official token.

## Color and surfaces

Use Spectrum color tokens and roles; do not choose approximate hex values by eye.

- **Surfaces:** use the Spectrum background and surface tokens. Use the gray scale by role: `gray-25`, `gray-50`, and `gray-75` are for background layers; `gray-100`, `gray-200`, and `gray-300` cover lower-contrast component backgrounds and borders; `gray-800` and `gray-900` provide high-contrast backgrounds, text, and active borders. `gray-25` is the default light background. Use the single Spectrum dark theme for both a dark color scheme and dark device mode.
- **Semantic roles:** use accent, informative, negative, positive, and notice color roles only for their meaning. Do not use a semantic color as decoration. Prefer semantic text tokens for headings, body, detail, and subdued text; do not substitute a raw gray merely because it looks close.
- **Do not edit the palette.** Do not programmatically lighten, darken, desaturate, or mix Spectrum colors. Use an existing role and token, or flag the gap. Surface hierarchy comes from the intended background layers, not from large hue or lightness jumps.
- **Accessibility handoff.** Contrast floors, non-color state cues, forced colors, and focus visibility are accepted under `web-accessibility-and-themes` and `web-keyboard-focus-and-dialogs`. This skill governs which Spectrum roles and pairings to use to meet them; record an accessibility failure with the owning skill instead of creating a second threshold here.
- **Bright fills:** yellow, orange, chartreuse, and celery must use black text, stay fully opaque, and come from the static palette. Do not place white or light text on them.
- **On color or imagery:** official guidance calls for static white or black text over colorful or image backgrounds and checking the pairing. Avoid a white-on-color highlight, a muted tone, or a translucent layer without checking the resulting contrast.
- **Color combinations:** avoid adjacent or overlapping saturated colors of similar lightness; Spectrum calls out chromostereopsis as a risk. Use the documented light and dark pairings instead of assuming any two tokens are safe.
- **Forced colors:** use the Spectrum forced-colors tokens for system-color modes; theme requirements and acceptance are owned by `web-accessibility-and-themes`.

## Typography

- **Use the Spectrum type roles and tokens.** The scale is built on a Major Second ratio of about 1.125 and runs from 10px to 73px in named steps; do not invent an in-between size when a scale step exists. Choose a type role first, then its token, instead of choosing an arbitrary font size and line height.
- **Size steps:** the official typography token scale runs `font-size-25` 10px, `50` 11px, `75` 12px, `100` 14px, `200` 16px, `300` 18px, `400` 20px, `500` 22px, `600` 25px, `700` 28px, `800` 32px, `900` 36px, `1000` 40px, `1100` 45px, `1200` 51px, `1300` 58px, `1400` 65px, and `1500` 73px. Use the token rather than copying a raw pixel value into new CSS, and do not create intermediate steps the system does not publish.
- **Families and roles:** the system defines sans, serif, and code families, plus type styles for heading, title, body, detail, component, and code. Use the code family for code and data-like strings. When numbers must align in columns on Web, enable tabular figures through the font setting rather than claiming a separate Spectrum Web type style. Do not replace the family with a default browser font.
- **Weights:** Regular is the default body weight; Medium supports component affordances such as action buttons, badges, and tags; Bold serves titles, file names, and buttons; ExtraBold carries most headings. Black is limited to branding and headings of at least 18px. Do not use Light or Semi-Light for UI text.
- **Emphasis:** use the system's strong/emphasis styling or italics for semantic emphasis, and underline only for links. Do not manufacture hierarchy with faux bold, faux italic, all-caps body copy, or a weight outside the approved set.
- **Leading and scripts:** use the line-height attached to each type style rather than a fixed pixel value. In the official typography table, the default CJK leading is 150% for heading, title, detail, and component roles and about 170% for the spacious body and code roles. Keep each role's leading when text mixes scripts. The type styles already adjust size, weight, family, and line height together, so do not recombine them arbitrarily.
- **Fallback:** the documented Latin stack starts with Adobe Clean, falls through Source Sans Pro and platform sans faces, and the CJK stack uses Adobe Clean Han. If the preferred font is unavailable, use the documented fallback stack and verify the line breaks and required weights. Do not copy licensed font files into a product without checking their license.

## States and interaction cues

- Treat default, hover, pressed, keyboard focus, selected, disabled, and dragged as different states, not as one dimmed or tinted variant. Color change is the primary state signal; follow the S2 component's own state treatment.
- **Pressed:** some Spectrum 2 components express a press with a small size or scale change instead of a color swap. Keep the component's behavior; do not add your own transform on top.
- **Selected:** the default selected style is the neutral strong style. Reserve accent emphasis for the narrow case where a selection is the single item that should draw attention; when many controls are selected or equally important, use the neutral treatment.
- **Disabled:** keep disabled content readable and clearly unavailable. Use the documented disabled style instead of lowering opacity until text fails readability.
- **Dragged:** use the dragged elevation only while an element is being dragged. Do not reuse that shadow as decoration for ordinary cards.
- **Keyboard focus:** use the S2 focus treatment or the focus-ring helper described in `react-spectrum-2`. Whether focus is visibly distinct, and how focus order, trapping, and return behave, is accepted under `web-keyboard-focus-and-dialogs`.
- **CSS rule:** visual state styling belongs in the Spectrum component or style macro. Do not simulate state by reusing a token in an unrelated state.

## Layout spacing and object styles

Spectrum layout spacing is a geometric progression, not a fixed 8px grid. Use the layout spacing tokens `spacing-25` through `spacing-1000`: 1, 2, 4, 6, 8, 12, 16, 20, 24, 32, 40, 48, 56, 64, 80, and 96px. The next value should express the next meaningful step in relationship.

- Use smaller spacing for tightly related items, such as an icon and its label, and larger spacing for more independent regions. Do not use an arbitrary 72px or 80px gap merely because it sits on a familiar grid.
- Distinguish layout spacing, which places patterns and regions, from component spacing, which keeps a control internally coherent. Do not shrink a control's padding or target size to close a layout gap. `spectrum-s2-composition` owns component spacing, padding mappings, and the density behavior that applies only to collections and containers.
- **Object styles** combine rounding, border width, drop shadow, and color to communicate what kind of object or control this is. Text inputs, selection controls, binary choices, and actions use different visual treatments even when they share some colors. Use one consistent object style per control class instead of giving every button, field, and card its own radius and shadow.
- Use the Spectrum component's built-in shape and elevation first. Add a custom radius, border, or shadow only through a documented token. Shadows should communicate elevation or a temporary state, not decorate an in-flow card.
- Do not stack a border, large shadow, and colored fill to compensate for unclear grouping. Fix alignment, spacing, and hierarchy first.

### Border, rounding, and elevation values

- **Border width:** use borders sparingly and keep one width across the interface, varying it only for meaningful states such as focus or selection. The official guidance names small **1px** for dense components and dividers and medium **2px** as the default for most contexts and focus rings. The token table also publishes a large **4px** token, but the current prose does not describe it as a default. Divider ends stay square when the line spans a container edge and are fully rounded when there is a gap at each end.
- **Rounded corners:** the current dedicated rounding page gives these S2 defaults:

| Corner role | Default | Typical use |
|---|---|---|
| Small | 4px | Small controls such as checkboxes and in-field buttons |
| Medium | 8px | Most components, extra-small and small cards |
| Large | 10px | Medium and large cards, panels, action boxes, select boxes, toolbars |
| Extra-large | 16px | Dialogs |
| Full | Half the height, no fixed token | Pill-shaped buttons, avatars, floating action buttons, search |

  Sharp corners are generally avoided and reserved for meaningful crisp edges. Nested corners should be optically proportional: subtract the gap from the outer focus-ring radius to choose the inner radius; never drop the focus ring just to make radii match.
- **Elevation:** Spectrum uses three shadow layers (key, transition, ambient) based on black. Key-light opacity is 8% for emphasized, 12% for emphasized-hover/elevated, and 16% for dragged; dark theme uses **three times** the light opacity. The control geometry is:

| Role | Key shadow (Y / blur) | Transition (Y / blur) | Ambient (Y / blur) |
|---|---|---|---|
| Emphasized | 0 / 1 | 1 / 4 | 2 / 8 |
| Emphasized hover or elevated | 0 / 2 | 2 / 6 | 4 / 12 |
| Dragged | 0 / 6 | 6 / 8 | 12 / 16 |

  Transition-layer opacity is 4% light / 12% dark and ambient is 8% light / 24% dark. Horizontal offsets and spread are zero. Emphasized and elevated share geometry but not meaning: elevated serves floating surfaces such as menus, popovers, and tooltips; emphasized and dragged belong to containers or controls whose state makes them lift. Dark theme also uses a border for floating surfaces; dialogs use the overlay layer without adding another shadow. Do not make up intermediate shadow levels.

## Design-data and token use

- Spectrum publishes three token tiers: **primitive/global** (for example `gray-100`), **semantic** (intent such as `accent-background-color-default` or `container-padding-medium`), and **component-specific** (for example `tooltip-maximum-width`). Names move from broad to specific for what, context, and state, or where, affected property, and option.
- Choose tokens in this order: start from the Spectrum component; prefer a semantic token that states intent; use a primitive only when no semantic match exists; use a component-specific token only inside that component. Do not hard-code the primitive behind a semantic token or invent a token when no appropriate role is published. The three tiers may hold different values by platform, theme, and density; that is expected, not an inconsistency to flatten.

## Motion handoff

Motion is owned by `interaction-motion`. It covers purpose, timing, easing, reduced-motion behavior, autoplay, and acceptance. When a product has chosen Spectrum, `interaction-motion` also holds the Spectrum 2 suggested timing and easing reference; do not restate or hard-code those values here.

## Related skills

- `spectrum-s2-composition`: app frame, navigation sizing, containers, component spacing, density, inclusive layout, icons, illustrations, and brand composition.
- `spectrum-component-guidance`: component purpose, hierarchy, feedback choice, and content slots at the design level.
- `spectrum-content-design`: voice, tone, grammar, error prose, onboarding text, link text, and alternative text.
- `react-spectrum-2`: React Spectrum 2 implementation, Provider, style macro, icons, testing, and migration.
- `spectrum-web-components`: the framework-agnostic `swc-*` implementation.
- `react-aria-accessibility`: accessible behavior for custom React controls built with React Aria.
- `spectrum-visual-review`: evidence-based review against the complete Spectrum set.
- `web-accessibility-and-themes`, `web-keyboard-focus-and-dialogs`, `web-forms-and-recovery`, `web-tables-and-filters`, `web-responsive-and-input`: complete Web behavior and accessibility, where the page uses those concerns.
- `interaction-motion`: all motion purpose, timing, easing, interruption, autoplay, and reduced-motion guidance, including the Spectrum 2 reference values.
- `web-review-and-handoff`, `ui-evidence-and-recheck`, `testing-strategy`: review, evidence, and validation ownership.

## Sources

Official sources consulted on 2026-12-18 (Asia/Shanghai):

- [Spectrum design system](https://spectrum.adobe.com/)
- [Attention hierarchy](https://spectrum.adobe.com/foundations/composition/attention-hierarchy)
- [Color](https://spectrum.adobe.com/foundations/color/color) and [Grays](https://spectrum.adobe.com/foundations/color/grays)
- [Typography system](https://spectrum.adobe.com/foundations/typography/typography-system)
- [States](https://spectrum.adobe.com/foundations/behavior/states)
- [Layout spacing](https://spectrum.adobe.com/foundations/layout-and-structure/spacing/layout-spacing)
- [Object styles](https://spectrum.adobe.com/foundations/styles/object-styles/overview)
- [Design tokens](https://spectrum.adobe.com/foundations/design-data/design-tokens), [border width](https://spectrum.adobe.com/foundations/styles/object-styles/border-width), [rounding](https://spectrum.adobe.com/foundations/styles/object-styles/rounding), and [drop shadow](https://spectrum.adobe.com/foundations/styles/object-styles/drop-shadow).

The cited pages are official Adobe guidance, not a certification of any product. Some older composition pages publish different radius values; the dedicated current rounding page above takes precedence and the conflict is preserved. Recheck the current documentation and installed implementation version before relying on a token name, weight, or feature.
