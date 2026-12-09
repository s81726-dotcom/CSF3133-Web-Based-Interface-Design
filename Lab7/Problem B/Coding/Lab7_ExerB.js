// Select all required form fields and progress bar elements
const trackedFields = document.querySelectorAll(".track-field");
const progressBar = document.getElementById("progress-bar");
const progressPercent = document.getElementById("progress-percent");
const readyMessage = document.getElementById("ready-message");
const membershipForm = document.getElementById("membership-form");
const submitFeedback = document.getElementById("submit-feedback");

// Calculate and update the progress bar (25% per filled field)
function updateFormProgress() {
    let filledCount = 0;

    trackedFields.forEach(function (field) {
        if (field.value.trim() !== "") {
            filledCount++;
        }
    });

    const percentage = filledCount * 25;
    progressBar.style.width = percentage + "%";
    progressBar.textContent = percentage + "%";
    progressPercent.textContent = percentage + "%";

    // Display message when all 4 fields reach 100%
    if (percentage === 100) {
        readyMessage.textContent = "Ready to submit!";
    } else {
        readyMessage.textContent = "";
    }
}

// Listen for typing and dropdown changes on every tracked field
trackedFields.forEach(function (field) {
    field.addEventListener("input", updateFormProgress);
    field.addEventListener("change", updateFormProgress);
});

// Handle form submission confirmation
membershipForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const memberName = document.getElementById("full-name").value.trim();
    submitFeedback.textContent = "Welcome to KampusFit, " + memberName + "! Your registration has been received.";
});