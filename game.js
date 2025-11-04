// Inicializar Kaboom
kaboom({
    global: true,
    width: 640,
    height: 480,
    scale: 2,
    debug: true,
    canvas: document.querySelector("#game"),
    background: [20, 20, 40],
});

// Cargar sprites y assets
loadSprite("player", "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16'%3E%3Crect fill='%234444ff' width='16' height='16'/%3E%3Crect fill='%23ffffff' x='4' y='4' width='3' height='3'/%3E%3Crect fill='%23ffffff' x='9' y='4' width='3' height='3'/%3E%3Crect fill='%23ffffff' x='4' y='11' width='8' height='2'/%3E%3C/svg%3E");
loadSprite("coin", "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12'%3E%3Ccircle fill='%23ffdd00' cx='6' cy='6' r='6'/%3E%3Ccircle fill='%23ffff44' cx='6' cy='6' r='4'/%3E%3C/svg%3E");
loadSprite("enemy", "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16'%3E%3Crect fill='%23ff4444' width='16' height='16'/%3E%3Crect fill='%23ffffff' x='3' y='4' width='3' height='3'/%3E%3Crect fill='%23ffffff' x='10' y='4' width='3' height='3'/%3E%3Crect fill='%23000000' x='4' y='11' width='8' height='2'/%3E%3C/svg%3E");

// Definir escenas
scene("game", () => {
    // Gravedad
    setGravity(1200);

    // Variables del juego
    let score = 0;
    let totalCoins = 0;

    // Nivel del juego (mapa)
    const level = [
        "                                        ",
        "                                        ",
        "           $     $                      ",
        "                          $    $        ",
        "     =====       =====    ========      ",
        "                                        ",
        "  $                   ^          $      ",
        "======        ====    ====    =========@",
        "                                        ",
    ];

    // Configuración de los bloques
    const levelConfig = {
        tileWidth: 32,
        tileHeight: 32,
        tiles: {
            "=": () => [
                rect(32, 32),
                color(0, 200, 100),
                area(),
                solid(),
                "platform"
            ],
            "$": () => [
                sprite("coin"),
                area(),
                pos(8, 8),
                "coin",
                { value: 10 }
            ],
            "^": () => [
                sprite("enemy"),
                area(),
                pos(8, 8),
                body(),
                patrol(),
                "enemy",
                { dir: 1, speed: 50 }
            ],
            "@": () => [
                rect(32, 32),
                color(255, 215, 0),
                area(),
                solid(),
                pos(0, 0),
                "goal"
            ]
        }
    };

    // Componente de patrulla para enemigos
    function patrol() {
        return {
            id: "patrol",
            require: ["pos"],
            add() {
                this.on("collide", (obj, col) => {
                    if (obj.is("platform") && col.isBottom()) {
                        // Verificar si hay plataforma adelante
                        const nextPos = this.pos.x + (this.dir * 32);
                        const checkGround = get("platform", {
                            recursive: true
                        }).some(p => {
                            return p.pos.x < nextPos + 16 &&
                                   p.pos.x + 32 > nextPos - 16 &&
                                   p.pos.y > this.pos.y;
                        });

                        if (!checkGround) {
                            this.dir *= -1;
                        }
                    }
                    if (obj.is("platform") && (col.isLeft() || col.isRight())) {
                        this.dir *= -1;
                    }
                });
            }
        };
    }

    // Crear el nivel
    const gameLevel = addLevel(level, levelConfig);

    // Contar monedas totales
    totalCoins = get("coin").length;

    // Jugador
    const player = add([
        sprite("player"),
        pos(50, 100),
        area(),
        body(),
        "player",
        {
            speed: 200,
            jumpForce: 500
        }
    ]);

    // Controles del jugador
    onKeyDown("left", () => {
        player.move(-player.speed, 0);
    });

    onKeyDown("right", () => {
        player.move(player.speed, 0);
    });

    onKeyDown("a", () => {
        player.move(-player.speed, 0);
    });

    onKeyDown("d", () => {
        player.move(player.speed, 0);
    });

    onKeyPress("up", () => {
        if (player.isGrounded()) {
            player.jump(player.jumpForce);
        }
    });

    onKeyPress("w", () => {
        if (player.isGrounded()) {
            player.jump(player.jumpForce);
        }
    });

    onKeyPress("space", () => {
        if (player.isGrounded()) {
            player.jump(player.jumpForce);
        }
    });

    // Movimiento de enemigos
    onUpdate("enemy", (enemy) => {
        enemy.move(enemy.speed * enemy.dir, 0);
    });

    // Colisión con monedas
    player.onCollide("coin", (coin) => {
        destroy(coin);
        score += coin.value;
        play("score", {
            volume: 0.5,
            speed: 1.5
        });
    });

    // Colisión con enemigos
    player.onCollide("enemy", (enemy) => {
        shake(10);
        go("lose", score);
    });

    // Llegar a la meta
    player.onCollide("goal", () => {
        const coinsCollected = totalCoins - get("coin").length;
        if (coinsCollected === totalCoins) {
            go("win", score);
        } else {
            shake(5);
        }
    });

    // Caída al vacío
    player.onUpdate(() => {
        if (player.pos.y > 400) {
            go("lose", score);
        }
    });

    // UI - Puntuación
    const scoreLabel = add([
        text("SCORE: 0", { size: 16 }),
        pos(12, 12),
        fixed(),
        { value: 0 }
    ]);

    onUpdate(() => {
        scoreLabel.text = "SCORE: " + score;
    });

    // UI - Monedas restantes
    const coinsLabel = add([
        text("COINS: 0/" + totalCoins, { size: 16 }),
        pos(12, 32),
        fixed()
    ]);

    onUpdate(() => {
        const coinsCollected = totalCoins - get("coin").length;
        coinsLabel.text = "COINS: " + coinsCollected + "/" + totalCoins;
    });

    // Instrucciones
    add([
        text("¡Recoge todas las monedas!", { size: 12 }),
        pos(center().x, 12),
        anchor("center"),
        fixed()
    ]);
});

// Escena de victoria
scene("win", (score) => {
    add([
        text("¡VICTORIA!", { size: 32 }),
        pos(center()),
        anchor("center")
    ]);

    add([
        text("Puntuación: " + score, { size: 24 }),
        pos(center().x, center().y + 40),
        anchor("center")
    ]);

    add([
        text("Presiona ESPACIO para jugar de nuevo", { size: 16 }),
        pos(center().x, center().y + 80),
        anchor("center")
    ]);

    onKeyPress("space", () => {
        go("game");
    });
});

// Escena de derrota
scene("lose", (score) => {
    add([
        text("GAME OVER", { size: 32 }),
        pos(center()),
        anchor("center"),
        color(255, 0, 0)
    ]);

    add([
        text("Puntuación: " + score, { size: 24 }),
        pos(center().x, center().y + 40),
        anchor("center")
    ]);

    add([
        text("Presiona ESPACIO para intentar de nuevo", { size: 16 }),
        pos(center().x, center().y + 80),
        anchor("center")
    ]);

    onKeyPress("space", () => {
        go("game");
    });
});

// Sonidos sintetizados
const audioCtx = new AudioContext();

function play(type, options = {}) {
    const oscillator = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioCtx.destination);

    if (type === "score") {
        oscillator.frequency.value = 800;
        oscillator.type = "square";
    }

    gainNode.gain.setValueAtTime(options.volume || 0.3, audioCtx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.1);

    oscillator.start(audioCtx.currentTime);
    oscillator.stop(audioCtx.currentTime + 0.1);
}

// Iniciar el juego
go("game");
