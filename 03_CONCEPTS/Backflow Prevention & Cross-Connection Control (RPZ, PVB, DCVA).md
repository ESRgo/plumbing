---
type: concept
status: evergreen
created: 2026-12-08
updated: 2026-12-08
tags:
  - type/concept
  - topic/backflow
  - topic/safety
  - standard/asse
---

# Backflow Prevention & Cross-Connection Control (RPZ, PVB, DCVA)

A **cross-connection** is any physical link—actual or potential—between a potable drinking water system and a non-potable source (boiler chemicals, lawn fertilizer, sewage, carbonators). **Backflow** is the undesirable reversal of flow that pulls contaminants into drinking water—making backflow prevention one of the highest-stakes public-health duties in plumbing.

## Two Backflow Mechanisms

1. **Backsiphonage:** Negative or sub-atmospheric pressure in the supply main (e.g., a nearby water-main break or fire-hydrant draw) **sucks** contaminated water backward through a submerged hose or fill valve.
2. **Backpressure:** Downstream pressure exceeds supply pressure (e.g., an elevated boiler, booster pump, or thermal expansion), **pushing** contaminated water backward into the potable main.

## Degree of Hazard
- **High Hazard (Contaminant / Health Hazard):** Toxic chemicals, biological waste, boiler glycol, lawn irrigation with chemical injection, medical/lab sinks—capable of causing illness or death.
- **Low Hazard (Pollutant / Non-Health Hazard):** Aesthetically objectionable (taste, odor, color) like clean fire-sprinkler water without antifreeze or untreated soda-fountain water, not immediately lethal.

## Backflow Preventer Selection Matrix

| Device / Method | ASSE Std | Backsiphonage | Backpressure | Hazard Level | Critical Installation Rules |
| :--- | :---: | :---: | :---: | :---: | :--- |
| **Air Gap (AG)** | ASME A112.1.2 | Yes | Yes | **High** | Unobstructed vertical air space `≥ 2×` effective outlet diameter (min `1"`); gold standard—impossible to fail mechanically |
| **RPZ (Reduced Pressure Zone Assembly)** | ASSE 1013 | Yes | Yes | **High** | Highest mechanical protection; **must install aboveground with full drain** (relief valve dumps water on check failure—never in a pit!); annual testing required |
| **DCVA (Double Check Valve Assembly)** | ASSE 1015 | Yes | Yes | **Low Only** | Two independent spring-loaded checks; no relief port; annual testing required (common on clean wet fire risers) |
| **PVB (Pressure Vacuum Breaker)** | ASSE 1020 | Yes | **No** | **High** (backsiphonage only) | Must be installed **≥ 12" above highest downstream outlet**; allows continuous upstream pressure & downstream shutoffs (common on lawn irrigation) |
| **AVB (Atmospheric Vacuum Breaker)** | ASSE 1001 | Yes | **No** | **High** (backsiphonage only) | Must be **≥ 6" above highest outlet**; **NO downstream shutoff valves**; cannot stay under continuous pressure (`> 12 hrs/day`) |
| **Hose Bibb Vacuum Breaker (HBVB)** | ASSE 1011 | Yes | **No** | **High** (backsiphonage only) | Screws onto exterior hose bibbs / sillcocks to stop submerged garden-hose siphoning |

```mermaid
flowchart TD
    A["Assess Cross-Connection"] --> B{"Can an Air Gap be used?"}
    B -->|"Yes"| C["Install Air Gap (2x pipe ID, min 1 in)"]
    B -->|"No"| D{"Backpressure Possible?"}
    D -->|"Yes"| E{"High Hazard?"}
    E -->|"Yes"| F["RPZ (ASSE 1013) Aboveground + Drain"]
    E -->|"No (Low Hazard)"| G["DCVA (ASSE 1015)"]
    D -->|"No (Backsiphonage Only)"| H{"Continuous Pressure / Downstream Valves?"}
    H -->|"Yes"| I["PVB (ASSE 1020) >= 12 in above highest outlet"]
    H -->|"No"| J["AVB (ASSE 1001) >= 6 in above outlet, no downstream valve"]
```

> [!danger] Carbonated Beverage Dispenser Trap (Copper Poisoning)
> Carbonated water (`H₂CO₃` carbonic acid) dissolves copper pipe downstream of a backflow preventer, causing acute copper poisoning. Soda machines require a dedicated **stainless-steel Dual Check with Atmospheric Vent (ASSE 1022)**—and **zero copper piping** downstream of the device!

---

## Active Recall Self-Check

> [!question]- Q1: What is the difference between backsiphonage and backpressure, and which two mechanical devices can protect against backpressure?
> **Backsiphonage** is caused by negative pressure in the supply pulling contaminants backward; **backpressure** is caused by higher downstream pressure pushing contaminants backward. Only an **RPZ** (high/low hazard) and a **DCVA** (low hazard only)—plus a physical **Air Gap**—protect against backpressure.

> [!question]- Q2: Why can an RPZ (ASSE 1013) NEVER be installed inside a below-grade underground vault or pit?
> Because its center differential relief valve can discharge large volumes of water during a check failure—flooding a pit would submerge the relief port and create a direct cross-connection into the potable main.

> [!question]- Q3: Why is an Atmospheric Vacuum Breaker (AVB) forbidden to have a shutoff valve installed downstream of it?
> A downstream shutoff keeps the AVB under continuous static pressure, causing its float/check poppet to stick shut and fail to open when backsiphonage occurs.

---

## Related
- [[Water Heating, Backflow & Code Compliance MOC]]
- [[Potable Water Supply & Distribution MOC]]
- [[Valves, PRVs, Water Hammer & Dielectric Isolation]]
- [[Water Heaters, Thermal Expansion & T&P Relief Safety]]
- [[IPC & UPC Sizing, Slope, Hanger & Test Pressure Quick Reference]]
