// Placeholder Sprites (Base64 encoded small colored rectangles)
const PLACEHOLDER_SPRITES = {
    player: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADIAAAAyBAMAAADsEZWCAAAAG1BMVEUAAAAzZjP///+ZzJn/AAD/mZn/zMz/////AP//4kc7AAAABXRSTlMAAAAAAMJrBrEAAABKSURBVDjLY2AYBaNg8AJGRkYQxcjICKUhACyHqoYRLoeqhwnVHDQAk0NVwwKXQ1XDiqoHHcDkUNWwo+pBBzA5VDUcqHrQAUbxAQQAiV4C4bB9Q8MAAAAASUVORK5CYII=',
    enemy: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAAUklEQVR42mNkYGD4z0BBYK/AyMjwr4GBgZGRkZGBkYHhP8N/BkYGRgZGBsb/DAyM/xkZGP//Z2RkYGBgYGRkZGRgZGD8z8DAyMDIwMjAyMDAwAAAqj4EgXCqr2QAAAAASUVORK5CYII=',
    enemy2: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAAUklEQVR42mNkYGD4z0BBYK/AyMjwr4GBgZGRkZGBkYHhP8N/BkYGRgZGBsb/DAyM/xkZGP//Z2RkYGBgYGRkZGRgZGD8z8DAyMDIwMjAyMDAwAAAqj4EgXCqr2QAAAAASUVORK5CYII=',
    bullet: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAGXRFWHRTb2Z0d2FyZQBBZG9iZSBJbWFnZVJlYWR5ccllPAAAAyJpVFh0WE1MOmNvbS5hZG9iZS54bXAAAAAAADw/eHBhY2tldCBiZWdpbj0i77u/IiBpZD0iVzVNME1wQ2VoaUh6cmVTek5UY3prYzlkIj8+IDx4OnhtcG1ldGEgeG1sbnM6eD0iYWRvYmU6bnM6bWV0YS8iIHg6eG1wdGs9IkFkb2JlIFhNUCBDb3JlIDUuMy1jMDExIDY2LjE0NTY2MSwgMjAxMi8wMi8wNi0xNDo1NjoyNyAgICAgICAgIj4gPHJkZjpSREYgeG1sbnM6cmRmPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5LzAyLzIyLXJkZi1zeW50YXgtbnMjIj4gPHJkZjpEZXNjcmlwdGlvbiByZGY6YWJvdXQ9IiIgeG1sbnM6eG1wPSJodHRwOi8vbnMuYWRvYmUuY29tL3hhcC8xLjAvIiB4bWxuczp4bXBNTT0iaHR0cDovL25zLmFkb2JlLmNvbS94YXAvMS4wL21tLyIgeG1sbnM6c3RSZWY9Imh0dHA6Ly9ucy5hZG9iZS5jb20veGFwLzEuMC9zVHlwZS9SZXNvdXJjZVJlZiMiIHhtcDpDcmVhdG9yVG9vbD0iQWRvYmUgUGhvdG9zaG9wIENTNiAoV2luZG93cykiIHhtcE1NOkluc3RhbmNlSUQ9InhtcC5paWQ6QjM3MUVBMzlERDYzMTFFQThDQTBBMkFBQzQ2NzkwRDYiIHhtcE1NOkRvY3VtZW50SUQ9InhtcC5kaWQ6QjM3MUVBM0FERDYzMTFFQThDQTBBMkFBQzQ2NzkwRDYiPiA8eG1wTU06RGVyaXZlZEZyb20gc3RSZWY6aW5zdGFuY2VJRD0ieG1wLmlpZDpCMzcxRUEzN0RENjMxMUVBOENBMEEyQUFDNDY3OTBENiIgc3RSZWY6ZG9jdW1lbnRJRD0ieG1wLmRpZDpCMzcxRUEzOERENjMxMUVBOENBMEEyQUFDNDY3OTBENiIvPiA8L3JkZjpEZXNjcmlwdGlvbj4gPC9yZGY6UkRGPiA8L3g6eG1wbWV0YT4gPD94cGFja2V0IGVuZD0iciI/PgH//v38+/r5+Pf29fTz8vHw7+7t7Ovq6ejn5uXk4+Lh4N/e3dzb2tnY19bV1NPS0dDPzs3My8rJyMfGxcTDwsHAv769vLu6ubi3trW0s7KxsK+urayrqqmop6alpKOioaCfnp2cm5qZmJeWlZSTkpGQj46NjIuKiYiHhoWEg4KBgH9+fXx7enl4d3Z1dHNycXBvbm1sa2ppaGdmZWRjYmFgX15dXFtaWVhXVlVUU1JRUE9OTUxLSklIR0ZFRENCQUA/Pj08Ozo5ODc2NTQzMjEwLy4tLCsqKSgnJiUkIyIhIB8eHRwbGhkYFxYVFBMSERAPDg0MCwoJCAcGBQQDAgEAACH5BAEAAAAALAAAAAAKAAoAAAIRhB2ZlxoMMxPAUU5K+HwxVgAAOw==',
    enemybullet: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAGXRFWHRTb2Z0d2FyZQBBZG9iZSBJbWFnZVJlYWR5ccllPAAAAyJpVFh0WE1MOmNvbS5hZG9iZS54bXAAAAAAADw/eHBhY2tldCBiZWdpbj0i77u/IiBpZD0iVzVNME1wQ2VoaUh6cmVTek5UY3prYzlkIj8+IDx4OnhtcG1ldGEgeG1sbnM6eD0iYWRvYmU6bnM6bWV0YS8iIHg6eG1wdGs9IkFkb2JlIFhNUCBDb3JlIDUuMy1jMDExIDY2LjE0NTY2MSwgMjAxMi8wMi8wNi0xNDo1NjoyNyAgICAgICAgIj4gPHJkZjpSREYgeG1sbnM6cmRmPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5LzAyLzIyLXJkZi1zeW50YXgtbnMjIj4gPHJkZjpEZXNjcmlwdGlvbiByZGY6YWJvdXQ9IiIgeG1sbnM6eG1wPSJodHRwOi8vbnMuYWRvYmUuY29tL3hhcC8xLjAvIiB4bWxuczp4bXBNTT0iaHR0cDovL25zLmFkb2JlLmNvbS94YXAvMS4wL21tLyIgeG1sbnM6c3RSZWY9Imh0dHA6Ly9ucy5hZG9iZS5jb20veGFwLzEuMC9zVHlwZS9SZXNvdXJjZVJlZiMiIHhtcDpDcmVhdG9yVG9vbD0iQWRvYmUgUGhvdG9zaG9wIENTNiAoV2luZG93cykiIHhtcE1NOkluc3RhbmNlSUQ9InhtcC5paWQ6QjM3MUVBMzlERDYzMTFFQThDQTBBMkFBQzQ2NzkwRDYiIHhtcE1NOkRvY3VtZW50SUQ9InhtcC5kaWQ6QjM3MUVBM0FERDYzMTFFQThDQTBBMkFBQzQ2NzkwRDYiPiA8eG1wTU06RGVyaXZlZEZyb20gc3RSZWY6aW5zdGFuY2VJRD0ieG1wLmlpZDpCMzcxRUEzN0RENjMxMUVBOENBMEEyQUFDNDY3OTBENiIgc3RSZWY6ZG9jdW1lbnRJRD0ieG1wLmRpZDpCMzcxRUEzOERENjMxMUVBOENBMEEyQUFDNDY3OTBENiIvPiA8L3JkZjpEZXNjcmlwdGlvbj4gPC9yZGY6UkRGPiA8L3g6eG1wbWV0YT4gPD94cGFja2V0IGVuZD0iciI/PgH//v38+/r5+Pf29fTz8vHw7+7t7Ovq6ejn5uXk4+Lh4N/e3dzb2tnY19bV1NPS0dDPzs3My8rJyMfGxcTDwsHAv769vLu6ubi3trW0s7KxsK+urayrqqmop6alpKOioaCfnp2cm5qZmJeWlZSTkpGQj46NjIuKiYiHhoWEg4KBgH9+fXx7enl4d3Z1dHNycXBvbm1sa2ppaGdmZWRjYmFgX15dXFtaWVhXVlVUU1JRUE9OTUxLSklIR0ZFRENCQUA/Pj08Ozo5ODc2NTQzMjEwLy4tLCsqKSgnJiUkIyIhIB8eHRwbGhkYFxYVFBMSERAPDg0MCwoJCAcGBQQDAgEAACH5BAEAAAAALAAAAAAKAAoAAAIRhB2ZlxoMMxPAUU5K+HwxVgAAOw=='
};

// Helper function to create Image objects from data URLs
function createSpriteFromDataURL(dataURL) {
    return new Promise((resolve, reject) => {
        const img = new Image();
        img.onload = () => resolve(img);
        img.onerror = () => reject(new Error(`Failed to load sprite from data URL`));
        img.src = dataURL;
    });
}

// Game Constants
const GAME_CONFIG = {
    FPS: 60,
    PLAYER_SPEED: 5,
    BULLET_SPEED: 10,
    ENEMY_SPAWN_RATE: 1000,
    POWER_UP_SPAWN_RATE: 10000,
    WAVE_DURATION: 30000,
    MAX_ENEMIES: 10,
    INITIAL_HEALTH: 100,
    MAX_HEALTH: 200,
    HEALTH_REGEN_RATE: 10000,
    HEALTH_REGEN_AMOUNT: 1,
    ENEMY_BASE_SPEED: 2,
    ENEMY_SPEED_INCREMENT: 0.5
};

// Add Wave Configuration after GAME_CONFIG
const WAVE_CONFIG = {
    WAVE_COMPLETION_POWERUPS: 3,
    WAVE_TRANSITION_DURATION: 3000, // 3 seconds transition between waves
    BACKUP_TRANSITION_DURATION: 10000, // 10 second backup timer
    WAVES: [
        { enemiesRequired: 5, enemyTypes: ['BASIC'], powerUpChance: 0.2 },
        { enemiesRequired: 8, enemyTypes: ['BASIC', 'ADVANCED'], powerUpChance: 0.3 },
        { enemiesRequired: 12, enemyTypes: ['BASIC', 'ADVANCED'], powerUpChance: 0.3 },
        { enemiesRequired: 15, enemyTypes: ['BASIC', 'ADVANCED'], powerUpChance: 0.4 },
        { enemiesRequired: 20, enemyTypes: ['ADVANCED'], powerUpChance: 0.4 }
    ]
};

// Add UI Configuration after WAVE_CONFIG
const UI_CONFIG = {
    POWER_UP_SLOTS: {
        INITIAL: 2,
        MAX: 6,
        UNLOCK_WAVES: [3, 5, 7, 9, 11] // Waves at which slots 2, 3, 4, 5 unlock (slot indices 2-5)
    },
    COLORS: {
        SLOT_EMPTY: '#333333',
        SLOT_FILLED: '#666666',
        SLOT_LOCKED: '#222222',
        TEXT_PRIMARY: '#ffffff',
        TEXT_SECONDARY: '#aaaaaa'
    }
};

// Game State
let gameState = {
    isRunning: false,
    isPaused: false,
    currentWave: 1,
    waveStartTime: 0,
    enemiesKilledInWave: 0,
    isWaveTransitioning: false,
    waveTransitionStartTime: 0,
    score: 0,
    health: GAME_CONFIG.INITIAL_HEALTH,
    activePowerUps: [],
    lastEnemySpawn: 0,
    lastPowerUpSpawn: 0,
    lastMidWavePowerUpSpawn: 0, // Track mid-wave power-up spawning
    lastHealthRegen: 0,
    comboMultiplier: 1,
    lastKillTime: 0,
    powerUpSlots: {
        total: UI_CONFIG.POWER_UP_SLOTS.INITIAL,
        equipped: [],
        unlocked: UI_CONFIG.POWER_UP_SLOTS.INITIAL
    }
};

// Game Objects
let player = {
    element: null,
    x: 0,
    y: 0,
    width: 50,
    height: 50,
    speed: GAME_CONFIG.PLAYER_SPEED,
    lastShot: 0,
    shootDelay: 250,
    powerUps: {
        isShielded: false,
        hasSpreadShot: false,
        hasSpecialWeapon: false,
        quantumTunneling: false,
        originalShootDelay: 250
    },
    weapons: {
        quantumSplit: false,
        timeDilation: false,
        gravityWell: null,
        phaseShot: false,
        ricochet: false,
        chainLightning: false,
        voidBeam: false,
        orbitalDefense: [],
        mines: [],
        homingMissile: false,
        voidBeamCharge: 0
    }
};

let enemies = [];
let projectiles = [];
let powerUps = [];
let particles = [];

// DOM Elements
const elements = {
    gameContainer: document.getElementById('game-container'),
    mainMenu: document.getElementById('main-menu'),
    gameScreen: document.getElementById('game-screen'),
    settingsScreen: document.getElementById('settings-screen'),
    pauseMenu: document.getElementById('pause-menu'),
    gameOver: document.getElementById('game-over'),
    player: document.getElementById('player'),
    scoreValue: document.getElementById('score-value'),
    healthValue: document.getElementById('health-value'),
    waveValue: document.getElementById('wave-value'),
    finalScoreValue: document.getElementById('final-score-value'),
    powerUpsContainer: document.getElementById('power-ups')
};

// Load placeholder sprites
async function loadPlaceholderSprites() {
    try {
        const sprites = {};
        for (const [key, dataURL] of Object.entries(PLACEHOLDER_SPRITES)) {
            sprites[key] = await createSpriteFromDataURL(dataURL);
        }
        return sprites;
    } catch (error) {
        console.error('Error loading placeholder sprites:', error);
        return null;
    }
}

// Shooting Star System
const shootingStarSystem = {
    stars: [],
    lastSpawn: 0,
    minSpawnDelay: 1000,
    maxSpawnDelay: 5000,
    maxStars: 3,
    spawnChance: 0.4
};

function updateShootingStars(timestamp) {
    shootingStarSystem.stars = shootingStarSystem.stars.filter(star => !star.finished);
    
    if (timestamp - shootingStarSystem.lastSpawn >= shootingStarSystem.minSpawnDelay) {
        const timeSinceLastSpawn = timestamp - shootingStarSystem.lastSpawn;
        const normalizedTime = Math.min(timeSinceLastSpawn / shootingStarSystem.maxSpawnDelay, 1);
        const spawnProbability = shootingStarSystem.spawnChance * normalizedTime;
        
        if (shootingStarSystem.stars.length < shootingStarSystem.maxStars && 
            Math.random() < spawnProbability) {
            createShootingStar();
            shootingStarSystem.lastSpawn = timestamp;
        }
    }
    
    shootingStarSystem.stars.forEach(star => {
        updateShootingStar(star, timestamp);
    });
}

function createShootingStar() {
    const star = document.createElement('div');
    star.className = 'shooting-star';
    
    const trail = document.createElement('div');
    trail.className = 'shooting-star-trail';
    star.appendChild(trail);
    
    const angle = Math.random() * 30 + 30;
    const radians = (angle * Math.PI) / 180;
    
    const speed = Math.random() * 2 + 2;
    const dx = Math.cos(radians) * speed;
    const dy = Math.sin(radians) * speed;
    
    const startX = Math.random() * (window.innerWidth * 0.4);
    const startY = Math.random() * (window.innerHeight * 0.3);
    
    const shootingStar = {
        element: star,
        x: startX,
        y: startY,
        dx: dx,
        dy: dy,
        angle: angle,
        speed: speed,
        brightness: Math.random() * 0.5 + 0.5,
        size: Math.random() * 2 + 1,
        lifetime: 0,
        maxLifetime: Math.random() * 1000 + 2000,
        finished: false,
        trail: {
            element: trail,
            length: Math.random() * 40 + 60,
            opacity: 0.8
        }
    };
    
    star.style.transform = `translate(${startX}px, ${startY}px) rotate(${angle}deg)`;
    star.style.width = `${shootingStar.size}px`;
    star.style.height = `${shootingStar.size}px`;
    star.style.opacity = shootingStar.brightness;
    
    trail.style.width = `${shootingStar.trail.length}px`;
    trail.style.opacity = shootingStar.trail.opacity;
    
    document.getElementById('background-container').appendChild(star);
    shootingStarSystem.stars.push(shootingStar);
    
    return shootingStar;
}

function updateShootingStar(star, timestamp) {
    star.x += star.dx;
    star.y += star.dy;
    star.lifetime += 16;
    
    const lifetimeRatio = star.lifetime / star.maxLifetime;
    const fade = Math.max(0, 1 - (lifetimeRatio * 2));
    
    star.element.style.opacity = star.brightness * fade;
    star.trail.element.style.opacity = star.trail.opacity * fade;
    
    star.element.style.transform = `translate(${star.x}px, ${star.y}px) rotate(${star.angle}deg)`;
    
    if (star.lifetime >= star.maxLifetime || 
        star.x > window.innerWidth || 
        star.y > window.innerHeight) {
        star.element.remove();
        star.finished = true;
    }
}

// Cosmic Background
function initCosmicBackground() {
    const background = document.getElementById('background-container');
    
    for (let i = 0; i < 10; i++) {
        createStarCluster(background);
    }
    
    for (let i = 0; i < 200; i++) {
        createStar(background);
    }
    
    for (let i = 0; i < 5; i++) {
        createNebula(background);
    }
}

function createStarCluster(container) {
    const cluster = document.createElement('div');
    cluster.className = 'star-cluster';
    
    cluster.style.left = `${Math.random() * 100}%`;
    cluster.style.top = `${Math.random() * 100}%`;
    
    container.appendChild(cluster);
}

function createStar(container) {
    const star = document.createElement('div');
    star.className = 'star';
    
    const size = Math.random() * 2 + 1;
    star.style.width = `${size}px`;
    star.style.height = `${size}px`;
    
    star.style.left = `${Math.random() * 100}%`;
    star.style.top = `${Math.random() * 100}%`;
    
    star.style.setProperty('--twinkle-duration', `${Math.random() * 2 + 2}s`);
    
    container.appendChild(star);
}

function createNebula(container) {
    const nebula = document.createElement('div');
    nebula.className = 'nebula';
    
    const size = Math.random() * 250 + 150;
    nebula.style.width = `${size}px`;
    nebula.style.height = `${size}px`;
    
    nebula.style.left = `${Math.random() * 100}%`;
    nebula.style.top = `${Math.random() * 100}%`;
    
    const hue = Math.random() * 360;
    nebula.style.background = `hsla(${hue}, 80%, 50%, 0.15)`;
    
    nebula.style.setProperty('--pulse-duration', `${Math.random() * 4 + 4}s`);
    
    container.appendChild(nebula);
}

// Initialize Game
async function initGame() {
    console.log('Initializing game...');
    
    for (const [key, element] of Object.entries(elements)) {
        if (!element) {
            console.error(`Missing required element: ${key}`);
            return;
        }
    }
    
    console.log('All DOM elements found');

    initCosmicBackground();
    console.log('Cosmic background initialized');

    player.element = elements.player;
    if (!player.element) {
        console.error('Player element not found');
        return;
    }
    
    player.x = window.innerWidth / 2 - player.width / 2;
    player.y = window.innerHeight - player.height - 20;
    player.element.style.transform = `translate(${player.x}px, ${player.y}px)`;
    
    console.log('Player initialized at:', { x: player.x, y: player.y });

    setupEventListeners();
    console.log('Event listeners set up');

    loadHighScores();
    console.log('High scores loaded');

    showScreen('main-menu');
    console.log('Main menu shown');

    createUIElements();
    console.log('UI elements initialized');
}

// Screen Management
function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.add('hidden');
    });
    document.getElementById(screenId).classList.remove('hidden');
}

// Event Listeners
function setupEventListeners() {
    document.getElementById('start-game').addEventListener('click', startGame);
    document.getElementById('settings').addEventListener('click', () => showScreen('settings-screen'));
    document.getElementById('back').addEventListener('click', () => showScreen('main-menu'));
    document.getElementById('resume').addEventListener('click', resumeGame);
    document.getElementById('exit-to-menu').addEventListener('click', exitToMenu);
    document.getElementById('retry').addEventListener('click', startGame);
    document.getElementById('exit-game-over').addEventListener('click', () => showScreen('main-menu'));

    elements.gameScreen.addEventListener('mousemove', handleMouseMove);
    elements.gameScreen.addEventListener('touchstart', handleTouchStart);
    elements.gameScreen.addEventListener('touchmove', handleTouchMove);
    elements.gameScreen.addEventListener('touchend', handleTouchEnd);

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    document.addEventListener('visibilitychange', handleVisibilityChange);
}

// Input Controls
const keys = {
    ArrowLeft: false,
    ArrowRight: false,
    ArrowUp: false,
    ArrowDown: false,
    Space: false
};

function handleKeyDown(event) {
    if (keys.hasOwnProperty(event.code)) {
        keys[event.code] = true;
    }
    
    // Add manual power-up spawn with spacebar
    if (event.code === 'Space' && gameState.isRunning && !gameState.isPaused) {
        spawnRandomPowerUp();
        console.log('Manual powerup spawned! Current powerups on screen:', powerUps.length);
    }

    // Add test powerup at specific position with 'P' key
    if (event.code === 'KeyP' && gameState.isRunning && !gameState.isPaused) {
        spawnTestPowerUp(200, 200);
        console.log('Test powerup spawned at 200, 200');
    }

    // Add weapon powerup test with 'W' key
    if (event.code === 'KeyW' && gameState.isRunning && !gameState.isPaused) {
        spawnWeaponPowerUpTest();
        console.log('Weapon powerup test spawned');
    }

    // Add queue test with 'Q' key - spawns multiple power-ups to test queue system
    if (event.code === 'KeyQ' && gameState.isRunning && !gameState.isPaused) {
        testWeaponQueue();
        console.log('Weapon queue test initiated');
    }

    // Add comprehensive powerup test with 'T' key
    if (event.code === 'KeyT' && gameState.isRunning && !gameState.isPaused) {
        spawnAllPowerUpTypes();
        console.log('All powerup types spawned for testing');
    }

    // Add test all powerups with 'T' key
    if (event.code === 'KeyT' && gameState.isRunning && !gameState.isPaused) {
        testAllPowerups();
    }

    // Add manual wave start with 'N' key
    if (event.code === 'KeyN' && gameState.isRunning && !gameState.isPaused && gameState.isWaveTransitioning) {
        console.log('Manual wave start triggered');
        startNextWave();
    }

    // Add test wave completion with 'T' key (for testing automatic progression)
    if (event.code === 'KeyT' && gameState.isRunning && !gameState.isPaused && !gameState.isWaveTransitioning) {
        console.log('Test wave completion triggered');
        const currentWaveConfig = WAVE_CONFIG.WAVES[Math.min(gameState.currentWave - 1, WAVE_CONFIG.WAVES.length - 1)];
        gameState.enemiesKilledInWave = currentWaveConfig.enemiesRequired;
        console.log('Set enemies killed to:', gameState.enemiesKilledInWave, 'required:', currentWaveConfig.enemiesRequired);
    }

    // Add slot testing with 'S' key - spawn multiple power-ups to test slot system
    if (event.code === 'KeyS' && gameState.isRunning && !gameState.isPaused) {
        console.log('Testing slot system - spawning multiple power-ups');
        const weaponTypes = ['RAPID_FIRE', 'SPREAD_SHOT', 'SPECIAL_WEAPON', 'SHIELD_BOOST'];
        weaponTypes.forEach((type, index) => {
            setTimeout(() => {
                const config = POWER_UP_TYPES[type];
                const powerUp = {
                    x: 100 + (index * 60),
                    y: 100,
                    type: type,
                    config: config,
                    collected: false
                };
                console.log('Auto-collecting power-up for slot test:', type);
                handlePowerUpCollection(powerUp);
            }, index * 200);
        });
    }

    // Add slot unlock testing with 'U' key
    if (event.code === 'KeyU' && gameState.isRunning && !gameState.isPaused) {
        if (gameState.powerUpSlots.unlocked < UI_CONFIG.POWER_UP_SLOTS.MAX) {
            const oldUnlocked = gameState.powerUpSlots.unlocked;
            gameState.powerUpSlots.unlocked++;
            console.log('Manual slot unlock - slots changed from', oldUnlocked, 'to', gameState.powerUpSlots.unlocked);
            showSlotUnlockNotification();
            updatePowerUpSlotsUI();
        } else {
            console.log('All slots already unlocked');
        }
    }

    // Add wave advancement testing with 'M' key (for Mid-wave testing)
    if (event.code === 'KeyM' && gameState.isRunning && !gameState.isPaused) {
        const targetWave = 11;
        if (gameState.currentWave < targetWave) {
            console.log('Advancing to wave', targetWave, 'for mid-wave testing');
            gameState.currentWave = targetWave - 1; // Will be incremented by startNextWave
            gameState.powerUpSlots.unlocked = UI_CONFIG.POWER_UP_SLOTS.MAX; // Unlock all slots for testing
            if (!gameState.isWaveTransitioning) {
                completeWave(performance.now());
            }
        } else {
            console.log('Already at or past wave', targetWave);
        }
    }

    // Add mid-wave spawn testing with 'I' key (Immediate mid-wave spawn)
    if (event.code === 'KeyI' && gameState.isRunning && !gameState.isPaused) {
        if (gameState.currentWave >= POWER_UP_CONFIG.MID_WAVE_SPAWN_START) {
            console.log('Forcing mid-wave power-up spawn for testing');
            gameState.lastMidWavePowerUpSpawn = 0; // Reset timer to force spawn
        } else {
            console.log('Mid-wave spawning not available until wave', POWER_UP_CONFIG.MID_WAVE_SPAWN_START);
        }
    }
}

function handleKeyUp(event) {
    if (keys.hasOwnProperty(event.code)) {
        keys[event.code] = false;
    }
}

function handleMouseMove(event) {
    if (!gameState.isRunning || gameState.isPaused) return;
    event.preventDefault();
    movePlayer(event.clientX, event.clientY);
}

// Touch Controls
function handleTouchStart(event) {
    if (!gameState.isRunning || gameState.isPaused) return;
    event.preventDefault();
    const touch = event.touches[0];
    movePlayer(touch.clientX, touch.clientY);
}

function handleTouchMove(event) {
    if (!gameState.isRunning || gameState.isPaused) return;
    event.preventDefault();
    const touch = event.touches[0];
    movePlayer(touch.clientX, touch.clientY);
}

function handleTouchEnd(event) {
    if (!gameState.isRunning || gameState.isPaused) return;
    event.preventDefault();
}

// Player Movement
function movePlayer(targetX, targetY) {
    const newX = Math.max(player.width/2, Math.min(window.innerWidth - player.width/2, targetX));
    const newY = Math.max(player.height/2, Math.min(window.innerHeight - player.height/2, targetY));
    
    player.x = newX - player.width/2;
    player.y = newY - player.height/2;
    
    player.element.style.transform = `translate(${player.x}px, ${player.y}px)`;
}

// Game Loop
function gameLoop(timestamp) {
    if (!gameState.isRunning || gameState.isPaused) return;

    updateGame(timestamp);
    renderGame();
    updateWaveUI();
    updatePowerUpSlotsUI();
    requestAnimationFrame(gameLoop);
}

// Update Game State
function updateGame(timestamp) {
    const moveAmount = player.speed;
    if (keys.ArrowLeft) player.x -= moveAmount;
    if (keys.ArrowRight) player.x += moveAmount;
    if (keys.ArrowUp) player.y -= moveAmount;
    if (keys.ArrowDown) player.y += moveAmount;

    player.x = Math.max(0, Math.min(window.innerWidth - player.width, player.x));
    player.y = Math.max(0, Math.min(window.innerHeight - player.height, player.y));
    player.element.style.transform = `translate(${player.x}px, ${player.y}px)`;

    if (timestamp - player.lastShot >= player.shootDelay) {
        shoot();
        player.lastShot = timestamp;
    }

    updateEnemies(timestamp);
    updateProjectiles(timestamp);
    updatePowerUps(timestamp);
    updateParticles(timestamp);
    checkCollisions();
    updateWave(timestamp);
    updateHealth(timestamp);
    spawnEnemies(timestamp);
    spawnPowerUps(timestamp);
    spawnMidWavePowerUps(timestamp); // Add mid-wave power-up spawning
    updateShootingStars(timestamp);
    EnvironmentalSystem.update(timestamp);
}

// Shooting
function shoot() {
    // Check for spread shot power-up
    if (player.powerUps.hasSpreadShot) {
        const angles = [-20, 0, 20];
        angles.forEach(angle => {
            const projectile = createProjectile(
                player.x + player.width/2 - 5,
                player.y,
                'player',
                {
                    angle: angle,
                    color: '#ff00ff' // Spread shot color
                }
            );
            projectiles.push(projectile);
        });
        return;
    }

    // Check for special weapon power-up
    if (player.powerUps.hasSpecialWeapon) {
        const projectile = createProjectile(
            player.x + player.width/2 - 5,
            player.y,
            'player',
            {
                color: '#ff0000', // Special weapon color
                damage: 20,
                size: 15 // Larger projectile
            }
        );
        projectiles.push(projectile);
        return;
    }

    // Normal shot
    const projectile = createProjectile(
        player.x + player.width/2 - 5,
        player.y,
        'player'
    );
    projectiles.push(projectile);
}

// Enemy Management
function spawnEnemies(timestamp) {
    if (gameState.isWaveTransitioning) {
        return;
    }

    if (!gameState.lastEnemySpawn) {
        gameState.lastEnemySpawn = timestamp;
        return;
    }

    const currentWaveConfig = WAVE_CONFIG.WAVES[Math.min(gameState.currentWave - 1, WAVE_CONFIG.WAVES.length - 1)];
    const remainingEnemies = currentWaveConfig.enemiesRequired - gameState.enemiesKilledInWave;
    
    const timeSinceLastSpawn = timestamp - gameState.lastEnemySpawn;
    
    if (timeSinceLastSpawn >= GAME_CONFIG.ENEMY_SPAWN_RATE && 
        enemies.length < GAME_CONFIG.MAX_ENEMIES &&
        remainingEnemies > 0) {
        
        const enemy = createEnemy();
        enemies.push(enemy);
        gameState.lastEnemySpawn = timestamp;
        
        console.log('Enemy spawned:', {
            totalEnemies: enemies.length,
            remainingInWave: remainingEnemies,
            currentWave: gameState.currentWave,
            spawnRate: GAME_CONFIG.ENEMY_SPAWN_RATE
        });
    }
}

// Add new enemy type constants
const ENEMY_TYPES = {
    BASIC: {
        health: 20,
        speed: GAME_CONFIG.ENEMY_BASE_SPEED,
        color: '#ff4400',
        shootDelay: 2000,
        points: 100
    },
    ADVANCED: {
        health: 40,
        speed: GAME_CONFIG.ENEMY_BASE_SPEED * 0.8,
        color: '#ff0000',
        shootDelay: 1500,
        points: 200,
        hasShield: true,
        movementPattern: 'sine'
    }
};

// Update enemy creation to include advanced features
function createEnemy() {
    const isAdvanced = gameState.currentWave > 2 && Math.random() < 0.3;
    const type = isAdvanced ? 'ADVANCED' : 'BASIC';
    const typeConfig = ENEMY_TYPES[type];

    const enemy = {
        element: document.createElement('div'),
        x: Math.random() * (window.innerWidth - 40),
        y: -40,
        width: 40,
        height: 40,
        speed: typeConfig.speed + (gameState.currentWave - 1) * GAME_CONFIG.ENEMY_SPEED_INCREMENT,
        health: typeConfig.health + (gameState.currentWave - 1) * 5,
        type: type,
        lastShot: 0,
        shootDelay: typeConfig.shootDelay,
        points: typeConfig.points,
        initialX: 0, // For sine movement
        sinOffset: 0,
        hasShield: typeConfig.hasShield || false
    };

    // Store initial X position for sine movement
    enemy.initialX = enemy.x;
    enemy.sinOffset = Math.random() * Math.PI * 2;

    // Enhanced visibility styling
    enemy.element.className = `enemy enemy-${type.toLowerCase()}`;
    enemy.element.style.position = 'absolute';
    enemy.element.style.width = `${enemy.width}px`;
    enemy.element.style.height = `${enemy.height}px`;
    enemy.element.style.backgroundColor = typeConfig.color;
    enemy.element.style.border = '2px solid white';
    
    // Add shield effect if applicable
    if (enemy.hasShield) {
        enemy.element.style.boxShadow = '0 0 10px #00ffff';
    }

    enemy.element.style.transform = `translate(${enemy.x}px, ${enemy.y}px)`;
    elements.gameScreen.appendChild(enemy.element);
    
    return enemy;
}

// Define core power-up types with clear visuals and effects
const POWER_UP_TYPES = {
    SHIELD_BOOST: {
        id: 'shield',
        color: '#00ffff',
        duration: 5000,
        symbol: '🛡️',
        effect: 'Shield Active!',
        spawnWeight: 15, // Spawn probability weight
        size: 30
    },
    RAPID_FIRE: {
        id: 'rapid',
        color: '#ffff00',
        duration: 8000,
        symbol: '⚡',
        effect: 'Rapid Fire!',
        spawnWeight: 20,
        size: 25
    },
    SPREAD_SHOT: {
        id: 'spread',
        color: '#ff00ff',
        duration: 6000,
        symbol: '↔️',
        effect: 'Spread Shot!',
        spawnWeight: 15,
        size: 25
    },
    ENERGY_RESTORE: {
        id: 'energy',
        color: '#00ff00',
        duration: 0, // Instant effect
        symbol: '❤️',
        effect: '+50 Health!',
        spawnWeight: 25,
        size: 30
    },
    SPECIAL_WEAPON: {
        id: 'special',
        color: '#ff0000',
        duration: 10000,
        symbol: '💥',
        effect: 'Special Weapon!',
        spawnWeight: 10,
        size: 35
    }
};

// Update spawn timing
const POWER_UP_CONFIG = {
    BASE_SPAWN_RATE: 5000, // Spawn check every 5 seconds
    MIN_SPAWN_RATE: 3000,  // Minimum time between spawns
    MAX_ACTIVE: 3,         // Maximum power-ups on screen
    SPEED: 2,              // Power-up fall speed
    // Mid-wave spawning configuration (starts at wave 11+)
    MID_WAVE_SPAWN_START: 11,     // Wave when mid-wave spawning begins
    MID_WAVE_SPAWN_RATE: 20000,   // 20 seconds between mid-wave spawns
    MID_WAVE_MIN_RATE: 15000,     // Minimum 15 seconds between spawns
    MID_WAVE_MAX_RATE: 30000      // Maximum 30 seconds between spawns
};

// Enhanced power-up spawning system
function spawnPowerUps(timestamp) {
    if (!gameState.lastPowerUpSpawn) {
        gameState.lastPowerUpSpawn = timestamp;
        return;
    }

    const timeSinceLastSpawn = timestamp - gameState.lastPowerUpSpawn;

    if (timeSinceLastSpawn >= POWER_UP_CONFIG.BASE_SPAWN_RATE &&
        powerUps.length < POWER_UP_CONFIG.MAX_ACTIVE) {

        console.log('Auto-spawning powerup, current count:', powerUps.length);
        spawnRandomPowerUp();
        gameState.lastPowerUpSpawn = timestamp;
    }
}

// Mid-wave power-up spawning system (starts at wave 11+)
function spawnMidWavePowerUps(timestamp) {
    // Only spawn during active waves (not transitions) and after wave 10
    if (gameState.isWaveTransitioning || gameState.currentWave < POWER_UP_CONFIG.MID_WAVE_SPAWN_START) {
        return;
    }

    if (!gameState.lastMidWavePowerUpSpawn) {
        gameState.lastMidWavePowerUpSpawn = timestamp;
        return;
    }

    const timeSinceLastMidWaveSpawn = timestamp - gameState.lastMidWavePowerUpSpawn;

    // Calculate dynamic spawn rate based on wave progression
    const waveProgression = gameState.currentWave - POWER_UP_CONFIG.MID_WAVE_SPAWN_START;
    const spawnRateReduction = Math.min(waveProgression * 1000, 5000); // Reduce by 1s per wave, max 5s reduction
    const currentSpawnRate = Math.max(
        POWER_UP_CONFIG.MID_WAVE_SPAWN_RATE - spawnRateReduction,
        POWER_UP_CONFIG.MID_WAVE_MIN_RATE
    );

    // Respect MAX_ACTIVE limit to prevent screen clutter
    if (timeSinceLastMidWaveSpawn >= currentSpawnRate && powerUps.length < POWER_UP_CONFIG.MAX_ACTIVE) {
        console.log('Mid-wave power-up spawn! Wave:', gameState.currentWave, 'Rate:', currentSpawnRate / 1000 + 's');
        spawnRandomPowerUp();
        gameState.lastMidWavePowerUpSpawn = timestamp;

        // Show brief mid-wave spawn indicator
        showMidWaveSpawnIndicator();
    }
}

// Remove old createPowerUp function - using spawnRandomPowerUp instead

// Enhanced power-up activation
function activatePowerUp(powerUp) {
    const config = powerUp.config;

    // Visual feedback is handled by collectPowerUp function
    console.log('Activating power-up:', powerUp.type);
    
    switch(powerUp.type) {
        case 'SHIELD_BOOST':
            player.powerUps.isShielded = true;
            player.element.style.boxShadow = `0 0 25px ${config.color}, 0 0 50px ${config.color}`;
            player.element.style.border = `3px solid ${config.color}`;
            console.log('Shield boost activated for', config.duration, 'ms');
            setTimeout(() => {
                player.powerUps.isShielded = false;
                player.element.style.boxShadow = 'none';
                player.element.style.border = 'none';
                console.log('Shield boost deactivated');
            }, config.duration);
            break;

        case 'RAPID_FIRE':
            const originalDelay = player.shootDelay;
            player.shootDelay = originalDelay / 3; // 3x faster firing
            player.element.style.animation = 'rapid-fire-pulse 0.2s infinite';
            console.log('Rapid fire activated for', config.duration, 'ms');
            setTimeout(() => {
                player.shootDelay = originalDelay;
                player.element.style.animation = '';
                console.log('Rapid fire deactivated');
            }, config.duration);
            break;

        case 'SPREAD_SHOT':
            player.powerUps.hasSpreadShot = true;
            player.element.style.filter = 'hue-rotate(180deg)';
            console.log('Spread shot activated for', config.duration, 'ms');
            setTimeout(() => {
                player.powerUps.hasSpreadShot = false;
                player.element.style.filter = '';
                console.log('Spread shot deactivated');
            }, config.duration);
            break;

        case 'ENERGY_RESTORE':
            const healAmount = 50;
            gameState.health = Math.min(gameState.health + healAmount, GAME_CONFIG.MAX_HEALTH);
            updateHUD();
            break;

        case 'SPECIAL_WEAPON':
            player.powerUps.hasSpecialWeapon = true;
            player.element.style.border = `3px solid ${config.color}`;
            player.element.style.boxShadow = `0 0 25px ${config.color}`;
            console.log('Special weapon activated for', config.duration, 'ms');
            setTimeout(() => {
                player.powerUps.hasSpecialWeapon = false;
                player.element.style.border = 'none';
                player.element.style.boxShadow = 'none';
                console.log('Special weapon deactivated');
            }, config.duration);
            break;
    }
}

// Collision Detection
function checkCollisions() {
    // Check projectile collisions with power-ups first
    for (let i = projectiles.length - 1; i >= 0; i--) {
        const projectile = projectiles[i];

        // Only player projectiles can collect power-ups
        if (projectile.type === 'player') {
            for (let j = powerUps.length - 1; j >= 0; j--) {
                const powerUp = powerUps[j];

                // Skip if already collected
                if (powerUp.collected) continue;

                // Enhanced collision detection - use current visual position
                const powerUpCollisionBox = {
                    x: powerUp.x,
                    y: powerUp.currentY || powerUp.y,
                    width: powerUp.width,
                    height: powerUp.height
                };
                if (isColliding(projectile, powerUpCollisionBox)) {
                    console.log('Projectile hit power-up:', powerUp.type, 'at', powerUp.x, powerUp.y);
                    collectPowerUp(powerUp, j);
                    removeProjectile(projectile);
                    break; // Exit inner loop since projectile is gone
                }
            }
        }
    }

    // Rest of collision checks
    enemies.forEach(enemy => {
        if (isColliding(player, enemy)) {
            if (!player.powerUps.isShielded) {
            takeDamage(20);
            }
            removeEnemy(enemy);
            createExplosion(enemy.x, enemy.y);
        }
    });

    // Check projectile collisions with enemies
    for (let i = projectiles.length - 1; i >= 0; i--) {
        const projectile = projectiles[i];
        for (let j = enemies.length - 1; j >= 0; j--) {
            const enemy = enemies[j];
            if (isColliding(projectile, enemy)) {
                if (enemy.hasShield && projectile.type === 'player') {
                    enemy.hasShield = false;
                    enemy.element.style.boxShadow = 'none';
                    removeProjectile(projectile);
                } else {
                enemy.health -= projectile.damage;
                removeProjectile(projectile);
                if (enemy.health <= 0) {
                    removeEnemy(enemy);
                    createExplosion(enemy.x, enemy.y);
                        addScore(enemy.points * gameState.comboMultiplier);
                    updateCombo();
                }
            }
                break;
            }
        }
    }

    // Check direct player collision with power-ups (hovering)
    for (let i = powerUps.length - 1; i >= 0; i--) {
        const powerUp = powerUps[i];

        // Skip if already collected
        if (powerUp.collected) continue;

        // Use current visual position for collision detection
        const powerUpCollisionBox = {
            x: powerUp.x,
            y: powerUp.currentY || powerUp.y,
            width: powerUp.width,
            height: powerUp.height
        };
        if (isColliding(player, powerUpCollisionBox)) {
            console.log('Player collected power-up by hovering:', powerUp.type, 'at', powerUp.x, powerUp.y, 'player at', player.x, player.y);
            collectPowerUp(powerUp, i);
        }
    }
}

// Unified power-up collection effect function
function createPowerUpCollectEffect(x, y, color) {
    const effect = document.createElement('div');
    effect.className = 'power-up-collect-effect';
    effect.style.cssText = `
        position: absolute;
        left: ${x}px;
        top: ${y}px;
        width: 40px;
        height: 40px;
        background: radial-gradient(circle, ${color}, transparent);
        border: 2px solid ${color};
        border-radius: 50%;
        animation: collect-effect 0.6s ease-out forwards;
        pointer-events: none;
        z-index: 1000;
    `;

    elements.gameScreen.appendChild(effect);
    setTimeout(() => effect.remove(), 600);
}

// Unified power-up notification function
function showPowerUpNotification(text) {
    const notification = document.createElement('div');
    notification.className = 'power-up-notification';
    notification.textContent = text;
    notification.style.cssText = `
        position: absolute;
        top: 15%;
        left: 50%;
        transform: translateX(-50%);
        color: white;
        font-size: 28px;
        font-weight: bold;
        text-shadow: 0 0 10px rgba(0,0,0,0.8), 0 0 20px rgba(255,255,255,0.5);
        z-index: 2000;
        animation: notification-effect 2.5s ease-out forwards;
        pointer-events: none;
        background: linear-gradient(45deg, rgba(255,255,255,0.1), rgba(255,255,255,0.05));
        padding: 10px 20px;
        border-radius: 25px;
        border: 2px solid rgba(255,255,255,0.3);
        backdrop-filter: blur(5px);
    `;

    elements.gameScreen.appendChild(notification);
    setTimeout(() => notification.remove(), 2500);
}

// Add necessary CSS animations if not already present
const powerUpAnimations = `
    @keyframes collect-effect {
        0% { transform: scale(1); opacity: 1; }
        100% { transform: scale(2); opacity: 0; }
    }

    @keyframes notification-effect {
        0% { transform: translate(-50%, 20px); opacity: 0; }
        20% { transform: translate(-50%, 0); opacity: 1; }
        80% { opacity: 1; }
        100% { transform: translate(-50%, -20px); opacity: 0; }
    }
`;

// Add animations to stylesheet
if (!document.getElementById('power-up-animations')) {
    const animationStyle = document.createElement('style');
    animationStyle.id = 'power-up-animations';
    animationStyle.textContent = powerUpAnimations;
    document.head.appendChild(animationStyle);
}

// Utility Functions
function isColliding(obj1, obj2) {
    return obj1.x < obj2.x + obj2.width &&
           obj1.x + obj1.width > obj2.x &&
           obj1.y < obj2.y + obj2.height &&
           obj1.y + obj1.height > obj2.y;
}

function createExplosion(x, y) {
    for (let i = 0; i < 10; i++) {
        const particle = {
            element: document.createElement('div'),
            x: x + Math.random() * 20 - 10,
            y: y + Math.random() * 20 - 10,
            speedX: Math.random() * 4 - 2,
            speedY: Math.random() * 4 - 2,
            life: 1
        };

        particle.element.className = 'particle';
        particle.element.style.transform = `translate(${particle.x}px, ${particle.y}px)`;
        elements.gameScreen.appendChild(particle.element);
        particles.push(particle);
    }
}

// Game State Management
function startGame() {
    resetGame();
    initializeEnemySystem();
    gameState.isRunning = true;
    showScreen('game-screen');
    requestAnimationFrame(gameLoop);
    EnvironmentalSystem.init();

    console.log('Game started! Press SPACEBAR to spawn powerups for testing.');
    console.log('Powerup system initialized with', Object.keys(POWER_UP_TYPES).length, 'regular powerups and', Object.keys(ENVIRONMENTAL_POWERUPS).length, 'environmental powerups');
}

function resetGame() {
    clearGameObjects();

    gameState = {
        isRunning: true,
        isPaused: false,
        currentWave: 1,
        waveStartTime: 0,
        enemiesKilledInWave: 0,
        isWaveTransitioning: false,
        waveTransitionStartTime: 0,
        score: 0,
        health: GAME_CONFIG.INITIAL_HEALTH,
        activePowerUps: [],
        lastEnemySpawn: Date.now(),
        lastPowerUpSpawn: Date.now(),
        lastMidWavePowerUpSpawn: Date.now(), // Initialize mid-wave spawning timer
        lastHealthRegen: Date.now(),
        comboMultiplier: 1,
        lastKillTime: 0,
        powerUpSlots: {
            total: UI_CONFIG.POWER_UP_SLOTS.INITIAL,
            equipped: [],
            unlocked: UI_CONFIG.POWER_UP_SLOTS.INITIAL
        }
    };

    player.x = window.innerWidth / 2 - player.width / 2;
    player.y = window.innerHeight - player.height - 20;
    player.element.style.transform = `translate(${player.x}px, ${player.y}px)`;
    player.speed = GAME_CONFIG.PLAYER_SPEED;
    player.shootDelay = 250;
    player.lastShot = 0;

    showWaveNotification(1);
    updateHUD();
}

function clearGameObjects() {
    enemies.forEach(enemy => enemy.element.remove());
    projectiles.forEach(projectile => projectile.element.remove());
    powerUps.forEach(powerUp => powerUp.element.remove());
    particles.forEach(particle => particle.element.remove());

    enemies = [];
    projectiles = [];
    powerUps = [];
    particles = [];
}

// HUD Updates
function updateHUD() {
    elements.scoreValue.textContent = gameState.score;
    elements.healthValue.textContent = gameState.health;
    elements.waveValue.textContent = gameState.currentWave;
}

// High Scores
function loadHighScores() {
    const scores = JSON.parse(localStorage.getItem('highScores') || '[]');
    const scoresList = document.getElementById('scores-list');
    scoresList.innerHTML = '';
    
    scores.slice(0, 5).forEach(score => {
        const li = document.createElement('li');
        li.textContent = score.toString();
        scoresList.appendChild(li);
    });
}

function saveHighScore() {
    const scores = JSON.parse(localStorage.getItem('highScores') || '[]');
    scores.push(gameState.score);
    scores.sort((a, b) => b - a);
    localStorage.setItem('highScores', JSON.stringify(scores.slice(0, 5)));
}

// Missing functions
function getRandomPowerUpType() {
    const types = ['health', 'speed', 'fireRate', 'shield', 'bomb'];
    return types[Math.floor(Math.random() * types.length)];
}

function getPowerUpColor(type) {
    const colors = {
        health: '#ff0000',
        speed: '#00ff00',
        fireRate: '#0000ff',
        shield: '#ffff00',
        bomb: '#ff00ff'
    };
    return colors[type] || '#ffffff';
}

function takeDamage(amount) {
    gameState.health -= amount;
    if (gameState.health <= 0) {
        gameOver();
    }
    updateHUD();
}

function removeEnemy(enemy) {
    const index = enemies.indexOf(enemy);
    if (index !== -1) {
        enemy.element.remove();
        enemies.splice(index, 1);
        
        // Only increment kill counter if not in transition
        if (!gameState.isWaveTransitioning) {
            gameState.enemiesKilledInWave++;
            console.log('Enemy killed:', {
                totalKilled: gameState.enemiesKilledInWave,
                currentWave: gameState.currentWave,
                transitioning: gameState.isWaveTransitioning
            });
            
            // Update wave UI
            updateWaveUI();
            
            // Check if wave is complete immediately after kill
            const currentWaveConfig = WAVE_CONFIG.WAVES[Math.min(gameState.currentWave - 1, WAVE_CONFIG.WAVES.length - 1)];
            if (gameState.enemiesKilledInWave >= currentWaveConfig.enemiesRequired) {
                console.log('Wave completion triggered by enemy kill');
                completeWave(performance.now());
            }
        }
    }
}

function removeProjectile(projectile) {
    const index = projectiles.indexOf(projectile);
    if (index !== -1) {
        projectiles.splice(index, 1);
        projectile.element.remove();
    }
}

function addScore(points) {
    gameState.score += points;
    updateHUD();
}

function updateCombo() {
    const now = Date.now();
    if (now - gameState.lastKillTime < 2000) {
        gameState.comboMultiplier += 0.1;
    } else {
        gameState.comboMultiplier = 1;
    }
    gameState.lastKillTime = now;
}

function removePowerUp(powerUp) {
    powerUp.element.remove();
}

function updateEnemies(timestamp) {
    enemies.forEach((enemy, index) => {
        // Basic vertical movement
        enemy.y += enemy.speed;
        
        // Advanced movement patterns
        if (enemy.type === 'ADVANCED') {
            // Sine wave movement
            const amplitude = 50; // Width of sine wave
            const frequency = 0.002; // Speed of sine wave
            enemy.x = enemy.initialX + Math.sin(enemy.y * frequency + enemy.sinOffset) * amplitude;
            
            // Enemy shooting
            if (timestamp - enemy.lastShot >= enemy.shootDelay) {
                createEnemyProjectile(enemy);
                enemy.lastShot = timestamp;
            }
        }

        if (enemy.element) {
        enemy.element.style.transform = `translate(${enemy.x}px, ${enemy.y}px)`;
        }
        
        if (enemy.y > window.innerHeight) {
            removeEnemy(enemy);
        }
    });
}

// Add enemy projectile creation function
function createEnemyProjectile(enemy) {
    const projectile = {
        element: document.createElement('div'),
        x: enemy.x + enemy.width/2 - 5,
        y: enemy.y + enemy.height,
        width: 10,
        height: 10,
        speed: GAME_CONFIG.BULLET_SPEED / 2,
        damage: 10,
        type: 'enemy'
    };

    projectile.element.className = 'projectile projectile-enemy';
    projectile.element.style.position = 'absolute';
    projectile.element.style.width = `${projectile.width}px`;
    projectile.element.style.height = `${projectile.height}px`;
    projectile.element.style.backgroundColor = '#ff0000';
        projectile.element.style.transform = `translate(${projectile.x}px, ${projectile.y}px)`;
        
    elements.gameScreen.appendChild(projectile.element);
    projectiles.push(projectile);
    
    return projectile;
}

function updateProjectiles(timestamp) {
    projectiles.forEach((projectile, index) => {
        let remove = false;

        // Preserve original movement
        if (projectile.speedX) projectile.x += projectile.speedX;
        if (projectile.speedY) projectile.y += projectile.speedY;
        else projectile.y += projectile.speed;

        // Handle special weapon behaviors
        if (projectile.weaponType) {
            switch (projectile.weaponType) {
                case 'homing':
                    updateHomingProjectile(projectile);
                    break;
                case 'ricochet':
                    handleRicochet(projectile);
                    break;
            }
        }

        // Preserve original boundary checking with new weapon considerations
        if (!projectile.weaponType || 
            (projectile.weaponType !== 'ricochet' && projectile.weaponType !== 'orbital')) {
            if (projectile.y < 0 || projectile.y > window.innerHeight ||
                projectile.x < 0 || projectile.x > window.innerWidth) {
                remove = true;
            }
        }

        if (remove) {
            removeProjectile(projectile);
        } else {
            projectile.element.style.transform = `translate(${projectile.x}px, ${projectile.y}px)`;
        }
    });
}

function updatePowerUps(timestamp) {
    // Power-ups are now stationary and don't need position updates
    // They remain in place until collected or manually removed

    // Optional: Add floating animation or pulsing effect
    powerUps.forEach((powerUp, index) => {
        // Skip if already collected
        if (powerUp.collected) return;

        // Add subtle floating animation and update collision position
        const time = timestamp * 0.002;
        const floatOffset = Math.sin(time + index) * 2;
        powerUp.currentY = powerUp.y + floatOffset; // Track current visual position for collision
        powerUp.element.style.top = powerUp.currentY + 'px';

        // Optional: Remove powerups after a certain time (e.g., 30 seconds)
        if (!powerUp.spawnTime) {
            powerUp.spawnTime = timestamp;
        }

        const age = timestamp - powerUp.spawnTime;
        if (age > 30000) { // 30 seconds
            console.log('Power-up expired:', powerUp.type);
            powerUp.element.remove();
            powerUps.splice(index, 1);
        }
    });
}

function updateParticles(timestamp) {
    particles.forEach(particle => {
        particle.x += particle.speedX;
        particle.y += particle.speedY;
        particle.life -= 0.02;
        
        particle.element.style.transform = `translate(${particle.x}px, ${particle.y}px)`;
        particle.element.style.opacity = particle.life;
        
        if (particle.life <= 0) {
            particle.element.remove();
            const index = particles.indexOf(particle);
            if (index !== -1) {
                particles.splice(index, 1);
            }
        }
    });
}

function updateWave(timestamp) {
    // Check if we're in wave transition
    if (gameState.isWaveTransitioning) {
        const transitionElapsed = timestamp - gameState.waveTransitionStartTime;

        // Update countdown text if it exists
        const countdownElement = document.querySelector('.wave-completion-subtitle');
        if (countdownElement) {
            const remainingTime = Math.ceil((WAVE_CONFIG.WAVE_TRANSITION_DURATION - transitionElapsed) / 1000);
            if (remainingTime > 0) {
                countdownElement.textContent = `Next Wave in ${remainingTime}s (Press 'N' to start now)`;
            } else {
                countdownElement.textContent = `Starting next wave...`;
            }
        }

        // Debug logging for transition timing
        if (Math.floor(transitionElapsed / 1000) !== Math.floor((transitionElapsed - 16.67) / 1000)) {
            console.log('Wave transition progress:', {
                elapsed: Math.floor(transitionElapsed),
                required: WAVE_CONFIG.WAVE_TRANSITION_DURATION,
                remaining: Math.ceil((WAVE_CONFIG.WAVE_TRANSITION_DURATION - transitionElapsed) / 1000)
            });
        }

        // Check if transition period is over
        if (transitionElapsed >= WAVE_CONFIG.WAVE_TRANSITION_DURATION) {
            console.log('Wave transition complete - AUTO STARTING next wave');
            startNextWave();
        }
    } else {
        // Check if current wave is complete
        const currentWaveConfig = WAVE_CONFIG.WAVES[Math.min(gameState.currentWave - 1, WAVE_CONFIG.WAVES.length - 1)];
        const enemiesRequired = currentWaveConfig.enemiesRequired;

        if (gameState.enemiesKilledInWave >= enemiesRequired) {
            console.log('Wave completion criteria met, initiating wave completion');
            completeWave(timestamp);
        }
    }
}

function startNextWave() {
    console.log('Starting next wave - initialization');
    
    // Clear wave completion UI
    const existingAnimation = document.querySelector('.wave-completion-animation');
    if (existingAnimation) {
        existingAnimation.remove();
    }

    // Reset wave state
        gameState.currentWave++;
    gameState.enemiesKilledInWave = 0;
    gameState.isWaveTransitioning = false;
    gameState.waveStartTime = Date.now();
    gameState.lastEnemySpawn = null; // Reset to null to ensure first enemy spawns immediately
    
    // Update spawn rate for new wave
    GAME_CONFIG.ENEMY_SPAWN_RATE = Math.max(500, 1000 - (gameState.currentWave - 1) * 100);
    
    // Clear any remaining enemies
    enemies.forEach(enemy => {
        enemy.element.remove();
    });
    enemies = [];
    
    // Check for slot unlocks
    if (UI_CONFIG.POWER_UP_SLOTS.UNLOCK_WAVES.includes(gameState.currentWave)) {
        const oldUnlocked = gameState.powerUpSlots.unlocked;
        gameState.powerUpSlots.unlocked = Math.min(
            gameState.powerUpSlots.unlocked + 1,
            UI_CONFIG.POWER_UP_SLOTS.MAX
        );
        console.log('Slot unlocked at wave', gameState.currentWave + '! Slots:', oldUnlocked, '→', gameState.powerUpSlots.unlocked);
        showSlotUnlockNotification();
    }
    
    // Show wave notification
    showWaveNotification(gameState.currentWave);
    
    // Update UI
    updateWaveUI();
    updatePowerUpSlotsUI();
        updateHUD();
    
    // Force spawn first enemy of the wave
    spawnInitialEnemies();
    
    console.log('New wave started:', {
        wave: gameState.currentWave,
        enemiesRequired: WAVE_CONFIG.WAVES[Math.min(gameState.currentWave - 1, WAVE_CONFIG.WAVES.length - 1)].enemiesRequired,
        spawnRate: GAME_CONFIG.ENEMY_SPAWN_RATE
    });
}

// Add new function to spawn initial enemies
function spawnInitialEnemies() {
    // Spawn 2-3 enemies at the start of each wave
    const initialCount = Math.min(3, WAVE_CONFIG.WAVES[Math.min(gameState.currentWave - 1, WAVE_CONFIG.WAVES.length - 1)].enemiesRequired);
    
    for (let i = 0; i < initialCount; i++) {
        setTimeout(() => {
            const enemy = createEnemy();
            enemies.push(enemy);
            console.log('Initial enemy spawned for wave', gameState.currentWave);
        }, i * 500); // Stagger initial spawns
    }
}

function completeWave(timestamp) {
    console.log('Wave completed:', gameState.currentWave);

    // Set wave transition state
    gameState.isWaveTransitioning = true;
    gameState.waveTransitionStartTime = timestamp || performance.now();

    // Clear remaining enemies
    enemies.forEach(enemy => {
        enemy.element.remove();
    });
    enemies = [];

    // Show completion animation
    showWaveCompletionAnimation();

    // Spawn completion power-ups
    spawnWaveCompletionPowerUps();
}

function showWaveCompletionAnimation() {
    // Remove any existing completion animation
    const existingAnimation = document.querySelector('.wave-completion-animation');
    if (existingAnimation) {
        existingAnimation.remove();
    }

    const animation = document.createElement('div');
    animation.className = 'wave-completion-animation';
    animation.innerHTML = `
        <div class="wave-completion-text">Wave ${gameState.currentWave} Complete!</div>
        <div class="wave-completion-subtitle">Next Wave in 3s (Press 'N' to start now)</div>
        <div class="wave-completion-progress">
            <div class="progress-bar"></div>
            <div class="backup-progress-bar"></div>
        </div>
        <div class="manual-start-hint">Press 'N' to start next wave immediately</div>
    `;
    elements.gameScreen.appendChild(animation);

    // Add progress bar animations
    const progressBar = animation.querySelector('.progress-bar');
    const backupProgressBar = animation.querySelector('.backup-progress-bar');
    
    progressBar.style.animation = `progress-bar-fill 3s linear forwards`;
    backupProgressBar.style.animation = `backup-progress-bar-fill 10s linear forwards`;
}

function spawnWaveCompletionPowerUps() {
    // Calculate dynamic power-up count based on unlocked slots
    const unlockedSlots = gameState.powerUpSlots.unlocked;
    const basePowerUps = Math.max(2, unlockedSlots); // At least 2, but scale with slots
    const bonusPowerUps = Math.floor(unlockedSlots / 2); // Extra power-ups for higher slot counts
    const totalPowerUps = Math.min(basePowerUps + bonusPowerUps, 8); // Cap at 8 to prevent overwhelming

    console.log('Wave completion power-ups:', {
        unlockedSlots: unlockedSlots,
        basePowerUps: basePowerUps,
        bonusPowerUps: bonusPowerUps,
        totalPowerUps: totalPowerUps
    });

    const spacing = window.innerWidth / (totalPowerUps + 1);

    for (let i = 0; i < totalPowerUps; i++) {
        setTimeout(() => {
            const x = spacing * (i + 1);
            const y = window.innerHeight / 3;
            spawnRandomPowerUp(x, y);
        }, i * 400); // Slightly faster stagger for more power-ups
    }
}

function updateHealth(timestamp) {
    if (timestamp - gameState.lastHealthRegen > GAME_CONFIG.HEALTH_REGEN_RATE && 
        gameState.health < GAME_CONFIG.MAX_HEALTH) {
        gameState.health = Math.min(gameState.health + GAME_CONFIG.HEALTH_REGEN_AMOUNT, GAME_CONFIG.MAX_HEALTH);
        gameState.lastHealthRegen = timestamp;
        updateHUD();
    }
}

function renderGame() {
    // This function is called every frame to render the game
    // Most of the rendering is handled by CSS transforms
}

function resumeGame() {
    gameState.isPaused = false;
    showScreen('game-screen');
    requestAnimationFrame(gameLoop);
}

function exitToMenu() {
    gameState.isRunning = false;
    showScreen('main-menu');
}

function gameOver() {
    gameState.isRunning = false;
    elements.finalScoreValue.textContent = gameState.score;
    saveHighScore();
    showScreen('game-over');
}

function handleVisibilityChange() {
    if (document.hidden && gameState.isRunning && !gameState.isPaused) {
        gameState.isPaused = true;
        showScreen('pause-menu');
    }
}

function createProjectile(x, y, type, properties = {}) {
    const projectile = {
        element: document.createElement('div'),
        x: x,
        y: y,
        width: properties.size || 10,
        height: properties.size || 10,
        speed: type === 'player' ? -GAME_CONFIG.BULLET_SPEED : GAME_CONFIG.BULLET_SPEED / 2,
        damage: properties.damage || (type === 'player' ? 10 : 5),
        type: type,
        angle: properties.angle || 0,
        speedX: 0,
        speedY: 0,
        ...properties
    };

    // Calculate speed components based on angle
    if (projectile.angle !== 0) {
        const angleRad = (projectile.angle * Math.PI) / 180;
        projectile.speedX = Math.sin(angleRad) * Math.abs(projectile.speed) * 0.5;
        projectile.speedY = projectile.speed;
    } else {
        projectile.speedX = 0;
        projectile.speedY = projectile.speed;
    }

    projectile.element.className = `projectile projectile-${type}`;
    projectile.element.style.position = 'absolute';
    projectile.element.style.width = `${projectile.width}px`;
    projectile.element.style.height = `${projectile.height}px`;
    projectile.element.style.backgroundColor = properties.color || (type === 'player' ? '#ffff00' : '#ff0000');
    projectile.element.style.borderRadius = '50%';
    projectile.element.style.boxShadow = `0 0 5px ${properties.color || (type === 'player' ? '#ffff00' : '#ff0000')}`;
    projectile.element.style.transform = `translate(${x}px, ${y}px)`;

    elements.gameScreen.appendChild(projectile.element);
    return projectile;
}

function initializeEnemySystem() {
    enemies = [];
    gameState.lastEnemySpawn = null; // Reset spawn timer
    GAME_CONFIG.ENEMY_SPAWN_RATE = 1000; // Reset spawn rate
    console.log('Enemy system initialized');
}

function showWaveNotification(waveNumber) {
    const notification = document.createElement('div');
    notification.className = 'wave-notification';
    notification.textContent = `Wave ${waveNumber}`;
    notification.style.position = 'absolute';
    notification.style.top = '50%';
    notification.style.left = '50%';
    notification.style.transform = 'translate(-50%, -50%)';
    notification.style.color = '#fff';
    notification.style.fontSize = '24px';
    notification.style.fontWeight = 'bold';
    notification.style.textShadow = '0 0 10px #00ff00';
    notification.style.zIndex = '1000';
    
    elements.gameScreen.appendChild(notification);
    
    setTimeout(() => notification.remove(), 2000);
}

// Add CSS styles for enemies
const styleSheet = document.createElement('style');
styleSheet.textContent = `
    .enemy {
        position: absolute;
        width: 40px;
        height: 40px;
        background-color: #ff4400;
        border: 2px solid white;
        box-sizing: border-box;
        pointer-events: none;
        z-index: 100;
    }
    
    .enemy-advanced {
        background-color: #ff0000;
    }
    
    .enemy-basic {
        background-color: #ff4400;
    }
    
    .wave-notification {
        animation: fadeInOut 2s ease-in-out;
    }
    
    @keyframes fadeInOut {
        0% { opacity: 0; transform: translate(-50%, -50%) scale(0.5); }
        10% { opacity: 1; transform: translate(-50%, -50%) scale(1.2); }
        20% { transform: translate(-50%, -50%) scale(1); }
        80% { opacity: 1; }
        100% { opacity: 0; }
    }
`;
document.head.appendChild(styleSheet);

// Add CSS styles for new enemy types
const additionalStyles = `
    .enemy-advanced {
        background-color: #ff0000;
        box-shadow: 0 0 10px #00ffff;
        clip-path: polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%);
    }
    
    .projectile-enemy {
        background-color: #ff0000 !important;
        box-shadow: 0 0 5px #ff0000;
    }
`;

styleSheet.textContent += additionalStyles;

// Add CSS styles for power-ups
const powerUpStyles = `
    .power-up {
        position: absolute;
        cursor: pointer;
        transition: transform 0.2s;
        animation: float 2s infinite ease-in-out;
        pointer-events: none;
        z-index: 100;
    }

    .power-up-inner {
        width: 100%;
        height: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 20px;
    }

    .power-up-symbol {
        color: white;
        text-shadow: 0 0 5px rgba(0,0,0,0.5);
    }

    .power-up-effect {
        position: absolute;
        bottom: -20px;
        left: 50%;
        transform: translateX(-50%);
        white-space: nowrap;
        color: white;
        font-size: 12px;
        text-shadow: 0 0 5px rgba(0,0,0,0.5);
    }
`;

// Add the updated styles
styleSheet.textContent += powerUpStyles;

// Add CSS for new weapon effects
const newWeaponStyles = `
    .projectile-quantum {
        background: linear-gradient(45deg, #7700ff, #ff00ff);
        box-shadow: 0 0 10px #7700ff;
    }
    
    .projectile-phase {
        background: #88ff00;
        opacity: 0.7;
        box-shadow: 0 0 10px #88ff00;
    }
    
    .projectile-ricochet {
        background: #ff8800;
        clip-path: polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%);
    }
    
    .projectile-homing {
        background: #ff4400;
        clip-path: circle(50% at 50% 50%);
        box-shadow: 0 0 15px #ff4400;
    }
`;

styleSheet.textContent += newWeaponStyles;

// Add environmental power-up types while preserving existing ones
const ENVIRONMENTAL_POWERUPS = {
    BLACK_HOLE: {
        id: 'blackhole',
        color: '#000066',
        duration: 5000,
        symbol: '◉',
        effect: 'Black Hole',
        spawnWeight: 5,
        radius: 150
    },
    SOLAR_FLARE: {
        id: 'solarflare',
        color: '#ff6600',
        duration: 4000,
        symbol: '☀',
        effect: 'Solar Flare',
        spawnWeight: 6
    },
    SPACE_FOLD: {
        id: 'spacefold',
        color: '#4422ff',
        duration: 6000,
        symbol: '⇌',
        effect: 'Space Fold',
        spawnWeight: 7
    },
    ASTEROID_CALL: {
        id: 'asteroid',
        color: '#884400',
        duration: 5000,
        symbol: '☄',
        effect: 'Asteroid Call',
        spawnWeight: 8
    },
    REALITY_GLITCH: {
        id: 'glitch',
        color: '#ff00ff',
        duration: 7000,
        symbol: '⌁',
        effect: 'Reality Glitch',
        spawnWeight: 6
    },
    TIME_FREEZE: {
        id: 'freeze',
        color: '#00ffff',
        duration: 3000,
        symbol: '❄',
        effect: 'Time Freeze',
        spawnWeight: 5
    },
    NEBULA_CLOUD: {
        id: 'nebula',
        color: '#ff66ff',
        duration: 8000,
        symbol: '☁',
        effect: 'Nebula Cloud',
        spawnWeight: 7
    },
    QUANTUM_TUNNELING: {
        id: 'tunnel',
        color: '#00ff99',
        duration: 6000,
        symbol: '⊡',
        effect: 'Quantum Tunneling',
        spawnWeight: 7
    },
    SPACE_WAKE: {
        id: 'wake',
        color: '#6600ff',
        duration: 5000,
        symbol: '≈',
        effect: 'Space Wake',
        spawnWeight: 8
    },
    VOID_RIFT: {
        id: 'voidrift',
        color: '#990066',
        duration: 7000,
        symbol: '⌘',
        effect: 'Void Rift',
        spawnWeight: 6
    }
};

// Environmental effects manager
const EnvironmentalSystem = {
    effects: {
        blackHoles: [],
        asteroids: [],
        wakePoints: [],
        voidRifts: [],
        nebulaCloud: null,
        timeFreeze: false,
        spaceWakeActive: false,
        quantumTunnelingActive: false,
        solarFlareActive: false,
        asteroidCallActive: false
    },

    // Initialize system
    init() {
        this.effects = {
            blackHoles: [],
            asteroids: [],
            wakePoints: [],
            voidRifts: [],
            nebulaCloud: null,
            timeFreeze: false,
            spaceWakeActive: false,
            quantumTunnelingActive: false,
            solarFlareActive: false,
            asteroidCallActive: false
        };
    },

    // Create black hole
    createBlackHole(x, y) {
        const blackHole = {
            element: document.createElement('div'),
            x: x,
            y: y,
            radius: ENVIRONMENTAL_POWERUPS.BLACK_HOLE.radius,
            startTime: Date.now(),
            duration: ENVIRONMENTAL_POWERUPS.BLACK_HOLE.duration
        };

        blackHole.element.className = 'environmental-effect black-hole';
        blackHole.element.style.left = `${x - blackHole.radius}px`;
        blackHole.element.style.top = `${y - blackHole.radius}px`;
        elements.gameScreen.appendChild(blackHole.element);
        
        this.effects.blackHoles.push(blackHole);
    },

    // Create void rift
    createVoidRift(x, y) {
        const rift = {
            element: document.createElement('div'),
            x: x,
            y: y,
            width: 100,
            height: 200,
            damageMultiplier: 2,
            startTime: Date.now(),
            duration: ENVIRONMENTAL_POWERUPS.VOID_RIFT.duration
        };

        rift.element.className = 'environmental-effect void-rift';
        rift.element.style.left = `${x - rift.width/2}px`;
        rift.element.style.top = `${y - rift.height/2}px`;
        elements.gameScreen.appendChild(rift.element);
        
        this.effects.voidRifts.push(rift);
    },

    // Create nebula cloud
    createNebulaCloud() {
        if (this.effects.nebulaCloud) return;

        const nebula = {
            element: document.createElement('div'),
            radius: 100,
            startTime: Date.now(),
            duration: ENVIRONMENTAL_POWERUPS.NEBULA_CLOUD.duration
        };

        nebula.element.className = 'environmental-effect nebula-cloud';
        elements.gameScreen.appendChild(nebula.element);
        this.effects.nebulaCloud = nebula;
    },

    // Update all environmental effects
    update(timestamp) {
        this.updateBlackHoles(timestamp);
        this.updateVoidRifts(timestamp);
        this.updateNebulaCloud(timestamp);
        this.updateSpaceWake();
        
        if (this.effects.timeFreeze) {
            enemies.forEach(enemy => {
                enemy.element.style.animationPlayState = 'paused';
            });
        }
    },

    // Black hole effect
    updateBlackHoles(timestamp) {
        this.effects.blackHoles = this.effects.blackHoles.filter(blackHole => {
            const age = timestamp - blackHole.startTime;
            if (age >= blackHole.duration) {
                blackHole.element.remove();
                return false;
            }

            // Pull in enemies and projectiles
            enemies.forEach(enemy => {
                const dx = blackHole.x - enemy.x;
                const dy = blackHole.y - enemy.y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                
                if (distance < blackHole.radius) {
                    const force = (blackHole.radius - distance) / blackHole.radius;
                    enemy.x += dx * force * 0.1;
                    enemy.y += dy * force * 0.1;
                    enemy.health -= 1;
                    
                    if (enemy.health <= 0) {
                        removeEnemy(enemy);
                        createExplosion(enemy.x, enemy.y);
                    }
                }
            });

            return true;
        });
    },

    // Space wake effect
    updateSpaceWake() {
        if (!this.effects.spaceWakeActive) return;

        const wake = {
            x: player.x + player.width/2,
            y: player.y + player.height/2,
            damage: 5,
            duration: 1000
        };

        this.effects.wakePoints.push(wake);
        
        // Clean up old wake points
        this.effects.wakePoints = this.effects.wakePoints.filter(point => {
            const age = Date.now() - point.startTime;
            return age < point.duration;
        });
    },

    // Void rift effect
    updateVoidRifts(timestamp) {
        this.effects.voidRifts = this.effects.voidRifts.filter(rift => {
            const age = timestamp - rift.startTime;
            if (age >= rift.duration) {
                rift.element.remove();
                return false;
            }

            enemies.forEach(enemy => {
                if (this.isInRift(enemy, rift)) {
                    enemy.damageMultiplier = rift.damageMultiplier;
                } else {
                    enemy.damageMultiplier = 1;
                }
            });

            return true;
        });
    },

    // Nebula cloud effect
    updateNebulaCloud(timestamp) {
        if (!this.effects.nebulaCloud) return;

        const nebula = this.effects.nebulaCloud;
        const age = timestamp - nebula.startTime;
        
        if (age >= nebula.duration) {
            nebula.element.remove();
            this.effects.nebulaCloud = null;
            player.element.style.opacity = '1';
            return;
        }

        nebula.element.style.transform = `translate(${player.x}px, ${player.y}px)`;
        player.element.style.opacity = '0.5';

        // Damage nearby enemies
        enemies.forEach(enemy => {
            const dx = player.x - enemy.x;
            const dy = player.y - enemy.y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            
            if (distance < nebula.radius) {
                enemy.health -= 0.1;
                if (enemy.health <= 0) {
                    removeEnemy(enemy);
                    createExplosion(enemy.x, enemy.y);
                }
            }
        });
    },

    // Utility functions
    isInRift(enemy, rift) {
        return enemy.x > rift.x - rift.width/2 &&
               enemy.x < rift.x + rift.width/2 &&
               enemy.y > rift.y - rift.height/2 &&
               enemy.y < rift.y + rift.height/2;
    }
};

// Add CSS for environmental effects
const environmentalStyles = `
    .environmental-effect {
        position: absolute;
        pointer-events: none;
        z-index: 1000;
    }

    .black-hole {
        width: 300px;
        height: 300px;
        background: radial-gradient(circle, rgba(0,0,0,0.8) 0%, rgba(0,0,102,0.5) 50%, transparent 70%);
        border-radius: 50%;
        animation: pulseBlackHole 2s infinite ease-in-out;
    }

    .void-rift {
        background: linear-gradient(90deg, transparent, rgba(153,0,102,0.3), transparent);
        animation: pulseRift 1.5s infinite ease-in-out;
    }

    .nebula-cloud {
        width: 200px;
        height: 200px;
        background: radial-gradient(circle, rgba(255,102,255,0.3) 0%, transparent 70%);
        border-radius: 50%;
        animation: pulseNebula 3s infinite ease-in-out;
    }

    .space-wake {
        position: absolute;
        width: 10px;
        height: 10px;
        background: rgba(102,0,255,0.3);
        border-radius: 50%;
        animation: fadeWake 1s forwards;
    }

    @keyframes pulseBlackHole {
        0%, 100% { transform: scale(1); }
        50% { transform: scale(1.1); }
    }

    @keyframes pulseRift {
        0%, 100% { opacity: 0.3; }
        50% { opacity: 0.5; }
    }

    @keyframes pulseNebula {
        0%, 100% { transform: scale(1); }
        50% { transform: scale(1.2); }
    }

    @keyframes fadeWake {
        0% { opacity: 0.5; }
        100% { opacity: 0; }
    }
`;

styleSheet.textContent += environmentalStyles;

// Unified power-up spawning function
function spawnRandomPowerUp() {
    const allPowerUps = {
        ...POWER_UP_TYPES,
        ...ENVIRONMENTAL_POWERUPS
    };

    // Use weighted selection for better balance
    const totalWeight = Object.values(allPowerUps)
        .reduce((sum, config) => sum + (config.spawnWeight || 5), 0);

    let random = Math.random() * totalWeight;
    let selectedType;

    for (const [type, config] of Object.entries(allPowerUps)) {
        random -= (config.spawnWeight || 5);
        if (random <= 0) {
            selectedType = type;
            break;
        }
    }

    const config = allPowerUps[selectedType];
    const size = config.size || 40;

    // Create power-up object with consistent positioning
    const powerUp = {
        element: document.createElement('div'),
        x: Math.random() * (window.innerWidth - size - 40) + 20,
        y: Math.random() * (window.innerHeight - size - 40) + 20,
        width: size,
        height: size,
        type: selectedType,
        config: config,
        collected: false,
        spawnTime: Date.now()
    };

    // Setup DOM element
    powerUp.element.className = 'power-up';
    powerUp.element.innerHTML = `
        <div class="power-up-inner">
            <span class="power-up-symbol">${config.symbol}</span>
        </div>
        <div class="power-up-effect">${config.effect}</div>
    `;

    // Apply consistent styling with enhanced visuals
    Object.assign(powerUp.element.style, {
        position: 'absolute',
        left: powerUp.x + 'px',
        top: powerUp.y + 'px',
        width: size + 'px',
        height: size + 'px',
        backgroundColor: config.color,
        borderRadius: '50%',
        border: '3px solid white',
        zIndex: '50',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: 'white',
        fontWeight: 'bold',
        fontSize: (size * 0.5) + 'px',
        boxShadow: `0 0 20px ${config.color}, inset 0 0 10px rgba(255,255,255,0.3)`,
        cursor: 'pointer',
        animation: 'float 2s ease-in-out infinite',
        textShadow: '0 0 5px rgba(0,0,0,0.8)',
        background: `radial-gradient(circle at 30% 30%, rgba(255,255,255,0.3), ${config.color})`
    });

    // Add to game screen
    elements.gameScreen.appendChild(powerUp.element);
    powerUps.push(powerUp);

    // Create spawn effect
    createPowerUpSpawnEffect(powerUp.x, powerUp.y, config.color);

    console.log('Power-up spawned:', {
        type: selectedType,
        position: { x: powerUp.x, y: powerUp.y },
        size: { width: powerUp.width, height: powerUp.height },
        windowSize: { width: window.innerWidth, height: window.innerHeight },
        elementPosition: { left: powerUp.element.style.left, top: powerUp.element.style.top }
    });
}

// Add spawn effect
function createPowerUpSpawnEffect(x, y, color) {
    const effect = document.createElement('div');
    effect.className = 'power-up-spawn-effect';
    effect.style.left = `${x}px`;
    effect.style.top = `${y}px`;
    effect.style.borderColor = color;
    
    elements.gameScreen.appendChild(effect);
    
    // Remove effect after animation
    setTimeout(() => effect.remove(), 1000);
}

// Add these styles to your existing styleSheet
const spawnEffectStyles = `
    .power-up-spawn-effect {
        position: absolute;
        width: 40px;
        height: 40px;
        border: 2px solid;
        border-radius: 50%;
        transform: translate(-50%, -50%);
        animation: spawnEffect 1s ease-out forwards;
        pointer-events: none;
        z-index: 999;
    }

    @keyframes spawnEffect {
        0% {
            transform: translate(-50%, -50%) scale(0);
            opacity: 1;
        }
        100% {
            transform: translate(-50%, -50%) scale(2);
            opacity: 0;
        }
    }
`;

styleSheet.textContent += spawnEffectStyles;

// Test function to spawn all powerup types
function testAllPowerups() {
    console.log('Testing all powerup types...');

    const allPowerUps = {
        ...POWER_UP_TYPES,
        ...ENVIRONMENTAL_POWERUPS
    };

    const powerUpTypes = Object.keys(allPowerUps);
    let index = 0;

    const spawnNext = () => {
        if (index < powerUpTypes.length) {
            const type = powerUpTypes[index];
            const config = allPowerUps[type];

            // Create test powerup
            const powerUp = {
                element: document.createElement('div'),
                x: 100 + (index % 5) * 80,
                y: 100 + Math.floor(index / 5) * 80,
                width: config.size || 40,
                height: config.size || 40,
                type: type,
                config: config,
                collected: false,
                spawnTime: Date.now()
            };

            // Setup DOM element
            powerUp.element.className = 'power-up';
            powerUp.element.innerHTML = `
                <div class="power-up-inner">
                    <span class="power-up-symbol">${config.symbol}</span>
                </div>
                <div class="power-up-effect">${config.effect}</div>
            `;

            // Apply styling
            Object.assign(powerUp.element.style, {
                position: 'absolute',
                width: (config.size || 40) + 'px',
                height: (config.size || 40) + 'px',
                backgroundColor: config.color,
                borderRadius: '50%',
                border: '3px solid white',
                zIndex: '50',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                fontWeight: 'bold',
                fontSize: ((config.size || 40) * 0.5) + 'px',
                boxShadow: `0 0 20px ${config.color}`,
                cursor: 'pointer'
            });

            powerUp.element.style.transform = `translate(${powerUp.x}px, ${powerUp.y}px)`;

            elements.gameScreen.appendChild(powerUp.element);
            powerUps.push(powerUp);

            console.log(`Spawned test powerup ${index + 1}/${powerUpTypes.length}: ${type}`);
            index++;

            setTimeout(spawnNext, 200); // Spawn next powerup after 200ms
        } else {
            console.log('All powerup types spawned for testing!');
        }
    };

    spawnNext();
}

// Test function to spawn powerup at specific position
function spawnTestPowerUp(x, y) {
    const config = POWER_UP_TYPES.ENERGY_RESTORE;
    const size = config.size || 40;

    const powerUp = {
        element: document.createElement('div'),
        x: x,
        y: y,
        width: size,
        height: size,
        type: 'ENERGY_RESTORE',
        config: config,
        collected: false,
        spawnTime: Date.now()
    };

    // Setup DOM element
    powerUp.element.className = 'power-up';
    powerUp.element.innerHTML = `
        <div class="power-up-inner">
            <span class="power-up-symbol">${config.symbol}</span>
        </div>
        <div class="power-up-effect">${config.effect}</div>
    `;

    // Apply styling with explicit positioning
    Object.assign(powerUp.element.style, {
        position: 'absolute',
        left: x + 'px',
        top: y + 'px',
        width: size + 'px',
        height: size + 'px',
        backgroundColor: config.color,
        borderRadius: '50%',
        border: '3px solid white',
        zIndex: '50',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: 'white',
        fontWeight: 'bold',
        fontSize: (size * 0.5) + 'px',
        boxShadow: `0 0 20px ${config.color}, inset 0 0 10px rgba(255,255,255,0.3)`,
        cursor: 'pointer',
        animation: 'float 2s ease-in-out infinite',
        textShadow: '0 0 5px rgba(0,0,0,0.8)',
        background: `radial-gradient(circle at 30% 30%, rgba(255,255,255,0.3), ${config.color})`
    });

    // Add to game screen
    elements.gameScreen.appendChild(powerUp.element);
    powerUps.push(powerUp);

    console.log('Test power-up spawned at:', { x, y, elementStyle: powerUp.element.style.left + ', ' + powerUp.element.style.top });
}

// Test function to spawn weapon powerups specifically
function spawnWeaponPowerUpTest() {
    const weaponPowerUps = ['SPECIAL_WEAPON', 'SPREAD_SHOT', 'RAPID_FIRE'];
    const randomWeapon = weaponPowerUps[Math.floor(Math.random() * weaponPowerUps.length)];
    const config = POWER_UP_TYPES[randomWeapon];
    const size = config.size || 40;
    const x = Math.random() * (window.innerWidth - size);
    const y = Math.random() * (window.innerHeight - size);

    const powerUp = {
        element: document.createElement('div'),
        x: x,
        y: y,
        width: size,
        height: size,
        type: randomWeapon,
        config: config,
        collected: false,
        spawnTime: Date.now()
    };

    // Setup DOM element
    powerUp.element.className = 'power-up';
    powerUp.element.innerHTML = `
        <div class="power-up-inner">
            <span class="power-up-symbol">${config.symbol}</span>
        </div>
        <div class="power-up-effect">${config.effect}</div>
    `;

    // Apply styling with explicit positioning
    Object.assign(powerUp.element.style, {
        position: 'absolute',
        left: x + 'px',
        top: y + 'px',
        width: size + 'px',
        height: size + 'px',
        backgroundColor: config.color,
        borderRadius: '50%',
        border: '3px solid white',
        zIndex: '50',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: 'white',
        fontWeight: 'bold',
        fontSize: (size * 0.5) + 'px',
        boxShadow: `0 0 20px ${config.color}, inset 0 0 10px rgba(255,255,255,0.3)`,
        cursor: 'pointer',
        animation: 'float 2s ease-in-out infinite',
        textShadow: '0 0 5px rgba(0,0,0,0.8)',
        background: `radial-gradient(circle at 30% 30%, rgba(255,255,255,0.3), ${config.color})`
    });

    // Add to game screen
    elements.gameScreen.appendChild(powerUp.element);
    powerUps.push(powerUp);

    console.log('Weapon power-up spawned:', { type: randomWeapon, x, y });
}

// Test function to spawn all powerup types for comprehensive testing
function spawnAllPowerUpTypes() {
    const allTypes = [...Object.keys(POWER_UP_TYPES), ...Object.keys(ENVIRONMENTAL_POWERUPS)];
    let xOffset = 50;
    let yOffset = 100;

    allTypes.forEach((type, index) => {
        const isEnvironmental = ENVIRONMENTAL_POWERUPS[type];
        const config = isEnvironmental ? ENVIRONMENTAL_POWERUPS[type] : POWER_UP_TYPES[type];
        const size = config.size || 40;

        // Arrange in a grid
        const x = xOffset + (index % 5) * (size + 20);
        const y = yOffset + Math.floor(index / 5) * (size + 20);

        const powerUp = {
            element: document.createElement('div'),
            x: x,
            y: y,
            width: size,
            height: size,
            type: type,
            config: config,
            collected: false,
            spawnTime: Date.now()
        };

        // Setup DOM element
        powerUp.element.className = 'power-up';
        powerUp.element.innerHTML = `
            <div class="power-up-inner">
                <span class="power-up-symbol">${config.symbol}</span>
            </div>
            <div class="power-up-effect">${config.effect}</div>
        `;

        // Apply styling
        Object.assign(powerUp.element.style, {
            position: 'absolute',
            left: x + 'px',
            top: y + 'px',
            width: size + 'px',
            height: size + 'px',
            backgroundColor: config.color,
            borderRadius: '50%',
            border: '3px solid white',
            zIndex: '50',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'white',
            fontWeight: 'bold',
            fontSize: (size * 0.4) + 'px',
            boxShadow: `0 0 20px ${config.color}, inset 0 0 10px rgba(255,255,255,0.3)`,
            cursor: 'pointer',
            animation: 'float 2s ease-in-out infinite',
            textShadow: '0 0 5px rgba(0,0,0,0.8)',
            background: `radial-gradient(circle at 30% 30%, rgba(255,255,255,0.3), ${config.color})`
        });

        // Add to game screen
        elements.gameScreen.appendChild(powerUp.element);
        powerUps.push(powerUp);
    });

    console.log('Spawned all powerup types:', allTypes.length, 'powerups');
}

// Initialize the game when the page loads
window.addEventListener('load', initGame);

// Duplicate utility functions removed - using unified versions above

// Unified power-up collection function
function collectPowerUp(powerUp, index) {
    if (powerUp.collected) return;

    // Mark as collected first to prevent double collection
    powerUp.collected = true;

    console.log('Collecting power-up:', powerUp.type, 'at position:', powerUp.x, powerUp.y);

    // Create collection effect
    createPowerUpCollectEffect(powerUp.x, powerUp.y, powerUp.config.color);

    // Show notification
    showPowerUpNotification(powerUp.config.effect);

    // Remove from game
    powerUp.element.remove();
    powerUps.splice(index, 1);

    // Handle power-up through slot system
    if (ENVIRONMENTAL_POWERUPS[powerUp.type]) {
        // Environmental power-ups are instant effects, not slotted
        handleEnvironmentalPowerUp(powerUp);
    } else if (powerUp.config.duration === 0) {
        // Instant effect power-ups (like ENERGY_RESTORE) don't go in slots
        activatePowerUp(powerUp);
    } else {
        // Timed power-ups go through the slot system
        handlePowerUpCollection(powerUp);
    }

    // Add score for collecting power-up
    addScore(50);
}

function handleEnvironmentalPowerUp(powerUp) {
    console.log('Activating environmental power-up:', powerUp.type);

    switch (powerUp.type) {
        case 'BLACK_HOLE':
            EnvironmentalSystem.createBlackHole(powerUp.x, powerUp.y);
            break;
        case 'VOID_RIFT':
            EnvironmentalSystem.createVoidRift(powerUp.x, powerUp.y);
            break;
        case 'NEBULA_CLOUD':
            EnvironmentalSystem.createNebulaCloud();
            break;
        case 'TIME_FREEZE':
            EnvironmentalSystem.effects.timeFreeze = true;
            console.log('Time freeze activated for', powerUp.config.duration, 'ms');
            setTimeout(() => {
                EnvironmentalSystem.effects.timeFreeze = false;
                console.log('Time freeze deactivated');
            }, powerUp.config.duration);
            break;
        case 'SPACE_WAKE':
            EnvironmentalSystem.effects.spaceWakeActive = true;
            console.log('Space wake activated for', powerUp.config.duration, 'ms');
            setTimeout(() => {
                EnvironmentalSystem.effects.spaceWakeActive = false;
                console.log('Space wake deactivated');
            }, powerUp.config.duration);
            break;
        case 'SOLAR_FLARE':
            // Create screen-wide damage effect
            console.log('Solar flare activated - screen-wide damage for', powerUp.config.duration, 'ms');
            EnvironmentalSystem.effects.solarFlareActive = true;
            setTimeout(() => {
                EnvironmentalSystem.effects.solarFlareActive = false;
                console.log('Solar flare deactivated');
            }, powerUp.config.duration);
            break;
        case 'SPACE_FOLD':
            // Teleport random enemies
            console.log('Space fold activated - teleporting enemies');
            enemies.forEach(enemy => {
                enemy.x = Math.random() * (window.innerWidth - enemy.width);
                enemy.y = Math.random() * (window.innerHeight - enemy.height);
                enemy.element.style.left = enemy.x + 'px';
                enemy.element.style.top = enemy.y + 'px';
            });
            break;
        case 'ASTEROID_CALL':
            // Create temporary asteroids
            console.log('Asteroid call activated for', powerUp.config.duration, 'ms');
            EnvironmentalSystem.effects.asteroidCallActive = true;
            setTimeout(() => {
                EnvironmentalSystem.effects.asteroidCallActive = false;
                console.log('Asteroid call deactivated');
            }, powerUp.config.duration);
            break;
        case 'REALITY_GLITCH':
            // Random teleportation of enemies
            console.log('Reality glitch activated for', powerUp.config.duration, 'ms');
            const glitchInterval = setInterval(() => {
                enemies.forEach(enemy => {
                    if (Math.random() < 0.3) { // 30% chance per enemy
                        enemy.x = Math.random() * (window.innerWidth - enemy.width);
                        enemy.y = Math.random() * (window.innerHeight - enemy.height);
                        enemy.element.style.left = enemy.x + 'px';
                        enemy.element.style.top = enemy.y + 'px';
                    }
                });
            }, 500);
            setTimeout(() => {
                clearInterval(glitchInterval);
                console.log('Reality glitch deactivated');
            }, powerUp.config.duration);
            break;
        case 'QUANTUM_TUNNELING':
            // Player can phase through enemies
            console.log('Quantum tunneling activated for', powerUp.config.duration, 'ms');
            player.powerUps.quantumTunneling = true;
            player.element.style.opacity = '0.7';
            setTimeout(() => {
                player.powerUps.quantumTunneling = false;
                player.element.style.opacity = '1';
                console.log('Quantum tunneling deactivated');
            }, powerUp.config.duration);
            break;
        default:
            console.log('Unknown environmental power-up:', powerUp.type);
    }
}

// Duplicate function removed - using unified version above

// Duplicate function removed - using unified version above

// Problematic duplicate function removed - using unified collectPowerUp function

// Duplicate completeWave function removed - using the one at line 1412

// Duplicate functions removed - using the ones at lines 1432 and 1460

// Add wave completion styles
const waveCompletionStyles = `
    .wave-completion-animation {
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        text-align: center;
        color: #fff;
        font-family: Arial, sans-serif;
        z-index: 1000;
        animation: waveComplete 3s ease-in-out forwards;
    }

    .wave-completion-text {
        font-size: 48px;
        font-weight: bold;
        text-shadow: 0 0 20px #00ff00;
        margin-bottom: 20px;
    }

    .wave-completion-subtitle {
        font-size: 24px;
        text-shadow: 0 0 10px #00ff00;
    }

    @keyframes waveComplete {
        0% { transform: translate(-50%, -50%) scale(0.5); opacity: 0; }
        10% { transform: translate(-50%, -50%) scale(1.2); opacity: 1; }
        20% { transform: translate(-50%, -50%) scale(1); opacity: 1; }
        80% { opacity: 1; }
        100% { transform: translate(-50%, -50%) scale(0.8); opacity: 0; }
    }
`;

// Add the wave completion styles to the existing stylesheet
styleSheet.textContent += waveCompletionStyles; 

// Add UI elements creation after elements declaration
function createUIElements() {
    // Wave Progress UI
    const waveProgressUI = document.createElement('div');
    waveProgressUI.id = 'wave-progress-ui';
    waveProgressUI.className = 'game-ui wave-progress';
    waveProgressUI.innerHTML = `
        <div class="wave-info">
            <span class="wave-number">Wave <span id="current-wave">1</span></span>
            <div class="wave-progress-bar">
                <div id="wave-progress-fill"></div>
            </div>
            <span class="enemy-count">Enemies: <span id="enemies-remaining">0</span>/<span id="enemies-required">0</span></span>
        </div>
    `;
    elements.gameScreen.appendChild(waveProgressUI);

    // Power-up Slots UI
    const powerUpSlotsUI = document.createElement('div');
    powerUpSlotsUI.id = 'power-up-slots-ui';
    powerUpSlotsUI.className = 'game-ui power-up-slots';
    
    // Create initial slots
    for (let i = 0; i < UI_CONFIG.POWER_UP_SLOTS.MAX; i++) {
        const slot = document.createElement('div');
        slot.className = `power-up-slot ${i < UI_CONFIG.POWER_UP_SLOTS.INITIAL ? 'unlocked' : 'locked'}`;

        // Calculate unlock wave for this slot (slots 2+ use UNLOCK_WAVES array)
        const unlockWaveIndex = i - UI_CONFIG.POWER_UP_SLOTS.INITIAL;
        const unlockWave = unlockWaveIndex >= 0 ? UI_CONFIG.POWER_UP_SLOTS.UNLOCK_WAVES[unlockWaveIndex] : null;
        const isNextToUnlock = i === gameState.powerUpSlots.unlocked;

        slot.innerHTML = `
            <div class="slot-content"></div>
            ${i >= UI_CONFIG.POWER_UP_SLOTS.INITIAL && unlockWave ?
                `<div class="slot-lock ${isNextToUnlock ? 'next-unlock' : ''}">
                    <div class="lock-icon">🔒</div>
                    <div class="lock-wave">Wave ${unlockWave}</div>
                    ${isNextToUnlock ? '<div class="unlock-progress"></div>' : ''}
                </div>` : ''
            }
        `;
        powerUpSlotsUI.appendChild(slot);
    }
    elements.gameScreen.appendChild(powerUpSlotsUI);

    // Add UI elements to the elements object
    elements.waveProgressUI = waveProgressUI;
    elements.powerUpSlotsUI = powerUpSlotsUI;
    elements.waveProgressFill = document.getElementById('wave-progress-fill');
    elements.enemiesRemaining = document.getElementById('enemies-remaining');
    elements.enemiesRequired = document.getElementById('enemies-required');
    elements.currentWave = document.getElementById('current-wave');
}

// Add UI update functions
function updateWaveUI() {
    const currentWaveConfig = WAVE_CONFIG.WAVES[Math.min(gameState.currentWave - 1, WAVE_CONFIG.WAVES.length - 1)];
    const remainingEnemies = currentWaveConfig.enemiesRequired - gameState.enemiesKilledInWave;
    const progressPercentage = (gameState.enemiesKilledInWave / currentWaveConfig.enemiesRequired) * 100;

    elements.currentWave.textContent = gameState.currentWave;
    elements.enemiesRemaining.textContent = remainingEnemies;
    elements.enemiesRequired.textContent = currentWaveConfig.enemiesRequired;
    elements.waveProgressFill.style.width = `${progressPercentage}%`;
}

function updatePowerUpSlotsUI() {
    const slots = elements.powerUpSlotsUI.getElementsByClassName('power-up-slot');

    // Check if slots are full and add visual indicator
    const slotsContainer = elements.powerUpSlotsUI;
    const isFull = gameState.powerUpSlots.equipped.length >= gameState.powerUpSlots.unlocked;

    if (isFull) {
        slotsContainer.classList.add('slots-full');
    } else {
        slotsContainer.classList.remove('slots-full');
    }

    // Update slot states
    Array.from(slots).forEach((slot, index) => {
        // Check if slot should be unlocked based on current wave
        if (index < gameState.powerUpSlots.unlocked) {
            slot.classList.remove('locked');
            slot.classList.add('unlocked');

            // Remove lock overlay if it exists
            const lockOverlay = slot.querySelector('.slot-lock');
            if (lockOverlay) {
                lockOverlay.remove();
            }
        } else {
            // Update next-to-unlock highlighting
            const lockOverlay = slot.querySelector('.slot-lock');
            if (lockOverlay) {
                const isNextToUnlock = index === gameState.powerUpSlots.unlocked;
                if (isNextToUnlock) {
                    lockOverlay.classList.add('next-unlock');
                } else {
                    lockOverlay.classList.remove('next-unlock');
                }
            }
        }

        // Update slot content
        const powerUp = gameState.powerUpSlots.equipped[index];
        const content = slot.querySelector('.slot-content');

        if (powerUp) {
            // Calculate duration progress for timed power-ups
            let durationHTML = '';
            if (powerUp.config.duration > 0 && powerUp.activatedAt) {
                const elapsed = Date.now() - powerUp.activatedAt;
                const progress = Math.max(0, (powerUp.config.duration - elapsed) / powerUp.config.duration);
                const remainingTime = Math.max(0, Math.ceil((powerUp.config.duration - elapsed) / 1000));

                durationHTML = `
                    <div class="power-up-duration-bar">
                        <div class="duration-fill" style="width: ${progress * 100}%"></div>
                    </div>
                    <div class="power-up-timer">${remainingTime}s</div>
                `;
            }

            content.innerHTML = `
                <div class="equipped-power-up" style="background-color: ${powerUp.config.color}">
                    <span class="power-up-symbol">${powerUp.config.symbol}</span>
                    ${durationHTML}
                </div>
            `;

            // Add tooltip with power-up name and effect
            content.title = `${powerUp.type.replace('_', ' ')}: ${powerUp.config.effect}`;
        } else {
            content.innerHTML = '';
            content.title = '';
        }
    });
}

// Modify the power-up collection to handle equipping
function handlePowerUpCollection(powerUp) {
    console.log('Collecting power-up:', powerUp.type, '| Slots:', gameState.powerUpSlots.equipped.length + '/' + gameState.powerUpSlots.unlocked);

    let replacedPowerUp = null;

    // Check if we can equip more power-ups
    if (gameState.powerUpSlots.equipped.length >= gameState.powerUpSlots.unlocked) {
        console.log('All slots full - replacing oldest power-up');
        // Remove oldest power-up if slots are full
        replacedPowerUp = gameState.powerUpSlots.equipped.shift();
        if (replacedPowerUp) {
            deactivatePowerUp(replacedPowerUp);
            clearTimeout(replacedPowerUp.timeoutId); // Clear existing timeout

            // Show replacement notification
            showPowerUpReplacementNotification(replacedPowerUp.type, powerUp.type);
            console.log('Replaced:', replacedPowerUp.type, 'with:', powerUp.type);
        }
    } else {
        const availableSlots = gameState.powerUpSlots.unlocked - gameState.powerUpSlots.equipped.length;
        console.log('Adding to empty slot - available slots:', availableSlots);
    }

    // Add activation timestamp and duration tracking
    powerUp.activatedAt = Date.now();
    powerUp.isActive = true;

    // Add new power-up to equipped slots
    gameState.powerUpSlots.equipped.push(powerUp);
    activatePowerUp(powerUp);
    updatePowerUpSlotsUI();

    console.log('Final slots:', gameState.powerUpSlots.equipped.length + '/' + gameState.powerUpSlots.unlocked,
                '| Equipped:', gameState.powerUpSlots.equipped.map(p => p.type).join(', '));

    // Set up automatic deactivation for timed power-ups
    if (powerUp.config.duration > 0) {
        powerUp.timeoutId = setTimeout(() => {
            deactivateAndRemovePowerUp(powerUp);
        }, powerUp.config.duration);
    }
}

// Add deactivation function for power-ups
function deactivatePowerUp(powerUp) {
    switch(powerUp.type) {
        case 'SHIELD_BOOST':
            player.powerUps.isShielded = false;
            player.element.style.boxShadow = 'none';
            player.element.style.border = 'none';
            break;
        case 'RAPID_FIRE':
            player.shootDelay = player.powerUps.originalShootDelay;
            break;
        case 'SPREAD_SHOT':
            player.powerUps.hasSpreadShot = false;
            break;
        case 'SPECIAL_WEAPON':
            player.powerUps.hasSpecialWeapon = false;
            break;
        // Add other power-up deactivation logic as needed
    }
    powerUp.isActive = false;
}

// Function to deactivate and remove power-up from slots
function deactivateAndRemovePowerUp(powerUp) {
    // Deactivate the power-up effect
    deactivatePowerUp(powerUp);

    // Remove from equipped slots
    const index = gameState.powerUpSlots.equipped.indexOf(powerUp);
    if (index !== -1) {
        gameState.powerUpSlots.equipped.splice(index, 1);
    }

    // Update UI
    updatePowerUpSlotsUI();

    console.log('Power-up expired and removed:', powerUp.type);
}

// Test function for weapon queue system
function testWeaponQueue() {
    const weaponTypes = ['RAPID_FIRE', 'SPREAD_SHOT', 'SPECIAL_WEAPON', 'SHIELD_BOOST'];
    const spacing = 80;

    weaponTypes.forEach((type, index) => {
        setTimeout(() => {
            const config = POWER_UP_TYPES[type];
            const size = config.size || 40;

            const powerUp = {
                element: document.createElement('div'),
                x: 100 + (index * spacing),
                y: 200,
                width: size,
                height: size,
                type: type,
                config: config,
                collected: false,
                spawnTime: Date.now()
            };

            // Setup DOM element
            powerUp.element.className = 'power-up';
            powerUp.element.innerHTML = `
                <div class="power-up-inner">
                    <span class="power-up-symbol">${config.symbol}</span>
                </div>
                <div class="power-up-effect">${config.effect}</div>
            `;

            // Apply styles
            powerUp.element.style.cssText = `
                position: absolute;
                left: ${powerUp.x}px;
                top: ${powerUp.y}px;
                width: ${powerUp.width}px;
                height: ${powerUp.height}px;
                background: ${config.color};
                border: 2px solid rgba(255, 255, 255, 0.8);
                border-radius: 50%;
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: 20px;
                box-shadow: 0 0 20px ${config.color};
                animation: float 2s ease-in-out infinite;
                cursor: pointer;
                z-index: 100;
            `;

            elements.gameScreen.appendChild(powerUp.element);
            powerUps.push(powerUp);

            console.log(`Spawned test ${type} at position ${index + 1}`);
        }, index * 500); // Stagger spawns
    });
}

// Add slot unlock notification
function showSlotUnlockNotification() {
    const notification = document.createElement('div');
    notification.className = 'slot-unlock-notification';
    notification.innerHTML = `
        <div class="unlock-icon">🔓</div>
        <div class="unlock-text">New Power-up Slot Unlocked!</div>
        <div class="unlock-subtext">Slots: ${gameState.powerUpSlots.unlocked}/${UI_CONFIG.POWER_UP_SLOTS.MAX}</div>
    `;
    elements.gameScreen.appendChild(notification);

    // Add unlock animation to the newly unlocked slot
    const slots = elements.powerUpSlotsUI.getElementsByClassName('power-up-slot');
    const newSlot = slots[gameState.powerUpSlots.unlocked - 1];
    if (newSlot) {
        newSlot.classList.add('slot-unlocking');
        setTimeout(() => {
            newSlot.classList.remove('slot-unlocking');
        }, 2000);
    }

    setTimeout(() => notification.remove(), 4000);
}

// Add mid-wave spawn indicator
function showMidWaveSpawnIndicator() {
    const indicator = document.createElement('div');
    indicator.className = 'mid-wave-spawn-indicator';
    indicator.innerHTML = `
        <div class="indicator-icon">⚡</div>
        <div class="indicator-text">Mid-Wave Power-up!</div>
    `;
    elements.gameScreen.appendChild(indicator);

    setTimeout(() => indicator.remove(), 2000);
}

// Add power-up replacement notification
function showPowerUpReplacementNotification(oldType, newType) {
    const notification = document.createElement('div');
    notification.className = 'power-up-replacement-notification';

    const oldConfig = POWER_UP_TYPES[oldType];
    const newConfig = POWER_UP_TYPES[newType];

    notification.innerHTML = `
        <div class="replacement-content">
            <div class="old-powerup">
                <span class="powerup-symbol">${oldConfig.symbol}</span>
                <span class="powerup-name">${oldType.replace('_', ' ')}</span>
            </div>
            <div class="replacement-arrow">→</div>
            <div class="new-powerup">
                <span class="powerup-symbol">${newConfig.symbol}</span>
                <span class="powerup-name">${newType.replace('_', ' ')}</span>
            </div>
        </div>
        <div class="replacement-text">Power-up Replaced!</div>
    `;

    elements.gameScreen.appendChild(notification);
    setTimeout(() => notification.remove(), 2500);
}

// Add UI styles
const uiStyles = `
    .game-ui {
        position: fixed;
        color: ${UI_CONFIG.COLORS.TEXT_PRIMARY};
        font-family: Arial, sans-serif;
        z-index: 1000;
    }

    .wave-progress {
        top: 20px;
        left: 50%;
        transform: translateX(-50%);
        background: rgba(0, 0, 0, 0.7);
        padding: 10px 20px;
        border-radius: 10px;
        text-align: center;
    }

    .wave-info {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 5px;
    }

    .wave-number {
        font-size: 20px;
        font-weight: bold;
    }

    .wave-progress-bar {
        width: 200px;
        height: 10px;
        background: ${UI_CONFIG.COLORS.SLOT_EMPTY};
        border-radius: 5px;
        overflow: hidden;
    }

    #wave-progress-fill {
        width: 0%;
        height: 100%;
        background: #00ff00;
        transition: width 0.3s ease;
    }

    .enemy-count {
        font-size: 14px;
        color: ${UI_CONFIG.COLORS.TEXT_SECONDARY};
    }

    .power-up-slots {
        bottom: 20px;
        left: 50%;
        transform: translateX(-50%);
        display: flex;
        gap: 10px;
        padding: 10px;
        background: rgba(0, 0, 0, 0.7);
        border-radius: 10px;
        transition: all 0.3s ease;
        border: 2px solid transparent;
    }

    .power-up-slots.slots-full {
        border-color: rgba(255, 165, 0, 0.4);
        box-shadow: 0 0 15px rgba(255, 165, 0, 0.2);
        animation: slots-full-pulse 2s ease-in-out infinite;
    }

    @keyframes slots-full-pulse {
        0%, 100% {
            border-color: rgba(255, 165, 0, 0.4);
            box-shadow: 0 0 15px rgba(255, 165, 0, 0.2);
        }
        50% {
            border-color: rgba(255, 165, 0, 0.6);
            box-shadow: 0 0 25px rgba(255, 165, 0, 0.3);
        }
    }

    .power-up-slot {
        width: 50px;
        height: 50px;
        background: ${UI_CONFIG.COLORS.SLOT_EMPTY};
        border-radius: 8px;
        position: relative;
        overflow: hidden;
        transition: all 0.3s ease;
        cursor: pointer;
        border: 2px solid transparent;
    }

    .power-up-slot:hover {
        transform: translateY(-2px);
        box-shadow: 0 4px 12px rgba(255, 255, 255, 0.2);
    }

    .power-up-slot.unlocked:hover {
        border-color: rgba(255, 255, 255, 0.3);
    }

    .power-up-slot.locked {
        background: ${UI_CONFIG.COLORS.SLOT_LOCKED};
        cursor: not-allowed;
    }

    .power-up-slot.locked:hover {
        transform: none;
        box-shadow: none;
    }

    .slot-lock {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.7);
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        font-size: 10px;
        text-align: center;
        color: ${UI_CONFIG.COLORS.TEXT_SECONDARY};
        border-radius: 8px;
    }

    .slot-lock.next-unlock {
        background: rgba(255, 215, 0, 0.1);
        border: 1px solid rgba(255, 215, 0, 0.3);
        animation: next-unlock-pulse 2s infinite ease-in-out;
    }

    .lock-icon {
        font-size: 16px;
        margin-bottom: 2px;
    }

    .lock-wave {
        font-size: 8px;
        font-weight: bold;
    }

    .unlock-progress {
        position: absolute;
        bottom: 2px;
        left: 2px;
        right: 2px;
        height: 2px;
        background: rgba(255, 215, 0, 0.3);
        border-radius: 1px;
    }

    @keyframes next-unlock-pulse {
        0%, 100% {
            background: rgba(255, 215, 0, 0.1);
            border-color: rgba(255, 215, 0, 0.3);
        }
        50% {
            background: rgba(255, 215, 0, 0.2);
            border-color: rgba(255, 215, 0, 0.5);
        }
    }

    .slot-unlocking {
        animation: slot-unlock 2s ease-out;
    }

    @keyframes slot-unlock {
        0% {
            transform: scale(1);
            box-shadow: 0 0 0 rgba(255, 215, 0, 0.7);
        }
        25% {
            transform: scale(1.1);
            box-shadow: 0 0 20px rgba(255, 215, 0, 0.7);
        }
        50% {
            transform: scale(1.05);
            box-shadow: 0 0 30px rgba(255, 215, 0, 0.5);
        }
        100% {
            transform: scale(1);
            box-shadow: 0 0 0 rgba(255, 215, 0, 0);
        }
    }

    .equipped-power-up {
        width: 100%;
        height: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 24px;
        position: relative;
    }

    .power-up-duration {
        position: absolute;
        bottom: 0;
        left: 0;
        width: 100%;
        height: 4px;
        background: rgba(255, 255, 255, 0.3);
    }

    .power-up-duration-bar {
        position: absolute;
        bottom: 0;
        left: 0;
        width: 100%;
        height: 4px;
        background: rgba(255, 255, 255, 0.2);
        border-radius: 2px;
    }

    .duration-fill {
        height: 100%;
        background: rgba(255, 255, 255, 0.8);
        border-radius: 2px;
        transition: width 0.1s linear;
    }

    .power-up-timer {
        position: absolute;
        bottom: 2px;
        right: 2px;
        font-size: 8px;
        color: rgba(255, 255, 255, 0.9);
        text-shadow: 1px 1px 1px rgba(0, 0, 0, 0.8);
        font-weight: bold;
    }

    .slot-content {
        width: 100%;
        height: 100%;
        position: relative;
    }

    .slot-unlock-notification {
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: linear-gradient(135deg, rgba(255, 215, 0, 0.2), rgba(255, 165, 0, 0.2));
        color: #fff;
        padding: 20px;
        border-radius: 15px;
        border: 2px solid rgba(255, 215, 0, 0.5);
        text-align: center;
        animation: notification-fade 4s forwards;
        box-shadow: 0 0 30px rgba(255, 215, 0, 0.3);
    }

    .unlock-icon {
        font-size: 32px;
        margin-bottom: 8px;
        animation: unlock-icon-spin 1s ease-out;
    }

    .unlock-text {
        font-size: 20px;
        font-weight: bold;
        margin-bottom: 5px;
    }

    .unlock-subtext {
        font-size: 14px;
        color: rgba(255, 255, 255, 0.8);
    }

    @keyframes unlock-icon-spin {
        0% { transform: rotate(-90deg) scale(0.5); opacity: 0; }
        50% { transform: rotate(0deg) scale(1.2); opacity: 1; }
        100% { transform: rotate(0deg) scale(1); opacity: 1; }
    }

    .power-up-replacement-notification {
        position: fixed;
        top: 30%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: rgba(255, 165, 0, 0.15);
        border: 2px solid rgba(255, 165, 0, 0.4);
        border-radius: 12px;
        padding: 15px;
        color: #fff;
        text-align: center;
        animation: replacement-fade 2.5s forwards;
        z-index: 1001;
    }

    .replacement-content {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 10px;
        margin-bottom: 8px;
    }

    .old-powerup, .new-powerup {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 4px;
    }

    .old-powerup {
        opacity: 0.6;
    }

    .powerup-symbol {
        font-size: 20px;
    }

    .powerup-name {
        font-size: 10px;
        text-transform: capitalize;
    }

    .replacement-arrow {
        font-size: 16px;
        color: rgba(255, 165, 0, 0.8);
        animation: arrow-pulse 0.5s ease-in-out infinite alternate;
    }

    .replacement-text {
        font-size: 12px;
        font-weight: bold;
        color: rgba(255, 165, 0, 0.9);
    }

    @keyframes replacement-fade {
        0% { opacity: 0; transform: translate(-50%, -30px) scale(0.8); }
        15% { opacity: 1; transform: translate(-50%, -50%) scale(1); }
        85% { opacity: 1; }
        100% { opacity: 0; transform: translate(-50%, -70px) scale(0.8); }
    }

    @keyframes arrow-pulse {
        0% { transform: scale(1); }
        100% { transform: scale(1.2); }
    }

    .mid-wave-spawn-indicator {
        position: fixed;
        top: 20%;
        right: 20px;
        background: linear-gradient(135deg, rgba(255, 255, 0, 0.2), rgba(255, 165, 0, 0.2));
        border: 2px solid rgba(255, 255, 0, 0.6);
        border-radius: 10px;
        padding: 10px 15px;
        color: #fff;
        text-align: center;
        animation: mid-wave-indicator 2s forwards;
        z-index: 1002;
        font-size: 12px;
    }

    .indicator-icon {
        font-size: 16px;
        margin-bottom: 2px;
    }

    .indicator-text {
        font-weight: bold;
        color: rgba(255, 255, 0, 0.9);
    }

    @keyframes mid-wave-indicator {
        0% { opacity: 0; transform: translateX(100px) scale(0.8); }
        15% { opacity: 1; transform: translateX(0) scale(1); }
        85% { opacity: 1; }
        100% { opacity: 0; transform: translateX(50px) scale(0.8); }
    }

    @keyframes notification-fade {
        0% { opacity: 0; transform: translate(-50%, -30px); }
        10% { opacity: 1; transform: translate(-50%, -50%); }
        90% { opacity: 1; }
        100% { opacity: 0; transform: translate(-50%, -70px); }
    }
`;

// Add UI styles to stylesheet
styleSheet.textContent += uiStyles;

// Add styles for the progress bar
const waveTransitionStyles = `
    .wave-completion-progress {
        width: 200px;
        height: 4px;
        background: rgba(255, 255, 255, 0.2);
        border-radius: 2px;
        margin: 10px auto 0;
        overflow: hidden;
    }

    .progress-bar {
        width: 100%;
        height: 100%;
        background: #00ff00;
        transform-origin: left;
        transform: scaleX(0);
    }

    @keyframes progress-bar-fill {
        from { transform: scaleX(1); }
        to { transform: scaleX(0); }
    }
`;

// Add the wave transition styles to the existing stylesheet
styleSheet.textContent += waveTransitionStyles;

// Add new styles for shootable power-ups
const shootablePowerUpStyles = `
    .power-up.shootable {
        position: relative;
    }

    .shootable-indicator {
        position: absolute;
        top: -5px;
        left: -5px;
        right: -5px;
        bottom: -5px;
        border: 2px solid rgba(255, 255, 255, 0.5);
        border-radius: 50%;
        animation: pulse 1.5s infinite ease-in-out;
        pointer-events: none;
    }

    @keyframes pulse {
        0% { transform: scale(1); opacity: 0.5; }
        50% { transform: scale(1.1); opacity: 0.8; }
        100% { transform: scale(1); opacity: 0.5; }
    }
`;

// Add the shootable power-up styles to the existing stylesheet
styleSheet.textContent += shootablePowerUpStyles;

// Add new styles for backup progress bar
const backupProgressStyles = `
    .wave-completion-progress {
        position: relative;
    }

    .backup-progress-bar {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: #ff3300;
        transform-origin: left;
        transform: scaleX(0);
        z-index: 1;
    }

    .progress-bar {
        position: relative;
        z-index: 2;
    }

    @keyframes backup-progress-bar-fill {
        from { transform: scaleX(1); }
        to { transform: scaleX(0); }
    }
`;

// Add the backup progress styles to the existing stylesheet
styleSheet.textContent += backupProgressStyles;

// Add styles for manual start hint
const manualStartStyles = `
    .manual-start-hint {
        font-size: 16px;
        color: #00ff00;
        margin-top: 10px;
        text-shadow: 0 0 5px rgba(0, 255, 0, 0.5);
        animation: pulse-hint 2s infinite ease-in-out;
    }

    @keyframes pulse-hint {
        0%, 100% { opacity: 0.5; }
        50% { opacity: 1; }
    }
`;

// Add the manual start styles to the existing stylesheet
styleSheet.textContent += manualStartStyles;

// Add CSS styles for power-up effects
const style = document.createElement('style');
style.textContent = `
    @keyframes collect-effect {
        0% {
            transform: scale(1);
            opacity: 1;
        }
        100% {
            transform: scale(2);
            opacity: 0;
        }
    }

    @keyframes notification-effect {
        0% {
            transform: translateX(-50%) translateY(0);
            opacity: 0;
        }
        10% {
            transform: translateX(-50%) translateY(0);
            opacity: 1;
        }
        90% {
            transform: translateX(-50%) translateY(0);
            opacity: 1;
        }
        100% {
            transform: translateX(-50%) translateY(-20px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);