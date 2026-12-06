/* VAIGA – home page: "Next up" block in the Dates section (the first upcoming event from assets/data/events.js). */
(function () {
  "use strict";
  var host = document.getElementById("nextup");
  if (!host) return;
  var LOCALES = { en: "en-GB", pt: "pt-PT", es: "es-ES", nl: "nl-NL" };
  var TEXT = {
    h: { en: "Next up", pt: "A seguir", es: "Próximo", nl: "Eerstvolgende" },
    v: { en: "View event", pt: "Ver evento", es: "Ver evento", nl: "Bekijk event" },
    tbc: { en: "date to be confirmed", pt: "data por confirmar", es: "fecha por confirmar", nl: "datum nog te bevestigen" }
  };
  function parse(s) { var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s || ""); return m ? new Date(+m[1], +m[2] - 1, +m[3]) : null; }
  var today = new Date(); today.setHours(0, 0, 0, 0);
  var next = (window.VAIGA_EVENTS || []).filter(function (e) { var d = parse(e.date); return d && d >= today && e.status !== "cancelled"; })
    .sort(function (a, b) { return a.date.localeCompare(b.date) || (a.start || "").localeCompare(b.start || ""); })[0];
  if (!next) { host.hidden = true; return; }
  function node(tag, cls, text) { var n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; }
  function render() {
    var l = document.documentElement.lang; if (!TEXT.h[l]) l = "en";
    var d = parse(next.date);
    var when = d.toLocaleDateString(LOCALES[l], { day: "numeric", month: "long", year: "numeric" });
    if (next.start) when += " · " + next.start;
    if (next.status === "provisional") when += " (" + TEXT.tbc[l] + ")";
    var where = [next.venue, next.city].filter(Boolean).join(", ");
    var a = node("a", "nextup"); a.href = "event.html?e=" + encodeURIComponent(next.id);
    a.appendChild(node("span", "nu-label", TEXT.h[l]));
    a.appendChild(node("strong", "nu-title", next.title));
    a.appendChild(node("span", "nu-line", when));
    if (where) a.appendChild(node("span", "nu-line", where));
    a.appendChild(node("span", "nu-go", TEXT.v[l] + " →"));
    host.textContent = ""; host.appendChild(a);
  }
  render();
  if (window.MutationObserver) new MutationObserver(render).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
})();
