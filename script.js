const hamburgerBtn = document.getElementById("hamburgerBtn");
const mobileMenu = document.getElementById("mobileMenu");
const toggleBtn = document.getElementById("toggleBtn");

// Open or close the mobile menu when the hamburger is clicked.
hamburgerBtn.addEventListener("click", function () {
  hamburgerBtn.classList.toggle("active");
  mobileMenu.classList.toggle("open");

  const menuIsOpen = mobileMenu.classList.contains("open");
  hamburgerBtn.setAttribute("aria-expanded", menuIsOpen);
  hamburgerBtn.setAttribute("aria-label", menuIsOpen ? "Close menu" : "Open menu");
});

// Change the toggle button's color and label when it is clicked.
toggleBtn.addEventListener("click", function () {
  toggleBtn.classList.toggle("active");

  if (toggleBtn.classList.contains("active")) {
    toggleBtn.textContent = "☀️ Light";
  } else {
    toggleBtn.textContent = "🌙 Dark";
  }
});

// Close the mobile menu after a menu link is clicked.
const mobileLinks = mobileMenu.querySelectorAll("a");

mobileLinks.forEach(function (link) {
  link.addEventListener("click", function () {
    hamburgerBtn.classList.remove("active");
    mobileMenu.classList.remove("open");
    hamburgerBtn.setAttribute("aria-expanded", "false");
    hamburgerBtn.setAttribute("aria-label", "Open menu");
  });
});

// Close the mobile menu if the screen is resized to desktop width.
window.addEventListener("resize", function () {
  if (window.innerWidth >= 768) {
    hamburgerBtn.classList.remove("active");
    mobileMenu.classList.remove("open");
    hamburgerBtn.setAttribute("aria-expanded", "false");
    hamburgerBtn.setAttribute("aria-label", "Open menu");
  }
});
