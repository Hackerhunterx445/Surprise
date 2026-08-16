const nameInput = document.getElementById("nameInput");
const launchBtn = document.getElementById("launchBtn");

const firstScreen = document.getElementById("firstScreen");
const secondScreen = document.getElementById("secondScreen");

const userName = document.getElementById("userName");
const enterBtn = document.getElementById("enterBtn");


// Launch Experience
function launch() {

  const name = nameInput.value.trim();

  if (!name) {
    alert("Please enter your name!");
    nameInput.focus();
    return;
  }

  userName.textContent = name;

  firstScreen.classList.add("hidden");

  secondScreen.classList.remove("hidden");
  secondScreen.classList.add("show");
}


// Button click
launchBtn.addEventListener("click", launch);


// Keyboard Enter
nameInput.addEventListener("keydown", (event) => {

  if (event.key === "Enter") {
    event.preventDefault();
    launch();
  }

});


// Open Website
enterBtn.addEventListener("click", () => {

  window.location.href = "https://shripramukhtrailerservices.web.app/";

});