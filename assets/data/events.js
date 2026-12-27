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
  { id: "latinova-2027-05-15", url: "latinova.html", title: "VAIGA Latinova – Dia da Latinidade", category: "latin", date: "2027-05-15", start: "14:00", end: "22:00",
    venue: "Muralhas de Faro", city: "Faro", country: "Portugal", hideRoute: true,
    banner: "assets/img/events/latinova-header-v3-1920.jpg?v=20261222c", bannerSmall: "assets/img/events/latinova-header-v3-960.jpg?v=20261222c", bannerTiny: "assets/img/events/latinova-header-v3-600.jpg?v=20261222c", bannerPhone: "assets/img/events/latinova-poster-v5-1080.jpg?v=20261222c", whatImg: "assets/img/events/latinova-what-1162.webp?v=20261222c",
    strip: "assets/img/events/latinova-strip-v2-1918.jpg?v=20261208e", stripSmall: "assets/img/events/latinova-strip-v2-960.jpg?v=20261208e", stripText: true, stripOnly: true, ctaImg: "assets/img/events/latinova-cta-1080.jpg", stripBelow: "assets/img/events/latinova-join-v5-2048.jpg?v=20261208e", stripBelow2: "assets/img/events/latinova-join2f-2048.jpg?v=20261208e",
    stripPaths: {"title": "M480 111 L520 105 L560 100 L600 95 L640 91 L680 88 L720 85 L760 82 L800 80 L840 78 L880 77 L920 76 L960 76 L1000 76 L1040 77 L1080 78 L1120 80 L1160 82 L1200 85 L1240 88 L1280 91 L1320 95 L1360 100 L1400 105 L1440 111", "q": "M330 872 L393 871 L456 870 L519 869 L582 869 L645 868 L708 868 L771 867 L834 867 L897 867 L960 867 L1023 867 L1086 867 L1149 867 L1212 868 L1275 868 L1338 869 L1401 869 L1464 870 L1527 871 L1590 872", "cta": "M330 942 L393 941 L456 940 L519 939 L582 939 L645 938 L708 938 L771 937 L834 937 L897 937 L960 937 L1023 937 L1086 937 L1149 937 L1212 938 L1275 938 L1338 939 L1401 939 L1464 940 L1527 941 L1590 942"},
    image: "assets/img/events/latinova-poster-v5-1080.jpg?v=20261222c", imageSmall: "assets/img/events/latinova-poster-v5-320.jpg?v=20261222c", flyer: true, hidePoster: true,
    listImage: "assets/img/events/latinova-poster-partner-941.jpg?v=20261222c", listImageSmall: "assets/img/events/latinova-poster-partner-320.jpg?v=20261222c",
    facebookEvent: "https://www.facebook.com/events/1478760893636211",
    descTitle: "What is LATINOVA?",
    description: `Many cultures. One Latin heart.

15 May is the International Day of Latinity, a celebration of Latin languages and cultures. LATINOVA brings that celebration to the Muralhas de Faro.

Expect live music, dance, Latin food, art and a market. Dance, taste, listen or simply watch: there is something for everyone.

LATINOVA is meant to become a lasting, recurring event, and its first edition will celebrate Portugal, Venezuela and Brazil. Bring your friends and your family. Everyone is welcome.

Practical information, such as the entrance price, will follow. Everything is still in preparation, and changes will follow.

Feel the rhythm? Have something to share? Want to be part of LATINOVA?
We’d love to hear from you. Scroll down to find out how you can take part.`,
    join: true }
];

/* Festa Retro: every second Saturday of the month, from January 2027, but a date is only shown on the site once its
   location is known (decision 2026-12-21). New date with a location: add it to "dates" WITH a venue, e.g.
   "2027-03-13": { venue: "Venue name", city: "City", start: "21:00" }, and add a page file festa-retro-2027-03-13.html
   (copy of festa-retro-2027-02-13.html) plus a sitemap.xml line. Cancelled date: add it to "skip". */
(function () {
  var skip = ["2027-02-13"]; /* 13 Feb: removed from the site on request 2026-12-21 (venue data below is kept) */
  var dates = {
    /* own finished poster (date and "location to be announced" already printed on it): shown as is, no date overlay */
    "2027-01-09": { title: "POP UP Festa Retro \u2013 70's, 80's, 90's & 00's", image: "assets/img/events/festa-retro-2027-01-09-v2-1080.jpg?v=20261227", imageSmall: "assets/img/events/festa-retro-2027-01-09-v2-320.jpg?v=20261227", ownPoster: true, imageH: 1920, url: "festa-retro-2027-01-09.html", venue: "Oribá Café Cultural", address: "Cineteatro Jaime Pinto, Av. da Liberdade 22 A, 8150-101", city: "São Brás de Alportel", country: "Portugal", start: "19:00", end: "00:00",
      video: "assets/editorial/video/festa-retro-2027-01-09-v2-jingle.mp4?v=20261227", videoPoster: "assets/editorial/video/festa-retro-2027-01-09-v2-poster.jpg?v=20261227", hidePractical: true,
      description: "The music travels. The memories come alive.\n\nVAIGA brings the spirit of the 70s, 80s, 90s & 00s to life with Vinyl DJ Mario.\n\nExpect unforgettable classics, original vinyl records, infectious rhythms and an atmosphere that brings people together. From the first familiar tune to the last dance, it's all about sharing memories, discovering great music and enjoying the moment.\n\nEvery location becomes a place to celebrate. Different settings, familiar sounds and one shared love for music.\n\nVAIGA! Let's go, let's celebrate!" },
    /* 13 Feb 2027: location confirmed (Toucan's Bar, Monte Gordo), start 20:00; the standard Pop Up poster gets date and venue printed in */
    "2027-02-13": { venue: "Toucan's Bar", address: "Av. Infante Dom Henrique 4 64 RC, 8900-413", city: "Monte Gordo", country: "Portugal", start: "20:00" }
  };
  var now = new Date(), today = new Date(now.getFullYear(), now.getMonth(), now.getDate()), from = new Date(2027, 0, 1);
  var two = function (n) { return ("0" + n).slice(-2); };
  for (var i = 0, n = 0; n < 12 && i < 60; i++) {
    var f = new Date(now.getFullYear(), now.getMonth() + i, 1);
    var d = new Date(f.getFullYear(), f.getMonth(), 8 + (13 - f.getDay()) % 7);
    if (d < today || d < from) continue;
    var key = d.getFullYear() + "-" + two(d.getMonth() + 1) + "-" + two(d.getDate());
    if (skip.indexOf(key) >= 0) continue;
    if (!(dates[key] && dates[key].venue)) continue; /* location not known yet: no poster, no page, not in the agenda */
    var ev = { id: "festa-retro-" + key, title: "POP UP Festa Retro \u2013 80's, 90's & 00's", category: "retro", date: key,
      image: "assets/img/events/festa-retro-v5-1080.jpg?v=20261215", imageSmall: "assets/img/events/festa-retro-v5-320.jpg?v=20261215", imageH: 1440, flyer: true,
      description: "The music travels. The memories come alive.\n\nVAIGA brings the spirit of the 80s, 90s & 00s to life with Vinyl DJ Mario.\n\nExpect unforgettable classics, original vinyl records, infectious rhythms and an atmosphere that brings people together. From the first familiar tune to the last dance, it's all about sharing memories, discovering great music and enjoying the moment.\n\nEvery location becomes a place to celebrate. Different settings, familiar sounds and one shared love for music.\n\nVAIGA! Let's go, let's celebrate!" };
    ev.url = "festa-retro-" + key + ".html"; /* own short address vaiga.eu/festa-retro-YYYY-MM-DD (needs a page file of that name) */
    for (var k in dates[key] || {}) ev[k] = dates[key][k];
    window.VAIGA_EVENTS.push(ev);
    n++;
  }
  /* 30 Jan 2027 is the fifth Saturday, so it is added by hand: Factory Fusion Hub, Lagos (own jingle video, text as on the poster) */
  window.VAIGA_EVENTS.push({ id: "festa-retro-2027-01-30", url: "festa-retro-2027-01-30.html", title: "POP UP Festa Retro \u2013 70's, 80's, 90's & 00's", category: "retro", date: "2027-01-30",
    image: "assets/img/events/festa-retro-2027-01-30-v2-1080.jpg?v=20261227", imageSmall: "assets/img/events/festa-retro-2027-01-30-v2-320.jpg?v=20261227", ownPoster: true, imageH: 1920,
    video: "assets/editorial/video/festa-retro-2027-01-30-v2-jingle.mp4?v=20261227", videoPoster: "assets/editorial/video/festa-retro-2027-01-30-v2-poster.jpg?v=20261227", hidePractical: true,
    venue: "Factory Fusion Hub", address: "Rua Combatentes da Grande Guerra, 7", city: "Lagos", country: "Portugal", start: "19:00", end: "23:00",
    program: [{ time: "19:00 \u2013 21:00", title: "Ambient music" }, { time: "21:00 \u2013 23:00", title: "Festa Retro \u2013 music from the 70s, 80s, 90s & 00s" }],
    description: "The music travels. The memories come alive.\n\nVAIGA brings the spirit of the 70s, 80s, 90s & 00s to life with Vinyl DJ Mario.\n\nExpect unforgettable classics, original vinyl records, infectious rhythms and an atmosphere that brings people together. From the first familiar tune to the last dance, it's all about sharing memories, discovering great music and enjoying the moment.\n\nEvery location becomes a place to celebrate. Different settings, familiar sounds and one shared love for music.\n\nVAIGA! Let's go, let's celebrate!" });
})();

/* Preview only (open any page with ?preview=1): clearly marked placeholder events that show the layout.
   They are NEVER shown in the normal site. */
window.VAIGA_PREVIEW_EVENTS = [
  { id: "preview-1", title: "[Event name]", category: "latin", date: "", start: "[start]", end: "[end]", venue: "[Venue]", city: "[City]", country: "[Country]", price: "[Price]", ticketUrl: "", image: "", description: "[Event description – placeholder text. Real information follows.]", status: "coming-soon", placeholder: true },
  { id: "preview-2", title: "[Event name]", category: "retro", date: "", venue: "[Venue]", city: "[City]", country: "[Country]", price: "[Price]", ticketUrl: "", image: "", description: "[Event description – placeholder text.]", status: "coming-soon", placeholder: true },
  { id: "preview-3", title: "[Event name]", category: "music-arena", date: "", venue: "[Venue]", city: "[City]", country: "[Country]", price: "[Price]", ticketUrl: "", image: "", description: "[Event description – placeholder text.]", status: "coming-soon", placeholder: true }
];

