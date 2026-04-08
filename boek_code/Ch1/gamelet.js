const ball = document.getElementById('ball');
document.addEventListener('keydown', handleKeyPress);
let positionHor = 0;
let positionVer = 0;

/*
handleKeyPress
responds to certain key presses ny updating position
*/

function handleKeyPress(e) {
    if (e.code === 'KeyA') {
        positionHor = positionHor - 20;
    }
    if (e.code === 'KeyD') {
        positionHor = positionHor + 20;
    }
    if (e.code === 'KeyS') {
        positionVer = positionVer + 20;
    }
    if (e.code === 'KeyW') {
        positionVer = positionVer - 20;
    }

    if (positionHor < 0) {
        positionHor = 0;
    }
        if (positionVer < 0) {
        positionVer = 0;
    }
    /* refresh
    changes the position of the ball
    */
    refresh();
}

function refresh() {
    ball.style.left = positionHor + 'px';
    ball.style.top = positionVer + 'px';
}