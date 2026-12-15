/* VAIGA – editorial pages (home, experiences, Music Arena, partners, about, contact). Vanilla JS. */
(function () {
  var $ = function (s) { return document.querySelector(s); };
  var $$ = function (s) { return [].slice.call(document.querySelectorAll(s)); };
  var el = function (tag, cls, text) { var n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; };
  var img = function (src) { var i = new Image(); i.src = src; i.alt = ""; return i; };
  /* clean address (owner request 2026-12-06): no ".html" in the address bar, query (?e=...) and #anchor stay.
     GitHub Pages serves vaiga.eu/event?e=x as event.html. Only the address bar changes. */
  try {
    var p0 = location.pathname, p1 = p0.replace(/\/index\.html$/, "/").replace(/\.html$/, "");
    if (p1 !== p0 && location.protocol !== "file:" && window.history && history.replaceState)
      history.replaceState(history.state, "", p1 + location.search + location.hash);
  } catch (e) {}
  var calm = true; // motion off site-wide (owner request 2026-12-05); only the video moves
  var CODES = ["en", "pt", "es", "nl"], lang = 0, filter = "all", openEntry = -1, picked = ["architecture", "music"];
  var KEYS = ["music", "food", "culture", "art", "nature", "play", "architecture", "history"];
  var PHOTO = { music: "assets/editorial/img/crate.jpg", food: "assets/img/photos/food-octopus.jpg", culture: "assets/editorial/img/cultuur.jpg", architecture: "assets/editorial/img/architectuur.jpg", art: "assets/img/photos/dancers-bw.jpg", play: "assets/img/photos/halloween-party.jpg", nature: "assets/editorial/img/nature.jpg", history: "assets/editorial/img/obidos.jpg" };
  var SAYPIC = ["assets/img/photos/dancers-bw.jpg", "assets/editorial/img/tavira.jpg", "assets/img/photos/dessert-ice-cream.jpg"];
  var MENUPIC = ["assets/img/photos/dance-night-marina.jpg", "assets/img/photos/dancers-bw.jpg", "assets/img/photos/food-octopus.jpg", "assets/editorial/img/us-wall.jpg", "assets/editorial/img/stand-lady.jpg", null, "assets/editorial/img/ziek-knip.jpg", "assets/img/photos/guests-lounge.jpg"];
  var SWOOSH = '<svg viewBox="0 0 1000 150" aria-hidden="true"><path d="M8 62 C60 30 100 44 132 98 C148 128 168 142 190 118 C330 -4 640 6 992 40"/></svg>';

  function plate(big) {
    var p = el("div", "plate");
    p.appendChild(el("span", "big", big));
    p.insertAdjacentHTML("beforeend", SWOOSH);
    p.appendChild(el("span", "cap", T.unshot[lang]));
    return p;
  }

  var ART = {
    architecture: ["#C0572B", '<g fill="#F8F1E4"><path d="M60 400V190a70 70 0 0 1 140 0v210Z"/><path d="M230 400V130a70 70 0 0 1 140 0v270Z" fill="#0A2A47"/></g>'],
    history: ["#0A2A47", '<g fill="none" stroke="#F4BE2C" stroke-width="14"><circle cx="200" cy="200" r="40"/><circle cx="200" cy="200" r="90"/><circle cx="200" cy="200" r="145" stroke-dasharray="620 90"/><circle cx="200" cy="200" r="205" stroke-dasharray="900 140"/></g>'],
    nature: ["#70B52C", '<circle cx="285" cy="120" r="62" fill="#F4BE2C"/><path d="M0 300C90 190 170 200 250 275S360 300 400 250V400H0Z" fill="#0A2A47"/>']
  };
  function shape(k) {
    var d = el("div", "shape"); d.style.background = ART[k][0];
    d.innerHTML = '<svg viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' + ART[k][1] + "</svg>";
    return d;
  }

  /* headline letters */
  function letters(node) {
    var text = node.dataset.text || (node.dataset.text = node.textContent);
    node.textContent = "";
    text.split("").forEach(function (c, i) { var b = el("b", "", c === " " ? " " : c); b.style.setProperty("--i", i); node.appendChild(b); });
  }
  function split(node) {
    var text = node.textContent; node.textContent = ""; node.setAttribute("aria-label", text);
    var i = 0;
    text.split(" ").forEach(function (w) {
      var s = el("span", "word"); s.setAttribute("aria-hidden", "true");
      w.split("").forEach(function (c) { var b = el("b", "", c); b.style.setProperty("--i", i++); s.appendChild(b); });
      node.appendChild(s); node.appendChild(document.createTextNode(" "));
    });
  }
  /* headings never run off the screen: shrink until the longest word fits */
  function fitHeads() {
    $$("[data-split]").forEach(function (n) {
      n.style.fontSize = "";
      var size = parseFloat(getComputedStyle(n).fontSize), max = n.clientWidth, widest = 0;
      [].forEach.call(n.querySelectorAll(".word"), function (w) { widest = Math.max(widest, w.offsetWidth); });
      if (widest > max) n.style.fontSize = (size * max / widest * .98) + "px";
    });
    $$(".journal h2 .d").forEach(function (n) { var w = n.querySelector(".word"); if (w) n.style.setProperty("--ul", w.offsetWidth + "px"); });
  }
  function fitCover() {
    [[".l1", .25], [".l3", .25]].forEach(function (c) {
      var line = $(c[0]); if (!line) return;
      var inner = line.firstElementChild; line.style.fontSize = "100px";
      var w = inner.getBoundingClientRect().width;
      if (w) line.style.fontSize = Math.min(100 * line.clientWidth / w * .99, Math.max(innerHeight * c[1], 90)) + "px";
    });
  }

  function say() {
    var p = $("#say"), serif = false; if (!p) return; p.textContent = "";
    SAY[lang].split(" ").forEach(function (tok) {
      var m = tok.match(/^\{(\d)\}$/), s;
      if (m) { return; }
      else { if (tok[0] === "*") serif = true; s = el("span", "w" + (serif ? " e" : ""), tok.replace(/\*/g, "")); if (tok.slice(-1) === "*") serif = false; }
      p.appendChild(s); p.appendChild(document.createTextNode(" "));
    });
  }

  function journal() {
    var list = $("#entries"); if (!list) return; list.textContent = "";
    JOURNAL.forEach(function (e, i) {
      if (filter !== "all" && e.s !== filter) return;
      var name = e.n[lang] || e.n[0];
      var li = el("li", "entry " + e.s + (openEntry === i ? " open" : ""));
      var b = el("button"); b.setAttribute("aria-expanded", openEntry === i); b.setAttribute("aria-controls", "entry" + i);
      b.appendChild(el("span", "no", ("0" + (i + 1)).slice(-2))); b.appendChild(el("span", "name", name)); b.appendChild(el("span", "stamp", T[e.s][lang]));
      var body = el("div", "body"); body.id = "entry" + i;
      var inner = el("div"), spread = el("div", "spread"), dl = el("dl");
      e.a.forEach(function (a, k) { var d = el("div"); d.appendChild(el("dt", "", T["q" + (k + 1)][lang])); d.appendChild(el("dd", "", a[lang])); dl.appendChild(d); });
      spread.appendChild(dl);
      var shot = { "Porto": "assets/editorial/img/porto.jpg", "The Algarve": "assets/editorial/img/tavira.jpg", "Canoes, Vinyl & Sunset": "assets/editorial/img/aukai-canoes.jpg" }[e.n[0]];
      if (shot) { var w = img(shot); w.className = "shotwall"; w.alt = e.n[0] === "The Algarve" ? "Tavira, seen from above" : e.n[0] === "Canoes, Vinyl & Sunset" ? "Aukai Hawaiian outrigger canoes on the beach" : e.n[0]; spread.appendChild(w); }
      else if (e.n[0] !== "Muralhas de Faro") spread.appendChild(plate(name.split(" ").pop()));
      if (e.n[0] === "Muralhas de Faro") { var lk = el("a", "go"); lk.href = "latinova.html"; lk.appendChild(el("span", "", T.jLat[lang])); spread.classList.add("withposter"); var wrap = el("div", "cta"); var pl = el("div", "latposter latvideo"); var vd = el("video"); vd.src = "assets/editorial/video/latinova-spot.mp4"; vd.poster = "assets/editorial/video/latinova-spot-poster.jpg"; vd.preload = "none"; vd.playsInline = true; vd.setAttribute("playsinline", ""); vd.setAttribute("aria-label", T.jvLabel[lang]); vd.width = 720; vd.height = 720; pl.appendChild(vd); var vc = el("div", "vctl"); [["jvPlay", "▶"], ["jvPause", "❚❚"], ["jvStop", "■"]].forEach(function (k) { var vb = el("button"); vb.type = "button"; vb.setAttribute("data-vc", k[0]); vb.appendChild(el("i", "", k[1])); vb.appendChild(el("span", "", T[k[0]][lang])); vc.appendChild(vb); }); pl.appendChild(vc); vc.onclick = function (ev) { var b2 = ev.target.closest("button"); if (!b2) return; var a = b2.getAttribute("data-vc"); if (a === "jvPlay") { vd.play(); } else if (a === "jvPause") { vd.pause(); } else { vd.pause(); vd.currentTime = 0; vd.load(); } }; wrap.appendChild(pl); wrap.appendChild(lk); spread.appendChild(wrap); }
      inner.appendChild(spread); body.appendChild(inner); li.appendChild(b); li.appendChild(body); list.appendChild(li);
      b.onclick = function () {
        setTimeout(fitOne, 0);
        openEntry = openEntry === i ? -1 : i;
        [].forEach.call(list.children, function (other) {
          var on = other === li && openEntry === i;
          other.classList.toggle("open", on); other.firstChild.setAttribute("aria-expanded", on);
        });
      };
    });
  }

  function mix(animate) {
    if (!$("#chips")) return;
    var two = picked.slice().sort(function (a, b) { return KEYS.indexOf(a) - KEYS.indexOf(b); });
    two.forEach(function (k, n) {
      var pane = $("#pane" + (n + 1));
      if (pane.dataset.k === k + lang) return;
      pane.dataset.k = k + lang; pane.textContent = "";
      pane.appendChild(PHOTO[k] ? img(PHOTO[k]) : shape(k));
    });
    $("#wa").textContent = ING[two[0]][lang]; $("#wb").textContent = ING[two[1]][lang];
    $("#pair").textContent = ING[two[0]][lang] + " × " + ING[two[1]][lang];
    $("#question").textContent = Q[two.join("+")][lang];
    $$("#chips button").forEach(function (b) { b.textContent = ING[b.dataset.i][lang]; b.setAttribute("aria-pressed", picked.indexOf(b.dataset.i) >= 0); });
    fitWords(); if (zoom) zoomable();
    if (animate) $$(".words>*,#question").forEach(function (n) { n.classList.remove("hit"); void n.offsetWidth; n.classList.add("hit"); });
  }
  function fitWords() {
    $$(".words b").forEach(function (b) {
      b.style.fontSize = "";
      var box = b.parentNode, cs = getComputedStyle(box), max = box.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
      b.style.alignSelf = b === box.lastElementChild ? "flex-end" : "flex-start";
      if (b.offsetWidth > max) b.style.fontSize = (parseFloat(getComputedStyle(b).fontSize) * max / b.offsetWidth) + "px";
    });
  }
  if ($("#chips")) KEYS.forEach(function (k) {
    var b = el("button"); b.dataset.i = k; $("#chips").appendChild(b);
    b.onclick = function () { if (picked.indexOf(k) < 0) { picked = [picked[1], k]; mix(true); } };
  });
  if ($("#surprise")) $("#surprise").onclick = function () {
    var rest = KEYS.filter(function (k) { return picked.indexOf(k) < 0; });
    var a = rest.splice(Math.floor(Math.random() * rest.length), 1)[0];
    picked = [a, rest[Math.floor(Math.random() * rest.length)]]; mix(true);
  };

  function dates() {
    var loc = ["en-GB", "pt-PT", "es-ES", "nl-NL"][lang], list = $("#dates"), now = new Date(); if (!list) return; list.textContent = "";
    $$("[data-date]").forEach(function (n) { n.textContent = new Date(n.dataset.date + "T12:00").toLocaleDateString(loc, { day: "numeric", month: "long", year: "numeric" }); });
    for (var i = 0, n = 0; n < 4 && i < 60; i++) {
      var f = new Date(2027, i, 1), d = new Date(2027, i, 8 + (13 - f.getDay()) % 7, 23);
      if (d < now) continue; n++;
      var li = el("li"), box = el("span");
      li.appendChild(el("span", "day", d.getDate())); box.appendChild(el("strong", "", d.toLocaleDateString(loc, { month: "long", year: "numeric" }))); box.appendChild(el("small", "", "POP UP Festa Retro 80's, 90's & 00's"));
      li.appendChild(box); list.appendChild(li);
    }
  }

  function audience() {
    var p = $("#aud"); if (!p) return; p.textContent = "";
    AUD.forEach(function (a, i) { if (i) { p.appendChild(el("em", "", "/")); p.appendChild(document.createTextNode(" ")); } p.appendChild(document.createTextNode(a[lang] + " ")); });
  }
  var view = document.body.dataset.view;
  function refit() { fitHeads(); fitOne(); if (view === "home") { fitCover(); fitWords(); } onScroll(); }

  function ribbon() {
    var box = $("[data-ribbon]"); if (!box) return;
    var items = [["Porto", T.rb1], [T.rbS[lang], T.rb2], [ING_ALGARVE[lang], T.rb3]]; box.textContent = "";
    for (var half = 0; half < 2; half++) {
      var part = el("span", "half");
      for (var r = 0; r < 2; r++) items.forEach(function (it) { part.appendChild(el("span", "", it[0])); part.appendChild(el("em", "", it[1][lang])); });
      box.appendChild(part);
    }
  }
  var ING_ALGARVE = ["The Algarve", "O Algarve", "El Algarve", "De Algarve"];
  /* these lines must stay on one line: shrink until they fit */
  function fitOne() {
    $$(".one,.resident .d,.entry .name,.who strong").forEach(function (n) {
      if (!n.clientWidth) return;
      n.style.fontSize = "";
      for (var k = 0; k < 4 && n.scrollWidth > n.clientWidth + 1; k++) n.style.fontSize = (parseFloat(getComputedStyle(n).fontSize) * n.clientWidth / n.scrollWidth * .98) + "px";
    });
  }

  $("#up").onclick =function () { scrollTo({ top: 0, behavior: calm ? "auto" : "smooth" }); };

  function setLang(i) {
    $("#up").setAttribute("aria-label", T.upBtn[i]); $("#up").title = T.upBtn[i];
    lang = i; document.documentElement.lang = CODES[i];
    try { localStorage.setItem("vaiga-lang", CODES[i]); } catch (e) {}
    window.VAIGA_LANG = CODES[i];
    $$("[data-t]").forEach(function (n) { n.removeAttribute("aria-label"); n.textContent = T[n.dataset.t][i]; });
    $$("[data-h]").forEach(function (n) { n.dataset.text = T[n.dataset.h][i]; letters(n); });
    if ($("#headline")) $("#headline").setAttribute("aria-label", T.h1a[i] + " " + T.h1b[i] + " " + T.h1c[i]);
    $$("[data-split]").forEach(function (n) {
      if (!n.hasAttribute("data-t")) { if (n.dataset.text) n.textContent = n.dataset.text; else n.dataset.text = n.textContent; }
      split(n);
    });
    $("#langcur").textContent = ["EN", "PT", "ES", "NL"][i];
    $$("[data-lang]").forEach(function (b) { b.setAttribute("aria-current", +b.dataset.lang === i); });
    say(); journal(); mix(false); dates(); audience(); ribbon(); zoomable(); refit(); translateForm();
  }

  /* language dropdown */
  var lb = $(".lang-btn"), ll = $("#langlist");
  function langOpen(o) { ll.hidden = !o; lb.setAttribute("aria-expanded", o); }
  lb.onclick = function () { langOpen(ll.hidden); };
  $$("[data-lang]").forEach(function (b) { b.onclick = function () { setLang(+b.dataset.lang); langOpen(false); lb.focus(); }; });
  document.addEventListener("click", function (e) { if (!e.target.closest(".lang")) langOpen(false); });
  $(".lang").addEventListener("focusout", function (e) { if (e.relatedTarget && !this.contains(e.relatedTarget)) langOpen(false); });

  /* menu */
  var menu = $("#menu"), mb = $(".menu-btn");
  function menuOpen(o) {
    menu.classList.toggle("open", o); mb.setAttribute("aria-expanded", o);
    $("#main").inert = o; $(".mast").inert = o; $("footer").inert = o; $(".fab").hidden = o; document.body.style.overflow = o ? "hidden" : "";
    if (o) { langOpen(false); setTimeout(function () { $(".close").focus(); }, 80); } else mb.focus({ preventScroll: true });
  }
  mb.onclick = function () { menuOpen(true); };
  $(".close").onclick = function () { menuOpen(false); };
  $$(".menu .sub-btn").forEach(function (b) {
    var sub = b.nextElementSibling;
    function set(o) { sub.hidden = !o; b.setAttribute("aria-expanded", o); b.textContent = o ? "\u2212" : "+"; }
    b.addEventListener("click", function () { set(sub.hidden); });
    if (/^\/partnerships/.test(location.pathname)) set(true);
  });
  $$(".menu .sub-btn").forEach(function (b) {
    var sub = b.nextElementSibling;
    function set(o) { sub.hidden = !o; b.setAttribute("aria-expanded", o); b.textContent = o ? "\u2212" : "+"; }
    b.addEventListener("click", function () { set(sub.hidden); });
    if (/^\/partnerships/.test(location.pathname)) set(true);
  });
  $$(".menu li a").forEach(function (a) {
    a.addEventListener("click", function () { menuOpen(false); });
  });
  addEventListener("keydown", function (e) { if (e.key !== "Escape") return; if (menu.classList.contains("open")) menuOpen(false); else if (!ll.hidden) { langOpen(false); lb.focus(); } });

  $$("[data-f]").forEach(function (b) {
    b.onclick = function () {
      filter = b.dataset.f; openEntry = -1;
      $$("[data-f]").forEach(function (x) { x.setAttribute("aria-pressed", x === b); }); journal(); zoomable(); fitOne();
    };
  });

  /* movement tied to scrolling: letters ripple, photographs drift, the sentence lights up */
  function onScroll() {
    var y = scrollY, p = Math.min(1, y / (innerHeight * .8));
    if ($("#say")) {
      var words = $$(".say .w"), r = $("#say").getBoundingClientRect(), k = (innerHeight * .88 - r.top) / (r.height + innerHeight * .2);
      words.forEach(function (w, i) { w.classList.toggle("on", calm || i < k * words.length); });
    }
    if (calm || !$(".cover")) return;
    $$(".l1 b,.l3 b").forEach(function (b, i) { b.style.setProperty("--wave", (Math.sin(i * .9 + p * 5) * p * .07).toFixed(3) + "em"); });
    $(".l2").style.setProperty("--l2x", (p * 12).toFixed(1) + "vw");
    $(".shot").style.setProperty("--py", Math.max(-60, -y * .09) + "px");
    var q = $(".quiet").getBoundingClientRect(); $(".quiet").style.setProperty("--qy", ((q.top + q.height / 2 - innerHeight / 2) * -.05) + "px");
  }
  if (!calm && $(".cover") && matchMedia("(hover:hover)").matches) {
    var cover = $(".cover");
    cover.addEventListener("pointermove", function (e) {
      $$(".l1 b,.l3 b").forEach(function (b) { var r = b.getBoundingClientRect(), d = Math.hypot(e.clientX - r.left - r.width / 2, e.clientY - r.top - r.height / 2), k = Math.max(0, 1 - d / 240); b.style.fontWeight = 800 - Math.round(k * 380); b.style.transform = "translateY(" + (-k * .08) + "em)"; });
    });
    cover.addEventListener("pointerleave", function () { $$(".l1 b,.l3 b").forEach(function (b) { b.style.fontWeight = ""; b.style.transform = ""; }); });
  }

  var zoom = $("#zoom"), opener = null;
  var PICS = ".shot img,.say .pic img,.wall img,.entry .shotwall,.stand img,.k-body img,.n-body img,.n-head img,.m-head img,.a-head img,.quiet img,.pane>img,.dj-teaser img,.poster img,.on-tour img,.end figure img,.p-intro img,.way-a figure img,.you figure img,.c-photo img,.p-res img,.portrait img,.crate img,.tour img";
  function zoomable() { $$(PICS).forEach(function (i) { if (i.closest("a")) return; i.classList.add("zoomable"); i.tabIndex = 0; i.setAttribute("role", "button"); i.setAttribute("aria-haspopup", "dialog"); }); }
  function enlarge(i) { opener = i; var big = zoom.querySelector("img"); big.src = i.dataset.full || i.src; big.alt = i.alt; zoom.showModal(); }
  $("#main").addEventListener("click", function (e) { if (e.target.classList.contains("zoomable")) enlarge(e.target); });
  $("#main").addEventListener("keydown", function (e) { if ((e.key === "Enter" || e.key === " ") && e.target.classList.contains("zoomable")) { e.preventDefault(); enlarge(e.target); } });
  zoom.addEventListener("click", function (e) { if (e.target.tagName !== "P") zoom.close(); });
  zoom.addEventListener("close", function () { if (opener) opener.focus({ preventScroll: true }); });
  function translateForm() {
    var form = $("#contact-form"), D = window.VAIGA_TRANSLATIONS;
    if (!form || !D) return;
    var walk = document.createTreeWalker(form, NodeFilter.SHOW_TEXT), n, list = [];
    while ((n = walk.nextNode())) if (n.parentNode.closest(".robot-box,.msg-box")) list.push(n);
    list.forEach(function (t) {
      if (t.en === undefined || t.nodeValue !== t.shown) t.en = t.nodeValue;
      var s = t.en.trim(), hit = D[s], to = null, mail = "info@vaiga.eu";
      if (!lang || !s) to = t.en;
      else if (hit) to = t.en.replace(s, hit[lang - 1]);
      else if (s.indexOf(mail) >= 0 && D[s.replace(mail, "{x}")]) to = D[s.replace(mail, "{x}")][lang - 1].replace("{x}", mail);
      else to = t.en;
      t.shown = to; if (t.nodeValue !== to) t.nodeValue = to;
    });
  }
  if ($("#contact-form")) new MutationObserver(translateForm).observe($("#contact-form"), { childList: true, subtree: true, characterData: true });

  /* language: ?lang=xx in a shared link (read once), otherwise the visitor's last choice (same key as the other pages) */
  var asked = new URLSearchParams(location.search).get("lang"), stored = "";
  try { stored = localStorage.getItem("vaiga-lang") || ""; } catch (e) {}
  var start = Math.max(0, CODES.indexOf(CODES.indexOf(asked) >= 0 ? asked : stored));
  if (asked !== null) { try { var u = new URL(location.href); u.searchParams.delete("lang"); history.replaceState(history.state, "", u.pathname + u.search + u.hash); } catch (e) {} }
  $$("[data-letters]").forEach(letters);
  setLang(start);
  var seen = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); seen.unobserve(e.target); } }); }, { threshold: .15 });
  $$("[data-split],.rev,.swoosh").forEach(function (n) { seen.observe(n); });
  addEventListener("scroll", onScroll, { passive: true });
  addEventListener("resize", refit);
  function settle() { refit(); var t = location.hash && document.getElementById(location.hash.slice(1)); if (t && t.id !== "main") t.scrollIntoView(); }
  document.fonts.ready.then(settle);
})();

/* Festa Retro flyer on the home page: the fixed flyer with the date of the next event (every 2nd Saturday, from January 2027) printed over "Date to be announced" */
(function () {
  var img = document.querySelector('.poster img[src*="festa-retro"]'); if (!img) return; return; /* new static flyer (festa-retro-v4) is shown as is */
  var now = new Date(), today = new Date(now.getFullYear(), now.getMonth(), now.getDate()), from = new Date(2027, 0, 1), d = null;
  for (var i = 0; i < 24 && !d; i++) { var f = new Date(now.getFullYear(), now.getMonth() + i, 1), c = new Date(f.getFullYear(), f.getMonth(), 8 + (13 - f.getDay()) % 7); if (c >= today && c >= from) d = c; }
  if (!d) return;
  var lg = 0; try { lg = ["en", "pt", "es", "nl"].indexOf((localStorage.getItem("vaiga-lang") || "en").slice(0, 2)); } catch (x) {} if (lg < 0) lg = 0;
  var loc = ["en-GB", "pt-PT", "es-ES", "nl-NL"][lg];
  var root = document.createElement("span"); root.className = "rfx"; root.setAttribute("role", "img"); root.setAttribute("aria-label", img.alt);
  root.style.cssText = "display:block;position:relative;container-type:inline-size;line-height:0";
  var pi = document.createElement("img"); pi.src = img.getAttribute("src"); pi.alt = ""; pi.decoding = "async"; pi.style.cssText = "display:block;width:100%;height:auto"; root.appendChild(pi);
  var t = document.createElement("span"); t.style.cssText = "position:absolute;left:58.4%;width:34.6%;top:69.6%;height:3.8%;background:#013644;color:#fff;font:700 2.5cqw/1 Manrope,sans-serif;text-transform:uppercase;letter-spacing:.02em;white-space:nowrap;overflow:hidden;box-sizing:border-box;padding-left:.7cqw;display:flex;align-items:center";
  t.textContent = d.toLocaleDateString(loc, { weekday: "short", day: "numeric", month: "short", year: "numeric" }).replace(/,/g, ""); root.appendChild(t);
  img.parentNode.replaceChild(root, img);
})();
