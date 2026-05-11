(function () {
  var slides;
  var current = 0;
  var fadeTimer = null;

  function cls() {
    for (var i = 0; i < slides.length; i++) {
      slides[i].classList.remove("is-active");
      slides[i].style.opacity = "";
    }
  }

  function fadeInCurrent() {
    if (fadeTimer !== null) {
      clearInterval(fadeTimer);
      fadeTimer = null;
    }
    var el = slides[current];
    if (!el) return;
    el.classList.add("is-active");
    el.style.opacity = "0.35";
    var x = 0.35;
    fadeTimer = setInterval(function () {
      x += 0.1;
      el.style.opacity = String(Math.min(x, 1));
      if (x >= 1) {
        clearInterval(fadeTimer);
        fadeTimer = null;
      }
    }, 90);
  }

  function next() {
    if (!slides.length) return;
    cls();
    if (current === slides.length - 1) current = -1;
    current++;
    fadeInCurrent();
  }

  function prev() {
    if (!slides.length) return;
    cls();
    if (current === 0) current = slides.length;
    current--;
    fadeInCurrent();
  }

  function start() {
    if (!slides || !slides.length) return;
    cls();
    current = Math.min(Math.max(current, 0), slides.length - 1);
    slides[current].classList.add("is-active");
    slides[current].style.opacity = "1";
  }

  document.addEventListener("DOMContentLoaded", function () {
    slides = [].slice.call(document.querySelectorAll(".operators-slide"));
    var prevBtn = document.getElementById("opPrev");
    var nextBtn = document.getElementById("opNext");
    if (prevBtn) prevBtn.addEventListener("click", prev);
    if (nextBtn) nextBtn.addEventListener("click", next);
    start();
  });
})();
