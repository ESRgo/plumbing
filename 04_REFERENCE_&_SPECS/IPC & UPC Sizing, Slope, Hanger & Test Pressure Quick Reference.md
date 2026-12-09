---
type: reference
status: evergreen
created: 2026-12-08
updated: 2026-12-08
tags:
  - type/reference
  - topic/code
  - standard/ipc
  - standard/upc
---

# IPC & UPC Sizing, Slope, Hanger & Test Pressure Quick Reference

High-frequency field numbers for **International Plumbing Code (IPC)**, **Uniform Plumbing Code (UPC)**, and **IFGC / NFPA 54**. Always verify your jurisdiction's adopted code edition and local amendments.

## 1. Common Residential Fixture Units (Quick Lookup)

| Fixture | WSFU (IPC Total) | DFU (IPC) | Min Trap Size | Min Supply Branch |
| :--- | :---: | :---: | :---: | :---: |
| **Water Closet (1.6 gpf Flush Tank)** | 2.2 | 3 (private) | Integral (`3"` drain min) | 1/2" |
| **Lavatory (Bathroom Sink)** | 1.0 | 1 | 1-1/4" | 1/2" |
| **Bathtub / Tub-Shower Combo** | 4.0 | 2 | 1-1/2" | 1/2" |
| **Standalone Shower (single head)** | 2.0 | 2 | **2"** | 1/2" |
| **Kitchen Sink (with dishwasher)** | 1.5 | 2 | 1-1/2" | 1/2" |
| **Clothes Washer (2" Standpipe)** | 4.0 | 2 | **2"** (`18"–42"` standpipe into `3"` branch drain under IPC!) | 1/2" |
| **Hose Bibb / Sillcock** | 2.5 | — | — | 1/2" |

---

## 2. DWV Minimum Slope & Trap-Arm Maximum Length

| Pipe Diameter | Min Horizontal Slope (IPC) | Max Trap Arm to Vent — IPC (`1/4 in/ft`) | Max Trap Arm to Vent — UPC (`1/4 in/ft`) |
| :---: | :---: | :---: | :---: |
| **1-1/4"** | 1/4 in/ft (2%) | 5 ft | 2 ft 6 in |
| **1-1/2"** | 1/4 in/ft (2%) | 6 ft | 3 ft 6 in |
| **2"** | 1/4 in/ft (2%) | 8 ft | 5 ft |
| **3"** | 1/8 in/ft (1%) | 12 ft | 6 ft |
| **4"** | 1/8 in/ft (1%) | 16 ft | 10 ft |

- **Vent horizontal offset height:** Minimum **6" above the flood level rim (FLR)** of the highest fixture served.
- **Vent roof termination:** Min **6" above roof** (higher in snow-load regions to prevent frost closure—often `12"`+ and increased 1 pipe size before roof penetration).

---

## 3. Horizontal & Vertical Pipe Support / Hanger Spacing (IPC Table 308.5)

| Pipe Material | Max Horizontal Spacing | Max Vertical Spacing | Notes |
| :--- | :---: | :---: | :--- |
| **Copper `≤ 1-1/4"`** | **6 ft** | 10 ft | Use copper-plated or plastic-insulated hangers |
| **Copper `≥ 1-1/2"`** | **10 ft** | 10 ft | Prevent direct contact with bare steel |
| **PEX Tubing** | **32 inches** (2 ft 8 in) | Base & every floor (mid-story guide) | Rigid metal/plastic suspension channels extend spacing per mfr |
| **CPVC `≤ 1"`** | **3 ft** | Base & every floor (mid-story guide) | Allow thermal expansion loops/offsets |
| **CPVC `≥ 1-1/4"`** | **4 ft** | Base & every floor | Never clamp rigidly against thermal movement |
| **PVC / ABS DWV** | **4 ft** | Base & every floor (max 10 ft) | Support at base of vertical stacks |
| **Cast Iron No-Hub** | **5 ft** (or every joint up to 10 ft lengths) | Base & every story (max 15 ft) | Sway brace at changes of direction `≥ 4"` |
| **Steel Gas Pipe `≤ 1/2"`** | **6 ft** | Every floor | `3/4"–1"` = `8 ft`; `≥ 1-1/4"` = `10 ft` (IFGC Table 415.1) |

---

## 4. Rough-In Pressure Testing Requirements (IPC 312 / IFGC 406)

| System | Test Medium | Minimum Test Pressure | Minimum Duration | Critical Safety Rule |
| :--- | :--- | :---: | :---: | :--- |
| **Potable Water Supply** | Potable water (or air if approved for metal/PEX per mfr) | **≥ Working pressure** (or **50 psi air** where permitted) | **15 minutes** | Never air-test CPVC or PVC unless explicitly authorized by mfr (typically **water ONLY**) |
| **DWV Sanitary Drainage** | **Water head (preferred)** | **10 ft vertical water head** (`~4.33 psi`) at highest section | **15 minutes** | **NEVER air-test PVC/ABS plastic DWV** (stored energy causes explosive shrapnel!) |
| **DWV Sanitary (Cast Iron / Metallic Air Option)** | Air (metallic systems only) | **5 psi** (`10" Hg`) | **15 minutes** | Use low-range `0–15 psi` gauge (`0.1 psi` increments) |
| **Fuel Gas (Low-Pressure `< 1/2 psi`)** | Air, N₂, or CO₂ (**NEVER oxygen!**) | **≥ 1.5× working pressure, min 3 psig** (many AHJs require **10–15 psig**) | **10–15 min** (varies by pipe volume/AHJ) | Disconnect appliance gas valves (`> 1/2 psi` ruptures diaphragms!) |

---

## 5. Key Pressure & Temperature Constants

- **Elevation head:** `1 ft of water = 0.433 psi` | `1 psi = 2.31 ft of water`
- **PRV mandatory threshold:** Static supply pressure **`> 80 psi`**
- **Water heater T&P rating:** **`150 psi` / `210°F`**
- **Natural gas delivery pressure:** **`7" w.c.`** (`0.25 psi`) | **Propane:** **`11" w.c.`** (`0.40 psi`) | `1 psi = 27.7" w.c.`

---

## Related
- [[Home]]
- [[Potable Water Supply & Distribution MOC]]
- [[DWV Systems - Drain, Waste & Vent MOC]]
- [[Water Heating, Backflow & Code Compliance MOC]]
- [[Pipe Material & Joining Selection Cheat Sheet]]
- [[Lab 04 - Rough-In Hydrostatic & Air Pressure Testing (Water, DWV & Gas)]]
