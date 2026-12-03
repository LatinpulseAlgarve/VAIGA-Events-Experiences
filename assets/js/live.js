/* VAIGA – live page: join a party from home with the event code, and the link to a live broadcast. */
(function () {
  "use strict";
  var APP = "https://arena.vaiga.eu/e/";
  var form = document.getElementById("live-form");
  var input = document.getElementById("live-code");
  var error = document.getElementById("live-error");
  function clean(v) { return String(v || "").toUpperCase().replace(/[^A-Z0-9]/g, ""); }

  // a shared link may carry the code: vaiga.eu/live?code=ABC234
  var given = /[?&]code=([^&#]+)/.exec(location.search);
  if (given) input.value = clean(given[1]).slice(0, 6);

  input.addEventListener("input", function () { error.hidden = true; });
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var code = clean(input.value);
    if (code.length !== 6) { error.hidden = false; input.focus(); return; }
    var screen = e.submitter && e.submitter.value === "screen";
    location.assign(APP + code + (screen ? "/scherm" : ""));
  });

  // the broadcast button appears only when a real https link is filled in (config.js liveStreamUrl)
  var url = (window.VAIGA_CONFIG || {}).liveStreamUrl;
  if (/^https:\/\//.test(url || "")) {
    var box = document.getElementById("live-stream");
    var p = document.createElement("p"), a = document.createElement("a");
    a.className = "btn arrow"; a.href = url; a.target = "_blank"; a.rel = "noopener";
    a.textContent = "Watch the live broadcast";
    p.appendChild(a); box.textContent = ""; box.appendChild(p);
  }
})();
