# PXL8 Customization Guide

## ASCII Art Management

All ASCII art is now stored in `/ascii-art/` directory for easy hotswapping.

### Available ASCII Art Files:

-   `pxl8-logo.txt` - Main PXL8 logo (loaded in header)
-   `wireframe-cube.txt` - Static wireframe cube ASCII art

### How to Change ASCII Art:

1. **Change the PXL8 Logo:**

    - Edit `/ascii-art/pxl8-logo.txt`
    - Or create a new file and update the loader in `index.html`:

    ```javascript
    setASCIILogo(".ascii-logo", "your-new-logo.txt");
    ```

2. **Add New ASCII Art:**
    - Create a new `.txt` file in `/ascii-art/`
    - Use the loader in your JavaScript:
    ```javascript
    import { loadASCIIArt } from "./js/ascii-loader.js";
    const art = await loadASCIIArt("your-file.txt");
    ```

## 3D Wireframe Cube

The rotating wireframe cube is rendered using Canvas (no WebGL/OpenGL needed).

### Customization Options:

Edit `/js/cube.js` to customize:

```javascript
// Rotation speed
this.rotationSpeed = 0.01; // Higher = faster

// Cube size
const size = 80; // Adjust in constructor

// Colors
this.ctx.strokeStyle = "#00ff00"; // Edge color
this.ctx.shadowColor = "#00ff00"; // Glow color

// Grid
const gridSize = 10; // Background grid density
```

### Disable/Enable Cube:

To disable: Remove or comment out cube initialization in `index.html`:

```javascript
// new WireframeCube('cubeCanvas');
```

To use static ASCII art instead: Replace canvas element with `<pre>` containing ASCII art from file.

## Component Styling

The new ASCII box-drawing style uses:

-   Double borders with `┌` `┘` corners
-   Title decorations with `├─` `─┤`
-   Bright green (`#00ff00`) glow effects
-   Pure black backgrounds for contrast

### Customization:

Edit `/css/styles.css`:

```css
/* Change border characters */
.terminal-box::before {
    content: "┌"; /* Top-left corner */
}

.terminal-box::after {
    content: "┘"; /* Bottom-right corner */
}

/* Change title decorations */
.terminal-box-title::before {
    content: "├─"; /* Left side */
}

.terminal-box-title::after {
    content: "─┤"; /* Right side */
}
```

### Available Box-Drawing Characters:

-   Corners: `┌` `┐` `└` `┘`
-   Lines: `─` `│` `├` `┤` `┬` `┴` `┼`
-   Double: `╔` `╗` `╚` `╝` `═` `║`
-   Rounded: `╭` `╮` `╰` `╯`

## File Structure

```
/ascii-art/
  ├── pxl8-logo.txt         # Main logo
  └── wireframe-cube.txt    # Static cube art

/js/
  ├── ascii-loader.js        # ASCII art loader utility
  ├── cube.js                # 3D wireframe cube renderer
  └── ...                    # Other JS modules

/css/
  └── styles.css             # All styling (ASCII components)
```

## Tips

1. **Test ASCII Art:** Use a monospace font editor to create/edit ASCII art
2. **Preview Changes:** Refresh browser to see ASCII art updates
3. **Performance:** The cube animation uses requestAnimationFrame for smooth 60fps
4. **Responsive:** All components scale properly on mobile devices
5. **Accessibility:** High contrast green-on-black meets WCAG standards
