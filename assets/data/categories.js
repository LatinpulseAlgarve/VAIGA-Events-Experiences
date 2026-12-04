/* ===================================================================
   VAIGA event concepts / categories.
   Add a new concept = add one object. "id" is used in links (events.html?cat=<id>) and in events (category: "<id>").
   =================================================================== */
window.VAIGA_CATEGORIES = [
  {
    id: "latin",
    name: "Latin Parties",
    styles: ["Salsa", "Bachata", "Merengue", "Reggaeton"],
    short: "Meet people, dance together and enjoy the warm Latin vibe – with salsa, bachata, merengue and reggaeton.",
    long: "Latin nights for people who love to dance, or who just like the music and the company. Expect salsa, bachata, merengue and reggaeton.",
    concept: "latinpulse",
    // concept photo (real photo: guests dancing at a VAIGA event)
    image: "assets/img/latin-parties-dancing.jpg",
    imageAlt: "Guests dancing on a terrace at a Latin night",
    bg: "linear-gradient(140deg,#1A73CC 0%,#0B8A5F 70%)",
    icon: "M12 3a2 2 0 1 1 0 4 2 2 0 0 1 0-4Zm-1 5h2l3 4-1.6 1.2L13 11v3l3 6-1.8.9L11.5 15 9 20.9 7.2 20 10 14v-3l-1.4 2.2L7 12l4-4Z"
  },
  {
    id: "retro",
    name: "Disco & Retro",
    styles: ["70s", "80s", "90s", "00s"],
    short: "Songs everyone knows from the 70s, 80s, 90s and 00s. Dress up if you like, sing along and meet new people.",
    long: "A night out with friends and new faces. Disco classics and pop hits from the 70s to the 00s, and everyone sings along.",
    banner: { title: "Disco & Retro", sub: "70s · 80s · 90s · 00s" },
    bg: "linear-gradient(140deg,#16508F 0%,#0B8A5F 100%)",
    icon: "M12 2a10 10 0 1 1 0 20 10 10 0 0 1 0-20Zm0 2a8 8 0 0 0-7.7 6h15.4A8 8 0 0 0 12 4Zm-8 8a8 8 0 0 0 .3 2h15.4a8 8 0 0 0 0-4H4.3A8 8 0 0 0 4 12Zm.9 4a8 8 0 0 0 14.2 0Z"
  },
  {
    id: "music-arena",
    name: "Music Arena",
    styles: ["Music Quizzes", "DJ Battles", "Music Challenges"],
    // heading on the concepts page (cards and buttons use "name")
    headline: "MUSIC ARENA",
    short: "Music quizzes and challenges you play on your phone, together with friends or colleagues.",
    long: "Music quizzes, DJ battles and challenges that you play on your smartphone, alone or in teams. A good fit for companies, schools, clubs and events.",
    banner: { title: "Music Arena", sub: "Quizzes · Battles · Challenges" },
    buttonLabel: "Discover Music Arena",
    bg: "linear-gradient(140deg,#0B8A5F 0%,#6FD49A 100%)",
    icon: "M9 5l12-3v13.5a3.5 3 0 1 1-2-2.7V7.6l-8 2v8.9a3.5 3 0 1 1-2-2.7V5Z"
  },
  {
    id: "themed",
    name: "Themed Parties",
    styles: ["Dress code", "Concepts", "Decor"],
    short: "Parties with a theme and a dress code, and an easy way to meet new people.",
    long: "Parties with a theme and a dress code. Each one is different, and a theme is an easy way to start talking to someone new.",
    banner: { title: "Themed Parties", sub: "Dress code · Decor" },
    bg: "linear-gradient(140deg,#6FD49A 0%,#1A73CC 100%)",
    icon: "M4 8c3-4 13-4 16 0l-2 3c-1-1-3-1.5-6-1.5S7 10 6 11L4 8Zm3 5h10l-1 7H8l-1-7Z"
  },
  {
    id: "special",
    name: "Special Events",
    styles: ["New Year", "Seasonal", "One-off"],
    short: "One-off celebrations and special dates to share with friends and new people.",
    long: "One-off evenings for special dates, such as New Year or the seasons, in a place that suits the occasion.",
    banner: { title: "Special Events", sub: "New Year · Seasonal · One-off" },
    bg: "linear-gradient(140deg,#1A73CC 0%,#16508F 100%)",
    icon: "M12 2l2.9 6.6L22 9.3l-5.4 4.8L18.2 21 12 17.3 5.8 21l1.6-6.9L2 9.3l7.1-.7L12 2Z"
  },
  {
    id: "live",
    name: "Live Music & Entertainment",
    styles: ["Bands", "Artists", "Shows"],
    short: "Live bands and singers in a relaxed setting, with room to talk and dance.",
    long: "An evening with live music: bands, singers and performers, in a place where you can also meet people and chat.",
    // concept photo (Latin Wave – Live Music & Animation: singer with a red fan on stage)
    image: "assets/img/live-music.jpg",
    imageAlt: "Latin Wave live music: a singer with a microphone and a red fan on a stage with purple lights",
    bg: "linear-gradient(140deg,#0B8A5F 0%,#22C5A5 100%)",
    icon: "M12 2a4 4 0 0 1 4 4v5a4 4 0 0 1-8 0V6a4 4 0 0 1 4-4Zm-7 9h2a5 5 0 0 0 10 0h2a7 7 0 0 1-6 6.9V21h3v2H8v-2h3v-3.1A7 7 0 0 1 5 11Z"
  }
];
