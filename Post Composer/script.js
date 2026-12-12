let composer = document.querySelector("#composer");
let postInput = document.querySelector("#post-input");
let postBtn = document.querySelector("#post-btn");
let counter = document.querySelector("#counter");
let feed = document.querySelector("#feed");


function update() {
    let remaining = 280 - postInput.value.length;

    counter.textContent = remaining;

    counter.classList.toggle("warn", remaining <= 20 && remaining >= 0);

    counter.classList.toggle("over", remaining < 0);
    
    postBtn.disabled = postInput.value.trim() === "" || remaining < 0;
}

composer.addEventListener("submit", function(event) {

    event.preventDefault();
    
    let li = document.createElement("li");
    li.classList.add("post");
    li.textContent = postInput.value;
    
    let time = document.createElement("small");
    time.textContent = new Date().toLocaleTimeString();
    li.append(time);
    
    let likeBtn = document.createElement("button");
    likeBtn.textContent = "❤️ Like";
    
    likeBtn.addEventListener("click", function() {
      likeBtn.textContent = "❤️ Liked";
    });
    li.append(likeBtn);
    feed.prepend(li);
    
    postInput.value = "";
    update();

});

postInput.addEventListener("input", update);

postInput.addEventListener("keydown", function(event) {

    if (event.ctrlKey && event.key === "Enter") {
        composer.requestSubmit();
    }

});
