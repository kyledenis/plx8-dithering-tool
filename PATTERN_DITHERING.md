# Pattern Dithering Feature

## Overview

Pattern dithering creates textured dithering effects similar to traditional print techniques like the eye image example. It uses different patterns (horizontal lines, dots, checkerboard, etc.) based on brightness levels to create artistic dithered images.

## Available Pattern Types

### 1. **MIXED (AUTO)** - Default

Automatically selects patterns based on brightness levels:

-   Very bright areas (>200): Horizontal lines
-   Bright areas (>150): Dots
-   Mid-tones (>100): Checkerboard
-   Dark areas (>50): Diagonal lines
-   Very dark areas: Crosshatch

### 2. **HORIZONTAL LINES**

Creates horizontal line patterns with spacing based on brightness.
Perfect for: Scanline effects, vintage TV aesthetic

### 3. **VERTICAL LINES**

Creates vertical line patterns with spacing based on brightness.
Perfect for: Venetian blind effects, fabric textures

### 4. **CHECKERBOARD**

Creates checkerboard/grid patterns with varying density.
Perfect for: Comic book printing, retro game graphics

### 5. **DOTS**

Creates dot matrix patterns with spacing based on brightness.
Perfect for: Newspaper halftone simulation, pointillism

### 6. **CROSSHATCH**

Creates perpendicular line patterns (horizontal + vertical).
Perfect for: Technical drawing style, engraving effects

### 7. **DIAGONAL**

Creates diagonal line patterns.
Perfect for: Fabric weave, mesh effects

## How It Works

1. **Select Output Mode:** Choose "PATTERN DITHERING" from OUTPUT MODE dropdown
2. **Choose Pattern:** Select pattern type from PATTERN SETTINGS (or use MIXED for auto)
3. **Adjust Settings:**
    - Use ALGORITHM selection for pre-processing
    - Adjust BRIGHTNESS and CONTRAST for better results
    - Use INVERT to flip black/white
4. **Export:** Download as PNG when satisfied

## Technical Details

Pattern dithering works by:

1. Analyzing brightness at each pixel
2. Determining pattern spacing based on brightness (darker = tighter spacing)
3. Applying the selected pattern to create texture
4. Mapping to the selected color palette

## Tips for Best Results

-   **Use Monochrome palette** (B&W) for classic print effects
-   **Increase contrast** before applying for more dramatic patterns
-   **Try MIXED mode first** - it automatically adapts to image content
-   **Lower resolution images** often work better (use IMAGE SCALE)
-   **Invert if needed** - some patterns look better inverted
-   **Combine with brightness adjustments** to control pattern density

## Examples

**Eye Image Style:**

-   Pattern: MIXED (AUTO)
-   Palette: MONOCHROME (B&W)
-   Contrast: 120-140%
-   Brightness: Adjust to taste

**Newspaper Print:**

-   Pattern: DOTS
-   Palette: MONOCHROME (B&W)
-   Scale: 50-70%

**Comic Book:**

-   Pattern: CHECKERBOARD
-   Palette: MONOCHROME (B&W)
-   Contrast: 150%

**Technical Drawing:**

-   Pattern: CROSSHATCH
-   Palette: MONOCHROME (B&W)
-   Contrast: 130%
