const body = document.querySelector("body");
const burger = document.querySelector(".top-bar__burger");
const burgerIcon = document.querySelector(".top-bar__burger-icon");
const overlay = document.querySelector(".overlay");
const menuLinks = document.querySelectorAll(".menu-panel__link");

function closeMenu() {
  body.classList.remove("page--menu-open");
  burgerIcon.src = "./assets/images/icon-menu.svg";
}

function toggleMenu() {
  body.classList.toggle("page--menu-open");

  if (body.classList.contains("page--menu-open")) {
    burgerIcon.src = "./assets/images/icon-close.svg";
  } else {
    burgerIcon.src = "./assets/images/icon-menu.svg";
  }
}

burger.addEventListener("click", toggleMenu);
overlay.addEventListener("click", closeMenu);

menuLinks.forEach(function (link) {
  link.addEventListener("click", closeMenu);
});
