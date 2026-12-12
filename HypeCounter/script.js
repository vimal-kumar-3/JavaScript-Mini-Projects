const countElement = document.getElementById("count");
const plusButton = document.getElementById("plus");
const minusButton = document.getElementById("minus");
const resetButton = document.getElementById("reset");
const messageElement = document.getElementById("message");

let count = 0;

function updateScreen() {
    countElement.textContent = count;

    countElement.classList.toggle("hype", count >= 10);

    if (count >= 10) {
        messageElement.textContent = "Great Man you Done Very Well";
    } else {
        messageElement.textContent = "";
    }
}


plusButton.addEventListener("click", function() {
    count++;
    updateScreen();
});


minusButton.addEventListener("click", function() {
    if (count > 0) {
        count--;
    }
    updateScreen();
});


resetButton.addEventListener("click", function() {
    count = 0;
    updateScreen();
});

document.addEventListener("keydown", function(event) {
    if (event.key === "ArrowUp") {
        count++;
        updateScreen();
    } 
    else if (event.key === "ArrowDown") {
        if (count > 0) {
            count--;
        }
        updateScreen();
    }
});


updateScreen();
