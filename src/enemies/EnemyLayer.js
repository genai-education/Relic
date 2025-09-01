// Create a new enemy layer system
class EnemyLayer {
    constructor() {
        // Create a new canvas layer for enemies
        this.canvas = document.createElement('canvas');
        this.ctx = this.canvas.getContext('2d');
        
        // Match main game canvas size and style
        this.canvas.style.position = 'absolute';
        this.canvas.style.top = '0';
        this.canvas.style.left = '0';
        this.canvas.style.pointerEvents = 'none'; // Don't block game input
        
        // Add to DOM right after main canvas
        const gameCanvas = document.querySelector('canvas');
        if (gameCanvas && gameCanvas.parentNode) {
            this.canvas.width = gameCanvas.width;
            this.canvas.height = gameCanvas.height;
            gameCanvas.parentNode.insertBefore(this.canvas, gameCanvas.nextSibling);
        }

        // Enemy state
        this.enemies = [];
        this.lastSpawn = 0;
        this.spawnInterval = 2000;

        // Start update loop
        this.startLoop();
        
        console.log('Enemy layer initialized');
    }

    startLoop() {
        const update = (timestamp) => {
            // Clear enemy canvas
            this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

            // Spawn enemies
            if (timestamp - this.lastSpawn > this.spawnInterval) {
                this.spawnEnemy();
                this.lastSpawn = timestamp;
            }

            // Update and draw enemies
            this.enemies = this.enemies.filter(enemy => {
                enemy.y += enemy.speed;
                
                // Draw enemy
                this.ctx.fillStyle = '#FF0000';
                this.ctx.fillRect(enemy.x, enemy.y, enemy.width, enemy.height);
                this.ctx.strokeStyle = '#FFFFFF';
                this.ctx.strokeRect(enemy.x, enemy.y, enemy.width, enemy.height);

                // Remove if offscreen
                return enemy.y < this.canvas.height;
            });

            requestAnimationFrame(update);
        };

        requestAnimationFrame(update);
    }

    spawnEnemy() {
        const enemy = {
            x: Math.random() * (this.canvas.width - 40),
            y: -40,
            width: 40,
            height: 40,
            speed: 2
        };
        this.enemies.push(enemy);
        console.log('Enemy spawned at:', enemy.x, enemy.y);
    }
}

// Create and export instance
window.enemyLayer = new EnemyLayer(); 