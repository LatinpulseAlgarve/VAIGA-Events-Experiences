/* VAIGA – home page: "Next up" = flyer of the first upcoming event from assets/data/events.js (the featured event is fixed in index.html). */
(function () {
  "use strict";
  var host = document.getElementById("nextup");
  if (!host) return;
  var MEDIA = [];   /* every jingle on this page: only one plays at a time */
  function pauseOthers(m) { MEDIA.forEach(function (x) { if (x !== m) x.pause(); }); }
  var LB = { en: ["Play", "Pause", "Stop"], pt: ["Reproduzir", "Pausa", "Parar"], es: ["Reproducir", "Pausa", "Detener"], nl: ["Afspelen", "Pauze", "Stop"] }, SY = ["\u25B6", "\u275A\u275A", "\u25A0"];
  /* small Play / Pause / Stop buttons; act(k) is called with "play", "pause" or "stop" */
  function buttonBar(label, act) {
    var bar = document.createElement("div"), btns = [];
    bar.setAttribute("role", "group"); bar.setAttribute("aria-label", label); bar.style.cssText = "display:flex;gap:5px;margin-top:8px;justify-content:center";
    ["play", "pause", "stop"].forEach(function (k) {
      var b = document.createElement("button"); b.type = "button";
      b.style.cssText = "display:inline-flex;align-items:center;gap:4px;min-height:22px;padding:4px 9px;border:1px solid #173F50;border-radius:4px;background:#F3EBDD;color:#173F50;font:700 .7rem/1 Manrope,system-ui,sans-serif;cursor:pointer";
      b.addEventListener("click", function () { act(k); });
      btns.push(b); bar.appendChild(b);
    });
    var lab = function () { var c = (document.documentElement.lang || "en").slice(0, 2); btns.forEach(function (b, ix) { b.textContent = SY[ix] + " " + (LB[c] || LB.en)[ix]; }); };
    lab(); new MutationObserver(lab).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
    return bar;
  }
  /* Latinova: poster (link to the event page) + the Latinova jingle with Play / Pause / Stop */
  var lj = document.getElementById("latjingle");
  if (lj) {
    var au = new Audio(); au.preload = "none"; au.src = lj.getAttribute("data-src"); MEDIA.push(au);
    lj.appendChild(buttonBar("VAIGA Latinova", function (k) {
      if (k === "play") { pauseOthers(au); var pa = au.play(); if (pa && pa.catch) pa.catch(function () {}); } else if (k === "pause") au.pause(); else { au.pause(); au.currentTime = 0; }
    }));
  }
  function parse(s) { var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s || ""); return m ? new Date(+m[1], +m[2] - 1, +m[3]) : null; }
  var today = new Date(); today.setHours(0, 0, 0, 0);
  var next = (window.VAIGA_EVENTS || []).filter(function (e) { var d = parse(e.date); return d && d >= today && e.status !== "cancelled" && e.image && e.id.indexOf("vaiga-latinova") !== 0; })
    .sort(function (a, b) { return a.date.localeCompare(b.date) || (a.start || "").localeCompare(b.start || ""); })[0];
  if (!next) { host.parentNode.hidden = true; return; }
  var a = document.createElement("a"); a.href = next.url || ("event.html?e=" + encodeURIComponent(next.id));
  var i = document.createElement("img"); i.src = next.image; i.alt = "Poster: " + next.title; i.loading = "lazy";
  /* recurring Festa Retro dates use the clean Pop Up poster: print the date and venue of this event into it (same look as the events pages) */
  var dEl = null, lEl = null;
  if (next.category === "retro" && next.flyer && !next.ownPoster) {
    var wrap = document.createElement("span");
    wrap.style.cssText = "display:block;position:relative;container-type:inline-size;line-height:0";
    i.style.cssText = "display:block;width:100%;height:auto";
    var mk = function (css) { var n = document.createElement("span"); n.style.cssText = "position:absolute;color:#fff;font-weight:600;font-family:Manrope,'Open Sans',Arial,sans-serif;white-space:nowrap;overflow:hidden;display:flex;align-items:center;" + css; return n; };
    dEl = mk("left:59.4%;width:37%;top:67.4%;height:5.2%;font-size:5.5cqw;line-height:1");
    lEl = mk("left:57.6%;width:39%;top:73.9%;height:4.6%;line-height:1");
    wrap.appendChild(i); wrap.appendChild(dEl); wrap.appendChild(lEl); a.style.display = "block"; a.appendChild(wrap);
  } else a.appendChild(i);
  /* event with a jingle video: poster picture, never starts by itself, small Play / Pause / Stop buttons */
  function videoBox(n) {
    var w = document.createElement("div"), v = document.createElement("video"), so = document.createElement("source");
    v.setAttribute("playsinline", ""); v.preload = "none"; v.poster = n.videoPoster || ""; v.setAttribute("aria-label", n.title);
    v.style.cssText = "display:block;width:auto;max-width:100%;height:auto;max-height:calc(100vh - 190px);max-height:calc(100svh - 190px);aspect-ratio:9/16;background:#000;object-fit:contain;border-radius:3px;margin:0 auto";
    so.src = n.video; so.type = "video/mp4"; v.appendChild(so);
    var lk = document.createElement("a"); lk.href = a.href; lk.style.display = "block"; lk.setAttribute("aria-label", "Poster: " + n.title); lk.appendChild(v); w.appendChild(lk);   /* click on the picture = go to the event page */
    MEDIA.push(v);
    var bar = buttonBar(n.title, function (k) {
      if (k === "play") { pauseOthers(v); var pr = v.play(); if (pr && pr.catch) pr.catch(function () {}); } else if (k === "pause") v.pause(); else { v.pause(); v.load(); }
    });
    w.appendChild(bar); return w;
  }
  if (next.video) { host.style.cssText = "aspect-ratio:auto;overflow:visible;height:auto"; host.appendChild(videoBox(next)); } else host.appendChild(a);
  if (dEl) {
    var dtp = parse(next.date), CODEP = ["en-GB", "pt-PT", "es-ES", "nl-NL"];
    var TBA = ["Location to be announced", "Local a anunciar", "Lugar por anunciar", "Locatie wordt nog bekendgemaakt"];
    var drawPoster = function () {
      var code = (document.documentElement.lang || "en").slice(0, 2), k = Math.max(0, ["en", "pt", "es", "nl"].indexOf(code));
      dEl.textContent = dtp.toLocaleDateString(CODEP[k], { day: "2-digit", month: "short", year: "numeric" }).replace(/[,.]/g, "").toUpperCase();
      var place = next.venue ? next.venue + (next.city ? " \u00b7 " + next.city : "") : TBA[k];
      lEl.textContent = place; lEl.style.fontSize = Math.min(3.4, 66 / place.length).toFixed(2) + "cqw";
    };
    drawPoster();
    new MutationObserver(drawPoster).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  }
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
