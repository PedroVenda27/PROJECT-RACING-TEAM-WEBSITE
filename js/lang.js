/* =====================================================================
   LANG.JS — Internationalization (EN / PT)
   Load this AFTER data.js and BEFORE main.js
   ===================================================================== */

const TRANSLATIONS = {

  /* ─── ENGLISH ─── */
  en: {

    // Navbar
    "nav.home":             "Home",
    "nav.drivers":          "Drivers",
    "nav.garage":           "Garage",
    "nav.calendar":         "Calendar",
    "nav.sponsors":         "Sponsors",
    "nav.contact":          "Contact Us",
    "nav.calculator":       "RTP Tools",
    "nav.trophies":         "Trophies",

    // Hero (index.html)
    "hero.line1":           "RTP",
    "hero.line2":           "Racing",
    "hero.line3":           "Team Project",
    "hero.subtitle":        "Precision. Speed. Victory.",
    "hero.cta1":            "Discover More",
    "hero.cta2":            "Join the Team",

    // About (index.html)
    "about.tag":            "Who We Are",
    "about.title1":         "Born to Race.",
    "about.title2":         "Built to Win.",
    "about.p1":             "RTP Racing Team Project is a competitive sim racing team dedicated to pushing the boundaries of virtual motorsport. Founded by passionate racers, we compete across multiple platforms and series worldwide.",
    "about.p2_prefix":      "Our team combines cutting-edge setups, relentless practice, and pure racing instinct to deliver results on every track. From endurance events to sprint championships, we race with one goal \u2014",
    "about.p2_bold":        "victory",
    "about.cta":            "Get In Touch",
    "about.stat.founded":   "Founded",
    "about.stat.drivers":   "Drivers",
    "about.stat.individual":"Individual Titles",
    "about.stat.team":      "Team Titles",

    // Video (index.html)
    "video.tag":            "Watch Us Race",
    "video.title1":         "Feel the",
    "video.title2":         "Speed",

    // Drivers section (index.html)
    "drivers.tag":          "The Squad",
    "drivers.title1":       "Our",
    "drivers.title2":       "Drivers",
    "drivers.badge.month":     "⭐ Driver of the Month — November",
    "drivers.badge.community": "🤝 Community Driver of the Month — November",

    // Leagues section (index.html)
    "leagues.tag":          "Where We Compete",
    "leagues.title1":       "Our",
    "leagues.title2":       "Leagues",

    // Gallery (index.html)
    "gallery.tag":          "Moments on Track",
    "gallery.title1":       "Race",
    "gallery.title2":       "Gallery",

    // Sponsors (index.html)
    "sponsors.tag":         "Our Partners",
    "sponsors.title1":      "Proudly",
    "sponsors.title2":      "Supported By",
    "sponsors.cta_text":    "Interested in partnering with us?",
    "sponsors.cta_btn":     "Become a Sponsor",

    // Footer (all pages)
    "footer.desc":          "A competitive sim racing team dedicated to pushing the boundaries of virtual motorsport across multiple platforms worldwide.",
    "footer.links":         "Quick Links",
    "footer.follow":        "Follow Us",
    "footer.copy":          "RTP - Racing Team Project. All rights reserved.",
    "footer.tagline":       "Competitive sim racing at its finest.",

    // Garage page
    "garage.hero.title1":   "Our",
    "garage.hero.title2":   "Garage",
    "garage.hero.desc":     "Browse our full collection of race machines and road cars. Filter by group, competition, or search by manufacturer.",
    "garage.filters.show":  "Show Filters",
    "garage.filters.group": "Group",
    "garage.filters.all":   "All",
    "garage.filters.roadcar":"Others",
    "garage.filters.comp":  "Competition",
    "garage.filters.mfr":   "Manufacturer",
    "garage.filters.clear": "Clear Filters",
    "garage.filters.showing":"Showing",
    "garage.filters.cars":  "cars",
    "garage.empty.title":   "No cars found",
    "garage.empty.desc":    "Try adjusting your filters or search term.",

    // Contact page
    "contact.hero.title1":  "Get In",
    "contact.hero.title2":  "Touch",
    "contact.hero.desc":    "Whether you want to join the team, sponsor us, or just say hello \u2014 we'd love to hear from you.",
    "contact.connect1":     "Let's",
    "contact.connect2":     "Connect",
    "contact.connect.desc": "Fill out the form and we'll get back to you as soon as possible. You can also reach us directly via email.",
    "contact.email.label":  "Email",
    "contact.social.label": "Follow us online",
    "contact.social.list":  "YouTube \u00B7 X \u00B7 Instagram \u00B7 Discord",
    "contact.recruit.title":"Want to race with us?",
    "contact.recruit.desc": "We're always looking for fast, dedicated drivers to join our roster. Tell us about your sim racing experience!",
    "contact.form.name":    "Name",
    "contact.form.email":   "Email",
    "contact.form.subject": "Subject",
    "contact.form.message": "Message",
    "contact.form.send":    "Send Message",
    "contact.form.sending": "Sending...",

    // Calendar page
    "cal.hero.title1":      "Race",
    "cal.hero.title2":      "Calendar",
    "cal.hero.desc":        "Stay on top of every session, qualifying, and race. Our schedules are updated in real time.",
    "cal.tab0.title":       "Calendar",
    "cal.tab0.desc":        "Every race in a monthly calendar — filter by your name.",
    "cal.tab1.num":         "01",
    "cal.tab1.title":       "Races",
    "cal.tab1.desc":        "Official race events, sprint rounds, and endurance fixtures.",
    "cal.tab2.num":         "02",
    "cal.tab2.title":       "Practice & Events",
    "cal.tab2.desc":        "Team practice sessions, community events, and special broadcasts.",

    // Language toggle
    "lang.toggle":          "PT"
  },

  /* ─── PORTUGUESE ─── */
  pt: {

    // Navbar
    "nav.home":             "In\u00EDcio",
    "nav.drivers":          "Pilotos",
    "nav.garage":           "Garagem",
    "nav.calendar":         "Calend\u00E1rio",
    "nav.sponsors":         "Patrocinadores",
    "nav.contact":          "Contacto",
    "nav.calculator":       "Ferramentas RTP",
    "nav.trophies":         "Trof\u00E9us",

    // Hero (index.html)
    "hero.line1":           "RTP",
    "hero.line2":           "Racing",
    "hero.line3":           "Team Project",
    "hero.subtitle":        "Precis\u00E3o. Velocidade. Vit\u00F3ria.",
    "hero.cta1":            "Saber Mais",
    "hero.cta2":            "Junta-te \u00E0 Equipa",

    // About (index.html)
    "about.tag":            "Quem Somos",
    "about.title1":         "Nascidos para Correr.",
    "about.title2":         "Feitos para Vencer.",
    "about.p1":             "A RTP Racing Team Project \u00E9 uma equipa competitiva de sim racing dedicada a ultrapassar os limites do desporto motorizado virtual. Fundada por pilotos apaixonados, competimos em m\u00FAltiplas plataformas e campeonatos em todo o mundo.",
    "about.p2_prefix":      "A nossa equipa combina setups de ponta, treino incans\u00E1vel e instinto puro de corrida para alcan\u00E7ar resultados em todas as pistas. De provas de endurance a campeonatos de sprint, corremos com um \u00FAnico objetivo \u2014",
    "about.p2_bold":        "vit\u00F3ria",
    "about.cta":            "Fala Connosco",
    "about.stat.founded":   "Funda\u00E7\u00E3o",
    "about.stat.drivers":   "Pilotos",
    "about.stat.individual":"T\u00EDtulos Individuais",
    "about.stat.team":      "T\u00EDtulos de Equipa",

    // Video (index.html)
    "video.tag":            "V\u00EA-nos a Correr",
    "video.title1":         "Sente a",
    "video.title2":         "Velocidade",

    // Drivers section (index.html)
    "drivers.tag":          "A Equipa",
    "drivers.title1":       "Os Nossos",
    "drivers.title2":       "Pilotos",
    "drivers.badge.month":     "⭐ Piloto do Mês — Novembro",
    "drivers.badge.community": "🤝 Piloto da Comunidade do Mês — Novembro",

    // Leagues section (index.html)
    "leagues.tag":          "Onde Competimos",
    "leagues.title1":       "As Nossas",
    "leagues.title2":       "Ligas",

    // Gallery (index.html)
    "gallery.tag":          "Momentos em Pista",
    "gallery.title1":       "Galeria de",
    "gallery.title2":       "Corridas",

    // Sponsors (index.html)
    "sponsors.tag":         "Os Nossos Parceiros",
    "sponsors.title1":      "Orgulhosamente",
    "sponsors.title2":      "Apoiados Por",
    "sponsors.cta_text":    "Interessado em ser nosso parceiro?",
    "sponsors.cta_btn":     "Tornar-se Patrocinador",

    // Footer (all pages)
    "footer.desc":          "Uma equipa competitiva de sim racing dedicada a ultrapassar os limites do desporto motorizado virtual em m\u00FAltiplas plataformas em todo o mundo.",
    "footer.links":         "Links R\u00E1pidos",
    "footer.follow":        "Segue-nos",
    "footer.copy":          "RTP - Racing Team Project. Todos os direitos reservados.",
    "footer.tagline":       "Sim racing competitivo ao mais alto n\u00EDvel.",

    // Garage page
    "garage.hero.title1":   "A Nossa",
    "garage.hero.title2":   "Garagem",
    "garage.hero.desc":     "Explora a nossa cole\u00E7\u00E3o completa de m\u00E1quinas de corrida e carros de estrada. Filtra por grupo, competi\u00E7\u00E3o ou pesquisa por fabricante.",
    "garage.filters.show":  "Mostrar Filtros",
    "garage.filters.group": "Grupo",
    "garage.filters.all":   "Todos",
    "garage.filters.roadcar":"Others",
    "garage.filters.comp":  "Competi\u00E7\u00E3o",
    "garage.filters.mfr":   "Fabricante",
    "garage.filters.clear": "Limpar Filtros",
    "garage.filters.showing":"A mostrar",
    "garage.filters.cars":  "carros",
    "garage.empty.title":   "Nenhum carro encontrado",
    "garage.empty.desc":    "Tenta ajustar os filtros ou o termo de pesquisa.",

    // Contact page
    "contact.hero.title1":  "Entra em",
    "contact.hero.title2":  "Contacto",
    "contact.hero.desc":    "Quer te juntar \u00E0 equipa, patrocinar-nos ou simplesmente dizer ol\u00E1 \u2014 adorar\u00EDamos ouvir-te.",
    "contact.connect1":     "Vamos",
    "contact.connect2":     "Conectar",
    "contact.connect.desc": "Preenche o formul\u00E1rio e entraremos em contacto o mais breve poss\u00EDvel. Tamb\u00E9m nos podes contactar diretamente por email.",
    "contact.email.label":  "Email",
    "contact.social.label": "Segue-nos online",
    "contact.social.list":  "YouTube \u00B7 X \u00B7 Instagram \u00B7 Discord",
    "contact.recruit.title":"Queres correr connosco?",
    "contact.recruit.desc": "Estamos sempre \u00E0 procura de pilotos r\u00E1pidos e dedicados para se juntarem ao nosso plantel. Conta-nos a tua experi\u00EAncia em sim racing!",
    "contact.form.name":    "Nome",
    "contact.form.email":   "Email",
    "contact.form.subject": "Assunto",
    "contact.form.message": "Mensagem",
    "contact.form.send":    "Enviar Mensagem",
    "contact.form.sending": "A enviar...",

    // Calendar page
    "cal.hero.title1":      "Calend\u00E1rio",
    "cal.hero.title2":      "de Corridas",
    "cal.hero.desc":        "Acompanha todas as sess\u00F5es, qualifica\u00E7\u00F5es e corridas. Os nossos hor\u00E1rios s\u00E3o atualizados em tempo real.",
    "cal.tab0.title":       "Calend\u00E1rio",
    "cal.tab0.desc":        "Todas as corridas num calend\u00E1rio mensal \u2014 filtra pelo teu nome.",
    "cal.tab1.num":         "01",
    "cal.tab1.title":       "Corridas",
    "cal.tab1.desc":        "Eventos oficiais de corrida, rondas de sprint e provas de endurance.",
    "cal.tab2.num":         "02",
    "cal.tab2.title":       "Treinos e Eventos",
    "cal.tab2.desc":        "Sess\u00F5es de treino da equipa, eventos comunit\u00E1rios e transmiss\u00F5es especiais.",

    // Language toggle
    "lang.toggle":          "EN"
  }
};


/* ─── Language Engine ─── */

function getLang() {
  // 1. Check localStorage for saved preference
  const saved = localStorage.getItem('rp-lang');
  if (saved && TRANSLATIONS[saved]) return saved;

  // 2. Auto-detect from browser language
  const browserLang = navigator.language || (navigator.languages && navigator.languages[0]) || 'en';
  return browserLang.startsWith('pt') ? 'pt' : 'en';
}

function setLang(lang) {
  if (!TRANSLATIONS[lang]) return;
  localStorage.setItem('rp-lang', lang);

  // Update all elements with data-i18n attribute
  document.querySelectorAll('[data-i18n]').forEach(function(el) {
    var key = el.getAttribute('data-i18n');
    var text = TRANSLATIONS[lang][key];
    if (text === undefined) return;

    // Support translating attributes (e.g., placeholder)
    if (el.hasAttribute('data-i18n-attr')) {
      var attr = el.getAttribute('data-i18n-attr');
      el.setAttribute(attr, text);
    } else {
      el.textContent = text;
    }
  });

  // Update the toggle button display
  var toggleBtn = document.getElementById('lang-toggle');
  if (toggleBtn) {
    var flag = (lang === 'en') ? '\uD83C\uDDF5\uD83C\uDDF9' : '\uD83C\uDDEC\uD83C\uDDE7';
    var label = TRANSLATIONS[lang]['lang.toggle'];
    toggleBtn.innerHTML = flag + ' ' + label;
    toggleBtn.setAttribute('aria-label', 'Switch to ' + label);
  }

  // Update <html lang=""> attribute
  document.documentElement.lang = lang;

  // Notify listeners (e.g. dynamically-rendered content) that the language changed
  document.dispatchEvent(new CustomEvent('rtp:langchange', { detail: { lang: lang } }));
}

// Initialize language on page load
document.addEventListener('DOMContentLoaded', function() {
  var lang = getLang();
  setLang(lang);

  // Toggle button click handler
  var toggleBtn = document.getElementById('lang-toggle');
  if (toggleBtn) {
    toggleBtn.addEventListener('click', function() {
      var current = localStorage.getItem('rp-lang') || getLang();
      var next = (current === 'en') ? 'pt' : 'en';
      setLang(next);
    });
  }
});
