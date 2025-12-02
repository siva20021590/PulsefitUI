document.addEventListener("DOMContentLoaded", () => {
  const navToggle = document.querySelector(".pf-nav-toggle");
  const nav = document.querySelector(".pf-nav");
  const yearEl = document.getElementById("year");

  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  if (navToggle && nav) {
    navToggle.addEventListener("click", () => {
      nav.classList.toggle("is-open");
    });
  }
});


