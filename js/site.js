(function () {
  function pageKey() {
    var name = (location.pathname.split(/[/\\]/).pop() || "").toLowerCase();
    if (name === "" || name === "index.html" || name === "首页.html") return "home";
    if (name === "情报.html") return "intel";
    if (name === "干员.html") return "operators";
    if (name === "登录.html") return "login";
    if (name === "注册.html") return "register";
    return "";
  }

  function initNav() {
    var key = pageKey();
    document.querySelectorAll(".site-nav a[data-nav]").forEach(function (a) {
      if (a.getAttribute("data-nav") === key) {
        a.classList.add("is-active");
        a.setAttribute("aria-current", "page");
      }
    });
  }

  function initHelp() {
    document.querySelectorAll("[data-help]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var msg = btn.getAttribute("data-help") || "敬请期待。";
        window.alert(msg);
      });
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    initNav();
    initHelp();
  });
})();
