// ---------- Random Term of Endearment ----------

const terms = [
    "dear",
    "lover",
    "darling",
    "favourite",
    "egg"
];

const randomTerm =
    terms[Math.floor(Math.random() * terms.length)];

document.getElementById("term-of-endearment").textContent =
    randomTerm;

const button = document.getElementById("openButton");

const openingScreen = document.getElementById("opening-screen");
const website = document.getElementById("website");

const scrapbook = document.getElementById("scrapbook");
const track = document.getElementById("track");

const envelope = document.getElementById("envelope");
const star = document.getElementById("star");
const heart = document.getElementById("heart");
const gift = document.getElementById("gift");

button.addEventListener("click", () => {

    // Fade out opening screen
    openingScreen.classList.add("fade-out");

    // Wait for the fade to finish
    setTimeout(() => {

        openingScreen.style.display = "none";

        website.classList.add("show");

    }, 900);

});


// -------------------- Variables --------------------

let scrollPosition = 0;
let targetScroll = 0;
let velocity = 0;


// -------------------- Animation --------------------

function animateScroll() {

    const maxScroll = track.scrollWidth - scrapbook.clientWidth;

    // Mouse wheel pushes the target
    targetScroll += velocity;

    // Friction
    velocity *= 0.85;

    // Keep target inside the scrapbook
    targetScroll = Math.max(0, Math.min(targetScroll, maxScroll));

    // Camera smoothly follows target
    scrollPosition += (targetScroll - scrollPosition) * 0.035;

    // Move scrapbook
    track.style.transform = `translateX(${-scrollPosition}px)`;

    // Highlight current chapter icon
    updateActiveIcon();

    requestAnimationFrame(animateScroll);

}

animateScroll();


// -------------------- Mouse Wheel --------------------

// -------------------- Mouse Wheel --------------------

window.addEventListener("wheel", (event) => {

    if (!document.querySelector("#website.show")) return;

    event.preventDefault();

    velocity += event.deltaY * 0.06;

    velocity = Math.max(-25, Math.min(velocity, 25));

}, { passive: false });

// -------------------- Jump To Chapter --------------------

function goToSection(pageId) {

    velocity = 0;

    const page = document.getElementById(pageId);

    const maxScroll = track.scrollWidth - scrapbook.clientWidth;

    targetScroll = Math.min(page.offsetLeft, maxScroll);

}


// -------------------- Active Navigation --------------------

function updateActiveIcon() {

    const pages = document.querySelectorAll(".page");

    // Centre of the visible scrapbook
    const viewCenter = scrollPosition + scrapbook.clientWidth / 2;

    let current = 0;

    pages.forEach((page, index) => {

        if (viewCenter >= page.offsetLeft) {

            current = index;

        }

    });

    // Remove glow from every icon
    document.querySelectorAll(".nav-icon").forEach(icon => {

        icon.classList.remove("active");

    });

    // Add glow to current chapter
    switch (current) {

        case 1:
            envelope.classList.add("active");
            break;

        case 2:
            star.classList.add("active");
            break;

        case 3:
            heart.classList.add("active");
            break;

        case 4:
            gift.classList.add("active");
            break;

    }

}


// -------------------- Navigation Buttons --------------------

envelope.addEventListener("click", () => {

    goToSection("chapter1");

});

star.addEventListener("click", () => {

    goToSection("chapter2");

});

heart.addEventListener("click", () => {

    goToSection("chapter3");

});

gift.addEventListener("click", () => {

    goToSection("ending");

});