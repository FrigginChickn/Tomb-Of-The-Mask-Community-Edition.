const config = {
    type: Phaser.AUTO,
    width: 480,
    height: 480,
    parent: "game",
    backgroundColor: "#151515",
    pixelArt: true,
    roundPixels: true,
    scene: {
        create: create,
        update: update
    }
};function create() {
    const scene = this;

    // Create pixel-art textures
    makeTexture(scene, "floor", 40, 40, g => {
        g.fillStyle(0x242630);
        g.fillRect(0, 0, 40, 40);

        g.fillStyle(0x303440);
        g.fillRect(5, 6, 3, 3);
        g.fillRect(29, 24, 4, 3);
        g.fillRect(14, 33, 3, 2);
    });

    makeTexture(scene, "wall", 40, 40, g => {
        g.fillStyle(0x626574);
        g.fillRect(0, 0, 40, 40);

        g.fillStyle(0x85899a);
        g.fillRect(2, 2, 17, 3);
        g.fillRect(22, 2, 15, 3);
        g.fillRect(3, 20, 13, 3);
        g.fillRect(20, 20, 17, 3);

        g.fillStyle(0x424552);
        g.fillRect(0, 17, 40, 3);
        g.fillRect(18, 0, 3, 20);
        g.fillRect(15, 20, 3, 20);
    });

    makeTexture(scene, "player", 16, 16, g => {
        // Mask
        g.fillStyle(0xf2c94c);
        g.fillRect(3, 1, 10, 3);
        g.fillRect(1, 4, 14, 8);
        g.fillRect(3, 12, 10, 3);

        // Eyes
        g.fillStyle(0x171717);
        g.fillRect(4, 6, 2, 3);
        g.fillRect(10, 6, 2, 3);

        // Highlight
        g.fillStyle(0xffffff);
        g.fillRect(4, 5, 2, 1);
    });

    makeTexture(scene, "coin", 12, 12, g => {
        g.fillStyle(0xffc928);
        g.fillRect(3, 0, 6, 12);
        g.fillRect(1, 2, 10, 8);

        g.fillStyle(0xffed8a);
        g.fillRect(4, 2, 3, 6);
    });

    makeTexture(scene, "exit", 24, 24, g => {
        g.fillStyle(0x28d98b);
        g.fillRect(5, 0, 14, 24);
        g.fillRect(1, 4, 22, 16);

        g.fillStyle(0x143d38);
        g.fillRect(8, 4, 8, 16);

        g.fillStyle(0x9affc9);
        g.fillRect(10, 6, 4, 12);
    });

    // Draw the maze
    this.coins = [];

    for (let y = 0; y < maze.length; y++) {
        for (let x = 0; x < maze[y].length; x++) {
            const cell = maze[y][x];
            const px = x * tileSize + 20;
            const py = y * tileSize + 20;

            if (cell !== "#") {
                this.add.image(px, py, "floor");
            }

            if (cell === "#") {
                this.add.image(px, py, "wall");
            }

            if (cell === "P") {
                player = this.add.image(px, py, "player");
                player.setScale(2);
                player.setDepth(2);
            }

            if (cell === "C") {
                const coin = this.add.image(px, py, "coin");
                coin.setScale(1.5);
                this.coins.push(coin);
            }

            if (cell === "E") {
                this.add.circle(
                    px, py, 17, 0x28d98b, 0.2
                );
                this.add.image(px, py, "exit");
            }
        }
    }

    cursors = this.input.keyboard.createCursorKeys();
}function makeTexture(scene, key, width, height, draw) {
    const graphics = scene.make.graphics({
        x: 0,
        y: 0,
        add: false
    });

    draw(graphics);

    graphics.generateTexture(key, width, height);
    graphics.destroy();
}
