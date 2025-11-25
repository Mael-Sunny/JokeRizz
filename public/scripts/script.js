// Fade-in animation on load
document.addEventListener("DOMContentLoaded", () => {
  const fadeIn = document.querySelector(".fade");
  fadeIn.style.opacity = 0;
  fadeIn.style.transition = "opacity 1.3s ease-in-out";

  setTimeout(() => {
    fadeIn.style.opacity = 1;
  }, 200);
});

// Theme toggle button
const toggleBtn = document.createElement("button");
toggleBtn.className = "theme-toggle";
document.body.appendChild(toggleBtn);

// Helper: Update button text depending on theme
function updateButtonText() {
  if (document.body.classList.contains("light-theme")) {
    toggleBtn.textContent = "Dark Mode";     // means: change to dark
  } else {
    toggleBtn.textContent = "Light Mode";    // means: change to light
  }
}

// Toggle theme on click
toggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("light-theme");

  // save theme in localStorage
  const newTheme = document.body.classList.contains("light-theme") ? "light" : "dark";
  localStorage.setItem("theme", newTheme);

  updateButtonText();
});

// Load stored theme
window.addEventListener("load", () => {
  if (localStorage.getItem("theme") === "light") {
    document.body.classList.add("light-theme");
  }
  updateButtonText();   // set correct initial text
});
