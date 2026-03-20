// c: Select element by ID
const title = document.getElementById("title");

// d: Log it to console
console.log(title);

// e: Other selectors

// Select first element with class "text"
const firstParagraph = document.querySelector(".text");
console.log(firstParagraph);

// Select ALL paragraph elements
const allParagraphs = document.querySelectorAll("p");
console.log(allParagraphs);

// f: Try inspecting elements
allParagraphs.forEach(function(p) {
    console.log(p);
});
