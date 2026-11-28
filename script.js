
const openButton = document.getElementById("openButton");
const opening = document.getElementById("opening");
const birthday = document.getElementById("birthday");
const closingPage = document.getElementById("closingPage");
const envelope = document.getElementById("envelope");

let envelopeOpened = false;

envelope.addEventListener("click", function () {
    if (!envelopeOpened) {
        envelope.classList.add("open");
        envelopeOpened = true;

        // Mulai animasi tulisan setelah kertas naik
        setTimeout(showLetterText, 1800);
    }
});


function showLetterText() {
    const text1 = document.getElementById("text1");
    const text2 = document.getElementById("text2");
    const text3 = document.getElementById("text3");
    const text4 = document.getElementById("text4");
    const line = document.getElementById("line");

    setTimeout(() => text1.classList.add("show"), 0);
    setTimeout(() => text2.classList.add("show"), 700);
    setTimeout(() => text3.classList.add("show"), 1400);
    setTimeout(() => line.classList.add("show"), 2000);
    setTimeout(() => text4.classList.add("show"), 2400);
    setTimeout(() => openButton.classList.add("show"), 3300);
}

openButton.addEventListener("click", function(event) {
    event.stopPropagation();

    if (!envelopeOpened) return;

    const music = document.getElementById("backgroundMusic");
    music.volume = 0.5;
    music.play().catch(error => {
        console.log("Musik belum bisa diputar:", error);
    });

    openButton.disabled = true;

    opening.style.display = "none";
    birthday.style.display = "flex";
    closingPage.style.display = "flex";
    startScrollAnimations();

    setInterval(createHeart, 400);
});

function createHeart() {
    const heart = document.createElement("div");

    heart.classList.add("heart");
    heart.innerHTML = "♥";

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = (Math.random() * 15 + 12) + "px";
    heart.style.animationDuration = (Math.random() * 3 + 3) + "s";

    document.body.appendChild(heart);

    setTimeout(function () {
        heart.remove();
    }, 6000);
}

/* ANIMASI SCROLL REVEAL */


/* ANIMASI SCROLL */

function startScrollAnimations() {
    const elements = document.querySelectorAll(
        ".birthday h1, .birthday > p, .gallery h2, .photo-card, .closing"
    );

    elements.forEach(function (element) {
        element.classList.add("scroll-item");
    });

    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15
    });

    elements.forEach(function (element) {
        observer.observe(element);
    });
}