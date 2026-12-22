/* COMPETIÇÕES DE OUTROS ESPORTES PREENCHIDAS À MÃO, por esporte.
   Entram no lugar das competições da API listadas em "substitui".
   Seleções aparecem pelo código do país (ex.: "EGY"); clubes, pelo nome, com o país em "paises"
   e, quando é o mesmo clube do futebol, o escudo pela chave de conteudo/escudos-wiki.js em "escudos".
   Linhas das tabelas: [posição, time, J, V, E, D, saldo, pontos]. Elencos: [nome, posição, idade, clube, jogos, gols],
   posição em código (GK goleiro, LW ponta-esquerda, LB armador esquerdo, CB central, P pivô, RB armador direito, RW ponta-direita).
   Fontes: IHF (resultados, estatística oficial e perfis das atletas), federações nacionais, Sofascore e imprensa citada em cada competição.
   Conferido em 17/12/2026. */
module.exports = {
 "handebol": {
  "conferido": "2026-12-17",
  "substitui": [
   184,
   198,
   199
  ],
  "selecoesExtra": {
   "GER": {
    "pt": "Alemanha",
    "fr": "Allemagne",
    "en": "Germany",
    "ar": "ألمانيا"
   },
   "SRB": {
    "pt": "Sérvia",
    "fr": "Serbie",
    "en": "Serbia",
    "ar": "صربيا"
   },
   "URU": {
    "pt": "Uruguai",
    "fr": "Uruguay",
    "en": "Uruguay",
    "ar": "الأوروغواي"
   },
   "ITA": {
    "pt": "Itália",
    "fr": "Italie",
    "en": "Italy",
    "ar": "إيطاليا"
   },
   "KSA": {
    "pt": "Arábia Saudita",
    "fr": "Arabie saoudite",
    "en": "Saudi Arabia",
    "ar": "السعودية"
   },
   "POR": {
    "pt": "Portugal",
    "fr": "Portugal",
    "en": "Portugal",
    "ar": "البرتغال"
   },
   "FRO": {
    "pt": "Ilhas Faroé",
    "fr": "Îles Féroé",
    "en": "Faroe Islands",
    "ar": "جزر فارو"
   },
   "POL": {
    "pt": "Polônia",
    "fr": "Pologne",
    "en": "Poland",
    "ar": "بولندا"
   },
   "DEN": {
    "pt": "Dinamarca",
    "fr": "Danemark",
    "en": "Denmark",
    "ar": "الدنمارك"
   },
   "SLO": {
    "pt": "Eslovênia",
    "fr": "Slovénie",
    "en": "Slovenia",
    "ar": "سلوفينيا"
   },
   "USA": {
    "pt": "Estados Unidos",
    "fr": "États-Unis",
    "en": "United States",
    "ar": "الولايات المتحدة"
   },
   "REU": {
    "pt": "Reunião",
    "fr": "La Réunion",
    "en": "Réunion",
    "ar": "ريونيون"
   }
  },
  "competicoes": [
   {
    "slug": "can-feminina-2026",
    "genero": "fem",
    "pais": "AFR",
    "tipo": "selecoes",
    "status": "encerrada",
    "nome": {
     "pt": "CAN de handebol feminino 2026",
     "fr": "CAN féminine de handball 2026",
     "en": "Women's African Handball Championship 2026",
     "ar": "كأس أمم أفريقيا لكرة اليد للسيدات 2026"
    },
    "temporada": "2026",
    "local": {
     "pt": "Hammamet e Nabeul, Tunísia",
     "fr": "Hammamet et Nabeul, Tunisie",
     "en": "Hammamet and Nabeul, Tunisia",
     "ar": "الحمامات ونابل، تونس"
    },
    "datas": [
     "2026-12-02",
     "2026-12-12"
    ],
    "podio": [
     "CGO",
     "ANG",
     "GUI"
    ],
    "classificacao": [
     "CGO",
     "ANG",
     "GUI",
     "COD",
     "TUN",
     "EGY",
     "CMR",
     "ALG",
     "SEN",
     "MAR",
     "CPV",
     "UGA",
     "REU",
     "MLI",
     "BEN",
     "ZAM"
    ],
    "mundial": {
     "codes": [
      "CGO",
      "ANG",
      "GUI",
      "COD",
      "TUN"
     ],
     "texto": {
      "pt": "Classificados ao Mundial feminino de 2027, na Hungria",
      "fr": "Qualifiés pour le Mondial féminin 2027 en Hongrie",
      "en": "Qualified for the 2027 Women's World Championship in Hungary",
      "ar": "المتأهلات إلى بطولة العالم للسيدات 2027 في المجر"
     }
    },
    "destaque": {
     "pt": "O Congo ganhou o quinto título africano, o primeiro desde 1985, com 26 a 25 sobre Angola na final. Angola não perdia um jogo na competição desde janeiro de 2014.",
     "fr": "Le Congo remporte son cinquième titre africain, le premier depuis 1985, en battant l'Angola 26-25 en finale. L'Angola n'avait plus perdu un match dans la compétition depuis janvier 2014.",
     "en": "Congo won their fifth African title, the first since 1985, beating Angola 26-25 in the final. Angola had not lost a match at the championship since January 2014.",
     "ar": "أحرزت الكونغو لقبها الأفريقي الخامس، الأول منذ 1985، بالفوز على أنغولا 26-25 في النهائي. ولم تكن أنغولا قد خسرت أي مباراة في البطولة منذ يناير 2014."
    },
    "fases": [
     {
      "titulo": {
       "pt": "Primeira fase",
       "fr": "Premier tour",
       "en": "Preliminary round",
       "ar": "الدور الأول"
      },
      "tabela": [
       {
        "grupo": {
         "pt": "Grupo A",
         "fr": "Groupe A",
         "en": "Group A",
         "ar": "المجموعة أ"
        },
        "linhas": [
         [
          1,
          "CGO",
          3,
          3,
          0,
          0,
          53,
          6
         ],
         [
          2,
          "EGY",
          3,
          2,
          0,
          1,
          33,
          4
         ],
         [
          3,
          "CPV",
          3,
          1,
          0,
          2,
          -30,
          2
         ],
         [
          4,
          "BEN",
          3,
          0,
          0,
          3,
          -56,
          0
         ]
        ]
       },
       {
        "grupo": {
         "pt": "Grupo B",
         "fr": "Groupe B",
         "en": "Group B",
         "ar": "المجموعة ب"
        },
        "linhas": [
         [
          1,
          "GUI",
          3,
          3,
          0,
          0,
          50,
          6
         ],
         [
          2,
          "ALG",
          3,
          1,
          1,
          1,
          15,
          3
         ],
         [
          3,
          "SEN",
          3,
          1,
          1,
          1,
          -12,
          3
         ],
         [
          4,
          "REU",
          3,
          0,
          0,
          3,
          -53,
          0
         ]
        ]
       },
       {
        "grupo": {
         "pt": "Grupo C",
         "fr": "Groupe C",
         "en": "Group C",
         "ar": "المجموعة ج"
        },
        "linhas": [
         [
          1,
          "TUN",
          3,
          3,
          0,
          0,
          51,
          6
         ],
         [
          2,
          "CMR",
          3,
          2,
          0,
          1,
          52,
          4
         ],
         [
          3,
          "UGA",
          3,
          1,
          0,
          2,
          -29,
          2
         ],
         [
          4,
          "ZAM",
          3,
          0,
          0,
          3,
          -74,
          0
         ]
        ]
       },
       {
        "grupo": {
         "pt": "Grupo D",
         "fr": "Groupe D",
         "en": "Group D",
         "ar": "المجموعة د"
        },
        "linhas": [
         [
          1,
          "ANG",
          3,
          3,
          0,
          0,
          71,
          6
         ],
         [
          2,
          "COD",
          3,
          2,
          0,
          1,
          30,
          4
         ],
         [
          3,
          "MAR",
          3,
          1,
          0,
          2,
          -35,
          2
         ],
         [
          4,
          "MLI",
          3,
          0,
          0,
          3,
          -66,
          0
         ]
        ]
       }
      ]
     },
     {
      "titulo": {
       "pt": "Segunda fase",
       "fr": "Tour principal",
       "en": "Main round",
       "ar": "الدور الرئيسي"
      },
      "tabela": [
       {
        "grupo": {
         "pt": "Grupo I",
         "fr": "Groupe I",
         "en": "Group I",
         "ar": "المجموعة 1"
        },
        "linhas": [
         [
          1,
          "CGO",
          3,
          3,
          0,
          0,
          29,
          6
         ],
         [
          2,
          "GUI",
          3,
          2,
          0,
          1,
          9,
          4
         ],
         [
          3,
          "EGY",
          3,
          1,
          0,
          2,
          -4,
          2
         ],
         [
          4,
          "ALG",
          3,
          0,
          0,
          3,
          -34,
          0
         ]
        ]
       },
       {
        "grupo": {
         "pt": "Grupo II",
         "fr": "Groupe II",
         "en": "Group II",
         "ar": "المجموعة 2"
        },
        "linhas": [
         [
          1,
          "ANG",
          3,
          3,
          0,
          0,
          31,
          6
         ],
         [
          2,
          "COD",
          3,
          2,
          0,
          1,
          -4,
          4
         ],
         [
          3,
          "TUN",
          3,
          1,
          0,
          2,
          -8,
          2
         ],
         [
          4,
          "CMR",
          3,
          0,
          0,
          3,
          -19,
          0
         ]
        ]
       }
      ]
     },
     {
      "titulo": {
       "pt": "Copa do Presidente",
       "fr": "Coupe du Président",
       "en": "President's Cup",
       "ar": "كأس الرئيس"
      },
      "tabela": [
       {
        "grupo": {
         "pt": "Grupo I",
         "fr": "Groupe I",
         "en": "Group I",
         "ar": "المجموعة 1"
        },
        "linhas": [
         [
          1,
          "SEN",
          3,
          3,
          0,
          0,
          12,
          6
         ],
         [
          2,
          "CPV",
          3,
          1,
          1,
          1,
          8,
          3
         ],
         [
          3,
          "REU",
          3,
          1,
          1,
          1,
          0,
          3
         ],
         [
          4,
          "BEN",
          3,
          0,
          0,
          3,
          -20,
          0
         ]
        ]
       },
       {
        "grupo": {
         "pt": "Grupo II",
         "fr": "Groupe II",
         "en": "Group II",
         "ar": "المجموعة 2"
        },
        "linhas": [
         [
          1,
          "MAR",
          3,
          3,
          0,
          0,
          33,
          6
         ],
         [
          2,
          "UGA",
          3,
          2,
          0,
          1,
          0,
          4
         ],
         [
          3,
          "MLI",
          3,
          1,
          0,
          2,
          -7,
          2
         ],
         [
          4,
          "ZAM",
          3,
          0,
          0,
          3,
          -26,
          0
         ]
        ]
       }
      ]
     }
    ],
    "notaFases": {
     "pt": "Na segunda fase e na Copa do Presidente, contam os jogos da primeira fase entre as equipes do mesmo grupo.",
     "fr": "Au tour principal et en Coupe du Président, les matchs du premier tour entre équipes du même groupe sont conservés.",
     "en": "In the main round and the President's Cup, first-round results between teams in the same group carry over.",
     "ar": "في الدور الرئيسي وكأس الرئيس تُحتسب نتائج الدور الأول بين فرق المجموعة نفسها."
    },
    "mata": [
     {
      "fase": {
       "pt": "Final",
       "fr": "Finale",
       "en": "Final",
       "ar": "النهائي"
      },
      "jogos": [
       {
        "d": "2026-12-12T17:30:00",
        "c": "CGO",
        "f": "ANG",
        "gc": 26,
        "gf": 25
       }
      ]
     },
     {
      "fase": {
       "pt": "Disputa do 3º lugar",
       "fr": "Match pour la 3e place",
       "en": "Third-place match",
       "ar": "مباراة المركز الثالث"
      },
      "jogos": [
       {
        "d": "2026-12-12T15:00:00",
        "c": "COD",
        "f": "GUI",
        "gc": 21,
        "gf": 27
       }
      ]
     },
     {
      "fase": {
       "pt": "Semifinais",
       "fr": "Demi-finales",
       "en": "Semi-finals",
       "ar": "نصف النهائي"
      },
      "jogos": [
       {
        "d": "2026-12-10T15:00:00",
        "c": "CGO",
        "f": "COD",
        "gc": 26,
        "gf": 22
       },
       {
        "d": "2026-12-10T17:30:00",
        "c": "ANG",
        "f": "GUI",
        "gc": 36,
        "gf": 19
       }
      ]
     },
     {
      "fase": {
       "pt": "Disputa do 5º lugar",
       "fr": "Match pour la 5e place",
       "en": "Fifth-place match",
       "ar": "مباراة المركز الخامس"
      },
      "jogos": [
       {
        "d": "2026-12-11T17:30:00",
        "c": "EGY",
        "f": "TUN",
        "gc": 24,
        "gf": 26
       }
      ]
     },
     {
      "fase": {
       "pt": "Disputa do 7º lugar",
       "fr": "Match pour la 7e place",
       "en": "Seventh-place match",
       "ar": "مباراة المركز السابع"
      },
      "jogos": [
       {
        "d": "2026-12-11T11:30:00",
        "c": "ALG",
        "f": "CMR",
        "gc": 26,
        "gf": 33
       }
      ]
     },
     {
      "fase": {
       "pt": "Disputa do 9º lugar",
       "fr": "Match pour la 9e place",
       "en": "Ninth-place match",
       "ar": "مباراة المركز التاسع"
      },
      "jogos": [
       {
        "d": "2026-12-11T14:00:00",
        "c": "SEN",
        "f": "MAR",
        "gc": 34,
        "gf": 21
       }
      ]
     },
     {
      "fase": {
       "pt": "Disputa do 11º lugar",
       "fr": "Match pour la 11e place",
       "en": "11th-place match",
       "ar": "مباراة المركز 11"
      },
      "jogos": [
       {
        "d": "2026-12-11T15:00:00",
        "c": "CPV",
        "f": "UGA",
        "gc": 31,
        "gf": 26
       }
      ]
     },
     {
      "fase": {
       "pt": "Disputa do 13º lugar",
       "fr": "Match pour la 13e place",
       "en": "13th-place match",
       "ar": "مباراة المركز 13"
      },
      "jogos": [
       {
        "d": "2026-12-11T12:30:00",
        "c": "REU",
        "f": "MLI",
        "gc": 28,
        "gf": 26
       }
      ]
     },
     {
      "fase": {
       "pt": "Disputa do 15º lugar",
       "fr": "Match pour la 15e place",
       "en": "15th-place match",
       "ar": "مباراة المركز 15"
      },
      "jogos": [
       {
        "d": "2026-12-11T10:00:00",
        "c": "BEN",
        "f": "ZAM",
        "gc": 35,
        "gf": 14
       }
      ]
     }
    ],
    "notaMata": {
     "pt": "Tunísia 26 x 24 Egito na disputa do 5º lugar: 22 a 22 no tempo normal, a Tunísia venceu nos tiros de 7 metros (4 a 2).",
     "fr": "Tunisie 26-24 Égypte pour la 5e place : 22-22 dans le temps réglementaire, la Tunisie s'impose aux jets de 7 mètres (4-2).",
     "en": "Tunisia 26-24 Egypt for fifth place: 22-22 after regulation time, Tunisia won the seven-metre shoot-out 4-2.",
     "ar": "تونس 26-24 مصر على المركز الخامس: 22-22 في الوقت الأصلي، وفازت تونس بركلات السبعة أمتار 4-2."
    },
    "artilharia": [
     [
      "Laeticia Ateba Engadi",
      "CMR",
      54,
      6
     ],
     [
      "Vilma Pegado Nenganga",
      "ANG",
      48,
      7
     ],
     [
      "Betchaidelle Ngombele",
      "CGO",
      46,
      7
     ],
     [
      "Jade Hraga",
      "MAR",
      43,
      6
     ],
     [
      "Artemisa Freire Gonçalves",
      "CPV",
      42,
      5
     ],
     [
      "Fanta Diagouraga",
      "CGO",
      41,
      7
     ],
     [
      "Astou Ndiaye",
      "SEN",
      40,
      6
     ],
     [
      "Helena Gilda Simão Paulo",
      "ANG",
      39,
      7
     ],
     [
      "Fadwa Aouij",
      "TUN",
      32,
      6
     ],
     [
      "Angela Mwenda",
      "ZAM",
      30,
      6
     ],
     [
      "Joyce Namutosi",
      "UGA",
      30,
      6
     ]
    ],
    "elencos": {
     "ALG": [
      [
       "Melissa Gouali",
       "GK",
       23,
       "Handball Club Celles-sur-Belle",
       4,
       0
      ],
      [
       "Meriem Gouttel",
       "GK",
       25,
       "HBC El-Biar",
       2,
       0
      ],
      [
       "Rekia Djorfi",
       "GK",
       29,
       "HBC El-Biar",
       5,
       0
      ],
      [
       "Timea Mestouri-Theodore",
       "LW",
       20,
       "OGC Nice Côte d'Azur HB",
       6,
       13
      ],
      [
       "Leila Miloudi",
       "LW",
       27,
       "Mouloudia Club d'Alger",
       1,
       4
      ],
      [
       "Imen Derradj",
       "LB",
       27,
       "Mouloudia Club d'Alger",
       6,
       21
      ],
      [
       "Chaima Yamina Mokrani",
       "LB",
       24,
       "HBC El-Biar",
       6,
       9
      ],
      [
       "Soulaf Atmani",
       "LB",
       21,
       "NRKGA Ben Aknoun",
       6,
       5
      ],
      [
       "Melissa Curabec",
       "LB",
       22,
       "USAM Nîmes Gard",
       3,
       2
      ],
      [
       "Leila Aroujd",
       "CB",
       29,
       "HBC El-Biar",
       6,
       8
      ],
      [
       "Kenza Bouguerch",
       "P",
       25,
       "JDA Dijon Handball",
       6,
       22
      ],
      [
       "Jihane Lakrafed",
       "P",
       19,
       "Asul Vaulx-En-Velin",
       5,
       14
      ],
      [
       "Lyna Yelles",
       "P",
       22,
       "Mouloudia Club d'Alger",
       6,
       14
      ],
      [
       "Cirine Yelles",
       "RB",
       25,
       "Angouleme Charente HB",
       6,
       4
      ],
      [
       "Meriem Boukaabene",
       "RB",
       30,
       "HC Mila",
       5,
       2
      ],
      [
       "Meissa Zediri",
       "RW",
       25,
       "NOISY LE GRAND HB",
       5,
       15
      ],
      [
       "Melissa Chebli",
       "RW",
       20,
       "HBC El-Biar",
       6,
       15
      ],
      [
       "Meriem Zidani",
       "RW",
       21,
       "Nadi Fatiat Riadhi Constantine",
       1,
       0
      ]
     ],
     "ANG": [
      [
       "Marta Samuel Alberto",
       "GK",
       31,
       "Atletico Petroleos de Luanda",
       7,
       1
      ],
      [
       "Eliane Mota Paulo",
       "GK",
       27,
       "Clube Desportivo 1º Agosto",
       6,
       0
      ],
      [
       "Filigenia Fernandes",
       "GK",
       25,
       "Associação Cultural de Vermoim",
       1,
       0
      ],
      [
       "Mbongo Madalena Masseu",
       "LW",
       23,
       "Clube Desportivo 1º Agosto",
       6,
       17
      ],
      [
       "Marcela Tati",
       "LW",
       21,
       "CSM Tg. Mures",
       7,
       16
      ],
      [
       "Stelvia de Jesus Pascoal",
       "LB",
       24,
       "RK Krim Mercator",
       7,
       11
      ],
      [
       "Rossana Sebastiao Mateus",
       "LB",
       26,
       "CSM Tg. Mures",
       2,
       2
      ],
      [
       "Vilma Pegado Nenganga",
       "CB",
       30,
       "Atletico Petroleos de Luanda",
       7,
       48
      ],
      [
       "Helena Gilda Simão Paulo",
       "CB",
       28,
       "CSM Tg. Jiu",
       7,
       39
      ],
      [
       "Isabel Evelize Wangimba Guialo",
       "CB",
       36,
       "Clube Desportivo 1º Agosto",
       6,
       8
      ],
      [
       "Chelcia Cristina Gabriel",
       "CB",
       26,
       "Atletico Petroleos de Luanda",
       3,
       7
      ],
      [
       "Regina Lino Marcos",
       "CB",
       23,
       "CSM Tg. Mures",
       2,
       2
      ],
      [
       "Liliane Mario",
       "P",
       21,
       "RK Krim Mercator",
       7,
       22
      ],
      [
       "Liliana da Silva Venancio",
       "P",
       31,
       "HC Dunãrea Brãila",
       7,
       5
      ],
      [
       "Thayany Cacaica Batalha Castro",
       "P",
       23,
       "Atletico Petroleos de Luanda",
       6,
       4
      ],
      [
       "Juliana José Machado",
       "RB",
       31,
       "Clube Desportivo 1º Agosto",
       7,
       21
      ],
      [
       "Balbina Cassova Afonsa Nunda",
       "RW",
       19,
       "Clube Desportivo 1º Agosto",
       6,
       18
      ],
      [
       "Dolores Palmira Lingombe do Rosario",
       "RW",
       23,
       "Clube Desportivo 1º Agosto",
       7,
       13
      ]
     ],
     "BEN": [
      [
       "Nohm Gbary",
       "GK",
       28,
       "Flowers",
       3,
       0
      ],
      [
       "Rosine Abiala",
       "GK",
       25,
       "Aspac",
       4,
       0
      ],
      [
       "Sonagnon Anne Marie Goutondji",
       "GK",
       20,
       "Angouleme Charente HB",
       2,
       0
      ],
      [
       "Baké Boro",
       "LW",
       23,
       "Aspac",
       2,
       2
      ],
      [
       "Mariama Kone",
       "LW",
       24,
       "Flowers",
       2,
       1
      ],
      [
       "Marlyne N'tcha",
       "LW",
       21,
       "Eperviers",
       0,
       0
      ],
      [
       "Farima Diakite",
       "LB",
       23,
       "Flowers",
       5,
       20
      ],
      [
       "Maman Diakite",
       "LB",
       19,
       "Flowers",
       6,
       14
      ],
      [
       "Jennifer Debade",
       "LB",
       17,
       "Villemomble Handball",
       2,
       3
      ],
      [
       "Marina Adjakpa",
       "CB",
       20,
       "Espoir",
       6,
       9
      ],
      [
       "Ella Kpadoe",
       "CB",
       21,
       "Aspac",
       1,
       1
      ],
      [
       "Dessou Liade",
       "P",
       25,
       "Flowers",
       6,
       10
      ],
      [
       "Mathilde Lando",
       "P",
       19,
       "Entente Bro Leon",
       5,
       5
      ],
      [
       "Choucouratou Imorou",
       "RB",
       30,
       "Adjidja",
       4,
       11
      ],
      [
       "Amorina Pedanou",
       "RB",
       19,
       "Escuf",
       4,
       9
      ],
      [
       "Lauriane Yabo Maelys Abalo",
       "RB",
       19,
       "Sambre Avesnois Handball",
       6,
       9
      ],
      [
       "Renald Yelogbe",
       "RB",
       26,
       "Flowers",
       1,
       2
      ],
      [
       "Rachidatou Karimou",
       "RB",
       38,
       "Adjidja",
       3,
       1
      ],
      [
       "Lisa Ville",
       "RW",
       20,
       "Handball Clermont Auvergne Métropole 63",
       6,
       17
      ],
      [
       "Manayou Cherif",
       "RW",
       24,
       "Flowers",
       2,
       3
      ],
      [
       "Ngalula Kanka",
       null,
       33,
       "Flowers",
       6,
       7
      ]
     ],
     "CGO": [
      [
       "Mayemba Balzinc Amandine",
       "GK",
       33,
       "Etoile du Congo",
       6,
       1
      ],
      [
       "Jade Fudhi",
       "GK",
       18,
       "Etoile du Congo",
       4,
       0
      ],
      [
       "Malvina Suzane Apendi Ndzila",
       "GK",
       28,
       "Tournefeuille HB",
       6,
       0
      ],
      [
       "Djenane Adon Syriane Marie",
       "LW",
       21,
       "HBC KALI",
       7,
       20
      ],
      [
       "Lekibi Diane Arnaude",
       "LW",
       45,
       "Otoho Handball",
       6,
       8
      ],
      [
       "Marie Melinda Louis Riboul",
       "LW",
       26,
       "Etoile du Congo",
       1,
       1
      ],
      [
       "Betchaïdelle Ngombele",
       "LB",
       22,
       "Metz HB",
       7,
       46
      ],
      [
       "Janete Fatima Kassia",
       "LB",
       32,
       "Etoile du Congo",
       7,
       19
      ],
      [
       "Francina Mobylle Molambi",
       "LB",
       18,
       "AS OTOHO",
       2,
       3
      ],
      [
       "Fanta Diagouraga",
       "CB",
       26,
       "ROCHECHOUART ST JUNIEN HB 87",
       7,
       41
      ],
      [
       "Closette Grace Mavoungou Niangui",
       "CB",
       31,
       "Lusitano Futebol Clube",
       4,
       5
      ],
      [
       "Eugenia Ventura Domingos",
       "CB",
       35,
       "Otoho Handball",
       1,
       0
      ],
      [
       "Martinese Avelle Ntondele Makoumbou",
       "CB",
       28,
       "Otoho Handball",
       0,
       0
      ],
      [
       "Sharon Lea Dorson",
       "P",
       32,
       "Otoho Handball",
       7,
       22
      ],
      [
       "Maelys Marie Juliette Kouaya",
       "P",
       26,
       "HB Plan De Cuques",
       6,
       11
      ],
      [
       "Araujo Maco Francisca",
       "RW",
       27,
       "Etoile du Congo",
       7,
       27
      ],
      [
       "Leisie Brucelia Ngavouka",
       "RW",
       29,
       "Blanzat Sport Montlucon",
       7,
       13
      ],
      [
       "Mary Jessica Dinga Ngala",
       "RW",
       19,
       "Otoho Handball",
       5,
       3
      ]
     ],
     "CMR": [
      [
       "Alexandra Mengue",
       "GK",
       28,
       "AL St. Genis Laval",
       2,
       0
      ],
      [
       "Isabelle Noelle Mben Bediang",
       "GK",
       38,
       "Konyaalti Spor Kulübü",
       5,
       0
      ],
      [
       "Jacqueline Biloa Ngolo",
       "GK",
       30,
       "ABIDJAN HANDBAL CLUB",
       4,
       0
      ],
      [
       "Appoline Abena Ekobena",
       "LW",
       31,
       "HB St. Etienne Metropole 42",
       6,
       15
      ],
      [
       "Solenna Boulou",
       "LW",
       23,
       "Le Pouzin HB07 Handball",
       6,
       11
      ],
      [
       "Brenda-Sheryl Attisso",
       "LW",
       27,
       "HB Octeville sur Mer",
       6,
       8
      ],
      [
       "Zixfline Tematio Zebaze",
       "LW",
       27,
       "Tonnerre Kalara Club",
       4,
       7
      ],
      [
       "Laeticia Ateba Engadi",
       "LB",
       24,
       "ROCHECHOUART ST JUNIEN HB 87",
       6,
       54
      ],
      [
       "Leslie Elisee Ayong",
       "LB",
       23,
       "La Roche/Yon Vendee HB",
       5,
       17
      ],
      [
       "Sonya Nnomo",
       "CB",
       28,
       "Force armée et de police",
       6,
       17
      ],
      [
       "Genie Lupin Feudji Vengou",
       "CB",
       33,
       "Tonnerre Kalara Club",
       3,
       4
      ],
      [
       "Vicky Orchelle Nyamsi Pokop",
       "P",
       29,
       "ABIDJAN HANDBAL CLUB",
       6,
       2
      ],
      [
       "Michaella Magba",
       "RB",
       28,
       "Yalikavak SK",
       6,
       14
      ],
      [
       "Georgette Tanyi",
       "RB",
       22,
       "Kauno Moteru Rakinio Klubas Zalg",
       2,
       6
      ],
      [
       "Jeannette Kassida",
       "RB",
       21,
       "FAP HB DAMES",
       2,
       3
      ],
      [
       "Paola Ebanga Baboga",
       "RB",
       29,
       "Saint-Amand Handball",
       3,
       3
      ],
      [
       "Anne Mbouchou Mandop",
       "RW",
       31,
       "Force armée et de police",
       6,
       9
      ],
      [
       "Eleonore Mewouo Mfonka",
       null,
       27,
       "Tonnerre Kalara Club",
       5,
       8
      ]
     ],
     "COD": [
      [
       "Cecilia Errin",
       "GK",
       27,
       "HB Octeville sur Mer",
       7,
       1
      ],
      [
       "Vanessa Fehr",
       "GK",
       29,
       "SCM Craiova",
       6,
       0
      ],
      [
       "Beatriz Diane Masseu",
       "LW",
       26,
       "Clube Desportivo 1º Agosto",
       6,
       22
      ],
      [
       "Esmeralda Miguel",
       "LW",
       33,
       "Atletico Petroleos de Luanda",
       7,
       18
      ],
      [
       "Laugane Pina Luambo",
       "LW",
       24,
       "SAINT AMAND MONTROND HANDBALL 18",
       7,
       18
      ],
      [
       "Anita Kieny",
       "LW",
       27,
       "Strasbourg ASPTT",
       5,
       15
      ],
      [
       "Laura Ingala",
       "LB",
       24,
       "ROCHECHOUART ST JUNIEN HB 87",
       7,
       24
      ],
      [
       "Mwange Christianne Mwasesa",
       "LB",
       41,
       "Heritage",
       7,
       12
      ],
      [
       "Alblavie Mwadi",
       "LB",
       24,
       "Stade Pessacais Union Club Handball",
       6,
       5
      ],
      [
       "Vera Kiala",
       "CB",
       28,
       "AL Ahli (QAT)",
       7,
       15
      ],
      [
       "Alexandra Lutunu Shunu",
       "CB",
       29,
       "Associação Desportiva Academia Andebol São Pedro do Sul",
       6,
       11
      ],
      [
       "Alicia Deghaud",
       "P",
       25,
       "Lomme Lille Metropole",
       7,
       9
      ],
      [
       "Isaure Mosabau",
       "P",
       32,
       "NOISY LE GRAND HB",
       6,
       4
      ],
      [
       "Dorcas Futi",
       "P",
       21,
       "Heritage",
       3,
       2
      ],
      [
       "Jannéla Blonbou",
       "RB",
       28,
       "Paris 92",
       7,
       19
      ],
      [
       "Vanessa Moesta",
       "RW",
       33,
       "Zayen La",
       7,
       7
      ],
      [
       "Noela Pedro",
       "RW",
       28,
       "Atletico Petroleos de Luanda",
       3,
       5
      ]
     ],
     "CPV": [
      [
       "Elga Soares Torres",
       "GK",
       22,
       "CLUBE DESPORTIVO ABC",
       6,
       0
      ],
      [
       "Elisa Cristina Vaz Gomes",
       "LW",
       23,
       "Associação Asa Stars",
       5,
       10
      ],
      [
       "Linda Simone Soares Lima Roorigues",
       "LW",
       29,
       "Associação Desportivo Atlântico do Fogo",
       3,
       1
      ],
      [
       "Darlene Sofia Monteiro Garcia",
       "LB",
       22,
       "A.C. Latsia Handball Club",
       3,
       2
      ],
      [
       "Honorata Gestrudes Borges dos Santos",
       "CB",
       29,
       "Académico do Sal",
       4,
       9
      ],
      [
       "Lisiane Sousa Pinheiro da Cruz",
       "CB",
       29,
       "CLUBE DESPORTIVO ABC",
       2,
       2
      ],
      [
       "Kelly Leticia Santos Soares",
       "CB",
       21,
       "Associação Desportivo Madrugas",
       4,
       1
      ],
      [
       "Artemisa Freire Goncalves",
       "P",
       22,
       "CLUBE DESPORTIVO ABC",
       5,
       42
      ],
      [
       "Nirvania Lima da Cruz",
       "P",
       21,
       "Djack D Soia",
       5,
       8
      ],
      [
       "Claudia Helena Rodrigues Fortes",
       "RB",
       31,
       "Associação Desportivo Madrugas",
       2,
       9
      ],
      [
       "Floriane Borges Varela",
       "RB",
       23,
       "OGC Nice Côte d'Azur HB",
       1,
       1
      ],
      [
       "Wilian Lopes Cardoso",
       "RB",
       29,
       "Associação Desportivo Graciosa de Tarrafal",
       1,
       0
      ],
      [
       "Suzana Gomes Fernandes Barros",
       "RW",
       43,
       "Associação Desportivo Atlântico do Fogo",
       6,
       4
      ],
      [
       "Leticia Lopes Delgado",
       null,
       30,
       "Beira Mar do Tarrafal",
       4,
       15
      ],
      [
       "Djeniffer Liliane Fernandes da Veiga",
       null,
       24,
       "Associação desportivo de Calheta",
       5,
       9
      ],
      [
       "Jorgeana Benicia Dias Carvalho",
       null,
       28,
       "CLUBE DESPORTIVO ABC",
       1,
       6
      ],
      [
       "Soares Torres Ela Darlein",
       null,
       null,
       null,
       1,
       6
      ],
      [
       "Emilice Andreline Da Veiga Rodrigues",
       null,
       22,
       "Académica da Boa Vista",
       4,
       4
      ],
      [
       "Vera Lucia Vieira de Pina",
       null,
       31,
       "Frankfurter HC",
       4,
       3
      ],
      [
       "Adriana Fernandes",
       null,
       19,
       "Académico do Sal",
       1,
       1
      ],
      [
       "Ramos Fereira Jeizy Lara",
       null,
       null,
       null,
       1,
       1
      ],
      [
       "Vania Raquel Delgado dos Santos",
       null,
       28,
       "Associação Desportivo do Marítimo",
       1,
       0
      ]
     ],
     "EGY": [
      [
       "Farah Alshazly",
       "GK",
       25,
       "Al Ahly Sporting club",
       1,
       0
      ],
      [
       "Gihad Sayed",
       "GK",
       20,
       "Al Ahly Sporting club",
       4,
       0
      ],
      [
       "Mai Gomaa",
       "GK",
       31,
       "Thüringer HC",
       5,
       0
      ],
      [
       "Jowaireya Abdallah",
       "LW",
       17,
       "Bakous Sporting Club",
       5,
       23
      ],
      [
       "Amina Accoush",
       "LW",
       22,
       "Al Ahly Sporting club",
       6,
       11
      ],
      [
       "Lojin Abdalla",
       "LB",
       22,
       "CSM Iasi 2020",
       6,
       13
      ],
      [
       "Noha Ibrahim",
       "LB",
       24,
       "Alexandria Sporting Club",
       6,
       10
      ],
      [
       "Malak Ahmed",
       "LB",
       22,
       "Al Ahly Sporting club",
       6,
       8
      ],
      [
       "Judy Ghonim",
       "CB",
       19,
       "PALLAMANO B.CELLINI PADOVA A.S. D.",
       5,
       25
      ],
      [
       "Sohila Ahmed",
       "CB",
       25,
       "Al Ahly Sporting club",
       6,
       15
      ],
      [
       "Laila Zaki",
       "P",
       25,
       "Al Ahly Sporting club",
       5,
       9
      ],
      [
       "Zeina Kotb",
       "P",
       18,
       "El Shams Sporting Club",
       3,
       4
      ],
      [
       "Elham Abdelnaaem",
       "P",
       32,
       "Al Ahly Sporting club",
       3,
       2
      ],
      [
       "Rawan Abdallah",
       "RB",
       23,
       "WHC Chair",
       6,
       16
      ],
      [
       "Shrouk Elsheref",
       "RB",
       20,
       "Al Ahly Sporting club",
       5,
       11
      ],
      [
       "Malak Aboyoussef",
       "RB",
       18,
       "Al Zohour",
       4,
       8
      ],
      [
       "Amina Haggag",
       "RW",
       31,
       "Al Ahly Sporting club",
       6,
       17
      ],
      [
       "Rokaya Abdelsalam",
       "RW",
       20,
       "Smouha Sporting Club",
       3,
       8
      ]
     ],
     "GUI": [
      [
       "Laetitia Saibou",
       "GK",
       28,
       "La Roche/Yon Vendee HB",
       5,
       1
      ],
      [
       "Diorobo Sacko",
       "GK",
       29,
       "ROCHECHOUART ST JUNIEN HB 87",
       7,
       0
      ],
      [
       "Koura Coulibaly",
       "GK",
       28,
       "ALLU STAR DE FRIA",
       1,
       0
      ],
      [
       "Maseita Guirassy",
       "LW",
       22,
       "SAINT AMAND MONTROND HANDBALL 18",
       6,
       26
      ],
      [
       "Marilia Correira Francisco",
       "LW",
       25,
       "Club Balonmano Galdar Gran Canaria",
       7,
       17
      ],
      [
       "Zaliata Mlamali",
       "LW",
       23,
       "ALLU STAR DE FRIA",
       6,
       16
      ],
      [
       "Assa Baradji",
       "LW",
       24,
       "Angouleme Charente HB",
       2,
       3
      ],
      [
       "Djeneba Toure",
       "LB",
       29,
       "Stella Sports Saint Maur Handball",
       7,
       15
      ],
      [
       "Christine Tatiana Farella Efouba",
       "LB",
       26,
       "Asul Vaulx-En-Velin",
       6,
       10
      ],
      [
       "Djelika Bathio Toure",
       "LB",
       26,
       "Asul Vaulx-En-Velin",
       4,
       7
      ],
      [
       "Maelle Marie Mylene Clain",
       "LB",
       22,
       "USG (Union Sportive de Guinée )",
       5,
       6
      ],
      [
       "Ingrid Ngongang",
       "LB",
       22,
       "ASSOCIATION SPORTIVE DES MINEURS DE SANGAREDI",
       3,
       4
      ],
      [
       "Goundouba Guirassy",
       "P",
       27,
       "ROCHECHOUART ST JUNIEN HB 87",
       7,
       11
      ],
      [
       "Aidiatou Dembele",
       "P",
       23,
       "Handball Clermont Auvergne Métropole 63",
       6,
       8
      ],
      [
       "Machata Diarrassouba",
       "P",
       23,
       "USG (Union Sportive de Guinée )",
       3,
       3
      ],
      [
       "Aissatou Kouyate",
       "RB",
       31,
       "RK Podravka",
       7,
       29
      ],
      [
       "Kafine Bamba",
       "RB",
       25,
       "Aubergenville Handball",
       5,
       9
      ],
      [
       "Namizata Nami Fofana",
       "RW",
       26,
       "NOISY LE GRAND HB",
       7,
       18
      ],
      [
       "Cornelia Berenikenimat Ebah N'gheta",
       null,
       24,
       "ASSOCIATION SPORTIVE DES MINEURS DE SANGAREDI",
       4,
       7
      ]
     ],
     "MAR": [
      [
       "Hajar Gahouachi",
       "GK",
       null,
       null,
       6,
       0
      ],
      [
       "Hind Toumliline",
       "GK",
       null,
       null,
       4,
       0
      ],
      [
       "Rania Ines Bouhalouane",
       "GK",
       null,
       null,
       4,
       0
      ],
      [
       "Jade Hraga",
       null,
       null,
       null,
       6,
       43
      ],
      [
       "Siham Ait Mouhou",
       null,
       null,
       null,
       6,
       22
      ],
      [
       "Nisrine Saja",
       null,
       null,
       null,
       6,
       20
      ],
      [
       "Inem Thome",
       null,
       null,
       null,
       6,
       19
      ],
      [
       "Naila Hamdaoui",
       null,
       null,
       null,
       3,
       10
      ],
      [
       "Kawtar Satir",
       null,
       null,
       null,
       6,
       8
      ],
      [
       "Maissa El Idrissi",
       null,
       null,
       null,
       6,
       7
      ],
      [
       "Isslame Elatari",
       null,
       null,
       null,
       6,
       6
      ],
      [
       "Feryel Selma Mokrani",
       null,
       null,
       null,
       6,
       5
      ],
      [
       "Alicia Zouiguira",
       null,
       null,
       null,
       5,
       4
      ],
      [
       "Safaa Kabbaj",
       null,
       null,
       null,
       4,
       4
      ],
      [
       "Sanaa Mafsal",
       null,
       null,
       null,
       5,
       4
      ],
      [
       "Lina Rafik",
       null,
       null,
       null,
       3,
       1
      ],
      [
       "Naelle Najim",
       null,
       null,
       null,
       3,
       1
      ]
     ],
     "MLI": [
      [
       "Astan Traore S",
       "GK",
       null,
       null,
       6,
       0
      ],
      [
       "Keita Djeneba",
       "GK",
       null,
       null,
       4,
       0
      ],
      [
       "Sira Kanoute",
       null,
       null,
       null,
       6,
       23
      ],
      [
       "Awa Keita",
       null,
       null,
       null,
       6,
       22
      ],
      [
       "Kany Cisse",
       null,
       null,
       null,
       6,
       20
      ],
      [
       "Aissata Saounera",
       null,
       null,
       null,
       5,
       13
      ],
      [
       "Niakate Binta",
       null,
       null,
       null,
       6,
       8
      ],
      [
       "Mariam Coulibaly",
       null,
       null,
       null,
       5,
       7
      ],
      [
       "Adama Dembele",
       null,
       null,
       null,
       4,
       6
      ],
      [
       "Alimata Samake",
       null,
       null,
       null,
       6,
       5
      ],
      [
       "Hazi Dabou",
       null,
       null,
       null,
       6,
       4
      ],
      [
       "Bintou Diarra",
       null,
       null,
       null,
       4,
       3
      ],
      [
       "Boula Kanoute",
       null,
       null,
       null,
       3,
       2
      ],
      [
       "Haidara Niakhale",
       null,
       null,
       null,
       4,
       2
      ],
      [
       "N'dia Traore",
       null,
       null,
       null,
       3,
       1
      ],
      [
       "Djeneba Keita",
       null,
       null,
       null,
       0,
       0
      ],
      [
       "Mineta Coulibaly",
       null,
       null,
       null,
       1,
       0
      ]
     ],
     "REU": [
      [
       "Audrey Thomas",
       "GK",
       null,
       null,
       5,
       0
      ],
      [
       "Loane Certat",
       "GK",
       null,
       null,
       5,
       0
      ],
      [
       "Lisa Labie",
       null,
       null,
       null,
       6,
       21
      ],
      [
       "Eloise Dewez",
       null,
       null,
       null,
       6,
       18
      ],
      [
       "Oussamia Abdulah",
       null,
       null,
       null,
       6,
       15
      ],
      [
       "Candice Payet",
       null,
       null,
       null,
       5,
       10
      ],
      [
       "Sorenza Blin",
       null,
       null,
       null,
       6,
       10
      ],
      [
       "Elisa Perrault",
       null,
       null,
       null,
       6,
       9
      ],
      [
       "Mahona Kerbidi",
       null,
       null,
       null,
       6,
       9
      ],
      [
       "Pauline Payet",
       null,
       null,
       null,
       5,
       8
      ],
      [
       "Alicia Demery",
       null,
       null,
       null,
       6,
       7
      ],
      [
       "Coralie Hivanhoe",
       null,
       null,
       null,
       5,
       5
      ],
      [
       "Gaëlle Lesfrith",
       null,
       null,
       null,
       6,
       3
      ],
      [
       "Cassandre Abbezzot",
       null,
       null,
       null,
       5,
       2
      ],
      [
       "Carole-Anne Ranganayaguy",
       null,
       null,
       null,
       4,
       1
      ],
      [
       "Rachel Babou-Carimbacasse",
       null,
       null,
       null,
       4,
       1
      ],
      [
       "Chanaze Fourez",
       null,
       null,
       null,
       0,
       0
      ],
      [
       "Marion Collet",
       null,
       null,
       null,
       0,
       0
      ]
     ],
     "SEN": [
      [
       "Fama Sall",
       "GK",
       26,
       "DIISOO",
       5,
       0
      ],
      [
       "Ndeye Sokhna Camara Sene",
       "GK",
       29,
       "Golf Handball Club",
       4,
       0
      ],
      [
       "Mathita Diawara",
       "LW",
       23,
       "OGC Nice Côte d'Azur HB",
       6,
       13
      ],
      [
       "Khady Seck",
       "LW",
       26,
       "Flowers",
       6,
       11
      ],
      [
       "Marieme Ly",
       "LW",
       23,
       "ASFA",
       1,
       1
      ],
      [
       "Aminata Cissokho",
       "LW",
       25,
       "Paris 92",
       0,
       0
      ],
      [
       "Sokhna Ndoye",
       "LW",
       25,
       "Flowers",
       2,
       0
      ],
      [
       "Astou Ndiaye",
       "LB",
       26,
       "Club Africain",
       5,
       40
      ],
      [
       "Sanou Dia",
       "LB",
       27,
       "Havre Athletic Club HB",
       6,
       19
      ],
      [
       "Coura Camara",
       "LB",
       27,
       "Rennes Metropole HBC",
       6,
       5
      ],
      [
       "Ndiole Sene",
       "LB",
       23,
       "Golf Handball Club",
       4,
       3
      ],
      [
       "Aissatou Mane",
       "CB",
       30,
       "AFRICA SPORT",
       2,
       1
      ],
      [
       "Oumy Gueye",
       "CB",
       22,
       "UNION SPORTIVE DU RAIL",
       2,
       1
      ],
      [
       "Mame Anta Bathily",
       "P",
       27,
       "ASFA",
       5,
       10
      ],
      [
       "Ndeye Thiaba Ndiaye",
       "RB",
       25,
       "ASFA",
       6,
       14
      ],
      [
       "Honorine Da Sylva",
       "RW",
       20,
       "Asul Vaulx-En-Velin",
       6,
       23
      ],
      [
       "Amy Konate",
       "RW",
       23,
       "club sportif université mouloud mammeri",
       6,
       9
      ]
     ],
     "TUN": [
      [
       "Roua Bouida",
       "GK",
       25,
       "Association Sportive Féminine de Sahel",
       3,
       1
      ],
      [
       "Basma Sfar",
       "GK",
       28,
       "Blanzat Sport Montlucon",
       1,
       0
      ],
      [
       "Roa Mkadem",
       "GK",
       26,
       "Club Sportif Féminin de Moknine",
       6,
       0
      ],
      [
       "Fatma Bouri",
       "LW",
       33,
       "Club Africain",
       5,
       10
      ],
      [
       "Nahla Lahouel",
       "LW",
       20,
       "El Menzah Sport",
       2,
       5
      ],
      [
       "Mariem Rezgui",
       "LW",
       29,
       "Club Sportif Féminin de Moknine",
       5,
       4
      ],
      [
       "Mayssa Ben Hassine",
       "LB",
       21,
       "Paris 92",
       3,
       7
      ],
      [
       "Fadwa Aouij",
       "CB",
       25,
       "Club Africain",
       6,
       32
      ],
      [
       "Soumaya Belhadj",
       "CB",
       28,
       "Club Sportif Féminin de Moknine",
       6,
       21
      ],
      [
       "Sondes Hachana Ep Kerkeni",
       "CB",
       30,
       "Club Sportif Féminin de Moknine",
       6,
       16
      ],
      [
       "Emna Sfaxi",
       "CB",
       22,
       "Association Sportive Féminine de Sahel",
       3,
       4
      ],
      [
       "Salma Ben Hassine",
       "CB",
       21,
       "Association Sportive Féminine de Mahdia",
       4,
       4
      ],
      [
       "Mouna Jlezi",
       "P",
       35,
       "HC Zalau",
       6,
       29
      ],
      [
       "Yosr Mostefaoui",
       "P",
       20,
       "Achenheim Truchtersheim HB",
       5,
       10
      ],
      [
       "Amal Ben Hassine",
       "P",
       22,
       "El Menzah Sport",
       1,
       2
      ],
      [
       "Amal Hamrouni",
       "RB",
       31,
       "La Roche/Yon Vendee HB",
       6,
       18
      ],
      [
       "Oumayma Dardour",
       "RB",
       30,
       "Palente Besançon HB",
       5,
       4
      ],
      [
       "Nada Zelfani",
       "RW",
       26,
       "Association Sportive Féminine de Sahel",
       6,
       10
      ],
      [
       "Aya Ben Abdalah",
       "RW",
       29,
       "HC Zalau",
       6,
       9
      ]
     ],
     "UGA": [
      [
       "Oliver Katusiime",
       "GK",
       null,
       null,
       5,
       1
      ],
      [
       "Brenda Adokorach",
       "GK",
       null,
       null,
       4,
       0
      ],
      [
       "Joyce Namutosi",
       null,
       null,
       null,
       6,
       30
      ],
      [
       "Royce Namutosi",
       null,
       null,
       null,
       5,
       23
      ],
      [
       "Claire Tabingwa",
       null,
       null,
       null,
       6,
       15
      ],
      [
       "Barbra Nantume",
       null,
       null,
       null,
       6,
       13
      ],
      [
       "Lourdes Joao",
       null,
       null,
       null,
       5,
       12
      ],
      [
       "Diana Nakamya",
       null,
       null,
       null,
       3,
       10
      ],
      [
       "Tiane Nakirya",
       null,
       null,
       null,
       4,
       10
      ],
      [
       "Shakira Bako",
       null,
       null,
       null,
       6,
       9
      ],
      [
       "Brenda Kwiocwiny",
       null,
       null,
       null,
       5,
       8
      ],
      [
       "Hilda Abangit",
       null,
       null,
       null,
       6,
       7
      ],
      [
       "Aisha Namajja",
       null,
       null,
       null,
       3,
       2
      ],
      [
       "Noelina Amongin",
       null,
       null,
       null,
       1,
       1
      ],
      [
       "Lucky Laker",
       null,
       null,
       null,
       1,
       0
      ],
      [
       "Patience Damulira",
       null,
       null,
       null,
       3,
       0
      ],
      [
       "Shamim Mundia",
       null,
       null,
       null,
       0,
       0
      ]
     ],
     "ZAM": []
    },
    "fontes": [
     [
      "IHF",
      "https://www.ihf.info/competitions/women/307/27th-women-seniors-africa-nations-cup-2026-tunisia/305945/stage-matches/320757"
     ],
     [
      "IHF",
      "https://www.ihf.info/competitions/women/307/27th-women-seniors-africa-nations-cup-2026-tunisia/305945/news/322179"
     ],
     [
      "IHF",
      "https://www.ihf.info/competitions/women/307/27th-women-seniors-africa-nations-cup-2026-tunisia/305945/statistics/top-scorers"
     ],
     [
      "Wikipedia",
      "https://en.wikipedia.org/wiki/2026_African_Women%27s_Handball_Championship"
     ]
    ]
   },
   {
    "slug": "can-masculina-2026",
    "genero": "masc",
    "pais": "AFR",
    "tipo": "selecoes",
    "status": "encerrada",
    "nome": {
     "pt": "CAN de handebol masculino 2026",
     "fr": "CAN masculine de handball 2026",
     "en": "Men's African Handball Championship 2026",
     "ar": "كأس أمم أفريقيا لكرة اليد للرجال 2026"
    },
    "temporada": "2026",
    "local": {
     "pt": "Kigali, Ruanda",
     "fr": "Kigali, Rwanda",
     "en": "Kigali, Rwanda",
     "ar": "كيغالي، رواندا"
    },
    "datas": [
     "2026-01-21",
     "2026-01-31"
    ],
    "podio": [
     "EGY",
     "TUN",
     "CPV"
    ],
    "classificacao": [
     "EGY",
     "TUN",
     "CPV",
     "ALG",
     "ANG",
     "NGA",
     "MAR",
     "GUI",
     "GAB",
     "CMR",
     "CGO",
     "RWA",
     "BEN",
     "ZAM",
     "KEN",
     "UGA"
    ],
    "mundial": {
     "codes": [
      "EGY",
      "TUN",
      "CPV",
      "ALG",
      "ANG"
     ],
     "texto": {
      "pt": "Classificados ao Mundial masculino de 2027, na Alemanha",
      "fr": "Qualifiés pour le Mondial masculin 2027 en Allemagne",
      "en": "Qualified for the 2027 Men's World Championship in Germany",
      "ar": "المتأهلون إلى بطولة العالم للرجال 2027 في ألمانيا"
     }
    },
    "destaque": {
     "pt": "O Egito ganhou o quarto título seguido e o décimo no total, igualando a Tunísia, com 37 a 24 sobre os tunisianos na final.",
     "fr": "L'Égypte remporte un quatrième titre de suite, le dixième au total, à égalité avec la Tunisie, en battant les Tunisiens 37-24 en finale.",
     "en": "Egypt won a fourth straight title and their tenth overall, level with Tunisia, beating the Tunisians 37-24 in the final.",
     "ar": "أحرزت مصر لقبها الرابع على التوالي والعاشر إجمالًا، لتتساوى مع تونس، بالفوز على التونسيين 37-24 في النهائي."
    },
    "fases": [
     {
      "titulo": {
       "pt": "Primeira fase",
       "fr": "Premier tour",
       "en": "Preliminary round",
       "ar": "الدور الأول"
      },
      "tabela": [
       {
        "grupo": {
         "pt": "Grupo A",
         "fr": "Groupe A",
         "en": "Group A",
         "ar": "المجموعة أ"
        },
        "linhas": [
         [
          1,
          "NGA",
          3,
          3,
          0,
          0,
          30,
          6
         ],
         [
          2,
          "ALG",
          3,
          2,
          0,
          1,
          35,
          4
         ],
         [
          3,
          "RWA",
          3,
          1,
          0,
          2,
          -20,
          2
         ],
         [
          4,
          "ZAM",
          3,
          0,
          0,
          3,
          -45,
          0
         ]
        ]
       },
       {
        "grupo": {
         "pt": "Grupo B",
         "fr": "Groupe B",
         "en": "Group B",
         "ar": "المجموعة ب"
        },
        "linhas": [
         [
          1,
          "EGY",
          3,
          3,
          0,
          0,
          65,
          6
         ],
         [
          2,
          "ANG",
          3,
          2,
          0,
          1,
          15,
          4
         ],
         [
          3,
          "GAB",
          3,
          1,
          0,
          2,
          -6,
          2
         ],
         [
          4,
          "UGA",
          3,
          0,
          0,
          3,
          -74,
          0
         ]
        ]
       },
       {
        "grupo": {
         "pt": "Grupo C",
         "fr": "Groupe C",
         "en": "Group C",
         "ar": "المجموعة ج"
        },
        "linhas": [
         [
          1,
          "TUN",
          3,
          3,
          0,
          0,
          47,
          6
         ],
         [
          2,
          "GUI",
          3,
          2,
          0,
          1,
          5,
          4
         ],
         [
          3,
          "CMR",
          3,
          1,
          0,
          2,
          -21,
          2
         ],
         [
          4,
          "KEN",
          3,
          0,
          0,
          3,
          -31,
          0
         ]
        ]
       },
       {
        "grupo": {
         "pt": "Grupo D",
         "fr": "Groupe D",
         "en": "Group D",
         "ar": "المجموعة د"
        },
        "linhas": [
         [
          1,
          "CPV",
          3,
          3,
          0,
          0,
          19,
          6
         ],
         [
          2,
          "MAR",
          3,
          2,
          0,
          1,
          27,
          4
         ],
         [
          3,
          "CGO",
          3,
          1,
          0,
          2,
          -10,
          2
         ],
         [
          4,
          "BEN",
          3,
          0,
          0,
          3,
          -36,
          0
         ]
        ]
       }
      ]
     },
     {
      "titulo": {
       "pt": "Segunda fase",
       "fr": "Tour principal",
       "en": "Main round",
       "ar": "الدور الرئيسي"
      },
      "tabela": [
       {
        "grupo": {
         "pt": "Grupo I",
         "fr": "Groupe I",
         "en": "Group I",
         "ar": "المجموعة 1"
        },
        "linhas": [
         [
          1,
          "EGY",
          3,
          3,
          0,
          0,
          53,
          6
         ],
         [
          2,
          "ALG",
          3,
          1,
          0,
          2,
          -11,
          2
         ],
         [
          3,
          "NGA",
          3,
          1,
          0,
          2,
          -27,
          2
         ],
         [
          4,
          "ANG",
          3,
          1,
          0,
          2,
          -15,
          2
         ]
        ]
       },
       {
        "grupo": {
         "pt": "Grupo II",
         "fr": "Groupe II",
         "en": "Group II",
         "ar": "المجموعة 2"
        },
        "linhas": [
         [
          1,
          "TUN",
          3,
          2,
          1,
          0,
          22,
          5
         ],
         [
          2,
          "CPV",
          3,
          2,
          0,
          1,
          13,
          4
         ],
         [
          3,
          "MAR",
          3,
          1,
          1,
          1,
          7,
          3
         ],
         [
          4,
          "GUI",
          3,
          0,
          0,
          3,
          -42,
          0
         ]
        ]
       }
      ]
     },
     {
      "titulo": {
       "pt": "Copa do Presidente",
       "fr": "Coupe du Président",
       "en": "President's Cup",
       "ar": "كأس الرئيس"
      },
      "tabela": [
       {
        "grupo": {
         "pt": "Grupo I",
         "fr": "Groupe I",
         "en": "Group I",
         "ar": "المجموعة 1"
        },
        "linhas": [
         [
          1,
          "GAB",
          3,
          3,
          0,
          0,
          45,
          6
         ],
         [
          2,
          "RWA",
          3,
          2,
          0,
          1,
          14,
          4
         ],
         [
          3,
          "ZAM",
          3,
          1,
          0,
          2,
          -27,
          2
         ],
         [
          4,
          "UGA",
          3,
          0,
          0,
          3,
          -32,
          0
         ]
        ]
       },
       {
        "grupo": {
         "pt": "Grupo II",
         "fr": "Groupe II",
         "en": "Group II",
         "ar": "المجموعة 2"
        },
        "linhas": [
         [
          1,
          "CMR",
          3,
          3,
          0,
          0,
          23,
          6
         ],
         [
          2,
          "CGO",
          3,
          1,
          1,
          1,
          10,
          3
         ],
         [
          3,
          "BEN",
          3,
          1,
          1,
          1,
          -4,
          3
         ],
         [
          4,
          "KEN",
          3,
          0,
          0,
          3,
          -29,
          0
         ]
        ]
       }
      ]
     }
    ],
    "notaFases": {
     "pt": "Na segunda fase, contam os jogos da primeira fase entre as equipes do mesmo grupo. A Copa do Presidente foi disputada em turno único completo.",
     "fr": "Au tour principal, les matchs du premier tour entre équipes du même groupe sont conservés. La Coupe du Président s'est jouée en poule complète.",
     "en": "In the main round, first-round results between teams in the same group carry over. The President's Cup was a full round robin.",
     "ar": "في الدور الرئيسي تُحتسب نتائج الدور الأول بين فرق المجموعة نفسها، وأقيمت كأس الرئيس بنظام الدوري الكامل."
    },
    "mata": [
     {
      "fase": {
       "pt": "Final",
       "fr": "Finale",
       "en": "Final",
       "ar": "النهائي"
      },
      "jogos": [
       {
        "d": "2026-01-31T16:00:00",
        "c": "EGY",
        "f": "TUN",
        "gc": 37,
        "gf": 24
       }
      ]
     },
     {
      "fase": {
       "pt": "Disputa do 3º lugar",
       "fr": "Match pour la 3e place",
       "en": "Third-place match",
       "ar": "مباراة المركز الثالث"
      },
      "jogos": [
       {
        "d": "2026-01-31T13:30:00",
        "c": "CPV",
        "f": "ALG",
        "gc": 29,
        "gf": 23
       }
      ]
     },
     {
      "fase": {
       "pt": "Semifinais",
       "fr": "Demi-finales",
       "en": "Semi-finals",
       "ar": "نصف النهائي"
      },
      "jogos": [
       {
        "d": "2026-01-29T16:30:00",
        "c": "EGY",
        "f": "CPV",
        "gc": 32,
        "gf": 26
       },
       {
        "d": "2026-01-29T19:00:00",
        "c": "ALG",
        "f": "TUN",
        "gc": 24,
        "gf": 33
       }
      ]
     },
     {
      "fase": {
       "pt": "Disputa do 5º lugar",
       "fr": "Match pour la 5e place",
       "en": "Fifth-place match",
       "ar": "مباراة المركز الخامس"
      },
      "jogos": [
       {
        "d": "2026-01-30T19:00:00",
        "c": "NGA",
        "f": "ANG",
        "gc": 20,
        "gf": 25
       }
      ]
     },
     {
      "fase": {
       "pt": "Classificação do 5º ao 8º lugar",
       "fr": "Classement 5e-8e place",
       "en": "5th-8th place semi-finals",
       "ar": "تحديد المراكز 5-8"
      },
      "jogos": [
       {
        "d": "2026-01-29T11:30:00",
        "c": "NGA",
        "f": "GUI",
        "gc": 30,
        "gf": 28
       },
       {
        "d": "2026-01-29T14:00:00",
        "c": "ANG",
        "f": "MAR",
        "gc": 27,
        "gf": 20
       }
      ]
     },
     {
      "fase": {
       "pt": "Disputa do 7º lugar",
       "fr": "Match pour la 7e place",
       "en": "Seventh-place match",
       "ar": "مباراة المركز السابع"
      },
      "jogos": [
       {
        "d": "2026-01-30T12:00:00",
        "c": "GUI",
        "f": "MAR",
        "gc": 37,
        "gf": 38
       }
      ]
     },
     {
      "fase": {
       "pt": "Disputa do 9º lugar",
       "fr": "Match pour la 9e place",
       "en": "Ninth-place match",
       "ar": "مباراة المركز التاسع"
      },
      "jogos": [
       {
        "d": "2026-01-30T14:00:00",
        "c": "GAB",
        "f": "CMR",
        "gc": 29,
        "gf": 27
       }
      ]
     },
     {
      "fase": {
       "pt": "Disputa do 11º lugar",
       "fr": "Match pour la 11e place",
       "en": "11th-place match",
       "ar": "مباراة المركز 11"
      },
      "jogos": [
       {
        "d": "2026-01-30T10:00:00",
        "c": "RWA",
        "f": "CGO",
        "gc": 28,
        "gf": 30
       }
      ]
     },
     {
      "fase": {
       "pt": "Disputa do 13º lugar",
       "fr": "Match pour la 13e place",
       "en": "13th-place match",
       "ar": "مباراة المركز 13"
      },
      "jogos": [
       {
        "d": "2026-01-30T12:00:00",
        "c": "ZAM",
        "f": "BEN",
        "gc": 25,
        "gf": 42
       }
      ]
     },
     {
      "fase": {
       "pt": "Disputa do 15º lugar",
       "fr": "Match pour la 15e place",
       "en": "15th-place match",
       "ar": "مباراة المركز 15"
      },
      "jogos": [
       {
        "d": "2026-01-30T10:00:00",
        "c": "UGA",
        "f": "KEN",
        "gc": 29,
        "gf": 35
       }
      ]
     }
    ],
    "artilharia": [
     [
      "Felix Kambundu",
      "ZAM",
      49,
      6
     ],
     [
      "Yves Kayijamahe",
      "RWA",
      46,
      7
     ],
     [
      "Natan Jérôme Paquiom",
      "GUI",
      45,
      7
     ],
     [
      "Chérubin Tabanguet",
      "GAB",
      44,
      7
     ],
     [
      "Mohamed Emad",
      "EGY",
      42,
      7
     ],
     [
      "Amjad Saa",
      "MAR",
      42,
      7
     ],
     [
      "Christopher Mayende",
      "KEN",
      41,
      7
     ],
     [
      "Délcio Pina",
      "CPV",
      38,
      6
     ],
     [
      "Bilel Abdelli",
      "TUN",
      37,
      7
     ],
     [
      "Bruno Landim",
      "CPV",
      37,
      7
     ]
    ],
    "elencos": {
     "ALG": [
      [
       "Khalifa Ghedbane",
       "GK",
       29,
       "HC Erlangen",
       6,
       1
      ],
      [
       "Mohamed Bouziane",
       "GK",
       25,
       "HBC El-Biar",
       4,
       1
      ],
      [
       "Salim Mezaza",
       "GK",
       22,
       "GAS Kilkis",
       1,
       0
      ],
      [
       "Hichem Daoud",
       "LW",
       33,
       "Billere Handball Pau Pyrenées",
       7,
       25
      ],
      [
       "Nori Benhalima",
       "LB",
       28,
       "Dibba Al Hisn Sports & Cultural Club",
       7,
       24
      ],
      [
       "Rabah Racim Meddahi",
       "LB",
       23,
       "VALENCE HB",
       7,
       12
      ],
      [
       "Messaoud Berkous",
       "LB",
       37,
       "HBC El-Biar",
       3,
       5
      ],
      [
       "Ayoub Hamdi",
       "LB",
       24,
       "Olympic El Oued",
       4,
       4
      ],
      [
       "Rayane Abrous",
       "CB",
       25,
       "JS CHERBOURGEOISE  MANCHE HB",
       7,
       13
      ],
      [
       "Abdel Allag",
       "CB",
       26,
       "AC Diomidis Argos",
       3,
       3
      ],
      [
       "Adel Guemeida Japp",
       "P",
       22,
       "JS Cherbourg Manche Handball",
       7,
       19
      ],
      [
       "Abdeldjalil Zennadi",
       "P",
       28,
       "AEK Athen",
       6,
       13
      ],
      [
       "Abderraouf Bouakaz",
       "P",
       23,
       "Moulouda Bordj Bou Arreridj",
       7,
       3
      ],
      [
       "Ayyoub Abdi",
       "RB",
       29,
       "HBC Nantes",
       6,
       32
      ],
      [
       "Youcef Atek",
       "RB",
       21,
       "Mouloudia de Bordj Bou Arréridj",
       7,
       9
      ],
      [
       "Elyas Bouadjadja",
       "RB",
       23,
       "Pontault-Combault Handball",
       5,
       8
      ],
      [
       "Redouane Saker",
       "RW",
       34,
       "Jeunesse Sportive Esperance de Skikda",
       6,
       20
      ],
      [
       "Ahmed Anisse Mahdi",
       "RW",
       21,
       "Entente Sportive d'Aïn Touta",
       7,
       16
      ]
     ],
     "ANG": [
      [
       "Ariel Nahari de Sousa S.da Silva",
       "GK",
       27,
       "INTER CLUBE DE ANGOLA",
       7,
       0
      ],
      [
       "Giovany Muachissengue",
       "GK",
       42,
       "Clube Desportivo 1º Agosto",
       6,
       0
      ],
      [
       "Paulo Guiezi Gonga",
       "GK",
       24,
       "Inter Clube Angola",
       1,
       0
      ],
      [
       "Cláudio André Patricio Chicola",
       "LW",
       27,
       "INTER CLUBE DE ANGOLA",
       7,
       22
      ],
      [
       "Ruben Gonçalves Ledi José",
       "LW",
       24,
       "INTER CLUBE DE ANGOLA",
       7,
       21
      ],
      [
       "Manuel Antonio Domingos",
       "LW",
       31,
       "Flowers",
       7,
       13
      ],
      [
       "Evaldo Janota Napoleão de Almeida",
       "LW",
       23,
       "Boa Hora Futebol Clube / Roff",
       5,
       7
      ],
      [
       "Nelson Domingos Pedro",
       "LB",
       24,
       "INTER CLUBE DE ANGOLA",
       7,
       13
      ],
      [
       "Gabriel Garcia Sebastião",
       "CB",
       23,
       "Inter Clube Angola",
       7,
       25
      ],
      [
       "Romé Antonio Diogo Hebo",
       "CB",
       33,
       "SK Hawks (Men)",
       7,
       12
      ],
      [
       "Reginaldo Manuel Domingos",
       "CB",
       21,
       "Clube Desportivo 1º Agosto",
       5,
       5
      ],
      [
       "Sergio Wagner C Anibal de Figueiredo",
       "CB",
       24,
       "Clube Desportivo 1º Agosto",
       6,
       4
      ],
      [
       "José Patrício de Carvalho Chicola",
       "P",
       24,
       "Inter Clube Angola",
       7,
       23
      ],
      [
       "Joaquim Manuel",
       "P",
       25,
       "Clube Desportivo 1º Agosto",
       5,
       6
      ],
      [
       "Evaristo Geovani Neves Manuel",
       "P",
       27,
       "Clube Desportivo 1º Agosto",
       5,
       2
      ],
      [
       "Adelino Anderson Pestana",
       "RB",
       33,
       "Clube Desportivo 1º Agosto",
       5,
       17
      ],
      [
       "Feliciano Nunes Couveiro",
       "RB",
       26,
       "Club Balonmano Benidorm Foietes",
       3,
       2
      ],
      [
       "Ariel Gabriel Ventura de Sousa",
       "RW",
       26,
       "INTER CLUBE DE ANGOLA",
       6,
       27
      ]
     ],
     "BEN": [
      [
       "Fèmi Karim",
       "GK",
       31,
       "Aspac",
       6,
       1
      ],
      [
       "Gilbert Danhossou",
       "GK",
       27,
       "Aso Modele",
       3,
       0
      ],
      [
       "Joël Ahossi",
       "GK",
       34,
       "Flowers",
       7,
       0
      ],
      [
       "Raouf Abdou Msa",
       "LW",
       23,
       "Elite Val d'Oise Handball",
       6,
       16
      ],
      [
       "Anselme Alledjo",
       "LW",
       26,
       "Adjidja",
       5,
       3
      ],
      [
       "Hadi Ibrahim",
       "LB",
       31,
       "A.C. SOISSONS HANDBALL",
       7,
       15
      ],
      [
       "Sankara Simbia",
       "LB",
       38,
       "Aspac",
       6,
       9
      ],
      [
       "Renaud Sokegbe",
       "CB",
       26,
       "Aspac",
       7,
       21
      ],
      [
       "Isaac Valot",
       "CB",
       24,
       "Roissy-en-France Handball",
       6,
       18
      ],
      [
       "Ibrahim Yarou",
       "CB",
       21,
       "Buffles",
       1,
       1
      ],
      [
       "Razaki Gomina",
       "P",
       31,
       "Flowers",
       6,
       5
      ],
      [
       "Milardo Denadou",
       "P",
       28,
       "Flowers",
       4,
       0
      ],
      [
       "Charly Sossou",
       "RB",
       38,
       "Réveil de Nogent Handball",
       6,
       27
      ],
      [
       "Rafiou Gomina",
       "RB",
       26,
       "Adjidja",
       7,
       20
      ],
      [
       "Eric Ahossou",
       "RB",
       null,
       "Flowers",
       7,
       13
      ],
      [
       "Samsoum Dine Ganiou",
       "RW",
       23,
       "Adjidja",
       7,
       18
      ],
      [
       "Warren Pinto",
       "RW",
       24,
       "A.C. SOISSONS HANDBALL",
       4,
       13
      ],
      [
       "Marcellin Gnonlonfoun",
       "RW",
       29,
       "Aspac",
       3,
       7
      ],
      [
       "Yarone Wilson Vermont",
       null,
       null,
       null,
       3,
       16
      ]
     ],
     "CGO": [
      [
       "Dieudonne Bokoli",
       "GK",
       19,
       "Etoile du Congo",
       6,
       0
      ],
      [
       "Dominique Bokoli",
       "GK",
       43,
       "Etoile du Congo",
       2,
       0
      ],
      [
       "Jeremie Nomede",
       "GK",
       22,
       "GONFREVILLE HANDBALL",
       7,
       0
      ],
      [
       "Liam Naal",
       "LW",
       20,
       "Villemomble Handball",
       7,
       26
      ],
      [
       "Destin Kodouani Nguie",
       "LW",
       19,
       "Etoile du Congo",
       6,
       12
      ],
      [
       "Gloire Kouba Ntsiele",
       "LB",
       21,
       "UNION NOUASSER DE HANDBALL",
       6,
       22
      ],
      [
       "Dobenech Bouye Mbou",
       "LB",
       35,
       "Centre de Formation Jeunesse Sportive de Ouenze",
       7,
       13
      ],
      [
       "Valere Benoist",
       "LB",
       20,
       "Sarrebourg Moselle Sud Handball",
       7,
       11
      ],
      [
       "Christopher Zoko-Ezo",
       "LB",
       27,
       "Roissy-en-France Handball",
       7,
       8
      ],
      [
       "Serge Okoko Elenga",
       "CB",
       19,
       "ALLIANCE DE CASABLANCA DE HANDBALL",
       6,
       20
      ],
      [
       "Vang-Sy Taty Costodes",
       "CB",
       33,
       "Dibba Al Hisn Sports & Cultural Club",
       6,
       18
      ],
      [
       "Thomas Manche",
       "CB",
       21,
       "GONFREVILLE HANDBALL",
       7,
       16
      ],
      [
       "Gloire Mfoumoukanda",
       "CB",
       21,
       "Etoile du Congo",
       6,
       7
      ],
      [
       "Yannick Angao",
       "P",
       31,
       "Marolles HB",
       7,
       14
      ],
      [
       "Aymeric Keret Lekiby Elila",
       "RB",
       22,
       "MASSY ESSONNE HB",
       7,
       36
      ],
      [
       "Mateus de Almeida Edouardo Pedro",
       "RB",
       22,
       "Caïman Handball",
       7,
       3
      ],
      [
       "Amissi Mbama Awazi",
       "RW",
       22,
       "Etoile du Congo",
       1,
       0
      ]
     ],
     "CMR": [
      [
       "Boubakary Boubakary",
       "GK",
       29,
       "Bouaka Milandou Colombe",
       7,
       1
      ],
      [
       "Frank Ghislain Suh Soh",
       "GK",
       22,
       "Force armée et de police",
       2,
       0
      ],
      [
       "Patrick Ogolong Maubam",
       "GK",
       32,
       "Fondation André NZIKO",
       4,
       0
      ],
      [
       "Samuel Deen",
       "LW",
       26,
       "US Créteil Handball",
       6,
       23
      ],
      [
       "Martin Luther Ondoua Ambassa",
       "LW",
       37,
       "Fondation André NZIKO",
       6,
       10
      ],
      [
       "Hamza Nguemachi Mouaz .",
       "LW",
       24,
       "Force armée et de police",
       4,
       8
      ],
      [
       "Franck Taffegue",
       "LB",
       32,
       "MOUNTADA DERB SULTAN",
       7,
       12
      ],
      [
       "Tristan Lilian Adjeng",
       "LB",
       28,
       "Bouaka Milandou Colombe",
       6,
       12
      ],
      [
       "Toungainbo Sylvain Notsawo",
       "LB",
       34,
       "SPORTING CLUB MOKNINE",
       7,
       8
      ],
      [
       "Auguste Rostand Nyenguele",
       "LB",
       26,
       "Force armée et de police",
       5,
       6
      ],
      [
       "Hyler Bikim Bi Ndjee",
       "CB",
       29,
       "Al-Shabab",
       7,
       24
      ],
      [
       "Andy Morel Bouteu Wabo",
       "CB",
       25,
       "AC Diomidis Argos",
       7,
       13
      ],
      [
       "Yacinthe Gabdibe Djota",
       "CB",
       25,
       "Force armée et de police",
       7,
       9
      ],
      [
       "Nelvis Mbufung Tohmuloh",
       "P",
       33,
       "MSK Povazska Bystrica",
       7,
       17
      ],
      [
       "Salifou Mbouobouo",
       "RB",
       28,
       "Adjidja",
       2,
       4
      ],
      [
       "John Nkonda",
       "RW",
       28,
       "HC Cournon D`Auvergne",
       7,
       19
      ],
      [
       "Oscar Le Blond Dim Ngwaka",
       "RW",
       24,
       "Force armée et de police",
       7,
       14
      ],
      [
       "Salomon Tchiengang Kamfouo",
       null,
       null,
       null,
       6,
       14
      ]
     ],
     "CPV": [
      [
       "Bruno Fernandes",
       "GK",
       null,
       null,
       4,
       0
      ],
      [
       "Odair Jose Rodrigues Faial",
       "GK",
       34,
       "Colegio de Gaia",
       1,
       0
      ],
      [
       "Élcio Pascoal Carvalho Fernandes",
       "GK",
       30,
       "Al Duhail (QAT)",
       6,
       0
      ],
      [
       "Alexandre Lima Pereira",
       "LW",
       32,
       "Clube Futebol Os Belenenses",
       6,
       16
      ],
      [
       "Gilson Patrik Mendes Correia",
       "LW",
       31,
       "CHEV Handball Diekirch",
       3,
       3
      ],
      [
       "Délcio Ricardo Moreno de Pina",
       "LB",
       34,
       "Madeira Andebol SAD",
       6,
       38
      ],
      [
       "Leandro Semedo",
       "LB",
       31,
       "Club Balonmano Puente Genil",
       7,
       20
      ],
      [
       "Edmilson Andrade de Araújo",
       "LB",
       32,
       "C'Chartres Métropole Handball",
       7,
       19
      ],
      [
       "Carlos Maldini Leonor Chantre",
       "LB",
       24,
       "Associação Asa Stars",
       2,
       3
      ],
      [
       "Fabio Carlos Silva Pereira",
       "CB",
       21,
       "Associação Asa Stars",
       4,
       11
      ],
      [
       "Paulo Jorge Ramos Moreno",
       "P",
       34,
       "Club Deportivo Balonmano Nava",
       7,
       27
      ],
      [
       "Felisberto Mendes Ribeiro Landim",
       "P",
       34,
       "Vitória Futebol Clube",
       6,
       8
      ],
      [
       "Bruno Landim",
       "RB",
       32,
       "Al-Taraji",
       7,
       37
      ],
      [
       "Edmilson Garcia Ribeiro",
       "RB",
       27,
       "Associação Artistica de Avanca / Bioria",
       6,
       23
      ],
      [
       "Celso Tavares",
       "RB",
       23,
       "Associação Asa Stars",
       2,
       1
      ],
      [
       "Hélio Lopes de Pina",
       "RW",
       27,
       "Club Balonmano Xuntura Base Oviedo",
       5,
       3
      ],
      [
       "Carlos Da Silva",
       "RW",
       23,
       "Associação Artistica de Avanca / Bioria",
       1,
       1
      ],
      [
       "Joao Furtado",
       null,
       null,
       null,
       7,
       14
      ]
     ],
     "EGY": [
      [
       "Abdelrahman Homayed",
       "GK",
       26,
       "AL Ahli Club",
       4,
       0
      ],
      [
       "Mohamed Aly",
       "GK",
       33,
       "Sporting Clube de Portugal",
       5,
       0
      ],
      [
       "Mohamed Eltayar",
       "GK",
       30,
       "HSV Hamburg",
       5,
       0
      ],
      [
       "Ahmed Nafea",
       "LW",
       28,
       "HSG Wetzlar",
       6,
       30
      ],
      [
       "Mohamed Elnakkady",
       "LW",
       20,
       "Zamalek Club",
       4,
       13
      ],
      [
       "Nabil Sherif",
       "LB",
       25,
       "AL Ahli Club",
       6,
       16
      ],
      [
       "Ali Zein",
       "LB",
       35,
       "Veszprém Handball Team Zrt",
       6,
       13
      ],
      [
       "Hisham Doieb",
       "LB",
       24,
       "OLYMPIAKOS S.F.P.",
       2,
       3
      ],
      [
       "Yehia Elderaa",
       "CB",
       31,
       "Veszprém Handball Team Zrt",
       7,
       17
      ],
      [
       "Seif Elderaa",
       "CB",
       27,
       "FC Barcelona",
       6,
       9
      ],
      [
       "Mahmoud Shalby",
       "P",
       24,
       "Kuwait Sporting Club",
       6,
       13
      ],
      [
       "Ibrahim Elmasry",
       "P",
       37,
       "AL Ahli Club",
       3,
       3
      ],
      [
       "Yasser Saifeldeen Abdelwahed",
       "P",
       25,
       "AL Ahli Club",
       5,
       2
      ],
      [
       "Yahia Omar",
       "RB",
       28,
       "Paris Saint-Germain HB",
       7,
       35
      ],
      [
       "Mohamed Emad Khallaf",
       "RW",
       22,
       "AL Ahli Club",
       7,
       42
      ],
      [
       "Akram Saad",
       "RW",
       31,
       "Zamalek Club",
       7,
       34
      ],
      [
       "Ahmed Hichem",
       null,
       null,
       null,
       7,
       22
      ],
      [
       "Said Mohab",
       null,
       null,
       null,
       7,
       22
      ],
      [
       "Adel Ahmed",
       null,
       null,
       null,
       7,
       16
      ]
     ],
     "GAB": [
      [
       "Charles Ango",
       "GK",
       30,
       "Manga BGFIP",
       6,
       0
      ],
      [
       "Diba Asaph",
       "GK",
       31,
       "Phoenix",
       5,
       0
      ],
      [
       "Ibrahim Kone",
       "GK",
       31,
       "#1 Team Handballsportverein",
       2,
       0
      ],
      [
       "Darnel Mihindou Mboutsou",
       "LW",
       28,
       "Etoile du Congo",
       7,
       17
      ],
      [
       "Kassim Tandjigora",
       "LW",
       29,
       "PAYS DES NESTES HANDBALL",
       7,
       10
      ],
      [
       "Yann Karel Okawet",
       "LW",
       29,
       "Stade Mandji",
       7,
       6
      ],
      [
       "DiopMAPANGOU Mapangou",
       "LB",
       28,
       "Mihalıççık Spor Kulübü",
       7,
       17
      ],
      [
       "Georges Fausther Koumba",
       "LB",
       34,
       "Widad Athletic Club de Casablanca",
       6,
       12
      ],
      [
       "Jules César Moudziegou Dechueke",
       "LB",
       34,
       "Manga BGFIP",
       7,
       8
      ],
      [
       "Chérubin Tabanguet",
       "CB",
       31,
       "ANGERS HANDBALL CLUB",
       7,
       44
      ],
      [
       "Yannick Christian Aubyang Milama",
       "CB",
       40,
       "GERARDMER AS HANDBALL",
       7,
       21
      ],
      [
       "Johan Emery Koumby",
       "P",
       27,
       "Phoenix",
       6,
       12
      ],
      [
       "Ange Junior Obame",
       "P",
       39,
       "Manga BGFIP",
       3,
       2
      ],
      [
       "Yves Terry Nguema Aboghe",
       "RB",
       30,
       "AL JAMYA RYADYA OURIR TAMRAGHT",
       6,
       15
      ],
      [
       "Dia Sterenstyl Wora Mamadou",
       "RW",
       35,
       "US La Crau",
       7,
       23
      ],
      [
       "Willy Moure Nguema",
       "RW",
       35,
       "AGJA BORDEAUX CAUDERAN",
       6,
       14
      ],
      [
       "Stéphane Nze Mba",
       "RW",
       33,
       "Manga BGFIP",
       4,
       9
      ],
      [
       "Robin Tchamda Rolenga",
       "RW",
       32,
       "Asma HBC",
       2,
       6
      ]
     ],
     "GUI": [
      [
       "Alpha Kabiney Kaba",
       "GK",
       20,
       " Bergerac Périgord Pourpre Handball",
       6,
       0
      ],
      [
       "Derry Didier Ruffe",
       "LW",
       23,
       "ALLU STAR DE FRIA",
       6,
       23
      ],
      [
       "Abou Walid Solano",
       "LW",
       19,
       "ALLU STAR DE FRIA",
       6,
       11
      ],
      [
       "Jaaz Delannay",
       "LW",
       22,
       "ALLU STAR DE FRIA",
       6,
       9
      ],
      [
       "Natan Jerome Paquiom",
       "LB",
       25,
       "ALLU STAR DE FRIA",
       7,
       45
      ],
      [
       "David Michee Eponouh",
       "LB",
       26,
       "Draguignan Var",
       7,
       23
      ],
      [
       "Houcine Ali Said Mohamed Djohar",
       "LB",
       22,
       "Espoir Olympique",
       6,
       5
      ],
      [
       "Alhassane Cisse",
       "CB",
       33,
       "USG (Union Sportive de Guinée )",
       7,
       20
      ],
      [
       "Zamke Magassa",
       "CB",
       24,
       "AS Saint-Ouen-l'Aumône Handball",
       7,
       11
      ],
      [
       "Clement Daniel Bouba",
       "CB",
       20,
       "CLUB OLYMPIQUE DE KAKANDE BOKE",
       1,
       3
      ],
      [
       "Mike Oumar Benjamin",
       "CB",
       22,
       "CM Aubervilliers",
       5,
       3
      ],
      [
       "Christopher Younang Loic Lowe",
       "CB",
       21,
       "ALLU STAR DE FRIA",
       6,
       1
      ],
      [
       "Moustapha Deen Bangoura",
       "CB",
       19,
       "CLUB OLYMPIQUE DE KAKANDE BOKE",
       1,
       1
      ],
      [
       "Aboubacar Bakary Gory",
       "P",
       22,
       "USG (Union Sportive de Guinée )",
       6,
       21
      ],
      [
       "Armand Aaron Civil",
       "P",
       29,
       "Espoir Olympique",
       4,
       5
      ],
      [
       "Sireoumar Diallo",
       "P",
       26,
       "USG (Union Sportive de Guinée )",
       6,
       2
      ],
      [
       "Salif Traore",
       "P",
       23,
       "HOROYA HC",
       6,
       1
      ],
      [
       "Haphy Fofana",
       "P",
       19,
       "AIGLON DE GUINEE",
       0,
       0
      ],
      [
       "Josue Gregory Charti",
       "RB",
       24,
       "CLUB OLYMPIQUE DE KAKANDE BOKE",
       7,
       17
      ]
     ],
     "KEN": [
      [
       "Ian Odhiambo",
       "GK",
       null,
       null,
       7,
       0
      ],
      [
       "Nicholus Nyongesa",
       "GK",
       35,
       "DAGORETTI MIXED",
       5,
       0
      ],
      [
       "Teddy Sidai",
       "GK",
       28,
       "Coast Combined",
       5,
       0
      ],
      [
       "Christopher Mayende",
       "LW",
       27,
       "Pwani University",
       7,
       41
      ],
      [
       "Snox Collins",
       "LB",
       29,
       "Ulinzi KDF",
       7,
       25
      ],
      [
       "Julius Chiunda",
       "CB",
       26,
       "KDF Sharks",
       7,
       15
      ],
      [
       "Moses Odhiambo",
       "CB",
       21,
       "NDULUNI GIRLS",
       4,
       5
      ],
      [
       "Maxwell Ndwiga",
       "CB",
       27,
       "MOI GIRLS",
       7,
       1
      ],
      [
       "Brain Wakhuka",
       "P",
       27,
       "MOI GIRLS",
       7,
       18
      ],
      [
       "William Malui",
       "P",
       35,
       "Ulinzi KDF",
       7,
       11
      ],
      [
       "Radzi Stower",
       "RB",
       26,
       "KDF Sharks",
       7,
       27
      ],
      [
       "Kevin Imo",
       "RB",
       30,
       "Kentro Neolaias Tseriou",
       4,
       4
      ],
      [
       "Eric Nyamweya",
       "RW",
       30,
       "Glorious BHC",
       7,
       10
      ],
      [
       "Morgan Wamalwa",
       null,
       null,
       null,
       7,
       16
      ],
      [
       "Joe Spring Onsando",
       null,
       null,
       null,
       5,
       6
      ],
      [
       "Wenslsaus Rio Ochieng",
       null,
       null,
       null,
       6,
       6
      ]
     ],
     "MAR": [
      [
       "Jamal Ouaali",
       "GK",
       26,
       "Molsheim OC",
       6,
       3
      ],
      [
       "El Mahdi Abid",
       "GK",
       36,
       "CLUB SPORTIFS FATH RIBATI DE HANDBALL",
       5,
       0
      ],
      [
       "Mohamed Chbichib",
       "GK",
       22,
       "ALLIANCE DE CASABLANCA DE HANDBALL",
       2,
       0
      ],
      [
       "Reida Rezzouki",
       "LW",
       28,
       "Dijon Metropole Handball",
       6,
       34
      ],
      [
       "Mohamed Kissar",
       "LW",
       22,
       "WIDAD SMARA",
       2,
       2
      ],
      [
       "Adam Faddal",
       "LB",
       21,
       "MOULOUDIA D’OUJDA",
       6,
       19
      ],
      [
       "Hassan El Kachradi",
       "LB",
       33,
       "CLUB RAJA D'AGADIR DE HAND BALL",
       2,
       2
      ],
      [
       "Marouane Boukhamsa",
       "CB",
       23,
       "RCMA D’AGADIR",
       7,
       21
      ],
      [
       "Youness Mansari",
       "CB",
       21,
       "Tremblay en France Handball",
       6,
       19
      ],
      [
       "Hamza Ouafik",
       "CB",
       20,
       "ASSOCIATION MONTADA EL FIDA DE HANDBALL",
       5,
       9
      ],
      [
       "Mohamed Amine Bentaleb",
       "CB",
       34,
       "ASSOCIATION DES FAR",
       4,
       8
      ],
      [
       "Mehdi Alaoui Ismaili",
       "P",
       34,
       "Elite Val d'Oise Handball",
       5,
       18
      ],
      [
       "Mohamed Bouydarne",
       "P",
       21,
       "US Créteil Handball",
       5,
       12
      ],
      [
       "Said El Malki",
       "P",
       28,
       "ASSOCIATION MONTADA EL FIDA DE HANDBALL",
       6,
       12
      ],
      [
       "Amjad Saa",
       "RB",
       20,
       "Club Balonmano Huesca",
       7,
       42
      ],
      [
       "Mohammed Ezzine",
       "RB",
       26,
       "Molsheim OC",
       7,
       32
      ],
      [
       "Abdellah Razgui",
       "RB",
       21,
       "CLUB SPORTIF WIDAD SMARA DE HANDBALL",
       6,
       11
      ]
     ],
     "NGA": [
      [
       "Solomon Micheal",
       "GK",
       null,
       null,
       6,
       3
      ],
      [
       "Obinna Okwor",
       "GK",
       22,
       "COAS Shooters",
       5,
       0
      ],
      [
       "Oladunjoye Babatunde",
       "GK",
       30,
       "Qatar (QAT)",
       7,
       0
      ],
      [
       "Kareem Ajibike",
       "LW",
       20,
       "Flowers",
       7,
       11
      ],
      [
       "Mustapha Mohammed",
       "LW",
       19,
       "Rima of Sokoto",
       5,
       8
      ],
      [
       "John Shagari",
       "LB",
       20,
       "Flowers",
       7,
       25
      ],
      [
       "Ahmad Lawal",
       "LB",
       19,
       "Correction Key Boys",
       3,
       1
      ],
      [
       "Hakeem Salami",
       "CB",
       23,
       "WIDAD ASSA",
       7,
       34
      ],
      [
       "Ibrahim Dikko",
       "CB",
       25,
       "Adjidja",
       6,
       6
      ],
      [
       "Sessugh Iyortyer",
       "P",
       31,
       "Flowers",
       7,
       16
      ],
      [
       "Daniel Bello",
       "P",
       24,
       "Depsas Enerji AS Hentbol",
       7,
       6
      ],
      [
       "Azeez Olaitan Sulaimon",
       "RB",
       20,
       "Limoges Handball 87",
       7,
       34
      ],
      [
       "Faruk Yusuf",
       "RB",
       22,
       "KS Vive Kielce",
       7,
       29
      ],
      [
       "Victor Rotibi",
       "RB",
       27,
       "WIDAD ASSA",
       6,
       6
      ],
      [
       "Gbenga Cole",
       "RW",
       26,
       "CLUB MOULODIA DE MARRAKECH DE HANDBALL",
       5,
       8
      ],
      [
       "Abdullahi Ataboh",
       "RW",
       26,
       "Safety Shooters",
       0,
       0
      ]
     ],
     "RWA": [
      [
       "Dominique Nsabimana",
       "GK",
       null,
       null,
       4,
       0
      ],
      [
       "Jackson Uwimana",
       "GK",
       33,
       "APR HBC",
       6,
       0
      ],
      [
       "Peter Kwisanga",
       "GK",
       21,
       "Police HBC",
       7,
       0
      ],
      [
       "Viateur Rwamanywa",
       "LW",
       35,
       "APR HBC",
       7,
       14
      ],
      [
       "Samuel Mbesutunguwe",
       "LB",
       21,
       "Police HBC",
       7,
       35
      ],
      [
       "Alexis Nshimiyimana",
       "LB",
       30,
       "APR HBC",
       6,
       19
      ],
      [
       "Jean Pierre Ndayishimiye",
       "LB",
       21,
       "APR HBC",
       4,
       6
      ],
      [
       "Emmanuel Kubwimana",
       "CB",
       23,
       "Police HBC",
       7,
       25
      ],
      [
       "Elyse Muhumure",
       "CB",
       21,
       "APR HBC",
       3,
       3
      ],
      [
       "Samuel Mugabo",
       "CB",
       24,
       "Gicumbi HBT",
       1,
       1
      ],
      [
       "Yves Kayijamahe",
       "P",
       21,
       "Police HBC",
       7,
       46
      ],
      [
       "Guido Urangwanimpuhwe",
       "P",
       30,
       "RNP/Police",
       4,
       1
      ],
      [
       "Niyoyita Aime Vedaste",
       "P",
       22,
       "APR HBC",
       1,
       0
      ],
      [
       "Fidele Hagenimana",
       "RB",
       30,
       "RNP/Police",
       7,
       8
      ],
      [
       "Yannick Karenzi",
       "RB",
       21,
       "Gicumbi HBT",
       1,
       3
      ],
      [
       "Karim Niyonkuru",
       "RB",
       22,
       "RNP/Police",
       3,
       2
      ],
      [
       "Andre Akayezu",
       "RW",
       22,
       "Police HBC",
       7,
       26
      ],
      [
       "Moise Uwase",
       "RW",
       21,
       "RNP/Police",
       7,
       13
      ]
     ],
     "TUN": [
      [
       "Fradj Ben Tekaya",
       "GK",
       28,
       "CSM Constanta",
       3,
       0
      ],
      [
       "Mehdi Sadri Harbaoui",
       "GK",
       30,
       "USDK Dunkerque Handball Grand Littoral",
       6,
       0
      ],
      [
       "Yassine Belkaied",
       "GK",
       25,
       "Tremblay en France Handball",
       4,
       0
      ],
      [
       "Ghassen Toumi",
       "LW",
       29,
       "Esperance Sportive de Tunis",
       4,
       15
      ],
      [
       "Mohamed Ridha Frad",
       "LB",
       32,
       "Kazma Sport club",
       7,
       22
      ],
      [
       "Rami Fekih",
       "LB",
       26,
       "AL Wakra (QAT)",
       7,
       20
      ],
      [
       "Mohamed Aidi",
       "LB",
       28,
       "NİLÜFER BELEDİYESPOR KULÜBÜ",
       5,
       12
      ],
      [
       "Koussay Ben Fraj",
       "LB",
       22,
       "C'Chartres Métropole Handball",
       4,
       11
      ],
      [
       "Bilel Abdelli",
       "CB",
       31,
       "Mudhar",
       7,
       37
      ],
      [
       "Ala Mustapha",
       "CB",
       26,
       "Club Africain",
       6,
       10
      ],
      [
       "Rayen Zariat",
       "CB",
       26,
       "QADSIA CLUB",
       6,
       7
      ],
      [
       "Islem Jbeli",
       "P",
       27,
       "Esperance Sportive de Tunis",
       6,
       31
      ],
      [
       "Fares Ghoul",
       "P",
       31,
       "Caen Handball",
       5,
       8
      ],
      [
       "Mohamed Ben Hamouda",
       "P",
       23,
       "AL Sadd (QAT)",
       1,
       1
      ],
      [
       "Yassine Ben Salem",
       "RB",
       23,
       "C'Chartres Métropole Handball",
       7,
       23
      ],
      [
       "Anouar Ben Abdallah",
       "RB",
       30,
       "Al-Salmiya Sporting Club",
       7,
       22
      ],
      [
       "Wael Chatti",
       "RB",
       35,
       "Mudhar",
       3,
       3
      ],
      [
       "Mouhib Kallel",
       "RW",
       28,
       "Club Africain",
       7,
       16
      ]
     ],
     "UGA": [
      [
       "Gerald Pirwoth",
       "GK",
       20,
       "Mbogo Mixed Secondary School",
       6,
       2
      ],
      [
       "Abel Winta Mukiibi",
       "GK",
       29,
       "UPDF HC",
       4,
       0
      ],
      [
       "Edmond Omony",
       "GK",
       29,
       "UPDF HC",
       5,
       0
      ],
      [
       "Vincent Tibamwenda",
       "LW",
       25,
       "UPDF HC",
       5,
       4
      ],
      [
       "Ingatius El-Shaddai Anzoretu",
       "LW",
       20,
       "Ndejje University Handball Club",
       6,
       3
      ],
      [
       "Isa Umar",
       "LB",
       25,
       "UPDF HC",
       7,
       16
      ],
      [
       "Francis Ongom",
       "LB",
       29,
       "UPDF HC",
       6,
       12
      ],
      [
       "Daniel Bongomin",
       "LB",
       26,
       "Police HC",
       6,
       6
      ],
      [
       "Sharifu Lukwago",
       "CB",
       22,
       "Prisons HC",
       7,
       19
      ],
      [
       "Keith Begumisa",
       "CB",
       20,
       "Makerere University HC",
       7,
       11
      ],
      [
       "Nobert Timothy Okolimong",
       "CB",
       21,
       "Ndejje University Handball Club",
       5,
       11
      ],
      [
       "Felix Mukunzi",
       "P",
       30,
       "UPDF HC",
       7,
       19
      ],
      [
       "Anthony Muzay Lam",
       "RB",
       21,
       "APR HBC",
       7,
       33
      ],
      [
       "Prosper Wagaba",
       "RB",
       18,
       "Wampeewo Ntakke Secondary School",
       7,
       8
      ],
      [
       "Kenneth Tumuhirwe",
       "RB",
       24,
       "Police HC",
       3,
       2
      ],
      [
       "Medard Twine",
       "RB",
       24,
       "UPDF HC",
       4,
       2
      ],
      [
       "Bashir Kirani Mumbere",
       "RW",
       24,
       "UPDF HC",
       7,
       7
      ]
     ],
     "ZAM": [
      [
       "Elijah Tembo",
       "GK",
       26,
       "Kamwala Stars HC",
       7,
       1
      ],
      [
       "Mulemwa Mwala",
       "GK",
       41,
       "Lusaka tigers HC",
       3,
       0
      ],
      [
       "Richard Mulenga",
       "GK",
       null,
       null,
       7,
       0
      ],
      [
       "Bwalya-Banda Ngosa",
       "LW",
       22,
       "Kasisi Dynamites HC",
       1,
       0
      ],
      [
       "Chikatizyo Bwalya-Banda",
       "LB",
       27,
       "Kasisi Dynamites HC",
       6,
       1
      ],
      [
       "Felix Mwamba",
       "LB",
       20,
       "Bluewood HC",
       5,
       1
      ],
      [
       "Moses Tonga",
       "CB",
       27,
       "Lusaka tigers HC",
       7,
       26
      ],
      [
       "Herny Ngosa",
       "CB",
       26,
       "Lusaka tigers HC",
       6,
       5
      ],
      [
       "Siamoyo Wilfred Numbwa",
       "CB",
       23,
       "Kamwala Stars HC",
       3,
       3
      ],
      [
       "Nyanga Audriscal",
       "P",
       23,
       "Lusaka tigers HC",
       6,
       18
      ],
      [
       "Ilukena Yusiku",
       "P",
       24,
       "Limulunga HC",
       7,
       6
      ],
      [
       "Maxwell Zulu",
       "P",
       26,
       "Kasisi Dynamites HC",
       1,
       0
      ],
      [
       "Pritchard Syakwayi",
       "RB",
       26,
       "CLUB ETUDIANTE DE TETOUAN DE HANDBALL",
       7,
       29
      ],
      [
       "Musa Kambundu",
       "RB",
       27,
       "Kasisi Dynamites HC",
       7,
       16
      ],
      [
       "Felix Kambundu",
       "RW",
       22,
       "HC Don Cossack-SFU",
       6,
       49
      ],
      [
       "Andrew Kalunga",
       "RW",
       22,
       "Kasisi Dynamites HC",
       3,
       1
      ]
     ]
    },
    "fontes": [
     [
      "IHF",
      "https://www.ihf.info/competitions/men/308/27th-mens-senior-africa-nations-cup-2026-rwanda/256551/stage-matches/261449"
     ],
     [
      "IHF",
      "https://www.ihf.info/member-federations/egypt/135/news/263479"
     ],
     [
      "IHF",
      "https://www.ihf.info/competitions/men/308/27th-mens-senior-africa-nations-cup-2026-rwanda/256551/statistics/top-scorers"
     ],
     [
      "Wikipedia",
      "https://en.wikipedia.org/wiki/2026_African_Men%27s_Handball_Championship"
     ]
    ]
   },
   {
    "slug": "mundial-masculino-2027",
    "genero": "masc",
    "pais": "AFR",
    "tipo": "selecoes",
    "status": "proxima",
    "nome": {
     "pt": "Mundial de handebol masculino 2027: as seleções africanas",
     "fr": "Mondial masculin de handball 2027 : les sélections africaines",
     "en": "2027 Men's Handball World Championship: the African teams",
     "ar": "بطولة العالم لكرة اليد للرجال 2027: المنتخبات الأفريقية"
    },
    "temporada": "2027",
    "local": {
     "pt": "Alemanha",
     "fr": "Allemagne",
     "en": "Germany",
     "ar": "ألمانيا"
    },
    "datas": [
     "2027-01-13",
     "2027-01-31"
    ],
    "destaque": {
     "pt": "Cinco seleções africanas jogam o Mundial na Alemanha, de 13 a 31 de janeiro: Egito, Tunísia, Cabo Verde, Argélia e Angola. A Tunísia faz o jogo de abertura contra os donos da casa, em Munique.",
     "fr": "Cinq sélections africaines disputent le Mondial en Allemagne, du 13 au 31 janvier : l'Égypte, la Tunisie, le Cap-Vert, l'Algérie et l'Angola. La Tunisie joue le match d'ouverture contre le pays hôte, à Munich.",
     "en": "Five African teams play the World Championship in Germany from 13 to 31 January: Egypt, Tunisia, Cape Verde, Algeria and Angola. Tunisia face the hosts in the opening match in Munich.",
     "ar": "تشارك خمسة منتخبات أفريقية في بطولة العالم بألمانيا من 13 إلى 31 يناير: مصر وتونس والرأس الأخضر والجزائر وأنغولا. وتلعب تونس مباراة الافتتاح أمام البلد المضيف في ميونخ."
    },
    "grupos": [
     {
      "grupo": {
       "pt": "Grupo A · Munique",
       "fr": "Groupe A · Munich",
       "en": "Group A · Munich",
       "ar": "المجموعة أ · ميونخ"
      },
      "times": [
       "GER",
       "TUN",
       "SRB",
       "URU"
      ]
     },
     {
      "grupo": {
       "pt": "Grupo B · Stuttgart",
       "fr": "Groupe B · Stuttgart",
       "en": "Group B · Stuttgart",
       "ar": "المجموعة ب · شتوتغارت"
      },
      "times": [
       "EGY",
       "ITA",
       "CPV",
       "KSA"
      ]
     },
     {
      "grupo": {
       "pt": "Grupo F · Magdeburg",
       "fr": "Groupe F · Magdebourg",
       "en": "Group F · Magdeburg",
       "ar": "المجموعة و · ماغدبورغ"
      },
      "times": [
       "POR",
       "FRO",
       "POL",
       "ALG"
      ]
     },
     {
      "grupo": {
       "pt": "Grupo G · Kiel",
       "fr": "Groupe G · Kiel",
       "en": "Group G · Kiel",
       "ar": "المجموعة ز · كيل"
      },
      "times": [
       "DEN",
       "SLO",
       "USA",
       "ANG"
      ]
     }
    ],
    "proximos": [
     {
      "d": "2027-01-13T20:30:00+01:00",
      "c": "GER",
      "f": "TUN",
      "local": "Munique, SAP Garden"
     },
     {
      "d": "2027-01-13T20:30:00+01:00",
      "c": "EGY",
      "f": "CPV",
      "local": "Stuttgart, Porsche-Arena"
     },
     {
      "d": "2027-01-14T18:00:00+01:00",
      "c": "FRO",
      "f": "ALG",
      "local": "Magdeburg, GETEC Arena"
     },
     {
      "d": "2027-01-15T18:00:00+01:00",
      "c": "SRB",
      "f": "TUN",
      "local": "Munique, SAP Garden"
     },
     {
      "d": "2027-01-15T18:00:00+01:00",
      "c": "KSA",
      "f": "EGY",
      "local": "Stuttgart, Porsche-Arena"
     },
     {
      "d": "2027-01-15T20:30:00+01:00",
      "c": "ITA",
      "f": "CPV",
      "local": "Stuttgart, Porsche-Arena"
     },
     {
      "d": "2027-01-15T18:00:00+01:00",
      "c": "SLO",
      "f": "ANG",
      "local": "Kiel, Merkur Ostseehalle"
     },
     {
      "d": "2027-01-16T18:00:00+01:00",
      "c": "ALG",
      "f": "POR",
      "local": "Magdeburg, GETEC Arena"
     },
     {
      "d": "2027-01-17T18:00:00+01:00",
      "c": "TUN",
      "f": "URU",
      "local": "Munique, SAP Garden"
     },
     {
      "d": "2027-01-17T20:30:00+01:00",
      "c": "EGY",
      "f": "ITA",
      "local": "Stuttgart, Porsche-Arena"
     },
     {
      "d": "2027-01-17T18:00:00+01:00",
      "c": "CPV",
      "f": "KSA",
      "local": "Stuttgart, Porsche-Arena"
     },
     {
      "d": "2027-01-17T20:30:00+01:00",
      "c": "ANG",
      "f": "DEN",
      "local": "Kiel, Merkur Ostseehalle"
     },
     {
      "d": "2027-01-18T18:00:00+01:00",
      "c": "POL",
      "f": "ALG",
      "local": "Magdeburg, GETEC Arena"
     },
     {
      "d": "2027-01-19T18:00:00+01:00",
      "c": "USA",
      "f": "ANG",
      "local": "Kiel, Merkur Ostseehalle"
     }
    ],
    "notaProx": {
     "pt": "Horários de acordo com a IHF, no horário local da Alemanha (UTC+1); o site mostra no seu fuso.",
     "fr": "Horaires selon l'IHF, heure locale allemande (UTC+1) ; le site les affiche dans votre fuseau.",
     "en": "Times as published by the IHF, German local time (UTC+1); the site shows them in your time zone.",
     "ar": "المواعيد حسب الاتحاد الدولي بالتوقيت المحلي لألمانيا (UTC+1)، ويعرضها الموقع بتوقيتك."
    },
    "fontes": [
     [
      "IHF",
      "https://www.ihf.info/competitions/men/308/30th-ihf-mens-handball-world-championship-2027-germany/263667/groups-rankings"
     ],
     [
      "IHF",
      "https://www.ihf.info/media-center/news/draw-munich-sets-stage-2027-ihf-mens-world-championship"
     ]
    ]
   },
   {
    "slug": "clubes-campeoes-2026-feminino",
    "genero": "fem",
    "pais": "AFR",
    "tipo": "clubes",
    "status": "encerrada",
    "nome": {
     "pt": "Campeonato Africano de Clubes Campeões 2026 (feminino)",
     "fr": "Championnat d'Afrique des clubs champions 2026 (dames)",
     "en": "2026 African Club Championship (women)",
     "ar": "بطولة أفريقيا للأندية البطلة 2026 (سيدات)"
    },
    "temporada": "2026",
    "local": {
     "pt": "Luanda, Angola",
     "fr": "Luanda, Angola",
     "en": "Luanda, Angola",
     "ar": "لواندا، أنغولا"
    },
    "datas": [
     "2026-10-05",
     "2026-10-14"
    ],
    "podio": [
     "Al Ahly",
     "Primeiro de Agosto",
     "Petro Atlético"
    ],
    "classificacao": [
     "Al Ahly",
     "Primeiro de Agosto",
     "Petro Atlético",
     "Abidjan HC",
     "Flowers CNSS",
     "Heritage",
     "Casa Pessoal Porto do Lobito",
     "TP Mazembe"
    ],
    "destaque": {
     "pt": "O Al Ahly ganhou o segundo título africano feminino, 21 a 20 sobre o Primeiro de Agosto na final.",
     "fr": "Al Ahly remporte son deuxième titre africain chez les dames, 21-20 contre Primeiro de Agosto.",
     "en": "Al Ahly won their second African women's title, 21-20 over Primeiro de Agosto.",
     "ar": "أحرزت سيدات الأهلي لقبهن الأفريقي الثاني بالفوز على بريميرو دي أغوستو 21-20."
    },
    "mata": [
     {
      "fase": {
       "pt": "Final",
       "fr": "Finale",
       "en": "Final",
       "ar": "النهائي"
      },
      "jogos": [
       {
        "d": "2026-10-14",
        "c": "Al Ahly",
        "f": "Primeiro de Agosto",
        "gc": 21,
        "gf": 20
       }
      ]
     },
     {
      "fase": {
       "pt": "Disputa do 3º lugar",
       "fr": "Match pour la 3e place",
       "en": "Third-place match",
       "ar": "مباراة المركز الثالث"
      },
      "jogos": [
       {
        "d": "2026-10-14",
        "c": "Petro Atlético",
        "f": "Abidjan HC",
        "gc": 42,
        "gf": 24
       }
      ]
     },
     {
      "fase": {
       "pt": "Semifinais",
       "fr": "Demi-finales",
       "en": "Semi-finals",
       "ar": "نصف النهائي"
      },
      "jogos": [
       {
        "d": "2026-10-12",
        "c": "Primeiro de Agosto",
        "f": "Abidjan HC",
        "gc": 22,
        "gf": 20
       },
       {
        "d": "2026-10-12",
        "c": "Al Ahly",
        "f": "Petro Atlético",
        "gc": 27,
        "gf": 24
       }
      ]
     }
    ],
    "semDataMata": true,
    "notaMata": {
     "pt": "Primeiro de Agosto 22 x 20 Abidjan HC na semifinal: 18 a 18 no tempo normal.",
     "fr": "Primeiro de Agosto 22-20 Abidjan HC en demi-finale : 18-18 dans le temps réglementaire.",
     "en": "Primeiro de Agosto 22-20 Abidjan HC in the semi-final: 18-18 after regulation time.",
     "ar": "بريميرو دي أغوستو 22-20 أبيدجان في نصف النهائي: 18-18 في الوقت الأصلي."
    },
    "artilharia": [
     [
      "Christianne Mwasesa Mwange",
      "Heritage",
      33,
      null
     ],
     [
      "Ericka Doue",
      "Abidjan HC",
      30,
      null
     ],
     [
      "Isabel Batalha de Almeida",
      "Casa Pessoal Porto do Lobito",
      29,
      null
     ]
    ],
    "paises": {
     "Al Ahly": "EGY",
     "Primeiro de Agosto": "ANG",
     "Petro Atlético": "ANG",
     "Abidjan HC": "CIV",
     "Flowers CNSS": "BEN",
     "Heritage": "COD",
     "Casa Pessoal Porto do Lobito": "ANG",
     "TP Mazembe": "COD"
    },
    "escudos": {
     "Al Ahly": "EGY:Al Ahly",
     "Primeiro de Agosto": "ANG:1º de Agosto",
     "Petro Atlético": "ANG:Petro de Luanda",
     "TP Mazembe": "COD:TP Mazembe"
    },
    "fontes": [
     [
      "IHF",
      "https://www.ihf.info/media-center/news/al-ahly-make-historic-double-cahb-african-club-championship"
     ],
     [
      "Al Ahly",
      "https://www.alahlyegypt.com/en/news/article/warm-welcome-for-al-ahly-mens-and-womens-handball-teams-at-cairo-airport"
     ]
    ]
   },
   {
    "slug": "clubes-campeoes-2026-masculino",
    "genero": "masc",
    "pais": "AFR",
    "tipo": "clubes",
    "status": "encerrada",
    "nome": {
     "pt": "Campeonato Africano de Clubes Campeões 2026 (masculino)",
     "fr": "Championnat d'Afrique des clubs champions 2026 (hommes)",
     "en": "2026 African Club Championship (men)",
     "ar": "بطولة أفريقيا للأندية البطلة 2026 (رجال)"
    },
    "temporada": "2026",
    "local": {
     "pt": "Luanda, Angola",
     "fr": "Luanda, Angola",
     "en": "Luanda, Angola",
     "ar": "لواندا، أنغولا"
    },
    "datas": [
     "2026-10-05",
     "2026-10-14"
    ],
    "podio": [
     "Al Ahly",
     "Zamalek",
     "JS Kinshasa"
    ],
    "classificacao": [
     "Al Ahly",
     "Zamalek",
     "JS Kinshasa",
     "Petro Atlético"
    ],
    "destaque": {
     "pt": "O Al Ahly ganhou o quarto título seguido, 26 a 25 sobre o Zamalek na prorrogação. O tempo normal terminou 22 a 22.",
     "fr": "Al Ahly remporte un quatrième titre de suite, 26-25 contre le Zamalek après prolongation (22-22 dans le temps réglementaire).",
     "en": "Al Ahly won a fourth straight title, 26-25 over Zamalek after extra time (22-22 at the end of regulation).",
     "ar": "أحرز الأهلي لقبه الرابع على التوالي بالفوز على الزمالك 26-25 بعد التمديد (22-22 في الوقت الأصلي)."
    },
    "mata": [
     {
      "fase": {
       "pt": "Final",
       "fr": "Finale",
       "en": "Final",
       "ar": "النهائي"
      },
      "jogos": [
       {
        "d": "2026-10-14",
        "c": "Al Ahly",
        "f": "Zamalek",
        "gc": 26,
        "gf": 25
       }
      ]
     },
     {
      "fase": {
       "pt": "Disputa do 3º lugar",
       "fr": "Match pour la 3e place",
       "en": "Third-place match",
       "ar": "مباراة المركز الثالث"
      },
      "jogos": [
       {
        "d": "2026-10-14",
        "c": "JS Kinshasa",
        "f": "Petro Atlético",
        "gc": 23,
        "gf": 20
       }
      ]
     },
     {
      "fase": {
       "pt": "Semifinais",
       "fr": "Demi-finales",
       "en": "Semi-finals",
       "ar": "نصف النهائي"
      },
      "jogos": [
       {
        "d": "2026-10-12",
        "c": "Al Ahly",
        "f": "JS Kinshasa",
        "gc": 38,
        "gf": 20
       },
       {
        "d": "2026-10-12",
        "c": "Zamalek",
        "f": "Petro Atlético",
        "gc": 35,
        "gf": 21
       }
      ]
     }
    ],
    "semDataMata": true,
    "artilharia": [
     [
      "Mohamed Emad",
      "Al Ahly",
      42,
      null
     ],
     [
      "John Shagary",
      "Flowers CNSS",
      42,
      null
     ],
     [
      "Yves Kayijamahe",
      "APR",
      37,
      null
     ]
    ],
    "paises": {
     "Al Ahly": "EGY",
     "Zamalek": "EGY",
     "JS Kinshasa": "COD",
     "Petro Atlético": "ANG",
     "Flowers CNSS": "BEN",
     "APR": "RWA"
    },
    "escudos": {
     "Al Ahly": "EGY:Al Ahly",
     "Zamalek": "EGY:Zamalek SC",
     "Petro Atlético": "ANG:Petro de Luanda"
    },
    "fontes": [
     [
      "IHF",
      "https://www.ihf.info/media-center/news/al-ahly-make-historic-double-cahb-african-club-championship"
     ],
     [
      "Wikipedia",
      "https://en.wikipedia.org/wiki/African_Handball_Champions_League"
     ]
    ]
   },
   {
    "slug": "taca-das-tacas-2026-feminino",
    "genero": "fem",
    "pais": "AFR",
    "tipo": "clubes",
    "status": "encerrada",
    "nome": {
     "pt": "Taça Africana das Taças 2026 (feminino)",
     "fr": "Coupe d'Afrique des vainqueurs de coupe 2026 (dames)",
     "en": "2026 African Cup Winners' Cup (women)",
     "ar": "كأس أفريقيا للأندية الفائزة بالكأس 2026 (سيدات)"
    },
    "temporada": "2026",
    "local": {
     "pt": "Kinshasa, RD Congo",
     "fr": "Kinshasa, RD Congo",
     "en": "Kinshasa, DR Congo",
     "ar": "كينشاسا، الكونغو الديمقراطية"
    },
    "datas": [
     "2026-07-09",
     "2026-07-14"
    ],
    "podio": [
     "Petro Atlético",
     "AS Otohô",
     "Heritage"
    ],
    "classificacao": [
     "Petro Atlético",
     "AS Otohô",
     "Heritage",
     "FAP Yaoundé"
    ],
    "destaque": {
     "pt": "O Petro Atlético ganhou o 12º título, o segundo seguido, com 32 a 27 sobre o AS Otohô na final. Vilma Nenganga marcou 11 gols.",
     "fr": "Petro Atlético remporte son 12e titre, le deuxième de suite, 32-27 contre l'AS Otohô en finale. Vilma Nenganga a marqué 11 buts.",
     "en": "Petro Atlético won their 12th title, a second in a row, 32-27 over AS Otohô in the final. Vilma Nenganga scored 11.",
     "ar": "أحرز بترو أتلتيكو لقبه الثاني عشر والثاني على التوالي بالفوز على أوتوهو 32-27 في النهائي، وسجلت فيلما نينغانغا 11 هدفًا."
    },
    "mata": [
     {
      "fase": {
       "pt": "Final",
       "fr": "Finale",
       "en": "Final",
       "ar": "النهائي"
      },
      "jogos": [
       {
        "d": "2026-07-14",
        "c": "Petro Atlético",
        "f": "AS Otohô",
        "gc": 32,
        "gf": 27
       }
      ]
     },
     {
      "fase": {
       "pt": "Disputa do 3º lugar",
       "fr": "Match pour la 3e place",
       "en": "Third-place match",
       "ar": "مباراة المركز الثالث"
      },
      "jogos": [
       {
        "d": "2026-07-14",
        "c": "Heritage",
        "f": "FAP Yaoundé",
        "gc": 25,
        "gf": 24
       }
      ]
     },
     {
      "fase": {
       "pt": "Semifinais",
       "fr": "Demi-finales",
       "en": "Semi-finals",
       "ar": "نصف النهائي"
      },
      "jogos": [
       {
        "d": "2026-07-13",
        "c": "AS Otohô",
        "f": "Heritage",
        "gc": 29,
        "gf": 23
       },
       {
        "d": "2026-07-13",
        "c": "Petro Atlético",
        "f": "FAP Yaoundé",
        "gc": 35,
        "gf": 16
       }
      ]
     }
    ],
    "artilharia": [
     [
      "Christianne Mwasesa Mwange",
      "Heritage",
      34,
      null
     ]
    ],
    "paises": {
     "Petro Atlético": "ANG",
     "AS Otohô": "CGO",
     "Heritage": "COD",
     "FAP Yaoundé": "CMR"
    },
    "escudos": {
     "Petro Atlético": "ANG:Petro de Luanda",
     "AS Otohô": "CGO:AS Otohô"
    },
    "fontes": [
     [
      "IHF",
      "https://www.ihf.info/member-federations/angola/136/news/287107"
     ],
     [
      "RNA",
      "https://rna.ao/rna.ao/2026/08/05/petro-de-luanda-vence-primeiro-de-agosto-e-faz-a-dobradinha-no-andebol-senior-feminino/"
     ]
    ],
    "semDataMata": false
   },
   {
    "slug": "taca-das-tacas-2026-masculino",
    "genero": "masc",
    "pais": "AFR",
    "tipo": "clubes",
    "status": "encerrada",
    "nome": {
     "pt": "Taça Africana das Taças 2026 (masculino)",
     "fr": "Coupe d'Afrique des vainqueurs de coupe 2026 (hommes)",
     "en": "2026 African Cup Winners' Cup (men)",
     "ar": "كأس أفريقيا للأندية الفائزة بالكأس 2026 (رجال)"
    },
    "temporada": "2026",
    "local": {
     "pt": "Kinshasa, RD Congo",
     "fr": "Kinshasa, RD Congo",
     "en": "Kinshasa, DR Congo",
     "ar": "كينشاسا، الكونغو الديمقراطية"
    },
    "datas": [
     "2026-07-09",
     "2026-07-14"
    ],
    "podio": [
     "Étoile du Congo",
     "FAP Yaoundé",
     "JS Kinshasa"
    ],
    "classificacao": [
     "Étoile du Congo",
     "FAP Yaoundé",
     "JS Kinshasa",
     "Montada"
    ],
    "destaque": {
     "pt": "O Étoile du Congo ganhou o primeiro título da história, 19 a 16 sobre o FAP Yaoundé na final. Foi também o primeiro de um clube congolês na competição.",
     "fr": "L'Étoile du Congo remporte le premier titre de son histoire, 19-16 contre le FAP Yaoundé en finale, une première pour un club congolais.",
     "en": "Étoile du Congo won the first title in their history, 19-16 over FAP Yaoundé in the final, a first for a Congolese club.",
     "ar": "أحرز النجم الكونغولي أول لقب في تاريخه بالفوز على فاب ياوندي 19-16 في النهائي، وهو الأول لنادٍ كونغولي."
    },
    "mata": [
     {
      "fase": {
       "pt": "Final",
       "fr": "Finale",
       "en": "Final",
       "ar": "النهائي"
      },
      "jogos": [
       {
        "d": "2026-07-14",
        "c": "Étoile du Congo",
        "f": "FAP Yaoundé",
        "gc": 19,
        "gf": 16
       }
      ]
     },
     {
      "fase": {
       "pt": "Disputa do 3º lugar",
       "fr": "Match pour la 3e place",
       "en": "Third-place match",
       "ar": "مباراة المركز الثالث"
      },
      "jogos": [
       {
        "d": "2026-07-14",
        "c": "JS Kinshasa",
        "f": "Montada",
        "gc": 32,
        "gf": 26
       }
      ]
     },
     {
      "fase": {
       "pt": "Semifinais",
       "fr": "Demi-finales",
       "en": "Semi-finals",
       "ar": "نصف النهائي"
      },
      "jogos": [
       {
        "d": "2026-07-13",
        "c": "FAP Yaoundé",
        "f": "Montada",
        "gc": 25,
        "gf": 24
       },
       {
        "d": "2026-07-13",
        "c": "Étoile du Congo",
        "f": "JS Kinshasa",
        "gc": 25,
        "gf": 24
       }
      ]
     }
    ],
    "artilharia": [
     [
      "Brahim Hafiz",
      "Montada",
      28,
      null
     ]
    ],
    "paises": {
     "Étoile du Congo": "CGO",
     "FAP Yaoundé": "CMR",
     "JS Kinshasa": "COD",
     "Montada": "MAR"
    },
    "escudos": {
     "Étoile du Congo": "CGO:Étoile du Congo"
    },
    "fontes": [
     [
      "IHF",
      "https://www.ihf.info/member-federations/angola/136/news/287107"
     ],
     [
      "IHF",
      "https://www.ihf.info/competitions/men/308/42nd-african-mens-club-championship-for-cup-winners-2026/286189/stage-matches/286237"
     ]
    ],
    "semDataMata": false
   },
   {
    "slug": "tunisia-division-elite-2026-27",
    "genero": "masc",
    "pais": "TUN",
    "tipo": "liga",
    "status": "andamento",
    "nome": {
     "pt": "Division Élite 2026/27",
     "fr": "Division Élite 2026/27",
     "en": "Division Élite 2026/27",
     "ar": "بطولة النخبة 2026/27"
    },
    "temporada": "2026/27",
    "fases": [
     {
      "titulo": {
       "pt": "Primeira fase, após 14 rodadas",
       "fr": "Première phase, après 14 journées",
       "en": "First phase, after 14 rounds",
       "ar": "المرحلة الأولى بعد 14 جولة"
      },
      "tabela": [
       {
        "grupo": null,
        "linhas": [
         [
          1,
          "Espérance de Tunis",
          14,
          14,
          0,
          0,
          158,
          42
         ],
         [
          2,
          "BS Béni Khiar",
          14,
          10,
          1,
          3,
          45,
          35
         ],
         [
          3,
          "Club Africain",
          14,
          9,
          2,
          3,
          55,
          34
         ],
         [
          4,
          "Étoile du Sahel",
          14,
          9,
          2,
          3,
          23,
          34
         ],
         [
          5,
          "CS Sakiet Ezzit",
          14,
          9,
          1,
          4,
          43,
          33
         ],
         [
          6,
          "AS Hammamet",
          14,
          8,
          0,
          6,
          7,
          30
         ],
         [
          7,
          "SC Moknine",
          14,
          6,
          0,
          8,
          -20,
          26
         ],
         [
          8,
          "CHB Jemmel",
          14,
          5,
          2,
          7,
          -23,
          26
         ],
         [
          9,
          "EM Mahdia",
          14,
          5,
          0,
          9,
          2,
          24
         ],
         [
          10,
          "El Menzah Sport",
          14,
          3,
          0,
          11,
          -54,
          20
         ],
         [
          11,
          "AS Téboulba",
          14,
          2,
          0,
          12,
          -75,
          18
         ],
         [
          12,
          "US Témimienne",
          14,
          0,
          0,
          14,
          -161,
          14
         ]
        ]
       }
      ]
     }
    ],
    "notaFases": {
     "pt": "Vitória vale 3 pontos, empate 2 e derrota 1, como no regulamento da liga tunisiana.",
     "fr": "Victoire 3 points, nul 2, défaite 1, selon le règlement de la ligue tunisienne.",
     "en": "A win is worth 3 points, a draw 2 and a defeat 1 under Tunisian league rules.",
     "ar": "الفوز بثلاث نقاط والتعادل بنقطتين والخسارة بنقطة وفق نظام الرابطة التونسية."
    },
    "resultados": [
     {
      "d": "2026-12-11T14:00:00Z",
      "c": "Club Africain",
      "f": "US Témimienne",
      "gc": 30,
      "gf": 22
     },
     {
      "d": "2026-12-11T14:00:00Z",
      "c": "Étoile du Sahel",
      "f": "El Menzah Sport",
      "gc": 33,
      "gf": 30
     },
     {
      "d": "2026-12-11T15:00:00Z",
      "c": "CS Sakiet Ezzit",
      "f": "AS Hammamet",
      "gc": 23,
      "gf": 26
     },
     {
      "d": "2026-12-11T15:00:00Z",
      "c": "SC Moknine",
      "f": "CHB Jemmel",
      "gc": 27,
      "gf": 29
     },
     {
      "d": "2026-12-11T16:00:00Z",
      "c": "BS Béni Khiar",
      "f": "AS Téboulba",
      "gc": 32,
      "gf": 25
     },
     {
      "d": "2026-12-11T16:00:00Z",
      "c": "Espérance de Tunis",
      "f": "EM Mahdia",
      "gc": 29,
      "gf": 22
     }
    ],
    "proximos": [
     {
      "d": "2026-12-18T16:00:00Z",
      "c": "AS Hammamet",
      "f": "Club Africain"
     },
     {
      "d": "2026-12-18T16:00:00Z",
      "c": "US Témimienne",
      "f": "Étoile du Sahel"
     },
     {
      "d": "2026-12-18T16:00:00Z",
      "c": "EM Mahdia",
      "f": "CS Sakiet Ezzit"
     },
     {
      "d": "2026-12-18T16:00:00Z",
      "c": "AS Téboulba",
      "f": "SC Moknine"
     },
     {
      "d": "2026-12-18T16:00:00Z",
      "c": "El Menzah Sport",
      "f": "BS Béni Khiar"
     },
     {
      "d": "2026-12-18T17:00:00Z",
      "c": "CHB Jemmel",
      "f": "Espérance de Tunis"
     }
    ],
    "escudos": {
     "Espérance de Tunis": "TUN:Espérance Sportive de Tunis",
     "Club Africain": "TUN:Club Africain",
     "Étoile du Sahel": "TUN:Etoile Sportive du Sahel"
    },
    "fontes": [
     [
      "Sofascore",
      "https://www.sofascore.com/tournament/handball/tunisia/lnhb-division-elite/34425"
     ],
     [
      "Tunisie Foot",
      "https://www.kawarji.com/actu-104591-handball-resultats-de-la-14eme-journee.html"
     ]
    ]
   },
   {
    "slug": "marrocos-division-excellence-2026-27",
    "genero": "masc",
    "pais": "MAR",
    "tipo": "liga",
    "status": "andamento",
    "nome": {
     "pt": "Division Excellence 2026/27",
     "fr": "Division Excellence 2026/27",
     "en": "Division Excellence 2026/27",
     "ar": "القسم الممتاز 2026/27"
    },
    "temporada": "2026/27",
    "fases": [
     {
      "titulo": {
       "pt": "Classificação oficial da federação",
       "fr": "Classement officiel de la fédération",
       "en": "Official federation standings",
       "ar": "الترتيب الرسمي للجامعة"
      },
      "tabela": [
       {
        "grupo": null,
        "linhas": [
         [
          1,
          "AS FAR",
          6,
          6,
          0,
          0,
          62,
          18
         ],
         [
          2,
          "FUS Rabat",
          6,
          4,
          1,
          1,
          33,
          13
         ],
         [
          3,
          "Montada Derb Sultan",
          5,
          4,
          1,
          0,
          32,
          13
         ],
         [
          4,
          "Raja Agadir",
          6,
          4,
          0,
          2,
          30,
          12
         ],
         [
          5,
          "US Nouaceur",
          6,
          4,
          0,
          2,
          20,
          12
         ],
         [
          6,
          "Rabita Casablanca",
          5,
          3,
          0,
          2,
          2,
          9
         ],
         [
          7,
          "CE Tétouan",
          6,
          3,
          0,
          3,
          -19,
          9
         ],
         [
          8,
          "Widad Smara",
          6,
          1,
          3,
          2,
          -7,
          6
         ],
         [
          9,
          "Hilal Nador",
          5,
          1,
          1,
          3,
          -21,
          4
         ],
         [
          10,
          "Wydad AC",
          6,
          1,
          0,
          5,
          -35,
          3
         ],
         [
          11,
          "Ittihad Tanger",
          6,
          0,
          0,
          6,
          -33,
          0
         ],
         [
          12,
          "MC Oujda",
          5,
          0,
          0,
          5,
          -64,
          0
         ]
        ]
       }
      ]
     }
    ],
    "notaFases": {
     "pt": "Vitória vale 3 pontos, empate 1. A tabela da federação ainda não inclui dois jogos adiados disputados em 13 de dezembro: Montada Derb Sultan 39 x 18 MC Oujda e Hilal Nador 19 x 23 Rabita Casablanca.",
     "fr": "Victoire 3 points, nul 1. Le classement de la fédération n'inclut pas encore deux matchs en retard joués le 13 décembre : Montada Derb Sultan 39-18 MC Oujda et Hilal Nador 19-23 Rabita Casablanca.",
     "en": "A win is worth 3 points, a draw 1. The federation table does not yet include two rescheduled games played on 13 December: Montada Derb Sultan 39-18 MC Oujda and Hilal Nador 19-23 Rabita Casablanca.",
     "ar": "الفوز بثلاث نقاط والتعادل بنقطة. لا يشمل ترتيب الجامعة بعد مباراتين مؤجلتين لُعبتا في 13 ديسمبر: منتدى درب السلطان 39-18 المولودية الوجدية، وهلال الناظور 19-23 الرابطة البيضاوية."
    },
    "proximos": [
     {
      "d": "2026-12-18T19:30:00Z",
      "c": "US Nouaceur",
      "f": "Wydad AC"
     },
     {
      "d": "2026-12-19T16:00:00Z",
      "c": "Hilal Nador",
      "f": "Ittihad Tanger"
     },
     {
      "d": "2026-12-19T17:00:00Z",
      "c": "CE Tétouan",
      "f": "Widad Smara"
     },
     {
      "d": "2026-12-19T19:00:00Z",
      "c": "Raja Agadir",
      "f": "FUS Rabat"
     }
    ],
    "escudos": {
     "AS FAR": "MAR:FAR Rabat",
     "FUS Rabat": "MAR:FUS Rabat",
     "Wydad AC": "MAR:Wydad AC",
     "Ittihad Tanger": "MAR:Ittihad Tanger"
    },
    "fontes": [
     [
      "FRMH",
      "https://frmhandball.com/competitions.php"
     ],
     [
      "Sofascore",
      "https://www.sofascore.com/tournament/handball/morocco/division-excellence/31454"
     ]
    ]
   },
   {
    "slug": "argelia-excellence-a-feminino-2026-27",
    "genero": "fem",
    "pais": "ALG",
    "tipo": "liga",
    "status": "andamento",
    "nome": {
     "pt": "Excellence A feminino 2026/27",
     "fr": "Excellence A dames 2026/27",
     "en": "Women's Excellence A 2026/27",
     "ar": "القسم الممتاز أ للسيدات 2026/27"
    },
    "temporada": "2026/27",
    "fases": [
     {
      "titulo": {
       "pt": "Após 3 rodadas",
       "fr": "Après 3 journées",
       "en": "After 3 rounds",
       "ar": "بعد 3 جولات"
      },
      "tabela": [
       {
        "grupo": null,
        "linhas": [
         [
          1,
          "TS Sétif",
          3,
          3,
          0,
          0,
          null,
          6
         ],
         [
          2,
          "MC Alger",
          3,
          3,
          0,
          0,
          null,
          6
         ],
         [
          3,
          "CS Mouloud-Mammeri",
          3,
          2,
          1,
          0,
          null,
          5
         ],
         [
          4,
          "HC Mila",
          3,
          2,
          1,
          0,
          null,
          5
         ],
         [
          5,
          "HBC El Biar",
          2,
          2,
          0,
          0,
          null,
          4
         ],
         [
          6,
          "NRKG Alger",
          3,
          1,
          1,
          1,
          null,
          3
         ],
         [
          7,
          "NRF Constantine",
          3,
          1,
          0,
          2,
          null,
          2
         ],
         [
          8,
          "CF Boumerdès",
          3,
          1,
          0,
          2,
          null,
          2
         ],
         [
          9,
          "CR Didouche-Mourad",
          2,
          0,
          1,
          1,
          null,
          1
         ],
         [
          10,
          "JS Awzellaguen",
          2,
          0,
          0,
          2,
          null,
          0
         ],
         [
          11,
          "HHB Saïda",
          2,
          0,
          0,
          2,
          null,
          0
         ],
         [
          12,
          "CHB Bachdjarah",
          2,
          0,
          0,
          2,
          null,
          0
         ],
         [
          13,
          "OS El-Oued",
          3,
          0,
          0,
          3,
          null,
          0
         ]
        ]
       }
      ]
     }
    ],
    "notaFases": {
     "pt": "Vitória vale 2 pontos e empate 1. HHB Saïda x JS Awzellaguen, da 3ª rodada, foi adiado; o CHB Bachdjarah folgou.",
     "fr": "Victoire 2 points, nul 1. HHB Saïda - JS Awzellaguen (3e journée) a été reporté ; le CHB Bachdjarah était exempt.",
     "en": "A win is worth 2 points, a draw 1. HHB Saïda v JS Awzellaguen (round 3) was postponed; CHB Bachdjarah had a bye.",
     "ar": "الفوز بنقطتين والتعادل بنقطة. أُجّلت مباراة سعيدة وأوزلاقن في الجولة الثالثة، وكان باش جراح معفى."
    },
    "proximos": [
     {
      "d": "2026-12-18T10:00:00Z",
      "c": "HHB Saïda",
      "f": "HBC El Biar"
     },
     {
      "d": "2026-12-18T13:00:00Z",
      "c": "JS Awzellaguen",
      "f": "NRKG Alger"
     },
     {
      "d": "2026-12-18T14:00:00Z",
      "c": "CF Boumerdès",
      "f": "HC Mila"
     },
     {
      "d": "2026-12-18T14:00:00Z",
      "c": "CS Mouloud-Mammeri",
      "f": "TS Sétif"
     }
    ],
    "escudos": {
     "MC Alger": "ALG:MC Alger"
    },
    "fontes": [
     [
      "Sofascore",
      "https://www.sofascore.com/tournament/handball/algeria/division-excellence-a-women/34316"
     ],
     [
      "Planète Sport",
      "https://planetesport.dz/3e-journee-du-championnat-excellence-dames-le-tss-et-le-mca-confirment-leur-statut-de-leader/"
     ]
    ]
   },
   {
    "slug": "angola-campeonato-nacional-feminino-2026",
    "genero": "fem",
    "pais": "ANG",
    "tipo": "liga",
    "status": "encerrada",
    "nome": {
     "pt": "Campeonato Nacional feminino 2026",
     "fr": "Championnat national féminin 2026",
     "en": "Women's National Championship 2026",
     "ar": "البطولة الوطنية للسيدات 2026"
    },
    "temporada": "2026",
    "podio": [
     "Petro de Luanda",
     "Primeiro de Agosto",
     "Casa Pessoal do Porto do Lobito"
    ],
    "destaque": {
     "pt": "O Petro de Luanda ganhou a 47ª edição do campeonato, o 27º título da sua história, ao vencer o Primeiro de Agosto por 29 a 24 no último jogo da fase final. Vilma Nenganga foi a melhor jogadora da decisão.",
     "fr": "Petro de Luanda remporte la 47e édition, son 27e titre, en battant Primeiro de Agosto 29-24 lors du dernier match de la phase finale. Vilma Nenganga a été élue meilleure joueuse.",
     "en": "Petro de Luanda won the 47th edition, their 27th title, beating Primeiro de Agosto 29-24 in the last game of the final round. Vilma Nenganga was player of the match.",
     "ar": "أحرز بترو دي لواندا النسخة السابعة والأربعين، لقبه السابع والعشرين، بالفوز على بريميرو دي أغوستو 29-24 في آخر مباريات المرحلة النهائية، ونالت فيلما نينغانغا جائزة أفضل لاعبة."
    },
    "fases": [
     {
      "titulo": {
       "pt": "Fase final",
       "fr": "Phase finale",
       "en": "Final round",
       "ar": "المرحلة النهائية"
      },
      "tabela": [
       {
        "grupo": null,
        "linhas": [
         [
          1,
          "Petro de Luanda",
          3,
          3,
          0,
          0,
          27,
          6
         ],
         [
          2,
          "Primeiro de Agosto",
          3,
          2,
          0,
          1,
          19,
          4
         ],
         [
          3,
          "Casa Pessoal do Porto do Lobito",
          3,
          1,
          0,
          2,
          -16,
          2
         ],
         [
          4,
          "Electro do Lobito",
          3,
          0,
          0,
          3,
          -30,
          0
         ]
        ]
       }
      ]
     }
    ],
    "notaFases": {
     "pt": "Vitória vale 2 pontos.",
     "fr": "Victoire 2 points.",
     "en": "A win is worth 2 points.",
     "ar": "الفوز بنقطتين."
    },
    "resultados": [
     {
      "d": "2026-07-30",
      "c": "Primeiro de Agosto",
      "f": "Petro de Luanda",
      "gc": 24,
      "gf": 29
     },
     {
      "d": "2026-07-30",
      "c": "Casa Pessoal do Porto do Lobito",
      "f": "Electro do Lobito",
      "gc": 20,
      "gf": 19
     },
     {
      "d": "2026-07-28",
      "c": "Electro do Lobito",
      "f": "Petro de Luanda",
      "gc": 20,
      "gf": 29
     },
     {
      "d": "2026-07-28",
      "c": "Primeiro de Agosto",
      "f": "Casa Pessoal do Porto do Lobito",
      "gc": 21,
      "gf": 17
     },
     {
      "d": "2026-07-27",
      "c": "Primeiro de Agosto",
      "f": "Electro do Lobito",
      "gc": 32,
      "gf": 12
     },
     {
      "d": "2026-07-27",
      "c": "Casa Pessoal do Porto do Lobito",
      "f": "Petro de Luanda",
      "gc": 13,
      "gf": 26
     }
    ],
    "escudos": {
     "Petro de Luanda": "ANG:Petro de Luanda",
     "Primeiro de Agosto": "ANG:1º de Agosto"
    },
    "fontes": [
     [
      "Petro de Luanda",
      "https://petroatletico.co.ao/noticia/118422"
     ],
     [
      "RNA",
      "https://rna.ao/rna.ao/2026/07/30/petro-de-luanda-revalida-titulo-nacional-em-andebol-feminino/"
     ],
     [
      "Sofascore",
      "https://www.sofascore.com/tournament/handball/angola/campeonato-nacional-women/34420"
     ]
    ]
   }
  ]
 },
 "basquete": {
  "conferido": "2026-12-22",
  "substitui": [
   324,
   412
  ],
  "selecoesExtra": {
   "USA": {
    "pt": "Estados Unidos",
    "fr": "États-Unis",
    "en": "United States",
    "ar": "الولايات المتحدة"
   },
   "FRA": {
    "pt": "França",
    "fr": "France",
    "en": "France",
    "ar": "فرنسا"
   },
   "ESP": {
    "pt": "Espanha",
    "fr": "Espagne",
    "en": "Spain",
    "ar": "إسبانيا"
   },
   "GER": {
    "pt": "Alemanha",
    "fr": "Allemagne",
    "en": "Germany",
    "ar": "ألمانيا"
   },
   "JPN": {
    "pt": "Japão",
    "fr": "Japon",
    "en": "Japan",
    "ar": "اليابان"
   },
   "HUN": {
    "pt": "Hungria",
    "fr": "Hongrie",
    "en": "Hungary",
    "ar": "المجر"
   },
   "KOR": {
    "pt": "Coreia do Sul",
    "fr": "Corée du Sud",
    "en": "South Korea",
    "ar": "كوريا الجنوبية"
   }
  },
  "competicoes": [
   {
    "slug": "eliminatorias-mundial-2027-basquete",
    "genero": "masc",
    "pais": "AFR",
    "tipo": "selecoes",
    "status": "andamento",
    "nome": {
     "pt": "Eliminatórias africanas do Mundial de basquete 2027",
     "fr": "Éliminatoires africaines de la Coupe du monde de basket 2027",
     "en": "FIBA Basketball World Cup 2027 African Qualifiers",
     "ar": "التصفيات الأفريقية لكأس العالم لكرة السلة 2027"
    },
    "temporada": "2025-2027",
    "datas": [
     "2025-11-27",
     "2027-02-28"
    ],
    "destaque": {
     "pt": "Cinco seleções africanas vão ao Mundial de 2027, no Catar: as duas primeiras de cada grupo da segunda fase e o melhor terceiro colocado. A última janela é de 25 a 28 de fevereiro de 2027.",
     "fr": "Cinq sélections africaines iront à la Coupe du monde 2027 au Qatar : les deux premières de chaque groupe du second tour et le meilleur troisième. La dernière fenêtre a lieu du 25 au 28 février 2027.",
     "en": "Five African teams will go to the 2027 World Cup in Qatar: the top two in each second-round group and the best third-placed team. The final window runs from 25 to 28 February 2027.",
     "ar": "تتأهل خمسة منتخبات أفريقية إلى كأس العالم 2027 في قطر: صاحبا المركزين الأولين في كل مجموعة من الدور الثاني وأفضل ثالث. وتقام النافذة الأخيرة من 25 إلى 28 فبراير 2027."
    },
    "fases": [
     {
      "titulo": {
       "pt": "Segunda fase",
       "fr": "Second tour",
       "en": "Second round",
       "ar": "الدور الثاني"
      },
      "tabela": [
       {
        "grupo": {
         "pt": "Grupo E",
         "fr": "Groupe E",
         "en": "Group E",
         "ar": "المجموعة هـ"
        },
        "linhas": [
         [
          1,
          "CMR",
          9,
          7,
          null,
          2,
          44,
          16
         ],
         [
          2,
          "SSD",
          9,
          7,
          null,
          2,
          121,
          16
         ],
         [
          3,
          "GUI",
          9,
          6,
          null,
          3,
          82,
          15
         ],
         [
          4,
          "TUN",
          9,
          5,
          null,
          4,
          16,
          14
         ],
         [
          5,
          "NGA",
          9,
          5,
          null,
          4,
          27,
          14
         ],
         [
          6,
          "CPV",
          9,
          3,
          null,
          6,
          -52,
          12
         ]
        ]
       },
       {
        "grupo": {
         "pt": "Grupo F",
         "fr": "Groupe F",
         "en": "Group F",
         "ar": "المجموعة و"
        },
        "linhas": [
         [
          1,
          "SEN",
          9,
          7,
          null,
          2,
          142,
          16
         ],
         [
          2,
          "CIV",
          9,
          7,
          null,
          2,
          109,
          16
         ],
         [
          3,
          "ANG",
          9,
          6,
          null,
          3,
          124,
          15
         ],
         [
          4,
          "MLI",
          9,
          6,
          null,
          3,
          31,
          15
         ],
         [
          5,
          "EGY",
          9,
          4,
          null,
          5,
          25,
          13
         ],
         [
          6,
          "COD",
          9,
          3,
          null,
          6,
          -152,
          12
         ]
        ]
       }
      ]
     },
     {
      "titulo": {
       "pt": "Primeira fase",
       "fr": "Premier tour",
       "en": "First round",
       "ar": "الدور الأول"
      },
      "tabela": [
       {
        "grupo": {
         "pt": "Grupo A",
         "fr": "Groupe A",
         "en": "Group A",
         "ar": "المجموعة أ"
        },
        "linhas": [
         [
          1,
          "CMR",
          6,
          5,
          null,
          1,
          29,
          11
         ],
         [
          2,
          "SSD",
          6,
          4,
          null,
          2,
          104,
          10
         ],
         [
          3,
          "CPV",
          6,
          3,
          null,
          3,
          -12,
          9
         ],
         [
          4,
          "LBA",
          6,
          0,
          null,
          6,
          -121,
          6
         ]
        ]
       },
       {
        "grupo": {
         "pt": "Grupo B",
         "fr": "Groupe B",
         "en": "Group B",
         "ar": "المجموعة ب"
        },
        "linhas": [
         [
          1,
          "SEN",
          6,
          5,
          null,
          1,
          123,
          11
         ],
         [
          2,
          "CIV",
          6,
          5,
          null,
          1,
          118,
          11
         ],
         [
          3,
          "COD",
          6,
          2,
          null,
          4,
          -97,
          8
         ],
         [
          4,
          "MAD",
          6,
          0,
          null,
          6,
          -144,
          6
         ]
        ]
       },
       {
        "grupo": {
         "pt": "Grupo C",
         "fr": "Groupe C",
         "en": "Group C",
         "ar": "المجموعة ج"
        },
        "linhas": [
         [
          1,
          "GUI",
          6,
          4,
          null,
          2,
          49,
          10
         ],
         [
          2,
          "TUN",
          6,
          4,
          null,
          2,
          38,
          10
         ],
         [
          3,
          "NGA",
          6,
          4,
          null,
          2,
          30,
          10
         ],
         [
          4,
          "RWA",
          6,
          0,
          null,
          6,
          -117,
          6
         ]
        ]
       },
       {
        "grupo": {
         "pt": "Grupo D",
         "fr": "Groupe D",
         "en": "Group D",
         "ar": "المجموعة د"
        },
        "linhas": [
         [
          1,
          "MLI",
          6,
          5,
          null,
          1,
          38,
          11
         ],
         [
          2,
          "ANG",
          6,
          4,
          null,
          2,
          73,
          10
         ],
         [
          3,
          "EGY",
          6,
          3,
          null,
          3,
          24,
          9
         ],
         [
          4,
          "UGA",
          6,
          0,
          null,
          6,
          -135,
          6
         ]
        ]
       }
      ]
     }
    ],
    "notaFases": {
     "pt": "Vitória vale 2 pontos e derrota 1. Na segunda fase contam todos os jogos da primeira. Em caso de empate, vale o confronto direto.",
     "fr": "Victoire 2 points, défaite 1. Au second tour, tous les matchs du premier tour comptent. En cas d'égalité, la confrontation directe départage.",
     "en": "A win is worth 2 points and a defeat 1. All first-round games carry over to the second round. Ties are broken by head-to-head results.",
     "ar": "الفوز بنقطتين والخسارة بنقطة. تُحتسب في الدور الثاني جميع مباريات الدور الأول، وعند التساوي يُحتكم إلى المواجهات المباشرة."
    },
    "resultados": [
     {
      "d": "2026-08-30T19:00:00",
      "c": "TUN",
      "f": "SSD",
      "gc": 75,
      "gf": 79,
      "local": "Radès"
     },
     {
      "d": "2026-08-30T18:30:00",
      "c": "MLI",
      "f": "SEN",
      "gc": 71,
      "gf": 97,
      "local": "Dakar"
     },
     {
      "d": "2026-08-30T16:00:00",
      "c": "GUI",
      "f": "CMR",
      "gc": 90,
      "gf": 67,
      "local": "Radès"
     },
     {
      "d": "2026-08-30T15:30:00",
      "c": "ANG",
      "f": "CIV",
      "gc": 91,
      "gf": 70,
      "local": "Dakar"
     },
     {
      "d": "2026-08-30T13:00:00",
      "c": "NGA",
      "f": "CPV",
      "gc": 100,
      "gf": 84,
      "local": "Radès"
     },
     {
      "d": "2026-08-30T12:30:00",
      "c": "EGY",
      "f": "COD",
      "gc": 75,
      "gf": 77,
      "local": "Dakar"
     },
     {
      "d": "2026-08-29T18:30:00",
      "c": "SEN",
      "f": "ANG",
      "gc": 84,
      "gf": 82,
      "local": "Dakar"
     },
     {
      "d": "2026-08-29T15:30:00",
      "c": "COD",
      "f": "MLI",
      "gc": 76,
      "gf": 101,
      "local": "Dakar"
     },
     {
      "d": "2026-08-29T12:30:00",
      "c": "CIV",
      "f": "EGY",
      "gc": 72,
      "gf": 66,
      "local": "Dakar"
     },
     {
      "d": "2026-08-28T19:00:00",
      "c": "CMR",
      "f": "TUN",
      "gc": 83,
      "gf": 61,
      "local": "Radès"
     },
     {
      "d": "2026-08-28T16:00:00",
      "c": "CPV",
      "f": "GUI",
      "gc": 61,
      "gf": 81,
      "local": "Radès"
     },
     {
      "d": "2026-08-28T13:00:00",
      "c": "SSD",
      "f": "NGA",
      "gc": 82,
      "gf": 79,
      "local": "Radès"
     },
     {
      "d": "2026-08-27T19:00:00",
      "c": "TUN",
      "f": "CPV",
      "gc": 60,
      "gf": 56,
      "local": "Radès"
     },
     {
      "d": "2026-08-27T18:30:00",
      "c": "EGY",
      "f": "SEN",
      "gc": 76,
      "gf": 67,
      "local": "Dakar"
     },
     {
      "d": "2026-08-27T16:00:00",
      "c": "NGA",
      "f": "CMR",
      "gc": 62,
      "gf": 78,
      "local": "Radès"
     },
     {
      "d": "2026-08-27T15:30:00",
      "c": "MLI",
      "f": "CIV",
      "gc": 77,
      "gf": 83,
      "local": "Dakar"
     },
     {
      "d": "2026-08-27T13:00:00",
      "c": "GUI",
      "f": "SSD",
      "gc": 71,
      "gf": 81,
      "local": "Radès"
     },
     {
      "d": "2026-08-27T12:30:00",
      "c": "ANG",
      "f": "COD",
      "gc": 100,
      "gf": 68,
      "local": "Dakar"
     }
    ],
    "proximos": [
     {
      "d": "2027-02-25",
      "c": "CIV",
      "f": "MLI"
     },
     {
      "d": "2027-02-25",
      "c": "CMR",
      "f": "NGA"
     },
     {
      "d": "2027-02-25",
      "c": "COD",
      "f": "ANG"
     },
     {
      "d": "2027-02-25",
      "c": "CPV",
      "f": "TUN"
     },
     {
      "d": "2027-02-25",
      "c": "SEN",
      "f": "EGY"
     },
     {
      "d": "2027-02-25",
      "c": "SSD",
      "f": "GUI"
     },
     {
      "d": "2027-02-26",
      "c": "ANG",
      "f": "SEN"
     },
     {
      "d": "2027-02-26",
      "c": "EGY",
      "f": "CIV"
     },
     {
      "d": "2027-02-26",
      "c": "GUI",
      "f": "CPV"
     },
     {
      "d": "2027-02-26",
      "c": "MLI",
      "f": "COD"
     },
     {
      "d": "2027-02-26",
      "c": "NGA",
      "f": "SSD"
     },
     {
      "d": "2027-02-26",
      "c": "TUN",
      "f": "CMR"
     },
     {
      "d": "2027-02-28",
      "c": "CIV",
      "f": "ANG"
     },
     {
      "d": "2027-02-28",
      "c": "CMR",
      "f": "GUI"
     },
     {
      "d": "2027-02-28",
      "c": "COD",
      "f": "EGY"
     },
     {
      "d": "2027-02-28",
      "c": "CPV",
      "f": "NGA"
     },
     {
      "d": "2027-02-28",
      "c": "SEN",
      "f": "MLI"
     },
     {
      "d": "2027-02-28",
      "c": "SSD",
      "f": "TUN"
     }
    ],
    "notaProx": {
     "pt": "Jogos da sexta janela, de 25 a 28 de fevereiro de 2027. A FIBA ainda não divulgou sedes nem horários.",
     "fr": "Matchs de la sixième fenêtre, du 25 au 28 février 2027. La FIBA n'a pas encore annoncé les sites ni les horaires.",
     "en": "Games in the sixth window, 25 to 28 February 2027. FIBA has not yet announced venues or tip-off times.",
     "ar": "مباريات النافذة السادسة من 25 إلى 28 فبراير 2027. لم يعلن الاتحاد الدولي بعد عن الملاعب والمواعيد."
    },
    "classificacao": [
     "CMR",
     "SSD",
     "GUI",
     "TUN",
     "NGA",
     "CPV",
     "SEN",
     "CIV",
     "ANG",
     "MLI",
     "EGY",
     "COD"
    ],
    "artilharia": [
     [
      "Omar Abada",
      "TUN",
      164,
      9
     ],
     [
      "Ivan Almeida",
      "CPV",
      161,
      9
     ],
     [
      "Siriman Kanoute",
      "MLI",
      159,
      9
     ],
     [
      "Souleymane Boum Jr",
      "GUI",
      158,
      9
     ],
     [
      "Brancou Badio",
      "SEN",
      156,
      8
     ],
     [
      "Selton Miguel",
      "ANG",
      151,
      9
     ],
     [
      "Childe Dundao",
      "ANG",
      147,
      9
     ],
     [
      "Shannon Evans",
      "GUI",
      134,
      9
     ],
     [
      "Firas Lahiani",
      "TUN",
      126,
      9
     ],
     [
      "Jeremiah Hill",
      "CMR",
      117,
      9
     ],
     [
      "Amr Abdelhalim",
      "EGY",
      117,
      9
     ],
     [
      "Jean Jacques Boissy",
      "SEN",
      115,
      9
     ]
    ],
    "notaArt": {
     "pt": "Total de pontos nas eliminatórias, entre jogadores das 12 seleções da segunda fase, segundo a FIBA.",
     "fr": "Total de points dans les éliminatoires, parmi les joueurs des 12 sélections du second tour, selon la FIBA.",
     "en": "Total points in the qualifiers among players from the 12 second-round teams, according to FIBA.",
     "ar": "مجموع النقاط في التصفيات بين لاعبي منتخبات الدور الثاني الاثني عشر، حسب الاتحاد الدولي."
    },
    "elencos": {
     "CMR": [
      [
       "Jeremiah Hill",
       "SG",
       31,
       "",
       9,
       117,
       188
      ],
      [
       "Jordan Bayehe",
       "F",
       27,
       "",
       9,
       84,
       206
      ],
      [
       "Fabien Ateba",
       "SG",
       35,
       "",
       6,
       81,
       195
      ],
      [
       "Tamenang Choh",
       "F",
       28,
       "",
       9,
       62,
       198
      ],
      [
       "Landry Nnoko",
       "C",
       32,
       "",
       9,
       59,
       209
      ],
      [
       "Aristide Mouaha",
       "G",
       26,
       "",
       9,
       57,
       193
      ],
      [
       "Yves Missi",
       "PF",
       22,
       "",
       3,
       54,
       208
      ],
      [
       "Samir Gbetkom",
       "PG",
       28,
       "",
       5,
       41,
       191
      ],
      [
       "Roger Moute A Bidias",
       "F",
       31,
       "",
       5,
       35,
       199
      ],
      [
       "Brice Eyaga",
       "F",
       28,
       "",
       9,
       31,
       205
      ],
      [
       "Christian Koloko",
       "C",
       26,
       "",
       3,
       13,
       216
      ],
      [
       "Gaston Abega",
       "G",
       22,
       "",
       5,
       12,
       192
      ]
     ],
     "SSD": [
      [
       "Both Tut Gach",
       "G",
       27,
       "",
       6,
       77,
       201
      ],
      [
       "Lok Wur",
       "F",
       26,
       "",
       9,
       77,
       206
      ],
      [
       "JT Thor",
       "PF",
       24,
       "",
       6,
       57,
       206
      ],
      [
       "Carlik Jones",
       "PG",
       28,
       "",
       3,
       49,
       183
      ],
      [
       "Kur Kuath",
       "PF",
       28,
       "",
       9,
       48,
       208
      ],
      [
       "Jackson Makoi",
       "PG",
       26,
       "",
       6,
       40,
       193
      ],
      [
       "Majok Deng",
       "PF",
       33,
       "",
       3,
       30,
       205
      ],
      [
       "Nuni Omot",
       "SF",
       32,
       "",
       3,
       29,
       206
      ],
      [
       "Marial Shayok",
       "PG",
       31,
       "",
       3,
       27,
       198
      ],
      [
       "Peter Jok",
       "SG",
       32,
       "",
       3,
       25,
       198
      ],
      [
       "Wenyen Gabriel",
       "PF",
       29,
       "",
       3,
       22,
       208
      ],
      [
       "Mangok Mathiang",
       "C",
       34,
       "",
       3,
       15,
       208
      ]
     ],
     "GUI": [
      [
       "Souleymane Boum Jr",
       "PG",
       27,
       "",
       9,
       158,
       190
      ],
      [
       "Shannon Evans",
       "PG",
       32,
       "",
       9,
       134,
       185
      ],
      [
       "Ousmane Drame",
       "PF",
       35,
       "",
       9,
       84,
       204
      ],
      [
       "Sekou Doumbouya",
       "C",
       25,
       "",
       6,
       80,
       202
      ],
      [
       "Tidjan Keita",
       "PF",
       30,
       "",
       6,
       44,
       205
      ],
      [
       "Mamadi Diakite",
       "C",
       29,
       "",
       3,
       37,
       206
      ],
      [
       "Abdoulaye Sy",
       "SG",
       31,
       "",
       9,
       34,
       201
      ],
      [
       "Ousmane Kaba",
       "SF",
       24,
       "",
       9,
       24,
       191
      ],
      [
       "Mohamed Queta",
       "PF",
       31,
       "",
       6,
       23,
       204
      ],
      [
       "Ahmed Doumbia",
       "PG",
       37,
       "",
       6,
       19,
       195
      ],
      [
       "Cheick Conde",
       "PF",
       34,
       "",
       9,
       16,
       204
      ]
     ],
     "TUN": [
      [
       "Omar Abada",
       "PG",
       33,
       "",
       9,
       164,
       189
      ],
      [
       "Firas Lahiani",
       "PF",
       35,
       "",
       9,
       126,
       202
      ],
      [
       "Yacine Toumi",
       "PF",
       26,
       "",
       6,
       76,
       204
      ],
      [
       "Mohamed Mnafedh",
       "SG",
       25,
       "",
       6,
       47,
       185
      ],
      [
       "Jawhar Jawadi",
       "SG",
       29,
       "",
       9,
       45,
       192
      ],
      [
       "Wassef Methnani",
       "F",
       28,
       "",
       6,
       26,
       200
      ],
      [
       "Bechir Ben Yahia",
       "C",
       28,
       "",
       9,
       24,
       205
      ],
      [
       "Ziyed Chennoufi",
       "SG",
       38,
       "",
       6,
       23,
       201
      ],
      [
       "Ahmed Addami",
       "PF",
       29,
       "",
       6,
       20,
       203
      ],
      [
       "Mokhtar Ghyaza",
       "C",
       40,
       "",
       9,
       16,
       204
      ],
      [
       "Bilel Jaziri",
       "PG",
       28,
       "",
       5,
       11,
       192
      ],
      [
       "Youssef Dhif",
       "PG",
       24,
       "",
       6,
       7,
       178
      ]
     ],
     "NGA": [
      [
       "Caleb Agada",
       "G",
       32,
       "",
       6,
       86,
       196
      ],
      [
       "Chimezie Metu",
       "C",
       29,
       "",
       6,
       65,
       211
      ],
      [
       "Ike Nwamu",
       "G",
       33,
       "",
       6,
       56,
       196
      ],
      [
       "Stan Okoye",
       "SF",
       35,
       "",
       9,
       54,
       198
      ],
      [
       "Josh Okogie",
       "G",
       28,
       "",
       3,
       36,
       193
      ],
      [
       "Jordan Ogundiran",
       "PG",
       30,
       "",
       5,
       25,
       180
      ],
      [
       "Efe Abogidi",
       "C",
       25,
       "",
       3,
       23,
       208
      ],
      [
       "Ebuka Izundu",
       "C",
       30,
       "",
       3,
       20,
       208
      ],
      [
       "Manny Obaseki",
       "PG",
       24,
       "",
       3,
       19,
       193
      ],
      [
       "Chima Moneke",
       "PF",
       30,
       "",
       3,
       18,
       198
      ],
      [
       "Paul Solomon Dibal",
       "G",
       21,
       "",
       4,
       11,
       198
      ],
      [
       "Udoka Azubuike",
       "F",
       27,
       "",
       2,
       10,
       201
      ]
     ],
     "CPV": [
      [
       "Ivan Almeida",
       "F",
       37,
       "",
       9,
       161,
       197
      ],
      [
       "Joel Almeida",
       "SF",
       41,
       "",
       9,
       85,
       192
      ],
      [
       "Anderson Correia",
       "SG",
       29,
       "",
       9,
       80,
       195
      ],
      [
       "Patrick Lima",
       "SG",
       31,
       "",
       9,
       65,
       190
      ],
      [
       "Kenneti Mendes",
       "PF",
       36,
       "",
       9,
       61,
       203
      ],
      [
       "Patrick Spencer",
       "SF",
       24,
       "",
       5,
       51,
       207
      ],
      [
       "Anim Delgado",
       "SG",
       27,
       "",
       9,
       47,
       190
      ],
      [
       "Marcus Santos Silva",
       "PF",
       29,
       "",
       2,
       25,
       201
      ],
      [
       "Davide Buccilli",
       "PG",
       23,
       "",
       9,
       19,
       186
      ],
      [
       "Roesley Mendes",
       "PF",
       24,
       "",
       5,
       11,
       203
      ],
      [
       "Ailton Lopes",
       "C",
       31,
       "",
       6,
       10,
       205
      ],
      [
       "Betinho Gomes",
       "SF",
       41,
       "",
       2,
       8,
       203
      ]
     ],
     "SEN": [
      [
       "Brancou Badio",
       "SG",
       27,
       "",
       8,
       156,
       188
      ],
      [
       "Jean Jacques Boissy",
       "G",
       26,
       "",
       9,
       115,
       183
      ],
      [
       "Ibrahima Faye",
       "PF",
       29,
       "",
       9,
       97,
       209
      ],
      [
       "Mbaye Ndiaye",
       "F",
       27,
       "",
       6,
       66,
       203
      ],
      [
       "Moustapha Diop",
       "F",
       30,
       "",
       9,
       60,
       202
      ],
      [
       "Ibou Badji",
       "C",
       24,
       "",
       9,
       55,
       211
      ],
      [
       "Mouhamadou Gueye",
       "C",
       28,
       "",
       3,
       26,
       200
      ],
      [
       "Atoumane Diagne",
       "C",
       27,
       "",
       3,
       24,
       202
      ],
      [
       "Amadou Wade",
       "C",
       23,
       "",
       1,
       8,
       205
      ],
      [
       "Pape Ibrahima Ndiaye",
       "SG",
       28,
       "",
       3,
       3,
       190
      ],
      [
       "Babacar Cisse Diallo",
       "SG",
       25,
       "",
       2,
       3,
       200
      ],
      [
       "Mouhamed Faye",
       "C",
       21,
       "",
       1,
       1,
       209
      ]
     ],
     "CIV": [
      [
       "Jean Philippe Dally",
       "SF",
       30,
       "",
       9,
       93,
       201
      ],
      [
       "Nisre Zouzoua",
       "SG",
       30,
       "",
       9,
       89,
       187
      ],
      [
       "Jonathan Cisse",
       "G",
       26,
       "",
       9,
       75,
       185
      ],
      [
       "David Elie Gassaud",
       "F",
       25,
       "",
       6,
       63,
       200
      ],
      [
       "Aboubacar Traoré",
       "F",
       25,
       "",
       6,
       43,
       196
      ],
      [
       "Moussa Kone",
       "SF",
       26,
       "",
       9,
       38,
       203
      ],
      [
       "Kobi Simmons",
       "PG",
       29,
       "",
       3,
       35,
       196
      ],
      [
       "Pacome Dadiet",
       "SG",
       21,
       "",
       3,
       32,
       200
      ],
      [
       "Amadou Sidibe",
       "PF",
       32,
       "",
       6,
       22,
       183
      ],
      [
       "Patrick Tape",
       "SF",
       28,
       "",
       6,
       19,
       214
      ],
      [
       "Solo Diabate",
       "PG",
       39,
       "",
       3,
       13,
       183
      ],
      [
       "Maxence Dadiet",
       "SG",
       27,
       "",
       3,
       2,
       192
      ]
     ],
     "ANG": [
      [
       "Selton Miguel",
       "G",
       26,
       "",
       9,
       151,
       194
      ],
      [
       "Childe Dundao",
       "PG",
       28,
       "",
       9,
       147,
       167
      ],
      [
       "Abou Gakou",
       "PF",
       29,
       "",
       9,
       97,
       201
      ],
      [
       "Gerson Goncalves",
       "G",
       30,
       "",
       9,
       69,
       194
      ],
      [
       "Braz Machi",
       "PF",
       25,
       "",
       9,
       44,
       202
      ],
      [
       "Bamba Joao Cisse",
       "F",
       24,
       "",
       9,
       37,
       199
      ],
      [
       "Dimitri Maconda",
       "PG",
       25,
       "",
       3,
       21,
       187
      ],
      [
       "Clesio Castro",
       "PF",
       29,
       "",
       6,
       19,
       200
      ],
      [
       "Eduardo Francisco",
       "F",
       23,
       "",
       6,
       18,
       201
      ],
      [
       "Teotonio Dò",
       "C",
       32,
       "",
       6,
       14,
       205
      ],
      [
       "Rene Buanda Kingidi",
       "SF",
       21,
       "",
       3,
       5,
       200
      ],
      [
       "Joao Fernandes",
       "SF",
       34,
       "",
       6,
       3,
       201
      ]
     ],
     "MLI": [
      [
       "Siriman Kanoute",
       "PG",
       25,
       "",
       9,
       159,
       176
      ],
      [
       "Oumar Ballo",
       "C",
       24,
       "",
       8,
       94,
       208
      ],
      [
       "Mahamane Coulibaly",
       "PF",
       25,
       "",
       9,
       90,
       190
      ],
      [
       "Mamoudou Diarra",
       "PF",
       29,
       "",
       9,
       77,
       195
      ],
      [
       "Aliou Fadiala Diarra",
       "C",
       24,
       "",
       6,
       68,
       208
      ],
      [
       "Ibrahima Cherif Haidara",
       "SF",
       34,
       "",
       9,
       52,
       205
      ],
      [
       "Fousseyni Drame",
       "SF",
       26,
       "",
       9,
       49,
       200
      ],
      [
       "Adama Sanogo",
       "PF",
       24,
       "",
       3,
       35,
       202
      ],
      [
       "Hassan Drame",
       "SG",
       26,
       "",
       9,
       26,
       200
      ],
      [
       "Mamadou Keita",
       "SG",
       33,
       "",
       9,
       16,
       190
      ],
      [
       "Allaye Togo",
       "PG",
       23,
       "",
       5,
       11,
       183
      ],
      [
       "Tamandjan dit Youba Konate",
       "F",
       24,
       "",
       7,
       9,
       199
      ]
     ],
     "EGY": [
      [
       "Amr Abdelhalim",
       "PF",
       35,
       "",
       9,
       117,
       193
      ],
      [
       "Ehab Amin",
       "G",
       31,
       "",
       9,
       89,
       185
      ],
      [
       "Anas Mahmoud",
       "PF",
       31,
       "",
       9,
       81,
       214
      ],
      [
       "Omar Oraby",
       "C",
       35,
       "",
       9,
       69,
       218
      ],
      [
       "Adam Moussa",
       "G",
       24,
       "",
       9,
       63,
       190
      ],
      [
       "Abdelrahman Mohamed",
       "SF",
       30,
       "",
       6,
       42,
       179
      ],
      [
       "Patrick Gardner",
       "C",
       27,
       "",
       6,
       37,
       211
      ],
      [
       "Ibrahim Zahran",
       "SF",
       22,
       "",
       9,
       32,
       194
      ],
      [
       "Khaled Abdelgawad",
       "PF",
       27,
       "",
       7,
       28,
       204
      ],
      [
       "Omar Elsheikh",
       "PF",
       28,
       "",
       3,
       16,
       205
      ],
      [
       "Hamad Abouelrish",
       "C",
       35,
       "",
       5,
       12,
       235
      ],
      [
       "Aly Omar",
       "PG",
       27,
       "",
       1,
       0,
       187
      ]
     ],
     "COD": [
      [
       "Shekinah Munanga",
       "PF",
       29,
       "",
       6,
       69,
       202
      ],
      [
       "Florent Thamba",
       "C",
       27,
       "",
       6,
       60,
       208
      ],
      [
       "Rolly Fula",
       "F",
       33,
       "",
       9,
       53,
       201
      ],
      [
       "Patrick Mwamba",
       "SG",
       27,
       "",
       6,
       50,
       201
      ],
      [
       "Damion Baugh",
       "G",
       26,
       "",
       3,
       43,
       193
      ],
      [
       "Mathieu Kamba",
       "G",
       31,
       "",
       3,
       41,
       195
      ],
      [
       "Franck Nyembo",
       "F",
       20,
       "",
       8,
       41,
       200
      ],
      [
       "Jonathan Kasibabu",
       "PF",
       30,
       "",
       3,
       25,
       204
      ],
      [
       "Noe Toto Cuma",
       "PG",
       19,
       "",
       5,
       19,
       186
      ],
      [
       "Elijah Lufile",
       "F",
       29,
       "",
       3,
       11,
       201
      ],
      [
       "Kevin Keliki",
       "C",
       26,
       "",
       4,
       8,
       208
      ],
      [
       "Prospère Kabongo",
       "G",
       22,
       "",
       0,
       null,
       196
      ]
     ]
    },
    "fontes": [
     [
      "FIBA (jogos)",
      "https://www.fiba.basketball/en/events/fiba-basketball-world-cup-2027-african-qualifiers/games"
     ],
     [
      "FIBA (classificação)",
      "https://www.fiba.basketball/en/events/fiba-basketball-world-cup-2027-african-qualifiers/standings"
     ],
     [
      "Wikipedia",
      "https://en.wikipedia.org/wiki/2027_FIBA_Basketball_World_Cup_qualification_(Africa)"
     ]
    ],
    "mataTodas": true
   },
   {
    "slug": "bal-2026",
    "genero": "masc",
    "pais": "AFR",
    "tipo": "clubes",
    "status": "encerrada",
    "nome": {
     "pt": "Basketball Africa League 2026",
     "fr": "Basketball Africa League 2026",
     "en": "Basketball Africa League 2026",
     "ar": "دوري كرة السلة الأفريقي 2026"
    },
    "temporada": "2026",
    "local": {
     "pt": "Pretória, Rabat e Kigali",
     "fr": "Pretoria, Rabat et Kigali",
     "en": "Pretoria, Rabat and Kigali",
     "ar": "بريتوريا والرباط وكيغالي"
    },
    "datas": [
     "2026-03-27",
     "2026-05-31"
    ],
    "podio": [
     "RSSB Tigers",
     "Petro de Luanda",
     "Al Ahly Ly"
    ],
    "destaque": {
     "pt": "O RSSB Tigers, estreante na liga, ganhou o primeiro título de um clube de Ruanda: 90 a 88 sobre o Petro de Luanda na final, em Kigali. Craig Randall II fez 33 pontos e foi o melhor jogador da temporada.",
     "fr": "Les RSSB Tigers, débutants dans la ligue, ont offert au Rwanda son premier titre : 90-88 contre Petro de Luanda en finale, à Kigali. Craig Randall II a marqué 33 points et a été élu meilleur joueur de la saison.",
     "en": "Debutants RSSB Tigers won Rwanda's first BAL title, beating Petro de Luanda 90-88 in the final in Kigali. Craig Randall II scored 33 points and was named the season's MVP.",
     "ar": "توج نادي آر إس إس بي تايغرز، في أول مشاركة له، بأول لقب لنادٍ رواندي بفوزه على بترو دي لواندا 90-88 في النهائي بكيغالي. وسجل كريغ راندال الثاني 33 نقطة ونال جائزة أفضل لاعب في الموسم."
    },
    "fases": [
     {
      "titulo": {
       "pt": "Fase de grupos",
       "fr": "Phase de groupes",
       "en": "Group phase",
       "ar": "دور المجموعات"
      },
      "tabela": [
       {
        "grupo": {
         "pt": "Conferência Kalahari (Pretória)",
         "fr": "Conférence Kalahari (Pretoria)",
         "en": "Kalahari Conference (Pretoria)",
         "ar": "مؤتمر كالاهاري (بريتوريا)"
        },
        "linhas": [
         [
          1,
          "RSSB Tigers",
          5,
          4,
          null,
          1,
          28,
          9
         ],
         [
          2,
          "Petro de Luanda",
          5,
          4,
          null,
          1,
          106,
          9
         ],
         [
          3,
          "Al Ahly Ly",
          5,
          3,
          null,
          2,
          64,
          8
         ],
         [
          4,
          "Dar City",
          5,
          2,
          null,
          3,
          -23,
          7
         ],
         [
          5,
          "Nairobi City Thunder",
          5,
          2,
          null,
          3,
          -44,
          7
         ],
         [
          6,
          "Joburg Giants",
          5,
          0,
          null,
          5,
          -131,
          5
         ]
        ]
       },
       {
        "grupo": {
         "pt": "Conferência Sahara (Rabat)",
         "fr": "Conférence Sahara (Rabat)",
         "en": "Sahara Conference (Rabat)",
         "ar": "مؤتمر الصحراء (الرباط)"
        },
        "linhas": [
         [
          1,
          "Club Africain",
          5,
          4,
          null,
          1,
          18,
          9
         ],
         [
          2,
          "Al Ahly",
          5,
          4,
          null,
          1,
          38,
          9
         ],
         [
          3,
          "ASC Ville de Dakar",
          5,
          3,
          null,
          2,
          16,
          8
         ],
         [
          4,
          "FUS Rabat",
          5,
          3,
          null,
          2,
          51,
          8
         ],
         [
          5,
          "Maktown Flyers",
          5,
          1,
          null,
          4,
          -52,
          6
         ],
         [
          6,
          "JCA Kings",
          5,
          0,
          null,
          5,
          -71,
          5
         ]
        ]
       }
      ]
     }
    ],
    "notaFases": {
     "pt": "Os quatro primeiros de cada conferência foram aos playoffs em Kigali. As quartas foram em dois jogos, decididas pela soma dos pontos.",
     "fr": "Les quatre premiers de chaque conférence ont disputé les playoffs à Kigali. Les quarts se jouaient en deux matchs, au cumul des points.",
     "en": "The top four in each conference reached the playoffs in Kigali. The quarter-finals were two-game series decided on aggregate points.",
     "ar": "تأهل الأربعة الأوائل في كل مؤتمر إلى الأدوار الإقصائية في كيغالي. وأقيم ربع النهائي من مباراتين بمجموع النقاط."
    },
    "mata": [
     {
      "fase": {
       "pt": "Final",
       "fr": "Finale",
       "en": "Final",
       "ar": "النهائي"
      },
      "jogos": [
       {
        "d": "2026-05-31",
        "c": "RSSB Tigers",
        "f": "Petro de Luanda",
        "gc": 90,
        "gf": 88
       }
      ]
     },
     {
      "fase": {
       "pt": "Disputa do 3º lugar",
       "fr": "Match pour la 3e place",
       "en": "Third-place game",
       "ar": "مباراة المركز الثالث"
      },
      "jogos": [
       {
        "d": "2026-05-31",
        "c": "Al Ahly",
        "f": "Al Ahly Ly",
        "gc": 98,
        "gf": 106
       }
      ]
     },
     {
      "fase": {
       "pt": "Semifinais",
       "fr": "Demi-finales",
       "en": "Semi-finals",
       "ar": "نصف النهائي"
      },
      "jogos": [
       {
        "d": "2026-05-27",
        "c": "RSSB Tigers",
        "f": "Al Ahly",
        "gc": 106,
        "gf": 97
       },
       {
        "d": "2026-05-28",
        "c": "Al Ahly Ly",
        "f": "Petro de Luanda",
        "gc": 88,
        "gf": 94
       }
      ]
     },
     {
      "fase": {
       "pt": "Quartas de final, jogo 2",
       "fr": "Quarts de finale, match 2",
       "en": "Quarter-finals, game 2",
       "ar": "ربع النهائي، المباراة الثانية"
      },
      "jogos": [
       {
        "d": "2026-05-24",
        "c": "Al Ahly",
        "f": "ASC Ville de Dakar",
        "gc": 87,
        "gf": 76
       },
       {
        "d": "2026-05-24",
        "c": "RSSB Tigers",
        "f": "FUS Rabat",
        "gc": 98,
        "gf": 99
       },
       {
        "d": "2026-05-25",
        "c": "Club Africain",
        "f": "Al Ahly Ly",
        "gc": 80,
        "gf": 98
       },
       {
        "d": "2026-05-25",
        "c": "Petro de Luanda",
        "f": "Dar City",
        "gc": 83,
        "gf": 69
       }
      ]
     },
     {
      "fase": {
       "pt": "Quartas de final, jogo 1",
       "fr": "Quarts de finale, match 1",
       "en": "Quarter-finals, game 1",
       "ar": "ربع النهائي، المباراة الأولى"
      },
      "jogos": [
       {
        "d": "2026-05-22",
        "c": "ASC Ville de Dakar",
        "f": "Al Ahly",
        "gc": 93,
        "gf": 90
       },
       {
        "d": "2026-05-22",
        "c": "FUS Rabat",
        "f": "RSSB Tigers",
        "gc": 72,
        "gf": 95
       },
       {
        "d": "2026-05-23",
        "c": "Al Ahly Ly",
        "f": "Club Africain",
        "gc": 88,
        "gf": 87
       },
       {
        "d": "2026-05-23",
        "c": "Dar City",
        "f": "Petro de Luanda",
        "gc": 88,
        "gf": 82
       }
      ]
     }
    ],
    "premios": [
     [
      {
       "pt": "Melhor jogador (MVP)",
       "fr": "Meilleur joueur (MVP)",
       "en": "Most Valuable Player",
       "ar": "أفضل لاعب"
      },
      "Craig Randall II",
      "RSSB Tigers"
     ],
     [
      {
       "pt": "Técnico do ano",
       "fr": "Entraîneur de l'année",
       "en": "Coach of the Year",
       "ar": "أفضل مدرب"
      },
      "Henry Mwinuka",
      "RSSB Tigers"
     ],
     [
      {
       "pt": "Defensor do ano",
       "fr": "Défenseur de l'année",
       "en": "Defensive Player of the Year",
       "ar": "أفضل مدافع"
      },
      "Mangok Mathiang",
      "RSSB Tigers"
     ],
     [
      {
       "pt": "Prêmio de esportividade",
       "fr": "Prix du fair-play",
       "en": "Sportsmanship Award",
       "ar": "جائزة الروح الرياضية"
      },
      "Mohamed Sadi",
      "Al Ahly Ly"
     ],
     [
      {
       "pt": "Seleção do campeonato",
       "fr": "Équipe type",
       "en": "All-BAL First Team",
       "ar": "التشكيلة المثالية"
      },
      "Childe Dundão, Craig Randall II, Donovan Williams, Majok Deng, Mangok Mathiang",
      ""
     ]
    ],
    "paises": {
     "RSSB Tigers": "RWA",
     "Petro de Luanda": "ANG",
     "Al Ahly Ly": "LBA",
     "Dar City": "TAN",
     "Nairobi City Thunder": "KEN",
     "Joburg Giants": "RSA",
     "Club Africain": "TUN",
     "Al Ahly": "EGY",
     "ASC Ville de Dakar": "SEN",
     "FUS Rabat": "MAR",
     "Maktown Flyers": "NGA",
     "JCA Kings": "CIV"
    },
    "escudos": {
     "Petro de Luanda": "ANG:Petro de Luanda",
     "Club Africain": "TUN:Club Africain",
     "Al Ahly": "EGY:Al Ahly",
     "FUS Rabat": "MAR:FUS Rabat"
    },
    "fontes": [
     [
      "BAL (jogos)",
      "https://bal.nba.com/schedule"
     ],
     [
      "BAL (classificação)",
      "https://bal.nba.com/standings"
     ],
     [
      "NBA (campeão e prêmios)",
      "https://www.nba.com/news/2026-bal-champions"
     ],
     [
      "FIBA",
      "https://about.fiba.basketball/en/regions/africa/news/rssb-tigers-are-the-2026-bal-champions"
     ]
    ],
    "mataTodas": true
   },
   {
    "slug": "road-to-bal-2027",
    "genero": "masc",
    "pais": "AFR",
    "tipo": "clubes",
    "status": "encerrada",
    "nome": {
     "pt": "Eliminatórias da BAL 2027 (Road to BAL)",
     "fr": "Qualifications BAL 2027 (Road to BAL)",
     "en": "Road to BAL 2027",
     "ar": "تصفيات دوري كرة السلة الأفريقي 2027"
    },
    "temporada": "2027",
    "local": {
     "pt": "Abidjan e Nairóbi (Elite 16)",
     "fr": "Abidjan et Nairobi (Elite 16)",
     "en": "Abidjan and Nairobi (Elite 16)",
     "ar": "أبيدجان ونيروبي (دور الستة عشر)"
    },
    "datas": [
     "2026-10-21",
     "2026-11-29"
    ],
    "destaque": {
     "pt": "Patriots, do Sudão do Sul, Dar City, da Tanzânia, Al Ittihad, da Líbia, e JCA Kings, da Costa do Marfim, garantiram vaga na BAL 2027. Os Patriots venceram a final da Divisão Leste por 111 a 99, e o Al Ittihad, a da Oeste, por 92 a 80.",
     "fr": "Les Patriots (Soudan du Sud), Dar City (Tanzanie), Al Ittihad (Libye) et les JCA Kings (Côte d'Ivoire) ont validé leur place pour la BAL 2027. Les Patriots ont remporté la finale de la Division Est 111-99 et Al Ittihad celle de l'Ouest 92-80.",
     "en": "South Sudan's Patriots, Tanzania's Dar City, Libya's Al Ittihad and Côte d'Ivoire's JCA Kings secured places in the 2027 BAL. The Patriots won the East Division final 111-99 and Al Ittihad took the West final 92-80.",
     "ar": "ضمنت فرق باتريوتس من جنوب السودان ودار سيتي من تنزانيا والاتحاد من ليبيا وجي سي إيه كينغز من كوت ديفوار مقاعدها في دوري 2027. وفاز باتريوتس بنهائي القسم الشرقي 111-99 والاتحاد بنهائي القسم الغربي 92-80."
    },
    "mundial": {
     "codes": [
      "Patriots",
      "Dar City",
      "Al Ittihad",
      "JCA Kings"
     ],
     "texto": {
      "pt": "Classificados para a BAL 2027",
      "fr": "Qualifiés pour la BAL 2027",
      "en": "Qualified for the 2027 BAL",
      "ar": "المتأهلون إلى دوري 2027"
     }
    },
    "fases": [
     {
      "titulo": {
       "pt": "Elite 16, fase de grupos",
       "fr": "Elite 16, phase de groupes",
       "en": "Elite 16, group phase",
       "ar": "دور الستة عشر، المجموعات"
      },
      "tabela": [
       {
        "grupo": {
         "pt": "Oeste, grupo A",
         "fr": "Ouest, groupe A",
         "en": "West, group A",
         "ar": "القسم الغربي، المجموعة أ"
        },
        "linhas": [
         [
          1,
          "JCA Kings",
          3,
          3,
          null,
          0,
          33,
          6
         ],
         [
          2,
          "Stade Malien",
          3,
          2,
          null,
          1,
          6,
          5
         ],
         [
          3,
          "BC Avenir du Rail",
          3,
          1,
          null,
          2,
          -1,
          4
         ],
         [
          4,
          "Spintex Knights",
          3,
          0,
          null,
          3,
          -38,
          3
         ]
        ]
       },
       {
        "grupo": {
         "pt": "Oeste, grupo B",
         "fr": "Ouest, groupe B",
         "en": "West, group B",
         "ar": "القسم الغربي، المجموعة ب"
        },
        "linhas": [
         [
          1,
          "Al Ittihad",
          3,
          3,
          null,
          0,
          70,
          6
         ],
         [
          2,
          "Nadi Basket Staoueli",
          3,
          2,
          null,
          1,
          -3,
          5
         ],
         [
          3,
          "Espoir Basket Club",
          3,
          1,
          null,
          2,
          -26,
          4
         ],
         [
          4,
          "Nabaya Sofas",
          3,
          0,
          null,
          3,
          -41,
          3
         ]
        ]
       },
       {
        "grupo": {
         "pt": "Leste, grupo A",
         "fr": "Est, groupe A",
         "en": "East, group A",
         "ar": "القسم الشرقي، المجموعة أ"
        },
        "linhas": [
         [
          1,
          "Patriots",
          3,
          3,
          null,
          0,
          14,
          6
         ],
         [
          2,
          "Munali Suns",
          3,
          2,
          null,
          1,
          16,
          5
         ],
         [
          3,
          "Nairobi City Thunder",
          3,
          1,
          null,
          2,
          -18,
          4
         ],
         [
          4,
          "Urunani",
          3,
          0,
          null,
          3,
          -12,
          3
         ]
        ]
       },
       {
        "grupo": {
         "pt": "Leste, grupo B",
         "fr": "Est, groupe B",
         "en": "East, group B",
         "ar": "القسم الشرقي، المجموعة ب"
        },
        "linhas": [
         [
          1,
          "Dar City",
          3,
          3,
          null,
          0,
          55,
          6
         ],
         [
          2,
          "Namuwongo Blazers",
          3,
          2,
          null,
          1,
          33,
          5
         ],
         [
          3,
          "Ferroviário da Beira",
          3,
          1,
          null,
          2,
          -17,
          4
         ],
         [
          4,
          "Dolphins",
          3,
          0,
          null,
          3,
          -71,
          3
         ]
        ]
       }
      ]
     }
    ],
    "mata": [
     {
      "fase": {
       "pt": "Final (Oeste)",
       "fr": "Finale (Ouest)",
       "en": "Final (West)",
       "ar": "النهائي (القسم الغربي)"
      },
      "jogos": [
       {
        "d": "2026-11-15T19:00:00",
        "c": "JCA Kings",
        "f": "Al Ittihad",
        "gc": 80,
        "gf": 92
       }
      ]
     },
     {
      "fase": {
       "pt": "Final (Leste)",
       "fr": "Finale (Est)",
       "en": "Final (East)",
       "ar": "النهائي (القسم الشرقي)"
      },
      "jogos": [
       {
        "d": "2026-11-29T18:00:00",
        "c": "Patriots",
        "f": "Dar City",
        "gc": 111,
        "gf": 99
       }
      ]
     },
     {
      "fase": {
       "pt": "Disputa do 3º lugar (Oeste)",
       "fr": "Match pour la 3e place (Ouest)",
       "en": "Third-place game (West)",
       "ar": "مباراة المركز الثالث (القسم الغربي)"
      },
      "jogos": [
       {
        "d": "2026-11-15T16:30:00",
        "c": "Nadi Basket Staoueli",
        "f": "Stade Malien",
        "gc": 60,
        "gf": 82
       }
      ]
     },
     {
      "fase": {
       "pt": "Disputa do 3º lugar (Leste)",
       "fr": "Match pour la 3e place (Est)",
       "en": "Third-place game (East)",
       "ar": "مباراة المركز الثالث (القسم الشرقي)"
      },
      "jogos": [
       {
        "d": "2026-11-29T15:30:00",
        "c": "Namuwongo Blazers",
        "f": "Munali Suns",
        "gc": 94,
        "gf": 83
       }
      ]
     },
     {
      "fase": {
       "pt": "Semifinais (Oeste)",
       "fr": "Demi-finales (Ouest)",
       "en": "Semi-finals (West)",
       "ar": "نصف النهائي (القسم الغربي)"
      },
      "jogos": [
       {
        "d": "2026-11-14T16:30:00",
        "c": "Al Ittihad",
        "f": "Stade Malien",
        "gc": 90,
        "gf": 71
       },
       {
        "d": "2026-11-14T19:00:00",
        "c": "JCA Kings",
        "f": "Nadi Basket Staoueli",
        "gc": 76,
        "gf": 63
       }
      ]
     },
     {
      "fase": {
       "pt": "Semifinais (Leste)",
       "fr": "Demi-finales (Est)",
       "en": "Semi-finals (East)",
       "ar": "نصف النهائي (القسم الشرقي)"
      },
      "jogos": [
       {
        "d": "2026-11-28T15:30:00",
        "c": "Dar City",
        "f": "Munali Suns",
        "gc": 102,
        "gf": 99
       },
       {
        "d": "2026-11-28T18:00:00",
        "c": "Patriots",
        "f": "Namuwongo Blazers",
        "gc": 98,
        "gf": 80
       }
      ]
     }
    ],
    "paises": {
     "Patriots": "SSD",
     "Dar City": "TAN",
     "Al Ittihad": "LBA",
     "JCA Kings": "CIV",
     "Stade Malien": "MLI",
     "Nadi Basket Staoueli": "ALG",
     "Spintex Knights": "GHA",
     "Nabaya Sofas": "GUI",
     "BC Avenir du Rail": "CGO",
     "Espoir Basket Club": "GAB",
     "Nairobi City Thunder": "KEN",
     "Urunani": "BDI",
     "Munali Suns": "ZAM",
     "Namuwongo Blazers": "UGA",
     "Ferroviário da Beira": "MOZ",
     "Dolphins": "BOT"
    },
    "escudos": {
     "Stade Malien": "MLI:Stade Malien",
     "Ferroviário da Beira": "MOZ:Ferroviário da Beira"
    },
    "fontes": [
     [
      "FIBA (jogos)",
      "https://www.fiba.basketball/en/events/fiba-africa-champions-clubs-road-to-bal-2027/games"
     ],
     [
      "FIBA (classificados)",
      "https://www.fiba.basketball/en/news/fiba-confirm-the-four-automatic-tickets-for-the-2027-bal"
     ],
     [
      "Citizen Digital",
      "https://citizen.digital/article/patriots-crowned-2027-road-to-bal-east-division-champions-n394823"
     ]
    ],
    "mataTodas": true
   },
   {
    "slug": "afrobasket-2025",
    "genero": "masc",
    "pais": "AFR",
    "tipo": "selecoes",
    "status": "encerrada",
    "nome": {
     "pt": "AfroBasket 2025",
     "fr": "AfroBasket 2025",
     "en": "FIBA AfroBasket 2025",
     "ar": "البطولة الأفريقية لكرة السلة 2025"
    },
    "temporada": "2025",
    "local": {
     "pt": "Angola",
     "fr": "Angola",
     "en": "Angola",
     "ar": "أنغولا"
    },
    "datas": [
     "2025-08-12",
     "2025-08-24"
    ],
    "podio": [
     "ANG",
     "MLI",
     "SEN"
    ],
    "destaque": {
     "pt": "Angola ganhou o 12º título, recorde na competição, com 70 a 43 sobre o Mali na final, em Luanda. Foi o primeiro título angolano desde 2013, com seis vitórias em seis jogos.",
     "fr": "L'Angola a remporté son 12e titre, record de la compétition, en battant le Mali 70-43 en finale à Luanda. C'est son premier sacre depuis 2013, avec six victoires en six matchs.",
     "en": "Angola won a record 12th title, beating Mali 70-43 in the final in Luanda. It was their first title since 2013, with six wins from six games.",
     "ar": "أحرزت أنغولا لقبها الثاني عشر، وهو رقم قياسي، بفوزها على مالي 70-43 في النهائي بلواندا. وهو أول لقب لها منذ 2013، بستة انتصارات في ست مباريات."
    },
    "mata": [
     {
      "fase": {
       "pt": "Final",
       "fr": "Finale",
       "en": "Final",
       "ar": "النهائي"
      },
      "jogos": [
       {
        "d": "2025-08-24",
        "c": "ANG",
        "f": "MLI",
        "gc": 70,
        "gf": 43
       }
      ]
     },
     {
      "fase": {
       "pt": "Disputa do 3º lugar",
       "fr": "Match pour la 3e place",
       "en": "Third-place game",
       "ar": "مباراة المركز الثالث"
      },
      "jogos": [
       {
        "d": "2025-08-24",
        "c": "SEN",
        "f": "CMR",
        "gc": 98,
        "gf": 72
       }
      ]
     }
    ],
    "classificacao": [
     "ANG",
     "MLI",
     "SEN",
     "CMR",
     "NGA",
     "EGY",
     "CIV",
     "CPV",
     "GUI",
     "SSD",
     "COD",
     "TUN",
     "RWA",
     "MAD",
     "UGA",
     "LBA"
    ],
    "premios": [
     [
      {
       "pt": "Melhor jogador (MVP)",
       "fr": "Meilleur joueur (MVP)",
       "en": "Most Valuable Player",
       "ar": "أفضل لاعب"
      },
      "Childe Dundão",
      "ANG"
     ],
     [
      {
       "pt": "Cestinha",
       "fr": "Meilleur marqueur",
       "en": "Top scorer",
       "ar": "الهداف"
      },
      "Brancou Badio",
      "SEN"
     ],
     [
      {
       "pt": "Seleção do torneio",
       "fr": "Équipe type",
       "en": "All-Tournament Team",
       "ar": "التشكيلة المثالية"
      },
      "Childe Dundão, Bruno Fernando, Mahamane Coulibaly, Aliou Diarra, Brancou Badio",
      ""
     ]
    ],
    "fontes": [
     [
      "FIBA",
      "https://www.fiba.basketball/en/news/angola-are-the-2025-fiba-afrobasket-champions"
     ],
     [
      "Wikipedia",
      "https://en.wikipedia.org/wiki/FIBA_AfroBasket_2025"
     ]
    ],
    "mataTodas": true
   },
   {
    "slug": "wbla-2026",
    "genero": "fem",
    "pais": "AFR",
    "tipo": "clubes",
    "status": "encerrada",
    "nome": {
     "pt": "Liga Africana de Basquete Feminino 2026 (WBLA)",
     "fr": "Ligue africaine de basket féminin 2026 (WBLA)",
     "en": "Women's Basketball League Africa 2026",
     "ar": "دوري كرة السلة الأفريقي للسيدات 2026"
    },
    "temporada": "2026",
    "local": {
     "pt": "Cairo, Egito",
     "fr": "Le Caire, Égypte",
     "en": "Cairo, Egypt",
     "ar": "القاهرة، مصر"
    },
    "datas": [
     "2026-12-11",
     "2026-12-20"
    ],
    "podio": [
     "Al Ahly",
     "Ferroviário de Maputo",
     "REG"
    ],
    "destaque": {
     "pt": "O Al Ahly, dono da casa, ganhou o segundo título seguido: 111 a 82 sobre o Ferroviário de Maputo na final. O REG, de Ruanda, ficou com o bronze ao vencer o FAP, de Camarões, por 90 a 72.",
     "fr": "Al Ahly, à domicile, a remporté son deuxième titre d'affilée : 111-82 contre Ferroviário de Maputo en finale. Le REG (Rwanda) a pris le bronze en battant le FAP (Cameroun) 90-72.",
     "en": "Hosts Al Ahly won their second straight title, beating Ferroviário de Maputo 111-82 in the final. Rwanda's REG took bronze by beating Cameroon's FAP 90-72.",
     "ar": "أحرز الأهلي، صاحب الأرض، لقبه الثاني على التوالي بفوزه على فيروفياريو دي مابوتو 111-82 في النهائي. ونال ريغ الرواندي البرونزية بفوزه على فاب الكاميروني 90-72."
    },
    "fases": [
     {
      "titulo": {
       "pt": "Fase de grupos",
       "fr": "Phase de groupes",
       "en": "Group phase",
       "ar": "دور المجموعات"
      },
      "tabela": [
       {
        "grupo": {
         "pt": "Grupo A",
         "fr": "Groupe A",
         "en": "Group A",
         "ar": "المجموعة أ"
        },
        "linhas": [
         [
          1,
          "Al Ahly",
          2,
          2,
          null,
          0,
          46,
          4
         ],
         [
          2,
          "FBA",
          2,
          1,
          null,
          1,
          -2,
          3
         ],
         [
          3,
          "CNSS",
          2,
          0,
          null,
          2,
          -44,
          2
         ]
        ]
       },
       {
        "grupo": {
         "pt": "Grupo B",
         "fr": "Groupe B",
         "en": "Group B",
         "ar": "المجموعة ب"
        },
        "linhas": [
         [
          1,
          "REG",
          3,
          3,
          null,
          0,
          115,
          6
         ],
         [
          2,
          "Ferroviário de Maputo",
          3,
          2,
          null,
          1,
          41,
          5
         ],
         [
          3,
          "KPA",
          3,
          1,
          null,
          2,
          -22,
          4
         ],
         [
          4,
          "Fireball",
          3,
          0,
          null,
          3,
          -134,
          3
         ]
        ]
       },
       {
        "grupo": {
         "pt": "Grupo C",
         "fr": "Groupe C",
         "en": "Group C",
         "ar": "المجموعة ج"
        },
        "linhas": [
         [
          1,
          "APR",
          3,
          3,
          null,
          0,
          60,
          6
         ],
         [
          2,
          "FAP",
          3,
          1,
          null,
          2,
          20,
          4
         ],
         [
          3,
          "Primeiro de Agosto",
          3,
          1,
          null,
          2,
          -20,
          4
         ],
         [
          4,
          "MFM",
          3,
          1,
          null,
          2,
          -60,
          4
         ]
        ]
       }
      ]
     }
    ],
    "notaFases": {
     "pt": "Vitória vale 2 pontos e derrota 1. O Bravehearts, sorteado no grupo A, não disputou o torneio, e a classificação final da FIBA tem 11 clubes.",
     "fr": "Victoire 2 points, défaite 1. Bravehearts, tiré dans le groupe A, n'a pas disputé le tournoi ; le classement final de la FIBA compte 11 clubs.",
     "en": "A win is worth 2 points and a defeat 1. Bravehearts, drawn in Group A, did not take part, and FIBA's final standings list 11 clubs.",
     "ar": "الفوز بنقطتين والخسارة بنقطة. لم يشارك فريق بريفهارتس الذي وقع في المجموعة الأولى، ويضم الترتيب النهائي للاتحاد الدولي 11 ناديًا."
    },
    "classificacao": [
     "Al Ahly",
     "Ferroviário de Maputo",
     "REG",
     "FAP",
     "CNSS",
     "Primeiro de Agosto",
     "FBA",
     "APR",
     "KPA",
     "MFM",
     "Fireball"
    ],
    "mata": [
     {
      "fase": {
       "pt": "Final",
       "fr": "Finale",
       "en": "Final",
       "ar": "النهائي"
      },
      "jogos": [
       {
        "d": "2026-12-20T20:00:00",
        "c": "Ferroviário de Maputo",
        "f": "Al Ahly",
        "gc": 82,
        "gf": 111
       }
      ],
      "classif": false
     },
     {
      "fase": {
       "pt": "Disputa do 3º lugar",
       "fr": "Match pour la 3e place",
       "en": "Third-place game",
       "ar": "مباراة المركز الثالث"
      },
      "jogos": [
       {
        "d": "2026-12-20T17:30:00",
        "c": "REG",
        "f": "FAP",
        "gc": 90,
        "gf": 72
       }
      ],
      "classif": false
     },
     {
      "fase": {
       "pt": "Semifinais",
       "fr": "Demi-finales",
       "en": "Semi-finals",
       "ar": "نصف النهائي"
      },
      "jogos": [
       {
        "d": "2026-12-19T17:30:00",
        "c": "REG",
        "f": "Ferroviário de Maputo",
        "gc": 87,
        "gf": 93
       },
       {
        "d": "2026-12-19T20:00:00",
        "c": "Al Ahly",
        "f": "FAP",
        "gc": 108,
        "gf": 68
       }
      ],
      "classif": false
     },
     {
      "fase": {
       "pt": "Quartas de final",
       "fr": "Quarts de finale",
       "en": "Quarter-finals",
       "ar": "ربع النهائي"
      },
      "jogos": [
       {
        "d": "2026-12-18T12:30:00",
        "c": "REG",
        "f": "CNSS",
        "gc": 70,
        "gf": 60
       },
       {
        "d": "2026-12-18T15:00:00",
        "c": "APR",
        "f": "FAP",
        "gc": 58,
        "gf": 86
       },
       {
        "d": "2026-12-18T17:30:00",
        "c": "FBA",
        "f": "Ferroviário de Maputo",
        "gc": 68,
        "gf": 70
       },
       {
        "d": "2026-12-18T20:00:00",
        "c": "Al Ahly",
        "f": "Primeiro de Agosto",
        "gc": 92,
        "gf": 53
       }
      ],
      "classif": false
     },
     {
      "fase": {
       "pt": "Disputa do 5º lugar",
       "fr": "Match pour la 5e place",
       "en": "Fifth-place game",
       "ar": "مباراة المركز الخامس"
      },
      "jogos": [
       {
        "d": "2026-12-20T15:00:00",
        "c": "CNSS",
        "f": "Primeiro de Agosto",
        "gc": 58,
        "gf": 44
       }
      ],
      "classif": true
     },
     {
      "fase": {
       "pt": "Disputa do 7º lugar",
       "fr": "Match pour la 7e place",
       "en": "Seventh-place game",
       "ar": "مباراة المركز السابع"
      },
      "jogos": [
       {
        "d": "2026-12-20T12:30:00",
        "c": "FBA",
        "f": "APR",
        "gc": 60,
        "gf": 56
       }
      ],
      "classif": true
     },
     {
      "fase": {
       "pt": "Classificação do 5º ao 8º lugar",
       "fr": "Classement 5e-8e place",
       "en": "5th-8th place games",
       "ar": "تحديد المراكز 5-8"
      },
      "jogos": [
       {
        "d": "2026-12-19T12:30:00",
        "c": "CNSS",
        "f": "FBA",
        "gc": 59,
        "gf": 48
       },
       {
        "d": "2026-12-19T15:00:00",
        "c": "Primeiro de Agosto",
        "f": "APR",
        "gc": 47,
        "gf": 45
       }
      ],
      "classif": true
     },
     {
      "fase": {
       "pt": "Disputa do 9º lugar",
       "fr": "Match pour la 9e place",
       "en": "Ninth-place game",
       "ar": "مباراة المركز التاسع"
      },
      "jogos": [
       {
        "d": "2026-12-17T12:30:00",
        "c": "KPA",
        "f": "MFM",
        "gc": 69,
        "gf": 59
       }
      ],
      "classif": true
     }
    ],
    "paises": {
     "Al Ahly": "EGY",
     "Ferroviário de Maputo": "MOZ",
     "REG": "RWA",
     "FAP": "CMR",
     "CNSS": "COD",
     "MFM": "NGA",
     "APR": "RWA",
     "Primeiro de Agosto": "ANG",
     "KPA": "KEN"
    },
    "escudos": {
     "Al Ahly": "EGY:Al Ahly",
     "Ferroviário de Maputo": "MOZ:Ferroviário de Maputo",
     "APR": "RWA:APR FC",
     "Primeiro de Agosto": "ANG:Primeiro de Agosto"
    },
    "fontes": [
     [
      "FIBA (jogos)",
      "https://www.fiba.basketball/en/events/fiba-womens-basketball-league-africa-2026/games"
     ],
     [
      "The New Times",
      "https://www.newtimes.co.rw/article/41357/sports/basketball/al-ahly-retain-wbla-title-after-blowout-win-over-ferroviario"
     ],
     [
      "allAfrica",
      "https://allafrica.com/stories/202612210464.html"
     ]
    ],
    "mataTodas": true
   },
   {
    "slug": "afrobasket-feminino-2025",
    "genero": "fem",
    "pais": "AFR",
    "tipo": "selecoes",
    "status": "encerrada",
    "nome": {
     "pt": "AfroBasket feminino 2025",
     "fr": "AfroBasket féminin 2025",
     "en": "FIBA Women's AfroBasket 2025",
     "ar": "البطولة الأفريقية لكرة السلة للسيدات 2025"
    },
    "temporada": "2025",
    "local": {
     "pt": "Abidjan, Costa do Marfim",
     "fr": "Abidjan, Côte d'Ivoire",
     "en": "Abidjan, Côte d'Ivoire",
     "ar": "أبيدجان، كوت ديفوار"
    },
    "datas": [
     "2025-07-26",
     "2025-08-03"
    ],
    "podio": [
     "NGA",
     "MLI",
     "SSD"
    ],
    "destaque": {
     "pt": "A Nigéria venceu o Mali por 78 a 64 na final e se tornou a primeira seleção a ganhar cinco títulos seguidos da competição. O Sudão do Sul, convidado, ganhou a primeira medalha ao bater o Senegal por 66 a 65.",
     "fr": "Le Nigeria a battu le Mali 78-64 en finale et devient la première sélection à remporter cinq titres d'affilée. Le Soudan du Sud, invité, a décroché sa première médaille en battant le Sénégal 66-65.",
     "en": "Nigeria beat Mali 78-64 in the final to become the first team to win five straight titles. Wild-card entrant South Sudan won their first medal by beating Senegal 66-65.",
     "ar": "فازت نيجيريا على مالي 78-64 في النهائي لتصبح أول منتخب يحرز خمسة ألقاب متتالية. ونال جنوب السودان، المشارك ببطاقة دعوة، أول ميدالية بفوزه على السنغال 66-65."
    },
    "mata": [
     {
      "fase": {
       "pt": "Final",
       "fr": "Finale",
       "en": "Final",
       "ar": "النهائي"
      },
      "jogos": [
       {
        "d": "2025-08-03",
        "c": "NGA",
        "f": "MLI",
        "gc": 78,
        "gf": 64
       }
      ]
     },
     {
      "fase": {
       "pt": "Disputa do 3º lugar",
       "fr": "Match pour la 3e place",
       "en": "Third-place game",
       "ar": "مباراة المركز الثالث"
      },
      "jogos": [
       {
        "d": "2025-08-03",
        "c": "SSD",
        "f": "SEN",
        "gc": 66,
        "gf": 65
       }
      ]
     }
    ],
    "classificacao": [
     "NGA",
     "MLI",
     "SSD",
     "SEN",
     "CMR",
     "MOZ",
     "CIV",
     "UGA",
     "EGY",
     "ANG",
     "RWA",
     "GUI"
    ],
    "premios": [
     [
      {
       "pt": "Melhor jogadora (MVP)",
       "fr": "Meilleure joueuse (MVP)",
       "en": "Most Valuable Player",
       "ar": "أفضل لاعبة"
      },
      "Amy Okonkwo",
      "NGA"
     ]
    ],
    "fontes": [
     [
      "FIBA",
      "https://www.fiba.basketball/en/news/nigeria-are-the-2025-womens-afrobasket-champions"
     ],
     [
      "The New Times",
      "https://www.newtimes.co.rw/article/28590/sports/basketball/nigeria-win-fifth-womens-afrobasket-title-in-a-row"
     ]
    ],
    "mataTodas": true
   },
   {
    "slug": "mundial-feminino-basquete-2026",
    "genero": "fem",
    "pais": "AFR",
    "tipo": "selecoes",
    "status": "encerrada",
    "nome": {
     "pt": "Mundial de basquete feminino 2026: as seleções africanas",
     "fr": "Coupe du monde féminine de basket 2026 : les sélections africaines",
     "en": "FIBA Women's Basketball World Cup 2026: the African teams",
     "ar": "كأس العالم لكرة السلة للسيدات 2026: المنتخبات الأفريقية"
    },
    "temporada": "2026",
    "local": {
     "pt": "Berlim, Alemanha",
     "fr": "Berlin, Allemagne",
     "en": "Berlin, Germany",
     "ar": "برلين، ألمانيا"
    },
    "datas": [
     "2026-09-04",
     "2026-09-13"
    ],
    "podio": [
     "USA",
     "FRA",
     "ESP"
    ],
    "destaque": {
     "pt": "O Mali venceu a Espanha por 82 a 73, a primeira vitória de uma seleção africana sobre uma europeia na história do Mundial feminino, mas caiu na primeira fase. A Nigéria perdeu os três jogos. Os Estados Unidos foram campeões ao bater a França por 97 a 79.",
     "fr": "Le Mali a battu l'Espagne 82-73, sa première victoire contre une sélection européenne, mais a été éliminé au premier tour. Le Nigeria a perdu ses trois matchs. Les États-Unis ont été sacrés en battant la France 97-79.",
     "en": "Mali beat Spain 82-73, their first win over a European team, but went out in the group phase. Nigeria lost all three games. The United States won the title by beating France 97-79.",
     "ar": "فازت مالي على إسبانيا 82-73، وهو أول فوز لها على منتخب أوروبي، لكنها خرجت من دور المجموعات. وخسرت نيجيريا مبارياتها الثلاث. وتوجت الولايات المتحدة باللقب بفوزها على فرنسا 97-79."
    },
    "fases": [
     {
      "titulo": {
       "pt": "Fase de grupos",
       "fr": "Phase de groupes",
       "en": "Group phase",
       "ar": "دور المجموعات"
      },
      "tabela": [
       {
        "grupo": {
         "pt": "Grupo A",
         "fr": "Groupe A",
         "en": "Group A",
         "ar": "المجموعة أ"
        },
        "linhas": [
         [
          1,
          "ESP",
          3,
          2,
          null,
          1,
          41,
          5
         ],
         [
          2,
          "GER",
          3,
          2,
          null,
          1,
          11,
          5
         ],
         [
          3,
          "JPN",
          3,
          1,
          null,
          2,
          -31,
          4
         ],
         [
          4,
          "MLI",
          3,
          1,
          null,
          2,
          -21,
          4
         ]
        ]
       },
       {
        "grupo": {
         "pt": "Grupo B",
         "fr": "Groupe B",
         "en": "Group B",
         "ar": "المجموعة ب"
        },
        "linhas": [
         [
          1,
          "FRA",
          3,
          3,
          null,
          0,
          127,
          6
         ],
         [
          2,
          "HUN",
          3,
          2,
          null,
          1,
          -33,
          5
         ],
         [
          3,
          "KOR",
          3,
          1,
          null,
          2,
          -17,
          4
         ],
         [
          4,
          "NGA",
          3,
          0,
          null,
          3,
          -77,
          3
         ]
        ]
       }
      ]
     }
    ],
    "notaFases": {
     "pt": "Vitória vale 2 pontos e derrota 1. Em caso de empate, vale o confronto direto.",
     "fr": "Victoire 2 points, défaite 1. En cas d'égalité, la confrontation directe départage.",
     "en": "A win is worth 2 points and a defeat 1. Ties are broken by head-to-head results.",
     "ar": "الفوز بنقطتين والخسارة بنقطة، وعند التساوي يُحتكم إلى المواجهات المباشرة."
    },
    "resultados": [
     {
      "d": "2026-09-07",
      "c": "GER",
      "f": "MLI",
      "gc": 83,
      "gf": 58
     },
     {
      "d": "2026-09-07",
      "c": "NGA",
      "f": "FRA",
      "gc": 56,
      "gf": 111
     },
     {
      "d": "2026-09-05",
      "c": "MLI",
      "f": "ESP",
      "gc": 82,
      "gf": 73
     },
     {
      "d": "2026-09-05",
      "c": "NGA",
      "f": "HUN",
      "gc": 67,
      "gf": 71
     },
     {
      "d": "2026-09-04",
      "c": "JPN",
      "f": "MLI",
      "gc": 102,
      "gf": 97
     },
     {
      "d": "2026-09-04",
      "c": "KOR",
      "f": "NGA",
      "gc": 99,
      "gf": 81
     }
    ],
    "fontes": [
     [
      "FIBA (jogos)",
      "https://www.fiba.basketball/en/events/fiba-womens-basketball-world-cup-2026/games"
     ],
     [
      "FIBA (Mali x Espanha)",
      "https://www.fiba.basketball/en/news/epic-upset-as-magical-mali-sink-spain"
     ],
     [
      "NBC Sports",
      "https://www.nbcsports.com/olympics/news/fiba-womens-basketball-world-cup-2026-full-game-schedule-start-times"
     ]
    ],
    "mataTodas": true
   },
   {
    "slug": "tunisia-pro-a-basquete-2026-27",
    "genero": "masc",
    "pais": "TUN",
    "tipo": "liga",
    "status": "andamento",
    "nome": {
     "pt": "Pro A da Tunísia 2026/27",
     "fr": "Pro A tunisienne 2026-2027",
     "en": "Tunisian Pro A 2026/27",
     "ar": "الدوري التونسي الممتاز لكرة السلة 2026/27"
    },
    "temporada": "2026/27",
    "fases": [
     {
      "titulo": {
       "pt": "Classificação após 20 rodadas",
       "fr": "Classement après 20 journées",
       "en": "Table after 20 rounds",
       "ar": "الترتيب بعد 20 جولة"
      },
      "tabela": [
       {
        "grupo": null,
        "linhas": [
         [
          1,
          "Club Africain",
          20,
          18,
          null,
          2,
          null,
          38
         ],
         [
          2,
          "US Monastir",
          20,
          18,
          null,
          2,
          null,
          38
         ],
         [
          3,
          "JS Kairouan",
          20,
          17,
          null,
          3,
          null,
          37
         ],
         [
          4,
          "DS Grombalia",
          20,
          14,
          null,
          6,
          null,
          34
         ],
         [
          5,
          "Étoile du Sahel",
          20,
          12,
          null,
          8,
          null,
          32
         ],
         [
          6,
          "ES Goulette",
          20,
          10,
          null,
          10,
          null,
          30
         ],
         [
          7,
          "JS El Menzah",
          20,
          8,
          null,
          12,
          null,
          28
         ],
         [
          8,
          "CS Sfaxien",
          20,
          8,
          null,
          12,
          null,
          28
         ],
         [
          9,
          "Stade Nabeulien",
          20,
          6,
          null,
          14,
          null,
          26
         ],
         [
          10,
          "ES Radès",
          20,
          6,
          null,
          14,
          null,
          26
         ],
         [
          11,
          "US Ansar",
          20,
          2,
          null,
          18,
          null,
          22
         ],
         [
          12,
          "CS Hammam-Sousse",
          20,
          1,
          null,
          19,
          null,
          21
         ]
        ]
       }
      ]
     }
    ],
    "notaFases": {
     "pt": "Vitória vale 2 pontos e derrota 1.",
     "fr": "Victoire 2 points, défaite 1.",
     "en": "A win is worth 2 points and a defeat 1.",
     "ar": "الفوز بنقطتين والخسارة بنقطة."
    },
    "resultados": [
     {
      "d": "2026-12-20",
      "c": "ES Radès",
      "f": "Club Africain",
      "gc": 59,
      "gf": 103
     },
     {
      "d": "2026-12-20",
      "c": "JS Kairouan",
      "f": "CS Hammam-Sousse",
      "gc": 85,
      "gf": 44
     },
     {
      "d": "2026-12-20",
      "c": "US Monastir",
      "f": "Stade Nabeulien",
      "gc": 91,
      "gf": 70
     },
     {
      "d": "2026-12-19",
      "c": "CS Sfaxien",
      "f": "US Ansar",
      "gc": 80,
      "gf": 68
     },
     {
      "d": "2026-12-19",
      "c": "DS Grombalia",
      "f": "ES Goulette",
      "gc": 73,
      "gf": 67
     },
     {
      "d": "2026-12-19",
      "c": "JS El Menzah",
      "f": "Étoile du Sahel",
      "gc": 86,
      "gf": 82
     }
    ],
    "proximos": [
     {
      "d": "2026-12-23T14:00:00Z",
      "c": "Club Africain",
      "f": "DS Grombalia"
     },
     {
      "d": "2026-12-23T16:00:00Z",
      "c": "ES Radès",
      "f": "Stade Nabeulien"
     },
     {
      "d": "2026-12-23T17:00:00Z",
      "c": "Étoile du Sahel",
      "f": "CS Hammam-Sousse"
     },
     {
      "d": "2026-12-23T17:00:00Z",
      "c": "JS El Menzah",
      "f": "US Monastir"
     },
     {
      "d": "2026-12-23T17:00:00Z",
      "c": "JS Kairouan",
      "f": "CS Sfaxien"
     },
     {
      "d": "2026-12-23T17:00:00Z",
      "c": "US Ansar",
      "f": "ES Goulette"
     }
    ],
    "escudos": {
     "Club Africain": "TUN:Club Africain",
     "US Monastir": "TUN:US Monastir",
     "CS Sfaxien": "TUN:CS Sfaxien",
     "Étoile du Sahel": "TUN:Etoile Sportive du Sahel"
    },
    "fontes": [
     [
      "La Presse",
      "https://www.lapresse.tn/2026/12/20/basketball-pro-a-le-club-africain-et-lus-monastir-en-tete-du-classement-apres-20-journees/"
     ],
     [
      "Afrobasket",
      "https://www.afrobasket.com/Tunisia/basketball-Pro-A.aspx"
     ],
     [
      "Sofascore",
      "https://www.sofascore.com/tournament/basketball/tunisia/tunisia-national-a-league/14574"
     ]
    ],
    "mataTodas": true
   }
  ]
 },
 "boxe": {
  "conferido": "2026-12-22",
  "competicoes": [
   {
    "slug": "campeoes-mundiais-africanos-boxe",
    "genero": "masc",
    "pais": "AFR",
    "tipo": "quadro",
    "descricao": {
     "pt": "Os boxeadores africanos com título mundial da WBA, do WBC, da IBF ou da WBO, como ganharam o cinturão e as próximas defesas.",
     "fr": "Les boxeurs africains détenteurs d'un titre mondial WBA, WBC, IBF ou WBO, comment ils l'ont gagné et leurs prochaines défenses.",
     "en": "African boxers holding a WBA, WBC, IBF or WBO world title, how they won their belts and their next defences.",
     "ar": "الملاكمون الأفارقة حاملو ألقاب العالم في WBA وWBC وIBF وWBO، وكيف أحرزوا أحزمتهم ودفاعاتهم المقبلة."
    },
    "nome": {
     "pt": "Campeões mundiais africanos de boxe",
     "fr": "Champions du monde africains de boxe",
     "en": "African world boxing champions",
     "ar": "أبطال العالم الأفارقة في الملاكمة"
    },
    "destaque": {
     "pt": "Boxeadores de países africanos com cinturão mundial de uma das quatro grandes entidades (WBA, WBC, IBF e WBO) em dezembro de 2026. Os dois são sul-africanos e campeões do WBC.",
     "fr": "Boxeurs de pays africains détenteurs d'une ceinture mondiale de l'une des quatre grandes organisations (WBA, WBC, IBF et WBO) en décembre 2026. Les deux sont sud-africains et champions WBC.",
     "en": "Boxers from African countries holding a world title from one of the four major bodies (WBA, WBC, IBF and WBO) as of December 2026. Both are South African WBC champions.",
     "ar": "ملاكمون من دول أفريقية يحملون لقبًا عالميًا من إحدى الهيئات الأربع الكبرى (WBA وWBC وIBF وWBO) حتى ديسمبر 2026، وكلاهما من جنوب أفريقيا ويحمل حزام WBC."
    },
    "quadros": [
     {
      "titulo": {
       "pt": "Campeões mundiais",
       "fr": "Champions du monde",
       "en": "World champions",
       "ar": "أبطال العالم"
      },
      "id": "campeoes",
      "cartao": 5,
      "cols": [
       {
        "pt": "Categoria",
        "fr": "Catégorie",
        "en": "Division",
        "ar": "الفئة"
       },
       {
        "pt": "Entidade",
        "fr": "Organisation",
        "en": "Body",
        "ar": "الهيئة"
       },
       {
        "pt": "Campeão",
        "fr": "Champion",
        "en": "Champion",
        "ar": "البطل"
       },
       {
        "pt": "País",
        "fr": "Pays",
        "en": "Country",
        "ar": "البلد"
       },
       {
        "pt": "Desde",
        "fr": "Depuis",
        "en": "Since",
        "ar": "منذ"
       },
       {
        "pt": "Como ganhou o título",
        "fr": "Comment il a gagné le titre",
        "en": "How the title was won",
        "ar": "كيف أحرز اللقب"
       }
      ],
      "num": [
       false,
       false,
       false,
       false,
       true,
       false
      ],
      "linhas": [
       [
        {
         "t": {
          "pt": "Mínimo (47,6 kg)",
          "fr": "Pailles (47,6 kg)",
          "en": "Minimumweight (47.6 kg)",
          "ar": "الوزن الأدنى (47.6 كغ)"
         }
        },
        "WBC",
        "Siyakholwa Kuse",
        {
         "sel": "RSA"
        },
        "16/05/2026",
        {
         "t": {
          "pt": "venceu o filipino Melvin Jerusalem por decisão unânime no Emperors Palace, em Kempton Park, mesmo caindo no 11º assalto",
          "fr": "victoire aux points (décision unanime) sur le Philippin Melvin Jerusalem à l'Emperors Palace de Kempton Park, malgré un knockdown au 11e round",
          "en": "beat the Philippines' Melvin Jerusalem by unanimous decision at Emperors Palace, Kempton Park, despite a knockdown in round 11",
          "ar": "فاز على الفلبيني ملفين جيروزاليم بقرار إجماعي في إمبرورز بالاس بكيمبتون بارك رغم سقوطه في الجولة الحادية عشرة"
         }
        }
       ],
       [
        {
         "t": {
          "pt": "Supermosca (52,2 kg)",
          "fr": "Super-mouches (52,2 kg)",
          "en": "Super flyweight (52.2 kg)",
          "ar": "وزن الذبابة الممتاز (52.2 كغ)"
         }
        },
        "WBC",
        "Ricardo Malajika",
        {
         "sel": "RSA"
        },
        "27/09/2026",
        {
         "t": {
          "pt": "título vago: venceu o japonês Tomoya Tsuboi por decisão dividida (116-112, 115-113 e 113-115) em Tóquio",
          "fr": "titre vacant : victoire sur le Japonais Tomoya Tsuboi par décision partagée (116-112, 115-113, 113-115) à Tokyo",
          "en": "vacant title: beat Japan's Tomoya Tsuboi by split decision (116-112, 115-113, 113-115) in Tokyo",
          "ar": "لقب شاغر: فاز على الياباني تومويا تسوبوي بقرار منقسم (116-112 و115-113 و113-115) في طوكيو"
         }
        }
       ]
      ],
      "nota": {
       "pt": "Kevin Lerena, também sul-africano, deixou o cinturão do WBC no peso ponte (bridgerweight) e agora mira um título no peso cruzador. Contamos só os títulos principais das quatro entidades; títulos interinos, regionais e da IBO ficam de fora.",
       "fr": "Kevin Lerena, lui aussi sud-africain, a abandonné sa ceinture WBC des bridgers et vise désormais un titre chez les lourds-légers. Seuls les titres principaux des quatre organisations sont comptés ; les titres intérimaires, régionaux et IBO ne le sont pas.",
       "en": "Fellow South African Kevin Lerena gave up his WBC bridgerweight belt and is now targeting a cruiserweight title. Only the four bodies' full world titles are counted; interim, regional and IBO belts are not.",
       "ar": "تخلى الجنوب أفريقي كيفن ليرينا عن حزام WBC في وزن بريدجر ويسعى الآن إلى لقب في الوزن الطراد. نحتسب الألقاب الرئيسية للهيئات الأربع فقط، دون الألقاب المؤقتة والإقليمية وألقاب IBO."
      }
     },
     {
      "titulo": {
       "pt": "Próximas defesas",
       "fr": "Prochaines défenses",
       "en": "Upcoming defences",
       "ar": "الدفاعات المقبلة"
      },
      "id": "proximas",
      "cols": [
       {
        "pt": "Data",
        "fr": "Date",
        "en": "Date",
        "ar": "التاريخ"
       },
       {
        "pt": "Campeão",
        "fr": "Champion",
        "en": "Champion",
        "ar": "البطل"
       },
       {
        "pt": "Adversário",
        "fr": "Adversaire",
        "en": "Opponent",
        "ar": "المنافس"
       },
       {
        "pt": "Local",
        "fr": "Lieu",
        "en": "Venue",
        "ar": "المكان"
       }
      ],
      "linhas": [
       [
        {
         "t": {
          "pt": "fevereiro de 2027",
          "fr": "février 2027",
          "en": "February 2027",
          "ar": "فبراير 2027"
         }
        },
        "Siyakholwa Kuse",
        {
         "t": {
          "pt": "a definir",
          "fr": "à déterminer",
          "en": "to be confirmed",
          "ar": "لم يحدد بعد"
         }
        },
        {
         "t": {
          "pt": "Emperors Palace, Kempton Park (África do Sul)",
          "fr": "Emperors Palace, Kempton Park (Afrique du Sud)",
          "en": "Emperors Palace, Kempton Park (South Africa)",
          "ar": "إمبرورز بالاس، كيمبتون بارك (جنوب أفريقيا)"
         }
        }
       ],
       [
        "20/03/2027",
        "Ricardo Malajika",
        {
         "t": {
          "pt": "Gohan Rodríguez García (México), campeão Silver do WBC",
          "fr": "Gohan Rodríguez García (Mexique), champion Silver WBC",
          "en": "Gohan Rodríguez García (Mexico), WBC Silver champion",
          "ar": "غوهان رودريغيز غارسيا (المكسيك)، بطل WBC الفضي"
         }
        },
        {
         "t": {
          "pt": "México",
          "fr": "Mexique",
          "en": "Mexico",
          "ar": "المكسيك"
         }
        }
       ]
      ],
      "nota": {
       "pt": "Datas e locais anunciados pelos promotores Rodney Berman e Golden Gloves e publicados pelo TimesLIVE.",
       "fr": "Dates et lieux annoncés par les promoteurs Rodney Berman et Golden Gloves et publiés par TimesLIVE.",
       "en": "Dates and venues announced by promoters Rodney Berman and Golden Gloves, as reported by TimesLIVE.",
       "ar": "مواعيد وأماكن أعلنها المروجان رودني بيرمان وغولدن غلوفز ونشرها موقع تايمز لايف."
      }
     }
    ],
    "fontes": [
     [
      "Wikipedia (campeões atuais)",
      "https://en.wikipedia.org/wiki/List_of_current_world_boxing_champions"
     ],
     [
      "TimesLIVE (Kuse)",
      "https://www.timeslive.co.za/sport/2026-05-16-siyakholwa-kuse-makes-history-as-he-conquers-jerusalem-to-win-wbc-crown/"
     ],
     [
      "Sowetan",
      "https://www.sowetan.co.za/sport/boxing/2026-05-17-kuse-wins-boxings-biggest-prize-the-iconic-wbc-belt/"
     ],
     [
      "TimesLIVE (Malajika)",
      "https://www.timeslive.co.za/sport/2026-09-27-ricardo-malajika-wins-wbc-crown-by-split-decision-in-tokyo/"
     ],
     [
      "Boxing Insider",
      "https://www.boxinginsider.com/2026/09/takuma-inoue-survives-knockdown-beats-tenshin-nasukawa-again-to-retain-wbc-bantamweight-title"
     ],
     [
      "TimesLIVE (próximas lutas)",
      "https://www.timeslive.co.za/sport/2026-12-10-malajika-to-defend-wbc-belt-against-garcia-in-mexico/"
     ],
     [
      "TimesLIVE (balanço de 2026)",
      "https://www.timeslive.co.za/sport/2026-12-19-boxing-wrap-sa-boxers-target-more-history-in-2027/"
     ]
    ]
   },
   {
    "slug": "campeas-mundiais-africanas-boxe",
    "genero": "fem",
    "pais": "AFR",
    "tipo": "quadro",
    "descricao": {
     "pt": "As boxeadoras ligadas a países africanos com título mundial da WBA, do WBC, da IBF ou da WBO e como ganharam o cinturão.",
     "fr": "Les boxeuses liées à des pays africains détentrices d'un titre mondial WBA, WBC, IBF ou WBO, et comment elles l'ont gagné.",
     "en": "Boxers with African ties holding a WBA, WBC, IBF or WBO world title, and how they won their belts.",
     "ar": "الملاكمات من أصول أفريقية حاملات ألقاب العالم في WBA وWBC وIBF وWBO، وكيف أحرزن أحزمتهن."
    },
    "nome": {
     "pt": "Campeãs mundiais africanas de boxe",
     "fr": "Championnes du monde africaines de boxe",
     "en": "African women's world boxing champions",
     "ar": "بطلات العالم الأفريقيات في الملاكمة"
    },
    "destaque": {
     "pt": "Boxeadoras ligadas a países africanos com cinturão mundial de uma das quatro grandes entidades (WBA, WBC, IBF e WBO) em dezembro de 2026.",
     "fr": "Boxeuses liées à des pays africains détentrices d'une ceinture mondiale de l'une des quatre grandes organisations (WBA, WBC, IBF et WBO) en décembre 2026.",
     "en": "Boxers with African ties holding a world title from one of the four major bodies (WBA, WBC, IBF and WBO) as of December 2026.",
     "ar": "ملاكمات من أصول أفريقية يحملن لقبًا عالميًا من إحدى الهيئات الأربع الكبرى (WBA وWBC وIBF وWBO) حتى ديسمبر 2026."
    },
    "quadros": [
     {
      "titulo": {
       "pt": "Campeãs mundiais",
       "fr": "Championnes du monde",
       "en": "World champions",
       "ar": "بطلات العالم"
      },
      "id": "campeas",
      "cartao": 5,
      "cols": [
       {
        "pt": "Categoria",
        "fr": "Catégorie",
        "en": "Division",
        "ar": "الفئة"
       },
       {
        "pt": "Entidade",
        "fr": "Organisation",
        "en": "Body",
        "ar": "الهيئة"
       },
       {
        "pt": "Campeã",
        "fr": "Championne",
        "en": "Champion",
        "ar": "البطلة"
       },
       {
        "pt": "País",
        "fr": "Pays",
        "en": "Country",
        "ar": "البلد"
       },
       {
        "pt": "Desde",
        "fr": "Depuis",
        "en": "Since",
        "ar": "منذ"
       },
       {
        "pt": "Como ganhou o título",
        "fr": "Comment elle a gagné le titre",
        "en": "How the title was won",
        "ar": "كيف أحرزت اللقب"
       }
      ],
      "num": [
       false,
       false,
       false,
       false,
       true,
       false
      ],
      "linhas": [
       [
        {
         "t": {
          "pt": "Superpena (59 kg)",
          "fr": "Super-plumes (59 kg)",
          "en": "Super featherweight (59 kg)",
          "ar": "وزن الريشة الممتاز (59 كغ)"
         }
        },
        "WBC",
        "Bernice Ferreira",
        {
         "sel": "RSA"
        },
        "15/08/2026",
        {
         "t": {
          "pt": "venceu a campeã canadense Caroline Veyre, desclassificada no 8º assalto por agarrar demais, em Atlanta (EUA)",
          "fr": "victoire sur la championne canadienne Caroline Veyre, disqualifiée au 8e round pour accrochages répétés, à Atlanta (États-Unis)",
          "en": "beat Canadian champion Caroline Veyre, disqualified in round 8 for excessive holding, in Atlanta (USA)",
          "ar": "فازت على البطلة الكندية كارولين فير التي استُبعدت في الجولة الثامنة بسبب الإمساك المفرط، في أتلانتا (الولايات المتحدة)"
         }
        }
       ],
       [
        {
         "t": {
          "pt": "Supergalo (55,3 kg)",
          "fr": "Super-coqs (55,3 kg)",
          "en": "Super bantamweight (55.3 kg)",
          "ar": "وزن الديك الممتاز (55.3 كغ)"
         }
        },
        "IBF e WBO",
        "Ramla Ali",
        {
         "sel": "SOM"
        },
        "08/11/2026",
        {
         "t": {
          "pt": "títulos vagos: venceu a americana Mikiah Kreps por decisão dividida em Arlington (EUA)",
          "fr": "titres vacants : victoire sur l'Américaine Mikiah Kreps par décision partagée à Arlington (États-Unis)",
          "en": "vacant titles: beat American Mikiah Kreps by split decision in Arlington (USA)",
          "ar": "لقبان شاغران: فازت على الأمريكية ميكايا كريبس بقرار منقسم في أرلينغتون (الولايات المتحدة)"
         }
        }
       ]
      ],
      "nota": {
       "pt": "Bernice Ferreira já era campeã da IBO na categoria e foi a primeira sul-africana campeã do WBC. A britânico-somali Ramla Ali nasceu em Mogadíscio e foi a primeira pugilista a defender a Somália numa Olimpíada, em Tóquio 2020; ela entrou no ringue com as bandeiras da Somália e do Reino Unido.",
       "fr": "Bernice Ferreira détenait déjà le titre IBO de la catégorie et est la première Sud-Africaine championne WBC. La Britanno-Somalienne Ramla Ali est née à Mogadiscio et a été la première boxeuse à représenter la Somalie aux Jeux olympiques, à Tokyo en 2020 ; elle est montée sur le ring derrière les drapeaux somalien et britannique.",
       "en": "Bernice Ferreira already held the IBO title in the division and became South Africa's first female WBC champion. British-Somali Ramla Ali was born in Mogadishu and became the first boxer to represent Somalia at the Olympics, in Tokyo 2020; she walked out behind the Somali and British flags.",
       "ar": "كانت برنيس فيريرا تحمل لقب IBO في الفئة نفسها، وأصبحت أول جنوب أفريقية تحرز لقب WBC. أما البريطانية الصومالية رملة علي فمولودة في مقديشو، وكانت أول ملاكمة تمثل الصومال في الألعاب الأولمبية، في طوكيو 2020، ودخلت الحلبة خلف علمي الصومال والمملكة المتحدة."
      }
     }
    ],
    "fontes": [
     [
      "Wikipedia (campeãs atuais)",
      "https://en.wikipedia.org/wiki/List_of_current_female_world_boxing_champions"
     ],
     [
      "TimesLIVE (Ferreira)",
      "https://www.timeslive.co.za/sport/2026-08-16-sas-bernice-ferreira-lifts-wbc-super-featherweight-title-on-dq-in-us/"
     ],
     [
      "The Citizen",
      "https://www.citizen.co.za/network-news/?p=1520324"
     ],
     [
      "Al Jazeera (Ramla Ali)",
      "https://www.aljazeera.com/sports/2026/11/9/british-somali-boxer-ramla-ali-defeats-mikiah-kreps-for-first-%e2%81%a0%e2%81%a0world-title"
     ],
     [
      "Dawan Africa",
      "https://www.dawan.africa/news/somali-british-boxer-ramla-ali-wins-first-world-title-with-decision-over-kreps"
     ],
     [
      "BellaNaija",
      "https://www.bellanaija.com/2026/11/ramla-ali-wins-ibf-wbo-super-bantamweight-world-titles/"
     ],
     [
      "Wikipedia (Ramla Ali)",
      "https://en.wikipedia.org/wiki/Ramla_Ali"
     ]
    ]
   }
  ]
 },
 "tenis": {
  "conferido": "2026-12-22",
  "competicoes": [
   {
    "slug": "ranking-africano-atp",
    "genero": "masc",
    "pais": "AFR",
    "tipo": "quadro",
    "nome": {
     "pt": "Ranking africano da ATP",
     "fr": "Classement africain ATP",
     "en": "African ATP ranking",
     "ar": "ترتيب الأفارقة في تصنيف ATP"
    },
    "descricao": {
     "pt": "Os dez tenistas africanos mais bem colocados no ranking de simples da ATP.",
     "fr": "Les dix joueurs africains les mieux classés au classement ATP en simple.",
     "en": "The ten highest-ranked African men in the ATP singles ranking.",
     "ar": "أفضل عشرة لاعبين أفارقة في تصنيف ATP للفردي."
    },
    "destaque": {
     "pt": "Lloyd Harris, da África do Sul, é o africano mais bem colocado no ranking de simples da ATP, em 105º lugar. Nenhum africano está entre os cem primeiros.",
     "fr": "Le Sud-Africain Lloyd Harris est l'Africain le mieux classé au classement ATP en simple, 105e. Aucun Africain ne figure dans le top 100.",
     "en": "South Africa's Lloyd Harris is the highest-ranked African man in the ATP singles ranking, at No. 105. No African man is in the top 100.",
     "ar": "الجنوب أفريقي لويد هاريس أفضل لاعب أفريقي في تصنيف ATP للفردي في المركز 105، ولا يوجد أي أفريقي بين المئة الأوائل."
    },
    "quadros": [
     {
      "titulo": {
       "pt": "Os 10 africanos mais bem colocados",
       "fr": "Les 10 Africains les mieux classés",
       "en": "Top 10 African men",
       "ar": "أفضل 10 لاعبين أفارقة"
      },
      "id": "ranking",
      "cols": [
       {
        "pt": "#",
        "fr": "#",
        "en": "#",
        "ar": "#"
       },
       {
        "pt": "Ranking ATP",
        "fr": "Rang ATP",
        "en": "ATP rank",
        "ar": "تصنيف ATP"
       },
       {
        "pt": "Jogador",
        "fr": "Joueur",
        "en": "Player",
        "ar": "اللاعب"
       },
       {
        "pt": "País",
        "fr": "Pays",
        "en": "Country",
        "ar": "البلد"
       },
       {
        "pt": "Idade",
        "fr": "Âge",
        "en": "Age",
        "ar": "العمر"
       },
       {
        "pt": "Pontos",
        "fr": "Points",
        "en": "Points",
        "ar": "النقاط"
       }
      ],
      "num": [
       true,
       true,
       false,
       false,
       true,
       true
      ],
      "cartao": 4,
      "linhas": [
       [
        1,
        105,
        "Lloyd Harris",
        {
         "sel": "RSA"
        },
        29,
        579
       ],
       [
        2,
        249,
        "Philip Henning",
        {
         "sel": "RSA"
        },
        26,
        238
       ],
       [
        3,
        359,
        "Moez Echargui",
        {
         "sel": "TUN"
        },
        33,
        151
       ],
       [
        4,
        368,
        "Eliakim Coulibaly",
        {
         "sel": "CIV"
        },
        24,
        147
       ],
       [
        5,
        378,
        "Aziz Dougaz",
        {
         "sel": "TUN"
        },
        29,
        140
       ],
       [
        6,
        452,
        "Karim Bennani",
        {
         "sel": "MAR"
        },
        19,
        109
       ],
       [
        7,
        469,
        "Aziz Ouakaa",
        {
         "sel": "TUN"
        },
        27,
        103
       ],
       [
        8,
        562,
        "Yassine Dlimi",
        {
         "sel": "MAR"
        },
        23,
        75
       ],
       [
        9,
        568,
        "Alec Beckley",
        {
         "sel": "RSA"
        },
        25,
        74
       ],
       [
        10,
        573,
        "Fares Zakaria",
        {
         "sel": "EGY"
        },
        25,
        73
       ]
      ],
      "nota": {
       "pt": "Ranking de simples da ATP de 21 de dezembro de 2026. A coluna # é a posição entre os africanos; idade em 22 de dezembro.",
       "fr": "Classement ATP en simple du 21 décembre 2026. La colonne # donne le rang parmi les Africains ; âge au 22 décembre.",
       "en": "ATP singles ranking of 21 December 2026. The # column is the position among African players; age as of 22 December.",
       "ar": "تصنيف ATP للفردي في 21 ديسمبر 2026. العمود # هو الترتيب بين الأفارقة، والعمر في 22 ديسمبر."
      }
     }
    ],
    "fontes": [
     [
      "ATP (ranking de simples)",
      "https://www.atptour.com/en/rankings/singles?rankRange=0-1000"
     ]
    ]
   },
   {
    "slug": "ranking-africano-wta",
    "genero": "fem",
    "pais": "AFR",
    "tipo": "quadro",
    "nome": {
     "pt": "Ranking africano da WTA",
     "fr": "Classement africain WTA",
     "en": "African WTA ranking",
     "ar": "ترتيب الأفريقيات في تصنيف WTA"
    },
    "descricao": {
     "pt": "As dez tenistas africanas mais bem colocadas no ranking de simples da WTA.",
     "fr": "Les dix joueuses africaines les mieux classées au classement WTA en simple.",
     "en": "The ten highest-ranked African women in the WTA singles ranking.",
     "ar": "أفضل عشر لاعبات أفريقيات في تصنيف WTA للفردي."
    },
    "destaque": {
     "pt": "Mayar Sherif, do Egito, é a africana mais bem colocada, em 75º lugar. Em 20 de julho ela ganhou o WTA 250 de Iasi, na Romênia, o segundo título da carreira, quando Paula Badosa abandonou a final (6-4 e 4-0). Ons Jabeur, da Tunísia, ex-número 2 do mundo, não joga desde julho de 2025: teve o primeiro filho em abril e planeja voltar em 2027.",
     "fr": "L'Égyptienne Mayar Sherif est l'Africaine la mieux classée, 75e. Le 20 juillet, elle a remporté le WTA 250 de Iasi (Roumanie), deuxième titre de sa carrière, après l'abandon de Paula Badosa en finale (6-4, 4-0). La Tunisienne Ons Jabeur, ancienne n° 2 mondiale, n'a plus joué depuis juillet 2025 : elle a eu son premier enfant en avril et prévoit de revenir en 2027.",
     "en": "Egypt's Mayar Sherif is the highest-ranked African woman, at No. 75. On 20 July she won the WTA 250 in Iasi, Romania, her second career title, when Paula Badosa retired in the final (6-4, 4-0). Tunisia's Ons Jabeur, a former world No. 2, has not played since July 2025: she had her first child in April and plans to return in 2027.",
     "ar": "المصرية ميار شريف أفضل لاعبة أفريقية في المركز 75، وقد أحرزت في 20 يوليو لقب بطولة ياش (WTA 250) في رومانيا، ثاني ألقابها، بعد انسحاب باولا بادوسا في النهائي (6-4 و4-0). أما التونسية أنس جابر، المصنفة الثانية عالميًا سابقًا، فلم تلعب منذ يوليو 2025، إذ رُزقت بطفلها الأول في أبريل وتخطط للعودة في 2027."
    },
    "quadros": [
     {
      "titulo": {
       "pt": "As 10 africanas mais bem colocadas",
       "fr": "Les 10 Africaines les mieux classées",
       "en": "Top 10 African women",
       "ar": "أفضل 10 لاعبات أفريقيات"
      },
      "id": "ranking",
      "cols": [
       {
        "pt": "#",
        "fr": "#",
        "en": "#",
        "ar": "#"
       },
       {
        "pt": "Ranking WTA",
        "fr": "Rang WTA",
        "en": "WTA rank",
        "ar": "تصنيف WTA"
       },
       {
        "pt": "Jogadora",
        "fr": "Joueuse",
        "en": "Player",
        "ar": "اللاعبة"
       },
       {
        "pt": "País",
        "fr": "Pays",
        "en": "Country",
        "ar": "البلد"
       },
       {
        "pt": "Idade",
        "fr": "Âge",
        "en": "Age",
        "ar": "العمر"
       },
       {
        "pt": "Pontos",
        "fr": "Points",
        "en": "Points",
        "ar": "النقاط"
       }
      ],
      "num": [
       true,
       true,
       false,
       false,
       true,
       true
      ],
      "cartao": 4,
      "linhas": [
       [
        1,
        75,
        "Mayar Sherif",
        {
         "sel": "EGY"
        },
        30,
        911
       ],
       [
        2,
        250,
        "Yasmine Kabbaj",
        {
         "sel": "MAR"
        },
        22,
        313
       ],
       [
        3,
        371,
        "Sada Nahimana",
        {
         "sel": "BDI"
        },
        25,
        174
       ],
       [
        4,
        412,
        "Lamis Alhussein Abdel Aziz",
        {
         "sel": "EGY"
        },
        28,
        150
       ],
       [
        5,
        446,
        "Sandra Samir",
        {
         "sel": "EGY"
        },
        29,
        132
       ],
       [
        6,
        451,
        "Angella Okutoyi",
        {
         "sel": "KEN"
        },
        22,
        130
       ],
       [
        7,
        544,
        "Yasmin Ezzat",
        {
         "sel": "EGY"
        },
        23,
        96
       ],
       [
        8,
        584,
        "Jana Hossam Salah",
        {
         "sel": "EGY"
        },
        19,
        85
       ],
       [
        9,
        760,
        "Nada Fouad",
        {
         "sel": "EGY"
        },
        23,
        46
       ],
       [
        10,
        810,
        "Wozuko Mdlulwa",
        {
         "sel": "RSA"
        },
        19,
        38
       ]
      ],
      "nota": {
       "pt": "Ranking de simples da WTA de 21 de dezembro de 2026. A coluna # é a posição entre os africanos; idade em 22 de dezembro.",
       "fr": "Classement WTA en simple du 21 décembre 2026. La colonne # donne le rang parmi les Africains ; âge au 22 décembre.",
       "en": "WTA singles ranking of 21 December 2026. The # column is the position among African players; age as of 22 December.",
       "ar": "تصنيف WTA للفردي في 21 ديسمبر 2026. العمود # هو الترتيب بين الأفارقة، والعمر في 22 ديسمبر."
      }
     }
    ],
    "fontes": [
     [
      "WTA (ranking de simples)",
      "https://www.wtatennis.com/rankings/singles"
     ],
     [
      "WTA (Iasi)",
      "https://www.wtatennis.com/news/4539118/sherif-claims-second-wta-title-after-badosa-retires-in-iasi-final"
     ],
     [
      "CGTN",
      "https://news.cgtn.com/news/2026-07-21/Sherif-claims-second-WTA-title-as-Badosa-retires-injured-in-Iasi-final-1OXdkgqlwyc/p.html"
     ],
     [
      "The National (Jabeur)",
      "https://www.thenationalnews.com/sport/tennis/2026/11/11/ons-jabeur-comeback-dubai/"
     ],
     [
      "New Straits Times / Reuters",
      "https://www.nst.com.my/amp/sports/racquet-sports/2026/11/1575992/tunisian-jabeur-targeting-wta-tour-return-2027"
     ]
    ]
   }
  ]
 },
 "ciclismo": {
  "conferido": "2026-12-22",
  "competicoes": [
   {
    "pais": "AFR",
    "tipo": "quadro",
    "status": "encerrada",
    "temporada": "2026",
    "local": {
     "pt": "Kisumu, Quênia",
     "fr": "Kisumu, Kenya",
     "en": "Kisumu, Kenya",
     "ar": "كيسومو، كينيا"
    },
    "datas": [
     "2026-10-21",
     "2026-10-25"
    ],
    "slug": "campeonato-africano-ciclismo-estrada-2026",
    "genero": "masc",
    "nome": {
     "pt": "Campeonato Africano de Ciclismo de Estrada 2026",
     "fr": "Championnats d'Afrique de cyclisme sur route 2026",
     "en": "2026 African Road Cycling Championships",
     "ar": "بطولة أفريقيا للدراجات على الطريق 2026"
    },
    "descricao": {
     "pt": "Resultados oficiais do Campeonato Africano de Estrada de 2026, em Kisumu: prova de estrada, contrarrelógio, sub-23, revezamento misto e quadro de medalhas.",
     "fr": "Résultats officiels des Championnats d'Afrique sur route 2026 à Kisumu : course en ligne, contre-la-montre, moins de 23 ans, relais mixte et tableau des médailles.",
     "en": "Official results of the 2026 African Road Championships in Kisumu: road race, time trial, under-23, mixed relay and medal table.",
     "ar": "النتائج الرسمية لبطولة أفريقيا على الطريق 2026 في كيسومو: سباق الطريق وضد الساعة وتحت 23 عامًا والتتابع المختلط وجدول الميداليات."
    },
    "destaque": {
     "pt": "Callum Ormiston, da África do Sul, ganhou a prova de estrada de elite, 20 segundos à frente do marroquino Driss El Alouani, e tirou o título do eritreu Merhawi Kudus. Alexandre Mayer, de Maurício, venceu o contrarrelógio. A África do Sul liderou o quadro de medalhas, com 13.",
     "fr": "Le Sud-Africain Callum Ormiston a remporté la course en ligne élite, 20 secondes devant le Marocain Driss El Alouani, et succède à l'Érythréen Merhawi Kudus. Le Mauricien Alexandre Mayer a gagné le contre-la-montre. L'Afrique du Sud termine en tête du tableau des médailles, avec 13.",
     "en": "South Africa's Callum Ormiston won the elite road race, 20 seconds ahead of Morocco's Driss El Alouani, taking the title from Eritrea's Merhawi Kudus. Mauritius' Alexandre Mayer won the time trial. South Africa topped the medal table with 13.",
     "ar": "فاز الجنوب أفريقي كالوم أورميستون بسباق الطريق للنخبة متقدمًا بعشرين ثانية على المغربي إدريس العلواني، منتزعًا اللقب من الإريتري مرهاوي كودوس، وفاز الموريشيوسي ألكسندر ماير بسباق ضد الساعة، وتصدرت جنوب أفريقيا جدول الميداليات بـ13 ميدالية."
    },
    "quadros": [
     {
      "titulo": {
       "pt": "Prova de estrada, elite",
       "fr": "Course en ligne, élite",
       "en": "Road race, elite",
       "ar": "سباق الطريق، النخبة"
      },
      "id": "estrada",
      "cols": [
       {
        "pt": "#",
        "fr": "#",
        "en": "#",
        "ar": "#"
       },
       {
        "pt": "Ciclista",
        "fr": "Coureur",
        "en": "Rider",
        "ar": "الدراج"
       },
       {
        "pt": "País",
        "fr": "Pays",
        "en": "Country",
        "ar": "البلد"
       },
       {
        "pt": "Tempo",
        "fr": "Temps",
        "en": "Time",
        "ar": "الزمن"
       }
      ],
      "num": [
       true,
       false,
       false,
       true
      ],
      "linhas": [
       [
        1,
        "Callum Ormiston",
        {
         "sel": "RSA"
        },
        "3:44:02"
       ],
       [
        2,
        "Driss El Alouani",
        {
         "sel": "MAR"
        },
        "+20 s"
       ],
       [
        3,
        "Hebron Berhane",
        {
         "sel": "ERI"
        },
        "+34 s"
       ],
       [
        4,
        "Charles Kagimu",
        {
         "sel": "UGA"
        },
        "+43 s"
       ],
       [
        5,
        "Merhawi Kudus",
        {
         "sel": "ERI"
        },
        "+43 s"
       ],
       [
        6,
        "Shem Nsengiyumva",
        {
         "sel": "RWA"
        },
        "+43 s"
       ],
       [
        7,
        "Samuel Niyonkuru",
        {
         "sel": "RWA"
        },
        "+43 s"
       ],
       [
        8,
        "Awet Aman",
        {
         "sel": "ERI"
        },
        "+43 s"
       ]
      ]
     },
     {
      "titulo": {
       "pt": "Contrarrelógio individual, elite (30,6 km)",
       "fr": "Contre-la-montre individuel, élite (30,6 km)",
       "en": "Individual time trial, elite (30.6 km)",
       "ar": "سباق ضد الساعة الفردي، النخبة (30.6 كم)"
      },
      "id": "contrarrelogio",
      "cols": [
       {
        "pt": "#",
        "fr": "#",
        "en": "#",
        "ar": "#"
       },
       {
        "pt": "Ciclista",
        "fr": "Coureur",
        "en": "Rider",
        "ar": "الدراج"
       },
       {
        "pt": "País",
        "fr": "Pays",
        "en": "Country",
        "ar": "البلد"
       },
       {
        "pt": "Tempo",
        "fr": "Temps",
        "en": "Time",
        "ar": "الزمن"
       }
      ],
      "num": [
       true,
       false,
       false,
       true
      ],
      "linhas": [
       [
        1,
        "Alexandre Mayer",
        {
         "sel": "MRI"
        },
        "40:32.49"
       ],
       [
        2,
        "Merhawi Kudus",
        {
         "sel": "ERI"
        },
        "40:42.05"
       ],
       [
        3,
        "Charles Kagimu",
        {
         "sel": "UGA"
        },
        "41:06.09"
       ],
       [
        4,
        "Eric Muhoza",
        {
         "sel": "RWA"
        },
        "41:32.17"
       ],
       [
        5,
        "Aurélien de Comarmond",
        {
         "sel": "MRI"
        },
        "41:34.17"
       ],
       [
        6,
        "Shem Nsengiyumva",
        {
         "sel": "RWA"
        },
        "41:37.83"
       ],
       [
        7,
        "Evan Kimani",
        {
         "sel": "KEN"
        },
        "41:37.96"
       ],
       [
        8,
        "Gustav Basson",
        {
         "sel": "RSA"
        },
        "41:38.26"
       ]
      ]
     },
     {
      "titulo": {
       "pt": "Campeões sub-23",
       "fr": "Champions des moins de 23 ans",
       "en": "Under-23 champions",
       "ar": "أبطال تحت 23 عامًا"
      },
      "id": "sub23",
      "cols": [
       {
        "pt": "Prova",
        "fr": "Épreuve",
        "en": "Event",
        "ar": "السباق"
       },
       {
        "pt": "Ciclista",
        "fr": "Coureur",
        "en": "Rider",
        "ar": "الدراج"
       },
       {
        "pt": "País",
        "fr": "Pays",
        "en": "Country",
        "ar": "البلد"
       },
       {
        "pt": "Tempo",
        "fr": "Temps",
        "en": "Time",
        "ar": "الزمن"
       }
      ],
      "num": [
       false,
       false,
       false,
       true
      ],
      "linhas": [
       [
        {
         "t": {
          "pt": "Estrada",
          "fr": "Course en ligne",
          "en": "Road race",
          "ar": "سباق الطريق"
         }
        },
        "Neriah Meunier Sow",
        {
         "sel": "SEN"
        },
        "3:44:45"
       ],
       [
        {
         "t": {
          "pt": "Contrarrelógio",
          "fr": "Contre-la-montre",
          "en": "Time trial",
          "ar": "ضد الساعة"
         }
        },
        "Yafiet Mulugeta",
        {
         "sel": "ERI"
        },
        "41:53.75"
       ]
      ]
     },
     {
      "titulo": {
       "pt": "Revezamento misto (elite e sub-23)",
       "fr": "Relais mixte (élite et moins de 23 ans)",
       "en": "Mixed relay (elite and under-23)",
       "ar": "التتابع المختلط (النخبة وتحت 23 عامًا)"
      },
      "id": "revezamento",
      "cols": [
       {
        "pt": "#",
        "fr": "#",
        "en": "#",
        "ar": "#"
       },
       {
        "pt": "País",
        "fr": "Pays",
        "en": "Country",
        "ar": "البلد"
       },
       {
        "pt": "Tempo",
        "fr": "Temps",
        "en": "Time",
        "ar": "الزمن"
       }
      ],
      "num": [
       true,
       false,
       true
      ],
      "linhas": [
       [
        1,
        {
         "sel": "RSA"
        },
        "56:04.38"
       ],
       [
        2,
        {
         "sel": "MRI"
        },
        "56:17.27"
       ],
       [
        3,
        {
         "sel": "RWA"
        },
        "56:30.13"
       ],
       [
        4,
        {
         "sel": "ALG"
        },
        "59:04.60"
       ],
       [
        5,
        {
         "sel": "KEN"
        },
        "59:30.56"
       ]
      ],
      "nota": {
       "pt": "Equipes de três homens e três mulheres. Uganda não largou.",
       "fr": "Équipes de trois hommes et trois femmes. L'Ouganda n'a pas pris le départ.",
       "en": "Teams of three men and three women. Uganda did not start.",
       "ar": "فرق من ثلاثة رجال وثلاث سيدات، ولم تنطلق أوغندا."
      }
     },
     {
      "titulo": {
       "pt": "Quadro de medalhas",
       "fr": "Tableau des médailles",
       "en": "Medal table",
       "ar": "جدول الميداليات"
      },
      "id": "medalhas",
      "cols": [
       {
        "pt": "#",
        "fr": "#",
        "en": "#",
        "ar": "#"
       },
       {
        "pt": "País",
        "fr": "Pays",
        "en": "Country",
        "ar": "البلد"
       },
       {
        "pt": "Ouro",
        "fr": "Or",
        "en": "Gold",
        "ar": "ذهب"
       },
       {
        "pt": "Prata",
        "fr": "Argent",
        "en": "Silver",
        "ar": "فضة"
       },
       {
        "pt": "Bronze",
        "fr": "Bronze",
        "en": "Bronze",
        "ar": "برونز"
       },
       {
        "pt": "Total",
        "fr": "Total",
        "en": "Total",
        "ar": "المجموع"
       }
      ],
      "num": [
       true,
       false,
       true,
       true,
       true,
       true
      ],
      "linhas": [
       [
        1,
        {
         "sel": "RSA"
        },
        5,
        5,
        3,
        13
       ],
       [
        2,
        {
         "sel": "RWA"
        },
        3,
        1,
        2,
        6
       ],
       [
        3,
        {
         "sel": "MRI"
        },
        2,
        3,
        0,
        5
       ],
       [
        4,
        {
         "sel": "ZIM"
        },
        2,
        0,
        0,
        2
       ],
       [
        5,
        {
         "sel": "ALG"
        },
        1,
        2,
        2,
        5
       ],
       [
        6,
        {
         "sel": "ERI"
        },
        1,
        1,
        1,
        3
       ],
       [
        7,
        {
         "sel": "SEN"
        },
        1,
        0,
        0,
        1
       ],
       [
        8,
        {
         "sel": "EGY"
        },
        0,
        2,
        1,
        3
       ],
       [
        9,
        {
         "sel": "MAR"
        },
        0,
        1,
        0,
        1
       ],
       [
        10,
        {
         "sel": "ETH"
        },
        0,
        0,
        3,
        3
       ],
       [
        11,
        {
         "sel": "UGA"
        },
        0,
        0,
        2,
        2
       ],
       [
        12,
        {
         "sel": "KEN"
        },
        0,
        0,
        1,
        1
       ]
      ],
      "nota": {
       "pt": "Todas as categorias, masculinas e femininas (elite, sub-23, júnior e juvenil), e o revezamento misto, como na tabela dos comunicados da CAC.",
       "fr": "Toutes les catégories, hommes et femmes (élite, moins de 23 ans, juniors et cadets), et le relais mixte, comme dans le tableau des communiqués de la CAC.",
       "en": "All categories, men and women (elite, under-23, junior and youth), plus the mixed relay, as in the CAC communiqués' table.",
       "ar": "جميع الفئات للرجال والسيدات (النخبة وتحت 23 عامًا والناشئون والأشبال) والتتابع المختلط، كما في جدول بلاغات الاتحاد الأفريقي للدراجات."
      }
     }
    ],
    "fontes": [
     [
      "CAC (resultados oficiais)",
      "https://cac-4africa.com/en/evenements/championnats-d-afrique-sur-route-2026"
     ],
     [
      "Nation",
      "https://nation.africa/kenya/sports/other-sports/south-africa-came-saw-and-conquered-2026-african-road-cycling-championships--5645574"
     ],
     [
      "The New Times",
      "https://www.newtimes.co.rw/article/39957/sports/cycling/ormiston-wins-african-road-race-title-as-rwandans-miss-podium"
     ],
     [
      "The Standard",
      "https://www.standardmedia.co.ke/sports/article/2001560680/south-africa-pedals-to-gold-powered-by-kenyan-ugali"
     ],
     [
      "CyclingFlash",
      "https://cyclingflash.com/race/cac-road-cycling-african-championships-we-2026"
     ]
    ]
   },
   {
    "pais": "AFR",
    "tipo": "quadro",
    "status": "encerrada",
    "temporada": "2026",
    "local": {
     "pt": "Kisumu, Quênia",
     "fr": "Kisumu, Kenya",
     "en": "Kisumu, Kenya",
     "ar": "كيسومو، كينيا"
    },
    "datas": [
     "2026-10-21",
     "2026-10-25"
    ],
    "slug": "campeonato-africano-ciclismo-estrada-2026-feminino",
    "genero": "fem",
    "nome": {
     "pt": "Campeonato Africano de Ciclismo de Estrada 2026 (feminino)",
     "fr": "Championnats d'Afrique de cyclisme sur route 2026 (femmes)",
     "en": "2026 African Road Cycling Championships (women)",
     "ar": "بطولة أفريقيا للدراجات على الطريق 2026 (سيدات)"
    },
    "descricao": {
     "pt": "Resultados oficiais das provas femininas do Campeonato Africano de Estrada de 2026, em Kisumu.",
     "fr": "Résultats officiels des épreuves féminines des Championnats d'Afrique sur route 2026 à Kisumu.",
     "en": "Official results of the women's events at the 2026 African Road Championships in Kisumu.",
     "ar": "النتائج الرسمية لسباقات السيدات في بطولة أفريقيا على الطريق 2026 في كيسومو."
    },
    "destaque": {
     "pt": "A África do Sul fez as três primeiras na prova de estrada de elite, de 122,2 km: Magda Nieuwoudt venceu com 5min52s de vantagem sobre Lisa Bone. No contrarrelógio, Diane Ingabire, de Ruanda, bateu Aurélie Halbwachs, de Maurício, por 1,54 segundo.",
     "fr": "L'Afrique du Sud a pris les trois premières places de la course en ligne élite (122,2 km) : Magda Nieuwoudt s'est imposée avec 5 min 52 s d'avance sur Lisa Bone. Dans le contre-la-montre, la Rwandaise Diane Ingabire a devancé la Mauricienne Aurélie Halbwachs de 1,54 seconde.",
     "en": "South Africa took the top three places in the 122.2 km elite road race, with Magda Nieuwoudt winning by 5min52s from Lisa Bone. In the time trial, Rwanda's Diane Ingabire beat Mauritius' Aurélie Halbwachs by 1.54 seconds.",
     "ar": "احتلت جنوب أفريقيا المراكز الثلاثة الأولى في سباق الطريق للنخبة (122.2 كم)، إذ فازت ماغدا نيووت بفارق 5 دقائق و52 ثانية عن ليزا بون، وفي سباق ضد الساعة تفوقت الرواندية ديان إنغابيري على الموريشيوسية أوريلي هالبواكس بفارق 1.54 ثانية."
    },
    "quadros": [
     {
      "titulo": {
       "pt": "Prova de estrada, elite (122,2 km)",
       "fr": "Course en ligne, élite (122,2 km)",
       "en": "Road race, elite (122.2 km)",
       "ar": "سباق الطريق، النخبة (122.2 كم)"
      },
      "id": "estrada",
      "cols": [
       {
        "pt": "#",
        "fr": "#",
        "en": "#",
        "ar": "#"
       },
       {
        "pt": "Ciclista",
        "fr": "Coureuse",
        "en": "Rider",
        "ar": "الدراجة"
       },
       {
        "pt": "País",
        "fr": "Pays",
        "en": "Country",
        "ar": "البلد"
       },
       {
        "pt": "Tempo",
        "fr": "Temps",
        "en": "Time",
        "ar": "الزمن"
       }
      ],
      "num": [
       true,
       false,
       false,
       true
      ],
      "linhas": [
       [
        1,
        "Magda Nieuwoudt",
        {
         "sel": "RSA"
        },
        "3:28:50"
       ],
       [
        2,
        "Lisa Bone",
        {
         "sel": "RSA"
        },
        "+5:52"
       ],
       [
        3,
        "Tiffany Keep",
        {
         "sel": "RSA"
        },
        "+12:09"
       ],
       [
        4,
        "Diane Ingabire",
        {
         "sel": "RWA"
        },
        "+12:09"
       ],
       [
        5,
        "Xaveline Nirere",
        {
         "sel": "RWA"
        },
        "+12:09"
       ],
       [
        6,
        "Lucy Young",
        {
         "sel": "RSA"
        },
        "+12:12"
       ],
       [
        7,
        "Claudette Nyirarukundo",
        {
         "sel": "RWA"
        },
        "+12:12"
       ],
       [
        8,
        "Lucie de Marigny-Lagesse",
        {
         "sel": "MRI"
        },
        "+16:02"
       ]
      ]
     },
     {
      "titulo": {
       "pt": "Contrarrelógio individual, elite (20,4 km)",
       "fr": "Contre-la-montre individuel, élite (20,4 km)",
       "en": "Individual time trial, elite (20.4 km)",
       "ar": "سباق ضد الساعة الفردي، النخبة (20.4 كم)"
      },
      "id": "contrarrelogio",
      "cols": [
       {
        "pt": "#",
        "fr": "#",
        "en": "#",
        "ar": "#"
       },
       {
        "pt": "Ciclista",
        "fr": "Coureuse",
        "en": "Rider",
        "ar": "الدراجة"
       },
       {
        "pt": "País",
        "fr": "Pays",
        "en": "Country",
        "ar": "البلد"
       },
       {
        "pt": "Tempo",
        "fr": "Temps",
        "en": "Time",
        "ar": "الزمن"
       }
      ],
      "num": [
       true,
       false,
       false,
       true
      ],
      "linhas": [
       [
        1,
        "Diane Ingabire",
        {
         "sel": "RWA"
        },
        "31:02.74"
       ],
       [
        2,
        "Aurélie Halbwachs",
        {
         "sel": "MRI"
        },
        "31:04.28"
       ],
       [
        3,
        "Lucy Young",
        {
         "sel": "RSA"
        },
        "31:26.12"
       ],
       [
        4,
        "Tiffany Keep",
        {
         "sel": "RSA"
        },
        "31:33.34"
       ],
       [
        5,
        "Nesrine Houili",
        {
         "sel": "ALG"
        },
        "32:46.73"
       ],
       [
        6,
        "Dinna Kamonya",
        {
         "sel": "KEN"
        },
        "33:33.82"
       ],
       [
        7,
        "Kendra Tabu",
        {
         "sel": "KEN"
        },
        "33:39.74"
       ],
       [
        8,
        "Imene Maldji",
        {
         "sel": "ALG"
        },
        "33:56.50"
       ]
      ]
     },
     {
      "titulo": {
       "pt": "Campeãs sub-23",
       "fr": "Championnes des moins de 23 ans",
       "en": "Under-23 champions",
       "ar": "بطلات تحت 23 عامًا"
      },
      "id": "sub23",
      "cols": [
       {
        "pt": "Prova",
        "fr": "Épreuve",
        "en": "Event",
        "ar": "السباق"
       },
       {
        "pt": "Ciclista",
        "fr": "Coureuse",
        "en": "Rider",
        "ar": "الدراجة"
       },
       {
        "pt": "País",
        "fr": "Pays",
        "en": "Country",
        "ar": "البلد"
       },
       {
        "pt": "Tempo",
        "fr": "Temps",
        "en": "Time",
        "ar": "الزمن"
       }
      ],
      "num": [
       false,
       false,
       false,
       true
      ],
      "linhas": [
       [
        {
         "t": {
          "pt": "Estrada",
          "fr": "Course en ligne",
          "en": "Road race",
          "ar": "سباق الطريق"
         }
        },
        "Marzaan Mellett",
        {
         "sel": "RSA"
        },
        "3:40:59"
       ],
       [
        {
         "t": {
          "pt": "Contrarrelógio",
          "fr": "Contre-la-montre",
          "en": "Time trial",
          "ar": "ضد الساعة"
         }
        },
        "Jazilla Mwamikazi",
        {
         "sel": "RWA"
        },
        "31:17.58"
       ]
      ]
     },
     {
      "titulo": {
       "pt": "Revezamento misto (elite e sub-23)",
       "fr": "Relais mixte (élite et moins de 23 ans)",
       "en": "Mixed relay (elite and under-23)",
       "ar": "التتابع المختلط (النخبة وتحت 23 عامًا)"
      },
      "id": "revezamento",
      "cols": [
       {
        "pt": "#",
        "fr": "#",
        "en": "#",
        "ar": "#"
       },
       {
        "pt": "País",
        "fr": "Pays",
        "en": "Country",
        "ar": "البلد"
       },
       {
        "pt": "Tempo",
        "fr": "Temps",
        "en": "Time",
        "ar": "الزمن"
       }
      ],
      "num": [
       true,
       false,
       true
      ],
      "linhas": [
       [
        1,
        {
         "sel": "RSA"
        },
        "56:04.38"
       ],
       [
        2,
        {
         "sel": "MRI"
        },
        "56:17.27"
       ],
       [
        3,
        {
         "sel": "RWA"
        },
        "56:30.13"
       ],
       [
        4,
        {
         "sel": "ALG"
        },
        "59:04.60"
       ],
       [
        5,
        {
         "sel": "KEN"
        },
        "59:30.56"
       ]
      ],
      "nota": {
       "pt": "Equipes de três homens e três mulheres. Uganda não largou.",
       "fr": "Équipes de trois hommes et trois femmes. L'Ouganda n'a pas pris le départ.",
       "en": "Teams of three men and three women. Uganda did not start.",
       "ar": "فرق من ثلاثة رجال وثلاث سيدات، ولم تنطلق أوغندا."
      }
     },
     {
      "titulo": {
       "pt": "Quadro de medalhas",
       "fr": "Tableau des médailles",
       "en": "Medal table",
       "ar": "جدول الميداليات"
      },
      "id": "medalhas",
      "cols": [
       {
        "pt": "#",
        "fr": "#",
        "en": "#",
        "ar": "#"
       },
       {
        "pt": "País",
        "fr": "Pays",
        "en": "Country",
        "ar": "البلد"
       },
       {
        "pt": "Ouro",
        "fr": "Or",
        "en": "Gold",
        "ar": "ذهب"
       },
       {
        "pt": "Prata",
        "fr": "Argent",
        "en": "Silver",
        "ar": "فضة"
       },
       {
        "pt": "Bronze",
        "fr": "Bronze",
        "en": "Bronze",
        "ar": "برونز"
       },
       {
        "pt": "Total",
        "fr": "Total",
        "en": "Total",
        "ar": "المجموع"
       }
      ],
      "num": [
       true,
       false,
       true,
       true,
       true,
       true
      ],
      "linhas": [
       [
        1,
        {
         "sel": "RSA"
        },
        5,
        5,
        3,
        13
       ],
       [
        2,
        {
         "sel": "RWA"
        },
        3,
        1,
        2,
        6
       ],
       [
        3,
        {
         "sel": "MRI"
        },
        2,
        3,
        0,
        5
       ],
       [
        4,
        {
         "sel": "ZIM"
        },
        2,
        0,
        0,
        2
       ],
       [
        5,
        {
         "sel": "ALG"
        },
        1,
        2,
        2,
        5
       ],
       [
        6,
        {
         "sel": "ERI"
        },
        1,
        1,
        1,
        3
       ],
       [
        7,
        {
         "sel": "SEN"
        },
        1,
        0,
        0,
        1
       ],
       [
        8,
        {
         "sel": "EGY"
        },
        0,
        2,
        1,
        3
       ],
       [
        9,
        {
         "sel": "MAR"
        },
        0,
        1,
        0,
        1
       ],
       [
        10,
        {
         "sel": "ETH"
        },
        0,
        0,
        3,
        3
       ],
       [
        11,
        {
         "sel": "UGA"
        },
        0,
        0,
        2,
        2
       ],
       [
        12,
        {
         "sel": "KEN"
        },
        0,
        0,
        1,
        1
       ]
      ],
      "nota": {
       "pt": "Todas as categorias, masculinas e femininas (elite, sub-23, júnior e juvenil), e o revezamento misto, como na tabela dos comunicados da CAC.",
       "fr": "Toutes les catégories, hommes et femmes (élite, moins de 23 ans, juniors et cadets), et le relais mixte, comme dans le tableau des communiqués de la CAC.",
       "en": "All categories, men and women (elite, under-23, junior and youth), plus the mixed relay, as in the CAC communiqués' table.",
       "ar": "جميع الفئات للرجال والسيدات (النخبة وتحت 23 عامًا والناشئون والأشبال) والتتابع المختلط، كما في جدول بلاغات الاتحاد الأفريقي للدراجات."
      }
     }
    ],
    "fontes": [
     [
      "CAC (resultados oficiais)",
      "https://cac-4africa.com/en/evenements/championnats-d-afrique-sur-route-2026"
     ],
     [
      "Nation",
      "https://nation.africa/kenya/sports/other-sports/south-africa-came-saw-and-conquered-2026-african-road-cycling-championships--5645574"
     ],
     [
      "The New Times",
      "https://www.newtimes.co.rw/article/39957/sports/cycling/ormiston-wins-african-road-race-title-as-rwandans-miss-podium"
     ],
     [
      "The Standard",
      "https://www.standardmedia.co.ke/sports/article/2001560680/south-africa-pedals-to-gold-powered-by-kenyan-ugali"
     ],
     [
      "CyclingFlash",
      "https://cyclingflash.com/race/cac-road-cycling-african-championships-we-2026"
     ]
    ]
   }
  ]
 },
 "volei": {
  "conferido": "2026-12-22",
  "substitui": [],
  "competicoes": [
   {
    "slug": "campeonato-africano-volei-masculino-2026",
    "genero": "masc",
    "pais": "AFR",
    "tipo": "selecoes",
    "status": "encerrada",
    "temporada": "2026",
    "nome": {
     "pt": "Campeonato Africano de Vôlei Masculino 2026",
     "fr": "Championnat d'Afrique masculin de volley-ball 2026",
     "en": "2026 Men's African Volleyball Championship",
     "ar": "بطولة أفريقيا للكرة الطائرة للرجال 2026"
    },
    "local": {
     "pt": "Túnis, Tunísia",
     "fr": "Tunis, Tunisie",
     "en": "Tunis, Tunisia",
     "ar": "تونس العاصمة، تونس"
    },
    "datas": [
     "2026-09-15",
     "2026-09-25"
    ],
    "podio": [
     "TUN",
     "CMR",
     "ALG"
    ],
    "classificacao": [
     "TUN",
     "CMR",
     "ALG",
     "MAR",
     "EGY",
     "RWA",
     "GHA",
     "NGA",
     "KEN",
     "COD",
     "CHA",
     "GAM",
     "CTA"
    ],
    "mundial": {
     "codes": [
      "TUN",
      "CMR",
      "ALG"
     ],
     "texto": {
      "pt": "Classificados para a Copa do Mundo de 2027 da FIVB. A Tunísia também garantiu vaga nos Jogos de Los Angeles 2028.",
      "fr": "Qualifiés pour la Coupe du monde FIVB 2027. La Tunisie s'est aussi qualifiée pour les Jeux de Los Angeles 2028.",
      "en": "Qualified for the 2027 FIVB World Cup. Tunisia also secured a place at the Los Angeles 2028 Games.",
      "ar": "تأهلت إلى كأس العالم 2027 للاتحاد الدولي، كما ضمنت تونس مكانها في أولمبياد لوس أنجلوس 2028."
     }
    },
    "destaque": {
     "pt": "A Tunísia ganhou o 12º título africano, um recorde, sem perder um jogo, e garantiu vaga olímpica para Los Angeles 2028. O Egito, campeão de 2023, caiu nas quartas de final diante da Argélia e terminou em quinto.",
     "fr": "La Tunisie a remporté son 12e titre africain, un record, sans perdre un match, et s'est qualifiée pour les Jeux de Los Angeles 2028. L'Égypte, championne en 2023, a été éliminée en quarts de finale par l'Algérie et termine cinquième.",
     "en": "Tunisia won a record 12th African title without losing a match and qualified for the Los Angeles 2028 Olympics. Egypt, the 2023 champions, lost to Algeria in the quarter-finals and finished fifth.",
     "ar": "أحرزت تونس لقبها الأفريقي الثاني عشر، وهو رقم قياسي، دون أي هزيمة، وتأهلت إلى أولمبياد لوس أنجلوس 2028، فيما خرجت مصر، بطلة 2023، من ربع النهائي أمام الجزائر واحتلت المركز الخامس."
    },
    "mata": [
     {
      "fase": {
       "pt": "Final",
       "fr": "Finale",
       "en": "Final",
       "ar": "النهائي"
      },
      "jogos": [
       {
        "d": "2026-09-25",
        "c": "TUN",
        "f": "CMR",
        "gc": 3,
        "gf": 0,
        "local": "25-22, 25-18, 25-19"
       }
      ]
     },
     {
      "fase": {
       "pt": "Disputa do 3º lugar",
       "fr": "Match pour la 3e place",
       "en": "Third-place match",
       "ar": "مباراة المركز الثالث"
      },
      "jogos": [
       {
        "d": "2026-09-25",
        "c": "ALG",
        "f": "MAR",
        "gc": 3,
        "gf": 0,
        "local": "25-19, 25-21, 25-18"
       }
      ]
     },
     {
      "fase": {
       "pt": "Semifinais",
       "fr": "Demi-finales",
       "en": "Semi-finals",
       "ar": "نصف النهائي"
      },
      "jogos": [
       {
        "d": "2026-09-23",
        "c": "TUN",
        "f": "MAR",
        "gc": 3,
        "gf": 1,
        "local": "25-17, 20-25, 25-16, 25-12"
       },
       {
        "d": "2026-09-23",
        "c": "CMR",
        "f": "ALG",
        "gc": 3,
        "gf": 1,
        "local": "25-22, 25-16, 20-25, 25-23"
       }
      ]
     },
     {
      "fase": {
       "pt": "Quartas de final",
       "fr": "Quarts de finale",
       "en": "Quarter-finals",
       "ar": "ربع النهائي"
      },
      "jogos": [
       {
        "d": "2026-09-21",
        "c": "TUN",
        "f": "RWA",
        "gc": 3,
        "gf": 0,
        "local": "25-13, 25-18, 25-18"
       },
       {
        "d": "2026-09-21",
        "c": "MAR",
        "f": "NGA",
        "gc": 3,
        "gf": 2,
        "local": "20-25, 25-15, 25-21, 24-26, 15-12"
       },
       {
        "d": "2026-09-21",
        "c": "CMR",
        "f": "GHA",
        "gc": 3,
        "gf": 2,
        "local": "25-21, 19-25, 23-25, 25-23, 16-14"
       },
       {
        "d": "2026-09-21",
        "c": "ALG",
        "f": "EGY",
        "gc": 3,
        "gf": 2,
        "local": "25-17, 20-25, 19-25, 25-23, 15-13"
       }
      ]
     },
     {
      "fase": {
       "pt": "Oitavas de final",
       "fr": "Huitièmes de finale",
       "en": "Round of 16",
       "ar": "دور الستة عشر"
      },
      "jogos": [
       {
        "d": "2026-09-19",
        "c": "RWA",
        "f": "GAM",
        "gc": 3,
        "gf": 0
       },
       {
        "d": "2026-09-19",
        "c": "GHA",
        "f": "CHA",
        "gc": 3,
        "gf": 0
       },
       {
        "d": "2026-09-19",
        "c": "MAR",
        "f": "COD",
        "gc": 3,
        "gf": 0
       },
       {
        "d": "2026-09-20",
        "c": "EGY",
        "f": "CTA",
        "gc": 3,
        "gf": 0
       },
       {
        "d": "2026-09-20",
        "c": "ALG",
        "f": "KEN",
        "gc": 3,
        "gf": 1
       }
      ]
     },
     {
      "fase": {
       "pt": "Disputa do 5º lugar",
       "fr": "Match pour la 5e place",
       "en": "Fifth-place match",
       "ar": "مباراة المركز الخامس"
      },
      "classif": true,
      "jogos": [
       {
        "d": "2026-09-24",
        "c": "EGY",
        "f": "RWA",
        "gc": 3,
        "gf": 0
       }
      ]
     },
     {
      "fase": {
       "pt": "Disputa do 7º lugar",
       "fr": "Match pour la 7e place",
       "en": "Seventh-place match",
       "ar": "مباراة المركز السابع"
      },
      "classif": true,
      "jogos": [
       {
        "d": "2026-09-24",
        "c": "GHA",
        "f": "NGA",
        "gc": 3,
        "gf": 0
       }
      ]
     },
     {
      "fase": {
       "pt": "Disputa do 9º lugar",
       "fr": "Match pour la 9e place",
       "en": "Ninth-place match",
       "ar": "مباراة المركز التاسع"
      },
      "classif": true,
      "jogos": [
       {
        "d": "2026-09-24",
        "c": "KEN",
        "f": "COD",
        "gc": 3,
        "gf": 1
       }
      ]
     },
     {
      "fase": {
       "pt": "Disputa do 11º lugar",
       "fr": "Match pour la 11e place",
       "en": "Eleventh-place match",
       "ar": "مباراة المركز الحادي عشر"
      },
      "classif": true,
      "jogos": [
       {
        "d": "2026-09-24",
        "c": "CHA",
        "f": "GAM",
        "gc": 3,
        "gf": 2
       }
      ]
     }
    ],
    "notaMata": {
     "pt": "Ao lado da data, as parciais de cada set.",
     "fr": "À côté de la date, le score de chaque set.",
     "en": "Set scores are shown next to the date.",
     "ar": "نتائج الأشواط بجانب التاريخ."
    },
    "premios": [
     [
      {
       "pt": "Melhor jogador (MVP)",
       "fr": "Meilleur joueur (MVP)",
       "en": "Most valuable player",
       "ar": "أفضل لاعب"
      },
      "Oussama Ben Romdhane",
      "TUN"
     ],
     [
      {
       "pt": "Melhor levantador",
       "fr": "Meilleur passeur",
       "en": "Best setter",
       "ar": "أفضل معد"
      },
      "Khaled Ben Slimene",
      "TUN"
     ],
     [
      {
       "pt": "Melhor líbero",
       "fr": "Meilleur libéro",
       "en": "Best libero",
       "ar": "أفضل ليبرو"
      },
      "Tayeb Korbosli",
      "TUN"
     ]
    ],
    "fontes": [
     [
      "FIVB (final)",
      "https://www.fivb.com/tunisia-crowned-african-champions-and-secure-la28-olympic-berth/"
     ],
     [
      "FIVB (MVP)",
      "https://www.fivb.com/oussama-ben-romdhane-celebrates-first-african-title-as-olympic-dream-draws-closer/"
     ],
     [
      "Olympics.com",
      "https://www.olympics.com/en/news/2026-african-volleyball-championship-tunisia-secures-quota-olympic-games-la-2028"
     ],
     [
      "La Presse",
      "https://www.lapresse.tn/2026/09/25/volley-championnat-dafrique-messieurs-la-tunisie-sacree-pour-la-12e-fois-se-qualifie-pour-les-jo-2028/"
     ],
     [
      "Wikipedia (jogos e classificação)",
      "https://en.wikipedia.org/wiki/2026_Men%27s_African_Nations_Volleyball_Championship"
     ],
     [
      "Flashscore",
      "https://www.flashscore.co.uk/volleyball/africa/african-championship/"
     ]
    ]
   },
   {
    "slug": "campeonato-africano-volei-feminino-2026",
    "genero": "fem",
    "pais": "AFR",
    "tipo": "selecoes",
    "status": "encerrada",
    "temporada": "2026",
    "nome": {
     "pt": "Campeonato Africano de Vôlei Feminino 2026",
     "fr": "Championnat d'Afrique féminin de volley-ball 2026",
     "en": "2026 Women's African Volleyball Championship",
     "ar": "بطولة أفريقيا للكرة الطائرة للسيدات 2026"
    },
    "local": {
     "pt": "Nairóbi, Quênia",
     "fr": "Nairobi, Kenya",
     "en": "Nairobi, Kenya",
     "ar": "نيروبي، كينيا"
    },
    "datas": [
     "2026-08-25",
     "2026-09-04"
    ],
    "podio": [
     "EGY",
     "KEN",
     "CMR"
    ],
    "classificacao": [
     "EGY",
     "KEN",
     "CMR",
     "RWA",
     "TUN",
     "ALG",
     "GHA",
     "UGA",
     "NGA",
     "MLI",
     "COD",
     "ZAM",
     "SEN",
     "BDI",
     "BFA"
    ],
    "mundial": {
     "codes": [
      "EGY",
      "KEN",
      "CMR"
     ],
     "texto": {
      "pt": "Classificadas para a Copa do Mundo de 2027 da FIVB. O Egito também garantiu vaga nos Jogos de Los Angeles 2028, a primeira participação olímpica da seleção feminina.",
      "fr": "Qualifiées pour la Coupe du monde FIVB 2027. L'Égypte s'est aussi qualifiée pour les Jeux de Los Angeles 2028, une première pour la sélection féminine.",
      "en": "Qualified for the 2027 FIVB World Cup. Egypt also secured a place at the Los Angeles 2028 Games, the women's team's first Olympics.",
      "ar": "تأهلت إلى كأس العالم 2027 للاتحاد الدولي، كما ضمنت مصر مكانها في أولمبياد لوس أنجلوس 2028، وهي أول مشاركة أولمبية لمنتخب السيدات."
     }
    },
    "destaque": {
     "pt": "O Egito ganhou os sete jogos sem perder um set e conquistou o quarto título africano, o primeiro desde 2003. Na final, bateu o Quênia, anfitrião e dono de dez títulos, por 3 a 0.",
     "fr": "L'Égypte a gagné ses sept matchs sans perdre un set et remporte son quatrième titre africain, le premier depuis 2003. En finale, elle a battu 3-0 le Kenya, pays hôte et décuple champion.",
     "en": "Egypt won all seven matches without dropping a set to claim their fourth African title and first since 2003, beating hosts and ten-time champions Kenya 3-0 in the final.",
     "ar": "فازت مصر بمبارياتها السبع دون أن تخسر أي شوط، وأحرزت لقبها الأفريقي الرابع والأول منذ 2003، بعدما تغلبت في النهائي على كينيا، البلد المضيف وصاحبة عشرة ألقاب، 3-0."
    },
    "mata": [
     {
      "fase": {
       "pt": "Final",
       "fr": "Finale",
       "en": "Final",
       "ar": "النهائي"
      },
      "jogos": [
       {
        "d": "2026-09-04",
        "c": "EGY",
        "f": "KEN",
        "gc": 3,
        "gf": 0,
        "local": "25-22, 25-15, 25-15"
       }
      ]
     },
     {
      "fase": {
       "pt": "Disputa do 3º lugar",
       "fr": "Match pour la 3e place",
       "en": "Third-place match",
       "ar": "مباراة المركز الثالث"
      },
      "jogos": [
       {
        "d": "2026-09-04",
        "c": "CMR",
        "f": "RWA",
        "gc": 3,
        "gf": 0,
        "local": "25-17, 25-16, 25-19"
       }
      ]
     },
     {
      "fase": {
       "pt": "Semifinais",
       "fr": "Demi-finales",
       "en": "Semi-finals",
       "ar": "نصف النهائي"
      },
      "jogos": [
       {
        "d": "2026-09-03",
        "c": "EGY",
        "f": "RWA",
        "gc": 3,
        "gf": 0
       },
       {
        "d": "2026-09-03",
        "c": "KEN",
        "f": "CMR",
        "gc": 3,
        "gf": 0
       }
      ]
     },
     {
      "fase": {
       "pt": "Quartas de final",
       "fr": "Quarts de finale",
       "en": "Quarter-finals",
       "ar": "ربع النهائي"
      },
      "jogos": [
       {
        "d": "2026-09-01",
        "c": "EGY",
        "f": "TUN",
        "gc": 3,
        "gf": 0
       },
       {
        "d": "2026-09-01",
        "c": "RWA",
        "f": "GHA",
        "gc": 3,
        "gf": 1
       },
       {
        "d": "2026-09-01",
        "c": "KEN",
        "f": "ALG",
        "gc": 3,
        "gf": 1
       },
       {
        "d": "2026-09-01",
        "c": "CMR",
        "f": "UGA",
        "gc": 3,
        "gf": 0
       }
      ]
     },
     {
      "fase": {
       "pt": "Disputa do 5º lugar",
       "fr": "Match pour la 5e place",
       "en": "Fifth-place match",
       "ar": "مباراة المركز الخامس"
      },
      "classif": true,
      "jogos": [
       {
        "d": "2026-09-03",
        "c": "TUN",
        "f": "ALG",
        "gc": 3,
        "gf": 0
       }
      ]
     },
     {
      "fase": {
       "pt": "Disputa do 7º lugar",
       "fr": "Match pour la 7e place",
       "en": "Seventh-place match",
       "ar": "مباراة المركز السابع"
      },
      "classif": true,
      "jogos": [
       {
        "d": "2026-09-03",
        "c": "GHA",
        "f": "UGA",
        "gc": 3,
        "gf": 2
       }
      ]
     }
    ],
    "notaMata": {
     "pt": "Ao lado da data, as parciais de cada set. A parcial do primeiro set da final aparece como 25-21 no site da FIVB e como 25-22 no Standard e no Africanews.",
     "fr": "À côté de la date, le score de chaque set. Le premier set de la finale est donné à 25-21 par la FIVB et à 25-22 par The Standard et Africanews.",
     "en": "Set scores are shown next to the date. The FIVB gives the first set of the final as 25-21; The Standard and Africanews give 25-22.",
     "ar": "نتائج الأشواط بجانب التاريخ. يذكر موقع الاتحاد الدولي نتيجة الشوط الأول من النهائي 25-21، فيما تذكرها ذا ستاندرد وأفريكانيوز 25-22."
    },
    "premios": [
     [
      {
       "pt": "Melhor jogadora (MVP)",
       "fr": "Meilleure joueuse (MVP)",
       "en": "Most valuable player",
       "ar": "أفضل لاعبة"
      },
      "Mariam Metwally",
      "EGY"
     ]
    ],
    "fontes": [
     [
      "FIVB",
      "https://www.fivb.com/egypt-claim-african-title-to-secure-historic-first-olympic-berth-for-la28/"
     ],
     [
      "Africanews",
      "https://www.africanews.com/2026/09/06/african-womens-volleyball-a-new-era-of-competition/"
     ],
     [
      "The Standard",
      "https://www.standardmedia.co.ke/sports/amp/sports/2001557025/malkia-strikers-surrender-to-egypt-relinquishing-african-title"
     ],
     [
      "Wikipedia (jogos e classificação)",
      "https://en.wikipedia.org/wiki/2026_Women%27s_African_Nations_Volleyball_Championship"
     ]
    ]
   }
  ]
 },
 "rugbi": {
  "conferido": "2026-12-22",
  "selecoesExtra": {
   "NZL": {
    "pt": "Nova Zelândia",
    "fr": "Nouvelle-Zélande",
    "en": "New Zealand",
    "ar": "نيوزيلندا"
   },
   "AUS": {
    "pt": "Austrália",
    "fr": "Australie",
    "en": "Australia",
    "ar": "أستراليا"
   },
   "ARG": {
    "pt": "Argentina",
    "fr": "Argentine",
    "en": "Argentina",
    "ar": "الأرجنتين"
   },
   "JPN": {
    "pt": "Japão",
    "fr": "Japon",
    "en": "Japan",
    "ar": "اليابان"
   },
   "FIJ": {
    "pt": "Fiji",
    "fr": "Fidji",
    "en": "Fiji",
    "ar": "فيجي"
   },
   "FRA": {
    "pt": "França",
    "fr": "France",
    "en": "France",
    "ar": "فرنسا"
   },
   "ENG": {
    "pt": "Inglaterra",
    "fr": "Angleterre",
    "en": "England",
    "ar": "إنجلترا"
   },
   "SCO": {
    "pt": "Escócia",
    "fr": "Écosse",
    "en": "Scotland",
    "ar": "اسكتلندا"
   },
   "WAL": {
    "pt": "País de Gales",
    "fr": "Pays de Galles",
    "en": "Wales",
    "ar": "ويلز"
   },
   "ITA": {
    "pt": "Itália",
    "fr": "Italie",
    "en": "Italy",
    "ar": "إيطاليا"
   },
   "IRL": {
    "pt": "Irlanda",
    "fr": "Irlande",
    "en": "Ireland",
    "ar": "أيرلندا"
   }
  },
  "competicoes": [
   {
    "slug": "nations-championship-2026-rugbi",
    "genero": "masc",
    "pais": "AFR",
    "tipo": "selecoes",
    "status": "encerrada",
    "temporada": "2026",
    "nome": {
     "pt": "Nations Championship 2026",
     "fr": "Championnat des nations 2026",
     "en": "2026 Nations Championship",
     "ar": "بطولة الأمم 2026"
    },
    "local": {
     "pt": "Final em Twickenham, Londres",
     "fr": "Finale à Twickenham, Londres",
     "en": "Final at Twickenham, London",
     "ar": "النهائي في تويكنهام، لندن"
    },
    "datas": [
     "2026-07-04",
     "2026-11-29"
    ],
    "podio": [
     "FRA",
     "RSA"
    ],
    "destaque": {
     "pt": "Primeira edição do torneio que reúne as seis seleções do Seis Nações e as seis do Hemisfério Sul. A África do Sul liderou a conferência sul pelo saldo de pontos e perdeu a final para a França por 40 a 34, com um try de Théo Attissogbe no último lance.",
     "fr": "Première édition du tournoi qui réunit les six équipes du Tournoi des Six Nations et six sélections de l'hémisphère Sud. L'Afrique du Sud a terminé en tête de la conférence Sud à la différence de points et a perdu la finale 40-34 face à la France, sur un essai de Théo Attissogbe à la dernière action.",
     "en": "The first edition of the tournament bringing together the Six Nations sides and six southern-hemisphere teams. South Africa topped the southern conference on points difference and lost the final 40-34 to France, to a Théo Attissogbe try with the last play.",
     "ar": "النسخة الأولى من البطولة التي تجمع منتخبات الأمم الست وستة منتخبات من نصف الكرة الجنوبي. تصدرت جنوب أفريقيا المجموعة الجنوبية بفارق النقاط وخسرت النهائي أمام فرنسا 40-34 بمحاولة لتيو أتيسوغبي في اللعبة الأخيرة."
    },
    "fases": [
     {
      "titulo": {
       "pt": "Conferência Sul",
       "fr": "Conférence Sud",
       "en": "Southern conference",
       "ar": "المجموعة الجنوبية"
      },
      "tabela": [
       {
        "grupo": "",
        "linhas": [
         [
          1,
          "RSA",
          6,
          4,
          0,
          2,
          135,
          22
         ],
         [
          2,
          "NZL",
          6,
          4,
          0,
          2,
          41,
          22
         ],
         [
          3,
          "AUS",
          6,
          2,
          0,
          4,
          6,
          14
         ],
         [
          4,
          "ARG",
          6,
          2,
          0,
          4,
          -55,
          11
         ],
         [
          5,
          "JPN",
          6,
          1,
          0,
          5,
          -158,
          5
         ],
         [
          6,
          "FIJ",
          6,
          1,
          0,
          5,
          -156,
          4
         ]
        ]
       }
      ]
     }
    ],
    "notaFases": {
     "pt": "Cada seleção do sul jogou contra as seis do norte, três vezes em julho e três em novembro. A pontuação inclui pontos de bônus. África do Sul e Nova Zelândia empataram com 22 pontos; os sul-africanos ficaram em primeiro pelo saldo (+135 contra +41).",
     "fr": "Chaque équipe du Sud a affronté les six du Nord, trois fois en juillet et trois en novembre. Les points incluent les bonus. L'Afrique du Sud et la Nouvelle-Zélande ont fini à égalité avec 22 points ; les Sud-Africains passent devant à la différence (+135 contre +41).",
     "en": "Each southern side played the six northern teams, three times in July and three in November. Points include bonus points. South Africa and New Zealand finished level on 22; South Africa went through on points difference (+135 to +41).",
     "ar": "واجه كل منتخب جنوبي المنتخبات الشمالية الست، ثلاث مرات في يوليو وثلاثًا في نوفمبر، وتشمل النقاط نقاط المكافأة. وتعادلت جنوب أفريقيا ونيوزيلندا بـ22 نقطة، وتقدم الجنوب أفريقيون بفارق النقاط (+135 مقابل +41)."
    },
    "mata": [
     {
      "fase": {
       "pt": "Final",
       "fr": "Finale",
       "en": "Final",
       "ar": "النهائي"
      },
      "jogos": [
       {
        "d": "2026-11-29",
        "c": "RSA",
        "f": "FRA",
        "gc": 34,
        "gf": 40,
        "local": "Twickenham"
       }
      ]
     }
    ],
    "resultados": [
     {
      "d": "2026-11-21",
      "c": "IRL",
      "f": "RSA",
      "gc": 20,
      "gf": 17,
      "local": "Dublin"
     },
     {
      "d": "2026-11-13",
      "c": "FRA",
      "f": "RSA",
      "gc": 21,
      "gf": 19,
      "local": "Saint-Denis"
     },
     {
      "d": "2026-11-07",
      "c": "ITA",
      "f": "RSA",
      "gc": 7,
      "gf": 66,
      "local": "Turim / Turin"
     },
     {
      "d": "2026-07-18",
      "c": "RSA",
      "f": "WAL",
      "gc": 43,
      "gf": 0,
      "local": "Durban"
     },
     {
      "d": "2026-07-11",
      "c": "RSA",
      "f": "SCO",
      "gc": 42,
      "gf": 28,
      "local": "Pretória / Pretoria"
     },
     {
      "d": "2026-07-04",
      "c": "RSA",
      "f": "ENG",
      "gc": 45,
      "gf": 21,
      "local": "Johannesburgo / Johannesburg"
     }
    ],
    "fontes": [
     [
      "Wikipedia",
      "https://en.wikipedia.org/wiki/2026_Nations_Championship"
     ],
     [
      "Sky Sports",
      "https://www.skysports.com/rugby-union/france-vs-south-africa/report/111705"
     ],
     [
      "TSN / AP",
      "https://www.tsn.ca/rugby/article/france-wins-rugbys-nations-championship-after-beating-south-africa-in-astonishing-finale/"
     ],
     [
      "Washington Post / AP",
      "https://www.washingtonpost.com/sports/2026/11/21/ireland-south-africa-springboks-nations-rugby/0905fe40-e5de-11f1-a99e-b3e3805c6b8b_story.html"
     ]
    ]
   },
   {
    "slug": "copa-africa-rugbi-feminino-2026",
    "genero": "fem",
    "pais": "AFR",
    "tipo": "selecoes",
    "status": "encerrada",
    "temporada": "2026",
    "nome": {
     "pt": "Copa da África de Rúgbi Feminino 2026",
     "fr": "Rugby Africa Women's Cup 2026",
     "en": "2026 Rugby Africa Women's Cup",
     "ar": "كأس أفريقيا للرغبي للسيدات 2026"
    },
    "local": {
     "pt": "RFUEA Ground, Nairóbi, Quênia",
     "fr": "RFUEA Ground, Nairobi, Kenya",
     "en": "RFUEA Ground, Nairobi, Kenya",
     "ar": "ملعب RFUEA، نيروبي، كينيا"
    },
    "datas": [
     "2026-05-23",
     "2026-05-31"
    ],
    "podio": [
     "RSA",
     "KEN",
     "UGA"
    ],
    "destaque": {
     "pt": "A África do Sul ganhou o quinto título seguido ao vencer o Quênia por 35 a 20 no último jogo, depois de perder o primeiro tempo por 8 a 7. Madagascar foi rebaixado e dará lugar à Tunísia em 2027.",
     "fr": "L'Afrique du Sud a remporté son cinquième titre consécutif en battant le Kenya 35-20 lors du dernier match, après avoir été menée 8-7 à la pause. Madagascar est relégué et sera remplacé par la Tunisie en 2027.",
     "en": "South Africa won a fifth straight title by beating Kenya 35-20 in the last match after trailing 8-7 at half-time. Madagascar were relegated and will be replaced by Tunisia in 2027.",
     "ar": "أحرزت جنوب أفريقيا لقبها الخامس على التوالي بفوزها على كينيا 35-20 في المباراة الأخيرة بعدما كانت متأخرة 8-7 بين الشوطين، وهبطت مدغشقر وستحل محلها تونس في 2027."
    },
    "fases": [
     {
      "titulo": {
       "pt": "Classificação",
       "fr": "Classement",
       "en": "Standings",
       "ar": "الترتيب"
      },
      "tabela": [
       {
        "grupo": "",
        "linhas": [
         [
          1,
          "RSA",
          3,
          3,
          0,
          0,
          101,
          15
         ],
         [
          2,
          "KEN",
          3,
          2,
          0,
          1,
          75,
          10
         ],
         [
          3,
          "UGA",
          3,
          1,
          0,
          2,
          -26,
          4
         ],
         [
          4,
          "MAD",
          3,
          0,
          0,
          3,
          -150,
          0
         ]
        ]
       }
      ]
     }
    ],
    "notaFases": {
     "pt": "Pontos corridos em turno único; a pontuação inclui pontos de bônus.",
     "fr": "Poule unique en matchs simples ; les points incluent les bonus.",
     "en": "Single round robin; points include bonus points.",
     "ar": "دوري من دور واحد، وتشمل النقاط نقاط المكافأة."
    },
    "resultados": [
     {
      "d": "2026-05-31",
      "c": "RSA",
      "f": "KEN",
      "gc": 35,
      "gf": 20
     },
     {
      "d": "2026-05-31",
      "c": "UGA",
      "f": "MAD",
      "gc": 46,
      "gf": 12
     },
     {
      "d": "2026-05-27",
      "c": "KEN",
      "f": "MAD",
      "gc": 57,
      "gf": 0
     },
     {
      "d": "2026-05-27",
      "c": "RSA",
      "f": "UGA",
      "gc": 47,
      "gf": 20
     },
     {
      "d": "2026-05-23",
      "c": "KEN",
      "f": "UGA",
      "gc": 43,
      "gf": 10
     },
     {
      "d": "2026-05-23",
      "c": "RSA",
      "f": "MAD",
      "gc": 64,
      "gf": 5
     }
    ],
    "fontes": [
     [
      "Rugby Africa",
      "https://www.rugbyafrique.com/south-africa-crowned-champions-of-africa-for-a-record-fifth-time-as-kenya-and-uganda-survive-while-madagascar-relegated-in-nairobi/"
     ],
     [
      "IOL",
      "https://iol.co.za/sport/rugby/springboks/2026-05-31-springbok-women-overcome-fierce-kenya-challenge-to-retain-title/"
     ],
     [
      "Kenya Rugby Union",
      "https://www.kru.co.ke/news/kenya-successfully-hosts-2026-rugby-africa-women-s-cup-for-the-first-time"
     ],
     [
      "Wikipedia",
      "https://en.wikipedia.org/wiki/2026_Rugby_Africa_Women%27s_Cup"
     ]
    ]
   }
  ]
 },
 "tenis-de-mesa": {
  "conferido": "2026-12-22",
  "competicoes": [
   {
    "pais": "AFR",
    "tipo": "quadro",
    "status": "encerrada",
    "temporada": "2026",
    "local": {
     "pt": "Tânger, Marrocos",
     "fr": "Tanger, Maroc",
     "en": "Tangier, Morocco",
     "ar": "طنجة، المغرب"
    },
    "datas": [
     "2026-10-18",
     "2026-10-25"
    ],
    "slug": "campeonato-africano-tenis-de-mesa-2026",
    "genero": "masc",
    "nome": {
     "pt": "Campeonato Africano de Tênis de Mesa 2026",
     "fr": "Championnats d'Afrique de tennis de table 2026",
     "en": "2026 ITTF-Africa Championships",
     "ar": "بطولة أفريقيا لكرة الطاولة 2026"
    },
    "descricao": {
     "pt": "Os campeões do Campeonato Africano de Tênis de Mesa de 2026, em Tânger, e a final por equipes masculina jogo a jogo.",
     "fr": "Les champions des Championnats d'Afrique de tennis de table 2026 à Tanger et la finale par équipes masculine match par match.",
     "en": "The champions of the 2026 ITTF-Africa Championships in Tangier and the men's team final match by match.",
     "ar": "أبطال بطولة أفريقيا لكرة الطاولة 2026 في طنجة، ونهائي فرق الرجال مباراة بمباراة."
    },
    "destaque": {
     "pt": "O Egito ganhou os sete títulos em disputa. Youssef Abdelaziz foi campeão de simples ao vencer Omar Assar por 4 a 1 na final, um ano depois de perder para ele na mesma decisão. Foi a primeira derrota de Assar num Campeonato Africano em quatro anos.",
     "fr": "L'Égypte a remporté les sept titres en jeu. Youssef Abdelaziz a gagné le simple en battant Omar Assar 4-1 en finale, un an après avoir perdu contre lui au même stade. C'était la première défaite d'Assar aux Championnats d'Afrique depuis quatre ans.",
     "en": "Egypt won all seven titles. Youssef Abdelaziz took the singles by beating Omar Assar 4-1 in the final, a year after losing to him at the same stage. It was Assar's first defeat at the African Championships in four years.",
     "ar": "أحرزت مصر الألقاب السبعة، وتوج يوسف عبد العزيز بلقب الفردي بفوزه على عمر عصر 4-1 في النهائي، بعد عام من خسارته أمامه في الدور نفسه، وكانت أول خسارة لعصر في بطولة أفريقيا منذ أربع سنوات."
    },
    "quadros": [
     {
      "titulo": {
       "pt": "Campeões",
       "fr": "Champions",
       "en": "Champions",
       "ar": "الأبطال"
      },
      "id": "campeoes",
      "cols": [
       {
        "pt": "Prova",
        "fr": "Épreuve",
        "en": "Event",
        "ar": "المسابقة"
       },
       {
        "pt": "Campeão",
        "fr": "Champion",
        "en": "Champion",
        "ar": "البطل"
       },
       {
        "pt": "País",
        "fr": "Pays",
        "en": "Country",
        "ar": "البلد"
       },
       {
        "pt": "Final",
        "fr": "Finale",
        "en": "Final",
        "ar": "النهائي"
       }
      ],
      "cartao": 3,
      "linhas": [
       [
        {
         "t": {
          "pt": "Simples",
          "fr": "Simple",
          "en": "Singles",
          "ar": "الفردي"
         }
        },
        "Youssef Abdelaziz",
        {
         "sel": "EGY"
        },
        {
         "t": {
          "pt": "4-1 sobre Omar Assar (Egito)",
          "fr": "4-1 contre Omar Assar (Égypte)",
          "en": "4-1 over Omar Assar (Egypt)",
          "ar": "4-1 على عمر عصر (مصر)"
         }
        }
       ],
       [
        {
         "t": {
          "pt": "Duplas",
          "fr": "Double",
          "en": "Doubles",
          "ar": "الزوجي"
         }
        },
        "Mohamed El-Beiali e Youssef Abdelaziz",
        {
         "sel": "EGY"
        },
        ""
       ],
       [
        {
         "t": {
          "pt": "Equipes",
          "fr": "Par équipes",
          "en": "Team",
          "ar": "الفرق"
         }
        },
        {
         "t": {
          "pt": "Egito (Youssef Abdelaziz, Omar Assar e Mohamed El-Beiali)",
          "fr": "Égypte (Youssef Abdelaziz, Omar Assar et Mohamed El-Beiali)",
          "en": "Egypt (Youssef Abdelaziz, Omar Assar and Mohamed El-Beiali)",
          "ar": "مصر (يوسف عبد العزيز وعمر عصر ومحمد البيلي)"
         }
        },
        {
         "sel": "EGY"
        },
        {
         "t": {
          "pt": "3-2 sobre a Argélia",
          "fr": "3-2 contre l'Algérie",
          "en": "3-2 over Algeria",
          "ar": "3-2 على الجزائر"
         }
        }
       ],
       [
        {
         "t": {
          "pt": "Duplas mistas",
          "fr": "Double mixte",
          "en": "Mixed doubles",
          "ar": "الزوجي المختلط"
         }
        },
        "Youssef Abdelaziz e Mariam Al-Hodaby",
        {
         "sel": "EGY"
        },
        {
         "t": {
          "pt": "final só de egípcios",
          "fr": "finale 100 % égyptienne",
          "en": "all-Egyptian final",
          "ar": "نهائي مصري خالص"
         }
        }
       ]
      ]
     },
     {
      "titulo": {
       "pt": "Final por equipes: Egito 3 x 2 Argélia",
       "fr": "Finale par équipes : Égypte 3-2 Algérie",
       "en": "Team final: Egypt 3-2 Algeria",
       "ar": "نهائي الفرق: مصر 3-2 الجزائر"
      },
      "id": "final-equipes",
      "cols": [
       {
        "pt": "Jogo",
        "fr": "Match",
        "en": "Match",
        "ar": "المباراة"
       },
       {
        "pt": "Egito",
        "fr": "Égypte",
        "en": "Egypt",
        "ar": "مصر"
       },
       {
        "pt": "Argélia",
        "fr": "Algérie",
        "en": "Algeria",
        "ar": "الجزائر"
       },
       {
        "pt": "Resultado",
        "fr": "Résultat",
        "en": "Result",
        "ar": "النتيجة"
       }
      ],
      "num": [
       true,
       false,
       false,
       false
      ],
      "linhas": [
       [
        1,
        "Youssef Abdelaziz",
        "Maheidine Bella",
        {
         "t": {
          "pt": "Bella, 3-2",
          "fr": "Bella, 3-2",
          "en": "Bella, 3-2",
          "ar": "بلة 3-2"
         }
        }
       ],
       [
        2,
        "Omar Assar",
        "Stéphane Ouaiche",
        {
         "t": {
          "pt": "Assar, 3-0",
          "fr": "Assar, 3-0",
          "en": "Assar, 3-0",
          "ar": "عصر 3-0"
         }
        }
       ],
       [
        3,
        "Mohamed El-Beiali",
        "Sami Kherouf",
        {
         "t": {
          "pt": "El-Beiali, 3-2",
          "fr": "El-Beiali, 3-2",
          "en": "El-Beiali, 3-2",
          "ar": "البيلي 3-2"
         }
        }
       ],
       [
        4,
        "Youssef Abdelaziz",
        "Stéphane Ouaiche",
        {
         "t": {
          "pt": "Ouaiche, 3-1",
          "fr": "Ouaiche, 3-1",
          "en": "Ouaiche, 3-1",
          "ar": "واش 3-1"
         }
        }
       ],
       [
        5,
        "Omar Assar",
        "Maheidine Bella",
        {
         "t": {
          "pt": "Assar, 3-2 (17-15 no último game)",
          "fr": "Assar, 3-2 (17-15 dans la dernière manche)",
          "en": "Assar, 3-2 (17-15 in the last game)",
          "ar": "عصر 3-2 (17-15 في الشوط الأخير)"
         }
        }
       ]
      ]
     }
    ],
    "fontes": [
     [
      "Egyptian Streets",
      "https://egyptianstreets.com/2026/10/28/egypt-sweeps-all-seven-golds-at-african-table-tennis-championships/"
     ],
     [
      "Ahram Online",
      "https://english.ahram.org.eg/News/581092.aspx"
     ],
     [
      "ITTF",
      "https://www.ittf.com/2026/10/26/road-to-astana-champions-crowned-in-tangier-lima-and-tashkent/"
     ],
     [
      "Middle East Observer",
      "https://meobserver.news/sports-2/2026/10/27/egypt-sweeps-african-table-tennis-team-titles-in-morocco/"
     ],
     [
      "Morocco World News",
      "https://www.moroccoworldnews.com/2026/10/343235/morocco-womens-table-tennis-team-win-bronze-at-african-championships/"
     ],
     [
      "EWN",
      "https://www.ewn.co.za/the-quest-for-africas-first-olympic-table-tennis-medal"
     ]
    ]
   },
   {
    "pais": "AFR",
    "tipo": "quadro",
    "status": "encerrada",
    "temporada": "2026",
    "local": {
     "pt": "Tânger, Marrocos",
     "fr": "Tanger, Maroc",
     "en": "Tangier, Morocco",
     "ar": "طنجة، المغرب"
    },
    "datas": [
     "2026-10-18",
     "2026-10-25"
    ],
    "slug": "campeonato-africano-tenis-de-mesa-2026-feminino",
    "genero": "fem",
    "nome": {
     "pt": "Campeonato Africano de Tênis de Mesa 2026 (feminino)",
     "fr": "Championnats d'Afrique de tennis de table 2026 (femmes)",
     "en": "2026 ITTF-Africa Championships (women)",
     "ar": "بطولة أفريقيا لكرة الطاولة 2026 (سيدات)"
    },
    "descricao": {
     "pt": "As campeãs do Campeonato Africano de Tênis de Mesa de 2026, em Tânger.",
     "fr": "Les championnes des Championnats d'Afrique de tennis de table 2026 à Tanger.",
     "en": "The women's champions at the 2026 ITTF-Africa Championships in Tangier.",
     "ar": "بطلات بطولة أفريقيا لكرة الطاولة 2026 في طنجة."
    },
    "destaque": {
     "pt": "Hana Goda ganhou o quarto título africano seguido de simples ao vencer Dina Meshref por 4 a 1. O Egito conquistou o décimo título continental seguido por equipes, com 3 a 0 sobre a Tunísia na final; o Marrocos, anfitrião, ficou com o bronze.",
     "fr": "Hana Goda a remporté son quatrième titre africain consécutif en simple en battant Dina Meshref 4-1. L'Égypte a décroché son dixième titre continental consécutif par équipes, 3-0 contre la Tunisie en finale ; le Maroc, pays hôte, a pris le bronze.",
     "en": "Hana Goda won a fourth straight African singles title, beating Dina Meshref 4-1. Egypt won a tenth straight continental team title, 3-0 over Tunisia in the final; hosts Morocco took bronze.",
     "ar": "أحرزت هنا جودة لقبها الأفريقي الرابع على التوالي في الفردي بفوزها على دينا مشرف 4-1، ونالت مصر لقب الفرق القاري العاشر على التوالي بالفوز على تونس 3-0 في النهائي، فيما نال المغرب، البلد المضيف، البرونزية."
    },
    "quadros": [
     {
      "titulo": {
       "pt": "Campeãs",
       "fr": "Championnes",
       "en": "Champions",
       "ar": "البطلات"
      },
      "id": "campeas",
      "cols": [
       {
        "pt": "Prova",
        "fr": "Épreuve",
        "en": "Event",
        "ar": "المسابقة"
       },
       {
        "pt": "Campeã",
        "fr": "Championne",
        "en": "Champion",
        "ar": "البطلة"
       },
       {
        "pt": "País",
        "fr": "Pays",
        "en": "Country",
        "ar": "البلد"
       },
       {
        "pt": "Final",
        "fr": "Finale",
        "en": "Final",
        "ar": "النهائي"
       }
      ],
      "cartao": 3,
      "linhas": [
       [
        {
         "t": {
          "pt": "Simples",
          "fr": "Simple",
          "en": "Singles",
          "ar": "الفردي"
         }
        },
        "Hana Goda",
        {
         "sel": "EGY"
        },
        {
         "t": {
          "pt": "4-1 sobre Dina Meshref (Egito)",
          "fr": "4-1 contre Dina Meshref (Égypte)",
          "en": "4-1 over Dina Meshref (Egypt)",
          "ar": "4-1 على دينا مشرف (مصر)"
         }
        }
       ],
       [
        {
         "t": {
          "pt": "Duplas",
          "fr": "Double",
          "en": "Doubles",
          "ar": "الزوجي"
         }
        },
        "Hana Goda e Dina Meshref",
        {
         "sel": "EGY"
        },
        ""
       ],
       [
        {
         "t": {
          "pt": "Equipes",
          "fr": "Par équipes",
          "en": "Team",
          "ar": "الفرق"
         }
        },
        {
         "t": {
          "pt": "Egito",
          "fr": "Égypte",
          "en": "Egypt",
          "ar": "مصر"
         }
        },
        {
         "sel": "EGY"
        },
        {
         "t": {
          "pt": "3-0 sobre a Tunísia",
          "fr": "3-0 contre la Tunisie",
          "en": "3-0 over Tunisia",
          "ar": "3-0 على تونس"
         }
        }
       ],
       [
        {
         "t": {
          "pt": "Duplas mistas",
          "fr": "Double mixte",
          "en": "Mixed doubles",
          "ar": "الزوجي المختلط"
         }
        },
        "Youssef Abdelaziz e Mariam Al-Hodaby",
        {
         "sel": "EGY"
        },
        {
         "t": {
          "pt": "final só de egípcios",
          "fr": "finale 100 % égyptienne",
          "en": "all-Egyptian final",
          "ar": "نهائي مصري خالص"
         }
        }
       ]
      ],
      "nota": {
       "pt": "A seleção egípcia campeã por equipes teve Dina Meshref, Hana Goda, Mariam Al-Hodaby, Farida Badawi e Hend Fathi.",
       "fr": "L'équipe d'Égypte championne était composée de Dina Meshref, Hana Goda, Mariam Al-Hodaby, Farida Badawi et Hend Fathi.",
       "en": "Egypt's title-winning team was Dina Meshref, Hana Goda, Mariam Al-Hodaby, Farida Badawi and Hend Fathi.",
       "ar": "ضم منتخب مصر البطل دينا مشرف وهنا جودة ومريم الهودابي وفريدة بدوي وهند فتحي."
      }
     }
    ],
    "fontes": [
     [
      "Egyptian Streets",
      "https://egyptianstreets.com/2026/10/28/egypt-sweeps-all-seven-golds-at-african-table-tennis-championships/"
     ],
     [
      "Ahram Online",
      "https://english.ahram.org.eg/News/581092.aspx"
     ],
     [
      "ITTF",
      "https://www.ittf.com/2026/10/26/road-to-astana-champions-crowned-in-tangier-lima-and-tashkent/"
     ],
     [
      "Middle East Observer",
      "https://meobserver.news/sports-2/2026/10/27/egypt-sweeps-african-table-tennis-team-titles-in-morocco/"
     ],
     [
      "Morocco World News",
      "https://www.moroccoworldnews.com/2026/10/343235/morocco-womens-table-tennis-team-win-bronze-at-african-championships/"
     ],
     [
      "EWN",
      "https://www.ewn.co.za/the-quest-for-africas-first-olympic-table-tennis-medal"
     ]
    ]
   }
  ]
 }
};
