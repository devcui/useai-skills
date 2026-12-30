# Image route: floor plans / screenshots / scans

Applies to: real-estate platform / home-design platform floor plans, sales-office floor plans, hand-drawn floor plans with dimensions, PDFs containing only bitmaps (first render them to PNG with `fitz` at 200dpi). For dark-background CAD screenshots see "Dark-background CAD screenshots" at the end.

### 1. Read the drawing

Look at the floor plan and note:
- outermost overall dimensions (total width, total depth in mm), and segmental dimensions
- each room's name and position, doors (swing direction, which end the hinge is on), windows, sliding doors, entry door
- specific door/window types: unequal double-leaf door, folding door, concealed door; casement window, sliding window, floor-to-ceiling window, high window, bay window (see the "Doors and windows" section of the format description for how to judge)
- load-bearing walls (most floor plans show them as solid black / dark), columns, flues, pipe shafts
- north arrow direction (write it into `north`); if the user mentions a city, write it into `site` using an exact built-in Chinese name (as a JSON Unicode escape when the spec must stay ASCII) or a numeric `lat`; English-only city names miss the built-in lookup, and the sunlight simulation uses the resolved local latitude
- areas marked on the drawing, for later cross-checking

When the drawing has no dimensions at all, ask the user for one known dimension (e.g. how long a certain wall is), or estimate from common dimensions, and state in the delivery that the scale is estimated.

### 1.5 Rectify (rectify.py; do this first by default when dimensions are annotated)

```bash
python scripts/dimticks.py plan.jpg --out <working-dir>/ticks                    # automatically find dimension lines and ticks: numbered L0, L1… on ticks.png
#   Write chains.json: pair each dimension line with the numbers on the drawing (format at the top of rectify.py); write all four surrounding dimension chains for best accuracy
python scripts/rectify.py plan.jpg --chains <working-dir>/chains.json --out <working-dir>/rect
python scripts/rectify.py plan.jpg --deskew --out <working-dir>/rect                # dimensions not read yet: only correct small-angle skew
```

Fit perspective (homography) from dimension-line ticks (pixels) + annotated numbers (mm), then apply piecewise correction from each tick's residual (same as axismap), and resample into a `rectified.png` with a **fixed number of mm per pixel**:
- Removes phone photos / screen photos (trapezoidal perspective), scan skew, and uneven drawing scale (horizontal and vertical proportions differing by a few percentage points in the same image) all at once.
- After that, analyze / wallfit / wallaudit / coverage / doorcheck / underlay **all use the rectified image**; pixels → mm is simply `x + px × mmPerPx`, with no need to wrap Axis again in the generation script; the underlay and model coincide exactly, so reconciliations will not false-report because the underlay is misaligned.
- When walls are too thin (a 100mm partition is under 6px), automatically output at 2× magnification for more accurate wall-face measurement.
- Print the fit residual of every tick; **ticks off by more than 60mm are mostly misread numbers / mismatched ticks**; verify before use. On `check.png`, green circles = matched, red circles = large residual.
- In the generation script, convert original-image pixels to mm: `from rectify import Rectified; R = Rectified('rect/rectify.json'); X, Y = R.mm(px, py)`.
- Measured: floor plan 5 (a photo of a screen, with perspective), 42 ticks; overall perspective-fit residual rms 15mm; after piecewise correction all ticks land at their annotated positions.

### 2. Automatically recognize walls (draft + scale)

```bash
python scripts/analyze.py plan.jpg --total-width 12340 --total-height 11940 --out <working-dir>/analysis
```

- Outputs `mmPerPx` (scale); `scale_check` holds scales computed separately from width and depth. A difference within 2% means the scale is trustworthy.
  A large difference is usually because projections (bay windows, balconies) extend beyond the overall dimensions: use `--dim pixelX0 pixelX1 mm` instead, setting the scale from the pixel positions of both ends of a given annotated dimension line.
- `analysis.png`: original image + recognized wall segments (W numbers; red = load-bearing, orange = non-load-bearing) + breaks (G numbers, door/window candidates) + dimension-line ticks (T/B/L/R purple circles) + pixel ruler, for reading coordinates.
- **Load-bearing walls**: the script divides them automatically into two types by wall core color (dark = load-bearing, `bearing_by: "color"`). When all walls on the drawing have the same color it can only guess by thickness (`bearing_by: "thickness"`),
  those walls have numbers with `?` on analysis.png and are also listed in the output `bearing_unsure` — **they must be confirmed face by face against the original drawing's legend** (legends often say "load-bearing wall / non-load-bearing wall / new wall").
  Common drawing conventions: load-bearing walls solid black or dark gray with diagonal hatching; non-load-bearing walls solid light gray or only two edge lines; exterior walls generally treated as load-bearing; thin 100~120mm kitchen/bathroom walls are basically non-load-bearing.
  When the color threshold is wrong, set it manually with `--bearing-max brightness` (maximum brightness of the load-bearing wall color, 0~255).
- Rectified image: `python scripts/analyze.py rect/rectified.png --scale <mpp> --origin <x> <y>` (printed by rectify); draft.json is directly in spec coordinates.
- Partitions drawn with only two thin edge lines and white between (common in real-estate platform floor plans): **automatic detection** (if solid walls do not form a complete perimeter, recognize using the outlined style), or force it manually with `--outlined`.
- In color floor plans, light-gray partitions with brightness 175~215 are added automatically (only long, thin blocks adjacent to recognized walls; disable with `--no-light-walls`).
- When a wall breaks at a window and the other end of the window meets a corner: from the wall end look ahead to the nearest perpendicular wall; if the wall band in between has ≥ 2 continuous window lines / colored window blocks, extend the wall through and record one window.
- Cluster walls by distance and take the cluster with the largest total area as the house (large single-storey plans whose living/dining room has no dark walls used to lose more than half of the plan).
- For dark-background CAD screenshots, when `--scale` is given without `--wall-color`, try every line color and take the color with the largest double-line wall-band area as the wall line (white walls + green dimension lines are also recognized).
- `dims_px` in `analysis.json`: pixel positions of the ticks (dimension extension lines) on each dimension line, needed for precisely locating walls in the next step.
- `draft.json`: directly usable HouseSpec draft (walls + door/window candidates + underlay parameters). **Recognition can miss walls**; typical misses are wall segments interrupted by windows, very thin partitions, and light-colored glass partitions; door/window types are only guesses.
- When the wall color is too light and walls are not recognized, set `--gray-max 200`. When a legend or logo is misrecognized as a wall, use `--crop x0 y0 x1 y1` to limit the area.

### 3. Write the complete HouseSpec

(CAD route: after reading `cad/draft.json`, only make additions/corrections; skip items 1 and 2 below.)

It is recommended to write a small Python generation script rather than hand-writing JSON. See `reference/example-gen.py`: write walls in pixels and let the script convert everything to mm.
1. **Pixel → millimeter conversion (the key to dimensional accuracy)**: when the drawing has segmental dimension annotations, always use `scripts/axismap.py` to position by annotation; do not just multiply by one overall scale —
   the floor plan itself is drawn inaccurately; overall proportional conversion can be off by 20~80mm per wall, while the annotated numbers are accurate. Procedure:
   - In `dims_px.top` (or bottom), pick a segmental dimension line; using the tick numbers on analysis.png, read the annotated numbers between adjacent ticks;
     skip extra ticks (text, false wall-corner detections), and fill in missing pixel positions from the original image. Do the same on the left / right side for the vertical direction.
   - `X = Axis(chain(tick pixels, segment millimeters))`, `Y = Axis(chain(...))`; in the generation script use `X(px)`, `Y(px)` instead of `(px-OX)*S`; `X.report()` flags segments with suspicious readings.
   - Check whether the annotation measures to wall faces or to axis lines: when it measures to wall faces (clear dimensions), wall centerline = wall face ± wall thickness / 2.
   - For a full example see `reference/example-gen-precise.py`: two dimension lines are combined into one `Axis`; when a wall is written as `(wall face pixel 1, wall face pixel 2)`, both the centerline and wall thickness come directly from the annotations; on the same wall line write black segments and gray segments separately (load-bearing / non-load-bearing differ).
   - After walls are corrected to the annotations, the designer automatically pushes wall-adjacent furniture out from the wall face (those embedded ≤120mm), so coordinates do not need to be changed one by one.
   - Only when the drawing has no segmental annotations and only overall dimensions, fall back to overall scale: take `mmPerPx` from `analysis.json` and the outline's top-left pixel `outline_px[0..1]` as S, OX, OY.
2. Using the pixel ruler on `analysis.png` and `segments_px` (each wall segment's `line` = centerline pixel position), list walls one by one: the outer ring closes, and interior wall endpoints land on other walls' centerlines.
   Round wall thickness from pixel thickness on the drawing × scale (common 240 / 200 / 120 / 100).
3. Doors/windows: `from`/`to` take the pixels at both ends of the opening. For doors, fill in `into` (a point in the room the door opens into) and `hinge`.
4. Place room labels at the positions of the room names in the original drawing.
5. Verify load-bearing / non-load-bearing face by face against the original drawing's legend (walls in `bearing_unsure` must be checked).
   Where a thick wall meets a thin wall on the same line (exterior wall segment meeting a partition, black segment meeting a gray segment): the designer handles "flush on the side without a perpendicular wall" automatically; at junctions with perpendicular walls on both sides / neither side (an exterior wall thinning in the middle, a cross junction), check which side's wall line is continuous in the original drawing and manually write `flush` for the thin wall ("faces flush" in the format description). Before delivery, zoom into every thick/thin wall junction in the plan2d screenshot to confirm there is no step.
6. **Measure wall faces from the original drawing for wall position and thickness; do not guess from ticks**: `scripts/wallfit.py` measures both faces of each wall (blackened walls: edges of the black block; outlined walls: the two lines) and gives the centerline and thickness. Wall faces are sub-pixel (edges interpolated by brightness, error about 0.1px); add `mmpp=` / `--mmpp` so the decision threshold is computed in millimeters, working for images of any resolution.
   Ticks are often axis lines, and walls are not necessarily centered on the axis (a 3~6px difference is a step of tens of millimeters); exterior walls are often thicker than interior walls (e.g. 300 vs 200);
   **outlined non-load-bearing walls are often as thick as and face-aligned with blackened load-bearing walls on the same line**; do not default to 100. For two segments of different thickness on the same line, check which side's wall line is continuous in the original drawing and write `flush` for the thinner segment.
   check reports "wall face misalignment" (the wall face visible in the room is not aligned); it must be reduced to zero.
6. Then cross-check once more with the annotated dimensions (the next self-check step lists the dimensions computed by the designer; compare every number).

### EXIF orientation

Photos taken with a phone / forwarded through WeChat often carry a "rotate 90°" tag: they appear portrait in image viewers, but PIL reads them as landscape. All scripts read images through `open_upright` in `scripts/imgio.py` (which straightens them according to EXIF first), and build.py also straightens underlays when packaging, so analysis.png / gridmm / furnoverlay / underlay share identical pixel coordinates; there is no need to manually save another copy.
If the text on the image is upside down / sideways (the whole design drawing was rotated): write `"rotate": 180` in the underlay (degrees clockwise); all scripts and the underlay will rotate it first.

### Dark-background CAD screenshots (model-space screen captures, no vectors)

analyze.py defaults to "dark = wall", and a dark-background image is dark everywhere; separate layers by line color + locate via the axis grid:

```bash
python scripts/cadshot.py screenshot.jpg --out <working-dir>/shot                                  # layers.png: colors separated; see which color is walls (architectural CAD plugins default to cyan)
python scripts/cadshot.py screenshot.jpg --x-dims 3000 7200 3600 --y-dims <dimensions between horizontal axes, top to bottom> --out <working-dir>/shot
#   automatically finds axis-number circles and axis lines (axes.png numbers X0.. / Y0..), computes mm/px from the dimensions between axis lines: shot.json's mmPerPx, x_fit / y_fit (scale per segment, max residual),
#   axis_chain (in the generation script X = Axis(shot['axis_chain']['x']), origin = the first axis line), dims_px (ticks of green dimension lines)
python scripts/analyze.py screenshot.jpg --wall-color cyan --scale <mmPerPx> --out <working-dir>/analysis   # walls = narrow band between cyan double lines
```

- Line color conventions (CAD indexed colors): cyan = walls / doors and windows, purple = sanitary fixtures / furniture / door and window numbers, green = dimension lines / axis numbers, yellow = stairs / hatching, red = axis lines, white = text. Thin lines in JPEG screenshots tend toward gray, and cadshot's saturation threshold has already been lowered; architectural CAD plugin wall lines are often greenish cyan (hue around 75).
- Measured (third real-world dark-background screenshot, 4096×4433): 4 vertical axes + 8 horizontal axes found automatically; scale 5.902 mm/px from 3000 / 7200 / 3600, max residual 0.9mm; `--wall-color cyan` recognized 37 wall segments (wall lines at window openings are treated as walls; add doors/windows from the drawing).
- Dimension numbers are bitmaps: read them with `dimocr.py` first (next section) and read unreadable segments manually; fill all dimension chains into `dims` (see workflow-check.md) so check reconciles tick by tick.

### Dimension-number OCR (bitmap fallback: dimocr.py)

```bash
python scripts/dimocr.py plan.jpg --scale <mmPerPx> --out <working-dir>/ocr                        # white-background floor plan
python scripts/dimocr.py dark-screenshot.jpg --color green --scale 5.902 --out <working-dir>/ocr        # dark background: --color = dimension line color (also works if the numbers are white)
```

No OCR library is installed: within one image the same digit has almost the same glyph shape → glyph clustering; measure approximately how long each segment is according to the scale → vote on "which glyph class is which digit" (learn horizontal lines first; for vertical lines try both rotation directions, then learn again jointly) → read segment by segment, and mark with ✗ any whose difference from the measured length is > 2%.
- Outputs `ocr.json` (per line, per segment: `read`, `value`, `ok`), `ocr.png` (readings marked back on the image; green = matched, red = not matched), `glyphs.png` (which digit each glyph class was recognized as).
- **Use only `ok` segments**; fill in ✗ segments manually by looking at the drawing. The scale must exist first (computed by cadshot / analyze / align2); if the scale is off by more than 2%, ✗ appears across the board.
- Measured: white-background floor plan, four outer dimension chains with 22 segments, 19 read correctly (the 3 unreadable ones are narrow segments such as "600", with the number written outside the ticks); dark-background screenshot: bottom axis lines 3/3, right dimension chain 6 of 8 segments read correctly.
