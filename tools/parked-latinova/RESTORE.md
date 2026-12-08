# VAIGA Latinova: tijdelijk offline (2026-12-08)

Besluit gebruiker 2026-12-08: alles over Latinova is offline tot de datum bevestigd is.
Deze map bewaart wat uit de live bestanden is gehaald. De bestanden hebben `.txt` achter de naam, zodat ze niet als pagina werken.
De afbeeldingen (`assets/img/events/latinova-*`), de opmaak (`page-events.css`, `theme.css`) en de vertalingen (`page-events.js`, `translations.js`) staan nog gewoon in de site; ze worden nu nergens meer gebruikt.

Laatste online versie: branch `latinova-laatste-online` (commit f19f1ee) (`git checkout latinova-laatste-online -- <bestand>` haalt elk bestand terug).

## Terugzetten (alles in één keer)
Eenvoudigst: `git revert` van de merge-commit van de PR "Latinova tijdelijk offline", daarna cache-versies ophogen.

## Terugzetten (handmatig)
1. `latinova.html.txt` terug naar `latinova.html`; `event.latinova-2027-04-25.html.txt` naar `event.latinova-2027-04-25.html` (stuurt door naar /latinova). Het voorbeeld-bestand (`...voorbeeld-812436ecba`) alleen als dat weer nodig is.
2. `events-entry.js.txt`: plak dit object terug als eerste item in `window.VAIGA_EVENTS` in `assets/data/events.js` (en haal `status: "provisional"` weg zodra de datum bevestigd is).
3. `home-featured-event.html.txt`: terug in `index.html` in `<div class="agenda">`, onder het blok "Next up". Pas de datum aan (nu "Date to be confirmed"). Haal de regel "Latinova tijdelijk offline" onderaan `assets/redesign/theme.css` weg.
4. `journal-entry-and-jLat.js.txt`: de journal-invoer terug als eerste item in `JOURNAL` in `assets/editorial/copy.js` en de regel `jLat` bij de andere tekstsleutels.
5. `contact-options.html.txt`: de `<option>`-regels terug in de lijst `#topic` in `contact.html` (na "VAIGA Community – question").
6. Menu-item terug op alle pagina's: `<li><a href="latinova.html"><span>VAIGA Latinova</span></a></li>` (404.html: `/latinova.html`), en `https://vaiga.eu/latinova` terug in `sitemap.xml`.
7. Cache-versies (`?v=`) ophogen op alle pagina's, `tools\check-site.ps1` draaien, live controleren.
