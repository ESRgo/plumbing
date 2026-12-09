---
type: lab
status: evergreen
created: 2026-12-08
updated: 2026-12-08
tags:
  - type/lab
  - topic/dwv
  - topic/venting
---

# Lab 02 — DWV Rough-In Slope, Trap Arm & Wet Vent Verification

A structured pre-inspection walkdown drill to catch the top rough-in DWV failures—flat/back-pitched drains, illegal sanitary tees on their back, over-length trap arms, and improperly piped wet vents—*before* drywall or concrete pour.

> [!warning] Catch Before Backfill & Drywall
> Fixing a back-pitched under-slab building drain or an illegal horizontal sanitary tee after concrete is poured requires jackhammering the slab. Always verify grade and fittings twice with a calibrated level and tape measure.

## Tools & Documents Required
- Torpedo level with `1/8 in/ft` & `1/4 in/ft` grade vials (or digital inclinometer set to `%` grade: `2.0%` = `1/4 in/ft`, `1.0%` = `1/8 in/ft`)
- 25-ft tape measure & bright paint marker
- Approved isometric DWV rough-in drawing
- Copy of [[IPC & UPC Sizing, Slope, Hanger & Test Pressure Quick Reference]]

---

## Procedure

### Step 1: Verify Horizontal Drain Grade (Slope)
1. Place the level along straight pipe runs (avoiding hubs/couplings) every `4–6 ft` from each fixture branch down to the building drain exit.
2. Confirm continuous fall in the direction of flow:
   - `≤ 2-1/2"` pipes: **`1/4 in/ft` (`2.0%`)** minimum (bubble just touching the grade line).
   - `3" – 6"` pipes: **`1/8 in/ft` (`1.0%`)** minimum (or `1/4 in/ft` where elevation allows).
3. Check for **bellies (sags)** between hangers—PVC/ABS must be supported every **`4 ft`** horizontally so warm wastewater doesn't soften and sag the pipe.

### Step 2: Audit Every Directional Fitting
Walk the drain downstream from every fixture and tag any violation:
1. **Horizontal-to-Vertical (e.g., lavatory arm into vertical stack):** Sanitary tee, wye, or combo = **PASS**.
2. **Vertical-to-Horizontal (stack base) & Horizontal-to-Horizontal (branch tie-ins):** Must be **long-sweep 90°**, **45° + 45°**, **wye**, or **combo (wye + 1/8 bend)**. Any **sanitary tee** or **short-turn 90°** = **FAIL**.
3. **Dry Vents (`≥ 6"` above Flood Level Rim):** Inverted sanitary tees and short-turn vent 90s = **PASS**.

### Step 3: Measure Trap Arms & Check Wet Vent Geometry
1. Measure horizontally along the trap arm from the **trap weir** (where the P-trap outlet connects) to the **vent opening** (sanitary tee face):
   - Compare against IPC (`1-1/2"` = `6 ft`, `2"` = `8 ft`) or UPC (`1-1/2"` = `3.5 ft`, `2"` = `5 ft`).
2. Inspect bathroom horizontal wet vents:
   - Confirm only **bathroom-group fixtures** tie into the wet vent (no kitchen sink or laundry standpipe!).
   - Confirm the wet-vent pipe section is at least **`2"`** (sized per DFUs served) and horizontal dry-vent offsets rise at least **`6"` above the highest fixture's flood level rim**.
3. Verify **cleanout accessibility** at stack bases, changes of direction `> 45°`, and building drain exit, plus **nail plates** wherever pipe passes within `1-1/2"` of stud face.

---

## Rough-In Walkdown Audit Log

| Date | Branch / Fixture | Pipe Size | Measured Slope | Trap Arm Length | Fitting Check | Pass? | Corrections Needed |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: | :--- |
| YYYY-MM-DD | *Example: Master Shower* | *2" PVC* | *2.1% (1/4 in/ft)* | *4 ft 2 in* | *2" Combo to 3" branch* | *Yes* | *Add hanger at 3.5 ft* |

---

## Related
- [[DWV Systems - Drain, Waste & Vent MOC]]
- [[DWV Hydraulics - Slope, DFU & Scouring Velocity]]
- [[Traps, Trap Seals & Venting Principles (IPC & UPC)]]
- [[IPC & UPC Sizing, Slope, Hanger & Test Pressure Quick Reference]]
- [[Lab 04 - Rough-In Hydrostatic & Air Pressure Testing (Water, DWV & Gas)]]
