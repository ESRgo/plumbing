---
type: concept
status: evergreen
created: 2026-12-08
updated: 2026-12-08
tags:
  - type/concept
  - topic/fuel-gas
  - topic/safety
  - standard/ifgc
  - standard/nfpa-54
---

# Fuel Gas Piping Basics & Sediment Traps (IFGC & NFPA 54)

Plumbers routinely install and test **natural gas (NG)** and **liquefied petroleum gas (LP/propane)** interior fuel lines supplying water heaters, furnaces, boilers, and ranges. Unlike water, gas is compressible, operates at very low delivery pressures measured in **inches of water column (`" w.c.`)**, and has zero margin for leak tolerance.

## Pressure & Energy Fundamentals

| Fuel | Typical Interior Delivery Pressure | Heat Content | Specific Gravity (Air = 1.0) | Leak Behavior |
| :--- | :---: | :---: | :---: | :--- |
| **Natural Gas (Methane)** | **7" w.c.** (`~0.25 psi`; `2 psi` MP systems exist with line regulators) | ~**1,000 BTU/ft³** | **0.60** (lighter than air) | Rises & vents upward |
| **Propane (LP)** | **11" w.c.** (`~0.40 psi`) | ~**2,500 BTU/ft³** | **1.52** (heavier than air) | **Pools in basements, pits & crawlspaces** (extreme explosion hazard!) |

- **Conversion:** `1 psi = 27.7" w.c.` — meaning a standard `7" w.c.` residential natural gas line runs at only **`0.25 psi`**, so even `0.5" w.c.` of excessive friction drop starves appliance burners!
- **Sizing Method (Longest Length Method — IFGC 402):**
  1. Sum total appliance inputs in **BTU/hr** (`CFH = BTU/hr ÷ 1,000` for NG).
  2. Measure the **longest single run** from the meter/regulator to the farthest appliance—use **that single length column** for sizing every trunk and branch section in the table.
  3. Account for gas type, supply pressure, allowable pressure drop (`0.3"` or `0.5" w.c.`), and pipe material (Schedule 40 black steel vs CSST EHD rating).

## Approved Piping & Critical Safety Rules

- **Schedule 40 Black Steel (ASTM A53) with Malleable Iron 150# Threaded Fittings:**
  - Cut clean NPT threads, seal with **gas-rated yellow PTFE tape or pipe dope** (skip the first 1–2 leading threads so debris never enters gas valves).
  - **Prohibited:** Bushings inside concealed locations, street elbows where restricted, galvanized flaking (check local AHJ—IFGC allows galvanized, many utilities/AHJs still require black steel), and unions inside walls/concealed spaces.
- **CSST (Corrugated Stainless Steel Tubing):**
  - Flexible yellow or arc-resistant black-jacketed stainless tubing sized by **EHD (Equivalent Hydraulic Diameter)**.
  - **Mandatory Electrical Bonding (IFGC 310.2):** Standard yellow CSST must be directly bonded to the building electrical grounding electrode system using minimum **6 AWG copper wire** clamped to a rigid steel pipe fitting upstream of the CSST to prevent lightning-induced arc perforation!
- **Appliance Shutoff Valve & Union:**
  - Must install a listed **1/4-turn gas shutoff valve** in the **same room within 6 feet** of the appliance, **upstream of the union** or flexible appliance connector.
- **Sediment Trap ("Drip Leg" — IFGC 408.4):**
  - Required downstream of the appliance shutoff valve on automatic gas-burning appliances (water heaters, furnaces, boilers; typically exempt on ranges, dryers, outdoor grills, and fireplaces).
  - **Correct Geometry:** Gas must enter the **side or top of the tee and make a 90° turn** into the appliance while heavy pipe scale/moisture drops straight down into a **minimum 3-inch capped vertical nipple**. *(If gas flows straight through the run of the tee, debris blows straight past the drip leg into the gas valve!)*

```mermaid
flowchart TD
    A["Vertical Drop from Gas Branch"] --> B["1/4-Turn Shutoff Valve (<= 6 ft from appliance)"]
    B --> C["Tee Fitting (Gas enters top)"]
    C -->|"90 deg Side Outlet"| D["Union / Flex Connector -> Appliance Gas Valve"]
    C -->|"Straight Down"| E["Min 3 in Capped Vertical Nipple (Sediment Trap)"]
```

---

## Active Recall Self-Check

> [!question]- Q1: What is the approximate pressure in PSI of a standard 7" water column residential natural gas line, and why is propane more dangerous in basements than natural gas?
> `7" w.c. ÷ 27.7 ≈ 0.25 psi`. Propane has a specific gravity of **1.52 (heavier than air)**, so leaks sink and pool invisibly in low basements, floor drains, and crawlspaces instead of rising and dissipating.

> [!question]- Q2: How must a gas sediment trap ("drip leg") be oriented at the tee fitting so it actually captures pipe scale and moisture?
> Gas must **change direction 90°** through the tee's side outlet toward the appliance while the downward straight path leads into a **≥ 3-inch capped vertical nipple**—using momentum to drop debris straight into the trap.

> [!question]- Q3: Why does IFGC require standard yellow-jacketed CSST gas tubing to be bonded with minimum 6 AWG copper wire to the building grounding electrode system?
> Nearby lightning strikes can induce high-voltage arcs between unbonded CSST and adjacent metallic piping/wiring, **puncturing the thin stainless wall** and igniting a gas fire.

---

## Related
- [[Water Heating, Backflow & Code Compliance MOC]]
- [[Piping Materials, Joining & Valves MOC]]
- [[Water Heaters, Thermal Expansion & T&P Relief Safety]]
- [[Pipe Material & Joining Selection Cheat Sheet]]
- [[Lab 04 - Rough-In Hydrostatic & Air Pressure Testing (Water, DWV & Gas)]]
