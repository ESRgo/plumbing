---
type: concept
status: evergreen
created: 2026-12-08
updated: 2026-12-08
tags:
  - type/concept
  - topic/water-supply
  - standard/ipc
  - standard/upc
---

# Potable Water Supply Sizing — WSFU, Velocity & Pressure Loss

Potable water sizing balances two competing physics limits: pipes must be **large enough** that the highest, farthest fixture still receives adequate residual pressure under peak demand, yet **small enough** to avoid wasted material, sluggish hot-water wait times, and stagnant water.

## Core Hydraulic Principles

1. **Static vs. Residual Pressure:**
   - **Static pressure** is measured with zero flow (`0 GPM`). Code requires a Pressure Reducing Valve (PRV) when static supply pressure exceeds **80 psi** (IPC 604.8 / UPC 608.2).
   - **Residual (flowing) pressure** is what remains at the critical fixture after subtracting elevation head, meter/PRV/backflow losses, and pipe + fitting friction loss.
2. **Elevation Head Loss:**
   - Every vertical foot of water exerts **0.433 psi** (and `1 psi` lifts water `2.31 ft`):
   $$\Delta P_{\text{elev}} = 0.433 \times h_{\text{ft}}$$
   - Example: Lifting water `25 ft` to a third-floor shower consumes `25 × 0.433 = 10.83 psi` before a single drop flows!
3. **Water Supply Fixture Units (WSFU) & Hunter's Curve:**
   - Because not every fixture runs simultaneously, codes assign probabilistic **WSFU** weights (e.g., residential flush-tank WC ≈ `2.2` IPC / `2.5` UPC; lavatory ≈ `1.0`; shower ≈ `1.4`–`2.0`).
   - Total WSFUs convert to peak **GPM** via Hunter's Curve (differentiating *flush-tank* vs *flushometer-valve* systems, which have sharp instantaneous spikes).

## Sizing Workflow

```mermaid
flowchart TD
    A["Measure Static Street Pressure (psi)"] --> B["Subtract Meter, PRV & Backflow Losses"]
    B --> C["Subtract Static Elevation Loss (0.433 psi/ft)"]
    C --> D["Subtract Critical Fixture Min Residual Pressure (8-20 psi)"]
    D --> E["Available Pressure for Friction Loss (psi)"]
    E --> F["Divide by Developed Length (ft x 1.2 to 1.5 for fittings)"]
    F --> G["Allowable Pressure Drop (psi per 100 ft)"]
    G --> H["Select Pipe Size & Verify Velocity <= Code Cap"]
```

## Velocity Ceilings (Preventing Erosion-Corrosion & Noise)

| Pipe Material / Service | Recommended Max Velocity | Why It Matters |
| :--- | :---: | :--- |
| **Copper — Cold Water** | **8 fps** (conservative: `5–6 fps`) | Above `8 fps`, turbulence strips protective oxide film and causes cavitation/erosion-corrosion at elbows |
| **Copper — Hot Water (`> 140°F`)** | **4 – 5 fps** | Hot water accelerates copper impingement corrosion dramatically |
| **PEX / CPVC** | **8 – 10 fps** (code cap typically `8 fps` in IPC/UPC sizing) | Reduces water hammer shockwave magnitude and hydraulic whistle |

> [!warning] Field Trap: Developed Length ≠ Tape-Measure Length
> Elbows, tees, shutoff valves, and reduced-port PEX crimp fittings create substantial **equivalent length** friction loss. If you only measure straight pipe runs without adding fitting equivalent lengths (or a `1.2–1.5×` preliminary multiplier), multi-story top fixtures will starve when a toilet flushes.

---

## Active Recall Self-Check

> [!question]- Q1: What is the static pressure loss (in psi) to lift potable water 30 vertical feet?
> $30\text{ ft} \times 0.433\text{ psi/ft} \approx \mathbf{13.0\text{ psi}}$.

> [!question]- Q2: At what static water supply pressure do IPC and UPC mandate installing a Pressure Reducing Valve (PRV)?
> Whenever static supply pressure exceeds **80 psi** (measured at the building entry/service).

> [!question]- Q3: Why is the maximum allowable water velocity lower in hot copper piping (`4–5 fps`) than in cold copper piping (`8 fps`)?
> Higher water temperature accelerates **erosion-corrosion (impingement attack)**, stripping the protective cuprous oxide layer inside fittings and causing premature pinhole leaks—especially at unreamed burrs and 90° elbows.

---

## Related
- [[Potable Water Supply & Distribution MOC]]
- [[Copper, PEX & CPVC Potable Piping Systems]]
- [[Valves, PRVs, Water Hammer & Dielectric Isolation]]
- [[IPC & UPC Sizing, Slope, Hanger & Test Pressure Quick Reference]]
- [[Lab 01 - Residential Water Supply Sizing & PRV Pressure Audit]]
