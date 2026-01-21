# 🎮 DOS Game Emulator

A modern web-based DOS game emulator built with js-dos v8, featuring a sleek dark theme and glassmorphism UI.

## ✨ Features

- **Browser-Based DOS Emulation**: Play classic DOS games directly in your browser using WebAssembly
- **Modern UI Design**: Dark theme with gradient backgrounds and glassmorphism effects
- **Full Control Panel**: Fullscreen mode, game restart, and screenshot capture
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Keyboard Shortcuts**: Quick access to controls via keyboard
- **No Installation Required**: Just open in a browser and play!

## 🚀 Quick Start

### Option 1: Local Development Server

```bash
# Using Python
python -m http.server 8080

# Using Node.js (http-server)
npx http-server -p 8080

# Using PHP
php -S localhost:8080
```

Then open: `http://localhost:8080`

### Option 2: Live Server (VS Code)

1. Install "Live Server" extension in VS Code
2. Right-click `index.html`
3. Select "Open with Live Server"

## 🎯 Current Setup

The emulator is currently configured to run **Digger** (a classic DOS game) as a demo. This allows you to test the platform before integrating your own games.

## 🎮 Controls

### In-Game Controls
- **Arrow Keys**: Navigate/Move
- **Enter**: Select/Confirm
- **ESC**: Access in-game menu

### UI Controls
- **Fullscreen Button**: Expand game to fullscreen mode
- **Restart Button**: Reload the game
- **Screenshot Button**: Capture and download a screenshot
- **Ctrl+F**: Quick fullscreen toggle
- **Ctrl+R**: Quick restart (with confirmation)

## 📦 Adding Your Own Games (Road Rash)

To add Road Rash or any other DOS game:

### Method 1: Using js-dos Game Studio (Recommended)

1. Visit the [js-dos Game Studio](https://v8.js-dos.com/studio)
2. Upload your game files (e.g., Road Rash files)
3. Configure the game settings
4. Download the generated `.jsdos` bundle
5. Update `app.js`:
   ```javascript
   const CONFIG = {
       bundleUrl: './games/roadrash.jsdos',  // Path to your bundle
       gameName: 'Road Rash',
       containerId: 'dos-container'
   };
   ```

### Method 2: Manual Bundle Creation

1. Create a folder named `games` in the project directory
2. Create your `.jsdos` bundle:
   - It's just a ZIP file with a `.jsdos` extension
   - Must contain a `.jsdos/dosbox.conf` file
   - Include all game files
3. Place the bundle in the `games` folder
4. Update the `bundleUrl` in `app.js`

## 🛠️ Technology Stack

- **js-dos v8**: WebAssembly-based DOS emulator
- **DOSBox**: The underlying DOS emulation engine
- **HTML5 Canvas**: For game rendering
- **Modern CSS**: Dark theme with glassmorphism effects
- **Vanilla JavaScript**: No framework dependencies

## 📁 Project Structure

```
dos-game-emulator/
├── index.html          # Main HTML page
├── style.css           # Styling and UI design
├── app.js              # JavaScript logic and emulator control
├── README.md           # This file
└── games/              # (Optional) Store your .jsdos bundles here
    └── roadrash.jsdos  # Your game bundle
```

## 🐛 Debug Console

The application exposes debug functions in the browser console:

```javascript
// Access debug commands
window.dosEmulator.restart()           // Restart the game
window.dosEmulator.fullscreen()        // Toggle fullscreen
window.dosEmulator.screenshot()        // Take a screenshot
window.dosEmulator.getInstance()       // Get dos instance
window.dosEmulator.getCommandInterface() // Get command interface
```

## 🌐 Browser Compatibility

- ✅ Chrome/Edge (Chromium) 90+
- ✅ Firefox 85+
- ✅ Safari 14+
- ⚠️ Requires WebAssembly support

## 📝 Important Notes

- **CORS**: Must be served over HTTP (not `file://` protocol)
- **Game Files**: Ensure you have legal rights to any games you emulate
- **Performance**: Larger games may take time to load initially
- **Save States**: js-dos supports save states via IndexedDB

## 🎨 Customization

### Change Theme Colors

Edit the CSS variables in `style.css`:

```css
:root {
    --accent-purple: #7c3aed;
    --accent-blue: #3b82f6;
    --accent-cyan: #06b6d4;
    /* Modify any color variables */
}
```

### Change Game

Modify the `CONFIG` object in `app.js`:

```javascript
const CONFIG = {
    bundleUrl: 'your-game-url.jsdos',
    gameName: 'Your Game Name',
    containerId: 'dos-container'
};
```

## 📚 Resources

- [js-dos Documentation](https://js-dos.com/)
- [js-dos Game Studio](https://v8.js-dos.com/studio)
- [DOSBox Configuration](https://www.dosbox.com/wiki/Dosbox.conf)

## 🤝 Contributing

Feel free to fork this project and customize it for your needs!

## 📄 License

This emulator framework is provided as-is. Please ensure you have appropriate licenses for any games you run through it.

---

**Powered by js-dos v8** • Built with ❤️ for retro gaming enthusiasts
