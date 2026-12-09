---
type: lab
status: evergreen
created: 2026-12-08
updated: 2026-12-08
tags:
  - type/lab
  - topic/water-supply
  - topic/valves
---

# Lab 01 — Residential Water Supply Sizing & PRV Pressure Audit

A combined worked hydraulic sizing drill and real-world hose-bibb pressure audit to verify static pressure, PRV health, thermal expansion spikes, and trunk-line sizing on a 2-story home.

> [!warning] Safety & Equipment Note
> Before removing or adjusting a PRV or expansion tank, verify where the **main building ball valve** is located and confirm it shuts off completely. Use a calibrated **0–100 psi (or 0–160 psi) hose-bibb pressure gauge with a red "lazy hand" peak-pressure indicator**.

## Tools & Documents Required
- Hose-bibb pressure gauge (`0–160 psi`) with peak-hold ("lazy hand") needle
- Tire pressure gauge & bicycle/hand air pump (for thermal expansion tank check)
- Tape measure & floor plan / isometric sketch
- Copy of [[Potable Water Supply Sizing - WSFU, Velocity & Pressure Loss]] and [[IPC & UPC Sizing, Slope, Hanger & Test Pressure Quick Reference]]

---

## Part A — Worked Sizing Drill (2-Story Residential Trunk)

**Given:**
- Street static pressure at meter: **`68 psi`**
- Elevation from meter to 2nd-floor master shower head: **`22 ft`**
- Pressure drop through `3/4"` water meter + backflow/PRV assembly: **`10 psi`**
- Minimum residual pressure required at master shower mixing valve: **`15 psi`**
- Straight measured run to farthest fixture: **`90 ft`** (apply `1.3×` fitting multiplier → **`117 ft` developed length**)
- Total residential load: **`24 WSFU`** (flush-tank system → Hunter's Curve ≈ **`16.5 GPM`** peak demand)

**Step-by-Step Calculation:**
1. **Elevation Head Loss:**
   $$\Delta P_{\text{elev}} = 22\text{ ft} \times 0.433\text{ psi/ft} = \mathbf{9.5\text{ psi}}$$
2. **Pressure Available for Pipe Friction:**
   $$\Delta P_{\text{avail}} = 68 - 10 - 9.5 - 15 = \mathbf{33.5\text{ psi}}$$
3. **Allowable Friction Drop per 100 ft:**
   $$\text{Drop/100 ft} = \frac{33.5}{117} \times 100 = \mathbf{28.6\text{ psi / 100 ft}}$$
4. **Velocity Check on `3/4"` vs `1"` Type L Copper at `16.5 GPM`:**
   - `3/4"` Type L ID = `0.785"` → Velocity ≈ **`10.9 fps`** (**FAILS** `8 fps` copper velocity cap!)
   - `1"` Type L ID = `1.025"` → Velocity ≈ **`6.4 fps`** (**PASSES** `≤ 8 fps` cap with comfortable margin!)
5. **Engineering Takeaway:** Even when pressure drop *looks* generous (`28.6 psi/100 ft`), **velocity governs** on `3/4"` copper above `~12 GPM`. Sizing the main trunk at **`1"`** prevents erosion-corrosion, whistling pipes, and water hammer!

---

## Part B — Live Field PRV & Thermal Expansion Audit

### Step 1: Static Pressure Check
1. Close all faucets, dishwashers, ice makers, and irrigation zones.
2. Thread the hose-bibb pressure gauge onto an exterior sillcock or water-heater drain valve and open slowly.
3. Record **Static Pressure**:
   - *Pass:* **`45 – 75 psi`** (optimal `50 – 65 psi`).
   - *Fail (`> 80 psi`):* PRV is missing or failed open → install/replace PRV immediately.

### Step 2: Residual Pressure & PRV Strainer Check
1. Leave the gauge attached and open two nearby cold faucets wide open.
2. Observe pressure drop:
   - *Healthy:* Drops `5 – 15 psi` smoothly and rebounds immediately when closed.
   - *Warning (`> 25 psi` plunge):* Suspect a clogged PRV inlet strainer, partially closed gate valve, or severely corroded galvanized service line.

### Step 3: Overnight Thermal Expansion Check ("Lazy Hand" Test)
1. Reset the gauge's red peak-hold needle onto the black needle before a hot shower / water-heater recovery cycle (or leave overnight).
2. Check the red needle afterward:
   - *Pass:* Peak pressure stays within **`+5 to +10 psi`** of static pressure.
   - *Fail (spikes `> 90–140 psi`):* Closed system has **no expansion tank** or a **waterlogged / under-charged expansion tank**. Tap the bottom of the tank (hollow = air; dull thud = ruptured bladder) and verify air pre-charge matches static pressure at `0 psi` water pressure.

---

## Field Audit Log Table

| Date | Location / System | Static (psi) | Flowing (psi) | Peak Lazy-Hand (psi) | Expansion Tank Pre-Charge | Pass? | Notes |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: | :--- |
| YYYY-MM-DD | *Example: Main Floor Hose Bibb* | *62* | *54* | *67* | *62 psi (verified)* | *Yes* | *Healthy PRV + expansion tank* |

---

## Related
- [[Potable Water Supply & Distribution MOC]]
- [[Water Heating, Backflow & Code Compliance MOC]]
- [[Potable Water Supply Sizing - WSFU, Velocity & Pressure Loss]]
- [[Valves, PRVs, Water Hammer & Dielectric Isolation]]
- [[Water Heaters, Thermal Expansion & T&P Relief Safety]]
