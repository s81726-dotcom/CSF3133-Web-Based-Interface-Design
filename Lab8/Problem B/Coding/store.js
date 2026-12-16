document.addEventListener("DOMContentLoaded", () => {
  const cart = [];

  const cartBadge = document.getElementById("cartBadge");
  const cartItemsList = document.getElementById("cartItemsList");
  const cartTotal = document.getElementById("cartTotal");
  const addToCartButtons = document.querySelectorAll(".add-to-cart-btn");
  const clearCartBtn = document.getElementById("clearCartBtn");
  const checkoutBtn = document.getElementById("checkoutBtn");

  const toastEl = document.getElementById("cartToast");
  const toastMessage = document.getElementById("toastMessage");
  const cartToast = new bootstrap.Toast(toastEl, { delay: 2500 });

  function updateCartUI() {
    const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
    const totalAmount = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

    cartBadge.textContent = totalCount;
    cartTotal.textContent = totalAmount.toFixed(2);

    if (cart.length === 0) {
      cartItemsList.innerHTML =
        '<li class="list-group-item text-muted text-center">Your cart is currently empty.</li>';
      return;
    }

    cartItemsList.innerHTML = cart
      .map(
        (item) => `
        <li class="list-group-item d-flex justify-content-between align-items-center">
          <div>
            <strong>${item.name}</strong>
            <div class="small text-muted">RM ${item.price.toFixed(2)} &times; ${item.qty}</div>
          </div>
          <span class="fw-semibold">RM ${(item.price * item.qty).toFixed(2)}</span>
        </li>`
      )
      .join("");
  }

  addToCartButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const name = button.getAttribute("data-name");
      const price = parseFloat(button.getAttribute("data-price"));

      const existingItem = cart.find((item) => item.name === name);
      if (existingItem) {
        existingItem.qty += 1;
      } else {
        cart.push({ name, price, qty: 1 });
      }

      updateCartUI();

      toastMessage.textContent = `Added "${name}" to your cart!`;
      cartToast.show();
    });
  });

  clearCartBtn.addEventListener("click", () => {
    cart.length = 0;
    updateCartUI();
  });

  checkoutBtn.addEventListener("click", () => {
    if (cart.length === 0) {
      toastMessage.textContent = "Your cart is empty. Add a gadget first!";
      cartToast.show();
      return;
    }
    const modalInstance = bootstrap.Modal.getInstance(document.getElementById("cartModal"));
    modalInstance.hide();
    cart.length = 0;
    updateCartUI();
    toastMessage.textContent = "Order placed! Thank you for shopping at TechZone.";
    cartToast.show();
  });

  const navLinks = document.querySelectorAll(".navbar-nav .nav-link");
  const navbarCollapse = document.getElementById("menu");

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.forEach((item) => item.classList.remove("active"));
      link.classList.add("active");

      if (navbarCollapse.classList.contains("show")) {
        const bsCollapse = new bootstrap.Collapse(navbarCollapse);
        bsCollapse.hide();
      }
    });
  });

  const contactForm = document.getElementById("contactForm");
  const contactSuccess = document.getElementById("contactSuccess");

  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    event.stopPropagation();

    if (contactForm.checkValidity()) {
      contactSuccess.classList.remove("d-none");
      contactForm.reset();
      contactForm.classList.remove("was-validated");
    } else {
      contactSuccess.classList.add("d-none");
      contactForm.classList.add("was-validated");
    }
  });
});