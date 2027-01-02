# How to Read CAD Drawings (Rules Used by cadvec.py + Manual Verification Checklist)

Basis: GB/T 50001 *Unified Standard for Building Drawings*, GB/T 50104 *Standard for Architectural Drawings* (2010 edition), and industry conventions for renovation companies' original structural drawings / demolition and alteration drawings.
**Conventions are not uniform across design institutes and renovation companies; when a drawing has a legend, the legend takes precedence.**

## First, Identify the Drawing Type

| Drawing | Characteristics | Tool to use |
|---|---|---|
| Vector PDF exported from CAD | Stays sharp when zoomed and lets you select lines; `fitz` can read `get_drawings()` | `cadvec.py` (accurate to mm) |
| DXF | Saved from CAD software with "Save As DXF" | `cadvec.py` (carries its own units; no scale needed) |
| DWG | Binary; cannot be read | Ask the user to save it as DXF (or convert it with a DWG-to-DXF tool), or print it to PDF |
| Scans / screenshots / bitmap-only PDFs | Pixelates when zoomed | Render as images and use `analyze.py` (black-background screenshots are inverted automatically) |
| Developer / real-estate platform floor plans | Color; include furniture | `analyze.py` |
| Several floor plans side by side on one page / outlined walls exported by measurement software (wall lines break at every junction; columns are rectangles or small images) | cadvec reports "no wall thickness recognized" or fails to recognize all walls | `cadsplit.py` (layer splitting + outlined-wall recognition + alignment of each layer; for PDFs, add `--ref-dim` with the outermost overall dimension) |
| SVG exported from a DWG viewer / web page | Real millimeter coordinates, colors separated by layer, text stored as triangle faces | `cadsplit.py` (door and window layer colors can distinguish doors from windows) |

To check whether a PDF is vector: `python -c "import fitz;p=fitz.open('x.pdf')[0];print(len(p.get_drawings()), len(p.get_images()))"`; thousands to tens of thousands of primitives means vector.

## Legend → Recognition Rules

| Drawing convention (national standard / customary) | Meaning | How cadvec handles it |
|---|---|---|
| Walls and columns cut by the section use a **thick solid-line** outline; reinforced concrete (shear walls, columns) is **filled black** | Load-bearing / structural | Solid fill → `solid`; thickness ≥ `--bearing-min` (default 180) is recorded as `bearing` |
| Grey solid fill | Non-load-bearing original wall (some drawings fill masonry walls grey) | `grey` → non-load-bearing |
| **Brick / diagonal-line / grid** hatch (a field of short thin lines in PDF; hatch patterns such as ANSI31 and AR-BRSTD in DXF) | Renovation drawings: **newly built walls**; construction drawings: masonry infill walls | `hatch` → `status: new` (`--hatch-as existing` treats it as an existing wall) |
| Two thick solid lines with white space between | Lightweight partition / masonry wall | `outline` → non-load-bearing original wall |
| Dashed walls / yellow (or red) walls | Demolition/alteration drawings: walls to be demolished | Not treated as walls (left for human confirmation; mark them with the designer's "demolish wall" action) |
| **3–4 parallel thin lines** on the wall line (two wall-face lines + 1–2 glass lines) | Window | `window`; two staggered lines in the middle, each occupying half the width = `slideWindow` |
| A further loop of parallel lines projecting outside the window | Bay window | Reports "possibly a bay window"; after manual confirmation, change it to `bay` |
| Door: door-leaf line + **90° / 60° / 45° opening arc** | Hinged door | Arc center = hinge (`hinge`); the door opens toward the side the arc is on (`into`); two arcs = double door (unequal radii = double door with unequal leaves) |
| Two offset door-leaf lines | Sliding door | `sliding` |
| A single line along the wall centerline in the gap | Door leaf drawn in the closed position (common for entrance doors) | `door`; opening direction to be determined |
| Nothing in the gap | Door opening (original structural drawing) | `hole`; bedrooms and bathrooms generally need doors in the renovation plan |
| A colored box (yellow / red) drawn in the gap | **New opening** in a demolition/alteration drawing | `door`; take the width from the extents of the box |
| Square + diagonal (⊠ or a single diagonal line) | Smoke flue / air duct / pipe shaft | `shaft`; in a kitchen, change it to `flue` |
| Circle + cross (⊕) | Floor drain | `drain` |
| Single small circle (diameter 100–180) | Drainage riser / waste outlet | `sewer`; confirm by position |
| Solid square (not a segment of wall) | Column, structural pier | `column` (measure w and d as drawn) |
| **45° short slashes** (terminator symbols) on a straight line outside walls | Dimension line; each slash = a tick | `dims`; when a text layer exists, numbers are read automatically to verify the scale |
| **Three dimension lines** outside exterior walls | Outermost = overall exterior dimension; middle = axis dimensions (bay width, depth); innermost = door/window opening and wall pier segments | Give the overall dimension to `--total-width`; use the segments to check numbers |
| **Long dash-dot line** + numbered circle at the end | Setting-out axis (centerline or eccentric axis of a wall or column) | `axes` (an axis is not necessarily the wall centerline: exterior walls are often eccentric by 120/250) |
| Text layer: bedrooms, living rooms, ... | Room names | Generates room labels automatically |
| `M0921`, `FM1021`, `TLM`, `C1515`, `GC` | Door / fire door / sliding door / window / high window codes; the last four digits = width and height (in decimeters) | Written to the opening's `code` to check opening width |
| "900 above floor", "H:1300" | Window sill height, window height | Written to `sill`, `head` |
| A dark background covering the page | Plot with a black background (model-space color scheme) | Auto-invert: light-colored fills are the walls |

## Structural System and Load Bearing (decide before marking bearing)

- **Only columns are solid-filled and all walls are outlined by two lines** = frame structure: treat every wall as a non-load-bearing infill wall (`bearing: false`); only basement exterior walls count as load-bearing retaining walls.
- Shear-wall residential buildings: black-filled walls = shear walls (load-bearing); outlined / grey-filled = masonry partitions.
- When the original structural drawing fills all existing walls black, you cannot determine load bearing from color; infer it from thickness and write `bearingFrom: "inferred"` (the designer marks it "To be confirmed" and adds a note). At delivery, state that the property management structural drawings take precedence.

## Furniture Layout Plan Legend (symbols misread or nearly misread in three real projects; check each one while reading)

| Drawing symbol | Correct meaning | Easily misread as | Modeling |
|---|---|---|---|
| Two intersecting ellipses | Decorative ornament | Pendant light (even with a switch shown) | `tableVase` / `smallPlant` |
| Thin-line cabinet frame + triangle with a diagonal side | Open display shelf with a beveled corner | Solid triangular block | `cornerShelf` |
| Large rectangle enclosed on three sides by kitchen countertops + an extra countertop section on one side | U-shaped cabinets (three sections of different lengths) | L-shaped | `uCounter` + `kit.d2` |
| Full-length run along the west wall + a section of clothes-rail symbols along the south wall, with a diagonal rail at the corner | One-piece L-shaped wardrobe + rotating corner hanging rail | Two separate wardrobes | `cabCorner` |
| Two thin lines with white between | Non-load-bearing wall | Window | Wall `bearing: false` |
| Door-leaf rectangle + arc | First check whether the space beyond the door is inside the apartment; then decide which wall it opens into | Opens into the public elevator lobby | `hinge`, `into` |
| Square with an X | Tall cabinet (floor to ceiling) | — | `cabTall` |
| Dashed diagonal line | Wall cabinet | — | Kitchen cabinet `wallLegs` / `cabWall` |
| Diagonally hatched wall | Newly built wall | — | `status: "new"` |
| Three to four parallel lines | Window (including a kitchen window opening to the equipment platform) | — | `window` |
| 4 thin lines within the wall thickness, continuous around corners | Full-height floor-to-ceiling glazing | Solid wall | `floorWindow` / `glassWall` |
| Grey solid-filled block | Structural column / wall pier | Omitted from the model | `structs` `column` |
| Segments of offset single lines in a wall | A row of sliding glass doors | Window | `sliding` |
| Slender rectangle + polyline within a wall, with an arrow beside a room name | Wall-mounted TV + viewpoint index arrow | Glass partition | `wallTV` (the arrow is not modeled) |
| Nothing drawn at the exterior wall position | Open (above a double-height void, at a ramp entrance) | Adding a solid wall | Do not build a wall; where needed, model the parapet as `hole` |
| Radiating lines from the centerline end to the outer corner at the stair end | Fan-shaped corner treads (winders) | stairU winder block | `stairDogleg` or `stairRun` + `opt.winder` |
| Hatched polygon in a light well / void | Opening-extent marker | Glass / wall | Upper-floor `voids` |
| Symbols for cars, people, etc. | Place them using the dimensions at the drawing's scale | Standard dimensions from the library | For `car`, write `w` / `d` (e.g., 1450 × 3900) |
| Circle with diagonal hatching | Drainage / rainwater riser | Floor drain | `riser` |
| Small hollow circle | Floor drain | — | `drain` |
| Small square with a grille + short purple bar on the wall | Square shower drain + shower faucet | — | `drain` + shower |
| Narrow strip with an X + two small circles | Bathroom pipe shaft (containing risers) | — | `shaft` + `riser` |
| Rectangle + several horizontal lines | Outdoor air-conditioning unit | — | `acOutdoor` |
| A row of short diagonal lines in a wall | Louver (air-conditioning bay, air shaft) | — | `louver` |
| Dot inside a shaft | High-voltage / low-voltage meter box position | — | `meterBox` |
| Door/window codes C1518, TLM2124, FMZ1224 | C window, TLM / ILM sliding door, FMZ fire door; last four digits = width and height (in decimeters) | — | Width from the code; `sill` / `head` from the code |
| Large square with an X + DT-1 | Fire elevator shaft | — | Elevator shaft walls + `elevator` |
| Square frames at both ends of a balcony parapet | Square end posts of the parapet | — | `column` |

For symbols that appear on the drawing but are in neither this table nor the legend: **list them and ask the user**; do not skip them silently.

## cadvec Workflow (know where to look when something goes wrong)

1. Read primitives: filled polygons (multiple loops in the same path follow the even-odd rule, so text frames with holes do not become solid), stroked polylines, circular arcs (polylines / Bézier curves in PDF, fitted using "equidistant to the center"), text, and DXF dimensions / blocks.
2. Solid fills undergo "coordinate compression" and are split on a grid into horizontal / vertical wall segments, broken where the cross-section changes (wall piers, L shapes)—**this step has no pixel error**.
3. Find dimension lines (straight lines + 45° slashes lying on them); dimension lines and extension lines are excluded from wall detection; walls are only searched for within 2 wall thicknesses outside solid walls.
4. Pair parallel lines into wall bands: short thin lines inside a band = hatched wall (split door openings based on whether hatch lines are present; snap opening edges to the opening edge lines); additional parallel lines inside = window; empty = outlined wall. Windows must lie on wall lines (or on exterior walls with both ends meeting walls), and the two edge lines of an outlined wall must align end to end—this filters out furniture, sanitary fixtures, and cabinet outlines.
5. Chain wall segments on the same straight line (same centerline or one wall face flush) into wall lines; merge two side-by-side layers (brick lining + concrete) into one composite wall; classify doors/windows in gaps between segments from drawing primitives; an exterior-wall recess (perpendicular walls project from both ends toward the same side, with the other side outdoors) is not an opening.
6. Snap endpoints to intersecting wall centerlines; extend a wall that stops short of an intersection it connects to; a perpendicular wall directly ahead of a free end = a door opening against a wall corner; extend both walls at a corner that almost meet to their intersection; connect offset parallel walls with a short perpendicular wall; walls abutting structural blocks pass through them.
7. Output a HouseSpec draft (`draft.json`) and a verification image (`cad.png`).

## Dimensions: Use the Annotated Numbers as the Source of Truth

Renovation contractors compare the numbers on the drawings against the designer, so **where dimensions are annotated, wall thicknesses, wall segments, openings, bay widths, and depths in the designer must equal the annotations**. Lines drawn in CAD often differ from their annotations by a few millimeters (especially on measured drawings, where numbers are measured first and then drawn), so do not convert using the drawing's graphic scale.
cadvec establishes coordinates from annotations: read each segment's number → in each direction, perform weighted least squares with "tick spacing = annotated value" (detail dimensions > axis dimensions > overall dimensions > interior dimensions) → snap wall faces / opening edges to the corresponding ticks (by checking which wall the extension line reaches).
Self-contradictory annotations on the drawing (sum of segments ≠ overall dimension; two dimension chains giving different numbers for the same span) are listed in `dim_conflicts`. Resolve them in favor of detail dimensions and report each one to the user at delivery.

## Manual Verification After Receiving draft.json

- **Dimensions**: Check `cad.json`'s `dims[].labels` one by one against the original drawing for misreads (entries starting with `?` are inaccurate readings). Where `labels` and `segs` differ, either the case is in `dim_conflicts` (a drawing contradiction) or it was misread—when misread, adjust the walls in the generation script, or enter that annotation value manually and rerun.
- **Scale**: `dims_read` / `width` / `dim_text` in `scale_check` should agree; if annotations cannot be read, use only `--total-width`. The overall exterior dimension must be measured to the "outer face of the walls" (if balcony parapets and air-conditioning slabs are not included, do not count them).
- **cad.png**: red boxes = solid walls, purple boxes = hatched (newly built) walls, green boxes = outlined walls, blue boxes = window bands; opening boxes are labeled with their type. Check each one:
  - Whether a door opening was treated as a window / a window as a door opening (check the reasoning in `openings[].why`)
  - Where open spaces have no wall between them (for example, only a 1100 gap between a hall and a bedroom), the designer counts them as one room—this is what the drawing itself shows; do not invent walls just to separate rooms
  - Wall ends with non-empty `free`: if they are genuinely wall piers / wing walls, keep them; otherwise check where the connection failed
- **Load bearing**: When the drawing has no legend, "black fill = load bearing" is only a convention. Some original structural drawings fill all existing walls black (including 120 partitions), so cadvec counts only black-filled walls ≥180 as load-bearing. Explain this at delivery and have the user rely on the property management structural drawings.
- **Door swing**: Original structural drawings usually omit door leaves, so these openings are `hole` in `draft.json`; decide which door to install and which way it opens according to room function (bedroom doors generally open inward, with the hinge near the wall corner; bathroom doors open inward; entrance doors open inward).
- **Room names**: When PDF text is exploded into lines from SHX fonts, the text cannot be read; add room names by inspecting the drawing.


## DXF Exported by the Designer (src/export/dxf.ts)

The export follows the same national-standard conventions as above. When printed to a drawing frame: Chinese characters ≥ 3.5mm (room name 5, area 3.5, drawing title 7, scale 5), dimension numbers 3mm; dimension extension lines leave the outline by 2mm and extend 2.5mm beyond the dimension line; 45° terminator symbols are 2.5mm long;
The first dimension line is 10mm from the outer outline, and successive dimension lines are spaced 8mm apart; setting-out axes follow the centerlines of load-bearing walls (or walls ≥180 thick when there are no load-bearing walls) and columns; axis-number circles are 8mm in diameter, and axes closer than one circle are not given separate axis lines; the north arrow circle is 24mm in diameter with a 3mm tail width.
Layers: WALL / WALL-HATCH / WALL-NEW / WALL-DEMO / COLUMN / DOOR / WINDOW / STRUCT / FURN / ELEC / ROOM-TEXT / AXIS / AXIS-NUM / DIM / ANNO / FRAME / TITLE.
The skeleton (layers, line types, text styles) is generated by `scripts/dev/mk_dxf_template.py`. When reading DXF, cadvec skips the drawing frame, title block, and drawing-title/north-arrow layers.
Dimensions: the "National Standard" mode exports three chains (door/window openings / axes / overall dimension; when there are no axes, the second chain falls back to wall thickness + clear distance), and the "Renovation" mode exports four chains (adding one wall-thickness + clear-distance chain). Each segment is a DIMENSION entity (rotated type, graphics in *Dn blocks, dimension style GB, with no text override—the number CAD displays is the distance between the two definition points).
Door/window codes: M hinged / double / unequal-leaf double / folding door, TLM sliding / concealed sliding door, DK door opening, C hinged / sliding / floor-to-ceiling window, GC high window, TC bay window; the last four digits = opening width and height (in decimeters, rounded);
The same code = same type + same millimeter dimensions + same sill height; if rounding causes a code collision, append a, b, or c. The door/window schedule gives actual dimensions in millimeters, quantity, sill height, and entrance door; the schedule is authoritative. Code text is on the DOOR / WINDOW layers (cadvec can read code back).
The drawing is split across two sheets: the furniture layout plan (without plumbing/electrical points—many viewers do not honor "layers off") and the plumbing/electrical point plan (ELEC layer turned on; the door/window schedule is replaced by a legend: symbol / name / quantity / installation height).
Room names are automatically placed at positions within rooms that do not overlap furniture, door/window codes, or plumbing/electrical points; spacing for the drawing title and scale accommodates software that ignores width factors.
Object organization: each wall segment (wall line + hatch), each door or window, and each column is a group (GROUP; one click in CAD selects the whole group); each furniture item is a block (INSERT; items of the same type and parameters share a block definition).
Walls are not "wall objects" like those in architectural CAD plug-ins (DXF cannot store custom plug-in entities), and dragging one wall segment will not move connected walls—to change walls parametrically, return to the designer, edit them there, and export again.
Still not included: door/window elevation panel divisions and material specifications (the designer does not have this data).
