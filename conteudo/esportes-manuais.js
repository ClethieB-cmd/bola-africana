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
 }
};
