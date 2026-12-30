# MEP Routing Rules (Power / Lighting / Low-Voltage / Water Supply / Drainage)

The designer's "MEP" layer automatically routes every line and pipe from the points according to the following rules. The code is in `designer/src/model/mep.ts`.
**Referenced code clauses** (before formal construction, rely on the original current code text and calculations by an electrician / designer):

| Rule | Basis |
|---|---|
| Branch-circuit copper conductor cross-section ≥ 2.5 mm², service entrance conductors ≥ 10 mm² | GB 50096-2011, Code for Design of Residential Buildings, 8.7.2 |
| Air-conditioner sockets, general sockets, and lighting are split into separate circuits; kitchen sockets **shall** have a dedicated circuit, and bathroom sockets **should** have a dedicated circuit | GB 50096-2011 8.7.2 |
| Except for wall-mounted split air-conditioner sockets, socket circuits use residual-current protection (30 mA) | GB 50096-2011 8.7.2 |
| Structured cabling and power cables laid in parallel must maintain spacing (GB 50311-2007 table: 130 mm for unshielded systems <2 kVA); crossings must be perpendicular; the designer uses ≥ 300 mm per common residential practice | GB 50311 |
| When hot- and cold-water pipes run parallel one above the other, hot water is above; when side by side, hot water is on the left (hot left, cold right) | GB 50242 |
| Standard slope for plastic horizontal drainage branches: 0.026 | GB 50015 |

## Circuit Allocation (Automatic)

| Circuit | Contents | Conductor | Breaker |
|---|---|---|---|
| L Lighting | All luminaires, grouped by room, ≤ 16 lights per circuit | BV 2.5 mm² | C16 1P+N |
| S Sockets | General sockets grouped by room; adjacent rooms combined onto one circuit, ≤ 12 points per circuit | BV 2.5 mm² | C16 1P+N, 30 mA RCD |
| K Kitchen sockets | Kitchen sockets + range hood + kitchen 16 A outlet, dedicated; ≥ 10 points split across two circuits | BV 4 mm² | C25 1P+N 30 mA |
| B Bathroom sockets | Sockets in each bathroom, dedicated | BV 4 mm² | C20 1P+N 30 mA |
| AC Wall-mounted air conditioners | Two per circuit | BV 4 mm² | C20 1P+N (wall-mounted air conditioners may omit RCD) |
| ACF Floor-standing air conditioners | One circuit per unit (16 A socket beside the floor-standing unit) | BV 4 mm² | C25 1P+N |
| WH Electric water heaters | One circuit per heater | BV 4 mm² | C25 1P+N 30 mA |
| EV Chargers | One circuit per charger (7 kW AC charger) | BV 6 mm², PVC Φ25 | C32 1P+N 30 mA |
| Main switch | | Service entrance conductors ≥ 10 mm² | 2P 63 A, no RCD (prevents one earth-leakage fault from cutting power to the whole home) |

Select a socket / light; "Circuit" on the right lets you manually move it to another circuit of the same type.

## Routing Methods (According to Common Residential MEP Construction Practice)

Industry-standard practice (a summary of construction standards and inspection points from multiple renovation contractors; for formal construction, follow current codes and construction drawings):
**Wall runs are horizontal or vertical** (chase vertically only, so later cabinet hanging and drilling can avoid pipes using their horizontal / vertical directions); **floor runs may go point-to-point** (floors are generally not drilled, saving conduit and cable);
**all electrical wiring in kitchens, bathrooms, and balconies runs overhead** (floors have waterproofing layers and remain damp; embedding electrical conduit in kitchen or bathroom floors is strictly prohibited); **water runs overhead** (leaks are easier to trace and waterproofing is not damaged);
**electrical above water, with electrical and water in separate chases** (where they cross, electrical conduit is above water pipes); **separate power and low-voltage wiring by ≥ 300 mm** (cross perpendicularly and wrap crossings in aluminum foil);
**hot on the left and cold on the right** for hot and cold water; outlet centers 150 apart; insulate hot-water pipes; **use 45° elbows / wyes for drainage** (90° right-angle elbows and straight tees are prohibited because they clog easily); horizontal branch slope ≥ 2.6% (floor-drain branch ≥ 3%);
**large-radius bends** at electrical conduit turns (bend radius ≥ 6× conduit diameter, no 90° elbows); one circuit per conduit. The designer routes as follows:

- **Switch locations** (autoElec searches in this order; the check reports "switch behind door" as a warning; `scripts/elecaudit.mjs` audits room by room):
  1. On the door-handle (lock) side, 150–200 from the door frame and 1300 above floor level;
  2. If that side is tight against a corner and has no wall left: mount on the perpendicular wall at the corner, 150 from the corner (on a short wall pier, place it in the middle of the pier);
  3. Otherwise search along the wall, but **never behind the door** (when the door opens toward that side, anything within one door width + 150 beyond the hinge is blocked by the door leaf); when shifting aside to avoid furniture, avoid the door swing in the same way;
  4. If the entire side is unusable (both sides of a balcony door are all window): mount on the other face of the wall (put the balcony light switch beside the door on the living-room side).
  Switches for bathrooms and balconies go outside the door; bedrooms have two-way switching at the doorway + bedside; there must be a switch beside the entrance door. The kitchen counter has at least 4 sockets (plus a range-hood socket), and all bathroom sockets are waterproof / fitted with splash covers.
- **Lane separation**: each system has a fixed "lane" measured from the wall; the farther A* deviates from its lane, the higher the cost (+35% per 100 mm):
  | System | Position | Distance from wall |
  |---|---|---|
  | Power socket circuits (floor) | Floor, along wall | 150–300 (avoid skirting, cabinet fixings, threshold stones) |
  | Network cable (floor) | Floor, along wall | 600–700 (power lane reaches at most 300, network cable starts at 600, ensuring parallel spacing ≥ 300) |
  | Lighting / sockets (overhead) | Ceiling, outside wall corners | 150–300 (outside water pipes: electrical above water, separate chases) |
  | Water supply (overhead) | Ceiling, tight against wall corners | 0–100 |
  | Water supply (floor) | Floor, tight against walls | 50–200 |
  | Lighting connections to luminaires | Ceiling | Unrestricted (runs between lighting boxes may cross the room ceiling) |
  | Drainage | Within depressed slab / screed | Unrestricted, shortest path + 45° connections |
- **Power socket circuits**: start from the power panel and connect **room by room** (routing distance accounts for wall-penetration cost; nearest first, then farther). Within each room, start from the point nearest the entrance and **go around the wall** (whichever of clockwise / counterclockwise is shorter), daisy-chaining the points—this is how electricians pull wire; floor routing is the default and can be switched to overhead.
- **Lighting circuits**: always overhead; the switch wire runs from a switch to the nearest luminaire it controls (fed down from the light box).
- **Kitchen, bathroom, and electric water heater circuits**: always overhead; floor-level socket circuits and network cables incur ×8 / ×4 cost multipliers when crossing kitchen / bathroom floors.
- **Low-voltage**: run one cable from the low-voltage panel to each network / TV outlet (star topology, no joints in between), at floor level; **network outlets for ceiling wireless APs and ceiling speakers are in the ceiling** (autoElec places them directly above the device; the PoE network cable runs overhead). Running parallel within 300 mm of power wiring is very costly, so cross only perpendicularly; outgoing lines from the two panels are exempt within 1 m.
- **Water supply**: cold water leaves the main water inlet valve and hot water leaves the water heater; connect to existing pipes as a tree (tees); a trunk serving ≥ 3 downstream water points uses PPR De25, otherwise De20; overhead by default. Hot- and cold-water pipes run in parallel bundles (one grid cell apart, 100 mm).
- **Drainage**: wall drain outlets and floor drains connect to the riser in the same room (pipe shaft / sewage outlet), PVC De50, slope 2.6%; **turns are automatically split into two 45° bends**; if the room containing an existing floor drain has no riser, drain directly according to the original structure; runs more than 6 m from a riser are still routed, with a notice of how high the start must be raised (or to use a sewage lift pump).
- **Floor routing method** (MEP panel, "Floor conduit routing"): orthogonal, with lanes along walls (default; neat and easier to locate later) / point-to-point (straightened on a grid path; where a direct connection is possible within the same room's floor, connect directly, without crossing walls, passing through openings, or entering kitchens / bathrooms).
- Routing: weighted A* on a 100 mm grid (heuristic ×1.2), turn cost = 1.2 m of straight run (fewer turns); prefer crossing walls through door openings; load-bearing walls cost approximately the same as detouring 15 m; same-type pipes do not overlap and are bundled side by side.
- Drawing: electrical conduit / network cable turns are drawn as R150 arcs; water pipes use right angles; drainage uses 45° connections; solid = floor routing, long dashed = overhead routing. Point elevation labels avoid collisions automatically (label the same height at the same location only once, on the side facing the room; omit if it does not fit).

## Manual Editing (Custom Connections)

- **Draw pipes**: use the top "Pipes" tool or "Edit pipes" in the MEP panel to select a system (socket circuit / lighting / network cable / cold water / hot water / drainage), then click point by point. Orthogonal by default (Alt for arbitrary angles);
  clicking a point, power / low-voltage panel, water inlet valve, water heater, shaft / floor drain, or another pipe (at a bend or along a segment) snaps to it and ends the run; if the snap target and the previous point are not aligned, a bend point is inserted automatically; double-click / Enter to finish, Backspace to undo the previous point, Esc / right-click to cancel.
  When "Auto-route" is checked, click only the start and end points, and the middle is routed automatically according to the rules above. Once drawn, the circuit connected at either end is automatically joined (its circuit length and materials are included).
- **Edit**: select a pipe → drag a vertex (aligns with adjacent bend points; Alt disables alignment), drag a segment to translate it along its normal, double-click a segment to add a bend point; both ends of a manually drawn line can also be dragged, snapping on release.
  Right-side properties: system, floor / overhead, specification, connected circuit, name; "Re-route by rules" (manual runs) / "Restore automatic route" (auto-routed runs).
- **Delete**: select a vertex and press Delete to delete the bend; with no vertex selected, press Delete to delete the whole run—manual runs are deleted directly, while auto-routed runs are recorded in `mep.removed` and can be restored with "Restore deleted automatic routes" in the panel.
- Storage: `plan.mep.custom` (manual), `mep.edits` (modified auto-routed runs; effective only if both endpoint points are unchanged), `mep.removed` (deleted auto-routed runs).

## Correction Rules (`designer/src/model/mepCheck.ts`)

Auto-routed lines are calculated according to the rules, so problems only produce **hints**; manually drawn / edited / deleted lines that violate the rules are reported as **warnings / errors** and also appear on the right-side "Checks" page. Each item can be clicked to locate it; items that can be fixed automatically have a Fix button; "Fix All" processes all automatically fixable errors / warnings in sequence.

| Check | Level (manual) | Automatic fix |
|---|---|---|
| Manually drawn pipe with a dangling end (not connected to a point / panel / another pipe) | Error | Snap to the nearest point / pipe (insert bend points) |
| Floor-level pipe crossing a stairwell / double-height void (no slab) | Error | Re-route / restore automatic route |
| Electrical conduit or network cable crossing a kitchen / bathroom floor at floor level | Warning | Move overhead / re-route |
| Crossing a load-bearing wall (not at a door opening) | Warning | Re-route / restore automatic route |
| Drain pipe with a 90° right-angle bend or a return bend | Warning | Re-route (automatic 45°) |
| Network cable and power wiring parallel for ≥ 0.6 m with spacing < 300 mm | Warning | Re-route |
| Water pipe and electrical conduit running together (< 100 mm apart, same chase) | Warning | Re-route |
| Cannot reach by following connected pipes from the power panel / low-voltage panel / water inlet / water heater / riser = **disconnected** (a middle section was deleted, cutting power / water to all downstream points) | Warning | Restore deleted routes |
| Point has no connection | Warning (caused by deleted line) / Hint | Restore route / connect automatically to the nearest pipe |
| Hot and cold water reversed left / right (facing the wall, hot should be on the left and cold on the right, for a pair at the same height) | Warning | Swap the hot and cold water points |
| One socket circuit with > 12 points; farthest hot-water point > 10 m (recirculation / point-of-use water heater recommended); horizontal drain > 4 m (watch slab depression) | Hint | — |

## Reading the Drawing

- Solid = floor routing, long dashed = overhead routing; brown dashed = drainage (arrow points to the riser)
- Red = socket circuit, orange = lighting, blue = network cable, cyan = cold water, magenta = hot water, brown = drainage
- Each circuit is labeled with its circuit number (L1, S2, K1, ...) on its longest segment; water supply is labeled with pipe diameter
- Main water inlet valve: valve symbol inside a cyan circle

## Edit / Export

- The MEP panel has 6 views: All / Power / Lighting / Network / Water Supply / Drainage. When viewing one category alone, only points of that category are shown on the drawing (viewing drainage hides sockets and lights), and the legend lists only that category.
- "Export this view: Image / CAD" exports the current view; "Export CAD for the 5 pipe categories separately" produces 5 DXFs at once: power socket routing plan, lighting routing plan, low-voltage network cabling plan, water supply (hot / cold) piping plan, and drainage piping plan. In the full PDF, each of these 5 drawings gets its own page after the MEP point plan.

- Select a pipe segment: the right side shows specification, length, breaker, rooms passed through, and correction results for this line (see "Manual Editing" above for editing methods)
- "Export circuit schedule + bill of materials": CSV (circuit, breaker, conductor, length, room; BV wire at 3 colors ×1.1 waste allowance, conduit, back boxes, network cable, PPR pipe, elbows and tees, PVC drain pipe)
- "CAD MEP point plan (DXF)" includes pipes on system-specific layers: MEP-POWER / MEP-LIGHT / MEP-WEAK / MEP-COLD / MEP-HOT / MEP-DRAIN (overhead and drainage use dashed lines)
- The MEP drawings in the full PDF also include pipes (what is shown matches the selections in the MEP panel)
- 3D "⚡ Pipes": pipes are placed in the model at their real heights (floor runs follow the floor, overhead runs follow the ceiling, and rise / drop vertically along walls to each point), with walls rendered semi-transparent

## Villas / Duplexes / Multi-Storey Buildings

Each floor is routed separately, but coordinated across the whole building:
- **Power distribution**: the floor with the entrance door (the lowest one if there are several) has the **main distribution panel**; power panels on other floors are **floor distribution panels**, supplied by a C40 2P sub-panel breaker in the main panel;
  feeder conductors are BV 10 mm² (live / neutral / earth, in PVC Φ32, run vertically along the stairwell or pipe shaft), with length = floor-to-floor height difference + plan distance between the two panels + 2 m allowance; the low-voltage panel works the same way: run two Cat6 cables up from the main low-voltage panel (one spare).
  On the MEP drawing, label each sub-panel "Sub-panel ← 1F main panel" and the main panel "Main panel → n floor sub-panels".
- **The main water inlet valve is only on the floor with the entrance door** (autoElec also places it only on that floor); when other floors have no main valve, cold water comes from an adjacent floor through the **cold-water riser JL**:
  place the riser in that floor's pipe shaft; if there is no pipe shaft, place it at the floor's cold-water point nearest the adjacent floor's water point (risers are shortest when bathrooms and kitchens on adjacent floors align vertically).
- **Hot water**: if a floor has no water heater, hot water comes from the floor with a water heater / wall-hung boiler through the **hot-water riser RL** (a `boiler` also counts as a heat source); only warn if the whole building has no water heater.
- **Floor openings** (double-height voids, stairwells) have no slab: floor-level pipes (socket circuits, network cables, floor-level water pipes, drainage) route around them; overhead pipes may pass above.
- **Ground-floor drainage**: on the ground floor of detached / terraced houses (with a courtyard, garden, or garage), if the room containing a drainage point has no riser, discharge directly through the slab to the outside (GB 50015: ground-floor drainage should preferably discharge separately), marked **CH**, without crossing other rooms; upper-floor drainage still connects to that floor's riser, with a warning if it is too far.
- **Export**: for multi-storey buildings, "Export whole-building circuit schedule + bill of materials" lists circuits and materials floor by floor, then summarizes the whole building by material name (including floor feeder lines, risers, and exterior discharge pipes).
- In 3D pipe view, risers run continuously from below the slab to the ceiling, and ground-floor exterior discharge pipes run underground.

## When Generating a Plan

Writing `"autoElec": true` in the spec automatically adds the main water inlet valve; to specify the incoming location, write `{"kind": "waterIn", ...}` in `elec`.
`"mep": {"power": "ceil", "water": "floor", "floorStyle": "direct"}` changes the default routing methods; `mep.custom` allows pipes to be pre-drawn (see spec-format.md). Place shafts `shaft` and sewage outlets `sewer` accurately according to the drawing so drainage connects to them.


### Viewing Only Selected Circuits

Clicking a row in the circuit table in the MEP panel = view only that circuit (click again to restore all; Ctrl / Shift for multi-select); pipes and points of other circuits are faded (you can check "Hide other circuits completely"); when a pipe / socket / light is selected, the properties panel also has "View circuit Sx only". 2D, 3D pipes, exported images, and DXF all output using the currently selected circuit filter.
