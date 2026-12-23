// ---------------------------------------------------------------
// Single-file site: Home / Team / Sponsors / Contact are all in
// index.html as <div class="page"> blocks. Nav shows one at a time.
// Each page also has a link of its own (#team, #sponsors, #contact).
// ---------------------------------------------------------------
(function () {
  "use strict";
  var PAGES = ["home", "team", "sponsors", "contact"];
  var PAGE_TITLES = {
    home: "250 Eagles, FTC Team 36855",
    team: "Team | 250 Eagles, FTC Team 36855",
    sponsors: "Sponsors | 250 Eagles, FTC Team 36855",
    contact: "Contact | 250 Eagles, FTC Team 36855"
  };

  function showPage(name, opts) {
    if (PAGES.indexOf(name) < 0) name = "home";
    PAGES.forEach(function (p) {
      var el = document.getElementById("page-" + p);
      if (el) el.hidden = p !== name;
    });
    document.querySelectorAll(".tab").forEach(function (tab) {
      if (tab.getAttribute("data-page") === name) tab.setAttribute("aria-current", "page");
      else tab.removeAttribute("aria-current");
    });
    document.title = PAGE_TITLES[name];
    if (!opts || !opts.keepScroll) window.scrollTo(0, 0);
    document.dispatchEvent(new CustomEvent("pagechange", { detail: name }));
  }

  document.addEventListener("click", function (e) {
    var link = e.target.closest("a[data-page]");
    if (!link) return;
    e.preventDefault();
    var name = link.getAttribute("data-page");
    if (location.hash !== "#" + name) {
      try { history.pushState(null, "", "#" + name); } catch (err) { /* sandboxed viewers */ }
    }
    showPage(name);
  });

  window.addEventListener("popstate", function () { showPage((location.hash || "#home").slice(1)); });
  showPage((location.hash || "#home").slice(1), { keepScroll: true });

  // ---------------------------------------------------------------
  // Contact / sponsor forms: no backend yet, so build a mailto: link
  // from the filled-in fields and show a confirmation note.
  // ---------------------------------------------------------------
  document.querySelectorAll("form[data-mailto]").forEach(function (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var to = form.getAttribute("data-mailto");
      var data = new FormData(form);
      var name = data.get("name") || "";
      var org = data.get("org") || "";
      var email = data.get("email") || "";
      var message = data.get("message") || "";
      var subject = data.get("subject") || ("Message from " + (name || "website contact form"));
      var body = [org ? "Organization: " + org : null, email ? "Reply-to: " + email : null, "", message]
        .filter(function (l) { return l !== null; }).join("\n");
      window.location.href = "mailto:" + to + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
      var status = form.querySelector(".form-status");
      if (status) {
        status.textContent = "Opening your email app with this message pre-filled. If nothing opens, check that your device has a default email app set up.";
        status.classList.add("show");
      }
    });
  });

  // Season road: draws once, the first time it scrolls into view.
  // Without JS or with reduced motion it is simply shown complete.
  var road = document.getElementById("road");
  // the ball stops level with the last event, however its text wraps
  function fitRoad() {
    var h = road && road.lastElementChild.offsetHeight;
    if (h) road.style.setProperty("--last", h + "px");
  }
  fitRoad();
  window.addEventListener("resize", fitRoad);
  document.addEventListener("pagechange", fitRoad);
  if (document.fonts) document.fonts.ready.then(fitRoad);
  if (road && "IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    road.classList.add("wait");
    var seen = new IntersectionObserver(function (es) {
      if (!es.some(function (e) { return e.isIntersecting; })) return;
      road.classList.remove("wait"); seen.disconnect();
    }, { threshold: 0.4 });
    seen.observe(road);
  }

  // Four cross-head screws on every box marked data-bolts. They twist in the
  // first time the box is seen; with reduced motion they are just there.
  var SCREW = '<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="18.6" fill="url(#metal-edge)" stroke="#0a2044" stroke-width="1.6"/><circle cx="20" cy="20" r="15.2" fill="url(#metal-dome)" stroke="#5f6c84" stroke-width=".8"/><g class="slot"><path d="M17.2 9.5h5.6l.5 7.2 7.2.5v5.6l-7.2.5-.5 7.2h-5.6l-.5-7.2-7.2-.5v-5.6l7.2-.5z" fill="#0a2044" stroke="#f4f6fa" stroke-width="1" stroke-linejoin="round"/><path d="M20 13.5v13M13.5 20h13" stroke="#3d5075" stroke-width="1.4"/></g></svg>';
  var still = matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window);
  var bolter = still ? null : new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      e.target.classList.remove("loose"); bolter.unobserve(e.target);
    });
  }, { threshold: 0.25 });
  document.querySelectorAll("[data-bolts]").forEach(function (box) {
    for (var i = 0; i < 4; i++) {
      var sc = document.createElement("i");
      sc.className = "screw"; sc.setAttribute("aria-hidden", "true"); sc.innerHTML = SCREW;
      box.appendChild(sc);
    }
    if (bolter) { box.classList.add("loose"); bolter.observe(box); }
  });

  // The gears turn with the scroll, meshed at their true 2:1 ratio.
  var gears = document.getElementById("gears");
  if (gears && !still) {
    var parts = [].slice.call(gears.querySelectorAll("[data-ratio]")), queued = false;
    window.addEventListener("scroll", function () {
      if (queued) return; queued = true;
      requestAnimationFrame(function () {
        queued = false;
        var r = gears.getBoundingClientRect();
        if (!r.height || r.bottom < -200 || r.top > innerHeight + 200) return;
        parts.forEach(function (g) { g.setAttribute("transform", "rotate(" + (+g.dataset.base + window.scrollY * 0.16 * g.dataset.ratio).toFixed(2) + ")"); });
      });
    }, { passive: true });
  }
})();
