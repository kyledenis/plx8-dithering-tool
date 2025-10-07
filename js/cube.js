// 3D Rotating Wireframe Cube for PXL8
// ASCII-style rendering using canvas with performance optimizations

export class WireframeCube {
    constructor(canvasId, size = 120) {
        this.canvas = document.getElementById(canvasId);
        this.ctx = this.canvas.getContext("2d", {
            alpha: true,
            desynchronized: true,
        });
        this.size = size;
        this.angleX = 0;
        this.angleY = 0;
        this.angleZ = 0;
        this.rotationSpeed = 0.006; // Faster rotation
        this.glitchTimer = 0;
        this.glitchActive = false;

        // Cube vertices (8 corners)
        this.vertices = [
            [-1, -1, -1],
            [1, -1, -1],
            [1, 1, -1],
            [-1, 1, -1], // front
            [-1, -1, 1],
            [1, -1, 1],
            [1, 1, 1],
            [-1, 1, 1], // back
        ];

        // Edges connecting vertices
        this.edges = [
            [0, 1],
            [1, 2],
            [2, 3],
            [3, 0], // front face
            [4, 5],
            [5, 6],
            [6, 7],
            [7, 4], // back face
            [0, 4],
            [1, 5],
            [2, 6],
            [3, 7], // connecting edges
        ];

        this.setupCanvas();
        this.animate();
    }

    setupCanvas() {
        // Larger canvas for retro ASCII-style cube
        this.canvas.width = 350;
        this.canvas.height = 350;
        this.canvas.style.width = "350px";
        this.canvas.style.height = "350px";

        // Disable smoothing for pixelated ASCII look
        this.ctx.imageSmoothingEnabled = false;
    }

    rotateX(point, angle) {
        const [x, y, z] = point;
        const cos = Math.cos(angle);
        const sin = Math.sin(angle);
        return [x, y * cos - z * sin, y * sin + z * cos];
    }

    rotateY(point, angle) {
        const [x, y, z] = point;
        const cos = Math.cos(angle);
        const sin = Math.sin(angle);
        return [x * cos + z * sin, y, -x * sin + z * cos];
    }

    rotateZ(point, angle) {
        const [x, y, z] = point;
        const cos = Math.cos(angle);
        const sin = Math.sin(angle);
        return [x * cos - y * sin, x * sin + y * cos, z];
    }

    project(point) {
        const scale = 100 / (4 + point[2]); // Even larger cube
        const x = point[0] * scale + this.canvas.width / 2;
        const y = point[1] * scale + this.canvas.height / 2;
        return [x, y];
    }

    drawASCIILine(x1, y1, x2, y2) {
        // Draw line using ASCII-style dots/blocks
        const dx = x2 - x1;
        const dy = y2 - y1;
        const steps = Math.max(Math.abs(dx), Math.abs(dy));
        const xStep = dx / steps;
        const yStep = dy / steps;

        this.ctx.fillStyle = "#00ff00";
        this.ctx.font = "8px monospace";

        // Draw ASCII blocks along the line
        for (let i = 0; i <= steps; i += 3) {
            const x = x1 + xStep * i;
            const y = y1 + yStep * i;
            this.ctx.fillText("█", x - 4, y + 4);
        }
    }

    applyGlitch() {
        // Random glitch effect
        this.glitchTimer++;
        if (this.glitchTimer > 60 && Math.random() > 0.98) {
            this.glitchActive = true;
            this.glitchTimer = 0;
        }

        if (this.glitchActive) {
            // Horizontal displacement glitch
            const imageData = this.ctx.getImageData(
                0,
                0,
                this.canvas.width,
                this.canvas.height,
            );
            const pixels = imageData.data;

            // Random scanline shifts
            for (let i = 0; i < 5; i++) {
                const y = Math.floor(Math.random() * this.canvas.height);
                const offset = Math.floor((Math.random() - 0.5) * 20);

                // Shift row
                for (let x = 0; x < this.canvas.width; x++) {
                    const srcIdx = (y * this.canvas.width + x) * 4;
                    const destX =
                        (x + offset + this.canvas.width) % this.canvas.width;
                    const destIdx = (y * this.canvas.width + destX) * 4;

                    // Swap pixels
                    for (let c = 0; c < 4; c++) {
                        const temp = pixels[srcIdx + c];
                        pixels[srcIdx + c] = pixels[destIdx + c];
                        pixels[destIdx + c] = temp;
                    }
                }
            }

            this.ctx.putImageData(imageData, 0, 0);
            this.glitchActive = false;
        }
    }

    render() {
        // Clear canvas with transparency
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        // Rotate and project vertices
        const rotatedVertices = this.vertices.map((v) => {
            let point = this.rotateX(v, this.angleX);
            point = this.rotateY(point, this.angleY);
            point = this.rotateZ(point, this.angleZ);
            return this.project(point);
        });

        // Draw edges with ASCII blocks
        this.ctx.shadowBlur = 10;
        this.ctx.shadowColor = "#00ff00";

        this.edges.forEach((edge) => {
            const [start, end] = edge;
            const [x1, y1] = rotatedVertices[start];
            const [x2, y2] = rotatedVertices[end];

            this.drawASCIILine(x1, y1, x2, y2);
        });

        // Draw vertices as ASCII characters
        this.ctx.fillStyle = "#00ff00";
        this.ctx.font = "bold 12px monospace";
        this.ctx.shadowBlur = 15;

        rotatedVertices.forEach(([x, y]) => {
            this.ctx.fillText("●", x - 6, y + 4);
        });

        // Reset shadow
        this.ctx.shadowBlur = 0;

        // Apply glitch effect occasionally
        this.applyGlitch();
    }

    animate() {
        this.angleX += this.rotationSpeed * 1.2;
        this.angleY += this.rotationSpeed;
        this.angleZ += this.rotationSpeed * 0.8;

        this.render();

        this.animationFrame = requestAnimationFrame(() => this.animate());
    }

    destroy() {
        // Stop animation
        if (this.animationFrame) {
            cancelAnimationFrame(this.animationFrame);
        }
    }
}
