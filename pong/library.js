let paused = true;
let gameOver = false;
let x;
let y;
let dx = -6;
let dy = 1.5;
let ctx;
let WIDTH;
let HEIGHT;
let TOP = canvas.getBoundingClientRect().top;
let intervalId = 0;
let canvasMinY = 0;
let canvasMaxY = 0;

let paddle1y;
let paddle1h = 70;
let paddle1w = 10;
let upDown = false;
let downDown = false;
let scoreP1 = 0;
let paddle2y;
let paddle2h = 70;
let paddle2w = 10;
let wDown = false;
let sDown = false;
let scoreP2 = 0;

function circle(x, y, r) {
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI*2, true);
    ctx.closePath();
    ctx.fill();
}

function rect(x, y, w, h) {
    ctx.beginPath();
    ctx.rect(x, y, w, h);
    ctx.closePath();
    ctx.fill();
}

function text(x, y, txt) {
    ctx.textBaseline = "middle"; 
    ctx.fillText(txt, x, y);
}

function clear() {
    ctx.clearRect(0, 0, WIDTH, HEIGHT);
    rect(0, 0, WIDTH, HEIGHT);
}

function onKeyDown(evt) {
    switch (evt.keyCode) {
        case 38: upDown = true; break;
        case 40: downDown = true; break;
        case 87: wDown = true; break;
        case 83: sDown = true; break;
    }
}

function onKeyUp(evt) {
    switch (evt.keyCode) {
        case 38: upDown = false; break;
        case 40: downDown = false; break;
        case 87: wDown = false; break;
        case 83: sDown = false; break;
    }
}

document.addEventListener('keydown', onKeyDown);
document.addEventListener('keyup', onKeyUp);

function onMouseEvent(evt) {
    if (evt.pageY > canvasMinY && evt.pageY < canvasMaxY) {
        paddle1y = evt.pageY - (paddle1h / 2) - canvasMinY;
    }
}

document.addEventListener('mousemove', onMouseEvent);

function resizeCanvas() {
    var imgData = ctx.getImageData(0,0, canvas.width, canvas.height);
    WIDTH = window.innerWidth;
    HEIGHT = window.innerHeight;
    canvas.width = WIDTH;
    canvas.height = HEIGHT;
    ctx.putImageData(imgData, 0, 0);
}

window.addEventListener('resize', resizeCanvas);
document.addEventListener('orientationchange', resizeCanvas);

// TODO: Make this better
function togglePause(evt) {
    if (evt.keyCode == 80) {
        if (paused)
            paused = false;
        else
            paused = true;
    }
}

document.addEventListener('keydown', togglePause);

function init() {
    console.log("New game started");
    let canvas = document.getElementById('canvas');
    ctx = canvas.getContext('2d');
    resizeCanvas();

    x = WIDTH / 2;
    y = HEIGHT / 2;

    paddle1y = HEIGHT / 2;
    paddle2y = HEIGHT / 2;
    canvasMinY = TOP;
    canvasMaxY = canvasMinY + HEIGHT;
    intervalId = setInterval(draw, 10);
}

