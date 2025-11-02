// js/breathingGame.js

const gameCanvas = document.getElementById('gameCanvas');
const gameCtx = gameCanvas.getContext('2d');

// Game constants
const SHAPE_WIDTH = 50;
const SHAPE_HEIGHT = 50;
const SHAPE_COLOR = 'blue';
const GAME_SPEED_RISE = 2;
const GAME_SPEED_FALL = 1; // Slower fall for a gentler experience
const BOTTOM_PADDING = 10; // Keep shape from hitting absolute bottom

// Game state
let shapeY = gameCanvas.height - SHAPE_HEIGHT - BOTTOM_PADDING; // Start at the bottom
let isExhaling = false; // Controlled by main.js based on breath detection

// --- Game Drawing ---
function clearCanvas() {
    gameCtx.clearRect(0, 0, gameCanvas.width, gameCanvas.height);
}

function drawShape() {
    gameCtx.fillStyle = SHAPE_COLOR;
    // Draw a simple rectangle for now. Can be changed to a circle or image later.
    gameCtx.fillRect((gameCanvas.width - SHAPE_WIDTH) / 2, shapeY, SHAPE_WIDTH, SHAPE_HEIGHT);
}

// --- Game Update ---
function updateGame() {
    if (isExhaling) {
        // Move shape up, but not beyond the top
        shapeY -= GAME_SPEED_RISE;
        if (shapeY < 0) {
            shapeY = 0;
        }
    } else {
        // Move shape down, but not beyond the bottom
        shapeY += GAME_SPEED_FALL;
        if (shapeY > gameCanvas.height - SHAPE_HEIGHT - BOTTOM_PADDING) {
            shapeY = gameCanvas.height - SHAPE_HEIGHT - BOTTOM_PADDING;
        }
    }
}

// --- Game Loop ---
function gameLoop() {
    clearCanvas();
    updateGame();
    drawShape();
    requestAnimationFrame(gameLoop); // For smooth animation
}

// --- Public functions to be called from main.js ---
function startGame() {
    // Reset state if needed (though `shapeY` and `isExhaling` are already initialized)
    shapeY = gameCanvas.height - SHAPE_HEIGHT - BOTTOM_PADDING;
    isExhaling = false;
    // Start the animation loop if it's the first time or if it was stopped
    // For now, we assume it's called once. If start/stop functionality for the game loop itself
    // is needed, this part would need more robust handling.
    console.log("Breathing game started!"); // For debugging
    // The gameLoop will be started from main.js after breathing detection starts.
}

function setExhaling(status) {
    isExhaling = status;
}

// Expose functions to be used by other scripts (like main.js)
// This is a simple way; can be improved with modules if project grows
window.breathingGame = {
    startGame: startGame,
    setExhaling: setExhaling,
    gameLoop: gameLoop // Expose gameLoop to be started from main.js
};
