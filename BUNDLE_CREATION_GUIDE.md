# Road Rash Bundle Creation Guide

## ✅ Files Downloaded Successfully

All Road Rash game files are ready in `games/` folder:
- ✅ **RoadRash.exe** - 27.9 MB (Main game executable)
- ✅ **RoadRash.bat** - 62 bytes (Launcher batch file)  
- ✅ **CHEATS.txt** - 274 bytes (Game cheats reference)

---

## 🎮 Create .jsdos Bundle using Game Studio

### Step 1: Open Game Studio

Navigate to: **https://v8.js-dos.com/studio**

You'll see the startup screen with templates and options:

![Game Studio Main Interface](file:///C:/Users/pmahe/.gemini/antigravity/brain/89e56144-f7e6-41e3-83bf-c4c8577fd832/studio_main_interface_1769008232301.png)

### Step 2: Select Windows 95 Template

Since Road Rash is a Windows 95 game, click on the **Windows 95 v2** or **Windows 95 (RU)** disk image button at the bottom of the startup screen.

This will automatically:
- Load a pre-configured Windows 95 environment
- Set up proper DOSBox configuration
- Provide the necessary system files

### Step 3: Start the Emulator

Once the template loads, you'll see the editor with `dosbox.conf` on the left and a **Play** button on the right.

Click the large **Play ▶** button to start the emulator.

### Step 4: Open Layers Panel

When the emulator is running, you'll see a vertical sidebar on the left with icon buttons:

![Layers Panel Open](file:///C:/Users/pmahe/.gemini/antigravity/brain/89e56144-f7e6-41e3-83bf-c4c8577fd832/studio_layers_panel_1769009044035.png)

Click the **Layers (F7)** icon (looks like stacked squares/folder) to open the layers management panel.

### Step 5: Add Game Files Layer

In the Layers panel:

1. Click the **+ (Plus)** button to add a new layer
2. Select "Upload ZIP archive" or similar option
3. Create a ZIP file containing your Road Rash files:
   - Go to `C:\Users\pmahe\windows95+roadrash1996_in_dos\games\`
   - Select all three files (RoadRash.exe, RoadRash.bat, CHEATS.txt)
   - Right-click → Send to → Compressed (zipped) folder
   - Name it `roadrash-files.zip`
4. Upload this ZIP to the Game Studio

The layer will be mounted as a drive in Windows 95.

### Step 6: Configure Auto-Execute

Go back to the `dosbox.conf` editor (left pane) and scroll to the bottom `[autoexec]` section.

Add these commands:

```ini
[autoexec]
# Mount the game files layer as D drive
imgmount d roadrash-files.zip -t iso
d:
RoadRash.bat
```

Or if directly accessing files:

```ini
[autoexec]
@echo off
c:
cd \ROADRASH
RoadRash.exe
```

### Step 7: Test the Bundle

1. Click **Play** again to restart with the new configuration
2. Windows 95 should boot
3. Road Rash should auto-launch
4. Test the game controls and functionality

### Step 8: Set Bundle Metadata

Click the **Bundle (F6)** icon in the sidebar:

1. **Title**: Road Rash
2. **Description**: Classic motorcycle racing combat game (1996)
3. **Author**: Your name
4. Upload a **Screenshot** (optional - you can take one while the game is running)
5. Upload an **Icon** (optional - use the Road Rash logo)

### Step 9: Export the Bundle

At the bottom of the Bundle (F6) panel, click the **Export** button.

- The studio will package everything into a `.jsdos` file
- Download will start automatically
- Save as: `roadrash.jsdos`
- Move to: `C:\Users\pmahe\windows95+roadrash1996_in_dos\games\`

---

## 🚀 After Bundle Creation

Once you have `roadrash.jsdos` in the `games/` folder, I'll update the application to load Road Rash instead of Digger.

### What I'll Do Next:

1. **Update [`app.js`](file:///C:/Users/pmahe/windows95+roadrash1996_in_dos/app.js)**:
   ```javascript
   const CONFIG = {
       bundleUrl: './games/roadrash.jsdos',
       gameName: 'Road Rash',
       containerId: 'dos-container'
   };
   ```

2. **Test in Browser**: Open `index.html` and verify Road Rash loads and runs

---

## 📝 Quick Reference

**Game Studio URL**: https://v8.js-dos.com/studio

**Key Shortcuts**:
- **F6**: Bundle metadata/export
- **F7**: Layers (file management)
- **F8**: Virtual controls
- **F12**: Settings

**Recommended Template**: Windows 95 v2

**Game Files Location**: `C:\Users\pmahe\windows95+roadrash1996_in_dos\games\`

---

## ⚠️ Troubleshooting

**If game doesn't start:**
- Check the `[autoexec]` section in dosbox.conf
- Verify the file paths match your layer structure
- Try running `dir` commands in the autoexec to debug

**If Windows 95 doesn't boot:**
- Use the "Windows 95 v2" disk image template
- Don't modify the system-level configurations

**If export fails:**
- Make sure you're logged in (may need js-dos account for export)
- Try exporting a smaller test bundle first

---

## 🎯 Current Status

- [x] Downloaded Road Rash files
- [x] Explored Game Studio interface
- [ ] **YOU ARE HERE**: Create .jsdos bundle in Game Studio
- [ ] Place bundle in games/ folder
- [ ] Update app.js configuration
- [ ] Test Road Rash in browser

**Ready to proceed!** Let me know once you've created the bundle or if you need help with any step.


## After Bundle Creation

Once you have `roadrash.jsdos`:

1. Place it in `games/` folder
2. I'll update `app.js` to load Road Rash instead of Digger
3. Test in browser

## Current Status

- [x] Downloaded Road Rash files (28 MB total)
- [ ] Created .jsdos bundle
- [ ] Updated app.js configuration
- [ ] Tested in browser

Ready to proceed with Game Studio!
