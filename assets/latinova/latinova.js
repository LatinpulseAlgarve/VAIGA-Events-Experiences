/* LATINOVA-pagina: eigen weergave, los van de rest van de site (technische voorbereiding 2026-12-07).
   Wordt alleen geladen door event.latinova-2027-04-25.html (samen met latinova.css). Andere pagina's bevatten deze code niet.
   page-events.js roept window.VAIGA_LATINOVA.render() aan; ontbreekt dit bestand, dan tekent page-events.js de oorspronkelijke
   LATINOVA-weergave (de terugvaloptie, ongewijzigd aanwezig). Alle klassen beginnen met "ltv-" zodat ze nooit botsen met de oude "lx-".
   Nieuwe teksten voor experimenten: voeg ze toe aan VAIGA_LATINOVA.X als "Engelse tekst": [pt, es, nl]. */
(function () {
  "use strict";
  var LV = window.VAIGA_LATINOVA = { X: {} };
  LV.render = function (c) {
    var esc = c.esc, fmt = c.fmt, ev = c.ev, preview = c.preview;
    var t = function (s) { var h = LV.X[s]; return c.lang && h && h[c.lang - 1] ? h[c.lang - 1] : c.t(s); };
  function lxSplit(s) { var i = s.lastIndexOf(" "); return i < 0 ? esc(s) : esc(s.slice(0, i)) + " <em>" + esc(s.slice(i + 1)) + "</em>"; }
  function latinovaHtml(d, showJoin) {
    var dateAll = d ? fmt(d, { day: "numeric", month: "long", year: "numeric" }) : "";
    var loc = [ev.venue, [ev.city, ev.country].filter(Boolean).join(", ")].filter(Boolean);
    var prov = ev.status === "provisional" ? "<small>" + esc(t("(date provisional)")) + "</small>" : "";
    var alt = "LATINOVA – Ritmos do Mundo · " + dateAll + " · " + loc.join(" · ");
    var hero = '<section class="ltv-hero"><img class="ltv-header" src="assets/img/latinova/header-1920.webp" width="1920" height="600" alt="' + esc(alt) + '" fetchpriority="high"></section>';
    var practical = ev.practical && ev.practical.length ? [].concat(ev.practical).map(function (x) { return esc(t(x)); }).join(" · ") : esc(t("To be announced"));
    var paras = ev.description ? ev.description.split(/\n\s*\n/) : [];
    var closing = paras.length > 5 ? (paras.pop(), "Feel the rhythm? Have something to share? Tell us how you'd like to join.") : "";
    var pull = paras.length > 4 ? paras.pop() : "";
    var body = paras.slice(1).map(function (p) { return "<p>" + esc(t(p)) + "</p>"; }).join("");
    var wd = d ? fmt(d, { weekday: "long" }) + ", " : "";
    var sent = t(paras[0] || "").split(/(?<=\.)\s+/);
    var stmt = sent.map(function (x, i) { return '<span class="ltv-s' + (i % 2) + '">' + esc(x) + "</span>"; }).join(" ");
    var provTxt = ev.status === "provisional" ? "<small>" + esc(t("(Provisional date)")) + "</small>" : "";
    var open = '<section class="ltv-open"><i class="ltv-azul" aria-hidden="true"></i>' +
      '<svg class="ltv-swoosh" viewBox="0 0 460 80" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path d="M4 74C90 24 250 4 452 26C310 20 150 42 4 74Z" fill="#6FB02C"/></svg>' +
      '<div class="ltv-wrap ltv-open-in"><h2 class="ltv-title" aria-label="LATINOVA – Ritmos do Mundo"><span class="ltv-wm" aria-hidden="true">LATIN<b>OVA</b></span>' +
      '<span class="ltv-rdm" aria-hidden="true">Ritmos do Mundo<svg viewBox="0 0 340 26" preserveAspectRatio="none" focusable="false"><path d="M4 16C70 5 200 6 336 8" fill="none" stroke="#F4C22B" stroke-width="9" stroke-linecap="round"/><path d="M30 21C120 14 230 15 310 17" fill="none" stroke="#F4C22B" stroke-width="5" stroke-linecap="round" opacity=".8"/></svg></span></h2>' +
      '<dl class="ltv-meta"><div class="ltv-m1"><dt>' + esc(t("Date")) + "</dt><dd><b>" + esc(wd + dateAll) + "</b>" + provTxt + "</dd></div>" +
      '<div class="ltv-m2"><dt>' + esc(t("Location")) + "</dt><dd><b>" + esc(loc[0] || "") + "</b>" + (loc[1] ? "<small>" + esc(loc[1]) + "</small>" : "") + "</dd></div>" +
      '<div class="ltv-m3"><dt>' + esc(t("Practical information")) + "</dt><dd><b>" + practical + "</b></dd></div></dl>" +
      '<div class="ltv-whatis"><svg class="ltv-wash" viewBox="0 0 700 120" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path d="M6 60C40 18 200 10 360 16S640 8 694 40C660 92 520 108 340 104S40 112 6 60Z" fill="#59C6C0" fill-opacity=".28"/></svg><h3 class="ltv-wh">' + lxSplit(t(ev.descTitle || "What is LATINOVA?")) + '</h3><p class="ltv-stmt">' + stmt + "</p>" +
      (showJoin ? '<a class="ltv-go" href="#ltv-join">' + esc(t("Be part of LATINOVA")) + ' <span aria-hidden="true">→</span></a>' : "") + "</div></div>" +
      '<svg class="ltv-ribbon" viewBox="0 0 640 110" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path d="M0 110C190 104 400 72 640 8V60C420 100 200 112 0 110Z" fill="#F4C22B"/><path d="M60 110C250 102 450 76 640 28V70C470 104 260 112 60 110Z" fill="#0E8A97"/><path d="M200 110C380 104 520 90 640 56V110Z" fill="#123F85"/></svg></section>';
    var intro = '<section class="ltv-what"><div class="ltv-wrap"><div class="ltv-two"><div class="ltv-text">' + body + "</div></div>" + (pull ? '<p class="ltv-pull">' + esc(t(pull)) + "</p>" : "") + "</div></section>";
    var disc = [["Live Music", "Live music, dance and rhythm to feel."], ["Latin Flavours", "Authentic Latin food and new flavours to discover."],
      ["Culture Market", "Art, lifestyle and independent businesses showing what they do."], ["Experiences & More", "Interesting people, new connections and a good time."]];
    var discover = '<section class="ltv-disc"><div class="ltv-wrap"><h2 class="ltv-label">' + esc(t("Discover LATINOVA")) + '</h2><ol class="ltv-index">' +
      disc.map(function (x, i) { return '<li><span class="ltv-n" aria-hidden="true">0' + (i + 1) + "</span><h3>" + esc(t(x[0])) + "</h3><p>" + esc(t(x[1])) + "</p></li>"; }).join("") + "</ol></div></section>";
    return '<div class="ltv">' + hero + open + intro + discover + '<div class="ltv-ink">' + (showJoin ? lxJoin(closing) : "") + lxClose() + "</div></div>";
  }
  function lxJoin(closing) {
    var q = preview ? "&preview=1" : "";
    var onStage = [
      ["MUSICIAN", "Bring your music to LATINOVA", "Are you a singer, band or musician? We'd love to discover your sound.", "Express your interest", "lat_musician"],
      ["DJ", "Bring your rhythm to LATINOVA", "Are you a DJ with a passion for Latin and international music? Get in touch.", "Express your interest", "lat_dj"],
      ["FOOD & DRINKS", "Share your flavours", "Restaurants, food trucks, caterers and creative food concepts are welcome.", "Join as a food vendor", "lat_food"],
      ["MARKET & PRODUCTS", "Show what you have to offer", "Handmade products, crafts, local brands and unique creations.", "Join as an exhibitor", "lat_market"]
    ];
    var behind = [
      ["SPONSOR", "Let's create something together", "Support LATINOVA and become part of an international cultural initiative.", "Explore partnership", "lat_sponsor"],
      ["VOLUNTEER", "Be part of the team", "Meet new people, share the experience and help bring LATINOVA to life.", "Join our team", "lat_volunteer"],
      ["OTHER IDEAS", "Have something else in mind?", "We are open to creative ideas, cultural projects and unexpected collaborations.", "Tell us your idea", "lat_other"]
    ];
    var item = function (x) { return '<li><span class="ltv-cat">' + esc(t(x[0])) + "</span><h4>" + esc(t(x[1])) + "</h4><p>" + esc(t(x[2])) + '</p><a class="ltv-link" href="contact.html?topic=' + x[4] + q + '">' + esc(t(x[3])) + ' <span aria-hidden="true">→</span></a></li>'; };
    return '<section class="ltv-join" id="ltv-join" aria-labelledby="ltv-join-h"><div class="ltv-wrap"><h2 class="ltv-bigw" id="ltv-join-h">' + lxSplit(t("LET'S MAKE LATINOVA HAPPEN TOGETHER!")) + '</h2><div class="ltv-jintro"><p class="ltv-sub">' + esc(t("Many talents. Many cultures. One meeting place.")) + "</p><p>" +
      esc(t("Whether you're an artist, musician, DJ, entrepreneur, food lover or simply have an idea to share, there's a place for you at LATINOVA.")) + '</p></div><div class="ltv-jgrid"><div><h3 class="ltv-gl">' + esc(t("On stage and at the market")) + "</h3><ul>" + onStage.map(item).join("") +
      '</ul></div><div><h3 class="ltv-gl">' + esc(t("Behind the scenes")) + "</h3><ul>" + behind.map(item).join("") + "</ul></div></div>" + (closing ? '<p class="ltv-closing">' + esc(t(closing)) + "</p>" : "") + "</div></section>";
  }
  function lxClose() {
    return '<div class="ltv-foot"><div class="ltv-wrap ltv-foot-in"><div class="ltv-fl1"><img src="assets/img/logo-brand-reversed.svg" alt="VAIGA" width="170" height="45"><span>Events, Experiences &amp; Discovery</span></div>' +
      '<div class="ltv-fl2"><p class="ltv-q">' + esc(t("Events where everyone is welcome.")) + '</p><p class="ltv-q2">VAIGA! Let’s go, let’s celebrate.</p></div><a class="ltv-mail" href="mailto:info@vaiga.eu">info@vaiga.eu</a></div></div>';
  }
    return latinovaHtml(c.d, c.showJoin);
  };
})();
