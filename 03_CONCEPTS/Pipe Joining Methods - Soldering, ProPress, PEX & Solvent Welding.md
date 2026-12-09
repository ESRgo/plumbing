---
type: concept
status: evergreen
created: 2026-12-08
updated: 2026-12-08
tags:
  - type/concept
  - topic/joining
  - topic/materials
---

# Pipe Joining Methods — Soldering, ProPress, PEX & Solvent Welding

Nearly every plumbing leak is a **joint failure**, not a pipe-wall failure. Each joining system relies on a distinct physical bond—metallurgical capillary flow, elastomer compression, polymer elastic memory, or chemical solvent fusion—and each has strict prep rules.

## 1. Copper Capillary Soldering ("Sweating")
- **Physics:** Molten **lead-free solder** (typically `95/5` tin-antimony or tin-silver-copper, **ASTM B32**) is drawn into the tight `0.002"–0.005"` cup gap by **capillary action**—even vertically upward—when the copper is mechanically clean, fluxed, and heated evenly.
- **Non-Negotiable Prep:**
  1. **Cut square & REAM the ID burr** (unreamed burrs cause turbulent impingement pinholes right behind fittings!).
  2. **Sand/brush** both pipe OD and fitting cup ID to bright copper.
  3. Apply a **thin, even coat of ASTM B813 water-soluble flux** (excess flux trapped inside pipe causes corrosive green streaks and pinhole leaks).
  4. **Heat the fitting cup**, not the solder; let the hot copper melt the solder (`~450°F`). Wipe residual exterior flux with a damp rag after cooling.
- **Brazing (`> 840°F`):** Required for underground copper joints below slabs (where solder is prohibited by code) and medical gas/refrigeration lines; uses `BCuP` filler with nitrogen purge on med-gas/HVAC.

## 2. Copper Press-Fit (ProPress / ASTM F3226)
- **Physics:** A calibrated hydraulic jaw crimps a hexagonal profile into a copper fitting containing a factory-installed **EPDM O-ring** (potable water/hydronics) or **HNBR O-ring** (yellow-marked gas fittings—never interchange!).
- **Critical Field Checks:**
  - **Deburr exterior AND interior** so sharp edges never nick the EPDM O-ring during insertion.
  - **Mark full insertion depth** with a Sharpie before pressing—short-inserted press fittings blow off under pressure.
  - Works on wet lines where soldering is impossible (e.g., dripping main shutoff replacements).

## 3. PEX Joining Systems
- **ASTM F1960 (Cold Expansion — PEX-a):** Expand tubing + PEX expansion ring with a rotary expander tool, insert fitting quickly, and let the polymer's **elastic shape memory** shrink tightly around the barbed fitting. *(Check cold-weather cure/shrink time below `40°F`!)*
- **ASTM F1807 / F2159 (Copper Crimp Ring) & F2098 (SS Pinch Clamp):** Slide ring `1/8"–1/4"` from pipe end over barbed insert fitting and compress with calibrated tool. **Always verify copper crimp rings with a Go/No-Go gauge.**
- **Push-to-Connect (ASSE 1061 / SharkBite):** Stainless teeth + EPDM O-ring; convenient for emergency repairs or accessible transitions, but verify local code and insertion depth marks before concealing in walls.

## 4. PVC & ABS Solvent Welding (Chemical Fusion)
- **Physics:** Solvent cement is **not glue**—it chemically softens and dissolves the outer polymer layers so the pipe and tapered interference-fit socket **weld into one monolithic piece of plastic** as the solvent evaporates.
- **PVC (ASTM D2564 / F656):**
  - Requires **purple primer** (verifiable by inspectors!) to soften the hard PVC surface before applying PVC solvent cement.
  - Push pipe home with a **1/4-turn twist** and **hold 15–30 seconds** so the tapered socket doesn't eject the wet pipe back out!
- **ABS (ASTM D2235):** Uses **ABS cement only—NO primer** (primer over-softens ABS).
- **PVC-to-ABS Transitions:** **Never** mix standard cements; use a **shielded stainless-steel transition coupling** (preferred under both IPC & UPC) or an explicitly listed ASTM D3138 green transition cement *only* where local AHJ permits (prohibited by UPC!).

```mermaid
flowchart LR
    A["Pipe Prep (Universal)"] --> B["Square Cut + Ream/Chamfer"]
    B --> C{"Joining Method"}
    C -->|"Copper Sweat"| D["Bright Clean + Thin Flux + Heat Cup + Lead-Free Solder"]
    C -->|"Copper Press"| E["Deburr OD/ID + Depth Mark + Press Calibrated Jaw"]
    C -->|"PEX F1960 / F1807"| F["Expand & Seat OR Crimp & Go/No-Go Gauge"]
    C -->|"PVC DWV"| G["Purple Primer + Wet Cement + 1/4 Turn + Hold 30s"]
```

---

## Active Recall Self-Check

> [!question]- Q1: Why is reaming the inside burr of cut copper pipe essential even though it doesn't affect the outside solder seal?
> An internal burr disrupts laminar flow, creating downstream **turbulent eddies** that strip the copper's protective oxide film and cause **erosion-corrosion pinhole leaks** inches downstream of the fitting.

> [!question]- Q2: Why must you hold a freshly solvent-welded PVC joint firmly together for 15–30 seconds after pushing it home?
> PVC sockets are **tapered interference fits**. While wet cement acts as a lubricant, the elastic taper tries to push the pipe back out of the hub before the dissolved polymer fuses—creating a weak, leaky shallow joint.

> [!question]- Q3: Why is purple primer required for PVC DWV joints, and should you use it on ABS pipe?
> Purple primer chemically softens PVC for true solvent fusion and gives the plumbing inspector visual proof that primer was applied. **Never use primer on ABS**—ABS uses single-step ABS cement only.

---

## Related
- [[Piping Materials, Joining & Valves MOC]]
- [[DWV Systems - Drain, Waste & Vent MOC]]
- [[Copper, PEX & CPVC Potable Piping Systems]]
- [[Pipe Material & Joining Selection Cheat Sheet]]
- [[Lab 03 - Copper Sweat, PEX Expansion-Crimp & PVC Solvent-Weld Joint Inspection]]
