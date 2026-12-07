# LATINOVA-pagina (los ontwerp)

Alleen `event.latinova-2027-04-25.html` laadt deze twee bestanden. Geen enkele andere pagina bevat deze code.

- `latinova.css` – stijl, alle klassen beginnen met `.ltv`. Laadt na `assets/redesign/theme.css`. Hier vrij experimenteren.
- `latinova.js` – bouwt de pagina op (`window.VAIGA_LATINOVA.render`). Nieuwe teksten voor PT/ES/NL: `VAIGA_LATINOVA.X`.
- Gedeeld en ongewijzigd: header, menu, taalkeuze (`editorial.js`, `copy.js`), vertalingen (`X` in `page-events.js`), data (`assets/data/events.js`).

Terugvaloptie: de oorspronkelijke weergave (`.lx`-klassen) staat nog volledig in `assets/editorial/page-events.js` en `page-events.css`.
Ontbreekt `latinova.js`, dan tekent `page-events.js` die oude weergave. `event.html?e=latinova-2027-04-25` gebruikt die ook.

Bij elke wijziging: `?v=` van de twee bestanden ophogen in `event.latinova-2027-04-25.html`.
