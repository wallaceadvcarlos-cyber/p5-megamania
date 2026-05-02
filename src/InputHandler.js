import { initAudio } from './Audio.js';

export class InputHandler {
    constructor() {
        this.keys = [];
        window.addEventListener('keydown', e => {
            initAudio(); // Initialize audio context on first interaction
            if ((e.key === 'ArrowLeft' || 
                 e.key === 'ArrowRight' || 
                 e.key === ' ' || 
                 e.key === 'Enter') && this.keys.indexOf(e.key) === -1) {
                this.keys.push(e.key);
            }
        });
        window.addEventListener('keyup', e => {
            if (e.key === 'ArrowLeft' || 
                e.key === 'ArrowRight' || 
                e.key === ' ' || 
                e.key === 'Enter') {
                this.keys.splice(this.keys.indexOf(e.key), 1);
            }
        });
    }
}
