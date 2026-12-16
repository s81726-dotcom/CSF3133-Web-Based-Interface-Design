/* ==============================================================
   Pantai Permai Resort - Custom Interactivity & Form Validation
   ============================================================== */

document.addEventListener("DOMContentLoaded", () => {
  // 1. Dynamic Footer Year
  const yearSpan = document.getElementById("footerYear");
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

  // 2. Close Mobile Navbar Menu After Tapping a Link
  const navLinks = document.querySelectorAll("#navbarMenu .nav-link");
  const navbarMenu = document.getElementById("navbarMenu");

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (navbarMenu.classList.contains("show")) {
        const bsCollapse = new bootstrap.Collapse(navbarMenu);
        bsCollapse.hide();
      }
    });
  });

  // 3. Highlight Active Nav Link Based on Scroll Position
  const sections = document.querySelectorAll("header[id], section[id]");

  window.addEventListener("scroll", () => {
    const scrollPos = window.scrollY + 120;

    sections.forEach((section) => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute("id");

      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach((link) => {
          link.classList.remove("active");
          link.removeAttribute("aria-current");
          if (link.getAttribute("href") === `#${id}`) {
            link.classList.add("active");
            link.setAttribute("aria-current", "page");
          }
        });
      }
    });
  });

  // 4. Pre-select Room Type When Clicking a Card's "Book" Button or Modal CTA
  const roomSelect = document.getElementById("roomType");
  const bookButtons = document.querySelectorAll(".book-room-btn");

  bookButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const selectedRoom = btn.getAttribute("data-room");
      if (roomSelect && selectedRoom) {
        roomSelect.value = selectedRoom;
      }
    });
  });

  const claimOfferBtn = document.getElementById("claimOfferBtn");
  if (claimOfferBtn && roomSelect) {
    claimOfferBtn.addEventListener("click", () => {
      roomSelect.value = "Sea View Deluxe";
    });
  }

  // 5. Bootstrap Form Validation Pattern
  const bookingForm = document.getElementById("bookingForm");
  const enquirySuccess = document.getElementById("enquirySuccess");

  bookingForm.addEventListener("submit", (event) => {
    event.preventDefault();
    event.stopPropagation();

    if (bookingForm.checkValidity()) {
      enquirySuccess.classList.remove("d-none");
      bookingForm.reset();
      bookingForm.classList.remove("was-validated");
    } else {
      enquirySuccess.classList.add("d-none");
      bookingForm.classList.add("was-validated");
    }
  });
});