const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
let planeX = 80;
let planeY = 100;
let upPressed = false;

document.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowUp') {
        upPressed = true;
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
    if (upPressed) {
        planeY -= 2;
    } else {
        planeY += 2;
    }
    if (planeY < 0) {
        planeY = 0;
    }
    if (planeY > 405) {
        planeY = 405;
    }
    
    planeX += 2;
    draw();
    requestAnimationFrame(loop);
}
loop();
