# ⬛⬜ PXL8

A performant, mobile-responsive web-based retro image processing tool. 8-bit soul in a modern world. Transform images into dithered art using classic algorithms and ASCII character art.

![PXL8](https://img.shields.io/badge/Status-Ready-brightgreen)
![License](https://img.shields.io/badge/License-MIT-green)
![8bit](https://img.shields.io/badge/8--bit-Soul-green)

## ✨ Features

### User Experience

-   **Real-time Auto-apply** - Changes apply instantly with smart debouncing (150ms)
-   **Interactive Info Tooltips** - Hover over `?` icons to learn what each control does
-   **One-Click Reset** - Restore all settings to defaults instantly
-   **No Emojis** - Clean ASCII art aesthetic throughout

### Dithering Algorithms

-   **Floyd-Steinberg** - Classic error diffusion with organic, flowing patterns
-   **Atkinson** - Lighter error diffusion (classic Macintosh aesthetic)
-   **Bayer Matrix** - Ordered dithering with 2×2, 4×4, and 8×8 matrices
-   **Threshold** - Simple binary threshold with random noise

### Output Modes

-   **Image Dithering** - Traditional pixel-based dithering
-   **ASCII/Character Art** - Convert images to text art with multiple character sets:
    -   Standard ASCII (density-based)
    -   Block characters (Unicode blocks)
    -   Binary (0 and 1)
    -   Braille patterns
    -   Custom character sets

### Color Palettes

-   Monochrome (B&W)
-   Grayscale (4, 8, 16 levels)
-   Game Boy (authentic 4-color green palette)
-   CGA (16 classic PC colors)
-   Custom palettes (2-16 colors)

### Customization Controls

-   **Dithering Strength** - Control error diffusion amount (0-100%)
-   **Brightness** - Adjust image brightness (-100 to +100)
-   **Contrast** - Adjust image contrast (0-200%)
-   **Threshold Bias** - Fine-tune threshold-based algorithms (0-255)
-   **Font Size** - Adjust ASCII art character size (2-20px)
-   **Invert Colors** - Flip the color palette
-   **Auto-scale** - Automatically resize large images for performance

### Export Options

-   PNG image export
-   TXT file export (ASCII mode)
-   HTML file export (ASCII mode with styling)
-   Side-by-side comparison view

## 🚀 Usage

### Installation

Simply open `index.html` in any modern web browser. No build process or dependencies required!

### Quick Start

1. **Upload an image:**

    - Click "Choose File" button
    - Drag and drop an image onto the upload zone
    - Paste an image from clipboard (Ctrl/Cmd + V)

2. **Choose your settings:**

    - Select an output mode (Image or ASCII)
    - Pick a dithering algorithm
    - Choose or create a color palette
    - Adjust sliders for fine-tuning
    - **Auto-apply:** Changes apply automatically (no button needed!)
    - **Info tooltips:** Hover over `?` icons for help
    - **Reset button:** Click `[RESET]` to restore defaults

3. **Export your result:**
    - View the real-time before/after comparison
    - Download your result as PNG, TXT, or HTML

## 📱 Mobile Support

Fully responsive design with:

-   Touch-friendly controls (44px minimum tap targets)
-   Stacked layout on small screens
-   Optimized for iOS and Android browsers
-   Auto-scaling for device performance

## 🎨 Design Philosophy

The interface embodies the dithering aesthetic with:

-   Monochrome color scheme with accent highlights
-   Pixel-perfect typography
-   Dithered background patterns
-   Retro-modern fusion design
-   High contrast for accessibility

## 🏗️ Architecture

### Code Structure

```
index.html (single-file application)
├── Styling (Tailwind CSS + custom CSS)
├── HTML Structure (semantic, accessible markup)
└── JavaScript Modules
    ├── State Management
    ├── Dithering Engine (all algorithms)
    ├── ASCII Rendering Engine
    ├── Color Palette Manager
    ├── Image Processing
    ├── UI Controllers
    └── Export Functions
```

### Performance Optimizations

-   **Auto-scaling** - Large images automatically resized to 1200px max dimension
-   **Debounced updates** - Slider changes don't trigger immediate recalculation
-   **Canvas optimization** - Efficient pixel manipulation with typed arrays
-   **Lazy computation** - Processing only on user action
-   **Image rendering** - Crisp-edges for pixel-perfect display

### Browser Compatibility

-   Chrome/Edge (last 2 versions)
-   Firefox (last 2 versions)
-   Safari (last 2 versions)
-   Mobile browsers (iOS Safari, Chrome Android)

## 🔧 Technical Details

### Algorithms Explained

**Floyd-Steinberg:**

```
        X   7/16
3/16  5/16  1/16
```

Distributes quantization error to neighboring pixels for smooth gradients.

**Atkinson:**

```
        X   1/8  1/8
1/8   1/8  1/8
      1/8
```

Lighter error diffusion (only 6/8 of error distributed) for artistic effect.

**Bayer Matrix:**
Uses pre-computed threshold matrices for ordered dithering. Fast and deterministic.

**Threshold:**
Simple random noise + threshold for quick, grainy results.

### Color Quantization

Uses Euclidean distance in RGB space to find closest palette color:

```
distance = √[(r₁-r₂)² + (g₁-g₂)² + (b₁-b₂)²]
```

### ASCII Conversion

Maps pixel brightness to character density:

-   Extracts brightness: `(R + G + B) / 3`
-   Maps to character: `charset[brightness / 255 * charset.length]`
-   Adjusts spacing based on font size

## 🎯 Use Cases

-   **Retro Art** - Create Game Boy or CGA-style graphics
-   **Print Optimization** - Prepare images for low-ink printing
-   **Web Aesthetics** - Generate unique backgrounds and textures
-   **ASCII Art** - Convert photos to terminal-friendly text art
-   **Creative Experimentation** - Explore different dithering algorithms

## 📄 Publishing to Your Website

### Option 1: Direct Upload

Upload `index.html` to your web server:

```bash
# Example using SCP
scp index.html user@yourserver.com:/var/www/html/dithering-studio.html
```

### Option 2: Integrate with Static Site

Copy the file into your static site directory:

```bash
# Jekyll
cp index.html ~/my-site/dithering-studio.html

# Hugo
cp index.html ~/my-site/static/tools/dithering-studio.html

# Next.js
cp index.html ~/my-site/public/dithering-studio.html
```

### Option 3: GitHub Pages

1. Create a new repository
2. Add `index.html` to the root
3. Enable GitHub Pages in settings
4. Access at `https://username.github.io/repo-name/`

## 🛠️ Customization

### Add New Algorithms

Add to the dithering engine section:

```javascript
function myCustomAlgorithm(imageData, palette) {
    // Your algorithm here
    return new ImageData(data, width, height);
}
```

### Add New Palettes

Extend the `PALETTES` object:

```javascript
PALETTES['my-palette'] = ['#color1', '#color2', ...];
```

### Modify Color Scheme

Update CSS custom properties:

```css
:root {
    --bg-primary: #your-color;
    --accent: #your-accent;
}
```

## 📝 License

This project is open source and available for personal and commercial use.

## 🤝 Contributing

Feel free to fork, modify, and extend this tool. Some ideas for enhancements:

-   GIF/animation support
-   Batch processing
-   URL parameter presets
-   Additional dithering algorithms
-   PWA offline capabilities
-   WebGL acceleration

## 🐛 Known Limitations

-   Very large images (>5MB) may be slow on mobile devices
-   ASCII mode on extremely high-resolution images may cause browser lag
-   Custom palettes limited to 16 colors
-   No undo/redo functionality (refresh to reset)

## 📚 Resources

-   [Dithering on Wikipedia](https://en.wikipedia.org/wiki/Dither)
-   [Floyd-Steinberg Algorithm](https://en.wikipedia.org/wiki/Floyd%E2%80%93Steinberg_dithering)
-   [Ordered Dithering](https://en.wikipedia.org/wiki/Ordered_dithering)

---

**Built with ❤️ and pixels**

Enjoy creating dithered art! 🎨⬛⬜
