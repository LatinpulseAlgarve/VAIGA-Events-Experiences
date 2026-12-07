/* VAIGA – "Send me new event flyers": sign-up for ONE short e-mail (flyer, date, place) when a new event is added.
   No newsletter. Double opt-in. Sends to the Cloudflare Worker `vaiga-alerts` (tools/cloudflare-worker/vaiga-alerts.js);
   "I am not a robot" = Cloudflare Turnstile (same widget as the contact form), checked on the server. */
(function () {
  var forms = document.querySelectorAll("form.alerts,form.fly"); if (!forms.length) return;
  for (var n = 0; n < forms.length; n++) setup(forms[n]);
  function setup(f) {
  var C = window.VAIGA_CONFIG || window.VAIGA || {}, url = C.alertsUrl || "https://vaiga-alerts.latinpulse.workers.dev", key = C.turnstileSiteKey || "0x4AAAAAAGHanVHArxDxXnK8";
  var CODES = ["en", "pt", "es", "nl"];
  var TX = {
    robot: ["I am not a robot", "Não sou um robô", "No soy un robot", "Ik ben geen robot"],
    busy: ["Checking…", "A verificar…", "Comprobando…", "Controleren…"],
    ok: ["Checked ✓", "Verificado ✓", "Comprobado ✓", "Gecontroleerd ✓"],
    need: ["Please enter your e-mail and tick the box.", "Indique o seu e-mail e marque a caixa.", "Indica tu correo y marca la casilla.", "Vul je e-mailadres in en vink het vakje aan."],
    wait: ["One moment: the check is still running.", "Um momento: a verificação ainda decorre.", "Un momento: la comprobación sigue en curso.", "Een moment: de controle loopt nog."],
    bad: ["That e-mail address does not look right.", "Esse e-mail não parece correto.", "Ese correo no parece correcto.", "Dit e-mailadres lijkt niet te kloppen."],
    fail: ["Sorry, that did not work. Try again in a moment.", "Não funcionou. Tente novamente daqui a pouco.", "No ha funcionado. Inténtalo de nuevo en un momento.", "Dat lukte niet. Probeer het zo nog eens."],
    done: ["Almost done: we sent you an e-mail. Tick “Yes, keep me posted” in it to confirm.", "Quase pronto: enviámos-lhe um e-mail. Confirme nele com “Sim, quero ser informado”.", "Casi listo: te hemos enviado un correo. Confírmalo con “Sí, quiero estar al tanto”.", "Bijna klaar: we hebben je een e-mail gestuurd. Bevestig daarin met “Ja, houd me op de hoogte”."]
  };
  function L() {
    var s = ""; try { s = localStorage.getItem("vaiga-lang") || ""; } catch (e) {}
    var i = CODES.indexOf(s || (document.documentElement.lang || "en").slice(0, 2)); return i < 0 ? 0 : i;
  }
  function t(k) { return TX[k][L()]; }
  var em = f.querySelector('input[type="email"]'), cb = f.querySelector('input[name="not_robot"]'), st = f.querySelector(".alerts-st"), ts = f.querySelector(".alerts-ts"), btn = f.querySelector("button");
  var tok = "", id = null;
  function say(k, bad) { st.textContent = k ? t(k) : ""; st.className = "alerts-st" + (bad ? " bad" : ""); }
  function load(cbk) {
    if (window.turnstile) { cbk(); return; }
    window.vaigaAlertsTs = cbk;
    if (document.getElementById("vaiga-ts-js")) { var w = setInterval(function () { if (window.turnstile) { clearInterval(w); cbk(); } }, 200); return; }
    var s = document.createElement("script"); s.id = "vaiga-ts-js"; s.async = true; s.defer = true;
    s.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit&onload=vaigaAlertsTs";
    s.onerror = function () { say("fail", true); }; document.head.appendChild(s);
  }
  function start() {
    tok = ""; say("busy");
    load(function () {
      try {
        if (id !== null) { window.turnstile.reset(id); return; }
        id = window.turnstile.render(ts, { sitekey: key, theme: "light", appearance: "interaction-only", language: CODES[L()],
          callback: function (x) { if (!cb.checked) { tok = ""; return; } tok = x; say("ok"); },
          "expired-callback": function () { stop(); }, "error-callback": function () { tok = ""; say("fail", true); } });
      } catch (e) { say("fail", true); }
    });
  }
  function stop() { tok = ""; say(""); cb.checked = false; try { if (id !== null && window.turnstile) window.turnstile.reset(id); } catch (e) {} }
  cb.addEventListener("change", function () { if (cb.checked) start(); else stop(); });
  f.addEventListener("submit", function (e) {
    e.preventDefault();
    var mail = (em.value || "").trim();
    if (!mail || !cb.checked) { say("need", true); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(mail)) { say("bad", true); return; }
    if (!tok) { say("wait", true); return; }
    btn.disabled = true;
    fetch(url + "/subscribe", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email: mail, lang: CODES[L()], token: tok }) })
      .then(function (r) { return r.json().catch(function () { return {}; }); })
      .then(function (d) {
        if (d && d.ok) { f.reset(); tok = ""; say("done"); return; }
        say(d && d.error === "email" ? "bad" : "fail", true); stop();
      })
      .catch(function () { say("fail", true); })
      .then(function () { btn.disabled = false; });
  });
  var lab = f.querySelector(".alerts-robot"); if (lab) { lab.textContent = t("robot"); }
  document.addEventListener("click", function (e) { if (e.target.closest && e.target.closest("[data-lang],.lang")) setTimeout(function () { if (lab) lab.textContent = t("robot"); }, 50); });
}
})();
