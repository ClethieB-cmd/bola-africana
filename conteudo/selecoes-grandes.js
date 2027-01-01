/* GRANDES NOMES DE CADA SELEÇÃO (página de cada país, build-paises.js).
   De 3 a 6 cartões por seleção quando há feitos confirmados: nome, posição (GK, DF, MF, FW), anos na seleção e um
   feito confirmado em duas fontes. Quando há menos de três feitos confirmados, a página mostra só os que há; sem
   nenhum, mostra "Ainda sem informações". Nenhum nome ou dado da Costa do Marfim foi copiado para outro país.
   Feitos usados (duas fontes cada): Jogador Africano do Ano da CAF e da France Football (RSSSF e Wikipédia; 2025 e
   2026 na CAF), Jogadora Africana do Ano da CAF (RSSSF, Wikipédia e CAF), maior artilheiro e recordista de jogos da
   seleção, segundo maior artilheiro e marca de 100 jogos (RSSSF e Wikipédia, com o número só quando as duas batem),
   artilheiro da CAN numa edição (RSSSF e Wikipédia). Consultados em 31/12/2026 e 01/01/2027.
   anos: anos na seleção; anosUma: true quando só uma fonte traz os anos ou as duas divergem (a página marca "uma
   fonte"); null quando nenhuma traz. pos: posição pela Wikipédia (uma fonte); null quando não há.
   foto: só imagem do Wikimedia Commons ou autorizada, com licença verificada: { src, autor, licenca, link }.
   Sem foto permitida, a página mostra uma silhueta; nenhum rosto é gerado por IA.
   Na Costa do Marfim, a ordem começa por Didier Drogba, Yaya Touré e Laurent Pokou, como pedido. */
"use strict";

module.exports = {
  consultado: "2027-01-01",
  paises: {
   "CIV": {
    "masc": [
     {
      "nome": "Didier Drogba",
      "pos": "FW",
      "anos": "2002–2014",
      "feito": {
       "pt": "Maior artilheiro da história da seleção, com 65 gols em 105 jogos.",
       "fr": "Meilleur buteur de l'histoire de la sélection, avec 65 buts en 105 matchs.",
       "en": "The national team's all-time top scorer, with 65 goals in 105 games.",
       "ar": "الهداف التاريخي للمنتخب برصيد 65 هدفاً في 105 مباريات."
      },
      "fontes": [
       [
        "RSSSF",
        "https://rsssf.org/miscellaneous/drogba-intlg.html"
       ],
       [
        "Wikipedia",
        "https://en.wikipedia.org/wiki/Didier_Drogba"
       ]
      ]
     },
     {
      "nome": "Yaya Touré",
      "pos": "MF",
      "anos": "2004–2015",
      "feito": {
       "pt": "Eleito Jogador Africano do Ano pela CAF quatro vezes seguidas, de 2011 a 2014.",
       "fr": "Élu Joueur africain de l'année par la CAF quatre fois de suite, de 2011 à 2014.",
       "en": "Named CAF African Player of the Year four years in a row, from 2011 to 2014.",
       "ar": "اختاره الاتحاد الأفريقي أفضل لاعب أفريقي أربع مرات متتالية، من 2011 إلى 2014."
      },
      "fontes": [
       [
        "Reuters (SBS)",
        "https://www.sbs.com.au/news/article/toure-wins-african-footballer-of-the-year-award/hq80mu9aa"
       ],
       [
        "Guinness World Records",
        "https://www.guinnessworldrecords.com/world-records/83729-most-african-footballer-of-the-year-awards"
       ]
      ]
     },
     {
      "nome": "Laurent Pokou",
      "pos": "FW",
      "anos": "1967–1980",
      "feito": {
       "pt": "Recorde de gols num só jogo da CAN: cinco, contra a Etiópia, em 1970.",
       "fr": "Record de buts en un seul match de CAN : cinq, contre l'Éthiopie, en 1970.",
       "en": "Record for goals in a single AFCON match: five, against Ethiopia, in 1970.",
       "ar": "صاحب الرقم القياسي لأكثر الأهداف في مباراة واحدة بكأس أمم أفريقيا: خمسة أهداف أمام إثيوبيا عام 1970."
      },
      "fontes": [
       [
        "Guinness World Records",
        "https://www.guinnessworldrecords.com/world-records/769853-most-goals-scored-in-a-football-soccer-africa-cup-of-nations-game-by-an-individ"
       ],
       [
        "Goal",
        "https://www.goal.com/en-ca/lists/all-time-afcon-top-scorers/blt7c9bf8231d169c11"
       ],
       [
        "RSSSF",
        "https://rsssf.org/miscellaneous/pokou-intlg.html"
       ]
      ]
     },
     {
      "nome": "Sébastien Haller",
      "pos": "FW",
      "anos": "2020–",
      "feito": {
       "pt": "Fez o gol do título na final da CAN 2023, na vitória por 2 a 1 sobre a Nigéria.",
       "fr": "Auteur du but du titre en finale de la CAN 2023, victoire 2-1 contre le Nigeria.",
       "en": "Scored the title-winning goal in the AFCON 2023 final, a 2-1 win over Nigeria.",
       "ar": "سجل هدف اللقب في نهائي كأس أمم أفريقيا 2023، في الفوز على نيجيريا 2-1."
      },
      "fontes": [
       [
        "ESPN",
        "https://www.espn.com/soccer/report/_/gameId/698616"
       ],
       [
        "Sky Sports",
        "https://www.skysports.com/football/nigeria-vs-ivory-coast/report/500698"
       ],
       [
        "FFF",
        "https://www.fff.fr/equipe-nationale/joueur/8969-haller-sebastien/fiche.html"
       ]
      ]
     }
    ],
    "fem": [
     {
      "nome": "Ange N'Guessan",
      "pos": "FW",
      "anos": null,
      "feito": {
       "pt": "Marcou dois dos três gols da seleção na Copa do Mundo Feminina de 2015, a primeira da Costa do Marfim.",
       "fr": "Auteure de deux des trois buts de la sélection à la Coupe du monde féminine 2015, la première de la Côte d'Ivoire.",
       "en": "Scored two of the team's three goals at the 2015 Women's World Cup, Ivory Coast's first.",
       "ar": "سجلت هدفين من أهداف المنتخب الثلاثة في كأس العالم للسيدات 2015، الأولى لكوت ديفوار."
      },
      "fontes": [
       [
        "ESPN: Ivory Coast v Thailand",
        "https://global.espn.com/football/match/_/gameId/410226/thailand-ivory-coast"
       ],
       [
        "ESPN: Ivory Coast v Norway",
        "https://global.espn.com/football/match/_/gameId/410212/norway-ivory-coast"
       ],
       [
        "Wikipedia",
        "https://en.wikipedia.org/wiki/Ivory_Coast_at_the_FIFA_Women%27s_World_Cup"
       ]
      ]
     },
     {
      "nome": "Ida Guehai",
      "pos": "MF",
      "anos": null,
      "feito": {
       "pt": "Fez o gol da vitória por 1 a 0 sobre a África do Sul no 3º lugar da CAN Feminina de 2014, que levou a seleção à primeira Copa do Mundo.",
       "fr": "Auteure du but de la victoire 1-0 contre l'Afrique du Sud pour la 3e place de la CAN féminine 2014, qui a qualifié la sélection pour sa première Coupe du monde.",
       "en": "Scored the winner in a 1-0 victory over South Africa in the 2014 Women's AFCON third-place match, which sent the team to its first World Cup.",
       "ar": "سجلت هدف الفوز 1-0 على جنوب أفريقيا في مباراة المركز الثالث بكأس أمم أفريقيا للسيدات 2014، فتأهل المنتخب إلى أول كأس عالم."
      },
      "fontes": [
       [
        "RSSSF",
        "https://rsssf.org/tablesa/afr-women2014.html"
       ],
       [
        "Sport24",
        "https://www.sport24.co.za/Soccer/International/Banyana-miss-out-on-WC-spot-20141025"
       ]
      ]
     },
     {
      "nome": "Josée Nahi",
      "pos": "FW",
      "anos": null,
      "feito": {
       "pt": "Marcou contra a Tailândia na Copa do Mundo Feminina de 2015.",
       "fr": "Buteuse contre la Thaïlande à la Coupe du monde féminine 2015.",
       "en": "Scored against Thailand at the 2015 Women's World Cup.",
       "ar": "سجلت في مرمى تايلاند في كأس العالم للسيدات 2015."
      },
      "fontes": [
       [
        "ESPN",
        "https://global.espn.com/football/match/_/gameId/410226/thailand-ivory-coast"
       ],
       [
        "FIFA+",
        "https://www.plus.fifa.com/en/content/47daac66-3c61-4b37-ae2f-33f819db5254"
       ]
      ]
     }
    ]
   },
   "ALG": {
    "masc": [
     {
      "nome": "Riyad Mahrez",
      "pos": "FW",
      "anos": "2014–2026",
      "feito": {
       "pt": "Eleito Jogador Africano do Ano pela CAF em 2016.",
       "fr": "Élu Joueur africain de l'année par la CAF en 2016.",
       "en": "Named CAF African Player of the Year in 2016.",
       "ar": "اختاره الاتحاد الأفريقي أفضل لاعب أفريقي في 2016."
      },
      "fontes": [
       [
        "RSSSF: African Player of the Year",
        "https://www.rsssf.org/miscellaneous/afr-poy.html"
       ],
       [
        "Wikipedia: African Footballer of the Year",
        "https://en.wikipedia.org/wiki/African_Footballer_of_the_Year"
       ],
       [
        "Wikipedia: Riyad Mahrez",
        "https://en.wikipedia.org/wiki/Riyad_Mahrez"
       ]
      ]
     },
     {
      "nome": "Lakhdar Belloumi",
      "pos": "MF",
      "anos": "1978–1989",
      "feito": {
       "pt": "Eleito Jogador Africano do Ano pela revista France Football em 1981.",
       "fr": "Élu Ballon d'or africain de France Football en 1981.",
       "en": "Named France Football African Footballer of the Year in 1981.",
       "ar": "اختارته مجلة فرانس فوتبول أفضل لاعب أفريقي في 1981."
      },
      "fontes": [
       [
        "RSSSF: African Player of the Year",
        "https://www.rsssf.org/miscellaneous/afr-poy.html"
       ],
       [
        "Wikipedia: African Footballer of the Year",
        "https://en.wikipedia.org/wiki/African_Footballer_of_the_Year"
       ],
       [
        "Wikipedia: Lakhdar Belloumi",
        "https://en.wikipedia.org/wiki/Lakhdar_Belloumi"
       ]
      ]
     },
     {
      "nome": "Rabah Madjer",
      "pos": "FW",
      "anos": "1978–1992",
      "feito": {
       "pt": "Eleito Jogador Africano do Ano pela revista France Football em 1987.",
       "fr": "Élu Ballon d'or africain de France Football en 1987.",
       "en": "Named France Football African Footballer of the Year in 1987.",
       "ar": "اختارته مجلة فرانس فوتبول أفضل لاعب أفريقي في 1987."
      },
      "fontes": [
       [
        "RSSSF: African Player of the Year",
        "https://www.rsssf.org/miscellaneous/afr-poy.html"
       ],
       [
        "Wikipedia: African Footballer of the Year",
        "https://en.wikipedia.org/wiki/African_Footballer_of_the_Year"
       ],
       [
        "Wikipedia: Rabah Madjer",
        "https://en.wikipedia.org/wiki/Rabah_Madjer"
       ]
      ]
     },
     {
      "nome": "Islam Slimani",
      "pos": "FW",
      "anos": "2012–2025",
      "feito": {
       "pt": "Maior artilheiro da história da seleção, com 46 gols.",
       "fr": "Meilleur buteur de l'histoire de la sélection, avec 46 buts.",
       "en": "The national team's all-time top scorer, with 46 goals.",
       "ar": "الهداف التاريخي للمنتخب برصيد 46 هدفاً."
      },
      "fontes": [
       [
        "RSSSF: Record International Players",
        "https://www.rsssf.org/miscellaneous/alg-recintlp.html"
       ],
       [
        "Wikipedia: Algeria national football team",
        "https://en.wikipedia.org/wiki/Algeria_national_football_team"
       ],
       [
        "Wikipedia: Islam Slimani",
        "https://en.wikipedia.org/wiki/Islam_Slimani"
       ]
      ]
     },
     {
      "nome": "Aïssa Mandi",
      "pos": "DF",
      "anos": "2014–2026",
      "feito": {
       "pt": "Recordista de jogos pela seleção, com 123 partidas.",
       "fr": "Recordman des sélections, avec 123 matchs.",
       "en": "The national team's most-capped player, with 123 caps.",
       "ar": "صاحب الرقم القياسي في عدد المباريات الدولية مع المنتخب برصيد 123 مباراة."
      },
      "fontes": [
       [
        "RSSSF: Record International Players",
        "https://www.rsssf.org/miscellaneous/alg-recintlp.html"
       ],
       [
        "Wikipedia: Algeria national football team",
        "https://en.wikipedia.org/wiki/Algeria_national_football_team"
       ],
       [
        "Wikipedia: Aïssa Mandi",
        "https://en.wikipedia.org/wiki/A%C3%AFssa_Mandi"
       ]
      ]
     },
     {
      "nome": "Djamel Menad",
      "pos": "FW",
      "anos": "1980–1995",
      "feito": {
       "pt": "Artilheiro da CAN de 1990, com 4 gols.",
       "fr": "Meilleur buteur de la CAN 1990, avec 4 buts.",
       "en": "Top scorer at the 1990 Africa Cup of Nations, with 4 goals.",
       "ar": "هداف كأس أمم أفريقيا 1990 برصيد 4 أهداف."
      },
      "fontes": [
       [
        "RSSSF: African Nations Cup - Topscorers",
        "https://www.rsssf.org/tablesa/afrtops.html"
       ],
       [
        "Wikipedia: Africa Cup of Nations records and statistics",
        "https://en.wikipedia.org/wiki/Africa_Cup_of_Nations_records_and_statistics"
       ],
       [
        "Wikipedia: Djamel Menad",
        "https://en.wikipedia.org/wiki/Djamel_Menad"
       ]
      ]
     }
    ],
    "fem": []
   },
   "EGY": {
    "masc": [
     {
      "nome": "Mohamed Salah",
      "pos": "FW",
      "anos": "2011–",
      "feito": {
       "pt": "Eleito Jogador Africano do Ano pela CAF em 2017 e 2018.",
       "fr": "Élu Joueur africain de l'année par la CAF en 2017 et 2018.",
       "en": "Named CAF African Player of the Year in 2017 and 2018.",
       "ar": "اختاره الاتحاد الأفريقي أفضل لاعب أفريقي في 2017 و2018."
      },
      "fontes": [
       [
        "RSSSF: African Player of the Year",
        "https://www.rsssf.org/miscellaneous/afr-poy.html"
       ],
       [
        "Wikipedia: African Footballer of the Year",
        "https://en.wikipedia.org/wiki/African_Footballer_of_the_Year"
       ],
       [
        "Wikipedia: Mohamed Salah",
        "https://en.wikipedia.org/wiki/Mohamed_Salah"
       ]
      ]
     },
     {
      "nome": "Mahmoud El Khatib",
      "pos": "FW",
      "anos": "1974–1986",
      "feito": {
       "pt": "Eleito Jogador Africano do Ano pela revista France Football em 1983.",
       "fr": "Élu Ballon d'or africain de France Football en 1983.",
       "en": "Named France Football African Footballer of the Year in 1983.",
       "ar": "اختارته مجلة فرانس فوتبول أفضل لاعب أفريقي في 1983."
      },
      "fontes": [
       [
        "RSSSF: African Player of the Year",
        "https://www.rsssf.org/miscellaneous/afr-poy.html"
       ],
       [
        "Wikipedia: African Footballer of the Year",
        "https://en.wikipedia.org/wiki/African_Footballer_of_the_Year"
       ],
       [
        "Wikipedia: Mahmoud El Khatib",
        "https://en.wikipedia.org/wiki/Mahmoud_El_Khatib"
       ]
      ],
      "anosUma": true
     },
     {
      "nome": "Hossam Hassan",
      "pos": "FW",
      "anos": "1985–2006",
      "feito": {
       "pt": "Um dos artilheiros da CAN de 1998, com 7 gols.",
       "fr": "Co-meilleur buteur de la CAN 1998, avec 7 buts.",
       "en": "Joint top scorer at the 1998 Africa Cup of Nations, with 7 goals.",
       "ar": "أحد هدافي كأس أمم أفريقيا 1998 برصيد 7 أهداف."
      },
      "fontes": [
       [
        "RSSSF: African Nations Cup - Topscorers",
        "https://www.rsssf.org/tablesa/afrtops.html"
       ],
       [
        "Wikipedia: Africa Cup of Nations records and statistics",
        "https://en.wikipedia.org/wiki/Africa_Cup_of_Nations_records_and_statistics"
       ],
       [
        "Wikipedia: Hossam Hassan",
        "https://en.wikipedia.org/wiki/Hossam_Hassan"
       ]
      ]
     },
     {
      "nome": "Ahmed Hassan",
      "pos": "MF",
      "anos": "1995–2012",
      "feito": {
       "pt": "Recordista de jogos pela seleção, com 184 partidas.",
       "fr": "Recordman des sélections, avec 184 matchs.",
       "en": "The national team's most-capped player, with 184 caps.",
       "ar": "صاحب الرقم القياسي في عدد المباريات الدولية مع المنتخب برصيد 184 مباراة."
      },
      "fontes": [
       [
        "RSSSF: Record International Players",
        "https://www.rsssf.org/miscellaneous/egy-recintlp.html"
       ],
       [
        "Wikipedia: Egypt national football team",
        "https://en.wikipedia.org/wiki/Egypt_national_football_team"
       ],
       [
        "Wikipedia: Ahmed Hassan",
        "https://en.wikipedia.org/wiki/Ahmed_Hassan_(footballer,_born_1975)"
       ]
      ]
     },
     {
      "nome": "Hassan El-Shazly",
      "pos": "MF",
      "anos": "1961–1975",
      "feito": {
       "pt": "Artilheiro da CAN de 1963, com 6 gols.",
       "fr": "Meilleur buteur de la CAN 1963, avec 6 buts.",
       "en": "Top scorer at the 1963 Africa Cup of Nations, with 6 goals.",
       "ar": "هداف كأس أمم أفريقيا 1963 برصيد 6 أهداف."
      },
      "fontes": [
       [
        "RSSSF: African Nations Cup - Topscorers",
        "https://www.rsssf.org/tablesa/afrtops.html"
       ],
       [
        "Wikipedia: Africa Cup of Nations records and statistics",
        "https://en.wikipedia.org/wiki/Africa_Cup_of_Nations_records_and_statistics"
       ],
       [
        "Wikipedia: Hassan El-Shazly",
        "https://en.wikipedia.org/wiki/Hassan_El-Shazly"
       ]
      ]
     },
     {
      "nome": "Ad-Diba",
      "pos": "FW",
      "anos": "1948–1957",
      "feito": {
       "pt": "Artilheiro da CAN de 1957, com 5 gols.",
       "fr": "Meilleur buteur de la CAN 1957, avec 5 buts.",
       "en": "Top scorer at the 1957 Africa Cup of Nations, with 5 goals.",
       "ar": "هداف كأس أمم أفريقيا 1957 برصيد 5 أهداف."
      },
      "fontes": [
       [
        "RSSSF: African Nations Cup - Topscorers",
        "https://www.rsssf.org/tablesa/afrtops.html"
       ],
       [
        "Wikipedia: Africa Cup of Nations records and statistics",
        "https://en.wikipedia.org/wiki/Africa_Cup_of_Nations_records_and_statistics"
       ],
       [
        "Wikipedia: Ad-Diba",
        "https://en.wikipedia.org/wiki/Ad-Diba"
       ]
      ],
      "anosUma": true
     }
    ],
    "fem": []
   },
   "LBA": {
    "masc": [
     {
      "nome": "Ali Al-Biski",
      "pos": "FW",
      "anos": "1961–1970",
      "feito": {
       "pt": "Maior artilheiro da história da seleção.",
       "fr": "Meilleur buteur de l'histoire de la sélection.",
       "en": "The national team's all-time top scorer.",
       "ar": "الهداف التاريخي للمنتخب."
      },
      "fontes": [
       [
        "RSSSF: Players with 100+ Caps and 30+ International Goals",
        "https://www.rsssf.org/miscellaneous/century.html"
       ],
       [
        "Wikipedia: Libya national football team",
        "https://en.wikipedia.org/wiki/Libya_national_football_team"
       ],
       [
        "Wikipedia: Ali Al-Biski",
        "https://en.wikipedia.org/wiki/Ali_Al-Biski"
       ]
      ]
     },
     {
      "nome": "Ahmed Saad Osman",
      "pos": "FW",
      "anos": "2001–2013",
      "feito": {
       "pt": "Recordista de jogos pela seleção.",
       "fr": "Recordman des sélections.",
       "en": "The national team's most-capped player.",
       "ar": "صاحب الرقم القياسي في عدد المباريات الدولية مع المنتخب."
      },
      "fontes": [
       [
        "RSSSF: Players with 100+ Caps and 30+ International Goals",
        "https://www.rsssf.org/miscellaneous/century.html"
       ],
       [
        "Wikipedia: Libya national football team",
        "https://en.wikipedia.org/wiki/Libya_national_football_team"
       ],
       [
        "Wikipedia: Ahmed Saad Osman",
        "https://en.wikipedia.org/wiki/Ahmed_Saad_Osman"
       ]
      ]
     }
    ],
    "fem": []
   },
   "MAR": {
    "masc": [
     {
      "nome": "Achraf Hakimi",
      "pos": "DF",
      "anos": "2016–",
      "feito": {
       "pt": "Eleito Jogador Africano do Ano pela CAF em 2025 e 2026.",
       "fr": "Élu Joueur africain de l'année par la CAF en 2025 et 2026.",
       "en": "Named CAF African Player of the Year in 2025 and 2026.",
       "ar": "اختاره الاتحاد الأفريقي أفضل لاعب أفريقي في 2025 و2026."
      },
      "fontes": [
       [
        "Wikipedia: African Footballer of the Year",
        "https://en.wikipedia.org/wiki/African_Footballer_of_the_Year"
       ],
       [
        "CAF: CAF Awards 2025",
        "https://www.cafonline.com/news/achraf-hakimi-ghizlane-chebbak-lead-morocco-s-golden-night-at-caf-awards-2025/"
       ],
       [
        "CAF: CAF Awards 2026",
        "https://www.cafonline.com/news/achraf-hakimi-and-temwa-chawinga-crowned-african-players-of-the-year-at-a-star-studded-2026-caf-awards-ceremony-in-lagos/"
       ],
       [
        "Wikipedia: Achraf Hakimi",
        "https://en.wikipedia.org/wiki/Achraf_Hakimi"
       ]
      ]
     },
     {
      "nome": "Ahmed Faras",
      "pos": "FW",
      "anos": "1966–1979",
      "feito": {
       "pt": "Eleito Jogador Africano do Ano pela revista France Football em 1975.",
       "fr": "Élu Ballon d'or africain de France Football en 1975.",
       "en": "Named France Football African Footballer of the Year in 1975.",
       "ar": "اختارته مجلة فرانس فوتبول أفضل لاعب أفريقي في 1975."
      },
      "fontes": [
       [
        "RSSSF: African Player of the Year",
        "https://www.rsssf.org/miscellaneous/afr-poy.html"
       ],
       [
        "Wikipedia: African Footballer of the Year",
        "https://en.wikipedia.org/wiki/African_Footballer_of_the_Year"
       ],
       [
        "Wikipedia: Ahmed Faras",
        "https://en.wikipedia.org/wiki/Ahmed_Faras"
       ]
      ]
     },
     {
      "nome": "Mustapha Hadji",
      "pos": "MF",
      "anos": "1993–2002",
      "feito": {
       "pt": "Eleito Jogador Africano do Ano pela CAF em 1998.",
       "fr": "Élu Joueur africain de l'année par la CAF en 1998.",
       "en": "Named CAF African Player of the Year in 1998.",
       "ar": "اختاره الاتحاد الأفريقي أفضل لاعب أفريقي في 1998."
      },
      "fontes": [
       [
        "RSSSF: African Player of the Year",
        "https://www.rsssf.org/miscellaneous/afr-poy.html"
       ],
       [
        "Wikipedia: African Footballer of the Year",
        "https://en.wikipedia.org/wiki/African_Footballer_of_the_Year"
       ],
       [
        "Wikipedia: Mustapha Hadji",
        "https://en.wikipedia.org/wiki/Mustapha_Hadji"
       ]
      ]
     },
     {
      "nome": "Mohamed Timoumi",
      "pos": "MF",
      "anos": "1979–1990",
      "feito": {
       "pt": "Eleito Jogador Africano do Ano pela revista France Football em 1985.",
       "fr": "Élu Ballon d'or africain de France Football en 1985.",
       "en": "Named France Football African Footballer of the Year in 1985.",
       "ar": "اختارته مجلة فرانس فوتبول أفضل لاعب أفريقي في 1985."
      },
      "fontes": [
       [
        "RSSSF: African Player of the Year",
        "https://www.rsssf.org/miscellaneous/afr-poy.html"
       ],
       [
        "Wikipedia: African Footballer of the Year",
        "https://en.wikipedia.org/wiki/African_Footballer_of_the_Year"
       ],
       [
        "Wikipedia: Mohamed Timoumi",
        "https://en.wikipedia.org/wiki/Mohamed_Timoumi"
       ]
      ]
     },
     {
      "nome": "Ezzaki Badou",
      "pos": "GK",
      "anos": "1979–1992",
      "feito": {
       "pt": "Eleito Jogador Africano do Ano pela revista France Football em 1986.",
       "fr": "Élu Ballon d'or africain de France Football en 1986.",
       "en": "Named France Football African Footballer of the Year in 1986.",
       "ar": "اختارته مجلة فرانس فوتبول أفضل لاعب أفريقي في 1986."
      },
      "fontes": [
       [
        "RSSSF: African Player of the Year",
        "https://www.rsssf.org/miscellaneous/afr-poy.html"
       ],
       [
        "Wikipedia: African Footballer of the Year",
        "https://en.wikipedia.org/wiki/African_Footballer_of_the_Year"
       ],
       [
        "Wikipedia: Ezzaki Badou",
        "https://en.wikipedia.org/wiki/Ezzaki_Badou"
       ]
      ]
     },
     {
      "nome": "Noureddine Naybet",
      "pos": "DF",
      "anos": "1990–2006",
      "feito": {
       "pt": "Recordista de jogos pela seleção, com 115 partidas.",
       "fr": "Recordman des sélections, avec 115 matchs.",
       "en": "The national team's most-capped player, with 115 caps.",
       "ar": "صاحب الرقم القياسي في عدد المباريات الدولية مع المنتخب برصيد 115 مباراة."
      },
      "fontes": [
       [
        "RSSSF: Record International Players",
        "https://www.rsssf.org/miscellaneous/maro-recintlp.html"
       ],
       [
        "Wikipedia: Morocco national football team",
        "https://en.wikipedia.org/wiki/Morocco_national_football_team"
       ],
       [
        "Wikipedia: Noureddine Naybet",
        "https://en.wikipedia.org/wiki/Noureddine_Naybet"
       ]
      ]
     }
    ],
    "fem": [
     {
      "nome": "Ghizlane Chebbak",
      "pos": "FW",
      "anos": "2007–",
      "feito": {
       "pt": "Eleita Jogadora Africana do Ano pela CAF em 2025.",
       "fr": "Élue Joueuse africaine de l'année par la CAF en 2025.",
       "en": "Named CAF African Women's Player of the Year in 2025.",
       "ar": "اختارها الاتحاد الأفريقي أفضل لاعبة أفريقية في 2025."
      },
      "fontes": [
       [
        "Wikipedia: African Women's Footballer of the Year",
        "https://en.wikipedia.org/wiki/African_Women%27s_Footballer_of_the_Year"
       ],
       [
        "CAF: CAF Awards 2025",
        "https://www.cafonline.com/news/achraf-hakimi-ghizlane-chebbak-lead-morocco-s-golden-night-at-caf-awards-2025/"
       ],
       [
        "Wikipedia: Ghizlane Chebbak",
        "https://en.wikipedia.org/wiki/Ghizlane_Chebbak"
       ]
      ],
      "anosUma": true
     }
    ]
   },
   "TUN": {
    "masc": [
     {
      "nome": "Tarak Dhiab",
      "pos": "MF",
      "anos": "1974–1990",
      "feito": {
       "pt": "Eleito Jogador Africano do Ano pela revista France Football em 1977.",
       "fr": "Élu Ballon d'or africain de France Football en 1977.",
       "en": "Named France Football African Footballer of the Year in 1977.",
       "ar": "اختارته مجلة فرانس فوتبول أفضل لاعب أفريقي في 1977."
      },
      "fontes": [
       [
        "RSSSF: African Player of the Year",
        "https://www.rsssf.org/miscellaneous/afr-poy.html"
       ],
       [
        "Wikipedia: African Footballer of the Year",
        "https://en.wikipedia.org/wiki/African_Footballer_of_the_Year"
       ],
       [
        "Wikipedia: Tarak Dhiab",
        "https://en.wikipedia.org/wiki/Tarak_Dhiab"
       ]
      ]
     },
     {
      "nome": "Issam Jemâa",
      "pos": "FW",
      "anos": "2005–2014",
      "feito": {
       "pt": "Maior artilheiro da história da seleção, com 36 gols.",
       "fr": "Meilleur buteur de l'histoire de la sélection, avec 36 buts.",
       "en": "The national team's all-time top scorer, with 36 goals.",
       "ar": "الهداف التاريخي للمنتخب برصيد 36 هدفاً."
      },
      "fontes": [
       [
        "RSSSF: Record International Players",
        "https://www.rsssf.org/miscellaneous/tun-recintlp.html"
       ],
       [
        "Wikipedia: Tunisia national football team",
        "https://en.wikipedia.org/wiki/Tunisia_national_football_team"
       ],
       [
        "Wikipedia: Issam Jemâa",
        "https://en.wikipedia.org/wiki/Issam_Jem%C3%A2a"
       ]
      ]
     },
     {
      "nome": "Francileudo Santos",
      "pos": "FW",
      "anos": "2004–2008",
      "feito": {
       "pt": "Um dos artilheiros da CAN de 2004, com 4 gols.",
       "fr": "Co-meilleur buteur de la CAN 2004, avec 4 buts.",
       "en": "Joint top scorer at the 2004 Africa Cup of Nations, with 4 goals.",
       "ar": "أحد هدافي كأس أمم أفريقيا 2004 برصيد 4 أهداف."
      },
      "fontes": [
       [
        "RSSSF: African Nations Cup - Topscorers",
        "https://www.rsssf.org/tablesa/afrtops.html"
       ],
       [
        "Wikipedia: Africa Cup of Nations records and statistics",
        "https://en.wikipedia.org/wiki/Africa_Cup_of_Nations_records_and_statistics"
       ],
       [
        "Wikipedia: Francileudo Santos",
        "https://en.wikipedia.org/wiki/Francileudo_Santos"
       ]
      ]
     },
     {
      "nome": "Ahmed Akaïchi",
      "pos": "FW",
      "anos": "2010–2018",
      "feito": {
       "pt": "Um dos artilheiros da CAN de 2015, com 3 gols.",
       "fr": "Co-meilleur buteur de la CAN 2015, avec 3 buts.",
       "en": "Joint top scorer at the 2015 Africa Cup of Nations, with 3 goals.",
       "ar": "أحد هدافي كأس أمم أفريقيا 2015 برصيد 3 أهداف."
      },
      "fontes": [
       [
        "RSSSF: African Nations Cup - Topscorers",
        "https://www.rsssf.org/tablesa/afrtops.html"
       ],
       [
        "Wikipedia: Africa Cup of Nations records and statistics",
        "https://en.wikipedia.org/wiki/Africa_Cup_of_Nations_records_and_statistics"
       ],
       [
        "Wikipedia: Ahmed Akaïchi",
        "https://en.wikipedia.org/wiki/Ahmed_Aka%C3%AFchi"
       ]
      ],
      "anosUma": true
     },
     {
      "nome": "Radhi Jaïdi",
      "pos": "DF",
      "anos": "1996–2009",
      "feito": {
       "pt": "Alcançou a marca de 100 jogos pela seleção, com 105 no total.",
       "fr": "A atteint la barre des 100 sélections, avec 105 au total.",
       "en": "Reached 100 caps for the national team, with 105 in total.",
       "ar": "بلغ 100 مباراة دولية مع المنتخب، ومجموع مبارياته 105."
      },
      "fontes": [
       [
        "RSSSF: Record International Players",
        "https://www.rsssf.org/miscellaneous/tun-recintlp.html"
       ],
       [
        "Wikipedia: Tunisia national football team",
        "https://en.wikipedia.org/wiki/Tunisia_national_football_team"
       ],
       [
        "Wikipedia: Radhi Jaïdi",
        "https://en.wikipedia.org/wiki/Radhi_Ja%C3%AFdi"
       ]
      ]
     },
     {
      "nome": "Youssef Msakni",
      "pos": "FW",
      "anos": "2010–2024",
      "feito": {
       "pt": "Alcançou a marca de 100 jogos pela seleção, com 104 no total.",
       "fr": "A atteint la barre des 100 sélections, avec 104 au total.",
       "en": "Reached 100 caps for the national team, with 104 in total.",
       "ar": "بلغ 100 مباراة دولية مع المنتخب، ومجموع مبارياته 104."
      },
      "fontes": [
       [
        "RSSSF: Record International Players",
        "https://www.rsssf.org/miscellaneous/tun-recintlp.html"
       ],
       [
        "Wikipedia: Tunisia national football team",
        "https://en.wikipedia.org/wiki/Tunisia_national_football_team"
       ],
       [
        "Wikipedia: Youssef Msakni",
        "https://en.wikipedia.org/wiki/Youssef_Msakni"
       ]
      ]
     }
    ],
    "fem": []
   },
   "BEN": {
    "masc": [
     {
      "nome": "Stéphane Sessègnon",
      "pos": "MF",
      "anos": "2004–2023",
      "feito": {
       "pt": "Maior artilheiro da história da seleção, com 24 gols.",
       "fr": "Meilleur buteur de l'histoire de la sélection, avec 24 buts.",
       "en": "The national team's all-time top scorer, with 24 goals.",
       "ar": "الهداف التاريخي للمنتخب برصيد 24 هدفاً."
      },
      "fontes": [
       [
        "RSSSF: Record International Players",
        "https://www.rsssf.org/miscellaneous/benin-recintlp.html"
       ],
       [
        "Wikipedia: Benin national football team",
        "https://en.wikipedia.org/wiki/Benin_national_football_team"
       ],
       [
        "Wikipedia: Stéphane Sessègnon",
        "https://en.wikipedia.org/wiki/St%C3%A9phane_Sess%C3%A8gnon"
       ]
      ]
     },
     {
      "nome": "Steve Mounié",
      "pos": "FW",
      "anos": "2015–",
      "feito": {
       "pt": "Segundo maior artilheiro da história da seleção, com 23 gols.",
       "fr": "Deuxième meilleur buteur de l'histoire de la sélection, avec 23 buts.",
       "en": "The national team's second-highest scorer of all time, with 23 goals.",
       "ar": "ثاني أفضل هداف في تاريخ المنتخب برصيد 23 هدفاً."
      },
      "fontes": [
       [
        "RSSSF: Record International Players",
        "https://www.rsssf.org/miscellaneous/benin-recintlp.html"
       ],
       [
        "Wikipedia: Benin national football team",
        "https://en.wikipedia.org/wiki/Benin_national_football_team"
       ],
       [
        "Wikipedia: Steve Mounié",
        "https://en.wikipedia.org/wiki/Steve_Mouni%C3%A9"
       ]
      ]
     }
    ],
    "fem": []
   },
   "BFA": {
    "masc": [
     {
      "nome": "Moumouni Dagano",
      "pos": "FW",
      "anos": "1998–2013",
      "feito": {
       "pt": "Maior artilheiro da história da seleção, com 34 gols.",
       "fr": "Meilleur buteur de l'histoire de la sélection, avec 34 buts.",
       "en": "The national team's all-time top scorer, with 34 goals.",
       "ar": "الهداف التاريخي للمنتخب برصيد 34 هدفاً."
      },
      "fontes": [
       [
        "RSSSF: Record International Players",
        "https://www.rsssf.org/miscellaneous/burk-recintlp.html"
       ],
       [
        "Wikipedia: Burkina Faso national football team",
        "https://en.wikipedia.org/wiki/Burkina_Faso_national_football_team"
       ],
       [
        "Wikipedia: Moumouni Dagano",
        "https://en.wikipedia.org/wiki/Moumouni_Dagano"
       ]
      ]
     },
     {
      "nome": "Charles Kaboré",
      "pos": "MF",
      "anos": "2006–2021",
      "feito": {
       "pt": "Recordista de jogos pela seleção, com 102 partidas.",
       "fr": "Recordman des sélections, avec 102 matchs.",
       "en": "The national team's most-capped player, with 102 caps.",
       "ar": "صاحب الرقم القياسي في عدد المباريات الدولية مع المنتخب برصيد 102 مباراة."
      },
      "fontes": [
       [
        "RSSSF: Record International Players",
        "https://www.rsssf.org/miscellaneous/burk-recintlp.html"
       ],
       [
        "Wikipedia: Burkina Faso national football team",
        "https://en.wikipedia.org/wiki/Burkina_Faso_national_football_team"
       ],
       [
        "Wikipedia: Charles Kaboré",
        "https://en.wikipedia.org/wiki/Charles_Kabor%C3%A9"
       ]
      ]
     },
     {
      "nome": "Aristide Bancé",
      "pos": "FW",
      "anos": "2003–2019",
      "feito": {
       "pt": "Segundo maior artilheiro da história da seleção, com 24 gols.",
       "fr": "Deuxième meilleur buteur de l'histoire de la sélection, avec 24 buts.",
       "en": "The national team's second-highest scorer of all time, with 24 goals.",
       "ar": "ثاني أفضل هداف في تاريخ المنتخب برصيد 24 هدفاً."
      },
      "fontes": [
       [
        "RSSSF: Record International Players",
        "https://www.rsssf.org/miscellaneous/burk-recintlp.html"
       ],
       [
        "Wikipedia: Burkina Faso national football team",
        "https://en.wikipedia.org/wiki/Burkina_Faso_national_football_team"
       ],
       [
        "Wikipedia: Aristide Bancé",
        "https://en.wikipedia.org/wiki/Aristide_Banc%C3%A9"
       ]
      ]
     }
    ],
    "fem": []
   },
   "CPV": {
    "masc": [
     {
      "nome": "Ryan Mendes",
      "pos": "FW",
      "anos": "2010–",
      "feito": {
       "pt": "Maior artilheiro da história da seleção, com 22 gols.",
       "fr": "Meilleur buteur de l'histoire de la sélection, avec 22 buts.",
       "en": "The national team's all-time top scorer, with 22 goals.",
       "ar": "الهداف التاريخي للمنتخب برصيد 22 هدفاً."
      },
      "fontes": [
       [
        "RSSSF: Record International Players",
        "https://www.rsssf.org/miscellaneous/kaapv-recintlp.html"
       ],
       [
        "Wikipedia: Cape Verde national football team",
        "https://en.wikipedia.org/wiki/Cape_Verde_national_football_team"
       ],
       [
        "Wikipedia: Ryan Mendes",
        "https://en.wikipedia.org/wiki/Ryan_Mendes"
       ]
      ]
     },
     {
      "nome": "Héldon Ramos",
      "pos": "MF",
      "anos": "2008–2019",
      "feito": {
       "pt": "Segundo maior artilheiro da história da seleção, com 15 gols.",
       "fr": "Deuxième meilleur buteur de l'histoire de la sélection, avec 15 buts.",
       "en": "The national team's second-highest scorer of all time, with 15 goals.",
       "ar": "ثاني أفضل هداف في تاريخ المنتخب برصيد 15 هدفاً."
      },
      "fontes": [
       [
        "RSSSF: Record International Players",
        "https://www.rsssf.org/miscellaneous/kaapv-recintlp.html"
       ],
       [
        "Wikipedia: Cape Verde national football team",
        "https://en.wikipedia.org/wiki/Cape_Verde_national_football_team"
       ],
       [
        "Wikipedia: Héldon Ramos",
        "https://en.wikipedia.org/wiki/H%C3%A9ldon_Ramos"
       ]
      ]
     }
    ],
    "fem": []
   },
   "GAM": {
    "masc": [
     {
      "nome": "Musa Barrow",
      "pos": "FW",
      "anos": "2018–",
      "feito": {
       "pt": "Maior artilheiro da história da seleção, com 14 gols.",
       "fr": "Meilleur buteur de l'histoire de la sélection, avec 14 buts.",
       "en": "The national team's all-time top scorer, with 14 goals.",
       "ar": "الهداف التاريخي للمنتخب برصيد 14 هدفاً."
      },
      "fontes": [
       [
        "RSSSF: Record International Players",
        "https://www.rsssf.org/miscellaneous/gamb-recintlp.html"
       ],
       [
        "Wikipedia: Gambia national football team",
        "https://en.wikipedia.org/wiki/Gambia_national_football_team"
       ],
       [
        "Wikipedia: Musa Barrow",
        "https://en.wikipedia.org/wiki/Musa_Barrow"
       ]
      ]
     },
     {
      "nome": "Omar Colley",
      "pos": "DF",
      "anos": "2012–",
      "feito": {
       "pt": "Recordista de jogos pela seleção.",
       "fr": "Recordman des sélections.",
       "en": "The national team's most-capped player.",
       "ar": "صاحب الرقم القياسي في عدد المباريات الدولية مع المنتخب."
      },
      "fontes": [
       [
        "RSSSF: Record International Players",
        "https://www.rsssf.org/miscellaneous/gamb-recintlp.html"
       ],
       [
        "Wikipedia: Gambia national football team",
        "https://en.wikipedia.org/wiki/Gambia_national_football_team"
       ],
       [
        "Wikipedia: Omar Colley",
        "https://en.wikipedia.org/wiki/Omar_Colley"
       ]
      ]
     },
     {
      "nome": "Assan Ceesay",
      "pos": "FW",
      "anos": "2013–",
      "feito": {
       "pt": "Segundo maior artilheiro da história da seleção, com 13 gols.",
       "fr": "Deuxième meilleur buteur de l'histoire de la sélection, avec 13 buts.",
       "en": "The national team's second-highest scorer of all time, with 13 goals.",
       "ar": "ثاني أفضل هداف في تاريخ المنتخب برصيد 13 هدفاً."
      },
      "fontes": [
       [
        "RSSSF: Record International Players",
        "https://www.rsssf.org/miscellaneous/gamb-recintlp.html"
       ],
       [
        "Wikipedia: Gambia national football team",
        "https://en.wikipedia.org/wiki/Gambia_national_football_team"
       ],
       [
        "Wikipedia: Assan Ceesay",
        "https://en.wikipedia.org/wiki/Assan_Ceesay"
       ]
      ]
     }
    ],
    "fem": []
   },
   "GHA": {
    "masc": [
     {
      "nome": "Abedi Pele",
      "pos": "MF",
      "anos": "1982–1998",
      "feito": {
       "pt": "Eleito Jogador Africano do Ano pela France Football em 1991, 1992 e 1993 e pela CAF em 1992.",
       "fr": "Élu Joueur africain de l'année par France Football en 1991, 1992 et 1993 et par la CAF en 1992.",
       "en": "Named African Footballer of the Year by France Football in 1991, 1992 and 1993 and by CAF in 1992.",
       "ar": "اختير أفضل لاعب أفريقي من مجلة فرانس فوتبول في 1991، 1992 و1993 ومن الاتحاد الأفريقي في 1992."
      },
      "fontes": [
       [
        "RSSSF: African Player of the Year",
        "https://www.rsssf.org/miscellaneous/afr-poy.html"
       ],
       [
        "Wikipedia: African Footballer of the Year",
        "https://en.wikipedia.org/wiki/African_Footballer_of_the_Year"
       ],
       [
        "Wikipedia: Abedi Pele",
        "https://en.wikipedia.org/wiki/Abedi_Pele"
       ]
      ],
      "anosUma": true
     },
     {
      "nome": "Asamoah Gyan",
      "pos": "FW",
      "anos": "2003–2019",
      "feito": {
       "pt": "Maior artilheiro da história da seleção, com 51 gols.",
       "fr": "Meilleur buteur de l'histoire de la sélection, avec 51 buts.",
       "en": "The national team's all-time top scorer, with 51 goals.",
       "ar": "الهداف التاريخي للمنتخب برصيد 51 هدفاً."
      },
      "fontes": [
       [
        "RSSSF: Record International Players",
        "https://www.rsssf.org/miscellaneous/gha-recintlp.html"
       ],
       [
        "Wikipedia: Ghana national football team",
        "https://en.wikipedia.org/wiki/Ghana_national_football_team"
       ],
       [
        "Wikipedia: Asamoah Gyan",
        "https://en.wikipedia.org/wiki/Asamoah_Gyan"
       ]
      ]
     },
     {
      "nome": "Ibrahim Sunday",
      "pos": "FW",
      "anos": "1968–1972",
      "feito": {
       "pt": "Eleito Jogador Africano do Ano pela revista France Football em 1971.",
       "fr": "Élu Ballon d'or africain de France Football en 1971.",
       "en": "Named France Football African Footballer of the Year in 1971.",
       "ar": "اختارته مجلة فرانس فوتبول أفضل لاعب أفريقي في 1971."
      },
      "fontes": [
       [
        "RSSSF: African Player of the Year",
        "https://www.rsssf.org/miscellaneous/afr-poy.html"
       ],
       [
        "Wikipedia: African Footballer of the Year",
        "https://en.wikipedia.org/wiki/African_Footballer_of_the_Year"
       ],
       [
        "Wikipedia: Ibrahim Sunday",
        "https://en.wikipedia.org/wiki/Ibrahim_Sunday"
       ]
      ]
     },
     {
      "nome": "Karim Abdul Razak",
      "pos": "MF",
      "anos": "1975–1987",
      "feito": {
       "pt": "Eleito Jogador Africano do Ano pela revista France Football em 1978.",
       "fr": "Élu Ballon d'or africain de France Football en 1978.",
       "en": "Named France Football African Footballer of the Year in 1978.",
       "ar": "اختارته مجلة فرانس فوتبول أفضل لاعب أفريقي في 1978."
      },
      "fontes": [
       [
        "RSSSF: African Player of the Year",
        "https://www.rsssf.org/miscellaneous/afr-poy.html"
       ],
       [
        "Wikipedia: African Footballer of the Year",
        "https://en.wikipedia.org/wiki/African_Footballer_of_the_Year"
       ],
       [
        "Wikipedia: Karim Abdul Razak",
        "https://en.wikipedia.org/wiki/Karim_Abdul_Razak"
       ]
      ]
     },
     {
      "nome": "André Ayew",
      "pos": "FW",
      "anos": "2007–",
      "feito": {
       "pt": "Um dos artilheiros da CAN de 2015, com 3 gols.",
       "fr": "Co-meilleur buteur de la CAN 2015, avec 3 buts.",
       "en": "Joint top scorer at the 2015 Africa Cup of Nations, with 3 goals.",
       "ar": "أحد هدافي كأس أمم أفريقيا 2015 برصيد 3 أهداف."
      },
      "fontes": [
       [
        "RSSSF: African Nations Cup - Topscorers",
        "https://www.rsssf.org/tablesa/afrtops.html"
       ],
       [
        "Wikipedia: Africa Cup of Nations records and statistics",
        "https://en.wikipedia.org/wiki/Africa_Cup_of_Nations_records_and_statistics"
       ],
       [
        "Wikipedia: André Ayew",
        "https://en.wikipedia.org/wiki/Andr%C3%A9_Ayew"
       ]
      ]
     },
     {
      "nome": "Jordan Ayew",
      "pos": "FW",
      "anos": "2010–",
      "feito": {
       "pt": "Recordista de jogos pela seleção, com 124 partidas.",
       "fr": "Recordman des sélections, avec 124 matchs.",
       "en": "The national team's most-capped player, with 124 caps.",
       "ar": "صاحب الرقم القياسي في عدد المباريات الدولية مع المنتخب برصيد 124 مباراة."
      },
      "fontes": [
       [
        "RSSSF: Record International Players",
        "https://www.rsssf.org/miscellaneous/gha-recintlp.html"
       ],
       [
        "Wikipedia: Ghana national football team",
        "https://en.wikipedia.org/wiki/Ghana_national_football_team"
       ],
       [
        "Wikipedia: Jordan Ayew",
        "https://en.wikipedia.org/wiki/Jordan_Ayew"
       ]
      ],
      "anosUma": true
     }
    ],
    "fem": [
     {
      "nome": "Alberta Sackey",
      "pos": "FW",
      "anos": "1999–2003",
      "feito": {
       "pt": "Eleita Jogadora Africana do Ano pela CAF em 2002.",
       "fr": "Élue Joueuse africaine de l'année par la CAF en 2002.",
       "en": "Named CAF African Women's Player of the Year in 2002.",
       "ar": "اختارها الاتحاد الأفريقي أفضل لاعبة أفريقية في 2002."
      },
      "fontes": [
       [
        "RSSSF: African Women Player of the Year",
        "https://www.rsssf.org/miscellaneous/afr-wpoy.html"
       ],
       [
        "Wikipedia: African Women's Footballer of the Year",
        "https://en.wikipedia.org/wiki/African_Women%27s_Footballer_of_the_Year"
       ],
       [
        "Wikipedia: Alberta Sackey",
        "https://en.wikipedia.org/wiki/Alberta_Sackey"
       ]
      ],
      "anosUma": true
     },
     {
      "nome": "Adjoa Bayor",
      "pos": "MF",
      "anos": "1997–2011",
      "feito": {
       "pt": "Eleita Jogadora Africana do Ano pela CAF em 2003.",
       "fr": "Élue Joueuse africaine de l'année par la CAF en 2003.",
       "en": "Named CAF African Women's Player of the Year in 2003.",
       "ar": "اختارها الاتحاد الأفريقي أفضل لاعبة أفريقية في 2003."
      },
      "fontes": [
       [
        "RSSSF: African Women Player of the Year",
        "https://www.rsssf.org/miscellaneous/afr-wpoy.html"
       ],
       [
        "Wikipedia: African Women's Footballer of the Year",
        "https://en.wikipedia.org/wiki/African_Women%27s_Footballer_of_the_Year"
       ],
       [
        "Wikipedia: Adjoa Bayor",
        "https://en.wikipedia.org/wiki/Adjoa_Bayor"
       ]
      ],
      "anosUma": true
     }
    ]
   },
   "GUI": {
    "masc": [
     {
      "nome": "Chérif Souleymane",
      "pos": "MF",
      "anos": "1964–1977",
      "feito": {
       "pt": "Eleito Jogador Africano do Ano pela revista France Football em 1972.",
       "fr": "Élu Ballon d'or africain de France Football en 1972.",
       "en": "Named France Football African Footballer of the Year in 1972.",
       "ar": "اختارته مجلة فرانس فوتبول أفضل لاعب أفريقي في 1972."
      },
      "fontes": [
       [
        "RSSSF: African Player of the Year",
        "https://www.rsssf.org/miscellaneous/afr-poy.html"
       ],
       [
        "Wikipedia: African Footballer of the Year",
        "https://en.wikipedia.org/wiki/African_Footballer_of_the_Year"
       ],
       [
        "Wikipedia: Chérif Souleymane",
        "https://en.wikipedia.org/wiki/Ch%C3%A9rif_Souleymane"
       ]
      ]
     },
     {
      "nome": "Ibrahima Kandia Diallo",
      "pos": "FW",
      "anos": "1960–1973",
      "feito": {
       "pt": "Maior artilheiro da história da seleção, com 33 gols.",
       "fr": "Meilleur buteur de l'histoire de la sélection, avec 33 buts.",
       "en": "The national team's all-time top scorer, with 33 goals.",
       "ar": "الهداف التاريخي للمنتخب برصيد 33 هدفاً."
      },
      "fontes": [
       [
        "RSSSF: Record International Players",
        "https://www.rsssf.org/miscellaneous/guinea-recintlp.html"
       ],
       [
        "Wikipedia: Guinea national football team",
        "https://en.wikipedia.org/wiki/Guinea_national_football_team"
       ],
       [
        "Wikipedia: Ibrahima Kandia Diallo",
        "https://en.wikipedia.org/wiki/Ibrahima_Kandia_Diallo"
       ]
      ]
     },
     {
      "nome": "Issiaga Sylla",
      "pos": "DF",
      "anos": "2011–",
      "feito": {
       "pt": "Recordista de jogos pela seleção, com 92 partidas.",
       "fr": "Recordman des sélections, avec 92 matchs.",
       "en": "The national team's most-capped player, with 92 caps.",
       "ar": "صاحب الرقم القياسي في عدد المباريات الدولية مع المنتخب برصيد 92 مباراة."
      },
      "fontes": [
       [
        "RSSSF: Record International Players",
        "https://www.rsssf.org/miscellaneous/guinea-recintlp.html"
       ],
       [
        "Wikipedia: Guinea national football team",
        "https://en.wikipedia.org/wiki/Guinea_national_football_team"
       ],
       [
        "Wikipedia: Issiaga Sylla",
        "https://en.wikipedia.org/wiki/Issiaga_Sylla"
       ]
      ]
     },
     {
      "nome": "Mamadou Aliou Keïta",
      "pos": "FW",
      "anos": "1970–1981",
      "feito": {
       "pt": "Artilheiro da CAN de 1976, com 4 gols.",
       "fr": "Meilleur buteur de la CAN 1976, avec 4 buts.",
       "en": "Top scorer at the 1976 Africa Cup of Nations, with 4 goals.",
       "ar": "هداف كأس أمم أفريقيا 1976 برصيد 4 أهداف."
      },
      "fontes": [
       [
        "RSSSF: African Nations Cup - Topscorers",
        "https://www.rsssf.org/tablesa/afrtops.html"
       ],
       [
        "Wikipedia: Africa Cup of Nations records and statistics",
        "https://en.wikipedia.org/wiki/Africa_Cup_of_Nations_records_and_statistics"
       ],
       [
        "Wikipedia: Mamadou Aliou Keïta",
        "https://en.wikipedia.org/wiki/Mamadou_Aliou_Ke%C3%AFta"
       ]
      ]
     },
     {
      "nome": "Pascal Feindouno",
      "pos": "FW",
      "anos": "1998–2012",
      "feito": {
       "pt": "Segundo maior artilheiro da história da seleção, com 30 gols.",
       "fr": "Deuxième meilleur buteur de l'histoire de la sélection, avec 30 buts.",
       "en": "The national team's second-highest scorer of all time, with 30 goals.",
       "ar": "ثاني أفضل هداف في تاريخ المنتخب برصيد 30 هدفاً."
      },
      "fontes": [
       [
        "RSSSF: Record International Players",
        "https://www.rsssf.org/miscellaneous/guinea-recintlp.html"
       ],
       [
        "Wikipedia: Guinea national football team",
        "https://en.wikipedia.org/wiki/Guinea_national_football_team"
       ],
       [
        "Wikipedia: Pascal Feindouno",
        "https://en.wikipedia.org/wiki/Pascal_Feindouno"
       ]
      ]
     }
    ],
    "fem": []
   },
   "GNB": {
    "masc": [
     {
      "nome": "Jonas Mendes",
      "pos": "GK",
      "anos": "2010–",
      "feito": {
       "pt": "Recordista de jogos pela seleção, com 60 partidas.",
       "fr": "Recordman des sélections, avec 60 matchs.",
       "en": "The national team's most-capped player, with 60 caps.",
       "ar": "صاحب الرقم القياسي في عدد المباريات الدولية مع المنتخب برصيد 60 مباراة."
      },
      "fontes": [
       [
        "RSSSF: Record International Players",
        "https://www.rsssf.org/miscellaneous/gbis-recintlp.html"
       ],
       [
        "Wikipedia: Guinea-Bissau national football team",
        "https://en.wikipedia.org/wiki/Guinea-Bissau_national_football_team"
       ],
       [
        "Wikipedia: Jonas Mendes",
        "https://en.wikipedia.org/wiki/Jonas_Mendes"
       ]
      ]
     }
    ],
    "fem": []
   },
   "LBR": {
    "masc": [
     {
      "nome": "George Weah",
      "pos": "FW",
      "anos": "1986–2018",
      "feito": {
       "pt": "Eleito Jogador Africano do Ano pela France Football em 1989 e 1994 e pela CAF em 1995.",
       "fr": "Élu Joueur africain de l'année par France Football en 1989 et 1994 et par la CAF en 1995.",
       "en": "Named African Footballer of the Year by France Football in 1989 and 1994 and by CAF in 1995.",
       "ar": "اختير أفضل لاعب أفريقي من مجلة فرانس فوتبول في 1989 و1994 ومن الاتحاد الأفريقي في 1995."
      },
      "fontes": [
       [
        "RSSSF: African Player of the Year",
        "https://www.rsssf.org/miscellaneous/afr-poy.html"
       ],
       [
        "Wikipedia: African Footballer of the Year",
        "https://en.wikipedia.org/wiki/African_Footballer_of_the_Year"
       ],
       [
        "Wikipedia: George Weah",
        "https://en.wikipedia.org/wiki/George_Weah"
       ]
      ]
     },
     {
      "nome": "Joe Nagbe",
      "pos": "MF",
      "anos": "1986–2011",
      "feito": {
       "pt": "Recordista de jogos pela seleção, com 77 partidas.",
       "fr": "Recordman des sélections, avec 77 matchs.",
       "en": "The national team's most-capped player, with 77 caps.",
       "ar": "صاحب الرقم القياسي في عدد المباريات الدولية مع المنتخب برصيد 77 مباراة."
      },
      "fontes": [
       [
        "RSSSF: Record International Players",
        "https://www.rsssf.org/miscellaneous/liber-recintlp.html"
       ],
       [
        "Wikipedia: Liberia national football team",
        "https://en.wikipedia.org/wiki/Liberia_national_football_team"
       ],
       [
        "Wikipedia: Joe Nagbe",
        "https://en.wikipedia.org/wiki/Joe_Nagbe"
       ]
      ]
     }
    ],
    "fem": []
   },
   "MLI": {
    "masc": [
     {
      "nome": "Frédéric Kanouté",
      "pos": "FW",
      "anos": "2004–2010",
      "feito": {
       "pt": "Eleito Jogador Africano do Ano pela CAF em 2007.",
       "fr": "Élu Joueur africain de l'année par la CAF en 2007.",
       "en": "Named CAF African Player of the Year in 2007.",
       "ar": "اختاره الاتحاد الأفريقي أفضل لاعب أفريقي في 2007."
      },
      "fontes": [
       [
        "RSSSF: African Player of the Year",
        "https://www.rsssf.org/miscellaneous/afr-poy.html"
       ],
       [
        "Wikipedia: African Footballer of the Year",
        "https://en.wikipedia.org/wiki/African_Footballer_of_the_Year"
       ],
       [
        "Wikipedia: Frédéric Kanouté",
        "https://en.wikipedia.org/wiki/Fr%C3%A9d%C3%A9ric_Kanout%C3%A9"
       ]
      ]
     },
     {
      "nome": "Salif Keïta",
      "pos": "FW",
      "anos": "1963–1972",
      "feito": {
       "pt": "Eleito Jogador Africano do Ano pela revista France Football em 1970.",
       "fr": "Élu Ballon d'or africain de France Football en 1970.",
       "en": "Named France Football African Footballer of the Year in 1970.",
       "ar": "اختارته مجلة فرانس فوتبول أفضل لاعب أفريقي في 1970."
      },
      "fontes": [
       [
        "RSSSF: African Player of the Year",
        "https://www.rsssf.org/miscellaneous/afr-poy.html"
       ],
       [
        "Wikipedia: African Footballer of the Year",
        "https://en.wikipedia.org/wiki/African_Footballer_of_the_Year"
       ],
       [
        "Wikipedia: Salif Keïta",
        "https://en.wikipedia.org/wiki/Salif_Ke%C3%AFta_(Malian_footballer)"
       ]
      ],
      "anosUma": true
     },
     {
      "nome": "Seydou Keita",
      "pos": "MF",
      "anos": "1998–2015",
      "feito": {
       "pt": "Maior artilheiro da história da seleção, com 25 gols.",
       "fr": "Meilleur buteur de l'histoire de la sélection, avec 25 buts.",
       "en": "The national team's all-time top scorer, with 25 goals.",
       "ar": "الهداف التاريخي للمنتخب برصيد 25 هدفاً."
      },
      "fontes": [
       [
        "RSSSF: Record International Players",
        "https://www.rsssf.org/miscellaneous/mali-recintlp.html"
       ],
       [
        "Wikipedia: Mali national football team",
        "https://en.wikipedia.org/wiki/Mali_national_football_team"
       ],
       [
        "Wikipedia: Seydou Keita",
        "https://en.wikipedia.org/wiki/Seydou_Keita"
       ]
      ]
     },
     {
      "nome": "Cheick Diabaté",
      "pos": "FW",
      "anos": "2005–2016",
      "feito": {
       "pt": "Um dos artilheiros da CAN de 2012, com 3 gols.",
       "fr": "Co-meilleur buteur de la CAN 2012, avec 3 buts.",
       "en": "Joint top scorer at the 2012 Africa Cup of Nations, with 3 goals.",
       "ar": "أحد هدافي كأس أمم أفريقيا 2012 برصيد 3 أهداف."
      },
      "fontes": [
       [
        "RSSSF: African Nations Cup - Topscorers",
        "https://www.rsssf.org/tablesa/afrtops.html"
       ],
       [
        "Wikipedia: Africa Cup of Nations records and statistics",
        "https://en.wikipedia.org/wiki/Africa_Cup_of_Nations_records_and_statistics"
       ],
       [
        "Wikipedia: Cheick Diabaté",
        "https://en.wikipedia.org/wiki/Cheick_Diabat%C3%A9_(footballer,_born_1988)"
       ]
      ]
     }
    ],
    "fem": []
   },
   "MTN": {
    "masc": [
     {
      "nome": "Bessam",
      "pos": "FW",
      "anos": "2013–2023",
      "feito": {
       "pt": "Maior artilheiro da história da seleção.",
       "fr": "Meilleur buteur de l'histoire de la sélection.",
       "en": "The national team's all-time top scorer.",
       "ar": "الهداف التاريخي للمنتخب."
      },
      "fontes": [
       [
        "RSSSF: Record International Players",
        "https://www.rsssf.org/miscellaneous/maur-recintlp.html"
       ],
       [
        "Wikipedia: Mauritania national football team",
        "https://en.wikipedia.org/wiki/Mauritania_national_football_team"
       ],
       [
        "Wikipedia: Bessam",
        "https://en.wikipedia.org/wiki/Bessam"
       ]
      ]
     },
     {
      "nome": "Souleymane Diallo",
      "pos": "GK",
      "anos": "2006–2019",
      "feito": {
       "pt": "Recordista de jogos pela seleção.",
       "fr": "Recordman des sélections.",
       "en": "The national team's most-capped player.",
       "ar": "صاحب الرقم القياسي في عدد المباريات الدولية مع المنتخب."
      },
      "fontes": [
       [
        "RSSSF: Record International Players",
        "https://www.rsssf.org/miscellaneous/maur-recintlp.html"
       ],
       [
        "Wikipedia: Mauritania national football team",
        "https://en.wikipedia.org/wiki/Mauritania_national_football_team"
       ],
       [
        "Wikipedia: Souleymane Diallo",
        "https://en.wikipedia.org/wiki/Souleymane_Diallo_(footballer)"
       ]
      ]
     }
    ],
    "fem": []
   },
   "NIG": {
    "masc": [
     {
      "nome": "Victorien Adebayor",
      "pos": "MF",
      "anos": "2015–",
      "feito": {
       "pt": "Maior artilheiro da história da seleção, com 22 gols.",
       "fr": "Meilleur buteur de l'histoire de la sélection, avec 22 buts.",
       "en": "The national team's all-time top scorer, with 22 goals.",
       "ar": "الهداف التاريخي للمنتخب برصيد 22 هدفاً."
      },
      "fontes": [
       [
        "RSSSF: Players with 100+ Caps and 30+ International Goals",
        "https://www.rsssf.org/miscellaneous/century.html"
       ],
       [
        "Wikipedia: Niger national football team",
        "https://en.wikipedia.org/wiki/Niger_national_football_team"
       ],
       [
        "Wikipedia: Victorien Adebayor",
        "https://en.wikipedia.org/wiki/Victorien_Adebayor"
       ]
      ]
     },
     {
      "nome": "Kassaly Daouda",
      "pos": "GK",
      "anos": "2002–2022",
      "feito": {
       "pt": "Recordista de jogos pela seleção.",
       "fr": "Recordman des sélections.",
       "en": "The national team's most-capped player.",
       "ar": "صاحب الرقم القياسي في عدد المباريات الدولية مع المنتخب."
      },
      "fontes": [
       [
        "RSSSF: Players with 100+ Caps and 30+ International Goals",
        "https://www.rsssf.org/miscellaneous/century.html"
       ],
       [
        "Wikipedia: Niger national football team",
        "https://en.wikipedia.org/wiki/Niger_national_football_team"
       ],
       [
        "Wikipedia: Kassaly Daouda",
        "https://en.wikipedia.org/wiki/Kassaly_Daouda"
       ]
      ]
     }
    ],
    "fem": []
   },
   "NGA": {
    "masc": [
     {
      "nome": "Rashidi Yekini",
      "pos": "FW",
      "anos": "1983–1998",
      "feito": {
       "pt": "Eleito Jogador Africano do Ano pela CAF em 1993.",
       "fr": "Élu Joueur africain de l'année par la CAF en 1993.",
       "en": "Named CAF African Player of the Year in 1993.",
       "ar": "اختاره الاتحاد الأفريقي أفضل لاعب أفريقي في 1993."
      },
      "fontes": [
       [
        "RSSSF: African Player of the Year",
        "https://www.rsssf.org/miscellaneous/afr-poy.html"
       ],
       [
        "Wikipedia: African Footballer of the Year",
        "https://en.wikipedia.org/wiki/African_Footballer_of_the_Year"
       ],
       [
        "Wikipedia: Rashidi Yekini",
        "https://en.wikipedia.org/wiki/Rashidi_Yekini"
       ]
      ]
     },
     {
      "nome": "Nwankwo Kanu",
      "pos": "FW",
      "anos": "1994–2011",
      "feito": {
       "pt": "Eleito Jogador Africano do Ano pela CAF em 1996 e 1999.",
       "fr": "Élu Joueur africain de l'année par la CAF en 1996 et 1999.",
       "en": "Named CAF African Player of the Year in 1996 and 1999.",
       "ar": "اختاره الاتحاد الأفريقي أفضل لاعب أفريقي في 1996 و1999."
      },
      "fontes": [
       [
        "RSSSF: African Player of the Year",
        "https://www.rsssf.org/miscellaneous/afr-poy.html"
       ],
       [
        "Wikipedia: African Footballer of the Year",
        "https://en.wikipedia.org/wiki/African_Footballer_of_the_Year"
       ],
       [
        "Wikipedia: Nwankwo Kanu",
        "https://en.wikipedia.org/wiki/Nwankwo_Kanu"
       ]
      ]
     },
     {
      "nome": "Victor Osimhen",
      "pos": "FW",
      "anos": "2017–",
      "feito": {
       "pt": "Eleito Jogador Africano do Ano pela CAF em 2023.",
       "fr": "Élu Joueur africain de l'année par la CAF en 2023.",
       "en": "Named CAF African Player of the Year in 2023.",
       "ar": "اختاره الاتحاد الأفريقي أفضل لاعب أفريقي في 2023."
      },
      "fontes": [
       [
        "RSSSF: African Player of the Year",
        "https://www.rsssf.org/miscellaneous/afr-poy.html"
       ],
       [
        "Wikipedia: African Footballer of the Year",
        "https://en.wikipedia.org/wiki/African_Footballer_of_the_Year"
       ],
       [
        "Wikipedia: Victor Osimhen",
        "https://en.wikipedia.org/wiki/Victor_Osimhen"
       ]
      ]
     },
     {
      "nome": "Emmanuel Amunike",
      "pos": "FW",
      "anos": "1993–2001",
      "feito": {
       "pt": "Eleito Jogador Africano do Ano pela CAF em 1994.",
       "fr": "Élu Joueur africain de l'année par la CAF en 1994.",
       "en": "Named CAF African Player of the Year in 1994.",
       "ar": "اختاره الاتحاد الأفريقي أفضل لاعب أفريقي في 1994."
      },
      "fontes": [
       [
        "RSSSF: African Player of the Year",
        "https://www.rsssf.org/miscellaneous/afr-poy.html"
       ],
       [
        "Wikipedia: African Footballer of the Year",
        "https://en.wikipedia.org/wiki/African_Footballer_of_the_Year"
       ],
       [
        "Wikipedia: Emmanuel Amunike",
        "https://en.wikipedia.org/wiki/Emmanuel_Amunike"
       ]
      ],
      "anosUma": true
     },
     {
      "nome": "Victor Ikpeba",
      "pos": "FW",
      "anos": "1992–2002",
      "feito": {
       "pt": "Eleito Jogador Africano do Ano pela CAF em 1997.",
       "fr": "Élu Joueur africain de l'année par la CAF en 1997.",
       "en": "Named CAF African Player of the Year in 1997.",
       "ar": "اختاره الاتحاد الأفريقي أفضل لاعب أفريقي في 1997."
      },
      "fontes": [
       [
        "RSSSF: African Player of the Year",
        "https://www.rsssf.org/miscellaneous/afr-poy.html"
       ],
       [
        "Wikipedia: African Footballer of the Year",
        "https://en.wikipedia.org/wiki/African_Footballer_of_the_Year"
       ],
       [
        "Wikipedia: Victor Ikpeba",
        "https://en.wikipedia.org/wiki/Victor_Ikpeba"
       ]
      ]
     },
     {
      "nome": "Ademola Lookman",
      "pos": "FW",
      "anos": "2022–",
      "feito": {
       "pt": "Eleito Jogador Africano do Ano pela CAF em 2024.",
       "fr": "Élu Joueur africain de l'année par la CAF en 2024.",
       "en": "Named CAF African Player of the Year in 2024.",
       "ar": "اختاره الاتحاد الأفريقي أفضل لاعب أفريقي في 2024."
      },
      "fontes": [
       [
        "RSSSF: African Player of the Year",
        "https://www.rsssf.org/miscellaneous/afr-poy.html"
       ],
       [
        "Wikipedia: African Footballer of the Year",
        "https://en.wikipedia.org/wiki/African_Footballer_of_the_Year"
       ],
       [
        "Wikipedia: Ademola Lookman",
        "https://en.wikipedia.org/wiki/Ademola_Lookman"
       ]
      ]
     }
    ],
    "fem": [
     {
      "nome": "Asisat Oshoala",
      "pos": "FW",
      "anos": "2013–",
      "feito": {
       "pt": "Eleita Jogadora Africana do Ano pela CAF seis vezes.",
       "fr": "Élue Joueuse africaine de l'année par la CAF six fois.",
       "en": "Named CAF African Women's Player of the Year six times.",
       "ar": "اختارها الاتحاد الأفريقي أفضل لاعبة أفريقية ست مرات."
      },
      "fontes": [
       [
        "RSSSF: African Women Player of the Year",
        "https://www.rsssf.org/miscellaneous/afr-wpoy.html"
       ],
       [
        "Wikipedia: African Women's Footballer of the Year",
        "https://en.wikipedia.org/wiki/African_Women%27s_Footballer_of_the_Year"
       ],
       [
        "CAF: CAF Awards 2025",
        "https://www.cafonline.com/news/achraf-hakimi-ghizlane-chebbak-lead-morocco-s-golden-night-at-caf-awards-2025/"
       ],
       [
        "Wikipedia: Asisat Oshoala",
        "https://en.wikipedia.org/wiki/Asisat_Oshoala"
       ]
      ],
      "anosUma": true
     },
     {
      "nome": "Perpetua Nkwocha",
      "pos": "MF",
      "anos": "1999–2015",
      "feito": {
       "pt": "Eleita Jogadora Africana do Ano pela CAF quatro vezes.",
       "fr": "Élue Joueuse africaine de l'année par la CAF quatre fois.",
       "en": "Named CAF African Women's Player of the Year four times.",
       "ar": "اختارها الاتحاد الأفريقي أفضل لاعبة أفريقية أربع مرات."
      },
      "fontes": [
       [
        "RSSSF: African Women Player of the Year",
        "https://www.rsssf.org/miscellaneous/afr-wpoy.html"
       ],
       [
        "Wikipedia: African Women's Footballer of the Year",
        "https://en.wikipedia.org/wiki/African_Women%27s_Footballer_of_the_Year"
       ],
       [
        "Wikipedia: Perpetua Nkwocha",
        "https://en.wikipedia.org/wiki/Perpetua_Nkwocha"
       ]
      ],
      "anosUma": true
     },
     {
      "nome": "Cynthia Uwak",
      "pos": "FW",
      "anos": "2004–",
      "feito": {
       "pt": "Eleita Jogadora Africana do Ano pela CAF em 2006 e 2007.",
       "fr": "Élue Joueuse africaine de l'année par la CAF en 2006 et 2007.",
       "en": "Named CAF African Women's Player of the Year in 2006 and 2007.",
       "ar": "اختارها الاتحاد الأفريقي أفضل لاعبة أفريقية في 2006 و2007."
      },
      "fontes": [
       [
        "RSSSF: African Women Player of the Year",
        "https://www.rsssf.org/miscellaneous/afr-wpoy.html"
       ],
       [
        "Wikipedia: African Women's Footballer of the Year",
        "https://en.wikipedia.org/wiki/African_Women%27s_Footballer_of_the_Year"
       ],
       [
        "Wikipedia: Cynthia Uwak",
        "https://en.wikipedia.org/wiki/Cynthia_Uwak"
       ]
      ],
      "anosUma": true
     },
     {
      "nome": "Mercy Akide",
      "pos": "MF",
      "anos": null,
      "feito": {
       "pt": "Eleita Jogadora Africana do Ano pela CAF em 2001.",
       "fr": "Élue Joueuse africaine de l'année par la CAF en 2001.",
       "en": "Named CAF African Women's Player of the Year in 2001.",
       "ar": "اختارها الاتحاد الأفريقي أفضل لاعبة أفريقية في 2001."
      },
      "fontes": [
       [
        "RSSSF: African Women Player of the Year",
        "https://www.rsssf.org/miscellaneous/afr-wpoy.html"
       ],
       [
        "Wikipedia: African Women's Footballer of the Year",
        "https://en.wikipedia.org/wiki/African_Women%27s_Footballer_of_the_Year"
       ],
       [
        "Wikipedia: Mercy Akide",
        "https://en.wikipedia.org/wiki/Mercy_Akide"
       ]
      ]
     }
    ]
   },
   "SEN": {
    "masc": [
     {
      "nome": "Sadio Mané",
      "pos": "FW",
      "anos": "2012–",
      "feito": {
       "pt": "Eleito Jogador Africano do Ano pela CAF em 2019 e 2022.",
       "fr": "Élu Joueur africain de l'année par la CAF en 2019 et 2022.",
       "en": "Named CAF African Player of the Year in 2019 and 2022.",
       "ar": "اختاره الاتحاد الأفريقي أفضل لاعب أفريقي في 2019 و2022."
      },
      "fontes": [
       [
        "RSSSF: African Player of the Year",
        "https://www.rsssf.org/miscellaneous/afr-poy.html"
       ],
       [
        "Wikipedia: African Footballer of the Year",
        "https://en.wikipedia.org/wiki/African_Footballer_of_the_Year"
       ],
       [
        "Wikipedia: Sadio Mané",
        "https://en.wikipedia.org/wiki/Sadio_Man%C3%A9"
       ]
      ]
     },
     {
      "nome": "El Hadji Diouf",
      "pos": "FW",
      "anos": "2000–2008",
      "feito": {
       "pt": "Eleito Jogador Africano do Ano pela CAF em 2001 e 2002.",
       "fr": "Élu Joueur africain de l'année par la CAF en 2001 et 2002.",
       "en": "Named CAF African Player of the Year in 2001 and 2002.",
       "ar": "اختاره الاتحاد الأفريقي أفضل لاعب أفريقي في 2001 و2002."
      },
      "fontes": [
       [
        "RSSSF: African Player of the Year",
        "https://www.rsssf.org/miscellaneous/afr-poy.html"
       ],
       [
        "Wikipedia: African Footballer of the Year",
        "https://en.wikipedia.org/wiki/African_Footballer_of_the_Year"
       ],
       [
        "Wikipedia: El Hadji Diouf",
        "https://en.wikipedia.org/wiki/El_Hadji_Diouf"
       ]
      ]
     },
     {
      "nome": "Idrissa Gueye",
      "pos": "MF",
      "anos": "2011–",
      "feito": {
       "pt": "Recordista de jogos pela seleção.",
       "fr": "Recordman des sélections.",
       "en": "The national team's most-capped player.",
       "ar": "صاحب الرقم القياسي في عدد المباريات الدولية مع المنتخب."
      },
      "fontes": [
       [
        "RSSSF: Record International Players",
        "https://www.rsssf.org/miscellaneous/sene-recintlp.html"
       ],
       [
        "Wikipedia: Senegal national football team",
        "https://en.wikipedia.org/wiki/Senegal_national_football_team"
       ],
       [
        "Wikipedia: Idrissa Gueye",
        "https://en.wikipedia.org/wiki/Idrissa_Gueye"
       ]
      ]
     },
     {
      "nome": "Henri Camara",
      "pos": "FW",
      "anos": "1999–2008",
      "feito": {
       "pt": "Segundo maior artilheiro da história da seleção, com 29 gols.",
       "fr": "Deuxième meilleur buteur de l'histoire de la sélection, avec 29 buts.",
       "en": "The national team's second-highest scorer of all time, with 29 goals.",
       "ar": "ثاني أفضل هداف في تاريخ المنتخب برصيد 29 هدفاً."
      },
      "fontes": [
       [
        "RSSSF: Record International Players",
        "https://www.rsssf.org/miscellaneous/sene-recintlp.html"
       ],
       [
        "Wikipedia: Senegal national football team",
        "https://en.wikipedia.org/wiki/Senegal_national_football_team"
       ],
       [
        "Wikipedia: Henri Camara",
        "https://en.wikipedia.org/wiki/Henri_Camara"
       ]
      ]
     }
    ],
    "fem": []
   },
   "SLE": {
    "masc": [
     {
      "nome": "Umaru Bangura",
      "pos": "DF",
      "anos": "2006–2022",
      "feito": {
       "pt": "Recordista de jogos pela seleção.",
       "fr": "Recordman des sélections.",
       "en": "The national team's most-capped player.",
       "ar": "صاحب الرقم القياسي في عدد المباريات الدولية مع المنتخب."
      },
      "fontes": [
       [
        "RSSSF: Players with 100+ Caps and 30+ International Goals",
        "https://www.rsssf.org/miscellaneous/century.html"
       ],
       [
        "Wikipedia: Sierra Leone national football team",
        "https://en.wikipedia.org/wiki/Sierra_Leone_national_football_team"
       ],
       [
        "Wikipedia: Umaru Bangura",
        "https://en.wikipedia.org/wiki/Umaru_Bangura"
       ]
      ]
     }
    ],
    "fem": []
   },
   "TOG": {
    "masc": [
     {
      "nome": "Emmanuel Adebayor",
      "pos": "FW",
      "anos": "2000–2019",
      "feito": {
       "pt": "Eleito Jogador Africano do Ano pela CAF em 2008.",
       "fr": "Élu Joueur africain de l'année par la CAF en 2008.",
       "en": "Named CAF African Player of the Year in 2008.",
       "ar": "اختاره الاتحاد الأفريقي أفضل لاعب أفريقي في 2008."
      },
      "fontes": [
       [
        "RSSSF: African Player of the Year",
        "https://www.rsssf.org/miscellaneous/afr-poy.html"
       ],
       [
        "Wikipedia: African Footballer of the Year",
        "https://en.wikipedia.org/wiki/African_Footballer_of_the_Year"
       ],
       [
        "Wikipedia: Emmanuel Adebayor",
        "https://en.wikipedia.org/wiki/Emmanuel_Adebayor"
       ]
      ]
     },
     {
      "nome": "Alaixys Romao",
      "pos": "MF",
      "anos": "2005–",
      "feito": {
       "pt": "Recordista de jogos pela seleção, com 97 partidas.",
       "fr": "Recordman des sélections, avec 97 matchs.",
       "en": "The national team's most-capped player, with 97 caps.",
       "ar": "صاحب الرقم القياسي في عدد المباريات الدولية مع المنتخب برصيد 97 مباراة."
      },
      "fontes": [
       [
        "RSSSF: Record International Players",
        "https://www.rsssf.org/miscellaneous/togo-recintlp.html"
       ],
       [
        "Wikipedia: Togo national football team",
        "https://en.wikipedia.org/wiki/Togo_national_football_team"
       ],
       [
        "Wikipedia: Alaixys Romao",
        "https://en.wikipedia.org/wiki/Alaixys_Romao"
       ]
      ]
     },
     {
      "nome": "Kodjo Fo-Doh Laba",
      "pos": "FW",
      "anos": "2016–",
      "feito": {
       "pt": "Segundo maior artilheiro da história da seleção.",
       "fr": "Deuxième meilleur buteur de l'histoire de la sélection.",
       "en": "The national team's second-highest scorer of all time.",
       "ar": "ثاني أفضل هداف في تاريخ المنتخب."
      },
      "fontes": [
       [
        "RSSSF: Record International Players",
        "https://www.rsssf.org/miscellaneous/togo-recintlp.html"
       ],
       [
        "Wikipedia: Togo national football team",
        "https://en.wikipedia.org/wiki/Togo_national_football_team"
       ],
       [
        "Wikipedia: Kodjo Fo-Doh Laba",
        "https://en.wikipedia.org/wiki/Kodjo_Fo-Doh_Laba"
       ]
      ]
     }
    ],
    "fem": []
   },
   "CMR": {
    "masc": [
     {
      "nome": "Samuel Eto'o",
      "pos": "FW",
      "anos": "1997–2014",
      "feito": {
       "pt": "Eleito Jogador Africano do Ano pela CAF em 2003, 2004, 2005 e 2010.",
       "fr": "Élu Joueur africain de l'année par la CAF en 2003, 2004, 2005 et 2010.",
       "en": "Named CAF African Player of the Year in 2003, 2004, 2005 and 2010.",
       "ar": "اختاره الاتحاد الأفريقي أفضل لاعب أفريقي في 2003، 2004، 2005 و2010."
      },
      "fontes": [
       [
        "RSSSF: African Player of the Year",
        "https://www.rsssf.org/miscellaneous/afr-poy.html"
       ],
       [
        "Wikipedia: African Footballer of the Year",
        "https://en.wikipedia.org/wiki/African_Footballer_of_the_Year"
       ],
       [
        "Wikipedia: Samuel Eto'o",
        "https://en.wikipedia.org/wiki/Samuel_Eto'o"
       ]
      ]
     },
     {
      "nome": "Roger Milla",
      "pos": "FW",
      "anos": "1973–1994",
      "feito": {
       "pt": "Eleito Jogador Africano do Ano pela revista France Football em 1976 e 1990.",
       "fr": "Élu Ballon d'or africain de France Football en 1976 et 1990.",
       "en": "Named France Football African Footballer of the Year in 1976 and 1990.",
       "ar": "اختارته مجلة فرانس فوتبول أفضل لاعب أفريقي في 1976 و1990."
      },
      "fontes": [
       [
        "RSSSF: African Player of the Year",
        "https://www.rsssf.org/miscellaneous/afr-poy.html"
       ],
       [
        "Wikipedia: African Footballer of the Year",
        "https://en.wikipedia.org/wiki/African_Footballer_of_the_Year"
       ],
       [
        "Wikipedia: Roger Milla",
        "https://en.wikipedia.org/wiki/Roger_Milla"
       ]
      ]
     },
     {
      "nome": "Thomas N'Kono",
      "pos": "GK",
      "anos": "1975–1994",
      "feito": {
       "pt": "Eleito Jogador Africano do Ano pela revista France Football em 1979 e 1982.",
       "fr": "Élu Ballon d'or africain de France Football en 1979 et 1982.",
       "en": "Named France Football African Footballer of the Year in 1979 and 1982.",
       "ar": "اختارته مجلة فرانس فوتبول أفضل لاعب أفريقي في 1979 و1982."
      },
      "fontes": [
       [
        "RSSSF: African Player of the Year",
        "https://www.rsssf.org/miscellaneous/afr-poy.html"
       ],
       [
        "Wikipedia: African Footballer of the Year",
        "https://en.wikipedia.org/wiki/African_Footballer_of_the_Year"
       ],
       [
        "Wikipedia: Thomas N'Kono",
        "https://en.wikipedia.org/wiki/Thomas_N'Kono"
       ]
      ]
     },
     {
      "nome": "Patrick Mboma",
      "pos": "FW",
      "anos": "1995–2004",
      "feito": {
       "pt": "Eleito Jogador Africano do Ano pela CAF em 2000.",
       "fr": "Élu Joueur africain de l'année par la CAF en 2000.",
       "en": "Named CAF African Player of the Year in 2000.",
       "ar": "اختاره الاتحاد الأفريقي أفضل لاعب أفريقي في 2000."
      },
      "fontes": [
       [
        "RSSSF: African Player of the Year",
        "https://www.rsssf.org/miscellaneous/afr-poy.html"
       ],
       [
        "Wikipedia: African Footballer of the Year",
        "https://en.wikipedia.org/wiki/African_Footballer_of_the_Year"
       ],
       [
        "Wikipedia: Patrick Mboma",
        "https://en.wikipedia.org/wiki/Patrick_Mboma"
       ]
      ],
      "anosUma": true
     },
     {
      "nome": "Jean Manga Onguéné",
      "pos": "FW",
      "anos": "1967–1981",
      "feito": {
       "pt": "Eleito Jogador Africano do Ano pela revista France Football em 1980.",
       "fr": "Élu Ballon d'or africain de France Football en 1980.",
       "en": "Named France Football African Footballer of the Year in 1980.",
       "ar": "اختارته مجلة فرانس فوتبول أفضل لاعب أفريقي في 1980."
      },
      "fontes": [
       [
        "RSSSF: African Player of the Year",
        "https://www.rsssf.org/miscellaneous/afr-poy.html"
       ],
       [
        "Wikipedia: African Footballer of the Year",
        "https://en.wikipedia.org/wiki/African_Footballer_of_the_Year"
       ],
       [
        "Wikipedia: Jean Manga Onguéné",
        "https://en.wikipedia.org/wiki/Jean_Manga_Ongu%C3%A9n%C3%A9"
       ]
      ],
      "anosUma": true
     },
     {
      "nome": "Théophile Abega",
      "pos": "MF",
      "anos": "1976–1987",
      "feito": {
       "pt": "Eleito Jogador Africano do Ano pela revista France Football em 1984.",
       "fr": "Élu Ballon d'or africain de France Football en 1984.",
       "en": "Named France Football African Footballer of the Year in 1984.",
       "ar": "اختارته مجلة فرانس فوتبول أفضل لاعب أفريقي في 1984."
      },
      "fontes": [
       [
        "RSSSF: African Player of the Year",
        "https://www.rsssf.org/miscellaneous/afr-poy.html"
       ],
       [
        "Wikipedia: African Footballer of the Year",
        "https://en.wikipedia.org/wiki/African_Footballer_of_the_Year"
       ],
       [
        "Wikipedia: Théophile Abega",
        "https://en.wikipedia.org/wiki/Th%C3%A9ophile_Abega"
       ]
      ]
     }
    ],
    "fem": [
     {
      "nome": "Gaëlle Enganamouit",
      "pos": "FW",
      "anos": "2010–2020",
      "feito": {
       "pt": "Eleita Jogadora Africana do Ano pela CAF em 2015.",
       "fr": "Élue Joueuse africaine de l'année par la CAF en 2015.",
       "en": "Named CAF African Women's Player of the Year in 2015.",
       "ar": "اختارها الاتحاد الأفريقي أفضل لاعبة أفريقية في 2015."
      },
      "fontes": [
       [
        "RSSSF: African Women Player of the Year",
        "https://www.rsssf.org/miscellaneous/afr-wpoy.html"
       ],
       [
        "Wikipedia: African Women's Footballer of the Year",
        "https://en.wikipedia.org/wiki/African_Women%27s_Footballer_of_the_Year"
       ],
       [
        "Wikipedia: Gaëlle Enganamouit",
        "https://en.wikipedia.org/wiki/Ga%C3%ABlle_Enganamouit"
       ]
      ],
      "anosUma": true
     }
    ]
   },
   "CTA": {
    "masc": [
     {
      "nome": "Louis Mafouta",
      "pos": "FW",
      "anos": "2017–",
      "feito": {
       "pt": "Maior artilheiro da história da seleção, com 16 gols.",
       "fr": "Meilleur buteur de l'histoire de la sélection, avec 16 buts.",
       "en": "The national team's all-time top scorer, with 16 goals.",
       "ar": "الهداف التاريخي للمنتخب برصيد 16 هدفاً."
      },
      "fontes": [
       [
        "RSSSF: Record International Players",
        "https://www.rsssf.org/miscellaneous/cafr-recintlp.html"
       ],
       [
        "Wikipedia: Central African Republic national football team",
        "https://en.wikipedia.org/wiki/Central_African_Republic_national_football_team"
       ],
       [
        "Wikipedia: Louis Mafouta",
        "https://en.wikipedia.org/wiki/Louis_Mafouta"
       ]
      ]
     },
     {
      "nome": "Foxi Kéthévoama",
      "pos": "MF",
      "anos": "2002–2021",
      "feito": {
       "pt": "Recordista de jogos pela seleção, com 49 partidas.",
       "fr": "Recordman des sélections, avec 49 matchs.",
       "en": "The national team's most-capped player, with 49 caps.",
       "ar": "صاحب الرقم القياسي في عدد المباريات الدولية مع المنتخب برصيد 49 مباراة."
      },
      "fontes": [
       [
        "RSSSF: Record International Players",
        "https://www.rsssf.org/miscellaneous/cafr-recintlp.html"
       ],
       [
        "Wikipedia: Central African Republic national football team",
        "https://en.wikipedia.org/wiki/Central_African_Republic_national_football_team"
       ],
       [
        "Wikipedia: Foxi Kéthévoama",
        "https://en.wikipedia.org/wiki/Foxi_K%C3%A9th%C3%A9voama"
       ]
      ]
     }
    ],
    "fem": []
   },
   "CHA": {
    "masc": [
     {
      "nome": "Ezechiel N'Douassel",
      "pos": "FW",
      "anos": "2005–",
      "feito": {
       "pt": "Maior artilheiro da história da seleção.",
       "fr": "Meilleur buteur de l'histoire de la sélection.",
       "en": "The national team's all-time top scorer.",
       "ar": "الهداف التاريخي للمنتخب."
      },
      "fontes": [
       [
        "RSSSF: Players with 100+ Caps and 30+ International Goals",
        "https://www.rsssf.org/miscellaneous/century.html"
       ],
       [
        "Wikipedia: Chad national football team",
        "https://en.wikipedia.org/wiki/Chad_national_football_team"
       ],
       [
        "Wikipedia: Ezechiel N'Douassel",
        "https://en.wikipedia.org/wiki/Ezechiel_N'Douassel"
       ]
      ]
     }
    ],
    "fem": []
   },
   "CGO": {
    "masc": [
     {
      "nome": "Thievy Bifouma",
      "pos": "FW",
      "anos": "2014–2023",
      "feito": {
       "pt": "Maior artilheiro da história da seleção, com 16 gols.",
       "fr": "Meilleur buteur de l'histoire de la sélection, avec 16 buts.",
       "en": "The national team's all-time top scorer, with 16 goals.",
       "ar": "الهداف التاريخي للمنتخب برصيد 16 هدفاً."
      },
      "fontes": [
       [
        "RSSSF: Players with 100+ Caps and 30+ International Goals",
        "https://www.rsssf.org/miscellaneous/century.html"
       ],
       [
        "Wikipedia: Congo national football team",
        "https://en.wikipedia.org/wiki/Congo_national_football_team"
       ],
       [
        "Wikipedia: Thievy Bifouma",
        "https://en.wikipedia.org/wiki/Thievy_Bifouma"
       ]
      ]
     },
     {
      "nome": "Paul Moukila",
      "pos": "MF",
      "anos": "1970–1978",
      "feito": {
       "pt": "Eleito Jogador Africano do Ano pela revista France Football em 1974.",
       "fr": "Élu Ballon d'or africain de France Football en 1974.",
       "en": "Named France Football African Footballer of the Year in 1974.",
       "ar": "اختارته مجلة فرانس فوتبول أفضل لاعب أفريقي في 1974."
      },
      "fontes": [
       [
        "RSSSF: African Player of the Year",
        "https://www.rsssf.org/miscellaneous/afr-poy.html"
       ],
       [
        "Wikipedia: African Footballer of the Year",
        "https://en.wikipedia.org/wiki/African_Footballer_of_the_Year"
       ],
       [
        "Wikipedia: Paul Moukila",
        "https://en.wikipedia.org/wiki/Paul_Moukila"
       ]
      ],
      "anosUma": true
     }
    ],
    "fem": []
   },
   "COD": {
    "masc": [
     {
      "nome": "Dieumerci Mbokani",
      "pos": "FW",
      "anos": "2005–2022",
      "feito": {
       "pt": "Maior artilheiro da história da seleção, com 22 gols.",
       "fr": "Meilleur buteur de l'histoire de la sélection, avec 22 buts.",
       "en": "The national team's all-time top scorer, with 22 goals.",
       "ar": "الهداف التاريخي للمنتخب برصيد 22 هدفاً."
      },
      "fontes": [
       [
        "RSSSF: Players with 100+ Caps and 30+ International Goals",
        "https://www.rsssf.org/miscellaneous/century.html"
       ],
       [
        "Wikipedia: DR Congo national football team",
        "https://en.wikipedia.org/wiki/DR_Congo_national_football_team"
       ],
       [
        "Wikipedia: Dieumerci Mbokani",
        "https://en.wikipedia.org/wiki/Dieumerci_Mbokani"
       ]
      ]
     },
     {
      "nome": "Bwanga Tshimen",
      "pos": "DF",
      "anos": "1970–1976",
      "feito": {
       "pt": "Eleito Jogador Africano do Ano pela revista France Football em 1973.",
       "fr": "Élu Ballon d'or africain de France Football en 1973.",
       "en": "Named France Football African Footballer of the Year in 1973.",
       "ar": "اختارته مجلة فرانس فوتبول أفضل لاعب أفريقي في 1973."
      },
      "fontes": [
       [
        "RSSSF: African Player of the Year",
        "https://www.rsssf.org/miscellaneous/afr-poy.html"
       ],
       [
        "Wikipedia: African Footballer of the Year",
        "https://en.wikipedia.org/wiki/African_Footballer_of_the_Year"
       ],
       [
        "Wikipedia: Bwanga Tshimen",
        "https://en.wikipedia.org/wiki/Bwanga_Tshimen"
       ]
      ],
      "anosUma": true
     },
     {
      "nome": "Chancel Mbemba",
      "pos": "DF",
      "anos": "2012–",
      "feito": {
       "pt": "Recordista de jogos pela seleção.",
       "fr": "Recordman des sélections.",
       "en": "The national team's most-capped player.",
       "ar": "صاحب الرقم القياسي في عدد المباريات الدولية مع المنتخب."
      },
      "fontes": [
       [
        "RSSSF: Players with 100+ Caps and 30+ International Goals",
        "https://www.rsssf.org/miscellaneous/century.html"
       ],
       [
        "Wikipedia: DR Congo national football team",
        "https://en.wikipedia.org/wiki/DR_Congo_national_football_team"
       ],
       [
        "Wikipedia: Chancel Mbemba",
        "https://en.wikipedia.org/wiki/Chancel_Mbemba"
       ]
      ]
     },
     {
      "nome": "Ndaye Mulamba",
      "pos": "FW",
      "anos": "1967–1976",
      "feito": {
       "pt": "Artilheiro da CAN de 1974, com 9 gols.",
       "fr": "Meilleur buteur de la CAN 1974, avec 9 buts.",
       "en": "Top scorer at the 1974 Africa Cup of Nations, with 9 goals.",
       "ar": "هداف كأس أمم أفريقيا 1974 برصيد 9 أهداف."
      },
      "fontes": [
       [
        "RSSSF: African Nations Cup - Topscorers",
        "https://www.rsssf.org/tablesa/afrtops.html"
       ],
       [
        "Wikipedia: Africa Cup of Nations records and statistics",
        "https://en.wikipedia.org/wiki/Africa_Cup_of_Nations_records_and_statistics"
       ],
       [
        "Wikipedia: Ndaye Mulamba",
        "https://en.wikipedia.org/wiki/Ndaye_Mulamba"
       ]
      ],
      "anosUma": true
     },
     {
      "nome": "Junior Kabananga",
      "pos": "FW",
      "anos": "2014–2018",
      "feito": {
       "pt": "Artilheiro da CAN de 2017, com 3 gols.",
       "fr": "Meilleur buteur de la CAN 2017, avec 3 buts.",
       "en": "Top scorer at the 2017 Africa Cup of Nations, with 3 goals.",
       "ar": "هداف كأس أمم أفريقيا 2017 برصيد 3 أهداف."
      },
      "fontes": [
       [
        "RSSSF: African Nations Cup - Topscorers",
        "https://www.rsssf.org/tablesa/afrtops.html"
       ],
       [
        "Wikipedia: Africa Cup of Nations records and statistics",
        "https://en.wikipedia.org/wiki/Africa_Cup_of_Nations_records_and_statistics"
       ],
       [
        "Wikipedia: Junior Kabananga",
        "https://en.wikipedia.org/wiki/Junior_Kabananga"
       ]
      ],
      "anosUma": true
     }
    ],
    "fem": []
   },
   "EQG": {
    "masc": [
     {
      "nome": "Emilio Nsue",
      "pos": "DF",
      "anos": "2013–2025",
      "feito": {
       "pt": "Maior artilheiro da história da seleção, com 25 gols.",
       "fr": "Meilleur buteur de l'histoire de la sélection, avec 25 buts.",
       "en": "The national team's all-time top scorer, with 25 goals.",
       "ar": "الهداف التاريخي للمنتخب برصيد 25 هدفاً."
      },
      "fontes": [
       [
        "RSSSF: Record International Players",
        "https://www.rsssf.org/miscellaneous/eqguinea-recintlp.html"
       ],
       [
        "Wikipedia: Equatorial Guinea national football team",
        "https://en.wikipedia.org/wiki/Equatorial_Guinea_national_football_team"
       ],
       [
        "Wikipedia: Emilio Nsue",
        "https://en.wikipedia.org/wiki/Emilio_Nsue"
       ]
      ]
     },
     {
      "nome": "Javi Balboa",
      "pos": "FW",
      "anos": "2007–2017",
      "feito": {
       "pt": "Um dos artilheiros da CAN de 2015, com 3 gols.",
       "fr": "Co-meilleur buteur de la CAN 2015, avec 3 buts.",
       "en": "Joint top scorer at the 2015 Africa Cup of Nations, with 3 goals.",
       "ar": "أحد هدافي كأس أمم أفريقيا 2015 برصيد 3 أهداف."
      },
      "fontes": [
       [
        "RSSSF: African Nations Cup - Topscorers",
        "https://www.rsssf.org/tablesa/afrtops.html"
       ],
       [
        "Wikipedia: Africa Cup of Nations records and statistics",
        "https://en.wikipedia.org/wiki/Africa_Cup_of_Nations_records_and_statistics"
       ],
       [
        "Wikipedia: Javi Balboa",
        "https://en.wikipedia.org/wiki/Javi_Balboa"
       ]
      ]
     }
    ],
    "fem": [
     {
      "nome": "Genoveva Añonman",
      "pos": "FW",
      "anos": "2002–2018",
      "feito": {
       "pt": "Eleita Jogadora Africana do Ano pela CAF em 2012.",
       "fr": "Élue Joueuse africaine de l'année par la CAF en 2012.",
       "en": "Named CAF African Women's Player of the Year in 2012.",
       "ar": "اختارها الاتحاد الأفريقي أفضل لاعبة أفريقية في 2012."
      },
      "fontes": [
       [
        "RSSSF: African Women Player of the Year",
        "https://www.rsssf.org/miscellaneous/afr-wpoy.html"
       ],
       [
        "Wikipedia: African Women's Footballer of the Year",
        "https://en.wikipedia.org/wiki/African_Women%27s_Footballer_of_the_Year"
       ],
       [
        "Wikipedia: Genoveva Añonman",
        "https://en.wikipedia.org/wiki/Genoveva_A%C3%B1onman"
       ]
      ],
      "anosUma": true
     }
    ]
   },
   "GAB": {
    "masc": [
     {
      "nome": "Pierre-Emerick Aubameyang",
      "pos": "FW",
      "anos": "2009–2025",
      "feito": {
       "pt": "Eleito Jogador Africano do Ano pela CAF em 2015.",
       "fr": "Élu Joueur africain de l'année par la CAF en 2015.",
       "en": "Named CAF African Player of the Year in 2015.",
       "ar": "اختاره الاتحاد الأفريقي أفضل لاعب أفريقي في 2015."
      },
      "fontes": [
       [
        "RSSSF: African Player of the Year",
        "https://www.rsssf.org/miscellaneous/afr-poy.html"
       ],
       [
        "Wikipedia: African Footballer of the Year",
        "https://en.wikipedia.org/wiki/African_Footballer_of_the_Year"
       ],
       [
        "Wikipedia: Pierre-Emerick Aubameyang",
        "https://en.wikipedia.org/wiki/Pierre-Emerick_Aubameyang"
       ]
      ]
     }
    ],
    "fem": []
   },
   "STP": {
    "masc": [
     {
      "nome": "Luís Leal",
      "pos": "FW",
      "anos": "2012–",
      "feito": {
       "pt": "Maior artilheiro da história da seleção, com 11 gols.",
       "fr": "Meilleur buteur de l'histoire de la sélection, avec 11 buts.",
       "en": "The national team's all-time top scorer, with 11 goals.",
       "ar": "الهداف التاريخي للمنتخب برصيد 11 هدفاً."
      },
      "fontes": [
       [
        "RSSSF: Players with 100+ Caps and 30+ International Goals",
        "https://www.rsssf.org/miscellaneous/century.html"
       ],
       [
        "Wikipedia: São Tomé and Príncipe national football team",
        "https://en.wikipedia.org/wiki/S%C3%A3o_Tom%C3%A9_and_Pr%C3%ADncipe_national_football_team"
       ],
       [
        "Wikipedia: Luís Leal",
        "https://en.wikipedia.org/wiki/Lu%C3%ADs_Leal_(footballer,_born_1987)"
       ]
      ]
     },
     {
      "nome": "Joazhifel Soares",
      "pos": "MF",
      "anos": "2011–2023",
      "feito": {
       "pt": "Recordista de jogos pela seleção, com 36 partidas.",
       "fr": "Recordman des sélections, avec 36 matchs.",
       "en": "The national team's most-capped player, with 36 caps.",
       "ar": "صاحب الرقم القياسي في عدد المباريات الدولية مع المنتخب برصيد 36 مباراة."
      },
      "fontes": [
       [
        "RSSSF: Players with 100+ Caps and 30+ International Goals",
        "https://www.rsssf.org/miscellaneous/century.html"
       ],
       [
        "Wikipedia: São Tomé and Príncipe national football team",
        "https://en.wikipedia.org/wiki/S%C3%A3o_Tom%C3%A9_and_Pr%C3%ADncipe_national_football_team"
       ],
       [
        "Wikipedia: Joazhifel Soares",
        "https://en.wikipedia.org/wiki/Joazhifel_Soares"
       ]
      ]
     }
    ],
    "fem": []
   },
   "BDI": {
    "masc": [
     {
      "nome": "Fiston Abdul Razak",
      "pos": "FW",
      "anos": "2009–",
      "feito": {
       "pt": "Maior artilheiro da história da seleção, com 19 gols.",
       "fr": "Meilleur buteur de l'histoire de la sélection, avec 19 buts.",
       "en": "The national team's all-time top scorer, with 19 goals.",
       "ar": "الهداف التاريخي للمنتخب برصيد 19 هدفاً."
      },
      "fontes": [
       [
        "RSSSF: Record International Players",
        "https://www.rsssf.org/miscellaneous/buru-recintlp.html"
       ],
       [
        "Wikipedia: Burundi national football team",
        "https://en.wikipedia.org/wiki/Burundi_national_football_team"
       ],
       [
        "Wikipedia: Fiston Abdul Razak",
        "https://en.wikipedia.org/wiki/Fiston_Abdul_Razak"
       ]
      ]
     },
     {
      "nome": "Karim Nizigiyimana",
      "pos": "DF",
      "anos": "2004–2023",
      "feito": {
       "pt": "Recordista de jogos pela seleção.",
       "fr": "Recordman des sélections.",
       "en": "The national team's most-capped player.",
       "ar": "صاحب الرقم القياسي في عدد المباريات الدولية مع المنتخب."
      },
      "fontes": [
       [
        "RSSSF: Record International Players",
        "https://www.rsssf.org/miscellaneous/buru-recintlp.html"
       ],
       [
        "Wikipedia: Burundi national football team",
        "https://en.wikipedia.org/wiki/Burundi_national_football_team"
       ],
       [
        "Wikipedia: Karim Nizigiyimana",
        "https://en.wikipedia.org/wiki/Karim_Nizigiyimana"
       ]
      ]
     },
     {
      "nome": "Saidi Ntibazonkiza",
      "pos": "FW",
      "anos": "2004–",
      "feito": {
       "pt": "Segundo maior artilheiro da história da seleção, com 13 gols.",
       "fr": "Deuxième meilleur buteur de l'histoire de la sélection, avec 13 buts.",
       "en": "The national team's second-highest scorer of all time, with 13 goals.",
       "ar": "ثاني أفضل هداف في تاريخ المنتخب برصيد 13 هدفاً."
      },
      "fontes": [
       [
        "RSSSF: Record International Players",
        "https://www.rsssf.org/miscellaneous/buru-recintlp.html"
       ],
       [
        "Wikipedia: Burundi national football team",
        "https://en.wikipedia.org/wiki/Burundi_national_football_team"
       ],
       [
        "Wikipedia: Saidi Ntibazonkiza",
        "https://en.wikipedia.org/wiki/Saidi_Ntibazonkiza"
       ]
      ]
     }
    ],
    "fem": []
   },
   "DJI": {
    "masc": [
     {
      "nome": "Samuel Akinbinu",
      "pos": "FW",
      "anos": "2021–",
      "feito": {
       "pt": "Maior artilheiro da história da seleção, com 11 gols.",
       "fr": "Meilleur buteur de l'histoire de la sélection, avec 11 buts.",
       "en": "The national team's all-time top scorer, with 11 goals.",
       "ar": "الهداف التاريخي للمنتخب برصيد 11 هدفاً."
      },
      "fontes": [
       [
        "RSSSF: Players with 100+ Caps and 30+ International Goals",
        "https://www.rsssf.org/miscellaneous/century.html"
       ],
       [
        "Wikipedia: Djibouti national football team",
        "https://en.wikipedia.org/wiki/Djibouti_national_football_team"
       ],
       [
        "Wikipedia: Samuel Akinbinu",
        "https://en.wikipedia.org/wiki/Samuel_Akinbinu"
       ]
      ]
     },
     {
      "nome": "Ali Youssouf Farada",
      "pos": null,
      "anos": "2017–",
      "feito": {
       "pt": "Recordista de jogos pela seleção, com 41 partidas.",
       "fr": "Recordman des sélections, avec 41 matchs.",
       "en": "The national team's most-capped player, with 41 caps.",
       "ar": "صاحب الرقم القياسي في عدد المباريات الدولية مع المنتخب برصيد 41 مباراة."
      },
      "fontes": [
       [
        "RSSSF: Players with 100+ Caps and 30+ International Goals",
        "https://www.rsssf.org/miscellaneous/century.html"
       ],
       [
        "Wikipedia: Djibouti national football team",
        "https://en.wikipedia.org/wiki/Djibouti_national_football_team"
       ]
      ]
     }
    ],
    "fem": []
   },
   "ERI": {
    "masc": [
     {
      "nome": "Yidnekachew Shimangus",
      "pos": "FW",
      "anos": "1998–2007",
      "feito": {
       "pt": "Recordista de jogos pela seleção, com 23 partidas.",
       "fr": "Recordman des sélections, avec 23 matchs.",
       "en": "The national team's most-capped player, with 23 caps.",
       "ar": "صاحب الرقم القياسي في عدد المباريات الدولية مع المنتخب برصيد 23 مباراة."
      },
      "fontes": [
       [
        "RSSSF: Players with 100+ Caps and 30+ International Goals",
        "https://www.rsssf.org/miscellaneous/century.html"
       ],
       [
        "Wikipedia: Eritrea national football team",
        "https://en.wikipedia.org/wiki/Eritrea_national_football_team"
       ],
       [
        "Wikipedia: Yidnekachew Shimangus",
        "https://en.wikipedia.org/wiki/Yidnekachew_Shimangus"
       ]
      ]
     }
    ],
    "fem": []
   },
   "ETH": {
    "masc": [
     {
      "nome": "Getaneh Kebede",
      "pos": "FW",
      "anos": "2010–2022",
      "feito": {
       "pt": "Maior artilheiro da história da seleção, com 33 gols.",
       "fr": "Meilleur buteur de l'histoire de la sélection, avec 33 buts.",
       "en": "The national team's all-time top scorer, with 33 goals.",
       "ar": "الهداف التاريخي للمنتخب برصيد 33 هدفاً."
      },
      "fontes": [
       [
        "RSSSF: Players with 100+ Caps and 30+ International Goals",
        "https://www.rsssf.org/miscellaneous/century.html"
       ],
       [
        "Wikipedia: Ethiopia national football team",
        "https://en.wikipedia.org/wiki/Ethiopia_national_football_team"
       ],
       [
        "Wikipedia: Getaneh Kebede",
        "https://en.wikipedia.org/wiki/Getaneh_Kebede"
       ]
      ]
     },
     {
      "nome": "Shimelis Bekele",
      "pos": "MF",
      "anos": "2010–2023",
      "feito": {
       "pt": "Recordista de jogos pela seleção, com 81 partidas.",
       "fr": "Recordman des sélections, avec 81 matchs.",
       "en": "The national team's most-capped player, with 81 caps.",
       "ar": "صاحب الرقم القياسي في عدد المباريات الدولية مع المنتخب برصيد 81 مباراة."
      },
      "fontes": [
       [
        "RSSSF: Players with 100+ Caps and 30+ International Goals",
        "https://www.rsssf.org/miscellaneous/century.html"
       ],
       [
        "Wikipedia: Ethiopia national football team",
        "https://en.wikipedia.org/wiki/Ethiopia_national_football_team"
       ],
       [
        "Wikipedia: Shimelis Bekele",
        "https://en.wikipedia.org/wiki/Shimelis_Bekele"
       ]
      ]
     },
     {
      "nome": "Mengistu Worku",
      "pos": "FW",
      "anos": "1959–1970",
      "feito": {
       "pt": "Um dos artilheiros da CAN de 1962, com 3 gols.",
       "fr": "Co-meilleur buteur de la CAN 1962, avec 3 buts.",
       "en": "Joint top scorer at the 1962 Africa Cup of Nations, with 3 goals.",
       "ar": "أحد هدافي كأس أمم أفريقيا 1962 برصيد 3 أهداف."
      },
      "fontes": [
       [
        "RSSSF: African Nations Cup - Topscorers",
        "https://www.rsssf.org/tablesa/afrtops.html"
       ],
       [
        "Wikipedia: Africa Cup of Nations records and statistics",
        "https://en.wikipedia.org/wiki/Africa_Cup_of_Nations_records_and_statistics"
       ],
       [
        "Wikipedia: Mengistu Worku",
        "https://en.wikipedia.org/wiki/Mengistu_Worku"
       ]
      ],
      "anosUma": true
     }
    ],
    "fem": []
   },
   "KEN": {
    "masc": [
     {
      "nome": "Musa Otieno",
      "pos": "DF",
      "anos": "1993–2009",
      "feito": {
       "pt": "Recordista de jogos pela seleção, com 90 partidas.",
       "fr": "Recordman des sélections, avec 90 matchs.",
       "en": "The national team's most-capped player, with 90 caps.",
       "ar": "صاحب الرقم القياسي في عدد المباريات الدولية مع المنتخب برصيد 90 مباراة."
      },
      "fontes": [
       [
        "RSSSF: Record International Players",
        "https://www.rsssf.org/miscellaneous/kenya-recintlp.html"
       ],
       [
        "Wikipedia: Kenya national football team",
        "https://en.wikipedia.org/wiki/Kenya_national_football_team"
       ],
       [
        "Wikipedia: Musa Otieno",
        "https://en.wikipedia.org/wiki/Musa_Otieno"
       ]
      ]
     }
    ],
    "fem": []
   },
   "RWA": {
    "masc": [
     {
      "nome": "Olivier Karekezi",
      "pos": "FW",
      "anos": "2000–2013",
      "feito": {
       "pt": "Maior artilheiro da história da seleção, com 24 gols.",
       "fr": "Meilleur buteur de l'histoire de la sélection, avec 24 buts.",
       "en": "The national team's all-time top scorer, with 24 goals.",
       "ar": "الهداف التاريخي للمنتخب برصيد 24 هدفاً."
      },
      "fontes": [
       [
        "RSSSF: Record International Players",
        "https://www.rsssf.org/miscellaneous/rwan-recintlp.html"
       ],
       [
        "Wikipedia: Rwanda national football team",
        "https://en.wikipedia.org/wiki/Rwanda_national_football_team"
       ],
       [
        "Wikipedia: Olivier Karekezi",
        "https://en.wikipedia.org/wiki/Olivier_Karekezi"
       ]
      ],
      "anosUma": true
     },
     {
      "nome": "Haruna Niyonzima",
      "pos": "MF",
      "anos": "2006–2022",
      "feito": {
       "pt": "Recordista de jogos pela seleção.",
       "fr": "Recordman des sélections.",
       "en": "The national team's most-capped player.",
       "ar": "صاحب الرقم القياسي في عدد المباريات الدولية مع المنتخب."
      },
      "fontes": [
       [
        "RSSSF: Record International Players",
        "https://www.rsssf.org/miscellaneous/rwan-recintlp.html"
       ],
       [
        "Wikipedia: Rwanda national football team",
        "https://en.wikipedia.org/wiki/Rwanda_national_football_team"
       ],
       [
        "Wikipedia: Haruna Niyonzima",
        "https://en.wikipedia.org/wiki/Haruna_Niyonzima"
       ]
      ]
     },
     {
      "nome": "Jacques Tuyisenge",
      "pos": "FW",
      "anos": "2011–2022",
      "feito": {
       "pt": "Segundo maior artilheiro da história da seleção, com 16 gols.",
       "fr": "Deuxième meilleur buteur de l'histoire de la sélection, avec 16 buts.",
       "en": "The national team's second-highest scorer of all time, with 16 goals.",
       "ar": "ثاني أفضل هداف في تاريخ المنتخب برصيد 16 هدفاً."
      },
      "fontes": [
       [
        "RSSSF: Record International Players",
        "https://www.rsssf.org/miscellaneous/rwan-recintlp.html"
       ],
       [
        "Wikipedia: Rwanda national football team",
        "https://en.wikipedia.org/wiki/Rwanda_national_football_team"
       ],
       [
        "Wikipedia: Jacques Tuyisenge",
        "https://en.wikipedia.org/wiki/Jacques_Tuyisenge"
       ]
      ]
     }
    ],
    "fem": []
   },
   "SOM": {
    "masc": [
     {
      "nome": "Omar Abdulkadir",
      "pos": null,
      "anos": "1999–2007",
      "feito": {
       "pt": "Recordista de jogos pela seleção, com 31 partidas.",
       "fr": "Recordman des sélections, avec 31 matchs.",
       "en": "The national team's most-capped player, with 31 caps.",
       "ar": "صاحب الرقم القياسي في عدد المباريات الدولية مع المنتخب برصيد 31 مباراة."
      },
      "fontes": [
       [
        "RSSSF: Players with 100+ Caps and 30+ International Goals",
        "https://www.rsssf.org/miscellaneous/century.html"
       ],
       [
        "Wikipedia: Somalia national football team",
        "https://en.wikipedia.org/wiki/Somalia_national_football_team"
       ]
      ]
     }
    ],
    "fem": []
   },
   "SSD": {
    "masc": [
     {
      "nome": "Peter Chol",
      "pos": "MF",
      "anos": "2015–",
      "feito": {
       "pt": "Recordista de jogos pela seleção.",
       "fr": "Recordman des sélections.",
       "en": "The national team's most-capped player.",
       "ar": "صاحب الرقم القياسي في عدد المباريات الدولية مع المنتخب."
      },
      "fontes": [
       [
        "RSSSF: Players with 100+ Caps and 30+ International Goals",
        "https://www.rsssf.org/miscellaneous/century.html"
       ],
       [
        "Wikipedia: South Sudan national football team",
        "https://en.wikipedia.org/wiki/South_Sudan_national_football_team"
       ],
       [
        "Wikipedia: Peter Chol",
        "https://en.wikipedia.org/wiki/Peter_Chol"
       ]
      ]
     }
    ],
    "fem": []
   },
   "SDN": {
    "masc": [
     {
      "nome": "Nasr Eddin Abbas",
      "pos": "FW",
      "anos": "1963–1972",
      "feito": {
       "pt": "Maior artilheiro da história da seleção, com 27 gols.",
       "fr": "Meilleur buteur de l'histoire de la sélection, avec 27 buts.",
       "en": "The national team's all-time top scorer, with 27 goals.",
       "ar": "الهداف التاريخي للمنتخب برصيد 27 هدفاً."
      },
      "fontes": [
       [
        "RSSSF: Record International Players",
        "https://www.rsssf.org/miscellaneous/soed-recintlp.html"
       ],
       [
        "Wikipedia: Sudan national football team",
        "https://en.wikipedia.org/wiki/Sudan_national_football_team"
       ],
       [
        "Wikipedia: Nasr Eddin Abbas",
        "https://en.wikipedia.org/wiki/Nasr_Eddin_Abbas"
       ]
      ]
     },
     {
      "nome": "Haitham Mustafa",
      "pos": "MF",
      "anos": "1998–2012",
      "feito": {
       "pt": "Recordista de jogos pela seleção.",
       "fr": "Recordman des sélections.",
       "en": "The national team's most-capped player.",
       "ar": "صاحب الرقم القياسي في عدد المباريات الدولية مع المنتخب."
      },
      "fontes": [
       [
        "RSSSF: Record International Players",
        "https://www.rsssf.org/miscellaneous/soed-recintlp.html"
       ],
       [
        "Wikipedia: Sudan national football team",
        "https://en.wikipedia.org/wiki/Sudan_national_football_team"
       ],
       [
        "Wikipedia: Haitham Mustafa",
        "https://en.wikipedia.org/wiki/Haitham_Mustafa"
       ]
      ]
     },
     {
      "nome": "Haytham Tambal",
      "pos": "FW",
      "anos": "2003–2011",
      "feito": {
       "pt": "Segundo maior artilheiro da história da seleção, com 24 gols.",
       "fr": "Deuxième meilleur buteur de l'histoire de la sélection, avec 24 buts.",
       "en": "The national team's second-highest scorer of all time, with 24 goals.",
       "ar": "ثاني أفضل هداف في تاريخ المنتخب برصيد 24 هدفاً."
      },
      "fontes": [
       [
        "RSSSF: Record International Players",
        "https://www.rsssf.org/miscellaneous/soed-recintlp.html"
       ],
       [
        "Wikipedia: Sudan national football team",
        "https://en.wikipedia.org/wiki/Sudan_national_football_team"
       ],
       [
        "Wikipedia: Haytham Tambal",
        "https://en.wikipedia.org/wiki/Haytham_Tambal"
       ]
      ]
     }
    ],
    "fem": []
   },
   "TAN": {
    "masc": [
     {
      "nome": "Erasto Nyoni",
      "pos": "MF",
      "anos": "2006–2021",
      "feito": {
       "pt": "Recordista de jogos pela seleção, com 108 partidas.",
       "fr": "Recordman des sélections, avec 108 matchs.",
       "en": "The national team's most-capped player, with 108 caps.",
       "ar": "صاحب الرقم القياسي في عدد المباريات الدولية مع المنتخب برصيد 108 مباريات."
      },
      "fontes": [
       [
        "RSSSF: Players with 100+ Caps and 30+ International Goals",
        "https://www.rsssf.org/miscellaneous/century.html"
       ],
       [
        "Wikipedia: Tanzania national football team",
        "https://en.wikipedia.org/wiki/Tanzania_national_football_team"
       ],
       [
        "Wikipedia: Erasto Nyoni",
        "https://en.wikipedia.org/wiki/Erasto_Nyoni"
       ]
      ]
     },
     {
      "nome": "Simon Msuva",
      "pos": "FW",
      "anos": "2012–",
      "feito": {
       "pt": "Alcançou a marca de 100 jogos pela seleção, com 103 no total.",
       "fr": "A atteint la barre des 100 sélections, avec 103 au total.",
       "en": "Reached 100 caps for the national team, with 103 in total.",
       "ar": "بلغ 100 مباراة دولية مع المنتخب، ومجموع مبارياته 103."
      },
      "fontes": [
       [
        "RSSSF: Players with 100+ Caps and 30+ International Goals",
        "https://www.rsssf.org/miscellaneous/century.html"
       ],
       [
        "Wikipedia: Tanzania national football team",
        "https://en.wikipedia.org/wiki/Tanzania_national_football_team"
       ],
       [
        "Wikipedia: Simon Msuva",
        "https://en.wikipedia.org/wiki/Simon_Msuva"
       ]
      ]
     }
    ],
    "fem": []
   },
   "UGA": {
    "masc": [
     {
      "nome": "Emmanuel Okwi",
      "pos": "FW",
      "anos": "2009–2023",
      "feito": {
       "pt": "Maior artilheiro da história da seleção, com 28 gols.",
       "fr": "Meilleur buteur de l'histoire de la sélection, avec 28 buts.",
       "en": "The national team's all-time top scorer, with 28 goals.",
       "ar": "الهداف التاريخي للمنتخب برصيد 28 هدفاً."
      },
      "fontes": [
       [
        "RSSSF: Players with 100+ Caps and 30+ International Goals",
        "https://www.rsssf.org/miscellaneous/century.html"
       ],
       [
        "Wikipedia: Uganda national football team",
        "https://en.wikipedia.org/wiki/Uganda_national_football_team"
       ],
       [
        "Wikipedia: Emmanuel Okwi",
        "https://en.wikipedia.org/wiki/Emmanuel_Okwi"
       ]
      ]
     },
     {
      "nome": "Godfrey Walusimbi",
      "pos": "DF",
      "anos": "2009–2019",
      "feito": {
       "pt": "Recordista de jogos pela seleção, com 105 partidas.",
       "fr": "Recordman des sélections, avec 105 matchs.",
       "en": "The national team's most-capped player, with 105 caps.",
       "ar": "صاحب الرقم القياسي في عدد المباريات الدولية مع المنتخب برصيد 105 مباريات."
      },
      "fontes": [
       [
        "RSSSF: Players with 100+ Caps and 30+ International Goals",
        "https://www.rsssf.org/miscellaneous/century.html"
       ],
       [
        "Wikipedia: Uganda national football team",
        "https://en.wikipedia.org/wiki/Uganda_national_football_team"
       ],
       [
        "Wikipedia: Godfrey Walusimbi",
        "https://en.wikipedia.org/wiki/Godfrey_Walusimbi"
       ]
      ]
     },
     {
      "nome": "Phillip Omondi",
      "pos": "FW",
      "anos": "1973–1987",
      "feito": {
       "pt": "Um dos artilheiros da CAN de 1978, com 3 gols.",
       "fr": "Co-meilleur buteur de la CAN 1978, avec 3 buts.",
       "en": "Joint top scorer at the 1978 Africa Cup of Nations, with 3 goals.",
       "ar": "أحد هدافي كأس أمم أفريقيا 1978 برصيد 3 أهداف."
      },
      "fontes": [
       [
        "RSSSF: African Nations Cup - Topscorers",
        "https://www.rsssf.org/tablesa/afrtops.html"
       ],
       [
        "Wikipedia: Africa Cup of Nations records and statistics",
        "https://en.wikipedia.org/wiki/Africa_Cup_of_Nations_records_and_statistics"
       ],
       [
        "Wikipedia: Phillip Omondi",
        "https://en.wikipedia.org/wiki/Phillip_Omondi"
       ]
      ],
      "anosUma": true
     }
    ],
    "fem": []
   },
   "ANG": {
    "masc": [
     {
      "nome": "Flávio Amado",
      "pos": "FW",
      "anos": "2000–2012",
      "feito": {
       "pt": "Recordista de jogos pela seleção, com 91 partidas.",
       "fr": "Recordman des sélections, avec 91 matchs.",
       "en": "The national team's most-capped player, with 91 caps.",
       "ar": "صاحب الرقم القياسي في عدد المباريات الدولية مع المنتخب برصيد 91 مباراة."
      },
      "fontes": [
       [
        "RSSSF: Record International Players",
        "https://www.rsssf.org/miscellaneous/ango-recintlp.html"
       ],
       [
        "Wikipedia: Angola national football team",
        "https://en.wikipedia.org/wiki/Angola_national_football_team"
       ],
       [
        "Wikipedia: Flávio Amado",
        "https://en.wikipedia.org/wiki/Fl%C3%A1vio_Amado"
       ]
      ]
     },
     {
      "nome": "Akwá",
      "pos": "FW",
      "anos": "1995–2006",
      "feito": {
       "pt": "Maior artilheiro da história da seleção.",
       "fr": "Meilleur buteur de l'histoire de la sélection.",
       "en": "The national team's all-time top scorer.",
       "ar": "الهداف التاريخي للمنتخب."
      },
      "fontes": [
       [
        "RSSSF: Record International Players",
        "https://www.rsssf.org/miscellaneous/ango-recintlp.html"
       ],
       [
        "Wikipedia: Angola national football team",
        "https://en.wikipedia.org/wiki/Angola_national_football_team"
       ],
       [
        "Wikipedia: Akwá",
        "https://en.wikipedia.org/wiki/Akw%C3%A1"
       ]
      ]
     },
     {
      "nome": "Manucho",
      "pos": "FW",
      "anos": "2006–2017",
      "feito": {
       "pt": "Um dos artilheiros da CAN de 2012, com 3 gols.",
       "fr": "Co-meilleur buteur de la CAN 2012, avec 3 buts.",
       "en": "Joint top scorer at the 2012 Africa Cup of Nations, with 3 goals.",
       "ar": "أحد هدافي كأس أمم أفريقيا 2012 برصيد 3 أهداف."
      },
      "fontes": [
       [
        "RSSSF: African Nations Cup - Topscorers",
        "https://www.rsssf.org/tablesa/afrtops.html"
       ],
       [
        "Wikipedia: Africa Cup of Nations records and statistics",
        "https://en.wikipedia.org/wiki/Africa_Cup_of_Nations_records_and_statistics"
       ],
       [
        "Wikipedia: Manucho",
        "https://en.wikipedia.org/wiki/Manucho"
       ]
      ]
     }
    ],
    "fem": []
   },
   "BOT": {
    "masc": [
     {
      "nome": "Jerome Ramatlhakwane",
      "pos": "FW",
      "anos": "2006–2018",
      "feito": {
       "pt": "Maior artilheiro da história da seleção, com 24 gols.",
       "fr": "Meilleur buteur de l'histoire de la sélection, avec 24 buts.",
       "en": "The national team's all-time top scorer, with 24 goals.",
       "ar": "الهداف التاريخي للمنتخب برصيد 24 هدفاً."
      },
      "fontes": [
       [
        "RSSSF: Record International Players",
        "https://www.rsssf.org/miscellaneous/bots-recintlp.html"
       ],
       [
        "Wikipedia: Botswana national football team",
        "https://en.wikipedia.org/wiki/Botswana_national_football_team"
       ],
       [
        "Wikipedia: Jerome Ramatlhakwane",
        "https://en.wikipedia.org/wiki/Jerome_Ramatlhakwane"
       ]
      ]
     },
     {
      "nome": "Mosha Gaolaolwe",
      "pos": "DF",
      "anos": "2013–",
      "feito": {
       "pt": "Recordista de jogos pela seleção.",
       "fr": "Recordman des sélections.",
       "en": "The national team's most-capped player.",
       "ar": "صاحب الرقم القياسي في عدد المباريات الدولية مع المنتخب."
      },
      "fontes": [
       [
        "RSSSF: Record International Players",
        "https://www.rsssf.org/miscellaneous/bots-recintlp.html"
       ],
       [
        "Wikipedia: Botswana national football team",
        "https://en.wikipedia.org/wiki/Botswana_national_football_team"
       ],
       [
        "Wikipedia: Mosha Gaolaolwe",
        "https://en.wikipedia.org/wiki/Mosha_Gaolaolwe"
       ]
      ]
     },
     {
      "nome": "Dipsy Selolwane",
      "pos": "MF",
      "anos": "1998–2012",
      "feito": {
       "pt": "Segundo maior artilheiro da história da seleção, com 18 gols.",
       "fr": "Deuxième meilleur buteur de l'histoire de la sélection, avec 18 buts.",
       "en": "The national team's second-highest scorer of all time, with 18 goals.",
       "ar": "ثاني أفضل هداف في تاريخ المنتخب برصيد 18 هدفاً."
      },
      "fontes": [
       [
        "RSSSF: Record International Players",
        "https://www.rsssf.org/miscellaneous/bots-recintlp.html"
       ],
       [
        "Wikipedia: Botswana national football team",
        "https://en.wikipedia.org/wiki/Botswana_national_football_team"
       ],
       [
        "Wikipedia: Dipsy Selolwane",
        "https://en.wikipedia.org/wiki/Dipsy_Selolwane"
       ]
      ]
     }
    ],
    "fem": []
   },
   "COM": {
    "masc": [
     {
      "nome": "Youssouf M'Changama",
      "pos": "MF",
      "anos": "2010–",
      "feito": {
       "pt": "Recordista de jogos pela seleção, com 78 partidas.",
       "fr": "Recordman des sélections, avec 78 matchs.",
       "en": "The national team's most-capped player, with 78 caps.",
       "ar": "صاحب الرقم القياسي في عدد المباريات الدولية مع المنتخب برصيد 78 مباراة."
      },
      "fontes": [
       [
        "RSSSF: Record International Players",
        "https://www.rsssf.org/miscellaneous/como-recintlp.html"
       ],
       [
        "Wikipedia: Comoros national football team",
        "https://en.wikipedia.org/wiki/Comoros_national_football_team"
       ],
       [
        "Wikipedia: Youssouf M'Changama",
        "https://en.wikipedia.org/wiki/Youssouf_M'Changama"
       ]
      ]
     },
     {
      "nome": "El Fardou Ben Nabouhane",
      "pos": "FW",
      "anos": "2014–2025",
      "feito": {
       "pt": "Maior artilheiro da história da seleção, com 20 gols.",
       "fr": "Meilleur buteur de l'histoire de la sélection, avec 20 buts.",
       "en": "The national team's all-time top scorer, with 20 goals.",
       "ar": "الهداف التاريخي للمنتخب برصيد 20 هدفاً."
      },
      "fontes": [
       [
        "RSSSF: Record International Players",
        "https://www.rsssf.org/miscellaneous/como-recintlp.html"
       ],
       [
        "Wikipedia: Comoros national football team",
        "https://en.wikipedia.org/wiki/Comoros_national_football_team"
       ],
       [
        "Wikipedia: El Fardou Ben Nabouhane",
        "https://en.wikipedia.org/wiki/El_Fardou_Ben_Nabouhane"
       ]
      ]
     }
    ],
    "fem": []
   },
   "SWZ": {
    "masc": [
     {
      "nome": "Sabelo Ndzinisa",
      "pos": "FW",
      "anos": "2012–",
      "feito": {
       "pt": "Maior artilheiro da história da seleção, com 17 gols.",
       "fr": "Meilleur buteur de l'histoire de la sélection, avec 17 buts.",
       "en": "The national team's all-time top scorer, with 17 goals.",
       "ar": "الهداف التاريخي للمنتخب برصيد 17 هدفاً."
      },
      "fontes": [
       [
        "RSSSF: Players with 100+ Caps and 30+ International Goals",
        "https://www.rsssf.org/miscellaneous/century.html"
       ],
       [
        "Wikipedia: Eswatini national football team",
        "https://en.wikipedia.org/wiki/Eswatini_national_football_team"
       ],
       [
        "Wikipedia: Sabelo Ndzinisa",
        "https://en.wikipedia.org/wiki/Sabelo_Ndzinisa"
       ]
      ]
     }
    ],
    "fem": []
   },
   "LES": {
    "masc": [
     {
      "nome": "Jane Thabantso",
      "pos": "FW",
      "anos": "2014–",
      "feito": {
       "pt": "Maior artilheiro da história da seleção, com 15 gols.",
       "fr": "Meilleur buteur de l'histoire de la sélection, avec 15 buts.",
       "en": "The national team's all-time top scorer, with 15 goals.",
       "ar": "الهداف التاريخي للمنتخب برصيد 15 هدفاً."
      },
      "fontes": [
       [
        "RSSSF: Players with 100+ Caps and 30+ International Goals",
        "https://www.rsssf.org/miscellaneous/century.html"
       ],
       [
        "Wikipedia: Lesotho national football team",
        "https://en.wikipedia.org/wiki/Lesotho_national_football_team"
       ],
       [
        "Wikipedia: Jane Thabantso",
        "https://en.wikipedia.org/wiki/Jane_Thabantso"
       ]
      ]
     }
    ],
    "fem": []
   },
   "MAD": {
    "masc": [
     {
      "nome": "Paulin Voavy",
      "pos": "FW",
      "anos": "2007–2022",
      "feito": {
       "pt": "Maior artilheiro da história da seleção, com 15 gols.",
       "fr": "Meilleur buteur de l'histoire de la sélection, avec 15 buts.",
       "en": "The national team's all-time top scorer, with 15 goals.",
       "ar": "الهداف التاريخي للمنتخب برصيد 15 هدفاً."
      },
      "fontes": [
       [
        "RSSSF: Record International Players",
        "https://www.rsssf.org/miscellaneous/madag-recintlp.html"
       ],
       [
        "Wikipedia: Madagascar national football team",
        "https://en.wikipedia.org/wiki/Madagascar_national_football_team"
       ],
       [
        "Wikipedia: Paulin Voavy",
        "https://en.wikipedia.org/wiki/Paulin_Voavy"
       ]
      ],
      "anosUma": true
     }
    ],
    "fem": []
   },
   "MWI": {
    "masc": [
     {
      "nome": "Kinnah Phiri",
      "pos": "FW",
      "anos": "1973–1981",
      "feito": {
       "pt": "Maior artilheiro da história da seleção, com 71 gols.",
       "fr": "Meilleur buteur de l'histoire de la sélection, avec 71 buts.",
       "en": "The national team's all-time top scorer, with 71 goals.",
       "ar": "الهداف التاريخي للمنتخب برصيد 71 هدفاً."
      },
      "fontes": [
       [
        "RSSSF: Record International Players",
        "https://www.rsssf.org/miscellaneous/malaw-recintlp.html"
       ],
       [
        "Wikipedia: Malawi national football team",
        "https://en.wikipedia.org/wiki/Malawi_national_football_team"
       ],
       [
        "Wikipedia: Kinnah Phiri",
        "https://en.wikipedia.org/wiki/Kinnah_Phiri"
       ]
      ]
     },
     {
      "nome": "Young Chimodzi",
      "pos": "DF",
      "anos": "1979–1995",
      "feito": {
       "pt": "Recordista de jogos pela seleção, com 159 partidas.",
       "fr": "Recordman des sélections, avec 159 matchs.",
       "en": "The national team's most-capped player, with 159 caps.",
       "ar": "صاحب الرقم القياسي في عدد المباريات الدولية مع المنتخب برصيد 159 مباراة."
      },
      "fontes": [
       [
        "RSSSF: Record International Players",
        "https://www.rsssf.org/miscellaneous/malaw-recintlp.html"
       ],
       [
        "Wikipedia: Malawi national football team",
        "https://en.wikipedia.org/wiki/Malawi_national_football_team"
       ],
       [
        "Wikipedia: Young Chimodzi",
        "https://en.wikipedia.org/wiki/Young_Chimodzi"
       ]
      ]
     },
     {
      "nome": "Jack Chamangwana",
      "pos": "DF",
      "anos": "1975–1985",
      "feito": {
       "pt": "Alcançou a marca de 100 jogos pela seleção, com 133 no total.",
       "fr": "A atteint la barre des 100 sélections, avec 133 au total.",
       "en": "Reached 100 caps for the national team, with 133 in total.",
       "ar": "بلغ 100 مباراة دولية مع المنتخب، ومجموع مبارياته 133."
      },
      "fontes": [
       [
        "RSSSF: Record International Players",
        "https://www.rsssf.org/miscellaneous/malaw-recintlp.html"
       ],
       [
        "Wikipedia: Malawi national football team",
        "https://en.wikipedia.org/wiki/Malawi_national_football_team"
       ],
       [
        "Wikipedia: Jack Chamangwana",
        "https://en.wikipedia.org/wiki/Jack_Chamangwana"
       ]
      ]
     }
    ],
    "fem": [
     {
      "nome": "Temwa Chaŵinga",
      "pos": "FW",
      "anos": "2016–",
      "feito": {
       "pt": "Eleita Jogadora Africana do Ano pela CAF em 2026.",
       "fr": "Élue Joueuse africaine de l'année par la CAF en 2026.",
       "en": "Named CAF African Women's Player of the Year in 2026.",
       "ar": "اختارها الاتحاد الأفريقي أفضل لاعبة أفريقية في 2026."
      },
      "fontes": [
       [
        "Wikipedia: African Women's Footballer of the Year",
        "https://en.wikipedia.org/wiki/African_Women%27s_Footballer_of_the_Year"
       ],
       [
        "CAF: CAF Awards 2026",
        "https://www.cafonline.com/news/achraf-hakimi-and-temwa-chawinga-crowned-african-players-of-the-year-at-a-star-studded-2026-caf-awards-ceremony-in-lagos/"
       ],
       [
        "Wikipedia: Temwa Chaŵinga",
        "https://en.wikipedia.org/wiki/Temwa_Cha%C5%B5inga"
       ]
      ],
      "anosUma": true
     }
    ]
   },
   "MRI": {
    "masc": [
     {
      "nome": "Daniel Imbert",
      "pos": "FW",
      "anos": "1972–1983",
      "feito": {
       "pt": "Maior artilheiro da história da seleção, com 17 gols.",
       "fr": "Meilleur buteur de l'histoire de la sélection, avec 17 buts.",
       "en": "The national team's all-time top scorer, with 17 goals.",
       "ar": "الهداف التاريخي للمنتخب برصيد 17 هدفاً."
      },
      "fontes": [
       [
        "RSSSF: Record International Players",
        "https://www.rsssf.org/miscellaneous/mauri-recintlp.html"
       ],
       [
        "Wikipedia: Mauritius national football team",
        "https://en.wikipedia.org/wiki/Mauritius_national_football_team"
       ],
       [
        "Wikipedia: Daniel Imbert",
        "https://en.wikipedia.org/wiki/Daniel_Imbert"
       ]
      ]
     },
     {
      "nome": "Henri Speville",
      "pos": "DF",
      "anos": "1995–2007",
      "feito": {
       "pt": "Recordista de jogos pela seleção, com 72 partidas.",
       "fr": "Recordman des sélections, avec 72 matchs.",
       "en": "The national team's most-capped player, with 72 caps.",
       "ar": "صاحب الرقم القياسي في عدد المباريات الدولية مع المنتخب برصيد 72 مباراة."
      },
      "fontes": [
       [
        "RSSSF: Record International Players",
        "https://www.rsssf.org/miscellaneous/mauri-recintlp.html"
       ],
       [
        "Wikipedia: Mauritius national football team",
        "https://en.wikipedia.org/wiki/Mauritius_national_football_team"
       ],
       [
        "Wikipedia: Henri Speville",
        "https://en.wikipedia.org/wiki/Henri_Speville"
       ]
      ]
     },
     {
      "nome": "Jean-Yves L'Enflé",
      "pos": null,
      "anos": "1976–1984",
      "feito": {
       "pt": "Segundo maior artilheiro da história da seleção, com 15 gols.",
       "fr": "Deuxième meilleur buteur de l'histoire de la sélection, avec 15 buts.",
       "en": "The national team's second-highest scorer of all time, with 15 goals.",
       "ar": "ثاني أفضل هداف في تاريخ المنتخب برصيد 15 هدفاً."
      },
      "fontes": [
       [
        "RSSSF: Record International Players",
        "https://www.rsssf.org/miscellaneous/mauri-recintlp.html"
       ],
       [
        "Wikipedia: Mauritius national football team",
        "https://en.wikipedia.org/wiki/Mauritius_national_football_team"
       ]
      ]
     }
    ],
    "fem": []
   },
   "MOZ": {
    "masc": [
     {
      "nome": "Domingues",
      "pos": "MF",
      "anos": "2004–2026",
      "feito": {
       "pt": "Recordista de jogos pela seleção, com 124 partidas.",
       "fr": "Recordman des sélections, avec 124 matchs.",
       "en": "The national team's most-capped player, with 124 caps.",
       "ar": "صاحب الرقم القياسي في عدد المباريات الدولية مع المنتخب برصيد 124 مباراة."
      },
      "fontes": [
       [
        "RSSSF: Record International Players",
        "https://www.rsssf.org/miscellaneous/moz-recintlp.html"
       ],
       [
        "Wikipedia: Mozambique national football team",
        "https://en.wikipedia.org/wiki/Mozambique_national_football_team"
       ],
       [
        "Wikipedia: Domingues",
        "https://en.wikipedia.org/wiki/Domingues"
       ]
      ]
     },
     {
      "nome": "Tico-Tico",
      "pos": "FW",
      "anos": "1992–2010",
      "feito": {
       "pt": "Maior artilheiro da história da seleção, com 30 gols.",
       "fr": "Meilleur buteur de l'histoire de la sélection, avec 30 buts.",
       "en": "The national team's all-time top scorer, with 30 goals.",
       "ar": "الهداف التاريخي للمنتخب برصيد 30 هدفاً."
      },
      "fontes": [
       [
        "RSSSF: Record International Players",
        "https://www.rsssf.org/miscellaneous/moz-recintlp.html"
       ],
       [
        "Wikipedia: Mozambique national football team",
        "https://en.wikipedia.org/wiki/Mozambique_national_football_team"
       ],
       [
        "Wikipedia: Tico-Tico",
        "https://en.wikipedia.org/wiki/Tico-Tico"
       ]
      ]
     }
    ],
    "fem": []
   },
   "NAM": {
    "masc": [
     {
      "nome": "Peter Shalulile",
      "pos": "FW",
      "anos": "2014–",
      "feito": {
       "pt": "Maior artilheiro da história da seleção, com 22 gols.",
       "fr": "Meilleur buteur de l'histoire de la sélection, avec 22 buts.",
       "en": "The national team's all-time top scorer, with 22 goals.",
       "ar": "الهداف التاريخي للمنتخب برصيد 22 هدفاً."
      },
      "fontes": [
       [
        "RSSSF: Record International Players",
        "https://www.rsssf.org/miscellaneous/nami-recintlp.html"
       ],
       [
        "Wikipedia: Namibia national football team",
        "https://en.wikipedia.org/wiki/Namibia_national_football_team"
       ],
       [
        "Wikipedia: Peter Shalulile",
        "https://en.wikipedia.org/wiki/Peter_Shalulile"
       ]
      ]
     },
     {
      "nome": "Rudolf Bester",
      "pos": "FW",
      "anos": "2004–2014",
      "feito": {
       "pt": "Segundo maior artilheiro da história da seleção, com 13 gols.",
       "fr": "Deuxième meilleur buteur de l'histoire de la sélection, avec 13 buts.",
       "en": "The national team's second-highest scorer of all time, with 13 goals.",
       "ar": "ثاني أفضل هداف في تاريخ المنتخب برصيد 13 هدفاً."
      },
      "fontes": [
       [
        "RSSSF: Record International Players",
        "https://www.rsssf.org/miscellaneous/nami-recintlp.html"
       ],
       [
        "Wikipedia: Namibia national football team",
        "https://en.wikipedia.org/wiki/Namibia_national_football_team"
       ],
       [
        "Wikipedia: Rudolf Bester",
        "https://en.wikipedia.org/wiki/Rudolf_Bester"
       ]
      ]
     }
    ],
    "fem": []
   },
   "SEY": {
    "masc": [
     {
      "nome": "Philip Zialor",
      "pos": "FW",
      "anos": "1998–2009",
      "feito": {
       "pt": "Maior artilheiro da história da seleção, com 14 gols.",
       "fr": "Meilleur buteur de l'histoire de la sélection, avec 14 buts.",
       "en": "The national team's all-time top scorer, with 14 goals.",
       "ar": "الهداف التاريخي للمنتخب برصيد 14 هدفاً."
      },
      "fontes": [
       [
        "RSSSF: Players with 100+ Caps and 30+ International Goals",
        "https://www.rsssf.org/miscellaneous/century.html"
       ],
       [
        "Wikipedia: Seychelles national football team",
        "https://en.wikipedia.org/wiki/Seychelles_national_football_team"
       ],
       [
        "Wikipedia: Philip Zialor",
        "https://en.wikipedia.org/wiki/Philip_Zialor"
       ]
      ]
     }
    ],
    "fem": []
   },
   "RSA": {
    "masc": [
     {
      "nome": "Benni McCarthy",
      "pos": "FW",
      "anos": "1997–2012",
      "feito": {
       "pt": "Maior artilheiro da história da seleção, com 31 gols.",
       "fr": "Meilleur buteur de l'histoire de la sélection, avec 31 buts.",
       "en": "The national team's all-time top scorer, with 31 goals.",
       "ar": "الهداف التاريخي للمنتخب برصيد 31 هدفاً."
      },
      "fontes": [
       [
        "RSSSF: Players with 100+ Caps and 30+ International Goals",
        "https://www.rsssf.org/miscellaneous/century.html"
       ],
       [
        "Wikipedia: South Africa national football team",
        "https://en.wikipedia.org/wiki/South_Africa_national_football_team"
       ],
       [
        "Wikipedia: Benni McCarthy",
        "https://en.wikipedia.org/wiki/Benni_McCarthy"
       ]
      ],
      "anosUma": true
     },
     {
      "nome": "Aaron Mokoena",
      "pos": "MF",
      "anos": "1999–2010",
      "feito": {
       "pt": "Recordista de jogos pela seleção.",
       "fr": "Recordman des sélections.",
       "en": "The national team's most-capped player.",
       "ar": "صاحب الرقم القياسي في عدد المباريات الدولية مع المنتخب."
      },
      "fontes": [
       [
        "RSSSF: Players with 100+ Caps and 30+ International Goals",
        "https://www.rsssf.org/miscellaneous/century.html"
       ],
       [
        "Wikipedia: South Africa national football team",
        "https://en.wikipedia.org/wiki/South_Africa_national_football_team"
       ],
       [
        "Wikipedia: Aaron Mokoena",
        "https://en.wikipedia.org/wiki/Aaron_Mokoena"
       ]
      ]
     },
     {
      "nome": "Shaun Bartlett",
      "pos": "FW",
      "anos": "1995–2005",
      "feito": {
       "pt": "Artilheiro da CAN de 2000, com 5 gols.",
       "fr": "Meilleur buteur de la CAN 2000, avec 5 buts.",
       "en": "Top scorer at the 2000 Africa Cup of Nations, with 5 goals.",
       "ar": "هداف كأس أمم أفريقيا 2000 برصيد 5 أهداف."
      },
      "fontes": [
       [
        "RSSSF: African Nations Cup - Topscorers",
        "https://www.rsssf.org/tablesa/afrtops.html"
       ],
       [
        "Wikipedia: Africa Cup of Nations records and statistics",
        "https://en.wikipedia.org/wiki/Africa_Cup_of_Nations_records_and_statistics"
       ],
       [
        "Wikipedia: Shaun Bartlett",
        "https://en.wikipedia.org/wiki/Shaun_Bartlett"
       ]
      ],
      "anosUma": true
     }
    ],
    "fem": [
     {
      "nome": "Noko Matlou",
      "pos": "FW",
      "anos": "2006–2025",
      "feito": {
       "pt": "Eleita Jogadora Africana do Ano pela CAF em 2008.",
       "fr": "Élue Joueuse africaine de l'année par la CAF en 2008.",
       "en": "Named CAF African Women's Player of the Year in 2008.",
       "ar": "اختارها الاتحاد الأفريقي أفضل لاعبة أفريقية في 2008."
      },
      "fontes": [
       [
        "RSSSF: African Women Player of the Year",
        "https://www.rsssf.org/miscellaneous/afr-wpoy.html"
       ],
       [
        "Wikipedia: African Women's Footballer of the Year",
        "https://en.wikipedia.org/wiki/African_Women%27s_Footballer_of_the_Year"
       ],
       [
        "Wikipedia: Noko Matlou",
        "https://en.wikipedia.org/wiki/Noko_Matlou"
       ]
      ],
      "anosUma": true
     },
     {
      "nome": "Thembi Kgatlana",
      "pos": "FW",
      "anos": "2014–",
      "feito": {
       "pt": "Eleita Jogadora Africana do Ano pela CAF em 2018.",
       "fr": "Élue Joueuse africaine de l'année par la CAF en 2018.",
       "en": "Named CAF African Women's Player of the Year in 2018.",
       "ar": "اختارها الاتحاد الأفريقي أفضل لاعبة أفريقية في 2018."
      },
      "fontes": [
       [
        "RSSSF: African Women Player of the Year",
        "https://www.rsssf.org/miscellaneous/afr-wpoy.html"
       ],
       [
        "Wikipedia: African Women's Footballer of the Year",
        "https://en.wikipedia.org/wiki/African_Women%27s_Footballer_of_the_Year"
       ],
       [
        "Wikipedia: Thembi Kgatlana",
        "https://en.wikipedia.org/wiki/Thembi_Kgatlana"
       ]
      ],
      "anosUma": true
     }
    ]
   },
   "ZAM": {
    "masc": [
     {
      "nome": "Kalusha Bwalya",
      "pos": "FW",
      "anos": "1983–2004",
      "feito": {
       "pt": "Eleito Jogador Africano do Ano pela revista France Football em 1988.",
       "fr": "Élu Ballon d'or africain de France Football en 1988.",
       "en": "Named France Football African Footballer of the Year in 1988.",
       "ar": "اختارته مجلة فرانس فوتبول أفضل لاعب أفريقي في 1988."
      },
      "fontes": [
       [
        "RSSSF: African Player of the Year",
        "https://www.rsssf.org/miscellaneous/afr-poy.html"
       ],
       [
        "Wikipedia: African Footballer of the Year",
        "https://en.wikipedia.org/wiki/African_Footballer_of_the_Year"
       ],
       [
        "Wikipedia: Kalusha Bwalya",
        "https://en.wikipedia.org/wiki/Kalusha_Bwalya"
       ]
      ]
     },
     {
      "nome": "Godfrey Chitalu",
      "pos": "FW",
      "anos": "1968–1980",
      "feito": {
       "pt": "Maior artilheiro da história da seleção, com 79 gols.",
       "fr": "Meilleur buteur de l'histoire de la sélection, avec 79 buts.",
       "en": "The national team's all-time top scorer, with 79 goals.",
       "ar": "الهداف التاريخي للمنتخب برصيد 79 هدفاً."
      },
      "fontes": [
       [
        "RSSSF: Record International Players",
        "https://www.rsssf.org/miscellaneous/zam-recintlp.html"
       ],
       [
        "Wikipedia: Zambia national football team",
        "https://en.wikipedia.org/wiki/Zambia_national_football_team"
       ],
       [
        "Wikipedia: Godfrey Chitalu",
        "https://en.wikipedia.org/wiki/Godfrey_Chitalu"
       ]
      ]
     },
     {
      "nome": "Kennedy Mweene",
      "pos": "GK",
      "anos": "2004–2021",
      "feito": {
       "pt": "Recordista de jogos pela seleção.",
       "fr": "Recordman des sélections.",
       "en": "The national team's most-capped player.",
       "ar": "صاحب الرقم القياسي في عدد المباريات الدولية مع المنتخب."
      },
      "fontes": [
       [
        "RSSSF: Record International Players",
        "https://www.rsssf.org/miscellaneous/zam-recintlp.html"
       ],
       [
        "Wikipedia: Zambia national football team",
        "https://en.wikipedia.org/wiki/Zambia_national_football_team"
       ],
       [
        "Wikipedia: Kennedy Mweene",
        "https://en.wikipedia.org/wiki/Kennedy_Mweene"
       ]
      ]
     },
     {
      "nome": "Christopher Katongo",
      "pos": "FW",
      "anos": "2003–2016",
      "feito": {
       "pt": "Um dos artilheiros da CAN de 2012, com 3 gols.",
       "fr": "Co-meilleur buteur de la CAN 2012, avec 3 buts.",
       "en": "Joint top scorer at the 2012 Africa Cup of Nations, with 3 goals.",
       "ar": "أحد هدافي كأس أمم أفريقيا 2012 برصيد 3 أهداف."
      },
      "fontes": [
       [
        "RSSSF: African Nations Cup - Topscorers",
        "https://www.rsssf.org/tablesa/afrtops.html"
       ],
       [
        "Wikipedia: Africa Cup of Nations records and statistics",
        "https://en.wikipedia.org/wiki/Africa_Cup_of_Nations_records_and_statistics"
       ],
       [
        "Wikipedia: Christopher Katongo",
        "https://en.wikipedia.org/wiki/Christopher_Katongo"
       ]
      ]
     },
     {
      "nome": "Emmanuel Mayuka",
      "pos": "FW",
      "anos": "2007–2015",
      "feito": {
       "pt": "Um dos artilheiros da CAN de 2012, com 3 gols.",
       "fr": "Co-meilleur buteur de la CAN 2012, avec 3 buts.",
       "en": "Joint top scorer at the 2012 Africa Cup of Nations, with 3 goals.",
       "ar": "أحد هدافي كأس أمم أفريقيا 2012 برصيد 3 أهداف."
      },
      "fontes": [
       [
        "RSSSF: African Nations Cup - Topscorers",
        "https://www.rsssf.org/tablesa/afrtops.html"
       ],
       [
        "Wikipedia: Africa Cup of Nations records and statistics",
        "https://en.wikipedia.org/wiki/Africa_Cup_of_Nations_records_and_statistics"
       ],
       [
        "Wikipedia: Emmanuel Mayuka",
        "https://en.wikipedia.org/wiki/Emmanuel_Mayuka"
       ]
      ]
     },
     {
      "nome": "David Chabala",
      "pos": "GK",
      "anos": "1983–1993",
      "feito": {
       "pt": "Alcançou a marca de 100 jogos pela seleção, com 115 no total.",
       "fr": "A atteint la barre des 100 sélections, avec 115 au total.",
       "en": "Reached 100 caps for the national team, with 115 in total.",
       "ar": "بلغ 100 مباراة دولية مع المنتخب، ومجموع مبارياته 115."
      },
      "fontes": [
       [
        "RSSSF: Record International Players",
        "https://www.rsssf.org/miscellaneous/zam-recintlp.html"
       ],
       [
        "Wikipedia: Zambia national football team",
        "https://en.wikipedia.org/wiki/Zambia_national_football_team"
       ],
       [
        "Wikipedia: David Chabala",
        "https://en.wikipedia.org/wiki/David_Chabala"
       ]
      ]
     }
    ],
    "fem": [
     {
      "nome": "Barbra Banda",
      "pos": "FW",
      "anos": "2016–",
      "feito": {
       "pt": "Eleita Jogadora Africana do Ano pela CAF em 2024.",
       "fr": "Élue Joueuse africaine de l'année par la CAF en 2024.",
       "en": "Named CAF African Women's Player of the Year in 2024.",
       "ar": "اختارها الاتحاد الأفريقي أفضل لاعبة أفريقية في 2024."
      },
      "fontes": [
       [
        "Wikipedia: African Women's Footballer of the Year",
        "https://en.wikipedia.org/wiki/African_Women%27s_Footballer_of_the_Year"
       ],
       [
        "CAF: CAF Awards 2024",
        "https://www.cafonline.com/news/lookman-banda-and-williams-are-big-winners-at-2024-caf-awards-in-marrakech-morocco/"
       ],
       [
        "Wikipedia: Barbra Banda",
        "https://en.wikipedia.org/wiki/Barbra_Banda"
       ]
      ],
      "anosUma": true
     }
    ]
   },
   "ZIM": {
    "masc": [
     {
      "nome": "Peter Ndlovu",
      "pos": "FW",
      "anos": "1990–2007",
      "feito": {
       "pt": "Maior artilheiro da história da seleção, com 37 gols.",
       "fr": "Meilleur buteur de l'histoire de la sélection, avec 37 buts.",
       "en": "The national team's all-time top scorer, with 37 goals.",
       "ar": "الهداف التاريخي للمنتخب برصيد 37 هدفاً."
      },
      "fontes": [
       [
        "RSSSF: Record International Players",
        "https://www.rsssf.org/miscellaneous/zimb-recintlp.html"
       ],
       [
        "Wikipedia: Zimbabwe national football team",
        "https://en.wikipedia.org/wiki/Zimbabwe_national_football_team"
       ],
       [
        "Wikipedia: Peter Ndlovu",
        "https://en.wikipedia.org/wiki/Peter_Ndlovu"
       ]
      ]
     }
    ],
    "fem": []
   }
  }
};
