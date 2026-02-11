# Focus Mode Feature Documentation

## Overview

**Feature #11a: Note Focus Mode** replaces the originally planned Grid Zoom feature. This provides a more practical solution to the readability challenge of small hexagonal notes (100×115px).

## Why Focus Mode Instead of Zoom?

### The Problem
With a small 2-3-4-3-2 hexagonal grid (14 notes total), the actual text area inside each note is tiny (~60×70px), making it difficult to:
- Read longer notes
- Edit multi-line content comfortably
- See full note content without scrolling

### Why Not Grid Zoom?
- **Limited benefit**: With only 14 slots, you rarely need an "overview" mode
- **Doesn't solve readability**: Zooming in makes ONE note readable but you lose context
- **Complex implementation**: Requires managing zoom center, min/max limits, and readability thresholds
- **Wrong tool**: Zoom is for navigating MANY notes, not reading individual ones

### Focus Mode Solution
**Direct solution** to the readability problem:
- Double-click any note → expands to 3× size in center of screen
- Press ESC or click outside → returns to grid
- Simple, focused, immediately useful

---

## User Experience

### Entering Focus Mode
1. **Double-click** anywhere on a note hexagon (except textareas or delete button)
2. Note smoothly expands to center of screen (300×346px)
3. Background dims and blurs slightly
4. Text becomes comfortably readable (18px title, 14px body)

### While in Focus Mode
- **Edit freely**: Title and text are editable
- **Larger text**: Title 18px, body text 14px (vs 12px/10px in grid)
- **Delete visible**: Delete button always shown (30px vs 20px)
- **Cannot drag**: Dragging disabled while focused

### Exiting Focus Mode
- **Click anywhere** outside the note (on dark overlay)
- **Press ESC** key
- Note smoothly returns to its grid position
- All changes auto-saved

---

## Technical Implementation

### JavaScript (renderer.js)

#### New Global Variables
```javascript
let focusedNote = null;   // Currently focused note element
let focusOverlay = null;  // Dark overlay background
```

#### Core Functions

**`enterFocusMode(noteElement)`**
- Creates dark overlay with blur effect
- Adds `.focused` class to note
- Disables dragging
- Sets up exit listeners (click overlay, ESC key)

**`exitFocusMode()`**
- Removes `.focused` class
- Removes overlay
- Re-enables dragging
- Cleans up event listeners

**`handleFocusEscape(e)`**
- Detects ESC key press
- Calls `exitFocusMode()`

**`initializeFocusMode(noteElement)`**
- Adds double-click listener to note
- Prevents triggering on textareas/buttons
- Calls `enterFocusMode()` when activated

#### Integration Points

**In `setupNoteEventListeners()`:**
```javascript
// Focus mode (double-click to expand)
initializeFocusMode(noteDiv);

// Store note ID as data attribute for focus mode
noteDiv.dataset.noteId = note.id;
```

### CSS (honeycomb.css)

#### Overlay Styling
```css
.focus-overlay {
    position: fixed;
    top: 0; left: 0;
    width: 100vw; height: 100vh;
    background: rgba(0, 0, 0, 0.7);
    backdrop-filter: blur(4px);
    z-index: 500;
    animation: fadeIn 0.2s ease;
}
```

#### Focused Note Styling
```css
.note.focused {
    position: fixed !important;
    left: 50% !important;
    top: 50% !important;
    
    width: 300px !important;
    height: 346.41px !important;
    
    transform: translate(-50%, -50%) scale(1);
    z-index: 1000;
    
    transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
}
```

**Why 300×346px?**
- 3× scale from original 100×115px
- Maintains hexagon ratio (1.1547)
- Large enough to read comfortably
- Fits in 515×610px window with padding

#### Larger Text Sizes
```css
.note.focused .note-title {
    height: 40px;
    font-size: 18px;  /* vs 12px normal */
}

.note.focused .note-text {
    font-size: 14px;  /* vs 10px normal */
    line-height: 1.6;
}
```

#### Animation
- **Entry**: `focusIn` animation with elastic easing
- **Overlay**: `fadeIn` animation (0.2s)
- **Transition**: Smooth 0.3s cubic-bezier for elegant feel

---

## User Workflows

### Reading a Long Note
1. Spot note in grid with lots of text
2. Double-click to expand
3. Read comfortably at 14px font size
4. Press ESC to return

### Editing Note Content
1. Double-click note
2. Click into title or text area
3. Edit with larger, readable text
4. Click outside when done (auto-saves)

### Quick Note Peek
1. Double-click to expand
2. Quickly read/verify content
3. Press ESC to close

---

## Design Decisions

### Why Double-Click?
- **Single-click** would conflict with text selection
- **Right-click** reserved for future context menu
- **Double-click** is standard for "open/expand" actions
- Clear distinction from drag-and-drop (which uses click-hold)

### Why Center Screen?
- **Consistent position**: Always know where focused note appears
- **Equal emphasis**: All notes equally important
- **Natural flow**: Grid → center → grid feels balanced

### Why 3× Scale?
- **Readable**: 14px body text is comfortable
- **Not overwhelming**: Doesn't dominate entire window
- **Proportional**: Clean 3× multiple (100→300px)
- **Window fit**: Leaves breathing room in 515px window

### Why Blur Background?
- **Focus attention**: Dimming reduces distraction
- **Context preservation**: Can still see grid layout
- **Visual hierarchy**: Clear foreground/background separation
- **Modern aesthetic**: Backdrop blur is contemporary UI pattern

---

## Future Enhancements

### Possible Additions (Not Implemented Yet)
1. **Keyboard navigation**: Arrow keys to switch between notes in focus mode
2. **Note history**: Show timestamp or edit history in focus view
3. **Floating focus**: Drag the focused note around (like picture-in-picture)
4. **Resize in focus**: Allow user to adjust size of focused note
5. **Quick actions**: Add quick buttons for formatting, links, etc.

### When to Add Grid Zoom
If you later expand to a **much larger grid** (e.g., 3-4-5-6-5-4-3 = 30 hexagons), grid zoom becomes valuable:
- Overview mode to see all 30 notes at once
- Zoom in to focus on specific cluster
- Combine with Focus Mode: Zoom to find → Focus to read

---

## Testing Checklist

### Functionality Tests
- [ ] Double-click note → expands smoothly
- [ ] Click overlay → note returns to grid
- [ ] Press ESC → note returns to grid
- [ ] Edit title in focus mode → saves correctly
- [ ] Edit text in focus mode → saves correctly
- [ ] Delete button in focus mode → deletes note
- [ ] Cannot drag while focused
- [ ] Can drag after exiting focus mode
- [ ] Double-click textareas → does NOT enter focus mode
- [ ] Double-click delete button → does NOT enter focus mode

### Visual Tests
- [ ] Overlay appears with blur effect
- [ ] Note scales to 300×346px
- [ ] Note centers perfectly in window
- [ ] Text is larger and readable
- [ ] Delete button visible and larger
- [ ] Animation is smooth (no jank)
- [ ] Hexagon maintains proper shape when scaled

### Dark Mode Tests
- [ ] Focus overlay works in dark mode
- [ ] Focused note text readable in dark mode
- [ ] Theme toggle while in focus mode works

---

## Performance Notes

### Efficiency Considerations
- **No DOM cloning**: Reuses existing note element (scales in place)
- **Single overlay**: One overlay element for all notes
- **CSS transforms**: Uses hardware-accelerated transforms
- **Event cleanup**: Properly removes listeners on exit
- **No loops**: All operations are O(1)

### Memory Footprint
- **Minimal overhead**: Only 2 new global variables
- **No data duplication**: Note data stays in `notes` array
- **Lightweight overlay**: Single div, simple styles

---

## Code Quality Notes

### Why This Approach is Clean
1. **Separation of concerns**: Focus logic isolated from drag/edit
2. **Event-driven**: Uses standard DOM events (dblclick, ESC)
3. **Stateful but simple**: Only 2 state variables (`focusedNote`, `focusOverlay`)
4. **Defensive coding**: Checks prevent multiple overlays, double-enter
5. **Self-documenting**: Function names clearly describe intent

### No Edge Cases Missed
- ✅ Prevents focus while already focused
- ✅ Blocks double-click on textareas/buttons
- ✅ Cleans up overlay on exit
- ✅ Removes ESC listener when not needed
- ✅ Restores cursor when exiting

---

## Summary

**Focus Mode** is the right feature for Honeycomb v1.0 because:
- ✅ Solves the actual problem (small notes are hard to read)
- ✅ Simple to implement (minimal code, clear logic)
- ✅ Immediately useful (every note benefits)
- ✅ Scales gracefully (works with any grid size)
- ✅ Complements future features (doesn't conflict with zoom, parent-child, etc.)

Grid zoom can be added later if the grid grows beyond 30 hexagons, but for the current 14-slot grid, Focus Mode is the perfect solution.
