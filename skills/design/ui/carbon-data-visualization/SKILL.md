---
name: carbon-data-visualization
description: "Use when designing, choosing, or reviewing charts, data visualizations, or dashboards on an IBM Carbon surface, covering Carbon chart types, chart anatomy, axes and labels, categorical, sequential and diverging palettes, legends, dashboards, and known availability limits."
metadata:
  author: "devcui"
  version: "1.0.0"
---

# Carbon Data Visualization (IBM)

This skill turns the official Carbon Data Visualization pages read on 2026-12-25 into rules for an agent. It is this library's synthesis, not an IBM publication. It owns Carbon-specific chart selection and data-visualization guidance for surfaces that explicitly adopt Carbon. `carbon-design-foundations` owns themes and tokens; `carbon-components-and-patterns` owns interactive components; `carbon-react` or `carbon-web-components` owns implementation; `carbon-visual-review` runs the review; the `web-*` skills own accessibility acceptance.

## Scope and precedence

- **Use only with Carbon.** Apply this skill only when the product or surface explicitly adopts IBM Carbon. Do not mix it with `tob-*`, `toc-*`, or Spectrum.
- **Check availability before specifying.** The official data-visualization pages are marked work in progress and availability is uneven: some flow and spatial charts are design only, Gantt charts are not in the Carbon Charts library or an open-source asset, and gradients are not yet supported in Carbon Charts. Check the current Carbon Charts package and docs for the chosen stack instead of assuming every catalogued chart exists.
- **Precedence.** User requirements and accessibility acceptance come first; then the installed Carbon Charts version and the official pages; then this summary. Do not invent a value, color, tick rule, or chart type.
- **One visual source.** Carbon's data-visualization palette is a curated subset of IBM Design Language. Use the current Carbon palette values from the official page or Carbon Charts package; do not carry hex values from another design system. Chart library mechanics belong to that library's skill, but a Carbon surface still follows this guidance.

## Chart selection

| Need | Chart and rule |
|---|---|
| Compare categories or discrete values | A simple bar uses vertical or horizontal markers. Grouped bars compare several categories; stacked bars show proportional contribution within a category and each series' relative contribution to the total. |
| Show a trend over time | Line charts connect data at regular intervals; step charts use steps; area charts resemble line charts with the area below the line filled with colors or patterns. |
| Explore two or three measures | Scatter plots place two measures along the scales to reveal correlation. Bubble charts add a third measure through bubble size. |
| Show flow through two indicators | Alluvial and Sankey diagrams show how records for two indicators distribute and highlight correlations between directly connected indicators. They do not show correlations between indicators that are not directly connected. |
| Show a network or hierarchy | Network diagrams draw architecture with icons and connecting lines. Carbon Charts supplies React and Angular blocks but no layout; use a graph-layout library such as elkjs or supply your own. Parallel coordinates put each variable on its own axis and connect each record across the axes; they can use different scales and units per variable. Tree diagrams and dendrograms represent hierarchy; dendrograms tend to be more responsive across screen sizes. |
| Show spatial or part-to-whole data | Heat maps encode matrix values with color; tree maps show part-to-whole hierarchy with rectangle area; circle packs nest child nodes in parent circles; choropleth, proportional-symbol, and connection maps show values, magnitudes, and links by geography. Cartograms distort area by another measure and may require external components. |
| Schedule work over time | Gantt charts put tasks against a timeline. Cards on the y-axis describe task bars, every task needs a clear title, and assigned users belong in the card. Carbon notes Gantt is not in Carbon Charts and not an open-source asset. |

- The simple-chart catalogue also lists Area (stacked), Bar (floating), Boxplot, Bullet, Combo, Donut, Gauge, Histogram, Lollipop, Meter, Meter (proportional), Pie, Radar, Sparkline, Treemap, and Wordcloud. The official page gives no use-when prose for several of these names; do not invent a rule for them.
- Flow guidance covers alluvial diagrams, network diagrams, parallel coordinates, and tree diagrams. Parallel coordinates is marked design only.
- Spatial guidance covers sequential and diverging heat maps, tree maps, circle packs, choropleth maps, proportional-symbol maps, connection maps, density-equalizing and Dorling cartograms, and four Mapbox themes for dynamic maps (White, Gray 10, Gray 90, Gray 100). The choropleth, connection, and proportional-symbol maps are design only. For complex data, White or Gray 100 are recommended for accessibility.
- **Use spatial rules with their limits.** Heat maps use a sequential scale for all-positive or all-negative data and a diverging scale for data around an inflection point. Carbon's spatial guidance permits Blue 10–100 for sequential heat maps and says its 3:1 minimum contrast requirement does not apply to heat maps. That page is work in progress and conflicts with `web-accessibility-and-themes`, so do not treat the exemption as accepted: keep labels and non-color cues, provide a data-table alternative, and check contrast with the accessibility owner. Do not generalize the claimed exemption to other chart types. Keep zoom for circle packs with more than two hierarchy levels. Tree maps fit many categories when exact comparison is not the goal; circle packs trade space efficiency for clearer hierarchy.
- **Gantt specifics.** Arrange task bars so contrasting colors are adjacent and similar colors are farther apart. Do not describe the Gantt design as an available Carbon Charts implementation.

## Chart anatomy

The chart-anatomy page is work in progress and describes common elements rather than a mandatory checklist for every chart.

- A rectangular chart's common elements are chart title, axes, ticks, axis title, legends, toolbar, zoom bar, graph frame, and tooltip. Use only the elements the chart needs; keep every chart text concise and easy to understand.
- A title should be descriptive and qualitative and state the main insight the data reveals. A legend explains how visual properties map to data; prefer direct labels on the chart when possible.
- A tooltip reveals detail for one element. It should repeat the corresponding values on both axes plus any other relevant detail.
- The graph frame contains the data marks. Axes, ticks, and gridlines must make proportions, scale, indicators, and units clear. Do not overfill the frame.
- For circular charts (pie, donut, radar, solar), labels give a category's percentage of the whole. If a slice maps to less than 3 degrees, use a callout. If a value maps to less than 1 degree, Carbon Charts omits the slice entirely: that data is unavailable to keyboard users and to tooltips. A data table is the only way to see it. Carbon calls table support for every chart an aspiration, not a current guarantee.
- A KPI is a number with a one-word description. A big number can sit inside a donut to show the total or a selected slice; standalone use is work in progress.

## Axes and labels

The axes-and-labels page is also work in progress.

- Start a numerical axis at zero for part-to-whole and comparison charts, including bar and area charts. Truncating the axis exaggerates differences. Line and scatter plots communicate trends more than relative magnitude and may crop the y-axis to make a change easier to see.
- Never interpolate across a period with unavailable data. Label both the start and end of the gap and use texture for it.
- When an axis break is unavoidable, omit part of the axis and replace the straight axis line at the break with a sinusoidal line. An x-axis break may flex with graph width but stays at least 16px wide; use a fixed 16px break on the y-axis. If data exists during a break, use a 0.5px stroke for those connecting segments and hide the circular data-point markers. Never change tick increments to fit data availability.
- Time-series x-axis labels should reflect the data's time increment and use localized date or time formatting. Mark a new day, month, or year in semibold as a landmark for the labels that follow.

## Color palettes

The color-palettes page is work in progress. Carbon's data-visualization palette is a curated subset of the IBM Design Language palette.

- **Categorical colors:** apply the published sequence in order; the order is curated for contrast between neighboring colors. Light and dark themes use different values. Use the official page or Carbon Charts for the actual values.

| Order | Light theme | Dark theme |
|---:|---|---|
| 01 | Purple 70 | Purple 60 |
| 02 | Cyan 50 | Cyan 40 |
| 03 | Teal 70 | Teal 60 |
| 04 | Magenta 70 | Magenta 40 |
| 05 | Red 50 | Red 50 |
| 06 | Red 90 | Red 10 |
| 07 | Green 60 | Green 30 |
| 08 | Blue 80 | Blue 50 |
| 09 | Magenta 50 | Magenta 60 |
| 10 | Yellow 50 | Yellow 40 |
| 11 | Teal 50 | Teal 40 |
| 12 | Cyan 90 | Cyan 20 |
| 13 | Orange 70 | Orange 60 |
| 14 | Purple 50 | Purple 30 |

- **Grouped palettes:** when the exact number of categories is predictable, Carbon publishes separate curated 1–5 color-group palettes for light and dark themes. Use those grouped options instead of truncating or reordering the standard sequence.
- **Sequential palettes:** use Blue, Purple, Cyan, or Teal 10–100 for relationships and trends. In light themes the darkest color marks the largest value; in dark themes the lightest color marks the largest value. Keep that direction instead of reversing it for appearance. Carbon Charts offers discrete and continuous views.
- **Diverging palettes:** red–cyan suits hot-versus-cold data; purple–teal suits data without a temperature association such as performance, sales, or rates of change. They do not have separate light and dark variants. The default inflection point is zero and the data need not be symmetric around it. The spatial-charts page notes that diverging heat maps often use continuous gradients when more than 10 values are needed, while the color-palettes page says gradients are not yet supported in Carbon Charts; treat this as a limitation rather than a reason to hand-build a gradient chart.
- **Alert colors:** red means danger or error, orange a serious warning, yellow a regular warning, and green normal or success. Use them for status, not decoration, and follow the current values for the chosen theme.
- **Gradients:** gradients are exploratory and not yet supported in Carbon Charts. Limit them to single-category visualizations if used at all. Never use a gradient to represent meaningful progression or divergence or as a replacement for a sequential palette; multiple gradients are often inaccessible. Use the official IBM Design Language gradient options.

## Legends

- Prefer direct labels on data marks and avoid a legend when possible. A single-category chart does not need one. Legends should use clear language without acronyms.
- Color is the default distinguishing property; texture can replace or supplement it. Choose only Carbon's approved textures.
- Bottom is the default position. Top sits directly under the chart title, left can improve type alignment, and right suits ample space or maximum context. Overlay is allowed only for geospatial charts and needs the chart background at 80% opacity. On mobile the legend may revert to a stack.
- Hovering a legend category reduces every other category to 30% opacity. Clicking isolates that category and hides the others, with a checkmark and selected state on the clicked legend. When all categories are selected, the checkmarks disappear.
- Do not hide the legend except for a single category. When needing the mobile pattern, provide a "View legends" button that opens a modal with controls for each category.
- Show at most two lines of legends by default and provide "View more" for the rest. The legend area should not be taller than 30% of the chart; overflow it with vertical scrolling if needed.

## Dashboards

- A **presentation dashboard** shows the current status of KPIs relevant to a business problem and points toward where to explore. Prioritize data by importance, give the most important data the highest contrast and largest area, and put it first. Arrange the rest in reading order, then the least important information. Carbon's F-shaped reading guidance is scoped to left-to-right, top-to-bottom Western reading; do not treat it as universal.
- Limit metrics to what supports the core message. Use consistent colors for each dataset across the dashboard and white space to separate or group content.
- An **exploration dashboard** lets users search, sort, filter, roll up, and drill down to discover insights. Use the same layout and spacing for all charts, keep legends in the same position, and do not switch measurement systems between charts. Linked charts must mirror changes such as filtering and zoom. Annotations can highlight trends, averages, peaks, and valleys, but must not obstruct the data.

## Handoff and limits

- Treat every chart as part of the page, not as proof of accessibility. Chart behavior, color contrast, text size, keyboard access, zoom/reflow, and non-color cues are accepted under `web-accessibility-and-themes`, `web-keyboard-focus-and-dialogs`, and `carbon-visual-review`.
- Record charts that are design only or absent from the installed Carbon Charts version as scope limits; do not present them as implemented. Record the missing data-table alternative for a chart as a limitation.
- Check chart titles, axis units, legend behavior, empty and loading states, and narrow-width behavior against the rendered product, not only the specification.

## Related skills

- `carbon-design-foundations`: Carbon color, theme, layering, spacing, and typography values.
- `carbon-components-and-patterns`: Carbon controls, feedback components, filtering, search, and status indicators around the chart.
- `carbon-react`, `carbon-web-components`: implementation in the chosen official stack.
- `carbon-visual-review`: evidence-based review of the rendered result.
- `web-accessibility-and-themes`, `web-keyboard-focus-and-dialogs`, `web-tables-and-filters`: accessibility and data-table behavior.
- `chartjs`, `echarts`, `antv`: chart-library mechanics when one of those libraries is the implementation for the Carbon guidance.

## Sources

Official Carbon Data Visualization pages read on 2026-12-25 (Asia/Shanghai):

- [Overview](https://www.carbondesignsystem.com/building-blocks/data-visualization/overview)
- [Simple charts](https://www.carbondesignsystem.com/building-blocks/data-visualization/simple-charts), [Flow charts](https://www.carbondesignsystem.com/building-blocks/data-visualization/flow-charts), [Spatial charts](https://www.carbondesignsystem.com/building-blocks/data-visualization/spatial-charts), and [Gantt charts](https://www.carbondesignsystem.com/building-blocks/data-visualization/gantt-charts)
- [Chart anatomy](https://www.carbondesignsystem.com/building-blocks/data-visualization/chart-anatomy), [Axes and labels](https://www.carbondesignsystem.com/building-blocks/data-visualization/axes-and-labels), [Color palettes](https://www.carbondesignsystem.com/building-blocks/data-visualization/color-palettes), [Legends](https://www.carbondesignsystem.com/building-blocks/data-visualization/legends), and [Dashboards](https://www.carbondesignsystem.com/building-blocks/data-visualization/dashboards)

These pages were updated between 2026-09-18 and 2026-10-07. Several are marked work in progress; recheck the current pages and the installed Carbon Charts version before relying on a chart's availability or a palette value.
