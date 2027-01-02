/* =====================================================================
   DATA.JS — EDIT THIS FILE TO MANAGE DRIVERS, SPONSORS, LEAGUES & GALLERY
   =====================================================================
   
   HOW TO EDIT:
   • Each section below is a simple JavaScript array of objects.
   • To ADD an item: copy an existing object, paste it, and change the values.
   • To REMOVE an item: delete the entire { ... } block (including the comma).
   • Image paths are relative to the site root (e.g., "images/drivers/alex.jpg").
   • If you don't have an image yet, leave the path as "" and a placeholder will show.
   
   ===================================================================== */

const SITE_DATA = {

  /* ─────────────────────────────────────────────
     DRIVERS
     Fields: name, number, role (PSN ID), gtName (in-game display
     name shown in race results), nationality, series, image, flag
     ───────────────────────────────────────────── */
  /* ─────────────────────────────────────────────
     TITLES — trophy room (trofeus.html) and the home page counters.
     place: 1/2/3 · team: counts as a team title · individual: counts as an
     individual title · featured: shown in the main showcase (newest first wins)
     ───────────────────────────────────────────── */
  titles: [
    { comp: "Liga Endurance Brasil", detail: "Fase Final · Le Mans", place: 1, date: "Nov 2026", team: true, individual: false, featured: true,
      drivers: ["Wilson Barreto", "Rafael Agostinho", "Rui Silva", "Hugo Costa"], logo: "images/LIGA ENDURANCE/LIGA_ENDURANCE_LOGO.png", link: "standings-endurance.html",
      poster: "images/LIGA ENDURANCE/LIGA_ENDURANCE_CAMPEOES.png" },
    { comp: "5ª Liga BPF", detail: "Sala 6", place: 1, team: true, individual: true, drivers: ["Nuno Bravo"] },
    { comp: "WRT Daytona", detail: "", place: 1, team: true, individual: true, drivers: ["Sérgio Marques"], logo: "images/WRT_LOGO.jpg", link: "standings-wrtdaytona.html" },
    { comp: "WRT Fun Endurance", detail: "Spa", place: 1, team: true, individual: true, drivers: ["Elias Torres"], logo: "images/WRT_LOGO.jpg", link: "standings-wrtdaytona.html" },
    { comp: "2H LeMans Grid Masters", detail: "", place: 2, team: true, individual: false, drivers: ["João Ferreira"] },
    { comp: "WRT Daytona", detail: "", place: 2, team: true, individual: true, drivers: ["Wilson Barreto"], logo: "images/WRT_LOGO.jpg", link: "standings-wrtdaytona.html" },
    { comp: "WRT x Pitbox", detail: "Nürburgring", place: 2, team: true, individual: true, drivers: ["Rodrigo Marques"], logo: "images/WRT_LOGO.jpg", link: "standings-wrtdaytona.html" },
    { comp: "WRT Fun Endurance", detail: "Spa", place: 2, team: true, individual: true, drivers: ["Wilson Barreto"], logo: "images/WRT_LOGO.jpg", link: "standings-wrtdaytona.html" },
    { comp: "Street Cars Pitbox Cup II", detail: "", place: 2, team: true, individual: true, drivers: ["Bruno Teixeira"], logo: "images/PITBOX_TEAM_LOGO.png", link: "standings-pitbox.html" },
    { comp: "Liga Portugal GT 2026", detail: "GT6 · Classificação final", place: 2, date: "Dez 2026", team: true, individual: true, drivers: ["Pedro Venda"], logo: "images/LPGT_WORLDSERIES_LOGO.jpg", link: "standings-lpgt.html" },
    { comp: "2H LeMans Grid Masters", detail: "", place: 3, team: true, individual: true, drivers: ["Nuno Bravo"] },
    { comp: "WRT Daytona", detail: "", place: 3, team: true, individual: true, drivers: ["Elias Torres"], logo: "images/WRT_LOGO.jpg", link: "standings-wrtdaytona.html" }
  ],

  drivers: [
    {
      name: "Caceteira",
      number: "00",
      role: "Caceteira_RTP",
      gtName: "Caceteira_RTP",
      nationality: "Portugal",
      series: "Gran Turismo 7",
      image: "images/drivers/Caceteira/Caceteira_Rosa.png",
      flag: "🇵🇹"
    },
    {
      name: "Rui Silva",
      number: "3",
      role: "pandafrass",
      gtName: "Pandex",
      nationality: "Portugal",
      series: "Gran Turismo 7",
      image: "images/drivers/Rui Silva/RuiSilva_Laranja.png",
      flag: "🇵🇹"
    },
    {
      name: "Rafael Agostinho",
      number: "4",
      role: "RafaelAgostinh44",
      gtName: "R. Agostinho",
      nationality: "Portugal",
      series: "Gran Turismo 7",
      image: "images/drivers/Rafael Agostinho/RafaelAgostinho_Preto.png",
      flag: "🇵🇹",
      pilotoComunidadeMes: true
    },
    {
      name: "Miguel Cabral",
      number: "7",
      role: "mattifroskes",
      gtName: "MattiAzores",
      nationality: "Portugal",
      series: "Gran Turismo 7",
      image: "images/drivers/Miguel Cabral/MiguelCabral_Laranja.png",
      flag: "🇵🇹"
    },
    {
      name: "Elias Torres",
      number: "11",
      role: "KajuNN",
      gtName: "KezwiiK",
      nationality: "Portugal",
      series: "Gran Turismo 7",
      image: "images/drivers/Elias Torres/EliasTorres_Preto.png",
      flag: "🇵🇹"
    },
    {
      name: "Bruno Teixeira",
      number: "12",
      role: "BrunoCm1997",
      gtName: "RTP_Brunocm97",
      nationality: "Portugal",
      series: "Gran Turismo 7",
      image: "images/drivers/Bruno Teixeira/BrunoTeixeira_Laranja.png",
      flag: "🇵🇹"
    },
    {
      name: "João Festas",
      number: "16",
      role: "temp-0955713",
      gtName: "Festas Racing",
      nationality: "Portugal",
      series: "Gran Turismo 7",
      image: "images/drivers/João Festas/JoaoFestas_Preto.png",
      flag: "🇵🇹"
    },
    {
      name: "Nuno Bravo",
      number: "17",
      role: "N17_nuno",
      gtName: "N17",
      nationality: "Portugal",
      series: "Gran Turismo 7",
      image: "images/drivers/Nuno Bravo/NunoBravo_Laranja.png",
      flag: "🇵🇹"
    },
    {
      name: "Luís Dantas",
      number: "22",
      role: "Luisikon_TCHT",
      gtName: "Luisikon_TCHT",
      nationality: "Portugal",
      series: "Gran Turismo 7",
      image: "images/drivers/Luís Dantas/LuisDantas_Preto.png",
      flag: "🇵🇹"
    },
    {
      name: "Pedro Dias",
      number: "24",
      role: "Travincas24",
      gtName: "RTP_Travincas24",
      nationality: "Portugal",
      series: "Gran Turismo 7",
      image: "images/drivers/Pedro Dias/PedroDias_Laranja.png",
      flag: "🇵🇹"
    },
    {
      name: "Pedro Venda",
      number: "27",
      role: "FVenda117",
      gtName: "Pedro Venda",
      nationality: "Portugal",
      series: "Gran Turismo 7",
      image: "images/drivers/Pedro Venda/PedroVenda_Preto.png",
      flag: "🇵🇹",
      federado: true
    },
    {
      name: "Fábio Silva",
      number: "28",
      role: "shedowripper2896",
      gtName: "Fabio Silva",
      nationality: "Portugal",
      series: "Gran Turismo 7",
      image: "images/drivers/Fábio Silva/FabioSilva_Laranja.png",
      flag: "🇵🇹"
    },
    {
      name: "Sérgio Marques",
      number: "33",
      role: "CyberserGT",
      gtName: "S. Marques",
      nationality: "Portugal",
      series: "Gran Turismo 7",
      image: "images/drivers/Sérgio Marques/SergioMarques_Preto.png",
      flag: "🇵🇹"
    },
    {
      name: "Rodrigo Marques",
      number: "39",
      role: "granadas10",
      gtName: "100maneiraz",
      nationality: "Portugal",
      series: "Gran Turismo 7",
      image: "images/drivers/Rodrigo Marques/RodrigoMarques_Laranja.png",
      flag: "🇵🇹"
    },
    {
      name: "Pinto Moreira",
      number: "42",
      role: "Pinto_Moreira",
      gtName: "LOrD_TrïPeïRo",
      nationality: "Portugal",
      series: "Gran Turismo 7",
      image: "images/drivers/Pinto Moreira/PintoMoreira_Preto.png",
      flag: "🇵🇹"
    },
    {
      name: "Bruno Silva",
      number: "44",
      role: "Be_Mad_PT",
      gtName: "Be_Mad_PT",
      nationality: "Portugal",
      series: "Gran Turismo 7",
      image: "images/drivers/Bruno Silva/BrunoSilva_Laranja.png",
      flag: "🇵🇹"
    },
    {
      name: "Luís Garcia",
      number: "56",
      role: "LuisHGarcia",
      gtName: "L. Garcia",
      nationality: "Portugal",
      series: "Gran Turismo 7",
      image: "images/drivers/Luis Garcia/LuisGarcia_Preto.png",
      flag: "🇵🇹"
    },
    {
      name: "Hugo Costa",
      number: "75",
      role: "SemDestino75",
      gtName: "Hugo Costa",
      nationality: "Portugal",
      series: "Gran Turismo 7",
      image: "images/drivers/Hugo Costa/HugoCosta_Laranja.png",
      flag: "🇵🇹"
    },
    {
      name: "Wilson Barreto",
      number: "77",
      role: "Wilson_TheFirst",
      gtName: "Barreto",
      nationality: "Cabo Verde",
      series: "Gran Turismo 7",
      image: "images/drivers/Wilson Barreto/WilsonBarreto_Preto.png",
      flag: "🇨🇻",
      pilotoMes: true
    },
    {
      name: "Leonnardo Raucci",
      number: "87",
      role: "LeonnardoYR_",
      gtName: "L.Raucci",
      nationality: "Brasil",
      series: "Gran Turismo 7",
      image: "images/drivers/Leonnardo Raucci/LeonnardoRaucci_Laranja.png",
      flag: "🇧🇷"
    },
    {
      name: "Luis Gomes",
      number: "88",
      role: "laferia777",
      gtName: "Laferia",
      nationality: "Portugal",
      series: "Gran Turismo 7",
      image: "images/drivers/Luis Gomes/LuisGomes_Preto.png",
      flag: "🇵🇹"
    },
    {
      name: "Hugo Seixas",
      number: "89",
      role: "h_seixas13",
      gtName: "Hyoogo",
      nationality: "Portugal",
      series: "Gran Turismo 7",
      image: "images/drivers/Hugo Seixas/HugoSeixas_Laranja.png",
      flag: "🇵🇹"
    },
    {
      name: "Tiago Freitas",
      number: "272",
      role: "tiagofreitas_27",
      gtName: "Tiag0_27",
      nationality: "Portugal",
      series: "Gran Turismo 7",
      image: "images/drivers/Tiago Freitas/TiagoFreitas_Preto.png",
      flag: "🇵🇹"
    },
  ],

  /* ─────────────────────────────────────────────
     LEAGUES
     Fields: name, platform, description, logo, url
     ───────────────────────────────────────────── */
  leagues: [
    {
      name: "Campeonato Interno RTP",
      platform: "GT7",
      description: "Campeonato interno da RTP Racing Team Project em Gran Turismo 7, disputado ao longo de 7 rondas entre os pilotos da equipa.",
      logo: "images/favicon-192.png",
      url: "calendar.html#campeonato-interno"
    },
    {
      name: "Liga Portugal GT",
      platform: "GT7",
      description: "Um dos mais recentes campeonatos de Gran Turismo 7 com 6 divisões e 90 pilotos.",
      logo: "images/LPGT_WORLDSERIES_LOGO.jpg",
      url: "https://www.ligaportugalgt.com/"
    },
    {
      name: "Liga Endurance",
      platform: "GT7",
      description: "Campeonato de resistência de Gran Turismo 7 que junta várias equipas de todo o mundo em provas de longa duração.",
      logo: "images/LIGA ENDURANCE/LIGA_ENDURANCE_LOGO.png",
      url: "arquivo/liga-endurance.html"
    },
    {
      name: "Street Car Pitbox Cup II",
      platform: "GT7",
      description: "Taça de carros de estrada de Gran Turismo 7 organizada pela Pitbox, com 8 corridas em circuitos clássicos.",
      logo: "images/PITBOX_TEAM_LOGO.png",
      url: "calendar.html#street-car-pitbox-cup"
    },
    {
      name: "Pitbox Endurance",
      platform: "GT7",
      description: "Campeonato de resistência da Pitbox com 6 rondas, de Spa a Le Mans. A RTP corre na Sala B com Wilson Barreto e Rafael Agostinho.",
      logo: "images/PITBOX_TEAM_LOGO.png",
      url: "calendar.html#pitbox-endurance"
    },
    {
      name: "Pitbox Kart Cup",
      platform: "GT7",
      description: "Taça de karts da Pitbox com o Gran Turismo Racing Kart 125 Shifter: 4 corridas em 2 noites, em Kyoto, Eiger, Lago Maggiore e Nürburgring.",
      logo: "images/PITBOX_TEAM_LOGO.png",
      url: "calendar.html#pitbox-kart-cup"
    },
    {
      name: "CPGT Teams 26",
      platform: "GT7",
      description: "Campeonato Portugal GT por equipas: 4 rondas e 8 corridas em Interlagos, Monza, Barcelona e Daytona, de 24 a 27 de novembro.",
      logo: "images/CPGT/CPGT_LOGO.png",
      url: "calendar.html#cpgt-teams-26"
    },
    {
      name: "Greyhound <br> Motorsports",
      platform: "GT7",
      description: "Organização de Eventos Sim Racing especializada em eventos Endurance.",
      logo: "images/GreyHonund6h_LOGO.png",
      url: "https://www.youtube.com/@greyhoundsimracing"
    },
    {
      name: "Taça <br> Portugal GT",
      platform: "GT7",
      description: "Taça de Portugal GT — Campeonato externo de Gran Turismo 7 que reúne as melhores equipas portuguesas de Sim Racing.",
      logo: "images/TPGT_LOGO.png",
      url: "https://www.ligaportugalgt.com/"
    },
    {
      name: "Mazda MX-5 Cup",
      platform: "GT7",
      description: "Campeonato interno RTP Racing Team Project disputado no Gran Turismo 7 ao volante do Mazda MX-5, ao longo de 6 rondas.",
      logo: "images/MAZDA MX-5 CUP/MAZDA MX-5 CUP ICON.png",
      url: "arquivo/inscricao.html"
    },
    {
      name: "WRT Events",
      platform: "GT7",
      description: "Corridas especiais em parceria com a WRT (Wolves Racing Team), em vários circuitos e categorias.",
      logo: "images/WRT_LOGO.jpg",
      url: "https://www.youtube.com/@WolvesWRT"
    },
  ],

  /* ─────────────────────────────────────────────
     GALLERY
     Fields: image, caption, category (optional)
     ───────────────────────────────────────────── */
  gallery: [
    { event: "Brevemente", sub: "", category: "", cover: "", images: [] },
    { event: "Brevemente", sub: "", category: "", cover: "", images: [] },
    { event: "Brevemente", sub: "", category: "", cover: "", images: [] },
    { event: "Brevemente", sub: "", category: "", cover: "", images: [] },
    { event: "Brevemente", sub: "", category: "", cover: "", images: [] },
    { event: "Brevemente", sub: "", category: "", cover: "", images: [] }
  ],

  /* ─────────────────────────────────────────────
     SPONSORS — logos live in images/patrocinadores/
     Fields: name, logo, url
       code     (optional) discount code shown on the card with a copy button
       showLink (optional) true adds a "Comprar" button (same style as the code box)
       logoBg   (optional) "light" puts dark logos on a white plate so they
                stay visible on the dark cards
     ───────────────────────────────────────────── */
  sponsors: [
    { name: "Instant Gaming", logo: "images/patrocinadores/instant-gaming.png", url: "https://www.instant-gaming.com/?igr=racingteamproject", showLink: true, logoBg: "light" },
    { name: "Zumub", logo: "images/patrocinadores/zumub.png", url: "http://zumu.be/RTPRACING", code: "RTPRACING", logoBg: "light" },
    { name: "", logo: "", url: "" },
    { name: "", logo: "", url: "" },
    { name: "", logo: "", url: "" },
    { name: "", logo: "", url: "" }
  ],

  /* Links dos perfis GT7 (gran-turismo.com) de cada piloto, pelo ID PSN (página do piloto) */
  gt7Profiles: {
    "Caceteira_RTP":    "https://www.gran-turismo.com/pt/gt7/user/mymenu/ac6369a4-1397-4617-8546-c83df21afc6f/profile",
    "pandafrass":       "https://www.gran-turismo.com/gb/gt7/user/mymenu/44766b78-7558-4c0c-9d35-dabefca4e591/profile",
    "RafaelAgostinh44": "https://www.gran-turismo.com/gb/gt7/user/mymenu/f1151e8f-2ec7-4321-8ce7-9e1e826b86d6/profile",
    "mattifroskes":     "https://www.gran-turismo.com/pt/gt7/user/mymenu/acfe0a1e-769d-461e-a038-f2e47f57ca4e/profile",
    "KajuNN":           "https://www.gran-turismo.com/gb/gt7/user/mymenu/385ddb6a-5dd5-4473-8b77-c52a5fb82072/profile",
    "BrunoCm1997":      "https://www.gran-turismo.com/gb/gt7/user/mymenu/1c0df5de-6bf8-4579-b75e-93bcac9f2e17/profile",
    "temp-0955713":     "https://www.gran-turismo.com/pt/gt7/user/mymenu/5abbf7f3-391f-4b3b-977b-85dddb5c7ac4/profile",
    "N17_nuno":         "https://www.gran-turismo.com/gb/gt7/user/mymenu/a3777f8b-b06e-4d15-a6d5-0cd2ae9d89a0/profile",
    "Luisikon_TCHT":    "https://www.gran-turismo.com/gb/gt7/user/mymenu/f9f1903b-c8a2-4bc6-a6cc-b394712912dc/profile",
    "Travincas24":      "https://www.gran-turismo.com/pt/gt7/user/mymenu/792aa5ca-2603-4e93-ac13-62816df53a11/profile",
    "FVenda117":        "https://www.gran-turismo.com/gb/gt7/user/mymenu/14c41c0b-ec26-4e75-9547-2133fa557efc/profile",
    "CyberserGT":       "https://www.gran-turismo.com/gb/gt7/user/mymenu/2d52f178-ddcc-4807-8f1e-ded9b417d2a6/profile",
    "granadas10":       "https://www.gran-turismo.com/pt/gt7/user/mymenu/c9e11778-e02d-4eef-9093-7daec5ca1a05/profile",
    "Pinto_Moreira":    "https://www.gran-turismo.com/gb/gt7/user/mymenu/2d896c68-4ef1-4d18-968b-106b8d474d9f/profile",
    "Be_Mad_PT":        "https://www.gran-turismo.com/gb/gt7/user/mymenu/dbee5765-90cd-4a84-867d-4995064e36ef/profile",
    "SemDestino75":     "https://www.gran-turismo.com/pt/gt7/user/mymenu/a4d2d4d0-937a-4992-b97d-ab2384cf2c40/profile",
    "Wilson_TheFirst":  "https://www.gran-turismo.com/pt/gt7/user/mymenu/3f58b62d-2d23-4f15-9506-df3efe9e9b91/profile",
    "LeonnardoYR_":     "https://www.gran-turismo.com/gb/gt7/user/mymenu/936be38f-a657-480b-a821-350c53f8faa9/profile",
    "laferia777":       "https://www.gran-turismo.com/gb/gt7/user/mymenu/ea843535-6436-41c5-bd7e-314ef3f80ca2/profile",
    "h_seixas13":       "https://www.gran-turismo.com/pt/gt7/user/mymenu/7e3a2165-f780-4130-ac4c-895a1c6c576e/profile",
    "tiagofreitas_27":  "https://www.gran-turismo.com/pt/gt7/user/mymenu/17afadf9-6a69-425c-9131-973b4c036842/profile",
    "LuisHGarcia":      "https://www.gran-turismo.com/pt/gt7/user/mymenu/21b94c27-2a63-4f9d-a859-f7e75caa4a83/profile",
    "shedowripper2896": "https://www.gran-turismo.com/pt/gt7/user/mymenu/cbb65bc7-8090-41df-b5cb-fc011b0adcbb/profile"
  },

  /* ─────────────────────────────────────────────
     1KM TIME-TRIAL REAL LIFE (timetrial.html)
     Real-life challenge: best time running 1 km. Runs until endDate.
     time: "m:ss" or "m:ss.cc" (null = no time yet) · date: when it was done
     ───────────────────────────────────────────── */
  timeTrial: {
    endDate: "2026-12-31T23:59:59",
    entries: [
      { driver: "Caceteira", time: null, date: null },
      { driver: "Rui Silva", time: null, date: null },
      { driver: "Rafael Agostinho", time: "3:20", date: null },
      { driver: "Elias Torres", time: null, date: null },
      { driver: "Bruno Teixeira", time: null, date: null },
      { driver: "João Festas", time: null, date: null },
      { driver: "Nuno Bravo", time: null, date: null },
      { driver: "Luís Dantas", time: null, date: null },
      { driver: "Pedro Dias", time: null, date: null },
      { driver: "Pedro Venda", time: "4:49", date: null },
      { driver: "Sérgio Marques", time: null, date: null },
      { driver: "Rodrigo Marques", time: null, date: null },
      { driver: "Pinto Moreira", time: null, date: null },
      { driver: "Bruno Silva", time: null, date: null },
      { driver: "Luís Garcia", time: null, date: null },
      { driver: "Hugo Costa", time: null, date: null },
      { driver: "Miguel Cabral", time: null, date: null },
      { driver: "Wilson Barreto", time: "6:24", date: null },
      { driver: "Leonnardo Raucci", time: null, date: null },
      { driver: "Luis Gomes", time: null, date: null },
      { driver: "Hugo Seixas", time: null, date: null }
    ]
  },

  /* ─────────────────────────────────────────────
     STANDINGS
     type "drivers": roundLabels + drivers[{name, rounds[], total}]
     rounds: null = DNS/DNP, number = points scored
     ───────────────────────────────────────────── */

  standings: [
    {
      competition: "mxcup",
      title: "Mazda MX-5 Cup",
      subtitle: "Gran Turismo 7 · RTP Racing Team Project",
      logo: "images/MAZDA MX-5 CUP/MAZDA MX-5 CUP ICON.png",
      type: "drivers",
      roundLabels: ["R1", "R2", "R3", "R4", "R5", "R6"],
      drivers: [
        { name: "Bruno Teixeira",   driverRef: "Bruno Teixeira",   rounds: [null, 50,   33,   52,   45,   38  ], total: 218 },
        { name: "João Ferreira",    driverRef: "João Ferreira",    rounds: [26,   38,   43,   null, null, null], total: 107 },
        { name: "Prost",            driverRef: "Prost",            rounds: [27,   12,   38,   12,   null, null], total: 89  },
        { name: "Rodrigo Marques",  driverRef: "Rodrigo Marques",  rounds: [16,   16,   21,   33,   2,    null], total: 88  },
        { name: "Bruno Silva",      driverRef: "Bruno Silva",      rounds: [null, 14,   14,   null, 43,   null], total: 71  },
        { name: "Elias Torres",     driverRef: "Elias Torres",     rounds: [null, null, null, null, 25,   40  ], total: 65  },
        { name: "Wilson Barreto",   driverRef: "Wilson Barreto",   rounds: [38,   null, null, 26,   null, null], total: 64  },
        { name: "Kwan Toledo",      driverRef: "Kwan Toledo",      rounds: [26,   16,   18,   null, null, null], total: 60  },
        { name: "Nuno Bravo",       driverRef: "Nuno Bravo",       rounds: [null, 8,    8,    25,   16,   null], total: 57  },
        { name: "João Abreu",       driverRef: "João Abreu",       rounds: [21,   27,   null, null, null, null], total: 48  },
        { name: "Rafael Agostinho", driverRef: "Rafael Agostinho", rounds: [22,   13,   12,   null, null, null], total: 47  },
        { name: "Luis Gomes",       driverRef: "Luis Gomes",       rounds: [0,    0,    6,    null, null, 40  ], total: 46  },
        { name: "Hugo Costa",       driverRef: "Hugo Costa",       rounds: [4,    0,    3,    null, 12,   24  ], total: 43  },
        { name: "João Festas",      driverRef: "João Festas",      rounds: [6,    10,   null, null, 10,   null], total: 26  },
        { name: "Rui Silva",        driverRef: "Rui Silva",        rounds: [null, null, null, null, 24,   null], total: 24  },
        { name: "Ricardo Gamito",   driverRef: "Ricardo Gamito",   rounds: [null, null, null, 22,   null, null], total: 22  },
        { name: "Pedro Dias",       driverRef: "Pedro Dias",       rounds: [8,    0,    0,    null, 14,   null], total: 22  },
        { name: "Hugo Seixas",      driverRef: "Hugo Seixas",      rounds: [10,   null, null, null, null, null], total: 10  },
        { name: "Sérgio Marques",   driverRef: "Sérgio Marques",   rounds: [null, null, null, 8,    null, null], total: 8   },
        { name: "Pinto Moreira",    driverRef: "Pinto Moreira",    rounds: [null, 0,    6,    null, null, null], total: 6   },
        { name: "Pedro Venda",      driverRef: "Pedro Venda",      rounds: [null, null, null, null, 6,    null], total: 6   },
        { name: "gbKira",           driverRef: "gbKira",           rounds: [0,    0,    1,    null, null, null], total: 1   },
        { name: "Luís Dantas",      driverRef: "Luís Dantas",      rounds: [null, 0,    null, null, null, null], total: 0   }
      ],

      /* ─────────────────────────────────────────────
         RACE-BY-RACE RESULTS (Resultados das Corridas)
         Each entry below is one ROUND. Each round has a "sessions"
         array: one Qualifying session followed by the 2 races that
         make up the round ("Corrida 1" and "Corrida 2").

         Fields per result row:
           pos          — finishing position
           name         — driver display name
           driverRef    — must match a "name" in SITE_DATA.drivers to show their photo (optional)
           psnId        — PSN ID / in-game nickname (kept for reference, not shown in the table)
           time         — total time for P1 (e.g. "51:32.828" or "20:50.807"); leave "" for the rest
           gap          — gap to the leader (e.g. "+8.406" or "+1 Volta"); leave "" for P1
           penalty      — penalty applied by the stewards ("" if none)
           pole         — true if the driver starts the race from pole (qualifying P1)
           fastestLap   — true if the driver set the fastest lap
           points       — race sessions only: points awarded (bonuses already included)
           bestLap      — qualifying sessions only: best lap time set in the session

         Race session fields (Corrida 1/2, set alongside "results"):
           duration        — session length (e.g. "20 min")
           fastestLapTime  — fastest lap of the whole session
         ───────────────────────────────────────────── */
      raceResults: [
        {
          round: 1,
          label: "Ronda 1",
          date: "17 de Julho de 2026",
          track: "High Speed Ring",
          car: "Mazda Spirit Racing Roadster 12R '25",
          sessions: [
            {
              type: "qualifying",
              label: "Qualificação",
              results: [
                { pos: 1,  name: "João Abreu",      driverRef: "João Abreu",      psnId: "J.Abreu",         gap: "",         penalty: "", pole: true,  fastestLap: false, bestLap: "1:24.336" },
                { pos: 2,  name: "Kwan Toledo",      driverRef: "Kwan Toledo",     psnId: "K7ng",            gap: "+00.097",  penalty: "", pole: false, fastestLap: false, bestLap: "1:24.433" },
                { pos: 3,  name: "João Ferreira",    driverRef: "João Ferreira",   psnId: "Jony",            gap: "+00.220",  penalty: "", pole: false, fastestLap: false, bestLap: "1:24.556" },
                { pos: 4,  name: "Rafael Agostinho", driverRef: "Rafael Agostinho",psnId: "R. Agostinho",    gap: "+00.311",  penalty: "", pole: false, fastestLap: false, bestLap: "1:24.647" },
                { pos: 5,  name: "Prost",            driverRef: "Prost",           psnId: "Prostt",          gap: "+00.336",  penalty: "", pole: false, fastestLap: false, bestLap: "1:24.672" },
                { pos: 6,  name: "Pedro Dias",       driverRef: "Pedro Dias",      psnId: "RTP_Travincas24", gap: "+00.477",  penalty: "", pole: false, fastestLap: false, bestLap: "1:24.813" },
                { pos: 7,  name: "Wilson Barreto",   driverRef: "Wilson Barreto",  psnId: "Barreto",         gap: "+00.520",  penalty: "", pole: false, fastestLap: false, bestLap: "1:24.856" },
                { pos: 8,  name: "Rodrigo Marques",  driverRef: "Rodrigo Marques", psnId: "100maneiraz",     gap: "+00.585",  penalty: "", pole: false, fastestLap: false, bestLap: "1:24.921" },
                { pos: 9,  name: "João Festas",      driverRef: "João Festas",     psnId: "Festas Racing",   gap: "+00.597",  penalty: "", pole: false, fastestLap: false, bestLap: "1:24.933" },
                { pos: 10, name: "Hugo Costa",       driverRef: "Hugo Costa",      psnId: "Hugo Costa",      gap: "+00.675",  penalty: "", pole: false, fastestLap: false, bestLap: "1:25.011" },
                { pos: 11, name: "Hugo Seixas",      driverRef: "Hugo Seixas",     psnId: "Hyoogo",          gap: "+00.688",  penalty: "", pole: false, fastestLap: false, bestLap: "1:25.024" }
              ]
            },
            {
              type: "race",
              label: "Corrida 1",
              duration: "20 min",
              fastestLapTime: "1:23.954",
              results: [
                { pos: 1,  name: "João Ferreira",   driverRef: "João Ferreira",   psnId: "Jony",           time: "21:26.134", gap: "",         penalty: 0, points: 25, pole: false, fastestLap: false },
                { pos: 2,  name: "Prost",            driverRef: "Prost",           psnId: "Prostt",         time: "",           gap: "+1 Volta", penalty: 0, points: 19, pole: false, fastestLap: true  },
                { pos: 3,  name: "João Abreu",       driverRef: "João Abreu",      psnId: "J.Abreu",        time: "",           gap: "+1 Volta", penalty: 0, points: 15, pole: false, fastestLap: false },
                { pos: 4,  name: "Wilson Barreto",   driverRef: "Wilson Barreto",  psnId: "Barreto",        time: "",           gap: "+1 Volta", penalty: 0, points: 12, pole: false, fastestLap: false },
                { pos: 5,  name: "Rafael Agostinho", driverRef: "Rafael Agostinho",psnId: "R. Agostinho",   time: "",           gap: "+1 Volta", penalty: 0, points: 10, pole: false, fastestLap: false },
                { pos: 6,  name: "Kwan Toledo",      driverRef: "Kwan Toledo",     psnId: "K7ng",           time: "",           gap: "+1 Volta", penalty: 0, points: 8,  pole: false, fastestLap: false },
                { pos: 7,  name: "João Festas",      driverRef: "João Festas",     psnId: "Festas Racing",  time: "",           gap: "+1 Volta", penalty: 0, points: 6,  pole: false, fastestLap: false },
                { pos: 8,  name: "Pedro Dias",       driverRef: "Pedro Dias",      psnId: "RTP_Travincas24",time: "",           gap: "+1 Volta", penalty: 0, points: 4,  pole: false, fastestLap: false },
                { pos: 9,  name: "Hugo Costa",       driverRef: "Hugo Costa",      psnId: "Hugo Costa",     time: "",           gap: "+1 Volta", penalty: 0, points: 2,  pole: false, fastestLap: false },
                { pos: 10, name: "Rodrigo Marques",  driverRef: "Rodrigo Marques", psnId: "100maneiraz",    time: "",           gap: "+1 Volta", penalty: 0, points: 1,  pole: false, fastestLap: false },
                { pos: 11, name: "Hugo Seixas",      driverRef: "Hugo Seixas",     psnId: "Hyoogo",         time: "",           gap: "+1 Volta", penalty: 0, points: 0,  pole: false, fastestLap: false }
              ]
            },
            {
              type: "race",
              label: "Corrida 2",
              duration: "20 min",
              fastestLapTime: "1:24.197",
              results: [
                { pos: 1,  name: "Wilson Barreto",  driverRef: "Wilson Barreto",  psnId: "Barreto",        time: "21:25.643", gap: "",         penalty: 0, points: 26, pole: false, fastestLap: true  },
                { pos: 2,  name: "Kwan Toledo",     driverRef: "Kwan Toledo",     psnId: "K7ng",           time: "",           gap: "+00.339",  penalty: 0, points: 18, pole: false, fastestLap: false },
                { pos: 3,  name: "Rodrigo Marques", driverRef: "Rodrigo Marques", psnId: "100maneiraz",    time: "",           gap: "+1 Volta", penalty: 0, points: 15, pole: false, fastestLap: false },
                { pos: 4,  name: "Rafael Agostinho",driverRef: "Rafael Agostinho",psnId: "R. Agostinho",   time: "",           gap: "+1 Volta", penalty: 0, points: 12, pole: false, fastestLap: false },
                { pos: 5,  name: "Hugo Seixas",     driverRef: "Hugo Seixas",     psnId: "Hyoogo",         time: "",           gap: "+1 Volta", penalty: 0, points: 10, pole: false, fastestLap: false },
                { pos: 6,  name: "Prost",           driverRef: "Prost",           psnId: "Prostt",         time: "",           gap: "+1 Volta", penalty: 0, points: 8,  pole: false, fastestLap: false },
                { pos: 7,  name: "João Abreu",      driverRef: "João Abreu",      psnId: "J.Abreu",        time: "",           gap: "+1 Volta", penalty: 0, points: 6,  pole: false, fastestLap: false },
                { pos: 8,  name: "Pedro Dias",      driverRef: "Pedro Dias",      psnId: "RTP_Travincas24",time: "",           gap: "NC",        penalty: 0, points: 4,  pole: false, fastestLap: false },
                { pos: 9,  name: "Hugo Costa",      driverRef: "Hugo Costa",      psnId: "Hugo Costa",     time: "",           gap: "NC",        penalty: 0, points: 2,  pole: false, fastestLap: false },
                { pos: 10, name: "João Ferreira",   driverRef: "João Ferreira",   psnId: "Jony",           time: "",           gap: "NC",        penalty: 0, points: 1,  pole: false, fastestLap: false }
              ]
            }
          ]
        },
        {
          round: 2,
          label: "Ronda 2",
          date: "24 de Julho de 2026",
          track: "Michelin Raceway Road Atlanta",
          car: "Mazda Spirit Racing Roadster 12R '25",
          sessions: [
            {
              type: "qualifying",
              label: "Qualificação",
              results: [
                { pos: 1,  name: "Bruno Teixeira",  driverRef: "Bruno Teixeira",  psnId: "RTP_Brunocm97", gap: "",         penalty: "", pole: true,  fastestLap: false, bestLap: "1:35.023" },
                { pos: 2,  name: "Prost",            driverRef: "Prost",           psnId: "Prostt",         gap: "+00.315",  penalty: "", pole: false, fastestLap: false, bestLap: "1:35.338" },
                { pos: 3,  name: "João Abreu",       driverRef: "João Abreu",      psnId: "J.Abreu",        gap: "+00.521",  penalty: "", pole: false, fastestLap: false, bestLap: "1:35.544" },
                { pos: 4,  name: "João Ferreira",    driverRef: "João Ferreira",   psnId: "Jony",           gap: "+00.715",  penalty: "", pole: false, fastestLap: false, bestLap: "1:35.738" },
                { pos: 5,  name: "Kwan Toledo",      driverRef: "Kwan Toledo",     psnId: "K7ng",           gap: "+00.798",  penalty: "", pole: false, fastestLap: false, bestLap: "1:35.821" },
                { pos: 6,  name: "Rodrigo Marques",  driverRef: "Rodrigo Marques", psnId: "100maneiraz",    gap: "+01.006",  penalty: "", pole: false, fastestLap: false, bestLap: "1:36.029" },
                { pos: 7,  name: "Bruno Silva",       driverRef: "Bruno Silva",     psnId: "BeMadPT",        gap: "+01.120",  penalty: "", pole: false, fastestLap: false, bestLap: "1:36.143" },
                { pos: 8,  name: "Pedro Dias",       driverRef: "Pedro Dias",      psnId: "RTP_Travincas24",gap: "+01.263",  penalty: "", pole: false, fastestLap: false, bestLap: "1:36.286" },
                { pos: 9,  name: "João Festas",      driverRef: "João Festas",     psnId: "Festas Racing",  gap: "+01.624",  penalty: "", pole: false, fastestLap: false, bestLap: "1:36.647" },
                { pos: 10, name: "Luís Dantas",      driverRef: "Luís Dantas",     psnId: "Luisikon_TCHT",  gap: "+01.882",  penalty: "", pole: false, fastestLap: false, bestLap: "1:36.905" },
                { pos: 11, name: "Nuno Bravo",       driverRef: "Nuno Bravo",      psnId: "N17",            gap: "+02.407",  penalty: "", pole: false, fastestLap: false, bestLap: "1:37.430" },
                { pos: 12, name: "Pinto Moreira",    driverRef: "Pinto Moreira",   psnId: "LOrD_TriPeiRo",  gap: "+03.759",  penalty: "", pole: false, fastestLap: false, bestLap: "1:38.782" },
                { pos: 13, name: "Hugo Costa",       driverRef: "Hugo Costa",      psnId: "Hugo",           gap: "+03.928",  penalty: "", pole: false, fastestLap: false, bestLap: "1:38.951" }
              ]
            },
            {
              type: "race",
              duration: "40:39.354",
              fastestLapTime: "1:31.548 · Pedro Dias",
              label: "Corrida 1",
              duration: "20 min",
              fastestLapTime: "1:34.769",
              results: [
                { pos: 1,  name: "Bruno Teixeira",  driverRef: "Bruno Teixeira",  psnId: "RTP_Brunocm97", time: "20:50.807", gap: "",        penalty: 0,           points: 25, pole: false, fastestLap: false },
                { pos: 2,  name: "João Ferreira",   driverRef: "João Ferreira",   psnId: "Jony",           time: "",           gap: "+07.588", penalty: 0,           points: 19, pole: false, fastestLap: true  },
                { pos: 3,  name: "Kwan Toledo",     driverRef: "Kwan Toledo",     psnId: "K7ng",           time: "",           gap: "+12.443", penalty: "0:01.000",  points: 15, pole: false, fastestLap: false },
                { pos: 4,  name: "João Abreu",      driverRef: "João Abreu",      psnId: "J.Abreu",        time: "",           gap: "+15.836", penalty: 0,           points: 12, pole: false, fastestLap: false },
                { pos: 5,  name: "Prost",           driverRef: "Prost",           psnId: "Prostt",         time: "",           gap: "+19.018", penalty: 0,           points: 10, pole: false, fastestLap: false },
                { pos: 6,  name: "Bruno Silva",      driverRef: "Bruno Silva",     psnId: "BeMadPT",        time: "",           gap: "+20.610", penalty: 0,           points: 8,  pole: false, fastestLap: false },
                { pos: 7,  name: "Rodrigo Marques", driverRef: "Rodrigo Marques", psnId: "100maneiraz",    time: "",           gap: "+26.181", penalty: 0,           points: 6,  pole: false, fastestLap: false },
                { pos: 8,  name: "Nuno Bravo",      driverRef: "Nuno Bravo",      psnId: "N17",            time: "",           gap: "+27.275", penalty: 0,           points: 4,  pole: false, fastestLap: false },
                { pos: 9,  name: "João Festas",     driverRef: "João Festas",     psnId: "Festas Racing",  time: "",           gap: "+29.243", penalty: 0,           points: 2,  pole: false, fastestLap: false },
                { pos: 10, name: "Rafael Agostinho",driverRef: "Rafael Agostinho",psnId: "R. Agostinho",   time: "",           gap: "+30.303", penalty: 0,           points: 1,  pole: false, fastestLap: false },
                { pos: 11, name: "Pedro Dias",      driverRef: "Pedro Dias",      psnId: "RTP_Travincas24",time: "",           gap: "+40.998", penalty: 0,           points: 0,  pole: false, fastestLap: false },
                { pos: 12, name: "Luís Dantas",     driverRef: "Luís Dantas",     psnId: "Luisikon_TCHT",  time: "",           gap: "1 Volta",  penalty: 0,           points: 0,  pole: false, fastestLap: false },
                { pos: 13, name: "Hugo Costa",      driverRef: "Hugo Costa",      psnId: "Hugo",           time: "",           gap: "1 Volta",  penalty: 0,           points: 0,  pole: false, fastestLap: false },
                { pos: 14, name: "Pinto Moreira",   driverRef: "Pinto Moreira",   psnId: "LOrD_TriPeiRo",  time: "",           gap: "1 Volta",  penalty: 0,           points: 0,  pole: false, fastestLap: false }
              ]
            },
            {
              type: "race",
              label: "Corrida 2",
              duration: "20 min",
              fastestLapTime: "1:34.731",
              results: [
                { pos: 1,  name: "Bruno Teixeira",  driverRef: "Bruno Teixeira",  psnId: "RTP_Brunocm97", time: "20:56.461", gap: "",         penalty: 0,           points: 25, pole: false, fastestLap: false },
                { pos: 2,  name: "João Ferreira",   driverRef: "João Ferreira",   psnId: "Jony",           time: "",           gap: "+01.472",  penalty: 0,           points: 19, pole: false, fastestLap: true  },
                { pos: 3,  name: "João Abreu",      driverRef: "João Abreu",      psnId: "J.Abreu",        time: "",           gap: "+05.359",  penalty: 0,           points: 15, pole: false, fastestLap: false },
                { pos: 4,  name: "Rafael Agostinho",driverRef: "Rafael Agostinho",psnId: "R. Agostinho",   time: "",           gap: "+11.038",  penalty: "0:01.000",  points: 12, pole: false, fastestLap: false },
                { pos: 5,  name: "Rodrigo Marques", driverRef: "Rodrigo Marques", psnId: "100maneiraz",    time: "",           gap: "+18.455",  penalty: 0,           points: 10, pole: false, fastestLap: false },
                { pos: 6,  name: "João Festas",     driverRef: "João Festas",     psnId: "Festas Racing",  time: "",           gap: "+18.816",  penalty: 0,           points: 8,  pole: false, fastestLap: false },
                { pos: 7,  name: "Bruno Silva",      driverRef: "Bruno Silva",     psnId: "BeMadPT",        time: "",           gap: "+19.697",  penalty: 0,           points: 6,  pole: false, fastestLap: false },
                { pos: 8,  name: "Nuno Bravo",      driverRef: "Nuno Bravo",      psnId: "N17",            time: "",           gap: "+24.280",  penalty: 0,           points: 4,  pole: false, fastestLap: false },
                { pos: 9,  name: "Prost",           driverRef: "Prost",           psnId: "Prostt",         time: "",           gap: "+29.033",  penalty: 0,           points: 2,  pole: false, fastestLap: false },
                { pos: 10, name: "Kwan Toledo",     driverRef: "Kwan Toledo",     psnId: "K7ng",           time: "",           gap: "+40.100",  penalty: 0,           points: 1,  pole: false, fastestLap: false },
                { pos: 11, name: "Luís Dantas",     driverRef: "Luís Dantas",     psnId: "Luisikon_TCHT",  time: "",           gap: "+40.734",  penalty: 0,           points: 0,  pole: false, fastestLap: false },
                { pos: 12, name: "Hugo Costa",      driverRef: "Hugo Costa",      psnId: "Hugo",           time: "",           gap: "1 Volta",   penalty: 0,           points: 0,  pole: false, fastestLap: false },
                { pos: 13, name: "Pedro Dias",      driverRef: "Pedro Dias",      psnId: "RTP_Travincas24",time: "",           gap: "1 Volta",   penalty: 0,           points: 0,  pole: false, fastestLap: false },
                { pos: 14, name: "Pinto Moreira",   driverRef: "Pinto Moreira",   psnId: "LOrD_TriPeiRo",  time: "",           gap: "2 Voltas",  penalty: 0,           points: 0,  pole: false, fastestLap: false }
              ]
            }
          ]
        },
        {
          round: 3,
          label: "Ronda 3",
          date: "31 de Julho de 2026",
          track: "Tsukuba Circuit",
          car: "Mazda Spirit Racing Roadster 12R '25",
          sessions: [
            {
              type: "qualifying",
              label: "Qualificação",
              results: [
                { pos: 1,  name: "João Ferreira",   driverRef: "João Ferreira",   psnId: "Jony",           gap: "",         penalty: "", pole: true,  fastestLap: false, bestLap: "1:03.095" },
                { pos: 2,  name: "Bruno Teixeira",  driverRef: "Bruno Teixeira",  psnId: "RTP_Brunocm97", gap: "+00.119",  penalty: "", pole: false, fastestLap: false, bestLap: "1:03.214" },
                { pos: 3,  name: "Prost",            driverRef: "Prost",           psnId: "Prostt",         gap: "+00.199",  penalty: "", pole: false, fastestLap: false, bestLap: "1:03.294" },
                { pos: 4,  name: "Rodrigo Marques",  driverRef: "Rodrigo Marques", psnId: "100maneiraz",    gap: "+00.294",  penalty: "", pole: false, fastestLap: false, bestLap: "1:03.389" },
                { pos: 5,  name: "Rafael Agostinho", driverRef: "Rafael Agostinho",psnId: "R. Agostinho",   gap: "+00.505",  penalty: "", pole: false, fastestLap: false, bestLap: "1:03.600" },
                { pos: 6,  name: "Kwan Toledo",      driverRef: "Kwan Toledo",     psnId: "K7ng",           gap: "+00.824",  penalty: "", pole: false, fastestLap: false, bestLap: "1:03.919" },
                { pos: 7,  name: "Pedro Dias",       driverRef: "Pedro Dias",      psnId: "RTP_Travincas24",gap: "+01.096",  penalty: "", pole: false, fastestLap: false, bestLap: "1:04.191" },
                { pos: 8,  name: "Bruno Silva",       driverRef: "Bruno Silva",     psnId: "BeMadPT",        gap: "+01.173",  penalty: "", pole: false, fastestLap: false, bestLap: "1:04.268" },
                { pos: 9,  name: "Luis Gomes",        driverRef: "Luis Gomes",      psnId: "Laferia",        gap: "+01.749",  penalty: "", pole: false, fastestLap: false, bestLap: "1:04.844" },
                { pos: 10, name: "Hugo Costa",       driverRef: "Hugo Costa",      psnId: "Hugo Costa",     gap: "+02.010",  penalty: "", pole: false, fastestLap: false, bestLap: "1:05.105" },
                { pos: 11, name: "Pinto Moreira",    driverRef: "Pinto Moreira",   psnId: "LOrD_TriPeiRo",  gap: "+02.480",  penalty: "", pole: false, fastestLap: false, bestLap: "1:05.575" },
                { pos: 12, name: "gbKira",           driverRef: "gbKira",          psnId: "gbKira",         gap: "+02.487",  penalty: "", pole: false, fastestLap: false, bestLap: "1:05.582" }
              ]
            },
            {
              // Room crashed mid-race: positions and points are real, but
              // times/gaps below are invented (no telemetry was recorded).
              type: "race",
              label: "Corrida 1",
              duration: "20 min",
              fastestLapTime: "Não Atribuída",
              results: [
                { pos: 1,  name: "Prost",           driverRef: "Prost",           psnId: "Prostt",         time: "20:08.742", gap: "",         penalty: 0, points: 25, pole: false, fastestLap: false },
                { pos: 2,  name: "João Ferreira",   driverRef: "João Ferreira",   psnId: "Jony",           time: "",           gap: "+01.845",  penalty: 0, points: 18, pole: false, fastestLap: false },
                { pos: 3,  name: "Bruno Teixeira",  driverRef: "Bruno Teixeira",  psnId: "RTP_Brunocm97", time: "",           gap: "+04.220",  penalty: 0, points: 15, pole: false, fastestLap: false },
                { pos: 4,  name: "Rafael Agostinho",driverRef: "Rafael Agostinho",psnId: "R. Agostinho",   time: "",           gap: "+09.560",  penalty: 0, points: 12, pole: false, fastestLap: false },
                { pos: 5,  name: "Bruno Silva",      driverRef: "Bruno Silva",     psnId: "BeMadPT",        time: "",           gap: "+14.732",  penalty: 0, points: 10, pole: false, fastestLap: false },
                { pos: 6,  name: "Kwan Toledo",     driverRef: "Kwan Toledo",     psnId: "K7ng",           time: "",           gap: "+18.905",  penalty: 0, points: 8,  pole: false, fastestLap: false },
                { pos: 7,  name: "Rodrigo Marques", driverRef: "Rodrigo Marques", psnId: "100maneiraz",    time: "",           gap: "+21.348",  penalty: 0, points: 6,  pole: false, fastestLap: false },
                { pos: 8,  name: "Luis Gomes",       driverRef: "Luis Gomes",      psnId: "Laferia",        time: "",           gap: "+29.671",  penalty: 0, points: 4,  pole: false, fastestLap: false },
                { pos: 9,  name: "Hugo Costa",      driverRef: "Hugo Costa",      psnId: "Hugo Costa",     time: "",           gap: "+35.204",  penalty: 0, points: 2,  pole: false, fastestLap: false },
                { pos: 10, name: "gbKira",          driverRef: "gbKira",          psnId: "gbKira",         time: "",           gap: "+41.887",  penalty: 0, points: 1,  pole: false, fastestLap: false },
                { pos: 11, name: "Pinto Moreira",   driverRef: "Pinto Moreira",   psnId: "LOrD_TriPeiRo",  time: "",           gap: "1 Volta",   penalty: 0, points: 0,  pole: false, fastestLap: false },
                { pos: 12, name: "Pedro Dias",      driverRef: "Pedro Dias",      psnId: "RTP_Travincas24",time: "",           gap: "1 Volta",   penalty: 0, points: 0,  pole: false, fastestLap: false }
              ]
            },
            {
              type: "race",
              label: "Corrida 2",
              duration: "20 min",
              fastestLapTime: "1:02.992",
              results: [
                { pos: 1,  name: "João Ferreira",   driverRef: "João Ferreira",   psnId: "Jony",           time: "20:14.418", gap: "",         penalty: 0, points: 25, pole: false, fastestLap: false },
                { pos: 2,  name: "Bruno Teixeira",  driverRef: "Bruno Teixeira",  psnId: "RTP_Brunocm97", time: "",           gap: "+02.610",  penalty: 0, points: 18, pole: false, fastestLap: false },
                { pos: 3,  name: "Rodrigo Marques", driverRef: "Rodrigo Marques", psnId: "100maneiraz",    time: "",           gap: "+19.531",  penalty: 0, points: 15, pole: false, fastestLap: false },
                { pos: 4,  name: "Prost",           driverRef: "Prost",           psnId: "Prostt",         time: "",           gap: "+20.093",  penalty: 0, points: 13, pole: false, fastestLap: true  },
                { pos: 5,  name: "Kwan Toledo",     driverRef: "Kwan Toledo",     psnId: "K7ng",           time: "",           gap: "+20.929",  penalty: 0, points: 10, pole: false, fastestLap: false },
                { pos: 6,  name: "Nuno Bravo",      driverRef: "Nuno Bravo",      psnId: "N17",            time: "",           gap: "+24.663",  penalty: 0, points: 8,  pole: false, fastestLap: false },
                { pos: 7,  name: "Pedro Dias",      driverRef: "Pedro Dias",      psnId: "RTP_Travincas24",time: "",           gap: "+25.075",  penalty: 0, points: 6,  pole: false, fastestLap: false },
                { pos: 8,  name: "Bruno Silva",      driverRef: "Bruno Silva",     psnId: "BeMadPT",        time: "",           gap: "+34.820",  penalty: 0, points: 4,  pole: false, fastestLap: false },
                { pos: 9,  name: "Luis Gomes",       driverRef: "Luis Gomes",      psnId: "Laferia",        time: "",           gap: "+46.368",  penalty: 0, points: 2,  pole: false, fastestLap: false },
                { pos: 10, name: "Hugo Costa",      driverRef: "Hugo Costa",      psnId: "Hugo Costa",     time: "",           gap: "+51.888",  penalty: 0, points: 1,  pole: false, fastestLap: false },
                { pos: 11, name: "Pinto Moreira",   driverRef: "Pinto Moreira",   psnId: "LOrD_TriPeiRo",  time: "",           gap: "1 Volta",   penalty: 0, points: 0,  pole: false, fastestLap: false },
                { pos: 12, name: "Rafael Agostinho",driverRef: "Rafael Agostinho",psnId: "R. Agostinho",   time: "",           gap: "NC",         penalty: 0, points: 0,  pole: false, fastestLap: false },
                { pos: 13, name: "gbKira",          driverRef: "gbKira",          psnId: "gbKira",         time: "",           gap: "NC",         penalty: 0, points: 0,  pole: false, fastestLap: false }
              ]
            }
          ]
        },
        {
          round: 4,
          label: "Ronda 4",
          date: "7 de Agosto de 2026",
          track: "Watkins Glen (Short Course)",
          car: "Mazda Spirit Racing Roadster 12R '25",
          sessions: [
            {
              type: "qualifying",
              label: "Qualificação",
              results: [
                { pos: 1, name: "Bruno Teixeira",  driverRef: "Bruno Teixeira",  psnId: "RTP_Brunocm97", gap: "",        penalty: "", pole: true,  fastestLap: false, bestLap: "1:22.324" },
                { pos: 2, name: "Sérgio Marques",  driverRef: "Sérgio Marques",  psnId: "S. Marques",    gap: "+00.491", penalty: "", pole: false, fastestLap: false, bestLap: "1:22.815" },
                { pos: 3, name: "Wilson Barreto",  driverRef: "Wilson Barreto",  psnId: "Barreto",       gap: "+00.623", penalty: "", pole: false, fastestLap: false, bestLap: "1:22.947" },
                { pos: 4, name: "Rodrigo Marques", driverRef: "Rodrigo Marques", psnId: "100maneiraz",   gap: "+00.742", penalty: "", pole: false, fastestLap: false, bestLap: "1:23.066" },
                { pos: 5, name: "Nuno Bravo",      driverRef: "Nuno Bravo",      psnId: "N17",           gap: "+00.988", penalty: "", pole: false, fastestLap: false, bestLap: "1:23.312" },
                { pos: 6, name: "Ricardo Gamito",  driverRef: "Ricardo Gamito",  psnId: "PUPILO",        gap: "+02.195", penalty: "", pole: false, fastestLap: false, bestLap: "1:24.519" },
                { pos: 7, name: "Hugo Costa",      driverRef: "Hugo Costa",      psnId: "Hugo Costa",    gap: "+01.638", penalty: "", pole: false, fastestLap: false, bestLap: "1:23.962" }
              ]
            },
            {
              type: "race",
              label: "Corrida 1",
              duration: "20 min",
              fastestLapTime: "1:21.877",
              results: [
                { pos: 1, name: "Bruno Teixeira",  driverRef: "Bruno Teixeira",  psnId: "RTP_Brunocm97", time: "20:51.792", gap: "",        penalty: "0:02.000", points: 26, pole: false, fastestLap: true  },
                { pos: 2, name: "Wilson Barreto",  driverRef: "Wilson Barreto",  psnId: "Barreto",       time: "",           gap: "+08.969", penalty: 0,           points: 18, pole: false, fastestLap: false },
                { pos: 3, name: "Rodrigo Marques", driverRef: "Rodrigo Marques", psnId: "100maneiraz",   time: "",           gap: "+08.997", penalty: 0,           points: 15, pole: false, fastestLap: false },
                { pos: 4, name: "Ricardo Gamito",  driverRef: "Ricardo Gamito",  psnId: "PUPILO",        time: "",           gap: "+18.224", penalty: 0,           points: 12, pole: false, fastestLap: false },
                { pos: 5, name: "Nuno Bravo",      driverRef: "Nuno Bravo",      psnId: "N17",           time: "",           gap: "1 Volta",  penalty: 0,           points: 10, pole: false, fastestLap: false },
                { pos: 6, name: "Sérgio Marques",  driverRef: "Sérgio Marques",  psnId: "S. Marques",    time: "",           gap: "NC",       penalty: 0,           points: 8,  pole: false, fastestLap: false }
              ]
            },
            {
              type: "race",
              label: "Corrida 2",
              duration: "20 min",
              fastestLapTime: "1:22.028",
              results: [
                { pos: 1, name: "Bruno Teixeira",  driverRef: "Bruno Teixeira",  psnId: "RTP_Brunocm97", time: "21:00.373", gap: "",        penalty: 0,           points: 26, pole: false, fastestLap: true  },
                { pos: 2, name: "Rodrigo Marques", driverRef: "Rodrigo Marques", psnId: "100maneiraz",   time: "",           gap: "+00.395", penalty: 0,           points: 18, pole: false, fastestLap: false },
                { pos: 3, name: "Nuno Bravo",      driverRef: "Nuno Bravo",      psnId: "N17",           time: "",           gap: "+02.056", penalty: 0,           points: 15, pole: false, fastestLap: false },
                { pos: 4, name: "Prost",           driverRef: "Prost",           psnId: "Prostt",        time: "",           gap: "+13.977", penalty: 0,           points: 12, pole: false, fastestLap: false },
                { pos: 5, name: "Ricardo Gamito",  driverRef: "Ricardo Gamito",  psnId: "PUPILO",        time: "",           gap: "+15.111", penalty: 0,           points: 10, pole: false, fastestLap: false },
                { pos: 6, name: "Wilson Barreto",  driverRef: "Wilson Barreto",  psnId: "Barreto",       time: "",           gap: "+16.441", penalty: "0:01.000",  points: 8,  pole: false, fastestLap: false }
              ]
            }
          ]
        },
        {
          round: 5,
          label: "Ronda 5",
          date: "14 de Agosto de 2026",
          track: "Goodwood Motor Circuit",
          car: "Mazda Spirit Racing Roadster 12R '25",
          sessions: [
            {
              type: "qualifying",
              label: "Qualificação",
              results: [
                { pos: 1,  name: "Bruno Teixeira",  driverRef: "Bruno Teixeira",  psnId: "RTP_Brunocm97", gap: "",        penalty: "", pole: true,  fastestLap: false, bestLap: "1:23.517" },
                { pos: 2,  name: "Rui Silva",       driverRef: "Rui Silva",       psnId: "Pandex",        gap: "+00.825", penalty: "", pole: false, fastestLap: false, bestLap: "1:24.342" },
                { pos: 3,  name: "Elias Torres",  driverRef: "Elias Torres",  psnId: "KezwiiK",       gap: "+00.944", penalty: "", pole: false, fastestLap: false, bestLap: "1:24.461" },
                { pos: 4,  name: "Bruno Silva",     driverRef: "Bruno Silva",     psnId: "BeMadPT",       gap: "+01.184", penalty: "", pole: false, fastestLap: false, bestLap: "1:24.701" },
                { pos: 5,  name: "Nuno Bravo",      driverRef: "Nuno Bravo",      psnId: "N17",           gap: "+01.285", penalty: "", pole: false, fastestLap: false, bestLap: "1:24.802" },
                { pos: 6,  name: "Rodrigo Marques", driverRef: "Rodrigo Marques", psnId: "100maneiraz",   gap: "+01.766", penalty: "", pole: false, fastestLap: false, bestLap: "1:25.283" },
                { pos: 7,  name: "Pedro Venda",     driverRef: "Pedro Venda",     psnId: "Pedro Venda",   gap: "+02.879", penalty: "", pole: false, fastestLap: false, bestLap: "1:26.396" },
                { pos: 8,  name: "João Festas",     driverRef: "João Festas",     psnId: "Festas Racing", gap: "+03.971", penalty: "", pole: false, fastestLap: false, bestLap: "1:27.488" },
                { pos: 9,  name: "Hugo Costa",      driverRef: "Hugo Costa",      psnId: "Hugo Costa",    gap: "+04.750", penalty: "", pole: false, fastestLap: false, bestLap: "1:28.267" },
                { pos: 10, name: "Pedro Dias",      driverRef: "Pedro Dias",      psnId: "RTP_Travincas24", gap: "+04.893", penalty: "", pole: false, fastestLap: false, bestLap: "1:28.410" },
                { pos: 11, name: "Ricardo Gamito",  driverRef: "Ricardo Gamito",  psnId: "PUPILO",        gap: "+07.070", penalty: "", pole: false, fastestLap: false, bestLap: "1:30.587" }
              ]
            },
            {
              type: "race",
              label: "Corrida 1",
              duration: "20 min",
              fastestLapTime: "1:23.012",
              results: [
                { pos: 1,  name: "Bruno Teixeira",  driverRef: "Bruno Teixeira",  psnId: "RTP_Brunocm97", time: "21:06.040", gap: "",           penalty: 0,           points: 26, pole: false, fastestLap: true  },
                { pos: 2,  name: "Bruno Silva",     driverRef: "Bruno Silva",     psnId: "BeMadPT",       time: "",           gap: "+1 Volta",   penalty: 0,           points: 18, pole: false, fastestLap: false },
                { pos: 3,  name: "Elias Torres",  driverRef: "Elias Torres",  psnId: "KezwiiK",       time: "",           gap: "+1 Volta",   penalty: 0,           points: 15, pole: false, fastestLap: false },
                { pos: 4,  name: "Rui Silva",       driverRef: "Rui Silva",       psnId: "Pandex",        time: "",           gap: "+1 Volta",   penalty: 0,           points: 12, pole: false, fastestLap: false },
                { pos: 5,  name: "João Festas",     driverRef: "João Festas",     psnId: "Festas Racing", time: "",           gap: "+1 Volta",   penalty: 0,           points: 10, pole: false, fastestLap: false },
                { pos: 6,  name: "Pedro Dias",      driverRef: "Pedro Dias",      psnId: "RTP_Travincas24", time: "",         gap: "+1 Volta",   penalty: 0,           points: 8,  pole: false, fastestLap: false },
                { pos: 7,  name: "Pedro Venda",     driverRef: "Pedro Venda",     psnId: "Pedro Venda",   time: "",           gap: "+1 Volta",   penalty: "0:01.000",  points: 6,  pole: false, fastestLap: false },
                { pos: 8,  name: "Hugo Costa",      driverRef: "Hugo Costa",      psnId: "Hugo Costa",    time: "",           gap: "+1 Volta",   penalty: 0,           points: 4,  pole: false, fastestLap: false },
                { pos: 9,  name: "Rodrigo Marques", driverRef: "Rodrigo Marques", psnId: "100maneiraz",   time: "",           gap: "+2 Voltas",  penalty: 0,           points: 2,  pole: false, fastestLap: false },
                { pos: 10, name: "Nuno Bravo",      driverRef: "Nuno Bravo",      psnId: "N17",           time: "",           gap: "NC",          penalty: 0,           points: 1,  pole: false, fastestLap: false }
              ]
            },
            {
              type: "race",
              label: "Corrida 2",
              duration: "20 min",
              fastestLapTime: "1:23.342",
              results: [
                { pos: 1, name: "Bruno Silva",     driverRef: "Bruno Silva",     psnId: "BeMadPT",         time: "20:05.658", gap: "",          penalty: 0, points: 25, pole: false, fastestLap: false },
                { pos: 2, name: "Bruno Teixeira",  driverRef: "Bruno Teixeira",  psnId: "RTP_Brunocm97",   time: "",           gap: "+00.317",   penalty: 0, points: 19, pole: false, fastestLap: true  },
                { pos: 3, name: "Nuno Bravo",      driverRef: "Nuno Bravo",      psnId: "N17",             time: "",           gap: "+02.210",   penalty: 0, points: 15, pole: false, fastestLap: false },
                { pos: 4, name: "Rui Silva",       driverRef: "Rui Silva",       psnId: "Pandex",          time: "",           gap: "+22.261",   penalty: 0, points: 12, pole: false, fastestLap: false },
                { pos: 5, name: "Elias Torres",  driverRef: "Elias Torres",  psnId: "KezwiiK",         time: "",           gap: "+23.337",   penalty: 0, points: 10, pole: false, fastestLap: false },
                { pos: 6, name: "Hugo Costa",      driverRef: "Hugo Costa",      psnId: "Hugo Costa",      time: "",           gap: "1 Volta",   penalty: 0, points: 8,  pole: false, fastestLap: false },
                { pos: 7, name: "Pedro Dias",      driverRef: "Pedro Dias",      psnId: "RTP_Travincas24", time: "",           gap: "2 Voltas",  penalty: 0, points: 6,  pole: false, fastestLap: false }
              ]
            }
          ]
        },
        {
          round: 6,
          label: "Ronda 6",
          date: "28 de Agosto de 2026",
          track: "Circuit Gilles Villeneuve",
          car: "Mazda Spirit Racing Roadster 12R '25",
          sessions: [
            {
              type: "qualifying",
              label: "Qualificação",
              results: [
                { pos: 1, name: "Bruno Teixeira", driverRef: "Bruno Teixeira", psnId: "RTP_Brunocm97", gap: "",        penalty: "", pole: true,  fastestLap: false, bestLap: "1:57.630" },
                { pos: 2, name: "Elias Torres",   driverRef: "Elias Torres",   psnId: "KezwiiK",       gap: "+00.566", penalty: "", pole: false, fastestLap: false, bestLap: "1:58.196" },
                { pos: 3, name: "Luis Gomes",     driverRef: "Luis Gomes",     psnId: "Laferia",       gap: "+01.229", penalty: "", pole: false, fastestLap: false, bestLap: "1:58.859" },
                { pos: 4, name: "Hugo Costa",     driverRef: "Hugo Costa",     psnId: "Hugo Costa",    gap: "+03.394", penalty: "", pole: false, fastestLap: false, bestLap: "2:01.024" }
              ]
            },
            {
              type: "race",
              label: "Corrida 1",
              duration: "20 min",
              fastestLapTime: "1:57.016",
              results: [
                { pos: 1, name: "Elias Torres",   driverRef: "Elias Torres",   psnId: "KezwiiK",       time: "21:49.401", gap: "",        penalty: 0,           points: 25, pole: false, fastestLap: false },
                { pos: 2, name: "Bruno Teixeira", driverRef: "Bruno Teixeira", psnId: "RTP_Brunocm97", time: "",           gap: "+00.060", penalty: 0,           points: 19, pole: false, fastestLap: true  },
                { pos: 3, name: "Luis Gomes",     driverRef: "Luis Gomes",     psnId: "Laferia",       time: "",           gap: "1 Volta", penalty: "0:01.000", points: 15, pole: false, fastestLap: false },
                { pos: 4, name: "Hugo Costa",     driverRef: "Hugo Costa",     psnId: "Hugo Costa",    time: "",           gap: "1 Volta", penalty: "0:01.000", points: 12, pole: false, fastestLap: false }
              ]
            },
            {
              type: "race",
              label: "Corrida 2",
              duration: "20 min",
              fastestLapTime: "1:55.158",
              results: [
                { pos: 1, name: "Luis Gomes",     driverRef: "Luis Gomes",     psnId: "Laferia",       time: "21:47.212", gap: "",        penalty: 0,           points: 25, pole: false, fastestLap: false },
                { pos: 2, name: "Bruno Teixeira", driverRef: "Bruno Teixeira", psnId: "RTP_Brunocm97", time: "",           gap: "+00.312", penalty: "0:03.000", points: 19, pole: false, fastestLap: true  },
                { pos: 3, name: "Elias Torres",   driverRef: "Elias Torres",   psnId: "KezwiiK",       time: "",           gap: "+28.594", penalty: "0:03.000", points: 15, pole: false, fastestLap: false },
                { pos: 4, name: "Hugo Costa",     driverRef: "Hugo Costa",     psnId: "Hugo Costa",    time: "",           gap: "+37.881", penalty: 0,           points: 12, pole: false, fastestLap: false }
              ]
            }
          ]
        }
      ]
    },

    /* ─────────────────────────────────────────────
       Campeonato Interno RTP — 7 rounds, F1 points (25-18-15-12-10-8-6-4-2-1).
       null = round not raced yet. A non-RTP guest who won R1 (Prostt) is
       left out, so everyone behind moves up one place.
       ───────────────────────────────────────────── */
    {
      competition: "interno",
      title: "Campeonato Interno RTP",
      subtitle: "Gran Turismo 7 · RTP Racing Team Project · 7 rondas · Classificação final",
      logo: "images/favicon-192.png",
      type: "drivers",
      nullLabel: "—",
      raceLegend: "Corrida (pontuação F1): 25 · 18 · 15 · 12 · 10 · 8 · 6 · 4 · 2 · 1 &nbsp;·&nbsp; Sprint: 8 · 7 · 6 · 5 · 4 · 3 · 2 · 1",
      roundLabels: ["R1", "R2", "R3", "R4", "R5", "R6", "R7"],
      drivers: [
        { name: "Rafael Agostinho",driverRef: "Rafael Agostinho",rounds: [25, 15, 25, 12, 25, 25, 25], total: 152 },
        { name: "Pedro Dias",      driverRef: "Pedro Dias",     rounds: [18, 12, 16, 18, 31, 18, 18], total: 131 },
        { name: "Bruno Teixeira",  driverRef: "Bruno Teixeira", rounds: [6, 18, 20, 25, 20, 15, 12], total: 116 },
        { name: "Wilson Barreto",  driverRef: "Wilson Barreto", rounds: [12, 25, 20, 15, 16, 12, 15], total: 115 },
        { name: "Miguel Cabral",   driverRef: "Miguel Cabral",  rounds: [15, 1, 9, 8, null, 10, 8], total: 51 },
        { name: "Hugo Costa",      driverRef: "Hugo Costa",     rounds: [1, 8, 1, 6, 7, 8, 6], total: 37 },
        { name: "Pedro Venda",     driverRef: "Pedro Venda",    rounds: [null, 0, 6, 10, 12, 6, null], total: 34 },
        { name: "Rui Silva",       driverRef: "Rui Silva",      rounds: [10, null, 6, null, null, null, 10], total: 26 },
        { name: "Tiago Freitas",   driverRef: "Tiago Freitas",  rounds: [null, null, 25, null, null, null, null], total: 25 },
        { name: "Sérgio Marques",  driverRef: "Sérgio Marques", rounds: [null, 6, null, null, 16, null, null], total: 22 },
        { name: "Rodrigo Marques", driverRef: "Rodrigo Marques",rounds: [4, 10, null, null, null, null, null], total: 14 },
        { name: "Luís Dantas",     driverRef: "Luís Dantas",    rounds: [8, 2, null, null, null, null, null], total: 10 },
        { name: "Pinto Moreira",   driverRef: "Pinto Moreira",  rounds: [null, null, 9, null, null, null, null], total: 9 },
        { name: "Luis Gomes",      driverRef: "Luis Gomes",     rounds: [2, 0, 0, null, 7, null, null], total: 9 },
        { name: "Leonnardo Raucci",driverRef: "Leonnardo Raucci",rounds: [null, 4, null, null, null, null, null], total: 4 }
      ],
      raceResults: [
        {
          round: 1,
          label: "Ronda 1",
          date: "3 de Outubro de 2026",
          track: "Deep Forest Raceway",
          sessions: [
            {
              type: "race",
              label: "Corrida",
              duration: "40 min",
              results: [
                { pos: 1,  name: "Rafael Agostinho", driverRef: "Rafael Agostinho", psnId: "R. Agostinho",    time: "", gap: "",          penalty: "", points: 25, pole: false, fastestLap: false },
                { pos: 2,  name: "Pedro Dias",       driverRef: "Pedro Dias",       psnId: "RTP_Travincas24", time: "", gap: "",          penalty: "", points: 18, pole: false, fastestLap: false },
                { pos: 3,  name: "Miguel Cabral",    driverRef: "Miguel Cabral",    psnId: "MattiAzores",     time: "", gap: "",          penalty: "", points: 15, pole: false, fastestLap: false },
                { pos: 4,  name: "Wilson Barreto",   driverRef: "Wilson Barreto",   psnId: "Barreto",         time: "", gap: "",          penalty: "", points: 12, pole: false, fastestLap: false },
                { pos: 5,  name: "Rui Silva",        driverRef: "Rui Silva",        psnId: "Pandex",          time: "", gap: "",          penalty: "", points: 10, pole: false, fastestLap: false },
                { pos: 6,  name: "Luís Dantas",      driverRef: "Luís Dantas",      psnId: "Luisikon_TCHT",   time: "", gap: "",          penalty: "", points: 8,  pole: false, fastestLap: false },
                { pos: 7,  name: "Bruno Teixeira",   driverRef: "Bruno Teixeira",   psnId: "RTP_Brunocm97",   time: "", gap: "",          penalty: "", points: 6,  pole: false, fastestLap: false },
                { pos: 8,  name: "Rodrigo Marques",  driverRef: "Rodrigo Marques",  psnId: "100maneiraz",     time: "", gap: "",          penalty: "", points: 4,  pole: false, fastestLap: false },
                { pos: 9,  name: "Luis Gomes",       driverRef: "Luis Gomes",       psnId: "Laferia",         time: "", gap: "",          penalty: "", points: 2,  pole: false, fastestLap: false },
                { pos: 10, name: "Hugo Costa",       driverRef: "Hugo Costa",       psnId: "Hugo Costa",      time: "", gap: "+1 Volta",  penalty: "", points: 1,  pole: false, fastestLap: false }
              ]
            }
          ]
        },
        {
          round: 2,
          label: "Ronda 2",
          date: "25 de Outubro de 2026",
          track: "Autódromo de Interlagos",
          sessions: [
            {
              type: "race",
              label: "Corrida",
              duration: "40 min",
              results: [
                { pos: 1   , name: "Wilson Barreto",   driverRef: "Wilson Barreto",   psnId: "Barreto",         time: "40:39.354", gap: "",          penalty: "", points: 25, pole: false, fastestLap: false, bestLap: "1:32.415" },
                { pos: 2   , name: "Bruno Teixeira",   driverRef: "Bruno Teixeira",   psnId: "RTP_Brunocm97",   time: "",          gap: "+05.121",   penalty: "", points: 18, pole: false, fastestLap: false, bestLap: "1:33.144" },
                { pos: 3   , name: "Rafael Agostinho", driverRef: "Rafael Agostinho", psnId: "R. Agostinho",    time: "",          gap: "+15.101",   penalty: "", points: 15, pole: false, fastestLap: false, bestLap: "1:32.785" },
                { pos: 4   , name: "Pedro Dias",       driverRef: "Pedro Dias",       psnId: "RTP_Travincas24", time: "",          gap: "+15.406",   penalty: "", points: 12, pole: false, fastestLap: true, bestLap: "1:31.548" },
                { pos: 5   , name: "Rodrigo Marques",  driverRef: "Rodrigo Marques",  psnId: "100maneiraz",     time: "",          gap: "+16.742",   penalty: "", points: 10, pole: false, fastestLap: false, bestLap: "1:33.883" },
                { pos: 6   , name: "Hugo Costa",       driverRef: "Hugo Costa",       psnId: "Hugo Costa",      time: "",          gap: "+1:02.828", penalty: "", points: 8 , pole: false, fastestLap: false, bestLap: "1:35.194" },
                { pos: 7   , name: "Sérgio Marques",   driverRef: "Sérgio Marques",   psnId: "S. Marques",      time: "",          gap: "+1:09.057", penalty: "", points: 6 , pole: false, fastestLap: false, bestLap: "1:32.449" },
                { pos: 8   , name: "Leonnardo Raucci", driverRef: "Leonnardo Raucci", psnId: "L.Raucci",        time: "",          gap: "+1 Volta",  penalty: "", points: 4 , pole: false, fastestLap: false, bestLap: "1:32.307" },
                { pos: 9   , name: "Luís Dantas",      driverRef: "Luís Dantas",      psnId: "Luisikon_TCHT",   time: "",          gap: "+1 Volta",  penalty: "", points: 2 , pole: false, fastestLap: false, bestLap: "1:34.570" },
                { pos: 10  , name: "Miguel Cabral",    driverRef: "Miguel Cabral",    psnId: "MattiAzores",     time: "",          gap: "+1 Volta",  penalty: "", points: 1 , pole: false, fastestLap: false, bestLap: "1:33.245" },
                { pos: 11  , name: "Luis Gomes",       driverRef: "Luis Gomes",       psnId: "Laferia",         time: "",          gap: "+2 Voltas", penalty: "", points: 0 , pole: false, fastestLap: false, bestLap: "1:34.729" },
                { pos: "NC", name: "Pedro Venda",      driverRef: "Pedro Venda",      psnId: "Pedro Venda",     time: "",          gap: "NC",        penalty: "", points: 0 , pole: false, fastestLap: false, bestLap: "1:33.561" }
              ]
            }
          ]
        },
        {
          round: 3,
          label: "Ronda 3",
          date: "8 de Novembro de 2026",
          track: "Autodrome Lago Maggiore — Completo",
          sessions: [
            {
              type: "race",
              label: "Sprint",
              duration: "7 voltas",
              results: [
                { pos: 1   , name: "Bruno Teixeira",   driverRef: "Bruno Teixeira",  psnId: "RTP_Brunocm97",   time: "13:55.866", gap: "",          penalty: "", points: 8, pole: false, fastestLap: false },
                { pos: 2   , name: "Rafael Agostinho", driverRef: "Rafael Agostinho",psnId: "R. Agostinho",    time: "", gap: "+02.209",   penalty: "", points: 7, pole: false, fastestLap: false },
                { pos: 3   , name: "Pedro Dias",       driverRef: "Pedro Dias",      psnId: "RTP_Travincas24", time: "", gap: "+04.169",   penalty: "", points: 6, pole: false, fastestLap: false },
                { pos: 4   , name: "Wilson Barreto",   driverRef: "Wilson Barreto",  psnId: "Barreto",         time: "", gap: "+05.477",   penalty: "+1.000", points: 5, pole: false, fastestLap: false },
                { pos: 5   , name: "Rui Silva",        driverRef: "Rui Silva",       psnId: "Pandex",          time: "", gap: "+12.142",   penalty: "", points: 4, pole: false, fastestLap: false },
                { pos: 6   , name: "Pinto Moreira",    driverRef: "Pinto Moreira",    psnId: "LOrD_TriPeiRo",   time: "", gap: "+13.764",   penalty: "", points: 3, pole: false, fastestLap: false },
                { pos: 7   , name: "Pedro Venda",      driverRef: "Pedro Venda",     psnId: "Pedro Venda",     time: "", gap: "+22.825",   penalty: "", points: 2, pole: false, fastestLap: false },
                { pos: 8   , name: "Miguel Cabral",    driverRef: "Miguel Cabral",   psnId: "MattiAzores",     time: "", gap: "+23.403",   penalty: "", points: 1, pole: false, fastestLap: false },
                { pos: 9   , name: "Luis Gomes",       driverRef: "Luis Gomes",      psnId: "Laferia",         time: "", gap: "+37.338",   penalty: "", points: 0, pole: false, fastestLap: false },
                { pos: 10  , name: "Hugo Costa",       driverRef: "Hugo Costa",      psnId: "Hugo Costa",      time: "", gap: "+52.563",   penalty: "", points: 0, pole: false, fastestLap: false },
                { pos: 11  , name: "Tiago Freitas",    driverRef: "Tiago Freitas",   psnId: "Tiag0_27",        time: "", gap: "+57.978",   penalty: "", points: 0, pole: false, fastestLap: false }
              ]
            },
            {
              type: "race",
              label: "Corrida",
              duration: "40 min",
              results: [
                { pos: 1   , name: "Tiago Freitas",    driverRef: "Tiago Freitas",   psnId: "Tiag0_27",        time: "40:29.465", gap: "",          penalty: "", points: 25, pole: false, fastestLap: false },
                { pos: 2   , name: "Rafael Agostinho", driverRef: "Rafael Agostinho",psnId: "R. Agostinho",    time: "", gap: "+03.143",   penalty: "", points: 18, pole: false, fastestLap: false },
                { pos: 3   , name: "Wilson Barreto",   driverRef: "Wilson Barreto",  psnId: "Barreto",         time: "", gap: "+07.039",   penalty: "", points: 15, pole: false, fastestLap: false },
                { pos: 4   , name: "Bruno Teixeira",   driverRef: "Bruno Teixeira",  psnId: "RTP_Brunocm97",   time: "", gap: "+15.637",   penalty: "", points: 12, pole: false, fastestLap: false },
                { pos: 5   , name: "Pedro Dias",       driverRef: "Pedro Dias",      psnId: "RTP_Travincas24", time: "", gap: "+16.005",   penalty: "", points: 10, pole: false, fastestLap: false },
                { pos: 6   , name: "Miguel Cabral",    driverRef: "Miguel Cabral",   psnId: "MattiAzores",     time: "", gap: "+43.488",   penalty: "", points: 8, pole: false, fastestLap: false },
                { pos: 7   , name: "Pinto Moreira",    driverRef: "Pinto Moreira",    psnId: "LOrD_TriPeiRo",   time: "", gap: "+46.224",   penalty: "", points: 6, pole: false, fastestLap: false },
                { pos: 8   , name: "Pedro Venda",      driverRef: "Pedro Venda",     psnId: "Pedro Venda",     time: "", gap: "+1:11.872", penalty: "", points: 4, pole: false, fastestLap: false },
                { pos: 9   , name: "Rui Silva",        driverRef: "Rui Silva",       psnId: "Pandex",          time: "", gap: "Em pista",  penalty: "", points: 2, pole: false, fastestLap: false },
                { pos: 10  , name: "Hugo Costa",       driverRef: "Hugo Costa",      psnId: "Hugo Costa",      time: "", gap: "+1 Volta",  penalty: "", points: 1, pole: false, fastestLap: false },
                { pos: 11  , name: "Luis Gomes",       driverRef: "Luis Gomes",      psnId: "Laferia",         time: "", gap: "+1 Volta",  penalty: "", points: 0, pole: false, fastestLap: false }
              ]
            }
          ]
        },
        {
          round: 4,
          label: "Ronda 4",
          date: "22 de Novembro de 2026",
          track: "Spa-Francorchamps — Traçado 24h",
          sessions: [
            {
              type: "race",
              label: "Corrida",
              duration: "40 min",
              fastestLapTime: "2:03.698 · Wilson Barreto",
              results: [
                { pos: 1,   name: "Bruno Teixeira",   driverRef: "Bruno Teixeira",   psnId: "RTP_Brunocm97",   time: "40:56.007", gap: "",          penalty: "", points: 25, pole: false, fastestLap: false, bestLap: "2:06.011", car: "M Hybrid V8 '25" },
                { pos: 2,   name: "Pedro Dias",       driverRef: "Pedro Dias",       psnId: "RTP_Travincas24", time: "",          gap: "+15.794",   penalty: "", points: 18, pole: false, fastestLap: false, bestLap: "2:08.261", car: "M Hybrid V8 '25" },
                { pos: 3,   name: "Wilson Barreto",   driverRef: "Wilson Barreto",   psnId: "Barreto",         time: "",          gap: "+40.083",   penalty: "", points: 15, pole: false, fastestLap: true, bestLap: "2:03.698", car: "963 '24" },
                { pos: 4,   name: "Rafael Agostinho", driverRef: "Rafael Agostinho", psnId: "R. Agostinho",    time: "",          gap: "+51.609",   penalty: "", points: 12, pole: false, fastestLap: false, bestLap: "2:07.624", car: "963 '24" },
                { pos: 5,   name: "Pedro Venda",      driverRef: "Pedro Venda",      psnId: "Pedro Venda",     time: "",          gap: "+53.136",   penalty: "", points: 10, pole: false, fastestLap: false, bestLap: "2:10.545", car: "963 '24" },
                { pos: 6,   name: "Miguel Cabral",    driverRef: "Miguel Cabral",    psnId: "MattiAzores",     time: "",          gap: "+1 Volta",  penalty: "", points: 8,  pole: false, fastestLap: false, bestLap: "2:07.943", car: "963 '24" },
                { pos: 7,   name: "Hugo Costa",       driverRef: "Hugo Costa",       psnId: "Hugo Costa",      time: "",          gap: "+2 Voltas", penalty: "", points: 6,  pole: false, fastestLap: false, bestLap: "2:12.293", car: "M Hybrid V8 '25" }
              ]
            }
          ]
        },
        {
          round: 5,
          label: "Ronda 5",
          date: "6 de Dezembro de 2026",
          track: "Nürburgring — GP (Sprint) · 24h (Endurance)",
          sessions: [
            {
              type: "race",
              label: "Sprint · Nürburgring GP",
              duration: "20 min",
              results: [
                { pos: 1, name: "Sérgio Marques", driverRef: "Sérgio Marques", psnId: "S. Marques", time: "12:40.948", gap: "", penalty: "", points: 8, pole: false, fastestLap: false },
                { pos: 2, name: "Rafael Agostinho", driverRef: "Rafael Agostinho", psnId: "R. Agostinho", time: "", gap: "+00.225", penalty: "", points: 7, pole: false, fastestLap: false },
                { pos: 3, name: "Pedro Dias", driverRef: "Pedro Dias", psnId: "RTP_Travincas24", time: "", gap: "+02.703", penalty: "", points: 6, pole: false, fastestLap: false },
                { pos: 4, name: "Bruno Teixeira", driverRef: "Bruno Teixeira", psnId: "RTP_Brunocm97", time: "", gap: "+07.726", penalty: "", points: 5, pole: false, fastestLap: false },
                { pos: 5, name: "Wilson Barreto", driverRef: "Wilson Barreto", psnId: "Barreto", time: "", gap: "+08.565", penalty: "", points: 4, pole: false, fastestLap: false },
                { pos: 6, name: "Hugo Costa", driverRef: "Hugo Costa", psnId: "Hugo Costa", time: "", gap: "Em pista", penalty: "", points: 3, pole: false, fastestLap: false },
                { pos: 7, name: "Pedro Venda", driverRef: "Pedro Venda", psnId: "Pedro Venda", time: "", gap: "Em pista", penalty: "", points: 2, pole: false, fastestLap: false },
                { pos: 8, name: "Luis Gomes", driverRef: "Luis Gomes", psnId: "Laferia", time: "", gap: "Em pista", penalty: "", points: 1, pole: false, fastestLap: false }
              ]
            },
            {
              type: "race",
              label: "Endurance · 24h Nürburgring",
              duration: "40 min",
              results: [
                { pos: 1, name: "Pedro Dias", driverRef: "Pedro Dias", psnId: "RTP_Travincas24", time: "42:16.265", gap: "", penalty: "", points: 25, pole: false, fastestLap: false },
                { pos: 2, name: "Rafael Agostinho", driverRef: "Rafael Agostinho", psnId: "R. Agostinho", time: "", gap: "+09.902", penalty: "", points: 18, pole: false, fastestLap: false },
                { pos: 3, name: "Bruno Teixeira", driverRef: "Bruno Teixeira", psnId: "RTP_Brunocm97", time: "", gap: "+54.303", penalty: "", points: 15, pole: false, fastestLap: false },
                { pos: 4, name: "Wilson Barreto", driverRef: "Wilson Barreto", psnId: "Barreto", time: "", gap: "+1:17.390", penalty: "", points: 12, pole: false, fastestLap: false },
                { pos: 5, name: "Pedro Venda", driverRef: "Pedro Venda", psnId: "Pedro Venda", time: "", gap: "Em pista", penalty: "", points: 10, pole: false, fastestLap: false },
                { pos: 6, name: "Sérgio Marques", driverRef: "Sérgio Marques", psnId: "S. Marques", time: "", gap: "Em pista", penalty: "", points: 8, pole: false, fastestLap: false },
                { pos: 7, name: "Luis Gomes", driverRef: "Luis Gomes", psnId: "Laferia", time: "", gap: "Em pista", penalty: "", points: 6, pole: false, fastestLap: false },
                { pos: 8, name: "Hugo Costa", driverRef: "Hugo Costa", psnId: "Hugo Costa", time: "", gap: "Em pista", penalty: "", points: 4, pole: false, fastestLap: false }
              ]
            }
          ]
        },
        {
          round: 6,
          label: "Ronda 6",
          date: "20 de Dezembro de 2026",
          track: "Daytona — Circuito de Estrada",
          sessions: [
            {
              type: "race",
              label: "Corrida",
              duration: "60 min",
              fastestLapTime: "1:33.642 · Wilson Barreto",
              results: [
                { pos: 1, name: "Rafael Agostinho", driverRef: "Rafael Agostinho", psnId: "R. Agostinho", time: "1:00:37.580", gap: "", penalty: "", points: 25, pole: false, fastestLap: false, bestLap: "1:33.847", car: "499P '23" },
                { pos: 2, name: "Pedro Dias", driverRef: "Pedro Dias", psnId: "RTP_Travincas24", time: "", gap: "+17.606", penalty: "", points: 18, pole: false, fastestLap: false, bestLap: "1:34.420", car: "9X8 '25" },
                { pos: 3, name: "Bruno Teixeira", driverRef: "Bruno Teixeira", psnId: "RTP_Brunocm97", time: "", gap: "+21.488", penalty: "", points: 15, pole: false, fastestLap: false, bestLap: "1:34.087", car: "499P '23" },
                { pos: 4, name: "Wilson Barreto", driverRef: "Wilson Barreto", psnId: "Barreto", time: "", gap: "+27.008", penalty: "", points: 12, pole: false, fastestLap: true, bestLap: "1:33.642", car: "499P '23" },
                { pos: 5, name: "Miguel Cabral", driverRef: "Miguel Cabral", psnId: "MattiAzores", time: "", gap: "+1 Volta", penalty: "", points: 10, pole: false, fastestLap: false, bestLap: "1:36.038", car: "963 '24" },
                { pos: 6, name: "Hugo Costa", driverRef: "Hugo Costa", psnId: "Hugo Costa", time: "", gap: "+1 Volta", penalty: "", points: 8, pole: false, fastestLap: false, bestLap: "1:36.442", car: "9X8 '25" },
                { pos: 7, name: "Pedro Venda", driverRef: "Pedro Venda", psnId: "Pedro Venda", time: "", gap: "+2 Voltas", penalty: "", points: 6, pole: false, fastestLap: false, bestLap: "1:37.181", car: "499P '23" }
              ]
            }
          ]
        },
        {
          round: 7,
          label: "Ronda 7",
          date: "27 de Dezembro de 2026",
          track: "Le Mans — Circuit des 24 Heures du Mans",
          sessions: [
            {
              type: "race",
              label: "Corrida",
              duration: "40 min",
              fastestLapTime: "3:29.271 · Rafael Agostinho",
              results: [
                { pos: 1, name: "Rafael Agostinho", driverRef: "Rafael Agostinho", psnId: "R. Agostinho", time: "42:56.707", gap: "", penalty: "", points: 25, pole: false, fastestLap: true, bestLap: "3:29.271", car: "499P '23" },
                { pos: 2, name: "Pedro Dias", driverRef: "Pedro Dias", psnId: "RTP_Travincas24", time: "", gap: "+06.788", penalty: "", points: 18, pole: false, fastestLap: false, bestLap: "3:33.567", car: "499P '23" },
                { pos: 3, name: "Wilson Barreto", driverRef: "Wilson Barreto", psnId: "Barreto", time: "", gap: "+17.150", penalty: "", points: 15, pole: false, fastestLap: false, bestLap: "3:30.538", car: "9X8 '25" },
                { pos: 4, name: "Bruno Teixeira", driverRef: "Bruno Teixeira", psnId: "RTP_Brunocm97", time: "", gap: "Em pista", penalty: "", points: 12, pole: false, fastestLap: false, bestLap: "3:31.368", car: "499P '23" },
                { pos: 5, name: "Rui Silva", driverRef: "Rui Silva", psnId: "Pandex", time: "", gap: "Em pista", penalty: "", points: 10, pole: false, fastestLap: false, bestLap: "3:30.083", car: "499P '23" },
                { pos: 6, name: "Miguel Cabral", driverRef: "Miguel Cabral", psnId: "MattiAzores", time: "", gap: "+1 Volta", penalty: "0:03.000", points: 8, pole: false, fastestLap: false, bestLap: "3:31.297", car: "963 '24" },
                { pos: 7, name: "Hugo Costa", driverRef: "Hugo Costa", psnId: "Hugo Costa", time: "", gap: "+2 Voltas", penalty: "", points: 6, pole: false, fastestLap: false, bestLap: "3:41.173", car: "9X8 '25" }
              ]
            }
          ]
        }
      ]
    },

    /* ─────────────────────────────────────────────
       LPGT 2027 — Liga Portugal GT · Sprint Series (external, 6 rondas).
       Championship table fills in from R1 (janeiro 2027). The time-trial
       sessions (tomadas de tempos) come first as their own "round".
       ───────────────────────────────────────────── */
    {
      competition: "lpgt2027",
      title: "Liga Portugal GT 2027",
      subtitle: "Gran Turismo 7 · Sprint Series · Competição Externa · 6 rondas · janeiro a junho de 2027",
      logo: "images/LOGO%20LPGTEVENTS.png",
      type: "drivers",
      nullLabel: "—",
      emptyLabel: "A classificação do campeonato começa na 1.ª ronda (SUGO, 11 a 15 de janeiro de 2027).",
      raceLegend: "Tomada de tempos (Dragon Trail Jardins invertida · Peugeot RCZ Gr.3): pilotos distribuídos pelas salas por tempo · gap para o mais rápido da sala · a laranja os pilotos RTP · Bruno Teixeira GT1 Sala A (segundas), Wilson Barreto GT1 Sala B (terças), Pedro Venda GT3 Sala A (sextas), sempre às 22h00",
      roundLabels: ["R1", "R2", "R3", "R4", "R5", "R6"],
      roundFlags: ["jp", "gb", "es", "de", "at", "be"],
      drivers: [],
      raceResults: [
        {
          round: 0,
          label: "Tomada de Tempos",
          date: "30 Nov – 4 Dez 2026",
          track: "Dragon Trail — Jardins (invertida)",
          car: "Peugeot RCZ Gr.3",
          sessions: [
            {
              type: "qualifying",
              label: "GT1 · Sala A",
              note: "Segundas · 22h00",
              results: [
                {pos: 1, name: "BPM_Migas <span style=\"opacity:.55;font-size:.85em\">· BOM_Migas</span>", driverRef: "—", psnId: "BOM_Migas", gap: "—", bestLap: "Entrada direta", penalty: "", fastestLap: false},
                {pos: 2, name: "cesarini <span style=\"opacity:.55;font-size:.85em\">· Cesar7Almeida26</span>", driverRef: "—", psnId: "Cesar7Almeida26", gap: "—", bestLap: "Entrada direta", penalty: "", fastestLap: false},
                {pos: 3, name: "Domparreira <span style=\"opacity:.55;font-size:.85em\">· Domparreira</span>", driverRef: "—", psnId: "Domparreira", gap: "—", bestLap: "Entrada direta", penalty: "", fastestLap: false},
                {pos: 4, name: "Pred_Hakuna#17 <span style=\"opacity:.55;font-size:.85em\">· Loolvsxd77</span>", driverRef: "—", psnId: "Loolvsxd77", gap: "—", bestLap: "Entrada direta", penalty: "", fastestLap: false},
                {pos: 5, name: "ORT_gomes <span style=\"opacity:.55;font-size:.85em\">· ORT_gomes</span>", driverRef: "—", psnId: "ORT_gomes", gap: "—", bestLap: "Entrada direta", penalty: "", fastestLap: false},
                {pos: 6, name: "Joey <span style=\"opacity:.55;font-size:.85em\">· RCC_Joey</span>", driverRef: "—", psnId: "RCC_Joey", gap: "—", bestLap: "Entrada direta", penalty: "", fastestLap: false},
                {pos: 7, name: "João Gomes <span style=\"opacity:.55;font-size:.85em\">· STONKS_1997</span>", driverRef: "—", psnId: "STONKS_1997", gap: "—", bestLap: "Entrada direta", penalty: "", fastestLap: false},
                {pos: 8, name: "Bruno Teixeira", driverRef: "Bruno Teixeira", psnId: "Brunocm1997", gap: "—", bestLap: "1:30.729", penalty: "", fastestLap: true, ourDriver: true},
                {pos: 9, name: "Telmo Custódio <span style=\"opacity:.55;font-size:.85em\">· Telmo2430</span>", driverRef: "—", psnId: "Telmo2430", gap: "+00.097", bestLap: "1:30.826", penalty: "", fastestLap: false},
                {pos: 10, name: "Fabio Santos <span style=\"opacity:.55;font-size:.85em\">· FSthemagic46</span>", driverRef: "—", psnId: "FSthemagic46", gap: "+00.120", bestLap: "1:30.849", penalty: "", fastestLap: false},
                {pos: 11, name: "João Portugal <span style=\"opacity:.55;font-size:.85em\">· Portas_e_Janelas</span>", driverRef: "—", psnId: "Portas_e_Janelas", gap: "+00.152", bestLap: "1:30.881", penalty: "", fastestLap: false},
                {pos: 12, name: "Rui Pereira <span style=\"opacity:.55;font-size:.85em\">· MisterPereira14</span>", driverRef: "—", psnId: "MisterPereira14", gap: "+00.227", bestLap: "1:30.956", penalty: "", fastestLap: false},
                {pos: 13, name: "Flávio Azevedo <span style=\"opacity:.55;font-size:.85em\">· Pred_Alface#33</span>", driverRef: "—", psnId: "Pred_Alface#33", gap: "+00.244", bestLap: "1:30.973", penalty: "", fastestLap: false},
                {pos: 14, name: "Abilio Costa <span style=\"opacity:.55;font-size:.85em\">· Pre_ABilio</span>", driverRef: "—", psnId: "Pre_ABilio", gap: "+00.250", bestLap: "1:30.979", penalty: "", fastestLap: false}
              ]
            },
            {
              type: "qualifying",
              label: "GT1 · Sala B",
              note: "Terças · 22h00",
              results: [
                {pos: 1, name: "Nuno Pica <span style=\"opacity:.55;font-size:.85em\">· Sir_Pika</span>", driverRef: "—", psnId: "Sir_Pika", gap: "—", bestLap: "1:31.002", penalty: "", fastestLap: true},
                {pos: 2, name: "Nuno Goncalves <span style=\"opacity:.55;font-size:.85em\">· Pred_Karycaz#09</span>", driverRef: "—", psnId: "Pred_Karycaz#09", gap: "+00.010", bestLap: "1:31.012", penalty: "", fastestLap: false},
                {pos: 3, name: "Edgar Santos <span style=\"opacity:.55;font-size:.85em\">· Doge_VII</span>", driverRef: "—", psnId: "Doge_VII", gap: "+00.045", bestLap: "1:31.047", penalty: "", fastestLap: false},
                {pos: 4, name: "Daniel Rosa <span style=\"opacity:.55;font-size:.85em\">· Pred_83DAN</span>", driverRef: "—", psnId: "Pred_83DAN", gap: "+00.087", bestLap: "1:31.089", penalty: "", fastestLap: false},
                {pos: 5, name: "Micael Neves <span style=\"opacity:.55;font-size:.85em\">· micaelneves87</span>", driverRef: "—", psnId: "micaelneves87", gap: "+00.100", bestLap: "1:31.102", penalty: "", fastestLap: false},
                {pos: 6, name: "Sérgio Guedes <span style=\"opacity:.55;font-size:.85em\">· SGuedes-_-4R</span>", driverRef: "—", psnId: "SGuedes-_-4R", gap: "+00.114", bestLap: "1:31.116", penalty: "", fastestLap: false},
                {pos: 7, name: "LSRPACHECO <span style=\"opacity:.55;font-size:.85em\">· Sai Pacheco</span>", driverRef: "—", psnId: "Sai Pacheco", gap: "+00.147", bestLap: "1:31.149", penalty: "", fastestLap: false},
                {pos: 8, name: "Flavio Oliveira <span style=\"opacity:.55;font-size:.85em\">· One_f_oliveira</span>", driverRef: "—", psnId: "One_f_oliveira", gap: "+00.160", bestLap: "1:31.162", penalty: "", fastestLap: false},
                {pos: 9, name: "PRT Jhonny 20 <span style=\"opacity:.55;font-size:.85em\">· PRT_SILVAJHONNY</span>", driverRef: "—", psnId: "PRT_SILVAJHONNY", gap: "+00.211", bestLap: "1:31.213", penalty: "", fastestLap: false},
                {pos: 10, name: "Wilson Barreto", driverRef: "Wilson Barreto", psnId: "Wilson_thefirst", gap: "+00.213", bestLap: "1:31.215", penalty: "", fastestLap: false, ourDriver: true},
                {pos: 11, name: "Marjelin <span style=\"opacity:.55;font-size:.85em\">· Marjelin_pred#69</span>", driverRef: "—", psnId: "Marjelin_pred#69", gap: "+00.219", bestLap: "1:31.221", penalty: "", fastestLap: false},
                {pos: 12, name: "Carlos Miguel <span style=\"opacity:.55;font-size:.85em\">· Carlos_miguel58</span>", driverRef: "—", psnId: "Carlos_miguel58", gap: "+00.220", bestLap: "1:31.222", penalty: "", fastestLap: false},
                {pos: 13, name: "Pedro Martins <span style=\"opacity:.55;font-size:.85em\">· Djoliv</span>", driverRef: "—", psnId: "Djoliv", gap: "+00.221", bestLap: "1:31.223", penalty: "", fastestLap: false},
                {pos: 14, name: "Francisco Oliveira <span style=\"opacity:.55;font-size:.85em\">· Ocix10-_-4R</span>", driverRef: "—", psnId: "Ocix10-_-4R", gap: "+00.248", bestLap: "1:31.250", penalty: "", fastestLap: false}
              ]
            },
            {
              type: "qualifying",
              label: "GT2 · Sala A",
              note: "Quartas · 22h00",
              results: [
                {pos: 1, name: "TopChefe <span style=\"opacity:.55;font-size:.85em\">· topchefe100</span>", driverRef: "—", psnId: "topchefe100", gap: "—", bestLap: "1:31.273", penalty: "", fastestLap: true},
                {pos: 2, name: "Carlos Passarinho <span style=\"opacity:.55;font-size:.85em\">· Cfilipe</span>", driverRef: "—", psnId: "Cfilipe", gap: "+00.015", bestLap: "1:31.288", penalty: "", fastestLap: false},
                {pos: 3, name: "H Tavares <span style=\"opacity:.55;font-size:.85em\">· H_tavares18</span>", driverRef: "—", psnId: "H_tavares18", gap: "+00.047", bestLap: "1:31.320", penalty: "", fastestLap: false},
                {pos: 4, name: "H. Lopes <span style=\"opacity:.55;font-size:.85em\">· H_L_37</span>", driverRef: "—", psnId: "H_L_37", gap: "+00.062", bestLap: "1:31.335", penalty: "", fastestLap: false},
                {pos: 5, name: "FatBoy <span style=\"opacity:.55;font-size:.85em\">· ff_fatboy</span>", driverRef: "—", psnId: "ff_fatboy", gap: "+00.079", bestLap: "1:31.352", penalty: "", fastestLap: false},
                {pos: 6, name: "Pefes <span style=\"opacity:.55;font-size:.85em\">· Twitch_Pefes1323</span>", driverRef: "—", psnId: "Twitch_Pefes1323", gap: "+00.125", bestLap: "1:31.398", penalty: "", fastestLap: false},
                {pos: 7, name: "Ruben Semanas <span style=\"opacity:.55;font-size:.85em\">· Ruben_s_91</span>", driverRef: "—", psnId: "Ruben_s_91", gap: "+00.134", bestLap: "1:31.407", penalty: "", fastestLap: false},
                {pos: 8, name: "Bruno Cerqueira <span style=\"opacity:.55;font-size:.85em\">· GRID_Soneka</span>", driverRef: "—", psnId: "GRID_Soneka", gap: "+00.158", bestLap: "1:31.431", penalty: "", fastestLap: false},
                {pos: 9, name: "Vlad III <span style=\"opacity:.55;font-size:.85em\">· lostsoil</span>", driverRef: "—", psnId: "lostsoil", gap: "+00.185", bestLap: "1:31.458", penalty: "", fastestLap: false},
                {pos: 10, name: "Luis Torres <span style=\"opacity:.55;font-size:.85em\">· Luis_Torres2989</span>", driverRef: "—", psnId: "Luis_Torres2989", gap: "+00.195", bestLap: "1:31.468", penalty: "", fastestLap: false},
                {pos: 11, name: "Marco Francisco <span style=\"opacity:.55;font-size:.85em\">· CodFishSiniper</span>", driverRef: "—", psnId: "CodFishSiniper", gap: "+00.197", bestLap: "1:31.470", penalty: "", fastestLap: false},
                {pos: 12, name: "Alexandre Barreiros <span style=\"opacity:.55;font-size:.85em\">· A.Barreiros</span>", driverRef: "—", psnId: "A.Barreiros", gap: "+00.222", bestLap: "1:31.495", penalty: "", fastestLap: false},
                {pos: 13, name: "LSR_Sapo <span style=\"opacity:.55;font-size:.85em\">· Gordo_sapo</span>", driverRef: "—", psnId: "Gordo_sapo", gap: "+00.233", bestLap: "1:31.506", penalty: "", fastestLap: false},
                {pos: 14, name: "João Carneiro (JMCarneiro_PTM) <span style=\"opacity:.55;font-size:.85em\">· JoaoCarne1ro</span>", driverRef: "—", psnId: "JoaoCarne1ro", gap: "+00.248", bestLap: "1:31.521", penalty: "", fastestLap: false}
              ]
            },
            {
              type: "qualifying",
              label: "GT2 · Sala B",
              note: "Quintas · 22h00",
              results: [
                {pos: 1, name: "Shadow <span style=\"opacity:.55;font-size:.85em\">· RJAMES14</span>", driverRef: "—", psnId: "RJAMES14", gap: "—", bestLap: "1:31.524", penalty: "", fastestLap: true},
                {pos: 2, name: "marioscp <span style=\"opacity:.55;font-size:.85em\">· marioscp</span>", driverRef: "—", psnId: "marioscp", gap: "+00.010", bestLap: "1:31.534", penalty: "", fastestLap: false},
                {pos: 3, name: "Axe Steel <span style=\"opacity:.55;font-size:.85em\">· Axe Steel</span>", driverRef: "—", psnId: "Axe Steel", gap: "+00.024", bestLap: "1:31.548", penalty: "", fastestLap: false},
                {pos: 4, name: "Francisco Azevedo <span style=\"opacity:.55;font-size:.85em\">· F_Chikinho10</span>", driverRef: "—", psnId: "F_Chikinho10", gap: "+00.049", bestLap: "1:31.573", penalty: "", fastestLap: false},
                {pos: 5, name: "Cmr7 <span style=\"opacity:.55;font-size:.85em\">· Cmr7</span>", driverRef: "—", psnId: "Cmr7", gap: "+00.105", bestLap: "1:31.629", penalty: "", fastestLap: false},
                {pos: 6, name: "FLRebelo <span style=\"opacity:.55;font-size:.85em\">· Filipe-LRebelo</span>", driverRef: "—", psnId: "Filipe-LRebelo", gap: "+00.164", bestLap: "1:31.688", penalty: "", fastestLap: false},
                {pos: 7, name: "Rui Vilão <span style=\"opacity:.55;font-size:.85em\">· Lacost3_k1LL3r</span>", driverRef: "—", psnId: "Lacost3_k1LL3r", gap: "+00.164", bestLap: "1:31.688", penalty: "", fastestLap: false},
                {pos: 8, name: "Nuno Ferreira <span style=\"opacity:.55;font-size:.85em\">· Diabinho</span>", driverRef: "—", psnId: "Diabinho", gap: "+00.172", bestLap: "1:31.696", penalty: "", fastestLap: false},
                {pos: 9, name: "André Dias <span style=\"opacity:.55;font-size:.85em\">· PRT_Riango79</span>", driverRef: "—", psnId: "PRT_Riango79", gap: "+00.186", bestLap: "1:31.710", penalty: "", fastestLap: false},
                {pos: 10, name: "Manuel Santos <span style=\"opacity:.55;font-size:.85em\">· Pred_manu#66</span>", driverRef: "—", psnId: "Pred_manu#66", gap: "+00.208", bestLap: "1:31.732", penalty: "", fastestLap: false},
                {pos: 11, name: "Luis Calatré <span style=\"opacity:.55;font-size:.85em\">· Pred_trica#19</span>", driverRef: "—", psnId: "Pred_trica#19", gap: "+00.215", bestLap: "1:31.739", penalty: "", fastestLap: false},
                {pos: 12, name: "PRT - Hugo Lopes <span style=\"opacity:.55;font-size:.85em\">· Hyuugo85</span>", driverRef: "—", psnId: "Hyuugo85", gap: "+00.221", bestLap: "1:31.745", penalty: "", fastestLap: false},
                {pos: 13, name: "Hugo Matos <span style=\"opacity:.55;font-size:.85em\">· AatchuM</span>", driverRef: "—", psnId: "AatchuM", gap: "+00.227", bestLap: "1:31.751", penalty: "", fastestLap: false},
                {pos: 14, name: "Felipe Duarte <span style=\"opacity:.55;font-size:.85em\">· FellDuarte</span>", driverRef: "—", psnId: "FellDuarte", gap: "+00.252", bestLap: "1:31.776", penalty: "", fastestLap: false}
              ]
            },
            {
              type: "qualifying",
              label: "GT3 · Sala A",
              note: "Sextas · 22h00",
              results: [
                {pos: 1, name: "BPM_Zedko <span style=\"opacity:.55;font-size:.85em\">· Paulo_ZedKo</span>", driverRef: "—", psnId: "Paulo_ZedKo", gap: "—", bestLap: "1:31.779", penalty: "", fastestLap: true},
                {pos: 2, name: "PRT-DSANTOS38 <span style=\"opacity:.55;font-size:.85em\">· DMsantos93</span>", driverRef: "—", psnId: "DMsantos93", gap: "+00.018", bestLap: "1:31.797", penalty: "", fastestLap: false},
                {pos: 3, name: "PRT-Rafa_27 <span style=\"opacity:.55;font-size:.85em\">· PRT - Rafa_27</span>", driverRef: "—", psnId: "PRT - Rafa_27", gap: "+00.103", bestLap: "1:31.882", penalty: "", fastestLap: false},
                {pos: 4, name: "Tiago Cardoso <span style=\"opacity:.55;font-size:.85em\">· PRED_TiCardoso</span>", driverRef: "—", psnId: "PRED_TiCardoso", gap: "+00.113", bestLap: "1:31.892", penalty: "", fastestLap: false},
                {pos: 5, name: "Samuel Cardoso <span style=\"opacity:.55;font-size:.85em\">· Samuel</span>", driverRef: "—", psnId: "Samuel", gap: "+00.113", bestLap: "1:31.892", penalty: "", fastestLap: false},
                {pos: 6, name: "Emanuel Melo <span style=\"opacity:.55;font-size:.85em\">· Pred_imanR86</span>", driverRef: "—", psnId: "Pred_imanR86", gap: "+00.115", bestLap: "1:31.894", penalty: "", fastestLap: false},
                {pos: 7, name: "Marco Ferreira <span style=\"opacity:.55;font-size:.85em\">· GinTonic2022</span>", driverRef: "—", psnId: "GinTonic2022", gap: "+00.134", bestLap: "1:31.913", penalty: "", fastestLap: false},
                {pos: 8, name: "Fred Marques <span style=\"opacity:.55;font-size:.85em\">· FredMarques_46</span>", driverRef: "—", psnId: "FredMarques_46", gap: "+00.137", bestLap: "1:31.916", penalty: "", fastestLap: false},
                {pos: 9, name: "Carlos Ferreira <span style=\"opacity:.55;font-size:.85em\">· Carlosferreira00</span>", driverRef: "—", psnId: "Carlosferreira00", gap: "+00.150", bestLap: "1:31.929", penalty: "", fastestLap: false},
                {pos: 10, name: "Duarte Costa <span style=\"opacity:.55;font-size:.85em\">· FamiliarAFjuniorDu_AF</span>", driverRef: "—", psnId: "FamiliarAFjuniorDu_AF", gap: "+00.172", bestLap: "1:31.951", penalty: "", fastestLap: false},
                {pos: 11, name: "Pedro Venda", driverRef: "Pedro Venda", psnId: "FVenda117", gap: "+00.193", bestLap: "1:31.972", penalty: "", fastestLap: false, ourDriver: true},
                {pos: 12, name: "Marcelo Algarvio <span style=\"opacity:.55;font-size:.85em\">· M.Algarvio</span>", driverRef: "—", psnId: "M.Algarvio", gap: "+00.204", bestLap: "1:31.983", penalty: "", fastestLap: false},
                {pos: 13, name: "Frost <span style=\"opacity:.55;font-size:.85em\">· FMichael02</span>", driverRef: "—", psnId: "FMichael02", gap: "+00.264", bestLap: "1:32.043", penalty: "", fastestLap: false},
                {pos: 14, name: "Leonel Coelho <span style=\"opacity:.55;font-size:.85em\">· CoelhoMotors</span>", driverRef: "—", psnId: "CoelhoMotors", gap: "+00.310", bestLap: "1:32.089", penalty: "", fastestLap: false}
              ]
            },
            {
              type: "qualifying",
              label: "GT3 · Sala B",
              note: "Sextas · 22h00",
              results: [
                {pos: 1, name: "Emanuel Magalhaes <span style=\"opacity:.55;font-size:.85em\">· Emanuel_M2020</span>", driverRef: "—", psnId: "Emanuel_M2020", gap: "—", bestLap: "1:32.100", penalty: "", fastestLap: true},
                {pos: 2, name: "PRT_Magnorace <span style=\"opacity:.55;font-size:.85em\">· Magnorace</span>", driverRef: "—", psnId: "Magnorace", gap: "+00.012", bestLap: "1:32.112", penalty: "", fastestLap: false},
                {pos: 3, name: "Ghost <span style=\"opacity:.55;font-size:.85em\">· Ghost_iluminado1</span>", driverRef: "—", psnId: "Ghost_iluminado1", gap: "+00.026", bestLap: "1:32.126", penalty: "", fastestLap: false},
                {pos: 4, name: "Rui Morgado <span style=\"opacity:.55;font-size:.85em\">· Morgas</span>", driverRef: "—", psnId: "Morgas", gap: "+00.099", bestLap: "1:32.199", penalty: "", fastestLap: false},
                {pos: 5, name: "dragao77 <span style=\"opacity:.55;font-size:.85em\">· dragao1977</span>", driverRef: "—", psnId: "dragao1977", gap: "+00.131", bestLap: "1:32.231", penalty: "", fastestLap: false},
                {pos: 6, name: "Rabadabadu <span style=\"opacity:.55;font-size:.85em\">· Rabadabadu_4</span>", driverRef: "—", psnId: "Rabadabadu_4", gap: "+00.193", bestLap: "1:32.293", penalty: "", fastestLap: false},
                {pos: 7, name: "Zaga <span style=\"opacity:.55;font-size:.85em\">· LuisGonzaga8</span>", driverRef: "—", psnId: "LuisGonzaga8", gap: "+00.218", bestLap: "1:32.318", penalty: "", fastestLap: false},
                {pos: 8, name: "B.Moreira <span style=\"opacity:.55;font-size:.85em\">· BMoldaf</span>", driverRef: "—", psnId: "BMoldaf", gap: "+00.229", bestLap: "1:32.329", penalty: "", fastestLap: false},
                {pos: 9, name: "VP_powerman_74 <span style=\"opacity:.55;font-size:.85em\">· VP_powerman_74</span>", driverRef: "—", psnId: "VP_powerman_74", gap: "+00.231", bestLap: "1:32.331", penalty: "", fastestLap: false},
                {pos: 10, name: "André Tempest <span style=\"opacity:.55;font-size:.85em\">· M-Sport_Ribeiro</span>", driverRef: "—", psnId: "M-Sport_Ribeiro", gap: "+00.233", bestLap: "1:32.333", penalty: "", fastestLap: false},
                {pos: 11, name: "KidSilvestre <span style=\"opacity:.55;font-size:.85em\">· SS_SwiftGTI</span>", driverRef: "—", psnId: "SS_SwiftGTI", gap: "+00.276", bestLap: "1:32.376", penalty: "", fastestLap: false},
                {pos: 12, name: "XISPA <span style=\"opacity:.55;font-size:.85em\">· Xispa net</span>", driverRef: "—", psnId: "Xispa net", gap: "+00.320", bestLap: "1:32.420", penalty: "", fastestLap: false},
                {pos: 13, name: "Flash <span style=\"opacity:.55;font-size:.85em\">· Flash75_s</span>", driverRef: "—", psnId: "Flash75_s", gap: "+00.331", bestLap: "1:32.431", penalty: "", fastestLap: false},
                {pos: 14, name: "Fábio Eleutério <span style=\"opacity:.55;font-size:.85em\">· Pred_Eleuterio14</span>", driverRef: "—", psnId: "Pred_Eleuterio14", gap: "+00.375", bestLap: "1:32.475", penalty: "", fastestLap: false}
              ]
            },
            {
              type: "qualifying",
              label: "Super Sunday · Sala A",
              note: "Domingos · 22h00",
              results: [
                {pos: 1, name: "Tiago Fernandes <span style=\"opacity:.55;font-size:.85em\">· LSR_Fernandes</span>", driverRef: "—", psnId: "LSR_Fernandes", gap: "—", bestLap: "1:30.839", penalty: "", fastestLap: true},
                {pos: 2, name: "Dorito <span style=\"opacity:.55;font-size:.85em\">· Dorito___wee</span>", driverRef: "—", psnId: "Dorito___wee", gap: "+00.376", bestLap: "1:31.215", penalty: "", fastestLap: false},
                {pos: 3, name: "Rennan Cattem <span style=\"opacity:.55;font-size:.85em\">· RCattemPT</span>", driverRef: "—", psnId: "RCattemPT", gap: "+00.797", bestLap: "1:31.636", penalty: "", fastestLap: false},
                {pos: 4, name: "Ermelindo Monteiro <span style=\"opacity:.55;font-size:.85em\">· Congo-opcR24 PRT</span>", driverRef: "—", psnId: "Congo-opcR24 PRT", gap: "+00.846", bestLap: "1:31.685", penalty: "", fastestLap: false},
                {pos: 5, name: "Robin #8 <span style=\"opacity:.55;font-size:.85em\">· Azex-8</span>", driverRef: "—", psnId: "Azex-8", gap: "+01.472", bestLap: "1:32.311", penalty: "", fastestLap: false},
                {pos: 6, name: "Santi Moreira <span style=\"opacity:.55;font-size:.85em\">· Santi_moreira</span>", driverRef: "—", psnId: "Santi_moreira", gap: "+01.638", bestLap: "1:32.477", penalty: "", fastestLap: false},
                {pos: 7, name: "Martinix PTM <span style=\"opacity:.55;font-size:.85em\">· martini_ta</span>", driverRef: "—", psnId: "martini_ta", gap: "+01.688", bestLap: "1:32.527", penalty: "", fastestLap: false},
                {pos: 8, name: "Valter <span style=\"opacity:.55;font-size:.85em\">· clarinetes94</span>", driverRef: "—", psnId: "clarinetes94", gap: "+01.712", bestLap: "1:32.551", penalty: "", fastestLap: false},
                {pos: 9, name: "H de Sousa <span style=\"opacity:.55;font-size:.85em\">· H_deSousa_80</span>", driverRef: "—", psnId: "H_deSousa_80", gap: "+01.753", bestLap: "1:32.592", penalty: "", fastestLap: false},
                {pos: 10, name: "Helder Santos <span style=\"opacity:.55;font-size:.85em\">· Hsantos333</span>", driverRef: "—", psnId: "Hsantos333", gap: "+01.753", bestLap: "1:32.592", penalty: "", fastestLap: false},
                {pos: 11, name: "PRT Manilha13 <span style=\"opacity:.55;font-size:.85em\">· PRT_Manilha13</span>", driverRef: "—", psnId: "PRT_Manilha13", gap: "+01.815", bestLap: "1:32.654", penalty: "", fastestLap: false},
                {pos: 12, name: "GodDeviL <span style=\"opacity:.55;font-size:.85em\">· GodDeviL_PT</span>", driverRef: "—", psnId: "GodDeviL_PT", gap: "+01.876", bestLap: "1:32.715", penalty: "", fastestLap: false},
                {pos: 13, name: "Sainz_PT <span style=\"opacity:.55;font-size:.85em\">· P3dro Fernandes</span>", driverRef: "—", psnId: "P3dro Fernandes", gap: "+01.922", bestLap: "1:32.761", penalty: "", fastestLap: false},
                {pos: 14, name: "J. Silva <span style=\"opacity:.55;font-size:.85em\">· RCE_S.Silva</span>", driverRef: "—", psnId: "RCE_S.Silva", gap: "+02.020", bestLap: "1:32.859", penalty: "", fastestLap: false}
              ]
            },
            {
              type: "qualifying",
              label: "Super Sunday · Sala B",
              note: "Domingos · 22h00",
              results: [
                {pos: 1, name: "Slowdriver <span style=\"opacity:.55;font-size:.85em\">· Davidrelvas</span>", driverRef: "—", psnId: "Davidrelvas", gap: "—", bestLap: "1:32.910", penalty: "", fastestLap: true},
                {pos: 2, name: "Dani MK6 GTI <span style=\"opacity:.55;font-size:.85em\">· Dani MK6 GTI</span>", driverRef: "—", psnId: "Dani MK6 GTI", gap: "+00.019", bestLap: "1:32.929", penalty: "", fastestLap: false},
                {pos: 3, name: "Barbas_77 <span style=\"opacity:.55;font-size:.85em\">· Barbas_77</span>", driverRef: "—", psnId: "Barbas_77", gap: "+00.087", bestLap: "1:32.997", penalty: "", fastestLap: false},
                {pos: 4, name: "Pitbox_M@rco <span style=\"opacity:.55;font-size:.85em\">· MaRcoSilvaRiDeR</span>", driverRef: "—", psnId: "MaRcoSilvaRiDeR", gap: "+00.292", bestLap: "1:33.202", penalty: "", fastestLap: false},
                {pos: 5, name: "Fábio Toledo <span style=\"opacity:.55;font-size:.85em\">· Pred_Toledo#13</span>", driverRef: "—", psnId: "Pred_Toledo#13", gap: "+00.595", bestLap: "1:33.505", penalty: "", fastestLap: false},
                {pos: 6, name: "Mad Max <span style=\"opacity:.55;font-size:.85em\">· TeamSilvaRacing</span>", driverRef: "—", psnId: "TeamSilvaRacing", gap: "+00.937", bestLap: "1:33.847", penalty: "", fastestLap: false},
                {pos: 7, name: "xapas <span style=\"opacity:.55;font-size:.85em\">· xapas85</span>", driverRef: "—", psnId: "xapas85", gap: "+01.190", bestLap: "1:34.100", penalty: "", fastestLap: false},
                {pos: 8, name: "Brissos69 Pitbox <span style=\"opacity:.55;font-size:.85em\">· Brissos69</span>", driverRef: "—", psnId: "Brissos69", gap: "+01.277", bestLap: "1:34.187", penalty: "", fastestLap: false},
                {pos: 9, name: "Pedro Santos <span style=\"opacity:.55;font-size:.85em\">· springa00</span>", driverRef: "—", psnId: "springa00", gap: "+01.513", bestLap: "1:34.423", penalty: "", fastestLap: false},
                {pos: 10, name: "Prt_Ibiza <span style=\"opacity:.55;font-size:.85em\">· Ibiza_JP</span>", driverRef: "—", psnId: "Ibiza_JP", gap: "+01.538", bestLap: "1:34.448", penalty: "", fastestLap: false},
                {pos: 11, name: "OC_Stig <span style=\"opacity:.55;font-size:.85em\">· OC_Stig</span>", driverRef: "—", psnId: "OC_Stig", gap: "+01.827", bestLap: "1:34.737", penalty: "", fastestLap: false},
                {pos: 12, name: "OC_Rev <span style=\"opacity:.55;font-size:.85em\">· OC_Rev</span>", driverRef: "—", psnId: "OC_Rev", gap: "+01.833", bestLap: "1:34.743", penalty: "", fastestLap: false},
                {pos: 13, name: "OC_eui <span style=\"opacity:.55;font-size:.85em\">· OC_eui</span>", driverRef: "—", psnId: "OC_eui", gap: "+02.446", bestLap: "1:35.356", penalty: "", fastestLap: false},
                {pos: 14, name: "Bruno Pereira <span style=\"opacity:.55;font-size:.85em\">· Bruno Afonso Pereira</span>", driverRef: "—", psnId: "Bruno Afonso Pereira", gap: "+03.009", bestLap: "1:35.919", penalty: "", fastestLap: false}
              ]
            }
          ]
        },
        { round: 1, label: "Ronda 1", date: "11–15 Jan 2027", track: "SUGO", sessions: [ { type: "race", label: "Corrida", results: [] } ] },
        { round: 2, label: "Ronda 2", date: "8–12 Fev 2027", track: "Brands Hatch", sessions: [ { type: "race", label: "Corrida", results: [] } ] },
        { round: 3, label: "Ronda 3", date: "8–12 Mar 2027", track: "Barcelona-Catalunya", sessions: [ { type: "race", label: "Corrida", results: [] } ] },
        { round: 4, label: "Ronda 4", date: "12–16 Abr 2027", track: "Nürburgring GP", sessions: [ { type: "race", label: "Corrida", results: [] } ] },
        { round: 5, label: "Ronda 5", date: "3–7 Mai 2027", track: "Red Bull Ring", sessions: [ { type: "race", label: "Corrida", results: [] } ] },
        { round: 6, label: "Ronda 6", date: "31 Mai – 4 Jun 2027", track: "Circuit de Spa-Francorchamps", sessions: [ { type: "race", label: "Corrida", results: [] } ] }
      ]
    },

    {
      competition: "universitario",
      title: "Campeonato Inter Universitário UPV 2027",
      subtitle: "Gran Turismo 7 · Competição Externa · Universitat Politècnica de València · 5 rondas + fase final presencial · Piloto RTP: Pedro Venda (Universidade de Aveiro)",
      logo: "images/UNIVERSITARIO/LOGO_UPV_branco.svg",
      type: "drivers",
      nullLabel: "—",
      emptyLabel: "O campeonato começa na Ronda 1 (15 de fevereiro de 2027).",
      raceLegend: "Campeonato Inter Universitário UPV 2027",
      roundLabels: ["R1", "R2", "R3", "R4", "R5", "Final"],
      drivers: [],
      raceResults: [
        { round: 1, label: "Ronda 1", date: "15 Fev 2027", track: "A definir", sessions: [ { type: "race", label: "Corrida", results: [] } ] },
        { round: 2, label: "Ronda 2", date: "8 Mar 2027", track: "A definir", sessions: [ { type: "race", label: "Corrida", results: [] } ] },
        { round: 3, label: "Ronda 3", date: "5 Abr 2027", track: "A definir", sessions: [ { type: "race", label: "Corrida", results: [] } ] },
        { round: 4, label: "Ronda 4", date: "3 Mai 2027", track: "A definir", sessions: [ { type: "race", label: "Corrida", results: [] } ] },
        { round: 5, label: "Ronda 5", date: "14 Jun 2027", track: "A definir", sessions: [ { type: "race", label: "Corrida", results: [] } ] },
        { round: 6, label: "Fase Final", date: "10–11 Jul 2027", track: "Presencial · Universitat Politècnica de València", sessions: [ { type: "race", label: "Corrida", results: [] } ] }
      ]
    },

    {
      competition: "taca2027",
      title: "Taça Portugal GT 2027",
      subtitle: "Gran Turismo 7 · Taça · Competição Externa · 5 eliminatórias · fevereiro a junho de 2027",
      logo: "images/LOGO%20LPGTEVENTS.png",
      type: "drivers",
      nullLabel: "—",
      emptyLabel: "A Taça começa na 1.ª eliminatória (15 a 18 de fevereiro de 2027).",
      raceLegend: "Taça de Portugal GT 2027 · eliminatórias",
      roundLabels: ["E1", "E2", "E3", "E4", "E5"],
      drivers: [],
      raceResults: [
        { round: 1, label: "1.ª Eliminatória", date: "15–18 Fev 2027", track: "A definir", sessions: [ { type: "race", label: "Corrida", results: [] } ] },
        { round: 2, label: "2.ª Eliminatória", date: "15–18 Mar 2027", track: "A definir", sessions: [ { type: "race", label: "Corrida", results: [] } ] },
        { round: 3, label: "3.ª Eliminatória", date: "5–9 Abr 2027", track: "A definir", sessions: [ { type: "race", label: "Corrida", results: [] } ] },
        { round: 4, label: "4.ª Eliminatória", date: "17–19 Mai 2027", track: "A definir", sessions: [ { type: "race", label: "Corrida", results: [] } ] },
        { round: 5, label: "5.ª Eliminatória", date: "7–8 Jun 2027", track: "A definir", sessions: [ { type: "race", label: "Corrida", results: [] } ] }
      ]
    },


    /* ─────────────────────────────────────────────
       Liga Portugal GT — EXTERNAL competition. This is not run by
       RTP; only Pedro Venda races here for us, everyone else races
       for other teams. We only get a periodic overall standings
       snapshot (no round-by-round breakdown), so this uses
       type: "drivers-external" — a simpler POS/Piloto/Pontos table.
       ───────────────────────────────────────────── */
    {
      competition: "lpgt",
      title: "Liga Portugal GT 2026",
      subtitle: "Gran Turismo 7 · GT6 · Competição Externa · Classificação final · Após Ronda 6 (provisória)",
      logo: "images/LPGT_WORLDSERIES_LOGO.jpg",
      type: "drivers-external",
      drivers: [
        { name: "GT3RT_Flecha"    , driverRef: "GT3RT_Flecha"    , points: 137 },
        { name: "Pedro Venda"     , driverRef: "Pedro Venda"     , points: 113, ourDriver: true },
        { name: "Jatedoarroz"     , driverRef: "Jatedoarroz"     , points: 112 },
        { name: "Santimoreira"    , driverRef: "Santimoreira"    , points: 82  },
        { name: "Anderson Costa"  , driverRef: "Anderson Costa"  , points: 80  },
        { name: "Sainz"           , driverRef: "Sainz"           , points: 69  },
        { name: "Zeuskunha"       , driverRef: "Zeuskunha"       , points: 57  },
        { name: "Clarinetes"      , driverRef: "Clarinetes"      , points: 49  },
        { name: "Miguel85"        , driverRef: "Miguel85"        , points: 36  },
        { name: "Rafael Silva"    , driverRef: "Rafael Silva"    , points: 31  },
        { name: "Sport-Evo_Bruno" , driverRef: "Sport-Evo_Bruno" , points: 30  },
        { name: "Tenworms"        , driverRef: "Tenworms"        , points: 24  },
        { name: "Xapas"           , driverRef: "Xapas"           , points: 23  },
        { name: "Nyx_Racer"       , driverRef: "Nyx_Racer"       , points: 11  },
        { name: "Mad Max"         , driverRef: "Mad Max"         , points: 9   },
        { name: "Barbas77"        , driverRef: "Barbas77"        , points: 6   }
      ]
    },

    /* ─────────────────────────────────────────────
       Liga Endurance and Street Car Pitbox Cup II — EXTERNAL
       competitions, same simple POS/Piloto/Pontos table as LPGT.
       Add drivers as { name, driverRef, points, ourDriver } once
       results are out; an empty list shows a "no results yet" row.
       ───────────────────────────────────────────── */
    {
      competition: "endurance",
      title: "Liga Endurance",
      subtitle: "Gran Turismo 7 · Campeonato de resistência · Competição Externa · Fase Final concluída · RTP vence a Fase Final em Le Mans",
      logo: "images/LIGA ENDURANCE/LIGA_ENDURANCE_LOGO.png",
      type: "drivers-external",
      /* Multi-class: overall order below; "Geral", "GR1" and "GR3" tabs.
         Fields: name, tag (team tag), number, cls, car, team, wins, podiums, points */
      classes: ["GR1", "GR3"],
      teamLogos: {
        LET: "images/LIGA ENDURANCE/EQUIPAS/LET.jpg", URE: "images/LIGA ENDURANCE/EQUIPAS/URE.jpg", CERT: "images/LIGA ENDURANCE/EQUIPAS/CERT.png",
        RTP: "images/RTP_LOGO.png", MIT: "images/LIGA ENDURANCE/EQUIPAS/MIT.jpg", GTONE: "images/LIGA ENDURANCE/EQUIPAS/GTONE.jpg", SENNA: "images/LIGA ENDURANCE/EQUIPAS/SENNA.png",
        BPM: "images/LIGA ENDURANCE/EQUIPAS/BPM.png", F14: "images/LIGA ENDURANCE/EQUIPAS/F14.png", VM: "images/LIGA ENDURANCE/EQUIPAS/VM.png"
      },
      /* Per-round results. qualy: in-game name, ref = standings driver name */
      rounds: [
        { short: "R1", name: "Ronda 1 · Laguna Seca", date: "10/OUT", duration: "2h", qualy: {
          GR1: [
            { name: "R. Agostinho",     ref: "Rafael Agostinho",     car: "963 '24",              lap: "1:12.493", gap: "" },
            { name: "Pinto",            ref: "Eduardo Freitas",      car: "GR010 HYBRID '21",     lap: "1:12.791", gap: "+00.298" },
            { name: "V. Machado",       ref: "Victor Machado",       car: "M Hybrid V8 '25",      lap: "1:13.011", gap: "+00.518" },
            { name: "Lopess",           ref: "Lopess",               car: "499P '23",             lap: "1:13.836", gap: "+01.343" },
            { name: "Angelo Peruzzo",   ref: "Angelo Peruzzo",       car: "GR010 HYBRID '21",     lap: "1:14.110", gap: "+01.617" },
            { name: "GTOne_Cologneze",  ref: "João Paulo Cologneze", car: "9X8 '25",              lap: "1:14.899", gap: "+02.406" }
          ],
          GR3: [
            { name: "G. Tilapia",       ref: "Gabriel Sampaio",      car: "M6 GT3 Endurance Model '16", lap: "1:21.495", gap: "" },
            { name: "Pandex",           ref: "Pandex",               car: "Huracán GT3 '15",      lap: "1:21.713", gap: "+00.218" },
            { name: "Sodré",            ref: "Sodre",                car: "R8 LMS Evo '19",       lap: "1:21.769", gap: "+00.274" },
            { name: "Riick Corrêa",     ref: "Henrique Correa",      car: "Mercedes-AMG Motorsport", lap: "1:22.242", gap: "+00.747" },
            { name: "ieié costa",       ref: "Jose Costa",           car: "296 GT3 '23",          lap: "1:22.866", gap: "+01.371" },
            { name: "Legadoft",         ref: "Leandro Rezende",      car: "650S GT3 '15",         lap: "1:23.605", gap: "+02.110" },
            { name: "Ueslei",           ref: "Ueslei Silva",         car: "911 GT3 R (992) '22",  lap: "1:23.692", gap: "+02.197" }
          ]
        },
        race: [
          { name: "CAVERITO_BR",      ref: "Victor Machado",       car: "M Hybrid V8 '25",            time: "2:00:07.891", bestLap: "1:12.888" },
          { name: "edupfr",           ref: "Eduardo Freitas",      car: "GR010 HYBRID '21",           time: "+11.575",     bestLap: "1:13.172" },
          { name: "angeloperuzzo03",  ref: "Angelo Peruzzo",       car: "GR010 HYBRID '21",           time: "2 Voltas",    bestLap: "1:14.017" },
          { name: "Cologneze_BR_",    ref: "João Paulo Cologneze", car: "9X8 '25",                    time: "3 Voltas",    bestLap: "1:16.281" },
          { name: "tilapianot5",      ref: "Gabriel Sampaio",      car: "M6 GT3 Endurance Model '16", time: "9 Voltas",    bestLap: "1:21.904" },
          { name: "Pandafrass",       ref: "Pandex",               car: "Huracán GT3 '15",            time: "9 Voltas",    bestLap: "1:22.396" },
          { name: "mvmsodre",         ref: "Sodre",                car: "R8 LMS Evo '19",             time: "10 Voltas",   bestLap: "1:21.924" },
          { name: "Uesleiues",        ref: "Ueslei Silva",         car: "911 GT3 R (992) '22",        time: "12 Voltas",   bestLap: "1:24.023" },
          { name: "Legadoft",         ref: "Leandro Rezende",      car: "650S GT3 '15",               time: "13 Voltas",   bestLap: "1:25.153" },
          { name: "ieié costa",       ref: "Jose Costa",           car: "296 GT3 '23",                time: "15 Voltas",   bestLap: "1:24.440" },
          { name: "Riick Corrêa",     ref: "Henrique Correa",      car: "Mercedes-AMG Motorsport",    time: "NT",          bestLap: "1:23.056" },
          { name: "R. Agostinho",     ref: "Rafael Agostinho",     car: "963 '24",                    time: "NT",          bestLap: "1:14.598" },
          { name: "Lopess",           ref: "Lopess",               car: "499P '23",                   time: "NT",          bestLap: "1:15.756" }
        ] },
        { short: "R2", name: "Ronda 2 · Spa-Francorchamps (Layout 24h)", date: "17/OUT", duration: "2h", qualy: {
          GR1: [
            { name: "Wilson_TheFirst",  ref: "Wilson Barreto",       car: "963 '24",              lap: "2:02.029", gap: "" },
            { name: "CAVERITO_BR",      ref: "Victor Machado",       car: "M Hybrid V8 '25",      lap: "2:02.174", gap: "+00.145" },
            { name: "OCR_Manopado",     ref: "OCR_Manopado",         car: "9X8 '25",              lap: "2:03.787", gap: "+01.758" },
            { name: "Cologneze_BR_",    ref: "João Paulo Cologneze", car: "9X8 '25",              lap: "2:04.030", gap: "+02.001" },
            { name: "angeloperuzzo03",  ref: "Angelo Peruzzo",       car: "GR010 HYBRID '21",     lap: "2:04.751", gap: "+02.722" },
            { name: "viina_1",          ref: "viina_1",              car: "GR010 HYBRID '21",     lap: "2:07.232", gap: "+05.203" },
            { name: "QIXSKATE",         ref: "QIXSKATE",             car: "499P '23",             lap: "2:03.175", gap: "+01.146" }
          ],
          GR3: [
            { name: "RafaelAgostinh44", ref: "Rafael Agostinho GR3", car: "Huracán GT3 '15",      lap: "2:17.262", gap: "" },
            { name: "Kaps_033",         ref: "Kauã Patrick",         car: "R8 LMS Evo '19",       lap: "2:17.946", gap: "+00.684" },
            { name: "Josean-Dias",      ref: "Josean Dias",          car: "650S GT3 '15",         lap: "2:18.147", gap: "+00.885" },
            { name: "B_Catatau",        ref: "B_Catatau",            car: "Mercedes-AMG GT3 '20", lap: "2:19.317", gap: "+02.055" },
            { name: "ieieduda",         ref: "Jose Costa",           car: "296 GT3 '23",          lap: "2:19.738", gap: "+02.476" },
            { name: "vininhokiler",     ref: "vininhokiler",         car: "911 GT3 R (992) '22",  lap: "2:21.509", gap: "+04.247" }
          ]
        },
        race: [
          { name: "CAVERITO_BR",      ref: "Victor Machado",       car: "M Hybrid V8 '25",      time: "2:01:23.512", bestLap: "2:02.849" },
          { name: "Wilson_TheFirst",  ref: "Wilson Barreto",       car: "963 '24",              time: "+13.939",     bestLap: "2:01.950" },
          { name: "Cologneze_BR_",    ref: "João Paulo Cologneze", car: "9X8 '25",              time: "2 Voltas",    bestLap: "2:04.923" },
          { name: "OCR_Manopado",     ref: "OCR_Manopado",         car: "9X8 '25",              time: "2 Voltas",    bestLap: "2:03.475" },
          { name: "angeloperuzzo03",  ref: "Angelo Peruzzo",       car: "GR010 HYBRID '21",     time: "2 Voltas",    bestLap: "2:04.388" },
          { name: "Kaps_033",         ref: "Kauã Patrick",         car: "R8 LMS Evo '19",       time: "6 Voltas",    bestLap: "2:18.035" },
          { name: "RafaelAgostinh44", ref: "Rafael Agostinho GR3", car: "Huracán GT3 '15",      time: "6 Voltas",    bestLap: "2:17.593" },
          { name: "Josean-Dias",      ref: "Josean Dias",          car: "650S GT3 '15",         time: "7 Voltas",    bestLap: "2:18.745" },
          { name: "B_Catatau",        ref: "B_Catatau",            car: "Mercedes-AMG GT3 '20", time: "7 Voltas",    bestLap: "2:19.536" },
          { name: "vininhokiler",     ref: "vininhokiler",         car: "911 GT3 R (992) '22",  time: "8 Voltas",    bestLap: "2:20.348", penalty: "1:00.000" },
          { name: "ieieduda",         ref: "Jose Costa",           car: "296 GT3 '23",          time: "10 Voltas",   bestLap: "2:23.655", penalty: "1:00.000" },
          { name: "viina_1",          ref: "viina_1",              car: "GR010 HYBRID '21",     time: "DNF",         bestLap: "2:11.923" },
          { name: "QIXSKATE",         ref: "QIXSKATE",             car: "499P '23",             time: "DNF",         bestLap: "2:07.777" }
        ] },
        { short: "R3", name: "Ronda 3 · Interlagos", date: "24/OUT", duration: "2h", qualy: {
          GR1: [
            { name: "RafaelAgostinh44", ref: "Rafael Agostinho",     car: "963 '24",              lap: "1:21.498", gap: "" },
            { name: "edupfr",           ref: "Eduardo Freitas",      car: "GR010 HYBRID '21",     lap: "1:21.568", gap: "+00.070" },
            { name: "LSM_Matarazzo",    ref: "LSM_Matarazzo",        car: "M Hybrid V8 '25",      lap: "1:23.221", gap: "+01.723" },
            { name: "Cologneze_BR_",    ref: "João Paulo Cologneze", car: "9X8 '25",              lap: "1:23.333", gap: "+01.835" },
            { name: "Uesleiues",        ref: "Ueslei Silva GR1",     car: "GR010 HYBRID '21",     lap: "1:23.466", gap: "+01.968" },
            { name: "QIXSKATE",         ref: "QIXSKATE",             car: "499P '23",             lap: "1:23.516", gap: "+02.018" }
          ],
          GR3: [
            { name: "Pandafrass",       ref: "Pandex",               car: "Huracán GT3 '15",      lap: "1:31.477", gap: "" },
            { name: "RiickCorreaBR",    ref: "Henrique Correa",      car: "Mercedes-AMG GT3 '20", lap: "1:32.349", gap: "+00.872" },
            { name: "Josean-Dias",      ref: "Josean Dias",          car: "650S GT3 '15",         lap: "1:32.524", gap: "+01.047" },
            { name: "mvmsodre",         ref: "Sodre",                car: "R8 LMS Evo '19",       lap: "1:32.849", gap: "+01.372" },
            { name: "angeloperuzzo03",  ref: "Angelo Peruzzo GR3",   car: "911 GT3 R (992) '22",  lap: "1:33.266", gap: "+01.789" },
            { name: "ieieduda",         ref: "Jose Costa",           car: "296 GT3 '23",          lap: "1:33.604", gap: "+02.127" }
          ]
        },
        race: [
          { name: "RafaelAgostinh44", ref: "Rafael Agostinho",     car: "963 '24",              time: "2:01:33.783", bestLap: "1:21.614" },
          { name: "edupfr",           ref: "Eduardo Freitas",      car: "GR010 HYBRID '21",     time: "1 Volta",     bestLap: "1:21.326" },
          { name: "LSM_Matarazzo",    ref: "LSM_Matarazzo",        car: "M Hybrid V8 '25",      time: "1 Volta",     bestLap: "1:23.115" },
          { name: "QIXSKATE",         ref: "QIXSKATE",             car: "499P '23",             time: "2 Voltas",    bestLap: "1:22.693" },
          { name: "Uesleiues",        ref: "Ueslei Silva GR1",     car: "GR010 HYBRID '21",     time: "3 Voltas",    bestLap: "1:23.454" },
          { name: "Cologneze_BR_",    ref: "João Paulo Cologneze", car: "9X8 '25",              time: "3 Voltas",    bestLap: "1:23.036" },
          { name: "Pandafrass",       ref: "Pandex",               car: "Huracán GT3 '15",      time: "9 Voltas",    bestLap: "1:31.540" },
          { name: "mvmsodre",         ref: "Sodre",                car: "R8 LMS Evo '19",       time: "10 Voltas",   bestLap: "1:32.045" },
          { name: "RiickCorreaBR",    ref: "Henrique Correa",      car: "Mercedes-AMG GT3 '20", time: "10 Voltas",   bestLap: "1:31.990" },
          { name: "angeloperuzzo03",  ref: "Angelo Peruzzo GR3",   car: "911 GT3 R (992) '22",  time: "11 Voltas",   bestLap: "1:32.307" },
          { name: "Josean-Dias",      ref: "Josean Dias",          car: "650S GT3 '15",         time: "DNF",         bestLap: "1:33.489" },
          { name: "ieieduda",         ref: "Jose Costa",           car: "296 GT3 '23",          time: "DNF",         bestLap: "1:33.277" }
        ] },
        { short: "R4", name: "Ronda 4 · Daytona Road Course", date: "31/OUT", duration: "2h", qualy: {
          GR1: [
            { name: "Barreto",          ref: "Wilson Barreto",       car: "963 '24",              lap: "1:34.180", gap: "" },
            { name: "V. Machado",       ref: "Victor Machado",       car: "M Hybrid V8 '25",      lap: "1:35.016", gap: "+00.836" },
            { name: "QIX",              ref: "QIXSKATE",             car: "499P '23",             lap: "1:35.772", gap: "+01.592" },
            { name: "Ueslei",           ref: "Ueslei Silva GR1",     car: "GR010 HYBRID '21",     lap: "1:36.357", gap: "+02.177" },
            { name: "GTOne_Cologneze",  ref: "João Paulo Cologneze", car: "9X8 '25",              lap: "1:36.755", gap: "+02.575" }
          ],
          GR3: [
            { name: "B_Catatau",        ref: "B_Catatau",            car: "Mercedes-AMG GT3 '20", lap: "1:46.803", gap: "" },
            { name: "Kaps_033",         ref: "Kauã Patrick",         car: "R8 LMS Evo '19",       lap: "1:47.221", gap: "+00.418" },
            { name: "vininhokiler",     ref: "vininhokiler",         car: "911 GT3 R (992) '22",  lap: "1:47.931", gap: "+01.128" },
            { name: "legadoft",         ref: "Leandro Rezende",      car: "650S GT3 '15",         lap: "1:48.165", gap: "+01.362" },
            { name: "ieieduda",         ref: "Jose Costa",           car: "296 GT3 '23",          lap: "1:48.471", gap: "+01.668" },
            { name: "SemDestino75",     ref: "Hugo Costa",           car: "Huracán GT3 '15",      lap: "1:48.780", gap: "+01.977" }
          ]
        },
        race: [
          { name: "Wilson_TheFirst",  ref: "Wilson Barreto",       car: "963 '24",              time: "2:00:09.470", bestLap: "1:34.366" },
          { name: "CAVERITO_BR",      ref: "Victor Machado",       car: "M Hybrid V8 '25",      time: "+12.196",     bestLap: "1:34.789" },
          { name: "QIXSKATE",         ref: "QIXSKATE",             car: "499P '23",             time: "1 Volta",     bestLap: "1:35.907" },
          { name: "Cologneze_BR_",    ref: "João Paulo Cologneze", car: "9X8 '25",              time: "2 Voltas",    bestLap: "1:36.681" },
          { name: "Uesleiues",        ref: "Ueslei Silva GR1",     car: "GR010 HYBRID '21",     time: "2 Voltas",    bestLap: "1:36.491" },
          { name: "B_Catatau",        ref: "B_Catatau",            car: "Mercedes-AMG GT3 '20", time: "8 Voltas",    bestLap: "1:47.468" },
          { name: "Kaps_033",         ref: "Kauã Patrick",         car: "R8 LMS Evo '19",       time: "Em pista",    bestLap: "1:46.921" },
          { name: "vininhokiler",     ref: "vininhokiler",         car: "911 GT3 R (992) '22",  time: "9 Voltas",    bestLap: "1:47.861" },
          { name: "legadoft",         ref: "Leandro Rezende",      car: "650S GT3 '15",         time: "9 Voltas",    bestLap: "1:48.316" },
          { name: "SemDestino75",     ref: "Hugo Costa",           car: "Huracán GT3 '15",      time: "9 Voltas",    bestLap: "1:48.829" },
          { name: "ieieduda",         ref: "Jose Costa",           car: "296 GT3 '23",          time: "11 Voltas",   bestLap: "1:49.281" }
        ] }
      ],
      drivers: [
        { name: "Victor Machado", driverRef: "Victor Machado", tag: "LET", number: 5, cls: "GR1", car: "M Hybrid V8 '25", team: "LIGA ENDURANCE Racing Team", wins: 2, podiums: 3, points: 420 },
        { name: "Wilson Barreto", driverRef: "Wilson Barreto", tag: "RTP", number: 4, cls: "GR1", car: "963 '24", team: "Racing Team Project", wins: 1, podiums: 2, points: 300, ourDriver: true },
        { name: "Pandex", driverRef: "Rui Silva", tag: "RTP", number: 333, cls: "GR3", car: "Huracán GT3 '15", team: "Racing Team Project", wins: 1, podiums: 2, points: 280, ourDriver: true },
        { name: "Kauã Patrick", driverRef: "Kauã Patrick", tag: "LET", number: 8, cls: "GR3", car: "R8 LMS Evo '19", team: "LIGA ENDURANCE Racing Team", wins: 1, podiums: 2, points: 270 },
        { name: "Eduardo Freitas", driverRef: "Eduardo Freitas", tag: "MIT", number: 12, cls: "GR1", car: "GR010 HYBRID '21", team: "Mitsufans", wins: 0, podiums: 2, points: 230 },
        { name: "João Paulo Cologneze", driverRef: "João Paulo Cologneze", tag: "GTONE", number: 99, cls: "GR1", car: "9X8 '25", team: "Liga GTOne", wins: 0, podiums: 1, points: 220 },
        { name: "B_Catatau", driverRef: "B_Catatau", tag: "MIT", number: null, cls: "GR3", car: "Mercedes-AMG GT3 '20", team: "Mitsufans", wins: 1, podiums: 1, points: 220 },
        { name: "Sodre", driverRef: "Sodre", tag: "LET", number: 888, cls: "GR3", car: "R8 LMS Evo '19", team: "LIGA ENDURANCE Racing Team", wins: 0, podiums: 2, points: 190 },
        { name: "Rafael Agostinho", driverRef: "Rafael Agostinho", tag: "RTP", number: 444, cls: "GR1", car: "963 '24", team: "Racing Team Project", wins: 1, podiums: 1, points: 170, ourDriver: true },
        { name: "Gabriel Sampaio", driverRef: "Gabriel Sampaio", tag: "URE", number: 39, cls: "GR3", car: "M6 GT3 Endurance Model '16", team: "Ultimate Racing eSports", wins: 1, podiums: 1, points: 150 },
        { name: "QIXSKATE", driverRef: "QIXSKATE", tag: "SENNA", number: null, cls: "GR1", car: "499P '23", team: "Senna Legacy", wins: 0, podiums: 1, points: 140 },
        { name: "Rafael Agostinho", key: "Rafael Agostinho GR3", driverRef: "Rafael Agostinho", tag: "RTP", number: 444, cls: "GR3", car: "Huracán GT3 '15", team: "Racing Team Project", wins: 0, podiums: 1, points: 130, ourDriver: true },
        { name: "Angelo Peruzzo", driverRef: "Angelo Peruzzo", tag: "CERT", number: 3, cls: "GR1", car: "GR010 HYBRID '21", team: "Comando Estelar Racing Team", wins: 0, podiums: 1, points: 120 },
        { name: "vininhokiler", driverRef: "vininhokiler", tag: "CERT", number: null, cls: "GR3", car: "911 GT3 R (992) '22", team: "Comando Estelar Racing Team", wins: 0, podiums: 1, points: 120 },
        { name: "Henrique Correa", driverRef: "Henrique Correa", tag: "MIT", number: 19, cls: "GR3", car: "Mercedes-AMG GT3 '20", team: "Mitsufans", wins: 0, podiums: 1, points: 85 },
        { name: "LSM_Matarazzo", driverRef: "LSM_Matarazzo", tag: "LET", number: null, cls: "GR1", car: "M Hybrid V8 '25", team: "LIGA ENDURANCE Racing Team", wins: 0, podiums: 1, points: 80 },
        { name: "Josean Dias", driverRef: "Josean Dias", tag: "SENNA", number: 27, cls: "GR3", car: "650S GT3 '15", team: "Senna Legacy", wins: 0, podiums: 1, points: 80 },
        { name: "Ueslei Silva", key: "Ueslei Silva GR1", driverRef: "Ueslei Silva", tag: "CERT", number: 14, cls: "GR1", car: "GR010 HYBRID '21", team: "Comando Estelar Racing Team", wins: 0, podiums: 0, points: 80 },
        { name: "Leandro Rezende", driverRef: "Leandro Rezende", tag: "SENNA", number: 77, cls: "GR3", car: "650S GT3 '15", team: "Senna Legacy", wins: 0, podiums: 0, points: 70 },
        { name: "OCR_Manopado", driverRef: "OCR_Manopado", tag: "URE", number: null, cls: "GR1", car: "9X8 '25", team: "Ultimate Racing eSports", wins: 0, podiums: 0, points: 60 },
        { name: "Ueslei Silva", driverRef: "Ueslei Silva", tag: "CERT", number: 14, cls: "GR3", car: "911 GT3 R (992) '22", team: "Comando Estelar Racing Team", wins: 0, podiums: 0, points: 60 },
        { name: "Angelo Peruzzo", key: "Angelo Peruzzo GR3", driverRef: "Angelo Peruzzo", tag: "CERT", number: 3, cls: "GR3", car: "911 GT3 R (992) '22", team: "Comando Estelar Racing Team", wins: 0, podiums: 0, points: 60 },
        { name: "Jose Costa", driverRef: "Jose Costa", tag: "GTONE", number: 87, cls: "GR3", car: "296 GT3 '23", team: "Liga GTOne", wins: 0, podiums: 0, points: 60 },
        { name: "Hugo Costa", driverRef: "Hugo Costa", tag: "RTP", number: 75, cls: "GR3", car: "Huracán GT3 '15", team: "Racing Team Project", wins: 0, podiums: 0, points: 40, ourDriver: true },
        { name: "viina_1", driverRef: "viina_1", tag: "MIT", number: null, cls: "GR1", car: "GR010 HYBRID '21", team: "Mitsufans", wins: 0, podiums: 0, points: 0 },
        { name: "Lopess", driverRef: "Lopess", tag: "SENNA", number: 29, cls: "GR1", car: "499P '23", team: "Senna Legacy", wins: 0, podiums: 0, points: 0 }
      ],
      /* Team point adjustments (regulation art. 8.4: -20 when a team doesn't field both drivers) */
      teamAdjust: {
        URE: { points: -60, note: "−20 pts na R2 (sem piloto Gr.3), na R3 e na R4 (sem pilotos)" },
        MIT: { points: -20, note: "−20 pts na R4 (sem piloto Gr.1)" }
      },
      /* Team points per round (Gr.1 + Gr.3 drivers, bonuses and adjustments included).
         The total column must match the sum of the drivers' points + teamAdjust. */
      teamRounds: {
        R1: { LET: 240, URE: 150, CERT: 140, RTP: 120, MIT: 115, GTONE: 80, SENNA: 10 },
        R2: { LET: 300, URE: 40,  CERT: 80,  RTP: 260, MIT: 60,  GTONE: 100, SENNA: 80 },
        R3: { LET: 190, URE: -20, CERT: 100, RTP: 330, MIT: 200, GTONE: 20,  SENNA: 60 },
        R4: { LET: 230, URE: -20, CERT: 120, RTP: 210, MIT: 140, GTONE: 80,  SENNA: 140 }
      },
      /* Final phase: the top 4 teams of Sala A (this table) + top 3 of Sala B.
         Points start again from 0 in the final phase
         (groupWins / groupPoints = group-phase record, shown for reference). Sala A teams are marked "Fase Final" in
         the Equipas tab; the "Fase Final" tab lists all 7. */
      finalPhase: {
        note: "Sábado 07/NOV · Le Mans (Circuit de la Sarthe) · 2 corridas de 2h · GR1 + GR3 · Pontuação da Fase Final a partir do zero · 150/110/80/60/40/20/10 por categoria em cada corrida, pole +20 (só qualificação), volta mais rápida +10 por categoria em cada corrida",
        /* Final phase results (regulation art. 8 and 9): points per class in each
           race, pole +20 (qualifying only, race 1 grid), fastest lap +10 per class
           per race. nt = no time (did not finish): 0 position points (art. 8.5,
           under 50% completed). Team totals are added up by the page. */
        points: [150, 110, 80, 60, 40, 20, 10], pole: 20, fastestLap: 10,
        sessions: [
          { key: "qualy", label: "Qualificação",
            GR1: [
              { name: "RafaelAgostinh44", team: "RTP", lap: "3:29.952" },
              { name: "CAVERITO_BR", team: "LET", lap: "3:31.378" },
              { name: "Doge_VII", team: "BPM", lap: "3:32.787" },
              { name: "edupfr", team: "MIT", lap: "3:33.636" },
              { name: "Ricardo_Melo_239", team: "VM", lap: "3:34.527" },
              { name: "A_Charlles", team: "F14", lap: "3:35.205" },
              { name: "vininhokiler", team: "CERT", lap: "3:36.258" }
            ],
            GR3: [
              { name: "RiickCorreaBR", team: "MIT", lap: "3:59.970" },
              { name: "BPM_Migas", team: "BPM", lap: "4:00.264" },
              { name: "Wilson_TheFirst", team: "RTP", lap: "4:00.383" },
              { name: "TDN_Roberto494", team: "VM", lap: "4:01.668" },
              { name: "lua-leite_", team: "F14", lap: "4:02.768" },
              { name: "mvmsodre", team: "LET", lap: "4:02.770" },
              { name: "Uesleiues", team: "CERT", lap: "4:06.137" }
            ]
          },
          { key: "race1", label: "Corrida 1",
            GR1: [
              { name: "V. Machado", team: "LET" },
              { name: "Doge", team: "BPM" },
              { name: "R. Agostinho", team: "RTP", fl: true },
              { name: "Pinto", team: "MIT" },
              { name: "A.Charlles", team: "F14" },
              { name: "Viniolivotto", team: "CERT" },
              { name: "Ricardo Melo", team: "VM" }
            ],
            GR3: [
              { name: "BPM Migas", team: "BPM" },
              { name: "Barreto", team: "RTP" },
              { name: "R.Charynczuk", team: "VM", fl: true },
              { name: "Sodré", team: "LET" },
              { name: "Luã", team: "F14" },
              { name: "Ueslei", team: "CERT" },
              { name: "RiickCorreaBR", team: "MIT" }
            ]
          },
          { key: "race2", label: "Corrida 2",
            GR1: [
              { name: "F14_MUMUzei", team: "F14", lap: "3:33.434" },
              { name: "V. Machado", team: "LET", lap: "3:30.544", fl: true },
              { name: "R. Agostinho", team: "RTP", lap: "3:31.685" },
              { name: "BPM_Gacrux95", team: "BPM", lap: "3:32.345" },
              { name: "Ricardo Melo", team: "VM", lap: "3:34.432" },
              { name: "Viniolivotto", team: "CERT", lap: "3:33.741", nt: true },
              { name: "Josean", team: "MIT", lap: "3:35.416", nt: true }
            ],
            GR3: [
              { name: "Barreto", team: "RTP", lap: "4:00.243" },
              { name: "R.Charynczuk", team: "VM", lap: "3:59.652", fl: true },
              { name: "Sodré", team: "LET", lap: "4:02.687" },
              { name: "Luã", team: "F14", lap: "4:05.237" },
              { name: "Legadoft", team: "MIT", lap: "4:14.541" },
              { name: "BPM_Mister", team: "BPM", lap: "4:03.321" },
              { name: "Angelo Peruzzo", team: "CERT", lap: "4:04.401" }
            ]
          }
        ],
        teams: [
          { room: "Sala A", tag: "LET",  name: "LIGA ENDURANCE Racing Team",  drivers: 4, wins: 0, points: 0, groupWins: 3, groupPoints: 960 },
          { room: "Sala A", tag: "RTP",  name: "Racing Team Project",         drivers: 4, wins: 0, points: 0, groupWins: 3, groupPoints: 920 },
          { room: "Sala A", tag: "MIT",  name: "Mitsufans",                   drivers: 4, wins: 0, points: 0, groupWins: 1, groupPoints: 515 },
          { room: "Sala A", tag: "CERT", name: "Comando Estelar Racing Team", drivers: 3, wins: 0, points: 0, groupWins: 0, groupPoints: 440 },
          { room: "Sala B", tag: "BPM",  name: "BrakingPoint Motorsport",     drivers: 4, wins: 0, points: 0, groupWins: 7, groupPoints: 1280 },
          { room: "Sala B", tag: "F14",  name: "FourteenRace",                drivers: 4, wins: 0, points: 0, groupWins: 0, groupPoints: 460 },
          { room: "Sala B", tag: "VM",   name: "Vanguard Motorsport",         drivers: 2, wins: 0, points: 0, groupWins: 1, groupPoints: 440 }
        ]
      }
    },
    /* ─────────────────────────────────────────────
       Pitbox Kart Cup (EXTERNAL) — 4 races in 2 nights, Racing Kart 125
       Shifter. Points 25·20·18·15·12·10·8·7·6·5·4·3·2·1·0·0, +1 pole,
       +1 fastest lap. RTP: Pedro Venda in races 1–2, Brissos69 in 3–4.
       ───────────────────────────────────────────── */
    {
      competition: "pitboxkart",
      title: "Pitbox Kart Cup",
      subtitle: "Gran Turismo 7 · Racing Kart 125 Shifter · Competição Externa · Classificação final (4 corridas) · RTP: Pedro Venda (C1–C2) e Brissos69 (C3–C4)",
      logo: "images/PITBOX_TEAM_LOGO.png",
      type: "drivers",
      nullLabel: "—",
      raceLegend: "Pontuação: 25 · 20 · 18 · 15 · 12 · 10 · 8 · 7 · 6 · 5 · 4 · 3 · 2 · 1 · 0 · 0 &nbsp;·&nbsp; <span class=\"race-badge badge-pole\">P</span> Pole (+1) &nbsp;·&nbsp; <span class=\"race-badge badge-fl\">VR</span> Volta mais rápida (+1)",
      roundLabels: ["R1", "R2", "R3", "R4"],
      drivers: [
        { name: "RCE_S. Silva",            rounds: [27, 27, 27, 27], total: 108 },
        { name: "SLbenfica",               rounds: [20, 18, 20, 20], total: 78 },
        { name: "Rodinhas_09",             rounds: [18, 8, 12, 10], total: 48 },
        { name: "R.Melo",                  rounds: [15, 10, 6, 15], total: 46 },
        { name: "FRANCO.GREYHOUND",        rounds: [7, 20, 10, 5], total: 42 },
        { name: "Vini",                    rounds: [12, 2, 7, 18], total: 39 },
        { name: "Dani MK6 GTI",            rounds: [10, 3, 18, 6], total: 37 },
        { name: "Ninja_IMD",               rounds: [2, 15, 0, 12], total: 29 },
        { name: "Diogo Gonçalves",         rounds: [6, 6, 8, 7], total: 27 },
        { name: "Pedro Venda / Brissos69", rounds: [8, 12, 4, 2], total: 26, driverRef: "Pedro Venda", ourDriver: true },
        { name: "Zegus",                   rounds: [3, 1, 15, 0], total: 19 },
        { name: "Jay",                     rounds: [4, 5, 1, 8], total: 18 },
        { name: "BROLY_IMD",               rounds: [1, 7, 5, 4], total: 17 },
        { name: "Sarking8",                rounds: [5, 4, 2, 3], total: 14 },
        { name: "Mad Max",                 rounds: [0, 0, 3, 1], total: 4 }
      ],
      raceResults: [
        {
          round: 1,
          label: "Corrida 1 · Kyoto",
          date: "2 de Novembro de 2026",
          track: "Kyoto Driving Park — Miyabi",
          sessions: [
            {
              type: "race",
              label: "Corrida",
              duration: "15 min",
              fastestLapTime: "0:43.593 · RCE_S. Silva",
              results: [
                { pos: 1 , name: "RCE_S. Silva",      time: "15:28.408", gap: "",          penalty: "", points: 27, pole: true, fastestLap: true, bestLap: "0:43.593" },
                { pos: 2 , name: "SLbenfica",         time: "", gap: "+14.378",   penalty: "+6.000", points: 20, pole: false, fastestLap: false, bestLap: "0:43.665" },
                { pos: 3 , name: "Rodinhas_09",       time: "", gap: "+16.319",   penalty: "", points: 18, pole: false, fastestLap: false, bestLap: "0:44.023" },
                { pos: 4 , name: "R.Melo",            time: "", gap: "+17.126",   penalty: "", points: 15, pole: false, fastestLap: false, bestLap: "0:43.747" },
                { pos: 5 , name: "Vini",              time: "", gap: "1 Volta",   penalty: "", points: 12, pole: false, fastestLap: false, bestLap: "0:44.145" },
                { pos: 6 , name: "Dani MK6 GTI",      time: "", gap: "1 Volta",   penalty: "", points: 10, pole: false, fastestLap: false, bestLap: "0:43.771" },
                { pos: 7 , name: "Pedro Venda",       time: "", gap: "1 Volta",   penalty: "", points: 8, pole: false, fastestLap: false, bestLap: "0:43.947", driverRef: "Pedro Venda", ourDriver: true },
                { pos: 8 , name: "FRANCO.GREYHOUND",  time: "", gap: "1 Volta",   penalty: "", points: 7, pole: false, fastestLap: false, bestLap: "0:44.200" },
                { pos: 9 , name: "Diogo Gonçalves",   time: "", gap: "1 Volta",   penalty: "", points: 6, pole: false, fastestLap: false, bestLap: "0:44.613" },
                { pos: 10, name: "Sarking8",          time: "", gap: "1 Volta",   penalty: "", points: 5, pole: false, fastestLap: false, bestLap: "0:44.296" },
                { pos: 11, name: "Jay",               time: "", gap: "1 Volta",   penalty: "", points: 4, pole: false, fastestLap: false, bestLap: "0:44.578" },
                { pos: 12, name: "Zegus",             time: "", gap: "1 Volta",   penalty: "", points: 3, pole: false, fastestLap: false, bestLap: "0:44.366" },
                { pos: 13, name: "Ninja_IMD",         time: "", gap: "1 Volta",   penalty: "", points: 2, pole: false, fastestLap: false, bestLap: "0:44.050" },
                { pos: 14, name: "BROLY_IMD",         time: "", gap: "2 Voltas",  penalty: "", points: 1, pole: false, fastestLap: false, bestLap: "0:44.327" },
                { pos: 15, name: "Mad Max",           time: "", gap: "NC",        penalty: "", points: 0, pole: false, fastestLap: false, bestLap: "0:44.621" }
              ]
            }
          ]
        },
        {
          round: 2,
          label: "Corrida 2 · Eiger",
          date: "2 de Novembro de 2026",
          track: "Eiger Nordwand",
          sessions: [
            {
              type: "race",
              label: "Corrida",
              duration: "15 min",
              fastestLapTime: "1:09.161 · RCE_S. Silva",
              results: [
                { pos: 1 , name: "RCE_S. Silva",      time: "15:15.480", gap: "",          penalty: "", points: 27, pole: true, fastestLap: true, bestLap: "1:09.161" },
                { pos: 2 , name: "FRANCO.GREYHOUND",  time: "", gap: "+14.253",   penalty: "", points: 20, pole: false, fastestLap: false, bestLap: "1:10.696" },
                { pos: 3 , name: "SLbenfica",         time: "", gap: "+16.843",   penalty: "", points: 18, pole: false, fastestLap: false, bestLap: "1:10.459" },
                { pos: 4 , name: "Ninja_IMD",         time: "", gap: "+23.835",   penalty: "", points: 15, pole: false, fastestLap: false, bestLap: "1:10.346" },
                { pos: 5 , name: "Pedro Venda",       time: "", gap: "+31.293",   penalty: "", points: 12, pole: false, fastestLap: false, bestLap: "1:11.390", driverRef: "Pedro Venda", ourDriver: true },
                { pos: 6 , name: "R.Melo",            time: "", gap: "+41.160",   penalty: "", points: 10, pole: false, fastestLap: false, bestLap: "1:10.557" },
                { pos: 7 , name: "Rodinhas_09",       time: "", gap: "+46.938",   penalty: "", points: 8, pole: false, fastestLap: false, bestLap: "1:11.433" },
                { pos: 8 , name: "BROLY_IMD",         time: "", gap: "+47.582",   penalty: "", points: 7, pole: false, fastestLap: false, bestLap: "1:12.469" },
                { pos: 9 , name: "Diogo Gonçalves",   time: "", gap: "+53.524",   penalty: "", points: 6, pole: false, fastestLap: false, bestLap: "1:12.234" },
                { pos: 10, name: "Jay",               time: "", gap: "+54.974",   penalty: "", points: 5, pole: false, fastestLap: false, bestLap: "1:11.688" },
                { pos: 11, name: "Sarking8",          time: "", gap: "1 Volta",   penalty: "", points: 4, pole: false, fastestLap: false, bestLap: "1:11.436" },
                { pos: 12, name: "Dani MK6 GTI",      time: "", gap: "1 Volta",   penalty: "", points: 3, pole: false, fastestLap: false, bestLap: "1:12.261" },
                { pos: 13, name: "Vini",              time: "", gap: "1 Volta",   penalty: "", points: 2, pole: false, fastestLap: false, bestLap: "1:11.716" },
                { pos: 14, name: "Zegus",             time: "", gap: "1 Volta",   penalty: "", points: 1, pole: false, fastestLap: false, bestLap: "1:12.245" },
                { pos: 15, name: "Mad Max",           time: "", gap: "1 Volta",   penalty: "", points: 0, pole: false, fastestLap: false, bestLap: "1:12.657" }
              ]
            }
          ]
        },
        {
          round: 3,
          label: "Corrida 3 · Lago Maggiore",
          date: "4 de Novembro de 2026",
          track: "Autodrome Lago Maggiore — East End",
          car: "Tempo S01 · início da manhã · tempo progressivo x5 · 5 min quali + 15 min corrida · Piloto RTP: Brissos69",
          sessions: [
            { type: "race", label: "Corrida", duration: "15 min", fastestLapTime: "RCE_S. Silva",
              results: [
                { pos: 1 , name: "RCE_S. Silva",      time: "", gap: "", penalty: "", points: 27, pole: true, fastestLap: true },
                { pos: 2 , name: "SLbenfica",         time: "", gap: "", penalty: "", points: 20, pole: false, fastestLap: false },
                { pos: 3 , name: "Dani MK6 GTI",      time: "", gap: "", penalty: "", points: 18, pole: false, fastestLap: false },
                { pos: 4 , name: "Zegus",             time: "", gap: "", penalty: "", points: 15, pole: false, fastestLap: false },
                { pos: 5 , name: "Rodinhas_09",       time: "", gap: "", penalty: "", points: 12, pole: false, fastestLap: false },
                { pos: 6 , name: "FRANCO.GREYHOUND",  time: "", gap: "", penalty: "", points: 10, pole: false, fastestLap: false },
                { pos: 7 , name: "Diogo Gonçalves",   time: "", gap: "", penalty: "", points: 8, pole: false, fastestLap: false },
                { pos: 8 , name: "Vini",              time: "", gap: "", penalty: "", points: 7, pole: false, fastestLap: false },
                { pos: 9 , name: "R.Melo",            time: "", gap: "", penalty: "", points: 6, pole: false, fastestLap: false },
                { pos: 10, name: "BROLY_IMD",         time: "", gap: "", penalty: "", points: 5, pole: false, fastestLap: false },
                { pos: 11, name: "Brissos69",         time: "", gap: "", penalty: "", points: 4, pole: false, fastestLap: false, ourDriver: true },
                { pos: 12, name: "Mad Max",           time: "", gap: "", penalty: "", points: 3, pole: false, fastestLap: false },
                { pos: 13, name: "Sarking8",          time: "", gap: "", penalty: "", points: 2, pole: false, fastestLap: false },
                { pos: 14, name: "Jay",               time: "", gap: "", penalty: "", points: 1, pole: false, fastestLap: false },
                { pos: 15, name: "Ninja_IMD",         time: "", gap: "", penalty: "", points: 0, pole: false, fastestLap: false }
              ] }
          ]
        },
        {
          round: 4,
          label: "Corrida 4 · Nürburgring",
          date: "4 de Novembro de 2026",
          track: "Nürburgring 24h",
          car: "Tempo C05 · meia-noite · tempo progressivo x5 · 10 min quali + 2 voltas · Piloto RTP: Brissos69",
          sessions: [
            { type: "race", label: "Corrida", duration: "2 voltas", fastestLapTime: "RCE_S. Silva",
              results: [
                { pos: 1 , name: "RCE_S. Silva",      time: "", gap: "", penalty: "", points: 27, pole: true, fastestLap: true },
                { pos: 2 , name: "SLbenfica",         time: "", gap: "", penalty: "", points: 20, pole: false, fastestLap: false },
                { pos: 3 , name: "Vini",              time: "", gap: "", penalty: "", points: 18, pole: false, fastestLap: false },
                { pos: 4 , name: "R.Melo",            time: "", gap: "", penalty: "", points: 15, pole: false, fastestLap: false },
                { pos: 5 , name: "Ninja_IMD",         time: "", gap: "", penalty: "", points: 12, pole: false, fastestLap: false },
                { pos: 6 , name: "Rodinhas_09",       time: "", gap: "", penalty: "", points: 10, pole: false, fastestLap: false },
                { pos: 7 , name: "Jay",               time: "", gap: "", penalty: "", points: 8, pole: false, fastestLap: false },
                { pos: 8 , name: "Diogo Gonçalves",   time: "", gap: "", penalty: "", points: 7, pole: false, fastestLap: false },
                { pos: 9 , name: "Dani MK6 GTI",      time: "", gap: "", penalty: "", points: 6, pole: false, fastestLap: false },
                { pos: 10, name: "FRANCO.GREYHOUND",  time: "", gap: "", penalty: "", points: 5, pole: false, fastestLap: false },
                { pos: 11, name: "BROLY_IMD",         time: "", gap: "", penalty: "", points: 4, pole: false, fastestLap: false },
                { pos: 12, name: "Sarking8",          time: "", gap: "", penalty: "", points: 3, pole: false, fastestLap: false },
                { pos: 13, name: "Brissos69",         time: "", gap: "", penalty: "", points: 2, pole: false, fastestLap: false, ourDriver: true },
                { pos: 14, name: "Mad Max",           time: "", gap: "", penalty: "", points: 1, pole: false, fastestLap: false },
                { pos: 15, name: "Zegus",             time: "", gap: "", penalty: "", points: 0, pole: false, fastestLap: false }
              ] }
          ]
        }
      ]
    },
    /* Pitbox Endurance (EXTERNAL, 6 rondas, RTP na Sala B): ainda sem
       classificação oficial — a tabela fica vazia até chegarem os resultados. */
    {
      competition: "pitboxend",
      title: "Pitbox Endurance",
      subtitle: "Gran Turismo 7 · Competição Externa · 6 rondas · RTP na Sala B (Rafael Agostinho e Wilson Barreto)",
      logo: "images/PITBOX_TEAM_LOGO.png",
      type: "drivers",
      nullLabel: "—",
      emptyLabel: "Ainda não há classificação — os resultados serão publicados quando a organização os divulgar.",
      roundLabels: ["R1", "R2", "R3", "R4", "R5", "R6"],
      drivers: []
    },
    {
      competition: "pitbox",
      title: "Street Car Pitbox Cup II",
      subtitle: "Gran Turismo 7 · Taça de carros de estrada · Competição Externa · Classificação Final",
      logo: "images/PITBOX_TEAM_LOGO.png",
      type: "drivers",
      nullLabel: "NC",
      raceLegend: '<span class="race-badge badge-pole">P</span> Pole Position (+2 pontos) &nbsp;·&nbsp; <span class="race-badge badge-fl">VR</span> Volta Mais Rápida (+1 ponto) &nbsp;·&nbsp; NC = Não Classificado',
      /* Points per race, bonuses included (25-20-16-13-11-10-9-8-7-6, 0 from
         11th; +2 pole, +1 fastest lap). null = NC (not classified). */
      roundLabels: ["R1", "R2", "R3", "R4", "R5", "R6", "R7", "R8"],
      drivers: [
        { name: "GodDevil",           driverRef: "GodDevil",       rounds: [28,   28,   27,   16,   20,   11,   11,   15  ], total: 156 },
        { name: "RTP_Brunocm97",      driverRef: "Bruno Teixeira", rounds: [16,   16,   10,   null, 28,   28,   26,   20  ], total: 144, ourDriver: true },
        { name: "Pedro Oliveira",     driverRef: "Pedro Oliveira", rounds: [20,   10,   13,   28,   8,    16,   20,   26  ], total: 141 },
        { name: "Nuno\"thesnail\"PT", driverRef: "Nuno thesnail",  rounds: [6,    11,   16,   20,   10,   13,   10,   0   ], total: 86  },
        { name: "Thetruevirex",       driverRef: "Thetruevirex",   rounds: [0,    0,    21,   13,   0,    20,   15,   9   ], total: 78  },
        { pos: 5, name: "TDN_Roberto494", driverRef: "TDN_Roberto494", rounds: [13, 20,  6,    0,    13,   0,    16,   10  ], total: 78  },
        { name: "Marco Silva",        driverRef: "Marco Silva",    rounds: [8,    13,   11,   9,    11,   9,    0,    16  ], total: 77  },
        { name: "JohnnyRenas",        driverRef: "JohnnyRenas",    rounds: [9,    6,    0,    11,   9,    7,    9,    8   ], total: 59  },
        { name: "B.Moreira",          driverRef: "B.Moreira",      rounds: [0,    8,    9,    10,   16,   8,    7,    null], total: 58  },
        { name: "Verdelho92",         driverRef: "Verdelho92",     rounds: [10,   7,    7,    7,    7,    6,    0,    11  ], total: 55  },
        { name: "RaulPombal",         driverRef: "RaulPombal",     rounds: [0,    9,    8,    8,    0,    10,   8,    7   ], total: 50  },
        { name: "Basaroco",           driverRef: "Basaroco",       rounds: [7,    0,    0,    6,    6,    0,    6,    6   ], total: 31  },
        { name: "Pedro Venda",        driverRef: "Pedro Venda",    rounds: [11,   null, null, null, null, null, null, null], total: 11,  ourDriver: true }
      ],
      raceResults: [
        {
          round: 1, label: "Corrida 1", date: "2 de Outubro de 2026", track: "Michelin Raceway Road Atlanta",
          sessions: [
            {
              type: "qualifying",
              label: "Qualificação",
              results: [
                { pos: 1,  name: "GodDevil",          driverRef: "GodDevil",       psnId: "GodDeviL",         gap: "",        penalty: "", pole: true,  fastestLap: false, bestLap: "1:22.735" },
                { pos: 2,  name: "Pedro Oliveira",    driverRef: "Pedro Oliveira", psnId: "Pedro Oliveira",   gap: "+00.023", penalty: "", pole: false, fastestLap: false, bestLap: "1:22.758" },
                { pos: 3,  name: "Thetruevirex",      driverRef: "Thetruevirex",   psnId: "P.Pires #96",      gap: "+00.473", penalty: "", pole: false, fastestLap: false, bestLap: "1:23.208" },
                { pos: 4,  name: "RTP_Brunocm97",     driverRef: "Bruno Teixeira", psnId: "RTP_Brunocm97",    gap: "+00.724", penalty: "", pole: false, fastestLap: false, bestLap: "1:23.459", ourDriver: true },
                { pos: 5,  name: "Pedro Venda",       driverRef: "Pedro Venda",    psnId: "Pedro Venda",      gap: "+01.357", penalty: "", pole: false, fastestLap: false, bestLap: "1:24.092", ourDriver: true },
                { pos: 6,  name: "Verdelho92",        driverRef: "Verdelho92",     psnId: "Verdelho",         gap: "+01.660", penalty: "", pole: false, fastestLap: false, bestLap: "1:24.395" },
                { pos: 7,  name: "Marco Silva",       driverRef: "Marco Silva",    psnId: "Marco Silva",      gap: "+02.105", penalty: "", pole: false, fastestLap: false, bestLap: "1:24.840" },
                { pos: 8,  name: "RaulPombal",        driverRef: "RaulPombal",     psnId: "Raulpombal",       gap: "+02.252", penalty: "", pole: false, fastestLap: false, bestLap: "1:24.987" },
                { pos: 9,  name: "TDN_Roberto494",    driverRef: "TDN_Roberto494", psnId: "R.Charynczuk",     gap: "+02.367", penalty: "", pole: false, fastestLap: false, bestLap: "1:25.102" },
                { pos: 10, name: "JohnnyRenas",       driverRef: "JohnnyRenas",    psnId: "JhonnyRenas",      gap: "+04.613", penalty: "", pole: false, fastestLap: false, bestLap: "1:27.348" },
                { pos: 11, name: "Basaroco",          driverRef: "Basaroco",       psnId: "Basaroco",         gap: "+08.240", penalty: "", pole: false, fastestLap: false, bestLap: "1:30.975" }
              ]
            },
            {
              type: "race",
              label: "Corrida",
              duration: "5 voltas",
              fastestLapTime: "1:23.056",
              results: [
                { pos: 1,  name: "GodDevil",           driverRef: "GodDevil",       psnId: "GodDeviL",          time: "7:05.867", gap: "",        penalty: "", points: 28, pole: true,  fastestLap: true,  bestLap: "1:23.056" },
                { pos: 2,  name: "Pedro Oliveira",     driverRef: "Pedro Oliveira", psnId: "Pedro Oliveira",    time: "",         gap: "+02.554", penalty: "", points: 20, pole: false, fastestLap: false, bestLap: "1:23.143" },
                { pos: 3,  name: "RTP_Brunocm97",      driverRef: "Bruno Teixeira", psnId: "RTP_Brunocm97",     time: "",         gap: "+03.908", penalty: "", points: 16, pole: false, fastestLap: false, bestLap: "1:23.131", ourDriver: true },
                { pos: 4,  name: "TDN_Roberto494",     driverRef: "TDN_Roberto494", psnId: "R.Charynczuk",      time: "",         gap: "+10.438", penalty: "", points: 13, pole: false, fastestLap: false, bestLap: "1:24.859" },
                { pos: 5,  name: "Pedro Venda",        driverRef: "Pedro Venda",    psnId: "Pedro Venda",       time: "",         gap: "+13.161", penalty: "", points: 11, pole: false, fastestLap: false, bestLap: "1:25.799", ourDriver: true },
                { pos: 6,  name: "Verdelho92",         driverRef: "Verdelho92",     psnId: "Verdelho",          time: "",         gap: "+17.196", penalty: "", points: 10, pole: false, fastestLap: false, bestLap: "1:24.890" },
                { pos: 7,  name: "JohnnyRenas",        driverRef: "JohnnyRenas",    psnId: "JhonnyRenas",       time: "",         gap: "+26.035", penalty: "", points: 9,  pole: false, fastestLap: false, bestLap: "1:25.764" },
                { pos: 8,  name: "Marco Silva",        driverRef: "Marco Silva",    psnId: "Marco Silva",       time: "",         gap: "+26.253", penalty: "", points: 8,  pole: false, fastestLap: false, bestLap: "1:27.002" },
                { pos: 9,  name: "Basaroco",           driverRef: "Basaroco",       psnId: "Basaroco",          time: "",         gap: "+26.496", penalty: "", points: 7,  pole: false, fastestLap: false, bestLap: "1:26.984" },
                { pos: 10, name: "Nuno\"thesnail\"PT", driverRef: "Nuno thesnail",  psnId: "Nuno\"TheSnail\"PT", time: "",        gap: "+29.319", penalty: "", points: 6,  pole: false, fastestLap: false, bestLap: "1:26.453" },
                { pos: 11, name: "RaulPombal",         driverRef: "RaulPombal",     psnId: "Raulpombal",        time: "",         gap: "+30.697", penalty: "", points: 0,  pole: false, fastestLap: false, bestLap: "1:24.968" },
                { pos: 12, name: "Thetruevirex",       driverRef: "Thetruevirex",   psnId: "P.Pires #96",       time: "",         gap: "+34.466", penalty: "", points: 0,  pole: false, fastestLap: false, bestLap: "1:25.608" },
                { pos: 13, name: "B.Moreira",          driverRef: "B.Moreira",      psnId: "B.Moreira",         time: "",         gap: "+57.738", penalty: "", points: 0,  pole: false, fastestLap: false, bestLap: "1:27.698" }
              ]
            }
          ]
        },
        {
          round: 2, label: "Corrida 2", date: "2 de Outubro de 2026", track: "Blue Moon Bay Speedway - Interior A",
          sessions: [
            {
              type: "qualifying",
              label: "Qualificação",
              results: [
                { pos: 1,  name: "GodDevil",           driverRef: "GodDevil",       psnId: "GodDeviL",           gap: "",        penalty: "", pole: true,  fastestLap: false, bestLap: "1:10.701" },
                { pos: 2,  name: "TDN_Roberto494",     driverRef: "TDN_Roberto494", psnId: "R.Charynczuk",       gap: "+00.678", penalty: "", pole: false, fastestLap: false, bestLap: "1:11.379" },
                { pos: 3,  name: "Thetruevirex",       driverRef: "Thetruevirex",   psnId: "P.Pires #96",        gap: "+00.808", penalty: "", pole: false, fastestLap: false, bestLap: "1:11.509" },
                { pos: 4,  name: "Pedro Oliveira",     driverRef: "Pedro Oliveira", psnId: "Pedro Oliveira",     gap: "+00.967", penalty: "", pole: false, fastestLap: false, bestLap: "1:11.668" },
                { pos: 5,  name: "Marco Silva",        driverRef: "Marco Silva",    psnId: "Marco Silva",        gap: "+01.049", penalty: "", pole: false, fastestLap: false, bestLap: "1:11.750" },
                { pos: 6,  name: "Nuno\"thesnail\"PT", driverRef: "Nuno thesnail",  psnId: "Nuno\"TheSnail\"PT", gap: "+01.092", penalty: "", pole: false, fastestLap: false, bestLap: "1:11.793" },
                { pos: 7,  name: "RTP_Brunocm97",      driverRef: "Bruno Teixeira", psnId: "RTP_Brunocm97",      gap: "+01.119", penalty: "", pole: false, fastestLap: false, bestLap: "1:11.820", ourDriver: true },
                { pos: 8,  name: "RaulPombal",         driverRef: "RaulPombal",     psnId: "Raulpombal",         gap: "+01.686", penalty: "", pole: false, fastestLap: false, bestLap: "1:12.387" },
                { pos: 9,  name: "Verdelho92",         driverRef: "Verdelho92",     psnId: "Verdelho",           gap: "+02.661", penalty: "", pole: false, fastestLap: false, bestLap: "1:13.362" },
                { pos: 10, name: "JohnnyRenas",        driverRef: "JohnnyRenas",    psnId: "JhonnyRenas",        gap: "+03.217", penalty: "", pole: false, fastestLap: false, bestLap: "1:13.918" },
                { pos: 11, name: "Basaroco",           driverRef: "Basaroco",       psnId: "Basaroco",           gap: "+03.377", penalty: "", pole: false, fastestLap: false, bestLap: "1:14.078" },
                { pos: 12, name: "B.Moreira",          driverRef: "B.Moreira",      psnId: "B.Moreira",          gap: "+04.255", penalty: "", pole: false, fastestLap: false, bestLap: "1:14.956" }
              ]
            },
            {
              type: "race",
              label: "Corrida",
              duration: "5 voltas",
              fastestLapTime: "1:10.824",
              results: [
                { pos: 1,    name: "GodDevil",           driverRef: "GodDevil",       psnId: "GodDeviL",           time: "6:04.680", gap: "",        penalty: "", points: 28, pole: true,  fastestLap: true,  bestLap: "1:10.824" },
                { pos: 2,    name: "TDN_Roberto494",     driverRef: "TDN_Roberto494", psnId: "R.Charynczuk",       time: "",         gap: "+02.845", penalty: "", points: 20, pole: false, fastestLap: false, bestLap: "1:11.784" },
                { pos: 3,    name: "RTP_Brunocm97",      driverRef: "Bruno Teixeira", psnId: "RTP_Brunocm97",      time: "",         gap: "+03.076", penalty: "", points: 16, pole: false, fastestLap: false, bestLap: "1:11.456", ourDriver: true },
                { pos: 4,    name: "Marco Silva",        driverRef: "Marco Silva",    psnId: "Marco Silva",        time: "",         gap: "+07.825", penalty: "", points: 13, pole: false, fastestLap: false, bestLap: "1:11.741" },
                { pos: 5,    name: "Nuno\"thesnail\"PT", driverRef: "Nuno thesnail",  psnId: "Nuno\"TheSnail\"PT", time: "",         gap: "+09.892", penalty: "", points: 11, pole: false, fastestLap: false, bestLap: "1:12.255" },
                { pos: 6,    name: "Pedro Oliveira",     driverRef: "Pedro Oliveira", psnId: "Pedro Oliveira",     time: "",         gap: "+11.386", penalty: "", points: 10, pole: false, fastestLap: false, bestLap: "1:11.986" },
                { pos: 7,    name: "RaulPombal",         driverRef: "RaulPombal",     psnId: "Raulpombal",         time: "",         gap: "+11.647", penalty: "", points: 9,  pole: false, fastestLap: false, bestLap: "1:12.671" },
                { pos: 8,    name: "B.Moreira",          driverRef: "B.Moreira",      psnId: "B.Moreira",          time: "",         gap: "+18.747", penalty: "", points: 8,  pole: false, fastestLap: false, bestLap: "1:13.538" },
                { pos: 9,    name: "Verdelho92",         driverRef: "Verdelho92",     psnId: "Verdelho",           time: "",         gap: "+23.904", penalty: "", points: 7,  pole: false, fastestLap: false, bestLap: "1:13.674" },
                { pos: 10,   name: "JohnnyRenas",        driverRef: "JohnnyRenas",    psnId: "JhonnyRenas",        time: "",         gap: "+27.082", penalty: "", points: 6,  pole: false, fastestLap: false, bestLap: "1:12.791" },
                { pos: 11,   name: "Basaroco",           driverRef: "Basaroco",       psnId: "Basaroco",           time: "",         gap: "+28.991", penalty: "", points: 0,  pole: false, fastestLap: false, bestLap: "1:16.623" },
                { pos: 12,   name: "Thetruevirex",       driverRef: "Thetruevirex",   psnId: "P.Pires #96",        time: "",         gap: "+30.497", penalty: "", points: 0,  pole: false, fastestLap: false, bestLap: "1:13.341" },
                { pos: "NC", name: "Pedro Venda",        driverRef: "Pedro Venda",    psnId: "Pedro Venda",        time: "",         gap: "",        penalty: "", points: 0,  pole: false, fastestLap: false, ourDriver: true }
              ]
            }
          ]
        },
        {
          round: 3, label: "Corrida 3", date: "2 de Outubro de 2026", track: "Suzuka Circuit - Circuito Oriental",
          sessions: [
            {
              type: "qualifying",
              label: "Qualificação",
              results: [
                { pos: 1,  name: "GodDevil",           driverRef: "GodDevil",       psnId: "GodDeviL",           gap: "",        penalty: "", pole: true,  fastestLap: false, bestLap: "0:50.686" },
                { pos: 2,  name: "Thetruevirex",       driverRef: "Thetruevirex",   psnId: "P.Pires #96",        gap: "+00.020", penalty: "", pole: false, fastestLap: false, bestLap: "0:50.706" },
                { pos: 3,  name: "Pedro Oliveira",     driverRef: "Pedro Oliveira", psnId: "Pedro Oliveira",     gap: "+00.155", penalty: "", pole: false, fastestLap: false, bestLap: "0:50.841" },
                { pos: 4,  name: "RTP_Brunocm97",      driverRef: "Bruno Teixeira", psnId: "RTP_Brunocm97",      gap: "+00.219", penalty: "", pole: false, fastestLap: false, bestLap: "0:50.905", ourDriver: true },
                { pos: 5,  name: "Marco Silva",        driverRef: "Marco Silva",    psnId: "Marco Silva",        gap: "+00.944", penalty: "", pole: false, fastestLap: false, bestLap: "0:51.630" },
                { pos: 6,  name: "TDN_Roberto494",     driverRef: "TDN_Roberto494", psnId: "R.Charynczuk",       gap: "+01.303", penalty: "", pole: false, fastestLap: false, bestLap: "0:51.989" },
                { pos: 7,  name: "Nuno\"thesnail\"PT", driverRef: "Nuno thesnail",  psnId: "Nuno\"TheSnail\"PT", gap: "+01.322", penalty: "", pole: false, fastestLap: false, bestLap: "0:52.008" },
                { pos: 8,  name: "JohnnyRenas",        driverRef: "JohnnyRenas",    psnId: "JhonnyRenas",        gap: "+01.344", penalty: "", pole: false, fastestLap: false, bestLap: "0:52.030" },
                { pos: 9,  name: "Verdelho92",         driverRef: "Verdelho92",     psnId: "Verdelho",           gap: "+01.558", penalty: "", pole: false, fastestLap: false, bestLap: "0:52.244" },
                { pos: 10, name: "RaulPombal",         driverRef: "RaulPombal",     psnId: "Raulpombal",         gap: "+01.785", penalty: "", pole: false, fastestLap: false, bestLap: "0:52.471" },
                { pos: 11, name: "B.Moreira",          driverRef: "B.Moreira",      psnId: "B.Moreira",          gap: "+02.023", penalty: "", pole: false, fastestLap: false, bestLap: "0:52.709" },
                { pos: 12, name: "Basaroco",           driverRef: "Basaroco",       psnId: "Basaroco",           gap: "+02.173", penalty: "", pole: false, fastestLap: false, bestLap: "0:52.859" }
              ]
            },
            {
              type: "race",
              label: "Corrida",
              duration: "5 voltas",
              fastestLapTime: "0:50.504",
              results: [
                { pos: 1,    name: "GodDevil",           driverRef: "GodDevil",       psnId: "GodDeviL",           time: "4:14.311", gap: "",        penalty: "", points: 27, pole: true,  fastestLap: false, bestLap: "0:50.756" },
                { pos: 2,    name: "Thetruevirex",       driverRef: "Thetruevirex",   psnId: "P.Pires #96",        time: "",         gap: "+01.020", penalty: "", points: 21, pole: false, fastestLap: true,  bestLap: "0:50.504" },
                { pos: 3,    name: "Nuno\"thesnail\"PT", driverRef: "Nuno thesnail",  psnId: "Nuno\"TheSnail\"PT", time: "",         gap: "+04.122", penalty: "", points: 16, pole: false, fastestLap: false, bestLap: "0:50.772" },
                { pos: 4,    name: "Pedro Oliveira",     driverRef: "Pedro Oliveira", psnId: "Pedro Oliveira",     time: "",         gap: "+04.998", penalty: "", points: 13, pole: false, fastestLap: false, bestLap: "0:50.801" },
                { pos: 5,    name: "Marco Silva",        driverRef: "Marco Silva",    psnId: "Marco Silva",        time: "",         gap: "+05.965", penalty: "", points: 11, pole: false, fastestLap: false, bestLap: "0:50.981" },
                { pos: 6,    name: "RTP_Brunocm97",      driverRef: "Bruno Teixeira", psnId: "RTP_Brunocm97",      time: "",         gap: "+08.708", penalty: "", points: 10, pole: false, fastestLap: false, bestLap: "0:51.171", ourDriver: true },
                { pos: 7,    name: "B.Moreira",          driverRef: "B.Moreira",      psnId: "B.Moreira",          time: "",         gap: "+09.785", penalty: "", points: 9,  pole: false, fastestLap: false, bestLap: "0:51.859" },
                { pos: 8,    name: "RaulPombal",         driverRef: "RaulPombal",     psnId: "Raulpombal",         time: "",         gap: "+10.645", penalty: "", points: 8,  pole: false, fastestLap: false, bestLap: "0:51.931" },
                { pos: 9,    name: "Verdelho92",         driverRef: "Verdelho92",     psnId: "Verdelho",           time: "",         gap: "+11.719", penalty: "", points: 7,  pole: false, fastestLap: false, bestLap: "0:52.288" },
                { pos: 10,   name: "TDN_Roberto494",     driverRef: "TDN_Roberto494", psnId: "R.Charynczuk",       time: "",         gap: "+12.230", penalty: "", points: 6,  pole: false, fastestLap: false, bestLap: "0:51.721" },
                { pos: 11,   name: "JohnnyRenas",        driverRef: "JohnnyRenas",    psnId: "JhonnyRenas",        time: "",         gap: "+17.190", penalty: "", points: 0,  pole: false, fastestLap: false, bestLap: "0:52.786" },
                { pos: 12,   name: "Basaroco",           driverRef: "Basaroco",       psnId: "Basaroco",           time: "",         gap: "+18.752", penalty: "", points: 0,  pole: false, fastestLap: false, bestLap: "0:52.535" },
                { pos: "NC", name: "Pedro Venda",        driverRef: "Pedro Venda",    psnId: "Pedro Venda",        time: "",         gap: "",        penalty: "", points: 0,  pole: false, fastestLap: false, ourDriver: true }
              ]
            }
          ]
        },
        {
          round: 4, label: "Corrida 4", date: "2 de Outubro de 2026", track: "Watkins Glen - Percurso Curto",
          sessions: [
            {
              type: "qualifying",
              label: "Qualificação",
              results: [
                { pos: 1,  name: "Pedro Oliveira",     driverRef: "Pedro Oliveira", psnId: "Pedro Oliveira",     gap: "",        penalty: "", pole: true,  fastestLap: false, bestLap: "1:11.450" },
                { pos: 2,  name: "RTP_Brunocm97",      driverRef: "Bruno Teixeira", psnId: "RTP_Brunocm97",      gap: "+00.205", penalty: "", pole: false, fastestLap: false, bestLap: "1:11.655", ourDriver: true },
                { pos: 3,  name: "Thetruevirex",       driverRef: "Thetruevirex",   psnId: "P.Pires #96",        gap: "+00.759", penalty: "", pole: false, fastestLap: false, bestLap: "1:12.209" },
                { pos: 4,  name: "Marco Silva",        driverRef: "Marco Silva",    psnId: "Marco Silva",        gap: "+00.878", penalty: "", pole: false, fastestLap: false, bestLap: "1:12.328" },
                { pos: 5,  name: "TDN_Roberto494",     driverRef: "TDN_Roberto494", psnId: "R.Charynczuk",       gap: "+01.284", penalty: "", pole: false, fastestLap: false, bestLap: "1:12.734" },
                { pos: 6,  name: "GodDevil",           driverRef: "GodDevil",       psnId: "GodDeviL",           gap: "+01.417", penalty: "", pole: false, fastestLap: false, bestLap: "1:12.867" },
                { pos: 7,  name: "Nuno\"thesnail\"PT", driverRef: "Nuno thesnail",  psnId: "Nuno\"TheSnail\"PT", gap: "+01.553", penalty: "", pole: false, fastestLap: false, bestLap: "1:13.003" },
                { pos: 8,  name: "RaulPombal",         driverRef: "RaulPombal",     psnId: "Raulpombal",         gap: "+02.204", penalty: "", pole: false, fastestLap: false, bestLap: "1:13.654" },
                { pos: 9,  name: "Verdelho92",         driverRef: "Verdelho92",     psnId: "Verdelho",           gap: "+02.677", penalty: "", pole: false, fastestLap: false, bestLap: "1:14.127" },
                { pos: 10, name: "Basaroco",           driverRef: "Basaroco",       psnId: "Basaroco",           gap: "+03.471", penalty: "", pole: false, fastestLap: false, bestLap: "1:14.921" },
                { pos: 11, name: "B.Moreira",          driverRef: "B.Moreira",      psnId: "B.Moreira",          gap: "+03.605", penalty: "", pole: false, fastestLap: false, bestLap: "1:15.055" },
                { pos: 12, name: "JohnnyRenas",        driverRef: "JohnnyRenas",    psnId: "JhonnyRenas",        gap: "+04.111", penalty: "", pole: false, fastestLap: false, bestLap: "1:15.561" }
              ]
            },
            {
              type: "race",
              label: "Corrida",
              duration: "5 voltas",
              fastestLapTime: "1:12.437",
              results: [
                { pos: 1,    name: "Pedro Oliveira",     driverRef: "Pedro Oliveira", psnId: "Pedro Oliveira",     time: "6:13.984", gap: "",        penalty: "",       points: 28, pole: true,  fastestLap: true,  bestLap: "1:12.437" },
                { pos: 2,    name: "Nuno\"thesnail\"PT", driverRef: "Nuno thesnail",  psnId: "Nuno\"TheSnail\"PT", time: "",         gap: "+03.958", penalty: "",       points: 20, pole: false, fastestLap: false, bestLap: "1:13.195" },
                { pos: 3,    name: "GodDevil",           driverRef: "GodDevil",       psnId: "GodDeviL",           time: "",         gap: "+04.945", penalty: "+1.000", points: 16, pole: false, fastestLap: false, bestLap: "1:13.499" },
                { pos: 4,    name: "Thetruevirex",       driverRef: "Thetruevirex",   psnId: "P.Pires #96",        time: "",         gap: "+07.133", penalty: "",       points: 13, pole: false, fastestLap: false, bestLap: "1:13.034" },
                { pos: 5,    name: "JohnnyRenas",        driverRef: "JohnnyRenas",    psnId: "JhonnyRenas",        time: "",         gap: "+09.273", penalty: "",       points: 11, pole: false, fastestLap: false, bestLap: "1:14.144" },
                { pos: 6,    name: "B.Moreira",          driverRef: "B.Moreira",      psnId: "B.Moreira",          time: "",         gap: "+09.810", penalty: "",       points: 10, pole: false, fastestLap: false, bestLap: "1:14.838" },
                { pos: 7,    name: "Marco Silva",        driverRef: "Marco Silva",    psnId: "Marco Silva",        time: "",         gap: "+10.086", penalty: "",       points: 9,  pole: false, fastestLap: false, bestLap: "1:13.900" },
                { pos: 8,    name: "RaulPombal",         driverRef: "RaulPombal",     psnId: "Raulpombal",         time: "",         gap: "+11.083", penalty: "",       points: 8,  pole: false, fastestLap: false, bestLap: "1:13.886" },
                { pos: 9,    name: "Verdelho92",         driverRef: "Verdelho92",     psnId: "Verdelho",           time: "",         gap: "+11.507", penalty: "",       points: 7,  pole: false, fastestLap: false, bestLap: "1:14.266" },
                { pos: 10,   name: "Basaroco",           driverRef: "Basaroco",       psnId: "Basaroco",           time: "",         gap: "+19.171", penalty: "",       points: 6,  pole: false, fastestLap: false, bestLap: "1:15.141" },
                { pos: 11,   name: "TDN_Roberto494",     driverRef: "TDN_Roberto494", psnId: "R.Charynczuk",       time: "",         gap: "+29.430", penalty: "+1.000", points: 0,  pole: false, fastestLap: false, bestLap: "1:15.080" },
                { pos: "NC", name: "RTP_Brunocm97",      driverRef: "Bruno Teixeira", psnId: "RTP_Brunocm97",      time: "",         gap: "NC",      penalty: "",       points: 0,  pole: false, fastestLap: false, bestLap: "1:13.775", ourDriver: true },
                { pos: "NC", name: "Pedro Venda",        driverRef: "Pedro Venda",    psnId: "Pedro Venda",        time: "",         gap: "",        penalty: "",       points: 0,  pole: false, fastestLap: false, ourDriver: true }
              ]
            }
          ]
        },
        {
          round: 5, label: "Corrida 5", date: "2 de Outubro de 2026", track: "Sardegna - Traçado B",
          sessions: [
            {
              type: "qualifying",
              label: "Qualificação",
              results: [
                { pos: 1,  name: "RTP_Brunocm97",      driverRef: "Bruno Teixeira", psnId: "RTP_Brunocm97",      gap: "",        penalty: "", pole: true,  fastestLap: false, bestLap: "1:23.420", ourDriver: true },
                { pos: 2,  name: "GodDevil",           driverRef: "GodDevil",       psnId: "GodDeviL",           gap: "+01.065", penalty: "", pole: false, fastestLap: false, bestLap: "1:24.485" },
                { pos: 3,  name: "Nuno\"thesnail\"PT", driverRef: "Nuno thesnail",  psnId: "Nuno\"TheSnail\"PT", gap: "+01.474", penalty: "", pole: false, fastestLap: false, bestLap: "1:24.894" },
                { pos: 4,  name: "TDN_Roberto494",     driverRef: "TDN_Roberto494", psnId: "R.Charynczuk",       gap: "+01.622", penalty: "", pole: false, fastestLap: false, bestLap: "1:25.042" },
                { pos: 5,  name: "Thetruevirex",       driverRef: "Thetruevirex",   psnId: "P.Pires #96",        gap: "+02.191", penalty: "", pole: false, fastestLap: false, bestLap: "1:25.611" },
                { pos: 6,  name: "Pedro Oliveira",     driverRef: "Pedro Oliveira", psnId: "Pedro Oliveira",     gap: "+02.455", penalty: "", pole: false, fastestLap: false, bestLap: "1:25.875" },
                { pos: 7,  name: "Marco Silva",        driverRef: "Marco Silva",    psnId: "Marco Silva",        gap: "+02.836", penalty: "", pole: false, fastestLap: false, bestLap: "1:26.256" },
                { pos: 8,  name: "Basaroco",           driverRef: "Basaroco",       psnId: "Basaroco",           gap: "+03.146", penalty: "", pole: false, fastestLap: false, bestLap: "1:26.566" },
                { pos: 9,  name: "B.Moreira",          driverRef: "B.Moreira",      psnId: "B.Moreira",          gap: "+03.472", penalty: "", pole: false, fastestLap: false, bestLap: "1:26.892" },
                { pos: 10, name: "Verdelho92",         driverRef: "Verdelho92",     psnId: "Verdelho",           gap: "+03.474", penalty: "", pole: false, fastestLap: false, bestLap: "1:26.894" },
                { pos: 11, name: "JohnnyRenas",        driverRef: "JohnnyRenas",    psnId: "JhonnyRenas",        gap: "+04.039", penalty: "", pole: false, fastestLap: false, bestLap: "1:27.459" },
                { pos: 12, name: "RaulPombal",         driverRef: "RaulPombal",     psnId: "Raulpombal",         gap: "+04.427", penalty: "", pole: false, fastestLap: false, bestLap: "1:27.847" }
              ]
            },
            {
              type: "race",
              label: "Corrida",
              duration: "5 voltas",
              fastestLapTime: "1:24.078",
              results: [
                { pos: 1,    name: "RTP_Brunocm97",      driverRef: "Bruno Teixeira", psnId: "RTP_Brunocm97",      time: "7:09.330", gap: "",        penalty: "", points: 28, pole: true,  fastestLap: true,  bestLap: "1:24.078", ourDriver: true },
                { pos: 2,    name: "GodDevil",           driverRef: "GodDevil",       psnId: "GodDeviL",           time: "",         gap: "+12.059", penalty: "", points: 20, pole: false, fastestLap: false, bestLap: "1:25.172" },
                { pos: 3,    name: "B.Moreira",          driverRef: "B.Moreira",      psnId: "B.Moreira",          time: "",         gap: "+14.604", penalty: "", points: 16, pole: false, fastestLap: false, bestLap: "1:26.169" },
                { pos: 4,    name: "TDN_Roberto494",     driverRef: "TDN_Roberto494", psnId: "R.Charynczuk",       time: "",         gap: "+15.018", penalty: "", points: 13, pole: false, fastestLap: false, bestLap: "1:25.070" },
                { pos: 5,    name: "Marco Silva",        driverRef: "Marco Silva",    psnId: "Marco Silva",        time: "",         gap: "+18.873", penalty: "", points: 11, pole: false, fastestLap: false, bestLap: "1:25.587" },
                { pos: 6,    name: "Nuno\"thesnail\"PT", driverRef: "Nuno thesnail",  psnId: "Nuno\"TheSnail\"PT", time: "",         gap: "+19.283", penalty: "", points: 10, pole: false, fastestLap: false, bestLap: "1:25.298" },
                { pos: 7,    name: "JohnnyRenas",        driverRef: "JohnnyRenas",    psnId: "JhonnyRenas",        time: "",         gap: "+27.307", penalty: "", points: 9,  pole: false, fastestLap: false, bestLap: "1:27.398" },
                { pos: 8,    name: "Pedro Oliveira",     driverRef: "Pedro Oliveira", psnId: "Pedro Oliveira",     time: "",         gap: "+27.396", penalty: "", points: 8,  pole: false, fastestLap: false, bestLap: "1:26.045" },
                { pos: 9,    name: "Verdelho92",         driverRef: "Verdelho92",     psnId: "Verdelho",           time: "",         gap: "+28.155", penalty: "", points: 7,  pole: false, fastestLap: false, bestLap: "1:26.134" },
                { pos: 10,   name: "Basaroco",           driverRef: "Basaroco",       psnId: "Basaroco",           time: "",         gap: "+33.469", penalty: "", points: 6,  pole: false, fastestLap: false, bestLap: "1:26.557" },
                { pos: 11,   name: "RaulPombal",         driverRef: "RaulPombal",     psnId: "Raulpombal",         time: "",         gap: "+37.276", penalty: "", points: 0,  pole: false, fastestLap: false, bestLap: "1:28.107" },
                { pos: 12,   name: "Thetruevirex",       driverRef: "Thetruevirex",   psnId: "P.Pires #96",        time: "",         gap: "+41.286", penalty: "", points: 0,  pole: false, fastestLap: false, bestLap: "1:25.686" },
                { pos: "NC", name: "Pedro Venda",        driverRef: "Pedro Venda",    psnId: "Pedro Venda",        time: "",         gap: "",        penalty: "", points: 0,  pole: false, fastestLap: false, ourDriver: true }
              ]
            }
          ]
        },
        {
          round: 6, label: "Corrida 6", date: "2 de Outubro de 2026", track: "Tokyo Expressway - Central, sentido horário",
          sessions: [
            {
              type: "qualifying",
              label: "Qualificação",
              results: [
                { pos: 1,  name: "RTP_Brunocm97",      driverRef: "Bruno Teixeira", psnId: "RTP_Brunocm97",      gap: "",        penalty: "", pole: true,  fastestLap: false, bestLap: "1:15.773", ourDriver: true },
                { pos: 2,  name: "Thetruevirex",       driverRef: "Thetruevirex",   psnId: "P.Pires #96",        gap: "+00.809", penalty: "", pole: false, fastestLap: false, bestLap: "1:16.582" },
                { pos: 3,  name: "GodDevil",           driverRef: "GodDevil",       psnId: "GodDeviL",           gap: "+00.919", penalty: "", pole: false, fastestLap: false, bestLap: "1:16.692" },
                { pos: 4,  name: "Pedro Oliveira",     driverRef: "Pedro Oliveira", psnId: "Pedro Oliveira",     gap: "+02.290", penalty: "", pole: false, fastestLap: false, bestLap: "1:18.063" },
                { pos: 5,  name: "Marco Silva",        driverRef: "Marco Silva",    psnId: "Marco Silva",        gap: "+02.667", penalty: "", pole: false, fastestLap: false, bestLap: "1:18.440" },
                { pos: 6,  name: "Nuno\"thesnail\"PT", driverRef: "Nuno thesnail",  psnId: "Nuno\"TheSnail\"PT", gap: "+03.178", penalty: "", pole: false, fastestLap: false, bestLap: "1:18.951" },
                { pos: 7,  name: "TDN_Roberto494",     driverRef: "TDN_Roberto494", psnId: "R.Charynczuk",       gap: "+03.221", penalty: "", pole: false, fastestLap: false, bestLap: "1:18.994" },
                { pos: 8,  name: "Verdelho92",         driverRef: "Verdelho92",     psnId: "Verdelho",           gap: "+03.872", penalty: "", pole: false, fastestLap: false, bestLap: "1:19.645" },
                { pos: 9,  name: "RaulPombal",         driverRef: "RaulPombal",     psnId: "Raulpombal",         gap: "+03.926", penalty: "", pole: false, fastestLap: false, bestLap: "1:19.699" },
                { pos: 10, name: "JohnnyRenas",        driverRef: "JohnnyRenas",    psnId: "JhonnyRenas",        gap: "+04.222", penalty: "", pole: false, fastestLap: false, bestLap: "1:19.995" },
                { pos: 11, name: "B.Moreira",          driverRef: "B.Moreira",      psnId: "B.Moreira",          gap: "+04.990", penalty: "", pole: false, fastestLap: false, bestLap: "1:20.763" },
                { pos: 12, name: "Basaroco",           driverRef: "Basaroco",       psnId: "Basaroco",           gap: "+05.573", penalty: "", pole: false, fastestLap: false, bestLap: "1:21.346" }
              ]
            },
            {
              type: "race",
              label: "Corrida",
              duration: "5 voltas",
              fastestLapTime: "1:16.470",
              results: [
                { pos: 1,    name: "RTP_Brunocm97",      driverRef: "Bruno Teixeira", psnId: "RTP_Brunocm97",      time: "6:29.528", gap: "",        penalty: "", points: 28, pole: true,  fastestLap: true,  bestLap: "1:16.470", ourDriver: true },
                { pos: 2,    name: "Thetruevirex",       driverRef: "Thetruevirex",   psnId: "P.Pires #96",        time: "",         gap: "+02.725", penalty: "", points: 20, pole: false, fastestLap: false, bestLap: "1:16.735" },
                { pos: 3,    name: "Pedro Oliveira",     driverRef: "Pedro Oliveira", psnId: "Pedro Oliveira",     time: "",         gap: "+05.579", penalty: "", points: 16, pole: false, fastestLap: false, bestLap: "1:17.241" },
                { pos: 4,    name: "Nuno\"thesnail\"PT", driverRef: "Nuno thesnail",  psnId: "Nuno\"TheSnail\"PT", time: "",         gap: "+06.981", penalty: "", points: 13, pole: false, fastestLap: false, bestLap: "1:16.990" },
                { pos: 5,    name: "GodDevil",           driverRef: "GodDevil",       psnId: "GodDeviL",           time: "",         gap: "+08.638", penalty: "", points: 11, pole: false, fastestLap: false, bestLap: "1:17.168" },
                { pos: 6,    name: "RaulPombal",         driverRef: "RaulPombal",     psnId: "Raulpombal",         time: "",         gap: "+18.438", penalty: "", points: 10, pole: false, fastestLap: false, bestLap: "1:19.473" },
                { pos: 7,    name: "Marco Silva",        driverRef: "Marco Silva",    psnId: "Marco Silva",        time: "",         gap: "+20.213", penalty: "", points: 9,  pole: false, fastestLap: false, bestLap: "1:19.146" },
                { pos: 8,    name: "B.Moreira",          driverRef: "B.Moreira",      psnId: "B.Moreira",          time: "",         gap: "+21.478", penalty: "", points: 8,  pole: false, fastestLap: false, bestLap: "1:19.375" },
                { pos: 9,    name: "JohnnyRenas",        driverRef: "JohnnyRenas",    psnId: "JhonnyRenas",        time: "",         gap: "+23.339", penalty: "", points: 7,  pole: false, fastestLap: false, bestLap: "1:19.407" },
                { pos: 10,   name: "Verdelho92",         driverRef: "Verdelho92",     psnId: "Verdelho",           time: "",         gap: "+24.188", penalty: "", points: 6,  pole: false, fastestLap: false, bestLap: "1:19.716" },
                { pos: 11,   name: "TDN_Roberto494",     driverRef: "TDN_Roberto494", psnId: "R.Charynczuk",       time: "",         gap: "+28.873", penalty: "", points: 0,  pole: false, fastestLap: false, bestLap: "1:19.302" },
                { pos: 12,   name: "Basaroco",           driverRef: "Basaroco",       psnId: "Basaroco",           time: "",         gap: "+30.017", penalty: "", points: 0,  pole: false, fastestLap: false, bestLap: "1:21.055" },
                { pos: "NC", name: "Pedro Venda",        driverRef: "Pedro Venda",    psnId: "Pedro Venda",        time: "",         gap: "",        penalty: "", points: 0,  pole: false, fastestLap: false, ourDriver: true }
              ]
            }
          ]
        },
        {
          round: 7, label: "Corrida 7", date: "2 de Outubro de 2026", track: "Willow Springs - Horse Thief Mile",
          sessions: [
            {
              type: "qualifying",
              label: "Qualificação",
              results: [
                { pos: 1,  name: "Thetruevirex",       driverRef: "Thetruevirex",   psnId: "P.Pires #96",        gap: "",        penalty: "", pole: true,  fastestLap: false, bestLap: "0:50.884" },
                { pos: 2,  name: "RTP_Brunocm97",      driverRef: "Bruno Teixeira", psnId: "RTP_Brunocm97",      gap: "+00.034", penalty: "", pole: false, fastestLap: false, bestLap: "0:50.918", ourDriver: true },
                { pos: 3,  name: "GodDevil",           driverRef: "GodDevil",       psnId: "GodDeviL",           gap: "+00.324", penalty: "", pole: false, fastestLap: false, bestLap: "0:51.208" },
                { pos: 4,  name: "Pedro Oliveira",     driverRef: "Pedro Oliveira", psnId: "Pedro Oliveira",     gap: "+00.445", penalty: "", pole: false, fastestLap: false, bestLap: "0:51.329" },
                { pos: 5,  name: "Marco Silva",        driverRef: "Marco Silva",    psnId: "Marco Silva",        gap: "+00.495", penalty: "", pole: false, fastestLap: false, bestLap: "0:51.379" },
                { pos: 6,  name: "JohnnyRenas",        driverRef: "JohnnyRenas",    psnId: "JhonnyRenas",        gap: "+00.880", penalty: "", pole: false, fastestLap: false, bestLap: "0:51.764" },
                { pos: 7,  name: "TDN_Roberto494",     driverRef: "TDN_Roberto494", psnId: "R.Charynczuk",       gap: "+01.718", penalty: "", pole: false, fastestLap: false, bestLap: "0:52.602" },
                { pos: 8,  name: "Verdelho92",         driverRef: "Verdelho92",     psnId: "Verdelho",           gap: "+02.555", penalty: "", pole: false, fastestLap: false, bestLap: "0:53.439" },
                { pos: 9,  name: "Basaroco",           driverRef: "Basaroco",       psnId: "Basaroco",           gap: "+03.134", penalty: "", pole: false, fastestLap: false, bestLap: "0:54.018" },
                { pos: 10, name: "B.Moreira",          driverRef: "B.Moreira",      psnId: "B.Moreira",          gap: "+03.840", penalty: "", pole: false, fastestLap: false, bestLap: "0:54.724" },
                { pos: 11, name: "RaulPombal",         driverRef: "RaulPombal",     psnId: "Raulpombal",         gap: "+04.180", penalty: "", pole: false, fastestLap: false, bestLap: "0:55.064" },
                { pos: 12, name: "Nuno\"thesnail\"PT", driverRef: "Nuno thesnail",  psnId: "Nuno\"TheSnail\"PT", gap: "+15.505", penalty: "", pole: false, fastestLap: false, bestLap: "1:06.389" }
              ]
            },
            {
              type: "race",
              label: "Corrida",
              duration: "5 voltas",
              fastestLapTime: "0:50.895",
              results: [
                { pos: 1,    name: "RTP_Brunocm97",      driverRef: "Bruno Teixeira", psnId: "RTP_Brunocm97",      time: "4:23.352", gap: "",        penalty: "",       points: 26, pole: false, fastestLap: true,  bestLap: "0:50.895", ourDriver: true },
                { pos: 2,    name: "Pedro Oliveira",     driverRef: "Pedro Oliveira", psnId: "Pedro Oliveira",     time: "",         gap: "+01.436", penalty: "",       points: 20, pole: false, fastestLap: false, bestLap: "0:51.580" },
                { pos: 3,    name: "TDN_Roberto494",     driverRef: "TDN_Roberto494", psnId: "R.Charynczuk",       time: "",         gap: "+07.046", penalty: "",       points: 16, pole: false, fastestLap: false, bestLap: "0:51.698" },
                { pos: 4,    name: "Thetruevirex",       driverRef: "Thetruevirex",   psnId: "P.Pires #96",        time: "",         gap: "+10.053", penalty: "",       points: 15, pole: true,  fastestLap: false, bestLap: "0:51.277" },
                { pos: 5,    name: "GodDevil",           driverRef: "GodDevil",       psnId: "GodDeviL",           time: "",         gap: "+17.265", penalty: "",       points: 11, pole: false, fastestLap: false, bestLap: "0:52.462" },
                { pos: 6,    name: "Nuno\"thesnail\"PT", driverRef: "Nuno thesnail",  psnId: "Nuno\"TheSnail\"PT", time: "",         gap: "+19.375", penalty: "",       points: 10, pole: false, fastestLap: false, bestLap: "0:53.475" },
                { pos: 7,    name: "JohnnyRenas",        driverRef: "JohnnyRenas",    psnId: "JhonnyRenas",        time: "",         gap: "+26.270", penalty: "",       points: 9,  pole: false, fastestLap: false, bestLap: "0:53.080" },
                { pos: 8,    name: "RaulPombal",         driverRef: "RaulPombal",     psnId: "Raulpombal",         time: "",         gap: "+27.017", penalty: "",       points: 8,  pole: false, fastestLap: false, bestLap: "0:55.108" },
                { pos: 9,    name: "B.Moreira",          driverRef: "B.Moreira",      psnId: "B.Moreira",          time: "",         gap: "+29.693", penalty: "",       points: 7,  pole: false, fastestLap: false, bestLap: "0:53.567" },
                { pos: 10,   name: "Basaroco",           driverRef: "Basaroco",       psnId: "Basaroco",           time: "",         gap: "+31.789", penalty: "",       points: 6,  pole: false, fastestLap: false, bestLap: "0:53.476" },
                { pos: 11,   name: "Verdelho92",         driverRef: "Verdelho92",     psnId: "Verdelho",           time: "",         gap: "+31.824", penalty: "+1.000", points: 0,  pole: false, fastestLap: false, bestLap: "0:52.948" },
                { pos: 12,   name: "Marco Silva",        driverRef: "Marco Silva",    psnId: "Marco Silva",        time: "",         gap: "+39.826", penalty: "",       points: 0,  pole: false, fastestLap: false, bestLap: "0:52.661" },
                { pos: "NC", name: "Pedro Venda",        driverRef: "Pedro Venda",    psnId: "Pedro Venda",        time: "",         gap: "",        penalty: "",       points: 0,  pole: false, fastestLap: false, ourDriver: true }
              ]
            }
          ]
        },
        {
          round: 8, label: "Corrida 8", date: "2 de Outubro de 2026", track: "Nürburgring Nordschleife - 2 voltas",
          sessions: [
            {
              type: "qualifying",
              label: "Qualificação",
              results: [
                { pos: 1,  name: "GodDevil",           driverRef: "GodDevil",       psnId: "GodDeviL",           gap: "",        penalty: "", pole: true,  fastestLap: false, bestLap: "7:01.493" },
                { pos: 2,  name: "Pedro Oliveira",     driverRef: "Pedro Oliveira", psnId: "Pedro Oliveira",     gap: "+00.847", penalty: "", pole: false, fastestLap: false, bestLap: "7:02.340" },
                { pos: 3,  name: "RTP_Brunocm97",      driverRef: "Bruno Teixeira", psnId: "RTP_Brunocm97",      gap: "+04.595", penalty: "", pole: false, fastestLap: false, bestLap: "7:06.088", ourDriver: true },
                { pos: 4,  name: "Thetruevirex",       driverRef: "Thetruevirex",   psnId: "P.Pires #96",        gap: "+14.375", penalty: "", pole: false, fastestLap: false, bestLap: "7:15.868" },
                { pos: 5,  name: "Marco Silva",        driverRef: "Marco Silva",    psnId: "Marco Silva",        gap: "+24.435", penalty: "", pole: false, fastestLap: false, bestLap: "7:25.928" },
                { pos: 6,  name: "Verdelho92",         driverRef: "Verdelho92",     psnId: "Verdelho",           gap: "+24.697", penalty: "", pole: false, fastestLap: false, bestLap: "7:26.190" },
                { pos: 7,  name: "RaulPombal",         driverRef: "RaulPombal",     psnId: "Raulpombal",         gap: "+30.199", penalty: "", pole: false, fastestLap: false, bestLap: "7:31.692" },
                { pos: 8,  name: "B.Moreira",          driverRef: "B.Moreira",      psnId: "B.Moreira",          gap: "+32.704", penalty: "", pole: false, fastestLap: false, bestLap: "7:34.197" },
                { pos: 9,  name: "JohnnyRenas",        driverRef: "JohnnyRenas",    psnId: "JhonnyRenas",        gap: "+45.322", penalty: "", pole: false, fastestLap: false, bestLap: "7:46.815" },
                { pos: 10, name: "Basaroco",           driverRef: "Basaroco",       psnId: "Basaroco",           gap: "",        penalty: "", pole: false, fastestLap: false, bestLap: "Sem tempo" },
                { pos: 11, name: "TDN_Roberto494",     driverRef: "TDN_Roberto494", psnId: "R.Charynczuk",       gap: "",        penalty: "", pole: false, fastestLap: false, bestLap: "Sem tempo" },
                { pos: 12, name: "Nuno\"thesnail\"PT", driverRef: "Nuno thesnail",  psnId: "Nuno\"TheSnail\"PT", gap: "",        penalty: "", pole: false, fastestLap: false, bestLap: "Sem tempo" }
              ]
            },
            {
              type: "race",
              label: "Corrida",
              duration: "2 voltas",
              fastestLapTime: "7:02.989",
              results: [
                { pos: 1,    name: "Pedro Oliveira",     driverRef: "Pedro Oliveira", psnId: "Pedro Oliveira",     time: "14:12.057", gap: "",          penalty: "", points: 26, pole: false, fastestLap: true,  bestLap: "7:02.989" },
                { pos: 2,    name: "RTP_Brunocm97",      driverRef: "Bruno Teixeira", psnId: "RTP_Brunocm97",      time: "",          gap: "+00.554",   penalty: "", points: 20, pole: false, fastestLap: false, bestLap: "7:03.253", ourDriver: true },
                { pos: 3,    name: "Marco Silva",        driverRef: "Marco Silva",    psnId: "Marco Silva",        time: "",          gap: "+08.284",   penalty: "", points: 16, pole: false, fastestLap: false, bestLap: "7:08.219" },
                { pos: 4,    name: "GodDevil",           driverRef: "GodDevil",       psnId: "GodDeviL",           time: "",          gap: "+14.262",   penalty: "", points: 15, pole: true,  fastestLap: false, bestLap: "7:11.036" },
                { pos: 5,    name: "Verdelho92",         driverRef: "Verdelho92",     psnId: "Verdelho",           time: "",          gap: "+22.843",   penalty: "", points: 11, pole: false, fastestLap: false, bestLap: "7:12.233" },
                { pos: 6,    name: "TDN_Roberto494",     driverRef: "TDN_Roberto494", psnId: "R.Charynczuk",       time: "",          gap: "+24.004",   penalty: "", points: 10, pole: false, fastestLap: false, bestLap: "7:10.734" },
                { pos: 7,    name: "Thetruevirex",       driverRef: "Thetruevirex",   psnId: "P.Pires #96",        time: "",          gap: "+35.929",   penalty: "", points: 9,  pole: false, fastestLap: false, bestLap: "7:11.112" },
                { pos: 8,    name: "JohnnyRenas",        driverRef: "JohnnyRenas",    psnId: "JhonnyRenas",        time: "",          gap: "+46.238",   penalty: "", points: 8,  pole: false, fastestLap: false, bestLap: "7:23.692" },
                { pos: 9,    name: "RaulPombal",         driverRef: "RaulPombal",     psnId: "Raulpombal",         time: "",          gap: "+48.267",   penalty: "", points: 7,  pole: false, fastestLap: false, bestLap: "7:29.750" },
                { pos: 10,   name: "Basaroco",           driverRef: "Basaroco",       psnId: "Basaroco",           time: "",          gap: "+52.303",   penalty: "", points: 6,  pole: false, fastestLap: false, bestLap: "7:20.083" },
                { pos: 11,   name: "Nuno\"thesnail\"PT", driverRef: "Nuno thesnail",  psnId: "Nuno\"TheSnail\"PT", time: "",          gap: "+1:12.472", penalty: "", points: 0,  pole: false, fastestLap: false, bestLap: "7:41.092" },
                { pos: "NC", name: "B.Moreira",          driverRef: "B.Moreira",      psnId: "B.Moreira",          time: "",          gap: "NC",        penalty: "", points: 0,  pole: false, fastestLap: false },
                { pos: "NC", name: "Pedro Venda",        driverRef: "Pedro Venda",    psnId: "Pedro Venda",        time: "",          gap: "",          penalty: "", points: 0,  pole: false, fastestLap: false, ourDriver: true }
              ]
            }
          ]
        }
      ]
    },

    /* ─────────────────────────────────────────────
       WRT Events — one-off special races with WRT (Wolves Racing
       Team). Each is a standalone race, not a points championship,
       so this uses type: "drivers-external" + format: "race" with
       an `events` list (one entry per race, newest last).
       ───────────────────────────────────────────── */
    {
      competition: "wrtdaytona",
      title: "WRT Events",
      subtitle: "Corridas especiais com a WRT — vários circuitos",
      logo: "images/WRT_LOGO.jpg",
      type: "drivers-external",
      format: "race",
      events: [
        {
          name: "Daytona",
          date: "22 de Agosto de 2026",
          track: "Daytona International Speedway",
          car: "NSX GT500 '08",
          duration: "30 min",
          streamUrl: "https://www.youtube.com/watch?v=iJudAuD-nF0",
          fastestLapTime: "1:41.512",
          drivers: [
            { name: "Sérgio Marques",   driverRef: "Sérgio Marques",   time: "31:25.195", gap: "",           penalty: "", bestLap: "1:41.892", fastestLap: false, ourDriver: true },
            { name: "Wilson Barreto",   driverRef: "Wilson Barreto",   time: "",           gap: "+03.746",     penalty: "", bestLap: "1:41.512", fastestLap: true, ourDriver: true },
            { name: "Elias Torres",     driverRef: "Elias Torres",     time: "",           gap: "+06.318",     penalty: "", bestLap: "1:41.678", fastestLap: false, ourDriver: true },
            { name: "Bruno Teixeira",   driverRef: "Bruno Teixeira",   time: "",           gap: "+11.452",     penalty: "", bestLap: "1:42.195", fastestLap: false, ourDriver: true },
            { name: "Rafael Agostinho", driverRef: "Rafael Agostinho", time: "",           gap: "+15.667",     penalty: "", bestLap: "1:41.694", fastestLap: false, ourDriver: true },
            { name: "LDRS_TelmoTomas7", driverRef: "LDRS_TelmoTomas7", time: "",           gap: "+27.805",     penalty: "", bestLap: "1:42.276", fastestLap: false },
            { name: "Parafuso_106",     driverRef: "Parafuso_106",     time: "",           gap: "+34.219",     penalty: "", bestLap: "1:42.845", fastestLap: false },
            { name: "SLbenfica",        driverRef: "SLbenfica",        time: "",           gap: "1 Volta",     penalty: "", bestLap: "1:42.345", fastestLap: false },
            { name: "WRT_Patrício",     driverRef: "WRT_Patrício",     time: "",           gap: "1 Volta",     penalty: "", bestLap: "1:41.884", fastestLap: false },
            { name: "Raulpombal",       driverRef: "Raulpombal",       time: "",           gap: "1 Volta",     penalty: "", bestLap: "1:43.078", fastestLap: false },
            { name: "Brissos69 Pitbox", driverRef: "Brissos69 Pitbox", time: "",           gap: "1 Volta",     penalty: "", bestLap: "1:44.200", fastestLap: false },
            { name: "LDRS_ACoelho129",  driverRef: "LDRS_ACoelho129",  time: "",           gap: "1 Volta",     penalty: "", bestLap: "1:43.600", fastestLap: false },
            { name: "RTW_Vag,tdi.pt",   driverRef: "RTW_Vag,tdi.pt",   time: "",           gap: "1 Volta",     penalty: "", bestLap: "1:44.081", fastestLap: false }
          ]
        },
        {
          name: "Top Split",
          date: "29 de Agosto de 2026",
          track: "Circuit Gilles Villeneuve",
          /* Two-stage regroup format: Gr4 splits first, then results
             regroup drivers into new Sala 1/2 rooms racing Gr3. */
          stages: [
            {
              stage: "Gr4",
              car: "McLaren 650S Gr.4",
              rooms: [
                {
                  room: "Sala 1",
                  streamUrl: "https://www.youtube.com/watch?v=VoV-ThUk2KQ&t=6070s",
                  sessions: [
                    {
                      type: "qualifying",
                      label: "Qualificação",
                      results: [
                        { pos: 1,  name: "Edgar",             driverRef: "Edgar",             gap: "",        penalty: "", pole: true,  fastestLap: false, bestLap: "1:45.258" },
                        { pos: 2,  name: "RTW_Vag,tdi.pt",     driverRef: "RTW_Vag,tdi.pt",     gap: "+00.685", penalty: "", pole: false, fastestLap: false, bestLap: "1:45.943" },
                        { pos: 3,  name: "Ratax5",             driverRef: "Ratax5",             gap: "+00.842", penalty: "", pole: false, fastestLap: false, bestLap: "1:46.100" },
                        { pos: 4,  name: "Rodrigo Marques",    driverRef: "Rodrigo Marques",    gap: "+01.126", penalty: "", pole: false, fastestLap: false, bestLap: "1:46.384", ourDriver: true },
                        { pos: 5,  name: "ricardinho_RS3",     driverRef: "ricardinho_RS3",     gap: "+01.151", penalty: "", pole: false, fastestLap: false, bestLap: "1:46.409" },
                        { pos: 6,  name: "2R4_Capucho_44",     driverRef: "2R4_Capucho_44",     gap: "+01.449", penalty: "", pole: false, fastestLap: false, bestLap: "1:46.707" },
                        { pos: 7,  name: "2R4@.M.C",           driverRef: "2R4@.M.C",           gap: "+01.866", penalty: "", pole: false, fastestLap: false, bestLap: "1:47.124" },
                        { pos: 8,  name: "RTW_SaVaGeGT",       driverRef: "RTW_SaVaGeGT",       gap: "+01.902", penalty: "", pole: false, fastestLap: false, bestLap: "1:47.160" },
                        { pos: 9,  name: "GodDeviL",           driverRef: "GodDeviL",           gap: "+02.231", penalty: "", pole: false, fastestLap: false, bestLap: "1:47.489" },
                        { pos: 10, name: "Brissos69 Pitbox",   driverRef: "Brissos69 Pitbox",   gap: "+02.319", penalty: "", pole: false, fastestLap: false, bestLap: "1:47.577" },
                        { pos: 11, name: "Sarking8",           driverRef: "Sarking8",           gap: "+02.621", penalty: "", pole: false, fastestLap: false, bestLap: "1:47.879" },
                        { pos: 12, name: "YT_RapidusJD",       driverRef: "YT_RapidusJD",       gap: "+03.561", penalty: "", pole: false, fastestLap: false, bestLap: "1:48.819" },
                        { pos: 13, name: "Hugo Costa",         driverRef: "Hugo Costa",         gap: "+04.354", penalty: "", pole: false, fastestLap: false, bestLap: "1:49.612", ourDriver: true },
                        { pos: 14, name: "Fortunato73",        driverRef: "Fortunato73",        gap: "+05.986", penalty: "", pole: false, fastestLap: false, bestLap: "1:51.244" }
                      ]
                    },
                    {
                      type: "race",
                      label: "Corrida",
                      duration: "20 min",
                      fastestLapTime: "1:46.910",
                      results: [
                        { pos: 1,  name: "RTW_Vag,tdi.pt",     driverRef: "RTW_Vag,tdi.pt",     time: "21:39.354", gap: "",         penalty: "", bestLap: "1:46.980", fastestLap: false },
                        { pos: 2,  name: "Edgar",             driverRef: "Edgar",             time: "",           gap: "1 Volta",   penalty: "", bestLap: "1:46.910", fastestLap: true  },
                        { pos: 3,  name: "ricardinho_RS3",     driverRef: "ricardinho_RS3",     time: "",           gap: "1 Volta",   penalty: "", bestLap: "1:48.117", fastestLap: false },
                        { pos: 4,  name: "2R4@.M.C",           driverRef: "2R4@.M.C",           time: "",           gap: "1 Volta",   penalty: "", bestLap: "1:47.789", fastestLap: false },
                        { pos: 5,  name: "2R4_Capucho_44",     driverRef: "2R4_Capucho_44",     time: "",           gap: "1 Volta",   penalty: "", bestLap: "1:48.140", fastestLap: false },
                        { pos: 6,  name: "Rodrigo Marques",    driverRef: "Rodrigo Marques",    time: "",           gap: "1 Volta",   penalty: "", bestLap: "1:48.119", fastestLap: false, ourDriver: true },
                        { pos: 7,  name: "RTW_SaVaGeGT",       driverRef: "RTW_SaVaGeGT",       time: "",           gap: "1 Volta",   penalty: "", bestLap: "1:47.691", fastestLap: false },
                        { pos: 8,  name: "Ratax5",             driverRef: "Ratax5",             time: "",           gap: "1 Volta",   penalty: "", bestLap: "1:48.142", fastestLap: false },
                        { pos: 9,  name: "Sarking8",           driverRef: "Sarking8",           time: "",           gap: "1 Volta",   penalty: "", bestLap: "1:48.492", fastestLap: false },
                        { pos: 10, name: "Hugo Costa",         driverRef: "Hugo Costa",         time: "",           gap: "1 Volta",   penalty: "", bestLap: "1:48.310", fastestLap: false, ourDriver: true },
                        { pos: 11, name: "YT_RapidusJD",       driverRef: "YT_RapidusJD",       time: "",           gap: "1 Volta",   penalty: "", bestLap: "1:48.175", fastestLap: false },
                        { pos: 12, name: "Brissos69 Pitbox",   driverRef: "Brissos69 Pitbox",   time: "",           gap: "1 Volta",   penalty: "", bestLap: "1:48.495", fastestLap: false },
                        { pos: 13, name: "GodDeviL",           driverRef: "GodDeviL",           time: "",           gap: "1 Volta",   penalty: "", bestLap: "1:48.380", fastestLap: false },
                        { pos: 14, name: "Fortunato73",        driverRef: "Fortunato73",        time: "",           gap: "1 Volta",   penalty: "", bestLap: "1:51.315", fastestLap: false }
                      ]
                    }
                  ]
                },
                {
                  room: "Sala 2",
                  streamUrl: "https://www.youtube.com/watch?v=d5bKFUltFjo",
                  sessions: [
                    {
                      type: "qualifying",
                      label: "Qualificação",
                      results: [
                        { pos: 1,  name: "D.Senna",           driverRef: "D.Senna",           gap: "",        penalty: "", pole: true,  fastestLap: false, bestLap: "1:45.246" },
                        { pos: 2,  name: "B.Moreira",          driverRef: "B.Moreira",          gap: "+00.394", penalty: "", pole: false, fastestLap: false, bestLap: "1:45.640" },
                        { pos: 3,  name: "2R4_X_Ghost_X",      driverRef: "2R4_X_Ghost_X",      gap: "+00.408", penalty: "", pole: false, fastestLap: false, bestLap: "1:45.654" },
                        { pos: 4,  name: "NexuS_BPF",          driverRef: "NexuS_BPF",          gap: "+00.897", penalty: "", pole: false, fastestLap: false, bestLap: "1:46.143" },
                        { pos: 5,  name: "JhonnyRenas",        driverRef: "JhonnyRenas",        gap: "+01.148", penalty: "", pole: false, fastestLap: false, bestLap: "1:46.394" },
                        { pos: 6,  name: "Pedro Dias",         driverRef: "Pedro Dias",         gap: "+01.387", penalty: "", pole: false, fastestLap: false, bestLap: "1:46.633", ourDriver: true },
                        { pos: 7,  name: "Raulpombal",         driverRef: "Raulpombal",         gap: "+01.408", penalty: "", pole: false, fastestLap: false, bestLap: "1:46.654" },
                        { pos: 8,  name: "Pedro Oliveira",     driverRef: "Pedro Oliveira",     gap: "+01.425", penalty: "", pole: false, fastestLap: false, bestLap: "1:46.671" },
                        { pos: 9,  name: "Nuno\"TheSnail\"PT", driverRef: "Nuno\"TheSnail\"PT", gap: "+01.918", penalty: "", pole: false, fastestLap: false, bestLap: "1:47.164" },
                        { pos: 10, name: "Marco Silva",        driverRef: "Marco Silva",        gap: "+02.724", penalty: "", pole: false, fastestLap: false, bestLap: "1:47.970" },
                        { pos: 11, name: "Oliveira",           driverRef: "Oliveira",           gap: "+02.888", penalty: "", pole: false, fastestLap: false, bestLap: "1:48.134" },
                        { pos: 12, name: "L.S.R._Sapo_666",    driverRef: "L.S.R._Sapo_666",    gap: "+03.216", penalty: "", pole: false, fastestLap: false, bestLap: "1:48.462" },
                        { pos: 13, name: "TheChem_24",         driverRef: "TheChem_24",         gap: "+03.816", penalty: "", pole: false, fastestLap: false, bestLap: "1:49.062" }
                      ]
                    },
                    {
                      type: "race",
                      label: "Corrida",
                      duration: "20 min",
                      fastestLapTime: "1:44.815",
                      results: [
                        { pos: 1,  name: "2R4_X_Ghost_X",      driverRef: "2R4_X_Ghost_X",      time: "21:25.974", gap: "",         penalty: "", bestLap: "1:45.945", fastestLap: false },
                        { pos: 2,  name: "D.Senna",           driverRef: "D.Senna",           time: "",           gap: "+08.253",   penalty: "", bestLap: "1:44.815", fastestLap: true  },
                        { pos: 3,  name: "NexuS_BPF",          driverRef: "NexuS_BPF",          time: "",           gap: "+13.888",   penalty: "", bestLap: "1:46.885", fastestLap: false },
                        { pos: 4,  name: "B.Moreira",          driverRef: "B.Moreira",          time: "",           gap: "+17.039",   penalty: "", bestLap: "1:47.240", fastestLap: false },
                        { pos: 5,  name: "Pedro Dias",         driverRef: "Pedro Dias",         time: "",           gap: "+18.129",   penalty: "", bestLap: "1:47.422", fastestLap: false, ourDriver: true },
                        { pos: 6,  name: "Pedro Oliveira",     driverRef: "Pedro Oliveira",     time: "",           gap: "+18.209",   penalty: "", bestLap: "1:47.040", fastestLap: false },
                        { pos: 7,  name: "Nuno\"TheSnail\"PT", driverRef: "Nuno\"TheSnail\"PT", time: "",           gap: "1 Volta",   penalty: "", bestLap: "1:47.821", fastestLap: false },
                        { pos: 8,  name: "JhonnyRenas",        driverRef: "JhonnyRenas",        time: "",           gap: "1 Volta",   penalty: "", bestLap: "1:47.750", fastestLap: false },
                        { pos: 9,  name: "Raulpombal",         driverRef: "Raulpombal",         time: "",           gap: "1 Volta",   penalty: "", bestLap: "1:47.912", fastestLap: false },
                        { pos: 10, name: "Marco Silva",        driverRef: "Marco Silva",        time: "",           gap: "1 Volta",   penalty: "", bestLap: "1:48.734", fastestLap: false },
                        { pos: 11, name: "Oliveira",           driverRef: "Oliveira",           time: "",           gap: "2 Voltas",  penalty: "", bestLap: "1:49.015", fastestLap: false },
                        { pos: 12, name: "L.S.R._Sapo_666",    driverRef: "L.S.R._Sapo_666",    time: "",           gap: "2 Voltas",  penalty: "", bestLap: "1:49.288", fastestLap: false },
                        { pos: 13, name: "TheChem_24",         driverRef: "TheChem_24",         time: "",           gap: "2 Voltas",  penalty: "", bestLap: "1:50.104", fastestLap: false }
                      ]
                    }
                  ]
                }
              ]
            },
            {
              stage: "Gr3",
              car: "650S GT3 '15",
              rooms: [
                {
                  room: "Sala 1",
                  streamUrl: "https://www.youtube.com/watch?v=VoV-ThUk2KQ&t=6070s",
                  sessions: [
                    {
                      type: "qualifying",
                      label: "Qualificação",
                      results: [
                        { pos: 1,  name: "D.Senna",           driverRef: "D.Senna",           gap: "",        penalty: "", pole: true,  fastestLap: false, bestLap: "1:36.344" },
                        { pos: 2,  name: "Edgar",             driverRef: "Edgar",             gap: "+00.219", penalty: "", pole: false, fastestLap: false, bestLap: "1:36.563" },
                        { pos: 3,  name: "RTW_Vag,tdi.pt",     driverRef: "RTW_Vag,tdi.pt",     gap: "+00.773", penalty: "", pole: false, fastestLap: false, bestLap: "1:37.117" },
                        { pos: 4,  name: "2R4_X_Ghost_X",      driverRef: "2R4_X_Ghost_X",      gap: "+00.880", penalty: "", pole: false, fastestLap: false, bestLap: "1:37.224" },
                        { pos: 5,  name: "Pedro Oliveira",     driverRef: "Pedro Oliveira",     gap: "+01.074", penalty: "", pole: false, fastestLap: false, bestLap: "1:37.418" },
                        { pos: 6,  name: "2R4@.M.C",           driverRef: "2R4@.M.C",           gap: "+01.239", penalty: "", pole: false, fastestLap: false, bestLap: "1:37.583" },
                        { pos: 7,  name: "Rodrigo Marques",    driverRef: "Rodrigo Marques",    gap: "+01.257", penalty: "", pole: false, fastestLap: false, bestLap: "1:37.601", ourDriver: true },
                        { pos: 8,  name: "2R4_Capucho_44",     driverRef: "2R4_Capucho_44",     gap: "+01.385", penalty: "", pole: false, fastestLap: false, bestLap: "1:37.729" },
                        { pos: 9,  name: "Pedro Dias",         driverRef: "Pedro Dias",         gap: "+01.574", penalty: "", pole: false, fastestLap: false, bestLap: "1:37.918", ourDriver: true },
                        { pos: 10, name: "Nuno\"TheSnail\"PT", driverRef: "Nuno\"TheSnail\"PT", gap: "+01.668", penalty: "", pole: false, fastestLap: false, bestLap: "1:38.012" },
                        { pos: 11, name: "NexuS_BPF",          driverRef: "NexuS_BPF",          gap: "+01.743", penalty: "", pole: false, fastestLap: false, bestLap: "1:38.087" },
                        { pos: 12, name: "ricardinho_RS3",     driverRef: "ricardinho_RS3",     gap: "+02.925", penalty: "", pole: false, fastestLap: false, bestLap: "1:39.269" },
                        { pos: 13, name: "B.Moreira",          driverRef: "B.Moreira",          gap: "+04.459", penalty: "", pole: false, fastestLap: false, bestLap: "1:40.803" },
                        { pos: 14, name: "RTW_SaVaGeGT",       driverRef: "RTW_SaVaGeGT",       gap: "+05.437", penalty: "", pole: false, fastestLap: false, bestLap: "1:41.781" }
                      ]
                    },
                    {
                      type: "race",
                      label: "Corrida",
                      duration: "20 min",
                      fastestLapTime: "1:37.447",
                      results: [
                        { pos: 1,  name: "D.Senna",           driverRef: "D.Senna",           time: "21:20.679", gap: "",         penalty: "", bestLap: "1:37.475", fastestLap: false },
                        { pos: 2,  name: "2R4_X_Ghost_X",      driverRef: "2R4_X_Ghost_X",      time: "",           gap: "+07.673",   penalty: "", bestLap: "1:37.447", fastestLap: true  },
                        { pos: 3,  name: "2R4@.M.C",           driverRef: "2R4@.M.C",           time: "",           gap: "+20.494",   penalty: "", bestLap: "1:39.010", fastestLap: false },
                        { pos: 4,  name: "Rodrigo Marques",    driverRef: "Rodrigo Marques",    time: "",           gap: "1 Volta",   penalty: "", bestLap: "1:38.045", fastestLap: false, ourDriver: true },
                        { pos: 5,  name: "Pedro Dias",         driverRef: "Pedro Dias",         time: "",           gap: "1 Volta",   penalty: "", bestLap: "1:39.130", fastestLap: false, ourDriver: true },
                        { pos: 6,  name: "RTW_Vag,tdi.pt",     driverRef: "RTW_Vag,tdi.pt",     time: "",           gap: "1 Volta",   penalty: "", bestLap: "1:38.091", fastestLap: false },
                        { pos: 7,  name: "Pedro Oliveira",     driverRef: "Pedro Oliveira",     time: "",           gap: "1 Volta",   penalty: "", bestLap: "1:37.665", fastestLap: false },
                        { pos: 8,  name: "NexuS_BPF",          driverRef: "NexuS_BPF",          time: "",           gap: "1 Volta",   penalty: "", bestLap: "1:38.677", fastestLap: false },
                        { pos: 9,  name: "Nuno\"TheSnail\"PT", driverRef: "Nuno\"TheSnail\"PT", time: "",           gap: "1 Volta",   penalty: "", bestLap: "1:39.386", fastestLap: false },
                        { pos: 10, name: "B.Moreira",          driverRef: "B.Moreira",          time: "",           gap: "1 Volta",   penalty: "", bestLap: "1:39.994", fastestLap: false },
                        { pos: 11, name: "2R4_Capucho_44",     driverRef: "2R4_Capucho_44",     time: "",           gap: "1 Volta",   penalty: "", bestLap: "1:39.520", fastestLap: false },
                        { pos: 12, name: "RTW_SaVaGeGT",       driverRef: "RTW_SaVaGeGT",       time: "",           gap: "1 Volta",   penalty: "", bestLap: "1:38.909", fastestLap: false },
                        { pos: 13, name: "ricardinho_RS3",     driverRef: "ricardinho_RS3",     time: "",           gap: "NC",        penalty: "", bestLap: "1:40.455", fastestLap: false },
                        { pos: 14, name: "Edgar",             driverRef: "Edgar",             time: "",           gap: "NC",        penalty: "", bestLap: "",          fastestLap: false }
                      ]
                    }
                  ]
                },
                {
                  room: "Sala 2",
                  streamUrl: "https://www.youtube.com/watch?v=d5bKFUltFjo",
                  sessions: [
                    {
                      type: "qualifying",
                      label: "Qualificação",
                      results: [
                        { pos: 1,  name: "Ratax5",             driverRef: "Ratax5",             gap: "",        penalty: "", pole: true,  fastestLap: false, bestLap: "1:38.162" },
                        { pos: 2,  name: "Sarking8",           driverRef: "Sarking8",           gap: "+00.515", penalty: "", pole: false, fastestLap: false, bestLap: "1:38.677" },
                        { pos: 3,  name: "Raulpombal",         driverRef: "Raulpombal",         gap: "+00.530", penalty: "", pole: false, fastestLap: false, bestLap: "1:38.692" },
                        { pos: 4,  name: "Hugo Seixas",        driverRef: "Hugo Seixas",        gap: "+01.162", penalty: "", pole: false, fastestLap: false, bestLap: "1:39.324", ourDriver: true },
                        { pos: 5,  name: "JhonnyRenas",        driverRef: "JhonnyRenas",        gap: "+01.248", penalty: "", pole: false, fastestLap: false, bestLap: "1:39.410" },
                        { pos: 6,  name: "L.S.R._Sapo_666",    driverRef: "L.S.R._Sapo_666",    gap: "+01.299", penalty: "", pole: false, fastestLap: false, bestLap: "1:39.461" },
                        { pos: 7,  name: "Brissos69 Pitbox",   driverRef: "Brissos69 Pitbox",   gap: "+01.385", penalty: "", pole: false, fastestLap: false, bestLap: "1:39.547" },
                        { pos: 8,  name: "YT_RapidusJD",       driverRef: "YT_RapidusJD",       gap: "+01.482", penalty: "", pole: false, fastestLap: false, bestLap: "1:39.644" },
                        { pos: 9,  name: "Oliveira",           driverRef: "Oliveira",           gap: "+02.743", penalty: "", pole: false, fastestLap: false, bestLap: "1:40.905" },
                        { pos: 10, name: "Fortunato73",        driverRef: "Fortunato73",        gap: "+04.662", penalty: "", pole: false, fastestLap: false, bestLap: "1:42.824" },
                        { pos: 11, name: "Hugo Costa",         driverRef: "Hugo Costa",         gap: "+05.687", penalty: "", pole: false, fastestLap: false, bestLap: "1:43.849", ourDriver: true },
                        { pos: 12, name: "TheChem_24",         driverRef: "TheChem_24",         gap: "+06.263", penalty: "", pole: false, fastestLap: false, bestLap: "1:44.425" },
                        { pos: 13, name: "GodDeviL",           driverRef: "GodDeviL",           gap: "+08.204", penalty: "", pole: false, fastestLap: false, bestLap: "1:46.366" }
                      ]
                    },
                    {
                      type: "race",
                      label: "Corrida",
                      duration: "20 min",
                      fastestLapTime: "1:38.149",
                      results: [
                        { pos: 1,  name: "Ratax5",             driverRef: "Ratax5",             time: "20:01.781", gap: "",           penalty: "",          bestLap: "1:38.149", fastestLap: true  },
                        { pos: 2,  name: "Hugo Seixas",        driverRef: "Hugo Seixas",        time: "",           gap: "+06.198",     penalty: "",          bestLap: "1:39.457", fastestLap: false, ourDriver: true },
                        { pos: 3,  name: "JhonnyRenas",        driverRef: "JhonnyRenas",        time: "",           gap: "+10.261",     penalty: "",          bestLap: "1:39.154", fastestLap: false },
                        { pos: 4,  name: "Sarking8",           driverRef: "Sarking8",           time: "",           gap: "+12.276",     penalty: "",          bestLap: "1:39.522", fastestLap: false },
                        { pos: 5,  name: "GodDeviL",           driverRef: "GodDeviL",           time: "",           gap: "+12.696",     penalty: "",          bestLap: "1:39.298", fastestLap: false },
                        { pos: 6,  name: "Raulpombal",         driverRef: "Raulpombal",         time: "",           gap: "+22.522",     penalty: "",          bestLap: "1:40.653", fastestLap: false },
                        { pos: 7,  name: "Oliveira",           driverRef: "Oliveira",           time: "",           gap: "+23.037",     penalty: "",          bestLap: "1:40.110", fastestLap: false },
                        { pos: 8,  name: "Brissos69 Pitbox",   driverRef: "Brissos69 Pitbox",   time: "",           gap: "+29.462",     penalty: "",          bestLap: "1:40.681", fastestLap: false },
                        { pos: 9,  name: "TheChem_24",         driverRef: "TheChem_24",         time: "",           gap: "+33.628",     penalty: "",          bestLap: "1:41.065", fastestLap: false },
                        { pos: 10, name: "Hugo Costa",         driverRef: "Hugo Costa",         time: "",           gap: "+38.275",     penalty: "",          bestLap: "1:40.808", fastestLap: false, ourDriver: true },
                        { pos: 11, name: "L.S.R._Sapo_666",    driverRef: "L.S.R._Sapo_666",    time: "",           gap: "+43.465",     penalty: "",          bestLap: "1:40.674", fastestLap: false },
                        { pos: 12, name: "Fortunato73",        driverRef: "Fortunato73",        time: "",           gap: "+1:04.954",   penalty: "0:01.000",  bestLap: "1:42.731", fastestLap: false },
                        { pos: 13, name: "YT_RapidusJD",       driverRef: "YT_RapidusJD",       time: "",           gap: "+1:08.530",   penalty: "",          bestLap: "1:40.540", fastestLap: false }
                      ]
                    }
                  ]
                }
              ]
            }
          ]
        },
        {
          name: "WRT x Pitbox",
          date: "4 de Setembro de 2026",
          track: "Nürburgring 24h",
          car: "Gr.3",
          duration: "90 min",
          streamUrl: "https://www.youtube.com/live/5UcLEu15bRc",
          fastestLapTime: "8:19.388",
          drivers: [
            { name: "Pedro Oliveira",    driverRef: "Pedro Oliveira",    car: "RX-VISION GT3 CONCEPT",         time: "1:30:59.680", gap: "",           penalty: "", bestLap: "8:29.429",  fastestLap: false },
            { name: "Rodrigo Marques",   driverRef: "Rodrigo Marques",   car: "WRX Gr.3",                      time: "",             gap: "+03.938",     penalty: "", bestLap: "8:19.388",  fastestLap: true, ourDriver: true },
            { name: "Nuno\"TheSnail\"PT", driverRef: "Nuno\"TheSnail\"PT", car: "WRX Gr.3",                      time: "",             gap: "+16.149",     penalty: "", bestLap: "8:34.995",  fastestLap: false },
            { name: "Rsantos059",        driverRef: "Rsantos059",        car: "296 GT3 '23",                   time: "",             gap: "+23.195",     penalty: "", bestLap: "8:30.962",  fastestLap: false },
            { name: "Marco Silva",       driverRef: "Marco Silva",       car: "M6 GT3 Endurance Model '16",    time: "",             gap: "+1:11.536",   penalty: "", bestLap: "8:39.713",  fastestLap: false },
            { name: "Vini",              driverRef: "Vini",              car: "911 GT3 R (992) '22",           time: "",             gap: "+1:24.123",   penalty: "", bestLap: "8:33.873",  fastestLap: false },
            { name: "JhonnyRenas",       driverRef: "JhonnyRenas",       car: "Mercedes-AMG GT3 '20",          time: "",             gap: "+1:36.144",   penalty: "", bestLap: "8:45.324",  fastestLap: false },
            { name: "Oliveira",          driverRef: "Oliveira",          car: "296 GT3 '23",                   time: "",             gap: "+1:53.352",   penalty: "", bestLap: "8:36.119",  fastestLap: false },
            { name: "ricardinho_RS3",    driverRef: "ricardinho_RS3",    car: "911 GT3 R (992) '22",           time: "",             gap: "+2:15.482",   penalty: "", bestLap: "8:41.556",  fastestLap: false },
            { name: "Brissos69 Pitbox",  driverRef: "Brissos69 Pitbox",  car: "M6 GT3 Sprint Model '16",       time: "",             gap: "+2:48.917",   penalty: "", bestLap: "8:44.646",  fastestLap: false },
            { name: "#96 Gtc_P.Pires",   driverRef: "#96 Gtc_P.Pires",   car: "Mercedes-AMG GT3 '20",          time: "",             gap: "+3:32.664",   penalty: "", bestLap: "9:06.900",  fastestLap: false },
            { name: "Ratax5",            driverRef: "Ratax5",            car: "911 GT3 R (992) '22",           time: "",             gap: "1 Volta",     penalty: "", bestLap: "8:54.854",  fastestLap: false },
            { name: "WRT_Patrício",      driverRef: "WRT_Patrício",      car: "911 RSR (991) '17",             time: "",             gap: "NC",          penalty: "", bestLap: "10:05.973", fastestLap: false },
            { name: "Ana Pereira",       driverRef: "Ana Pereira",       car: "296 GT3 '23",                   time: "",             gap: "NC",          penalty: "", bestLap: "",           fastestLap: false }
          ]
        },
        {
          name: "Spa",
          date: "12 de Setembro de 2026",
          track: "Circuit de Spa-Francorchamps",
          stages: [
            {
              stage: "Fun Endurance",
              car: "Toyota 86 GRMN '16",
              rooms: [
                {
                  room: "Fun Endurance",
                  sessions: [
                    {
                      type: "qualifying",
                      label: "Qualificação",
                      results: [
                        { pos: 1,  name: "Mira",             driverRef: "Mira",             gap: "",        penalty: "", pole: true,  fastestLap: false, bestLap: "2:43.820" },
                        { pos: 2,  name: "Elias Torres",      driverRef: "Elias Torres",      gap: "+00.041", penalty: "", pole: false, fastestLap: false, bestLap: "2:43.861", ourDriver: true },
                        { pos: 3,  name: "Anonymous_Gt",      driverRef: "Anonymous_Gt",      gap: "+00.071", penalty: "", pole: false, fastestLap: false, bestLap: "2:43.891" },
                        { pos: 4,  name: "Wilson Barreto",    driverRef: "Wilson Barreto",    gap: "+00.481", penalty: "", pole: false, fastestLap: false, bestLap: "2:44.301", ourDriver: true },
                        { pos: 5,  name: "YT_RapidusJD",      driverRef: "YT_RapidusJD",      gap: "+00.743", penalty: "", pole: false, fastestLap: false, bestLap: "2:44.563" },
                        { pos: 6,  name: "Sérgio Marques",    driverRef: "Sérgio Marques",    gap: "+00.753", penalty: "", pole: false, fastestLap: false, bestLap: "2:44.573", ourDriver: true },
                        { pos: 7,  name: "RTW_SaVaGeGT",      driverRef: "RTW_SaVaGeGT",      gap: "+00.888", penalty: "", pole: false, fastestLap: false, bestLap: "2:44.708" },
                        { pos: 8,  name: "WRT_Patrício",      driverRef: "WRT_Patrício",      gap: "+01.248", penalty: "", pole: false, fastestLap: false, bestLap: "2:45.068" },
                        { pos: 9,  name: "Batigol_IMD",       driverRef: "Batigol_IMD",       gap: "+01.339", penalty: "", pole: false, fastestLap: false, bestLap: "2:45.159" },
                        { pos: 10, name: "GT_Ghost_5S",       driverRef: "GT_Ghost_5S",       gap: "+01.362", penalty: "", pole: false, fastestLap: false, bestLap: "2:45.182" },
                        { pos: 11, name: "2R4@.M.C",          driverRef: "2R4@.M.C",          gap: "+01.382", penalty: "", pole: false, fastestLap: false, bestLap: "2:45.202" },
                        { pos: 12, name: "Décio.H",           driverRef: "Décio.H",           gap: "+01.586", penalty: "", pole: false, fastestLap: false, bestLap: "2:45.406" },
                        { pos: 13, name: "2R4_Capucho_44",    driverRef: "2R4_Capucho_44",    gap: "+02.872", penalty: "", pole: false, fastestLap: false, bestLap: "2:46.692" },
                        { pos: 14, name: "Luis Gomes",        driverRef: "Luis Gomes",        gap: "+03.855", penalty: "", pole: false, fastestLap: false, bestLap: "2:47.675", ourDriver: true }
                      ]
                    },
                    {
                      type: "race",
                      label: "Corrida",
                      duration: "60 min",
                      fastestLapTime: "2:45.848",
                      results: [
                        { pos: 1,  name: "Elias Torres",      driverRef: "Elias Torres",      time: "1:00:20.881", gap: "",          penalty: "",         bestLap: "2:45.933", fastestLap: false, ourDriver: true },
                        { pos: 2,  name: "Wilson Barreto",    driverRef: "Wilson Barreto",    time: "",             gap: "+01.729",    penalty: "",         bestLap: "2:45.848", fastestLap: true,  ourDriver: true },
                        { pos: 3,  name: "Anonymous_Gt",      driverRef: "Anonymous_Gt",      time: "",             gap: "+11.658",    penalty: "",         bestLap: "2:46.613", fastestLap: false },
                        { pos: 4,  name: "Sérgio Marques",    driverRef: "Sérgio Marques",    time: "",             gap: "+12.368",    penalty: "0:01.000", bestLap: "2:46.599", fastestLap: false, ourDriver: true },
                        { pos: 5,  name: "Mira",             driverRef: "Mira",             time: "",             gap: "+14.327",    penalty: "",         bestLap: "2:46.634", fastestLap: false },
                        { pos: 6,  name: "GT_Ghost_5S",       driverRef: "GT_Ghost_5S",       time: "",             gap: "+25.251",    penalty: "",         bestLap: "2:47.138", fastestLap: false },
                        { pos: 7,  name: "2R4@.M.C",          driverRef: "2R4@.M.C",          time: "",             gap: "+27.025",    penalty: "",         bestLap: "2:46.961", fastestLap: false },
                        { pos: 8,  name: "WRT_Patrício",      driverRef: "WRT_Patrício",      time: "",             gap: "+29.542",    penalty: "",         bestLap: "2:47.024", fastestLap: false },
                        { pos: 9,  name: "YT_RapidusJD",      driverRef: "YT_RapidusJD",      time: "",             gap: "+1:00.543",  penalty: "",         bestLap: "2:47.646", fastestLap: false },
                        { pos: 10, name: "Luis Gomes",        driverRef: "Luis Gomes",        time: "",             gap: "+1:10.026",  penalty: "",         bestLap: "2:48.833", fastestLap: false, ourDriver: true },
                        { pos: 11, name: "Décio.H",           driverRef: "Décio.H",           time: "",             gap: "+1:21.335",  penalty: "",         bestLap: "2:47.555", fastestLap: false },
                        { pos: 12, name: "2R4_Capucho_44",    driverRef: "2R4_Capucho_44",    time: "",             gap: "1 Volta",    penalty: "",         bestLap: "2:50.197", fastestLap: false },
                        { pos: 13, name: "RTW_SaVaGeGT",      driverRef: "RTW_SaVaGeGT",      time: "",             gap: "NC",         penalty: "",         bestLap: "2:47.791", fastestLap: false },
                        { pos: 14, name: "Batigol_IMD",       driverRef: "Batigol_IMD",       time: "",             gap: "NC",         penalty: "",         bestLap: "2:47.392", fastestLap: false }
                      ]
                    }
                  ]
                }
              ]
            }
          ]
        }
      ]
    }
  ]

};
