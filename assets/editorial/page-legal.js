/* VAIGA – editorial shell for the legal pages and the community pages (legal, privacy, community-rules, community, preview).
   Replaces main.js + i18n.js on these pages. editorial.js switches the language in place (it sets documentElement.lang,
   window.VAIGA_LANG and localStorage "vaiga-lang"); this file follows that choice:
   - shows the .legal-doc block of the chosen language (English when there is none),
   - translates the English texts in <main> with assets/i18n/translations.js (also for what scripts add later, e.g. the community app),
   - fills the contact details from config.js. */
(function () {
  "use strict";
  var CODES = ["en", "pt", "es", "nl"], LOCALES = ["en-GB", "pt-PT", "es-ES", "nl-NL"];
  var C = window.VAIGA_CONFIG || {}, esc = (window.VAIGA && window.VAIGA.esc) || String;
  var main = document.getElementById("main");
  var lang = 0, DICT = {}, TPL = [], page = document.body.getAttribute("data-page") || "";
  var textRec = new WeakMap(), attrRec = new WeakMap();
  var ATTRS = ["placeholder", "aria-label", "title", "alt"];
  var SKIP = "script,style,textarea,[data-no-i18n],[data-t]";
  var $$ = function (s) { return [].slice.call(document.querySelectorAll(s)); };

  /* ---------- contact details ---------- */
  var mapUrl = C.city ? "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(C.city) : "";
  $$("[data-contact-email]").forEach(function (n) { n.innerHTML = C.email ? '<a href="mailto:' + esc(C.email) + '">' + esc(C.email) + "</a>" : '<span class="placeholder-note">[E-mail address]</span>'; });
  $$("[data-contact-phone]").forEach(function (n) { n.innerHTML = C.phone ? '<a href="tel:' + esc(C.phone.replace(/\s+/g, "")) + '">' + esc(C.phone) + "</a>" : '<span class="placeholder-note">[Phone number]</span>'; });
  $$("[data-contact-city]").forEach(function (n) { n.innerHTML = C.city ? '<a href="' + esc(mapUrl) + '" rel="noopener">' + esc(C.city) + " ↗</a>" : '<span class="placeholder-note">[Location]</span>'; });
  $$("[data-year]").forEach(function (n) { n.textContent = new Date().getFullYear(); });

  /* ---------- translating the English texts (same dictionary and rules as the former i18n.js) ---------- */
  var norm = function (t) { return t.replace(/[\s ]+/g, " ").trim(); };
  function build() {
    var all = window.VAIGA_TRANSLATIONS || {}, idx = lang - 1;
    DICT = {}; TPL = [];
    if (lang < 1) return;
    Object.keys(all).forEach(function (k) {
      var v = all[k][idx];
      if (v == null) return;
      if (k.indexOf("{x}") >= 0) {
        var p = k.split("|"), body = p.length > 1 ? p[1] : k;
        TPL.push({ re: new RegExp("^" + body.replace(/[.*+?^$()|[\]\\]/g, "\\$&").replace("\\{x\\}", "{x}").replace("{x}", "(.+)") + "$"), out: v });
      } else DICT[k] = v;
    });
  }
  function look(t) {
    if (!t || lang < 1) return null;
    var row = DICT[page + "|" + t] || DICT[t];
    if (row) return row;
    for (var i = 0; i < TPL.length; i++) {
      var r = TPL[i].re.exec(t);
      if (r) return TPL[i].out.replace("{x}", r[1].split(", ").map(function (p) { return DICT[p] || p; }).join(", "));
    }
    return null;
  }
  function trText(n) {
    var p = n.parentNode; if (!p || !p.closest || p.closest(SKIP)) return;
    var rec = textRec.get(n), en = rec && n.nodeValue === rec.shown ? rec.en : n.nodeValue;
    var t = norm(en), v = t && /[A-Za-z]/.test(t) ? look(t) : null, shown = en;
    if (v != null && v !== t) shown = /^\s*/.exec(en)[0] + v + /\s*$/.exec(en)[0];
    textRec.set(n, { en: en, shown: shown });
    if (n.nodeValue !== shown) n.nodeValue = shown;
  }
  function trEl(el) {
    if (el.nodeType !== 1 || el.closest(SKIP.replace(",[data-t]", ""))) return;
    var rec = attrRec.get(el) || {};
    ATTRS.forEach(function (a) {
      var cur = el.getAttribute(a); if (cur == null) return;
      var r = rec[a], en = r && cur === r.shown ? r.en : cur, v = en ? look(norm(en)) : null, shown = v != null ? v : en;
      rec[a] = { en: en, shown: shown };
      if (cur !== shown) el.setAttribute(a, shown);
    });
    attrRec.set(el, rec);
  }
  function trTree(node) {
    if (node.nodeType === 3) { trText(node); return; }
    if (node.nodeType !== 1 || /^(SCRIPT|STYLE)$/.test(node.nodeName)) return;
    if (node.closest("[data-no-i18n]")) return;
    trEl(node); node.querySelectorAll("*").forEach(trEl);
    var w = document.createTreeWalker(node, NodeFilter.SHOW_TEXT), n, list = [];
    while ((n = w.nextNode())) list.push(n);
    list.forEach(trText);
  }
  var headRec = null;
  function trHead() {
    var metas = ["description", "og:title", "og:description"].map(function (k) { return document.querySelector('meta[name="' + k + '"],meta[property="' + k + '"]'); });
    if (!headRec) headRec = { title: document.title, metas: metas.map(function (m) { return m && m.content; }) };
    var t = look(norm(headRec.title)); document.title = t || headRec.title;
    metas.forEach(function (m, i) { if (m) { var v = look(norm(headRec.metas[i])); m.content = v || headRec.metas[i]; } });
  }

  /* ---------- legal text per language ---------- */
  function legalDocs() {
    var docs = $$(".legal-doc[data-doc-lang]"); if (!docs.length) return;
    var code = CODES[lang];
    if (!docs.some(function (d) { return d.getAttribute("data-doc-lang") === code; })) code = "en";
    docs.forEach(function (d) { d.hidden = d.getAttribute("data-doc-lang") !== code; });
    // every table cell gets its column name, so that on a phone the rows can stand under each other (nothing cut off)
    Array.prototype.forEach.call(document.querySelectorAll(".legal-doc table"), function (tb) {
      var heads = Array.prototype.map.call(tb.querySelectorAll("thead th"), function (th) { return th.textContent.trim(); });
      Array.prototype.forEach.call(tb.querySelectorAll("tbody tr"), function (tr) {
        Array.prototype.forEach.call(tr.children, function (td, i) { if (heads[i]) td.setAttribute("data-label", heads[i]); });
      });
    });
    var h = location.hash && location.hash.slice(1);
    if (h) { var t = [].filter.call(document.querySelectorAll('[id="' + h.replace(/"/g, "") + '"]'), function (n) { return !n.closest("[hidden]"); })[0]; if (t) t.scrollIntoView(); }
  }

  function apply() {
    var code = document.documentElement.lang, i = CODES.indexOf(code);
    i = i < 0 ? 0 : i;
    if (i === lang) return;
    lang = i; build();
    window.VAIGA_LANG = CODES[lang]; window.VAIGA_LOCALE = LOCALES[lang];
    trHead(); trTree(main); legalDocs();
  }
  /* first run: editorial.js has already chosen the language */
  var first = CODES.indexOf(window.VAIGA_LANG || document.documentElement.lang); lang = first < 0 ? 0 : first;
  build(); window.VAIGA_LOCALE = LOCALES[lang];
  trHead(); trTree(main); legalDocs();
  new MutationObserver(apply).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });

  /* texts and attributes that scripts add later (community app) */
  new MutationObserver(function (muts) {
    muts.forEach(function (mu) {
      if (mu.type === "characterData") trText(mu.target);
      else if (mu.type === "attributes") trEl(mu.target);
      else mu.addedNodes.forEach(trTree);
    });
  }).observe(main, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTRS });
})();
