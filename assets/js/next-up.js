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
  var dd = document.getElementById("nextup-date"), dt = parse(next.date);
  if (dd && dt) { var b = document.createElement("b"); b.textContent = dt.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }); dd.appendChild(b); if (next.start) { var sp = document.createElement("span"); sp.textContent = next.start + (next.end ? " – " + next.end : ""); dd.appendChild(sp); } dd.hidden = false; }
  var l = document.getElementById("nextup-link"); if (l) l.href = a.href;
})();
