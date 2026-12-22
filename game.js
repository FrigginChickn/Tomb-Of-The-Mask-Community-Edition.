const tileSize = 40;

const maze = [
    "############",
    "#P....C....#",
    "#.###.###..#",
    "#...#...#..#",
    "###.###.#..#",
    "#.....#...C#",
    "#.###.###..#",
    "#...#......#",
    "###.###.##.#",
    "#....C.#...#",
    "#.......#E.#",
    "############"
];

let player;
let cursors;
let moving = false;

const config = {
    type: Phaser.AUTO,
    width: 480,
    height: 480,
    parent: "game",
    backgroundColor: "#151515",
    scene: { create, update }
};

new Phaser.Game(config);

function create() {
    const scene = this;

    this.add.grid(240, 240, 480, 480, 40, 40, 0x151515, 0, 0x333333, 0.5);

    this.coins = [];
    this.walls = [];

    for (let y = 0; y < maze.length; y++) {
        for (let x = 0; x < maze[y].length; x++) {
            const cell = maze[y][x];
            const px = x * tileSize + 20;
            const py = y * tileSize + 20;

            if (cell === "#") {
                this.add.rectangle(px, py, 40, 40, 0x777777);
            }

            if (cell === "P") {
                player = this.add.circle(px, py, 14, 0xe84a5f);
            }

            if (cell === "C") {
                const coin = this.add.circle(px, py, 7, 0xf5c542);
                this.coins.push(coin);
            }

            if (cell === "E") {
                this.add.rectangle(px, py, 25, 25, 0x39d353);
            }
        }
    }

    cursors = this.input.keyboard.createCursorKeys();
}

function update() {
    if (moving) return;

    let dx = 0;
    let dy = 0;

    if (Phaser.Input.Keyboard.JustDown(cursors.left)) dx = -1;
    else if (Phaser.Input.Keyboard.JustDown(cursors.right)) dx = 1;
    else if (Phaser.Input.Keyboard.JustDown(cursors.up)) dy = -1;
    else if (Phaser.Input.Keyboard.JustDown(cursors.down)) dy = 1;

    if (dx || dy) movePlayer(this, dx, dy);
}

function movePlayer(scene, dx, dy) {
    const x = Math.round(player.x / tileSize - 0.5);
    const y = Math.round(player.y / tileSize - 0.5);

    const nextX = x + dx;
    const nextY = y + dy;

    if (
        nextY < 0 || nextY >= maze.length ||
        nextX < 0 || nextX >= maze[0].length ||
        maze[nextY][nextX] === "#"
    ) return;

    moving = true;

    scene.tweens.add({
        targets: player,
        x: player.x + dx * tileSize,
        y: player.y + dy * tileSize,
        duration: 120,
        onComplete: () => {
            moving = false;

            scene.coins.forEach((coin, index) => {
                if (Phaser.Math.Distance.Between(
                    player.x, player.y, coin.x, coin.y
                ) < 5) {
                    coin.destroy();
                    scene.coins.splice(index, 1);
                }
            });

            if (maze[nextY][nextX] === "E") {
                scene.add.text(110, 220, "LEVEL COMPLETE!", {
                    fontSize: "24px",
                    color: "#39d353"
                });
            }
        }
    });
}
