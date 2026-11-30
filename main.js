// Page behaviour: public information from site.config.js, the teaser, videos that load when they are reached,
// the list of sections, and the BibTeX copy button.
(() => {
  const S = window.SITE;
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
  const mark = (s) => (/TODO/.test(s) ? `<span class="todo">${esc(s)}</span>` : esc(s));

  // Authors, affiliations and links
  const venue = document.getElementById("venue");
  if (S.venue) { venue.textContent = S.venue; venue.hidden = false; }
  const many = S.affiliations.length > 1;
  document.getElementById("authors").hidden = !S.authors.length;
  document.getElementById("affil").hidden = !S.affiliations.length && !Object.keys(S.notes).length;
  document.getElementById("authors").innerHTML = S.authors.map((a) => {
    const sup = [many ? a.aff.join(",") : "", a.note].filter(Boolean).join("");
    const name = a.url ? `<a href="${esc(a.url)}">${mark(a.name)}</a>` : mark(a.name);
    return name + (sup ? `<sup>${esc(sup)}</sup>` : "");
  }).join(", ");
  document.getElementById("affil").innerHTML = S.affiliations.map((x, i) => (many ? `<sup>${i + 1}</sup>` : "") + mark(x)).join(", ") +
    Object.entries(S.notes).map(([k, v]) => `<br><sup>${esc(k)}</sup>${esc(v)}`).join("");
  document.querySelectorAll("[data-link]").forEach((a) => {
    const url = S.links[a.dataset.link];
    if (url) a.href = url;
    else { a.removeAttribute("href"); a.classList.add("soon"); a.setAttribute("aria-disabled", "true"); }
  });
  document.querySelector(".code").hidden = !S.bibtex;
  document.getElementById("bib").innerHTML = S.bibtex.split("TODO").map(esc).join('<span class="todo" style="color:#171b16">TODO</span>');

  // Example clips of the gallery
  const CLIPS = ["egodex_legos", "egoverse_lightwheel", "egodex_cards", "egoverse_microagi", "egodex_color", "egoverse_mecka", "egodex_braid", "egoverse_aria", "egoverse_microagi2"];
  document.getElementById("gallery").innerHTML = CLIPS.map((n, i) =>
    `<div class="tile" style="--i:${i}"><video class="lazy" data-src="assets/clips/${n}.mp4" poster="assets/clips/${n}.jpg" muted loop playsinline preload="none"></video></div>`).join("");

  // The teaser starts by itself unless the visitor asked for less motion. Looping clips load and play only while visible.
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const teaser = document.getElementById("teaser");
  if (!calm) teaser.play().catch(() => {});
  const lazy = new IntersectionObserver((es) => es.forEach((e) => {
    const v = e.target;
    if (e.isIntersecting) {
      if (!v.src) v.src = v.dataset.src;
      if (!calm) v.play().catch(() => {});
    } else if (v.src) v.pause();
  }), { rootMargin: "200px 0px" });
  // With reduced motion the gallery keeps its poster images, and the larger clip gets controls instead of starting by itself.
  document.querySelectorAll("video.lazy").forEach((v) => {
    if (!calm) lazy.observe(v);
    else if (!v.closest(".gallery")) { v.src = v.dataset.src; v.controls = true; }
  });

  // Highlight the current section in the list
  const links = [...document.querySelectorAll(".toc a")];
  const spy = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) links.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id));
  }), { rootMargin: "-30% 0px -65% 0px" });
  document.querySelectorAll("main section").forEach((s) => spy.observe(s));

  document.getElementById("copy").addEventListener("click", async (ev) => {
    try { await navigator.clipboard.writeText(S.bibtex); ev.target.textContent = "Copied"; }
    catch { ev.target.textContent = "Select the text to copy"; }
  });
})();
