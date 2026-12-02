// A paper's clip plays while the mouse is over its row. On touch screens it plays while the row is near the middle of the screen.
// Without this script every row keeps its still image.
(function () {
  var rows = [].slice.call(document.querySelectorAll(".pub")).filter(function (p) { return p.querySelector("video"); });
  function start(p) {
    var played = p.querySelector("video").play();
    if (played) played.then(function () { p.classList.add("live"); }).catch(function () {});
  }
  function stop(p) { p.classList.remove("live"); p.querySelector("video").pause(); }

  rows.forEach(function (p) {
    p.addEventListener("pointerenter", function (e) { if (e.pointerType === "mouse") start(p); });
    p.addEventListener("pointerleave", function (e) { if (e.pointerType === "mouse") stop(p); });
  });

  // A tap on the WeChat entry keeps its QR code open, and a tap anywhere else closes it.
  var wx = document.querySelector(".wx");
  if (wx) document.addEventListener("click", function (e) { wx.classList.toggle("open", wx.contains(e.target) && !wx.classList.contains("open")); });

  // Touch screens: no clip when the reader asks for less motion or for less data.
  if (matchMedia("(hover: hover)").matches || !("IntersectionObserver" in window)) return;
  var saving = navigator.connection && navigator.connection.saveData;
  if (saving || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { var p = e.target.closest(".pub"); if (e.isIntersecting) start(p); else stop(p); });
  }, { rootMargin: "-35% 0px -35% 0px" });
  rows.forEach(function (p) { io.observe(p.querySelector(".thumb")); });
})();
