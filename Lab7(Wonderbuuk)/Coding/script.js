/* ==========================================================================
   Lab Exercise 7 — External JavaScript (script.js)
   Handles:
   1. Side Navigation Mobile Toggle & Scroll-Spy Active Highlighting
   2. Top Reading Progress Bar & Animated Skill Progress Bars
   3. Automatic Slideshow with Controls, Dots & Pause-on-Hover
   4. Independent Collapsible FAQ Sections
   5. Interactive Form on Image (Login / Sign-Up Validation)
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  /* ========================================================================
     1. SIDE NAVIGATION (Mobile Toggle + Active Section ScrollSpy)
     ======================================================================== */
  const sideNav = document.getElementById("sideNav");
  const mobileNavToggle = document.getElementById("mobileNavToggle");
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll("section[id]");

  mobileNavToggle.addEventListener("click", () => {
    sideNav.classList.toggle("open");
  });

  // Close mobile drawer when a link is clicked
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      sideNav.classList.remove("open");
    });
  });

  // Highlight active navigation link based on scroll position
  function updateActiveNav() {
    let currentId = "";
    sections.forEach((section) => {
      const sectionTop = section.offsetTop - 160;
      if (window.scrollY >= sectionTop) {
        currentId = section.getAttribute("id");
      }
    });

    navLinks.forEach((link) => {
      link.classList.remove("active");
      if (link.getAttribute("href") === `#${currentId}`) {
        link.classList.add("active");
      }
    });
  }

  /* ========================================================================
     2. PROGRESS BARS (Page Scroll Bar + Animated Skill Progress Bars)
     ======================================================================== */
  const scrollProgressBar = document.getElementById("scrollProgressBar");
  const progressFills = document.querySelectorAll(".progress-fill");
  const skillPercents = document.querySelectorAll(".skill-percent");
  const replayProgressBtn = document.getElementById("replayProgressBtn");

  function updateScrollProgress() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrolled = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    scrollProgressBar.style.width = `${scrolled}%`;
  }

  function animateSkillBars() {
    // Reset first so replay works smoothly
    progressFills.forEach((bar) => (bar.style.width = "0%"));
    skillPercents.forEach((label) => (label.textContent = "0%"));

    requestAnimationFrame(() => {
      setTimeout(() => {
        progressFills.forEach((bar) => {
          bar.style.width = bar.dataset.width;
        });

        skillPercents.forEach((label) => {
          const target = parseInt(label.dataset.target, 10);
          let current = 0;
          const step = Math.max(1, Math.ceil(target / 30));
          const counter = setInterval(() => {
            current += step;
            if (current >= target) {
              current = target;
              clearInterval(counter);
            }
            label.textContent = `${current}%`;
          }, 25);
        });
      }, 120);
    });
  }

  // Trigger progress bar animation on initial load & replay button click
  animateSkillBars();
  replayProgressBtn.addEventListener("click", animateSkillBars);

  window.addEventListener("scroll", () => {
    updateActiveNav();
    updateScrollProgress();
  });

  /* ========================================================================
     3. AUTOMATIC SLIDESHOW
     ======================================================================== */
  const slides = document.querySelectorAll(".slide");
  const dots = document.querySelectorAll(".dot");
  const prevBtn = document.getElementById("prevSlide");
  const nextBtn = document.getElementById("nextSlide");
  const slideshowContainer = document.getElementById("slideshowContainer");

  let currentSlide = 0;
  let slideTimer = null;

  function showSlide(index) {
    currentSlide = (index + slides.length) % slides.length;

    slides.forEach((slide, i) => {
      slide.classList.toggle("active", i === currentSlide);
    });

    dots.forEach((dot, i) => {
      dot.classList.toggle("active", i === currentSlide);
    });
  }

  function startAutoSlide() {
    stopAutoSlide();
    slideTimer = setInterval(() => {
      showSlide(currentSlide + 1);
    }, 4000);
  }

  function stopAutoSlide() {
    if (slideTimer) {
      clearInterval(slideTimer);
    }
  }

  prevBtn.addEventListener("click", () => {
    showSlide(currentSlide - 1);
    startAutoSlide();
  });

  nextBtn.addEventListener("click", () => {
    showSlide(currentSlide + 1);
    startAutoSlide();
  });

  dots.forEach((dot) => {
    dot.addEventListener("click", () => {
      const targetIndex = parseInt(dot.dataset.index, 10);
      showSlide(targetIndex);
      startAutoSlide();
    });
  });

  // Pause slideshow while user hovers over it
  slideshowContainer.addEventListener("mouseenter", stopAutoSlide);
  slideshowContainer.addEventListener("mouseleave", startAutoSlide);

  startAutoSlide();

  /* ========================================================================
     4. COLLAPSIBLE SECTIONS (Independent Multi-Item Accordion)
     ======================================================================== */
  const collapsibleButtons = document.querySelectorAll(".collapsible");

  collapsibleButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const isExpanded = button.classList.toggle("active");
      button.setAttribute("aria-expanded", String(isExpanded));

      const content = button.nextElementSibling;
      content.classList.toggle("open", isExpanded);
    });
  });

  /* ========================================================================
     5. FORM ON IMAGE (Login / Sign-Up Toggle & Validation)
     ======================================================================== */
  const loginTab = document.getElementById("loginTab");
  const signupTab = document.getElementById("signupTab");
  const nameGroup = document.getElementById("nameGroup");
  const formHeading = document.getElementById("formHeading");
  const submitBtn = document.getElementById("submitBtn");
  const authForm = document.getElementById("authForm");
  const formFeedback = document.getElementById("formFeedback");
  const togglePassword = document.getElementById("togglePassword");
  const passwordInput = document.getElementById("passwordInput");

  let isSignUpMode = false;

  loginTab.addEventListener("click", () => {
    isSignUpMode = false;
    loginTab.classList.add("active");
    signupTab.classList.remove("active");
    nameGroup.classList.add("hidden");
    formHeading.textContent = "Member Portal Login";
    submitBtn.textContent = "Sign In";
    formFeedback.textContent = "";
  });

  signupTab.addEventListener("click", () => {
    isSignUpMode = true;
    signupTab.classList.add("active");
    loginTab.classList.remove("active");
    nameGroup.classList.remove("hidden");
    formHeading.textContent = "Create Developer Account";
    submitBtn.textContent = "Register Account";
    formFeedback.textContent = "";
  });

  togglePassword.addEventListener("click", () => {
    const isHidden = passwordInput.type === "password";
    passwordInput.type = isHidden ? "text" : "password";
    togglePassword.textContent = isHidden ? "Hide" : "Show";
  });

  authForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const fullName = document.getElementById("fullName").value.trim();
    const email = document.getElementById("emailInput").value.trim();
    const password = passwordInput.value.trim();

    if (isSignUpMode && fullName.length < 2) {
      formFeedback.style.color = "#f87171";
      formFeedback.textContent = "Please enter your full name.";
      return;
    }

    if (!email.includes("@") || !email.includes(".")) {
      formFeedback.style.color = "#f87171";
      formFeedback.textContent = "Please enter a valid email address.";
      return;
    }

    if (password.length < 6) {
      formFeedback.style.color = "#f87171";
      formFeedback.textContent = "Password must be at least 6 characters.";
      return;
    }

    formFeedback.style.color = "#34d399";
    formFeedback.textContent = isSignUpMode
      ? `Welcome aboard, ${fullName}! Your account (${email}) is ready.`
      : `Signed in successfully as ${email}!`;
    authForm.reset();
  });
});