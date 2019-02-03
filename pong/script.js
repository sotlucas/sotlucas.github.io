let maxScore = 10;
let ballColor = "#FFFFFF";
let backColor = "#38618C";
let paddleColor = "#FFFFFF";
let textColor = "rgba(255,255,255,0.2)";
let middleColor = "rgba(255,255,255,0.2)";
let ballr = 10;

function winScreen(player) {
    ctx.fillStyle = backColor;
    clear();
    // Setting text
    ctx.fillStyle = textColor;
    ctx.font = "100px sans-serif";
    let txt = "Ganó el jugador " + player + "!";
    txtWidth = ctx.measureText(txt).width;
    text((WIDTH / 2) - (txtWidth / 2), (HEIGHT / 2), txt);
}

function draw() {
    // Elements
    ctx.fillStyle = backColor;
    clear();
    ctx.fillStyle = ballColor;
    circle(x, y, ballr);
    ctx.fillStyle = middleColor;
    rect((WIDTH / 2) - 2.5, 0, 5, HEIGHT);

    // Setting text
    ctx.fillStyle = textColor;
    ctx.font = "350px sans-serif";
    scoreP1W = ctx.measureText(scoreP1).width;
    scoreP2W = ctx.measureText(scoreP2).width;
    text((WIDTH / 4) - (scoreP1W / 2), (HEIGHT / 2), scoreP1);
    text((WIDTH * 3/4) - (scoreP2W / 2), (HEIGHT / 2), scoreP2);

    // Paddle ONE
    if (sDown) paddle1y += 10;
    else if (wDown) paddle1y -= 10;
    ctx.fillStyle = paddleColor;
    rect(0, paddle1y, paddle1w, paddle1h);

    // Paddle TWO
    if (downDown) paddle2y += 10;
    else if (upDown) paddle2y -= 10;
    ctx.fillStyle = paddleColor;
    rect(WIDTH - paddle2w, paddle2y, paddle2w, paddle2h);

    if (gameOver) {
        clearInterval(intervalId);
        init();
        gameOver = false;
    }

    if (!paused) {
        // Win screen
        if (scoreP1 >= maxScore) {
            gameOver = true;
            winScreen("1");
        } else if (scoreP2 >= maxScore) {
            gameOver = true;
            winScreen("2");
        }

        // Bouncing mechanics

        if (y + dy + ballr > HEIGHT || y + dy - ballr < 0)
            // Bounces TOP and BOTTOM
            dy *= -1;

        if (x + dx + ballr > WIDTH) {
            if (y > paddle2y && y < paddle2y + paddle2h) {
                // Bounces off RIGHT paddle
                dy = 8 * ((y - (paddle2y + paddle2h/2)) / paddle2h);
                console.log(dy);
                dx *= -1;
            } else if (x + dx + ballr > WIDTH) {
                // Goes off the RIGHT wall
                scoreP1 += 1;
                dx *= -1;
                gameOver = true;
            }
        } else if (x + dx - ballr < paddle1w) {
            if (y > paddle1y && y < paddle1y + paddle1h) {
                // Bounces off LEFT paddle
                dy = 8 * ((y - (paddle1y + paddle1h/2)) / paddle1h);
                console.log(dy);
                dx *= -1;
            } else if (x + dx - ballr < 0) {
                // Goes off the LEFT wall
                scoreP2 += 1;
                dx *= -1;
                gameOver = true;
            }
        }

        x += dx;
        y += dy;
    }
}

init();
