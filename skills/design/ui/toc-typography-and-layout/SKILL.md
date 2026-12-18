---
name: toc-typography-and-layout
description: "Specifies the light-theme ToC consumer mobile typography, spacing, grid, and surface-whitespace system, including font stacks, type scale, line breaking, numeric formatting, units, and the spacing ladder; use it when setting or reviewing type and layout for App or H5 visuals."
metadata:
  author: "devcui"
  version: "1.0.0"
---

# Typography and Layout for ToC Consumer Mobile

Apply this light-theme pure visual system within the scope defined by `toc-brand-and-color`. For visual handoff and token ownership, follow the root README's [Visual role and token handoff](../../../../README.md#visual-role-and-token-handoff) section. Values are design-canvas recommendations; units are defined below. Text colors and semantic contrast live in `toc-brand-and-color`, shape and icon values in `toc-shapes-surfaces-icons`, density definitions in `toc-data-viz-and-density`, and review priority in `toc-visual-review`. Source markers in this skill resolve to the source table owned by `toc-visual-review`.

## Typography

### Stacks and weights

- **Chinese-inclusive stack:** `"PingFang SC", "HarmonyOS Sans SC", "MiSans", "Source Han Sans SC", "Noto Sans SC", "Microsoft YaHei", sans-serif`.
- **Latin and numeral stack:** `"SF Pro Text", "Inter", Roboto, "Helvetica Neue", Arial, sans-serif`. Latin letters and Arabic numerals land in this stack first; Han characters fall back to the Chinese-inclusive stack. Use tabular figures in number-dense areas.
- Body and UI use at most one sans-serif Chinese/Latin family pair. Display/Title may use a separate display face when a brand face exists, but only at 28 pt or larger; without one, increase the same family to weight 700-800. Never use faux bold or faux italic.
- Use only weights 400/500/600/700/800. Below 20 pt, do not use thin faces under 300; 11-12 pt labels and captions use 500-600 so small text retains enough ink. Emphasize body with weight 600 or Ink900, not stacked underlines or uppercase.

### Type scale

| Role | Size / line height (pt) | Weight | Tracking (pt) | Typical use and default color |
|---|---|---|---|---|
| Display | 44 / 50 | 800 | -1.2 | Sole Hero main headline; max two lines; Ink900 on light ground, or white only on G1/re-tested qualified dark brand solid for a large headline |
| Title XL | 36 / 44 | 700 | -0.8 | Brand-chapter heading or immersive headline; Ink900 |
| Title L | 30 / 38 | 700 | -0.5 | Page or section heading; Ink900 |
| Title M | 24 / 32 | 700 | -0.3 | Subsection heading or visual emphasis; Ink900 |
| Headline | 20 / 28 | 600 | -0.1 | Module or figure-group heading; Ink900 |
| Body L | 17 / 28 | 400 | 0 | Relaxed/Immersive reading body; Ink900 or Ink700 |
| Body M | 15 / 24 | 400 | 0 | Standard body and primary explanation; Ink900 |
| Body S | 13 / 20 | 400 | +0.1 | Secondary explanation; Ink500 |
| Caption | 12 / 18 | 500 | +0.15 | Captions, time, auxiliary metadata; Ink500 or Ink300 |
| Label | 11 / 16 | 600 | +0.2; all-caps Latin may go to +0.5 | Very short category words and legend/axis-like identifiers; Ink500 or semantic text color |
| Numeric L | 48 / 52 | 800 | -0.8 | The sole core metric; Ink900 on light ground, white on a deep brand solid, never on G1 |
| Numeric M | 24 / 28 | 700 | -0.2 | Secondary metrics or key prices; Ink900 or B700 |
| Numeric S | 16 / 22 | 600 | 0 | Compact numbers and unit combinations; Ink900 |

- These are design-canvas values, not a requirement to show every role at once. A viewport shows at most five visible type levels, counted by the visible result of size x weight; one module uses at most three levels. Build hierarchy with the scale first, never a sixth color or fourth font.
- Negative tracking applies only to large Display/Title sizes; body copy is never tightened. The platform minimum font-size reference is 11 pt, and Label is already the smallest tier: never shrink it or scale whole artwork to pack in type [S1]. The display/title/headline/body/label role layering follows Material 3's five type roles [S6]; the numeric values here are this specification's consumer-mobile version.
- **Line heights:** follow the table. Display/Title XL are 1.14-1.22 times the font size; Title L/M are about 1.27-1.33 times; body is 1.50-1.78 times (15/24, 17/28, 17/30); captions and labels are 1.40-1.60 times. Never compress large headings until they collide with ascenders, and never use oversized leading that splits one paragraph apart.
- **Paragraph and heading spacing:** Label → Title 8 pt; Title → supporting text 8-12 pt; heading group → body 16-24 pt. Within one body style, use paragraph gaps Body L 12-16 pt, Body M 12 pt, Body S 8 pt. Before the next subsection after continuous paragraphs, leave 28-40 pt. Paragraph gaps stay smaller than in-paragraph line height so unrelated blocks do not appear separate.

### Line length, alignment, and wrapping

- **Line length:** Chinese body copy 18-26 Han characters per line; Latin body 32-42 characters; Display 6-9 Han characters per line; Title 8-14 Han characters per line. On the 390 reference canvas, the body column targets at least 270 pt/px. On a narrow H5 viewport such as 320 CSS px, body copy may reflow below 270 px with available width; there is no enforced minimum width and no horizontal scroll. Prefer removing a second carrying layer or extra horizontal padding and switching to a full-width single layer; never shrink Body M 15/24 to buy width.
- **Alignment:** body and headings default left-aligned, with their main edge on the same column. Center only a Hero main heading, standalone short sentence, or Numeric metric, for at most two consecutive lines; never center whole pages of body copy. Right-align or decimal-align only number and money columns. Never justify.
- **Line counts:** Display and Title at most two lines; Headline at most two; Caption at most two; single-line labels and numeric values do not wrap voluntarily. If a limit is exceeded, first drop one type tier, shorten the content, or use truncation; never squeeze line height or push tracking negative.
- **Truncation:** a title or short label beyond its intended two lines may use one trailing ellipsis. Body paragraphs are never hard-cut with an ellipsis and must wrap naturally and completely. Numbers, units, percentages, and key metrics are never truncated and never split across two lines.
- **Line-break prohibitions:** a full stop, comma, or closing quote cannot begin a line; an opening quote cannot end one. Never split an English word in the middle. Never separate a Han character from its unit or symbol. Normal wrapping may repair a lone character; do not type manual spaces to fake typesetting.

### Mixed scripts, numerals, and units

- **Han/Latin rhythm:** leave 0.2-0.25 em visual space between Han characters and Latin words or Arabic numerals. Prefer automatic typesetting spacing; never type full-width spaces by hand. Chinese copy uses full-width commas, full stops, enumeration commas, and quotation marks; English words, numbers, and units use half-width forms.
- **Weight and baseline:** mixed scripts keep the same weight and similar optical size. Latin all-caps full forms appear only in Label; never use all-caps English as ordinary body copy. English fallback fonts must not exceed the line height or baseline.
- **Numbers:** choose precision from metric meaning first, then keep identical decimal places on the same screen, column, and data series. Percentages default to one decimal and whole values keep `.0`, such as `12.0%` and `0.0%`; never mix `12%` and `12.5%` in one series. Money uses two decimals, `¥39.90`; keep the currency symbol tight to the left of the number and unbroken. Put no space before `%`; temperature is `26°C`; general measures use half-width numerals plus units with a half-space gap, such as `2.4 km`, `60 kg`, `30 min`; ratios and clock durations use half-width colon notation, such as `1:30`.
- **Large numbers and thousands:** exact amounts and counts use thousands separators, such as `12,800`. Chart axes and overviews may use locale-appropriate compact units: K/M/B for English (for example, `1.2K` or `3.4M`) and the corresponding ten-thousand/hundred-million units for Chinese (for example, `1.2` or `3.4` with those localized units); never mix abbreviation systems or locales within one chart. Exact values never use abbreviated decimal notation. A non-percentage integer zero is `0`, not `0.0`; percentage `.0` follows the same-series precision rule above.
- **Unbreakable combinations:** symbols and numbers, numbers with `%`/`°C`/currency marks, and units and values are single units. Number columns use tabular figures and align decimals. Never insert a space between a Chinese measure word and its number.

### Unit conventions

| Item | iOS | Android | H5 |
|---|---|---|---|
| Font size / line height / tracking | pt | sp | CSS px |
| Margins / spacing / sizes / radii / strokes | pt | dp | CSS px |
| Numeric relationship on the reference canvas | 1 pt ↔ 1 dp/sp ↔ 1 CSS px; 1:1 mapping, not physical pixels | Same; dp for layout, sp for typography | Same; proportions set on a 390 CSS px-wide reference canvas, with no breakpoint rules |

Example: Body M 15/24 → iOS 15/24 pt, Android 15/24 sp, H5 15/24 px; screen margin 24 → 24 pt/24 dp/24 px. Device pixel ratio is not an additional tier in this specification.

## Spacing and layout

### Spacing ladder (pt / dp / CSS px)

The base unit is **4**; prefer multiples of 8 for vertical rhythm. Within one module prefer the ladder values below. Optical correction allows ±1 pt and only for aligning icons with text. Listed scenarios are preferred uses, not exclusive thresholds; combinations outside the table must still sit on the base-4 ladder and state their grouping intent.

| Value | Role | Specific use |
|---|---|---|
| 4 | Micro | Tight gap between a numeral and symbol, adjustments inside an icon grid, two tiny indivisible markers |
| 8 | XS | Label and heading, same-group icon and accompanying text, two tightly related short lines |
| 12 | S | Small explanation and main sentence, body paragraph gap, subitems within a compact group |
| 16 | M | Tight padding on a standard carrying surface, image lower edge to caption, related content blocks |
| 20 | M+ | Common padding on a standard carrying surface, transition between two related information groups, short explanation to adjacent content group |
| 24 | L | Standard screen left/right margin, larger internal padding on a standard surface, heading group to body, relaxed image-text gap |
| 32 | XL | Different groups within one large section, transition from a Hero text block to what follows |
| 40 | 2XL | Adjacent sections in Standard, before the next major section heading |
| 48 | 2XL+ | Peak Standard section spacing, independent breathing room for one image, chapter turn |
| 56 | 3XL | Relaxed section spacing, whitespace above and below important images |
| 64 | 3XL+ | Immersive section gap, top buffer for an immersive Hero text block |
| 72 | 3XL extended | High end of adjacent Immersive section gaps, whitespace above and below large brand imagery |
| 80 | 4XL | Standalone brand moment, emotional whitespace between opening and closing |
| 96 | 4XL+ | Only an opening/closing scene with one block in the viewport; never daily information regions |
| 128 | 5XL | Rare full-screen manifestos or section covers; forbidden on ordinary content pages |

- **Rhythm inside a module:** target 3-4 spacing steps for the main gap rhythm between blocks in the same content module. Screen margins, grid gutters, icon optical correction, system components, and whole-section separators do not count. If body/component rhythm in one module shows five distinct values, first merge same-intent spacing. Prefer multiples of 8 for large vertical gaps; avoid unsystematic values such as 10/18/26.
- **Between-group vs within-group ratio:** spacing between distinct groups is at least twice the actual largest spacing inside either adjacent group (max inside 12 → at least 24 between; max inside 16 → at least 32). Standard section spacing 40-48 is at least twice the common carrying-surface padding 20. Do not let adjacent major blocks differ by only 4 pt.

### Canvas, column grid, and content width

- **Default canvas:** 390 pt wide reference. Standard/Relaxed usable left and right margins are 24/28, giving content widths 342/334. Full-bleed images and color blocks may bleed to screen edges; body copy and the Logo never cross inside the default margin. Text on immersive imagery stays 24 from the screen edge.
- **Column grid:** Standard and Immersive use 4 columns with a 16 gutter; Relaxed uses 4 columns with a 20 gutter. Body copy preferably spans all 4 or 3 columns; small images may span 2; a main image may span all 4 and bleed. Never cut body copy into one-column fragments merely to align ornament. At 390 width, Standard's 4-column width is `(390 - 48 - 3 x 16) / 4 = 73.5`; align to column lines, not decimals.
- **Structural reference:** Android's official guidance treats margins, columns, and safe areas as foundations of content structure and notes four columns as a common mobile-screen organization; its compact Standard margin example is 16 dp [S5]. This specification sets the default general-content page margin to 24 for a more relaxed consumer-brand character, while retaining 4-column alignment and consistent whitespace order. Group with light carrying surfaces and whitespace; avoid fencing every block with many dividers [S5].
- **Content width:** main content defaults to canvas width minus 2 x margin. Body line length prefers all 4 columns, keeping 18-26 Han characters per line. Images may occupy 2 columns or span 4. Do not arbitrarily build a long central column narrower than the main column. On the 390 reference canvas, the body column targets at least 270; narrow H5 reflows as above, with 270 never treated as a fixed cross-viewport minimum.
- **Alignment:** the first lines of all titles, body copy, and captions follow the same left guide; number and price columns align by decimal. Image edges snap to column lines. An intentionally overflowing Hero object happens in only one place and keeps a controlled 8-16 pt offset.

### Surface padding and whitespace rhythm

- **Carrying-surface padding:** Standard uses 16-20 normally (16 for small areas, 20 for common areas) and 24 for large surfaces; Relaxed 24-28; Immersive 28-32. Padding is visual whitespace on all four sides, not permission to stuff content into an ever-larger rounded shell. Keep only one group of related semantic content in a surface.
- **Section and module whitespace:** module top to first heading line at least the padding; heading to content 16-24; content end to bottom edge at least the padding. Section spacing is Standard 40-48, Relaxed 56-64, Immersive 64-72. The first content block after Hero is at least 32 away; never let a large heading press directly against the image just ended.
- **Nesting limit:** one outer image/content wrapper around a surface is enough. Nested surfaces allow only two levels: "outer different ground + inner white" or "Canvas + white." Do not make three same-color rounded layers. On the 390 reference canvas, after subtracting parent and child padding the body target width is at least 270. On narrow H5, if accumulated width falls below 270, first remove the second layer or the inner horizontal padding and use a full-width single layer; let body copy reflow naturally, never shrink its size or introduce horizontal scrolling.
- **Whitespace is not waste:** reserve 24-48 of clean space around the core image and main heading instead of adding another ornament. If the first screen has no protagonist, first enlarge the image/headline or remove modules; never add blank space to hide missing hierarchy.

## Related skills

- `toc-brand-and-color`: brand, imagery, palette, and text color; `toc-shapes-surfaces-icons`: radii, depth, material, and icons; `toc-data-viz-and-density`: chart labels, number formats, and the full density-mode comparison; `toc-visual-review`: source table owner, rule priority, and self-check.
