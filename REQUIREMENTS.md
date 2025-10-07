# PXL8 - Requirements Document

## Project Overview

A performant, mobile-responsive web-based retro image processing tool with extensive customization options and a design aesthetic that matches the dithering output. The name "PXL8" (pixelate) reflects the core function of transforming modern images into retro 8-bit style art through dithering algorithms.

---

## Core Features

### 1. Dithering Algorithms

-   **Floyd-Steinberg** (error diffusion - organic, flowing patterns)
-   **Atkinson** (lighter error diffusion - classic Mac aesthetic)
-   **Bayer Matrix** (ordered dithering - crosshatch patterns)
    -   2×2 matrix (coarse)
    -   4×4 matrix (medium)
    -   8×8 matrix (fine)
-   **Threshold** (simple binary threshold)

### 2. Output Modes

-   **Image Dithering**: Traditional pixel-based dithering
-   **ASCII/Character Dithering**: Convert to text art using character sets
    -   Preset character sets:
        -   Standard ASCII (density-based: `@%#*+=-:. `)
        -   Block characters (Unicode blocks: `█▓▒░ `)
        -   Binary (`01`)
        -   Braille (Unicode braille patterns for high resolution)
        -   Custom (user-defined character set)

### 3. Color Palettes

**Presets:**

-   Monochrome (pure B&W)
-   Grayscale 4 (2-bit)
-   Grayscale 8 (3-bit)
-   Grayscale 16 (4-bit)
-   Game Boy (4 greens: #0f380f, #306230, #8bac0f, #9bbc0f)
-   CGA (16 classic PC colors)
-   Custom palette (2-16 user-defined colors with color pickers)

### 4. Adjustable Parameters (Sliders/Controls)

-   **Algorithm selection** (dropdown)
-   **Output mode** (Image vs ASCII)
-   **ASCII character set** (dropdown with presets + custom input)
-   **Font size** (for ASCII mode, 2-20px)
-   **Palette selection** (dropdown + custom color pickers)
-   **Number of colors** (2-16, for auto-quantization)
-   **Dithering strength** (0-100%, controls error diffusion amount)
-   **Brightness** (-100 to +100)
-   **Contrast** (0-200%)
-   **Threshold bias** (for ordered/threshold dithering, 0-255)
-   **Invert colors** (checkbox)
-   **Auto-scale large images** (checkbox, with max dimension setting)

### 5. User Interactions

-   **Image Upload:**
    -   Drag-and-drop zone
    -   File picker button
    -   Paste from clipboard
    -   Sample images for testing
-   **Real-time Preview:**
    -   Side-by-side comparison (desktop)
    -   Stacked comparison (mobile)
    -   Toggle view modes
-   **Export Options:**
    -   Download as PNG (image mode)
    -   Download as TXT (ASCII mode)
    -   Download as HTML (ASCII mode with styling)
    -   Copy to clipboard

---

## Technical Requirements

### Performance

-   **Web Workers** for heavy computation (dithering large images)
-   **Image downscaling** for preview (process at lower res, option to export full res)
-   **Debounced slider updates** (don't recalculate on every pixel of slider movement)
-   **Canvas optimization** (requestAnimationFrame, off-screen canvas)
-   **Lazy computation** (only recalculate when parameters change)
-   **Progressive rendering** for ASCII (render in chunks for large outputs)

### Mobile Responsiveness

-   **Touch-friendly controls:**
    -   Minimum 44×44px tap targets
    -   Large sliders with easy-to-grab handles
    -   Accessible dropdown menus
-   **Responsive layouts:**
    -   Desktop: sidebar + main content area
    -   Tablet: collapsible sidebar
    -   Mobile: stacked layout, accordion sections
-   **Image handling:**
    -   Scale preview to fit screen
    -   Prevent memory issues with max size limits
    -   Touch gestures (pinch-to-zoom on preview)

### Browser Compatibility

-   Modern browsers (Chrome, Firefox, Safari, Edge - last 2 versions)
-   Canvas API support
-   Web Workers support
-   ES6+ features (with clear code structure)

---

## Design & Aesthetics

### Visual Theme: Dithered Aesthetic

-   **Monochrome or limited color scheme** (B&W, duotone, or retro palette)
-   **Dithered backgrounds/textures** (subtle patterns)
-   **Pixel/monospace fonts** for headings
-   **Clean, minimal interface** with clear visual hierarchy
-   **High contrast** for readability
-   **Retro-modern fusion** (nostalgic but not dated)

### UI Components

-   Clean, organized control panels
-   Visual feedback on interactions (hover states, active states)
-   Loading indicators for processing
-   Error states for invalid images/inputs
-   Tooltips for complex controls

---

## Code Architecture

### Structure

```
index.html
├── Inline CSS (Tailwind CDN + custom styles)
├── HTML Structure (semantic, accessible)
└── JavaScript Modules (organized in sections)
    ├── Core Dithering Engine
    │   ├── Floyd-Steinberg algorithm
    │   ├── Atkinson algorithm
    │   ├── Bayer matrix algorithm
    │   └── Threshold algorithm
    ├── ASCII Engine
    │   ├── Character mapping
    │   ├── Density calculation
    │   └── Output formatting
    ├── Color Palette Manager
    │   ├── Palette presets
    │   ├── Color quantization
    │   └── Custom palette handling
    ├── Image Processing
    │   ├── Upload/load handling
    │   ├── Scaling/resizing
    │   └── Canvas operations
    ├── UI Controller
    │   ├── Event handlers
    │   ├── State management
    │   └── Rendering coordination
    ├── Web Worker (separate file or inline)
    │   └── Heavy computation offloading
    └── Export Module
        ├── Image export
        ├── Text export
        └── Clipboard operations
```

### Best Practices

-   **Modular code:** Clear separation of concerns
-   **Pure functions:** Algorithms isolated from UI
-   **Documented:** JSDoc comments for complex functions
-   **DRY principle:** Reusable utilities
-   **Error handling:** Graceful failures with user feedback
-   **Accessibility:** ARIA labels, keyboard navigation, screen reader support
-   **Performance monitoring:** Console warnings for slow operations

---

## Deliverables

### Files

1. `index.html` - Main application file (self-contained)
2. `REQUIREMENTS.md` - This document
3. `README.md` - User guide and developer notes

### Optional Enhancements (Future)

-   Save/load presets
-   Batch processing
-   Animation/GIF dithering
-   Share via URL (parameters in query string)
-   PWA capabilities (offline usage)

---

## Success Criteria

-   ✅ Loads and processes images under 5MB in < 2 seconds
-   ✅ Responsive on devices from 320px to 4K displays
-   ✅ All dithering algorithms produce correct output
-   ✅ ASCII mode generates readable, exportable text art
-   ✅ No console errors or warnings
-   ✅ Accessible (keyboard navigation, screen readers)
-   ✅ Works offline after initial load
-   ✅ Professional, cohesive design aesthetic

---

## Timeline

1. **Phase 1:** Core dithering engine + basic UI
2. **Phase 2:** ASCII mode + character presets
3. **Phase 3:** Full control panel + all sliders
4. **Phase 4:** Polish, performance optimization, mobile testing
5. **Phase 5:** Final testing + documentation
