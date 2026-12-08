/* VAIGA – home page: "Next up" = flyer of the first upcoming event from assets/data/events.js (the featured event is fixed in index.html). */
(function () {
  "use strict";
  var host = document.getElementById("nextup");
  if (!host) return;
  function parse(s) { var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s || ""); return m ? new Date(+m[1], +m[2] - 1, +m[3]) : null; }
  var today = new Date(); today.setHours(0, 0, 0, 0);
  var next = (window.VAIGA_EVENTS || []).filter(function (e) { var d = parse(e.date); return d && d >= today && e.status !== "cancelled" && e.image && e.id.indexOf("vaiga-latinova") !== 0; })
    .sort(function (a, b) { return a.date.localeCompare(b.date) || (a.start || "").localeCompare(b.start || ""); })[0];
  if (!next) { host.parentNode.hidden = true; return; }
  var a = document.createElement("a"); a.href = next.url || ("event.html?e=" + encodeURIComponent(next.id));
  var i = document.createElement("img"); i.src = next.image; i.alt = "Poster: " + next.title; i.loading = "lazy";
  a.appendChild(i); host.appendChild(a);
  /* text next to the poster: only for the Festa Retro text (event category "retro"); date and venue come from the event */
  var info = document.getElementById("nextinfo"), dt = parse(next.date);
  if (info && next.category === "retro" && dt) {
    info.hidden = false;
    var df = document.getElementById("nf-date"), loc = document.getElementById("nf-loc");
    var CODES = ["en-GB", "pt-PT", "es-ES", "nl-NL"];
    var drawDate = function () {
      var code = (document.documentElement.lang || "en").slice(0, 2), k = ["en", "pt", "es", "nl"].indexOf(code);
      df.textContent = dt.toLocaleDateString(CODES[k < 0 ? 0 : k], { weekday: "long", day: "numeric", month: "long", year: "numeric" }) + (next.start ? ", " + next.start + (next.end ? " – " + next.end : "") : "");
    };
    drawDate();
    new MutationObserver(drawDate).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
    if (loc && next.venue) { loc.removeAttribute("data-t"); loc.textContent = next.venue + (next.city ? ", " + next.city : ""); }
  }
  var l = document.getElementById("nextup-link"); if (l) l.href = a.href;
})();
