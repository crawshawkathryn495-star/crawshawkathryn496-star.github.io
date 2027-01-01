
// Check where the reader arrived from
const params = new URLSearchParams(window.location.search);
const source = params.get("from");

// Locate the back button
const backLink = document.querySelector(".back-link");

// Update the button for collection visitors
if (backLink && source === "collections") {
    backLink.href = "../collections.html";
    backLink.textContent = "← Back to Collections";
}
