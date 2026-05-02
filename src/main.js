import './style.css'
import { Game } from './Game.js'

const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

const game = new Game(canvas.width, canvas.height);

let lastTime = 0;

function animate(timeStamp) {
    const deltaTime = timeStamp - lastTime;
    lastTime = timeStamp;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    game.update(deltaTime);
    game.draw(ctx);

    requestAnimationFrame(animate);
}

// Start game loop
requestAnimationFrame(animate);
