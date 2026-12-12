
const tabsContainer = document.querySelector("#tabs");
const faqContainer = document.querySelector("#faq");

const tabs = document.querySelectorAll(".tab");
const panels = document.querySelectorAll(".panel");


// ===== TAB CLICK EVENT =====

tabsContainer.addEventListener("click", function(event) {

    const clickedTab = event.target.closest(".tab");

    if (!clickedTab) {
        return;
    }

    // Remove active class from all tabs
    tabs.forEach(function(tab) {
        tab.classList.remove("active");
    });

    // Add active class to clicked tab
    clickedTab.classList.add("active");

    // Get selected tab name
    const tabName = clickedTab.dataset.tab;

    // Save selected tab
    localStorage.setItem("activeTab", tabName);

    // Find matching panel
    const targetPanel = document.querySelector("#panel-" + tabName);

    // Hide all panels
    panels.forEach(function(panel) {
        panel.hidden = true;
    });

    // Show selected panel
    targetPanel.hidden = false;

});


// ===== KEYBOARD NAVIGATION =====


tabsContainer.addEventListener("keydown", function(event) {

    const currentTab = document.activeElement;

    if (!currentTab.classList.contains("tab")) {
        return;
    }

    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") {
        return;
    }

    event.preventDefault();

    const currentIndex = Array.from(tabs).indexOf(currentTab);

    let nextIndex;

    if (event.key === "ArrowRight") {
        nextIndex = (currentIndex + 1) % tabs.length;
    } else {
        nextIndex = (currentIndex - 1 + tabs.length) % tabs.length;
    }

    const nextTab = tabs[nextIndex];

    nextTab.focus();
    nextTab.click();

});



// ===== RESTORE SAVED TAB =====

const savedTab = localStorage.getItem("activeTab");

if (savedTab) {

    const savedButton = document.querySelector(
        `[data-tab="${savedTab}"]`
    );

    if (savedButton) {
        savedButton.click();
    }

}


// ===== FAQ CLICK EVENT =====

faqContainer.addEventListener("click", function(event) {

    const clickedQuestion = event.target.closest(".faq-q");

    if (!clickedQuestion) {
        return;
    }

    const currentItem = clickedQuestion.closest(".faq-item");

    const isAlreadyOpen = currentItem.classList.contains("open");

    const faqItems = faqContainer.querySelectorAll(".faq-item");

    // Close all FAQ items
    faqItems.forEach(function(item) {

        item.classList.remove("open");

        const question = item.querySelector(".faq-q");

        question.setAttribute("aria-expanded", "false");

    });

    // Open clicked FAQ if it was previously closed
    if (!isAlreadyOpen) {

        currentItem.classList.add("open");

        clickedQuestion.setAttribute("aria-expanded", "true");

    }

});


// ===== DYNAMIC FAQ =====

const newFAQ = document.createElement("div");
newFAQ.classList.add("faq-item");

const newQuestion = document.createElement("button");
newQuestion.classList.add("faq-q");
newQuestion.textContent = "How do I play Minecraft?";
newQuestion.setAttribute("aria-expanded", "false");

const newAnswer = document.createElement("div");
newAnswer.classList.add("faq-a");
newAnswer.innerHTML = "<p>You can play Minecraft by exploring, building and surviving.</p>";

newFAQ.appendChild(newQuestion);
newFAQ.appendChild(newAnswer);

faqContainer.appendChild(newFAQ);
