// Kopiera länk. Utan skript syns inte knappen; delningslänkarna fungerar ändå.
document.querySelectorAll("[data-kopiera]").forEach(function (b) {
  var s = b.parentNode.nextElementSibling;
  if (!navigator.clipboard) return;
  b.hidden = false;
  b.addEventListener("click", function () {
    navigator.clipboard.writeText(b.getAttribute("data-kopiera")).then(
      function () { s.textContent = "Länken är kopierad."; if (window.goatcounter && goatcounter.count) goatcounter.count({ path: "dela: kopiera länk", title: document.title, event: true }); },
      function () { s.textContent = b.getAttribute("data-kopiera"); });
  });
});
