---
type: concept
status: evergreen
created: 2026-12-08
updated: 2026-12-08
tags:
  - type/concept
  - topic/valves
  - topic/water-supply
---

# Valves, PRVs, Water Hammer & Dielectric Isolation

Controlling flow, taming high municipal pressure, arresting hydraulic shockwaves, and preventing dissimilar-metal corrosion keep a potable distribution system quiet, serviceable, and leak-free for decades.

## Valve Selection Matrix

| Valve Type | Motion | Flow Characteristic | Best Application | Field Caveat |
| :--- | :---: | :--- | :--- | :--- |
| **Full-Port Ball Valve** | 1/4-turn | Virtually zero friction loss; tight shutoff | Main building shutoff, branch isolation, water heater cold inlet | Not designed for fine throttling (partially open ball erodes seat) |
| **Gate Valve** | Multi-turn | Full bore when wide open | Legacy main shutoffs & large commercial risers | Never throttle; stem/wedge often seizes or breaks closed after years of scale |
| **Globe Valve** | Multi-turn | High friction loss (S-path), precise modulation | Throttling flow, balancing, boiler/hose-bibb stems | Directional arrow on body—flow enters **under the seat** |
| **Swing / Spring Check Valve** | Automatic | One-way flow prevention | Pump discharge, hot-water recirculation return | Spring checks prevent slam better than swing checks; creates a closed system if on main |
| **Angle / Straight Stop** | 1/4-turn (preferred) | Fixture isolation | Toilets, lavatories, kitchen sinks | Prefer 1/4-turn ball stops over multi-turn rubber-washer stops |

## Pressure Reducing Valves (PRVs)
- **Code Trigger:** Required whenever static supply pressure exceeds **80 psi** (IPC 604.8 / UPC 608.2). Typical residential target setting is **50–65 psi**.
- **Built-In Thermal Bypass Myth:** Many PRVs include a small bypass check that only opens when house pressure exceeds *street* pressure; if street pressure is `110 psi`, your pipes still spike to `110+ psi`! Always pair a PRV with a **properly pre-charged thermal expansion tank** (see [[Water Heaters, Thermal Expansion & T&P Relief Safety]]).
- **Failure Diagnosis:** Static pressure slowly creeps up to street pressure overnight (leaky PRV seat) OR pressure plunges drastically when a single faucet opens (clogged integral inlet strainer screen).

## Water Hammer & Arresters (ASSE 1010)
- **Physics (Joukowsky Equation):** When a fast-closing solenoid valve (washing machine, dishwasher, ice maker, flushometer) slams shut, moving water's kinetic energy converts instantly into a supersonic pressure shockwave ($\Delta P \approx 50\text{–}60\text{ psi}$ per `1 fps` stopped suddenly!), banging unsecured pipes and rupturing seals.
- **Engineered Solution:** Install **ASSE 1010 piston-type water hammer arresters** (sealed nitrogen/air cushion behind an O-ring piston) as close as possible to fast-closing valves.
- **Why Old Vertical Air Chambers Fail:** Capped vertical stub-outs of copper pipe dissolve their trapped air pocket into the water within weeks, becoming useless dead-leg stubs that harbor stagnant bacteria.

## Dielectric Isolation (Preventing Galvanic Corrosion)
- When **copper/brass** directly touches **galvanized or black carbon steel** in the presence of conductive water (electrolyte), a galvanic battery forms and rapidly corrodes the less-noble **steel** (anode) at the threaded joint.
- **Approved Transitions:**
  1. **6-inch minimum Brass Nipple** (brass sits intermediate on the galvanic series and is the preferred, leak-free pro method).
  2. **Dielectric Union** (isolating rubber gasket + plastic sleeve—inspect periodically because cheap gaskets dry out and weep).
  3. **Copper-to-Steel Support Hangers:** Never hang bare copper pipe directly from bare steel clevis hangers or wire—use **copper-plated** or **plastic/felt-insulated** hangers.

---

## Active Recall Self-Check

> [!question]- Q1: Why are full-port ball valves preferred over gate valves for main building water shutoffs?
> Full-port ball valves provide positive 1/4-turn visual shutoff status (handle inline = open, perpendicular = closed), resist scale seizure, and don't suffer detached wedge stems like aging gate valves.

> [!question]- Q2: Why do old-fashioned capped vertical pipe "air chambers" fail to stop water hammer over time, and what replaces them under modern code?
> The trapped air dissolves into the flowing water (waterlogging the chamber), turning it into a dead leg. Modern code requires **ASSE 1010 mechanical water hammer arresters** with a sealed piston separating the pressurized air cushion from water.

> [!question]- Q3: Why does a galvanized steel pipe corrode rapidly when threaded directly into a copper female adapter, and what is the most reliable transition method?
> Dissimilar metals in conductive water create a **galvanic cell** that sacrifices the less-noble steel. Transitioning through a **brass nipple (≥ 6" long)** or a listed **dielectric union** breaks or buffers the galvanic reaction.

---

## Related
- [[Piping Materials, Joining & Valves MOC]]
- [[Potable Water Supply & Distribution MOC]]
- [[Water Heaters, Thermal Expansion & T&P Relief Safety]]
- [[Potable Water Supply Sizing - WSFU, Velocity & Pressure Loss]]
- [[Lab 01 - Residential Water Supply Sizing & PRV Pressure Audit]]
