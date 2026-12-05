/* VAIGA – event alerts (Cloudflare Worker "vaiga-alerts"). NOT part of the website: pasted into a Cloudflare Worker.
   What it does: a visitor leaves an e-mail address, confirms it by e-mail (double opt-in), and then gets ONE short mail
   (flyer, date, place) whenever a new event is added to the agenda. No newsletter. Every mail has an unsubscribe link.

   Settings in the Worker (Settings → Variables and Secrets), never in this file or in the repo:
   - ALERTS            (KV namespace binding, required)  the list of addresses
   - TURNSTILE_SECRET  (Secret, required)  same Turnstile widget as the contact form
   - RESEND_API_KEY    (Secret, required)  key of the mail service (Resend); the service sends the mails
   - NOTIFY_SECRET     (Secret, required)  long random text; only the publish script knows it
   - FROM_ADDRESS      (Text, required)    e.g. "VAIGA Events <events@vaiga.eu>" (a sender address set up with the mail service)
   - SELF_URL          (Text, required)    the public address of this Worker, e.g. https://vaiga-alerts.<account>.workers.dev
   Stored per person: e-mail address, language, date of confirmation. Nothing else. */

const SITE = "https://vaiga.eu";
const ORIGINS = ["https://vaiga.eu", "https://www.vaiga.eu"];
const LANGS = ["en", "pt", "es", "nl"];
const T = {
  confirmSubject: ["Confirm: new VAIGA events by e-mail", "Confirme: novos eventos VAIGA por e-mail", "Confirma: nuevos eventos VAIGA por correo", "Bevestig: nieuwe VAIGA-evenementen per e-mail"],
  confirmBody: ["Please confirm that you want one short e-mail (flyer, date, place) whenever VAIGA announces a new event. No newsletter.", "Confirme que quer receber um e-mail curto (cartaz, data, local) sempre que a VAIGA anunciar um novo evento. Sem newsletter.", "Confirma que quieres un correo corto (cartel, fecha, lugar) cada vez que VAIGA anuncie un nuevo evento. Sin boletín.", "Bevestig dat je één korte e-mail (flyer, datum, plaats) wilt als VAIGA een nieuw evenement aankondigt. Geen nieuwsbrief."],
  confirmBtn: ["Yes, keep me posted", "Sim, quero ser informado", "Sí, quiero estar al tanto", "Ja, houd me op de hoogte"],
  newSubject: ["New VAIGA event", "Novo evento VAIGA", "Nuevo evento VAIGA", "Nieuw VAIGA-evenement"],
  unsub: ["Unsubscribe", "Anular subscrição", "Darse de baja", "Afmelden"],
  done: ["Thank you. You are on the list.", "Obrigado. Está na lista.", "Gracias. Estás en la lista.", "Bedankt. Je staat op de lijst."],
  gone: ["You are unsubscribed.", "Subscrição anulada.", "Te has dado de baja.", "Je bent afgemeld."],
  bad: ["This link is not valid (any more).", "Esta ligação não é válida (já).", "Este enlace ya no es válido.", "Deze link is niet (meer) geldig."]
};
const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const rand = () => { const a = new Uint8Array(24); crypto.getRandomValues(a); return Array.from(a, b => b.toString(16).padStart(2, "0")).join(""); };
const lang = l => (LANGS.indexOf(l) >= 0 ? LANGS.indexOf(l) : 0);
const json = (data, status, origin) => new Response(JSON.stringify(data), { status, headers: Object.assign({ "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" }, origin ? { "Access-Control-Allow-Origin": origin, "Access-Control-Allow-Methods": "POST, OPTIONS", "Access-Control-Allow-Headers": "Content-Type", "Vary": "Origin" } : {}) });
const page = (text) => new Response('<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>VAIGA</title><body style="font:18px/1.5 system-ui;background:#F3EBDD;color:#1E2A27;display:grid;place-items:center;min-height:100vh;margin:0;text-align:center"><p>' + esc(text) + '<br><br><a href="' + SITE + '" style="color:#244C46">vaiga.eu</a></p>', { headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" } });

async function send(env, to, subject, html) {
  const r = await fetch("https://api.resend.com/emails", { method: "POST", headers: { "Authorization": "Bearer " + env.RESEND_API_KEY, "Content-Type": "application/json" }, body: JSON.stringify({ from: env.FROM_ADDRESS, to: [to], subject, html }) });
  return r.ok;
}
const mailShell = (inner) => '<div style="font:16px/1.55 Arial,sans-serif;color:#1E2A27;max-width:560px;margin:auto;padding:24px;background:#F3EBDD">' + inner + '</div>';
const button = (href, label) => '<p><a href="' + esc(href) + '" style="display:inline-block;background:#244C46;color:#F3EBDD;padding:13px 24px;border-radius:999px;text-decoration:none;font-weight:bold">' + esc(label) + '</a></p>';

export default {
  async fetch(request, env) {
    const url = new URL(request.url), origin = request.headers.get("Origin") || "";
    if (request.method === "OPTIONS") return json({}, 204, ORIGINS.includes(origin) ? origin : "");

    // 1. visitor asks to be on the list
    if (url.pathname === "/subscribe" && request.method === "POST") {
      if (!ORIGINS.includes(origin)) return json({ ok: false }, 403);
      let d; try { d = await request.json(); } catch (e) { return json({ ok: false }, 400, origin); }
      const email = String(d.email || "").trim().toLowerCase(), L = lang(d.lang);
      if (!/^[^\s@]{1,64}@[^\s@]{1,190}\.[^\s@]{2,}$/.test(email) || email.length > 254) return json({ ok: false, error: "email" }, 400, origin);
      const v = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", { method: "POST", body: new URLSearchParams({ secret: env.TURNSTILE_SECRET, response: String(d.token || "") }) }).then(r => r.json()).catch(() => ({}));
      if (!v.success) return json({ ok: false, error: "robot" }, 400, origin);
      const token = rand();
      await env.ALERTS.put("pending:" + token, JSON.stringify({ email, L }), { expirationTtl: 86400 });
      const link = env.SELF_URL + "/confirm?t=" + token;
      await send(env, email, T.confirmSubject[L], mailShell("<p>" + esc(T.confirmBody[L]) + "</p>" + button(link, T.confirmBtn[L])));
      return json({ ok: true }, 200, origin);
    }
    // 2. visitor clicks the link in the confirmation mail
    if (url.pathname === "/confirm") {
      const t = (url.searchParams.get("t") || "").replace(/[^a-f0-9]/g, ""), p = t && await env.ALERTS.get("pending:" + t);
      if (!p) return page(T.bad[0]);
      const { email, L } = JSON.parse(p), unsub = rand();
      await env.ALERTS.put("sub:" + email, JSON.stringify({ L, unsub, since: new Date().toISOString().slice(0, 10) }));
      await env.ALERTS.put("unsub:" + unsub, email);
      await env.ALERTS.delete("pending:" + t);
      return page(T.done[L]);
    }
    // 3. unsubscribe link in every mail
    if (url.pathname === "/unsubscribe") {
      const u = (url.searchParams.get("t") || "").replace(/[^a-f0-9]/g, ""), email = u && await env.ALERTS.get("unsub:" + u);
      if (!email) return page(T.bad[0]);
      const s = JSON.parse((await env.ALERTS.get("sub:" + email)) || "{}");
      await env.ALERTS.delete("sub:" + email); await env.ALERTS.delete("unsub:" + u);
      return page(T.gone[lang(s.L)]);
    }
    // 4. the publish script announces a new event (only with the secret)
    if (url.pathname === "/notify" && request.method === "POST") {
      if ((request.headers.get("Authorization") || "") !== "Bearer " + env.NOTIFY_SECRET) return json({ ok: false }, 401);
      let ev; try { ev = (await request.json()).event; } catch (e) { return json({ ok: false }, 400); }
      if (!ev || !ev.title) return json({ ok: false }, 400);
      let sent = 0, cursor;
      do {
        const list = await env.ALERTS.list({ prefix: "sub:", cursor }); cursor = list.list_complete ? undefined : list.cursor;
        for (const k of list.keys) {
          const email = k.name.slice(4), s = JSON.parse((await env.ALERTS.get(k.name)) || "{}"), L = lang(s.L);
          const title = (ev.title && (ev.title[L] || ev.title.en || ev.title)) || "VAIGA", link = ev.url || SITE + "/events.html";
          const flyer = /^https:\/\/vaiga\.eu\//.test(ev.flyer || "") ? '<p><img src="' + esc(ev.flyer) + '" alt="" style="max-width:100%;border-radius:12px"></p>' : "";
          const html = mailShell("<h2 style=\"font-family:Georgia,serif;color:#244C46;margin:0 0 8px\">" + esc(title) + "</h2><p><b>" + esc([ev.date, ev.place].filter(Boolean).join(" · ")) + "</b></p>" + flyer + button(link, "vaiga.eu") + '<p style="font-size:13px;color:#4F5B57"><a href="' + esc(env.SELF_URL + "/unsubscribe?t=" + s.unsub) + '">' + esc(T.unsub[L]) + "</a></p>");
          if (await send(env, email, T.newSubject[L] + ": " + title, html)) sent++;
        }
      } while (cursor);
      return json({ ok: true, sent }, 200);
    }
    return json({ ok: false }, 404);
  }
};
