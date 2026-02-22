document.getElementById("theme-toggle-button")
  .addEventListener("click", function () {
    document.documentElement.classList.toggle("dark");
  });
  document.addEventListener("DOMContentLoaded", function () {

  let buttons = document.querySelectorAll(".portfolio-filter");
  let items = document.querySelectorAll(".portfolio-item");

  for (let i = 0; i < buttons.length; i++) {

    buttons[i].onclick = function () {

      let filter = buttons[i].getAttribute("data-filter");

      for (let j = 0; j < buttons.length; j++) {
        buttons[j].classList.remove("active");
      }

      buttons[i].classList.add("active");
      for (let k = 0; k < items.length; k++) {

        let category = items[k].getAttribute("data-category");

        if (filter === "all" || filter === category) {
          items[k].style.display = "block";
        } else {
          items[k].style.display = "none";
        }

      }

    };

  }

});
document.addEventListener("DOMContentLoaded", function () {

  let container = document.querySelector("#testimonials-carousel").parentElement;
  let nextBtn = document.getElementById("next-testimonial");
  let prevBtn = document.getElementById("prev-testimonial");

  let card = document.querySelector(".testimonial-card");

  nextBtn.onclick = function () {
    container.scrollLeft += card.offsetWidth;
  };

  prevBtn.onclick = function () {
    container.scrollLeft -= card.offsetWidth;
  };

});
document.addEventListener("DOMContentLoaded", function () {

  let toggleBtn = document.getElementById("settings-toggle");
  let closeBtn = document.getElementById("close-settings");
  let sidebar = document.getElementById("settings-sidebar");
  let resetBtn = document.getElementById("reset-settings");

  let defaultColor = "#6366f1";
  let defaultFont = "tajawal";

  /* فتح وغلق */

  function openSidebar() {
    sidebar.classList.remove("translate-x-full");
    toggleBtn.setAttribute("aria-expanded", "true");
    sidebar.setAttribute("aria-hidden", "false");
  }

  function closeSidebar() {
    sidebar.classList.add("translate-x-full");
    toggleBtn.setAttribute("aria-expanded", "false");
    sidebar.setAttribute("aria-hidden", "true");
  }

  toggleBtn.onclick = function () {
    if (sidebar.classList.contains("translate-x-full")) {
      openSidebar();
    } else {
      closeSidebar();
    }
  };

  closeBtn.onclick = closeSidebar;


  /* تغيير الخط */

  let fontButtons = document.querySelectorAll(".font-option");

  function applyFont(fontName) {

    document.body.classList.remove(
      "font-alexandria",
      "font-tajawal",
      "font-cairo"
    );

    document.body.classList.add("font-" + fontName);

    fontButtons.forEach(function (btn) {

      btn.classList.remove("active");
      btn.setAttribute("aria-checked", "false");

      if (btn.getAttribute("data-font") === fontName) {
        btn.classList.add("active");
        btn.setAttribute("aria-checked", "true");
      }

    });
  }

  fontButtons.forEach(function (btn) {
    btn.onclick = function () {
      applyFont(btn.getAttribute("data-font"));
    };
  });


  /* تغيير اللون */

  let colors = ["#6366f1", "#22c55e", "#f97316", "#a855f7"];
  let colorsGrid = document.getElementById("theme-colors-grid");

  colors.forEach(function (color) {

    let circle = document.createElement("div");

    circle.className =
      "w-12 h-12 rounded-full cursor-pointer border-2 border-transparent hover:scale-110 transition-all";

    circle.style.backgroundColor = color;

    circle.onclick = function () {
      document.documentElement.style
        .setProperty("--primary-color", color);
    };

    colorsGrid.appendChild(circle);

  });


  /* Reset */

  resetBtn.onclick = function () {

    document.documentElement.style
      .setProperty("--primary-color", defaultColor);

    applyFont(defaultFont);

  };

});
document.addEventListener("DOMContentLoaded", function () {
let scrollBtn = document.getElementById("scroll-to-top");

window.addEventListener("scroll", function () {

  if (window.scrollY > 300) {

    scrollBtn.classList.remove("opacity-0", "invisible");
    scrollBtn.classList.add("opacity-100", "visible");

  } else {

    scrollBtn.classList.add("opacity-0", "invisible");
    scrollBtn.classList.remove("opacity-100", "visible");

  }

});

scrollBtn.onclick = function () {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
};

});