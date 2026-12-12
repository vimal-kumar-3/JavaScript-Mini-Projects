let arena = document.querySelector("#arena");
let player = document.querySelector("#player");
let pos = document.querySelector("#pos");

let x = 0;
let y = 0;  

//  coin concept
let coin = document.querySelector("#coin");
let scoreDisplay = document.querySelector("#score");

let score = 0;

function moveCoin() {
    let coinX = Math.floor(Math.random() * 20) * 20;
    let coinY = Math.floor(Math.random() * 15) * 20;

    coin.style.left = coinX + "px";
    coin.style.top = coinY + "px";
}

moveCoin();


let moves = {
    ArrowUp: [0, -1],
    ArrowDown: [0, 1],
    ArrowLeft: [-1, 0],
    ArrowRight: [1, 0],

    w: [0, -1],
    s: [0, 1],
    a: [-1, 0],
    d: [1, 0]
};


document.addEventListener("keydown", function(event) {

    let key = event.key.startsWith("Arrow")
        ? event.key
        : event.key.toLowerCase();

    let direction = moves[key];

    if (!direction) {
        return;
    }

    event.preventDefault();

    let speed = event.shiftKey ? 40 : 20;

    x += direction[0] * speed;
    y += direction[1] * speed;
    
    // Keep player inside the arena
    x = Math.max(0, Math.min(x, 360));
    y = Math.max(0, Math.min(y, 260));
    
    // Update player position
    player.style.left = x + "px";
    player.style.top = y + "px";
    
    // Update coordinates display
    pos.textContent = `x: ${x}, y: ${y}`;
    
    //  coin concept
    if (
        x < coin.offsetLeft + 20 &&
        x + 40 > coin.offsetLeft &&
        y < coin.offsetTop + 20 &&
        y + 40 > coin.offsetTop
    ) {
    score++;
    scoreDisplay.textContent = score;

    moveCoin();
}

});


