# Melding bij nieuw evenement (automatisch) – instellen

Doel: wie dat wil, krijgt één korte e-mail (flyer, datum, plaats) zodra er een nieuw evenement in de agenda komt. Geen nieuwsbrief.
Status: de code staat klaar, maar is NIET gekoppeld aan de website. Tot die tijd opent "Send me new event flyers" het gewone contactformulier.

## Wat jij doet (ik doe dit niet voor je: accounts, betaling en DNS zijn van jou)
1. **Maildienst:** maak een account bij Resend (of een vergelijkbare dienst). Voeg daar een afzenderadres toe, bijvoorbeeld `events@vaiga.eu`, en zet de DNS-records die de dienst vraagt bij OVH. Raak de bestaande MX/SPF van `info@vaiga.eu` niet aan: gebruik de aparte records van de maildienst voor alleen dit adres.
2. **Cloudflare:** maak een KV-opslag "ALERTS" en een nieuwe Worker "vaiga-alerts". Plak de code uit `tools/cloudflare-worker/vaiga-alerts.js`. Koppel de KV als `ALERTS`. Zet de instellingen uit het begin van dat bestand (alleen in Cloudflare, nooit in de repo): TURNSTILE_SECRET, RESEND_API_KEY, NOTIFY_SECRET, FROM_ADDRESS, SELF_URL.
3. **GitHub:** zet als geheimen ALERTS_URL (adres van de Worker) en NOTIFY_SECRET (zelfde tekst als in Cloudflare).
4. **Privacytekst:** laat de jurist een regel toevoegen: e-mailadres + taal, alleen voor meldingen over nieuwe evenementen, bewaard tot afmelden, afmeldlink in elke mail, verwerker = maildienst en Cloudflare.

## Wat ik daarna doe
- Een aanmeldvak op de website (alleen e-mail + "ik ben geen robot") dat naar de Worker stuurt, in vier talen, met de nieuwe Worker-adres in de CSP.
- Een GitHub-taak die na elke wijziging aan `assets/data/events.js` `node tools/notify-new-events.mjs <oude> <nieuwe>` draait: alleen echt nieuwe evenementen worden doorgegeven.
- Testen met een eigen adres, daarna pas live.

## Zo werkt het
Aanmelden → bevestigingsmail (dubbele bevestiging) → op de lijst. Nieuw evenement live → de Worker mailt iedereen op de lijst één keer. Elke mail heeft een afmeldlink. Per persoon worden alleen e-mailadres, taal en datum van bevestiging bewaard.
