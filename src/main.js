
import BootScene from "./scenes/BootScene.js";

const config = {
    type: Phaser.AUTO,

    width: 960,
    height: 640,

    parent: "game-container",

    backgroundColor: "#100d1c",

    antialias: true,

    scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH
    },

    scene: [
        BootScene
    ]
};

const game = new Phaser.Game(config);
