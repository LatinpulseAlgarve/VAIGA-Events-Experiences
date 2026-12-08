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
  { id: "latinova-2027-04-25", url: "event.latinova-2027-04-25.html", title: "VAIGA Latinova – Ritmos do Mundo", category: "latin", date: "2027-04-25",
    venue: "Muralhas de Faro", city: "Faro", country: "Portugal", hideRoute: true,
    banner: "assets/img/events/latinova-header-2172.jpg", bannerSmall: "assets/img/events/latinova-header-1086.jpg", bannerTiny: "assets/img/events/latinova-header-600.jpg",
    strip: "assets/img/events/latinova-strip-1918.jpg", stripSmall: "assets/img/events/latinova-strip-960.jpg", stripText: true, stripOnly: true, stripBelow: "assets/img/events/latinova-join-2048.jpg", stripBelow2: "assets/img/events/latinova-join2b-2048.jpg",
    stripPaths: {"title": "M480 111 L520 105 L560 100 L600 95 L640 91 L680 88 L720 85 L760 82 L800 80 L840 78 L880 77 L920 76 L960 76 L1000 76 L1040 77 L1080 78 L1120 80 L1160 82 L1200 85 L1240 88 L1280 91 L1320 95 L1360 100 L1400 105 L1440 111", "q": "M426 848 L464 846 L502 845 L540 845 L577 844 L615 843 L653 843 L691 842 L728 842 L766 842 L804 842 L841 842 L879 842 L917 842 L955 842 L992 842 L1030 843 L1068 843 L1106 843 L1143 843 L1181 844 L1219 844 L1256 844 L1294 844 L1332 844 L1370 844 L1407 844 L1445 844 L1483 843 L1521 843", "cta": "M111 988 L169 990 L226 992 L284 994 L342 995 L400 995 L458 995 L515 994 L573 993 L631 992 L689 991 L746 990 L804 988 L862 986 L920 985 L977 983 L1035 982 L1093 981 L1151 980 L1208 979 L1266 979 L1324 979 L1382 979 L1439 980 L1497 982 L1555 984 L1613 986 L1671 990 L1728 994 L1786 999"},
    image: "assets/img/events/latinova-poster-v4-1080.jpg?v=20261207d", imageSmall: "assets/img/events/latinova-poster-v4-320.jpg?v=20261207d", flyer: true, hidePoster: true,
    descTitle: "What is LATINOVA?",
    description: `A little Latin spirit. A lot of music, culture and good company.

LATINOVA is a celebration of Latin culture, right in the heart of Faro. A place to enjoy great music, discover new flavours, feel the rhythm, meet interesting people and simply have a good time.

Expect live music, dance, authentic Latin food, art, lifestyle and plenty of opportunities to connect. Whether you come for the music, the atmosphere, the food or just to see what's happening, there's something to enjoy.

But LATINOVA is also about the people who make things happen. Musicians, DJs, performers, food creators, independent businesses and creative entrepreneurs all get the chance to show what they do, share their passion and meet new audiences.

And the best part? You don't need to know how to dance, speak Spanish or be part of the Latin scene. Just come as you are. Bring your curiosity, your friends and your good mood. Everyone is welcome.

Feel the rhythm? Have something to share? Want to be part of LATINOVA?
We'd love to hear from you. Scroll down and tell us how you'd like to join!`,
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
      description: "The music travels. The memories come alive.\n\nVAIGA brings the spirit of the 80s & 90s to life with Vinyl DJ Mario.\n\nExpect unforgettable classics, original vinyl records, infectious rhythms and an atmosphere that brings people together. From the first familiar tune to the last dance, it's all about sharing memories, discovering great music and enjoying the moment.\n\nEvery location becomes a place to celebrate. Different settings, familiar sounds and one shared love for music.\n\nVAIGA! Let's go, let's celebrate!" };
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
