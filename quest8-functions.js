// c: Select the button
const btn = document.getElementById("myBtn");

// d: Add click event listener
btn.addEventListener('click', function() {
    console.log('Button was clicked!');
});

// f: Other events

// Input event (when typing)
const input = document.getElementById("myInput");
input.addEventListener('input', function() {
    console.log("You are typing:", input.value);
});

// Mouseover event
btn.addEventListener('mouseover', function() {
    console.log("Mouse is over the button");
});
