// Loading animation (Snake game) for PXL8 Dithering Tool

let snakeInterval = null;
const snakeGrid = 15; // 15x15 grid
let snakeBody = [
    [7, 7],
    [7, 6],
    [7, 5],
];
let snakeDir = [0, 1]; // moving right
let food = [7, 12];

export function showLoading(show) {
    const spinner = document.getElementById("loadingSpinner");
    spinner.style.display = show ? "block" : "none";

    if (show) {
        // Reset snake
        snakeBody = [
            [7, 7],
            [7, 6],
            [7, 5],
        ];
        snakeDir = [0, 1];
        food = [
            Math.floor(Math.random() * snakeGrid),
            Math.floor(Math.random() * snakeGrid),
        ];

        // Start snake animation
        snakeInterval = setInterval(updateSnake, 150);
    } else {
        // Stop snake animation
        if (snakeInterval) {
            clearInterval(snakeInterval);
            snakeInterval = null;
        }
    }
}

function updateSnake() {
    // Move snake
    const head = snakeBody[0];
    const newHead = [
        (head[0] + snakeDir[0] + snakeGrid) % snakeGrid,
        (head[1] + snakeDir[1] + snakeGrid) % snakeGrid,
    ];

    // Check if eating food
    if (newHead[0] === food[0] && newHead[1] === food[1]) {
        snakeBody.unshift(newHead);
        // Generate new food
        food = [
            Math.floor(Math.random() * snakeGrid),
            Math.floor(Math.random() * snakeGrid),
        ];
        // Keep snake length reasonable
        if (snakeBody.length > 8) {
            snakeBody.pop();
        }
    } else {
        snakeBody.unshift(newHead);
        snakeBody.pop();
    }

    // Randomly change direction
    if (Math.random() < 0.3) {
        const dirs = [
            [0, 1],
            [1, 0],
            [0, -1],
            [-1, 0],
        ];
        snakeDir = dirs[Math.floor(Math.random() * dirs.length)];
    }

    renderSnake();
}

function renderSnake() {
    const game = document.getElementById("snakeGame");
    let grid = Array(snakeGrid)
        .fill()
        .map(() => Array(snakeGrid).fill(" "));

    // Draw border
    for (let i = 0; i < snakeGrid; i++) {
        grid[0][i] = "─";
        grid[snakeGrid - 1][i] = "─";
        grid[i][0] = "│";
        grid[i][snakeGrid - 1] = "│";
    }
    grid[0][0] = "┌";
    grid[0][snakeGrid - 1] = "┐";
    grid[snakeGrid - 1][0] = "└";
    grid[snakeGrid - 1][snakeGrid - 1] = "┘";

    // Draw food
    if (
        food[0] > 0 &&
        food[0] < snakeGrid - 1 &&
        food[1] > 0 &&
        food[1] < snakeGrid - 1
    ) {
        grid[food[0]][food[1]] = "◆";
    }

    // Draw snake
    for (let i = 0; i < snakeBody.length; i++) {
        const [y, x] = snakeBody[i];
        if (y > 0 && y < snakeGrid - 1 && x > 0 && x < snakeGrid - 1) {
            grid[y][x] = i === 0 ? "█" : "▓";
        }
    }

    game.textContent = grid.map((row) => row.join("")).join("\n");
}

