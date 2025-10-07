// ASCII Art Loader for PXL8
// Loads ASCII art from external files

export async function loadASCIIArt(filename) {
    try {
        const response = await fetch(`/ascii-art/${filename}`);
        if (!response.ok) {
            throw new Error(`Failed to load ASCII art: ${filename}`);
        }
        return await response.text();
    } catch (error) {
        console.error("Error loading ASCII art:", error);
        return "";
    }
}

export async function setASCIILogo(elementSelector, filename) {
    const art = await loadASCIIArt(filename);
    const element = document.querySelector(elementSelector);
    if (element && art) {
        element.textContent = art;
    }
}
