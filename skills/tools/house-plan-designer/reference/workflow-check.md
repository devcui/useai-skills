# Generation and Self-Check (build.py + check.mjs Loop)

### 4. Generate and Self-Check (repeat until it passes)

```bash
python scripts/build.py <work-directory>/spec.json -o <work-directory>/check.html
node scripts/check.mjs <work-directory>/check.html <work-directory>/check
```

Check each item in `report.json`:
- `freeWallEnds` should be empty (dangling wall ends = walls not connected, causing rooms to leak together). Half-walls that genuinely exist (e.g., an entryway partition) may be kept.
- `rooms`: every room should be recognized, names correct, and areas close to the annotations on the original drawing (these are net areas, generally slightly smaller than the original drawing's values). An entry of "(unnamed)" means a label was missed or a wall is not connected.
- `wallsDropped` must be empty: walls written in the spec but missing from the plan (two parallel walls only a dozen or so millimeters apart can be snapped together and swallowed—place them on the same line).
- `wallsSkewed` must be empty: originally horizontal/vertical walls whose endpoints were snapped to another endpoint a dozen or so millimeters away, turning them into skewed walls (doors above may skew with them or stop being drawn, and switches can end up in door openings). Put the two connected wall segments on the same centerline. `openingsHidden` must be empty: doors and windows present in the plan but not drawn on walls.
- `labelsOutsideRooms` and `openingsDropped` should be empty or 0 (an opening that does not fit is dropped: opening longer than the wall segment).
- **Check the dimensions one by one**: `exteriorDims` are the three outer dimension chains calculated by the designer from the walls (`openings`: door/window segments, `axis`: wall thickness + clear distance, `total`: overall length),
  `rooms[].size_mm` is the bay width × depth of a rectangular room. Compare each value with the original drawing's annotation; **if the difference is 30mm or more, go back and fix the corresponding wall** (usually an incorrect tick reading, wrong wall thickness, or use of the centerline where the wall face should have been used).
  Room areas are now net areas calculated precisely from wall faces, usually within 1% of the area marked on the original drawing (some original drawings measure to the axes and are slightly larger).
- `errors` must be empty.

**Always look at the screenshots**: `overlay.png` overlays the generated floor plan on the original drawing (semi-transparent); walls, doors, and windows should align with the original. Use `plan2d.png` to check door swings and `view3d.png` for the overall view.

### Dimension-Chain Reconciliation (dims / expectDims)—Not Just the Outer Ring

Put **every** dimension chain from the drawing into the spec; check.mjs compares each tick (for each tick, it finds the nearest wall centerline / wall face / door or window opening edge / wall end in the model and reports differences > 30mm):

```jsonc
"dims": [
  {"name": "bottom segments", "line": "y=11640", "at": [11640, 12250], "from": 0, "segs": [600, 1600, 800, 900, 1800, 1500, 2100, 900, 800, 2300, 500, 100]},
  {"name": "bottom axes", "line": "y=11640", "at": [11640, 12250], "from": 0, "segs": [3000, 7200, 3600], "ref": "center"},
  {"name": "power and low-voltage shaft", "line": "y=8400", "from": -450, "segs": [450, 1450, 900, 650]},
  {"name": "right outer chain", "line": "x=13800", "at": [13800, 2900], "from": 0, "segs": [400, 1750, 1200, 2000, 2700, 4200, 1500, 1800], "tol": 30}
],
"expectDims": {"left": [240, 3260, 120, 2480, 240, 1780, 230, 4570, 240]}
```

- `line: 'y=…'` = horizontal dimension chain (measures x), `'x=…'` = vertical dimension chain (measures y); `at` = which scan lines to search for walls on (defaults to the line itself; scan lines must pass through the walls being measured); `from` = coordinate of the first tick.
- `ref` identifies what this chain measures: `"center"` = axes / wall centerlines (**always write this for axis dimensions**, otherwise a nearby wall face can stand in for the centerline and a wall shift of more than 100 cannot be detected), `"face"` = wall faces / opening edges / wall ends (door/window segments, clear distances), omitted = both count.
- `expectDims` compares segment by segment against the three outer dimension chains (`exteriorDims`'s "wall thickness + clear distance" or "door/window segments"; automatically picks the matching chain); if the segment counts differ, it directly reports "missing wall or extra wall".
- Reports: `report.json`'s `dimChains` (nearest feature and difference for each tick), `dimIssues` (out-of-tolerance entries; must be brought to zero), `dimConflicts` (**the drawing contradicts itself**: two chains measuring the same location differ by 1–60mm, for example a C1518 window 1500 wide but a dimension chain of 1600)—report each conflict at delivery and tell the user which value was used to build it.
- Self-test (third real project): move the entire wall on the axis between the living room / primary bedroom by 120mm; "bottom axes" (`ref: center`) reports "nearest model feature is wall centerline 10320, difference 120mm (this segment is annotated 7200)"; moving the desk in front of the curtains reports "Curtain activity zone".

### Whole-Building Wall Reconciliation (wallaudit.py)

```bash
python scripts/wallaudit.py <work-directory>/spec.json --out <work-directory>/audit                     # use each floor's underlay
python scripts/wallaudit.py <work-directory>/spec.json --pdf drawings.pdf --scale 29.03 --origin-pt 172.3 103.2 --out ...   # render vector PDF at high resolution, then count
```

Sample the original drawing every 150mm along each wall segment and count lines within the wall thickness: 2 lines = solid wall, 3–4 lines = window / glass, none = opening / open space, grey fill = column. Compare with the model and report only mismatches, with one enlarged image per location (`sheet_<floor>.png`). Wardrobes, headboards, and bathroom vanities along walls are first masked out using the spec's furniture bounding boxes, so they are not counted as glass.
Real-world test: AH26110 had all second-floor windows and floor-to-ceiling glazing modeled as solid walls (7 walls, 9 openings); all 8 locations were reported (drawing=glass, model=wall).

### Reverse Reconciliation: Present on the Original Drawing but Missing from the Model (coverage.py)

```bash
python scripts/coverage.py <work-directory>/spec.json --out <work-directory>/coverage
```

`wallaudit` counts lines along "walls that are already modeled"; it cannot see a wall that was omitted. check's dangling wall ends also cannot detect a wall that is connected at both ends but entirely missing. coverage checks in reverse:
- **Agreement**: proportion of original-drawing wall pixels covered by model walls / columns (automatically distinguishes solid walls / outlined walls / black-background CAD screenshots).
- **Missing walls M0…**: blocks (≥ 300mm) where the original drawing has a wall and the model does not, with one enlarged image per location (`sheet_*.png`).
- **Wall-face offsets W…**: for each wall, sample the original drawing every 100mm and measure both wall faces; list cases where the centerline differs by > 30mm or wall thickness differs by > 40mm (median values). If the underlay is offset overall by tens of millimeters, estimate and subtract that offset first, and suggest correcting the underlay's x / y.
- If agreement is below 95%, automatic registration runs first: when the underlay's scale / origin is wrong, it returns a corrected underlay directly (and the agreement after alignment)—align the underlay first (or rectify it with `rectify.py`) before reviewing individual items.
- Furniture bounding boxes, the area swept by door leaves, `exclude` regions in the spec, and areas more than 1.5m outside the model are excluded.
- **Thresholds**: solid-wall drawings require agreement ≥ 98%, 0 missing walls, and 0 offsets. In outlined-wall / black-background screenshots, furniture double-line frames and text can get mixed in; if agreement cannot reach 98%, **review the missing-wall list one by one**: add genuinely missing walls, and describe furniture / symbols in the delivery notes.
- Real-world tests (11 delivered floor plans): Floor Plan 3 had two wall piers at the balcony window not modeled (M0 and M1, 520mm each); Floor Plan 2's primary bathroom wall was off by one wall thickness; the large-apartment core was not modeled (by agreement it was not reconstructed → written into exclude); "Balcony into Secondary Bedroom" had an underlay scale error of 30%, and automatic registration produced the correct underlay.

### Door Swing (doorcheck.py)

```bash
python scripts/doorcheck.py <work-directory>/spec.json --out <work-directory>/doors                       # report only mismatches
python scripts/doorcheck.py <work-directory>/spec.json --out ... --write <work-directory>/spec_doors.json     # directly fix and save as a separate file when confident
```

For each hinged door, try 4 drawing variants (hinge at from / to × which side of the wall it opens into), sampling the original drawing along the theoretical door arc + door-leaf line (it recognizes dark lines, light / dashed lines, and white lines on wood flooring in color drawings),
For color floor plans where doors are drawn as a light-colored sector rather than lines, detect them by the contrast between the inside and outside of the sector; adjacent door sectors do not borrow scores from each other. Report any difference from the spec's hinge / into; in `doors_*.png`, green = spec, red = original drawing.
- Self-tests: for a four-bedroom, two-bathroom plan, flipping all 8 door hinges → 8/8 reported; flipping all swing directions → 8/8 reported; after fixing them back with `--write`, recheck finds 0 issues. For a color floor plan, flipping hinges on 6 doors reported 4 (the other 2 are in bathrooms with patterned floor tiles, where the original door arcs could not be recognized and are listed under "unrecognized" for manual review).
- Run it once after the generation script finishes writing doors; **unrecognized doors** (low score) should be checked by manually zooming in on the original drawing.

### Always Run Five Reconcilations Before Delivery

1. Wall forward check: `wallaudit.py` (whole building); 2. Wall reverse check: `coverage.py` (missing walls, offsets, agreement); 3. Dimension chains: check.mjs's `dimIssues` / `dimConflicts`;
4. Door swing: `doorcheck.py`; 5. Furniture: `furnoverlay.py --floor i` per-floor overlay + check's placement checks (next section). For rooms whose area is specified as `area`, check's "area mismatch" must also be reduced to zero.
When the user says "recheck the whole building," run the full suite; do not fix only the location the user pointed out (in the second real project, fixing the pointed-out location first and then the next location the user identified took 4 back-and-forth rounds). Deliver the results together with the "items to confirm" list.

### Placement Basics (built into the designer's self-check; warnings must be reduced to zero)

- "Curtain activity zone": within 150mm in front of curtains, any floor-standing furniture taller than 600 (a desk against curtains, cabinets / floor-standing air conditioners pressing against curtains; low pieces such as bedside tables do not count). When a desk faces a window, keep it ≥ 300 from the wall.
- "Sliding door blocked": furniture within 400mm in front of a sliding / folding / concealed door opening (a tall balcony cabinet blocking the west end of the opening, a laundry sink blocking the door). Place cabinets within the wall pier beside the door.
- "Tall cabinet blocks window": cabinets taller than the sill, bookshelves, or refrigerators placed within 400mm in front of a window.
- "Plumbing/electrical ... blocked by xx" now includes the furniture key and point coordinates; `issuesDetail` in `report.json` has each entry's position (at) and the furniture / door/window ids involved, so there is no need to write another script to inspect plan.elec.
- Parapet openings (`hole` + `sill ≥ 900`) do not participate in passage checks; when `head` is omitted, the opening extends to the floor height by default (only the parapet is built; no extra wall segment is added above it).

### Other Tools

- `node scripts/closeup.mjs designer.html x y direction out.png [--floor i]`: stand at (x, y) facing north / east / south / west and take a walkthrough close-up (the official HTML's `?debug` exposes `window.shot(x, y, yaw, pitch, t)`). When the user says "this cabinet is wrong," take a close-up first, then fix it.
- `node scripts/clicktest.mjs designer.html x y [x y …]`: simulate point selection in 2D and see what gets selected (use when the ground layer / a large decorative shape blocks point selection).
- `node scripts/dev/eval.mjs URL "<async function body>"`: execute a script in the page to retrieve plan data.
- build.py records the wall count for each floor every time, and **prints [warn] if there are fewer walls than last time**: this catches a wall swallowed by a comment in the generation script. **Never use end-of-line comments in generation scripts** (comments must occupy their own line): when a script replaces code, inserting a comment mid-line comments out the rest of the line.
