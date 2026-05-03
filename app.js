let nextButton = document.getElementById("next");
let prevButton = document.getElementById("prev");
let backButton = document.getElementById("back");
let seeMoreButtons = document.querySelectorAll(".seeMore");
let carousel = document.querySelector(".caraousel");
let listHTML = document.querySelector(".caraousel .list");

nextButton.onclick = function () {
  showSlider("next");
};

prevButton.onclick = function () {
  showSlider("prev");
};

let unAcceptClick;
const showSlider = (type) => {
  nextButton.style.pointerEvents = "none";
  prevButton.style.pointerEvents = "none";

  carousel.classList.remove('prev', 'next');
  let items = document.querySelectorAll(".caraousel .list .item");

  if (type === "next") {
    listHTML.appendChild(items[0]);
    carousel.classList.add("next");
  } else {
    let positionLast = items.length - 1;
    listHTML.prepend(items[positionLast]);
    carousel.classList.add("prev");
  }

  clearTimeout(unAcceptClick);
  unAcceptClick = setTimeout(() => {
    nextButton.style.pointerEvents = "auto";
    prevButton.style.pointerEvents = "auto";
  }, 2000);
};

/* =========================================================
   MINIMAL ADDITIONS — DETAIL OVERLAY TOGGLE + STARS + THUMBS
   (does NOT touch carousel animation logic)
   ========================================================= */
(function () {
  const overlay = document.getElementById("detailOverlay");
  if (!overlay) return;

  const closeBtn = document.getElementById("detailClose");
  const backDetailBtn = overlay.querySelector(".dc-back");

  const openDetail = (e) => {
    e && e.stopPropagation();
    overlay.classList.add("is-open");
    overlay.setAttribute("aria-hidden", "false");
    document.body.classList.add("detail-open");
  };
  const closeDetail = () => {
    overlay.classList.remove("is-open");
    overlay.setAttribute("aria-hidden", "true");
    document.body.classList.remove("detail-open");
  };

  document.querySelectorAll(".seeMore").forEach((btn) => {
    btn.addEventListener("click", openDetail);
  });
  closeBtn && closeBtn.addEventListener("click", closeDetail);
  backDetailBtn && backDetailBtn.addEventListener("click", closeDetail);

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && overlay.classList.contains("is-open")) closeDetail();
  });

  // Star ratings
  overlay.querySelectorAll(".stars").forEach((el) => {
    const v = parseInt(el.getAttribute("data-v"), 10) || 0;
    let html = "";
    for (let i = 0; i < 5; i++) html += `<i class="${i < v ? "on" : ""}">★</i>`;
    el.innerHTML = html;
  });

  // Thumbnails switch
  const mainImg = document.getElementById("dcMainImg");
  overlay.querySelectorAll(".dc-thumb").forEach((thumb) => {
    thumb.addEventListener("click", () => {
      overlay.querySelectorAll(".dc-thumb").forEach((t) => t.classList.remove("is-active"));
      thumb.classList.add("is-active");
      const src = thumb.getAttribute("data-src");
      if (src && mainImg) mainImg.src = src;
    });
  });
})();
