const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
let planeX = 80;
let planeY = 100;
let upPressed = false;
let gameState = 'flying';


document.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowUp') {
        upPressed = true;
    }
});
document.addEventListener('keyup', (event) => {
    if (event.key === 'ArrowUp') {
        upPressed = false;
    }
});






function draw() {
    ctx.fillStyle = 'skyblue';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = 'seagreen';
    ctx.fillRect(0, 420, 900, 80);

    ctx.fillStyle = 'dimgray';
    ctx.fillRect(500,420,350,15);



    ctx.fillStyle = 'white';
    ctx.fillRect(planeX, planeY, 50, 15);
    ctx.fillRect(planeX, planeY - 12, 10, 12);

    ctx.fillStyle = 'lightgray';
    ctx.fillRect(planeX + 15, planeY + 8 , 20, 5);

    ctx.fillStyle='steelblue';
    ctx.fillRect(planeX + 38, planeY + 3, 8, 5);

}

function loop() { 
    if (gameState === 'flying') {   
        if (upPressed) {
            planeY -= 1.5;
        } else {
            planeY += 1;
        }
        if (planeY < 0) {
            planeY = 0;
        }
        if (planeY > 405) {
            planeY = 405;
            if (planeX > 500 && planeX < 800) {
                gameState = 'landed';
            }else {
                gameState = 'crashed';
            }

        }
        planeX += 2;
    }
    
    draw();
    ctx.fillStyle = 'black';
    ctx.font = '20px Arial';
    ctx.fillText(`Plane Position: (${planeX}, ${planeY})`, 10, 30);
    ctx.fillText(`Game State: ${gameState}`, 10, 60);
    requestAnimationFrame(loop);
}
loop();
