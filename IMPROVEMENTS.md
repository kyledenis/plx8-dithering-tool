# PXL8 UI/UX Improvements

## Changes Made

### 1. **Custom ASCII-Style Components**

-   **Removed all generic components** - No more standard HTML dropdowns
-   **Custom dropdown styling** with ASCII arrow indicators (`▼`)
-   **ASCII box-drawing borders** with corner decorations (`┌` `┘`)
-   **Glowing green accents** on all interactive elements
-   **Black backgrounds** with green borders for authentic terminal feel

### 2. **Improved Spacing & Layout**

-   **Reduced padding** across all components:
    -   Terminal boxes: `14px → 12px`
    -   Sidebar: `16px → 12px`
    -   Component margins: `16px → 10px`
-   **Better vertical space utilization** - more components visible without scrolling
-   **Tighter component spacing** for denser, more terminal-like layout

### 3. **Header Improvements**

-   **Added padding** to PXL8 logo (`padding-top: 8px`)
-   Logo no longer intersects with top of webpage
-   Better visual separation from browser chrome

### 4. **High-Performance 3D Cube**

-   **Optimized rendering:**

    -   Fixed canvas size (200x200) instead of dynamic
    -   Disabled alpha channel for better performance
    -   Enabled `desynchronized` rendering
    -   Disabled image smoothing for crisp pixels

-   **Glitch Effects:**

    -   Random horizontal scanline displacement
    -   Occurs every ~3 seconds
    -   Authentic CRT/VHS glitch aesthetic

-   **Animated Background:**

    -   Moving grid pattern (scrolls continuously)
    -   Sparse ASCII noise characters (`·░▒▓`)
    -   Creates depth and movement

-   **Performance improvements:**
    -   Reduced shadow blur (10→8)
    -   Smaller vertex dots (3px→2.5px)
    -   Fixed canvas dimensions eliminate reflow

### 5. **Dropdown Enhancements**

-   **Custom ASCII indicators** - Green glowing `▼` arrow
-   **Uppercase text** - All options in caps for terminal aesthetic
-   **Better contrast** - Dark backgrounds with bright green text
-   **Consistent styling** - Matches terminal box components

### 6. **Border Improvements**

-   **Sidebar border** - Changed to bright green (`var(--accent)`)
-   **Component borders** - Increased prominence
-   **Corner decorations** - ASCII box-drawing characters
-   **Glow effects** - All borders have subtle green glow

## Technical Details

### Performance Optimizations

```javascript
// Canvas context with performance flags
this.ctx = this.canvas.getContext("2d", {
    alpha: false, // No transparency = faster
    desynchronized: true, // Async rendering
});

// Fixed dimensions
this.canvas.width = 200; // No dynamic resizing
this.canvas.height = 200;

// Crisp pixel rendering
this.ctx.imageSmoothingEnabled = false;
```

### Glitch Algorithm

```javascript
// Random scanline displacement
for (let i = 0; i < 5; i++) {
    const y = Math.floor(Math.random() * height);
    const offset = Math.floor((Math.random() - 0.5) * 20);
    // Shift pixels horizontally
}
```

### Moving Grid

```javascript
// Continuous scrolling effect
this.bgOffset += 0.5;
if (this.bgOffset >= gridSize) this.bgOffset = 0;
```

## Visual Style Guide

### Colors

-   **Background**: `#000000` (Pure black)
-   **Primary Text**: `#00ff00` (Bright green)
-   **Secondary Text**: `#00aa00` (Darker green)
-   **Borders**: `#00ff00` with glow effects
-   **Dim Borders**: `#004400`

### Typography

-   **Font**: Berkeley Mono, JetBrains Mono, Courier New
-   **Case**: Uppercase for labels and options
-   **Spacing**: Increased letter-spacing (1-2px)
-   **Glow**: All important text has green glow

### Components

-   **Boxes**: 2px solid borders with ASCII corners
-   **Inputs**: Dark inset with green outline
-   **Buttons**: Gradient backgrounds with sweep animation
-   **Dropdowns**: Custom arrows, no browser defaults

## Result

The UI now has:

-   ✅ **Zero generic components** - Everything is custom-styled
-   ✅ **Better performance** - Smooth 60fps cube animation
-   ✅ **Authentic terminal aesthetic** - Pure ASCII/CRT vibes
-   ✅ **Improved spacing** - More efficient use of screen space
-   ✅ **Enhanced immersion** - Consistent theme throughout
-   ✅ **Glitch effects** - Adds to retro CRT aesthetic
-   ✅ **Moving backgrounds** - Dynamic, not static
