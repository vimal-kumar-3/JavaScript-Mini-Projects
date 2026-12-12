let toggleButton=document.getElementById("theme-toggle")
let body=document.body;

toggleButton.addEventListener("click", function(){
  
  body.classList.toggle("dark")
  
  if(body.classList.contains("dark")){
     toggleButton.textContent="☀️ Light mode";
     localStorage.setItem("theme","dark");
  }
  else{
       toggleButton.textContent = "🌙 Dark mode";
       localStorage.setItem("theme","ligth");
  }
  
  let savedTheme = localStorage.getItem("theme");
  
if(savedTheme==null){
  savedTheme=window.matchMedia("(prefer-color-scheme:dark)").matches
  ? "dark"
  : "ligth";
}

if (savedTheme === "dark") {
    body.classList.add("dark");
    toggleButton.textContent = "☀️ Light mode";
} else {
    body.classList.remove("dark");
    toggleButton.textContent = "🌙 Dark mode";
}
})
