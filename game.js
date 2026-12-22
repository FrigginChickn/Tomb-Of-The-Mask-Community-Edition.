
const config = {
    type: Phaser.AUTO,

    width: 480,
    height: 480,

    parent: "game",

    backgroundColor: "#151515",

    scene: {
        create: create,
        update: update
    }
};

const game = new Phaser.Game(config);

let player;
let cursors;
let walls;
let moving = false;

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

function create() {

    walls = this.physics.add.staticGroup();

    // Draw the maze
    for (let y = 0; y < maze.length; y++) {

        for (let x = 0; x < maze[y].length; x++) {

            const cell = maze[y][x];

            const px = x * tileSize + 20;
            const py = y * tileSize + 20;

            if (cell === "#") {

                const wall = this.add.rectangle(
                    px, py, 40, 40, 0x777777
                );

                this.physics.add.existing(wall, true);
                walls.add(wall);

            }

            if (cell === "P") {

                player = this.add.circle(
                    px, py, 14, 0xe84a5f
                );

                this.physics.add.existing(player);

                player.body.setCircle(14);
            }

            if (cell === "C") {

                this.add.circle(
                    px, py, 7, 0xf5c542
                );
            }

            if (cell === "E") {

                this.add.rectangle(
                    px, py, 25, 25, 0x39d353
                );
            }
        }
    }

    this.physics.add.collider(player, walls);

    cursors = this.input.keyboard.createCursorKeys();
}

function update() {

    if (moving) return;

    let dx = 0;
    let dy = 0;

    if (Phaser.Input.Keyboard.JustDown(cursors.left)) {
        dx = -1;
    }

    else if (Phaser.Input.Keyboard.JustDown(cursors.right)) {
        dx = 1;
    }

    else if (Phaser.Input.Keyboard.JustDown(cursors.up)) {
        dy = -1;
    }

    else if (Phaser.Input.Keyboard.JustDown(cursors.down)) {
        dy = 1;
    }

    if (dx !== 0 || dy !== 0) {
        movePlayer(dx, dy);
    }
}

function movePlayer(dx, dy) {

    moving = true;

    const distance = tileSize;

    const targetX = player.x + dx * distance;
    const targetY = player.y + dy * distance;

    this.tweens.add({
        targets: player,

        x: targetX,
        y: targetY,

        duration: 120,

        onComplete: () => {
            moving = false;
        }
    });
}
