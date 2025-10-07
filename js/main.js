// Main initialization and orchestration for PXL8 Dithering Tool

import { state } from "./state.js";
import { setupEventListeners } from "./ui.js";
import { adjustImage, getPalette, invertColors } from "./utils.js";
import {
    floydSteinberg,
    atkinson,
    bayerDithering,
    thresholdDithering,
    patternDithering,
} from "./dithering.js";
import { renderHalftone, renderStipple, renderASCII } from "./rendering.js";
import { showLoading } from "./loading.js";

export function init() {
    state.originalCanvas = document.getElementById("originalCanvas");
    state.originalCtx = state.originalCanvas.getContext("2d", {
        willReadFrequently: true,
    });
    state.outputCanvas = document.getElementById("outputCanvas");
    state.outputCtx = state.outputCanvas.getContext("2d", {
        willReadFrequently: true,
    });
    setupEventListeners();
}

export function applyDitheringDebounced() {
    if (!state.currentImageData) return;
    if (state.debounceTimer) clearTimeout(state.debounceTimer);
    state.debounceTimer = setTimeout(applyDithering, 150);
}

export function applyDithering() {
    if (!state.currentImageData) return;
    showLoading(true);

    setTimeout(() => {
        try {
            let imageData = adjustImage(state.currentImageData);
            const palette = getPalette();
            const algorithm = state.settings.algorithm;
            let ditheredData;

            if (algorithm === "floyd-steinberg")
                ditheredData = floydSteinberg(imageData, palette);
            else if (algorithm === "atkinson")
                ditheredData = atkinson(imageData, palette);
            else if (algorithm.startsWith("bayer")) {
                const size = parseInt(algorithm.split("-")[1].split("x")[0]);
                ditheredData = bayerDithering(imageData, palette, size);
            } else if (algorithm === "threshold")
                ditheredData = thresholdDithering(imageData, palette);

            if (state.settings.invert)
                ditheredData = invertColors(ditheredData);

            if (state.settings.outputMode === "image") {
                state.outputCtx.putImageData(ditheredData, 0, 0);
                document.getElementById("outputCanvas").style.display = "block";
                document.getElementById("asciiOutput").style.display = "none";
            } else if (state.settings.outputMode === "pattern") {
                // Pattern dithering mode
                const patternType = state.settings.patternType || "mixed";
                const patternData = patternDithering(
                    imageData,
                    palette,
                    patternType,
                );
                if (state.settings.invert) {
                    const invertedPattern = invertColors(patternData);
                    state.outputCtx.putImageData(invertedPattern, 0, 0);
                } else {
                    state.outputCtx.putImageData(patternData, 0, 0);
                }
                document.getElementById("outputCanvas").style.display = "block";
                document.getElementById("asciiOutput").style.display = "none";
            } else if (state.settings.outputMode === "halftone") {
                renderHalftone(imageData);
                document.getElementById("outputCanvas").style.display = "block";
                document.getElementById("asciiOutput").style.display = "none";
            } else if (state.settings.outputMode === "stipple") {
                renderStipple(imageData);
                document.getElementById("outputCanvas").style.display = "block";
                document.getElementById("asciiOutput").style.display = "none";
            } else {
                renderASCII(imageData);
                document.getElementById("outputCanvas").style.display = "none";
                document.getElementById("asciiOutput").style.display = "block";
            }
        } finally {
            showLoading(false);
        }
    }, 50);
}

window.addEventListener("DOMContentLoaded", init);
