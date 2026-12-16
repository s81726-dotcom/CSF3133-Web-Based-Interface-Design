// ==========================================================================
// FutureTech Solutions - Interactive Form Validation & Navbar Behavior
// ==========================================================================

document.addEventListener("DOMContentLoaded", () => {
  const contactForm = document.getElementById("contactForm");
  const formAlert = document.getElementById("formAlert");

  // 1. Bootstrap Custom Form Validation
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    event.stopPropagation();

    if (contactForm.checkValidity()) {
      // Display success alert and reset form
      formAlert.classList.remove("d-none");
      contactForm.reset();
      contactForm.classList.remove("was-validated");
    } else {
      // Trigger Bootstrap's .valid-feedback and .invalid-feedback messages
      formAlert.classList.add("d-none");
      contactForm.classList.add("was-validated");
    }
  });

  // 2. Auto-collapse mobile navbar after clicking a navigation link
  const navLinks = document.querySelectorAll(".navbar-nav .nav-link");
  const navbarCollapse = document.getElementById("navbarNav");

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (navbarCollapse.classList.contains("show")) {
        const bsCollapse = new bootstrap.Collapse(navbarCollapse);
        bsCollapse.hide();
      }
    });
  });
});