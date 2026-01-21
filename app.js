// ==========================================
// DOS EMULATOR APPLICATION
// ==========================================

// Configuration
const CONFIG = {
    // Road Rash bundle
    bundleUrl: './games/roadrash.jsdos',
    gameName: 'Road Rash',
    containerId: 'dos-container'
};

// State management
let dosInstance = null;
let commandInterface = null;

// DOM Elements
const elements = {
    container: null,
    loadingOverlay: null,
    gameTitle: null,
    statusEmulator: null,
    statusGame: null,
    btnFullscreen: null,
    btnRestart: null,
    btnScreenshot: null
};

// ==========================================
// INITIALIZATION
// ==========================================

/**
 * Initialize the application when DOM is ready
 */
document.addEventListener('DOMContentLoaded', () => {
    console.log('🎮 DOS Emulator initializing...');

    // Cache DOM elements
    cacheElements();

    // Set up event listeners
    setupEventListeners();

    // Initialize the emulator
    initializeEmulator();
});

/**
 * Cache frequently used DOM elements
 */
function cacheElements() {
    elements.container = document.getElementById(CONFIG.containerId);
    elements.loadingOverlay = document.getElementById('loading-overlay');
    elements.gameTitle = document.getElementById('current-game-title');
    elements.statusEmulator = document.getElementById('status-emulator');
    elements.statusGame = document.getElementById('status-game');
    elements.btnFullscreen = document.getElementById('btn-fullscreen');
    elements.btnRestart = document.getElementById('btn-restart');
    elements.btnScreenshot = document.getElementById('btn-screenshot');

    // Verify critical elements exist
    if (!elements.container) {
        console.error('❌ DOS container element not found!');
        showError('Container element missing');
    }
}

/**
 * Set up event listeners for controls
 */
function setupEventListeners() {
    // Fullscreen button
    if (elements.btnFullscreen) {
        elements.btnFullscreen.addEventListener('click', toggleFullscreen);
    }

    // Restart button
    if (elements.btnRestart) {
        elements.btnRestart.addEventListener('click', restartGame);
    }

    // Screenshot button
    if (elements.btnScreenshot) {
        elements.btnScreenshot.addEventListener('click', takeScreenshot);
    }

    // Keyboard shortcuts
    document.addEventListener('keydown', handleKeyboardShortcuts);
}

// ==========================================
// EMULATOR MANAGEMENT
// ==========================================

/**
 * Initialize the js-dos emulator
 */
async function initializeEmulator() {
    try {
        updateStatus('emulator', 'Initializing...');
        updateStatus('game', 'Waiting...');
        updateLoadingText('Initializing DOS Emulator...');

        // Check if Dos is available
        if (typeof Dos === 'undefined') {
            throw new Error('js-dos library not loaded. Please check CDN connection.');
        }

        console.log('✅ js-dos library loaded');

        // Create Dos instance with configuration
        dosInstance = Dos(elements.container, {
            url: CONFIG.bundleUrl,
            // Additional options can be added here
        });

        console.log('✅ Dos instance created');
        updateStatus('emulator', 'Ready');

        // Wait for the command interface to be ready
        commandInterface = await dosInstance;

        console.log('✅ Command interface ready');
        updateStatus('game', 'Running');
        updateGameTitle(CONFIG.gameName);

        // Hide loading overlay after a short delay
        setTimeout(() => {
            hideLoadingOverlay();
        }, 1000);

        console.log('🎮 Game started successfully!');

    } catch (error) {
        console.error('❌ Emulator initialization failed:', error);
        showError(`Failed to initialize: ${error.message}`);
        updateStatus('emulator', 'Error');
        updateStatus('game', 'Failed');
    }
}

/**
 * Restart the game
 */
async function restartGame() {
    console.log('🔄 Restarting game...');

    try {
        // Show loading overlay
        showLoadingOverlay('Restarting game...');
        updateStatus('game', 'Restarting...');

        // If we have a command interface, try to restart gracefully
        if (commandInterface && commandInterface.exit) {
            await commandInterface.exit();
        }

        // Clear the container
        elements.container.innerHTML = '';

        // Reinitialize the emulator
        await initializeEmulator();

    } catch (error) {
        console.error('❌ Restart failed:', error);
        showError(`Restart failed: ${error.message}`);
        hideLoadingOverlay();
    }
}

// ==========================================
// UI CONTROLS
// ==========================================

/**
 * Toggle fullscreen mode
 */
function toggleFullscreen() {
    const gameWrapper = document.querySelector('.game-wrapper');

    if (!document.fullscreenElement) {
        // Enter fullscreen
        if (gameWrapper.requestFullscreen) {
            gameWrapper.requestFullscreen();
        } else if (gameWrapper.webkitRequestFullscreen) {
            gameWrapper.webkitRequestFullscreen();
        } else if (gameWrapper.msRequestFullscreen) {
            gameWrapper.msRequestFullscreen();
        }
        console.log('📺 Entering fullscreen');
    } else {
        // Exit fullscreen
        if (document.exitFullscreen) {
            document.exitFullscreen();
        } else if (document.webkitExitFullscreen) {
            document.webkitExitFullscreen();
        } else if (document.msExitFullscreen) {
            document.msExitFullscreen();
        }
        console.log('📺 Exiting fullscreen');
    }
}

/**
 * Take a screenshot of the game
 */
function takeScreenshot() {
    const canvas = elements.container.querySelector('canvas');

    if (!canvas) {
        console.warn('⚠️ No canvas element found for screenshot');
        return;
    }

    try {
        // Convert canvas to blob
        canvas.toBlob((blob) => {
            // Create download link
            const url = URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.download = `${CONFIG.gameName}-screenshot-${Date.now()}.png`;
            link.click();

            // Clean up
            URL.revokeObjectURL(url);

            console.log('📸 Screenshot saved');
        });
    } catch (error) {
        console.error('❌ Screenshot failed:', error);
    }
}

/**
 * Handle keyboard shortcuts
 */
function handleKeyboardShortcuts(event) {
    // Ctrl+F for fullscreen
    if (event.ctrlKey && event.key === 'f') {
        event.preventDefault();
        toggleFullscreen();
    }

    // Ctrl+R for restart (override default browser refresh)
    if (event.ctrlKey && event.key === 'r') {
        event.preventDefault();
        if (confirm('Restart the game? Any unsaved progress will be lost.')) {
            restartGame();
        }
    }
}

// ==========================================
// UI UPDATES
// ==========================================

/**
 * Update status indicator
 */
function updateStatus(type, message) {
    const statusElement = type === 'emulator' ? elements.statusEmulator : elements.statusGame;
    if (statusElement) {
        statusElement.textContent = message;

        // Update status dot
        const statusDot = statusElement.closest('.status-item').querySelector('.status-dot');
        if (statusDot) {
            if (message.toLowerCase().includes('ready') || message.toLowerCase().includes('running')) {
                statusDot.classList.add('status-active');
            } else {
                statusDot.classList.remove('status-active');
            }
        }
    }
}

/**
 * Update game title
 */
function updateGameTitle(title) {
    if (elements.gameTitle) {
        elements.gameTitle.textContent = title;
    }
}

/**
 * Update loading overlay text
 */
function updateLoadingText(text, subtext = 'Please wait...') {
    const loadingText = document.querySelector('.loading-text');
    const loadingSubtext = document.querySelector('.loading-subtext');

    if (loadingText) loadingText.textContent = text;
    if (loadingSubtext) loadingSubtext.textContent = subtext;
}

/**
 * Show loading overlay
 */
function showLoadingOverlay(text = 'Loading...') {
    if (elements.loadingOverlay) {
        updateLoadingText(text);
        elements.loadingOverlay.classList.remove('hidden');
    }
}

/**
 * Hide loading overlay
 */
function hideLoadingOverlay() {
    if (elements.loadingOverlay) {
        elements.loadingOverlay.classList.add('hidden');
    }
}

/**
 * Show error message
 */
function showError(message) {
    updateLoadingText('Error', message);

    // Keep the loading overlay visible to show the error
    if (elements.loadingOverlay) {
        elements.loadingOverlay.style.background = 'linear-gradient(135deg, #1a0a0a 0%, #3a1a1a 100%)';
    }
}

// ==========================================
// UTILITY FUNCTIONS
// ==========================================

/**
 * Log system information
 */
function logSystemInfo() {
    console.log('='.repeat(50));
    console.log('DOS EMULATOR - System Information');
    console.log('='.repeat(50));
    console.log(`Browser: ${navigator.userAgent}`);
    console.log(`WebAssembly Support: ${typeof WebAssembly !== 'undefined'}`);
    console.log(`js-dos Version: ${typeof Dos !== 'undefined' ? 'Loaded' : 'Not loaded'}`);
    console.log(`Game Bundle: ${CONFIG.bundleUrl}`);
    console.log('='.repeat(50));
}

// Log system info on load
logSystemInfo();

// ==========================================
// EXPORT FOR DEBUGGING
// ==========================================

// Make functions available in console for debugging
window.dosEmulator = {
    restart: restartGame,
    fullscreen: toggleFullscreen,
    screenshot: takeScreenshot,
    getInstance: () => dosInstance,
    getCommandInterface: () => commandInterface
};

console.log('💡 Debug commands available via window.dosEmulator');
