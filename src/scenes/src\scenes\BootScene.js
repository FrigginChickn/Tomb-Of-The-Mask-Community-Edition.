
export default class BootScene extends Phaser.Scene {

    constructor() {
        super("BootScene");
    }

    create() {

        this.add.text(480, 260,
            "TOMB OF THE MASK", {
                fontSize: "38px",
                color: "#f5c542",
                fontStyle: "bold"
            }
        ).setOrigin(0.5);

        this.add.text(480, 320,
            "COMMUNITY EDITION", {
                fontSize: "18px",
                color: "#c5a6ed",
                letterSpacing: 5
            }
        ).setOrigin(0.5);

        this.add.text(480, 390,
            "GAME ENGINE INITIALIZED", {
                fontSize: "13px",
                color: "#75e6a3"
            }
        ).setOrigin(0.5);

    }

}
