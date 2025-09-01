class EnemySpawnSystem {
    constructor() {
        this.enemies = [];
        this.spawnTimer = 0;
        this.spawnInterval = 2000; // 2 seconds between spawns
        console.log('EnemySpawnSystem initialized');
    }

    update(deltaTime) {
        // Update spawn timer
        this.spawnTimer += deltaTime;

        // Spawn new enemy if it's time
        if (this.spawnTimer >= this.spawnInterval) {
            this.spawnTimer = 0;
            this.spawnEnemy();
        }

        // Update existing enemies
        for (let i = this.enemies.length - 1; i >= 0; i--) {
            const enemy = this.enemies[i];
            enemy.y += enemy.speed;

            // Remove enemies that are off screen
            if (enemy.y > window.innerHeight) {
                this.enemies.splice(i, 1);
            }
        }
    }

    spawnEnemy() {
        const enemy = {
            x: Math.random() * (window.innerWidth - 40),
            y: -40, // Start above screen
            width: 40,
            height: 40,
            speed: 2
        };
        this.enemies.push(enemy);
        console.log('Enemy spawned:', enemy);
    }

    draw(ctx) {
        // Draw each enemy
        this.enemies.forEach(enemy => {
            // Save context state
            ctx.save();
            
            // Draw enemy as a red square
            ctx.fillStyle = '#FF0000';
            ctx.fillRect(enemy.x, enemy.y, enemy.width, enemy.height);
            
            // Add white border for visibility
            ctx.strokeStyle = '#FFFFFF';
            ctx.lineWidth = 2;
            ctx.strokeRect(enemy.x, enemy.y, enemy.width, enemy.height);
            
            // Restore context state
            ctx.restore();
        });
    }
}

// Create global instance
window.enemySpawnSystem = new EnemySpawnSystem(); 