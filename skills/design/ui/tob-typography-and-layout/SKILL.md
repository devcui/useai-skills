---
name: tob-typography-and-layout
description: "Use when designing or reviewing ToB typography and layout for enterprise PC Web and admin interfaces, covering font families and weights, type scale, line height and tracking, paragraphs and alignment, CJK-Latin typography, spacing, margins, containers, and grids."
metadata:
  author: "devcui"
  version: "1.0.0"
---

# ToB Typography and Layout

## Typography

### Families, weights, and fallbacks

| Purpose | Font family (fall back left to right) | Rules |
| --- | --- | --- |
| Interface sans serif | `-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei UI", "Microsoft YaHei", "Noto Sans CJK SC", "Source Han Sans SC", sans-serif` | The default and only working typeface. Chinese text falls through to PingFang, Microsoft YaHei, or Source Han; only Latin letters and digits use Western faces such as Segoe UI, SF, or Roboto. |
| Reading serif | `Georgia, "Times New Roman", "Songti SC", "STSong", "SimSun", "Source Han Serif SC", "Noto Serif CJK SC", serif` | Annual reports, research long-form writing, and formal covers only. Do not use in everyday admin interfaces or mix serif and sans-serif body text. |
| Identifier monospace | `"JetBrains Mono", "SFMono-Regular", Consolas, "Liberation Mono", Menlo, "Microsoft YaHei UI", "PingFang SC", monospace` | Customer IDs, hashes, version numbers, and technical strings only. Never body text or primary numbers. |

Use only weights **400, 500, and 600**. 400 is body text; 500 is short labels, secondary values, and phrase emphasis; 600 is headings, key numbers, and short highly important text. Do not use 600 for paragraphs longer than 2 lines. Do not use 300 Light, 700+ Black, synthetic bold, or italic Chinese. Interface sans serif is the default. Reference systems support three restrained weights (400/500/600), main text sizes of 12/14/16, and the Productive/Expressive distinction `[S2][S5][S7][S11][S13]`. TDesign's common 12/14/16/20/36 scale and 8px rhythm show that small-scale hierarchy does not need a dozen sizes `[S17]`. The `[S#]` markers in this skill resolve in the official source table owned by `tob-visual-review`.

### Type scale, weight, line height, and tracking

Sizes and line heights are in px, shown as size/line height; tracking is in px.

| Tier/role | Size/line height | Weight | Tracking | Use and selection rules |
| --- | --- | --- | --- | --- |
| H1 | 32/40 | 600 | 0 | Unique page title; at most 1 per screen; covers and overview pages, not compact data pages |
| H2 | 24/32 | 600 | 0 | Large section heading; the most common highest-level heading on ordinary work pages |
| H3 | 20/28 | 600 | 0 | Subsections and key chapters |
| H4 | 18/26 | 600 | 0 | Small group headings and report subheadings |
| H5 | 16/24 | 600 | 0 | Compact group heading; being 2px larger than body is enough |
| H6 | 14/22 | 600 | 0 | Bold subheading at body size; do not overuse as decoration |
| Lead | 16/26 | 400 | 0 | Summary or introduction, ≤3 lines; do not give it H3's weight |
| Body | 14/22 | 400 | 0 | Default body text and dense explanations; corresponds to the common 14px main size `[S2][S5][S17]` |
| Reading Body | 16/26 | 400 | 0 | Long explanations, help/report prose, low-density reading; more open per line |
| Secondary | 12/20 | 400 | 0 | Time, units, footnotes, auxiliary information; never below 12px |
| Label | 12/18 | 500 | 0; all-caps Latin +0.2–0.4px | Legends, axis titles, short field labels; never uppercase or tracked Chinese |
| Data Numeric | 14/22 | 500 | 0 | Columnar values; enable tabular figures and right-align |
| Metric Secondary | 20/28 | 600 | 0 | Secondary metric values; at most 4 per screen |
| Metric Primary | 28/36 | 600 | 0 | Primary metric value; at most 1 per 1440×900 viewport |

An ordinary work page generally uses only **4–6 tiers**, for example "24/32, 20/28, 16/24, 14/22, 12/20"; do not use all of H1–H6 at once. Adjacent heading sizes differ by at least 2px. Build hierarchy first through size and weight; the next level usually changes only to a lighter neutral color and smaller spacing, not to another font family. The main heading may use sans serif with tracking 0 to −0.2px; negative tracking is only for pure Latin headings ≥28px, while Chinese headings always use 0. Use lining figures. Columnar comparisons, repeated comparisons, axes, and metrics use tabular figures so numeric columns do not jitter vertically.

### Paragraphs, line length, and alignment

- **Paragraph spacing.** Body 14/22 uses 12px (Compact: 8px); Reading Body 16/26 uses 16px. Keep line height constant inside a paragraph and do not substitute multiple blank lines for paragraph spacing.
- **Heading spacing.** Below H1: 16px; H2: 32px above, 12px below; H3: 24px above, 8px below; H4–H6: 16px above, 8px below. Compact H2 uses 24px above and H3 uses 16px above. The gap from a heading to its following body must be smaller than its gap to the preceding section.
- **Line length.** Reading Body targets 32–42 CJK characters or 60–75 Latin characters per line, with a body column of 560–720px (at 16px, 640–720px is steadiest). Long explanatory Body text uses 480–640px. Continuous prose wider than 760px needs more columns or a container adjustment, not a larger font.
- **Alignment.** Left-align all body text, headings, and labels. In columnar comparisons, align numbers on the right edge and decimal point; left-align times, IDs, and names. Never justify Chinese paragraphs or stretch gaps between characters. Center no continuous prose; only covers, single-value summaries, and short identifiers of at most 1 line may be centered.
- **Wrapping.** CJK text may break between characters while respecting punctuation prohibitions: a period, comma, or colon must not start a line; an opening parenthesis or quotation mark must not end a line. English wraps at word boundaries without automatic hyphenation; never split brand names, product names, version numbers, or units. Only URLs and very long code identifiers may wrap at `/`, `_`, `-`, or at any point.
- **Truncation.** Names and descriptions may use single-line ellipsis or at most 3-line ellipsis. H1/H2 may use at most 2 lines; if they do not fit, widen the column first or drop one heading tier, never hard-compress them into one line of tiny text. Never truncate amounts, dates, times, IDs, status meaning, primary metric values, or units; show them in full or let them wrap. An ellipsis marks clipped plain text only and must not hide multiple distinct values, counts, or key numbers.

### CJK-Latin mixing, punctuation, numerals, and units

- **Mixed-script spacing.** Keep a visual gap of about 1/4 CJK character width between Chinese and Latin words or standalone digits: about 2px at 14px and 3px at 16px. An ordinary ASCII space may provide it. Do not add spaces on either side of full-width punctuation. For example, in a Chinese sentence the values `3`, `SaaS`, and `12 ms` each take this gap. Keep internal spaces in multiword English terms and original case in abbreviations such as API, OAuth, SaaS, and PDF.
- **Punctuation.** Use Chinese full-width punctuation in Chinese-language sentences and half-width punctuation inside Latin phrases. Elide with the single character `…`, not `...`; use the en dash `–` for ranges without extra spaces on either side; use the multiplication sign `×`, not the letter x.
- **Thousands and decimals.** Group quantities with a half-width comma: `12,480`; keep a leading zero before a decimal: `0.86`. Fix decimal places within one column or series; do not drop trailing zeros because one value happens to be integral. Negative values use a leading minus `−` or `-`, consistently page-wide; red must never be the only sign.
- **Percentages.** Default to 1 decimal with no space: `18.6%`; keep 1 decimal throughout a comparison group, with integer percentages not rendered as 0 or 2 decimals. Distinguish percentage points from percentages: "growth of 2 percentage points" is not "growth of 2%". Proportion axes and legends retain at least 1 decimal unless the data source itself is integer.
- **Currency.** For RMB, no space after the prefix, thousands separators, and 2 decimals: `¥1,280.50`; put the minus before the symbol: `-¥128.50`. Do not mix `¥` and `CNY` prefixes on the same page. Put the unit convention in the chart axis or column header, not after every number.
- **Measures and time.** Put an ordinary space between a number and a Latin unit: `24 ms`, `1.50 GB`, `3.2 km`; `%`, `°`, `°C`, and `¥` stay tight to the number. Dates use `2026-12-18`; date-time uses `2026-12-18 09:30:00` in 24-hour time; ranges use `2026-12-10–2026-12-18`. Express durations consistently as either "2 hours 15 minutes" or `02:15:00`, never mixed.
- **Large numbers and identifiers.** A primary metric may be abbreviated with natural English magnitude words, such as `125 million` or `384 thousand`, but a group keeps one magnitude and labels its unit nearby. Detail and comparison tables keep exact values with thousands separators and never mix thousands, millions, and raw values in one column. IDs retain leading zeros, no grouping, and no wrapping: `CUS-004821`, `v3.8.2`.

## Spacing and layout

### Base unit and spacing scale

Use **4px as the base unit** and 8px as the main rhythm. Only 2px is available for optical alignment of icons and strokes; it is never routine spacing. Carbon's 2/4/8 multiple spacing, Fluent's 4px spacing ramp, TDesign's 8px spacer, and Ant's 8px grid are unified in this baseline table `[S3][S8][S15][S17]`.

| Spacing (px) | Typical use | Selection rule |
| --- | --- | --- |
| 2 | Optical centering of icon strokes; 1px-line optical compensation only | Never between sections |
| 4 | Very tight icon interiors or inline-cell relationships | Same-meaning information only; never a heading-body gap |
| 8 | Inline icon–text, adjacent short labels, compact paragraph spacing | Most common minimum visible gap |
| 12 | Subheading–description, paragraph spacing, tightly related rows | Default standard Body paragraph gap is 12px |
| 16 | Local within-group spacing, container padding, legend/annotation–body, image–caption | Routine within-group rhythm is 8/12px; 16px is local only. When 16px appears within a group, the group gap must be 32px |
| 24 | Group gap, inter-block gap, standard grid gutter, chart outer margin | Clearly larger than within-group gaps |
| 32 | Large block separation, standard left/right page margin, vertical canvas whitespace | Default work-page margin |
| 40–48 | Between chapters, between main content blocks, breathing room to the page end | At most 2–3 such step sizes across the whole page |
| 64 | Top-level chapter spacing in long-form reading, covers, and reports | Low-density reading or brand pages only |
| 80–160 | Brand covers and large topic chapters | Forbidden in everyday admin interfaces except an empty-canvas cover |

Use only 2–3 spacing levels in one local area; the less two objects relate, the larger their gap should be. **The gap between groups is at least 2× the actual largest adjacent within-group gap:** routine 8–12px inside starts groups at 24px; 16px inside requires 32px outside. Do not use 12px against 16px for adjacent roles, since the difference is too subtle. Vertical rhythm follows the 4px baseline; an inline exception of 6px is only for optical correction between 12–16px icons and accompanying text.

### Page margins, containers, and grid

| Context | Page margins / padding | Maximum container width | Rules |
| --- | --- | --- | --- |
| Standard administrative work page | Sides 32px; top/bottom 24–32px | 1600px | Default. Arrange content within the maximum width; extra space is split equally between the two sides. |
| Compact data work page | Sides 24px; top/bottom 16–24px | 1680px | For frequent comparison and dense data; enable across a whole region. |
| Long-form explanation or report | Sides ≥48px, plus a body column of 560–720px | Body 720px | Headings may left-align with the body column; illustrations may be wider than the body but retain its left baseline. |
| Brand cover or topic | Sides 64–96px; top/bottom 64px | 1200px | Brand imagery may bleed full width; text keeps the column width. |

- **Default grid.** 12 columns with a 24px gutter; a compact region uses 12 columns with a 16px gutter. Carbon's 2x Grid organizes columns and gaps with an 8px sub-unit `[S9]`; this baseline keeps that 8px rhythm but narrows the desktop column count to 12. Common splits are 12, 6+6, 8+4, 4+8, and 4+4+4. Content in any column spans at least 3 columns (about 240px of readable width), otherwise merge columns. Do not invent 5-column, 7-column, or other off-grid layouts; for finer data subdivision use a 4px subgrid rather than layering a second page grid.
- **Alignment.** The left edges of title, paragraph, legend, and image share at least one main alignment line. Items in one group align to column edges, not to an eyeballed "roughly equal" inset. Numeric columns align on the right edge; currency symbols and units are consistent across columns.
- **Indentation.** Each hierarchy level adds only 16px, with at most 2 body-text levels. Never mix 8px, 12px, and 20px indents. If grouping whitespace can express the relationship, do not indent.
- **Containers and whitespace.** From the content top edge to the first information group: ≤48px. On ordinary work pages, whitespace between two consecutive information blocks: ≤96px. Whitespace is a tool for alignment and grouping, not a goal; do not fill the first screen with blank space. Each page has at least one clear starting point (main title or primary metric) and a closing edge at the bottom; left and right page margins stay constant throughout.

## Related skills

- `tob-color-and-brand`, `tob-surfaces-and-icons`, `tob-data-viz-and-density`, and `tob-visual-review` own brand and color, surfaces and icons, data visualization and density, and precedence and review within this ToB baseline.
