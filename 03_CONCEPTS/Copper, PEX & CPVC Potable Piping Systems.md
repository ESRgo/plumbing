---
type: concept
status: evergreen
created: 2026-12-08
updated: 2026-12-08
tags:
  - type/concept
  - topic/materials
  - topic/water-supply
  - standard/astm-b88
---

# Copper, PEX & CPVC Potable Piping Systems

Modern potable water distribution relies on three dominant piping families—**copper**, **cross-linked polyethylene (PEX)**, and **chlorinated PVC (CPVC)**. Each material trades off upfront cost, chemical resistance, hydraulic bore, freeze resilience, and joining speed.

## Copper Tube Schedules (ASTM B88)

All ASTM B88 copper tube shares the exact same **Outside Diameter (OD = Nominal + 1/8")** so standard fittings fit every type; only wall thickness changes:

| Copper Type | Color Stripe | Wall Thickness | Typical Plumbing Application |
| :--- | :---: | :---: | :--- |
| **Type K** | **Green** | Thickest | Underground water services, buried slabs, heavy commercial risers, medical gas |
| **Type L** | **Blue** | Medium | Industry standard for interior commercial & residential potable water distribution |
| **Type M** | **Red** | Thinnest | Residential above-ground branch distribution (prohibited underground and banned by some local AHJs) |
| **DWV** | **Yellow** | Non-pressure | Drainage/vent only—**never** for pressurized potable water |

> [!note] Water Chemistry & Copper
> Aggressive water (low pH `< 6.5`, high dissolved CO₂, or high sulfate/chloride) causes blue-green staining and pinhole leaks in copper. Always check local water quality before specifying thin-wall Type M.

## PEX Tubing (ASTM F876 / F877)

PEX is polyethylene whose polymer chains are cross-linked for temperature/pressure durability (`160 psi @ 73°F`, `100 psi @ 180°F`, `80 psi @ 200°F`):

| PEX Type | Cross-Linking Method | Key Trait | Primary Joining System |
| :--- | :--- | :--- | :--- |
| **PEX-a** | Engel (peroxide) | Highest cross-link density (~80–85%); most flexible; **kinks can be heat-repaired**; best freeze expansion | **ASTM F1960 Cold Expansion** (full-bore flow, zero ID restriction) or F1807/F2159 crimp |
| **PEX-b** | Silane (moisture cure) | Stiffer coil memory; highest burst/chlorine oxidation ratings on some grades; lowest cost | **ASTM F1807** (brass crimp) / **F2159** (poly alloy) / **F2098** (SS cinch clamp); select PEX-b is now F1960-listed |
| **PEX-c** | Electron-beam irradiation | Clean physical cross-linking; stiffer, prone to kink cracking if over-bent | Crimp / clamp / push-fit |

- **Critical PEX Limits:**
  - **UV Sensitivity:** Direct sunlight degrades PEX (typically 30–60 days max exposure; check manufacturer spec)—never leave exposed outdoors or under direct skylight/fluorescent glare.
  - **Water Heater Clearance:** Keep PEX at least **18 inches** away from gas water heater flue drafts/connectors (transition with copper/brass flex or rigid copper stub-out).
  - **Thermal Expansion:** PEX expands roughly **1.1 inches per 100 ft per 10°F** temperature rise—leave gentle snaking slack and never pull tight like guitar strings.

## CPVC Potable Pipe (ASTM D2846 — CTS)

- **Copper Tube Size (CTS) SDR 11** rigid thermoplastic rated `100 psi @ 180°F` and `400 psi @ 73°F`.
- **Pros:** Impervious to low-pH acidic water and chlorine; fast one-step yellow or two-step orange solvent-cement joining; low material cost.
- **Cons:** Becomes brittle with age and heat cycles (snap hazard during valve shutoff or repairs); requires strict chemical compatibility checks (no ester-based thread sealants, foam, or incompatible firestops).

```mermaid
flowchart LR
    A["Potable Pipe Selection"] --> B{"Acidic Water or High Chlorine?"}
    B -->|"Yes"| C["Prefer PEX-a/b (CL5 rated) or CPVC"]
    B -->|"No"| D{"Exposed Mechanical Room / High-Temp / UV?"}
    D -->|"Yes"| E["Type L Copper (or Type K Underground)"]
    D -->|"No"| F["PEX-a (F1960) for Fast Full-Bore Runs & Freeze Tolerance"]
```

---

## Active Recall Self-Check

> [!question]- Q1: Rank ASTM B88 copper tube types from thickest wall to thinnest wall, and state their stripe colors.
> **Type K (Green)** → **Type L (Blue)** → **Type M (Red)** (and DWV Yellow is non-pressure only).

> [!question]- Q2: Why does an ASTM F1960 cold-expansion PEX-a fitting have noticeably lower pressure drop than an ASTM F1807 crimp fitting of the same nominal size?
> Because F1960 expands the pipe wall outward to fit over a larger-bore fitting, maintaining nearly **full pipe ID**, whereas F1807 insert fittings slip inside the unexpanded pipe and constrict the flow area.

> [!question]- Q3: Name two jobsite environmental hazards that rapidly degrade PEX tubing.
> **Ultraviolet (UV) light exposure** and **excessive radiant heat / flue proximity** (plus high chlorine/hot-recirculation loops if the tubing lacks an adequate chlorine-resistance rating such as `5306`).

---

## Related
- [[Potable Water Supply & Distribution MOC]]
- [[Piping Materials, Joining & Valves MOC]]
- [[Pipe Joining Methods - Soldering, ProPress, PEX & Solvent Welding]]
- [[Pipe Material & Joining Selection Cheat Sheet]]
- [[Lab 03 - Copper Sweat, PEX Expansion-Crimp & PVC Solvent-Weld Joint Inspection]]
