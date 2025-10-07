// UI event handlers and interactions for PXL8 Dithering Tool

import { state, DEFAULT_SETTINGS } from "./state.js";
import { applyDithering, applyDitheringDebounced } from "./main.js";

export function setupEventListeners() {
    const fileInput = document.getElementById("fileInput");
    const uploadZone = document.getElementById("uploadZone");

    fileInput.addEventListener("change", handleFileSelect);
    uploadZone.addEventListener("click", () => fileInput.click());
    uploadZone.addEventListener("dragover", (e) => {
        e.preventDefault();
        uploadZone.style.borderColor = "var(--accent)";
    });
    uploadZone.addEventListener("dragleave", () => {
        uploadZone.style.borderColor = "var(--border-dim)";
    });
    uploadZone.addEventListener("drop", handleDrop);

    document.getElementById("outputMode").addEventListener("change", (e) => {
        updateOutputMode(e);
        applyDitheringDebounced();
    });
    document.getElementById("algorithm").addEventListener("change", (e) => {
        state.settings.algorithm = e.target.value;
        applyDitheringDebounced();
    });
    document.getElementById("charSet").addEventListener("change", (e) => {
        state.settings.charSet = e.target.value;
        applyDitheringDebounced();
    });
    document.getElementById("palette").addEventListener("change", (e) => {
        state.settings.palette = e.target.value;
        applyDitheringDebounced();
    });
    document.getElementById("patternType").addEventListener("change", (e) => {
        state.settings.patternType = e.target.value;
        applyDitheringDebounced();
    });

    setupAdjustmentControl("strength", "strengthInput");
    setupAdjustmentControl("brightness", "brightnessInput");
    setupAdjustmentControl("contrast", "contrastInput");
    setupAdjustmentControl("threshold", "thresholdInput");
    setupAdjustmentControl("fontSize", "fontSizeInput");

    // Image scale control (requires re-preparing canvas)
    setupImageScaleControl("imageScale", "imageScaleInput");

    setupAdjustmentControl("halftoneDotSize", "halftoneDotSizeSlider");
    setupAdjustmentControl("stippleDotSize", "stippleDotSizeSlider");
    setupAdjustmentControl("stippleSpacing", "stippleSpacingSlider");
    setupAdjustmentControl("stippleDensity", "stippleDensitySlider");

    // Adaptive stipple toggle
    document
        .getElementById("stippleAdaptive")
        .addEventListener("change", (e) => {
            const isAdaptive = e.target.checked;
            const dotSizeRow = document.getElementById("stippleDotSizeRow");
            const dotSizeInput = document.getElementById("stippleDotSize");
            const dotSizeSlider = document.getElementById(
                "stippleDotSizeSlider",
            );

            if (isAdaptive) {
                dotSizeRow.style.opacity = "0.5";
                dotSizeInput.disabled = true;
                dotSizeSlider.disabled = true;
            } else {
                dotSizeRow.style.opacity = "1";
                dotSizeInput.disabled = false;
                dotSizeSlider.disabled = false;
            }

            applyDitheringDebounced();
        });

    document.getElementById("invert").addEventListener("change", (e) => {
        state.settings.invert = e.target.checked;
        applyDitheringDebounced();
    });
    document.getElementById("autoScale").addEventListener("change", (e) => {
        state.settings.autoScale = e.target.checked;
        if (state.originalImage) {
            prepareCanvas();
            applyDitheringDebounced();
        }
    });
    document
        .getElementById("resetBtn")
        .addEventListener("click", resetSettings);
    document
        .getElementById("downloadImage")
        .addEventListener("click", downloadImage);
    document
        .getElementById("downloadText")
        .addEventListener("click", downloadText);
    document.addEventListener("paste", handlePaste);
}

function setupAdjustmentControl(inputId, sliderId) {
    const input = document.getElementById(inputId);
    const slider = document.getElementById(sliderId);
    if (!input || !slider) return;

    input.addEventListener("input", (e) => {
        const value = parseFloat(e.target.value);
        if (!isNaN(value)) {
            slider.value = value;
            state.settings[inputId.replace("Input", "")] = value;
            applyDitheringDebounced();
        }
    });

    slider.addEventListener("input", (e) => {
        const value = parseFloat(e.target.value);
        input.value = value;
        state.settings[inputId.replace("Input", "")] = value;
        applyDitheringDebounced();
    });
}

// Setup image scale control (requires re-preparing canvas)
function setupImageScaleControl(sliderId, inputId) {
    const slider = document.getElementById(sliderId);
    const input = document.getElementById(inputId);

    if (!slider || !input) return;

    const handleScaleChange = (value) => {
        if (state.originalImage) {
            state.settings.imageScale = value / 100; // Convert to 0.1-1.0 range
            prepareCanvas();
            applyDitheringDebounced();
        }
    };

    input.addEventListener("input", (e) => {
        const value = parseFloat(e.target.value);
        if (!isNaN(value)) {
            slider.value = value;
            handleScaleChange(value);
        }
    });

    slider.addEventListener("input", (e) => {
        const value = parseFloat(e.target.value);
        input.value = value;
        handleScaleChange(value);
    });
}

function handleFileSelect(e) {
    const file = e.target.files[0];
    if (file && file.type.startsWith("image/")) loadImage(file);
}

function handleDrop(e) {
    e.preventDefault();
    e.currentTarget.style.borderColor = "var(--border-dim)";
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith("image/")) loadImage(file);
}

function handlePaste(e) {
    const items = e.clipboardData.items;
    for (let item of items) {
        if (item.type.startsWith("image/")) {
            loadImage(item.getAsFile());
            break;
        }
    }
}

function loadImage(file) {
    const reader = new FileReader();
    reader.onload = (e) => {
        const img = new Image();
        img.onload = () => {
            state.originalImage = img;
            prepareCanvas();
            document.getElementById("welcomeMessage").style.display = "none";
            document.getElementById("previewContainer").style.display = "block";
            applyDithering();
        };
        img.src = e.target.result;
    };
    reader.readAsDataURL(file);
}

export function prepareCanvas() {
    const img = state.originalImage;
    let width = img.width;
    let height = img.height;

    // Apply auto-scale first (for large images)
    if (state.settings.autoScale) {
        const maxDim = 1200;
        if (width > maxDim || height > maxDim) {
            const scale = maxDim / Math.max(width, height);
            width = Math.floor(width * scale);
            height = Math.floor(height * scale);
        }
    }

    // Apply user scale setting
    const userScale = state.settings.imageScale || 1.0;
    width = Math.floor(width * userScale);
    height = Math.floor(height * userScale);

    // Ensure minimum dimensions
    width = Math.max(width, 50);
    height = Math.max(height, 50);

    state.originalCanvas.width = width;
    state.originalCanvas.height = height;
    state.originalCtx.drawImage(img, 0, 0, width, height);

    state.outputCanvas.width = width;
    state.outputCanvas.height = height;

    state.currentImageData = state.originalCtx.getImageData(
        0,
        0,
        width,
        height,
    );
}

function updateOutputMode(e) {
    state.settings.outputMode = e.target.value;
    document.getElementById("asciiControls").style.display = "none";
    document.getElementById("halftoneControls").style.display = "none";
    document.getElementById("stippleControls").style.display = "none";
    document.getElementById("patternControls").style.display = "none";
    document.getElementById("downloadText").style.display = "none";

    if (e.target.value === "ascii") {
        document.getElementById("asciiControls").style.display = "block";
        document.getElementById("downloadText").style.display = "block";
    } else if (e.target.value === "halftone") {
        document.getElementById("halftoneControls").style.display = "block";
    } else if (e.target.value === "stipple") {
        document.getElementById("stippleControls").style.display = "block";
    } else if (e.target.value === "pattern") {
        document.getElementById("patternControls").style.display = "block";
    }
}

function resetSettings() {
    state.settings.strength = DEFAULT_SETTINGS.strength;
    state.settings.brightness = DEFAULT_SETTINGS.brightness;
    state.settings.contrast = DEFAULT_SETTINGS.contrast;
    state.settings.threshold = DEFAULT_SETTINGS.threshold;

    document.getElementById("strength").value = DEFAULT_SETTINGS.strength;
    document.getElementById("strengthInput").value = DEFAULT_SETTINGS.strength;
    document.getElementById("brightness").value = DEFAULT_SETTINGS.brightness;
    document.getElementById("brightnessInput").value =
        DEFAULT_SETTINGS.brightness;
    document.getElementById("contrast").value = DEFAULT_SETTINGS.contrast;
    document.getElementById("contrastInput").value = DEFAULT_SETTINGS.contrast;
    document.getElementById("threshold").value = DEFAULT_SETTINGS.threshold;
    document.getElementById("thresholdInput").value =
        DEFAULT_SETTINGS.threshold;

    if (state.currentImageData) applyDithering();
}

function downloadImage() {
    if (state.settings.outputMode === "ascii") {
        const ascii = document.getElementById("asciiOutput").textContent;
        const html = `<!DOCTYPE html><html><head><meta charset="UTF-8"><style>body{background:#000;color:#0f0;font-family:'Courier New',monospace;line-height:1;white-space:pre;padding:20px;}</style></head><body>${ascii}</body></html>`;
        const blob = new Blob([html], { type: "text/html" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "pxl8-ascii.html";
        a.click();
        URL.revokeObjectURL(url);
    } else {
        state.outputCanvas.toBlob((blob) => {
            const url = URL.createObjectURL(blob);
            const a = document.createElement("a");
            a.href = url;
            a.download = "pxl8-dithered.png";
            a.click();
            URL.revokeObjectURL(url);
        });
    }
}

function downloadText() {
    const ascii = document.getElementById("asciiOutput").textContent;
    const blob = new Blob([ascii], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "pxl8-ascii.txt";
    a.click();
    URL.revokeObjectURL(url);
}
