// Builds the email address in the browser so it isn't sitting in the page source for scrapers.
(function () {
  function addr() { return ["jamesglassphd", "outlook.com"].join("@"); }
  function wire() {
    document.querySelectorAll("a.js-email").forEach(function (a) {
      a.setAttribute("href", "mailto:" + addr());
    });
    document.querySelectorAll(".js-email-text").forEach(function (el) {
      var a = document.createElement("a");
      a.href = "mailto:" + addr();
      a.textContent = addr();
      el.replaceWith(a);
    });
  }
  if (window.document$ && window.document$.subscribe) { window.document$.subscribe(wire); }
  else { document.addEventListener("DOMContentLoaded", wire); }
})();
