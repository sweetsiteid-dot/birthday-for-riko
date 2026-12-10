/* =========================
   ELEMENTS
========================= */

const openBtn = document.getElementById("openBtn");
const opening = document.getElementById("opening");
const mainContent = document.getElementById("mainContent");

const music = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");

const memoryBtn = document.getElementById("memoryBtn");

const heartsContainer = document.querySelector(".hearts");


/* =========================
   OPEN WEBSITE
========================= */

openBtn.addEventListener("click", async () => {

    // PLAY MUSIC
    music.volume = 0.6;

    try {
        await music.play();
        musicBtn.innerHTML = "⏸ Pause Music";
    } catch (error) {
        console.log("Music could not start:", error);
    }

    // DISABLE BUTTON
    openBtn.disabled = true;
    openBtn.innerHTML = "Opening Your Surprise...";

    // BIRTHDAY CELEBRATION
    createCelebration();

    // TRANSITION
    setTimeout(() => {

        opening.style.transition = "opacity 1s ease";
        opening.style.opacity = "0";

        setTimeout(() => {

            opening.style.display = "none";
            mainContent.style.display = "block";

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        }, 1000);

    }, 1800);

});


/* =========================
   BIRTHDAY CELEBRATION
========================= */

function createCelebration() {

    const icons = [
        "♡",
        "✦",
        "✧",
        "✨",
        "🤍",
        "☆"
    ];

    for (let i = 0; i < 100; i++) {

        const item = document.createElement("div");

        item.innerHTML =
            icons[Math.floor(Math.random() * icons.length)];

        item.classList.add("falling");

        item.style.left =
            Math.random() * 100 + "vw";

        item.style.fontSize =
            (Math.random() * 18 + 14) + "px";

        item.style.animationDuration =
            (Math.random() * 3 + 2) + "s";

        item.style.animationDelay =
            Math.random() * 1.5 + "s";

        item.style.color =
            Math.random() > 0.5 ? "#ffffff" : "#aaaaaa";

        document.body.appendChild(item);

        setTimeout(() => {
            item.remove();
        }, 6500);

    }

}


/* =========================
   MEMORY BUTTON
========================= */

memoryBtn.addEventListener("click", () => {

    document.getElementById("memories")
        .scrollIntoView({
            behavior: "smooth"
        });

});


/* =========================
   MUSIC CONTROL
========================= */

musicBtn.addEventListener("click", async () => {

    if (music.paused) {

        try {

            await music.play();

            musicBtn.innerHTML = "⏸ Pause Music";

        } catch (error) {

            console.log("Music could not play:", error);

        }

    } else {

        music.pause();

        musicBtn.innerHTML = "🎵 Play Music";

    }

});


/* =========================
   AUTO SLIDER
========================= */

const slides = document.querySelectorAll(".slide");
const dots = document.querySelectorAll(".dot");

let currentSlide = 0;

function showSlide(index) {

    slides.forEach(slide => {
        slide.classList.remove("active");
    });

    dots.forEach(dot => {
        dot.classList.remove("active");
    });

    if (slides.length > 0) {
        slides[index].classList.add("active");
    }

    if (dots[index]) {
        dots[index].classList.add("active");
    }

}

if (slides.length > 0) {

    showSlide(0);

    setInterval(() => {

        currentSlide++;

        if (currentSlide >= slides.length) {
            currentSlide = 0;
        }

        showSlide(currentSlide);

    }, 3000);

}


/* =========================
   FLOATING HEARTS & STARS
========================= */

function createHeart() {

    const heart = document.createElement("div");

    const icons = [
        "♡",
        "✦",
        "✧",
        "☆",
        "🤍"
    ];

    heart.classList.add("heart");

    heart.innerHTML =
        icons[Math.floor(Math.random() * icons.length)];

    heart.style.left =
        Math.random() * 100 + "%";

    heart.style.fontSize =
        (Math.random() * 18 + 14) + "px";

    heart.style.animationDuration =
        (Math.random() * 5 + 8) + "s";

    heartsContainer.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 14000);

}

setInterval(createHeart, 900);


/* =========================
   INITIAL SETTINGS
========================= */

music.volume = 0.6;

musicBtn.innerHTML = "⏸ Pause Music";
