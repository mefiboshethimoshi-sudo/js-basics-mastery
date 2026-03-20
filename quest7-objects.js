// b: Select element
const box = document.querySelector(".box");

// c: Change single style
box.style.backgroundColor = "tomato";

// d: Change multiple styles
box.style.fontSize = "24px";
box.style.padding = "20px";

// e: Add/remove/toggle classes
box.classList.add("highlight");   // adds border
box.classList.remove("hidden");   // ensures it's visible
box.classList.toggle("active");   // toggles active style
