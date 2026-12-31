/* História, títulos e recordes do futebol africano, com as fontes de cada bloco.
   Seleções e países vão pelo código de três letras (o mesmo de conteudo/campeonatos.js): o site escreve o nome
   em cada idioma e põe a bandeira. Clubes vão pelo nome, com o código do país.
   Conferido em 13/11/2026. Ao atualizar um bloco, troque também a data em "ate" ou "conferido". */
"use strict";

const W = (pag) => [`Wikipedia (${decodeURIComponent(pag).replace(/_/g, " ")})`, "https://en.wikipedia.org/wiki/" + pag];

module.exports = {
  conferido: "2026-12-23",

  /* Eliminatórias da CAN 2027: [seleção, jogos, vitórias, empates, derrotas, saldo, pontos] */
  canq: {
    ate: "2026-11-17",
    sedes: ["KEN", "UGA", "TAN"],
    /* classificadas antes das duas últimas rodadas (CAF, 17/11/2026), além das três sedes */
    classificados: ["MAR", "SEN", "MLI", "BFA", "BEN", "CMR"],
    fontes: [
      ["CAF", "https://www.cafonline.com/afcon2025/news/morocco-complete-perfect-streak-burkina-faso-mali-win-to-qualify-benin-and-cameroon-join-the-2027-totalenergies-afcon-pack/"],
      ["Sofascore", "https://www.sofascore.com/football/tournament/africa/africa-cup-of-nations-qual/1848"],
      ["Africa Soccer", "https://africasoccer.com/togo-stun-algeria-as-klidje-double-inspires-3-0-africa-cup-of-nations-qualifying-win/"],
      ["Swift Sports", "https://swiftsportsug.com/2026/11/morocco-perfect-burkina-faso-and-mali-through-as-afcon-2027-field-grows-to-nine/"]
    ],
    grupos: [
      ["A", [["MAR", 4, 4, 0, 0, 9, 12], ["GAB", 4, 2, 0, 2, 1, 6], ["LES", 4, 1, 0, 3, -4, 3], ["NIG", 4, 1, 0, 3, -6, 3]]],
      ["B", [["ANG", 4, 3, 1, 0, 5, 10], ["EGY", 4, 2, 2, 0, 10, 8], ["MWI", 4, 1, 1, 2, -6, 4], ["SSD", 4, 0, 0, 4, -9, 0]]],
      ["C", [["CIV", 4, 3, 1, 0, 5, 10], ["GAM", 4, 2, 1, 1, 2, 7], ["GHA", 4, 2, 0, 2, -1, 6], ["SOM", 4, 0, 0, 4, -6, 0]]],
      ["D", [["RSA", 4, 3, 1, 0, 7, 10], ["GUI", 4, 3, 0, 1, 3, 9], ["KEN", 4, 0, 2, 2, -2, 2], ["ERI", 4, 0, 1, 3, -8, 1]]],
      ["E", [["COD", 4, 3, 1, 0, 5, 10], ["ZIM", 4, 2, 1, 1, 3, 7], ["EQG", 4, 1, 1, 2, -4, 4], ["SLE", 4, 0, 1, 3, -4, 1]]],
      ["F", [["BEN", 4, 3, 1, 0, 5, 10], ["BFA", 4, 3, 1, 0, 4, 10], ["MTN", 4, 1, 0, 3, -2, 3], ["CTA", 4, 0, 0, 4, -7, 0]]],
      ["G", [["CMR", 4, 3, 1, 0, 7, 10], ["COM", 4, 2, 1, 1, 0, 7], ["NAM", 4, 1, 0, 3, -5, 3], ["CGO", 4, 0, 2, 2, -2, 2]]],
      ["H", [["UGA", 4, 1, 3, 0, 1, 6], ["LBA", 4, 1, 2, 1, 1, 5], ["BOT", 4, 0, 4, 0, 0, 4], ["TUN", 4, 0, 3, 1, -2, 3]]],
      ["I", [["ALG", 4, 2, 1, 1, 0, 7], ["TOG", 4, 2, 0, 2, 1, 6], ["ZAM", 4, 1, 2, 1, 0, 5], ["BDI", 4, 0, 3, 1, -1, 3]]],
      ["J", [["SEN", 4, 3, 1, 0, 6, 10], ["MOZ", 4, 2, 1, 1, 3, 7], ["ETH", 4, 1, 0, 3, -2, 3], ["SDN", 4, 1, 0, 3, -7, 3]]],
      ["K", [["MLI", 4, 4, 0, 0, 6, 12], ["RWA", 4, 2, 0, 2, 0, 6], ["CPV", 4, 1, 0, 3, -3, 3], ["LBR", 4, 1, 0, 3, -3, 3]]],
      ["L", [["GNB", 4, 3, 1, 0, 7, 10], ["NGA", 4, 2, 1, 1, 0, 7], ["MAD", 4, 0, 2, 2, -3, 2], ["TAN", 4, 0, 2, 2, -4, 2]]]
    ]
  },

  /* CAN: todas as finais. [ano, sedes, campeão, placar, vice]; placar: { p, pr (prorrogação), pen, extra (jogo extra), tu (turno único), nota } */
  canFinais: [
    [1957, ["SDN"], "EGY", { p: "4–0" }, "ETH"],
    [1959, ["EGY"], "EGY", { tu: true }, "SDN"],
    [1962, ["ETH"], "ETH", { p: "4–2", pr: true }, "EGY"],
    [1963, ["GHA"], "GHA", { p: "3–0" }, "SDN"],
    [1965, ["TUN"], "GHA", { p: "3–2", pr: true }, "TUN"],
    [1968, ["ETH"], "COD", { p: "1–0" }, "GHA"],
    [1970, ["SDN"], "SDN", { p: "1–0" }, "GHA"],
    [1972, ["CMR"], "CGO", { p: "3–2" }, "MLI"],
    [1974, ["EGY"], "COD", { p: "2–2", pr: true, extra: "2–0" }, "ZAM"],
    [1976, ["ETH"], "MAR", { tu: true }, "GUI"],
    [1978, ["GHA"], "GHA", { p: "2–0" }, "UGA"],
    [1980, ["NGA"], "NGA", { p: "3–0" }, "ALG"],
    [1982, ["LBA"], "GHA", { p: "1–1", pen: "7–6" }, "LBA"],
    [1984, ["CIV"], "CMR", { p: "3–1" }, "NGA"],
    [1986, ["EGY"], "EGY", { p: "0–0", pen: "5–4" }, "CMR"],
    [1988, ["MAR"], "CMR", { p: "1–0" }, "NGA"],
    [1990, ["ALG"], "ALG", { p: "1–0" }, "NGA"],
    [1992, ["SEN"], "CIV", { p: "0–0", pen: "11–10" }, "GHA"],
    [1994, ["TUN"], "NGA", { p: "2–1" }, "ZAM"],
    [1996, ["RSA"], "RSA", { p: "2–0" }, "TUN"],
    [1998, ["BFA"], "EGY", { p: "2–0" }, "RSA"],
    [2000, ["GHA", "NGA"], "CMR", { p: "2–2", pen: "4–3" }, "NGA"],
    [2002, ["MLI"], "CMR", { p: "0–0", pen: "3–2" }, "SEN"],
    [2004, ["TUN"], "TUN", { p: "2–1" }, "MAR"],
    [2006, ["EGY"], "EGY", { p: "0–0", pen: "4–2" }, "CIV"],
    [2008, ["GHA"], "EGY", { p: "1–0" }, "CMR"],
    [2010, ["ANG"], "EGY", { p: "1–0" }, "GHA"],
    [2012, ["EQG", "GAB"], "ZAM", { p: "0–0", pen: "8–7" }, "CIV"],
    [2013, ["RSA"], "NGA", { p: "1–0" }, "BFA"],
    [2015, ["EQG"], "CIV", { p: "0–0", pen: "9–8" }, "GHA"],
    [2017, ["GAB"], "CMR", { p: "2–1" }, "EGY"],
    [2019, ["EGY"], "ALG", { p: "1–0" }, "SEN"],
    [2021, ["CMR"], "SEN", { p: "0–0", pen: "4–2" }, "EGY"],
    [2023, ["CIV"], "CIV", { p: "2–1" }, "NGA"],
    [2025, ["MAR"], "SEN", { p: "1–0", pr: true, nota: true }, "MAR"]
  ],
  /* [seleção, títulos, vices] */
  canTitulos: [["EGY", 7, 3], ["CMR", 5, 2], ["GHA", 4, 5], ["NGA", 3, 5], ["CIV", 3, 2], ["SEN", 2, 2], ["ALG", 2, 1], ["COD", 2, 0],
    ["MAR", 1, 2], ["ZAM", 1, 2], ["TUN", 1, 2], ["SDN", 1, 2], ["RSA", 1, 1], ["ETH", 1, 1], ["CGO", 1, 0]],
  canNotas: {
    final2025: {
      pt: "Final de 2025: o Senegal venceu o Marrocos por 1 a 0, na prorrogação. Em março de 2026, a Comissão de Apelação da CAF deu o título ao Marrocos (3 a 0), porque a seleção senegalesa deixou o campo durante a final. Em 24 de novembro de 2026, a Corte Arbitral do Esporte (CAS) anulou essa decisão e confirmou o título do Senegal.",
      fr: "Finale 2025 : le Sénégal a battu le Maroc 1-0 après prolongation. En mars 2026, le Jury d'appel de la CAF a attribué le titre au Maroc (3-0 sur tapis vert), car l'équipe sénégalaise avait quitté la pelouse pendant la finale. Le 24 novembre 2026, le Tribunal arbitral du sport (TAS) a annulé cette décision et confirmé le titre du Sénégal.",
      en: "2025 final: Senegal beat Morocco 1–0 after extra time. In March 2026 the CAF Appeal Board awarded the title to Morocco (3–0) because the Senegal team left the pitch during the final. On 24 November 2026 the Court of Arbitration for Sport (CAS) set that decision aside and confirmed Senegal's title.",
      ar: "نهائي 2025: فاز السنغال على المغرب 1-0 بعد التمديد. وفي مارس 2026 منحت لجنة الاستئناف في الكاف اللقب للمغرب (3-0) لأن منتخب السنغال غادر الملعب خلال النهائي. وفي 24 نوفمبر 2026 ألغت محكمة التحكيم الرياضي هذا القرار وثبّتت لقب السنغال."
    },
    nomes: {
      pt: "O Egito venceu em 1959 com o nome de República Árabe Unida. A RD Congo venceu em 1968 como Congo-Kinshasa e em 1974 como Zaire.",
      fr: "L'Égypte a gagné en 1959 sous le nom de République arabe unie. La RD Congo a gagné en 1968 sous le nom de Congo-Kinshasa et en 1974 sous celui de Zaïre.",
      en: "Egypt won in 1959 as the United Arab Republic. DR Congo won in 1968 as Congo-Kinshasa and in 1974 as Zaire.",
      ar: "فازت مصر عام 1959 باسم الجمهورية العربية المتحدة، وفازت الكونغو الديمقراطية عام 1968 باسم الكونغو كينشاسا وعام 1974 باسم زائير."
    }
  },
  canRecordes: {
    artilheiro: ["Samuel Eto'o", "CMR", 18],
    maisTitulos: [["Essam El Hadary", "EGY"], ["Ahmed Hassan", "EGY"], 4],
    maisJogos: [["Rigobert Song", "CMR"], ["André Ayew", "GHA"], 36]
  },
  canFontes: [W("Africa_Cup_of_Nations"), W("Africa_Cup_of_Nations_records_and_statistics"),
    ["beIN Sports", "https://www.beinsports.com/en-us/soccer/africa-cup-of-nations/articles/caf-appeals-board-declares-morocco-afcon-2025-champions-2026-03-17"],
    ["Al Jazeera (CAS, 24/11/2026)", "https://www.aljazeera.com/sports/2026/11/24/senegal-reinstated-as-2025-africa-cup-of-nations-winners-over-morocco"],
    ["AllAfrica (CAS)", "https://allafrica.com/stories/202611250080.html"]],

  /* Liga dos Campeões da CAF: [clube, país, títulos, anos] */
  clClubes: [
    ["Al Ahly", "EGY", 12, [1982, 1987, 2001, 2005, 2006, 2008, 2012, 2013, 2020, 2021, 2023, 2024]],
    ["Zamalek", "EGY", 5, [1984, 1986, 1993, 1996, 2002]],
    ["TP Mazembe", "COD", 5, [1967, 1968, 2009, 2010, 2015]],
    ["Espérance de Tunis", "TUN", 4, [1994, 2011, 2018, 2019]],
    ["Wydad AC", "MAR", 3, [1992, 2017, 2022]],
    ["Hafia FC", "GUI", 3, [1972, 1975, 1977]],
    ["Raja CA", "MAR", 3, [1989, 1997, 1999]],
    ["Canon Yaoundé", "CMR", 3, [1971, 1978, 1980]],
    ["Asante Kotoko", "GHA", 2, [1970, 1983]],
    ["Mamelodi Sundowns", "RSA", 2, [2016, 2026]],
    ["JS Kabylie", "ALG", 2, [1981, 1990]],
    ["ES Sétif", "ALG", 2, [1988, 2014]],
    ["Enyimba", "NGA", 2, [2003, 2004]],
    ["Vita Club", "COD", 1, [1973]],
    ["Hearts of Oak", "GHA", 1, [2000]],
    ["Étoile du Sahel", "TUN", 1, [2007]],
    ["Ismaily", "EGY", 1, [1969]],
    ["AS FAR", "MAR", 1, [1985]],
    ["Orlando Pirates", "RSA", 1, [1995]],
    ["ASEC Mimosas", "CIV", 1, [1998]],
    ["Oryx Douala", "CMR", 1, [1965]],
    ["Stade d'Abidjan", "CIV", 1, [1966]],
    ["CARA Brazzaville", "CGO", 1, [1974]],
    ["MC Alger", "ALG", 1, [1976]],
    ["Union Douala", "CMR", 1, [1979]],
    ["Club Africain", "TUN", 1, [1991]],
    ["Pyramids", "EGY", 1, [2025]]
  ],
  clPaises: [["EGY", 19], ["MAR", 7], ["TUN", 6], ["COD", 6], ["ALG", 5], ["CMR", 5], ["GHA", 3], ["RSA", 3], ["GUI", 3], ["NGA", 2], ["CIV", 2], ["CGO", 1]],
  /* [temporada, campeão, país, vice, país] */
  clFinais: [[2026, "Mamelodi Sundowns", "RSA", "AS FAR", "MAR"], [2025, "Pyramids", "EGY", "Mamelodi Sundowns", "RSA"], [2024, "Al Ahly", "EGY", "Espérance de Tunis", "TUN"],
    [2023, "Al Ahly", "EGY", "Wydad AC", "MAR"], [2022, "Wydad AC", "MAR", "Al Ahly", "EGY"]],
  clFontes: [W("CAF_Champions_League")],
  /* todas as finais da Liga dos Campeões (Copa dos Clubes Campeões até 1996), pelo ano em que a final foi jogada.
     [ano, campeão, país, placar, vice, país, nome do campeão na época, nome do vice na época].
     Placar do campeão, somando ida e volta. unico: jogo único; pen: pênaltis (true, sem placar, quando as fontes divergem);
     fora: gols fora de casa; wo: o adversário não foi ao jogo extra; extra: jogo extra; interrompida: partida interrompida.
     Campeões, vices e placares iguais na Wikipedia e na RSSSF, conferidos em 23/12/2026. Em 1976 as fontes divergem nos pênaltis (3–1 e 4–1). */
  clFinaisTodas: [
    [1965, "Oryx Douala", "CMR", { p: "2–1", unico: true }, "Stade Malien", "MLI"],
    [1966, "Stade d'Abidjan", "CIV", { p: "5–4" }, "Real Bamako", "MLI"],
    [1967, "TP Mazembe", "COD", { p: "3–3", wo: true }, "Asante Kotoko", "GHA", "TP Englebert", null],
    [1968, "TP Mazembe", "COD", { p: "6–4" }, "Étoile Filante", "TOG", "TP Englebert", null],
    [1969, "Ismaily", "EGY", { p: "5–3" }, "TP Mazembe", "COD", null, "TP Englebert"],
    [1970, "Asante Kotoko", "GHA", { p: "3–2" }, "TP Mazembe", "COD", null, "TP Englebert"],
    [1971, "Canon Yaoundé", "CMR", { p: "2–3", extra: "1–0", interrompida: true }, "Asante Kotoko", "GHA"],
    [1972, "Hafia FC", "GUI", { p: "7–4" }, "Simba FC", "UGA"],
    [1973, "Vita Club", "COD", { p: "5–4" }, "Asante Kotoko", "GHA"],
    [1974, "CARA Brazzaville", "CGO", { p: "6–3" }, "Ghazl El Mahalla", "EGY"],
    [1975, "Hafia FC", "GUI", { p: "3–1" }, "Enugu Rangers", "NGA"],
    [1976, "MC Alger", "ALG", { p: "3–3", pen: true }, "Hafia FC", "GUI"],
    [1977, "Hafia FC", "GUI", { p: "4–2" }, "Hearts of Oak", "GHA"],
    [1978, "Canon Yaoundé", "CMR", { p: "2–0" }, "Hafia FC", "GUI"],
    [1979, "Union Douala", "CMR", { p: "1–1", pen: "5–3" }, "Hearts of Oak", "GHA"],
    [1980, "Canon Yaoundé", "CMR", { p: "5–2" }, "AS Bilima", "COD"],
    [1981, "JS Kabylie", "ALG", { p: "5–0" }, "Vita Club", "COD", "JE Tizi Ouzou", null],
    [1982, "Al Ahly", "EGY", { p: "4–1" }, "Asante Kotoko", "GHA"],
    [1983, "Asante Kotoko", "GHA", { p: "1–0" }, "Al Ahly", "EGY"],
    [1984, "Zamalek", "EGY", { p: "3–0" }, "Shooting Stars", "NGA"],
    [1985, "AS FAR", "MAR", { p: "6–3" }, "AS Bilima", "COD"],
    [1986, "Zamalek", "EGY", { p: "2–2", pen: "4–2" }, "Africa Sports", "CIV"],
    [1987, "Al Ahly", "EGY", { p: "2–0" }, "Al Hilal", "SDN"],
    [1988, "ES Sétif", "ALG", { p: "4–1" }, "Heartland", "NGA", null, "Iwuanyanwu"],
    [1989, "Raja CA", "MAR", { p: "1–1", pen: "4–2" }, "MC Oran", "ALG"],
    [1990, "JS Kabylie", "ALG", { p: "1–1", pen: "5–3" }, "Nkana", "ZAM"],
    [1991, "Club Africain", "TUN", { p: "7–3" }, "SC Villa", "UGA"],
    [1992, "Wydad AC", "MAR", { p: "2–0" }, "Al Hilal", "SDN"],
    [1993, "Zamalek", "EGY", { p: "0–0", pen: "7–6" }, "Asante Kotoko", "GHA"],
    [1994, "Espérance de Tunis", "TUN", { p: "3–1" }, "Zamalek", "EGY"],
    [1995, "Orlando Pirates", "RSA", { p: "3–2" }, "ASEC Mimosas", "CIV"],
    [1996, "Zamalek", "EGY", { p: "3–3", pen: "5–4" }, "Shooting Stars", "NGA"],
    [1997, "Raja CA", "MAR", { p: "1–1", pen: "5–4" }, "Obuasi Goldfields", "GHA"],
    [1998, "ASEC Mimosas", "CIV", { p: "4–2" }, "Dynamos", "ZIM"],
    [1999, "Raja CA", "MAR", { p: "0–0", pen: "4–3" }, "Espérance de Tunis", "TUN"],
    [2000, "Hearts of Oak", "GHA", { p: "5–2" }, "Espérance de Tunis", "TUN"],
    [2001, "Al Ahly", "EGY", { p: "4–1" }, "Mamelodi Sundowns", "RSA"],
    [2002, "Zamalek", "EGY", { p: "1–0" }, "Raja CA", "MAR"],
    [2003, "Enyimba", "NGA", { p: "2–1" }, "Ismaily", "EGY"],
    [2004, "Enyimba", "NGA", { p: "3–3", pen: "5–3" }, "Étoile du Sahel", "TUN"],
    [2005, "Al Ahly", "EGY", { p: "3–0" }, "Étoile du Sahel", "TUN"],
    [2006, "Al Ahly", "EGY", { p: "2–1" }, "CS Sfaxien", "TUN"],
    [2007, "Étoile du Sahel", "TUN", { p: "3–1" }, "Al Ahly", "EGY"],
    [2008, "Al Ahly", "EGY", { p: "4–2" }, "Coton Sport", "CMR"],
    [2009, "TP Mazembe", "COD", { p: "2–2", fora: true }, "Heartland", "NGA"],
    [2010, "TP Mazembe", "COD", { p: "6–1" }, "Espérance de Tunis", "TUN"],
    [2011, "Espérance de Tunis", "TUN", { p: "1–0" }, "Wydad AC", "MAR"],
    [2012, "Al Ahly", "EGY", { p: "3–2" }, "Espérance de Tunis", "TUN"],
    [2013, "Al Ahly", "EGY", { p: "3–1" }, "Orlando Pirates", "RSA"],
    [2014, "ES Sétif", "ALG", { p: "3–3", fora: true }, "Vita Club", "COD"],
    [2015, "TP Mazembe", "COD", { p: "4–1" }, "USM Alger", "ALG"],
    [2016, "Mamelodi Sundowns", "RSA", { p: "3–1" }, "Zamalek", "EGY"],
    [2017, "Wydad AC", "MAR", { p: "2–1" }, "Al Ahly", "EGY"],
    [2018, "Espérance de Tunis", "TUN", { p: "4–3" }, "Al Ahly", "EGY"],
    [2019, "Espérance de Tunis", "TUN", { p: "4–1", interrompida: true }, "Wydad AC", "MAR"],
    [2020, "Al Ahly", "EGY", { p: "2–1", unico: true }, "Zamalek", "EGY"],
    [2021, "Al Ahly", "EGY", { p: "3–0", unico: true }, "Kaizer Chiefs", "RSA"],
    [2022, "Wydad AC", "MAR", { p: "2–0", unico: true }, "Al Ahly", "EGY"],
    [2023, "Al Ahly", "EGY", { p: "3–2" }, "Wydad AC", "MAR"],
    [2024, "Al Ahly", "EGY", { p: "1–0" }, "Espérance de Tunis", "TUN"],
    [2025, "Pyramids", "EGY", { p: "3–2" }, "Mamelodi Sundowns", "RSA"],
    [2026, "Mamelodi Sundowns", "RSA", { p: "2–1" }, "AS FAR", "MAR"] ],
  /* os maiores campeões: [clube, país, fundação, cidade, nota]. Fundação e cidade conferidas em duas fontes em 23/12/2026
     (Wikipedia e, conforme o clube, Sofascore, CAF, Olympedia, worldfootball.net ou Cameroon Tribune) */
  clPerfis: [
    ["Al Ahly", "EGY", 1907, { pt: "Cairo", fr: "Le Caire", en: "Cairo", ar: "القاهرة" }, null],
    ["Zamalek", "EGY", 1911, { pt: "Cairo", fr: "Le Caire", en: "Cairo", ar: "القاهرة" }, null],
    ["TP Mazembe", "COD", 1939, { pt: "Lubumbashi", fr: "Lubumbashi", en: "Lubumbashi", ar: "لوبومباشي" }, { pt: "Os títulos de 1967 e 1968 vieram com o nome TP Englebert.", fr: "Les titres de 1967 et 1968 ont été remportés sous le nom de TP Englebert.", en: "The 1967 and 1968 titles were won under the name TP Englebert.", ar: "تحقق لقبا 1967 و1968 تحت اسم تي بي إنغلبير." }],
    ["Espérance de Tunis", "TUN", 1919, { pt: "Túnis", fr: "Tunis", en: "Tunis", ar: "تونس" }, null],
    ["Wydad AC", "MAR", 1937, { pt: "Casablanca", fr: "Casablanca", en: "Casablanca", ar: "الدار البيضاء" }, null],
    ["Raja CA", "MAR", 1949, { pt: "Casablanca", fr: "Casablanca", en: "Casablanca", ar: "الدار البيضاء" }, { pt: "Campeão em 1997, a primeira edição com fase de grupos.", fr: "Vainqueur en 1997, première édition avec une phase de groupes.", en: "Won the 1997 edition, the first with a group stage.", ar: "توج بنسخة 1997، أول نسخة بدور المجموعات." }],
    ["Hafia FC", "GUI", 1951, { pt: "Conacri", fr: "Conakry", en: "Conakry", ar: "كوناكري" }, { pt: "Primeiro tricampeão: em 1977 ficou de vez com o troféu original, doado por Kwame Nkrumah.", fr: "Premier triple vainqueur : en 1977, le club a gardé définitivement le trophée original, offert par Kwame Nkrumah.", en: "The first three-time winner: in 1977 it kept the original trophy, donated by Kwame Nkrumah, for good.", ar: "أول فريق يتوج ثلاث مرات: احتفظ نهائياً عام 1977 بالكأس الأصلية التي أهداها كوامي نكروما." }],
    ["Canon Yaoundé", "CMR", 1930, { pt: "Yaoundé", fr: "Yaoundé", en: "Yaoundé", ar: "ياوندي" }, { pt: "Venceu as três finais que disputou.", fr: "A remporté les trois finales qu'il a disputées.", en: "Won all three finals it played.", ar: "فاز في النهائيات الثلاثة التي خاضها." }]
  ],
  clFontesHist: [W("List_of_African_Cup_of_Champions_Clubs_and_CAF_Champions_League_finals"), ["RSSSF", "https://rsssf.org/tablesa/af1.html"], ["CAF", "https://www.cafonline.com/caf-champions-league/news/all-you-need-to-know-about-past-winners-of-the-caf-champions-league/"], ["Guinéenews", "https://guineenews.org/2018/12/18/devoir-de-memoire-il-y-a-21-ans-le-hafia-fc-sadjugeait-un-trophee-continental/"]],
  clfFontes2026: [["CAF", "https://www.cafonline.com/caf-womens-champions-league/news/as-far-make-history-with-third-african-womens-title-after-beating-sundowns-in-final/"], ["TimesLIVE", "https://www.timeslive.co.za/sport/soccer/2026-11-15-womens-champions-league-title-a-step-too-far-for-sundowns-as-rabat-lift-trophy/"]],

  /* Copa das Confederações da CAF */
  ccClubes: [
    ["RS Berkane", "MAR", 3, [2020, 2022, 2025]],
    ["CS Sfaxien", "TUN", 3, [2007, 2008, 2013]],
    ["Étoile du Sahel", "TUN", 2, [2006, 2015]],
    ["TP Mazembe", "COD", 2, [2016, 2017]],
    ["Zamalek", "EGY", 2, [2019, 2024]],
    ["Raja CA", "MAR", 2, [2018, 2021]],
    ["USM Alger", "ALG", 2, [2023, 2026]],
    ["AS FAR", "MAR", 1, [2005]],
    ["Hearts of Oak", "GHA", 1, [2004]],
    ["Stade Malien", "MLI", 1, [2009]],
    ["FUS Rabat", "MAR", 1, [2010]],
    ["MAS Fès", "MAR", 1, [2011]],
    ["AC Léopards", "CGO", 1, [2012]],
    ["Al Ahly", "EGY", 1, [2014]]
  ],
  ccPaises: [["MAR", 8], ["TUN", 5], ["EGY", 3], ["ALG", 2], ["COD", 2], ["GHA", 1], ["MLI", 1], ["CGO", 1]],
  ccFinais: [[2026, "USM Alger", "ALG", "Zamalek", "EGY"], [2025, "RS Berkane", "MAR", "Simba", "TAN"], [2024, "Zamalek", "EGY", "RS Berkane", "MAR"],
    [2023, "USM Alger", "ALG", "Young Africans", "TAN"], [2022, "RS Berkane", "MAR", "Orlando Pirates", "RSA"]],
  ccFontes: [W("CAF_Confederation_Cup")],

  /* CAN Feminina: finais desde 1998 e títulos */
  canfFinais: [
    [1998, ["NGA"], "NGA", { p: "2–0" }, "GHA"],
    [2000, ["RSA"], "NGA", { p: "2–0", interrompida: true }, "RSA"],
    [2002, ["NGA"], "NGA", { p: "2–0" }, "GHA"],
    [2004, ["RSA"], "NGA", { p: "5–0" }, "CMR"],
    [2006, ["NGA"], "NGA", { p: "1–0" }, "GHA"],
    [2008, ["EQG"], "EQG", { p: "2–1" }, "RSA"],
    [2010, ["RSA"], "NGA", { p: "4–2" }, "EQG"],
    [2012, ["EQG"], "EQG", { p: "4–0" }, "RSA"],
    [2014, ["NAM"], "NGA", { p: "2–0" }, "CMR"],
    [2016, ["CMR"], "NGA", { p: "1–0" }, "CMR"],
    [2018, ["GHA"], "NGA", { p: "0–0", pen: "4–3" }, "RSA"],
    [2022, ["MAR"], "RSA", { p: "2–1" }, "MAR"],
    [2024, ["MAR"], "NGA", { p: "3–2" }, "MAR"],
    [2026, ["MAR"], "CMR", { p: "3–0" }, "MWI"]
  ],
  canfTitulos: [["NGA", 10], ["EQG", 2], ["RSA", 1], ["CMR", 1]],
  canfNota: {
    pt: "A conta de 10 títulos da Nigéria, usada pela CAF e pela imprensa, começa em 1998. A Nigéria também venceu as edições de 1991 e 1995, disputadas em jogos de ida e volta. A edição de 2020 foi cancelada.",
    fr: "Le total de 10 titres du Nigeria, utilisé par la CAF et la presse, commence en 1998. Le Nigeria a aussi remporté les éditions 1991 et 1995, disputées en matchs aller-retour. L'édition 2020 a été annulée.",
    en: "Nigeria's count of 10 titles, used by CAF and the press, starts in 1998. Nigeria also won the 1991 and 1995 editions, played over two legs. The 2020 edition was cancelled.",
    ar: "يبدأ احتساب ألقاب نيجيريا العشرة، المعتمد لدى الكاف والصحافة، من عام 1998. وفازت نيجيريا أيضاً بنسختي 1991 و1995 اللتين أقيمتا بنظام الذهاب والإياب. وأُلغيت نسخة 2020."
  },
  canfFontes: [W("Women%27s_Africa_Cup_of_Nations"), ["Graphic Online", "https://www.graphic.com.gh/sports/sports-news/nigeria-win-10th-wafcon-title-after-stunning-comeback-against-morocco.html"]],

  /* Liga dos Campeões Feminina: [temporada, campeão, país, placar, vice, país] */
  clfFinais: [[2026, "AS FAR", "MAR", "3–1", "Mamelodi Sundowns", "RSA"], [2025, "AS FAR", "MAR", "2–1", "ASEC Mimosas", "CIV"], [2024, "TP Mazembe", "COD", "1–0", "AS FAR", "MAR"], [2023, "Mamelodi Sundowns", "RSA", "3–0", "SC Casablanca", "MAR"],
    [2022, "AS FAR", "MAR", "4–0", "Mamelodi Sundowns", "RSA"], [2021, "Mamelodi Sundowns", "RSA", "2–0", "Hasaacas Ladies", "GHA"]],
  clfFontes: [W("CAF_Women%27s_Champions_League")],
  /* Liga dos Campeões Feminina 2026, no Egito: fase de grupos (1 a 8/11/2026). [posição, clube, país, J, V, E, D, SG, Pts].
     Números iguais no FotMob e no Sofascore, conferidos em 31/12/2026. Nos empates em pontos, a ordem é a da CAF (confronto
     direto): Lekié à frente do FC Masar e Kawempe à frente do Ampem Darkoa; os dois primeiros de cada grupo foram às semifinais */
  clfGrupos: {
    edicao: 2026,
    grupos: [
      ["A", [["Mamelodi Sundowns", "RSA", 3, 2, 1, 0, 4, 7], ["Lekié Football Filles", "CMR", 3, 1, 1, 1, 0, 4], ["FC Masar", "EGY", 3, 1, 1, 1, 2, 4], ["FUS Rabat", "MAR", 3, 0, 1, 2, -6, 1]]],
      ["B", [["AS FAR", "MAR", 3, 2, 0, 1, 7, 6], ["Kawempe Muslim Ladies", "UGA", 3, 2, 0, 1, 3, 6], ["Ampem Darkoa", "GHA", 3, 2, 0, 1, 3, 6], ["USFAS Bamako", "MLI", 3, 0, 0, 3, -13, 0]]]
    ],
    fontes: [["FotMob", "https://www.fotmob.com/leagues/11011/table/caf-womens-champions-league"], ["Sofascore", "https://www.sofascore.com/football/tournament/africa/caf-womens-champions-league/21446"],
      ["CAF", "https://www.cafonline.com/caf-womens-champions-league/news/caf-womens-champions-league-five-defining-moments-from-a-dramatic-group-stage-in-egypt/"]]
  },

  /* Jogador e Jogadora Africanos do Ano (CAF): [ano, nome, seleção, clube] */
  potyM: [
    [2025, "Achraf Hakimi", "MAR", "Paris Saint-Germain"], [2024, "Ademola Lookman", "NGA", "Atalanta"], [2023, "Victor Osimhen", "NGA", "Napoli"],
    [2022, "Sadio Mané", "SEN", "Bayern de Munique"], [2019, "Sadio Mané", "SEN", "Liverpool"], [2018, "Mohamed Salah", "EGY", "Liverpool"],
    [2017, "Mohamed Salah", "EGY", "Liverpool"], [2016, "Riyad Mahrez", "ALG", "Leicester City"], [2015, "Pierre-Emerick Aubameyang", "GAB", "Borussia Dortmund"],
    [2014, "Yaya Touré", "CIV", "Manchester City"], [2013, "Yaya Touré", "CIV", "Manchester City"], [2012, "Yaya Touré", "CIV", "Manchester City"],
    [2011, "Yaya Touré", "CIV", "Manchester City"], [2010, "Samuel Eto'o", "CMR", "Inter de Milão"], [2009, "Didier Drogba", "CIV", "Chelsea"],
    [2008, "Emmanuel Adebayor", "TOG", "Arsenal"], [2007, "Frédéric Kanouté", "MLI", "Sevilla"], [2006, "Didier Drogba", "CIV", "Chelsea"],
    [2005, "Samuel Eto'o", "CMR", "Barcelona"], [2004, "Samuel Eto'o", "CMR", "Barcelona"], [2003, "Samuel Eto'o", "CMR", "Mallorca"],
    [2002, "El Hadji Diouf", "SEN", "Liverpool"], [2001, "El Hadji Diouf", "SEN", "Lens"], [2000, "Patrick Mboma", "CMR", "Parma"],
    [1999, "Nwankwo Kanu", "NGA", "Arsenal"], [1998, "Mustapha Hadji", "MAR", "Deportivo La Coruña"], [1997, "Victor Ikpeba", "NGA", "Monaco"],
    [1996, "Nwankwo Kanu", "NGA", "Inter de Milão"], [1995, "George Weah", "LBR", "Milan"], [1994, "Emmanuel Amunike", "NGA", "Sporting"],
    [1993, "Rashidi Yekini", "NGA", "Vitória de Setúbal"], [1992, "Abedi Pelé", "GHA", "Olympique de Marseille"]
  ],
  potyF: [
    [2025, "Ghizlane Chebbak", "MAR"], [2024, "Barbra Banda", "ZAM"], [2023, "Asisat Oshoala", "NGA"], [2022, "Asisat Oshoala", "NGA"],
    [2019, "Asisat Oshoala", "NGA"], [2018, "Thembi Kgatlana", "RSA"], [2017, "Asisat Oshoala", "NGA"], [2016, "Asisat Oshoala", "NGA"],
    [2015, "Gaëlle Enganamouit", "CMR"], [2014, "Asisat Oshoala", "NGA"], [2012, "Genoveva Añonma", "EQG"], [2011, "Perpetua Nkwocha", "NGA"],
    [2010, "Perpetua Nkwocha", "NGA"], [2008, "Noko Matlou", "RSA"], [2007, "Cynthia Uwak", "NGA"], [2006, "Cynthia Uwak", "NGA"],
    [2005, "Perpetua Nkwocha", "NGA"], [2004, "Perpetua Nkwocha", "NGA"], [2003, "Adjoa Bayor", "GHA"], [2002, "Alberta Sackey", "GHA"], [2001, "Mercy Akide", "NGA"]
  ],
  potyFontes: [W("African_Footballer_of_the_Year"), W("African_Women%27s_Footballer_of_the_Year")]
};
