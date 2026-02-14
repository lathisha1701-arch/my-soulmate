const sections = document.querySelectorAll(".section");
const surpriseBtn = document.getElementById("surpriseBtn");
const music = document.getElementById("music");

// Scroll animation
window.addEventListener("scroll", () => {
    sections.forEach(section => {
        const position = section.getBoundingClientRect().top;
        const screenPosition = window.innerHeight / 1.3;

        if (position < screenPosition) {
            section.classList.add("show");
        }
    });
});

// Surprise Button Click
surpriseBtn.addEventListener("click", () => {
    music.play();

    setTimeout(() => {
        window.location.href = "surprise.html";
    }, 2000); // wait 2 seconds then go to next page
});

