/* CONFERÊNCIA DA HISTÓRIA NUMA SEGUNDA FONTE (página de cada país, build-paises.js).
   A história das seleções (selecoes-historia.js) vem das tabelas da Wikipédia em inglês. Aqui fica, por país e
   competição, o que foi conferido numa segunda fonte independente, consultada em 31/12/2026 e 01/01/2027:
     ok     itens que batem nas duas fontes: particip (participações e anos), titulos, melhor (melhor campanha),
            fases (a fase alcançada em cada edição), elim (eliminatórias, desistências e edições não disputadas)
     falta  itens que só a Wikipédia traz: aparecem na página marcados como "uma fonte"
     nq     anos em que a seleção disputou as eliminatórias sem se classificar e que só a segunda fonte registra
     fontes [rótulo, endereço] da segunda fonte
   destaques: a mesma conferência para o artilheiro (gols; jogos e período) e os prêmios. premios: true quando todos
   batem; ou a lista do que bate, por tipo ("art") ou por [ano, tipo]; o que não está na lista leva "uma fonte".
   Divergências encontradas: Guiné Equatorial na CAN (melhor campanha e fases) e Moçambique na CAN feminina
   (o RSSSF registra uma participação entre 1998 e 2014 que a Wikipédia não traz). Gerado em 01/01/2027. */
"use strict";

module.exports = {
 "consultado": "2027-01-01",
 "paises": {
  "ALG": {
   "can": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: African Nations Cup All-Time Tables",
      "https://rsssf.org/tables/5700a.html"
     ],
     [
      "RSSSF: African Nations Cup",
      "https://rsssf.org/tablesa/afrchamp.html"
     ],
     [
      "RSSSF: African Nations Cup 2017",
      "https://rsssf.org/tables/2017a.html"
     ],
     [
      "RSSSF: African Nations Cup 2019",
      "https://rsssf.org/tables/2019a.html"
     ],
     [
      "RSSSF: African Nations Cup 2021/22",
      "https://rsssf.org/tables/2021a.html"
     ],
     [
      "RSSSF: African Nations Cup 2023",
      "https://rsssf.org/tables/2023a.html"
     ],
     [
      "RSSSF: African Nations Cup 2025",
      "https://rsssf.org/tables/2025a-det.html"
     ]
    ]
   },
   "copa": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: The World Cup Archive - Total Tables",
      "https://rsssf.org/tables/3002f.html"
     ],
     [
      "RSSSF: World Cup 1982",
      "https://rsssf.org/tables/82f.html"
     ],
     [
      "RSSSF: World Cup 1986",
      "https://rsssf.org/tables/86f.html"
     ],
     [
      "RSSSF: World Cup 2010",
      "https://rsssf.org/tables/2010f.html"
     ],
     [
      "RSSSF: World Cup 2014",
      "https://rsssf.org/tables/2014f.html"
     ],
     [
      "Sofascore: FIFA World Cup 2026",
      "https://www.sofascore.com/football/tournament/world/world-championship/16"
     ]
    ]
   },
   "chan": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: African Nations Championship",
      "https://rsssf.org/tables/00allanch.html"
     ],
     [
      "RSSSF: African Nations Championship 2011",
      "https://rsssf.org/tables/2011anch.html"
     ],
     [
      "RSSSF: African Nations Championship 2022",
      "https://rsssf.org/tables/2022anch.html"
     ],
     [
      "RSSSF: African Nations Championship 2024",
      "https://rsssf.org/tables/2024anch.html"
     ]
    ]
   },
   "canf": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: Africa - Women's Championship (all-time tables)",
      "https://rsssf.org/tablesa/afr-women-allt.html"
     ],
     [
      "RSSSF: Africa - Women's Championship 2018",
      "https://rsssf.org/tablesa/afr-women2018.html"
     ],
     [
      "RSSSF: Africa - Women's Championship 2024 (2025)",
      "https://rsssf.org/tablesa/afr-women2025.html"
     ],
     [
      "RSSSF: Africa - Women's Championship 2026",
      "https://rsssf.org/tablesa/afr-women2026.html"
     ]
    ]
   },
   "copaf": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: Women's World Cup",
      "https://rsssf.org/tablesw/women-worldcup.html"
     ]
    ]
   }
  },
  "EGY": {
   "can": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: African Nations Cup All-Time Tables",
      "https://rsssf.org/tables/5700a.html"
     ],
     [
      "RSSSF: African Nations Cup",
      "https://rsssf.org/tablesa/afrchamp.html"
     ],
     [
      "RSSSF: African Nations Cup 2017",
      "https://rsssf.org/tables/2017a.html"
     ],
     [
      "RSSSF: African Nations Cup 2019",
      "https://rsssf.org/tables/2019a.html"
     ],
     [
      "RSSSF: African Nations Cup 2021/22",
      "https://rsssf.org/tables/2021a.html"
     ],
     [
      "RSSSF: African Nations Cup 2023",
      "https://rsssf.org/tables/2023a.html"
     ],
     [
      "RSSSF: African Nations Cup 2025",
      "https://rsssf.org/tables/2025a-det.html"
     ]
    ]
   },
   "copa": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: The World Cup Archive - Total Tables",
      "https://rsssf.org/tables/3002f.html"
     ],
     [
      "RSSSF: World Cup 1934",
      "https://rsssf.org/tables/34f.html"
     ],
     [
      "RSSSF: World Cup 1990",
      "https://rsssf.org/tables/90f.html"
     ],
     [
      "RSSSF: World Cup 2018",
      "https://rsssf.org/tables/2018f.html"
     ],
     [
      "Sofascore: FIFA World Cup 2026",
      "https://www.sofascore.com/football/tournament/world/world-championship/16"
     ]
    ]
   },
   "canf": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: Africa - Women's Championship (all-time tables)",
      "https://rsssf.org/tablesa/afr-women-allt.html"
     ],
     [
      "RSSSF: Africa - Women's Championship 2016",
      "https://rsssf.org/tablesa/afr-women2016.html"
     ],
     [
      "RSSSF: Africa - Women's Championship 2026",
      "https://rsssf.org/tablesa/afr-women2026.html"
     ]
    ]
   }
  },
  "LBA": {
   "can": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: African Nations Cup All-Time Tables",
      "https://rsssf.org/tables/5700a.html"
     ],
     [
      "RSSSF: African Nations Cup",
      "https://rsssf.org/tablesa/afrchamp.html"
     ]
    ]
   },
   "copa": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: The World Cup Archive - Total Tables",
      "https://rsssf.org/tables/3002f.html"
     ]
    ]
   },
   "chan": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: African Nations Championship",
      "https://rsssf.org/tables/00allanch.html"
     ],
     [
      "RSSSF: African Nations Championship 2009",
      "https://rsssf.org/tables/09anch.html"
     ],
     [
      "RSSSF: African Nations Championship 2014",
      "https://rsssf.org/tables/2014anch.html"
     ],
     [
      "RSSSF: African Nations Championship 2018",
      "https://rsssf.org/tables/2018anch.html"
     ],
     [
      "RSSSF: African Nations Championship 2020",
      "https://rsssf.org/tables/2020anch.html"
     ],
     [
      "RSSSF: African Nations Championship 2022",
      "https://rsssf.org/tables/2022anch.html"
     ]
    ]
   }
  },
  "MAR": {
   "can": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: African Nations Cup All-Time Tables",
      "https://rsssf.org/tables/5700a.html"
     ],
     [
      "RSSSF: African Nations Cup",
      "https://rsssf.org/tablesa/afrchamp.html"
     ],
     [
      "RSSSF: African Nations Cup 2017",
      "https://rsssf.org/tables/2017a.html"
     ],
     [
      "RSSSF: African Nations Cup 2019",
      "https://rsssf.org/tables/2019a.html"
     ],
     [
      "RSSSF: African Nations Cup 2021/22",
      "https://rsssf.org/tables/2021a.html"
     ],
     [
      "RSSSF: African Nations Cup 2023",
      "https://rsssf.org/tables/2023a.html"
     ],
     [
      "RSSSF: African Nations Cup 2025",
      "https://rsssf.org/tables/2025a-det.html"
     ]
    ]
   },
   "copa": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: The World Cup Archive - Total Tables",
      "https://rsssf.org/tables/3002f.html"
     ],
     [
      "RSSSF: World Cup 1970",
      "https://rsssf.org/tables/70f.html"
     ],
     [
      "RSSSF: World Cup 1986",
      "https://rsssf.org/tables/86f.html"
     ],
     [
      "RSSSF: World Cup 1994",
      "https://rsssf.org/tables/94f.html"
     ],
     [
      "RSSSF: World Cup 1998",
      "https://rsssf.org/tables/98f.html"
     ],
     [
      "RSSSF: World Cup 2018",
      "https://rsssf.org/tables/2018f.html"
     ],
     [
      "RSSSF: World Cup 2022",
      "https://rsssf.org/tables/2022f.html"
     ],
     [
      "Sofascore: FIFA World Cup 2026",
      "https://www.sofascore.com/football/tournament/world/world-championship/16"
     ]
    ]
   },
   "chan": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: African Nations Championship",
      "https://rsssf.org/tables/00allanch.html"
     ],
     [
      "RSSSF: African Nations Championship 2014",
      "https://rsssf.org/tables/2014anch.html"
     ],
     [
      "RSSSF: African Nations Championship 2016",
      "https://rsssf.org/tables/2016anch.html"
     ],
     [
      "RSSSF: African Nations Championship 2018",
      "https://rsssf.org/tables/2018anch.html"
     ],
     [
      "RSSSF: African Nations Championship 2020",
      "https://rsssf.org/tables/2020anch.html"
     ],
     [
      "RSSSF: African Nations Championship 2024",
      "https://rsssf.org/tables/2024anch.html"
     ]
    ]
   },
   "canf": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: Africa - Women's Championship (all-time tables)",
      "https://rsssf.org/tablesa/afr-women-allt.html"
     ],
     [
      "RSSSF: Africa - Women's Championship 2022",
      "https://rsssf.org/tablesa/afr-women2022.html"
     ],
     [
      "RSSSF: Africa - Women's Championship 2024 (2025)",
      "https://rsssf.org/tablesa/afr-women2025.html"
     ],
     [
      "RSSSF: Africa - Women's Championship 2026",
      "https://rsssf.org/tablesa/afr-women2026.html"
     ]
    ]
   },
   "copaf": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: Women's World Cup",
      "https://rsssf.org/tablesw/women-worldcup.html"
     ],
     [
      "RSSSF: Women's World Cup 2023",
      "https://rsssf.org/tablesw/wwc2023f.html"
     ]
    ]
   }
  },
  "TUN": {
   "can": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: African Nations Cup All-Time Tables",
      "https://rsssf.org/tables/5700a.html"
     ],
     [
      "RSSSF: African Nations Cup",
      "https://rsssf.org/tablesa/afrchamp.html"
     ],
     [
      "RSSSF: African Nations Cup 2017",
      "https://rsssf.org/tables/2017a.html"
     ],
     [
      "RSSSF: African Nations Cup 2019",
      "https://rsssf.org/tables/2019a.html"
     ],
     [
      "RSSSF: African Nations Cup 2021/22",
      "https://rsssf.org/tables/2021a.html"
     ],
     [
      "RSSSF: African Nations Cup 2023",
      "https://rsssf.org/tables/2023a.html"
     ],
     [
      "RSSSF: African Nations Cup 2025",
      "https://rsssf.org/tables/2025a-det.html"
     ]
    ]
   },
   "copa": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: The World Cup Archive - Total Tables",
      "https://rsssf.org/tables/3002f.html"
     ],
     [
      "RSSSF: World Cup 1978",
      "https://rsssf.org/tables/78f.html"
     ],
     [
      "RSSSF: World Cup 1998",
      "https://rsssf.org/tables/98f.html"
     ],
     [
      "RSSSF: World Cup 2002",
      "https://rsssf.org/tables/2002f.html"
     ],
     [
      "RSSSF: World Cup 2006",
      "https://rsssf.org/tables/2006f.html"
     ],
     [
      "RSSSF: World Cup 2018",
      "https://rsssf.org/tables/2018f.html"
     ],
     [
      "RSSSF: World Cup 2022",
      "https://rsssf.org/tables/2022f.html"
     ],
     [
      "Sofascore: FIFA World Cup 2026",
      "https://www.sofascore.com/football/tournament/world/world-championship/16"
     ]
    ]
   },
   "chan": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: African Nations Championship",
      "https://rsssf.org/tables/00allanch.html"
     ],
     [
      "RSSSF: African Nations Championship 2011",
      "https://rsssf.org/tables/2011anch.html"
     ],
     [
      "RSSSF: African Nations Championship 2016",
      "https://rsssf.org/tables/2016anch.html"
     ]
    ]
   },
   "canf": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: Africa - Women's Championship (all-time tables)",
      "https://rsssf.org/tablesa/afr-women-allt.html"
     ],
     [
      "RSSSF: Africa - Women's Championship 2022",
      "https://rsssf.org/tablesa/afr-women2022.html"
     ],
     [
      "RSSSF: Africa - Women's Championship 2024 (2025)",
      "https://rsssf.org/tablesa/afr-women2025.html"
     ]
    ]
   }
  },
  "BEN": {
   "can": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: African Nations Cup All-Time Tables",
      "https://rsssf.org/tables/5700a.html"
     ],
     [
      "RSSSF: African Nations Cup",
      "https://rsssf.org/tablesa/afrchamp.html"
     ],
     [
      "RSSSF: African Nations Cup 2019",
      "https://rsssf.org/tables/2019a.html"
     ],
     [
      "RSSSF: African Nations Cup 2025",
      "https://rsssf.org/tables/2025a-det.html"
     ]
    ]
   },
   "copa": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: The World Cup Archive - Total Tables",
      "https://rsssf.org/tables/3002f.html"
     ]
    ]
   }
  },
  "BFA": {
   "can": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: African Nations Cup All-Time Tables",
      "https://rsssf.org/tables/5700a.html"
     ],
     [
      "RSSSF: African Nations Cup",
      "https://rsssf.org/tablesa/afrchamp.html"
     ],
     [
      "RSSSF: African Nations Cup 2017",
      "https://rsssf.org/tables/2017a.html"
     ],
     [
      "RSSSF: African Nations Cup 2021/22",
      "https://rsssf.org/tables/2021a.html"
     ],
     [
      "RSSSF: African Nations Cup 2023",
      "https://rsssf.org/tables/2023a.html"
     ],
     [
      "RSSSF: African Nations Cup 2025",
      "https://rsssf.org/tables/2025a-det.html"
     ]
    ]
   },
   "copa": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: The World Cup Archive - Total Tables",
      "https://rsssf.org/tables/3002f.html"
     ]
    ]
   },
   "chan": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: African Nations Championship",
      "https://rsssf.org/tables/00allanch.html"
     ],
     [
      "RSSSF: African Nations Championship 2014",
      "https://rsssf.org/tables/2014anch.html"
     ],
     [
      "RSSSF: African Nations Championship 2018",
      "https://rsssf.org/tables/2018anch.html"
     ],
     [
      "RSSSF: African Nations Championship 2020",
      "https://rsssf.org/tables/2020anch.html"
     ],
     [
      "RSSSF: African Nations Championship 2024",
      "https://rsssf.org/tables/2024anch.html"
     ]
    ]
   },
   "canf": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: Africa - Women's Championship (all-time tables)",
      "https://rsssf.org/tablesa/afr-women-allt.html"
     ],
     [
      "RSSSF: Africa - Women's Championship 2022",
      "https://rsssf.org/tablesa/afr-women2022.html"
     ],
     [
      "RSSSF: Africa - Women's Championship 2026",
      "https://rsssf.org/tablesa/afr-women2026.html"
     ]
    ]
   }
  },
  "CPV": {
   "can": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: African Nations Cup All-Time Tables",
      "https://rsssf.org/tables/5700a.html"
     ],
     [
      "RSSSF: African Nations Cup",
      "https://rsssf.org/tablesa/afrchamp.html"
     ],
     [
      "RSSSF: African Nations Cup 2021/22",
      "https://rsssf.org/tables/2021a.html"
     ],
     [
      "RSSSF: African Nations Cup 2023",
      "https://rsssf.org/tables/2023a.html"
     ]
    ]
   },
   "copa": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: The World Cup Archive - Total Tables",
      "https://rsssf.org/tables/3002f.html"
     ],
     [
      "Sofascore: FIFA World Cup 2026",
      "https://www.sofascore.com/football/tournament/world/world-championship/16"
     ]
    ]
   },
   "canf": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: Africa - Women's Championship (all-time tables)",
      "https://rsssf.org/tablesa/afr-women-allt.html"
     ],
     [
      "RSSSF: Africa - Women's Championship 2026",
      "https://rsssf.org/tablesa/afr-women2026.html"
     ]
    ]
   }
  },
  "GAM": {
   "can": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: African Nations Cup All-Time Tables",
      "https://rsssf.org/tables/5700a.html"
     ],
     [
      "RSSSF: African Nations Cup",
      "https://rsssf.org/tablesa/afrchamp.html"
     ],
     [
      "RSSSF: African Nations Cup 2021/22",
      "https://rsssf.org/tables/2021a.html"
     ],
     [
      "RSSSF: African Nations Cup 2023",
      "https://rsssf.org/tables/2023a.html"
     ]
    ]
   },
   "copa": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: The World Cup Archive - Total Tables",
      "https://rsssf.org/tables/3002f.html"
     ]
    ]
   }
  },
  "GHA": {
   "can": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: African Nations Cup All-Time Tables",
      "https://rsssf.org/tables/5700a.html"
     ],
     [
      "RSSSF: African Nations Cup",
      "https://rsssf.org/tablesa/afrchamp.html"
     ],
     [
      "RSSSF: African Nations Cup 2017",
      "https://rsssf.org/tables/2017a.html"
     ],
     [
      "RSSSF: African Nations Cup 2019",
      "https://rsssf.org/tables/2019a.html"
     ],
     [
      "RSSSF: African Nations Cup 2021/22",
      "https://rsssf.org/tables/2021a.html"
     ],
     [
      "RSSSF: African Nations Cup 2023",
      "https://rsssf.org/tables/2023a.html"
     ]
    ]
   },
   "copa": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: The World Cup Archive - Total Tables",
      "https://rsssf.org/tables/3002f.html"
     ],
     [
      "RSSSF: World Cup 2006",
      "https://rsssf.org/tables/2006f.html"
     ],
     [
      "RSSSF: World Cup 2010",
      "https://rsssf.org/tables/2010f.html"
     ],
     [
      "RSSSF: World Cup 2014",
      "https://rsssf.org/tables/2014f.html"
     ],
     [
      "RSSSF: World Cup 2022",
      "https://rsssf.org/tables/2022f.html"
     ],
     [
      "Sofascore: FIFA World Cup 2026",
      "https://www.sofascore.com/football/tournament/world/world-championship/16"
     ]
    ]
   },
   "chan": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: African Nations Championship",
      "https://rsssf.org/tables/00allanch.html"
     ],
     [
      "RSSSF: African Nations Championship 2009",
      "https://rsssf.org/tables/09anch.html"
     ],
     [
      "RSSSF: African Nations Championship 2011",
      "https://rsssf.org/tables/2011anch.html"
     ],
     [
      "RSSSF: African Nations Championship 2014",
      "https://rsssf.org/tables/2014anch.html"
     ],
     [
      "RSSSF: African Nations Championship 2022",
      "https://rsssf.org/tables/2022anch.html"
     ]
    ]
   },
   "canf": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: Africa - Women's Championship (all-time tables)",
      "https://rsssf.org/tablesa/afr-women-allt.html"
     ],
     [
      "RSSSF: Africa - Women's Championship 2016",
      "https://rsssf.org/tablesa/afr-women2016.html"
     ],
     [
      "RSSSF: Africa - Women's Championship 2018",
      "https://rsssf.org/tablesa/afr-women2018.html"
     ],
     [
      "RSSSF: Africa - Women's Championship 2024 (2025)",
      "https://rsssf.org/tablesa/afr-women2025.html"
     ],
     [
      "RSSSF: Africa - Women's Championship 2026",
      "https://rsssf.org/tablesa/afr-women2026.html"
     ]
    ]
   },
   "copaf": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: Women's World Cup",
      "https://rsssf.org/tablesw/women-worldcup.html"
     ],
     [
      "RSSSF: Women's World Cup 1999",
      "https://rsssf.org/tablesw/wwc99f.html"
     ],
     [
      "RSSSF: Women's World Cup 2003",
      "https://rsssf.org/tablesw/wwc03f.html"
     ],
     [
      "RSSSF: Women's World Cup 2007",
      "https://rsssf.org/tablesw/wwc07f.html"
     ]
    ]
   }
  },
  "GUI": {
   "can": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: African Nations Cup All-Time Tables",
      "https://rsssf.org/tables/5700a.html"
     ],
     [
      "RSSSF: African Nations Cup",
      "https://rsssf.org/tablesa/afrchamp.html"
     ],
     [
      "RSSSF: African Nations Cup 2019",
      "https://rsssf.org/tables/2019a.html"
     ],
     [
      "RSSSF: African Nations Cup 2021/22",
      "https://rsssf.org/tables/2021a.html"
     ],
     [
      "RSSSF: African Nations Cup 2023",
      "https://rsssf.org/tables/2023a.html"
     ]
    ]
   },
   "copa": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: The World Cup Archive - Total Tables",
      "https://rsssf.org/tables/3002f.html"
     ]
    ]
   },
   "chan": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: African Nations Championship",
      "https://rsssf.org/tables/00allanch.html"
     ],
     [
      "RSSSF: African Nations Championship 2016",
      "https://rsssf.org/tables/2016anch.html"
     ],
     [
      "RSSSF: African Nations Championship 2018",
      "https://rsssf.org/tables/2018anch.html"
     ],
     [
      "RSSSF: African Nations Championship 2020",
      "https://rsssf.org/tables/2020anch.html"
     ],
     [
      "RSSSF: African Nations Championship 2024",
      "https://rsssf.org/tables/2024anch.html"
     ]
    ]
   },
   "canf": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: Africa - Women's Championship (all-time tables)",
      "https://rsssf.org/tablesa/afr-women-allt.html"
     ]
    ]
   }
  },
  "GNB": {
   "can": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: African Nations Cup All-Time Tables",
      "https://rsssf.org/tables/5700a.html"
     ],
     [
      "RSSSF: African Nations Cup",
      "https://rsssf.org/tablesa/afrchamp.html"
     ],
     [
      "RSSSF: African Nations Cup 2017",
      "https://rsssf.org/tables/2017a.html"
     ],
     [
      "RSSSF: African Nations Cup 2019",
      "https://rsssf.org/tables/2019a.html"
     ],
     [
      "RSSSF: African Nations Cup 2021/22",
      "https://rsssf.org/tables/2021a.html"
     ],
     [
      "RSSSF: African Nations Cup 2023",
      "https://rsssf.org/tables/2023a.html"
     ]
    ]
   },
   "copa": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: The World Cup Archive - Total Tables",
      "https://rsssf.org/tables/3002f.html"
     ]
    ]
   }
  },
  "CIV": {
   "can": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases",
     "elim"
    ],
    "falta": [],
    "fontes": [
     [
      "RSSSF: African Nations Cup All-Time Tables",
      "https://rsssf.org/tables/5700a.html"
     ],
     [
      "RSSSF: African Nations Cup",
      "https://rsssf.org/tablesa/afrchamp.html"
     ],
     [
      "RSSSF: African Nations Cup 2017",
      "https://rsssf.org/tables/2017a.html"
     ],
     [
      "RSSSF: African Nations Cup 2019",
      "https://rsssf.org/tables/2019a.html"
     ],
     [
      "RSSSF: African Nations Cup 2021/22",
      "https://rsssf.org/tables/2021a.html"
     ],
     [
      "RSSSF: African Nations Cup 2025",
      "https://rsssf.org/tables/2025a-det.html"
     ],
     [
      "CAF: Know Your Team: Côte d’Ivoire",
      "https://www.cafonline.com/caf-africa-cup-of-nations/news/totalenergies-caf-afcon-2025-know-your-team-cote-d-ivoire/"
     ]
    ]
   },
   "copa": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "FIFA+: Côte d'Ivoire",
      "https://www.plus.fifa.com/en/showcase/6c7b40ea-d7cc-4abc-a362-78ac9fe4a47b"
     ],
     [
      "Sofascore: FIFA World Cup 2026",
      "https://www.sofascore.com/football/tournament/world/world-championship/16"
     ]
    ]
   },
   "chan": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases",
     "elim"
    ],
    "falta": [],
    "nq": [
     2014,
     2020
    ],
    "fontes": [
     [
      "RSSSF: African Nations Championship",
      "https://rsssf.org/tables/00allanch.html"
     ],
     [
      "RSSSF: African Nations Championship 2009",
      "https://rsssf.org/tables/09anch.html"
     ],
     [
      "RSSSF: African Nations Championship 2011",
      "https://rsssf.org/tables/2011anch.html"
     ],
     [
      "RSSSF: African Nations Championship 2014",
      "https://rsssf.org/tables/2014anch.html"
     ],
     [
      "RSSSF: African Nations Championship 2016",
      "https://rsssf.org/tables/2016anch.html"
     ],
     [
      "RSSSF: African Nations Championship 2018",
      "https://rsssf.org/tables/2018anch.html"
     ],
     [
      "RSSSF: African Nations Championship 2020",
      "https://rsssf.org/tables/2020anch.html"
     ],
     [
      "RSSSF: African Nations Championship 2022",
      "https://rsssf.org/tables/2022anch.html"
     ],
     [
      "RSSSF: African Nations Championship 2024",
      "https://rsssf.org/tables/2024anch.html"
     ]
    ]
   },
   "canf": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: Africa - Women's Championship (all-time tables)",
      "https://rsssf.org/tablesa/afr-women-allt.html"
     ],
     [
      "RSSSF: Africa - Women's Championship 2012",
      "https://rsssf.org/tablesa/afr-women2012.html"
     ],
     [
      "RSSSF: Africa - Women's Championship 2014",
      "https://rsssf.org/tablesa/afr-women2014.html"
     ],
     [
      "RSSSF: Africa - Women's Championship 2026",
      "https://rsssf.org/tablesa/afr-women2026.html"
     ]
    ]
   },
   "copaf": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "FIFA+: Côte d'Ivoire v Norway, FIFA Women's World Cup 2015",
      "https://www.plus.fifa.com/en/content/cote-divoire-v-norway-group-b-fifa-womens-world-cup-canada-2015-full-match-replay/80315af9-b06b-4f50-a4c9-adc222dea877"
     ],
     [
      "ESPN: Ivory Coast v Thailand, 2015",
      "https://global.espn.com/football/match/_/gameId/410226/thailand-ivory-coast"
     ]
    ]
   }
  },
  "LBR": {
   "can": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: African Nations Cup All-Time Tables",
      "https://rsssf.org/tables/5700a.html"
     ],
     [
      "RSSSF: African Nations Cup",
      "https://rsssf.org/tablesa/afrchamp.html"
     ]
    ]
   },
   "copa": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: The World Cup Archive - Total Tables",
      "https://rsssf.org/tables/3002f.html"
     ]
    ]
   }
  },
  "MLI": {
   "can": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: African Nations Cup All-Time Tables",
      "https://rsssf.org/tables/5700a.html"
     ],
     [
      "RSSSF: African Nations Cup",
      "https://rsssf.org/tablesa/afrchamp.html"
     ],
     [
      "RSSSF: African Nations Cup 2017",
      "https://rsssf.org/tables/2017a.html"
     ],
     [
      "RSSSF: African Nations Cup 2019",
      "https://rsssf.org/tables/2019a.html"
     ],
     [
      "RSSSF: African Nations Cup 2021/22",
      "https://rsssf.org/tables/2021a.html"
     ],
     [
      "RSSSF: African Nations Cup 2023",
      "https://rsssf.org/tables/2023a.html"
     ],
     [
      "RSSSF: African Nations Cup 2025",
      "https://rsssf.org/tables/2025a-det.html"
     ]
    ]
   },
   "copa": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: The World Cup Archive - Total Tables",
      "https://rsssf.org/tables/3002f.html"
     ]
    ]
   },
   "chan": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: African Nations Championship",
      "https://rsssf.org/tables/00allanch.html"
     ],
     [
      "RSSSF: African Nations Championship 2011",
      "https://rsssf.org/tables/2011anch.html"
     ],
     [
      "RSSSF: African Nations Championship 2014",
      "https://rsssf.org/tables/2014anch.html"
     ],
     [
      "RSSSF: African Nations Championship 2016",
      "https://rsssf.org/tables/2016anch.html"
     ],
     [
      "RSSSF: African Nations Championship 2020",
      "https://rsssf.org/tables/2020anch.html"
     ],
     [
      "RSSSF: African Nations Championship 2022",
      "https://rsssf.org/tables/2022anch.html"
     ]
    ]
   },
   "canf": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: Africa - Women's Championship (all-time tables)",
      "https://rsssf.org/tablesa/afr-women-allt.html"
     ],
     [
      "RSSSF: Africa - Women's Championship 2016",
      "https://rsssf.org/tablesa/afr-women2016.html"
     ],
     [
      "RSSSF: Africa - Women's Championship 2018",
      "https://rsssf.org/tablesa/afr-women2018.html"
     ],
     [
      "RSSSF: Africa - Women's Championship 2024 (2025)",
      "https://rsssf.org/tablesa/afr-women2025.html"
     ],
     [
      "RSSSF: Africa - Women's Championship 2026",
      "https://rsssf.org/tablesa/afr-women2026.html"
     ]
    ]
   }
  },
  "MTN": {
   "can": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: African Nations Cup All-Time Tables",
      "https://rsssf.org/tables/5700a.html"
     ],
     [
      "RSSSF: African Nations Cup",
      "https://rsssf.org/tablesa/afrchamp.html"
     ],
     [
      "RSSSF: African Nations Cup 2019",
      "https://rsssf.org/tables/2019a.html"
     ],
     [
      "RSSSF: African Nations Cup 2021/22",
      "https://rsssf.org/tables/2021a.html"
     ],
     [
      "RSSSF: African Nations Cup 2023",
      "https://rsssf.org/tables/2023a.html"
     ]
    ]
   },
   "copa": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: The World Cup Archive - Total Tables",
      "https://rsssf.org/tables/3002f.html"
     ]
    ]
   },
   "chan": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: African Nations Championship",
      "https://rsssf.org/tables/00allanch.html"
     ],
     [
      "RSSSF: African Nations Championship 2014",
      "https://rsssf.org/tables/2014anch.html"
     ],
     [
      "RSSSF: African Nations Championship 2018",
      "https://rsssf.org/tables/2018anch.html"
     ],
     [
      "RSSSF: African Nations Championship 2022",
      "https://rsssf.org/tables/2022anch.html"
     ],
     [
      "RSSSF: African Nations Championship 2024",
      "https://rsssf.org/tables/2024anch.html"
     ]
    ]
   }
  },
  "NIG": {
   "can": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: African Nations Cup All-Time Tables",
      "https://rsssf.org/tables/5700a.html"
     ],
     [
      "RSSSF: African Nations Cup",
      "https://rsssf.org/tablesa/afrchamp.html"
     ]
    ]
   },
   "copa": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: The World Cup Archive - Total Tables",
      "https://rsssf.org/tables/3002f.html"
     ]
    ]
   },
   "chan": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: African Nations Championship",
      "https://rsssf.org/tables/00allanch.html"
     ],
     [
      "RSSSF: African Nations Championship 2011",
      "https://rsssf.org/tables/2011anch.html"
     ],
     [
      "RSSSF: African Nations Championship 2016",
      "https://rsssf.org/tables/2016anch.html"
     ],
     [
      "RSSSF: African Nations Championship 2020",
      "https://rsssf.org/tables/2020anch.html"
     ],
     [
      "RSSSF: African Nations Championship 2022",
      "https://rsssf.org/tables/2022anch.html"
     ],
     [
      "RSSSF: African Nations Championship 2024",
      "https://rsssf.org/tables/2024anch.html"
     ]
    ]
   }
  },
  "NGA": {
   "can": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: African Nations Cup All-Time Tables",
      "https://rsssf.org/tables/5700a.html"
     ],
     [
      "RSSSF: African Nations Cup",
      "https://rsssf.org/tablesa/afrchamp.html"
     ],
     [
      "RSSSF: African Nations Cup 2019",
      "https://rsssf.org/tables/2019a.html"
     ],
     [
      "RSSSF: African Nations Cup 2021/22",
      "https://rsssf.org/tables/2021a.html"
     ],
     [
      "RSSSF: African Nations Cup 2023",
      "https://rsssf.org/tables/2023a.html"
     ],
     [
      "RSSSF: African Nations Cup 2025",
      "https://rsssf.org/tables/2025a-det.html"
     ]
    ]
   },
   "copa": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: The World Cup Archive - Total Tables",
      "https://rsssf.org/tables/3002f.html"
     ],
     [
      "RSSSF: World Cup 1994",
      "https://rsssf.org/tables/94f.html"
     ],
     [
      "RSSSF: World Cup 1998",
      "https://rsssf.org/tables/98f.html"
     ],
     [
      "RSSSF: World Cup 2002",
      "https://rsssf.org/tables/2002f.html"
     ],
     [
      "RSSSF: World Cup 2010",
      "https://rsssf.org/tables/2010f.html"
     ],
     [
      "RSSSF: World Cup 2014",
      "https://rsssf.org/tables/2014f.html"
     ],
     [
      "RSSSF: World Cup 2018",
      "https://rsssf.org/tables/2018f.html"
     ]
    ]
   },
   "chan": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: African Nations Championship",
      "https://rsssf.org/tables/00allanch.html"
     ],
     [
      "RSSSF: African Nations Championship 2014",
      "https://rsssf.org/tables/2014anch.html"
     ],
     [
      "RSSSF: African Nations Championship 2016",
      "https://rsssf.org/tables/2016anch.html"
     ],
     [
      "RSSSF: African Nations Championship 2018",
      "https://rsssf.org/tables/2018anch.html"
     ],
     [
      "RSSSF: African Nations Championship 2024",
      "https://rsssf.org/tables/2024anch.html"
     ]
    ]
   },
   "canf": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: Africa - Women's Championship (all-time tables)",
      "https://rsssf.org/tablesa/afr-women-allt.html"
     ],
     [
      "RSSSF: Africa - Women's Championship 2016",
      "https://rsssf.org/tablesa/afr-women2016.html"
     ],
     [
      "RSSSF: Africa - Women's Championship 2018",
      "https://rsssf.org/tablesa/afr-women2018.html"
     ],
     [
      "RSSSF: Africa - Women's Championship 2022",
      "https://rsssf.org/tablesa/afr-women2022.html"
     ],
     [
      "RSSSF: Africa - Women's Championship 2024 (2025)",
      "https://rsssf.org/tablesa/afr-women2025.html"
     ],
     [
      "RSSSF: Africa - Women's Championship 2026",
      "https://rsssf.org/tablesa/afr-women2026.html"
     ]
    ]
   },
   "copaf": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: Women's World Cup",
      "https://rsssf.org/tablesw/women-worldcup.html"
     ],
     [
      "RSSSF: Women's World Cup 1991",
      "https://rsssf.org/tablesw/wwc91f.html"
     ],
     [
      "RSSSF: Women's World Cup 1995",
      "https://rsssf.org/tablesw/wwc95f.html"
     ],
     [
      "RSSSF: Women's World Cup 1999",
      "https://rsssf.org/tablesw/wwc99f.html"
     ],
     [
      "RSSSF: Women's World Cup 2003",
      "https://rsssf.org/tablesw/wwc03f.html"
     ],
     [
      "RSSSF: Women's World Cup 2007",
      "https://rsssf.org/tablesw/wwc07f.html"
     ],
     [
      "RSSSF: Women's World Cup 2011",
      "https://rsssf.org/tablesw/wwc2011f.html"
     ],
     [
      "RSSSF: Women's World Cup 2015",
      "https://rsssf.org/tablesw/wwc2015f.html"
     ],
     [
      "RSSSF: Women's World Cup 2019",
      "https://rsssf.org/tablesw/wwc2019f.html"
     ],
     [
      "RSSSF: Women's World Cup 2023",
      "https://rsssf.org/tablesw/wwc2023f.html"
     ]
    ]
   }
  },
  "SEN": {
   "can": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: African Nations Cup All-Time Tables",
      "https://rsssf.org/tables/5700a.html"
     ],
     [
      "RSSSF: African Nations Cup",
      "https://rsssf.org/tablesa/afrchamp.html"
     ],
     [
      "RSSSF: African Nations Cup 2017",
      "https://rsssf.org/tables/2017a.html"
     ],
     [
      "RSSSF: African Nations Cup 2019",
      "https://rsssf.org/tables/2019a.html"
     ],
     [
      "RSSSF: African Nations Cup 2021/22",
      "https://rsssf.org/tables/2021a.html"
     ],
     [
      "RSSSF: African Nations Cup 2023",
      "https://rsssf.org/tables/2023a.html"
     ],
     [
      "RSSSF: African Nations Cup 2025",
      "https://rsssf.org/tables/2025a-det.html"
     ]
    ]
   },
   "copa": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: The World Cup Archive - Total Tables",
      "https://rsssf.org/tables/3002f.html"
     ],
     [
      "RSSSF: World Cup 2002",
      "https://rsssf.org/tables/2002f.html"
     ],
     [
      "RSSSF: World Cup 2018",
      "https://rsssf.org/tables/2018f.html"
     ],
     [
      "RSSSF: World Cup 2022",
      "https://rsssf.org/tables/2022f.html"
     ],
     [
      "Sofascore: FIFA World Cup 2026",
      "https://www.sofascore.com/football/tournament/world/world-championship/16"
     ]
    ]
   },
   "chan": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: African Nations Championship",
      "https://rsssf.org/tables/00allanch.html"
     ],
     [
      "RSSSF: African Nations Championship 2009",
      "https://rsssf.org/tables/09anch.html"
     ],
     [
      "RSSSF: African Nations Championship 2011",
      "https://rsssf.org/tables/2011anch.html"
     ],
     [
      "RSSSF: African Nations Championship 2022",
      "https://rsssf.org/tables/2022anch.html"
     ],
     [
      "RSSSF: African Nations Championship 2024",
      "https://rsssf.org/tables/2024anch.html"
     ]
    ]
   },
   "canf": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: Africa - Women's Championship (all-time tables)",
      "https://rsssf.org/tablesa/afr-women-allt.html"
     ],
     [
      "RSSSF: Africa - Women's Championship 2022",
      "https://rsssf.org/tablesa/afr-women2022.html"
     ],
     [
      "RSSSF: Africa - Women's Championship 2024 (2025)",
      "https://rsssf.org/tablesa/afr-women2025.html"
     ],
     [
      "RSSSF: Africa - Women's Championship 2026",
      "https://rsssf.org/tablesa/afr-women2026.html"
     ]
    ]
   }
  },
  "SLE": {
   "can": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: African Nations Cup All-Time Tables",
      "https://rsssf.org/tables/5700a.html"
     ],
     [
      "RSSSF: African Nations Cup",
      "https://rsssf.org/tablesa/afrchamp.html"
     ],
     [
      "RSSSF: African Nations Cup 2021/22",
      "https://rsssf.org/tables/2021a.html"
     ]
    ]
   },
   "copa": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: The World Cup Archive - Total Tables",
      "https://rsssf.org/tables/3002f.html"
     ]
    ]
   },
   "canf": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: Africa - Women's Championship (all-time tables)",
      "https://rsssf.org/tablesa/afr-women-allt.html"
     ]
    ]
   }
  },
  "TOG": {
   "can": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: African Nations Cup All-Time Tables",
      "https://rsssf.org/tables/5700a.html"
     ],
     [
      "RSSSF: African Nations Cup",
      "https://rsssf.org/tablesa/afrchamp.html"
     ],
     [
      "RSSSF: African Nations Cup 2017",
      "https://rsssf.org/tables/2017a.html"
     ]
    ]
   },
   "copa": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: The World Cup Archive - Total Tables",
      "https://rsssf.org/tables/3002f.html"
     ],
     [
      "RSSSF: World Cup 2006",
      "https://rsssf.org/tables/2006f.html"
     ]
    ]
   },
   "chan": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: African Nations Championship",
      "https://rsssf.org/tables/00allanch.html"
     ],
     [
      "RSSSF: African Nations Championship 2020",
      "https://rsssf.org/tables/2020anch.html"
     ]
    ]
   },
   "canf": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: Africa - Women's Championship (all-time tables)",
      "https://rsssf.org/tablesa/afr-women-allt.html"
     ],
     [
      "RSSSF: Africa - Women's Championship 2022",
      "https://rsssf.org/tablesa/afr-women2022.html"
     ]
    ]
   }
  },
  "CMR": {
   "can": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: African Nations Cup All-Time Tables",
      "https://rsssf.org/tables/5700a.html"
     ],
     [
      "RSSSF: African Nations Cup",
      "https://rsssf.org/tablesa/afrchamp.html"
     ],
     [
      "RSSSF: African Nations Cup 2017",
      "https://rsssf.org/tables/2017a.html"
     ],
     [
      "RSSSF: African Nations Cup 2019",
      "https://rsssf.org/tables/2019a.html"
     ],
     [
      "RSSSF: African Nations Cup 2021/22",
      "https://rsssf.org/tables/2021a.html"
     ],
     [
      "RSSSF: African Nations Cup 2023",
      "https://rsssf.org/tables/2023a.html"
     ],
     [
      "RSSSF: African Nations Cup 2025",
      "https://rsssf.org/tables/2025a-det.html"
     ]
    ]
   },
   "copa": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: The World Cup Archive - Total Tables",
      "https://rsssf.org/tables/3002f.html"
     ],
     [
      "RSSSF: World Cup 1982",
      "https://rsssf.org/tables/82f.html"
     ],
     [
      "RSSSF: World Cup 1990",
      "https://rsssf.org/tables/90f.html"
     ],
     [
      "RSSSF: World Cup 1994",
      "https://rsssf.org/tables/94f.html"
     ],
     [
      "RSSSF: World Cup 1998",
      "https://rsssf.org/tables/98f.html"
     ],
     [
      "RSSSF: World Cup 2002",
      "https://rsssf.org/tables/2002f.html"
     ],
     [
      "RSSSF: World Cup 2010",
      "https://rsssf.org/tables/2010f.html"
     ],
     [
      "RSSSF: World Cup 2014",
      "https://rsssf.org/tables/2014f.html"
     ],
     [
      "RSSSF: World Cup 2022",
      "https://rsssf.org/tables/2022f.html"
     ]
    ]
   },
   "chan": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: African Nations Championship",
      "https://rsssf.org/tables/00allanch.html"
     ],
     [
      "RSSSF: African Nations Championship 2011",
      "https://rsssf.org/tables/2011anch.html"
     ],
     [
      "RSSSF: African Nations Championship 2016",
      "https://rsssf.org/tables/2016anch.html"
     ],
     [
      "RSSSF: African Nations Championship 2018",
      "https://rsssf.org/tables/2018anch.html"
     ],
     [
      "RSSSF: African Nations Championship 2020",
      "https://rsssf.org/tables/2020anch.html"
     ],
     [
      "RSSSF: African Nations Championship 2022",
      "https://rsssf.org/tables/2022anch.html"
     ]
    ]
   },
   "canf": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: Africa - Women's Championship (all-time tables)",
      "https://rsssf.org/tablesa/afr-women-allt.html"
     ],
     [
      "RSSSF: Africa - Women's Championship 2016",
      "https://rsssf.org/tablesa/afr-women2016.html"
     ],
     [
      "RSSSF: Africa - Women's Championship 2018",
      "https://rsssf.org/tablesa/afr-women2018.html"
     ],
     [
      "RSSSF: Africa - Women's Championship 2022",
      "https://rsssf.org/tablesa/afr-women2022.html"
     ],
     [
      "RSSSF: Africa - Women's Championship 2026",
      "https://rsssf.org/tablesa/afr-women2026.html"
     ]
    ]
   },
   "copaf": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: Women's World Cup",
      "https://rsssf.org/tablesw/women-worldcup.html"
     ],
     [
      "RSSSF: Women's World Cup 2015",
      "https://rsssf.org/tablesw/wwc2015f.html"
     ],
     [
      "RSSSF: Women's World Cup 2019",
      "https://rsssf.org/tablesw/wwc2019f.html"
     ]
    ]
   }
  },
  "CGO": {
   "can": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: African Nations Cup All-Time Tables",
      "https://rsssf.org/tables/5700a.html"
     ],
     [
      "RSSSF: African Nations Cup",
      "https://rsssf.org/tablesa/afrchamp.html"
     ]
    ]
   },
   "copa": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: The World Cup Archive - Total Tables",
      "https://rsssf.org/tables/3002f.html"
     ]
    ]
   },
   "chan": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: African Nations Championship",
      "https://rsssf.org/tables/00allanch.html"
     ],
     [
      "RSSSF: African Nations Championship 2014",
      "https://rsssf.org/tables/2014anch.html"
     ],
     [
      "RSSSF: African Nations Championship 2018",
      "https://rsssf.org/tables/2018anch.html"
     ],
     [
      "RSSSF: African Nations Championship 2020",
      "https://rsssf.org/tables/2020anch.html"
     ],
     [
      "RSSSF: African Nations Championship 2022",
      "https://rsssf.org/tables/2022anch.html"
     ],
     [
      "RSSSF: African Nations Championship 2024",
      "https://rsssf.org/tables/2024anch.html"
     ]
    ]
   },
   "canf": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: Africa - Women's Championship (all-time tables)",
      "https://rsssf.org/tablesa/afr-women-allt.html"
     ]
    ]
   }
  },
  "COD": {
   "can": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: African Nations Cup All-Time Tables",
      "https://rsssf.org/tables/5700a.html"
     ],
     [
      "RSSSF: African Nations Cup",
      "https://rsssf.org/tablesa/afrchamp.html"
     ],
     [
      "RSSSF: African Nations Cup 2017",
      "https://rsssf.org/tables/2017a.html"
     ],
     [
      "RSSSF: African Nations Cup 2019",
      "https://rsssf.org/tables/2019a.html"
     ],
     [
      "RSSSF: African Nations Cup 2023",
      "https://rsssf.org/tables/2023a.html"
     ],
     [
      "RSSSF: African Nations Cup 2025",
      "https://rsssf.org/tables/2025a-det.html"
     ]
    ]
   },
   "copa": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: The World Cup Archive - Total Tables",
      "https://rsssf.org/tables/3002f.html"
     ],
     [
      "RSSSF: World Cup 1974",
      "https://rsssf.org/tables/74f.html"
     ],
     [
      "Sofascore: FIFA World Cup 2026",
      "https://www.sofascore.com/football/tournament/world/world-championship/16"
     ]
    ]
   },
   "chan": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: African Nations Championship",
      "https://rsssf.org/tables/00allanch.html"
     ],
     [
      "RSSSF: African Nations Championship 2009",
      "https://rsssf.org/tables/09anch.html"
     ],
     [
      "RSSSF: African Nations Championship 2011",
      "https://rsssf.org/tables/2011anch.html"
     ],
     [
      "RSSSF: African Nations Championship 2014",
      "https://rsssf.org/tables/2014anch.html"
     ],
     [
      "RSSSF: African Nations Championship 2016",
      "https://rsssf.org/tables/2016anch.html"
     ],
     [
      "RSSSF: African Nations Championship 2020",
      "https://rsssf.org/tables/2020anch.html"
     ],
     [
      "RSSSF: African Nations Championship 2022",
      "https://rsssf.org/tables/2022anch.html"
     ],
     [
      "RSSSF: African Nations Championship 2024",
      "https://rsssf.org/tables/2024anch.html"
     ]
    ]
   },
   "canf": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: Africa - Women's Championship (all-time tables)",
      "https://rsssf.org/tablesa/afr-women-allt.html"
     ],
     [
      "RSSSF: Africa - Women's Championship 2024 (2025)",
      "https://rsssf.org/tablesa/afr-women2025.html"
     ]
    ]
   }
  },
  "EQG": {
   "can": {
    "ok": [
     "particip",
     "titulos"
    ],
    "falta": [
     "melhor",
     "fases",
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: African Nations Cup All-Time Tables",
      "https://rsssf.org/tables/5700a.html"
     ],
     [
      "RSSSF: African Nations Cup",
      "https://rsssf.org/tablesa/afrchamp.html"
     ],
     [
      "RSSSF: African Nations Cup 2021/22",
      "https://rsssf.org/tables/2021a.html"
     ],
     [
      "RSSSF: African Nations Cup 2023",
      "https://rsssf.org/tables/2023a.html"
     ],
     [
      "RSSSF: African Nations Cup 2025",
      "https://rsssf.org/tables/2025a-det.html"
     ]
    ]
   },
   "copa": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: The World Cup Archive - Total Tables",
      "https://rsssf.org/tables/3002f.html"
     ]
    ]
   },
   "chan": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: African Nations Championship",
      "https://rsssf.org/tables/00allanch.html"
     ],
     [
      "RSSSF: African Nations Championship 2018",
      "https://rsssf.org/tables/2018anch.html"
     ]
    ]
   },
   "canf": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: Africa - Women's Championship (all-time tables)",
      "https://rsssf.org/tablesa/afr-women-allt.html"
     ],
     [
      "RSSSF: Africa - Women's Championship 2018",
      "https://rsssf.org/tablesa/afr-women2018.html"
     ]
    ]
   },
   "copaf": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: Women's World Cup",
      "https://rsssf.org/tablesw/women-worldcup.html"
     ],
     [
      "RSSSF: Women's World Cup 2011",
      "https://rsssf.org/tablesw/wwc2011f.html"
     ]
    ]
   }
  },
  "GAB": {
   "can": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: African Nations Cup All-Time Tables",
      "https://rsssf.org/tables/5700a.html"
     ],
     [
      "RSSSF: African Nations Cup",
      "https://rsssf.org/tablesa/afrchamp.html"
     ],
     [
      "RSSSF: African Nations Cup 2017",
      "https://rsssf.org/tables/2017a.html"
     ],
     [
      "RSSSF: African Nations Cup 2021/22",
      "https://rsssf.org/tables/2021a.html"
     ],
     [
      "RSSSF: African Nations Cup 2025",
      "https://rsssf.org/tables/2025a-det.html"
     ]
    ]
   },
   "copa": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: The World Cup Archive - Total Tables",
      "https://rsssf.org/tables/3002f.html"
     ]
    ]
   },
   "chan": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: African Nations Championship",
      "https://rsssf.org/tables/00allanch.html"
     ],
     [
      "RSSSF: African Nations Championship 2011",
      "https://rsssf.org/tables/2011anch.html"
     ],
     [
      "RSSSF: African Nations Championship 2014",
      "https://rsssf.org/tables/2014anch.html"
     ],
     [
      "RSSSF: African Nations Championship 2016",
      "https://rsssf.org/tables/2016anch.html"
     ]
    ]
   }
  },
  "BDI": {
   "can": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: African Nations Cup All-Time Tables",
      "https://rsssf.org/tables/5700a.html"
     ],
     [
      "RSSSF: African Nations Cup",
      "https://rsssf.org/tablesa/afrchamp.html"
     ],
     [
      "RSSSF: African Nations Cup 2019",
      "https://rsssf.org/tables/2019a.html"
     ]
    ]
   },
   "copa": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: The World Cup Archive - Total Tables",
      "https://rsssf.org/tables/3002f.html"
     ]
    ]
   },
   "chan": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: African Nations Championship",
      "https://rsssf.org/tables/00allanch.html"
     ],
     [
      "RSSSF: African Nations Championship 2014",
      "https://rsssf.org/tables/2014anch.html"
     ]
    ]
   },
   "canf": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: Africa - Women's Championship (all-time tables)",
      "https://rsssf.org/tablesa/afr-women-allt.html"
     ],
     [
      "RSSSF: Africa - Women's Championship 2022",
      "https://rsssf.org/tablesa/afr-women2022.html"
     ]
    ]
   }
  },
  "ETH": {
   "can": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: African Nations Cup All-Time Tables",
      "https://rsssf.org/tables/5700a.html"
     ],
     [
      "RSSSF: African Nations Cup",
      "https://rsssf.org/tablesa/afrchamp.html"
     ],
     [
      "RSSSF: African Nations Cup 2021/22",
      "https://rsssf.org/tables/2021a.html"
     ]
    ]
   },
   "copa": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: The World Cup Archive - Total Tables",
      "https://rsssf.org/tables/3002f.html"
     ]
    ]
   },
   "chan": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: African Nations Championship",
      "https://rsssf.org/tables/00allanch.html"
     ],
     [
      "RSSSF: African Nations Championship 2014",
      "https://rsssf.org/tables/2014anch.html"
     ],
     [
      "RSSSF: African Nations Championship 2016",
      "https://rsssf.org/tables/2016anch.html"
     ],
     [
      "RSSSF: African Nations Championship 2022",
      "https://rsssf.org/tables/2022anch.html"
     ]
    ]
   },
   "canf": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: Africa - Women's Championship (all-time tables)",
      "https://rsssf.org/tablesa/afr-women-allt.html"
     ]
    ]
   }
  },
  "KEN": {
   "can": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: African Nations Cup All-Time Tables",
      "https://rsssf.org/tables/5700a.html"
     ],
     [
      "RSSSF: African Nations Cup",
      "https://rsssf.org/tablesa/afrchamp.html"
     ],
     [
      "RSSSF: African Nations Cup 2019",
      "https://rsssf.org/tables/2019a.html"
     ]
    ]
   },
   "copa": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: The World Cup Archive - Total Tables",
      "https://rsssf.org/tables/3002f.html"
     ]
    ]
   },
   "chan": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: African Nations Championship",
      "https://rsssf.org/tables/00allanch.html"
     ],
     [
      "RSSSF: African Nations Championship 2024",
      "https://rsssf.org/tables/2024anch.html"
     ]
    ]
   },
   "canf": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: Africa - Women's Championship (all-time tables)",
      "https://rsssf.org/tablesa/afr-women-allt.html"
     ],
     [
      "RSSSF: Africa - Women's Championship 2016",
      "https://rsssf.org/tablesa/afr-women2016.html"
     ],
     [
      "RSSSF: Africa - Women's Championship 2026",
      "https://rsssf.org/tablesa/afr-women2026.html"
     ]
    ]
   }
  },
  "RWA": {
   "can": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: African Nations Cup All-Time Tables",
      "https://rsssf.org/tables/5700a.html"
     ],
     [
      "RSSSF: African Nations Cup",
      "https://rsssf.org/tablesa/afrchamp.html"
     ]
    ]
   },
   "copa": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: The World Cup Archive - Total Tables",
      "https://rsssf.org/tables/3002f.html"
     ]
    ]
   },
   "chan": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: African Nations Championship",
      "https://rsssf.org/tables/00allanch.html"
     ],
     [
      "RSSSF: African Nations Championship 2011",
      "https://rsssf.org/tables/2011anch.html"
     ],
     [
      "RSSSF: African Nations Championship 2016",
      "https://rsssf.org/tables/2016anch.html"
     ],
     [
      "RSSSF: African Nations Championship 2018",
      "https://rsssf.org/tables/2018anch.html"
     ],
     [
      "RSSSF: African Nations Championship 2020",
      "https://rsssf.org/tables/2020anch.html"
     ]
    ]
   }
  },
  "SDN": {
   "can": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: African Nations Cup All-Time Tables",
      "https://rsssf.org/tables/5700a.html"
     ],
     [
      "RSSSF: African Nations Cup",
      "https://rsssf.org/tablesa/afrchamp.html"
     ],
     [
      "RSSSF: African Nations Cup 2021/22",
      "https://rsssf.org/tables/2021a.html"
     ],
     [
      "RSSSF: African Nations Cup 2025",
      "https://rsssf.org/tables/2025a-det.html"
     ]
    ]
   },
   "copa": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: The World Cup Archive - Total Tables",
      "https://rsssf.org/tables/3002f.html"
     ]
    ]
   },
   "chan": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: African Nations Championship",
      "https://rsssf.org/tables/00allanch.html"
     ],
     [
      "RSSSF: African Nations Championship 2011",
      "https://rsssf.org/tables/2011anch.html"
     ],
     [
      "RSSSF: African Nations Championship 2018",
      "https://rsssf.org/tables/2018anch.html"
     ],
     [
      "RSSSF: African Nations Championship 2022",
      "https://rsssf.org/tables/2022anch.html"
     ],
     [
      "RSSSF: African Nations Championship 2024",
      "https://rsssf.org/tables/2024anch.html"
     ]
    ]
   }
  },
  "TAN": {
   "can": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: African Nations Cup All-Time Tables",
      "https://rsssf.org/tables/5700a.html"
     ],
     [
      "RSSSF: African Nations Cup",
      "https://rsssf.org/tablesa/afrchamp.html"
     ],
     [
      "RSSSF: African Nations Cup 2019",
      "https://rsssf.org/tables/2019a.html"
     ],
     [
      "RSSSF: African Nations Cup 2023",
      "https://rsssf.org/tables/2023a.html"
     ],
     [
      "RSSSF: African Nations Cup 2025",
      "https://rsssf.org/tables/2025a-det.html"
     ]
    ]
   },
   "copa": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: The World Cup Archive - Total Tables",
      "https://rsssf.org/tables/3002f.html"
     ]
    ]
   },
   "chan": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: African Nations Championship",
      "https://rsssf.org/tables/00allanch.html"
     ],
     [
      "RSSSF: African Nations Championship 2009",
      "https://rsssf.org/tables/09anch.html"
     ],
     [
      "RSSSF: African Nations Championship 2020",
      "https://rsssf.org/tables/2020anch.html"
     ],
     [
      "RSSSF: African Nations Championship 2024",
      "https://rsssf.org/tables/2024anch.html"
     ]
    ]
   },
   "canf": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: Africa - Women's Championship (all-time tables)",
      "https://rsssf.org/tablesa/afr-women-allt.html"
     ],
     [
      "RSSSF: Africa - Women's Championship 2024 (2025)",
      "https://rsssf.org/tablesa/afr-women2025.html"
     ],
     [
      "RSSSF: Africa - Women's Championship 2026",
      "https://rsssf.org/tablesa/afr-women2026.html"
     ]
    ]
   }
  },
  "UGA": {
   "can": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: African Nations Cup All-Time Tables",
      "https://rsssf.org/tables/5700a.html"
     ],
     [
      "RSSSF: African Nations Cup",
      "https://rsssf.org/tablesa/afrchamp.html"
     ],
     [
      "RSSSF: African Nations Cup 2017",
      "https://rsssf.org/tables/2017a.html"
     ],
     [
      "RSSSF: African Nations Cup 2019",
      "https://rsssf.org/tables/2019a.html"
     ],
     [
      "RSSSF: African Nations Cup 2025",
      "https://rsssf.org/tables/2025a-det.html"
     ]
    ]
   },
   "copa": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: The World Cup Archive - Total Tables",
      "https://rsssf.org/tables/3002f.html"
     ]
    ]
   },
   "chan": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: African Nations Championship",
      "https://rsssf.org/tables/00allanch.html"
     ],
     [
      "RSSSF: African Nations Championship 2011",
      "https://rsssf.org/tables/2011anch.html"
     ],
     [
      "RSSSF: African Nations Championship 2014",
      "https://rsssf.org/tables/2014anch.html"
     ],
     [
      "RSSSF: African Nations Championship 2016",
      "https://rsssf.org/tables/2016anch.html"
     ],
     [
      "RSSSF: African Nations Championship 2018",
      "https://rsssf.org/tables/2018anch.html"
     ],
     [
      "RSSSF: African Nations Championship 2020",
      "https://rsssf.org/tables/2020anch.html"
     ],
     [
      "RSSSF: African Nations Championship 2022",
      "https://rsssf.org/tables/2022anch.html"
     ],
     [
      "RSSSF: African Nations Championship 2024",
      "https://rsssf.org/tables/2024anch.html"
     ]
    ]
   },
   "canf": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: Africa - Women's Championship (all-time tables)",
      "https://rsssf.org/tablesa/afr-women-allt.html"
     ],
     [
      "RSSSF: Africa - Women's Championship 2022",
      "https://rsssf.org/tablesa/afr-women2022.html"
     ]
    ]
   }
  },
  "ANG": {
   "can": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: African Nations Cup All-Time Tables",
      "https://rsssf.org/tables/5700a.html"
     ],
     [
      "RSSSF: African Nations Cup",
      "https://rsssf.org/tablesa/afrchamp.html"
     ],
     [
      "RSSSF: African Nations Cup 2019",
      "https://rsssf.org/tables/2019a.html"
     ],
     [
      "RSSSF: African Nations Cup 2023",
      "https://rsssf.org/tables/2023a.html"
     ],
     [
      "RSSSF: African Nations Cup 2025",
      "https://rsssf.org/tables/2025a-det.html"
     ]
    ]
   },
   "copa": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: The World Cup Archive - Total Tables",
      "https://rsssf.org/tables/3002f.html"
     ],
     [
      "RSSSF: World Cup 2006",
      "https://rsssf.org/tables/2006f.html"
     ]
    ]
   },
   "chan": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: African Nations Championship",
      "https://rsssf.org/tables/00allanch.html"
     ],
     [
      "RSSSF: African Nations Championship 2011",
      "https://rsssf.org/tables/2011anch.html"
     ],
     [
      "RSSSF: African Nations Championship 2016",
      "https://rsssf.org/tables/2016anch.html"
     ],
     [
      "RSSSF: African Nations Championship 2018",
      "https://rsssf.org/tables/2018anch.html"
     ],
     [
      "RSSSF: African Nations Championship 2022",
      "https://rsssf.org/tables/2022anch.html"
     ],
     [
      "RSSSF: African Nations Championship 2024",
      "https://rsssf.org/tables/2024anch.html"
     ]
    ]
   },
   "canf": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: Africa - Women's Championship (all-time tables)",
      "https://rsssf.org/tablesa/afr-women-allt.html"
     ]
    ]
   }
  },
  "BOT": {
   "can": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: African Nations Cup All-Time Tables",
      "https://rsssf.org/tables/5700a.html"
     ],
     [
      "RSSSF: African Nations Cup",
      "https://rsssf.org/tablesa/afrchamp.html"
     ],
     [
      "RSSSF: African Nations Cup 2025",
      "https://rsssf.org/tables/2025a-det.html"
     ]
    ]
   },
   "copa": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: The World Cup Archive - Total Tables",
      "https://rsssf.org/tables/3002f.html"
     ]
    ]
   },
   "canf": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: Africa - Women's Championship (all-time tables)",
      "https://rsssf.org/tablesa/afr-women-allt.html"
     ],
     [
      "RSSSF: Africa - Women's Championship 2022",
      "https://rsssf.org/tablesa/afr-women2022.html"
     ],
     [
      "RSSSF: Africa - Women's Championship 2024 (2025)",
      "https://rsssf.org/tablesa/afr-women2025.html"
     ]
    ]
   }
  },
  "COM": {
   "can": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: African Nations Cup All-Time Tables",
      "https://rsssf.org/tables/5700a.html"
     ],
     [
      "RSSSF: African Nations Cup",
      "https://rsssf.org/tablesa/afrchamp.html"
     ],
     [
      "RSSSF: African Nations Cup 2021/22",
      "https://rsssf.org/tables/2021a.html"
     ],
     [
      "RSSSF: African Nations Cup 2025",
      "https://rsssf.org/tables/2025a-det.html"
     ]
    ]
   },
   "copa": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: The World Cup Archive - Total Tables",
      "https://rsssf.org/tables/3002f.html"
     ]
    ]
   }
  },
  "MAD": {
   "can": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: African Nations Cup All-Time Tables",
      "https://rsssf.org/tables/5700a.html"
     ],
     [
      "RSSSF: African Nations Cup",
      "https://rsssf.org/tablesa/afrchamp.html"
     ],
     [
      "RSSSF: African Nations Cup 2019",
      "https://rsssf.org/tables/2019a.html"
     ]
    ]
   },
   "copa": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: The World Cup Archive - Total Tables",
      "https://rsssf.org/tables/3002f.html"
     ]
    ]
   },
   "chan": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: African Nations Championship",
      "https://rsssf.org/tables/00allanch.html"
     ],
     [
      "RSSSF: African Nations Championship 2022",
      "https://rsssf.org/tables/2022anch.html"
     ],
     [
      "RSSSF: African Nations Championship 2024",
      "https://rsssf.org/tables/2024anch.html"
     ]
    ]
   }
  },
  "MWI": {
   "can": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: African Nations Cup All-Time Tables",
      "https://rsssf.org/tables/5700a.html"
     ],
     [
      "RSSSF: African Nations Cup",
      "https://rsssf.org/tablesa/afrchamp.html"
     ],
     [
      "RSSSF: African Nations Cup 2021/22",
      "https://rsssf.org/tables/2021a.html"
     ]
    ]
   },
   "copa": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: The World Cup Archive - Total Tables",
      "https://rsssf.org/tables/3002f.html"
     ]
    ]
   },
   "canf": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: Africa - Women's Championship (all-time tables)",
      "https://rsssf.org/tablesa/afr-women-allt.html"
     ],
     [
      "RSSSF: Africa - Women's Championship 2026",
      "https://rsssf.org/tablesa/afr-women2026.html"
     ]
    ]
   },
   "copaf": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: Women's World Cup",
      "https://rsssf.org/tablesw/women-worldcup.html"
     ]
    ]
   }
  },
  "MRI": {
   "can": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: African Nations Cup All-Time Tables",
      "https://rsssf.org/tables/5700a.html"
     ],
     [
      "RSSSF: African Nations Cup",
      "https://rsssf.org/tablesa/afrchamp.html"
     ]
    ]
   },
   "copa": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: The World Cup Archive - Total Tables",
      "https://rsssf.org/tables/3002f.html"
     ]
    ]
   }
  },
  "MOZ": {
   "can": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: African Nations Cup All-Time Tables",
      "https://rsssf.org/tables/5700a.html"
     ],
     [
      "RSSSF: African Nations Cup",
      "https://rsssf.org/tablesa/afrchamp.html"
     ],
     [
      "RSSSF: African Nations Cup 2023",
      "https://rsssf.org/tables/2023a.html"
     ],
     [
      "RSSSF: African Nations Cup 2025",
      "https://rsssf.org/tables/2025a-det.html"
     ]
    ]
   },
   "copa": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: The World Cup Archive - Total Tables",
      "https://rsssf.org/tables/3002f.html"
     ]
    ]
   },
   "chan": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: African Nations Championship",
      "https://rsssf.org/tables/00allanch.html"
     ],
     [
      "RSSSF: African Nations Championship 2014",
      "https://rsssf.org/tables/2014anch.html"
     ],
     [
      "RSSSF: African Nations Championship 2022",
      "https://rsssf.org/tables/2022anch.html"
     ]
    ]
   },
   "canf": {
    "ok": [
     "titulos",
     "melhor"
    ],
    "falta": [
     "particip",
     "fases",
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: Africa - Women's Championship (all-time tables)",
      "https://rsssf.org/tablesa/afr-women-allt.html"
     ]
    ]
   }
  },
  "NAM": {
   "can": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: African Nations Cup All-Time Tables",
      "https://rsssf.org/tables/5700a.html"
     ],
     [
      "RSSSF: African Nations Cup",
      "https://rsssf.org/tablesa/afrchamp.html"
     ],
     [
      "RSSSF: African Nations Cup 2019",
      "https://rsssf.org/tables/2019a.html"
     ],
     [
      "RSSSF: African Nations Cup 2023",
      "https://rsssf.org/tables/2023a.html"
     ]
    ]
   },
   "copa": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: The World Cup Archive - Total Tables",
      "https://rsssf.org/tables/3002f.html"
     ]
    ]
   },
   "chan": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: African Nations Championship",
      "https://rsssf.org/tables/00allanch.html"
     ],
     [
      "RSSSF: African Nations Championship 2018",
      "https://rsssf.org/tables/2018anch.html"
     ],
     [
      "RSSSF: African Nations Championship 2020",
      "https://rsssf.org/tables/2020anch.html"
     ]
    ]
   },
   "canf": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: Africa - Women's Championship (all-time tables)",
      "https://rsssf.org/tablesa/afr-women-allt.html"
     ]
    ]
   }
  },
  "RSA": {
   "can": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: African Nations Cup All-Time Tables",
      "https://rsssf.org/tables/5700a.html"
     ],
     [
      "RSSSF: African Nations Cup",
      "https://rsssf.org/tablesa/afrchamp.html"
     ],
     [
      "RSSSF: African Nations Cup 2019",
      "https://rsssf.org/tables/2019a.html"
     ],
     [
      "RSSSF: African Nations Cup 2023",
      "https://rsssf.org/tables/2023a.html"
     ],
     [
      "RSSSF: African Nations Cup 2025",
      "https://rsssf.org/tables/2025a-det.html"
     ]
    ]
   },
   "copa": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: The World Cup Archive - Total Tables",
      "https://rsssf.org/tables/3002f.html"
     ],
     [
      "RSSSF: World Cup 1998",
      "https://rsssf.org/tables/98f.html"
     ],
     [
      "RSSSF: World Cup 2002",
      "https://rsssf.org/tables/2002f.html"
     ],
     [
      "RSSSF: World Cup 2010",
      "https://rsssf.org/tables/2010f.html"
     ],
     [
      "Sofascore: FIFA World Cup 2026",
      "https://www.sofascore.com/football/tournament/world/world-championship/16"
     ]
    ]
   },
   "chan": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: African Nations Championship",
      "https://rsssf.org/tables/00allanch.html"
     ],
     [
      "RSSSF: African Nations Championship 2011",
      "https://rsssf.org/tables/2011anch.html"
     ],
     [
      "RSSSF: African Nations Championship 2014",
      "https://rsssf.org/tables/2014anch.html"
     ],
     [
      "RSSSF: African Nations Championship 2024",
      "https://rsssf.org/tables/2024anch.html"
     ]
    ]
   },
   "canf": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: Africa - Women's Championship (all-time tables)",
      "https://rsssf.org/tablesa/afr-women-allt.html"
     ],
     [
      "RSSSF: Africa - Women's Championship 2016",
      "https://rsssf.org/tablesa/afr-women2016.html"
     ],
     [
      "RSSSF: Africa - Women's Championship 2018",
      "https://rsssf.org/tablesa/afr-women2018.html"
     ],
     [
      "RSSSF: Africa - Women's Championship 2022",
      "https://rsssf.org/tablesa/afr-women2022.html"
     ],
     [
      "RSSSF: Africa - Women's Championship 2024 (2025)",
      "https://rsssf.org/tablesa/afr-women2025.html"
     ],
     [
      "RSSSF: Africa - Women's Championship 2026",
      "https://rsssf.org/tablesa/afr-women2026.html"
     ]
    ]
   },
   "copaf": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: Women's World Cup",
      "https://rsssf.org/tablesw/women-worldcup.html"
     ],
     [
      "RSSSF: Women's World Cup 2019",
      "https://rsssf.org/tablesw/wwc2019f.html"
     ],
     [
      "RSSSF: Women's World Cup 2023",
      "https://rsssf.org/tablesw/wwc2023f.html"
     ]
    ]
   }
  },
  "ZAM": {
   "can": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: African Nations Cup All-Time Tables",
      "https://rsssf.org/tables/5700a.html"
     ],
     [
      "RSSSF: African Nations Cup",
      "https://rsssf.org/tablesa/afrchamp.html"
     ],
     [
      "RSSSF: African Nations Cup 2023",
      "https://rsssf.org/tables/2023a.html"
     ],
     [
      "RSSSF: African Nations Cup 2025",
      "https://rsssf.org/tables/2025a-det.html"
     ]
    ]
   },
   "copa": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: The World Cup Archive - Total Tables",
      "https://rsssf.org/tables/3002f.html"
     ]
    ]
   },
   "chan": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: African Nations Championship",
      "https://rsssf.org/tables/00allanch.html"
     ],
     [
      "RSSSF: African Nations Championship 2009",
      "https://rsssf.org/tables/09anch.html"
     ],
     [
      "RSSSF: African Nations Championship 2016",
      "https://rsssf.org/tables/2016anch.html"
     ],
     [
      "RSSSF: African Nations Championship 2018",
      "https://rsssf.org/tables/2018anch.html"
     ],
     [
      "RSSSF: African Nations Championship 2020",
      "https://rsssf.org/tables/2020anch.html"
     ],
     [
      "RSSSF: African Nations Championship 2024",
      "https://rsssf.org/tables/2024anch.html"
     ]
    ]
   },
   "canf": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: Africa - Women's Championship (all-time tables)",
      "https://rsssf.org/tablesa/afr-women-allt.html"
     ],
     [
      "RSSSF: Africa - Women's Championship 2018",
      "https://rsssf.org/tablesa/afr-women2018.html"
     ],
     [
      "RSSSF: Africa - Women's Championship 2022",
      "https://rsssf.org/tablesa/afr-women2022.html"
     ],
     [
      "RSSSF: Africa - Women's Championship 2024 (2025)",
      "https://rsssf.org/tablesa/afr-women2025.html"
     ],
     [
      "RSSSF: Africa - Women's Championship 2026",
      "https://rsssf.org/tablesa/afr-women2026.html"
     ]
    ]
   },
   "copaf": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: Women's World Cup",
      "https://rsssf.org/tablesw/women-worldcup.html"
     ],
     [
      "RSSSF: Women's World Cup 2023",
      "https://rsssf.org/tablesw/wwc2023f.html"
     ]
    ]
   }
  },
  "ZIM": {
   "can": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: African Nations Cup All-Time Tables",
      "https://rsssf.org/tables/5700a.html"
     ],
     [
      "RSSSF: African Nations Cup",
      "https://rsssf.org/tablesa/afrchamp.html"
     ],
     [
      "RSSSF: African Nations Cup 2017",
      "https://rsssf.org/tables/2017a.html"
     ],
     [
      "RSSSF: African Nations Cup 2019",
      "https://rsssf.org/tables/2019a.html"
     ],
     [
      "RSSSF: African Nations Cup 2021/22",
      "https://rsssf.org/tables/2021a.html"
     ],
     [
      "RSSSF: African Nations Cup 2025",
      "https://rsssf.org/tables/2025a-det.html"
     ]
    ]
   },
   "copa": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: The World Cup Archive - Total Tables",
      "https://rsssf.org/tables/3002f.html"
     ]
    ]
   },
   "chan": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: African Nations Championship",
      "https://rsssf.org/tables/00allanch.html"
     ],
     [
      "RSSSF: African Nations Championship 2009",
      "https://rsssf.org/tables/09anch.html"
     ],
     [
      "RSSSF: African Nations Championship 2011",
      "https://rsssf.org/tables/2011anch.html"
     ],
     [
      "RSSSF: African Nations Championship 2014",
      "https://rsssf.org/tables/2014anch.html"
     ],
     [
      "RSSSF: African Nations Championship 2016",
      "https://rsssf.org/tables/2016anch.html"
     ],
     [
      "RSSSF: African Nations Championship 2020",
      "https://rsssf.org/tables/2020anch.html"
     ]
    ]
   },
   "canf": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: Africa - Women's Championship (all-time tables)",
      "https://rsssf.org/tablesa/afr-women-allt.html"
     ],
     [
      "RSSSF: Africa - Women's Championship 2016",
      "https://rsssf.org/tablesa/afr-women2016.html"
     ]
    ]
   }
  },
  "CTA": {
   "can": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: African Nations Cup All-Time Tables",
      "https://rsssf.org/tables/5700a.html"
     ],
     [
      "RSSSF: African Nations Cup",
      "https://rsssf.org/tablesa/afrchamp.html"
     ]
    ]
   },
   "copa": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: The World Cup Archive - Total Tables",
      "https://rsssf.org/tables/3002f.html"
     ]
    ]
   },
   "chan": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: African Nations Championship",
      "https://rsssf.org/tables/00allanch.html"
     ],
     [
      "RSSSF: African Nations Championship 2024",
      "https://rsssf.org/tables/2024anch.html"
     ]
    ]
   }
  },
  "CHA": {
   "can": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: African Nations Cup All-Time Tables",
      "https://rsssf.org/tables/5700a.html"
     ],
     [
      "RSSSF: African Nations Cup",
      "https://rsssf.org/tablesa/afrchamp.html"
     ]
    ]
   },
   "copa": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: The World Cup Archive - Total Tables",
      "https://rsssf.org/tables/3002f.html"
     ]
    ]
   }
  },
  "DJI": {
   "can": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: African Nations Cup All-Time Tables",
      "https://rsssf.org/tables/5700a.html"
     ],
     [
      "RSSSF: African Nations Cup",
      "https://rsssf.org/tablesa/afrchamp.html"
     ]
    ]
   },
   "copa": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: The World Cup Archive - Total Tables",
      "https://rsssf.org/tables/3002f.html"
     ]
    ]
   }
  },
  "ERI": {
   "can": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: African Nations Cup All-Time Tables",
      "https://rsssf.org/tables/5700a.html"
     ],
     [
      "RSSSF: African Nations Cup",
      "https://rsssf.org/tablesa/afrchamp.html"
     ]
    ]
   },
   "copa": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: The World Cup Archive - Total Tables",
      "https://rsssf.org/tables/3002f.html"
     ]
    ]
   }
  },
  "SWZ": {
   "can": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: African Nations Cup All-Time Tables",
      "https://rsssf.org/tables/5700a.html"
     ],
     [
      "RSSSF: African Nations Cup",
      "https://rsssf.org/tablesa/afrchamp.html"
     ]
    ]
   },
   "copa": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: The World Cup Archive - Total Tables",
      "https://rsssf.org/tables/3002f.html"
     ]
    ]
   }
  },
  "LES": {
   "can": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: African Nations Cup All-Time Tables",
      "https://rsssf.org/tables/5700a.html"
     ],
     [
      "RSSSF: African Nations Cup",
      "https://rsssf.org/tablesa/afrchamp.html"
     ]
    ]
   },
   "copa": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: The World Cup Archive - Total Tables",
      "https://rsssf.org/tables/3002f.html"
     ]
    ]
   }
  },
  "STP": {
   "can": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: African Nations Cup All-Time Tables",
      "https://rsssf.org/tables/5700a.html"
     ],
     [
      "RSSSF: African Nations Cup",
      "https://rsssf.org/tablesa/afrchamp.html"
     ]
    ]
   },
   "copa": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: The World Cup Archive - Total Tables",
      "https://rsssf.org/tables/3002f.html"
     ]
    ]
   }
  },
  "SEY": {
   "can": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: African Nations Cup All-Time Tables",
      "https://rsssf.org/tables/5700a.html"
     ],
     [
      "RSSSF: African Nations Cup",
      "https://rsssf.org/tablesa/afrchamp.html"
     ]
    ]
   },
   "copa": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: The World Cup Archive - Total Tables",
      "https://rsssf.org/tables/3002f.html"
     ]
    ]
   }
  },
  "SOM": {
   "can": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: African Nations Cup All-Time Tables",
      "https://rsssf.org/tables/5700a.html"
     ],
     [
      "RSSSF: African Nations Cup",
      "https://rsssf.org/tablesa/afrchamp.html"
     ]
    ]
   },
   "copa": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: The World Cup Archive - Total Tables",
      "https://rsssf.org/tables/3002f.html"
     ]
    ]
   }
  },
  "SSD": {
   "can": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: African Nations Cup All-Time Tables",
      "https://rsssf.org/tables/5700a.html"
     ],
     [
      "RSSSF: African Nations Cup",
      "https://rsssf.org/tablesa/afrchamp.html"
     ]
    ]
   },
   "copa": {
    "ok": [
     "particip",
     "titulos",
     "melhor",
     "fases"
    ],
    "falta": [
     "elim"
    ],
    "fontes": [
     [
      "RSSSF: The World Cup Archive - Total Tables",
      "https://rsssf.org/tables/3002f.html"
     ]
    ]
   }
  }
 },
 "destaques": {
  "ALG": {
   "can": {
    "art": {
     "ok": [],
     "falta": [
      "gols",
      "jogos"
     ]
    },
    "premios": [
     "art"
    ],
    "fontes": [
     [
      "RSSSF: African Nations Cup - Topscorers",
      "https://rsssf.org/tablesa/afrtops.html"
     ]
    ]
   },
   "chan": {
    "premios": [],
    "fontes": []
   }
  },
  "EGY": {
   "can": {
    "art": {
     "ok": [],
     "falta": [
      "gols",
      "jogos"
     ]
    },
    "premios": [
     "art"
    ],
    "fontes": [
     [
      "RSSSF: African Nations Cup - Topscorers",
      "https://rsssf.org/tablesa/afrtops.html"
     ]
    ]
   }
  },
  "LBA": {
   "can": {
    "art": {
     "ok": [],
     "falta": [
      "gols",
      "jogos"
     ]
    },
    "premios": [
     "art"
    ],
    "fontes": [
     [
      "RSSSF: African Nations Cup - Topscorers",
      "https://rsssf.org/tablesa/afrtops.html"
     ]
    ]
   }
  },
  "MAR": {
   "can": {
    "art": {
     "ok": [],
     "falta": [
      "gols",
      "jogos"
     ]
    },
    "premios": [
     "art"
    ],
    "fontes": [
     [
      "RSSSF: African Nations Cup - Topscorers",
      "https://rsssf.org/tablesa/afrtops.html"
     ]
    ]
   },
   "chan": {
    "premios": [],
    "fontes": []
   },
   "canf": {
    "premios": [
     [
      2024,
      "art"
     ]
    ],
    "fontes": [
     [
      "CAF: CAF Awards 2025",
      "https://www.cafonline.com/news/achraf-hakimi-ghizlane-chebbak-lead-morocco-s-golden-night-at-caf-awards-2025/"
     ],
     [
      "Flashscore: Hakimi wins Player of the Year at CAF Awards 2025",
      "https://www.flashscore.com/news/paris-saint-germain-s-achraf-hakimi-wins-player-of-the-year-at-caf-awards-2025/bZOvqsPP"
     ]
    ]
   }
  },
  "TUN": {
   "can": {
    "art": {
     "ok": [],
     "falta": [
      "gols",
      "jogos"
     ]
    },
    "premios": [
     "art"
    ],
    "fontes": [
     [
      "RSSSF: African Nations Cup - Topscorers",
      "https://rsssf.org/tablesa/afrtops.html"
     ]
    ]
   },
   "chan": {
    "premios": [],
    "fontes": []
   }
  },
  "BFA": {
   "can": {
    "art": {
     "ok": [],
     "falta": [
      "gols",
      "jogos"
     ]
    },
    "premios": [
     "art"
    ],
    "fontes": [
     [
      "RSSSF: African Nations Cup - Topscorers",
      "https://rsssf.org/tablesa/afrtops.html"
     ]
    ]
   }
  },
  "CPV": {
   "copa": {
    "art": {
     "ok": [],
     "falta": [
      "gols",
      "jogos"
     ]
    },
    "premios": [],
    "fontes": []
   }
  },
  "GHA": {
   "can": {
    "art": {
     "ok": [],
     "falta": [
      "gols",
      "jogos"
     ]
    },
    "premios": [
     "art"
    ],
    "fontes": [
     [
      "RSSSF: African Nations Cup - Topscorers",
      "https://rsssf.org/tablesa/afrtops.html"
     ]
    ]
   },
   "copa": {
    "art": {
     "ok": [],
     "falta": [
      "gols",
      "jogos"
     ]
    },
    "premios": [],
    "fontes": []
   }
  },
  "GUI": {
   "can": {
    "art": {
     "ok": [],
     "falta": [
      "gols",
      "jogos"
     ]
    },
    "premios": [
     "art"
    ],
    "fontes": [
     [
      "RSSSF: African Nations Cup - Topscorers",
      "https://rsssf.org/tablesa/afrtops.html"
     ]
    ]
   }
  },
  "MLI": {
   "can": {
    "art": {
     "ok": [],
     "falta": [
      "gols",
      "jogos"
     ]
    },
    "premios": [
     "art"
    ],
    "fontes": [
     [
      "RSSSF: African Nations Cup - Topscorers",
      "https://rsssf.org/tablesa/afrtops.html"
     ]
    ]
   }
  },
  "NGA": {
   "can": {
    "art": {
     "ok": [],
     "falta": [
      "gols",
      "jogos"
     ]
    },
    "premios": [
     "art"
    ],
    "fontes": [
     [
      "RSSSF: African Nations Cup - Topscorers",
      "https://rsssf.org/tablesa/afrtops.html"
     ]
    ]
   },
   "copa": {
    "art": {
     "ok": [],
     "falta": [
      "gols",
      "jogos"
     ]
    },
    "premios": [],
    "fontes": []
   },
   "chan": {
    "premios": [],
    "fontes": []
   },
   "canf": {
    "premios": [
     [
      2004,
      "art"
     ]
    ],
    "fontes": [
     [
      "RSSSF: Africa - Women's Championship 2004",
      "https://rsssf.org/tablesa/afr-women04.html"
     ]
    ]
   }
  },
  "SEN": {
   "can": {
    "art": {
     "ok": [],
     "falta": [
      "gols",
      "jogos"
     ]
    },
    "premios": [
     "art"
    ],
    "fontes": [
     [
      "RSSSF: African Nations Cup - Topscorers",
      "https://rsssf.org/tablesa/afrtops.html"
     ]
    ]
   },
   "copa": {
    "art": {
     "ok": [],
     "falta": [
      "gols",
      "jogos"
     ]
    },
    "premios": [],
    "fontes": []
   }
  },
  "CMR": {
   "can": {
    "art": {
     "ok": [],
     "falta": [
      "gols",
      "jogos"
     ]
    },
    "premios": [
     "art"
    ],
    "fontes": [
     [
      "RSSSF: African Nations Cup - Topscorers",
      "https://rsssf.org/tablesa/afrtops.html"
     ]
    ]
   },
   "copa": {
    "art": {
     "ok": [],
     "falta": [
      "gols",
      "jogos"
     ]
    },
    "premios": [],
    "fontes": []
   },
   "canf": {
    "premios": [],
    "fontes": []
   }
  },
  "CGO": {
   "can": {
    "art": {
     "ok": [],
     "falta": [
      "gols",
      "jogos"
     ]
    },
    "premios": [
     "art"
    ],
    "fontes": [
     [
      "RSSSF: African Nations Cup - Topscorers",
      "https://rsssf.org/tablesa/afrtops.html"
     ]
    ]
   }
  },
  "COD": {
   "can": {
    "art": {
     "ok": [],
     "falta": [
      "gols",
      "jogos"
     ]
    },
    "premios": [
     "art"
    ],
    "fontes": [
     [
      "RSSSF: African Nations Cup - Topscorers",
      "https://rsssf.org/tablesa/afrtops.html"
     ]
    ]
   },
   "chan": {
    "premios": [],
    "fontes": []
   }
  },
  "EQG": {
   "can": {
    "art": {
     "ok": [],
     "falta": [
      "gols",
      "jogos"
     ]
    },
    "premios": [
     "art"
    ],
    "fontes": [
     [
      "RSSSF: African Nations Cup - Topscorers",
      "https://rsssf.org/tablesa/afrtops.html"
     ]
    ]
   },
   "canf": {
    "premios": [],
    "fontes": []
   },
   "copaf": {
    "premios": [],
    "fontes": []
   }
  },
  "GAB": {
   "can": {
    "art": {
     "ok": [],
     "falta": [
      "gols",
      "jogos"
     ]
    },
    "premios": [
     "art"
    ],
    "fontes": [
     [
      "RSSSF: African Nations Cup - Topscorers",
      "https://rsssf.org/tablesa/afrtops.html"
     ]
    ]
   }
  },
  "ETH": {
   "can": {
    "art": {
     "ok": [],
     "falta": [
      "gols",
      "jogos"
     ]
    },
    "premios": [
     "art"
    ],
    "fontes": [
     [
      "RSSSF: African Nations Cup - Topscorers",
      "https://rsssf.org/tablesa/afrtops.html"
     ]
    ]
   }
  },
  "SDN": {
   "chan": {
    "premios": [],
    "fontes": []
   }
  },
  "UGA": {
   "can": {
    "art": {
     "ok": [],
     "falta": [
      "gols",
      "jogos"
     ]
    },
    "premios": [
     "art"
    ],
    "fontes": [
     [
      "RSSSF: African Nations Cup - Topscorers",
      "https://rsssf.org/tablesa/afrtops.html"
     ]
    ]
   }
  },
  "ANG": {
   "can": {
    "art": {
     "ok": [],
     "falta": [
      "gols",
      "jogos"
     ]
    },
    "premios": [
     "art"
    ],
    "fontes": [
     [
      "RSSSF: African Nations Cup - Topscorers",
      "https://rsssf.org/tablesa/afrtops.html"
     ]
    ]
   }
  },
  "RSA": {
   "can": {
    "art": {
     "ok": [],
     "falta": [
      "gols",
      "jogos"
     ]
    },
    "premios": [
     "art"
    ],
    "fontes": [
     [
      "RSSSF: African Nations Cup - Topscorers",
      "https://rsssf.org/tablesa/afrtops.html"
     ]
    ]
   },
   "chan": {
    "premios": [],
    "fontes": []
   },
   "canf": {
    "premios": [],
    "fontes": []
   }
  },
  "ZAM": {
   "can": {
    "art": {
     "ok": [],
     "falta": [
      "gols",
      "jogos"
     ]
    },
    "premios": [
     "art"
    ],
    "fontes": [
     [
      "RSSSF: African Nations Cup - Topscorers",
      "https://rsssf.org/tablesa/afrtops.html"
     ]
    ]
   },
   "chan": {
    "premios": [],
    "fontes": []
   }
  },
  "CIV": {
   "can": {
    "art": {
     "ok": [
      "gols"
     ],
     "falta": [
      "jogos"
     ]
    },
    "premios": true,
    "fontes": [
     [
      "RSSSF: African Nations Cup - Topscorers",
      "https://rsssf.org/tablesa/afrtops.html"
     ],
     [
      "Goal: All-time AFCON top scorers",
      "https://www.goal.com/en-ca/lists/all-time-afcon-top-scorers/blt7c9bf8231d169c11"
     ],
     [
      "allAfrica: Africa Cup of Nations Pantheon of Heroes",
      "https://allafrica.com/stories/201701210224.html"
     ]
    ]
   }
  }
 }
};
