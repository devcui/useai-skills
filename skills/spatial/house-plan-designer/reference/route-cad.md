# CAD Route: Vector PDF / DXF

### 2C. CAD Route: Vector Recognition (PDF / DXF)

```bash
python scripts/cadvec.py drawing.pdf --out <workdir>/cad      # Dimensions on the drawing: automatically read numbers to set scale and coordinates from annotations
python scripts/cadvec.py drawing.dxf --out <workdir>/cad      # DXF: comes with units; dimension entities (including overridden dimension text) are used directly
python scripts/cadvec.py drawing.pdf --total-width 10540 ...   # Needed only when annotations cannot be read: outermost overall dimension (outer wall faces)
```

- **Dimensions follow the annotated numbers (the key to accuracy)**: when the user checks the drawing's numbers item by item against the designer, **wall thickness, each wall segment, opening, and room width and depth must equal the annotation**, not just "roughly match the geometry". cadvec works as follows:
  1. Find all dimension lines (straight lines + 45° start/end ticks lying on the line) and each tick's dimension extension line (the other end of the extension line = the wall face being measured);
  2. Read each segment's number: read directly from a text layer; if there is no text layer (SHX / TrueType fonts exploded into outlines, the most common case), use `dimtext.py` to decipher them—the same digit on the same drawing has an identical glyph, so cluster by shape and then vote, using measured lengths, on "which glyph cluster is which digit"; two dimension numbers squeezed together ("390120") are split and assigned to adjacent segments; numbers whose difference from the geometry exceeds 12mm / 0.8% are discarded;
  3. For each direction, treat all annotations as "distance constraints between ticks" and solve weighted least squares: the outermost, most detailed chain (door/window opening detail dimensions) has the highest priority, followed by grid-axis dimensions and then overall dimensions; interior detail dimensions have the lowest priority; clearly misread numbers are automatically discarded;
  4. If a wall face or opening edge is within ~15mm of a tick, directly take that tick's annotated value (lines and ticks on the drawing often differ by a few millimeters); when choosing which tick, first check whether its dimension extension line reaches this wall;
  5. Coordinates are accurate to 0.5mm (for odd wall thicknesses such as 245 or 225, the centerline falls on a half-millimeter, while the two wall faces are integers).
- In the output, look for: `scale_from` saying "dimension numbers (n/m segments read)"; `dim_labels` gives the read ratio; `dim_conflicts` are annotations **that contradict each other on the drawing itself** (for example, segments sum to 12070 while the overall dimension says 12060; two dimension chains measure the same segment as 2770 and 2775)—these places cannot all be satisfied simultaneously, so handle them with "detail dimensions take priority", and tell the user about each one during delivery.
  The `dims[]` in `cad.json`: each dimension line's `labels` (numbers read; `?xxx` = not read accurately) and `segs` (lengths measured from the final coordinates); they count as matching only if equal segment by segment; on `cad.png`, the read number is written beside each segment's annotation (green = read and consistent, red = not read).
- When numbers cannot be read (PDF converted from a scan, special fonts), it falls back to a global scale: in that case add `--total-width`, and explain during delivery that dimensions were measured from the geometry, not from annotations.
- `cad.png`: millimeter grid + wall segments (red = solid load-bearing, purple = hatched new construction, green = outlined partition, blue = window band) + wall line W numbers + opening O numbers and types + symbols + dimension ticks; coordinates are directly in mm.
- `cad.json`: `openings[].why` records the basis for each opening's classification; `walls[].free` marks free ends; `dims` are dimension-line ticks (mm) and can be compared against the drawing's numbers segment by segment.
- `draft.json`: **a HouseSpec that is basically ready to use**—walls (including `flush`, `status: new`, `bearing`), doors and windows (doors with arcs carry `hinge` / `into`), pipe shafts / floor drains / columns, room names (when a text layer exists), and the underlay.
  When writing the generation script, **load `draft.json` and then patch it**; do not rewrite the walls by hand: fill in room names, convert `hole` to doors according to room function and set swing direction, sill heights, and furniture (see the checklist at the end of `reference/cad-conventions.md`).
- Measurements (regression shipped with this skill): on a contractor's original structural drawing PDF, 100 of 101 annotated segments were read, 94 segments differed from the designer's dimensions by ≤1mm, and the remaining 6 were all contradictions within the drawing itself; on another contractor's original structural drawing PDF, walls matched manual face-by-face measurements (≤10mm), and all 16 openings were recognized with correct types; DXF (architectural CAD plugin layers, door arcs, hatches, dimensions) round-tripped 16/16 with 0 wall error; a PDF printed with a black background had all walls correct.

### Fallback: cadvec cannot recognize walls (outlined walls, layers distinguished only by color / lineweight, numbers exploded into lines)

Second real-world case (AH26110 villa, a 6-page vector PDF with one page each from basement level 2 to the top floor): cadvec reported "could not recognize wall thickness", and cadsplit split one page into two floors. Use `cadpair.py`:

```bash
python scripts/cadpair.py drawing.pdf --total-width 14025 --out <workdir>/pair --names B2,B1,1F,2F,3F,RF
python scripts/cadpair.py drawing.pdf --scale 29.03 --origin-pt 172.3 103.2 --out ...      # Known mm/pt and origin
```

- First inspect `layers.json`: how many entities of each type (stroke / fill, line color, lineweight, fill color) there are—which type is wall lines is immediately obvious (AH26110: black strokes = walls, gray fills = furniture and text, small solid gray blocks = columns). By default it uses black strokes; change with `--wall-color r,g,b`.
- Walls = pairing parallel wall lines: make a horizontal cut every 25mm; lines spaced 60–340mm form groups; 2 lines = solid wall, 3–4 lines = window / glass (output as `glassWall` openings, then change to window types according to the drawing); snap endpoints to the centerline of intersecting walls.
- Columns = approximately rectangular solid gray / black blocks (120–1200mm), deduplicated; purple boxes on `pair<i>.png`.
- One floor per page (will not split one page into two floors); when page frame positions are consistent, all pages share one origin (`shared_origin` in `report.json`).
- **Numbers cannot be read** (SHX fonts exploded into lines): ask the user for one overall dimension (`--total-width`), write the scale into the report, and explain during delivery that "dimensions were back-calculated from the overall dimension".
- Furniture's black lines (sofa arms, chairs) will pair into a few false walls, and cabinets against walls can make glass misclassified—after the first draft you **must run `wallaudit.py` for whole-building reconciliation** (`workflow-check.md`), then inspect `pair*.png` one by one.

### Structure and Load-Bearing (bearing / bearingFrom written into spec)

- On the drawing, **only columns are solid-filled and all walls are two-line outlines** = frame structure: set every wall's `bearing: false`, and treat only basement exterior walls as load-bearing retaining walls. Do not use "thickness ≥ 200 means load-bearing" (that marked everything wrong in the second real-world case).
- For load-bearing walls filled black / explicitly identified in the legend, write `"bearingFrom": "drawing"`; for those inferred from thickness or structural form, write `"bearingFrom": "inferred"`—the properties panel shows "To confirm", and load-bearing ones automatically get a comment; walls without a `bearing` field are also treated as inferred (marked "To confirm", no comment added).
- When the user asks "how do I change load-bearing status": switch the top bar to "Original Structure" → select the wall → check "Load-Bearing Wall" (this same hint also appears in the properties panel when a wall is selected in the demolition and alteration stage).
