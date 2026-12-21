/* VAIGA – events.html, event.html, 404.html, categories.html in the editorial style.
   Own translation layer (English text -> [pt, es, nl]) from assets/i18n/translations.js plus the extra texts below.
   Reads the language from window.VAIGA_LANG / localStorage "vaiga-lang"; re-renders when a language button is used.
   Data fields and links are unchanged: events.js, categories.js, event.html?e=<id>, ?cat=, ?group=, ?month=, ?preview=1. */
(function () {
  "use strict";
  var C = window.VAIGA_CONFIG || {}, D = window.VAIGA_TRANSLATIONS || {};
  var CODES = ["en", "pt", "es", "nl"], LOCALES = ["en-GB", "pt-PT", "es-ES", "nl-NL"];
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  var view = (document.body.getAttribute("data-view") || "");
  var preview = /[?&]preview=1(&|$)/.test(location.search);
  var params = new URLSearchParams(location.search);
  var today = new Date(); today.setHours(0, 0, 0, 0);
  var lang = 0;

  /* texts that translations.js does not have yet: "English": [pt, es, nl] */
  var X = {
    "The music travels. The memories come alive.": ["A música viaja. As memórias ganham vida.","La música viaja. Los recuerdos cobran vida.","De muziek reist mee. De herinneringen komen tot leven."],
    "VAIGA brings the spirit of the 70s, 80s, 90s & 00s to life with Vinyl DJ Mario.": ["A VAIGA traz o espírito dos anos 70, 80, 90 e 00 à vida com o DJ de vinil Mario.","VAIGA hace revivir el espíritu de los 70, los 80, los 90 y los 00 con el DJ de vinilo Mario.","VAIGA brengt de sfeer van de jaren 70, 80, 90 en 00 tot leven met vinyl-dj Mario."],
    "Expect unforgettable classics, original vinyl records, infectious rhythms and an atmosphere that brings people together. From the first familiar tune to the last dance, it's all about sharing memories, discovering great music and enjoying the moment.": ["Prepare-se para clássicos inesquecíveis, discos de vinil originais, ritmos contagiantes e um ambiente que aproxima as pessoas. Da primeira melodia familiar à última dança, tudo gira em torno de partilhar memórias, descobrir boa música e aproveitar o momento.","Prepárate para clásicos inolvidables, discos de vinilo originales, ritmos contagiosos y un ambiente que une a la gente. Desde la primera melodía familiar hasta el último baile, se trata de compartir recuerdos, descubrir buena música y disfrutar del momento.","Verwacht onvergetelijke klassiekers, originele vinylplaten, aanstekelijke ritmes en een sfeer die mensen samenbrengt. Van de eerste herkenbare tune tot de laatste dans draait het om herinneringen delen, geweldige muziek ontdekken en genieten van het moment."],
    "Every location becomes a place to celebrate. Different settings, familiar sounds and one shared love for music.": ["Cada local torna-se um lugar de celebração. Cenários diferentes, sons familiares e um amor partilhado pela música.","Cada lugar se convierte en un sitio para celebrar. Escenarios distintos, sonidos familiares y un mismo amor por la música.","Elke locatie wordt een plek om te vieren. Andere omgevingen, vertrouwde klanken en één gedeelde liefde voor muziek."],
    "A Sunday afternoon of live music and feijoada at Pizza Sabor Brasil, with Dinei Silva, Jhonath Silva, Jane Silva and Chelsea & Daisy.": ["Uma tarde de domingo com m\u00fasica ao vivo e feijoada no Pizza Sabor Brasil, com Dinei Silva, Jhonath Silva, Jane Silva e Chelsea & Daisy.", "Una tarde de domingo con m\u00fasica en vivo y feijoada en Pizza Sabor Brasil, con Dinei Silva, Jhonath Silva, Jane Silva y Chelsea & Daisy.", "Een zondagmiddag met live muziek en feijoada bij Pizza Sabor Brasil, met Dinei Silva, Jhonath Silva, Jane Silva en Chelsea & Daisy."],
    "Traditional feijoada, feijoada varieties and much more. Reservations are made through the contact number on the poster.": ["Feijoada tradicional, variedades de feijoada e muito mais. As reservas fazem-se atrav\u00e9s do contacto indicado no cartaz.", "Feijoada tradicional, variedades de feijoada y mucho m\u00e1s. Las reservas se hacen a trav\u00e9s del contacto indicado en el cartel.", "Traditionele feijoada, variaties op feijoada en nog veel meer. Reserveren kan via het contactnummer op de poster."],
    "Ambient music": ["Música ambiente", "Música ambiente", "Ambient muziek"],
    "Festa Retro \u2013 music from the 70s, 80s, 90s & 00s": ["Festa Retro \u2013 m\u00fasica dos anos 70, 80, 90 e 00", "Festa Retro \u2013 m\u00fasica de los a\u00f1os 70, 80, 90 y 00", "Festa Retro \u2013 muziek uit de jaren 70, 80, 90 en 00"],
    "Come as you are": ["Venha como é", "Ven como eres", "Kom zoals je bent"],
    "Become a partner": ["Torne-se parceiro", "Hazte socio", "Word partner"],
    "LATINOVA music": ["Música do LATINOVA", "Música de LATINOVA", "LATINOVA-muziek"],
    "Play": ["Reproduzir", "Reproducir", "Afspelen"],
    "Pause": ["Pausa", "Pausa", "Pauze"],
    "Stop": ["Parar", "Detener", "Stop"],
    "Join LATINOVA!": ["Junte-se ao LATINOVA!", "¡Únete a LATINOVA!", "Doe mee met LATINOVA!"],
    "Whether you're an artist, musician, DJ, entrepreneur, food lover or simply have an idea to share.": ["Seja artista, músico, DJ, empreendedor, amante de comida ou simplesmente tenha uma ideia para partilhar.", "Seas artista, músico, DJ, emprendedor, amante de la comida o simplemente tengas una idea que compartir.", "Of je nu kunstenaar, muzikant, DJ, ondernemer of foodliefhebber bent, of gewoon een idee wilt delen."],
    "LATINOVA is a celebration of Latin culture. Enjoy great music, discover new flavours, feel the rhythm, meet interesting people and have a good time.": ["O LATINOVA é uma celebração da cultura latina. Desfrute de boa música, descubra novos sabores, sinta o ritmo, conheça pessoas interessantes e divirta-se.", "LATINOVA es una celebración de la cultura latina. Disfruta de buena música, descubre nuevos sabores, siente el ritmo, conoce a gente interesante y pásalo bien.", "LATINOVA is een viering van de Latijnse cultuur. Geniet van goede muziek, ontdek nieuwe smaken, voel het ritme, ontmoet interessante mensen en heb een fijne tijd."],
    "Expect live music, dance, Latin food, art and plenty of opportunities to connect. Come for the atmosphere or simply to see what’s happening — there’s something for everyone.": ["Espere música ao vivo, dança, comida latina, arte e muitas oportunidades para criar ligações. Venha pelo ambiente ou simplesmente para ver o que se passa — há algo para todos.", "Espera música en vivo, baile, comida latina, arte y muchas oportunidades para conectar. Ven por el ambiente o simplemente para ver qué pasa: hay algo para todos.", "Verwacht live muziek, dans, Latijns eten, kunst en volop kansen om mensen te ontmoeten. Kom voor de sfeer of gewoon om te zien wat er gebeurt — er is voor iedereen iets."],
    "And the best part? You don’t need to know how to dance. Bring your curiosity, your friends and your good mood. Everyone is welcome.": ["E a melhor parte? Não precisa de saber dançar. Traga a sua curiosidade, os seus amigos e a sua boa disposição. Todos são bem-vindos.", "¿Y lo mejor? No hace falta saber bailar. Trae tu curiosidad, a tus amigos y tu buen humor. Todo el mundo es bienvenido.", "En het mooiste? Je hoeft niet te kunnen dansen. Neem je nieuwsgierigheid, je vrienden en je goede humeur mee. Iedereen is welkom."],
    "Feel the rhythm? Have something to share? Want to be part of LATINOVA?\nWe’d love to hear from you. Scroll down to find out how you can take part.": ["Sente o ritmo? Tem algo para partilhar? Quer fazer parte do LATINOVA?\nAdorávamos ouvir de si. Desça para ver como pode participar.", "¿Sientes el ritmo? ¿Tienes algo que compartir? ¿Quieres formar parte de LATINOVA?\nNos encantaría saber de ti. Baja para ver cómo puedes participar.", "Voel je het ritme? Heb je iets te delen? Wil je deel uitmaken van LATINOVA?\nWe horen graag van je. Scroll naar beneden om te zien hoe je mee kunt doen."],
    "LATINOVA is a celebration of Latin culture: live music, dance, authentic Latin food, art and good company.": ["O LATINOVA é uma celebração da cultura latina: música ao vivo, dança, comida latina autêntica, arte e boa companhia.", "LATINOVA es una celebración de la cultura latina: música en directo, baile, auténtica comida latina, arte y buena compañía.", "LATINOVA is een viering van de Latijnse cultuur: live muziek, dans, authentiek Latijns eten, kunst en goed gezelschap."],
    "You don't need to dance, speak Spanish or know the Latin scene. Come as you are, with your curiosity, your friends and your good mood. Everyone is welcome.": ["Não precisa de saber dançar, falar espanhol ou conhecer a cena latina. Venha como é, com a sua curiosidade, os seus amigos e o seu bom humor. Todos são bem-vindos.", "No hace falta saber bailar, hablar español ni conocer la escena latina. Ven como eres, con tu curiosidad, tus amigos y tu buen humor. Todos son bienvenidos.", "Je hoeft niet te kunnen dansen, geen Spaans te spreken en de Latijnse scene niet te kennen. Kom gewoon zoals je bent, met je nieuwsgierigheid, je vrienden en je goede humeur. Iedereen is welkom."],
    "Behind the scenes: sponsor, volunteer, other ideas. Join LATINOVA! Music. Food. Culture. People. Let's celebrate together! VAIGA Events & Experiences, info@vaiga.eu": ["Nos bastidores: patrocinador, voluntário, outras ideias. Junte-se ao LATINOVA! Música. Comida. Cultura. Pessoas. Vamos celebrar juntos! VAIGA Events & Experiences, info@vaiga.eu", "Entre bastidores: patrocinador, voluntario, otras ideas. ¡Únete a LATINOVA! Música. Comida. Cultura. Gente. ¡Celebremos juntos! VAIGA Events & Experiences, info@vaiga.eu", "Achter de schermen: sponsor, vrijwilliger, andere ideeën. Doe mee met LATINOVA! Muziek. Eten. Cultuur. Mensen. Laten we samen feesten! VAIGA Events & Experiences, info@vaiga.eu"],
    "Let's make LATINOVA happen together! Many talents. Many cultures. One meeting place. On stage and at the market: musician, DJ, food and drinks, market and products.": ["Vamos fazer o LATINOVA acontecer juntos! Muitos talentos. Muitas culturas. Um só ponto de encontro. No palco e no mercado: músico, DJ, comida e bebidas, mercado e produtos.", "¡Hagamos que LATINOVA suceda juntos! Muchos talentos. Muchas culturas. Un punto de encuentro. En el escenario y en el mercado: músico, DJ, comida y bebidas, mercado y productos.", "Laten we LATINOVA samen laten gebeuren! Veel talent. Veel culturen. Één ontmoetingsplek. Op het podium en op de markt: muzikant, DJ, eten en drinken, markt en producten."],
    "The information page for this event is being worked on and will be back soon.": ["A página de informação deste evento está a ser trabalhada e voltará em breve.", "La página de información de este evento está en preparación y volverá pronto.", "Er wordt gewerkt aan de informatiepagina van dit evenement; hij komt snel terug."],
    "Date provisional": ["Data provisória", "Fecha provisional", "Datum onder voorbehoud"],
    "The date of this event is provisional and may still change. We will confirm it as soon as possible.": ["A data deste evento é provisória e ainda pode mudar. Confirmaremos assim que possível.", "La fecha de este evento es provisional y todavía puede cambiar. La confirmaremos lo antes posible.", "De datum van dit evenement is onder voorbehoud en kan nog wijzigen. We bevestigen hem zo snel mogelijk."],
    "LATINOVA – Ritmos do Mundo. Live music, Latin flavours, culture market and experiences.": ["LATINOVA – Ritmos do Mundo. Música ao vivo, sabores latinos, mercado de cultura e experiências.", "LATINOVA – Ritmos do Mundo. Música en vivo, sabores latinos, mercado de cultura y experiencias.", "LATINOVA – Ritmos do Mundo. Live muziek, Latijnse smaken, cultuurmarkt en belevenissen."],
    "What is LATINOVA?": ["O que é o LATINOVA?", "¿Qué es LATINOVA?", "Wat is LATINOVA?"],
    "A little Latin spirit. A lot of music, culture and good company.": ["Um pouco de espírito latino. Muita música, cultura e boa companhia.", "Un poco de espíritu latino. Mucha música, cultura y buena compañía.", "Een vleugje Latijns gevoel. Veel muziek, cultuur en goed gezelschap."],
    "Time": ["Horário", "Hora", "Tijd"],
    "Price": ["Preço", "Precio", "Prijs"],
    "To be announced": ["A anunciar", "Por anunciar", "Volgt nog"],
    "Enlarge photo": ["Ampliar foto", "Ampliar foto", "Foto vergroten"],
    "On stage and at the market": ["No palco e no mercado", "En el escenario y en el mercado", "Op het podium en op de markt"],
    "Behind the scenes": ["Nos bastidores", "Entre bastidores", "Achter de schermen"],
    "Subject to change": ["Sujeito a alterações", "Sujeto a cambios", "Onder voorbehoud"],
    "(date provisional)": ["(data provisória)", "(fecha provisional)", "(datum onder voorbehoud)"],
    "Practical information will follow.": ["A informação prática será divulgada em breve.", "La información práctica llegará pronto.", "Praktische informatie volgt."],
    "Filter by category": ["Filtrar por categoria", "Filtrar por categoría", "Filter op categorie"],
    "Filter by month": ["Filtrar por mês", "Filtrar por mes", "Filter op maand"],
    "Event concepts:": ["Conceitos de evento:", "Conceptos de evento:", "Eventconcepten:"],
    "Choose event concepts": ["Escolher conceitos de evento", "Elegir conceptos de evento", "Kies eventconcepten"],
    "Navigate": ["Navegar", "Navegar", "Navigeren"],
    "Explore event": ["Explorar evento", "Explorar evento", "Bekijk event"],
    "Show me the way": ["Mostra-me o caminho", "Muéstrame el camino", "Wijs me de weg"],
    "+ Add to calendar": ["+ Adicionar ao calendário", "+ Añadir al calendario", "+ Aan agenda toevoegen"],
    "Share…": ["Partilhar…", "Compartir…", "Delen…"],
    "Event": ["Evento", "Evento", "Evenement"],
    "VAIGA event": ["Evento VAIGA", "Evento VAIGA", "VAIGA-evenement"],
    "Error 404": ["Erro 404", "Error 404", "Fout 404"],
    "Wrong party.": ["Festa errada.", "Fiesta equivocada.", "Verkeerd feest."],
    "This page does not exist (anymore). But the celebration goes on.": ["Esta página já não existe. Mas a festa continua.", "Esta página ya no existe. Pero la celebración continúa.", "Deze pagina bestaat (niet meer). Maar het feest gaat door."],
    "Home": ["Início", "Inicio", "Home"],
    "This page has moved": ["Esta página mudou", "Esta página se ha movido", "Deze pagina is verhuisd"],
    "Our event concepts are now part of the Experiences page.": ["Os nossos conceitos de evento estão agora na página Experiências.", "Nuestros conceptos de evento están ahora en la página Experiencias.", "Onze eventconcepten staan nu op de pagina Experiences."],
    "Go to Experiences": ["Ir para Experiências", "Ir a Experiencias", "Naar Experiences"],
    "Dates, locations and tickets for every upcoming VAIGA event. Filter by category or by month.": ["Datas, locais e bilhetes de todos os próximos eventos VAIGA. Filtre por categoria ou por mês.", "Fechas, lugares y entradas de todos los próximos eventos VAIGA. Filtra por categoría o por mes.", "Data, locaties en tickets van elk aankomend VAIGA-evenement. Filter op categorie of op maand."],
    "Event not found": ["Evento não encontrado", "Evento no encontrado", "Evenement niet gevonden"],
    "This event does not exist (anymore) or the link is incomplete.": ["Este evento já não existe ou a ligação está incompleta.", "Este evento ya no existe o el enlace está incompleto.", "Dit evenement bestaat niet (meer) of de link is onvolledig."],
    "Have a look at all upcoming VAIGA events.": ["Veja todos os próximos eventos VAIGA.", "Echa un vistazo a todos los próximos eventos VAIGA.", "Bekijk alle aankomende VAIGA-evenementen."],
    "Back to all events": ["Voltar a todos os eventos", "Volver a todos los eventos", "Terug naar alle evenementen"],
    "Event photo": ["Foto do evento", "Foto del evento", "Evenementfoto"],
    "PREVIEW MODE – placeholder events are shown to demonstrate the layout. They are not real. Remove ?preview=1 from the address to see the real site.": ["MODO DE PRÉ-VISUALIZAÇÃO – os eventos mostrados são marcadores de posição. Não são reais. Remova ?preview=1 do endereço para ver o site real.", "MODO DE VISTA PREVIA – se muestran eventos de ejemplo para enseñar el diseño. No son reales. Quita ?preview=1 de la dirección para ver el sitio real.", "VOORBEELDMODUS – er staan plaatshouder-evenementen om de opmaak te tonen. Ze zijn niet echt. Haal ?preview=1 uit het adres om de echte site te zien."]
  };
  function LI(u) { var sx = ["", "-pt", "-es", "-nl"][lang] || ""; return sx ? u.replace(".webp", sx + ".webp") : u; }
  function t(s) {
    if (!lang) return s;
    var h = X[s] || D[s];
    return h && h[lang - 1] ? h[lang - 1] : s;
  }
  /* "New X dates coming soon" and similar sentences with a variable part */
  function tNew(name) {
    if (!name) return t("New dates are coming soon");
    var base = D["New {x} dates coming soon"];
    return base && lang ? base[lang - 1].replace("{x}", name) : "New " + name + " dates coming soon";
  }

  function parseDate(s) { var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s || ""); return m ? new Date(+m[1], +m[2] - 1, +m[3]) : null; }
  function fmt(d, o) { return d.toLocaleDateString(LOCALES[lang], o); }
  function longDate(d) { return d ? fmt(d, { weekday: "long", day: "numeric", month: "long", year: "numeric" }) : "[Date]"; }
  function all() { return (window.VAIGA_EVENTS || []).concat(preview ? (window.VAIGA_PREVIEW_EVENTS || []) : []); }
  function upcoming() {
    return all().filter(function (e) { var d = parseDate(e.date); return e.placeholder || (d && d >= today); })
      .sort(function (a, b) { return (a.date || "9999").localeCompare(b.date || "9999") || (a.start || "").localeCompare(b.start || ""); });
  }
  function cat(id) { return (window.VAIGA_CATEGORIES || []).filter(function (c) { return c.id === id; })[0] || null; }
  function catName(c) { return c ? t(c.name) : ""; }
  var STATUS = { "on-sale": "Tickets on sale", "coming-soon": "Tickets soon", "sold-out": "Sold out", "cancelled": "Cancelled", "provisional": "Provisional date" };
  function link(e) { if (e.url) return e.url + (preview ? "?preview=1" : ""); return "event.html?e=" + encodeURIComponent(e.id) + (preview ? "&preview=1" : ""); }
  function where(e) { return [e.venue, e.city].filter(Boolean).join(" · ") || t("Location to be announced"); }
  function timeOf(e) { return e.start ? e.start + (e.end ? " – " + e.end : "") : ""; }

  /* Festa Retro: the fixed flyer (festa-retro-v5, the Pop Up poster without date/location text) with the date of this event printed in its date row and the venue (or "Location to be announced") in its location row */
  function retroFlyer(e) {
    var d = parseDate(e.date), v = [e.venue, e.city].filter(Boolean);
    var line = "position:absolute;left:%L%;width:%W%;color:#fff;font:600 %S%cqw/1 Manrope,'Open Sans',Arial,sans-serif;white-space:nowrap;overflow:hidden;display:flex;align-items:center;";
    var txt = fmt(d, { day: "2-digit", month: "short", year: "numeric" }).replace(/[,.]/g, "").toUpperCase();
    var loc = v.length ? v.join(" \u00b7 ") : t("Location to be announced");
    var ls = Math.min(3.4, 66 / Math.max(loc.length, 1));
    return '<span class="rfx" role="img" aria-label="' + esc(e.title + ", " + longDate(d)) + '" style="display:block;position:relative;container-type:inline-size;line-height:0"><img src="' + esc(e.image) + '" alt="" decoding="async" style="display:block;width:100%;height:auto">' +
      '<span style="' + line.replace("%L%", "59.4%").replace("%W%", "37%").replace("%S%", "5.5") + 'top:67.4%;height:5.2%">' + esc(txt) + "</span>" +
      '<span style="' + line.replace("%L%", "57.6%").replace("%W%", "39%").replace("%S%", ls.toFixed(2)) + 'top:73.9%;height:4.6%">' + esc(loc) + "</span></span>";
  }
  /* Every other event with a photo: the same flyer design as Latinova (thin blue frame, logo, date, title, photo, green box, place) */
  function eventFlyer(e) {
    var d = parseDate(e.date), v = [e.venue, e.city].filter(Boolean), c = cat(e.category);
    var parts = String(e.title || "").split(/\s[\u2013\u2014-]\s/), name = parts[0] || e.title || "", sub = e.subtitle || parts.slice(1).join(" \u2013 ") || (c && c.name) || "";
    var size = Math.max(7, Math.min(16.6, 118 / Math.max(name.length, 1)));
    return '<span class="rf" role="img" aria-label="' + esc(e.title + ", " + longDate(d)) + '"><span class="rf-logo"></span>' +
      '<span class="rf-date"><b>' + d.getDate() + "</b><em>" + esc(fmt(d, { month: "long", year: "numeric" })) + '</em></span><span class="rf-day">' + esc(fmt(d, { weekday: "long" })) + "</span>" +
      '<span class="rf-title" style="font-size:' + size.toFixed(1) + 'cqw">' + esc(name) + '</span><span class="rf-pic" style="background-image:url(' + esc(e.image) + ')"><img src="' + esc(e.image) + '" alt="" decoding="async"></span>' +
      '<span class="rf-green" style="' + (sub.length > 12 ? "font-size:5.6cqw;padding-top:5cqw" : "font-size:7.4cqw") + '">' + esc(sub) + "</span>" +
      '<span class="rf-place"><b>' + esc(v[0] || t("Location to be announced")) + "</b>" + (v[1] ? "<i>" + esc(v.slice(1).join(" \u00b7 ")) + "</i>" : "") + "</span>" +
      '<span class="rf-foot">LET\u2019S GO. LET\u2019S CELEBRATE.</span><span class="rf-url">VAIGA.EU</span></span>';
  }
  /* event with a jingle video: poster image, never starts by itself, own small Play / Pause / Stop buttons */
  function videoPlayer(e, href) {
    var vd = '<video class="evp-video" playsinline preload="none" poster="' + esc(e.videoPoster || "") + '" aria-label="' + esc(e.title) + '"><source src="' + esc(e.video) + '" type="video/mp4"></video>';
    if (href) vd = '<a class="ev-plink" href="' + esc(href) + '" aria-label="' + esc(t("Explore event") + ": " + e.title) + '" style="display:block">' + vd + "</a>";   /* click on the picture = go to the event page */
    return '<div class="evp-vid">' + vd +
      '<div class="evp-mctl" role="group" aria-label="' + esc(e.title) + '">' + [["play", "\u25B6", "Play"], ["pause", "\u275A\u275A", "Pause"], ["stop", "\u25A0", "Stop"]].map(function (k) { return '<button type="button" data-vc="' + k[0] + '"><i aria-hidden="true">' + k[1] + "</i><span>" + esc(t(k[2])) + "</span></button>"; }).join("") + "</div></div>";
  }
  /* jingle buttons (Play / Pause / Stop): never autoplay; one sound at a time */
  var AUD = {};
  function jingleAudio(src) {
    var base = String(src).split("?")[0].split("/").pop();
    var a = $$("audio").filter(function (x) { return (x.getAttribute("src") || "").indexOf(base) >= 0; })[0];
    if (!a) { a = AUD[base] || (AUD[base] = new Audio()); if (!a.getAttribute("src")) { a.preload = "none"; a.src = src; } }
    return a;
  }
  function pauseAll(except) {
    $$("video.evp-video").forEach(function (o) { if (o !== except) o.pause(); });
    $$("audio").forEach(function (o) { if (o !== except) o.pause(); });
    Object.keys(AUD).forEach(function (k) { if (AUD[k] !== except) AUD[k].pause(); });
  }
  function audioButtons(src, label) {
    return '<div class="evp-mctl evp-jingle" role="group" aria-label="' + esc(label) + '" data-src="' + esc(src) + '">' + [["play", "\u25B6", "Play"], ["pause", "\u275A\u275A", "Pause"], ["stop", "\u25A0", "Stop"]].map(function (k) { return '<button type="button" data-ac="' + k[0] + '"><i aria-hidden="true">' + k[1] + "</i><span>" + esc(t(k[2])) + "</span></button>"; }).join("") + "</div>";
  }
  document.addEventListener("click", function (ev2) {
    var tg = ev2.target.closest ? ev2.target : ev2.target.parentNode, b = tg.closest("[data-vc]"), c = tg.closest("[data-ac]");
    if (c) {
      var au = jingleAudio(c.parentNode.getAttribute("data-src")), ac = c.getAttribute("data-ac");
      if (ac === "play") { pauseAll(au); var pa = au.play(); if (pa && pa.catch) pa.catch(function () {}); } else if (ac === "pause") au.pause(); else { au.pause(); au.currentTime = 0; }
      return;
    }
    if (!b) return;
    var v = b.closest(".evp-vid").querySelector("video"), a = b.getAttribute("data-vc");
    if (a === "play") { pauseAll(v); var pr = v.play(); if (pr && pr.catch) pr.catch(function (er) { console.log("video", er && er.name); }); } else if (a === "pause") v.pause(); else { v.pause(); v.load(); } /* load() = back to the poster picture */
  });
  function media(e, big) {
    if (e.video) return videoPlayer(e);
        if (e.image && e.category === "retro" && e.flyer && !e.ownPoster && parseDate(e.date)) return retroFlyer(e);
    if (e.image && !e.flyer && parseDate(e.date)) return eventFlyer(e);
    return mediaImg(e, big);
  }
  function mediaImg(e, big) {
    if (e.image) return '<img' + (e.flyer && !big ? ' class="ev-pimg"' : "") + ' src="' + esc(big || e.flyer ? e.image : (e.imageSmall || e.image)) + '" alt="' + esc(e.title) + '" loading="' + (big ? "eager" : "lazy") + '" decoding="async" width="' + (e.flyer ? 1080 : 800) + '" height="' + (e.flyer ? (e.imageH || 1182) : 600) + '">';
    return '<div class="ev-ph"><span class="label">' + esc(e.placeholder ? "[" + t("Event photo") + "]" : t("Photo coming soon")) + "</span></div>";
  }

  /* ---------- static texts: every element carrying data-ev="English text" ---------- */
  function staticTexts() { $$("[data-ev]").forEach(function (n) { n.textContent = t(n.getAttribute("data-ev")); }); }

  /* ---------- preview banner and preview links ---------- */
  if (preview) {
    var b = document.createElement("p"); b.className = "proto"; b.setAttribute("role", "note"); b.id = "ev-preview";
    document.body.insertBefore(b, document.body.firstChild);
    $$("a[href]").forEach(function (a) { var h = a.getAttribute("href"); if (/^[a-z-]+\.html/.test(h) && h.indexOf("preview=1") < 0) a.setAttribute("href", h.replace(/(\.html)(\?[^#]*)?/, function (m, p, q) { return p + (q ? q + "&" : "?") + "preview=1"; })); });
  }

  /* ---------- events.html ---------- */
  var GROUPS = [["music", "Music & Live"], ["food", "Food & Culture"], ["unique", "Unique Experiences"]];
  var sel = (params.get("cat") || "").split(",").filter(function (id) { return id && cat(id); });
  var group = GROUPS.some(function (g) { return g[0] === params.get("group"); }) ? params.get("group") : "";
  var month = /^\d{4}-\d{2}$/.test(params.get("month") || "") ? params.get("month") : "";
  var box = $("[data-events]"), holder = null;

  function syncUrl() {
    var u = new URL(location.href);
    [["cat", sel.join(",")], ["group", group], ["month", month]].forEach(function (p) { if (p[1]) u.searchParams.set(p[0], p[1]); else u.searchParams.delete(p[0]); });
    history.replaceState(null, "", u);
  }
  function buildFilters() {
    var cats = window.VAIGA_CATEGORIES || [], seen = {}, months = [];
    upcoming().forEach(function (e) { var k = (e.date || "").slice(0, 7); if (/^\d{4}-\d{2}$/.test(k) && !seen[k]) { seen[k] = 1; months.push(k); } });
    if (month && !seen[month]) months.push(month);
    var names = sel.map(function (id) { return catName(cat(id)); });
    var label = t("Event concepts:") + " " + (!names.length ? t("All") : names.length <= 2 ? names.join(", ") : names.length + " ✓");
    var open = $("details", holder) && $("details", holder).open;
    holder.innerHTML =
      '<div class="ev-chips" role="group" aria-label="' + esc(t("Filter by category")) + '">' +
      [["", "All"]].concat(GROUPS).map(function (g) { return '<button type="button" class="ev-chip" data-group="' + g[0] + '" aria-pressed="' + (g[0] === group) + '">' + esc(t(g[1])) + "</button>"; }).join("") + "</div>" +
      '<details class="ev-dd"' + (open ? " open" : "") + "><summary>" + esc(label) + '</summary><div class="ev-dd-panel" role="group" aria-label="' + esc(t("Choose event concepts")) + '">' +
      cats.map(function (c) { return '<label><input type="checkbox" value="' + esc(c.id) + '"' + (sel.indexOf(c.id) >= 0 ? " checked" : "") + "><span>" + esc(catName(c)) + "</span></label>"; }).join("") +
      '<div class="ev-dd-actions"><button type="button" class="ev-chip" data-clear>' + esc(t("Clear")) + "</button></div></div></details>" +
      '<select class="ev-month" data-month aria-label="' + esc(t("Filter by month")) + '"><option value="">' + esc(t("Any month")) + "</option>" +
      months.sort().map(function (k) { return '<option value="' + k + '"' + (k === month ? " selected" : "") + ">" + esc(fmt(new Date(+k.slice(0, 4), +k.slice(5, 7) - 1, 1), { month: "long", year: "numeric" })) + "</option>"; }).join("") + "</select>";
  }
  // Route-knop ("Show me the way") staat uit voor alle events tot de posters en gegevens definitief zijn (besluit gebruiker 2026-12-06). Zet op true om hem overal terug te zetten.
  var SHOW_ROUTE = false;
  function wayUrl(e) {
    if (!SHOW_ROUTE || e.hideRoute) return ""; // route-knop tijdelijk verborgen (zet hideRoute weg in events.js om terug te zetten)
    var place = [e.venue, e.address, e.city, e.country].filter(Boolean).join(", ");
    var dest = (e.lat && e.lng) ? e.lat + "," + e.lng : (!e.placeholder && (e.address || e.venue) ? place : "");
    return dest ? "https://www.google.com/maps/dir/?api=1&travelmode=driving&destination=" + encodeURIComponent(dest) : "";
  }
  function routeLink(e) {
    var u = wayUrl(e);
    return u ? '<a class="ev-chip ev-route" rel="noopener" href="' + u + '">' + esc(t("Navigate")) + "</a>" : "";
  }
  function row(e0) {
    var e = e0.listImage ? Object.assign({}, e0, { image: e0.listImage, imageSmall: e0.listImageSmall || e0.listImage }) : e0;
    return '<li><div class="ev-card event" aria-label="' + esc(e.title) + '"><div class="ev-info"></div><div class="ev-thumb' + (e.flyer ? " flyer" : "") + '">' + (e.video ? videoPlayer(e, link(e)) : '<a class="ev-plink" href="' + link(e) + '" aria-label="' + esc(t("Explore event") + ": " + e.title) + '">' + media(e, false) + "</a>" + (e.jingle ? audioButtons(e.jingle, e.title) : "")) + "</div></div>" +
      '<div class="ev-btns"><a class="ev-explore" href="' + link(e) + '">' + esc(t("Explore event")) + "</a>" + "</div></li>";
  }
  function drawList() {
    var list = upcoming().filter(function (e) {
      var c = cat(e.category);
      return (!sel.length || sel.indexOf(e.category) >= 0) && (!group || (c && c.group === group)) && (!month || (e.date || "").slice(0, 7) === month);
    });
    if (list.length) { box.innerHTML = '<ol class="ev-list">' + list.map(row).join("") + "</ol>"; return; }
    var gname = group ? t(GROUPS.filter(function (g) { return g[0] === group; })[0][1]) : "";
    var nm = sel.length === 1 ? catName(cat(sel[0])) : gname;
    box.innerHTML = '<div class="empty ev-empty"><p class="label">' + esc(t("Stay tuned")) + '</p><h2 class="ev-name">' + esc(tNew(nm)) + "</h2><p>" + esc(t("We are preparing the next VAIGA events.")) + "</p></div>";
  }
  if (box && holder) {
    holder.addEventListener("click", function (e) {
      var g = e.target.closest("[data-group]");
      if (g) { group = g.getAttribute("data-group"); syncUrl(); buildFilters(); drawList(); return; }
      if (e.target.closest("[data-clear]")) { sel = []; syncUrl(); buildFilters(); drawList(); }
    });
    holder.addEventListener("change", function (e) {
      if (e.target.matches("[data-month]")) { month = e.target.value; syncUrl(); buildFilters(); drawList(); }
      else if (e.target.matches('input[type="checkbox"]')) { sel = $$('input[type="checkbox"]', holder).filter(function (x) { return x.checked; }).map(function (x) { return x.value; }); syncUrl(); buildFilters(); drawList(); }
    });
    document.addEventListener("keydown", function (e) { var dd = $("details", holder); if (e.key === "Escape" && dd && dd.open) { dd.open = false; $("summary", dd).focus(); } });
  }

  /* ---------- event.html ---------- */
  var detail = $("[data-event-detail]"), ev = null, url = "";
  if (detail) {
    var eventId = params.get("e") === "vaiga-latinova-2027-04-25" ? "latinova-2027-04-25" : params.get("e");
    var pm = location.pathname.match(/\/event\.([a-z0-9-]+?)(?:\.html)?$/);
    if (!eventId && pm) eventId = pm[1].replace(/-voorbeeld-[a-z0-9]+$/, "");
    if (!eventId && /\/latinova(?:\.html)?\/?$/.test(location.pathname)) eventId = "latinova-2027-04-25";
    if (!eventId) { var seg = location.pathname.replace(/\.html$/, "").split("/").pop(); if (/^festa-retro-\d{4}-\d{2}-\d{2}$/.test(seg)) eventId = seg; } /* own short address, e.g. vaiga.eu/festa-retro-2027-01-09 */
    var privatePreview = /-voorbeeld-[a-z0-9]+(?:\.html)?$/.test(location.pathname);
    ev = all().filter(function (e) { return e.id === eventId; })[0] || null;
    if (!ev) { var rm = document.createElement("meta"); rm.name = "robots"; rm.content = "noindex"; document.head.appendChild(rm); }
    else { url = (C.siteUrl || location.origin) + (ev.url ? "/" + ev.url.replace(/\.html$/, "") : "/event?e=" + encodeURIComponent(ev.id)); head(); }
  }
  function setMeta(name, value, og) {
    var m = $(og ? 'meta[property="' + name + '"]' : 'meta[name="' + name + '"]');
    if (!m) { m = document.createElement("meta"); m.setAttribute(og ? "property" : "name", name); document.head.appendChild(m); }
    m.setAttribute("content", value || "");
  }
  function head() {
    var d = parseDate(ev.date);
    document.title = ev.title + " – VAIGA Events & Experiences";
    setMeta("description", (ev.description || "").slice(0, 155) || ev.title + " – an event by VAIGA.");
    setMeta("og:title", ev.title, true); setMeta("og:description", (ev.description || "").slice(0, 200), true); setMeta("og:url", url, true);
    if (ev.image) setMeta("og:image", (C.siteUrl || location.origin) + "/" + ev.image.replace(/^\//, ""), true);
    var can = $('link[rel="canonical"]'); if (can) can.href = url;
    if (!ev.placeholder && d && (ev.venue || ev.city)) {   // structured data only for real events
      var ld = {
        "@context": "https://schema.org", "@type": "Event", name: ev.title, url: url,
        startDate: ev.date + (ev.start && /^\d\d:\d\d$/.test(ev.start) ? "T" + ev.start : ""),
        eventStatus: ev.status === "cancelled" ? "https://schema.org/EventCancelled" : "https://schema.org/EventScheduled",
        eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
        location: { "@type": "Place", name: ev.venue || ev.city || "", address: { "@type": "PostalAddress", streetAddress: ev.address || "", addressLocality: ev.city || "", addressCountry: ev.country || "" } },
        description: ev.description || "", organizer: { "@type": "Organization", name: "VAIGA – Events & Experiences", url: C.siteUrl || "" }
      };
      if (ev.image) ld.image = [(C.siteUrl || location.origin) + "/" + ev.image.replace(/^\//, "")];
      if (ev.ticketUrl) ld.offers = { "@type": "Offer", url: ev.ticketUrl, availability: ev.status === "sold-out" ? "https://schema.org/SoldOut" : "https://schema.org/InStock" };
      var s = document.createElement("script"); s.type = "application/ld+json"; s.textContent = JSON.stringify(ld); document.head.appendChild(s);
    }
  }
  // "Be part of" block of an event (event field join: true): intro, one button per category, closing line
  var ICONS = {
    mic: '<rect x="9" y="2.5" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M8.5 21h7"/>',
    dj: '<path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="3" y="14" width="4" height="7" rx="1.5"/><rect x="17" y="14" width="4" height="7" rx="1.5"/>',
    food: '<path d="M6 3v7a2 2 0 0 0 2 2v9M10 3v7a2 2 0 0 1-2 2M8 3v6M17 3c-2 2-3 5-3 8h3v10"/>',
    market: '<path d="M3 9l1.5-5h15L21 9M3 9a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0M5 12v8h14v-8M10 20v-4h4v4"/>',
    hands: '<path d="m11 17 2 2a1 1 0 1 0 3-3M14 14l2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4M21 3l1 11h-2M3 3L2 14l6.5 6.5a1 1 0 1 0 3-3M3 4h8"/>',
    people: '<circle cx="12" cy="7" r="3"/><circle cx="5" cy="10" r="2.2"/><circle cx="19" cy="10" r="2.2"/><path d="M6.5 20v-2.5a5.5 5.5 0 0 1 11 0V20zM1.5 18v-1.5a3.5 3.5 0 0 1 4-3.4M22.5 18v-1.5a3.5 3.5 0 0 0-4-3.4"/>',
    bulb: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.7.6 1 1.3 1 2.1h5c0-.8.3-1.5 1-2.1A6 6 0 0 0 12 3z"/>'
  };
  function joinGroups() {
    var q = preview ? "&preview=1" : "";
    var onStage = [
      ["mic", "MUSICIAN", "Bring your music to LATINOVA", "Are you a singer, band or musician? We'd love to discover your sound.", "Express your interest", "lat_musician"],
      ["dj", "DJ", "Bring your rhythm to LATINOVA", "Are you a DJ with a passion for Latin and international music? Get in touch.", "Express your interest", "lat_dj"],
      ["food", "FOOD & DRINKS", "Share your flavours", "Restaurants, food trucks, caterers and creative food concepts are welcome.", "Join as a food vendor", "lat_food"],
      ["market", "MARKET & PRODUCTS", "Show what you have to offer", "Handmade products, crafts, local brands and unique creations.", "Join as an exhibitor", "lat_market"]
    ];
    var behind = [
      ["hands", "SPONSOR", "Let's create something together", "Support LATINOVA and become part of an international cultural initiative.", "Explore partnership", "lat_sponsor"],
      ["people", "VOLUNTEER", "Be part of the team", "Meet new people, share the experience and help bring LATINOVA to life.", "Join our team", "lat_volunteer"],
      ["bulb", "OTHER IDEAS", "Have something else in mind?", "We are open to creative ideas, cultural projects and unexpected collaborations.", "Tell us your idea", "lat_other"]
    ];
    var CARDIMG = { lat_musician: "assets/img/events/latinova-card-musician-1024.webp?v=20261208e", lat_dj: "assets/img/events/latinova-card-dj-1308.webp?v=20261208e", lat_food: "assets/img/events/latinova-card-food-1413.webp?v=20261208e", lat_market: "assets/img/events/latinova-card-market-1320.webp?v=20261208e", lat_sponsor: "assets/img/events/latinova-card-sponsor-1713.webp?v=20261208e", lat_volunteer: "assets/img/events/latinova-card-volunteer-1776.webp?v=20261208e", lat_other: "assets/img/events/latinova-card-ideas-1824.webp?v=20261208e" };
    var CARDSZ = { lat_musician: [1024, 884], lat_dj: [1308, 1236], lat_food: [1413, 1206], lat_market: [1320, 1263], lat_sponsor: [1713, 1014], lat_volunteer: [1776, 933], lat_other: [1824, 1023] };
    var CARDALT = { lat_other: "Other ideas. Have something else in mind? We are open to creative ideas, cultural projects and unexpected collaborations. Tell us your idea", lat_volunteer: "Volunteer. Be part of the team. Meet new people, share the experience and help bring LATINOVA to life. Join our team", lat_sponsor: "Sponsor. Let's create something together. Support LATINOVA and become part of an international cultural initiative. Explore partnership", lat_market: "Market & products. Show what you have to offer. Handmade products, crafts, local brands and unique creations. Join as an exhibitor", lat_food: "Food & drinks. Share your flavours. Restaurants, food trucks, caterers and creative food concepts are welcome. Join as a food vendor", lat_dj: "DJ. Bring your rhythm to LATINOVA. Are you a DJ with a passion for Latin and international music? Get in touch. Express your interest", lat_musician: "Musician. Bring your music to LATINOVA. Are you a singer, band or musician? We'd love to discover your sound. Express your interest" };
    var item = function (x) {
      var ci = CARDIMG[x[5]] ? '<a class="evp-card-img" href="contact.html?topic=' + x[5] + q + '"><img src="' + LI(CARDIMG[x[5]]) + '" width="' + CARDSZ[x[5]][0] + '" height="' + CARDSZ[x[5]][1] + '" alt="' + esc(t(x[1]) + ". " + t(x[2]) + " " + t(x[3]) + " " + t(x[4])) + '" decoding="async"></a>' : "";
      return '<li' + (ci ? ' class="evp-li-img"' : "") + '>' + ci + '<svg class="evp-ic" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">' + ICONS[x[0]] + "</svg>" +
        '<h4 class="evp-cat">' + esc(t(x[1])) + '</h4><p class="evp-sayline">' + esc(t(x[2])) + "</p><p>" + esc(t(x[3])) + '</p><a class="evp-btn" href="contact.html?topic=' + x[5] + q + '">' + esc(t(x[4])) + "</a></li>";
    };
    var group = function (label, list, cls, img) { return '<div class="evp-group' + (label === "Behind the scenes" ? " evp-group-behind" : "") + '"><h3 class="evp-gl' + (img ? " evp-gl-has" : "") + '">' + (img ? '<img class="evp-gl-img" src="' + LI(img) + '" width="851" height="157" alt="' + esc(t(label)) + '" decoding="async">' : "") + '<span class="evp-gl-t">' + esc(t(label)) + '</span></h3><ul class="evp-items ' + cls + '">' + list.map(item).join("") + "</ul></div>"; };
    return group("On stage and at the market", onStage, "c4", "assets/img/events/latinova-onstage-851.webp?v=20261208e") + group("Behind the scenes", behind, "c3");
  }

  /* laptop (>= 1000 px): de afbeeldingen met de kaarten; elke kaart is een link naar het bijbehorende formulier.
     EN: de afbeelding met tekst. PT/ES/NL: dezelfde afbeelding zonder tekst, de vertaalde tekst staat er als echte tekst overheen
     (posities in pixels van de afbeelding: [x, y, breedte, hoogte]; lettergrootte schaalt mee en past zich aan als de vertaling langer is). */
  var OV1 = { W: 2048, H: 598, banner: [700, 48, 650, 68], cards: [
    ["lat_musician", "MUSICIAN", "Bring your music to LATINOVA", "Are you a singer, band or musician? We'd love to discover your sound.", "Express your interest", [255, 205, 235, 85], [120, 300, 375, 195], [95, 507, 402, 55]],
    ["lat_dj", "DJ", "Bring your rhythm to LATINOVA", "Are you a DJ with a passion for Latin and international music? Get in touch.", "Express your interest", [735, 205, 250, 85], [610, 300, 380, 195], [585, 507, 403, 55]],
    ["lat_food", "FOOD & DRINKS", "Share your flavours", "Restaurants, food trucks, caterers and creative food concepts are welcome.", "Join as a food vendor", [1183, 205, 290, 85], [1083, 300, 355, 195], [1063, 507, 400, 55]],
    ["lat_market", "MARKET & PRODUCTS", "Show what you have to offer", "Handmade products, crafts, local brands and unique creations.", "Join as an exhibitor", [1701, 205, 270, 85], [1540, 314, 425, 181], [1545, 507, 421, 55]]
  ] };
  var OV2 = { W: 2046, H: 652, join: [695, 385, 675, 170], cards: [
    ["lat_sponsor", "SPONSOR", "Let's create something together", "Support LATINOVA and become part of an international cultural initiative.", "Explore partnership", [315, 45, 240, 60], [165, 120, 495, 130], [165, 262, 445, 66]],
    ["lat_volunteer", "VOLUNTEER", "Be part of the team", "Meet new people, share the experience and help bring LATINOVA to life.", "Join our team", [905, 45, 290, 60], [765, 120, 500, 130], [745, 262, 403, 62]],
    ["lat_other", "OTHER IDEAS", "Have something else in mind?", "We are open to creative ideas, cultural projects and unexpected collaborations.", "Tell us your idea", [1528, 45, 300, 60], [1398, 120, 535, 130], [1368, 262, 450, 60]]
  ] };
  function ovBox(o, b, cls, fs, html) {
    var W = o.W, H = o.H;
    return '<div class="evp-ot ' + cls + '" aria-hidden="true" data-fs="' + fs + '" style="left:' + (b[0] / W * 100).toFixed(3) + '%;top:' + (b[1] / H * 100).toFixed(3) + '%;width:' + (b[2] / W * 100).toFixed(3) + '%;height:' + (b[3] / H * 100).toFixed(3) + '%;font-size:' + (fs / W * 100).toFixed(3) + 'cqw">' + html + "</div>";
  }
  function ovCards(o) {
    return o.cards.map(function (c) {
      return ovBox(o, c[5], "evp-ot-h" + (c[0] === "lat_market" ? "" : " evp-ot-1"), 46, "<span>" + esc(t(c[1])) + "</span>") +
        ovBox(o, c[6], "evp-ot-b", 38, '<b>' + esc(t(c[2])) + "</b><span>" + esc(t(c[3])) + "</span>") +
        ovBox(o, c[7], "evp-ot-btn", 34, "<span>" + esc(t(c[4])) + '</span><i>&rarr;</i>');
    }).join("");
  }
  function fitOverlays() {
    $$(".evp-ot").forEach(function (el) {
      var o = el.parentNode, fs = parseFloat(el.getAttribute("data-fs")), n = 0;
      if (!el.clientWidth) return;
      var W = parseFloat(o.getAttribute("data-w")) || 2048;
      el.style.fontSize = (fs / W * 100).toFixed(3) + "cqw";
      while ((el.scrollWidth > el.clientWidth + 1 || el.scrollHeight > el.clientHeight + 1) && n++ < 16) {
        fs *= 0.94; el.style.fontSize = (fs / W * 100).toFixed(3) + "cqw";
      }
      el.setAttribute("data-fit", fs);
    });
    /* dezelfde soort tekst in een rij even groot: de kleinste maat wint */
    $$(".evp-s2w").forEach(function (w) {
      var W = parseFloat(w.getAttribute("data-w")) || 2048;
      ["evp-ot-h", "evp-ot-b", "evp-ot-btn"].forEach(function (k) {
        var els = $$("." + k, w).filter(function (e) { return e.getAttribute("data-fit"); });
        if (els.length < 2) return;
        var m = Math.min.apply(null, els.map(function (e) { return parseFloat(e.getAttribute("data-fit")); }));
        els.forEach(function (e) { e.style.fontSize = (m / W * 100).toFixed(3) + "cqw"; });
      });
    });
  }
  function lapImgs() {
    if (!ev || !ev.stripBelow) return "";
    var mq = preview ? "&preview=1" : "";
    var a = function (cls, topic, label, action) { return '<a class="evp-s2a' + (cls ? " " + cls : "") + '" href="contact.html?topic=' + topic + mq + '" aria-label="' + esc(t(label) + ": " + t(action)) + '"></a>'; };
    var nt = function (u) { return lang ? u.replace(/-2048\.jpg/, "-nt-2048.jpg") : u; };
    var h = '<div class="evp-b evp-b1"><span class="evp-s2w" data-w="2048"><img src="' + esc(nt(ev.stripBelow)) + '" width="2048" height="598" decoding="async" alt="' + esc(t("Let's make LATINOVA happen together! Many talents. Many cultures. One meeting place. On stage and at the market: musician, DJ, food and drinks, market and products.")) + '">' +
      (lang ? ovBox(OV1, OV1.banner, "evp-ot-ban", 44, "<span>" + esc(t("On stage and at the market")) + "</span>") + ovCards(OV1) : "") +
      a("", "lat_musician", "MUSICIAN", "Express your interest") + a("evp-s2dj", "lat_dj", "DJ", "Express your interest") + a("evp-s2food", "lat_food", "FOOD & DRINKS", "Join as a food vendor") + a("evp-s2mk", "lat_market", "MARKET & PRODUCTS", "Join as an exhibitor") + "</span></div>";
    if (ev.stripBelow2) h += '<div class="evp-b evp-b2"><span class="evp-s2w" data-w="2046"><img src="' + esc(nt(ev.stripBelow2)) + '" width="2046" height="652" decoding="async" alt="' + esc(t("Behind the scenes: sponsor, volunteer, other ideas. Join LATINOVA! Music. Food. Culture. People. Let's celebrate together! VAIGA Events & Experiences, info@vaiga.eu")) + '">' +
      (lang ? ovBox(OV2, OV2.join, "evp-ot-join", 112, "<span>" + esc(t("Join LATINOVA!")) + "</span>") + ovCards(OV2) : "") +
      a("evp-s2sp", "lat_sponsor", "SPONSOR", "Explore partnership") + a("evp-s2vo", "lat_volunteer", "VOLUNTEER", "Join our team") + a("evp-s2id", "lat_other", "OTHER IDEAS", "Tell us your idea") + "</span></div>";
    return h;
  }

  function joinBlock() {
    return '<section class="evp-join" aria-labelledby="evp-join-h"><div class="evp-join-head"><div><h2 class="evp-join-h" id="evp-join-h">' + esc(t("LET'S MAKE LATINOVA HAPPEN TOGETHER!")) + '</h2>' +
      '<svg class="evp-swoosh" viewBox="0 0 300 14" aria-hidden="true" focusable="false"><path d="M3 10C70 3 170 2 297 8" fill="none" stroke="#70A83B" stroke-width="5" stroke-linecap="round"/></svg></div>' +
      '<div class="evp-join-intro"><p class="evp-join-sub">' + esc(t("Many talents. Many cultures. One meeting place.")).replace(/\s+([^.]+\.)$/, "<br>$1") + "</p><p>" +
      esc(t("Whether you're an artist, musician, DJ, entrepreneur, food lover or simply have an idea to share.")) + "</p></div></div>" +
      joinGroups() + "</section>";
  }

  function drawDetail() {
    var titleEl = $("[data-event-title]"), metaEl = $("[data-event-meta]"), back = $("[data-event-back]");
    if (ev && ev.url && /\/event(?:\.html)?\/?$/.test(location.pathname)) { location.replace(ev.url + (preview ? "?preview=1" : "")); return; } /* events with their own information page (Latinova): always vaiga.eu/latinova */
    if (back) back.textContent = t("Events");
    if (ev && ev.offline && !privatePreview && !(ev.laptopOnline && window.matchMedia("(min-width:1000px)").matches) && !(ev.phoneOnline && window.matchMedia("(max-width:700px)").matches)) {
      var nr = document.createElement("meta"); nr.name = "robots"; nr.content = "noindex"; document.head.appendChild(nr);
      titleEl.textContent = ev.title; metaEl.hidden = true;
      detail.innerHTML = '<div class="empty ev-empty"><p>' + esc(t("The information page for this event is being worked on and will be back soon.")) + '</p><a class="go" href="events.html">' + esc(t("Upcoming events")) + '</a></div>';
      return;
    }
    if (!ev) {
      titleEl.textContent = t("Event not found"); metaEl.textContent = t("This event does not exist (anymore) or the link is incomplete.");
      detail.innerHTML = '<div class="empty ev-empty"><p>' + esc(t("Have a look at all upcoming VAIGA events.")) + '</p><a class="go" href="events.html">' + esc(t("Upcoming events")) + '</a></div>';
      return;
    }
    var d = parseDate(ev.date), c = cat(ev.category), past = d && d < today;
    var time = timeOf(ev), place = [ev.venue, ev.address, ev.city, ev.country].filter(Boolean).join(", ");
    var dest = (ev.lat && ev.lng) ? ev.lat + "," + ev.lng : (!ev.placeholder && (ev.address || ev.venue) ? place : "");
    var tp = String(ev.title).split(" \u2013 ");
    if (tp.length > 1) { titleEl.textContent = tp[0]; var sub = document.createElement("span"); sub.className = "evp-title-sub"; sub.textContent = tp.slice(1).join(" \u2013 "); titleEl.appendChild(sub); }
    else titleEl.textContent = ev.title;
    if (metaEl) { metaEl.textContent = ""; metaEl.hidden = true; }
    var oldNote = $(".evp-notice"); if (oldNote) oldNote.remove();
    var oldBanner = $(".evp-banner"); if (oldBanner) oldBanner.remove();
    var showJoin0 = !!(ev.join && !past && ev.status !== "cancelled");
    if (ev.banner) {
      var bf = document.createElement("figure"); bf.className = "evp-banner";
      var bAlt = esc(t("LATINOVA – Ritmos do Mundo. Live music, Latin flavours, culture market and experiences."));
      bf.innerHTML = (ev.bannerPhone ? '<picture><source media="(max-width:700px)" srcset="' + esc(ev.bannerPhone) + '">' : "") + '<img src="' + esc(ev.banner) + '" srcset="' + esc(ev.bannerTiny || ev.banner) + ' 600w, ' + esc(ev.bannerSmall || ev.banner) + ' 960w, ' + esc(ev.banner) + ' 1920w" sizes="100vw" width="1920" height="600" alt="' + bAlt + '" fetchpriority="high" decoding="async">' + (ev.bannerPhone ? "</picture>" : "");
      var headSec = titleEl.closest("section"); headSec.parentNode.insertBefore(bf, headSec);
      var oldStrip = $(".evp-strip"); if (oldStrip) oldStrip.remove();
      if (ev.strip) {
        var sf = document.createElement("section"); sf.className = "evp-strip"; sf.setAttribute("aria-labelledby", "evp-strip-h");
        var sp = ev.stripText && ev.description ? ev.description.split(/\n\s*\n/).map(function (x) { return t(x); }) : [];
        var sTxt = "";
        var nwTail = function (x) {
          var k = ["meet interesting people", "entrepreneurs can", "there\u2019s something", "Bring your curiosity", "Everyone is welcome"], ix = [];
          k.forEach(function (w) { var n = x.indexOf(w); if (n > 0) ix.push(n); });
          if (!ix.length) return esc(x);
          ix.sort(function (a, b) { return a - b; });
          var out = esc(x.slice(0, ix[0]).replace(/\s+$/, ""));
          ix.forEach(function (n, q) { out += ' <span class="evp-nw">' + esc(x.slice(n, ix[q + 1] || x.length).replace(/\s+$/, "")) + "</span>"; });
          return out;
        };
        if (sp.length > 2) {
          var cta = sp[sp.length - 1].split("\n"), P = ev.stripPaths || {}, title = t(ev.descTitle || "About this event");
          var onPath = function (id, d, txt, cls, link) {
            var tx = '<text class="' + cls + '" text-anchor="middle" dominant-baseline="central"><textPath href="#' + id + '" startOffset="50%">' + esc(txt) + "</textPath></text>";
            return '<path id="' + id + '" d="' + d + '" fill="none"/>' + (link ? '<a href="#evp-join-h" tabindex="-1">' + tx + "</a>" : tx);
          };
          sTxt = '<div class="evp-st-head"><h2 class="evp-st-h" id="evp-strip-h">' + esc(title) + "</h2></div>" +
            '<div class="evp-st-body">' + sp.slice(1, -1).map(function (x, i) { var m = i === 0 ? x.match(/^(.+?[.!?])\s+(\S.*)$/) : null; return m ? "<p>" + nwTail(m[1]) + "</p><p>" + nwTail(m[2]) + "</p>" : "<p" + (i === 2 ? ' class="evp-st-r"' : "") + ">" + nwTail(x) + "</p>"; }).join("") + "</div>" +
            '<p class="evp-st-q">' + (cta[0] || "").split(/(?<=\?)\s+/).map(function (q) { return '<span class="evp-qs">' + esc(q) + "</span>"; }).join(" ") + "</p>" +
            (showJoin0 ? (!lang && ev.ctaImg ? '<a class="evp-st-cta evp-st-img" href="#evp-join-h"><img src="' + esc(ev.ctaImg) + '" width="1080" height="510" alt="' + esc(cta[0] + " " + cta[1]) + '" loading="lazy" decoding="async"></a>' : '<a class="evp-st-cta" href="#evp-join-h">' + esc(cta[1] || "") + "</a>") : '<p class="evp-st-cta">' + esc(cta[1] || "") + "</p>") +
            (P.title ? '<svg class="evp-st-wave" viewBox="0 0 1918 1080" aria-hidden="true" focusable="false">' + onPath("evp-w1", P.title, title, "w-h") + onPath("evp-w2", P.q, cta[0] || "", "w-q") + onPath("evp-w3", P.cta, cta[1] || "", "w-c", showJoin0) + "</svg>" : "");
        }
        sf.innerHTML = '<img src="' + esc(ev.strip) + '" srcset="' + esc(ev.stripSmall || ev.strip) + ' 960w, ' + esc(ev.strip) + ' 1918w" sizes="100vw" width="1918" height="1080" alt="" loading="lazy" decoding="async">' + (sTxt ? '<div class="evp-st">' + sTxt + "</div>" : "");
        if (sTxt && !lang && ev.ctaImg && showJoin0) {
          sf.classList.add("evp-ctaimg");
          var stEl = sf.querySelector(".evp-st"), aft = document.createElement("div"); aft.className = "evp-st-after";
          ["evp-st-q", "evp-st-cta"].forEach(function (c) { var n = stEl.querySelector("." + c); if (n) aft.appendChild(n); });
          sf.appendChild(aft);
          // laptop: kop in 2 regels (eerste twee vragen boven, laatste vraag eronder); telefoon houdt 3 regels (2026-12-08)
          var qEl = aft.querySelector(".evp-st-q");
          if (qEl) {
            var qs = qEl.querySelectorAll(".evp-qs");
            if (qs.length >= 3) { var br = document.createElement("br"); br.className = "evp-q2"; qs[qs.length - 2].after(br); }
          }
          // laptop: kop en knop direct onder de laatste alinea, i.p.v. op een vaste plek (2026-12-08)
          var fitAfter = function () {
            if (window.innerWidth < 701) { aft.style.marginTop = ""; return; }
            var ps = stEl.querySelectorAll(".evp-st-body p"), last = ps[ps.length - 1], im = sf.querySelector(":scope>img");
            if (!last || !im) return;
            var sw = sf.getBoundingClientRect().width;
            aft.style.marginTop = Math.round(last.getBoundingClientRect().bottom - im.getBoundingClientRect().bottom + sw * 0.008) + "px";
          };
          fitAfter();
          window.addEventListener("resize", fitAfter);
          window.addEventListener("load", fitAfter);
          var imE = sf.querySelector(":scope>img"); if (imE && !imE.complete) imE.addEventListener("load", fitAfter);
          if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitAfter);
          setTimeout(fitAfter, 400);
        }
        var oldWhat = $(".evp-what"); if (oldWhat) oldWhat.remove();
        if (ev.whatImg) {
          var wh = document.createElement("figure"); wh.className = "evp-what";
          wh.innerHTML = '<img src="' + esc(LI(ev.whatImg)) + '" width="1162" height="757" alt="' + esc(t("What is LATINOVA?") + ". " + t("LATINOVA is a celebration of Latin culture. Enjoy great music, discover new flavours, feel the rhythm, meet interesting people and have a good time.")) + '" decoding="async">';
          headSec.parentNode.insertBefore(wh, headSec);
          sf.classList.add("evp-has-what");
        }
        headSec.parentNode.insertBefore(sf, headSec);
        var oldJ = $(".evp-strip2"); if (oldJ) oldJ.remove();
        if (ev.stripBelow) {
          var jf = document.createElement("figure"); jf.className = "evp-strip2";
          jf.innerHTML = '<div class="evp-lt"><p class="evp-lt-k">' + esc(t("Come as you are")) + '</p><h2 class="evp-lt-h" id="evp-lt-h">' + esc(t("LET'S MAKE LATINOVA HAPPEN TOGETHER!")) + '</h2><p class="evp-lt-s">' + esc(t("Many talents. Many cultures. One meeting place.")).replace(/\s+([^.]+\.)$/, "<br>$1") + '</p><p class="evp-lt-p">' + esc(t("Whether you're an artist, musician, DJ, entrepreneur, food lover or simply have an idea to share.")) + '</p></div>' + (lapImgs() ? '<div class="evp-lapimg">' + lapImgs() + '</div>' : '') + '<div class="evp-jg">' + joinGroups() + "</div>";
          jf.classList.add("evp-has-lapimg");
          if (lang) { fitOverlays(); if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitOverlays); setTimeout(fitOverlays, 400); }
          headSec.parentNode.insertBefore(jf, headSec);
          var oldClose = $(".evp-close"); if (oldClose) oldClose.remove();
          {
            var cf = document.createElement("figure"); cf.className = "evp-close";
            cf.innerHTML = '<img src="' + LI('assets/img/events/latinova-join-bar-2580.webp?v=20261215') + '" width="2580" height="692" alt="' + esc(t("Join LATINOVA! VAIGA Events & Experiences, info@vaiga.eu")) + '" loading="lazy" decoding="async">';
            headSec.parentNode.insertBefore(cf, headSec);
          }
          var oldJb = $(".evp-jbar"); if (oldJb) oldJb.remove();
          if (ev.jingle) {
            var jb = document.createElement("div"); jb.className = "evp-jbar"; jb.innerHTML = audioButtons(ev.jingle, t("LATINOVA music")); headSec.parentNode.insertBefore(jb, cf.nextSibling);   /* phone and tablet: below the blue wave */
            var lapEl = jf.querySelector(".evp-lapimg");
            if (lapEl) { var jo = document.createElement("div"); jo.className = "evp-jover"; jo.innerHTML = audioButtons(ev.jingle, t("LATINOVA music")); lapEl.appendChild(jo); }   /* laptop: on the image, between "Join LATINOVA!" and the blue wave */
          } /* between "Join LATINOVA!" and the blue wave */
          var oldM = $(".evp-music"); if (oldM) { var oa = oldM.querySelector("audio"); if (oa) oa.pause(); oldM.remove(); }
          {
            var mu = document.createElement("div"); mu.className = "evp-music";
            mu.innerHTML = '<a class="evp-btn" href="contact.html?topic=partnership' + (preview ? "&preview=1" : "") + '">' + esc(t("Become a partner")) + '</a>' +
              '<div class="evp-mctl" role="group" aria-label="' + esc(t("LATINOVA music")) + '"><audio preload="none" src="' + LI("assets/editorial/video/latinova-spot.m4a?v=20261214a") + '"></audio>' +
              [["play", "\u25B6", "Play"], ["pause", "\u275A\u275A", "Pause"], ["stop", "\u25A0", "Stop"]].map(function (k) { return '<button type="button" data-mc="' + k[0] + '"><i aria-hidden="true">' + k[1] + "</i><span>" + esc(t(k[2])) + "</span></button>"; }).join("") + "</div>";
            var au = mu.querySelector("audio");
            mu.querySelector(".evp-mctl").onclick = function (e) { var b = e.target.closest("button"); if (!b) return; var a = b.getAttribute("data-mc"); if (a === "play") { au.play(); } else if (a === "pause") { au.pause(); } else { au.pause(); au.currentTime = 0; } };
            var mast = $(".mast"); if (mast) { mast.insertBefore(mu, mast.querySelector(".tools")); } else { var viewEl = $('.view[data-view="event"]') || headSec.parentNode; viewEl.appendChild(mu); }
          }
        }
        if (ev.stripOnly) { headSec.classList.add("evp-sronly"); var bodySec = $(".ev-body"); if (bodySec) bodySec.hidden = true; }
      }
    }
    if (ev.status === "provisional") {
      var nf = document.createElement("p"); nf.className = "evp-notice"; nf.setAttribute("role", "note");
      nf.innerHTML = "<b>" + esc(t("Date provisional")) + "</b> " + esc(t("The date of this event is provisional and may still change. We will confirm it as soon as possible."));
      var firstEl = $(".evp-banner") || titleEl.closest("section"); firstEl.parentNode.insertBefore(nf, firstEl);
    }
    var ticket;
    if (past) ticket = '<p class="ev-flag">' + esc(t("This event has taken place.")) + "</p>";
    else if (ev.status === "cancelled") ticket = '<p class="ev-flag">' + esc(t("This event has been cancelled.")) + "</p>";
    else if (ev.status === "sold-out") ticket = '<span class="go dark" aria-disabled="true">' + esc(t("Sold out")) + "</span>";
    else if (ev.ticketUrl) ticket = '<a class="go" href="' + esc(ev.ticketUrl) + '" target="_blank" rel="noopener">' + esc(t("Get tickets")) + '</a>';
    else ticket = ev.status === "coming-soon" ? '<span class="go dark" aria-disabled="true">' + esc(t("Tickets coming soon")) + "</span>" : "";
    var note = function (s) { return '<p class="ev-note">' + esc(t(s)) + "</p>"; };
    var h = function (s) { return '<h2 class="ev-h">' + esc(t(s)) + "</h2>"; };
    var fact = function (k, v) { return '<li><span class="label">' + esc(t(k)) + "</span><span>" + v + "</span></li>"; };
    var maps = function (q) { return "https://www.google.com/maps/" + q; };
    var showJoin = !!(ev.join && !past && ev.status !== "cancelled");
    var facts = [];
    if (d) facts.push(fact("Date", esc(longDate(d)) + (ev.status === "provisional" ? '<small class="evp-sub">' + esc(t("(date provisional)")) + "</small>" : "")));
    if (time) facts.push(fact("Time", esc(time)));
    var loc = [ev.venue, [ev.city, ev.country].filter(Boolean).join(", ")].filter(Boolean);
    facts.push(fact("Location", loc.length ? "<b>" + esc(loc[0]) + "</b>" + (ev.address ? '<small class="evp-sub">' + esc(ev.address) + "</small>" : "") + (loc[1] ? '<small class="evp-sub">' + esc(loc[1]) + "</small>" : "") : esc(t("Location to be announced"))));
    if (ev.price) facts.push(fact("Price", esc(ev.price)));
    if (!(ev.practical && ev.practical.length) && !ev.hidePractical) facts.push(fact("Practical information", esc(t("To be announced"))));
    var paras = ev.description ? ev.description.split(/\n\s*\n/) : [];
    var aboutHtml = paras.length && !(ev.strip && ev.stripText) ? '<div class="evp-about">' + h(ev.descTitle || "About this event") + '<div class="ev-desc">' +
      paras.map(function (x, i) { return i === 0 && showJoin ? '<p class="evp-lead">' + esc(t(x)) + "</p>" : "<p>" + esc(t(x)) + "</p>"; }).join("") + "</div></div>" : "";
    var way = wayUrl(ev) ? '<a class="evp-btn evp-btn-line" rel="noopener" href="' + wayUrl(ev) + '">' + esc(t("Show me the way")) + "</a>" : "";
    var tk = ticket ? ticket.replace('class="go dark"', 'class="evp-btn evp-off"').replace('class="go"', 'class="evp-btn"') : "";
    detail.innerHTML =
      '<div class="evp-top' + (ev.hidePoster ? " evp-nopost" : "") + '">' + (ev.hidePoster ? "" : '<figure class="evp-poster' + (ev.flyer ? " flyer" : "") + '">' + (ev.image ? media(ev, true).replace("<img ", '<img tabindex="0" role="button" aria-haspopup="dialog" aria-label="' + esc(t("Enlarge photo")) + '" data-zoom ') : media(ev, true)) + "</figure>") +
      '<div class="evp-info"><ul class="evp-facts">' + facts.join("") + "</ul>" + aboutHtml +
      (ev.program && ev.program.length ? h("Programme") + '<ol class="program">' + ev.program.map(function (x) { return "<li>" + (x.time ? "<b>" + esc(x.time) + "</b> " : "") + "<span>" + esc(t(x.title || "")) + "</span></li>"; }).join("") + "</ol>" : "") +
      (ev.lineup && ev.lineup.length ? h("Artists & participants") + '<ul class="ev-lineup">' + ev.lineup.map(function (l) { return "<li>" + esc(l) + "</li>"; }).join("") + "</ul>" : "") +
      (ev.practical && ev.practical.length ? h("Practical information") + '<ul class="practical">' + [].concat(ev.practical).map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>" : "") +
      ((tk || way) ? '<div class="evp-actions">' + tk + way + "</div>" : "") + "</div></div>" +
      (showJoin ? joinBlock() : "") +
      (ev.gallery && ev.gallery.length ? '<div class="ev-gallery">' + ev.gallery.map(function (g) { return '<img src="' + esc(g) + '" alt="' + esc(ev.title) + '" loading="lazy" tabindex="0" role="button" aria-haspopup="dialog" data-zoom>'; }).join("") + "</div>" : "");
  }
  if (detail) {
    detail.addEventListener("click", function (e) {
      var nb = e.target.closest("[data-native]"), cb = e.target.closest("[data-copy]"), ib = e.target.closest("[data-ics]"), z = e.target.closest("[data-zoom]");
      var text = ev.title + (ev.date ? " – " + longDate(parseDate(ev.date)) : "") + (ev.city ? ", " + ev.city : "");
      if (nb) navigator.share({ title: ev.title, text: text, url: url }).catch(function () {});
      if (cb) (navigator.clipboard ? navigator.clipboard.writeText(url) : Promise.reject()).then(function () { cb.textContent = t("Link copied ✓"); }, function () { cb.textContent = url; });
      if (ib) ics();
      if (z) zoom(z);
    });
    detail.addEventListener("keydown", function (e) { var z = e.target.closest("[data-zoom]"); if (z && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); zoom(z); } });
  }
  function zoom(img) { var dlg = $("#zoom"); if (!dlg) return; var big = $("img", dlg); big.src = img.src; big.alt = img.alt; dlg.showModal(); }
  function ics() {
    var d = parseDate(ev.date), p = function (n) { return ("0" + n).slice(-2); };
    var place = [ev.venue, ev.address, ev.city, ev.country].filter(Boolean).join(", ");
    var ds = ev.date.replace(/-/g, ""), st = (ev.start && /^\d\d:\d\d$/.test(ev.start)) ? ev.start.replace(":", "") + "00" : null;
    var lines = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//VAIGA//Events//EN", "BEGIN:VEVENT", "UID:" + ev.id + "@vaiga.eu", "DTSTAMP:" + new Date().toISOString().replace(/[-:]/g, "").slice(0, 15) + "Z"];
    if (st) {
      lines.push("DTSTART:" + ds + "T" + st);
      if (ev.end && /^\d\d:\d\d$/.test(ev.end)) {
        var e2 = new Date(d); if (ev.end <= ev.start) e2.setDate(e2.getDate() + 1);
        lines.push("DTEND:" + e2.getFullYear() + p(e2.getMonth() + 1) + p(e2.getDate()) + "T" + ev.end.replace(":", "") + "00");
      }
    } else { var n = new Date(d); n.setDate(n.getDate() + 1); lines.push("DTSTART;VALUE=DATE:" + ds, "DTEND;VALUE=DATE:" + n.getFullYear() + p(n.getMonth() + 1) + p(n.getDate())); }
    var clean = function (s) { return String(s || "").replace(/[\;,]/g, "\\$&").replace(/\n/g, "\\n"); };
    lines.push("SUMMARY:" + clean(ev.title), "LOCATION:" + clean(place), "DESCRIPTION:" + clean((ev.description || "") + "\n" + url), "URL:" + url, "END:VEVENT", "END:VCALENDAR");
    var a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([lines.join("\r\n")], { type: "text/calendar" }));
    a.download = ev.id + ".ics"; document.body.appendChild(a); a.click(); a.remove();
  }

  /* ---------- (re)draw everything for the current language ---------- */
  function render() {
    var stored = ""; try { stored = localStorage.getItem("vaiga-lang") || ""; } catch (e) {}
    var i = CODES.indexOf(window.VAIGA_LANG || stored); lang = i < 0 ? 0 : i;
    staticTexts();
    var pb = $("#ev-preview"); if (pb) pb.textContent = t("PREVIEW MODE – placeholder events are shown to demonstrate the layout. They are not real. Remove ?preview=1 from the address to see the real site.");
    if (box) { drawList(); }
    if (detail) drawDetail();
  }
  render();
  $$("[data-lang]").forEach(function (b) { b.addEventListener("click", render); });
  /* Latinova: laptop online, telefoon/tablet nog niet (wacht op goedkeuring): opnieuw tekenen als de breedte de 1000 px-grens over gaat */
  if (window.matchMedia) { var lrd = function () { if (ev && (ev.laptopOnline || ev.phoneOnline)) render(); }; ["(min-width:1000px)", "(max-width:700px)"].forEach(function (q) { var m = window.matchMedia(q); if (m.addEventListener) m.addEventListener("change", lrd); }); }
})();
