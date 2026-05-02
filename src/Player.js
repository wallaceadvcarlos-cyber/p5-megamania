import { Bullet } from './Bullet.js';
import { playLaserSound } from './Audio.js';

export class Player {
    constructor(game) {
        this.game = game;
        this.width = 40;
        this.height = 40;
        this.x = this.game.width / 2 - this.width / 2;
        this.y = this.game.height - this.height - 40; // slightly above energy bar
        this.speed = 0;
        this.maxSpeed = 5;
        this.bullets = [];
        this.shootTimer = 0;
        this.shootInterval = 150; // ms between shots
    }

    update(input, deltaTime) {
        // Movement
        if (input.includes('ArrowLeft')) this.speed = -this.maxSpeed;
        else if (input.includes('ArrowRight')) this.speed = this.maxSpeed;
        else this.speed = 0;

        this.x += this.speed;

        // Boundaries
        if (this.x < 0) this.x = 0;
        if (this.x > this.game.width - this.width) this.x = this.game.width - this.width;

        // Shooting
        if (this.shootTimer > 0) this.shootTimer -= deltaTime;
        if (input.includes(' ') && this.shootTimer <= 0) {
            this.shoot();
            this.shootTimer = this.shootInterval;
        }

        // Update bullets
        this.bullets.forEach(bullet => bullet.update(deltaTime));
        this.bullets = this.bullets.filter(bullet => !bullet.markedForDeletion);
    }

    draw(ctx) {
        // Placeholder drawing for player: a ship-like shape
        ctx.fillStyle = '#00ffff';
        ctx.beginPath();
        ctx.moveTo(this.x + this.width / 2, this.y);
        ctx.lineTo(this.x + this.width, this.y + this.height);
        ctx.lineTo(this.x + this.width / 2, this.y + this.height - 10);
        ctx.lineTo(this.x, this.y + this.height);
        ctx.closePath();
        ctx.fill();

        // Draw bullets
        this.bullets.forEach(bullet => bullet.draw(ctx));
    }

    shoot() {
        this.bullets.push(new Bullet(this.x + this.width / 2 - 2, this.y, -10)); // -10 speed means up
        playLaserSound();
    }
}
