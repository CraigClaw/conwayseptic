const navToggle = document.querySelector("[data-nav-toggle]");
const nav = document.querySelector("[data-nav]");

if (navToggle && nav) {
  navToggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  nav.addEventListener("click", (event) => {
    if (event.target instanceof HTMLAnchorElement) {
      nav.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
    }
  });
}

const forms = document.querySelectorAll(".quote-form");

forms.forEach((form) => {
  form.addEventListener("submit", (event) => {
    if (window.location.protocol === "file:" || window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1") {
      event.preventDefault();
      const button = form.querySelector("button[type='submit']");
      if (button) {
        button.textContent = "Request Received";
        button.setAttribute("disabled", "disabled");
      }
    }
  });
});
