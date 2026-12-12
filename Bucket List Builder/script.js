
let form = document.querySelector("#add-form");
let input = document.querySelector("#new-item");
let list = document.querySelector("#list");
let remaining = document.querySelector("#remaining");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    let itemText = input.value.trim();

    if (itemText === "") {
        return;
    }

    // Create li
    let li = document.createElement("li");

    // Create span
    let span = document.createElement("span");
    span.textContent = itemText;

    // Create delete button
    let deleteButton = document.createElement("button");
    deleteButton.textContent = "✕";
    deleteButton.classList.add("delete");

    // Add span and button inside li
    li.appendChild(span);
    li.appendChild(deleteButton);

    // Delete functionality
    deleteButton.addEventListener("click", function() {
        li.remove();
        updateRemaining();
    });

    // Mark item as done
    span.addEventListener("click", function() {
        li.classList.toggle("done");
        updateRemaining();
    });

    // Add li to list
    list.appendChild(li);
    
    updateRemaining();

    // Clear input and focus
    input.value = "";
    input.focus();

});

function updateRemaining() {

    let allItems = list.querySelectorAll("li");

    let remainingItems = list.querySelectorAll("li:not(.done)");
    
    if (remainingItems.length === 1) {
        remaining.textContent = "1 item left";
    } 
    else {
      remaining.textContent = remainingItems.length + " items left";
    }
}

updateRemaining();
