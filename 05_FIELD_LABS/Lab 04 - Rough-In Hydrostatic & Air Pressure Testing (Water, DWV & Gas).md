---
type: lab
status: evergreen
created: 2026-12-08
updated: 2026-12-08
tags:
  - type/lab
  - topic/testing
  - topic/safety
  - standard/ipc
  - standard/ifgc
---

# Lab 04 — Rough-In Hydrostatic & Air Pressure Testing (Water, DWV & Gas)

Every concealed plumbing pipe must prove leak-free under code pressure **before** walls close or trenches backfill. This lab lays out the exact safe rough-in test procedures for **DWV**, **potable water**, and **fuel gas** systems.

> [!danger] LIFE-SAFETY RULE: NEVER Air-Test PVC or ABS Plastic Pipe!
> Compressed air stores explosive elastic energy. Unlike water (which drops to `0 psi` instantly through a tiny crack), pressurized air shatters brittle PVC/ABS into lethal high-velocity shrapnel. **Always water-test plastic DWV and CPVC**, and strictly follow manufacturer prohibitions against air-testing plastics.

## Tools & Equipment Required
- DWV inflatable test balls (with safety tether chain/ring!) or mechanical wing-nut test plugs + garden hose
- Potable water test gauge tree (`0–100 psi` or `0–160 psi`)
- Fuel gas test gauge assembly: **low-range `0–15 psi` (or `0–30 psi`) gauge in `0.1–0.2 psi` increments** + bicycle/air compressor + **non-corrosive leak detection soap solution**
- Copy of [[IPC & UPC Sizing, Slope, Hanger & Test Pressure Quick Reference]]

---

## Procedure

### Part 1: DWV Rough-In Water-Head Test (IPC 312.2)
1. Cap or plug **every** DWV opening except the highest vent termination above the roof (or stack test tee).
2. Insert a **test ball** into the building drain cleanout—**always clip the safety ring/chain outside the cleanout** so the ball can never get sucked down into the city sewer!
3. Fill the entire DWV system slowly with water until every section is subjected to at least a **10-foot vertical head of water** (`~4.33 psi` at the highest joint tested).
4. Mark the water level at the top vent or standpipe and hold for at least **15 minutes** (verify local AHJ—many require 15–30 minutes or until inspector arrives).
5. Walk every joint, hub, glued wye, and no-hub band with a bright flashlight:
   - *Pass:* Zero water level drop and zero dampness/weeping at any joint.
   - *Drain-down Safety:* Stand clear and slowly deflate the test ball in controlled bursts—a `10-ft` column in a `3"`/`4"` stack holds massive hydraulic surge!

### Part 2: Potable Water Supply Rough-In Test (IPC 312.5)
1. Cap all fixture stub-outs (drop-ear elbows, stub-out ells, shower rough-in valves per mfr instructions).
2. Fill with **potable water** (bleed all trapped air pockets at the highest stub-out!) and pressurize to **at least working pressure** (typically `60–80 psi`; verify local AHJ).
   - *Freezing-weather note:* Air testing (`≥ 50 psi`) is permitted by IPC **only** on piping materials explicitly approved for air testing by the manufacturer (copper and most PEX—**NOT CPVC**).
3. Isolate the supply valve and observe the pressure gauge for **≥ 15 minutes** (allow 5–10 minutes initially for PEX elasticity/temperature stabilization before starting the clock!).
4. *Pass:* Zero gauge drop and bone-dry joints everywhere.

### Part 3: Fuel Gas Piping Pressure Test (IFGC 406)
1. **Disconnect or isolate all gas appliances and appliance regulators** (pressures `> 0.5 psi` destroy appliance gas valve diaphragms!). Cap every open appliance stub with iron caps—never rely solely on a closed shutoff valve unless verified leak-tight.
2. Attach a calibrated **low-range `0–15 psi` test gauge** (gauge maximum range should not exceed `5×` the test pressure so small drops are visible).
3. Pressurize with **clean air, nitrogen, or CO₂** (**NEVER oxygen—explosive reaction with pipe cutting oil!**) to **≥ 1.5× working pressure, min 3 psig** (standard residential practice / most AHJs: **`10–15 psig`** for **`15 minutes`**).
4. Wait 5 minutes for compressed-air temperature to equalize, record exact needle reading, and hold for the full required duration.
5. If pressure drops even `0.1 psi`: spray **non-corrosive commercial gas leak-detector soap** on every threaded joint, union, and test cap to locate bubbles, repair, and re-test from zero.

---

## Rough-In Pressure Test Sign-Off Log

| Date | System (DWV / Water / Gas) | Test Medium | Start Pressure / Head | Duration (min) | End Pressure / Head | Inspector / Pass? | Notes |
| :--- | :--- | :--- | :---: | :---: | :---: | :---: | :--- |
| YYYY-MM-DD | *Example: 2nd Flr DWV* | *Water* | *10 ft head* | *30* | *10 ft (0 drop)* | *Pass* | *Ready for framing inspection* |

---

## Related
- [[Water Heating, Backflow & Code Compliance MOC]]
- [[DWV Systems - Drain, Waste & Vent MOC]]
- [[Potable Water Supply & Distribution MOC]]
- [[Fuel Gas Piping Basics & Sediment Traps (IFGC & NFPA 54)]]
- [[IPC & UPC Sizing, Slope, Hanger & Test Pressure Quick Reference]]
- [[Lab 02 - DWV Rough-In Slope, Trap Arm & Wet Vent Verification]]
- [[Lab 03 - Copper Sweat, PEX Expansion-Crimp & PVC Solvent-Weld Joint Inspection]]
