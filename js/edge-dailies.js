/* =====================================================================
   EDGE-DAILIES.JS — as 3 Daily Races (A/B/C) da semana atual do GT7 e o
   tempo de cada piloto RTP em cada uma (DG-Edge). Página do piloto.
   Atualizado de hora a hora (tarefa "rtp-edge-diario",
   coletor tools/edge-dailies.js).
   races: lead = tempo do líder mundial em ms · times: { PSN: { A|B|C: {...} } }
   (piloto sem tempo numa diária = não correu essa diária ainda)
   history: semanas anteriores { week, year, races, times }, mais recente primeiro
   ===================================================================== */
const EDGE_DAILIES = {
  updated: "2027-01-02",
  updatedAt: "2027-01-02T13:04:00+00:00",
  races: [
    {"type":"A","id":729,"week":53,"year":2026,"from":"2026-12-28 08:00:00","to":"2027-01-04 07:59:59","track":"Mount Panorama Circuit","car":"Gr.4","tyres":"RM","lead":133138,"leader":"おさかな","players":34127,"url":"https://www.dg-edge.com/events/dailies/week-53-2026-race-a-mount-panorama-circuit/729"},
    {"type":"B","id":730,"week":53,"year":2026,"from":"2026-12-28 08:00:00","to":"2027-01-04 07:59:59","track":"WeatherTech Raceway Laguna Seca","car":"Gr.3","tyres":"RM","lead":80278,"leader":"K.Ishino","players":49382,"url":"https://www.dg-edge.com/events/dailies/week-53-2026-race-b-weathertech-raceway-laguna-seca/730"},
    {"type":"C","id":731,"week":53,"year":2026,"from":"2026-12-28 08:00:00","to":"2027-01-04 07:59:59","track":"Dragon Trail — Seaside","car":"Gr.2","tyres":"RH, RM","lead":84820,"leader":"S.Spallanzani","players":40611,"url":"https://www.dg-edge.com/events/dailies/week-53-2026-race-c-dragon-trail-seaside/731"}
  ],
  times: {
    "pandafrass": {"B":{"ms":81232,"time":"01:21.232","pos":290,"posPT":3,"car":"BMW M6 GT3 Sprint Model '16"},"A":{"ms":133975,"time":"02:13.975","pos":28,"posPT":4,"car":"Mazda Atenza Gr.4"}},
    "Wilson_TheFirst": {"A":{"ms":135094,"time":"02:15.094","pos":439,"posPT":13,"car":"Mazda Atenza Gr.4"}},
    "SemDestino75": {"B":{"ms":83192,"time":"01:23.192","pos":7116,"posPT":110,"car":"HRC Prelude Gr.3"}},
    "RafaelAgostinh44": {"C":{"ms":85467,"time":"01:25.467","pos":277,"posPT":6,"car":"Honda NSX CONCEPT-GT '16"},"B":{"ms":81193,"time":"01:21.193","pos":282,"posPT":2,"car":"HRC Prelude Gr.3"}},
    "granadas10": {"C":{"ms":88020,"time":"01:28.020","pos":12280,"posPT":229,"car":"Honda NSX CONCEPT-GT '16"},"B":{"ms":83152,"time":"01:23.152","pos":6857,"posPT":104,"car":"Subaru BRZ GT300 '21"}},
    "KajuNN": {"C":{"ms":85631,"time":"01:25.631","pos":461,"posPT":12,"car":"Nissan GT-R NISMO GT500 '16"},"B":{"ms":81234,"time":"01:21.234","pos":315,"posPT":4,"car":"BMW M6 GT3 Sprint Model '16"}},
    "mattifroskes": {"C":{"ms":87650,"time":"01:27.650","pos":9577,"posPT":177,"car":"Honda NSX CONCEPT-GT '16"},"A":{"ms":137514,"time":"02:17.514","pos":4066,"posPT":85,"car":"Dodge Viper Gr.4"}}
  },
  history: [
    { week: 52, year: 2026,
      races: [
        {"type":"A","id":725,"week":52,"year":2026,"from":"2026-12-21 08:00:00","to":"2026-12-28 07:59:59","track":"SUGO International Racing Course","car":"Toyota Prius Z Plug-in Hybrid '23","tyres":"CS","lead":103987,"leader":"sirvia","players":14227,"url":"https://www.dg-edge.com/events/dailies/week-52-2026-race-a-sugo-international-racing-course/725"},
        {"type":"B","id":726,"week":52,"year":2026,"from":"2026-12-21 08:00:00","to":"2026-12-28 07:59:59","track":"Red Bull Ring","car":"Gr.4","tyres":"RM","lead":95852,"leader":"ORT_D.Marques","players":50502,"url":"https://www.dg-edge.com/events/dailies/week-52-2026-race-b-red-bull-ring/726"},
        {"type":"C","id":727,"week":52,"year":2026,"from":"2026-12-21 08:00:00","to":"2026-12-28 07:59:59","track":"Autumn Ring — West","car":"Gr.3","tyres":"RS","lead":140025,"leader":"J. Serrano","players":45743,"url":"https://www.dg-edge.com/events/dailies/week-52-2026-race-c-autumn-ring-west/727"}
      ],
      times: {
        "Wilson_TheFirst": {"C":{"ms":142095,"time":"02:22.095","pos":692,"posPT":13,"car":"HRC Prelude Gr.3"},"B":{"ms":96290,"time":"01:36.290","pos":32,"posPT":3,"car":"Mazda Atenza Gr.4"}},
        "KajuNN": {"C":{"ms":141867,"time":"02:21.867","pos":515,"posPT":9,"car":"HRC Prelude Gr.3"}},
        "SemDestino75": {"B":{"ms":98644,"time":"01:38.644","pos":6360,"posPT":126,"car":"Mazda Atenza Gr.4"}}
      } },
    { week: 51, year: 2026,
      races: [
        {"type":"A","id":719,"week":51,"year":2026,"from":"2026-12-14 08:00:00","to":"2026-12-21 07:59:59","track":"Autumn Ring","car":"BMW M5 '05","tyres":"SH","lead":83584,"leader":"AT__1826","players":23340,"url":"https://www.dg-edge.com/events/dailies/week-51-2026-race-a-autumn-ring/719"},
        {"type":"B","id":720,"week":51,"year":2026,"from":"2026-12-14 08:00:00","to":"2026-12-21 07:59:59","track":"Brands Hatch — Grand Prix Circuit","car":"Gr.3","tyres":"RH","lead":83908,"leader":"L. Burton","players":50236,"url":"https://www.dg-edge.com/events/dailies/week-51-2026-race-b-brands-hatch-grand-prix-circuit/720"},
        {"type":"C","id":721,"week":51,"year":2026,"from":"2026-12-14 08:00:00","to":"2026-12-21 07:59:59","track":"Circuit de Barcelona-Catalunya — Grand Prix Layout No Chicane","car":"Gr.4","tyres":"RM, RS","lead":105273,"leader":"G. Dal Pont","players":31160,"url":"https://www.dg-edge.com/events/dailies/week-51-2026-race-c-circuit-de-barcelona-catalunya-grand-prix-layout-no-chicane/721"}
      ],
      times: {
        "Caceteira_RTP": {"B":{"ms":86194,"time":"01:26.194","pos":2245,"posPT":22,"car":"HRC Prelude Gr.3"}},
        "KajuNN": {"C":{"ms":105946,"time":"01:45.946","pos":117,"posPT":2,"car":"Audi TT Cup '16"},"B":{"ms":85108,"time":"01:25.108","pos":269,"posPT":1,"car":"HRC Prelude Gr.3"}},
        "LeonnardoYR_": {"C":{"ms":109783,"time":"01:49.783","pos":10030,"posPT":149,"car":"Audi TT Cup '16"}},
        "laferia777": {"B":{"ms":87883,"time":"01:27.883","pos":15882,"posPT":219,"car":"HRC Prelude Gr.3"}}
      } },
    { week: 50, year: 2026,
      races: [
        {"type":"A","id":715,"week":50,"year":2026,"from":"2026-12-07 08:00:00","to":"2026-12-14 07:59:59","track":"Daytona International Speedway — Road Course","car":"Mazda SPIRIT RACING ROADSTER 12R '25","tyres":"SH","lead":131354,"leader":"どれみふぁそ","players":17003,"url":"https://www.dg-edge.com/events/dailies/week-50-2026-race-a-daytona-international-speedway-road-course/715"},
        {"type":"B","id":716,"week":50,"year":2026,"from":"2026-12-07 08:00:00","to":"2026-12-14 07:59:59","track":"Autodrome Lago Maggiore — Full Course Reverse","car":"Gr.4","tyres":"RM","lead":126129,"leader":"L. Pobric","players":33395,"url":"https://www.dg-edge.com/events/dailies/week-50-2026-race-b-autodrome-lago-maggiore-full-course-reverse/716"},
        {"type":"C","id":717,"week":50,"year":2026,"from":"2026-12-07 08:00:00","to":"2026-12-14 07:59:59","track":"Yas Marina Circuit","car":"Gr.3","tyres":"RM, RS","lead":110395,"leader":"G. Rosson","players":43529,"url":"https://www.dg-edge.com/events/dailies/week-50-2026-race-c-yas-marina-circuit/717"}
      ],
      times: {
        "KajuNN": {"B":{"ms":126923,"time":"02:06.923","pos":78,"posPT":3,"car":"Lamborghini Huracán Gr.4"}},
        "Wilson_TheFirst": {"C":{"ms":111712,"time":"01:51.712","pos":284,"posPT":3,"car":"HRC Prelude Gr.3"}},
        "CyberserGT": {"C":{"ms":112142,"time":"01:52.142","pos":529,"posPT":6,"car":"Jaguar F-type Gr.3"}}
      } },
    { week: 49, year: 2026,
      races: [
        {"type":"A","id":711,"week":49,"year":2026,"from":"2026-11-30 08:00:00","to":"2026-12-07 07:59:59","track":"Sardegna - Road Track","car":"Toyota 2000GT '67","tyres":"CM","lead":134445,"leader":"holl01","players":13044,"url":"https://www.dg-edge.com/events/dailies/week-49-2026-race-a-sardegna-road-track/711"},
        {"type":"B","id":712,"week":49,"year":2026,"from":"2026-11-30 08:00:00","to":"2026-12-07 07:59:59","track":"SUGO International Racing Course","car":"Gr.3","tyres":"RS","lead":76072,"leader":"ごとう@youtube","players":52245,"url":"https://www.dg-edge.com/events/dailies/week-49-2026-race-b-sugo-international-racing-course/712"},
        {"type":"C","id":713,"week":49,"year":2026,"from":"2026-11-30 08:00:00","to":"2026-12-07 07:59:59","track":"Autodrome Lago Maggiore — Full Course","car":"Gr.4","tyres":"RS","lead":123438,"leader":"G. Dal Pont","players":25196,"url":"https://www.dg-edge.com/events/dailies/week-49-2026-race-c-autodrome-lago-maggiore-full-course/713"}
      ],
      times: {
        "Wilson_TheFirst": {"B":{"ms":77108,"time":"01:17.108","pos":490,"posPT":7,"car":"Subaru BRZ GT300 '21"}},
        "pandafrass": {"B":{"ms":76951,"time":"01:16.951","pos":229,"posPT":2,"car":"Subaru BRZ GT300 '21"}},
        "FVenda117": {"C":{"ms":126551,"time":"02:06.551","pos":3435,"posPT":59,"car":"Audi TT Cup '16"}},
        "KajuNN": {"C":{"ms":124988,"time":"02:04.988","pos":649,"posPT":14,"car":"Audi TT Cup '16"},"B":{"ms":77918,"time":"01:17.918","pos":3438,"posPT":46,"car":"Subaru BRZ GT300 '21"}},
        "laferia777": {"B":{"ms":80420,"time":"01:20.420","pos":24735,"posPT":371,"car":"Subaru BRZ GT300 '21"}}
      } },
    { week: 48, year: 2026,
      races: [
        {"type":"A","id":702,"week":48,"year":2026,"from":"2026-11-23 08:00:00","to":"2026-11-30 07:59:59","track":"Kyoto Driving Park — Miyabi","car":"Gran Turismo Racing Kart 125 Shifter","tyres":"SS","lead":44041,"leader":"BW-_ららぴぴ","players":32250,"url":"https://www.dg-edge.com/events/dailies/week-48-2026-race-a-kyoto-driving-park-miyabi/702"},
        {"type":"B","id":703,"week":48,"year":2026,"from":"2026-11-23 08:00:00","to":"2026-11-30 07:59:59","track":"Kyoto Driving Park — Yamagiwa","car":"Gr.4","tyres":"RM","lead":101722,"leader":"RTR_Nyjah","players":45448,"url":"https://www.dg-edge.com/events/dailies/week-48-2026-race-b-kyoto-driving-park-yamagiwa/703"},
        {"type":"C","id":704,"week":48,"year":2026,"from":"2026-11-23 08:00:00","to":"2026-11-30 07:59:59","track":"24 Heures du Mans Racing Circuit","car":"Gr.1","tyres":"RM, IM, W","lead":207189,"leader":"K. Drumont","players":26766,"url":"https://www.dg-edge.com/events/dailies/week-48-2026-race-c-24-heures-du-mans-racing-circuit/704"}
      ],
      times: {
        "Wilson_TheFirst": {"B":{"ms":103760,"time":"01:43.760","pos":2173,"posPT":30,"car":"Lamborghini Huracán Gr.4"},"A":{"ms":44425,"time":"00:44.425","pos":398,"posPT":9,"car":"Gran Turismo Racing Kart 125 Shifter"}},
        "laferia777": {"B":{"ms":107117,"time":"01:47.117","pos":27721,"posPT":437,"car":"Lamborghini Huracán Gr.4"}},
        "KajuNN": {"B":{"ms":102786,"time":"01:42.786","pos":231,"posPT":2,"car":"Lamborghini Huracán Gr.4"}},
        "FVenda117": {"B":{"ms":104116,"time":"01:44.116","pos":3832,"posPT":59,"car":"Lamborghini Huracán Gr.4"},"A":{"ms":44440,"time":"00:44.440","pos":430,"posPT":10,"car":"Gran Turismo Racing Kart 125 Shifter"}}
      } },
    { week: 47, year: 2026,
      races: [
        {"type":"A","id":698,"week":47,"year":2026,"from":"2026-11-16 08:00:00","to":"2026-11-23 07:59:59","track":"Blue Moon Bay Speedway — Infield A","car":"Gr.4","tyres":"RM","lead":72136,"leader":"RTR_Nyjah","players":31863,"url":"https://www.dg-edge.com/events/dailies/week-47-2026-race-a-blue-moon-bay-speedway-infield-a/698"},
        {"type":"B","id":699,"week":47,"year":2026,"from":"2026-11-16 08:00:00","to":"2026-11-23 07:59:59","track":"Deep Forest Raceway","car":"Gr.3","tyres":"RH","lead":87063,"leader":"L. Burton","players":63210,"url":"https://www.dg-edge.com/events/dailies/week-47-2026-race-b-deep-forest-raceway/699"},
        {"type":"C","id":700,"week":47,"year":2026,"from":"2026-11-16 08:00:00","to":"2026-11-23 07:59:59","track":"Suzuka Circuit","car":"SF","tyres":"RS","lead":92698,"leader":"Antonio Santos","players":35357,"url":"https://www.dg-edge.com/events/dailies/week-47-2026-race-c-suzuka-circuit/700"}
      ],
      times: {
        "Caceteira_RTP": {"B":{"ms":87819,"time":"01:27.819","pos":353,"posPT":8,"car":"Dodge Viper SRT GT3-R '15"},"A":{"ms":72851,"time":"01:12.851","pos":105,"posPT":6,"car":"Nissan GT-R Gr.4"}},
        "pandafrass": {"B":{"ms":87972,"time":"01:27.972","pos":680,"posPT":16,"car":"Dodge Viper SRT GT3-R '15"},"A":{"ms":73007,"time":"01:13.007","pos":183,"posPT":7,"car":"Nissan GT-R Gr.4"}},
        "RafaelAgostinh44": {"C":{"ms":94832,"time":"01:34.832","pos":993,"posPT":17,"car":"Super Formula SF23 Super Formula / Toyota '23"},"B":{"ms":87910,"time":"01:27.910","pos":520,"posPT":13,"car":"Dodge Viper SRT GT3-R '15"}},
        "BrunoCm1997": {"A":{"ms":72682,"time":"01:12.682","pos":52,"posPT":2,"car":"Nissan GT-R Gr.4"}},
        "Travincas24": {"B":{"ms":87920,"time":"01:27.920","pos":546,"posPT":15,"car":"Dodge Viper SRT GT3-R '15"}},
        "shedowripper2896": {"B":{"ms":92530,"time":"01:32.530","pos":52119,"posPT":835,"car":"Toyota GR Supra Racing Concept '18"}},
        "laferia777": {"B":{"ms":89287,"time":"01:29.287","pos":11649,"posPT":231,"car":"Dodge Viper SRT GT3-R '15"}},
        "KajuNN": {"C":{"ms":94317,"time":"01:34.317","pos":450,"posPT":5,"car":"Super Formula SF23 Super Formula / Toyota '23"},"B":{"ms":88121,"time":"01:28.121","pos":1133,"posPT":23,"car":"Jaguar F-type Gr.3"}},
        "Wilson_TheFirst": {"B":{"ms":87893,"time":"01:27.893","pos":483,"posPT":11,"car":"Dodge Viper SRT GT3-R '15"},"A":{"ms":72742,"time":"01:12.742","pos":62,"posPT":4,"car":"Nissan GT-R Gr.4"}},
        "mattifroskes": {"B":{"ms":88386,"time":"01:28.386","pos":2242,"posPT":46,"car":"Dodge Viper SRT GT3-R '15"},"A":{"ms":76107,"time":"01:16.107","pos":13315,"posPT":252,"car":"Nissan GT-R Gr.4"}},
        "Be_Mad_PT": {"B":{"ms":88692,"time":"01:28.692","pos":4550,"posPT":103,"car":"Dodge Viper SRT GT3-R '15"}},
        "SemDestino75": {"B":{"ms":88978,"time":"01:28.978","pos":7626,"posPT":159,"car":"Dodge Viper SRT GT3-R '15"}},
        "FVenda117": {"A":{"ms":73872,"time":"01:13.872","pos":1680,"posPT":43,"car":"Nissan GT-R Gr.4"}},
        "LeonnardoYR_": {"B":{"ms":88302,"time":"01:28.302","pos":1850,"posPT":38,"car":"Jaguar F-type Gr.3"}}
      } },
    { week: 46, year: 2026,
      races: [
        {"type":"A","id":694,"week":46,"year":2026,"from":"2026-11-09 08:00:00","to":"2026-11-16 07:59:59","track":"Suzuka Circuit — East Course","car":"Honda Integra Type R (DC2) '95","tyres":"CS","lead":59939,"leader":"BW-_ららぴぴ","players":26294,"url":"https://www.dg-edge.com/events/dailies/week-46-2026-race-a-suzuka-circuit-east-course/694"},
        {"type":"B","id":695,"week":46,"year":2026,"from":"2026-11-09 08:00:00","to":"2026-11-16 07:59:59","track":"Trial Mountain Circuit","car":"Gr.4","tyres":"RM","lead":119045,"leader":"A. Haydar","players":48637,"url":"https://www.dg-edge.com/events/dailies/week-46-2026-race-b-trial-mountain-circuit/695"},
        {"type":"C","id":696,"week":46,"year":2026,"from":"2026-11-09 08:00:00","to":"2026-11-16 07:59:59","track":"Michelin Raceway Road Atlanta","car":"Gr.3","tyres":"RM, RS","lead":75876,"leader":"K. de Bruin","players":67099,"url":"https://www.dg-edge.com/events/dailies/week-46-2026-race-c-michelin-raceway-road-atlanta/696"}
      ],
      times: {
        "Wilson_TheFirst": {"C":{"ms":76841,"time":"01:16.841","pos":623,"posPT":15,"car":"Toyota GR Supra Racing Concept '18"}},
        "Caceteira_RTP": {"C":{"ms":76808,"time":"01:16.808","pos":560,"posPT":12,"car":"Toyota GR Supra Racing Concept '18"},"A":{"ms":60643,"time":"01:00.643","pos":165,"posPT":3,"car":"Honda Integra Type R (DC2) '95"}},
        "pandafrass": {"C":{"ms":76937,"time":"01:16.937","pos":891,"posPT":20,"car":"Toyota GR Supra Racing Concept '18"}},
        "RafaelAgostinh44": {"C":{"ms":76849,"time":"01:16.849","pos":642,"posPT":16,"car":"Toyota GR Supra Racing Concept '18"}},
        "mattifroskes": {"C":{"ms":77782,"time":"01:17.782","pos":5432,"posPT":112,"car":"Toyota GR Supra Racing Concept '18"},"B":{"ms":120846,"time":"02:00.846","pos":817,"posPT":18,"car":"Audi TT Cup '16"}},
        "SemDestino75": {"C":{"ms":78711,"time":"01:18.711","pos":18052,"posPT":345,"car":"Toyota GR Supra Racing Concept '18"}},
        "KajuNN": {"C":{"ms":76604,"time":"01:16.604","pos":309,"posPT":8,"car":"Toyota GR Supra Racing Concept '18"},"B":{"ms":120317,"time":"02:00.317","pos":207,"posPT":3,"car":"Audi TT Cup '16"}},
        "tiagofreitas_27": {"C":{"ms":78255,"time":"01:18.255","pos":11089,"posPT":225,"car":"Lexus RC F GT3 '17"}},
        "shedowripper2896": {"C":{"ms":81800,"time":"01:21.800","pos":50455,"posPT":854,"car":"Toyota GR Supra Racing Concept '18"}},
        "Travincas24": {"C":{"ms":77336,"time":"01:17.336","pos":2202,"posPT":50,"car":"BMW M6 GT3 Sprint Model '16"}},
        "LeonnardoYR_": {"C":{"ms":77450,"time":"01:17.450","pos":2799,"posPT":59,"car":"Toyota GR Supra Racing Concept '18"}},
        "laferia777": {"C":{"ms":78939,"time":"01:18.939","pos":21713,"posPT":404,"car":"Toyota GR Supra Racing Concept '18"}},
        "FVenda117": {"B":{"ms":121579,"time":"02:01.579","pos":2633,"posPT":52,"car":"Audi TT Cup '16"}},
        "Pinto_Moreira": {"B":{"ms":121236,"time":"02:01.236","pos":1630,"posPT":107,"car":"Audi TT Cup '16"}},
        "temp-0955713": {"B":{"ms":123118,"time":"02:03.118","pos":10314,"posPT":198,"car":"Audi TT Cup '16"}},
        "granadas10": {"C":{"ms":77979,"time":"01:17.979","pos":7594,"posPT":168,"car":"Subaru WRX Gr.3"}}
      } },
    { week: 45, year: 2026,
      races: [
        {"type":"A","id":689,"week":45,"year":2026,"from":"2026-11-02 08:00:00","to":"2026-11-09 07:59:59","track":"Dragon Trail — Gardens","car":"Chevrolet Corvette Convertible (C3) '69","tyres":"CS","lead":111739,"leader":"AT__1826","players":19658,"url":"https://www.dg-edge.com/events/dailies/week-45-2026-race-a-dragon-trail-gardens/689"},
        {"type":"B","id":690,"week":45,"year":2026,"from":"2026-11-02 08:00:00","to":"2026-11-09 07:59:59","track":"Grand Valley — Highway 1","car":"Gr.3","tyres":"RM","lead":106313,"leader":"NaiF","players":58562,"url":"https://www.dg-edge.com/events/dailies/week-45-2026-race-b-grand-valley-highway-1/690"},
        {"type":"C","id":691,"week":45,"year":2026,"from":"2026-11-02 08:00:00","to":"2026-11-09 07:59:59","track":"Watkins Glen International — Long Course","car":"Gr.4","tyres":"RH, RM","lead":113834,"leader":"RTR_Nyjah","players":45148,"url":"https://www.dg-edge.com/events/dailies/week-45-2026-race-c-watkins-glen-international-long-course/691"}
      ],
      times: {
        "Caceteira_RTP": {"C":{"ms":114724,"time":"01:54.724","pos":588,"posPT":20,"car":"Audi TT Cup '16"}},
        "mattifroskes": {"C":{"ms":114707,"time":"01:54.707","pos":553,"posPT":19,"car":"Audi TT Cup '16"}},
        "pandafrass": {"C":{"ms":114922,"time":"01:54.922","pos":1017,"posPT":32,"car":"Audi TT Cup '16"},"B":{"ms":108097,"time":"01:48.097","pos":1145,"posPT":16,"car":"Toyota GR Supra Racing Concept '18"}},
        "FVenda117": {"C":{"ms":116106,"time":"01:56.106","pos":6237,"posPT":134,"car":"Audi TT Cup '16"},"B":{"ms":109292,"time":"01:49.292","pos":6620,"posPT":108,"car":"Toyota GR Supra Racing Concept '18"}},
        "KajuNN": {"C":{"ms":114495,"time":"01:54.495","pos":268,"posPT":9,"car":"Audi TT Cup '16"},"B":{"ms":107874,"time":"01:47.874","pos":707,"posPT":10,"car":"Toyota GR Supra Racing Concept '18"}},
        "temp-0955713": {"C":{"ms":117391,"time":"01:57.391","pos":14455,"posPT":270,"car":"Audi TT Cup '16"},"B":{"ms":112141,"time":"01:52.141","pos":31323,"posPT":478,"car":"Toyota GR Supra Racing Concept '18"}},
        "granadas10": {"C":{"ms":115391,"time":"01:55.391","pos":2534,"posPT":68,"car":"Audi TT Cup '16"}},
        "laferia777": {"B":{"ms":109735,"time":"01:49.735","pos":9739,"posPT":151,"car":"Toyota GR Supra Racing Concept '18"}},
        "LeonnardoYR_": {"C":{"ms":114564,"time":"01:54.564","pos":357,"posPT":14,"car":"Audi TT Cup '16"}},
        "SemDestino75": {"C":{"ms":116957,"time":"01:56.957","pos":11556,"posPT":215,"car":"Hyundai ELANTRA N TC '24"},"B":{"ms":109645,"time":"01:49.645","pos":8991,"posPT":138,"car":"Toyota GR Supra Racing Concept '18"}},
        "LuisHGarcia": {"B":{"ms":110327,"time":"01:50.327","pos":14982,"posPT":233,"car":"BMW M6 GT3 Sprint Model '16"}},
        "Wilson_TheFirst": {"B":{"ms":107738,"time":"01:47.738","pos":505,"posPT":8,"car":"Toyota GR Supra Racing Concept '18"}},
        "tiagofreitas_27": {"B":{"ms":109356,"time":"01:49.356","pos":7064,"posPT":119,"car":"Toyota GR Supra Racing Concept '18"}},
        "Pinto_Moreira": {"C":{"ms":114743,"time":"01:54.743","pos":618,"posPT":40,"car":"Audi TT Cup '16"}}
      } },
    { week: 44, year: 2026,
      races: [
        {"type":"A","id":681,"week":44,"year":2026,"from":"2026-10-26 08:00:00","to":"2026-11-02 07:59:59","track":"SUGO International Racing Course","car":"Nissan Fairlady Z (Z34) '08","tyres":"SH","lead":94466,"leader":"AT__1826","players":26217,"url":"https://www.dg-edge.com/events/dailies/week-44-2026-race-a-sugo-international-racing-course/681"},
        {"type":"B","id":682,"week":44,"year":2026,"from":"2026-10-26 08:00:00","to":"2026-11-02 07:59:59","track":"Willow Springs International Raceway — Big Willow","car":"Gr.4","tyres":"RH","lead":78798,"leader":"RTR_Nyjah","players":41092,"url":"https://www.dg-edge.com/events/dailies/week-44-2026-race-b-willow-springs-international-raceway-big-willow/682"},
        {"type":"C","id":683,"week":44,"year":2026,"from":"2026-10-26 08:00:00","to":"2026-11-02 07:59:59","track":"SUGO International Racing Course","car":"Gr.3","tyres":"RM, RS","lead":75972,"leader":"K. Drumont","players":67097,"url":"https://www.dg-edge.com/events/dailies/week-44-2026-race-c-sugo-international-racing-course/683"}
      ],
      times: {
        "FVenda117": {"C":{"ms":77885,"time":"01:17.885","pos":5095,"posPT":81,"car":"Subaru BRZ GT300 '21"},"B":{"ms":80116,"time":"01:20.116","pos":1699,"posPT":29,"car":"Audi TT Cup '16"}},
        "Caceteira_RTP": {"B":{"ms":79442,"time":"01:19.442","pos":193,"posPT":5,"car":"Audi TT Cup '16"}},
        "BrunoCm1997": {"B":{"ms":79341,"time":"01:19.341","pos":119,"posPT":3,"car":"Audi TT Cup '16"}},
        "LuisHGarcia": {"B":{"ms":80602,"time":"01:20.602","pos":4036,"posPT":78,"car":"Audi TT Cup '16"}},
        "mattifroskes": {"B":{"ms":79596,"time":"01:19.596","pos":365,"posPT":13,"car":"Audi TT Cup '16"}},
        "granadas10": {"C":{"ms":78039,"time":"01:18.039","pos":6365,"posPT":104,"car":"Subaru BRZ GT300 '21"}},
        "SemDestino75": {"C":{"ms":78880,"time":"01:18.880","pos":17121,"posPT":262,"car":"BMW M6 GT3 Sprint Model '16"},"B":{"ms":80706,"time":"01:20.706","pos":4941,"posPT":94,"car":"Audi TT Cup '16"}},
        "LeonnardoYR_": {"C":{"ms":77934,"time":"01:17.934","pos":5394,"posPT":82,"car":"Subaru BRZ GT300 '21"},"B":{"ms":79570,"time":"01:19.570","pos":330,"posPT":10,"car":"Audi TT Cup '16"}},
        "Wilson_TheFirst": {"C":{"ms":77124,"time":"01:17.124","pos":791,"posPT":12,"car":"Subaru BRZ GT300 '21"},"B":{"ms":79494,"time":"01:19.494","pos":241,"posPT":7,"car":"Audi TT Cup '16"}},
        "laferia777": {"C":{"ms":78908,"time":"01:18.908","pos":17468,"posPT":266,"car":"Subaru BRZ GT300 '21"},"B":{"ms":81584,"time":"01:21.584","pos":11723,"posPT":204,"car":"Audi TT Cup '16"}},
        "pandafrass": {"C":{"ms":77413,"time":"01:17.413","pos":1803,"posPT":28,"car":"Subaru BRZ GT300 '21"},"B":{"ms":79696,"time":"01:19.696","pos":546,"posPT":16,"car":"Lamborghini Huracán Gr.4"}},
        "Pinto_Moreira": {"B":{"ms":79704,"time":"01:19.704","pos":548,"posPT":25,"car":"Audi TT Cup '16"}}
      } },
    { week: 43, year: 2026,
      races: [
        {"type":"A","id":677,"week":43,"year":2026,"from":"2026-10-19 09:00:00","to":"2026-10-26 07:59:59","track":"Circuit Gilles-Villeneuve","car":"Ferrari Enzo Ferrari '02","tyres":"SS","lead":93820,"leader":"Á. Tápai","players":28378,"url":"https://www.dg-edge.com/events/dailies/week-43-2026-race-a-circuit-gilles-villeneuve/677"},
        {"type":"B","id":678,"week":43,"year":2026,"from":"2026-10-19 09:00:00","to":"2026-10-26 07:59:59","track":"Autódromo de Interlagos","car":"Gr.3","tyres":"RH","lead":92330,"leader":"S.Spallanzani","players":78889,"url":"https://www.dg-edge.com/events/dailies/week-43-2026-race-b-autodromo-de-interlagos/678"},
        {"type":"C","id":679,"week":43,"year":2026,"from":"2026-10-19 09:00:00","to":"2026-10-26 07:59:59","track":"Suzuka Circuit","car":"Gr.2","tyres":"RM","lead":104296,"leader":"D. Chafe","players":45914,"url":"https://www.dg-edge.com/events/dailies/week-43-2026-race-c-suzuka-circuit/679"}
      ],
      times: {
        "Caceteira_RTP": {"B":{"ms":93246,"time":"01:33.246","pos":361,"posPT":9,"car":"Toyota GR Supra Racing Concept '18"}},
        "FVenda117": {"C":{"ms":107448,"time":"01:47.448","pos":5315,"posPT":113,"car":"Honda NSX CONCEPT-GT '16"},"B":{"ms":94665,"time":"01:34.665","pos":6900,"posPT":129,"car":"Nissan GT-R NISMO GT3 '18"}},
        "LeonnardoYR_": {"B":{"ms":93282,"time":"01:33.282","pos":394,"posPT":11,"car":"Toyota GR Supra Racing Concept '18"}},
        "granadas10": {"B":{"ms":94271,"time":"01:34.271","pos":3631,"posPT":69,"car":"Mitsubishi Lancer Evolution Final Gr.3"}},
        "CyberserGT": {"B":{"ms":93733,"time":"01:33.733","pos":1213,"posPT":28,"car":"Jaguar F-type Gr.3"}},
        "Luisikon_TCHT": {"B":{"ms":95005,"time":"01:35.005","pos":11276,"posPT":215,"car":"Toyota GR Supra Racing Concept '18"}},
        "SemDestino75": {"B":{"ms":94804,"time":"01:34.804","pos":8557,"posPT":163,"car":"Toyota GR Supra Racing Concept '18"}},
        "Pinto_Moreira": {"B":{"ms":94717,"time":"01:34.717","pos":7481,"posPT":575,"car":"Alfa Romeo 4C Gr.3"}},
        "laferia777": {"B":{"ms":94764,"time":"01:34.764","pos":8041,"posPT":150,"car":"Toyota GR Supra Racing Concept '18"}},
        "mattifroskes": {"B":{"ms":93899,"time":"01:33.899","pos":1766,"posPT":40,"car":"Toyota GR Supra Racing Concept '18"}},
        "RafaelAgostinh44": {"B":{"ms":93436,"time":"01:33.436","pos":587,"posPT":16,"car":"Toyota GR Supra Racing Concept '18"}},
        "Travincas24": {"B":{"ms":93669,"time":"01:33.669","pos":1064,"posPT":25,"car":"Jaguar F-type Gr.3"}},
        "Wilson_TheFirst": {"B":{"ms":93310,"time":"01:33.310","pos":430,"posPT":12,"car":"Nissan GT-R NISMO GT3 '18"}},
        "pandafrass": {"B":{"ms":93590,"time":"01:33.590","pos":888,"posPT":22,"car":"Toyota GR Supra Racing Concept '18"}},
        "LuisHGarcia": {"B":{"ms":95829,"time":"01:35.829","pos":25119,"posPT":462,"car":"BMW M6 GT3 Sprint Model '16"}},
        "temp-0955713": {"B":{"ms":94681,"time":"01:34.681","pos":7066,"posPT":136,"car":"Volkswagen Beetle Gr.3"}}
      } },
    { week: 42, year: 2026,
      races: [
        {"type":"A","id":673,"week":42,"year":2026,"from":"2026-10-12 09:00:00","to":"2026-10-19 08:59:59","track":"Red Bull Ring","car":"Gran Turismo Red Bull X2014 Junior","tyres":"RH","lead":88236,"leader":"Zé Zé","players":40314,"url":"https://www.dg-edge.com/events/dailies/week-42-2026-race-a-red-bull-ring/673"},
        {"type":"B","id":674,"week":42,"year":2026,"from":"2026-10-12 09:00:00","to":"2026-10-19 08:59:59","track":"Circuit de Spa-Francorchamps","car":"Gr.3","tyres":"RM","lead":136510,"leader":"K. de Bruin","players":85304,"url":"https://www.dg-edge.com/events/dailies/week-42-2026-race-b-circuit-de-spa-francorchamps/674"},
        {"type":"C","id":675,"week":42,"year":2026,"from":"2026-10-12 09:00:00","to":"2026-10-19 08:59:59","track":"Sardegna - Road Track — Layout B","car":"Gr.4","tyres":"RM, RS","lead":82955,"leader":"RTR_Nyjah","players":32111,"url":"https://www.dg-edge.com/events/dailies/week-42-2026-race-c-sardegna-road-track-layout-b/675"}
      ],
      times: {
        "Caceteira_RTP": {"B":{"ms":139556,"time":"02:19.556","pos":8363,"posPT":158,"car":"Hyundai Genesis Gr.3"},"A":{"ms":89330,"time":"01:29.330","pos":224,"posPT":9,"car":"Gran Turismo Red Bull X2014 Junior"}},
        "Be_Mad_PT": {"A":{"ms":91160,"time":"01:31.160","pos":6235,"posPT":94,"car":"Gran Turismo Red Bull X2014 Junior"}},
        "FVenda117": {"B":{"ms":139914,"time":"02:19.914","pos":12118,"posPT":219,"car":"Hyundai Genesis Gr.3"}},
        "LeonnardoYR_": {"C":{"ms":84632,"time":"01:24.632","pos":2929,"posPT":59,"car":"Hyundai ELANTRA N TC '24"},"B":{"ms":138015,"time":"02:18.015","pos":809,"posPT":13,"car":"Toyota GR Supra Racing Concept '18"}},
        "granadas10": {"B":{"ms":138560,"time":"02:18.560","pos":2191,"posPT":41,"car":"Jaguar F-type Gr.3"}},
        "SemDestino75": {"C":{"ms":87670,"time":"01:27.670","pos":16863,"posPT":285,"car":"Hyundai ELANTRA N TC '24"},"B":{"ms":150130,"time":"02:30.130","pos":79949,"posPT":1212,"car":"Toyota FT-1 VGT (Gr.3)"},"A":{"ms":90469,"time":"01:30.469","pos":2455,"posPT":46,"car":"Gran Turismo Red Bull X2014 Junior"}},
        "Pinto_Moreira": {"C":{"ms":84734,"time":"01:24.734","pos":3297,"posPT":248,"car":"Hyundai ELANTRA N TC '24"},"B":{"ms":139409,"time":"02:19.409","pos":7132,"posPT":585,"car":"Hyundai Genesis Gr.3"},"A":{"ms":89729,"time":"01:29.729","pos":633,"posPT":46,"car":"Gran Turismo Red Bull X2014 Junior"}},
        "laferia777": {"C":{"ms":88233,"time":"01:28.233","pos":19084,"posPT":318,"car":"Hyundai ELANTRA N TC '24"},"B":{"ms":142695,"time":"02:22.695","pos":46273,"posPT":740,"car":"Hyundai Genesis Gr.3"},"A":{"ms":91779,"time":"01:31.779","pos":11175,"posPT":184,"car":"Gran Turismo Red Bull X2014 Junior"}},
        "mattifroskes": {"B":{"ms":139037,"time":"02:19.037","pos":4573,"posPT":95,"car":"BMW M6 GT3 Sprint Model '16"},"A":{"ms":89790,"time":"01:29.790","pos":731,"posPT":24,"car":"Gran Turismo Red Bull X2014 Junior"}},
        "RafaelAgostinh44": {"B":{"ms":138725,"time":"02:18.725","pos":2906,"posPT":62,"car":"Jaguar F-type Gr.3"},"A":{"ms":88958,"time":"01:28.958","pos":61,"posPT":3,"car":"Gran Turismo Red Bull X2014 Junior"}},
        "Travincas24": {"B":{"ms":138876,"time":"02:18.876","pos":3634,"posPT":81,"car":"Hyundai Genesis Gr.3"}},
        "N17_nuno": {"B":{"ms":139717,"time":"02:19.717","pos":9935,"posPT":189,"car":"Hyundai Genesis Gr.3"}},
        "Wilson_TheFirst": {"B":{"ms":138235,"time":"02:18.235","pos":1230,"posPT":20,"car":"BMW M6 GT3 Sprint Model '16"},"A":{"ms":89034,"time":"01:29.034","pos":93,"posPT":5,"car":"Gran Turismo Red Bull X2014 Junior"}},
        "pandafrass": {"C":{"ms":84393,"time":"01:24.393","pos":2113,"posPT":38,"car":"Hyundai ELANTRA N TC '24"},"B":{"ms":138597,"time":"02:18.597","pos":2337,"posPT":47,"car":"Jaguar F-type Gr.3"},"A":{"ms":89316,"time":"01:29.316","pos":215,"posPT":8,"car":"Gran Turismo Red Bull X2014 Junior"}},
        "LuisHGarcia": {"B":{"ms":140350,"time":"02:20.350","pos":16866,"posPT":298,"car":"Hyundai Genesis Gr.3"}},
        "temp-0955713": {"B":{"ms":140341,"time":"02:20.341","pos":16780,"posPT":294,"car":"Jaguar F-type Gr.3"},"A":{"ms":89985,"time":"01:29.985","pos":1092,"posPT":32,"car":"Gran Turismo Red Bull X2014 Junior"}}
      } },
    { week: 41, year: 2026,
      races: [
        {"type":"A","id":668,"week":41,"year":2026,"from":"2026-10-05 09:00:00","to":"2026-10-12 08:59:59","track":"Nürburgring — Grand Prix","car":"Nissan R34 GT-R V･spec II Nür '02","tyres":"SH","lead":135250,"leader":"Á. Tápai","players":26576,"url":"https://www.dg-edge.com/events/dailies/week-41-2026-race-a-nurburgring-grand-prix/668"},
        {"type":"B","id":669,"week":41,"year":2026,"from":"2026-10-05 09:00:00","to":"2026-10-12 08:59:59","track":"Kyoto Driving Park — Yamagiwa","car":"Gr.4","tyres":"RH","lead":101896,"leader":"拙者RBで候","players":55827,"url":"https://www.dg-edge.com/events/dailies/week-41-2026-race-b-kyoto-driving-park-yamagiwa/669"},
        {"type":"C","id":670,"week":41,"year":2026,"from":"2026-10-05 09:00:00","to":"2026-10-12 08:59:59","track":"Daytona International Speedway — Road Course","car":"Gr.3","tyres":"RH, RS","lead":104068,"leader":"M. Busnelli","players":65197,"url":"https://www.dg-edge.com/events/dailies/week-41-2026-race-c-daytona-international-speedway-road-course/670"}
      ],
      times: {
        "Caceteira_RTP": {"B":{"ms":103008,"time":"01:43.008","pos":353,"posPT":7,"car":"Hyundai ELANTRA N TC '24"}},
        "Pinto_Moreira": {"B":{"ms":103115,"time":"01:43.115","pos":500,"posPT":19,"car":"Hyundai ELANTRA N TC '24"}},
        "mattifroskes": {"C":{"ms":105950,"time":"01:45.950","pos":6849,"posPT":146,"car":"Jaguar F-type Gr.3"},"B":{"ms":103527,"time":"01:43.527","pos":1395,"posPT":32,"car":"Hyundai ELANTRA N TC '24"}},
        "RafaelAgostinh44": {"B":{"ms":103314,"time":"01:43.314","pos":860,"posPT":20,"car":"Hyundai ELANTRA N TC '24"}},
        "Travincas24": {"C":{"ms":105757,"time":"01:45.757","pos":5061,"posPT":109,"car":"Jaguar F-type Gr.3"}},
        "Wilson_TheFirst": {"C":{"ms":105028,"time":"01:45.028","pos":1028,"posPT":31,"car":"Jaguar F-type Gr.3"},"B":{"ms":103420,"time":"01:43.420","pos":1106,"posPT":24,"car":"Hyundai ELANTRA N TC '24"}},
        "temp-0955713": {"B":{"ms":103501,"time":"01:43.501","pos":1333,"posPT":27,"car":"Hyundai ELANTRA N TC '24"}},
        "SemDestino75": {"C":{"ms":106526,"time":"01:46.526","pos":13427,"posPT":265,"car":"Jaguar F-type Gr.3"},"B":{"ms":105417,"time":"01:45.417","pos":15598,"posPT":325,"car":"Hyundai ELANTRA N TC '24"}},
        "laferia777": {"C":{"ms":106972,"time":"01:46.972","pos":19382,"posPT":346,"car":"Jaguar F-type Gr.3"},"B":{"ms":106434,"time":"01:46.434","pos":25728,"posPT":509,"car":"Hyundai ELANTRA N TC '24"}},
        "pandafrass": {"C":{"ms":105410,"time":"01:45.410","pos":2574,"posPT":62,"car":"Jaguar F-type Gr.3"},"B":{"ms":103374,"time":"01:43.374","pos":993,"posPT":23,"car":"Hyundai ELANTRA N TC '24"}}
      } }
  ]
};
