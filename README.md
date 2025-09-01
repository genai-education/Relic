# Relic Space Shooter

A fast-paced wave-based space shooter game built with pure HTML, JavaScript, and CSS. Navigate your spaceship through increasingly challenging waves of enemies while collecting power-ups and achieving high scores.

## Features

### Core Gameplay
- **Wave-based Combat**: Progress through increasingly difficult waves of enemies
- **Spaceship Controls**: Smooth WASD/arrow key movement with mouse/spacebar shooting
- **Enemy AI Systems**: Multiple enemy types with different behaviors and attack patterns
- **Power-up Collection**: Collect various power-ups to enhance your spaceship's capabilities
- **Progressive Difficulty**: Each wave introduces more enemies and increased challenge
- **High Score Tracking**: Local storage-based high score system with persistent leaderboard

### Technical Features
- **Canvas-based Rendering**: Smooth 60 FPS gameplay with HTML5 Canvas
- **Responsive Design**: Mobile-friendly interface with touch controls
- **Asset Management**: Built-in placeholder sprites with support for custom assets
- **Game State Management**: Comprehensive pause, resume, and game over systems
- **Performance Optimized**: Efficient collision detection and memory management

## Quick Start

1. Open `index.html` in a modern web browser
2. Click "Start Game" to begin playing
3. Use WASD or arrow keys to move your spaceship
4. Use mouse click or spacebar to shoot at enemies
5. Collect power-ups to enhance your abilities
6. Survive waves of enemies to achieve high scores

## Setup Instructions (Optional Asset Customization)

The game includes built-in placeholder sprites and works immediately. For custom graphics:

1. Create an `assets` directory in the root folder
2. Add the following sprite images to the `assets` directory:
   - `player-sheet0.png` - Player spaceship sprite
   - `enemy-sheet0.png` - Basic enemy sprite
   - `enemy2-sheet0.png` - Advanced enemy sprite
   - `bullet-sheet0.png` - Player projectile sprite
   - `enemybullet-sheet0.png` - Enemy projectile sprite
   - `star-sheet0.png` - Star background sprite
   - `earth-sheet0.png` - Earth background sprite

## Sprite Requirements

### Player Ship (player-sheet0.png)
- Size: 50x50 pixels
- Format: PNG with transparency
- Style: Futuristic spaceship design

### Basic Enemy (enemy-sheet0.png)
- Size: 40x40 pixels
- Format: PNG with transparency
- Style: Simple alien ship design

### Advanced Enemy (enemy2-sheet0.png)
- Size: 40x40 pixels
- Format: PNG with transparency
- Style: More complex alien ship design

### Projectiles
- Player Bullet (bullet-sheet0.png)
  - Size: 10x10 pixels
  - Format: PNG with transparency
  - Style: Blue energy projectile

- Enemy Bullet (enemybullet-sheet0.png)
  - Size: 10x10 pixels
  - Format: PNG with transparency
  - Style: Red energy projectile

### Background Elements
- Stars (star-sheet0.png)
  - Size: 32x32 pixels
  - Format: PNG with transparency
  - Style: Various star designs

- Earth (earth-sheet0.png)
  - Size: 512x512 pixels
  - Format: PNG with transparency
  - Style: Earth from space view

## Game Features

### Core Gameplay
- **Wave-based Combat**: Progress through increasingly challenging waves of enemies
- **Manual Shooting**: Player-controlled firing with mouse click or spacebar
- **WASD/Arrow Movement**: Keyboard-based spaceship navigation
- **Power-up Collection**: Multiple power-up types enhance player capabilities
- **Health System**: Health management with regeneration mechanics
- **Progressive Difficulty**: Each wave increases enemy count and challenge

### Technical Features
- **Canvas Rendering**: Smooth 60 FPS gameplay with HTML5 Canvas
- **Collision Detection**: Precise hit detection for projectiles and entities
- **High Score Tracking**: Local storage-based persistent leaderboard
- **Responsive Design**: Mobile-friendly interface with touch support
- **Asset Management**: Built-in placeholder sprites with custom asset support
- **Game State Management**: Comprehensive pause, resume, and game over systems

## Controls

### Keyboard Controls
- **Movement**: WASD keys or Arrow keys to navigate your spaceship
- **Shooting**: Spacebar to fire projectiles at enemies
- **Pause**: ESC key to pause/unpause the game

### Mouse Controls
- **Shooting**: Left mouse click to fire projectiles
- **Menu Navigation**: Click buttons for menu interactions

### Mobile/Touch Controls
- **Movement**: Touch and drag to move the player ship
- **Shooting**: Automatic firing when enemies are present
- **Menu**: Touch interface for all menu interactions

## Gameplay Strategy

### Survival Tips
1. **Keep Moving**: Constant movement helps avoid enemy projectiles
2. **Use Screen Edges**: Tactical positioning at screen boundaries
3. **Prioritize Health**: Collect health power-ups when health is low
4. **Manage Waves**: Clear enemies systematically to avoid being overwhelmed

### Power-up Strategy
- **Health Power-ups**: Green indicators restore player health
- **Weapon Upgrades**: Blue power-ups enhance firing rate and damage
- **Shield Systems**: Yellow power-ups provide temporary protection
- **Speed Boosts**: Red power-ups increase movement speed

## Performance Tips

1. Game runs at 60 FPS on modern browsers
2. Built-in placeholder sprites ensure immediate functionality
3. Canvas rendering provides smooth performance across devices
4. Local storage efficiently manages high scores and settings

## Browser Compatibility

The game works on all modern browsers that support:
- **HTML5 Canvas**: For game rendering and graphics
- **JavaScript ES6+**: For game logic and mechanics
- **Local Storage**: For high score persistence
- **Keyboard/Mouse Events**: For player input handling
- **Touch Events**: For mobile device compatibility
- **RequestAnimationFrame**: For smooth 60 FPS gameplay

### Tested Browsers
- Chrome 90+ ✅
- Firefox 88+ ✅
- Safari 14+ ✅
- Edge 90+ ✅
- Mobile browsers with Canvas support ✅

## Development

### Architecture
- **Modular Design**: Separate managers for enemies, entities, and game systems
- **Canvas Rendering**: Hardware-accelerated 2D graphics with smooth animations
- **Game Loop**: 60 FPS update cycle with delta time calculations
- **Asset System**: Built-in placeholder sprites with custom asset support

### Customization
1. **Gameplay**: Edit `game.js` for mechanics, waves, and power-ups
2. **Visuals**: Modify `styles.css` for UI styling and layout
3. **Structure**: Update `index.html` for interface changes
4. **Assets**: Replace placeholder sprites in `/assets` directory

## Technical Details

- **Zero Dependencies**: Pure HTML5, CSS3, and JavaScript implementation
- **Cross-Platform**: Works on desktop and mobile browsers
- **Performance Optimized**: 60 FPS gameplay with efficient collision detection
- **Local Storage**: High score persistence across browser sessions
- **Responsive Design**: Adapts to different screen sizes and orientations

## Credits

Created as a modern web-based space shooter game demonstrating advanced Canvas API usage and game development techniques.