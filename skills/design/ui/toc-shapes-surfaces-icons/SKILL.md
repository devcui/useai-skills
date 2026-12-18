---
name: toc-shapes-surfaces-icons
description: "Specifies light-theme ToC consumer mobile radii, strokes, elevation, surface materials, and iconography, with exact tiers, limits, and usage rules; use it when choosing or reviewing shapes, materials, depth, or icons in App or H5 visuals."
metadata:
  author: "devcui"
  version: "1.0.0"
---

# Shapes, Surfaces, and Icons for ToC Consumer Mobile

Use this light-theme pure visual system within the scope established by `toc-brand-and-color`. Palette values, gradients, and semantic colors are defined there; typography and spacing are in `toc-typography-and-layout`; chart marks are in `toc-data-viz-and-density`; priority and review are in `toc-visual-review`. Source markers in this skill resolve to the source table owned by `toc-visual-review`.

## Radii

| Tier | Radius | Basis by visual area or use |
|---|---|---|
| R0 | 0 | Full-bleed images, translating color blocks, edge-flush color bands, chart grounds and bar bases; a side cropped by the screen stays square |
| R1 | 4 | Slight rounding on bar tops/bases, tiny plates, geometry inside an icon grid; small details only |
| R2 | 8 | Compact carrying surfaces about 24-40 high, short color bars, small chart plates |
| R3 | 12 | Small-to-medium carrying surfaces about 40-72 high, explanation blocks, secondary panels in an illustration |
| R4 | 16 | Standard carrying surfaces about 72-144 high; the most common rounded tier |
| R5 | 24 | Large content surfaces at least 144 high, key-visual panels, color-supporting surfaces beneath Hero |
| R6 | 28 | Only a standalone large graphic/image container wider than 60% of the viewport; at most one per screen |
| R∞ | Half the short edge | True circular image masks, dots, capsule-shaped decorative bars; do not turn every ordinary text surface into a capsule |

- **Selection order:** bigger area gets a larger radius, capped at 30% of the short edge. Ordinary carrying surfaces prefer R4; use R5 for stronger brand emphasis. At most three radius values are visible in one viewport. All four corners use the same radius by default; only an edge flush with the screen boundary takes R0.
- **Concentric radii:** inner radius = outer radius - spacing between inner and outer edges; if the result is 0 or less, inner takes 0. An image cropped inside a rounded surface uses the parent radius. Never expose irregular corners in the gap by pairing outer R24 with inner R8.
- **Soft/hard contrast:** not everything in a viewport is R16/R24. Large forms use R4/R5 and micro-details keep R1, creating tension between rounded shapes and crisp headings. No chamfered corners, liquid multi-segment curves, or a different radius per corner.

## Strokes

- **1 pt/dp (H5 1 px):** Line100/Line200 thin boundaries and dividers. Use only when shadow cannot express the boundary and a restrained contour is needed; primarily choose either an outline or a surface fill, not both.
- **1.5 pt/dp:** medium surfaces needing a stronger outline, colored Line300 or B300; no more than two on one screen.
- **2-3 pt:** illustration contours, brand arc rings, and sticker-like graphic outer contours only. Never a thick frame around an ordinary text carrying surface.
- Never emphasize one object with a thick saturated border plus an obvious shadow plus a second outline. On light grounds use Line/Ink outlines, never pure black.

## Shadow and elevation

| Level | Shadow geometry and color (x y blur spread) | When to use | Limits |
|---|---|---|---|
| E0 flat | No shadow; separate with Canvas/white/Tint, whitespace, or a thin boundary | Default; about 80% of surfaces stay E0 | No shadows simulating relief or multiple paper layers |
| E1 raised | `0 2 6 0 rgba(35,28,46,0.06)` + `0 1 2 0 rgba(35,28,46,0.04)` | A white content surface that must rise one level from its background | One shadow recipe per height level; never stack a thick outline |
| E2 floating | `0 10 28 0 rgba(35,28,46,0.14)` + `0 2 6 0 rgba(35,28,46,0.06)` | A truly temporary carrying layer above content, needing the strongest front/back relation | At most one per screen; never ordinary body or full-bleed imagery |
| Sticker offset | 6-10 pt down-right, 0 blur, solid B100 or B200 | Only brand graphics, 3D protagonists, or editorial illustration for a sticker feel | At most one group per screen; cannot stack with E1/E2 on the same object; forbidden on body-text surfaces |

- **Selection order:** first try E0 ground/whitespace, then E1; use E2 only when the first two cannot express depth. Material 3 expresses elevation with tonal overlay and shadow together; a light specification may prefer the tonal difference of "white surface + warm canvas" to a cast shadow [S6].
- All shadows use the ink purple-gray rgba values, never pure black. Shadows only softly offset downward; no inner shadow, emboss, glow, or multiple heavy projections. At most two height levels are visible on one screen at once, excluding E0.

## Surfaces and materials

| Material | Definition | When to use | When forbidden |
|---|---|---|---|
| Matte flat fill | Canvas #FAF6F0 or white #FFFFFF, no texture or highlight | Default for all long text, data, content surfaces, and clean whitespace | Ordinary information areas needing no tactility: do not add grain or glass |
| Light color plate | B50, A100, semantic light grounds, Tint #F4EFFC | Group with fill, give an important sentence/image a gentle color field; divide regions together with whitespace | Stacking more than two light grounds in one section; using light grounds instead of all spacing |
| Gentle gradient | Only G1/G2; stops and directions are in `toc-brand-and-color` | One brand Hero, one section transition, or a graphic background | Behind body copy, beneath charts, under glass layers, or multiple gradients on one screen |
| Frosted translucent | White base 64-78% + background blur 18-28 pt; or Ink 30-45% + the same blur | Only as one text-support layer or single floating sheet over continuous photography or strongly colored backgrounds | Faking glass on flat fill, frosting stacked on frosting, or making an entire page of body copy translucent sheets |
| Grain paper feel | 2-4% monochrome grain, 1-2 pt | Brand color blocks, gradients, and illustration blocks for print warmth | Body-copy areas, numbers, charts, small icons, low-resolution photos |
| Dark overlay | G3 transparent → rgba(32,24,50,0.72), or center darkening 35-45% | Give a white title on a photo a stable bed; deepen only where text needs it | Arbitrarily darkening text-free photos, pure-black dead masks, hard mask edges beside glyphs |

### Grouping tradeoffs

1. **Whitespace first.** If space is sufficient, use neither border nor shadow; group with spacing from 20/24/32/40.
2. **Fill next.** For gentle separation use a flat Tint/B50/A100 surface without shadow.
3. **Thin outline next.** When fills are close and a contour must be clear, add 1 pt Line100/200 without shadow.
4. **Shadow last.** Use E1/E2 only when a white surface must lift off complex/continuous background or a temporary surface truly must float. Never stack the full set of flat fill + outline + shadow + texture.

- **Frosting and transparency:** use only when the background is a photo, continuous color block, or genuinely strong-color content; on flat light grounds use a solid directly. The blur preserves background hue and a 64-78% white layer is the legibility window. If more clean space is needed, raise solid opacity rather than add an outline. A frosted layer contains only one short text group or one icon; never long-form body copy or multilayered nested content.
- **Masks:** prefer a clean dark area or lower-edge gradient for photo text. Without a usable dark area use G3; if still insufficient, deepen the text region overall by 35-45%, or replace the image. Never rescue legibility with a black outline, outer glow, or lighter title weight.
- **Texture budget:** one screen allows one "high-craft" visual moment, led by one of gradient, grain, frost, or 3D; all other regions return to matte flat fill. Gloss comes only from lit planes of 3D or a gentle gradient; no full-screen metallic reflection.
- **Prohibited:** meaningless frosted layers, soft inner glow, heavy skeuomorphic shadow, muddy distressed overlays, high-saturation gradient type, grain or photo texture over body copy or charts, and replacing hierarchy with large pure-black or pure-white blocks.

## Icons

### Size, stroke weight, and gaps to text

Draw icons on a 24 x 24 design grid with 2 pt breathing room on all four sides. Use round caps and joins, continuous contours, and one geometric language per group.

| Tier | Frame | Stroke | Gap to 13-17 pt text | Use |
|---|---|---|---|---|
| 16 | 16 x 16 | 1.5 | 4 | Metadata and minimal supporting symbols; only highly recognizable outlines |
| 20 | 20 x 20 | 1.75 | 6 | Inline with secondary body or explanation text; the most common inline size |
| 24 | 24 x 24 | 2 | 8 | Default standalone icon, marker before a small title, visual emphasis |
| 32 | 32 x 32 | 2.5 | 10 | Section symbol or standalone visual anchor needing emphasis |
| 40-48 | 40-48 x 40-48 | 3-4 or planar fill | 12-16 | Only brand emblem or large-image support; at most one per screen |

- **Line vs fill:** line icons are the default, neutral and preferred inline beside text. Planar fill is only for stronger visual weight or the single brand mark, with no added outer frame. One content group never mixes line, planar, and colored 3D styles [S4].
- **Style matching:** Apple SF Symbols align with weight and scale of the typographic system and distinguish outline/fill emphasis [S4]. This specification turns "icon matches type weight" into fixed tiers: body weight 400 pairs with 20/24 line icons; heading weights 600-700 may pair with thicker 24/32 lines. Never simply enlarge a 16 icon to 32 and get fuzzy thin lines.
- **Color:** default Ink500; light emphasis uses B700 line or B500 solid fill; on dark grounds use white or B100; semantic icons alone use semantic text or solid colors. A500 is decorative emphasis only, never status. One content group allows only one colored icon.

### Alignment and icon rules

- Center the icon and text vertically by line box, not tightly by baseline; optical centering may adjust vertically by 1 pt. On wrap, the second line starts at the first line's text origin, not back beneath the icon.
- **Gap hierarchy:** an icon-text gap of 4/6/8/10 must be smaller than the distance to the next content group, by at least 1.5-2x; otherwise the icon is misread as grouping with what follows.
- **Forbidden:** mix line, planar, hand-drawn, 3D, or Emoji icons in one group; use Emoji as a functional icon; stretch, asymmetrically rotate, or break the grid to redraw; add gradients, shadows, outer glow, or double outlines; place icons on low-contrast grounds or high-frequency photo texture; stack icons into a decorative waterfall without text labels. Multicolor is allowed only for a brand emblem or illustrative large icon, with at most 2-3 color blocks and one such use per screen.

## Related skills

- `toc-brand-and-color`: palette, backgrounds, and brand imagery; `toc-typography-and-layout`: type and spacing; `toc-data-viz-and-density`: chart marks and density; `toc-visual-review`: source table owner, priority, and self-check.
