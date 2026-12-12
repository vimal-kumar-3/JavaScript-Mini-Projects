let mainImage = document.querySelector("#main-image");

let caption = document.querySelector("#caption");

let thumbs = document.querySelectorAll(".thumb");

let prevButton = document.querySelector("#prev");

let nextButton = document.querySelector("#next");

thumbs.forEach(function(thumb, i) {

    thumb.addEventListener("click", function() {
        showPhoto(i);
    });

});

function showPhoto(i) {
  
   currentIndex = i;
   mainImage.classList.add("fade");

  setTimeout(function() {
      mainImage.src = thumbs[i].src;
      caption.textContent = thumbs[i].alt;
  
      mainImage.classList.remove("fade");
  }, 300);
    
    
    caption.textContent = thumbs[i].alt;

    thumbs.forEach(function(img) {
        img.classList.remove("active");
    });

    thumbs[i].classList.add("active");
}

let currentIndex = 0;
showPhoto(0);

nextButton.addEventListener("click", function() {
    showPhoto((currentIndex + 1) % thumbs.length);
});

prevButton.addEventListener("click", function() {
    showPhoto((currentIndex - 1 + thumbs.length) % thumbs.length);
});

document.addEventListener("keydown", function(event) {
  
    if (event.key === "ArrowRight") {
        showPhoto((currentIndex + 1) % thumbs.length);
    }

    else if (event.key === "ArrowLeft") {
        showPhoto((currentIndex - 1 + thumbs.length) % thumbs.length);
    }

});