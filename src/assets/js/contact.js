// Builds a mailto: link from the form so the visitor's own email app opens
// with the message already written. No server or third-party service needed.
(function () {
  const form = document.getElementById("contact-form");
  if (!form) return;
  const hint = document.getElementById("form-hint");

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    if (!form.reportValidity()) return;

    const to = form.dataset.email;
    const name = document.getElementById("name").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();
    const body = message + "\n\n— " + name;

    const href = "mailto:" + to +
      "?subject=" + encodeURIComponent(subject) +
      "&body=" + encodeURIComponent(body);

    // Count the click in GoatCounter (if it loaded) as a "contact-email" event.
    if (window.goatcounter && window.goatcounter.count) {
      window.goatcounter.count({ path: "contact-email", title: "Contact form opened email", event: true });
    }

    window.location.href = href;
    hint.textContent = "Your email app should open now. If nothing happened, write to " + to + " directly.";
  });
})();
