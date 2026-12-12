/* VAIGA v5 preview: language, menu, event cards, reveal. PT/ES/NL written by Claude: native check needed. */
(function () {
  "use strict";
  var D = { /* key: [pt, es, nl] */
    skip:["Saltar para o conteúdo","Saltar al contenido","Naar de inhoud"],menu:["Menu","Menú","Menu"],
    nEvents:["Eventos","Eventos","Evenementen"],nCreate:["O que criamos","Lo que creamos","Wat we maken"],nBeyond:["Para além do habitual","Más allá de lo habitual","Voorbij het gewone"],nWork:["Trabalhe com a VAIGA","Trabaja con VAIGA","Werk met VAIGA"],nAbout:["Sobre","Sobre nosotros","Over ons"],nContact:["Contacto","Contacto","Contact"],
    kick:["Eventos · Experiências · Descoberta","Eventos · Experiencias · Descubrimiento","Evenementen · Ervaringen · Ontdekking"],
    h1a:["Criamos","Creamos","Wij maken"],h1b:["experiências.","experiencias.","ervaringen."],
    sub:["Música. Cultura. Pessoas. Descoberta.","Música. Cultura. Personas. Descubrimiento.","Muziek. Cultuur. Mensen. Ontdekking."],
    intro:["Lugares diferentes. Pessoas diferentes. Uma experiência partilhada.","Lugares distintos. Personas distintas. Una experiencia compartida.","Andere plekken. Andere mensen. Eén gedeelde ervaring."],
    cta1:["Descobrir eventos","Descubrir eventos","Ontdek events"],cta2:["Trabalhe com a VAIGA","Trabaja con VAIGA","Werk met VAIGA"],
    lets:["Vamos! Vamos celebrar.","¡Vamos! Vamos a celebrar.","Let’s go, laten we vieren."],
    evL:["Próximos eventos","Próximos eventos","Aankomende events"],evH:["Datas para reservar.","Fechas para reservar.","Data om vrij te houden."],evAll:["Todos os eventos","Todos los eventos","Alle events"],
    crL:["O que criamos","Lo que creamos","Wat we maken"],crH:["O que criamos.","Lo que creamos.","Wat we maken."],
    c1:["Música e espetáculos ao vivo","Música y actuaciones en directo","Muziek & live optredens"],c1t:["Concertos, sessões de vinil e noites de dança.","Conciertos, sesiones de vinilo y noches de baile.","Concerten, vinylsessies en dansavonden."],
    c2:["Cultura e artes","Cultura y artes","Cultuur & kunst"],c2t:["Momentos em que a arte e as pessoas se encontram.","Momentos donde el arte y las personas se encuentran.","Momenten waar kunst en mensen elkaar ontmoeten."],
    c3:["Experiências gastronómicas","Experiencias gastronómicas","Eten & culinaire ervaringen"],c3t:["Mesas compridas e sabores para partilhar.","Mesas largas y sabores para compartir.","Lange tafels en smaken om te delen."],
    c4:["Festivais e encontros","Festivales y encuentros","Festivals & bijeenkomsten"],c4t:["De um café a um festival completo.","De un café a un festival completo.","Van een café-avond tot een heel festival."],
    c5:["Locais únicos e descoberta","Lugares únicos y descubrimiento","Unieke plekken & ontdekking"],c5t:["Lugares, pessoas e ideias que vale a pena descobrir.","Lugares, personas e ideas que merece la pena descubrir.","Plekken, mensen en ideeën die het ontdekken waard zijn."],
    byL:["Olhamos para além do óbvio","Miramos más allá de lo obvio","Wij kijken voorbij het voor de hand liggende"],byH:["Para além do habitual.","Más allá de lo habitual.","Voorbij het gewone."],
    byP:["Um café no porto, uma muralha, um pátio, um salão de bairro. O lugar não define a VAIGA. A experiência, sim.","Un café en el puerto, una muralla, un patio, un salón de barrio. El lugar no define a VAIGA. La experiencia, sí.","Een café aan de haven, een stadsmuur, een binnenplaats, een buurthuis. De plek bepaalt VAIGA niet. De ervaring wel."],
    by1:["Locais especiais","Lugares especiales","Bijzondere locaties"],by2:["Colaborações inesperadas","Colaboraciones inesperadas","Onverwachte samenwerkingen"],by3:["Conceitos originais","Conceptos originales","Originele concepten"],
    photo:["Foto necessária: um local surpreendente","Foto necesaria: un lugar sorprendente","Foto nodig: een verrassende locatie"],
    wkL:["Trabalhe com a VAIGA","Trabaja con VAIGA","Werk met VAIGA"],wkH:["Tem um lugar, um talento ou uma ideia?","¿Tienes un lugar, un talento o una idea?","Heb je een plek, een talent of een idee?"],
    wkP:["A VAIGA está aberta a novas ideias e colaborações. Vamos ver o que podemos criar juntos.","VAIGA está abierta a nuevas ideas y colaboraciones. Veamos qué podemos crear juntos.","VAIGA staat open voor nieuwe ideeën en samenwerkingen. Laten we ontdekken wat we samen kunnen maken."],
    w1:["Locais e restauração","Locales y hostelería","Locaties & horeca"],w1t:["Tem um espaço e quer receber um evento.","Tienes un lugar y quieres acoger un evento.","Je hebt een plek en wilt er een evenement organiseren."],
    w2:["Artistas e músicos","Artistas y músicos","Artiesten & muzikanten"],w2t:["Toca, canta ou atua e quer um palco.","Tocas, cantas o actúas y quieres un escenario.","Je speelt, zingt of treedt op en zoekt een podium."],
    w3:["Municípios e organizações culturais","Municipios y organizaciones culturales","Gemeenten & culturele organisaties"],w3t:["Quer levar um evento à sua comunidade.","Quieres llevar un evento a tu comunidad.","Je wilt een evenement naar je gemeenschap brengen."],
    w4:["Patrocinadores e parceiros comerciais","Patrocinadores y socios comerciales","Sponsors & commerciële partners"],w4t:["Quer a sua marca ao lado de uma boa noite.","Quieres tu marca junto a una buena noche.","Je wilt je merk verbinden aan een goede avond."],
    w5:["Outros organizadores","Otros organizadores","Andere organisatoren"],w5t:["Também organiza e quer unir forças.","También organizas y quieres unir fuerzas.","Je organiseert zelf ook en wilt de handen ineenslaan."],
    wkB1:["Trabalhe com a VAIGA","Trabaja con VAIGA","Werk met VAIGA"],wkB2:["Fale connosco","Ponte en contacto","Neem contact op"],
    abL:["Sobre a VAIGA","Sobre VAIGA","Over VAIGA"],abH:["Começou com o gosto por boas noites.","Empezó con el amor por las buenas noches.","Het begon met liefde voor goede avonden."],
    abP1:["Daquelas em que desconhecidos acabam sentados à mesma mesa. A VAIGA une pessoas através da música, da cultura e da comida, e procura lugares, pessoas e ideias que valha a pena descobrir.","De esas en las que desconocidos acaban en la misma mesa. VAIGA reúne a las personas con música, cultura y comida, y busca lugares, personas e ideas que merece la pena descubrir.","Van die avonden waarop onbekenden aan dezelfde tafel belanden. VAIGA brengt mensen samen met muziek, cultuur en eten, en zoekt plekken, mensen en ideeën die het ontdekken waard zijn."],
    abP2:["Venha como é. Eventos onde todos são bem-vindos.","Ven como eres. Eventos donde todos son bienvenidos.","Kom zoals je bent. Events waar iedereen welkom is."],
    sign:["VAIGA! Vamos, vamos celebrar.","¡VAIGA! Vamos, vamos a celebrar.","VAIGA! Let’s go, let’s celebrate."],abB:["Mais sobre nós","Más sobre nosotros","Meer over ons"],
    fTag:["Eventos, Experiências e Descoberta.","Eventos, Experiencias y Descubrimiento.","Events, Experiences & Discovery."],fC:["Contacto","Contacto","Contact"],fForm:["Formulário de contacto","Formulario de contacto","Contactformulier"],
    fCo:["Colaborações","Colaboraciones","Samenwerkingen"],fPart:["Os nossos parceiros","Nuestros socios","Onze partners"],fPlan:["Organize a sua festa","Organiza tu fiesta","Plan je feest"],fL:["Legal","Legal","Juridisch"],
    fFine:["Olhamos para além do óbvio.","Miramos más allá de lo obvio.","Wij kijken voorbij het voor de hand liggende."],
    abVai:["Em português: põe-te a caminho.","En portugués significa «ve».","Portugees voor ‘ga’."],abGa:["Em neerlandês quer dizer “vai”.","En neerlandés significa «ve».","Gewoon Nederlands: kom in beweging."],abGo:["Junta os dois e tens: bora lá!","Júntalos y tienes: ¡vamos!","Zet ze achter elkaar en je krijgt: kom, we gaan!"],
    nmL:["O nome","El nombre","De naam"],
    tba:["Local a anunciar","Lugar por anunciar","Locatie volgt"]
  };
  var CODES = ["en","pt","es","nl"], LOC = ["en-GB","pt-PT","es-ES","nl-NL"], cur = 0;
  try { cur = Math.max(0, CODES.indexOf((localStorage.getItem("vaiga-lang") || "en").slice(0, 2))); } catch (e) {}
  var en = {}; [].forEach.call(document.querySelectorAll("[data-i]"), function (n) { en[n.getAttribute("data-i")] = n.innerHTML; });
  function t(k) { return cur && D[k] ? D[k][cur - 1] : (en[k] || ""); }
  function apply() {
    document.documentElement.lang = CODES[cur];
    [].forEach.call(document.querySelectorAll("[data-i]"), function (n) { var k = n.getAttribute("data-i"); if (cur && D[k]) n.textContent = D[k][cur - 1]; else if (en[k] != null) n.innerHTML = en[k]; });
    [].forEach.call(document.querySelectorAll(".lang button"), function (b) { b.setAttribute("aria-pressed", String(+b.getAttribute("data-l") === cur)); });
    cards();
  }
  [].forEach.call(document.querySelectorAll(".lang button"), function (b) { b.addEventListener("click", function () { cur = +b.getAttribute("data-l"); try { localStorage.setItem("vaiga-lang", CODES[cur]); } catch (e) {} apply(); }); });
  /* menu */
  var bg = document.querySelector(".burger"), dr = document.getElementById("drawer");
  bg.addEventListener("click", function () { var o = dr.classList.toggle("on"); bg.setAttribute("aria-expanded", String(o)); });
  dr.addEventListener("click", function (e) { if (e.target.tagName === "A") { dr.classList.remove("on"); bg.setAttribute("aria-expanded", "false"); } });
  /* events: from assets/data/events.js, so new events appear by themselves (first 2 Festa Retro dates + every other event) */
  function parse(s) { var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s || ""); return m ? new Date(+m[1], +m[2] - 1, +m[3]) : null; }
  function cards() {
    var host = document.getElementById("evlist"), today = new Date(); today.setHours(0, 0, 0, 0); var retro = 0;
    var list = (window.VAIGA_EVENTS || []).filter(function (e) { var d = parse(e.date); return d && d >= today && e.status !== "cancelled" && e.image && !e.placeholder; })
      .sort(function (a, b) { return a.date.localeCompare(b.date); })
      .filter(function (e) { if (e.category !== "retro") return true; return ++retro <= 2; }).slice(0, 3);
    host.innerHTML = "";
    list.forEach(function (e) {
      var d = parse(e.date), a = document.createElement("a"); a.className = "ev rev in"; a.href = e.url || "event.html?e=" + encodeURIComponent(e.id);
      var day = d.getDate(), mon = d.toLocaleDateString(LOC[cur], { month: "short" }).replace(".", "").toUpperCase();
      var place = e.venue ? e.venue + (e.city ? " · " + e.city : "") : t("tba") || "Location to be announced";
      if (!e.venue && !cur) place = "Location to be announced";
      a.innerHTML = '<div class="ph"><img loading="lazy" alt=""><span class="dt"><b></b><i></i></span></div><div class="tx"><h3></h3><p></p></div>';
      var im = a.querySelector("img"); im.src = e.image; im.alt = "Poster: " + e.title;
      a.querySelector("b").textContent = day; a.querySelector("i").textContent = mon + " " + d.getFullYear();
      a.querySelector("h3").textContent = e.title; a.querySelector("p").textContent = place; host.appendChild(a);
    });
  }
  /* reveal on scroll */
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add("in"); io.unobserve(x.target); } }); }, { threshold: .15 });
    [].forEach.call(document.querySelectorAll(".rev"), function (n) { io.observe(n); });
  } else [].forEach.call(document.querySelectorAll(".rev"), function (n) { n.classList.add("in"); });
  document.getElementById("theme").addEventListener("click", function () { var r = document.documentElement; if (r.dataset.theme === "cobalt") delete r.dataset.theme; else r.dataset.theme = "cobalt"; });
  apply();
})();
