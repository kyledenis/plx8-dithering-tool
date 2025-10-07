// Dithering algorithms for PXL8 Dithering Tool

import { state } from "./state.js";
import { findClosestColor, distributeError } from "./utils.js";

export function floydSteinberg(imageData, palette) {
    const data = new Uint8ClampedArray(imageData.data);
    const width = imageData.width;
    const height = imageData.height;
    const strength = state.settings.strength / 100;

    for (let y = 0; y < height; y++) {
        for (let x = 0; x < width; x++) {
            const idx = (y * width + x) * 4;
            const oldR = data[idx],
                oldG = data[idx + 1],
                oldB = data[idx + 2];
            const newColor = findClosestColor(oldR, oldG, oldB, palette);
            data[idx] = newColor.r;
            data[idx + 1] = newColor.g;
            data[idx + 2] = newColor.b;

            const errR = (oldR - newColor.r) * strength;
            const errG = (oldG - newColor.g) * strength;
            const errB = (oldB - newColor.b) * strength;

            distributeError(data, width, height, x, y, errR, errG, errB, [
                [1, 0, 7 / 16],
                [-1, 1, 3 / 16],
                [0, 1, 5 / 16],
                [1, 1, 1 / 16],
            ]);
        }
    }
    return new ImageData(data, width, height);
}

export function atkinson(imageData, palette) {
    const data = new Uint8ClampedArray(imageData.data);
    const width = imageData.width,
        height = imageData.height;
    const strength = state.settings.strength / 100;

    for (let y = 0; y < height; y++) {
        for (let x = 0; x < width; x++) {
            const idx = (y * width + x) * 4;
            const oldR = data[idx],
                oldG = data[idx + 1],
                oldB = data[idx + 2];
            const newColor = findClosestColor(oldR, oldG, oldB, palette);
            data[idx] = newColor.r;
            data[idx + 1] = newColor.g;
            data[idx + 2] = newColor.b;

            const errR = ((oldR - newColor.r) * strength) / 8;
            const errG = ((oldG - newColor.g) * strength) / 8;
            const errB = ((oldB - newColor.b) * strength) / 8;

            distributeError(data, width, height, x, y, errR, errG, errB, [
                [1, 0, 1],
                [2, 0, 1],
                [-1, 1, 1],
                [0, 1, 1],
                [1, 1, 1],
                [0, 2, 1],
            ]);
        }
    }
    return new ImageData(data, width, height);
}

export function bayerDithering(imageData, palette, matrixSize) {
    const data = new Uint8ClampedArray(imageData.data);
    const width = imageData.width,
        height = imageData.height;

    const bayerMatrices = {
        2: [
            [0, 2],
            [3, 1],
        ],
        4: [
            [0, 8, 2, 10],
            [12, 4, 14, 6],
            [3, 11, 1, 9],
            [15, 7, 13, 5],
        ],
        8: [
            [0, 32, 8, 40, 2, 34, 10, 42],
            [48, 16, 56, 24, 50, 18, 58, 26],
            [12, 44, 4, 36, 14, 46, 6, 38],
            [60, 28, 52, 20, 62, 30, 54, 22],
            [3, 35, 11, 43, 1, 33, 9, 41],
            [51, 19, 59, 27, 49, 17, 57, 25],
            [15, 47, 7, 39, 13, 45, 5, 37],
            [63, 31, 55, 23, 61, 29, 53, 21],
        ],
    };

    const matrix = bayerMatrices[matrixSize];
    const matrixMax = matrixSize * matrixSize;

    for (let y = 0; y < height; y++) {
        for (let x = 0; x < width; x++) {
            const idx = (y * width + x) * 4;
            const threshold =
                (matrix[y % matrixSize][x % matrixSize] / matrixMax - 0.5) *
                state.settings.strength;
            const r = Math.min(255, Math.max(0, data[idx] + threshold));
            const g = Math.min(255, Math.max(0, data[idx + 1] + threshold));
            const b = Math.min(255, Math.max(0, data[idx + 2] + threshold));
            const newColor = findClosestColor(r, g, b, palette);
            data[idx] = newColor.r;
            data[idx + 1] = newColor.g;
            data[idx + 2] = newColor.b;
        }
    }
    return new ImageData(data, width, height);
}

export function thresholdDithering(imageData, palette) {
    const data = new Uint8ClampedArray(imageData.data);
    for (let i = 0; i < data.length; i += 4) {
        const gray = (data[i] + data[i + 1] + data[i + 2]) / 3;
        const value =
            gray + (Math.random() - 0.5) * state.settings.strength * 2;
        const newColor = findClosestColor(value, value, value, palette);
        data[i] = newColor.r;
        data[i + 1] = newColor.g;
        data[i + 2] = newColor.b;
    }
    return new ImageData(data, imageData.width, imageData.height);
}

// Pattern-based dithering - creates textured dithering effects
export function patternDithering(imageData, palette, patternType = "mixed") {
    const data = new Uint8ClampedArray(imageData.data);
    const width = imageData.width;
    const height = imageData.height;

    // Define pattern functions
    const patterns = {
        horizontal: (x, y, brightness) => {
            const lineSpacing = Math.max(
                2,
                Math.floor((1 - brightness / 255) * 8),
            );
            return y % lineSpacing < lineSpacing / 2;
        },
        vertical: (x, y, brightness) => {
            const lineSpacing = Math.max(
                2,
                Math.floor((1 - brightness / 255) * 8),
            );
            return x % lineSpacing < lineSpacing / 2;
        },
        checkerboard: (x, y, brightness) => {
            const size = Math.max(2, Math.floor((1 - brightness / 255) * 6));
            return (Math.floor(x / size) + Math.floor(y / size)) % 2 === 0;
        },
        dots: (x, y, brightness) => {
            const spacing = Math.max(
                3,
                Math.floor((1 - brightness / 255) * 10),
            );
            const centerX = x % spacing === Math.floor(spacing / 2);
            const centerY = y % spacing === Math.floor(spacing / 2);
            return centerX && centerY;
        },
        crosshatch: (x, y, brightness) => {
            const spacing = Math.max(3, Math.floor((1 - brightness / 255) * 8));
            return x % spacing === 0 || y % spacing === 0;
        },
        diagonal: (x, y, brightness) => {
            const spacing = Math.max(2, Math.floor((1 - brightness / 255) * 8));
            return (x + y) % spacing < spacing / 2;
        },
        mixed: (x, y, brightness) => {
            // Use different patterns based on brightness levels
            if (brightness > 200) return patterns.horizontal(x, y, brightness);
            if (brightness > 150) return patterns.dots(x, y, brightness);
            if (brightness > 100)
                return patterns.checkerboard(x, y, brightness);
            if (brightness > 50) return patterns.diagonal(x, y, brightness);
            return patterns.crosshatch(x, y, brightness);
        },
    };

    const pattern = patterns[patternType] || patterns.mixed;

    for (let y = 0; y < height; y++) {
        for (let x = 0; x < width; x++) {
            const idx = (y * width + x) * 4;
            const brightness = (data[idx] + data[idx + 1] + data[idx + 2]) / 3;

            // Determine if this pixel should be dark or light based on pattern
            const shouldBeDark = pattern(x, y, brightness);

            // Apply brightness threshold with pattern
            const threshold = shouldBeDark ? brightness + 30 : brightness - 30;
            const newColor = findClosestColor(
                threshold,
                threshold,
                threshold,
                palette,
            );

            data[idx] = newColor.r;
            data[idx + 1] = newColor.g;
            data[idx + 2] = newColor.b;
        }
    }

    return new ImageData(data, width, height);
}
