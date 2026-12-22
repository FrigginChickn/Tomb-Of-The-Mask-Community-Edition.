
export default class MenuScene extends Phaser.Scene {

    constructor() {
        super("MenuScene");
    }

    create() {

        this.add.text(480, 180,
            "TOMB OF THE MASK", {
                fontSize: "52px",
                color: "#f5c542",
                fontStyle: "bold",
                stroke: "#4b2675",
                strokeThickness: 6
            }
        ).setOrigin(0.5);

        this.add.text(480, 245,
            "COMMUNITY EDITION", {
                fontSize: "20px",
                color: "#c5a6ed",
                letterSpacing: 8
            }
        ).setOrigin(0.5);

        const playButton = this.add.text(
            480, 390,
            "▶  PLAY",
            {
                fontSize: "30px",
                color: "#ffffff",
                backgroundColor: "#673ab7",
                padding: {
                    x: 35,
                    y: 18
                }
            }
        ).setOrigin(0.5);

        playButton.setInteractive({ useHandCursor: true });

        playButton.on("pointerover", () => {
            playButton.setScale(1.1);
        });

        playButton.on("pointerout", () => {
            playButton.setScale(1);
        });

    }

}
