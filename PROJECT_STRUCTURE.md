# PXL8 Dithering Tool - Project Structure

## Overview

This project has been refactored from a monolithic single HTML file into a modular, maintainable structure with clear separation of concerns.

## Directory Structure

```
dithering-tool/
├── index.html              # Clean HTML structure (entry point)
├── css/
│   └── styles.css          # All styles (variables, components, layouts)
├── js/
│   ├── main.js             # Main initialization & orchestration
│   ├── state.js            # State management & constants
│   ├── ui.js               # UI event handlers & interactions
│   ├── utils.js            # Utility functions (color, image adjustments)
│   ├── dithering.js        # Dithering algorithms
│   ├── rendering.js        # Rendering functions (ASCII, halftone, stipple)
│   └── loading.js          # Loading animation (Snake game)
├── README.md               # Project documentation
├── REQUIREMENTS.md         # Project requirements
└── PROJECT_STRUCTURE.md    # This file
```

## Module Descriptions

### `index.html`

Clean HTML structure without inline styles or scripts. Links to external CSS and JavaScript modules.

### `css/styles.css`

Contains all styling for the application:

-   CSS custom properties (theme variables)
-   Component styles (terminal boxes, buttons, inputs)
-   Layout styles (header, sidebar, main content)
-   Responsive design (mobile breakpoints)

### `js/main.js`

Main orchestration file:

-   Application initialization
-   Canvas setup
-   Main dithering workflow
-   Debounced processing

### `js/state.js`

State management and constants:

-   Application state object
-   Default settings
-   Color palettes (monochrome, grayscale, CGA, Game Boy)
-   Character sets for ASCII art

### `js/ui.js`

User interface interactions:

-   Event listener setup
-   File upload handling (drag & drop, paste, file input)
-   Control adjustments (sliders, inputs, checkboxes)
-   Image download functionality
-   Canvas preparation

### `js/utils.js`

Utility functions:

-   Image adjustments (brightness, contrast)
-   Color manipulation (hex to RGB, color inversion)
-   Palette management
-   Color distance calculations
-   Error distribution for dithering algorithms

### `js/dithering.js`

Dithering algorithms:

-   Floyd-Steinberg dithering
-   Atkinson dithering
-   Bayer matrix dithering (2×2, 4×4, 8×8)
-   Threshold dithering

### `js/rendering.js`

Rendering functions:

-   Halftone dot rendering
-   Stipple pattern rendering
-   ASCII art generation

### `js/loading.js`

Loading animation:

-   Snake game animation during processing
-   Grid rendering
-   Game logic

## Key Features of Modular Structure

### Benefits

1. **Maintainability**: Each module has a single responsibility
2. **Readability**: Clean separation of concerns
3. **Scalability**: Easy to add new features
4. **Testing**: Individual modules can be tested in isolation
5. **Performance**: Browser can cache static assets
6. **Collaboration**: Multiple developers can work on different modules

### ES6 Modules

The project uses ES6 module syntax with `import`/`export` statements:

-   Explicit dependencies between modules
-   Tree-shaking support for optimization
-   Better IDE support for intellisense

## Development Notes

### Adding New Algorithms

1. Add algorithm function to `js/dithering.js`
2. Export the function
3. Import in `js/main.js`
4. Add UI control in `index.html`
5. Wire up in `applyDithering()` function

### Adding New Rendering Modes

1. Add rendering function to `js/rendering.js`
2. Export the function
3. Import in `js/main.js`
4. Add option to output mode select in `index.html`
5. Wire up in `applyDithering()` function

### Modifying Styles

All styles are in `css/styles.css`. Uses CSS custom properties for theming:

-   `--bg-primary`, `--bg-secondary`: Background colors
-   `--text-primary`, `--text-secondary`: Text colors
-   `--accent`: Accent color (green glow)
-   `--border`, `--border-dim`: Border colors

## File Sizes (Approximate)

-   `index.html`: ~18 KB (down from ~68 KB)
-   `css/styles.css`: ~8 KB
-   `js/main.js`: ~2 KB
-   `js/state.js`: ~1.5 KB
-   `js/ui.js`: ~8 KB
-   `js/utils.js`: ~2 KB
-   `js/dithering.js`: ~4 KB
-   `js/rendering.js`: ~3 KB
-   `js/loading.js`: ~2.5 KB

**Total**: ~50 KB (modular) vs ~68 KB (monolithic)

