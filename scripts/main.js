const myImage = document.querySelector("img");

myImage.onclick = () => {
  const mySrc = myImage.getAttribute("src");
  if (mySrc === "images/Kevyn.jfif") {
    myImage.setAttribute("src", "images/KevynIA.jfif");
  } else {
    myImage.setAttribute("src", "images/Kevyn.jfif");
  }
};

let padding = document.querySelector("nav").offsetHeight + "px";
document.body.style.paddingTop = padding;

$(function () {
  $("body").on("click", function (e) {
    if (
      e.target.getAttribute("class") == "navbar" ||
      $(e.target).parents(".navbar").length > 0
    ) {
    } else {
      if ($(".navbar-collapse").hasClass("show") == true) {
        $(".navbar-toggler")[0].click();
      }
    }
  });
});

const searchInput = document.querySelector(".search-bar__input");
const searchButton = document.querySelector(".search-bar__submit");

// Some browsers (notably Safari) don't focus a <button> when it's clicked.
// Focusing the input explicitly makes the magnifying glass open the bar.
searchButton.addEventListener("click", () => searchInput.focus());

const showOnPx = 200;
const backToTopButton = document.querySelector(".back-to-top");

const scrollContainer = () => {
  return document.documentElement || document.body;
};

document.addEventListener("scroll", () => {
  if (scrollContainer().scrollTop > showOnPx) {
    backToTopButton.classList.remove("hiddenbutton");
  } else {
    backToTopButton.classList.add("hiddenbutton");
  }
});

const goToTop = () => {
  document.body.scrollIntoView({
    behavior: "smooth",
  });
};

backToTopButton.addEventListener("click", goToTop);

// Pick a random ghost at random intervals, with only one visible at a time.
(function () {
  const decor = document.querySelector(".halloween-decor");
  if (!decor) return;

  const ghosts = [...decor.querySelectorAll(".halloween-ghost")];
  let showTimer;
  let gapTimer;

  const isHalloween = () =>
    document.documentElement.dataset.theme === "halloween";
  const hideAll = () =>
    ghosts.forEach((ghost) => ghost.classList.remove("ghost-show"));

  const pop = () => {
    hideAll();
    if (!isHalloween()) return;

    const ghost = ghosts[Math.floor(Math.random() * ghosts.length)];
    const fromRight = Math.random() < 0.5;

    // A fresh height, size, and side for every appearance.
    ghost.style.top = `${8 + Math.random() * 72}%`;
    ghost.style.fontSize = `${3.5 + Math.random() * 2.5}rem`;

    // A small nudge inward keeps the whole ghost visible right at the edge.
    const distance = 5 + Math.random() * 25;

    if (fromRight) {
      ghost.style.left = "auto";
      ghost.style.right = "0";
      ghost.style.setProperty("--offscreen", "130%");
      ghost.style.setProperty("--peek", `-${distance}%`);
    } else {
      ghost.style.right = "auto";
      ghost.style.left = "0";
      ghost.style.setProperty("--offscreen", "-130%");
      ghost.style.setProperty("--peek", `${distance}%`);
    }

    const showTime = 1500 + Math.random() * 1200;
    ghost.style.setProperty("--show-time", `${showTime}ms`);
    ghost.classList.add("ghost-show");

    showTimer = setTimeout(() => {
      ghost.classList.remove("ghost-show");
      gapTimer = setTimeout(pop, 300 + Math.random() * 1200);
    }, showTime);
  };

  const start = () => {
    clearTimeout(showTimer);
    clearTimeout(gapTimer);
    hideAll();
    if (isHalloween()) pop();
  };

  new MutationObserver(start).observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });
  start();
})();
