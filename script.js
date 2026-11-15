const header = document.querySelector("[data-header]");
const navToggle = document.querySelector(".nav-toggle");
const nav = document.querySelector("#site-nav");
const usesSolidHeader = Boolean(document.querySelector(".page-main"));

const setHeaderState = () => {
  header.classList.toggle("is-scrolled", usesSolidHeader || window.scrollY > 12);
};

setHeaderState();
window.addEventListener("scroll", setHeaderState, { passive: true });

const setNavOpen = (isOpen) => {
  navToggle.setAttribute("aria-expanded", String(isOpen));
  header.classList.toggle("nav-active", isOpen);
  document.body.classList.toggle("nav-open", isOpen);
};

navToggle.addEventListener("click", () => {
  const isOpen = navToggle.getAttribute("aria-expanded") === "true";
  setNavOpen(!isOpen);
  if (!isOpen) nav.querySelector("a").focus();
});

nav.addEventListener("click", (event) => {
  if (event.target instanceof HTMLAnchorElement) setNavOpen(false);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && navToggle.getAttribute("aria-expanded") === "true") {
    setNavOpen(false);
    navToggle.focus();
  }
});
