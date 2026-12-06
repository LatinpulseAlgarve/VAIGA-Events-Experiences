/* VAIGA – events.html, event.html, 404.html, categories.html in the editorial style.
   Own translation layer (English text -> [pt, es, nl]) from assets/i18n/translations.js plus the extra texts below.
   Reads the language from window.VAIGA_LANG / localStorage "vaiga-lang"; re-renders when a language button is used.
   Data fields and links are unchanged: events.js, categories.js, event.html?e=<id>, ?cat=, ?group=, ?month=, ?preview=1. */
(function () {
  "use strict";
  var C = window.VAIGA_CONFIG || {}, D = window.VAIGA_TRANSLATIONS || {};
  var CODES = ["en", "pt", "es", "nl"], LOCALES = ["en-GB", "pt-PT", "es-ES", "nl-NL"];
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  var view = (document.body.getAttribute("data-view") || "");
  var preview = /[?&]preview=1(&|$)/.test(location.search);
  var params = new URLSearchParams(location.search);
  var today = new Date(); today.setHours(0, 0, 0, 0);
  var lang = 0;

  /* texts that translations.js does not have yet: "English": [pt, es, nl] */
  var X = {
    "Subject to change": ["Sujeito a alterações", "Sujeto a cambios", "Onder voorbehoud"],
    "(date provisional)": ["(data provisória)", "(fecha provisional)", "(datum onder voorbehoud)"],
    "Practical information will follow.": ["A informação prática será divulgada em breve.", "La información práctica llegará pronto.", "Praktische informatie volgt."],
    "Filter by category": ["Filtrar por categoria", "Filtrar por categoría", "Filter op categorie"],
    "Filter by month": ["Filtrar por mês", "Filtrar por mes", "Filter op maand"],
    "Event concepts:": ["Conceitos de evento:", "Conceptos de evento:", "Eventconcepten:"],
    "Choose event concepts": ["Escolher conceitos de evento", "Elegir conceptos de evento", "Kies eventconcepten"],
    "Navigate": ["Navegar", "Navegar", "Navigeren"],
    "+ Add to calendar": ["+ Adicionar ao calendário", "+ Añadir al calendario", "+ Aan agenda toevoegen"],
    "Share…": ["Partilhar…", "Compartir…", "Delen…"],
    "Event": ["Evento", "Evento", "Evenement"],
    "VAIGA event": ["Evento VAIGA", "Evento VAIGA", "VAIGA-evenement"],
    "Error 404": ["Erro 404", "Error 404", "Fout 404"],
    "Wrong party.": ["Festa errada.", "Fiesta equivocada.", "Verkeerd feest."],
    "This page does not exist (anymore). But the celebration goes on.": ["Esta página já não existe. Mas a festa continua.", "Esta página ya no existe. Pero la celebración continúa.", "Deze pagina bestaat (niet meer). Maar het feest gaat door."],
    "Home": ["Início", "Inicio", "Home"],
    "This page has moved": ["Esta página mudou", "Esta página se ha movido", "Deze pagina is verhuisd"],
    "Our event concepts are now part of the Experiences page.": ["Os nossos conceitos de evento estão agora na página Experiências.", "Nuestros conceptos de evento están ahora en la página Experiencias.", "Onze eventconcepten staan nu op de pagina Experiences."],
    "Go to Experiences": ["Ir para Experiências", "Ir a Experiencias", "Naar Experiences"],
    "Dates, locations and tickets for every upcoming VAIGA event. Filter by category or by month.": ["Datas, locais e bilhetes de todos os próximos eventos VAIGA. Filtre por categoria ou por mês.", "Fechas, lugares y entradas de todos los próximos eventos VAIGA. Filtra por categoría o por mes.", "Data, locaties en tickets van elk aankomend VAIGA-evenement. Filter op categorie of op maand."],
    "Event not found": ["Evento não encontrado", "Evento no encontrado", "Evenement niet gevonden"],
    "This event does not exist (anymore) or the link is incomplete.": ["Este evento já não existe ou a ligação está incompleta.", "Este evento ya no existe o el enlace está incompleto.", "Dit evenement bestaat niet (meer) of de link is onvolledig."],
    "Have a look at all upcoming VAIGA events.": ["Veja todos os próximos eventos VAIGA.", "Echa un vistazo a todos los próximos eventos VAIGA.", "Bekijk alle aankomende VAIGA-evenementen."],
    "Back to all events": ["Voltar a todos os eventos", "Volver a todos los eventos", "Terug naar alle evenementen"],
    "Event photo": ["Foto do evento", "Foto del evento", "Evenementfoto"],
    "PREVIEW MODE – placeholder events are shown to demonstrate the layout. They are not real. Remove ?preview=1 from the address to see the real site.": ["MODO DE PRÉ-VISUALIZAÇÃO – os eventos mostrados são marcadores de posição. Não são reais. Remova ?preview=1 do endereço para ver o site real.", "MODO DE VISTA PREVIA – se muestran eventos de ejemplo para enseñar el diseño. No son reales. Quita ?preview=1 de la dirección para ver el sitio real.", "VOORBEELDMODUS – er staan plaatshouder-evenementen om de opmaak te tonen. Ze zijn niet echt. Haal ?preview=1 uit het adres om de echte site te zien."]
  };
  function t(s) {
    if (!lang) return s;
    var h = X[s] || D[s];
    return h && h[lang - 1] ? h[lang - 1] : s;
  }
  /* "New X dates coming soon" and similar sentences with a variable part */
  function tNew(name) {
    if (!name) return t("New dates are coming soon");
    var base = D["New {x} dates coming soon"];
    return base && lang ? base[lang - 1].replace("{x}", name) : "New " + name + " dates coming soon";
  }

  function parseDate(s) { var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s || ""); return m ? new Date(+m[1], +m[2] - 1, +m[3]) : null; }
  function fmt(d, o) { return d.toLocaleDateString(LOCALES[lang], o); }
  function longDate(d) { return d ? fmt(d, { weekday: "long", day: "numeric", month: "long", year: "numeric" }) : "[Date]"; }
  function all() { return (window.VAIGA_EVENTS || []).concat(preview ? (window.VAIGA_PREVIEW_EVENTS || []) : []); }
  function upcoming() {
    return all().filter(function (e) { var d = parseDate(e.date); return e.placeholder || (d && d >= today); })
      .sort(function (a, b) { return (a.date || "9999").localeCompare(b.date || "9999") || (a.start || "").localeCompare(b.start || ""); });
  }
  function cat(id) { return (window.VAIGA_CATEGORIES || []).filter(function (c) { return c.id === id; })[0] || null; }
  function catName(c) { return c ? t(c.name) : ""; }
  var STATUS = { "on-sale": "Tickets on sale", "coming-soon": "Tickets soon", "sold-out": "Sold out", "cancelled": "Cancelled", "provisional": "Provisional date" };
  function link(e) { return "event.html?e=" + encodeURIComponent(e.id) + (preview ? "&preview=1" : ""); }
  function where(e) { return [e.venue, e.city].filter(Boolean).join(" · ") || t("Location to be announced"); }
  function timeOf(e) { return e.start ? e.start + (e.end ? " – " + e.end : "") : ""; }

  function media(e, big) {
    if (e.image) return '<img src="' + esc(big ? e.image : (e.imageSmall || e.image)) + '" alt="' + esc(e.title) + '" loading="' + (big ? "eager" : "lazy") + '" decoding="async" width="' + (e.flyer ? 640 : 800) + '" height="' + (e.flyer ? 640 : 600) + '">';
    return '<div class="ev-ph"><span class="label">' + esc(e.placeholder ? "[" + t("Event photo") + "]" : t("Photo coming soon")) + "</span></div>";
  }

  /* ---------- static texts: every element carrying data-ev="English text" ---------- */
  function staticTexts() { $$("[data-ev]").forEach(function (n) { n.textContent = t(n.getAttribute("data-ev")); }); }

  /* ---------- preview banner and preview links ---------- */
  if (preview) {
    var b = document.createElement("p"); b.className = "proto"; b.setAttribute("role", "note"); b.id = "ev-preview";
    document.body.insertBefore(b, document.body.firstChild);
    $$("a[href]").forEach(function (a) { var h = a.getAttribute("href"); if (/^[a-z-]+\.html/.test(h) && h.indexOf("preview=1") < 0) a.setAttribute("href", h.replace(/(\.html)(\?[^#]*)?/, function (m, p, q) { return p + (q ? q + "&" : "?") + "preview=1"; })); });
  }

  /* ---------- events.html ---------- */
  var GROUPS = [["music", "Music & Live"], ["food", "Food & Culture"], ["unique", "Unique Experiences"]];
  var sel = (params.get("cat") || "").split(",").filter(function (id) { return id && cat(id); });
  var group = GROUPS.some(function (g) { return g[0] === params.get("group"); }) ? params.get("group") : "";
  var month = /^\d{4}-\d{2}$/.test(params.get("month") || "") ? params.get("month") : "";
  var box = $("[data-events]"), holder = null;

  function syncUrl() {
    var u = new URL(location.href);
    [["cat", sel.join(",")], ["group", group], ["month", month]].forEach(function (p) { if (p[1]) u.searchParams.set(p[0], p[1]); else u.searchParams.delete(p[0]); });
    history.replaceState(null, "", u);
  }
  function buildFilters() {
    var cats = window.VAIGA_CATEGORIES || [], seen = {}, months = [];
    upcoming().forEach(function (e) { var k = (e.date || "").slice(0, 7); if (/^\d{4}-\d{2}$/.test(k) && !seen[k]) { seen[k] = 1; months.push(k); } });
    if (month && !seen[month]) months.push(month);
    var names = sel.map(function (id) { return catName(cat(id)); });
    var label = t("Event concepts:") + " " + (!names.length ? t("All") : names.length <= 2 ? names.join(", ") : names.length + " ✓");
    var open = $("details", holder) && $("details", holder).open;
    holder.innerHTML =
      '<div class="ev-chips" role="group" aria-label="' + esc(t("Filter by category")) + '">' +
      [["", "All"]].concat(GROUPS).map(function (g) { return '<button type="button" class="ev-chip" data-group="' + g[0] + '" aria-pressed="' + (g[0] === group) + '">' + esc(t(g[1])) + "</button>"; }).join("") + "</div>" +
      '<details class="ev-dd"' + (open ? " open" : "") + "><summary>" + esc(label) + '</summary><div class="ev-dd-panel" role="group" aria-label="' + esc(t("Choose event concepts")) + '">' +
      cats.map(function (c) { return '<label><input type="checkbox" value="' + esc(c.id) + '"' + (sel.indexOf(c.id) >= 0 ? " checked" : "") + "><span>" + esc(catName(c)) + "</span></label>"; }).join("") +
      '<div class="ev-dd-actions"><button type="button" class="ev-chip" data-clear>' + esc(t("Clear")) + "</button></div></div></details>" +
      '<select class="ev-month" data-month aria-label="' + esc(t("Filter by month")) + '"><option value="">' + esc(t("Any month")) + "</option>" +
      months.sort().map(function (k) { return '<option value="' + k + '"' + (k === month ? " selected" : "") + ">" + esc(fmt(new Date(+k.slice(0, 4), +k.slice(5, 7) - 1, 1), { month: "long", year: "numeric" })) + "</option>"; }).join("") + "</select>";
  }
  function routeLink(e) {
    var place = [e.venue, e.address, e.city, e.country].filter(Boolean).join(", ");
    var dest = (e.lat && e.lng) ? e.lat + "," + e.lng : (!e.placeholder && (e.address || e.venue) ? place : "");
    return dest ? '<a class="ev-chip ev-route" rel="noopener" href="https://www.google.com/maps/dir/?api=1&travelmode=driving&destination=' + encodeURIComponent(dest) + '">' + esc(t("Navigate")) + " ↗</a>" : "";
  }
  function row(e) {
    var d = parseDate(e.date), c = cat(e.category);
    var badge = d ? "<b>" + d.getDate() + "</b><small>" + esc(fmt(d, { month: "short" }).replace(".", "")) + "</small><span>" + d.getFullYear() + "</span>" : "<b>–</b><small>[Date]</small>";
    return '<li><a class="ev-card event" href="' + esc(link(e)) + '"><div class="ev-date">' + badge + '</div><div class="ev-info">' +
      (c ? '<span class="label ev-tag">' + esc(catName(c)) + "</span>" : "") + '<h2 class="ev-name">' + esc(e.title) + "</h2>" +
      "<p>" + esc(where(e)) + "</p>" + (e.start ? "<p>" + esc(timeOf(e)) + "</p>" : "") +
      (e.status ? '<p class="ev-status">' + esc(t(STATUS[e.status] || "")) + "</p>" : "") +
      '<span class="ev-more">' + esc(t("More information")) + ' <i aria-hidden="true">↗</i></span></div><div class="ev-thumb' + (e.flyer ? " flyer" : "") + '">' + media(e, false) + "</div></a>" + routeLink(e) + "</li>";
  }
  function drawList() {
    var list = upcoming().filter(function (e) {
      var c = cat(e.category);
      return (!sel.length || sel.indexOf(e.category) >= 0) && (!group || (c && c.group === group)) && (!month || (e.date || "").slice(0, 7) === month);
    });
    if (list.length) { box.innerHTML = '<ol class="ev-list">' + list.map(row).join("") + "</ol>"; return; }
    var gname = group ? t(GROUPS.filter(function (g) { return g[0] === group; })[0][1]) : "";
    var nm = sel.length === 1 ? catName(cat(sel[0])) : gname;
    box.innerHTML = '<div class="empty ev-empty"><p class="label">' + esc(t("Stay tuned")) + '</p><h2 class="ev-name">' + esc(tNew(nm)) + "</h2><p>" + esc(t("We are preparing the next VAIGA events.")) + "</p></div>";
  }
  if (box && holder) {
    holder.addEventListener("click", function (e) {
      var g = e.target.closest("[data-group]");
      if (g) { group = g.getAttribute("data-group"); syncUrl(); buildFilters(); drawList(); return; }
      if (e.target.closest("[data-clear]")) { sel = []; syncUrl(); buildFilters(); drawList(); }
    });
    holder.addEventListener("change", function (e) {
      if (e.target.matches("[data-month]")) { month = e.target.value; syncUrl(); buildFilters(); drawList(); }
      else if (e.target.matches('input[type="checkbox"]')) { sel = $$('input[type="checkbox"]', holder).filter(function (x) { return x.checked; }).map(function (x) { return x.value; }); syncUrl(); buildFilters(); drawList(); }
    });
    document.addEventListener("keydown", function (e) { var dd = $("details", holder); if (e.key === "Escape" && dd && dd.open) { dd.open = false; $("summary", dd).focus(); } });
  }

  /* ---------- event.html ---------- */
  var detail = $("[data-event-detail]"), ev = null, url = "";
  if (detail) {
    ev = all().filter(function (e) { return e.id === params.get("e"); })[0] || null;
    if (!ev) { var rm = document.createElement("meta"); rm.name = "robots"; rm.content = "noindex"; document.head.appendChild(rm); }
    else { url = (C.siteUrl || location.origin) + "/event.html?e=" + encodeURIComponent(ev.id); head(); }
  }
  function setMeta(name, value, og) {
    var m = $(og ? 'meta[property="' + name + '"]' : 'meta[name="' + name + '"]');
    if (!m) { m = document.createElement("meta"); m.setAttribute(og ? "property" : "name", name); document.head.appendChild(m); }
    m.setAttribute("content", value || "");
  }
  function head() {
    var d = parseDate(ev.date);
    document.title = ev.title + " – VAIGA Events & Experiences";
    setMeta("description", (ev.description || "").slice(0, 155) || ev.title + " – an event by VAIGA.");
    setMeta("og:title", ev.title, true); setMeta("og:description", (ev.description || "").slice(0, 200), true); setMeta("og:url", url, true);
    if (ev.image) setMeta("og:image", (C.siteUrl || location.origin) + "/" + ev.image.replace(/^\//, ""), true);
    var can = $('link[rel="canonical"]'); if (can) can.href = url;
    if (!ev.placeholder && d && (ev.venue || ev.city)) {   // structured data only for real events
      var ld = {
        "@context": "https://schema.org", "@type": "Event", name: ev.title, url: url,
        startDate: ev.date + (ev.start && /^\d\d:\d\d$/.test(ev.start) ? "T" + ev.start : ""),
        eventStatus: ev.status === "cancelled" ? "https://schema.org/EventCancelled" : "https://schema.org/EventScheduled",
        eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
        location: { "@type": "Place", name: ev.venue || ev.city || "", address: { "@type": "PostalAddress", streetAddress: ev.address || "", addressLocality: ev.city || "", addressCountry: ev.country || "" } },
        description: ev.description || "", organizer: { "@type": "Organization", name: "VAIGA – Events & Experiences", url: C.siteUrl || "" }
      };
      if (ev.image) ld.image = [(C.siteUrl || location.origin) + "/" + ev.image.replace(/^\//, "")];
      if (ev.ticketUrl) ld.offers = { "@type": "Offer", url: ev.ticketUrl, availability: ev.status === "sold-out" ? "https://schema.org/SoldOut" : "https://schema.org/InStock" };
      var s = document.createElement("script"); s.type = "application/ld+json"; s.textContent = JSON.stringify(ld); document.head.appendChild(s);
    }
  }
  function drawDetail() {
    var titleEl = $("[data-event-title]"), metaEl = $("[data-event-meta]"), back = $("[data-event-back]");
    if (back) back.textContent = "← " + t("Events");
    if (!ev) {
      titleEl.textContent = t("Event not found"); metaEl.textContent = t("This event does not exist (anymore) or the link is incomplete.");
      detail.innerHTML = '<div class="empty ev-empty"><p>' + esc(t("Have a look at all upcoming VAIGA events.")) + '</p><a class="go" href="events.html">' + esc(t("Upcoming events")) + ' <i aria-hidden="true">↗</i></a></div>';
      return;
    }
    var d = parseDate(ev.date), c = cat(ev.category), past = d && d < today;
    var time = timeOf(ev), place = [ev.venue, ev.address, ev.city, ev.country].filter(Boolean).join(", ");
    var dest = (ev.lat && ev.lng) ? ev.lat + "," + ev.lng : (!ev.placeholder && (ev.address || ev.venue) ? place : "");
    titleEl.textContent = ev.title;
    metaEl.textContent = [catName(c), d ? longDate(d) : "[Date]", ev.city].filter(Boolean).join(" · ") + (ev.status === "provisional" ? " " + t("(date provisional)") : "");
    var ticket;
    if (past) ticket = '<p class="ev-flag">' + esc(t("This event has taken place.")) + "</p>";
    else if (ev.status === "cancelled") ticket = '<p class="ev-flag">' + esc(t("This event has been cancelled.")) + "</p>";
    else if (ev.status === "sold-out") ticket = '<span class="go dark" aria-disabled="true">' + esc(t("Sold out")) + "</span>";
    else if (ev.ticketUrl) ticket = '<a class="go" href="' + esc(ev.ticketUrl) + '" target="_blank" rel="noopener">' + esc(t("Get tickets")) + ' <i aria-hidden="true">↗</i></a>';
    else ticket = ev.status === "coming-soon" ? '<span class="go dark" aria-disabled="true">' + esc(t("Tickets coming soon")) + "</span>" : "";
    var note = function (s) { return '<p class="ev-note">' + esc(t(s)) + "</p>"; };
    var h = function (s) { return '<h2 class="ev-h">' + esc(t(s)) + "</h2>"; };
    var fact = function (k, v) { return '<li><span class="label">' + esc(t(k)) + "</span><span>" + v + "</span></li>"; };
    var maps = function (q) { return "https://www.google.com/maps/" + q; };
    detail.innerHTML =
      '<div class="ev-main"><figure class="ev-flyer' + (ev.flyer ? " flyer" : "") + '">' + (ev.image ? media(ev, true).replace("<img ", '<img tabindex="0" role="button" aria-haspopup="dialog" data-zoom ') : media(ev, true)) + "</figure>" +
      (ev.description ? h("About this event") + '<p class="ev-desc">' + esc(ev.description) + "</p>" : "") +
      (ev.program && ev.program.length ? h("Programme") + '<ol class="program">' + ev.program.map(function (x) { return "<li>" + (x.time ? "<b>" + esc(x.time) + "</b> " : "") + "<span>" + esc(x.title || "") + "</span></li>"; }).join("") + "</ol>" : "") +
      (ev.lineup && ev.lineup.length ? h("Artists & participants") + '<ul class="ev-lineup">' + ev.lineup.map(function (l) { return "<li>" + esc(l) + "</li>"; }).join("") + "</ul>" : "") +
      (ev.practical && ev.practical.length ? h("Practical information") + '<ul class="practical">' + [].concat(ev.practical).map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>" : "") +
      (ev.program || ev.lineup || ev.practical ? "" : note("The rest of the information will follow.")) +
      (ev.join && !past && ev.status !== "cancelled" ? '<section class="ev-join"><h2 class="ev-h">' + esc(t("Help build this event")) + "</h2><p>" + esc(t("This event is still in its starting phase, and you are very welcome to be part of it. Have a look at what is planned so far and see whether it appeals to you.")) + "</p><p>" + esc(t("Musicians, singers, DJs and dancers, sponsors, a stand or a food and drink stall, a helping hand or a good idea: everyone who would like to help organise this event is welcome.")) + "</p><p>" + esc(t("For now there is no application and no obligation. We simply get to know each other. Later, when the plans become firm, we will ask for a clear yes or no, from you and from us.")) + '</p><div class="ev-actions"><a class="go" href="contact.html?topic=partnership' + (preview ? "&preview=1" : "") + '">' + esc(t("Tell us how you would like to join")) + ' <i aria-hidden="true">↗</i></a>' +
        '<a class="ev-chip" href="contact.html?topic=artist' + (preview ? "&preview=1" : "") + '">' + esc(t("Musician or artist")) + '</a><a class="ev-chip" href="contact.html?topic=sponsor' + (preview ? "&preview=1" : "") + '">' + esc(t("Sponsor or partner")) + '</a><a class="ev-chip" href="contact.html?topic=partnership' + (preview ? "&preview=1" : "") + '">' + esc(t("Stand or helping hand")) + "</a></div></section>" : "") +
      (ev.gallery && ev.gallery.length ? '<div class="ev-gallery">' + ev.gallery.map(function (g) { return '<img src="' + esc(g) + '" alt="' + esc(ev.title) + '" loading="lazy" tabindex="0" role="button" aria-haspopup="dialog" data-zoom>'; }).join("") + "</div>" : "") + "</div>" +
      '<aside class="ev-side"><ul class="facts">' +
      fact("Date", esc(longDate(d)) + (ev.status === "provisional" ? '<br><em class="ev-prov">' + esc(t("Subject to change")) + "</em>" : "")) + (time ? fact("Time", esc(time)) : "") +
      fact("Location", place ? esc(place) : ev.placeholder ? "[Venue]" : esc(t("Location to be announced"))) +
      (ev.price ? fact("Price", esc(ev.price)) : "") + (ev.status && ev.status !== "provisional" ? fact("Status", esc(t(STATUS[ev.status] || ev.status))) : "") + "</ul>" +
      '<div class="ev-actions">' + (dest ? '<a class="ev-chip" rel="noopener" href="' + maps("dir/?api=1&travelmode=driving&destination=" + encodeURIComponent(dest)) + '">' + esc(t("Navigate")) + "</a>" : "") +
      (place ? '<a class="ev-chip" rel="noopener" href="' + maps("search/?api=1&query=" + encodeURIComponent(place)) + '">' + esc(t("Open in maps")) + "</a>" : "") +
      (d && !past ? '<button type="button" class="ev-chip" data-ics>' + esc(t("+ Add to calendar")) + "</button>" : "") + "</div>" +
      '<h3 class="ev-side-h">' + esc(t("Tickets & reservations")) + "</h3>" + (ticket ? '<div class="ev-actions">' + ticket + "</div>" : note("Ticket and reservation information will follow.")) +
      '<h3 class="ev-side-h">' + esc(t("Contact")) + "</h3><p>" + esc(t("Questions about this event?")) + '</p><p><a href="contact.html?topic=tickets' + (preview ? "&preview=1" : "") + '">' + esc(t("Send us a message")) + "</a>" + (C.email ? ' · <a href="mailto:' + esc(C.email) + '">' + esc(C.email) + "</a>" : "") + "</p>" +
      '<h3 class="ev-side-h">' + esc(t("Share this event")) + '</h3><div class="ev-actions" data-share></div></aside>';
    var text = ev.title + (d ? " – " + longDate(d) : "") + (ev.city ? ", " + ev.city : ""), enc = encodeURIComponent;
    $("[data-share]", detail).innerHTML = (navigator.share ? '<button type="button" class="ev-chip" data-native>' + esc(t("Share…")) + "</button>" : "") +
      '<a class="ev-chip" rel="noopener" href="https://wa.me/?text=' + enc(text + " " + url) + '">WhatsApp</a>' +
      '<a class="ev-chip" target="_blank" rel="noopener" href="https://www.facebook.com/sharer/sharer.php?u=' + enc(url) + '">Facebook</a>' +
      '<a class="ev-chip" target="_blank" rel="noopener" href="https://twitter.com/intent/tweet?text=' + enc(text) + "&url=" + enc(url) + '">X</a>' +
      '<a class="ev-chip" href="mailto:?subject=' + enc(ev.title) + "&body=" + enc(text + "\n" + url) + '">E-mail</a>' +
      '<button type="button" class="ev-chip" data-copy>' + esc(t("Copy link")) + "</button>";
  }
  if (detail) {
    detail.addEventListener("click", function (e) {
      var nb = e.target.closest("[data-native]"), cb = e.target.closest("[data-copy]"), ib = e.target.closest("[data-ics]"), z = e.target.closest("[data-zoom]");
      var text = ev.title + (ev.date ? " – " + longDate(parseDate(ev.date)) : "") + (ev.city ? ", " + ev.city : "");
      if (nb) navigator.share({ title: ev.title, text: text, url: url }).catch(function () {});
      if (cb) (navigator.clipboard ? navigator.clipboard.writeText(url) : Promise.reject()).then(function () { cb.textContent = t("Link copied ✓"); }, function () { cb.textContent = url; });
      if (ib) ics();
      if (z) zoom(z);
    });
    detail.addEventListener("keydown", function (e) { var z = e.target.closest("[data-zoom]"); if (z && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); zoom(z); } });
  }
  function zoom(img) { var dlg = $("#zoom"); if (!dlg) return; var big = $("img", dlg); big.src = img.src; big.alt = img.alt; dlg.showModal(); }
  function ics() {
    var d = parseDate(ev.date), p = function (n) { return ("0" + n).slice(-2); };
    var place = [ev.venue, ev.address, ev.city, ev.country].filter(Boolean).join(", ");
    var ds = ev.date.replace(/-/g, ""), st = (ev.start && /^\d\d:\d\d$/.test(ev.start)) ? ev.start.replace(":", "") + "00" : null;
    var lines = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//VAIGA//Events//EN", "BEGIN:VEVENT", "UID:" + ev.id + "@vaiga.eu", "DTSTAMP:" + new Date().toISOString().replace(/[-:]/g, "").slice(0, 15) + "Z"];
    if (st) {
      lines.push("DTSTART:" + ds + "T" + st);
      if (ev.end && /^\d\d:\d\d$/.test(ev.end)) {
        var e2 = new Date(d); if (ev.end <= ev.start) e2.setDate(e2.getDate() + 1);
        lines.push("DTEND:" + e2.getFullYear() + p(e2.getMonth() + 1) + p(e2.getDate()) + "T" + ev.end.replace(":", "") + "00");
      }
    } else { var n = new Date(d); n.setDate(n.getDate() + 1); lines.push("DTSTART;VALUE=DATE:" + ds, "DTEND;VALUE=DATE:" + n.getFullYear() + p(n.getMonth() + 1) + p(n.getDate())); }
    var clean = function (s) { return String(s || "").replace(/[\;,]/g, "\\$&").replace(/\n/g, "\\n"); };
    lines.push("SUMMARY:" + clean(ev.title), "LOCATION:" + clean(place), "DESCRIPTION:" + clean((ev.description || "") + "\n" + url), "URL:" + url, "END:VEVENT", "END:VCALENDAR");
    var a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([lines.join("\r\n")], { type: "text/calendar" }));
    a.download = ev.id + ".ics"; document.body.appendChild(a); a.click(); a.remove();
  }

  /* ---------- (re)draw everything for the current language ---------- */
  function render() {
    var stored = ""; try { stored = localStorage.getItem("vaiga-lang") || ""; } catch (e) {}
    var i = CODES.indexOf(window.VAIGA_LANG || stored); lang = i < 0 ? 0 : i;
    staticTexts();
    var pb = $("#ev-preview"); if (pb) pb.textContent = t("PREVIEW MODE – placeholder events are shown to demonstrate the layout. They are not real. Remove ?preview=1 from the address to see the real site.");
    if (box) { drawList(); }
    if (detail) drawDetail();
  }
  render();
  $$("[data-lang]").forEach(function (b) { b.addEventListener("click", render); });
})();
