/* ===================================================================
   VAIGA events. Add real events here – they appear automatically on
   Home, Upcoming Events and get their own page (event.html?e=<id>).
   Past events disappear from the lists by themselves.

   Format (copy, fill in, remove the // ):
   // {
   //   id: "summer-latin-night-2027",        // unique, lowercase, letters/numbers/hyphens (used in the link)
   //   title: "Event name",
   //   category: "latin",                     // id from categories.js
   //   date: "2027-07-10",                    // YYYY-MM-DD
   //   start: "21:00", end: "03:00",          // optional
   //   venue: "Venue name", address: "Street 1", city: "City", country: "Portugal",
   //   lat: 37.0194, lng: -7.9304,            // optional: exact coordinates for the "Navigate" button (otherwise the address is used)
   //   price: "",                             // text as published by the organiser, e.g. "€15 / €20 at the door"
   //   ticketUrl: "https://...",              // ticket shop link (leave "" if not on sale yet)
   //   image: "assets/img/events/summer-latin-night.jpg",  // poster/photo, ideally 1200x900 or larger
   //   imageSmall: "",                        // optional smaller file for the calendar list (give imageWidth too)
   //   flyer: true,                           // square flyer: always shown whole, never cropped
   //   gallery: [],                           // optional extra photos
   //   description: "Text about the event.\nNew line = new paragraph.",
   //   lineup: ["DJ ...", "Live band ..."],   // optional
   //   status: "on-sale"                      // "on-sale" | "coming-soon" | "sold-out" | "cancelled"
   // }

   No invented events: only add events that are confirmed.
   The same events are in the calendar of VDJ Mario (separate site): change a date or location in both places.
   =================================================================== */
window.VAIGA_EVENTS = [
  { id: "vaiga-latinova-2027-04-25", title: "VAIGA Latinova – Ritmos do Mundo", category: "latin", date: "2027-04-25",
    venue: "Muralhas de Faro", city: "Faro", country: "Portugal",
    image: "assets/img/events/latinova-poster-v2-1080.jpg", imageSmall: "assets/img/events/latinova-poster-v2-320.jpg", flyer: true,
    descTitle: "LATINOVA",
    description: `Where Latin culture meets music, people & opportunity.

LATINOVA is more than an event. It's a celebration of Latin culture, music, creativity and entrepreneurship, bringing people together in the heart of Faro.

We are currently scouting for exciting Latin musicians, DJs, performers, Latin food concepts, independent businesses, creative entrepreneurs and cultural initiatives who want to become part of something special.

From live music and dance to authentic flavours, art, lifestyle and inspiring encounters – LATINOVA creates a space where cultures connect, talent gets discovered and new collaborations can grow.

Are you part of the Latin scene? An artist, entrepreneur, creator or cultural enthusiast? We'd love to hear from you.

Let's bring the Latin spirit to Faro!

One culture. Many talents. Endless connections.

VAIGA! Let's go, let's celebrate.`,
    status: "provisional", join: true }
];

/* Festa Retro: every second Saturday of the month, from January 2027; the next 12 dates appear by themselves.
   Cancelled date: add it to "skip". Known location or other change for one date: add it to "dates", e.g.
   "2027-03-13": { venue: "Venue name", city: "City", start: "21:00" } */
(function () {
  var skip = [];
  var dates = {};
  var now = new Date(), today = new Date(now.getFullYear(), now.getMonth(), now.getDate()), from = new Date(2027, 0, 1);
  var two = function (n) { return ("0" + n).slice(-2); };
  for (var i = 0, n = 0; n < 12 && i < 60; i++) {
    var f = new Date(now.getFullYear(), now.getMonth() + i, 1);
    var d = new Date(f.getFullYear(), f.getMonth(), 8 + (13 - f.getDay()) % 7);
    if (d < today || d < from) continue;
    var key = d.getFullYear() + "-" + two(d.getMonth() + 1) + "-" + two(d.getDate());
    if (skip.indexOf(key) >= 0) continue;
    var ev = { id: "festa-retro-" + key, title: "Festa Retro 80's & 90's – VDJ Mario On Tour", category: "retro", date: key,
      image: "assets/img/events/festa-retro-v3-1080.jpg", imageSmall: "assets/img/events/festa-retro-v3-320.jpg", flyer: true,
      description: "The music travels. The memories come alive.\n\nVAIGA brings the spirit of the 80s & 90s to life with Vinyl DJ Mario.\n\nExpect unforgettable classics, original vinyl records, infectious rhythms and an atmosphere that brings people together. From the first familiar tune to the last dance, it's all about sharing memories, discovering great music and enjoying the moment.\n\nEvery location becomes a place to celebrate. Different settings, familiar sounds and one shared love for music.\n\nVAIGA! Let's go, let's have fun!" };
    for (var k in dates[key] || {}) ev[k] = dates[key][k];
    window.VAIGA_EVENTS.push(ev);
    n++;
  }
})();

/* Preview only (open any page with ?preview=1): clearly marked placeholder events that show the layout.
   They are NEVER shown in the normal site. */
window.VAIGA_PREVIEW_EVENTS = [
  { id: "preview-1", title: "[Event name]", category: "latin", date: "", start: "[start]", end: "[end]", venue: "[Venue]", city: "[City]", country: "[Country]", price: "[Price]", ticketUrl: "", image: "", description: "[Event description – placeholder text. Real information follows.]", status: "coming-soon", placeholder: true },
  { id: "preview-2", title: "[Event name]", category: "retro", date: "", venue: "[Venue]", city: "[City]", country: "[Country]", price: "[Price]", ticketUrl: "", image: "", description: "[Event description – placeholder text.]", status: "coming-soon", placeholder: true },
  { id: "preview-3", title: "[Event name]", category: "music-arena", date: "", venue: "[Venue]", city: "[City]", country: "[Country]", price: "[Price]", ticketUrl: "", image: "", description: "[Event description – placeholder text.]", status: "coming-soon", placeholder: true }
];
