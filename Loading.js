// Loading.js

window.addEventListener("load", () => {
  const loader = document.querySelector(".loading-page");
  const body = document.body;

  // wait for animation, then fade out
  setTimeout(() => {
    loader.classList.add("fade-out");
    body.style.overflow = "auto"; // enable scrolling again
  }, 5000); // matches SVG draw + fade timing
});