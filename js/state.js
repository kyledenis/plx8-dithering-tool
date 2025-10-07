// State management and constants for PXL8 Dithering Tool

export const DEFAULT_SETTINGS = {
    outputMode: "image",
    algorithm: "floyd-steinberg",
    palette: "bw",
    strength: 100,
    brightness: 0,
    contrast: 100,
    threshold: 127,
    invert: false,
    autoScale: true,
    charSet: "standard",
    fontSize: 8,
    imageScale: 1.0, // 1.0 = 100%
    patternType: "mixed", // For pattern dithering
};

export const state = {
    originalImage: null,
    originalCanvas: null,
    originalCtx: null,
    outputCanvas: null,
    outputCtx: null,
    currentImageData: null,
    debounceTimer: null,
    settings: { ...DEFAULT_SETTINGS },
};

export const PALETTES = {
    bw: ["#000000", "#ffffff"],
    "gray-4": ["#000000", "#555555", "#aaaaaa", "#ffffff"],
    "gray-8": [
        "#000000",
        "#242424",
        "#484848",
        "#6d6d6d",
        "#929292",
        "#b6b6b6",
        "#dbdbdb",
        "#ffffff",
    ],
    "gray-16": Array.from({ length: 16 }, (_, i) => {
        const val = Math.floor((i * 255) / 15);
        return `#${val.toString(16).padStart(2, "0").repeat(3)}`;
    }),
    gameboy: ["#0f380f", "#306230", "#8bac0f", "#9bbc0f"],
    cga: [
        "#000000",
        "#0000aa",
        "#00aa00",
        "#00aaaa",
        "#aa0000",
        "#aa00aa",
        "#aa5500",
        "#aaaaaa",
        "#555555",
        "#5555ff",
        "#55ff55",
        "#55ffff",
        "#ff5555",
        "#ff55ff",
        "#ffff55",
        "#ffffff",
    ],
};

export const CHAR_SETS = {
    standard: "@%#*+=-:. ",
    blocks: "█▓▒░ ",
    binary: "01",
    braille: "⠀⠁⠂⠃⠄⠅⠆⠇⠈⠉⠊⠋⠌⠍⠎⠏",
    dots: "●◉○◌·ꞏ˙  ",
};
