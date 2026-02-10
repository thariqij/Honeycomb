# 🐝 Honeycomb v1.0

A modern sticky notes app with a distinctive hexagonal grid layout built with Electron.

![Version](https://img.shields.io/badge/version-1.0.0-honey?style=flat-square)
![Electron](https://img.shields.io/badge/electron-28.0.0-blue?style=flat-square)
![License](https://img.shields.io/badge/license-MIT-green?style=flat-square)

---

## ✨ Features

### Core Functionality
- **Hexagonal Grid Layout** - Notes arranged in a honeycomb pattern (6×4 = 24 slots)
- **Auto-Placement** - New notes fill the grid left→right, top→bottom
- **Drag & Drop** - Drag notes between slots with snap-to-grid
- **Visual Grid Background** - See all available slots with honey-colored hexagons
- **localStorage Persistence** - Notes survive app restart
- **Pin Button** - Keep app always-on-top like Windows Calculator
- **Dark Mode** - Toggle between light and dark themes

### Design Features
- **Hexagonal Notes** - CSS clip-path hexagons with honey-yellow gradient
- **Modular Architecture** - Separate grid background module for reusability
- **Smooth Animations** - Hover effects, drag feedback, pulse animations
- **Custom Typography** - Righteous (display) + Karla (body)
- **Frameless Window** - Custom window controls integrated in header

---

## 🚀 Installation

### Prerequisites
- **Node.js** v20+ ([Download](https://nodejs.org/))
- **Windows 10/11**, macOS, or Linux

### Setup Steps

1. **Navigate to project folder**:
   ```bash
   cd Honeycomb
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Run the app**:
   ```bash
   npm start
   ```

---

## 🎯 Usage

### Creating Notes
- Click the **+** button in the header
- New note appears in the next available hexagon slot
- Edit title (max 30 chars) and text directly

### Moving Notes
1. Click and hold anywhere on a hexagon (except text areas or delete button)
2. Drag to any empty slot (highlighted slot shows where it will snap)
3. Release to place note in new position

### Deleting Notes
- Click the **×** button in top-right of hexagon
- Slot becomes available again

### Pin Window (Always-On-Top)
- Click the **📌** button in header
- Window stays above all other applications
- Click again to unpin

### Dark Mode
- Click the **🌙** button in header (changes to ☀️ in dark mode)
- Toggles between light honey theme and dark theme
- Preference saved for next session

### Window Controls
- **+** - Add new note
- **📌** - Pin/unpin window (always-on-top)
- **🌙/☀️** - Toggle dark mode
- **−** - Minimize window
- **×** - Close application

---

## 🏗️ Architecture

### Project Structure
```
Honeycomb/
├── main.js              # Electron main process (window, IPC)
├── renderer.js          # Note logic (grid, CRUD, drag-drop)
├── index.html           # App structure
├── hexagon-grid.js      # Grid module (background hexagons)
├── hexagon-grid.css     # Grid styling
├── honeycomb.css        # App styling (header, notes)
├── package.json         # Dependencies
└── .gitignore          # Git ignore rules
```

### Technology Stack
- **Framework**: Electron 28.0.0
- **Storage**: Browser localStorage (Phase 1) → JSON files (Phase 2+)
- **Grid**: Custom hexagon-grid module
- **Fonts**: Google Fonts (Righteous, Karla)
- **Icons**: Font Awesome 6
- **No external CSS frameworks** - Vanilla CSS for full control

### Key Architecture Decisions

**Why localStorage instead of JSON files?**
- **Phase 1 (current)**: localStorage is simpler for MVP, no file I/O overhead
- **Phase 2+**: Will migrate to JSON files for portability and future cloud sync
- Data structure is designed to work with both storage methods

**Why modular grid?**
- `hexagon-grid.js` creates the visual background (reusable module)
- `renderer.js` manages interactive notes on top of the grid
- Separation of concerns makes the grid module portable to other projects

---

## 📐 Technical Details

### Hexagon Math

**Perfect Hexagon Ratio**: height = width × 1.1547 (which is 2 / √3)

For our 100px wide hexagons:
- Height: 100 × 1.1547 = 115.47px

**Honeycomb Offset Pattern:**
```javascript
x = startX + col * (hexWidth + gap) + (row % 2) * ((hexWidth + gap) / 2);
```
Every other row is offset by half a hexagon width to create the interlocking pattern.

**Vertical Spacing:**
```javascript
y = startY + row * (hexHeight * 0.75 + gap);
```
Hexagons overlap vertically by 25% (0.75 spacing factor) to interlock properly.

### Grid Configuration
- **Dimensions**: 6 columns × 4 rows = 24 total slots
- **Hexagon size**: 100px width
- **Gap**: 10px between hexagons
- **Window size**: 800×600px (fixed in Phase 1)

### localStorage Data Schema
```javascript
{
  "notes": [
    {
      "id": 1707495601234,
      "title": "Grocery List",
      "text": "Milk\nBread\nEggs",
      "slotIndex": 0,
      "x": 60,
      "y": 90
    }
  ]
}
```

**Key**: `honeycombNotes`  
**Theme preference key**: `honeycombTheme` (values: `'light'` or `'dark'`)

---

## 🎨 Customization

### Change Grid Size
In `renderer.js`:
```javascript
const GRID_COLS = 6;    // Change number of columns
const GRID_ROWS = 4;    // Change number of rows
```

### Change Hexagon Size
In both `renderer.js` and `hexagon-grid.css`:
```javascript
// renderer.js
const HEX_SIZE = 100;   // Change to desired size
```
```css
/* hexagon-grid.css */
--hex-size-unitless: 100;  /* Must match JavaScript value */
```

### Change Colors

**Light Mode** (in `hexagon-grid.css`):
```css
:root {
    --honey-border: #5c3d2e;    /* Hexagon border */
    --honey-base: #f5a742;      /* Hexagon fill */
    --honeycomb-bg: #faf7f2;    /* Background */
}
```

**Dark Mode** (in `hexagon-grid.css`):
```css
:root.dark-mode {
    --honeycomb-bg: #1a1a1a;    /* Dark background */
    --honey-border: #3d2a1f;    /* Darker border */
    --honey-base: #d4a829;      /* Muted gold */
}
```

**Note Color** (in `honeycomb.css`):
```css
/* Light mode note color */
.note-hex {
    background: linear-gradient(135deg, #FFF9C4 0%, #FFD54F 100%);
}

/* Dark mode note color */
.dark-mode .note-hex {
    background: linear-gradient(135deg, #D4A829 0%, #B8911F 100%);
}
```

---

## 🐛 Troubleshooting

### Notes don't align with grid
- Make sure `HEX_SIZE` in `renderer.js` matches `--hex-size-unitless` in `hexagon-grid.css`
- Both should be `100` for proper alignment

### Grid is full message but slots look empty
- localStorage and grid state may be out of sync
- Clear localStorage: Open DevTools (F12) → Console → Type `localStorage.clear()` → Refresh

### Can't drag notes
- Make sure you're clicking the hexagon itself, not the text areas or delete button

### Dark mode doesn't persist
- Check browser console for localStorage errors
- Preference saves to `honeycombTheme` localStorage key

---

## 📝 Roadmap

### Phase 1: ✅ Complete (v1.0)
- Electron app scaffold
- Hexagonal grid surface
- Create/edit/delete notes
- localStorage persistence
- Drag and snap
- Visual depth effects
- Pin button (always-on-top)
- Dark mode

### Phase 2: Grid Interaction (Planned)
- Responsive grid (adapt to window size)
- Grid zoom (in/out)

### Phase 3: Note Management (Planned)
- Notes list view with search
- URL detection (clickable links)
- Image support
- Keyboard shortcuts

### Phase 4: Hierarchy (Planned)
- Migrate to JSON file storage
- Parent-child note relationships
- Hierarchical notes list

### Phase 5: Sync & Portability (Planned)
- Export/import notes
- Cloud sync via API

### Phase 6: Advanced Features (Planned)
- Pen/handwriting input
- Rich text formatting
- Reminders/notifications
- Tags/labels

---

## 📄 License

MIT License - See LICENSE file for details

---

## 👨‍💻 Development

### Local Development
```bash
npm start          # Run app with hot reload (if electron-reload installed)
```

### Future: Building for Distribution
```bash
# To be added in future versions
npm run build      # Package for Windows/macOS/Linux
```

---

## 🙏 Acknowledgments

- **Electron** - Desktop app framework
- **Google Fonts** - Righteous & Karla typography
- **Font Awesome** - Icons
- Inspired by Windows Sticky Notes and honeycomb tessellation patterns

---

**Version**: 1.0.0  
**Last Updated**: February 9, 2026  
**App Name**: Honeycomb 🐝
