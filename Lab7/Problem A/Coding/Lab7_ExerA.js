// 1. Automatic Slideshow
let slideIndex = 0;

function showSlides() {
    const slides = document.getElementsByClassName("slide");
    if (slides.length === 0) {
        return;
    }

    // Hide all slides before displaying the active slide
    for (let i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }

    // Advance to the next slide and loop back to the first slide at the end
    slideIndex++;
    if (slideIndex > slides.length) {
        slideIndex = 1;
    }

    slides[slideIndex - 1].style.display = "block";
    setTimeout(showSlides, 3000);
}

showSlides();

// 2. Volunteer Registration Progress Bar and Reset Button
let progress = 0;
const bar = document.getElementById("bar");
const joinBtn = document.getElementById("join");
const resetBtn = document.getElementById("reset");
const statusMsg = document.getElementById("status-msg");

// Increase registration progress by 10% per click until 100%
joinBtn.addEventListener("click", function () {
    if (progress < 100) {
        progress += 10;
        bar.style.width = progress + "%";
        bar.style.color = "#ffffff";
        bar.textContent = progress + "%";

        if (progress === 100) {
            statusMsg.textContent = "Registration full!";
            joinBtn.disabled = true;
        }
    }
});

// Reset progress bar back to 0% and re-enable Join button
resetBtn.addEventListener("click", function () {
    progress = 0;
    bar.style.width = "0%";
    bar.style.color = "#ffffff";
    bar.textContent = "0%";
    statusMsg.textContent = "";
    joinBtn.disabled = false;
});

// 3. Independent Collapsible FAQ Items
const faqButtons = document.querySelectorAll(".collapsible");

faqButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
        const panel = this.nextElementSibling;
        if (panel.style.display === "block") {
            panel.style.display = "none";
        } else {
            panel.style.display = "block";
        }
    });
});