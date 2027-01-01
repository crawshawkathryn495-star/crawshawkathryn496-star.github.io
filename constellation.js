

function drawConstellation() {
    const container = document.getElementById("constellation");
    const stars = container.querySelectorAll(".star");
    const trilogyStars = container.querySelectorAll(".trilogy .star");
    const lineLayer = container.querySelector(".constellation-lines");

    lineLayer.innerHTML = "";

    const bounds = container.getBoundingClientRect();

    function connectStars(firstStar, secondStar, special = false) {

        const first = firstStar.getBoundingClientRect();
        const second = secondStar.getBoundingClientRect();

        const x1 = first.left + first.width / 2 - bounds.left;
        const y1 = first.top + first.height / 2 - bounds.top;

        const x2 = second.left + second.width / 2 - bounds.left;
        const y2 = second.top + second.height / 2 - bounds.top;

        const dx = x2 - x1;
        const dy = y2 - y1;

        const distance = Math.sqrt(dx * dx + dy * dy);
        const angle = Math.atan2(dy, dx) * 180 / Math.PI;

        const line = document.createElement("div");

        line.className = special
            ? "constellation-line trilogy-line"
            : "constellation-line";

        line.style.left = x1 + "px";
        line.style.top = y1 + "px";
        line.style.width = distance + "px";
        line.style.transform = `rotate(${angle}deg)`;

        lineLayer.appendChild(line);
    }

    // Connect the full collection chronologically
    for (let i = 0; i < stars.length - 1; i++) {
        connectStars(stars[i], stars[i + 1]);
    }

    // Highlight the three connected laws
    if (trilogyStars.length === 3) {
        connectStars(trilogyStars[0], trilogyStars[1], true);
        connectStars(trilogyStars[1], trilogyStars[2], true);

        // Close the triangle on larger screens
        if (window.innerWidth > 600) {
            connectStars(trilogyStars[2], trilogyStars[0], true);
        }
    }
}

// Identify visitors arriving from the collection
document.querySelectorAll("#constellation a").forEach(link => {
    const url = new URL(link.href);

    url.searchParams.set("from", "collections");

    link.href = url.href;
});

window.addEventListener("load", drawConstellation);
window.addEventListener("resize", drawConstellation);
