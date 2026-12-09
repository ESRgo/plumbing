# Plumbing — Obsidian Learning Vault

An Obsidian knowledge graph and active-recall study vault dedicated to mastering **Plumbing Systems, Hydraulics, Piping Materials & Code Compliance (IPC / UPC / IFGC)**: potable water supply sizing (WSFU, static/residual pressure, velocity limits), copper/PEX/CPVC piping, DWV hydraulics (slope, DFU, scouring velocity), traps & venting principles, pipe joining methods (soldering, ProPress, PEX expansion/crimp, solvent welding), backflow prevention & cross-connection control, water heaters & thermal expansion safety, valves/PRVs/water hammer arresters, fuel gas piping basics, and rough-in inspection/pressure testing.

## Folder Architecture

| Folder | Role |
| :--- | :--- |
| `00_HOME/` | Vault dashboard (`Home.md`) and learning methodology (`Learning Workflow.md`) |
| `01_INBOX/` | Fast capture zone for fleeting notes, code questions, AHJ interpretations, and field observations |
| `02_MOCS/` | Maps of Content organizing potable water supply, DWV systems, piping/joining/valves, water heating/backflow/code, and the 4-week curriculum |
| `03_CONCEPTS/` | Atomic concept notes covering plumbing physics, IPC/UPC code limits, common field traps, Mermaid workflows, and active-recall self-checks |
| `04_REFERENCE_&_SPECS/` | Quick-reference cheat sheets for pipe & joining selection, WSFU/DFU sizing, DWV slopes, trap-arm limits, hanger spacing, and test pressures |
| `05_FIELD_LABS/` | Step-by-step hands-on sizing drills, rough-in slope/vent checks, joint quality inspections, and hydrostatic/air pressure tests |
| `06_DAILY/` | Daily study & field practice logs (`YYYY-MM-DD.md`) |
| `07_TEMPLATES/` | Reusable templates (including `Code Section Note` and `Fixture & Sizing Worksheet`) wired into Core Templates & Daily Notes |
| `99_ASSETS/` | Manufacturer cut sheets, isometric sketches, pump/PRV curves, code excerpts, and rough-in field photos |

## Opening in Obsidian

1. Open **Obsidian** → **Open folder as vault** → select this `plumbing/` directory.
   - *Android note:* If opening from the Android Obsidian app, sync or place a copy in shared storage (e.g., `/sdcard/Documents/plumbing`) since Android apps cannot browse inside Termux's private `/data/data/com.termux` sandbox directly.
2. Start at `00_HOME/Home.md` (pre-bookmarked).
3. Open **Graph View** (`Ctrl/Cmd + G`) to see color-coded clusters across Home, MOCs, Concepts, References, and Field Labs.
4. Use **Core Templates** (`07_TEMPLATES/`) and **Daily Notes** (`06_DAILY/`) to log code lookups, fixture sizing worksheets, and field tests.

## Optional Community Plugins (Not Required)

Everything in this vault works out of the box with **zero third-party plugins**. If you later want extra power:
- **Spaced Repetition** — Turn Q&A blocks into scheduled recall reviews.
- **Dataview** — Auto-list notes by `status: seedling | budding | evergreen` or query code notes by IPC/UPC chapter.
- **Excalidraw** — Draw isometric DWV risers, wet-vent diagrams, and water heater piping schematics directly inside notes.

## Technical Disclaimer

> Always verify the currently adopted editions of the **International Plumbing Code (IPC)**, **Uniform Plumbing Code (UPC)**, **International Fuel Gas Code (IFGC)** / **NFPA 54**, local **AHJ** amendments, and manufacturer installation manuals before rough-in, pressure testing, or commissioning.

## Three.js vault graph

Explore six vault notes in an interactive graph. Select notes in the scene or from the keyboard-accessible list to see their connections and open the source notes on GitHub.

```sh
cd demos/threejs-vault-graph
npm ci
npm run dev
```

Run `npm run build` in the same directory to generate a static build in `dist/`.
