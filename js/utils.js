// Utility functions for PXL8 Dithering Tool

import { state, PALETTES } from "./state.js";

export function adjustImage(imageData) {
    const data = new Uint8ClampedArray(imageData.data);
    const brightness = state.settings.brightness;
    const contrast = state.settings.contrast / 100;

    for (let i = 0; i < data.length; i += 4) {
        data[i] = (data[i] - 128) * contrast + 128 + brightness;
        data[i + 1] = (data[i + 1] - 128) * contrast + 128 + brightness;
        data[i + 2] = (data[i + 2] - 128) * contrast + 128 + brightness;
    }

    return new ImageData(data, imageData.width, imageData.height);
}

export function getPalette() {
    return PALETTES[state.settings.palette].map(hexToRgb);
}

export function hexToRgb(hex) {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result
        ? {
              r: parseInt(result[1], 16),
              g: parseInt(result[2], 16),
              b: parseInt(result[3], 16),
          }
        : null;
}

export function findClosestColor(r, g, b, palette) {
    let minDist = Infinity;
    let closest = palette[0];
    for (let color of palette) {
        const dist = Math.sqrt(
            Math.pow(r - color.r, 2) +
                Math.pow(g - color.g, 2) +
                Math.pow(b - color.b, 2),
        );
        if (dist < minDist) {
            minDist = dist;
            closest = color;
        }
    }
    return closest;
}

export function invertColors(imageData) {
    const data = new Uint8ClampedArray(imageData.data);
    for (let i = 0; i < data.length; i += 4) {
        data[i] = 255 - data[i];
        data[i + 1] = 255 - data[i + 1];
        data[i + 2] = 255 - data[i + 2];
    }
    return new ImageData(data, imageData.width, imageData.height);
}

export function distributeError(
    data,
    width,
    height,
    x,
    y,
    errR,
    errG,
    errB,
    pattern,
) {
    for (let [dx, dy, factor] of pattern) {
        const nx = x + dx,
            ny = y + dy;
        if (nx >= 0 && nx < width && ny >= 0 && ny < height) {
            const idx = (ny * width + nx) * 4;
            data[idx] = Math.min(255, Math.max(0, data[idx] + errR * factor));
            data[idx + 1] = Math.min(
                255,
                Math.max(0, data[idx + 1] + errG * factor),
            );
            data[idx + 2] = Math.min(
                255,
                Math.max(0, data[idx + 2] + errB * factor),
            );
        }
    }
}

