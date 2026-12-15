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

// Contact form: send via Formspree without leaving the page.
(function () {
  function wireForm() {
    var form = document.getElementById("contact-form");
    if (!form || form.dataset.wired) return;
    form.dataset.wired = "1";
    var status = document.getElementById("cf-status");
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var btn = form.querySelector("button[type=submit]");
      btn.disabled = true; status.className = "form-status"; status.textContent = "Sending…";
      fetch(form.action, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } })
        .then(function (r) {
          if (r.ok) {
            form.reset();
            status.className = "form-status ok";
            status.textContent = "Thanks, your message has been sent. I'll get back to you soon.";
          } else { throw new Error(); }
        })
        .catch(function () {
          status.className = "form-status err";
          status.textContent = "Sorry, that didn't send. Please try again or contact me on LinkedIn.";
        })
        .finally(function () { btn.disabled = false; });
    });
  }
  if (window.document$ && window.document$.subscribe) { window.document$.subscribe(wireForm); }
  else { document.addEventListener("DOMContentLoaded", wireForm); }
})();
