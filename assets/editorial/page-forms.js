/* VAIGA – plan, live, concepts and categories pages in the editorial style.
   1. renders the event concepts (assets/data/categories.js) on concepts.html;
   2. translates the page texts: the English text is looked up in assets/i18n/translations.js
      ("English": [pt, es, nl]) plus the small list EXTRA below. Texts with data-t are handled by editorial.js.
   Loaded before editorial.js. Vanilla JS, no external requests. */
(function () {
  "use strict";
  var D = window.VAIGA_TRANSLATIONS || {}, C = window.VAIGA_CONFIG || {};
  var CODES = ["en", "pt", "es", "nl"], page = document.body.getAttribute("data-page") || "";
  var main = document.getElementById("main");
  /* texts that are not in translations.js yet: PT / ES / NL written by Claude, to be checked by a native speaker */
  var EXTRA = {
    "Song Requests": ["Pedidos de músicas", "Peticiones de canciones", "Verzoeknummers"],
    "Free and without obligation": ["Gratuito e sem compromisso", "Gratis y sin compromiso", "Gratis en vrijblijvend"],
    "Plan your": ["Planeie a sua", "Planifica tu", "Plan je"],
    "party": ["festa", "fiesta", "feest"],
    "Event": ["Conceitos", "Conceptos", "Event"],
    "concepts": ["de eventos", "de eventos", "concepten"],
    "Party": ["Festa", "Fiesta", "Feest"],
    "from home": ["a partir de casa", "desde casa", "vanuit huis"],
    "This page": ["Esta página", "Esta página", "Deze pagina"],
    "has moved": ["mudou", "se ha trasladado", "is verplaatst"],
    "Experiences": ["Experiências", "Experiencias", "Ervaringen"],
    "Event concepts": ["Conceitos de eventos", "Conceptos de eventos", "Eventconcepten"],
    "I agree that VAIGA uses my details to answer my message.": ["Aceito que a VAIGA use os meus dados para responder à minha mensagem.", "Acepto que VAIGA use mis datos para responder a mi mensaje.", "Ik ga ermee akkoord dat VAIGA mijn gegevens gebruikt om mijn bericht te beantwoorden."],
    "Privacy": ["Privacidade", "Privacidad", "Privacy"],
    "Photo coming soon": ["Foto em breve", "Foto próximamente", "Foto volgt binnenkort"],
    "Every VAIGA concept has its own atmosphere, style and crowd. New concepts are added as VAIGA grows.": ["Cada conceito VAIGA tem o seu ambiente, estilo e público. Novos conceitos são acrescentados à medida que a VAIGA cresce.", "Cada concepto de VAIGA tiene su propio ambiente, estilo y público. Se añaden nuevos conceptos a medida que VAIGA crece.", "Elk VAIGA-concept heeft zijn eigen sfeer, stijl en publiek. Er komen nieuwe concepten bij naarmate VAIGA groeit."]
  };
  function norm(s) { return s.replace(/\s+/g, " ").trim(); }
  function find(s) { var k = norm(s); return D[page + "|" + k] || EXTRA[k] || D[k] || null; }
  function idx() { var i = CODES.indexOf((document.documentElement.lang || "en").slice(0, 2)); return i < 0 ? 0 : i; }
  var ATTRS = ["placeholder", "alt", "aria-label", "title"];

  function translate() {
    var lang = idx(), walk = document.createTreeWalker(main, NodeFilter.SHOW_TEXT), n, list = [];
    while ((n = walk.nextNode())) {
      var p = n.parentNode;
      if (p.closest("[data-t],.robot-box,.msg-box,script,style")) continue;
      list.push(n);
    }
    list.forEach(function (t) {
      if (t.en === undefined || t.nodeValue !== t.shown) t.en = t.nodeValue;   // remember the English text
      var s = norm(t.en), hit = s && find(s), to = t.en;
      if (lang && hit && hit[lang - 1]) to = t.en.replace(t.en.trim(), hit[lang - 1]);
      t.shown = to; if (t.nodeValue !== to) t.nodeValue = to;
    });
    [].slice.call(main.querySelectorAll("[placeholder],[alt],[aria-label],[title]")).forEach(function (el) {
      if (el.closest("[data-t]")) return;
      ATTRS.forEach(function (a) {
        if (!el.hasAttribute(a)) return;
        el.en = el.en || {};
        if (el.en[a] === undefined || el.getAttribute(a) !== el.en[a + "_shown"]) el.en[a] = el.getAttribute(a);
        var hit = find(el.en[a]), to = lang && hit && hit[lang - 1] ? hit[lang - 1] : el.en[a];
        el.en[a + "_shown"] = to; if (el.getAttribute(a) !== to) el.setAttribute(a, to);
      });
    });
    var h = document.querySelector("title");
    if (h) { if (h.en === undefined || h.textContent !== h.shown) h.en = h.textContent; var th = find(h.en.replace(/&amp;/g, "&")); h.shown = lang && th && th[lang - 1] ? th[lang - 1] : h.en; h.textContent = h.shown; }
  }

  /* ---------- the event concepts (concepts.html) ---------- */
  function el(tag, cls, text) { var n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; }
  function concepts() {
    var box = document.querySelector("[data-concepts]"); if (!box) return;
    (window.VAIGA_CATEGORIES || []).forEach(function (c) {
      var art = el("article", "pf-c"); art.id = c.id;
      var fig = el("figure");
      if (c.image && c.photoReal !== false) {
        var im = new Image(); im.src = c.image; im.alt = c.imageAlt || c.name; im.loading = "lazy"; im.decoding = "async";
        im.className = "zoomable"; im.tabIndex = 0; im.setAttribute("role", "button"); im.setAttribute("aria-haspopup", "dialog");
        fig.appendChild(im);
      } else { fig.className = "slot"; fig.appendChild(el("span", "", "Photo coming soon")); }
      var txt = el("div", "txt");
      txt.appendChild(el("h2", "d", c.name));
      if (c.byline && C[c.byline.urlKey]) {
        var by = el("p", "by"), a = el("a", "", c.byline.name); a.href = C[c.byline.urlKey]; a.target = "_blank"; a.rel = "noopener";
        by.appendChild(a); txt.appendChild(by);
      }
      if (c.styles && c.styles.length) { var ul = el("ul", "styles"); c.styles.forEach(function (s) { ul.appendChild(el("li", "", s)); }); txt.appendChild(ul); }
      txt.appendChild(el("p", "long", c.long));
      var go = el("a", "line"), href = c.link && c.link.url ? c.link.url : c.id === "music-arena" ? "music-arena.html" : "events.html?cat=" + encodeURIComponent(c.id);
      go.href = href;
      if (c.link && c.link.url) { go.target = "_blank"; go.rel = "noopener"; }
      go.appendChild(el("span", "", c.link && c.link.label ? c.link.label : c.buttonLabel || c.name + (/events$/i.test(c.name) ? "" : " events")));
      var arrow = el("i", "", "↗"); arrow.setAttribute("aria-hidden", "true"); go.appendChild(arrow);
      txt.appendChild(go);
      art.appendChild(fig); art.appendChild(txt); box.appendChild(art);
    });
  }
  concepts();
  translate();
  new MutationObserver(translate).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
})();
