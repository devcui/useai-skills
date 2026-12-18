---
name: tob-data-viz-and-density
description: "Use when designing or reviewing ToB data visualization and density for enterprise admin dashboards and analytics, covering categorical, semantic, and continuous palettes; axes, grids, legends, marks, and plot rules; and Standard and Compact mode selection and limits."
metadata:
  author: "devcui"
  version: "1.0.0"
---

# ToB Data Visualization and Density

## Data visualization

A chart is a data-encoding area, not a brand illustration area. It obeys the neutral canvas, semantic colors, and emphasis budgets in `tob-color-and-brand`, but may use the discrete color order below to distinguish categories. The categorical order is a synthesized baseline of this team specification, not the original palette of any vendor.

### Categorical color order, semantic colors, and continuous scales

| Order | Name | Value | Primary use |
| --- | --- | --- | --- |
| 1 | Brand primary | Follows the adapted brand; default `#2456D6` | First category, main series, data objects originating from the brand |
| 2 | Cyan | `#087C8B` | Second category and comparison series |
| 3 | Amber | `#C86A0A` | Third category and series needing warm contrast |
| 4 | Purple | `#6B4FC2` | Fourth category |
| 5 | Rose | `#C23B72` | Fifth category |
| 6 | Lake blue | `#2B86B8` | Sixth category |
| 7 | Olive | `#6F7D1A` | Seventh category |
| 8 | Blue-gray | `#64748B` | Eighth category, used directly only when the category count is ≤8 |

- **Assignment and the 8-group ceiling.** The order is fixed at 1→8. One entity keeps the same color in every chart; a new category takes the next color and categories are never reordered by current value. **When there are ≤8 categories, color all directly in 1→8 order (8th is `#64748B`). When there are >8 categories, keep only colors 1→7 and merge the 8th and every later category into Other, using `#6F8296`; derive no new hue.** A single chart is advised to use ≤6 color groups. The hard ceiling is always 8 visual color groups: ≤8 categories may use all eight colors 1–8; >8 categories may use 1–7 plus Other, again 8. Other does not occupy a categorical-order slot and a 9th color never appears.
- **Contrast of marks.** Every categorical color and Other, when used as a graphic mark, is ≥3:1 on every allowed actual solid background: white, Canvas, Soft, and Muted. Default Other `#6F8296` measures 3.96/3.62/3.75/3.52:1 on white/Canvas/Soft/Muted. After replacing the brand or background, recalculate.
- **Semantic colors.** They express facts only: success/positive `#12805C`; warning `#B45F06`; error/negative `#C43D47`; information `#2456D6` (the default-brand value; follow `tob-color-and-brand` for a non-blue brand); neutral `#5F7185`. In one chart, a semantic color must not simultaneously serve as an ordinary category color. When a chart has both categories and status, distinguish status with shape, outline, or annotation rather than reusing a category color. Never rely on red and green alone for growth and decline: include a sign, arrow, or text as well.
- **Continuous scales.** For a continuous quantity, use the single-hue ordered ramp `#EEF4FF → #B9D0FF → #7FA5F5 → #4C78E3 → #2456D6 → #14368C`, with higher values darker. Use a diverging scale only when a genuine positive/negative or midpoint meaning exists: `#2456D6 → #7FA5F5 → #EEF2F6 → #E8B477 → #C86A0A`. The midpoint is always neutral; never default to a red-green two-color diverging scale.

### Axes, grids, legends, and annotations

- **Title and unit.** Chart title: 14/22, 600, `#152334`, at most 1 line. Subtitle/unit: 12/18, 400, `#5F7185`; state a unit such as `Unit: CNY 10,000` only once, not after every tick. Title, legend, and plot share one left baseline.
- **Axis lines.** Bottom axis/baseline: 1px `#BAC6D3`. When negative values exist, slightly emphasize the zero line at 1px `#5F7185`. Hide redundant top and right axes by default. Bars and area charts start from 0; a line chart with a nonzero origin must say so on the axis or in an annotation.
- **Grid.** Default to horizontal grid lines only: 1px solid `#E7ECF2`. Use a vertical grid only when a dense time series genuinely needs time-point alignment, then use `#EEF2F6`. Y-axis major ticks: 4–6 including 0. Grid lines are not heavy or dashed, add no shadows, and never become thick color bands.
- **Axis text.** Tick labels: 12/18, 400, `#5F7185`; axis titles: 12/18, 500, `#4A5D74`. Keep tick labels horizontal. When tilting is unavoidable, tilt no more than −45°; never stack Chinese characters vertically. Right-align numeric-axis ticks and left-align category-axis ticks; use uniform decimal precision and units across all ticks.
- **Legend.** Set legend text at 12/18, 500, `#4A5D74`, consistent with Label in `tob-typography-and-layout`. Filled-series swatches are 8×8px with a 2px radius; line series use a 12×2px short segment. Swatch-to-text gap: 6–8px; gap between items: 16–24px; distance from the plot: 8–12px. With ≤4 series, direct labels are preferred; show a legend when a shared color key is needed or there are ≥3 series. Prefer above the plot, on the left or centered toward the right. Default to a single column with at most 8 items; above 8 categories, merge first as specified for the color order and do not fold the legend into multiple columns.
- **Direct labels.** Use 12/18, 500, `#4A5D74`, placed 6–8px from the mark. Label only series ends, extrema, thresholds, or ≤6 key points; do not label every point of a dense series. Text must never cover a line, bar, data point, or axis tick; leave whitespace inside the plot when needed.

### Plot area, whitespace, and drawing limits

- **Canvas and dimensions.** The surrounding information surface stays opaque white or light-gray canvas. Standard plot height: 220–320px (Compact: 180–260px); a single chart is ≥320px wide. Prefer 16:9 or 2:1; a narrow-column chart is never below 4:3. Side-by-side charts use a 24px gutter (Compact: 16px) and share a bottom alignment on the same row.
- **Whitespace.** Outer chart padding: 24px (Compact: 16px). Inside the plot, leave 40–56px at the left/right as required by axis labels, 8–16px at the top, and 32–40px at the bottom, excluding any external legend. Above the highest datum, the Y-axis limit leaves 10–15% headroom unless the chart is 100% stacked. Do not inflate whitespace to force one chart across the whole viewport, and do not squeeze axis labels below 12px to fit one screen.
- **Marks and lines.** Primary series line width: 2px; other series: 1.5px. Point markers are 6–8px in diameter at the center; non-key points may omit markers. Bars use solid fills, with a visible gap between bar groups (usually 15–25% of band width) and 2–4px between bars within one group. An area chart may use a 12–18% opacity fill of the same hue as an area encoding only. No gradients, glows, 3D, bevels, textures, shadows, or extruded bars. Data fills must not be confused with the translucent surfaces in `tob-surfaces-and-icons`.
- **Text priority.** Title > direct annotation > axis tick > unit > legend. No decoration, grid line, or reference line may be darker, brighter, or thicker than a data line or annotation. Annotation and threshold lines may be 2px dashed, but must not use the same solid color as a series.

## Density modes

Only two global visual modes exist: **Standard** (the default) and **Compact**. Standard suits most admin consoles, explanatory pages, and reading results. Compact suits data-dense areas needing repeated cross-item comparison within one screen where the field structure is stable and values/comparisons dominate, such as high-frequency operations, monitoring, audit, and cost analysis. Carbon's distinction between Productive (dense, efficient) and Expressive (open, editorial) supports choosing by task density rather than screen size `[S7]`. The `[S#]` markers in this skill resolve in the official source table owned by `tob-visual-review`.

| Visual item | Standard | Compact | Change rule |
| --- | --- | --- | --- |
| Base spacing / rhythm | 4px base, 8px dominant | 4px base, 4px appears at tighter levels | Always step by 4px in either mode |
| Page left/right and top/bottom margins | 32 / 24–32px | 24 / 16–24px | Compact saves outer margin only; never flush to 0 |
| Grid gutter | 24px | 16px | 12 columns unchanged |
| Section spacing | 40–48px | 24–32px | Adjacent major regions still at least 24px apart |
| Group spacing | 24–32px (24 when adjacent within-group maximum is ≤12px; 32 when it is 16px) | 24–32px (24 when adjacent within-group maximum is ≤12px; 32 when it is 16px) | Group gap ≥2× actual largest adjacent within-group gap; Compact never compresses group gaps below 24px |
| Inline icon–text gap | 8px (16px icon) | 6px (16px icon) | Optical correction only; icon grid unchanged |
| Paragraph spacing | 12px (Reading: 16px) | 8px | Use the spacing values rather than blank-line substitution when compressing |
| Body | 14/22, 400 | 13/20, 400 | Compact body minimum 13px, never 12px |
| Auxiliary text / labels | 12/20, 400; 12/18, 500 | 12/18, 400; 12/16, 500 | Never below 12px in any mode; label line height must not fall below its font size |
| Headings | H1 32/40, H2 24/32, H3 20/28 | No H1; H2 24/32, H3 18/26, H4 16/24 | Highest heading on a Compact page is H2; do not enlarge further |
| Chart plot height / outer-and-inner padding | 220–320px / 24px | 180–260px / 16px | Axis labels remain ≥12px |
| Radii, shadows, palette, icon style | See `tob-color-and-brand`, `tob-surfaces-and-icons` | Unchanged | Compact does not mean harder edges, more black, or more shadow |

**Selection rules.**

- Use Standard by default. Switch a page, or one continuous data region, to Compact only when it is high-frequency, requires repeated cross-item comparison, and has significantly higher information density than an ordinary page. Decide from task density, not the font preference of "looking more professional."
- **Compact compression order.** First reduce outer margins and inter-section spacing (by 8–16px each), then within-group and paragraph gaps (by 4–8px each), and only last move body from 14/22 to 13/20 and reduce auxiliary line height by 2px. Never shrink icons, compress chart axis labels, or use 11px text to achieve Compact.
- A page has only one base mode. A compact data region must be clearly separated by at least 32px of whitespace or a primary section boundary; do not interleave it with Standard as "semi-compact." All groups inside a compact region keep the same spacing tier; do not arbitrarily make the first two rows 8px and the last three 12px.
- **Prohibited:** a third "ultra-dense" mode; body <13px in Compact or <14px in Standard; labels <12px; enabling Compact on low-density reading pages such as covers, long-form articles, reports, or product introductions; removing paragraphs, shrinking margins to 0, or pushing charts below 180px just to fit 10 more records.

## Related skills

- `tob-color-and-brand`, `tob-typography-and-layout`, `tob-surfaces-and-icons`, and `tob-visual-review` provide color and brand, typography and layout, surfaces and icons, and precedence and review for this baseline.
