---
type: concept
status: evergreen
created: 2026-12-08
updated: 2026-12-08
tags:
  - type/concept
  - topic/dwv
  - standard/ipc
  - standard/upc
---

# DWV Hydraulics — Slope, DFU & Scouring Velocity

Unlike pressurized water supply lines, sanitary drains operate as **gravity open-channel conduits** designed to flow roughly half-full. The engineering challenge is keeping wastewater moving fast enough to carry solids in suspension (**scouring velocity ≥ 2 fps**) without outrunning them.

## Minimum Horizontal Drain Slope (IPC Table 704.1 / UPC 708.1)

| Nominal Pipe Size | Minimum Slope (in/ft) | Percent Grade | Hydraulic Rationale |
| :---: | :---: | :---: | :--- |
| **≤ 2-1/2"** (IPC) / **≤ 3"** (UPC) | **1/4 in/ft** | **2.0%** | Smaller pipes have higher wetted-perimeter friction and require steeper fall to sustain `≥ 2 fps` |
| **3" – 6"** (IPC) / **≥ 4"** (UPC) | **1/8 in/ft** | **1.0%** | Larger hydraulic radius maintains `2 fps` scouring velocity at gentler grade |
| **≥ 8"** | **1/16 in/ft** | **0.5%** | Large building sewers and mains |

> [!danger] The "More Slope Is Better" Myth
> Pitching a horizontal drain excessively steep (e.g., `1/2" – 1" per foot` on a long run) causes **hydraulic separation**: thin liquid races ahead down the invert while heavy solids settle and dry out behind it, guaranteeing chronic blockages. Use **1/4 in/ft** (or **1/8 in/ft** on large lines) unless making a true **45° or vertical drop**.

## Drainage Fixture Units (DFU)
- A **DFU** represents intermittent discharge volume and flow rate (historically `1 DFU ≈ 7.5 GPM` or `1 ft³/min`, though modern low-flow fixtures use code-calibrated tables).
- Horizontal branches carry **fewer DFUs** than vertical stacks of the same diameter because vertical falling water accelerates into an annular ring clinging to the pipe wall with an air core down the center.
- **Never reduce pipe size in the direction of flow** (e.g., never drop a `4"` toilet closet bend into a `3"` line via an eccentric reducer—Wait: a `4" × 3"` **closet bend** right at a toilet outlet is explicitly permitted because the toilet trapway is ~`2"`, *not* a downstream reduction of a full-size drain!).

## Directional Fitting Rules (IPC Table 706.3)

Getting DWV fitting orientation right separates code-compliant pros from failed inspections:

```mermaid
flowchart TD
    A["DWV Direction Change"] --> B{"Vertical-to-Horizontal OR Horizontal-to-Horizontal?"}
    B -->|"Yes (Drainage Flow)"| C["MUST use Long-Sweep 90, 45+45, Wye, or Combo (Wye + 1/8 Bend)<br/>NEVER a Sanitary Tee or Short-Turn 90!"]
    B -->|"Horizontal-to-Vertical (Drainage)"| D["Sanitary Tee, Wye, or Combo Permitted"]
    B -->|"Dry Vent Only (6 in+ above Flood Level Rim)"| E["Sanitary Tee (inverted for vents) & Vent 90s Permitted"]
```

- **Sanitary Tee:** Permitted **only** for horizontal-to-vertical drainage connections (like a sink trap arm entering a vertical stack) or inverted in dry vents. **Illegal** on its back (vertical-to-horizontal) or flat (horizontal-to-horizontal) in drainage flow!
- **Double Sanitary Tee (Sanitary Cross):** Prohibited for back-to-back water closets or pumped/blowout fixtures where waste can skip across into the opposite trap arm; use a **double fixture fitting** or **double wye**.
- **Cleanouts:** Required at the base of stacks, changes of direction `> 45°` (total `> 135°` cumulative in some sections), at the building drain/sewer junction, and at least every **100 ft** on horizontal runs (`75 ft` under certain local/UPC amendments).

---

## Active Recall Self-Check

> [!question]- Q1: What is the minimum scouring velocity required in a sanitary horizontal drain, and why does over-sloping a horizontal line cause clogs?
> Minimum scouring velocity is **2 fps**. Over-sloping causes liquids to outrun and separate from solids, leaving solids stranded on the pipe invert to build up and clog.

> [!question]- Q2: Can you install a sanitary tee flat on its back to tie a vertical toilet stack into a horizontal building drain?
> **No.** Vertical-to-horizontal drainage transitions require a **wye + 1/8 bend (combo)** or a **long-sweep 90°** so falling waste turns smoothly without slamming into the opposite wall and creating hydraulic bounce/solids buildup.

> [!question]- Q3: Under IPC Table 704.1, what is the minimum slope for a 2" shower drain vs. a 4" horizontal building drain?
> **2" drain:** `1/4 in/ft` (`2%`). **4" drain:** `1/8 in/ft` (`1%`) minimum (`1/4 in/ft` is also acceptable if elevation permits).

---

## Related
- [[DWV Systems - Drain, Waste & Vent MOC]]
- [[Traps, Trap Seals & Venting Principles (IPC & UPC)]]
- [[IPC & UPC Sizing, Slope, Hanger & Test Pressure Quick Reference]]
- [[Lab 02 - DWV Rough-In Slope, Trap Arm & Wet Vent Verification]]
