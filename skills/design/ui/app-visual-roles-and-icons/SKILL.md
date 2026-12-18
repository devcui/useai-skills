---
name: app-visual-roles-and-icons
description: "Define and review app visual semantics for typography, color, materials, icons, imagery, and brand, including the App light fallback and shared App/Web/H5 dark, high-contrast, and reduced-transparency fallback roles."
metadata:
  author: "devcui"
  version: "1.0.0"
---

# App visual roles and icons

## Scope and ownership

Use this fragment to decide what visual roles *mean* and how they stay available across appearance and accessibility modes. It does **not** prescribe one permanent visual style. For consumer products, `toc-visual-review` may choose an optional light-brand layer for exact colors, type scale, spacing steps, radii, shadows, surface textures, icon shapes, image style, chart visuals, and layout density. That layer covers light appearance only; it does not own dark mode, enhanced contrast, or reduced transparency.

This fragment owns the shared semantic fallback values for native App work when no target system, product design system, or complete brand layer supplies them. For Web/H5 light appearance, the matching ToB or ToC light layer remains the visual source. When no design system exists, the table below is the **single shared fallback** for semantic roles in Web/H5 dark mode, high contrast, and reduced transparency. Web/H5 skills including `web-accessibility-and-themes` own their own triggers, system-following behavior, contrast enhancement, and acceptance, but must reference these role values rather than defining another hex palette. This fragment defines role semantics and fallback values only; for machine-readable token ownership and export, follow [Visual role and token handoff](../../../../README.md#visual-role-and-token-handoff).

## Typography: type expresses hierarchy and supports reading

- Use semantic roles rather than arbitrary point sizes. Decide the role first, then the size. Apple HIG provides system text styles and Dynamic Type; Material 3 uses **Display, Headline, Title, Body, and Label** with **15 baseline styles** and corresponding **emphasized** styles in the current system. HarmonyOS provides system fonts with clear readability across devices. Do not copy Material's numeric values into this skill.
- Allow **one strongest heading level per screen**. Avoid overlong body lines; adapt line height to language and text size. Do not use ultra-thin weights, or rely on light grey alone, to carry important information.
- Button labels use clear verbs. Avoid the barriers created by all caps; use sentence case or the appropriate localization convention for the platform. Align and format numbers, amounts, and dates for quick scanning.
- Layout must remain stable when a font fails to load, the language changes, or text is enlarged. Custom brand fonts must never make body text or error messages unreadable.

## Color: every color carries meaning

- **Semantic color before decoration.** Use the primary role for main actions, selected states, and key emphasis, with the same meaning mapped to the same color throughout the app. Material 3 roles such as `primary`, `on-primary`, `container`, `surface`, and `outline` express **usage pairings**, not an arbitrary palette.
- **Never use color alone.** Selected, error, success, and disabled states also need an icon, text, shape, underline, or contrast change. Apple explicitly requires that color is not the only way to communicate information.
- **Contrast and appearance modes.** Text must contrast with its background. Test both light and dark appearances; a simple inversion is not enough. Apple semantic colors adapt to appearance and Increase Contrast. Material 3 color roles can support dynamic color, but text must remain readable.
- **Use brand color sparingly.** Large backgrounds, the main call to action, and status colors have distinct boundaries. Do not paint both tappable links and non-interactive descriptions in the brand color.

## Materials, hierarchy, and dark mode

- **Apple Liquid Glass:** the current HIG materials guidance places Liquid Glass in the **control and navigation layer**, emphasizing hierarchy, vitality, and system coherence. Regular and clear variants are used only over suitable backgrounds and must keep content readable. Use the platform's materials and semantics instead of stacking arbitrary translucent glass over body text.
- **Material 3:** express hierarchy with tonal surfaces, elevation, and color roles. Verify contrast for dynamic color and both themes; do not sacrifice body-text readability.
- **Dark mode:** follow the system appearance and support light, dark, and automatic modes. Do not force a separate app-only switch. Avoid abrupt pure-black and pure-white hard cuts. Check images, shadows, materials, and status colors; confirm legibility when the system's Increase Contrast or Reduce Transparency setting is enabled. A few immersive media experiences may intentionally be darker, but that is not a reason for the app as a whole to omit dark mode.
- **Reduce Transparency and enhanced contrast:** when either is enabled, translucent materials must become opaque or higher contrast. Background texture must not swallow information. Use appropriate system material layers for navigation and controls, never as a decorative wash over body text or critical states.
- **Motion handoff:** brand expression may include motion, but it must follow `interaction-motion`; haptic and sound behavior belongs to `gesture-haptics-and-sound`, not this fragment.

## App icons, interface icons, images, and brand

- **App icon:** keep the silhouette clear and recognizable at small sizes. Prepare the system's default, dark, tinted, and other appearance variants with appropriate resources rather than forcing one set of colors into every mode. Do not repeatedly reuse the app icon as an in-product button or ornament. Apple also warns against concentrating brand color in the icon while neglecting the product experience.
- **Interface icons:** prefer system icon families such as SF Symbols and Material Symbols; keep stroke width, style, and meaning consistent. The same action uses the same icon throughout the app. Hide decorative icons from assistive technology; every functional icon must have an accessible name.
- **Images:** let imagery support the content rather than pile on decoration. Preserve the subject, important text, and identifying features when cropping. Avoid blur or stretching at any aspect ratio or in either light or dark mode. Informative images need alternative text; follow `app-privacy-and-accessibility` for the full accessibility rules.
- **Brand:** voice, color, typography, and motion make a coherent system, but give way to platform familiarity. Keep tone consistent in onboarding, empty states, and error pages. An empty-state illustration can never replace an actionable control.

### Material Symbols resource boundary

Six illustrative icon files belong with this fragment under [`assets/open-resources/`](assets/open-resources/):

- `material-symbols-home-outlined.svg`
- `material-symbols-search-outlined.svg`
- `material-symbols-settings-outlined.svg`
- `material-symbols-favorite-outlined.svg`
- `material-symbols-person-outlined.svg`
- `material-symbols-notifications-outlined.svg`

These are **Material Symbols Outlined** examples: 24×24 SVG assets from Google's Material Symbols family, licensed under Apache License 2.0 as supplied in `assets/open-resources/LICENSE-Apache-2.0.txt`. They are examples of a system icon family, not the only permitted family. Keep the accompanying license with the files. That license covers those Google samples, not the original prose in this library, Apple SF Symbols, or platform trademarks. Refer to the local folder for the assets; this fragment does not copy their bytes into Markdown.

## Visual fallback: semantic roles for light, dark, high contrast, and reduced transparency

### When to use the fallback

1. **First choice — target platform semantic colors and materials.** Use current system roles and APIs, such as iOS dynamic system colors/materials or Material color roles, so appearance and accessibility settings respond through the platform. There is no need to override them with the values below.
2. **Existing product design system — keep its roles and measure contrast.** Do not replace a tested product palette with this generic baseline.
3. **Fallback only when needed.** Use the table when there is no existing system or design system, the project is a non-ToC app, or `toc-visual-review` has not supplied paired dark/high-contrast values. These are **team-chosen baseline values for availability and legibility**, not official Apple, Google, HarmonyOS, or other platform values.
4. **Brand-layer boundary:** a `toc-visual-review` light palette, type scale, and spacing may refine the light appearance. Never simply invert those light colors or carry them into dark mode. If brand colors are adopted, supply corresponding dark, enhanced-contrast, and reduced-transparency roles and verify them. If they are not supplied, use this table and record in design handoff which brand visuals are still undecided; lack of brand sign-off never waives dark-mode acceptance.

### Shared semantic role values

| Semantic role | Light fallback | Dark fallback | Use and constraint |
|---|---|---|---|
| Canvas | `#F6F8FB` | `#10151C` | Large page background; do not use pure black in dark mode or hard-cut white text backgrounds. |
| Surface | `#FFFFFF` | `#18212C` | Solid base for body content, forms, navigation, and main content. |
| Surface Raised | `#FFFFFF` | `#222D3A` | Overlays, menus, and bottom panels; distinguish them with borders or hierarchy differences, not shadow alone. |
| Text Primary | `#172130` | `#F3F6FA` | Headings, body text, and key numbers. |
| Text Secondary | `#4C5C70` | `#C2CDDA` | Secondary body text, labels, icons, and supporting notes; must not carry essential information. |
| Accent / Link | `#1F55C7` | `#9EC5FF` | Links, selected/focus semantics, and primary emphasis; keep its same-screen area limited. |
| On Accent | `#FFFFFF` | `#0E1B2D` | Only on the corresponding solid Accent background; never on ordinary dark backgrounds. |
| Control Border | `#7D8A9A` | `#7C8C9F` | Non-text boundaries for inputs, checkboxes, radio buttons, and tappable cards; never rely on shadow instead. |
| Success | `#0B6B4B` | `#6FD6AA` | Text and icons for success or completion; pair with text or shape, not color alone. |
| Warning | `#7A4A00` | `#F2C66D` | Text and icons for warnings or risk; never use decoratively without risk semantics. |
| Error | `#B42332` | `#FFB4AB` | Text and icons for errors or destructive outcomes; always pair with an icon and text. |

### Contrast floor and actual backgrounds

- Every text/status color in the table reaches **WCAG normal-text contrast ≥ 4.5:1 by relative luminance** on its corresponding solid Canvas and Surface backgrounds. Control borders reach **≥ 3:1** against adjacent surfaces.
- In real interfaces, text often sits on images, gradients, or translucent layers. Re-measure against the **worst-case composited actual background**. A value being in this table is not evidence that a particular screen passes contrast.
- Do not round contrast results up or waive them because the palette is predefined; use `app-privacy-and-accessibility` for the full contrast acceptance rules and official platform thresholds where they are stricter.

### Dark mode and high contrast are adjustments, not inversion

- Do not mechanically invert colors. In dark mode, raise surface lightness in steps while keeping text and Accent bright enough. Check status colors, disabled/selected states, icons, separators, and image edges.
- When system **Increase Contrast / high contrast** is enabled, strengthen body text, control boundaries, focus indicators, and error states. This table is a role baseline, not a third set of guaranteed high-contrast hex values: emphasize legibility and distinguishability over brand decoration, and re-verify the resulting roles.
- Never let success, error, disabled, or selection rely on hue alone; the text, icon, shape, and boundary alternatives must survive the enhanced-contrast mode too.

### Reduced transparency and material substitution

- Use Apple Liquid Glass or another platform material at its appropriate layer. Never use arbitrary glass over body text, inputs, or critical states.
- When **Reduce Transparency** is enabled or the target system requests less transparency, replace control and navigation materials with **opaque Surface or Surface Raised**. Preserve hierarchy using solid fills, borders, font weight, and spacing. Translucent text remaining readable is not the only acceptance test.
- When **Reduce Motion** is enabled, a transition cannot be the only way to understand state; verify the state directly and follow `interaction-motion` for the motion substitute.

### Projects without a consumer brand

Reuse the project's existing design system, or use this table with the target platform's semantics. If brand visuals are not yet finalized, hand them to the visual owner as an explicit open item. Engineering must not invent theme values independently.

## Related skills

- **App entry and review:** `app-experience-foundations` is the entry for scope and flows; `app-review-and-handoff` covers review, evidence, and source routing.
- **App neighbors:** `app-privacy-and-accessibility` owns contrast checks and accessibility acceptance; `app-layout-and-touch` covers adaptive layout that uses these roles.
- **Cross-family:** `web-accessibility-and-themes` consumes the shared fallback for browser H5 themes; `toc-visual-review` supplies only the optional light-brand layer; `interaction-motion` and `gesture-haptics-and-sound` own motion, gestures, haptics, and sound.
- **Implementation:** use `code-change-practices`.

## Sources and provenance

Official guidance consulted at the **2026-12-18 (Asia/Shanghai)** baseline:

- Apple HIG: [Typography](https://developer.apple.com/design/human-interface-guidelines/typography), [Color](https://developer.apple.com/design/human-interface-guidelines/color), [Dark Mode](https://developer.apple.com/design/human-interface-guidelines/dark-mode), [Materials](https://developer.apple.com/design/human-interface-guidelines/materials), [App icons](https://developer.apple.com/design/human-interface-guidelines/app-icons), [Icons](https://developer.apple.com/design/human-interface-guidelines/icons), [Images](https://developer.apple.com/design/human-interface-guidelines/images), [Branding](https://developer.apple.com/design/human-interface-guidelines/branding), [Accessibility](https://developer.apple.com/design/human-interface-guidelines/accessibility).
- Google: [Material 3 typography](https://m3.material.io/styles/typography/overview), [color roles](https://m3.material.io/styles/color/roles); Material Symbols is a permitted system icon family, and the bundled examples are governed by the local Apache 2.0 license, not by this prose's license.
- HarmonyOS: [General app UX experience standard V31, updated 2026-10-28](https://developer.huawei.com/consumer/cn/doc/design-guides/ux-guidelines-general-0000001760708152).
- WCAG: [Understanding SC 1.4.3 Contrast (Minimum)](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) clarifies relative-luminance contrast and the 4.5:1 / 3:1 thresholds used by the team fallback.

The HIG and Material role semantics and component behaviors are official guidance from their owners. The 11-row fallback palette, its availability rules, and the workflow around brand-layer gaps are **team baseline**, not official platform values.
