export const SPRITES = {
    hamburger: {
        pixels: [
            "  OOOOOOOO  ",
            " OOOOOOOOOO ",
            "GGGGGGGGGGGG",
            "MMMMMMMMMMMM",
            " OOOOOOOOOO ",
            "  OOOOOOOO  "
        ],
        colors: {
            'O': '#d4a373', // bun
            'G': '#4ade80', // lettuce
            'M': '#78350f'  // meat
        }
    },
    cookie: {
        pixels: [
            "   OOOOOO   ",
            "  OOOOOOOO  ",
            " OCOOOOCOOO ",
            " OOOOOOOOOO ",
            " OOOOCOOOOO ",
            " OOOOOOOOCO ",
            "  OOOOOOOO  ",
            "   OOOOOO   "
        ],
        colors: {
            'O': '#facc15', // cookie dough
            'C': '#451a03'  // chocolate chip
        }
    },
    iron: {
        pixels: [
            "      SS    ",
            "   SSSSSSSS ",
            "   S      S ",
            "  SSSSSSSSS ",
            " SSSSSSSSSS ",
            "SSSSSSSSSSSS"
        ],
        colors: {
            'S': '#9ca3af' // silver
        }
    },
    bowtie: {
        pixels: [
            "BB        BB",
            "BBBB    BBBB",
            "BBBBBBBBBBBB",
            "BBBBBBBBBBBB",
            "BBBB    BBBB",
            "BB        BB"
        ],
        colors: {
            'B': '#ef4444' // red
        }
    },
    diamond: {
        pixels: [
            "     DD     ",
            "    DDDD    ",
            "   DDDDDD   ",
            "  DDDDDDDD  ",
            "   DDDDDD   ",
            "    DDDD    ",
            "     DD     "
        ],
        colors: {
            'D': '#38bdf8' // light blue
        }
    }
};

export function drawSprite(ctx, spriteDef, x, y, pixelSize) {
    if (!spriteDef) return;
    for (let row = 0; row < spriteDef.pixels.length; row++) {
        for (let col = 0; col < spriteDef.pixels[row].length; col++) {
            const char = spriteDef.pixels[row][col];
            if (char !== ' ') {
                ctx.fillStyle = spriteDef.colors[char];
                ctx.fillRect(x + col * pixelSize, y + row * pixelSize, pixelSize, pixelSize);
            }
        }
    }
}
