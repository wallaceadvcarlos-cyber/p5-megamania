export class Bullet {
    constructor(x, y, speedY) {
        this.x = x;
        this.y = y;
        this.width = 4;
        this.height = 15;
        this.speedY = speedY;
        this.markedForDeletion = false;
    }

    update(deltaTime) {
        // Adjust speed based on frame rate if necessary, but fixed step is fine for simple arcade
        this.y += this.speedY;
        // remove if off screen
        if (this.y < -50 || this.y > 650) {
            this.markedForDeletion = true;
        }
    }

    draw(ctx) {
        ctx.fillStyle = '#ffff00'; // Yellow bullet
        ctx.fillRect(this.x, this.y, this.width, this.height);
    }
}
