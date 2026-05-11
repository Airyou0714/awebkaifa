document.addEventListener("DOMContentLoaded", function () {
  var el = document.getElementById("intelCarousel");
  if (el && window.SiteCarousel) {
    new SiteCarousel(el);
  }
});
