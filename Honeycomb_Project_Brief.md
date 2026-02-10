# Honeycomb App — Project Brief

## Overview

Honeycomb is a modern reimagining of the classic Windows Sticky Notes app built with Electron. Instead of traditional rectangular floating notes, Honeycomb organizes notes on a **hexagonal grid surface** — a honeycomb board with visible hex slots where notes are placed. Each note snaps into a slot, giving the sensation of physically fitting a note into a cell. The name "Honeycomb" comes from this beehive visual pattern. The overall shape of the grid will be that of an hexagon with the top and bottom segments being the size of 3 hexagons. The side segments will be the size of 4 hexagons. Here's the hex the format reference:

![alt text](colored-honeycomb-design-1.jpg)

---

## Vision & Design Philosophy

The app takes the beloved simplicity of Windows Sticky Notes and elevates it with an immersive hexagonal grid system. The grid is not just a layout — it's a **surface with slots**. Empty slots are visually distinct, inviting the user to fill them. When a note occupies a slot, it should feel like it belongs there — with depth, shadow, and subtle visual effects reinforcing the sense of a physical board. Think of it like a pegboard or tile mosaic where each piece clicks into place.

**Key UX principles:**
- The grid is always visible as a surface — empty slots are part of the experience
- Notes snap into slots with satisfying visual feedback
- Depth and shadow effects make the hexagonal cells feel tactile
- Clean, minimal interface that doesn't overwhelm

---

## Technical Decisions

| Decision | Choice | Rationale |
|----------|--------|-----------|
| Platform | **Electron** (JavaScript/HTML/CSS) | Cross-platform potential, easier complex visual layouts, leverages JS learning |
| CSS Framework | TBD — open to suggestions | May use one if it helps with layout/theming without adding bloat |
| Hexagon Rendering | **CSS polygon for backgrounds** with potential SVG for enhanced depth/shadow effects | CSS clip-path is simpler and already working; SVG offers better styling but Thariq is still learning it. Can migrate later. |
| Storage | **Simple JSON files** for now | Lightweight, easy to inspect/debug. Future: API integration for cross-device sync |
| Handwriting/Pen | **Deferred** to a later version | Focus on core functionality first |

### CSS Framework Recommendation

For Honeycomb specifically, consider:
- **No framework initially** — build with vanilla CSS/Flexbox/Grid to keep full control over the hexagonal layout. Frameworks can fight against non-standard layouts.
- **Tailwind CSS** (later, if needed) — utility-first approach that won't impose structural opinions on your hex grid. Good for rapid styling once the layout engine is stable.
- **Avoid** Bootstrap, Material UI, or similar component-heavy frameworks — they assume rectangular card-based layouts and will fight the hexagonal design.

### JSON Storage Approach

Store notes as a single JSON file initially:

```json
{
  "version": "1.0",
  "settings": {
    "theme": "light",
    "gridDensity": "default"
  },
  "notes": [
    {
      "id": "uuid-here",
      "content": "Note text",
      "color": "#fff2ab",
      "gridPosition": { "q": 0, "r": 1 },
      "parentId": null,
      "createdAt": "2026-02-08T12:00:00Z",
      "updatedAt": "2026-02-08T12:00:00Z"
    }
  ]
}
```

**Why this structure works for the future:**
- The `gridPosition` uses axial hex coordinates (q, r) — standard for hex grids and easy to convert to pixel positions
- `parentId` is already included for the future parent-child hierarchy feature
- `version` field allows schema migrations as features are added
- When ready for cross-device sync, this JSON structure maps cleanly to a REST API (each note becomes a resource at `/api/notes/:id`)
- Migration path: JSON file → SQLite (for offline + better querying) → REST API with cloud backend

---

## Future Feature: Parent-Child Note Hierarchy

Notes will eventually support a parenting system where notes can be children of other notes. This means:
- A parent note can contain/group child notes
- Visual grouping on the grid (children displayed adjacent to or clustered around the parent)
- Hierarchical view in the Notes List (tree structure, collapsible groups)
- The `parentId` field in the data model already supports this

**Visual concepts to explore later:**
- Child hexagons displayed as a ring around the parent hexagon
- Color-coded groupings (children inherit or shade the parent's color)
- Expand/collapse a parent to show/hide its children on the grid

---

## Feature Roadmap

### Phase 1: Foundation (MVP)
*Goal: A working app with a visible hex grid and the ability to create and display notes in slots.*

1. **Electron app scaffold** — Project setup, window creation, hot reload, basic file structure
2. **Hexagonal grid surface** — Render a honeycomb grid with visible empty slots (CSS clip-path hexagons). The grid should fill the window and feel like a board/surface.
3. **Create a note** — Click an empty slot (or a "+" button) to create a new note in that position. Note appears as a filled hexagon with editable text.
4. **Edit note content** — Click a note to edit its text inline. Auto-save on blur/deactivation.
5. **Delete a note** — Remove a note from a slot (right-click menu or delete button on hover). Slot returns to empty state.
6. **JSON persistence** — Save/load notes to a local JSON file. Notes survive app restart.
7. **Note colors** — Standard & Dark Mode

### Phase 2: Grid Interaction & Polish
*Goal: Make the grid feel tactile and the app pleasant to use daily.*

8. **Drag and snap** — Drag a note from one slot to another. Note snaps into the nearest slot on release with a smooth animation.
9. **Visual depth effects** — Add shadows, subtle 3D feel, and hover effects to hexagon slots and notes. Empty slots should look recessed; filled notes should look raised.
10. **Responsive grid** — Grid adapts to window size. Hexagons scale or the visible grid area scrolls/pans.
11. **Grid zoom (in/out)** — Zoom in/out to adjust hexagon size and see more or fewer notes at once. Core approach: CSS `transform: scale()` on the grid container, triggered by Ctrl+scroll or a slider. Considerations: keep zoom centered on cursor, set min/max thresholds for readability, hover preview for zoomed-out notes.
12. **Always on top** — Allow the app window (or individual popped-out notes in the future) to stay pinned above other windows, similar to Windows Calculator and the new Windows Sticky Notes pin feature. Electron supports this via `BrowserWindow.setAlwaysOnTop()`.
13. **Dark mode** — Full app-wide dark theme toggle. Grid surface, notes, and UI all adapt.

### Phase 3: Note Management
*Goal: Handle many notes effectively.*

14. **Notes List view** — A sidebar or separate view listing all notes with search functionality.
15. **URL detection** — Auto-detect URLs in note text and make them clickable (open in default browser).
16. **Image support** — Attach or paste images into a note.
17. **Keyboard shortcuts** — Quick note creation, navigation between slots, delete, etc.

### Phase 4: Hierarchy & Organization
*Goal: Add structure and relationships between notes.*

18. **Parent-child relationships** — Assign a note as a child of another. Visual grouping on the grid.
19. **Hierarchical Notes List** — Tree view in the Notes List showing parent-child structure, collapsible.
20. **Group visual effects** — Color-coded clusters, expand/collapse groups on the grid.

### Phase 5: Sync & Portability
*Goal: Take your notes anywhere.*

21. **Export/Import** — Export notes as JSON (or other format). Import from file.
22. **API integration / cloud sync** — Sync notes to a backend service for cross-device access.
23. **Conflict resolution** — Handle edits from multiple devices gracefully.

### Phase 6: Advanced Features
*Goal: Power-user and polish features.*

24. **Pen/handwriting input** — Stylus support for handwritten notes.
25. **Rich text formatting** — Bold, italic, lists inside notes.
26. **Reminders/notifications** — Set time-based reminders on notes.
27. **Tags/labels** — Categorize notes beyond parent-child hierarchy.

---

## Developer Context

- **Developer:** Thariq — beginner-to-intermediate programmer
- **Learning approach:** Prefers understanding the underlying logic before implementing; asks "why" not just "how"
- **Primary languages:** JavaScript (learning), C# (learning via WPF projects)
- **Tools:** Visual Studio, VS Code, Node.js/npm, Git
- **Design preference:** Clean, modern UIs with attention to visual polish
- **Existing work:** WPF Sticky Notes prototype (namespace `Sticky_Notes`), Electron Sticky Notes app at `C:\Dev\Javascript\Sticky-Notes-App`, hexagonal grid CSS experiments

---

## Code Quality Directive

This directive applies to Honeycomb and all software projects:

- **Efficiency first, but never at the cost of quality.** Write code that is clean, untangled, and as simple as it can be while still doing the job well. Simplicity should never result in mediocrity.
- **Performance is a constant priority.** Proactively look for unnecessary loops, redundant re-renders, memory leaks, blocking operations, or anything that could cause lag, heavy resource usage, or crashes. Optimize as you go — don't defer performance as an afterthought.
- **Readability and maintainability matter.** Code should be easy to follow, well-structured, and modular. Avoid clever shortcuts that obscure intent.
- **When efficiency, performance, and quality conflict, ask.** Don't silently make trade-offs — surface the tension and let the developer decide which compromise to make.
- **Revise and review.** After writing code, do a pass looking specifically for performance issues, unnecessary complexity, and opportunities to simplify without losing functionality.

---

## Project Instructions for Claude

When working on Honeycomb:
- Explain the "why" behind technical decisions, not just the "how"
- When writing code, include comments explaining what each section does
- Suggest best practices but keep solutions at an appropriate complexity level
- Prioritize working code over perfect architecture — refactor incrementally
- When introducing new concepts (SVG, hex math, Electron IPC, etc.), provide a brief explanation before diving into implementation
- Always consider the future parent-child hierarchy when making data structure decisions
- The grid is a surface with slots — keep this mental model consistent across all UI work
