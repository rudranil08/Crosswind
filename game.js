const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
ctx.fillStyle = 'skyblue';
ctx.fillRect(0, 0, canvas.width, canvas.height);

ctx.fillStyle = 'seagreen';
ctx.fillRect(0, 420, 900, 80);

ctx.fillStyle = 'dimgray';
ctx.fillRect(500,420,350,15);

let planeX = 80;
let planeY = 100;

ctx.fillStyle = 'white';
ctx.fillRect(planeX, planeY, 50, 15);
ctx.fillRect(planeX, planeY - 12, 10, 12);

ctx.fillStyle = 'lightgray';
ctx.fillRect(planeX + 15, planeY + 8 , 20, 5);

ctx.fillStyle='steelblue';
ctx.fillRect(planeX + 38, planeY + 3, 8, 5);



