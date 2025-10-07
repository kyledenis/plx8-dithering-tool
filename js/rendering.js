// Rendering functions for PXL8 Dithering Tool

import { state, CHAR_SETS } from "./state.js";

export function renderHalftone(imageData) {
    const data = imageData.data;
    const width = imageData.width,
        height = imageData.height;
    const dotSizeInput = document.getElementById("halftoneDotSize");
    const dotSize = dotSizeInput ? parseInt(dotSizeInput.value) : 8;

    state.outputCtx.fillStyle = "#ffffff";
    state.outputCtx.fillRect(0, 0, width, height);

    for (let y = 0; y < height; y += dotSize) {
        for (let x = 0; x < width; x += dotSize) {
            const idx = (y * width + x) * 4;
            const brightness = (data[idx] + data[idx + 1] + data[idx + 2]) / 3;
            const radius = ((255 - brightness) / 255) * (dotSize / 2);
            if (radius > 0.5) {
                state.outputCtx.fillStyle = `rgb(${data[idx]}, ${
                    data[idx + 1]
                }, ${data[idx + 2]})`;
                state.outputCtx.beginPath();
                state.outputCtx.arc(
                    x + dotSize / 2,
                    y + dotSize / 2,
                    radius,
                    0,
                    Math.PI * 2,
                );
                state.outputCtx.fill();
            }
        }
    }
}

export function renderStipple(imageData) {
    const data = imageData.data;
    const width = imageData.width,
        height = imageData.height;

    const isAdaptive =
        document.getElementById("stippleAdaptive")?.checked || false;
    const manualDotSize = parseInt(
        document.getElementById("stippleDotSize")?.value || 2,
    );
    const spacing = parseInt(
        document.getElementById("stippleSpacing")?.value || 4,
    );
    const density =
        parseInt(document.getElementById("stippleDensity")?.value || 100) / 100;

    state.outputCtx.fillStyle = "#ffffff";
    state.outputCtx.fillRect(0, 0, width, height);

    for (let y = 0; y < height; y += spacing) {
        for (let x = 0; x < width; x += spacing) {
            const idx = (y * width + x) * 4;
            const brightness = (data[idx] + data[idx + 1] + data[idx + 2]) / 3;
            const probability = ((255 - brightness) / 255) * density;

            if (Math.random() < probability) {
                // Calculate adaptive dot size based on brightness
                let dotSize;
                if (isAdaptive) {
                    // Darker areas get larger dots, lighter areas get smaller dots
                    const normalizedBrightness = brightness / 255;
                    const minDot = 0.5;
                    const maxDot = spacing * 0.6;
                    dotSize =
                        minDot + (1 - normalizedBrightness) * (maxDot - minDot);
                } else {
                    dotSize = manualDotSize;
                }

                state.outputCtx.fillStyle = `rgb(${data[idx]}, ${
                    data[idx + 1]
                }, ${data[idx + 2]})`;

                // Draw circular dots for more organic look
                state.outputCtx.beginPath();
                state.outputCtx.arc(
                    x + Math.random() * spacing - spacing / 2,
                    y + Math.random() * spacing - spacing / 2,
                    dotSize / 2,
                    0,
                    Math.PI * 2,
                );
                state.outputCtx.fill();
            }
        }
    }
}

export function renderASCII(imageData) {
    const data = imageData.data;
    const width = imageData.width,
        height = imageData.height;
    let charset = CHAR_SETS[state.settings.charSet] || CHAR_SETS.standard;
    let ascii = "";
    const fontSize = state.settings.fontSize;
    const stepX = Math.max(1, Math.floor(fontSize * 0.6));
    const stepY = fontSize;

    for (let y = 0; y < height; y += stepY) {
        for (let x = 0; x < width; x += stepX) {
            const idx = (y * width + x) * 4;
            const brightness = (data[idx] + data[idx + 1] + data[idx + 2]) / 3;
            const charIndex = Math.floor(
                (brightness / 255) * (charset.length - 1),
            );
            ascii += charset[charset.length - 1 - charIndex];
        }
        ascii += "\n";
    }

    const output = document.getElementById("asciiOutput");
    output.textContent = ascii;
    output.style.fontSize = fontSize + "px";
    output.style.lineHeight = fontSize + "px";
}

