---
type: home
created: 2026-12-08
updated: 2026-12-08
tags:
  - type/home
  - domain/plumbing
---

# Plumbing — Learning Vault

> *Water runs downhill, pressure seeks the weakest joint, and every trap seal stands between a living space and sewer gas. Master the physics, respect the code, and prove every joint under test.*

## Quick Navigation

| Area | Entry Point | Purpose |
| :--- | :--- | :--- |
| **Capture** | [[_Inbox]] | Fleeting notes, jobsite code questions, AHJ rulings, and isometric sketches to distill |
| **Curriculum** | [[Learning Queue MOC]] | 4-week structured mastery roadmap & practical self-audit checklist |
| **Method** | [[Learning Workflow]] | Capture → Distill → Practice → Link → Recall cadence |
| **Materials** | [[Pipe Material & Joining Selection Cheat Sheet]] | Side-by-side matrix of copper, PEX, CPVC, PVC, ABS, cast iron & fuel gas piping |
| **Code Tables** | [[IPC & UPC Sizing, Slope, Hanger & Test Pressure Quick Reference]] | WSFU/DFU sizing, DWV slope, trap-arm limits, hanger spacing, and rough-in test pressures |

---

## Maps of Content (MOCs)

- [[Potable Water Supply & Distribution MOC]] — WSFU demand, static vs residual pressure, elevation loss (`0.433 psi/ft`), velocity limits, PRVs, and water hammer control
- [[DWV Systems - Drain, Waste & Vent MOC]] — Gravity hydraulics, slope & scouring velocity, DFU sizing, trap seals, wet/circuit/AAV venting, and cleanouts
- [[Piping Materials, Joining & Valves MOC]] — Copper (Type K/L/M), PEX-a/b, CPVC, PVC/ABS DWV, soldering/ProPress/expansion/solvent-weld joints, shutoff valves, and dielectric transitions
- [[Water Heating, Backflow & Code Compliance MOC]] — Water heater safety, thermal expansion tanks, T&P relief piping, backflow preventers (RPZ/PVB/DCVA), fuel gas sediment traps, and rough-in testing

---

## Learning Loop

```mermaid
flowchart LR
    A["01_INBOX (Capture)"] --> B["03_CONCEPTS (Distill & Link)"]
    B --> C["05_FIELD_LABS (Size, Inspect & Test)"]
    C --> D["Active Recall Self-Check"]
    D -->|"Gap Exposed"| B
    D -->|"Mastered"| E["02_MOCS (Synthesize)"]
```

---

## High-Yield Starter Notes

> [!tip] Recommended First Pass
> 1. Lock in potable water pressure, velocity, and fixture-unit fundamentals: [[Potable Water Supply Sizing - WSFU, Velocity & Pressure Loss]].
> 2. Master why drains clog and traps siphon: [[DWV Hydraulics - Slope, DFU & Scouring Velocity]] and [[Traps, Trap Seals & Venting Principles (IPC & UPC)]].
> 3. Prevent catastrophic safety and potable-water failures: [[Backflow Prevention & Cross-Connection Control (RPZ, PVB, DCVA)]] and [[Water Heaters, Thermal Expansion & T&P Relief Safety]].
> 4. Run [[Lab 01 - Residential Water Supply Sizing & PRV Pressure Audit]] and [[Lab 04 - Rough-In Hydrostatic & Air Pressure Testing (Water, DWV & Gas)]].

---

## Daily Cadence

1. Open today's log in `06_DAILY/` (Daily Notes core plugin).
2. Review **one** atomic concept note and answer its **Active Recall** questions without scrolling up.
3. Work through **one** field lab, isometric sizing worksheet (`07_TEMPLATES/Fixture & Sizing Worksheet`), or code lookup (`07_TEMPLATES/Code Section Note`).
4. Triage anything sitting in [[_Inbox]] into `03_CONCEPTS/`, `04_REFERENCE_&_SPECS/`, or `05_FIELD_LABS/`.
