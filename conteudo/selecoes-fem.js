/* SELEÇÕES FEMININAS: dados da aba Feminino das páginas da CAN 2027, do CHAN e das Eliminatórias da Copa.
   Gerado por gerar_fem.js. Cada número publicado bate em pelo menos duas fontes.
     can.jogos     os 34 jogos da CAN Feminina 2026, no Marrocos
                   [data UTC, casa, fora, gols casa, gols fora, fase, vencedora nos pênaltis, placar dos pênaltis]
                   fase: A a D = grupo; qf, sf, 3o, f = mata-mata; pi = repescagem africana para a Copa do Mundo,
                   disputada pelas quatro eliminadas nas quartas. Placares, pênaltis e tabelas: Sofascore e FotMob.
     can.grupos    [posição, seleção, jogos, vitórias, empates, derrotas, gols pró, gols contra, pontos]
     can.stats     listas [nome, seleção, número] dos 34 jogos. Gols e cartões: o mesmo número no Sofascore e no FotMob.
                   Assistências: o mesmo número no FotMob e no Flashscore (o Sofascore registra menos assistências).
                   O Sofascore divide Safi N'Sira (Costa do Marfim) em duas fichas; os números são a soma das duas.
     mundq         caminho africano para a Copa do Mundo Feminina de 2027: as semifinalistas da CAN Feminina se
                   classificaram; África do Sul e Gana foram à repescagem intercontinental da FIFA.
                   jogos: fase preliminar da repescagem (só os jogos de África do Sul e Gana), Sofascore e FotMob.
                   final: jogos da fase final, em jogo único; as datas ainda não foram confirmadas pela FIFA. */
"use strict";

module.exports = {
  conferido: "2026-12-23",
  can: {
    edicao: 2026,
    campea: "CMR",
    fontes: [["Sofascore","https://www.sofascore.com/football/tournament/africa/africa-cup-of-nations-women/9558"],["FotMob","https://www.fotmob.com/leagues/10371/fixtures/womens-africa-cup-nations"]],
    jogos: [
      ["2026-07-26T17:00Z","ALG","SEN",2,0,"A",null,null],
      ["2026-07-26T20:00Z","MAR","KEN",4,0,"A",null,null],
      ["2026-07-27T17:00Z","RSA","TAN",1,2,"B",null,null],
      ["2026-07-27T20:00Z","CIV","BFA",4,1,"B",null,null],
      ["2026-07-28T17:00Z","ZAM","EGY",6,0,"C",null,null],
      ["2026-07-28T20:00Z","NGA","MWI",2,3,"C",null,null],
      ["2026-07-29T17:00Z","GHA","CPV",2,0,"D",null,null],
      ["2026-07-29T20:00Z","CMR","MLI",2,1,"D",null,null],
      ["2026-07-30T17:00Z","SEN","KEN",1,0,"A",null,null],
      ["2026-07-30T20:00Z","MAR","ALG",1,0,"A",null,null],
      ["2026-07-31T17:00Z","RSA","CIV",2,2,"B",null,null],
      ["2026-07-31T20:00Z","BFA","TAN",2,1,"B",null,null],
      ["2026-08-01T17:00Z","EGY","MWI",1,3,"C",null,null],
      ["2026-08-01T20:00Z","NGA","ZAM",1,0,"C",null,null],
      ["2026-08-02T17:00Z","GHA","CMR",0,1,"D",null,null],
      ["2026-08-02T20:00Z","MLI","CPV",3,2,"D",null,null],
      ["2026-08-03T20:00Z","KEN","ALG",0,2,"A",null,null],
      ["2026-08-03T20:00Z","SEN","MAR",0,0,"A",null,null],
      ["2026-08-04T20:00Z","BFA","RSA",0,1,"B",null,null],
      ["2026-08-04T20:00Z","TAN","CIV",1,2,"B",null,null],
      ["2026-08-05T20:00Z","EGY","NGA",2,6,"C",null,null],
      ["2026-08-05T20:00Z","MWI","ZAM",1,2,"C",null,null],
      ["2026-08-06T20:00Z","CPV","CMR",1,1,"D",null,null],
      ["2026-08-06T20:00Z","MLI","GHA",1,1,"D",null,null],
      ["2026-08-08T17:00Z","CIV","ALG",1,2,"qf",null,null],
      ["2026-08-08T20:00Z","MAR","RSA",2,1,"qf",null,null],
      ["2026-08-09T17:00Z","CMR","NGA",1,0,"qf",null,null],
      ["2026-08-09T20:00Z","MWI","GHA",2,1,"qf",null,null],
      ["2026-08-12T17:00Z","ALG","MWI",1,3,"sf",null,null],
      ["2026-08-12T20:00Z","MAR","CMR",0,0,"sf","CMR","1-3"],
      ["2026-08-13T17:00Z","CIV","GHA",1,2,"pi",null,null],
      ["2026-08-13T20:00Z","RSA","NGA",2,1,"pi",null,null],
      ["2026-08-15T17:00Z","MAR","ALG",1,1,"3o","ALG","2-3"],
      ["2026-08-16T19:00Z","CMR","MWI",3,0,"f",null,null]
    ],
    grupos: [
      [
        [1,"MAR",3,2,1,0,5,0,7],
        [2,"ALG",3,2,0,1,4,1,6],
        [3,"SEN",3,1,1,1,1,2,4],
        [4,"KEN",3,0,0,3,0,7,0]
      ],
      [
        [1,"CIV",3,2,1,0,8,4,7],
        [2,"RSA",3,1,1,1,4,4,4],
        [3,"BFA",3,1,0,2,3,6,3],
        [4,"TAN",3,1,0,2,4,5,3]
      ],
      [
        [1,"MWI",3,2,0,1,7,5,6],
        [2,"NGA",3,2,0,1,9,5,6],
        [3,"ZAM",3,2,0,1,8,2,6],
        [4,"EGY",3,0,0,3,3,15,0]
      ],
      [
        [1,"CMR",3,2,1,0,4,2,7],
        [2,"GHA",3,1,1,1,3,2,4],
        [3,"MLI",3,1,1,1,5,5,4],
        [4,"CPV",3,0,1,2,3,6,1]
      ]
    ],
    stats: {
      fontes: [["Sofascore","https://www.sofascore.com/football/tournament/africa/africa-cup-of-nations-women/9558"],["FotMob","https://www.fotmob.com/leagues/10371/stats/womens-africa-cup-nations"]],
      fontesAssist: [["FotMob","https://www.fotmob.com/leagues/10371/stats/womens-africa-cup-nations"],["Flashscore","https://www.flashscore.com/football/africa/africa-cup-of-nations-women/standings/CQsszyQ8/top-scorers/"]],
      artilharia: [
        ["Barbra Banda","ZAM",5],
        ["Inès Konan","CIV",5],
        ["Marie Ngah","CMR",5],
        ["Temwa Chawinga","MWI",5],
        ["Tabitha Chawinga","MWI",4],
        ["Thembi Kgatlana","RSA",4],
        ["Asisat Oshoala","NGA",2],
        ["Christy Ucheibe","NGA",2],
        ["Diana Msewa","TAN",2],
        ["Grace Ruth Sery","CIV",2],
        ["Ibtissam Jraïdi","MAR",2],
        ["Marine Dafeur","ALG",2],
        ["Nadine Ghazi","EGY",2],
        ["Rasheedat Ajibade","NGA",2],
        ["Rose Kadzere","MWI",2],
        ["Safi N'Sira","CIV",2],
        ["Sakina Ouzraoui","MAR",2],
        ["Uchenna Kanu","NGA",2]
      ],
      assistencias: [
        ["Hanane Aït El Haj","MAR",5],
        ["Safi N'Sira","CIV",3],
        ["Aïssata Traoré","MLI",2],
        ["Benadetta Mkandawire","MWI",2],
        ["Marine Dafeur","ALG",2],
        ["Naomi Eto","CMR",2],
        ["Rinsola Babajide","NGA",2],
        ["Temwa Chawinga","MWI",2]
      ],
      amarelos: [
        ["Hanane Aït El Haj","MAR",3],
        ["Sanaâ Mssoudy","MAR",3],
        ["Achta Toko","CMR",2],
        ["Aisha Mnunka","TAN",2],
        ["Anastasie Gbéhi","CIV",2],
        ["Charlène Meyong","CMR",2],
        ["Geneviève Ngo Mbeleck","CMR",2],
        ["Jennifer Cudjoe","GHA",2],
        ["Jennifer Echegini","NGA",2],
        ["Kautar Azraf Aouragh","MAR",2],
        ["Leticia Chinyamula","MWI",2],
        ["Madyina Nguluwe","MWI",2],
        ["Mélissa Bethi","ALG",2],
        ["Michelle Alozie","NGA",2],
        ["Monique Ngock","CMR",2],
        ["Portia Boakye","GHA",2],
        ["Rose Kadzere","MWI",2],
        ["Rosemonde Kouassi","CIV",2],
        ["Saratou Traoré","MLI",2]
      ],
      vermelhos: [
        ["Diana Borges","CPV",1],
        ["Faoziatou Ouedraogo","BFA",1],
        ["Hasnath Ubamba","TAN",1],
        ["Morgane Belkhiter","ALG",1],
        ["Oluwatosin Blessing Demehin","NGA",1],
        ["Refiloe Jane","RSA",1],
        ["Rose Alufandika","MWI",1],
        ["Rose Kadzere","MWI",1],
        ["Safi N'Sira","CIV",1]
      ]
    }
  },
  mundq: {
    classificadas: ["MAR", "ALG", "CMR", "MWI"],
    final: [["VEN", "RSA"], ["HAI", "GHA"]],
    fontesJ: [["Sofascore","https://www.sofascore.com/football/tournament/world/world-championship-women-concacafconmebol-qual-playoffs/11610"],["FotMob","https://www.fotmob.com/leagues/10359/fixtures/world-cup-qualification-inter-confederation"]],
    jogos: [
      ["2026-11-28T14:00Z","TPE","RSA",0,1,"pre"],
      ["2026-11-28T19:00Z","GHA","ECU",2,1,"pre"],
      ["2026-12-01T16:30Z","UZB","GHA",0,3,"pre"],
      ["2026-12-01T19:00Z","RSA","ECU",1,0,"pre"],
      ["2026-12-05T17:00Z","PNG","GHA",0,7,"pre"],
      ["2026-12-05T17:00Z","RSA","UZB",3,0,"pre"]
    ],
    numeros: {
      atual: { pt: "Classificadas: {x}", fr: "Qualifiées : {x}", en: "Qualified: {x}", ar: "المتأهلات: {x}" },
      classificadas: ["MAR", "ALG", "CMR", "MWI"],
      itens: [
        ["4", { pt: "vagas diretas da África, para as semifinalistas da CAN Feminina 2026", fr: "places directes pour l'Afrique, attribuées aux demi-finalistes de la CAN féminine 2026", en: "direct places for Africa, for the 2026 Women's AFCON semi-finalists", ar: "مقاعد مباشرة لأفريقيا لأصحاب نصف نهائي كأس أمم أفريقيا للسيدات 2026" }],
        ["2", { pt: "seleções africanas na repescagem intercontinental: África do Sul e Gana", fr: "sélections africaines aux barrages intercontinentaux : Afrique du Sud et Ghana", en: "African teams in the inter-confederation play-offs: South Africa and Ghana", ar: "منتخبان أفريقيان في الملحق القاري: جنوب أفريقيا وغانا" }]
      ],
      notas: { pt: "Na fase final da repescagem, a África do Sul enfrenta a Venezuela, e Gana enfrenta o Haiti, em jogo único, na janela de fevereiro e março de 2027. Datas e locais ainda a confirmar pela FIFA.", fr: "En phase finale des barrages, l'Afrique du Sud affronte le Venezuela et le Ghana affronte Haïti, en match unique, lors de la fenêtre de février et mars 2027. Dates et lieux à confirmer par la FIFA.", en: "In the final phase of the play-offs, South Africa face Venezuela and Ghana face Haiti in a single match, in the February and March 2027 window. Dates and venues still to be confirmed by FIFA.", ar: "في المرحلة النهائية من الملحق، تواجه جنوب أفريقيا فنزويلا وتواجه غانا هايتي في مباراة واحدة خلال نافذة فبراير ومارس 2027. لم تحدد الفيفا بعد المواعيد والملاعب." },
      fontes: [["FIFA", "https://inside.fifa.com/news/fixtures-final-phase-womens-world-cup-2027-play-off-tournament-draw"], ["Al Jazeera", "https://www.aljazeera.com/amp/sports/2026/12/6/which-teams-have-qualified-for-the-fifa-womens-world-cup-2027"], ["CAF", "https://www.cafonline.com/womens-football/news/african-teams-learn-their-fate-in-draw-for-fifa-women-s-world-cup-brazil-2027/"], ["EWN", "https://www.ewn.co.za/2026/12/11/banyana-banyana-draw-venezuela-in-fifa-women-s-world-cup-2027-play-off"], ["Africa Top Sports", "https://en.africatopsports.com/fifa-womens-world-cup-play-offs-south-africa-ghana-discover-opponents-for-final-phase/"]]
    }
  }
};
