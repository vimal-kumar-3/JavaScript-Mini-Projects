let nameInput = document.querySelector("#name-input");
let bioInput = document.querySelector("#bio-input");
let colorInput = document.querySelector("#color-input");
let emojiSelect = document.querySelector("#emoji-select");

let card = document.querySelector("#card");
let cardEmoji = document.querySelector("#card-emoji");
let cardName = document.querySelector("#card-name");
let cardBio = document.querySelector("#card-bio");
let charCount = document.querySelector("#char-count");

//  Bonus

let randomBtn = document.querySelector("#random-btn");
let colors = ["#3498db", "#e74c3c", "#2ecc71", "#9b59b6", "#f1c40f"];
let emojis = ["😎", "🎮", "🚀", "🔥"];
let randomColor = colors[Math.floor(Math.random() * colors.length)];
console.log(randomColor)

function updateCard() {
    cardName.textContent = nameInput.value.trim() || "Your name";

    cardBio.textContent = bioInput.value;

    charCount.textContent = bioInput.value.length + "/80";
    
    card.style.borderColor = colorInput.value;

    cardEmoji.textContent = emojiSelect.value;
}
nameInput.addEventListener("input", updateCard);
bioInput.addEventListener("input", updateCard);
colorInput.addEventListener("input", updateCard);
emojiSelect.addEventListener("change", updateCard);

// Bonus
randomBtn.addEventListener("click", function() {

    colorInput.value = colors[Math.floor(Math.random() * colors.length)];

    emojiSelect.value = emojis[Math.floor(Math.random() * emojis.length)];

    updateCard();

});
updateCard();