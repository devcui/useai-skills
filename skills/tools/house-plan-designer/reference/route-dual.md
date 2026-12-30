# Dual-Drawing Route: Walls from the Original Drawing, Furniture from the Design Drawing

When the user provides both an "original floor plan" (developer / property management structural drawing) and an "interior furniture layout plan" (furniture, cabinets, and wall changes drawn by the designer), they need to be reconstructed as one plan in the designer.

## Settle the Rules First (confirm with the user before starting; write them into the pending-confirmation list)

| Conflict | Default drawing to follow | Notes |
|---|---|---|
| Location and thickness of exterior walls, load-bearing walls, pipe shafts, and smoke ducts | Original drawing | The design drawing often draws walls to the finished surface (an extra 20–50 for plaster / finish), and dimension chains are often based on finished surfaces |
| New / demolished partition walls and modified door openings | Design drawing | A partition present on the original drawing but absent from the design drawing = demolished (`status: removed`); one present on the design drawing but absent from the original = newly built (`status: new`) |
| Furniture, custom cabinets, sanitary fixtures, cabinets, curtains | Design drawing | Reproduce 1:1: type, position, size, and orientation follow the design drawing |
| Public areas (elevator lobby, stairwell, power / low-voltage shafts, air shafts, pipe shafts) | Original drawing | **By default, restore walls and equipment (risers, meter boxes, louvers) but do not place furniture**; first ask the user whether to restore them (in the third real-world case the user requested restoration) |
| Dimensions disagree between the two drawings (difference > 30mm) | List in the delivery notes | Do not silently pick one: state which segment, the value on each drawing, and which one was used for modeling |

## Process

```bash
# 1. Original drawing: produce walls via the image route / CAD route; write the original drawing's underlay in spec (image, mmPerPx, x, y)
# 2. Align the design drawing to the original drawing's millimeter coordinate system (automatically find ticks, fit scale and origin from dimension chains; no need to manually read tick pixels)
python scripts/dimticks.py design.jpg --out <workdir>/ticksB          # First inspect ticks.png: are dimension lines and ticks recognized correctly
python scripts/align2.py <workdir>/spec.json design.jpg \
       --x-segs 240 1220 240 2740 230 2370 240 3820 240 --y-segs 240 3260 120 2480 240 1780 230 4570 240 \
       --x-start -120 --y-start -120 --out <workdir>/align
#   --x-segs / --y-segs: one horizontal / vertical dimension chain on the design drawing (mm, per the numbers on the drawing);
#   --x-start: the x coordinate in the floor-plan coordinate system of the first tick of this chain (usually the outer face of an exterior wall); if the original drawing has the same chain, this can be omitted and the original drawing determines the starting point automatically
#   Text on the drawing is upside down / sideways (the design drawing is rotated): add --rotate 180 / 90 / 270
#   Inspect align.png (red = original drawing, cyan = design drawing) to see whether they align; only when align.json's fit.*.rms_mm ≤ 20 does it count as aligned
# 3. Overlay furniture bounding boxes on the design drawing and verify item by item (walls still follow spec)
python scripts/furnoverlay.py <workdir>/spec.json --image design.jpg --mm-per-px <k> --origin <x> <y> [--rotate 180] --out <workdir>/furnB
```

- The `underlay` output by align2 can be used directly as the second underlay (for multiple floors, replace one floor's underlay with the design drawing one); the `rotate` field is recognized by build.py / furnoverlay / wallaudit.
- Measured result (first real dual-drawing case: two bedrooms, two living/dining areas, and two bathrooms): the 9-segment chains on the left and top of the design drawing matched automatically; scale difference between the two directions 0.11%, RMS error x 4mm / y 13mm; overlaid wall geometry coincided.
- For how to recognize furniture symbols on the design drawing, see `cad-conventions.md` "Furniture Layout Plan Legend"; cabinets near walls and headboards can produce false reports in wall reconciliation, but wallaudit already masks them out with furniture bounding boxes.
