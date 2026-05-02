import { drawSprite } from './Sprites.js';

export class Enemy {
    constructor(game, x, y, spriteDef, pixelSize) {
        this.game = game;
        this.x = x;
        this.y = y;
        this.spriteDef = spriteDef;
        this.pixelSize = pixelSize;
        this.width = spriteDef.pixels[0].length * pixelSize;
        this.height = spriteDef.pixels.length * pixelSize;
        this.markedForDeletion = false;
        
        // Movement related
        this.speedX = 0;
        this.speedY = 0;
    }

    update(deltaTime) {
        this.x += this.speedX;
        this.y += this.speedY;

        if (this.y > this.game.height + this.height) {
            this.markedForDeletion = true;
        }
    }

    draw(ctx) {
        drawSprite(ctx, this.spriteDef, this.x, this.y, this.pixelSize);
    }
}
