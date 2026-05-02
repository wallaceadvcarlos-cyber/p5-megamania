import { Enemy } from './Enemy.js';
import { Bullet } from './Bullet.js';
import { SPRITES } from './Sprites.js';
import { playExplosionSound } from './Audio.js';

export class EnemyManager {
    constructor(game) {
        this.game = game;
        this.enemies = [];
        this.enemyTypes = [
            SPRITES.hamburger,
            SPRITES.cookie,
            SPRITES.iron,
            SPRITES.bowtie,
            SPRITES.diamond
        ];
        this.enemyBullets = [];
        
        // Wave properties
        this.wavePattern = 0; // 0: descending rows, 1: zigzag
        this.pixelSize = 4;
        this.baseSpeed = 1;

        this.startNextWave();
    }

    startNextWave() {
        this.enemies = [];
        const typeIndex = (this.game.level - 1) % this.enemyTypes.length;
        const spriteDef = this.enemyTypes[typeIndex];
        
        // Increase difficulty
        this.baseSpeed = 1 + (this.game.level * 0.2);
        this.wavePattern = this.game.level % 2; 
        
        // Spawn grid
        const cols = 8;
        const rows = 3;
        const padding = 60;
        const startX = 100;
        const startY = 50;

        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                const enemy = new Enemy(
                    this.game,
                    startX + c * padding,
                    startY + r * padding,
                    spriteDef,
                    this.pixelSize
                );
                
                if (this.wavePattern === 0) {
                    // Descending rows
                    enemy.speedX = this.baseSpeed;
                    enemy.speedY = this.baseSpeed * 0.05; // bem lento
                } else {
                    // Zigzag
                    enemy.speedX = this.baseSpeed * 1.5;
                    enemy.speedY = this.baseSpeed * 0.1; // bem lento também
                }
                this.enemies.push(enemy);
            }
        }
    }

    update(deltaTime) {
        let hitWall = false;

        this.enemies.forEach(enemy => {
            enemy.update(deltaTime);
            if (enemy.x <= 0 || enemy.x + enemy.width >= this.game.width) {
                hitWall = true;
            }
        });

        if (hitWall) {
            this.enemies.forEach(enemy => {
                enemy.speedX *= -1;
                if (this.wavePattern === 0) {
                    enemy.y += 5; // drop down menor ao bater na parede
                }
            });
        }

        // Enemy shooting logic
        if (Math.random() < 0.02 * this.game.level && this.enemies.length > 0) {
            const randomEnemy = this.enemies[Math.floor(Math.random() * this.enemies.length)];
            this.enemyBullets.push(new Bullet(randomEnemy.x + randomEnemy.width / 2, randomEnemy.y + randomEnemy.height, 5 + this.game.level)); // downward
        }

        // Update enemy bullets
        this.enemyBullets.forEach(b => b.update(deltaTime));
        this.enemyBullets = this.enemyBullets.filter(b => !b.markedForDeletion);

        // Check Collisions
        this.checkCollisions();

        this.enemies = this.enemies.filter(e => !e.markedForDeletion);

        // Wave cleared
        if (this.enemies.length === 0) {
            this.game.level++;
            this.game.energy = 100; // Refill energy
            this.enemyBullets = [];
            this.startNextWave();
        }
    }

    draw(ctx) {
        this.enemies.forEach(enemy => enemy.draw(ctx));
        this.enemyBullets.forEach(bullet => bullet.draw(ctx));
    }

    checkCollisions() {
        const player = this.game.player;

        this.enemies.forEach(enemy => {
            // Player vs Enemy
            if (this.checkAABB(player, enemy)) {
                enemy.markedForDeletion = true;
                playExplosionSound();
                this.game.loseLife();
            }

            // Bullet vs Enemy
            player.bullets.forEach(bullet => {
                if (!bullet.markedForDeletion && this.checkAABB(bullet, enemy)) {
                    bullet.markedForDeletion = true;
                    enemy.markedForDeletion = true;
                    playExplosionSound();
                    this.game.score += 10 * this.game.level;
                }
            });
        });

        // Enemy Bullet vs Player
        this.enemyBullets.forEach(bullet => {
            if (!bullet.markedForDeletion && this.checkAABB(bullet, player)) {
                bullet.markedForDeletion = true;
                playExplosionSound();
                this.game.loseLife();
            }
        });
    }

    checkAABB(rect1, rect2) {
        return (
            rect1.x < rect2.x + rect2.width &&
            rect1.x + rect1.width > rect2.x &&
            rect1.y < rect2.y + rect2.height &&
            rect1.y + rect1.height > rect2.y
        );
    }
}
