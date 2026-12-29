const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');

let planeX = 80;
let planeY = 100;
let upPressed = false;
let downPressed = false;
let gameState = 'flying';
let wind = 0;
let speedY = 0;

document.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowUp') {
        upPressed = true;
    }
    if (event.key === 'ArrowDown') {
        downPressed = true;
    }
    if (event.key === 'r' && gameState !== 'flying') {
        planeX = 80;
        planeY = 100;
        speedY = 0;
        gameState = 'flying';
    }
});

document.addEventListener('keyup', (event) => {
    if (event.key === 'ArrowUp') {
        upPressed = false;
    }
    if (event.key === 'ArrowDown') {
        downPressed = false;
    }
});

setInterval(function () {
    wind = Math.random() * 1.2 - 0.6;
}, 2000);

function draw() {
    ctx.fillStyle = 'skyblue';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = 'seagreen';
    ctx.fillRect(0, 420, 900, 80);

    ctx.fillStyle = 'dimgray';
    ctx.fillRect(500, 420, 350, 15);

    ctx.fillStyle = 'white';
    ctx.fillRect(planeX, planeY, 50, 15);
    ctx.fillRect(planeX, planeY - 12, 10, 12);

    ctx.fillStyle = 'lightgray';
    ctx.fillRect(planeX + 15, planeY + 8, 20, 5);

    ctx.fillStyle = 'steelblue';
    ctx.fillRect(planeX + 38, planeY + 3, 8, 5);

    ctx.fillStyle = 'black';
    ctx.font = '20px Arial';
    ctx.fillText(`Plane Position: (${planeX}, ${planeY.toFixed(0)})`, 10, 30);
    ctx.fillText(`Game State: ${gameState}`, 10, 60);
    ctx.fillText(`Wind: ${wind.toFixed(1)}`, 10, 90);

    ctx.textAlign = 'center';
    ctx.font = 'bold 48px Georgia';

    if (gameState === 'landed') {
        ctx.fillStyle = 'black';
        ctx.fillText('Smooth landing!', 450, 200);
    }

    if (gameState === 'crashed') {
        ctx.fillStyle = 'darkred';
        ctx.fillText('Crashed!', 450, 200);
    }

    if (gameState !== 'flying') {
        ctx.fillStyle = 'black';
        ctx.font = '20px Georgia';
        ctx.fillText('Press R to fly again', 450, 250);
    }

    ctx.textAlign = 'left';
}

function loop() {
    if (gameState === 'flying') {
        if (upPressed) {
            speedY = -1.5;
        } else if (downPressed) {
            speedY = 2.5;
        } else {
            speedY = 1;
        }

        speedY += wind;
        planeY += speedY;
        planeX += 2;

        if (planeY < 0) {
            planeY = 0;
        }

        if (planeY > 405) {
            planeY = 405;
            if (planeX > 500 && planeX < 800 && speedY < 1.8) {
                gameState = 'landed';
            } else {
                gameState = 'crashed';
            }
        }
    }

    draw();
    requestAnimationFrame(loop);
}

loop();