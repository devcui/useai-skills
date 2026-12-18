---
name: toc-data-viz-and-density
description: "Specifies light-theme ToC consumer mobile chart colors, axes, marks, labels, whitespace, and Standard, Relaxed, and Immersive density modes; use it when designing or reviewing data visualizations or choosing layout density for App or H5 visuals."
metadata:
  author: "devcui"
  version: "1.0.0"
---

# Data Visualization and Density for ToC Consumer Mobile

Use this light-theme pure visual system within the scope and palette system in `toc-brand-and-color`; typography and spacing are in `toc-typography-and-layout`, shape and icon rules in `toc-shapes-surfaces-icons`, and priority and review in `toc-visual-review`. Source markers in this skill resolve to the source table owned by `toc-visual-review`.

## Chart palette and semantic colors

| Order | Value | Name | Default use |
|---|---|---|---|
| C1 | #5B4BFF | Iris purple (default brand primary; adapts with an existing brand) | Default single series; first category in a multi-series chart |
| C2 | #C64F2E | Coral | Category 2 |
| C3 | #087C75 | Teal | Category 3 |
| C4 | #A37A00 | Marigold | Category 4 |
| C5 | #2C8FE6 | Sky blue | Category 5 |
| C6 | #C656B8 | Orchid purple | Category 6 |
| C7 | #718C3A | Olive | Category 7 |
| C8 | #756A8E | Rock purple-gray | Category 8 |

- Checked C1-C8 contrast against white / Canvas / Tint: C1 5.391/5.007/4.775; C2 4.606/4.278/4.080; C3 5.060/4.700/4.481; C4 3.932/3.652/3.482; C5 3.399/3.157/3.010; C6 3.871/3.596/3.429; C7 3.808/3.537/3.373; C8 4.990/4.635/4.419, all at least 3:1. "Other" uses neutral Ink300 #6D637B: 5.644/5.242/4.998:1 on white / Canvas / Tint. Categorical marks sit only on pure white/Canvas/Tint. An area fill at reduced opacity never carries thin lines, borders, or recognition of critical graphics; key marks use a solid color or a direct text label. Recalculate item by item after changing a brand or background.
- Use categorical colors strictly in C1 → C8 order. Never reorder by personal preference or change one category's color between charts. Above eight categories, merge the remainder into neutral Ink300 "Other." Categorical colors belong only on data marks (lines, bars, points, areas), never as semantic hints.
- Use the semantic solid colors for Success/Warning/Error/Info data meanings: Success #0F9D79, Warning #B36A00, Error #D92D4B, Info #2B6FE8. Their full triads and contrast checks are in `toc-brand-and-color`; main markers must meet at least 3:1 against their actual light ground. Never borrow C2 coral or C4 marigold for status. If one chart contains both categories and status targets, show status with semantic color plus direct text labeling; categories remain in C1 order.
- A single series uses C1; two series prefer C1 + C2; more follow the order. With at most four series, prefer direct labels at the line end or bar top to avoid trips to a legend. Color is never the only identifier; add at least position or shape. Area fills use the series color at 8-16% opacity and fade to transparent.

## Axes, grid, and marks

- **Axis range:** bar and area charts start at a zero baseline so magnitude is compared by height. Line charts may use a fixed or dynamic axis for the data range, but must mark the starting value; for a non-zero start, avoid exaggerating small changes [S3]. Never present a zero-truncated chart as a comparable bar chart.
- **Ticks:** vertical axis has 3-5 ticks, including zero or an explicit origin; horizontal axis has 4-6 labels. Choose familiar intervals such as 0, 5, 10 [S3]. Keep horizontal-axis labels horizontal, never rotated 45°; if they do not fit, reduce labels while keeping first, last, and key points.
- **Axes and grid:** keep horizontal grid only, 1 pt/dp/px thick in Line100 #ECE5EF; the zero/baseline may deepen to Line200 #D9D0E1. No full grid lattice, no vertical grid except in a scatter plot, no thick black axes, and no 3D base. A dense grid competes with the data; data marks must be the strongest foreground contrast in the chart [S3].
- **Mark sizes:** lines are 2.5 pt, emphasized series may reach 3.5 pt, with round caps and joins. Data points are 6-8 pt in diameter and appear only at key points or when there are few points. Bars are 12-24 wide; bars in a group have 4-8 gaps. Bar tops have radius 4 and bar bases 0. Adjacent color blocks in stacked areas/bars leave a 1.5-2 pt ground-color slit [S3]. Donut inner diameter is 60-68% and category-segment gaps are 2-3 pt.

## Legends, labels, and chart whitespace

- **Text inside charts:** chart title 16/24, weight 600-700, Ink900; unit/measure note 12/18, weight 500, Ink500; axis ticks Label 11/16, weight 500, Ink300, with tabular figures; direct data labels Caption 12/18, weight 600, Ink900. Axis text never overpowers the title. Legends are 12/18, weight 500, Ink500.
- **Legend or direct labels:** color dots 8 pt, dot-to-text gap 6 pt; horizontal gap between legend items 16-24; legends may wrap but never clip. With at most four series, prefer naming at the line end/bar top; above four, use a legend. Put values on bars only at the peak, target, or a few key points; avoid a number on every bar and the resulting noise.
- **Whitespace and size:** a chart fills its layout column within a 390 pt content width, with the plotting area at least 60% of module width. Line/bar charts are 180-240 high; donut diameter is 140-168. Leave 16-24 above the chart for title/legend and at least 32 below to the next block. Never push data marks against an edge; keep 8 pt padding to the right of vertical-axis labels. Reserve 20-24 clear space all around. Backgrounds are pure Canvas/white/Tint; never cross a chart with texture, gradient, photo, or decorative arc.
- **Number format:** on axes use locale-appropriate compact units with at most one decimal: K/M/B in English (for example, `1.2K` or `3.4M`), or the corresponding Chinese localized ten-thousand/hundred-million units (for example, `1.2` or `3.4` with those units); never mix abbreviation systems or locales within one chart. Exact readings use thousands separators. Keep identical decimals within one series. Percentages default to one decimal and whole values retain `.0`, such as `12.0%` and `0.0%`; never omit `.0` for an integer. A non-percentage zero shows `0`; the minus sign sits immediately before the number. State a unit once, in the axis title, first tick, or chart note, not on every tick.
- **Chart prohibitions:** no 3D pies, exploded charts, rainbow color order, shadowed or gradient lines, thick borders enclosing every data point, dual Y axes creating visual illusion, or decorative icons serving as a zero line. Never use peach-apricot accent for error/warning, and never use error red to decorate a "growth" curve.

## Density modes

Choose density by content character and screen task, not device width. One content block must stay consistent from start to finish; an Immersive segment may open Hero and later body may return to Standard, but the switch happens only at a section boundary.

| Dimension | Standard | Relaxed | Immersive |
|---|---|---|---|
| When to choose | Information-heavy consumer homepages, product/content feeds, account or utility pages; clear and rhythmic without crowding | Lifestyle features, brand stories, image-led reading, pages meant to be read slowly | Launch/event key visuals, brand landing pages, emotionally strong Hero; the first screen communicates only one thing |
| Screen left/right margin | 24 | 28 | Full-bleed image/color block 0; text layer 24 |
| Columns/gutter | 4 columns / 16 | 4 columns / 20 | 4 columns / 16; full-bleed media may span full width |
| Section spacing | 40-48 | 56-64 | 64-72 |
| Carrying-surface padding | 16-20 (large surfaces may use 24) | 24-28 | 28-32 |
| Body and line height | Body M 15/24 | Body L 17/28 | Body L 17/30 |
| Page main heading | Title L 30/38 | Title XL 36/44 | Display 44/50 or Title XL 36/44 |
| Paragraph gap | 12 | 12-16 | 16 |
| Image to next body paragraph | 16 | 24 | 24-32 |
| Hero share of first-screen height | 40-48% | 48-58% | 64-72% |
| Brand solid area (excluding photos) | 8-15% | 8-15% | 18-32% |
| Peach-apricot accent area | 1-3% | 1-3% | 2-4% |
| Radius baseline | Usually R4=16, few R5=24 | Usually R5=24, local R6=28 | Large surfaces R5=24/R6=28; full-bleed edges 0 |
| Decoration amount | Max one per module, first-screen total at most two | Max one per section, first-screen total at most two | First screen at most three, still only one focus |

- **Standard is not crowded:** keep the 8 rhythm and 24 outer margin; never shrink body copy to 13 or line height to 1.35 to pack in more. If information still does not fit, remove modules or split the page.
- **Relaxed is not hollow:** build rhythm with a larger scale, wider margins, and more space around images. Do not merely enlarge whitespace without resolving image/heading hierarchy, and do not leave every screen with only a few scattered tiny icons.
- **Immersive is not full-screen high saturation:** enlarge only one protagonist and one color moment. The first screen still keeps at least 62% of the entire screen in neutral grounds. Do not reverse three screens of body copy, and do not stack three Hero recipes at once.

## Related skills

- `toc-brand-and-color`: chart, neutral, and semantic palettes; `toc-typography-and-layout`: type, spacing, and numeral rules; `toc-shapes-surfaces-icons`: bar radii, surfaces, and icons; `toc-visual-review`: source table owner, priority, budgets, and self-check.
