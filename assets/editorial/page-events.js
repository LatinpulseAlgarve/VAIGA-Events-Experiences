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
    "Date provisional": ["Data provisória", "Fecha provisional", "Datum onder voorbehoud"],
    "The date of this event is provisional and may still change. We will confirm it as soon as possible.": ["A data deste evento é provisória e ainda pode mudar. Confirmaremos assim que possível.", "La fecha de este evento es provisional y todavía puede cambiar. La confirmaremos lo antes posible.", "De datum van dit evenement is onder voorbehoud en kan nog wijzigen. We bevestigen hem zo snel mogelijk."],
    "LATINOVA – Ritmos do Mundo, 25 April 2027, Muralhas de Faro, Faro, Portugal. Live music, Latin flavours, culture market and experiences.": ["LATINOVA – Ritmos do Mundo, 25 de abril de 2027, Muralhas de Faro, Faro, Portugal. Música ao vivo, sabores latinos, mercado de cultura e experiências.", "LATINOVA – Ritmos do Mundo, 25 de abril de 2027, Muralhas de Faro, Faro, Portugal. Música en vivo, sabores latinos, mercado de cultura y experiencias.", "LATINOVA – Ritmos do Mundo, 25 april 2027, Muralhas de Faro, Faro, Portugal. Live muziek, Latijnse smaken, cultuurmarkt en belevenissen."],
    "What is LATINOVA?": ["O que é o LATINOVA?", "¿Qué es LATINOVA?", "Wat is LATINOVA?"],
    "A little Latin spirit. A lot of music, culture and good company.": ["Um pouco de espírito latino. Muita música, cultura e boa companhia.", "Un poco de espíritu latino. Mucha música, cultura y buena compañía.", "Een vleugje Latijns gevoel. Veel muziek, cultuur en goed gezelschap."],
    "LATINOVA is a celebration of Latin culture, right in the heart of Faro. A place to enjoy great music, discover new flavours, feel the rhythm, meet interesting people and simply have a good time.": ["O LATINOVA é uma celebração da cultura latina, mesmo no coração de Faro. Um lugar para ouvir boa música, descobrir novos sabores, sentir o ritmo, conhecer pessoas interessantes e simplesmente passar um bom momento.", "LATINOVA es una celebración de la cultura latina, en pleno corazón de Faro. Un lugar para disfrutar de buena música, descubrir nuevos sabores, sentir el ritmo, conocer a gente interesante y pasarlo bien.", "LATINOVA is een viering van de Latijnse cultuur, midden in het hart van Faro. Een plek om te genieten van goede muziek, nieuwe smaken te ontdekken, het ritme te voelen, interessante mensen te ontmoeten en gewoon een fijne tijd te hebben."],
    "Expect live music, dance, authentic Latin food, art, lifestyle and plenty of opportunities to connect. Whether you come for the music, the atmosphere, the food or just to see what's happening, there's something to enjoy.": ["Espere música ao vivo, dança, comida latina autêntica, arte, lifestyle e muitas oportunidades para criar ligações. Quer venha pela música, pelo ambiente, pela comida ou só para ver o que se passa, há algo para desfrutar.", "Espera música en vivo, baile, auténtica comida latina, arte, estilo de vida y muchas oportunidades para conectar. Vengas por la música, el ambiente, la comida o simplemente para ver qué pasa, hay algo para disfrutar.", "Verwacht live muziek, dans, authentiek Latijns eten, kunst, lifestyle en volop kansen om mensen te ontmoeten. Of je nu komt voor de muziek, de sfeer, het eten of gewoon om te zien wat er gebeurt: er is voor ieder wat te genieten."],
    "But LATINOVA is also about the people who make things happen. Musicians, DJs, performers, food creators, independent businesses and creative entrepreneurs all get the chance to show what they do, share their passion and meet new audiences.": ["Mas o LATINOVA é também sobre as pessoas que fazem as coisas acontecer. Músicos, DJs, artistas, criadores gastronómicos, negócios independentes e empreendedores criativos têm todos a oportunidade de mostrar o que fazem, partilhar a sua paixão e conhecer novos públicos.", "Pero LATINOVA también trata de las personas que hacen que las cosas sucedan. Músicos, DJs, artistas, creadores gastronómicos, negocios independientes y emprendedores creativos tienen la oportunidad de mostrar lo que hacen, compartir su pasión y llegar a nuevos públicos.", "Maar LATINOVA gaat ook over de mensen die dingen laten gebeuren. Muzikanten, DJ's, performers, foodmakers, zelfstandige ondernemers en creatieve ondernemers krijgen allemaal de kans om te laten zien wat ze doen, hun passie te delen en nieuw publiek te ontmoeten."],
    "And the best part? You don't need to know how to dance, speak Spanish or be part of the Latin scene. Just come as you are. Bring your curiosity, your friends and your good mood. Everyone is welcome.": ["E a melhor parte? Não precisa de saber dançar, falar espanhol nem fazer parte da cena latina. Venha tal como é. Traga a sua curiosidade, os seus amigos e a sua boa disposição. Todos são bem-vindos.", "¿Y lo mejor? No hace falta saber bailar, hablar español ni formar parte de la escena latina. Ven tal como eres. Trae tu curiosidad, a tus amigos y tu buen humor. Todo el mundo es bienvenido.", "En het mooiste? Je hoeft niet te kunnen dansen, geen Spaans te spreken en niet bij de Latijnse scene te horen. Kom gewoon zoals je bent. Neem je nieuwsgierigheid, je vrienden en je goede humeur mee. Iedereen is welkom."],
    "Feel the rhythm? Have something to share? Want to be part of LATINOVA?\nWe'd love to hear from you. Scroll down and tell us how you'd like to join!": ["Sente o ritmo? Tem algo para partilhar? Quer fazer parte do LATINOVA?\nGostaríamos de saber de si. Desça nesta página e diga-nos como gostaria de participar!", "¿Sientes el ritmo? ¿Tienes algo que compartir? ¿Quieres formar parte de LATINOVA?\nNos encantaría saber de ti. Baja y cuéntanos cómo te gustaría participar.", "Voel je het ritme? Heb je iets te delen? Wil je erbij zijn bij LATINOVA?\nWe horen graag van je. Scroll naar beneden en laat weten hoe je mee wilt doen!"],
    "Experience": ["Experiência", "Experiencia", "Beleving"],
    "Music · Food · Culture · Market": ["Música · Gastronomia · Cultura · Mercado", "Música · Gastronomía · Cultura · Mercado", "Muziek · Eten · Cultuur · Markt"],
    "LATINOVA celebrates Latin culture in the heart of Faro: great music, new flavours, interesting people and a good time.": ["O LATINOVA celebra a cultura latina no coração de Faro: boa música, novos sabores, pessoas interessantes e momentos bem passados.", "LATINOVA celebra la cultura latina en el corazón de Faro: buena música, nuevos sabores, gente interesante y un buen rato.", "LATINOVA viert de Latijnse cultuur in het hart van Faro: goede muziek, nieuwe smaken, interessante mensen en een fijne tijd."],
    "Expect live music, dance, authentic Latin food, art and lifestyle, with plenty of room to meet people. Come for the music, the food or simply to see what's happening.": ["Espere música ao vivo, dança, comida latina autêntica, arte e lifestyle, com muito espaço para conhecer pessoas. Venha pela música, pela comida ou apenas para ver o que se passa.", "Espera música en vivo, baile, auténtica comida latina, arte y estilo de vida, con mucho espacio para conocer gente. Ven por la música, por la comida o simplemente para ver qué pasa.", "Verwacht live muziek, dans, authentiek Latijns eten, kunst en lifestyle, met volop ruimte om mensen te ontmoeten. Kom voor de muziek, het eten of gewoon om te zien wat er gebeurt."],
    "LATINOVA is also about the people who make it happen. Musicians, DJs, performers, food creators, independent businesses and creative entrepreneurs can show what they do, share their passion and meet new audiences.": ["O LATINOVA é também sobre as pessoas que o fazem acontecer. Músicos, DJs, artistas, criadores gastronómicos, negócios independentes e empreendedores criativos podem mostrar o que fazem, partilhar a sua paixão e conhecer novos públicos.", "LATINOVA también trata de las personas que lo hacen posible. Músicos, DJs, artistas, creadores gastronómicos, negocios independientes y emprendedores creativos pueden mostrar lo que hacen, compartir su pasión y llegar a nuevos públicos.", "LATINOVA gaat ook over de mensen die het laten gebeuren. Muzikanten, DJ's, performers, foodmakers, zelfstandige en creatieve ondernemers kunnen laten zien wat ze doen, hun passie delen en nieuw publiek ontmoeten."],
    "You don't need to dance, speak Spanish or know the Latin scene. Just come as you are, with your curiosity, your friends and your good mood. Everyone is welcome.": ["Não precisa de saber dançar, falar espanhol nem conhecer a cena latina. Venha tal como é, com a sua curiosidade, os seus amigos e a sua boa disposição. Todos são bem-vindos.", "No hace falta saber bailar, hablar español ni conocer la escena latina. Ven tal como eres, con tu curiosidad, tus amigos y tu buen humor. Todo el mundo es bienvenido.", "Je hoeft niet te kunnen dansen, geen Spaans te spreken en de Latijnse scene niet te kennen. Kom gewoon zoals je bent, met je nieuwsgierigheid, je vrienden en je goede humeur. Iedereen is welkom."],
    "Live music, dance and rhythm to feel.": ["Música ao vivo, dança e ritmo para sentir.", "Música en directo, baile y ritmo para sentir.", "Live muziek, dans en ritme om te voelen."],
    "Authentic Latin food and new flavours to discover.": ["Comida latina autêntica e novos sabores para descobrir.", "Comida latina auténtica y nuevos sabores por descubrir.", "Authentiek Latijns eten en nieuwe smaken om te ontdekken."],
    "Art, lifestyle and independent businesses showing what they do.": ["Arte, estilo de vida e negócios independentes a mostrar o que fazem.", "Arte, estilo de vida y negocios independientes que muestran lo que hacen.", "Kunst, lifestyle en onafhankelijke ondernemers die laten zien wat ze doen."],
    "Interesting people, new connections and a good time.": ["Pessoas interessantes, novas ligações e bons momentos.", "Gente interesante, nuevas conexiones y buenos momentos.", "Interessante mensen, nieuwe contacten en een goede tijd."],
    "Discover LATINOVA": ["Descubra o LATINOVA", "Descubre LATINOVA", "Ontdek LATINOVA"],
    "Live Music": ["Música ao vivo", "Música en vivo", "Live muziek"],
    "Latin Flavours": ["Sabores latinos", "Sabores latinos", "Latijnse smaken"],
    "Culture Market": ["Mercado de cultura", "Mercado de cultura", "Cultuurmarkt"],
    "Experiences & More": ["Experiências e mais", "Experiencias y más", "Belevenissen en meer"],
    "Live music and dance in the heart of Faro.": ["Música ao vivo e dança no coração de Faro.", "Música en vivo y baile en el corazón de Faro.", "Live muziek en dans in het hart van Faro."],
    "Authentic Latin food and new flavours to discover.": ["Comida latina autêntica e novos sabores para descobrir.", "Auténtica comida latina y nuevos sabores por descubrir.", "Authentiek Latijns eten en nieuwe smaken om te ontdekken."],
    "Independent businesses and creative entrepreneurs show what they do.": ["Negócios independentes e empreendedores criativos mostram o que fazem.", "Negocios independientes y emprendedores creativos muestran lo que hacen.", "Zelfstandige en creatieve ondernemers laten zien wat ze doen."],
    "Art, lifestyle and plenty of ways to connect.": ["Arte, lifestyle e muitas formas de criar ligações.", "Arte, estilo de vida y muchas formas de conectar.", "Kunst, lifestyle en volop manieren om te ontmoeten."],
    "Let's make LATINOVA happen together": ["Vamos fazer o LATINOVA acontecer juntos", "Hagamos que LATINOVA suceda juntos", "Laten we LATINOVA samen laten gebeuren"],
    "Feel the rhythm? Have something to share? Tell us how you'd like to join.": ["Sente o ritmo? Tem algo para partilhar? Diga-nos como gostaria de participar.", "¿Sientes el ritmo? ¿Tienes algo que compartir? Cuéntanos cómo te gustaría participar.", "Voel je het ritme? Heb je iets te delen? Laat weten hoe je mee wilt doen."],
    "Events where everyone is welcome.": ["Eventos onde todos são bem-vindos.", "Eventos donde todo el mundo es bienvenido.", "Evenementen waar iedereen welkom is."],
    "A celebration of Latin culture, music, food and people.": ["Uma celebração da cultura latina, da música, da gastronomia e das pessoas.", "Una celebración de la cultura latina, la música, la gastronomía y las personas.", "Een viering van Latijnse cultuur, muziek, eten en mensen."],
    "Be part of LATINOVA": ["Faça parte do LATINOVA", "Forma parte de LATINOVA", "Doe mee met LATINOVA"],
    "A meeting place for music, culture and good company.": ["Um ponto de encontro para música, cultura e boa companhia.", "Un lugar de encuentro para la música, la cultura y la buena compañía.", "Een ontmoetingsplek voor muziek, cultuur en goed gezelschap."],
    "LATINOVA brings together the flavours, rhythms and creativity of Latin culture in the historic heart of Faro.": ["O LATINOVA reúne os sabores, os ritmos e a criatividade da cultura latina no coração histórico de Faro.", "LATINOVA reúne los sabores, los ritmos y la creatividad de la cultura latina en el corazón histórico de Faro.", "LATINOVA brengt de smaken, ritmes en creativiteit van de Latijnse cultuur samen in het historische hart van Faro."],
    "Expect live music, great food, cultural products, inspiring encounters and a warm, open atmosphere.": ["Espere música ao vivo, boa comida, produtos culturais, encontros inspiradores e um ambiente caloroso e aberto.", "Espera música en vivo, buena comida, productos culturales, encuentros inspiradores y un ambiente cálido y abierto.", "Verwacht live muziek, heerlijk eten, culturele producten, inspirerende ontmoetingen en een warme, open sfeer."],
    "Everyone is welcome – with or without Latin experience.": ["Todos são bem-vindos – com ou sem experiência latina.", "Todo el mundo es bienvenido, con o sin experiencia latina.", "Iedereen is welkom – met of zonder Latijnse ervaring."],
    "From warm Latin rhythms to contemporary sounds. A diverse programme for a wide audience.": ["Dos ritmos latinos mais calorosos aos sons contemporâneos. Um programa diversificado para um público alargado.", "De cálidos ritmos latinos a sonidos contemporáneos. Un programa variado para un público amplio.", "Van warme Latijnse ritmes tot hedendaagse klanken. Een gevarieerd programma voor een breed publiek."],
    "Authentic dishes, fresh ingredients and culinary creations from Latin America and the Mediterranean.": ["Pratos autênticos, ingredientes frescos e criações culinárias da América Latina e do Mediterrâneo.", "Platos auténticos, ingredientes frescos y creaciones culinarias de América Latina y del Mediterráneo.", "Authentieke gerechten, verse ingrediënten en culinaire creaties uit Latijns-Amerika en het Middellandse Zeegebied."],
    "Handmade products, crafts, local brands and creative entrepreneurs with a Latin touch.": ["Produtos feitos à mão, artesanato, marcas locais e empreendedores criativos com um toque latino.", "Productos hechos a mano, artesanía, marcas locales y emprendedores creativos con un toque latino.", "Handgemaakte producten, ambachten, lokale merken en creatieve ondernemers met een Latijnse touch."],
    "Discover, participate and be surprised by cultural activities, workshops and other special experiences.": ["Descubra, participe e surpreenda-se com atividades culturais, workshops e outras experiências especiais.", "Descubre, participa y déjate sorprender por actividades culturales, talleres y otras experiencias especiales.", "Ontdek, doe mee en laat je verrassen door culturele activiteiten, workshops en andere bijzondere belevenissen."],
    "Make LATINOVA happen": ["Faça o LATINOVA acontecer", "Haz que LATINOVA suceda", "Laat LATINOVA gebeuren"],
    "There are many ways to contribute, participate and grow together.": ["Há muitas formas de contribuir, participar e crescer juntos.", "Hay muchas formas de contribuir, participar y crecer juntos.", "Er zijn veel manieren om bij te dragen, mee te doen en samen te groeien."],
    "Musicians & DJs": ["Músicos e DJs", "Músicos y DJs", "Muzikanten en DJ's"],
    "Bring your music to the LATINOVA stage.": ["Leve a sua música ao palco do LATINOVA.", "Lleva tu música al escenario de LATINOVA.", "Breng je muziek naar het LATINOVA-podium."],
    "Express interest": ["Manifeste interesse", "Muestra tu interés", "Toon interesse"],
    "Food & Drinks": ["Comida e bebida", "Comida y bebida", "Eten en drinken"],
    "Join with your restaurant, food truck or culinary concept.": ["Participe com o seu restaurante, food truck ou conceito culinário.", "Participa con tu restaurante, food truck o concepto culinario.", "Doe mee met je restaurant, foodtruck of culinair concept."],
    "Join as a vendor": ["Participe como vendedor", "Participa como vendedor", "Doe mee als verkoper"],
    "Market & Products": ["Mercado e produtos", "Mercado y productos", "Markt en producten"],
    "Show and sell your unique creations.": ["Mostre e venda as suas criações únicas.", "Muestra y vende tus creaciones únicas.", "Laat je unieke creaties zien en verkoop ze."],
    "Join as an exhibitor": ["Participe como expositor", "Participa como expositor", "Doe mee als standhouder"],
    "Sponsors & Partners": ["Patrocinadores e parceiros", "Patrocinadores y socios", "Sponsors en partners"],
    "Support LATINOVA and be part of an international cultural initiative.": ["Apoie o LATINOVA e faça parte de uma iniciativa cultural internacional.", "Apoya LATINOVA y forma parte de una iniciativa cultural internacional.", "Steun LATINOVA en maak deel uit van een internationaal cultureel initiatief."],
    "Explore partnership": ["Explore a parceria", "Explora la colaboración", "Bekijk samenwerking"],
    "Volunteers & Ideas": ["Voluntários e ideias", "Voluntarios e ideas", "Vrijwilligers en ideeën"],
    "Be part of the team or share your creative idea with us.": ["Faça parte da equipa ou partilhe connosco a sua ideia criativa.", "Forma parte del equipo o comparte con nosotros tu idea creativa.", "Word deel van het team of deel je creatieve idee met ons."],
    "Get involved": ["Envolva-se", "Participa", "Doe mee"],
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

  /* Festa Retro: the same flyer design as Latinova, built per date (date + location filled in) */
  function retroFlyer(e) {
    var d = parseDate(e.date), v = [e.venue, e.city].filter(Boolean);
    return '<span class="rf" role="img" aria-label="' + esc(e.title + ", " + longDate(d)) + '"><span class="rf-logo"></span>' +
      '<span class="rf-date"><b>' + d.getDate() + "</b><em>" + esc(fmt(d, { month: "long", year: "numeric" })) + '</em></span><span class="rf-day">' + esc(fmt(d, { weekday: "long" })) + "</span>" +
      '<span class="rf-title">Festa Retro</span><span class="rf-pic" style="background-image:url(' + esc(e.image) + ')"><img src="' + esc(e.image) + '" alt="" decoding="async"></span>' +
      '<span class="rf-green">80\u2019s &amp; 90\u2019s</span><span class="rf-tag">' + esc(t("Vinyl")) + " \u00b7 " + esc(t("Dance")) + " \u00b7 " + esc(t("Joy")) + "</span>" +
      '<span class="rf-place"><b>' + esc(v[0] || t("Location to be announced")) + "</b>" + (v[1] ? "<i>" + esc(v.slice(1).join(" \u00b7 ")) + "</i>" : "") + "</span>" +
      '<span class="rf-foot">LET\u2019S GO. LET\u2019S CELEBRATE.</span><span class="rf-url">VAIGA.EU</span></span>';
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
  function media(e, big) {
    if (e.image && e.category === "retro" && e.flyer && parseDate(e.date)) return retroFlyer(e);
    if (e.image && !e.flyer && parseDate(e.date)) return eventFlyer(e);
    return mediaImg(e, big);
  }
  function mediaImg(e, big) {
    if (e.image) return '<img' + (e.flyer && !big ? ' class="ev-pimg"' : "") + ' src="' + esc(big || e.flyer ? e.image : (e.imageSmall || e.image)) + '" alt="' + esc(e.title) + '" loading="' + (big ? "eager" : "lazy") + '" decoding="async" width="' + (e.flyer ? 640 : 800) + '" height="' + (e.flyer ? 640 : 600) + '">';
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
  function row(e) {
    return '<li><div class="ev-card event" aria-label="' + esc(e.title) + '"><div class="ev-info"></div><div class="ev-thumb' + (e.flyer ? " flyer" : "") + '">' + media(e, false) + "</div></div>" +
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
    if (!eventId && pm) eventId = pm[1];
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
  function joinBlock() {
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
    var item = function (x) {
      return '<li><svg class="evp-ic" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">' + ICONS[x[0]] + "</svg>" +
        '<h4 class="evp-cat">' + esc(t(x[1])) + '</h4><p class="evp-sayline">' + esc(t(x[2])) + "</p><p>" + esc(t(x[3])) + '</p><a class="evp-btn" href="contact.html?topic=' + x[5] + q + '">' + esc(t(x[4])) + "</a></li>";
    };
    var group = function (label, list, cls) { return '<div class="evp-group"><h3 class="evp-gl">' + esc(t(label)) + '</h3><ul class="evp-items ' + cls + '">' + list.map(item).join("") + "</ul></div>"; };
    return '<section class="evp-join" aria-labelledby="evp-join-h"><div class="evp-join-head"><div><h2 class="evp-join-h" id="evp-join-h">' + esc(t("LET'S MAKE LATINOVA HAPPEN TOGETHER!")) + '</h2>' +
      '<svg class="evp-swoosh" viewBox="0 0 300 14" aria-hidden="true" focusable="false"><path d="M3 10C70 3 170 2 297 8" fill="none" stroke="#70A83B" stroke-width="5" stroke-linecap="round"/></svg></div>' +
      '<div class="evp-join-intro"><p class="evp-join-sub">' + esc(t("Many talents. Many cultures. One meeting place.")) + "</p><p>" +
      esc(t("Whether you're an artist, musician, DJ, entrepreneur, food lover or simply have an idea to share, there's a place for you at LATINOVA.")) + "</p></div></div>" +
      group("On stage and at the market", onStage, "c4") + group("Behind the scenes", behind, "c3") + "</section>";
  }


  /* LATINOVA event page (ev.layout === "latinova"), built after the approved example: hero with artwork, facts row,
     intro, Discover, Make LATINOVA happen (5 columns), blue closing band. Artwork in assets/img/latinova/. */
  var LXI = {
    music: '<path d="M64 146V46l84-18v100"/><path d="M64 78l84-18"/><ellipse cx="46" cy="148" rx="22" ry="16"/><ellipse cx="130" cy="130" rx="22" ry="16"/>',
    food: '<path d="M24 138h152M36 138a64 64 0 0 1 128 0"/><path d="M100 74V58M90 58h20M16 160h168"/><path d="M62 108a40 40 0 0 1 26-22"/>',
    market: '<path d="M24 52h152l12 38c-9 12-21 12-30 0-9 12-21 12-30 0-9 12-21 12-30 0-9 12-21 12-30 0-9 12-21 12-30 0z"/><path d="M40 98v76M160 98v76M30 174h140M64 130h72v44H64z"/>',
    people: '<circle cx="100" cy="64" r="22"/><path d="M58 150a42 42 0 0 1 84 0z"/><circle cx="40" cy="92" r="15"/><path d="M8 156a32 30 0 0 1 36-30"/><circle cx="160" cy="92" r="15"/><path d="M192 156a32 30 0 0 1-36-30"/>'
  };
  var LX_BRUSH = '<svg class="lx-brush" viewBox="0 0 420 150" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path d="M8 40C60 14 150 22 230 12S370 10 412 30L402 62L414 98C350 128 270 118 200 130S70 138 10 118L22 80Z" fill="#F4C22B"/></svg>';
  var LX_LINE = '<svg class="lx-uline" viewBox="0 0 300 14" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path d="M3 10C70 3 170 2 297 8" fill="none" stroke="#6FB02C" stroke-width="6" stroke-linecap="round"/></svg>';
  function latinovaHtml(d, showJoin) {
    var dateAll = d ? fmt(d, { day: "numeric", month: "long", year: "numeric" }) : "";
    var dayN = d ? fmt(d, { day: "numeric" }) : "", monY = d ? fmt(d, { month: "long", year: "numeric" }) : "";
    var loc = [ev.venue, [ev.city, ev.country].filter(Boolean).join(", ")].filter(Boolean);
    var prov = ev.status === "provisional" ? '<small class="lx-prov">' + esc(t("(date provisional)")) + "</small>" : "";
    var alt = "LATINOVA – Ritmos do Mundo · " + dateAll + " · " + loc.join(" · ");
    var hero = '<section class="lx-hero"><img class="lx-header" src="assets/img/latinova/header-1920.webp" width="1920" height="600" alt="' + esc(alt) + '" fetchpriority="high"></section><div class="lx-tiles" aria-hidden="true"></div>';
    var practical = ev.practical && ev.practical.length ? [].concat(ev.practical).map(function (x) { return esc(t(x)); }).join(" · ") : esc(t("To be announced"));
    var facts = '<section class="lx-info"><div class="lx-info-in"><div class="lx-f lx-f-date"><span class="lx-fl">' + esc(t("Date")) + '</span><span class="lx-day">' + esc(dayN) + '</span><span class="lx-my"><b>' + esc(monY) + "</b>" + prov + "</span></div>" +
      '<div class="lx-f"><span class="lx-fl">' + esc(t("Location")) + "</span><b>" + esc(loc[0] || "") + "</b><span>" + esc(loc[1] || "") + "</span></div>" +
      '<div class="lx-f"><span class="lx-fl">' + esc(t("Practical information")) + "</span><b>" + practical + "</b></div>" +
      (showJoin ? '<a class="lx-cta" href="#lx-join">' + esc(t("Be part of LATINOVA")) + ' <span aria-hidden="true">→</span></a>' : "") + "</div></section>";
    var paras = ev.description ? ev.description.split(/\n\s*\n/) : [];
    var closing = paras.length > 5 ? (paras.pop(), "Feel the rhythm? Have something to share? Tell us how you'd like to join.") : "";
    var body = paras.slice(1).map(function (p) { return "<p>" + esc(t(p)) + "</p>"; }).join("");
    var intro = '<section class="lx-intro"><i class="lx-corner" aria-hidden="true"></i><div class="lx-intro-in"><div class="lx-intro-l"><h2 class="lx-what">' + LX_BRUSH + "<span>" + esc(t(ev.descTitle || "What is LATINOVA?")) + '</span></h2></div><div class="lx-intro-r"><p class="lx-lead">' +
      esc(t(paras[0] || "")) + '</p><div class="lx-body">' + body + "</div></div></div></section>";
    var disc = [["music", "Live Music", "Live music, dance and rhythm to feel.", "lx-p1"],
      ["food", "Latin Flavours", "Authentic Latin food and new flavours to discover.", "lx-p2"],
      ["market", "Culture Market", "Art, lifestyle and independent businesses showing what they do.", "lx-p3"],
      ["people", "Experiences & More", "Interesting people, new connections and a good time.", "lx-p4"]];
    var discover = '<section class="lx-discover"><div class="lx-disc-head"><h2 class="lx-h2"><span>' + esc(t("Discover LATINOVA")) + '</span></h2></div><ul class="lx-panels">' +
      disc.map(function (x, i) { return '<li class="' + x[3] + '"><svg class="lx-art" viewBox="0 0 200 200" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round" stroke-linejoin="round">' + LXI[x[0]] + '</svg><span class="lx-num" aria-hidden="true">0' + (i + 1) + "</span><h3>" + esc(t(x[1])) + "</h3><p>" + esc(t(x[2])) + "</p></li>"; }).join("") + "</ul></section>";
    return '<div class="lx">' + hero + facts + intro + discover + (showJoin ? lxJoin(closing) : "") + lxClose() + "</div>";
  }
  function lxJoin(closing) {
    var q = preview ? "&preview=1" : "";
    var onStage = [
      ["MUSICIAN", "Bring your music to LATINOVA", "Are you a singer, band or musician? We'd love to discover your sound.", "Express your interest", "lat_musician", "lx-c1"],
      ["DJ", "Bring your rhythm to LATINOVA", "Are you a DJ with a passion for Latin and international music? Get in touch.", "Express your interest", "lat_dj", "lx-c2"],
      ["FOOD & DRINKS", "Share your flavours", "Restaurants, food trucks, caterers and creative food concepts are welcome.", "Join as a food vendor", "lat_food", "lx-c3"],
      ["MARKET & PRODUCTS", "Show what you have to offer", "Handmade products, crafts, local brands and unique creations.", "Join as an exhibitor", "lat_market", "lx-c4"]
    ];
    var behind = [
      ["SPONSOR", "Let's create something together", "Support LATINOVA and become part of an international cultural initiative.", "Explore partnership", "lat_sponsor"],
      ["VOLUNTEER", "Be part of the team", "Meet new people, share the experience and help bring LATINOVA to life.", "Join our team", "lat_volunteer"],
      ["OTHER IDEAS", "Have something else in mind?", "We are open to creative ideas, cultural projects and unexpected collaborations.", "Tell us your idea", "lat_other"]
    ];
    var btn = function (x) { return '<a class="lx-btn" href="contact.html?topic=' + x[4] + q + '">' + esc(t(x[3])) + ' <span aria-hidden="true">→</span></a>'; };
    var stage = onStage.map(function (x) { return '<li class="' + x[5] + '"><span class="lx-tag">' + esc(t(x[0])) + '</span><div class="lx-it"><h4>' + esc(t(x[1])) + "</h4><p>" + esc(t(x[2])) + "</p>" + btn(x) + "</div></li>"; }).join("");
    var back = behind.map(function (x) { return '<li><span class="lx-tag2">' + esc(t(x[0])) + "</span><h4>" + esc(t(x[1])) + "</h4><p>" + esc(t(x[2])) + "</p>" + btn(x) + "</li>"; }).join("");
    return '<section class="lx-join" id="lx-join" aria-labelledby="lx-join-h"><div class="lx-join-in"><h2 class="lx-h2 lx-h2c" id="lx-join-h"><span>' + esc(t("LET'S MAKE LATINOVA HAPPEN TOGETHER!")) + '</span></h2><p class="lx-sub">' + esc(t("Many talents. Many cultures. One meeting place.")) + '</p><p class="lx-sub2">' +
      esc(t("Whether you're an artist, musician, DJ, entrepreneur, food lover or simply have an idea to share, there's a place for you at LATINOVA.")) + '</p><h3 class="lx-gl">' + esc(t("On stage and at the market")) + '</h3><ul class="lx-stage">' + stage + "</ul></div>" +
      '<div class="lx-back"><div class="lx-back-in"><h3 class="lx-gl lx-gl-w">' + esc(t("Behind the scenes")) + '</h3><ul class="lx-back-l">' + back + "</ul></div></div>" +
      (closing ? '<div class="lx-closing"><p>' + esc(t(closing)).replace(/\n/g, "<br>") + "</p></div>" : "") + "</section>";
  }
  function lxClose() {
    return '<section class="lx-foot"><div class="lx-tiles lx-tiles-w" aria-hidden="true"></div><div class="lx-foot-in">' +
      '<div class="lx-fl1"><img src="assets/img/logo-brand-reversed.svg" alt="VAIGA" width="170" height="45"><span>Events, Experiences &amp; Discovery</span></div>' +
      '<div class="lx-fl2"><p class="lx-q">' + esc(t("Events where everyone is welcome.")) + '</p><p class="lx-q2">VAIGA! Let’s go, let’s celebrate.</p></div>' +
      '<a class="lx-mail" href="mailto:info@vaiga.eu">info@vaiga.eu</a></div></section>';
  }

  function drawDetail() {
    var titleEl = $("[data-event-title]"), metaEl = $("[data-event-meta]"), back = $("[data-event-back]");
    if (back) back.textContent = t("Events");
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
    if (ev.banner && ev.layout !== "latinova") {
      var bf = document.createElement("figure"); bf.className = "evp-banner" + (ev.layout === "latinova" ? " lv-banner" : "");
      var bAlt = esc(t("LATINOVA – Ritmos do Mundo, 25 April 2027, Muralhas de Faro, Faro, Portugal. Live music, Latin flavours, culture market and experiences."));
      bf.innerHTML = '<img src="' + esc(ev.banner) + '" srcset="' + esc(ev.bannerTiny || ev.banner) + ' 600w, ' + esc(ev.bannerSmall || ev.banner) + ' 1086w, ' + esc(ev.banner) + ' 2172w" sizes="100vw" width="2172" height="724" alt="' + bAlt + '" fetchpriority="high" decoding="async">';
      var headSec = titleEl.closest("section"); headSec.parentNode.insertBefore(bf, headSec);
    }
    if (ev.status === "provisional") {
      var nf = document.createElement("p"); nf.className = "evp-notice"; nf.setAttribute("role", "note");
      nf.innerHTML = "<b>" + esc(t("Date provisional")) + "</b> " + esc(t("The date of this event is provisional and may still change. We will confirm it as soon as possible."));
      var firstEl = $(".evp-banner") || titleEl.closest("section"); firstEl.parentNode.insertBefore(nf, firstEl);
    }
    if (ev.layout === "latinova") { var hs = titleEl.closest("section"); if (hs) hs.classList.add("lv-sr"); }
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
    facts.push(fact("Location", loc.length ? "<b>" + esc(loc[0]) + "</b>" + (loc[1] ? '<small class="evp-sub">' + esc(loc[1]) + "</small>" : "") : esc(t("Location to be announced"))));
    if (ev.price) facts.push(fact("Price", esc(ev.price)));
    if (!(ev.practical && ev.practical.length)) facts.push(fact("Practical information", esc(t("To be announced"))));
    var paras = ev.description ? ev.description.split(/\n\s*\n/) : [];
    var aboutHtml = paras.length ? '<div class="evp-about">' + h(ev.descTitle || "About this event") + '<div class="ev-desc">' +
      paras.map(function (x, i) { return i === 0 && showJoin ? '<p class="evp-lead">' + esc(t(x)) + "</p>" : "<p>" + esc(t(x)) + "</p>"; }).join("") + "</div></div>" : "";
    var way = wayUrl(ev) ? '<a class="evp-btn evp-btn-line" rel="noopener" href="' + wayUrl(ev) + '">' + esc(t("Show me the way")) + "</a>" : "";
    var tk = ticket ? ticket.replace('class="go dark"', 'class="evp-btn evp-off"').replace('class="go"', 'class="evp-btn"') : "";
    if (ev.layout === "latinova") { detail.innerHTML = latinovaHtml(d, showJoin); return; }
    detail.innerHTML =
      '<div class="evp-top' + (ev.hidePoster ? " evp-nopost" : "") + '">' + (ev.hidePoster ? "" : '<figure class="evp-poster' + (ev.flyer ? " flyer" : "") + '">' + (ev.image ? media(ev, true).replace("<img ", '<img tabindex="0" role="button" aria-haspopup="dialog" aria-label="' + esc(t("Enlarge photo")) + '" data-zoom ') : media(ev, true)) + "</figure>") +
      '<div class="evp-info"><ul class="evp-facts">' + facts.join("") + "</ul>" + aboutHtml +
      (ev.program && ev.program.length ? h("Programme") + '<ol class="program">' + ev.program.map(function (x) { return "<li>" + (x.time ? "<b>" + esc(x.time) + "</b> " : "") + "<span>" + esc(x.title || "") + "</span></li>"; }).join("") + "</ol>" : "") +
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
})();
