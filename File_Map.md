# Project Knowledge Base — File Map

This document maps every file in the project knowledge base to its source project, so Claude and the developer can quickly identify what belongs where.

---

## 🔴 Project 1: Honeycomb App (Current — TO BE REBUILT)

**Status:** Existing prototype. Will be completely rebuilt using the Hexagon Grid Module. WhatsApp integration will be removed and re-added later.

**Local path:** `C:\Dev\Javascript\Sticky-Notes-App\` (or `Honeycomb\`)

| KB Filename | Role | Notes |
|-------------|------|-------|
| `main.js` | Electron main process | Contains WhatsApp integration (to be removed). Hot reload setup. Window creation. |
| `renderer.js` | UI logic | Grid system (6×4, 24 slots), drag-drop, note CRUD, WhatsApp send. Hard-coded grid — will be replaced by the Grid Module. |
| `index.html` *(Honeycomb)* | HTML structure | Title: "Honeycomb". Frameless window with custom controls. References `styles.css` and `renderer.js`. |
| `styles.css` *(Honeycomb)* | App styling | Hex notes with clip-path, honey-themed palette, drag animations, grid slots. Uses `--hex-size: 100px`. |
| `package.json` | Dependencies | Name: `sticky-notes-app`. Electron 28, whatsapp-web.js, puppeteer-core, qrcode, Font Awesome. |
| `package-lock.json` | Dependency lock | Large file. Lock for all npm dependencies. |
| `README.md` *(Honeycomb)* | Documentation | Title: "🐝 Honeycomb". Full docs with architecture, changelog, troubleshooting. Describes v2.0.0 with WhatsApp integration. |

**How to identify these files:** They reference WhatsApp, `renderer.js`, Electron IPC, `honeycombNotes` localStorage key, Font Awesome, and Google Fonts (Righteous, Karla).

---

## 🟡 Project 2: Hexagon Grid Module (Standalone — THE NEW FOUNDATION)

**Status:** Working standalone module. This will be the grid engine for the Honeycomb rebuild.

**Description:** A self-contained JavaScript module (`HexagonGrid`) that generates a responsive honeycomb grid background. Uses CSS variables for sizing, auto-initializes, and regenerates on window resize. Includes a demo page with a size slider.

| KB Filename | Role | Notes |
|-------------|------|-------|
| `hexagon-grid.js` | Grid module | The `HexagonGrid` object. Auto-init, generate, regenerate, clear. Reads CSS vars for sizing. Creates `hexagon-shadow > hexagon-wrap > hexagon-slot` hierarchy. |
| `styles.css` *(Grid Module)* | Grid CSS | CSS variables: `--hex-size-unitless`, `--gap-ratio`. Colors from reference image (`--honey-border: #5c3d2e`, `--honey-base: #f5a742`). Drop shadows, radial gradients for depth. |
| `app.js` | Demo controls | Slider and preset buttons to change hex size dynamically. Calls `HexagonGrid.regenerate()`. |
| `index.html` *(Grid Module)* | Demo page | Title: "Hexagon Grid - Module Example". Contains `#hex-background` div, slider, reference image. |
| `README.md` *(Grid Module — Responsive)* | Grid math docs | Title: "Responsive Hexagonal Grid". Explains column calculation, honeycomb offset, debounce, 0.75 vertical spacing rule, hex math reference. |

**How to identify these files:** They reference `HexagonGrid` object, `#hex-background` container, CSS variables like `--hex-size-unitless`, and the `hexagon-shadow > hexagon-wrap > hexagon-slot` DOM hierarchy.

---

## 🟢 Project 3: Single Hexagon Demo (Minimal Test)

**Status:** Simple test/experiment. A single hexagon rendered with CSS clip-path.

**Description:** Bare-minimum HTML/CSS to render one hexagon. Used for testing the basic hexagon shape and styling before building the grid module.

| KB Filename | Role | Notes |
|-------------|------|-------|
| `index.html` *(One Hexagon)* | HTML | Title: "One Hexagon". Just a `hexagon-wrap > hexagon-slot` div. References `style.css` and `script.js`. |
| `style.css` | CSS | Fixed 200×231px hexagon. Gray colors (`#747272ad`, `#ccc9c9e7`). Backdrop blur effect. |
| `script.js` | JS | Likely empty or minimal test script. |

**How to identify these files:** Title says "One Hexagon", uses `style.css` (not `styles.css`), fixed pixel dimensions (not CSS variables), gray color scheme.

---

## 📄 Reference & Planning Documents

| KB Filename | Type | Description |
|-------------|------|-------------|
| `Honeycomb_Project_Brief.md` | Planning doc | Master project brief. Vision, tech decisions, JSON schema, feature roadmap (27 items across 6 phases), code quality directive, Claude instructions. |
| `coloredhoneycombdesign.jpg` | Reference image | Honeycomb design reference showing the target visual style — warm orange/gold hexagons with dark brown borders. |

---

## ⚠️ Disambiguation Guide

Several files share the same name across projects. Use these clues:

| Filename | Project 1 (Honeycomb App) | Project 2 (Grid Module) | Project 3 (Single Hex) |
|----------|--------------------------|------------------------|----------------------|
| `index.html` | Title: "Honeycomb" | Title: "Hexagon Grid - Module Example" | Title: "One Hexagon" |
| `styles.css` / `style.css` | Uses `--hex-size: 100px`, `.note`, `.hex-slot` | Uses `--hex-size-unitless: 200`, `.hexagon-shadow` | Uses fixed `200px`, `.hexagon-wrap` only |
| `README.md` | Title: "🐝 Honeycomb", mentions WhatsApp | Title: "Responsive Hexagonal Grid", mentions debounce | N/A |
| `script.js` | N/A (uses `renderer.js`) | N/A (uses `app.js`) | Minimal test script |

---

## 🔄 Rebuild Plan

The Honeycomb app will be **rebuilt from scratch** using:
- The **Hexagon Grid Module** (`hexagon-grid.js` + its `styles.css`) as the grid foundation
- A **new Electron scaffold** (clean `main.js` without WhatsApp)
- **New note components** built on top of the grid slots
- **JSON file storage** (replacing localStorage)
- The architecture and roadmap defined in `Honeycomb_Project_Brief.md`

The old Honeycomb app files (Project 1) are kept as reference but will not be reused directly.
