# Power-Up System Documentation

## Overview
The game features two types of power-ups:
1. Regular Power-Ups (POWER_UP_TYPES)
2. Environmental Power-Ups (ENVIRONMENTAL_POWERUPS)

## Power-Up Types

### Regular Power-Ups
- **SHIELD_BOOST**: Provides temporary invulnerability
- **RAPID_FIRE**: Increases shooting speed
- **SPREAD_SHOT**: Enables multi-directional shooting
- **ENERGY_RESTORE**: Restores 50 health points
- **SPECIAL_WEAPON**: Activates special weapon mode

### Environmental Power-Ups
- **BLACK_HOLE**: Creates a gravity well that pulls and damages enemies
- **VOID_RIFT**: Creates a damage amplification zone
- **NEBULA_CLOUD**: Creates a damaging cloud around the player
- **TIME_FREEZE**: Temporarily freezes enemies
- **SPACE_WAKE**: Creates damaging trail behind player

## How Power-Ups Work

### 1. Spawning Process
```javascript
function spawnRandomPowerUp() {
    // Combines both regular and environmental power-ups
    const allPowerUps = {
        ...POWER_UP_TYPES,
        ...ENVIRONMENTAL_POWERUPS
    };
    // Randomly selects a power-up type
    // Creates power-up element with visual properties
    // Adds to game screen
}
```

### 2. Visual Representation
- Each power-up has:
  - Unique symbol (emoji)
  - Distinctive color
  - Effect text
  - Glowing border
  - Floating animation

### 3. Collection Detection
The game checks for collisions between player and power-ups using:
```javascript
if (playerBox.left < powerUpBox.right &&
    playerBox.right > powerUpBox.left &&
    playerBox.top < powerUpBox.bottom &&
    playerBox.bottom > powerUpBox.top)
```

### 4. Collection Effects
When collected:
1. Power-up disappears
2. Visual collection effect plays
3. Notification appears
4. Effect is activated

### 5. Effect Application
Different effects based on power-up type:

#### Regular Power-Ups
- **SHIELD_BOOST**: 
  - Activates player shield
  - Adds glowing effect
  - Duration: 5000ms

- **RAPID_FIRE**:
  - Reduces shoot delay by 66%
  - Duration: 8000ms

- **SPREAD_SHOT**:
  - Enables triple-shot
  - Duration: 6000ms

- **ENERGY_RESTORE**:
  - Instant +50 health
  - Caps at MAX_HEALTH (200)

- **SPECIAL_WEAPON**:
  - Activates special weapon mode
  - Duration: 10000ms

#### Environmental Power-Ups
- **BLACK_HOLE**:
  - Creates pulling effect
  - Damages nearby enemies
  - Duration: 5000ms

- **VOID_RIFT**:
  - Creates damage amplification zone
  - Duration: 7000ms

- **NEBULA_CLOUD**:
  - Creates damaging aura
  - Duration: 8000ms

- **TIME_FREEZE**:
  - Freezes enemy movement
  - Duration: 3000ms

- **SPACE_WAKE**:
  - Creates damaging trail
  - Duration: 5000ms

## Visual Feedback System

### 1. Collection Animation
```css
@keyframes collect-effect {
    0% { transform: scale(1); opacity: 1; }
    100% { transform: scale(2); opacity: 0; }
}
```

### 2. Notification System
```css
@keyframes notification-effect {
    0% { transform: translate(-50%, 20px); opacity: 0; }
    20% { transform: translate(-50%, 0); opacity: 1; }
    80% { opacity: 1; }
    100% { transform: translate(-50%, -20px); opacity: 0; }
}
```

## Power-Up Configuration

### Regular Power-Up Settings
```javascript
const POWER_UP_CONFIG = {
    BASE_SPAWN_RATE: 5000,    // 5 seconds
    MIN_SPAWN_RATE: 3000,     // 3 seconds
    MAX_ACTIVE: 3,            // Maximum on screen
    SPEED: 2                  // Fall speed
};
```

### Spawn Weights
Power-ups have different spawn probabilities:
- ENERGY_RESTORE: 25%
- RAPID_FIRE: 20%
- SHIELD_BOOST: 15%
- SPREAD_SHOT: 15%
- SPECIAL_WEAPON: 10%
- Environmental power-ups: 5-8% each

## Debug Information
The system includes extensive console logging:
- Power-up spawning
- Collision detection
- Effect activation
- Effect expiration

## Manual Spawning
Power-ups can be manually spawned using the spacebar key for testing purposes. 