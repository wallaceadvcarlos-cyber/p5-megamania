import { InputHandler } from './InputHandler.js';
import { Player } from './Player.js';
import { EnemyManager } from './EnemyManager.js';

export class Game {
    constructor(width, height) {
        this.width = width;
        this.height = height;
        this.score = 0;
        this.lives = 3;
        this.energy = 100; // max 100
        this.level = 1;
        this.gameOver = false;
        
        // References to UI elements
        this.scoreElement = document.getElementById('score');
        this.livesElement = document.getElementById('lives');
        this.energyBarElement = document.getElementById('energy-bar');
        this.messageElement = document.getElementById('message');

        this.input = new InputHandler();
        this.player = new Player(this);
        this.enemyManager = new EnemyManager(this);
    }

    update(deltaTime) {
        if (this.gameOver) return;

        // Energy depletes over time
        this.energy -= deltaTime * 0.005; 
        if (this.energy <= 0) {
            this.loseLife();
        }

        this.player.update(this.input.keys, deltaTime);
        this.enemyManager.update(deltaTime);
        this.updateUI();
    }

    draw(ctx) {
        // Draw background/stars (optional)
        this.player.draw(ctx);
        this.enemyManager.draw(ctx);
    }

    loseLife() {
        this.lives--;
        if (this.lives <= 0) {
            this.gameOver = true;
            this.showMessage("GAME OVER", "Press F5 to Restart");
        } else {
            this.energy = 100;
            // Reset player and waves
            this.player.x = this.width / 2 - this.player.width / 2;
            this.player.bullets = [];
            this.enemyManager.startNextWave();
        }
    }

    showMessage(main, sub) {
        this.messageElement.innerHTML = `${main}<br><span style="font-size:16px">${sub}</span>`;
        this.messageElement.classList.remove('hidden');
    }

    updateUI() {
        this.scoreElement.innerText = `SCORE: ${this.score}`;
        this.livesElement.innerText = `LIVES: ${this.lives}`;
        this.energyBarElement.style.width = `${Math.max(0, this.energy)}%`;
    }
}
