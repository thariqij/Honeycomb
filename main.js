// ============================================================================
// HONEYCOMB - ELECTRON MAIN PROCESS
// ============================================================================
// Handles window creation, IPC communication, and system-level features
// (pin button, window controls, future file I/O for JSON storage)
// ============================================================================

// Hot reload for development
// Automatically restarts the app when you save changes to any file
try {
  require('electron-reload')(__dirname, {
    electron: require(`${__dirname}/node_modules/electron`)
  });
  console.log('Hot reload enabled');
} catch (e) {
  // electron-reload not installed, skip it
  console.log('Hot reload not available - run: npm install electron-reload --save-dev');
}

const path = require('path');
const { app, BrowserWindow, ipcMain } = require('electron');

// Main window reference
let mainWindow;

// ============================================================================
// WINDOW CREATION
// ============================================================================

/**
 * Create the main Honeycomb window
 * 
 * Window configuration:
 * - 488x550 frameless window (custom controls in HTML)
 * - NOT always on top by default (user controls via pin button)
 * - Node integration enabled for IPC (contextIsolation would be better for production)
 */
function createWindow() {
  mainWindow = new BrowserWindow({
    width: 515,              // Optimized for 2-3-4-3-2 hexagonal grid (4 hexagons wide)
    height: 610,             // Optimized for hexagonal grid (5 rows tall)
    frame: false,            // Frameless for custom header
    alwaysOnTop: false,      // User controls this via pin button
    resizable: true,        // Fixed size for Phase 1 (responsive in Phase 2)
    webPreferences: {
      nodeIntegration: true,   // Allows renderer to use 'require' (IPC)
      contextIsolation: false, // Simplified for now, should be true in production
      spellcheck: false        // Disable spellcheck in note textareas
    }
  });

  // Load the main HTML file
  mainWindow.loadFile('index.html');
  
  // Optional: Open DevTools for debugging (comment out for production)
  // mainWindow.webContents.openDevTools();
}

// ============================================================================
// IPC HANDLERS - Renderer to Main Communication
// ============================================================================

/**
 * Window Controls
 * Renderer sends these when user clicks minimize/close buttons
 */

ipcMain.on('minimize-window', (event) => {
  const win = BrowserWindow.fromWebContents(event.sender);
  if (win) win.minimize();
});

ipcMain.on('close-window', (event) => {
  const win = BrowserWindow.fromWebContents(event.sender);
  if (win) win.close();
});

/**
 * Pin Button (Always-On-Top Toggle)
 * Renderer sends this when user clicks pin button in header
 * 
 * @param {boolean} shouldPin - true to pin window, false to unpin
 */
ipcMain.on('set-always-on-top', (event, shouldPin) => {
  const win = BrowserWindow.fromWebContents(event.sender);
  if (win) {
    win.setAlwaysOnTop(shouldPin);
    console.log(`Window ${shouldPin ? 'pinned' : 'unpinned'}`);
  }
});

// ============================================================================
// ELECTRON LIFECYCLE
// ============================================================================

// Create window when Electron is ready
app.whenReady().then(() => {
  createWindow();
  
  // On macOS, re-create window when dock icon is clicked and no windows are open
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

// Quit when all windows are closed (except on macOS)
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

// ============================================================================
// FUTURE: JSON FILE STORAGE HANDLERS (Phase 2+)
// ============================================================================
// When migrating from localStorage to JSON files, add IPC handlers here:
//
// ipcMain.handle('load-notes', async () => {
//   const fs = require('fs').promises;
//   const data = await fs.readFile('notes.json', 'utf8');
//   return JSON.parse(data);
// });
//
// ipcMain.handle('save-notes', async (event, notes) => {
//   const fs = require('fs').promises;
//   await fs.writeFile('notes.json', JSON.stringify(notes, null, 2));
// });