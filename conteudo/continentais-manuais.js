/* Competições continentais preenchidas à mão (Liga dos Campeões e Copa das Confederações da CAF).
   O plano gratuito da API-Football não traz a temporada em curso dessas competições.
   tabela: grupos com linhas [posição, time, jogos, vitórias, empates, derrotas, saldo, pontos]
   resultados e proximos: { d: data UTC, c: casa, f: fora, gc, gf }; jogos de "proximos" com data passada somem sozinhos.
   paises: o país de cada clube, para a bandeira. Use o mesmo nome do clube em todos os campos.
   Para atualizar: confira em duas fontes, troque tabela, resultados e proximos e mude "atualizado". */
"use strict";

module.exports = {
  /* Liga dos Campeões 2026/27, fase de grupos depois de três rodadas. Placares e tabela iguais no FotMob e no Sofascore, conferidos em 23/12/2026.
     g: grupo; r: rodada. Próximos jogos: só entram com data quando o Sofascore e o Flashscore marcam o mesmo dia; o horário ainda não foi
     confirmado nas duas fontes (semHora). Os jogos sem data confirmada ficam em "aConfirmar".
     Artilharia, assistências e cartões: só os jogadores com o mesmo número no Sofascore e no FotMob. */
  cl: {
    manual: true,
    atual: true,
    ano: 2026,
    apiNome: "CAF Champions League",
    temporada: "2026/27",
    atualizado: "2026-12-23T15:00:00Z",
    fontes: [["FotMob", "https://www.fotmob.com/leagues/526/table/caf-champions-league"], ["Sofascore", "https://www.sofascore.com/football/tournament/africa/caf-champions-league/1054"], ["Flashscore", "https://www.flashscore.com/football/africa/caf-champions-league/fixtures/"]],
    statsFontes: [["Sofascore", "https://www.sofascore.com/football/tournament/africa/caf-champions-league/1054"], ["FotMob", "https://www.fotmob.com/leagues/526/stats/caf-champions-league"]],
    statsEm: "2026-12-23T15:00:00Z",
    paises: {"Espérance": "TUN", "Petro de Luanda": "ANG", "Nouadhibou": "MTN", "Wiliete": "ANG", "Zamalek": "EGY", "Club Africain": "TUN", "MC Alger": "ALG", "Young Africans": "TAN", "RS Berkane": "MAR", "Orlando Pirates": "RSA", "Simba": "TAN", "Colombe": "CMR", "Pyramids": "EGY", "Al Hilal": "SDN", "MAS Fès": "MAR", "Horoya": "GUI"},
    tabela: [
      { grupo: "Group A", linhas: [
        [1,"Espérance",3,3,0,0,6,9],
        [2,"Petro de Luanda",3,1,1,1,0,4],
        [3,"Wiliete",3,1,0,2,-3,3],
        [4,"Nouadhibou",3,0,1,2,-3,1] ] },
      { grupo: "Group B", linhas: [
        [1,"Zamalek",3,3,0,0,4,9],
        [2,"MC Alger",3,2,0,1,1,6],
        [3,"Club Africain",3,1,0,2,-1,3],
        [4,"Young Africans",3,0,0,3,-4,0] ] },
      { grupo: "Group C", linhas: [
        [1,"RS Berkane",3,2,1,0,4,7],
        [2,"Orlando Pirates",3,1,2,0,1,5],
        [3,"Simba",3,0,2,1,-1,2],
        [4,"Colombe",3,0,1,2,-4,1] ] },
      { grupo: "Group D", linhas: [
        [1,"Pyramids",3,2,1,0,5,7],
        [2,"MAS Fès",3,1,1,1,2,4],
        [3,"Al Hilal",3,0,3,0,0,3],
        [4,"Horoya",3,0,1,2,-7,1] ] } ],
    resultados: [
      {"d":"2026-12-20T16:00:00Z","c":"Colombe","f":"Orlando Pirates","gc":0,"gf":1,"g":"C","r":3},
      {"d":"2026-12-20T16:00:00Z","c":"Wiliete","f":"Nouadhibou","gc":1,"gf":0,"g":"A","r":3},
      {"d":"2026-12-19T19:00:00Z","c":"MAS Fès","f":"Horoya","gc":4,"gf":0,"g":"D","r":3},
      {"d":"2026-12-19T19:00:00Z","c":"RS Berkane","f":"Simba","gc":1,"gf":0,"g":"C","r":3},
      {"d":"2026-12-19T16:00:00Z","c":"Club Africain","f":"MC Alger","gc":0,"gf":1,"g":"B","r":3},
      {"d":"2026-12-19T16:00:00Z","c":"Zamalek","f":"Young Africans","gc":3,"gf":1,"g":"B","r":3},
      {"d":"2026-12-18T19:00:00Z","c":"Espérance","f":"Petro de Luanda","gc":4,"gf":3,"g":"A","r":3},
      {"d":"2026-12-18T16:00:00Z","c":"Pyramids","f":"Al Hilal","gc":1,"gf":1,"g":"D","r":3},
      {"d":"2026-12-06T19:00:00Z","c":"Nouadhibou","f":"Espérance","gc":1,"gf":3,"g":"A","r":2},
      {"d":"2026-12-06T16:00:00Z","c":"Colombe","f":"Simba","gc":0,"gf":0,"g":"C","r":2},
      {"d":"2026-12-06T16:00:00Z","c":"Horoya","f":"Pyramids","gc":0,"gf":3,"g":"D","r":2},
      {"d":"2026-12-06T16:00:00Z","c":"Wiliete","f":"Petro de Luanda","gc":1,"gf":2,"g":"A","r":2},
      {"d":"2026-12-05T19:00:00Z","c":"MAS Fès","f":"Al Hilal","gc":2,"gf":2,"g":"D","r":2},
      {"d":"2026-12-05T16:00:00Z","c":"Club Africain","f":"Young Africans","gc":1,"gf":0,"g":"B","r":2},
      {"d":"2026-12-05T13:00:00Z","c":"Orlando Pirates","f":"RS Berkane","gc":0,"gf":0,"g":"C","r":2},
      {"d":"2026-12-04T19:00:00Z","c":"MC Alger","f":"Zamalek","gc":0,"gf":1,"g":"B","r":2},
      {"d":"2026-11-29T19:00:00Z","c":"Al Hilal","f":"Horoya","gc":0,"gf":0,"g":"D","r":1},
      {"d":"2026-11-29T16:00:00Z","c":"Petro de Luanda","f":"Nouadhibou","gc":0,"gf":0,"g":"A","r":1},
      {"d":"2026-11-29T13:00:00Z","c":"Simba","f":"Orlando Pirates","gc":2,"gf":2,"g":"C","r":1},
      {"d":"2026-11-28T19:00:00Z","c":"RS Berkane","f":"Colombe","gc":4,"gf":1,"g":"C","r":1},
      {"d":"2026-11-28T16:00:00Z","c":"Espérance","f":"Wiliete","gc":3,"gf":0,"g":"A","r":1},
      {"d":"2026-11-28T16:00:00Z","c":"Pyramids","f":"MAS Fès","gc":2,"gf":0,"g":"D","r":1},
      {"d":"2026-11-28T16:00:00Z","c":"Zamalek","f":"Club Africain","gc":1,"gf":0,"g":"B","r":1},
      {"d":"2026-11-28T13:00:00Z","c":"Young Africans","f":"MC Alger","gc":0,"gf":1,"g":"B","r":1} ],
    proximos: [
      {"d":"2027-01-09","c":"Petro de Luanda","f":"Espérance","gc":null,"gf":null,"g":"A","r":4,"semHora":true},
      {"d":"2027-01-09","c":"Young Africans","f":"Zamalek","gc":null,"gf":null,"g":"B","r":4,"semHora":true},
      {"d":"2027-01-09","c":"MC Alger","f":"Club Africain","gc":null,"gf":null,"g":"B","r":4,"semHora":true},
      {"d":"2027-01-09","c":"Orlando Pirates","f":"Colombe","gc":null,"gf":null,"g":"C","r":4,"semHora":true},
      {"d":"2027-01-10","c":"Nouadhibou","f":"Wiliete","gc":null,"gf":null,"g":"A","r":4,"semHora":true},
      {"d":"2027-01-10","c":"Simba","f":"RS Berkane","gc":null,"gf":null,"g":"C","r":4,"semHora":true},
      {"d":"2027-01-16","c":"Club Africain","f":"Zamalek","gc":null,"gf":null,"g":"B","r":5,"semHora":true},
      {"d":"2027-01-16","c":"Colombe","f":"RS Berkane","gc":null,"gf":null,"g":"C","r":5,"semHora":true},
      {"d":"2027-01-16","c":"Orlando Pirates","f":"Simba","gc":null,"gf":null,"g":"C","r":5,"semHora":true} ],
    aConfirmar: [
      {"c":"Al Hilal","f":"Pyramids","g":"D","r":4},
      {"c":"Horoya","f":"MAS Fès","g":"D","r":4},
      {"c":"Wiliete","f":"Espérance","g":"A","r":5},
      {"c":"Nouadhibou","f":"Petro de Luanda","g":"A","r":5},
      {"c":"MC Alger","f":"Young Africans","g":"B","r":5},
      {"c":"MAS Fès","f":"Pyramids","g":"D","r":5},
      {"c":"Horoya","f":"Al Hilal","g":"D","r":5},
      {"c":"Espérance","f":"Nouadhibou","g":"A","r":6},
      {"c":"Petro de Luanda","f":"Wiliete","g":"A","r":6},
      {"c":"Zamalek","f":"MC Alger","g":"B","r":6},
      {"c":"Young Africans","f":"Club Africain","g":"B","r":6},
      {"c":"RS Berkane","f":"Orlando Pirates","g":"C","r":6},
      {"c":"Simba","f":"Colombe","g":"C","r":6},
      {"c":"Pyramids","f":"Horoya","g":"D","r":6},
      {"c":"Al Hilal","f":"MAS Fès","g":"D","r":6} ],
    artilharia: [
      ["Oussama Lamlioui","RS Berkane",4],
      ["Ahmed Sherif","Zamalek",3],
      ["Anas El Mahraoui","MAS Fès",3],
      ["Youcef Belaïli","Espérance",3],
      ["Abdel Rahman Magdi","Pyramids",2],
      ["Chico Banza","Zamalek",2],
      ["Chiheb Jebali","Espérance",2],
      ["Ivan Jordan Nana","Al Hilal",2],
      ["Jonathan Toro","Petro de Luanda",2],
      ["Lucas Ribeiro","Espérance",2],
      ["Tiago Azulão","Petro de Luanda",2] ],
    assistencias: [
      ["Anas Tahiri","MAS Fès",2],
      ["Imad Faraj","Espérance",2],
      ["Marouane Ouhrou","MAS Fès",2],
      ["Mohamed Belhadj Mahmoud","Espérance",2],
      ["Mohamed Chibi","Pyramids",2],
      ["Mohamed Dräger","Espérance",2],
      ["Mohamed Réda Halaïmia","MC Alger",2] ],
    amarelos: [
      ["Abdellah Khafifi","MAS Fès",2],
      ["Ahmed Rabia","Zamalek",2],
      ["Haytam Manaout","RS Berkane",2],
      ["Lansana Sylla","Horoya",2],
      ["Marc Essono","Colombe",2],
      ["Mohamed Chibi","Pyramids",2] ],
    vermelhos: [
      ["Djigui Diarra","Young Africans",1] ]
  },

  /* Copa das Confederações 2026/27, fase de grupos depois de três rodadas. Tabela e placares iguais no FotMob e no Sofascore, conferidos em 31/12/2026.
     A 4ª rodada ainda não tem data igual nas duas fontes (o Sofascore marca os oito jogos para 8/1, o FotMob os divide entre 8 e 10/1):
     os próximos jogos ficam de fora até a confirmação. */
  cc: {
    manual: true,
    atual: true,
    ano: 2026,
    apiNome: "CAF Confederation Cup",
    temporada: "2026/27",
    atualizado: "2026-12-31T12:00:00Z",
    fontes: [["FotMob", "https://www.fotmob.com/leagues/9468/table/caf-confed-cup"], ["Sofascore", "https://www.sofascore.com/football/tournament/africa/caf-confederations-cup/1115"], ["AfricaSoccer", "https://africasoccer.com/2026-27-caf-confederation-cup-fixtures-results/"]],
    paises: {"Al Ahly": "EGY", "Primeiro de Agosto": "ANG", "Raja Casablanca": "MAR", "ASKO Kara": "TOG", "Al Ahli Tripoli": "LBA", "AS FAR": "MAR", "Azam": "TAN", "Durban City": "RSA", "Singida Black Stars": "TAN", "Maniema Union": "COD", "Red Arrows": "ZAM", "CR Belouizdad": "ALG", "CS Sfaxien": "TUN", "USM Alger": "ALG", "Black Bulls": "MOZ", "Real Bamako": "MLI"},
    tabela: [
      { grupo: "Group A", linhas: [
        [1, "Al Ahly", 3, 3, 0, 0, 8, 9],
        [2, "Primeiro de Agosto", 3, 2, 0, 1, -2, 6],
        [3, "Raja Casablanca", 3, 0, 1, 2, -3, 1],
        [4, "ASKO Kara", 3, 0, 1, 2, -3, 1] ] },
      { grupo: "Group B", linhas: [
        [1, "Al Ahli Tripoli", 3, 3, 0, 0, 8, 9],
        [2, "AS FAR", 3, 2, 0, 1, 1, 6],
        [3, "Azam", 3, 1, 0, 2, -1, 3],
        [4, "Durban City", 3, 0, 0, 3, -8, 0] ] },
      { grupo: "Group C", linhas: [
        [1, "CR Belouizdad", 3, 2, 0, 1, 2, 6],
        [2, "Singida Black Stars", 3, 1, 1, 1, 2, 4],
        [3, "Red Arrows", 3, 1, 1, 1, -3, 4],
        [4, "Maniema Union", 3, 1, 0, 2, -1, 3] ] },
      { grupo: "Group D", linhas: [
        [1, "CS Sfaxien", 3, 2, 1, 0, 4, 7],
        [2, "USM Alger", 3, 2, 1, 0, 2, 7],
        [3, "Black Bulls", 3, 1, 0, 2, 0, 3],
        [4, "Real Bamako", 3, 0, 0, 3, -6, 0] ] } ],
    resultados: [
      {"d": "2026-12-20T19:00:00Z", "c": "USM Alger", "f": "CS Sfaxien", "gc": 2, "gf": 2},
      {"d": "2026-12-20T16:00:00Z", "c": "Al Ahly", "f": "Raja Casablanca", "gc": 3, "gf": 1},
      {"d": "2026-12-20T16:00:00Z", "c": "Real Bamako", "f": "Black Bulls", "gc": 1, "gf": 3},
      {"d": "2026-12-19T19:00:00Z", "c": "AS FAR", "f": "Azam", "gc": 1, "gf": 0},
      {"d": "2026-12-19T19:00:00Z", "c": "Durban City", "f": "Al Ahli Tripoli", "gc": 0, "gf": 5},
      {"d": "2026-12-19T16:00:00Z", "c": "Primeiro de Agosto", "f": "ASKO Kara", "gc": 1, "gf": 0},
      {"d": "2026-12-19T13:00:00Z", "c": "Red Arrows", "f": "Singida Black Stars", "gc": 1, "gf": 1},
      {"d": "2026-12-18T19:00:00Z", "c": "CR Belouizdad", "f": "Maniema Union", "gc": 2, "gf": 0},
      {"d": "2026-12-12T19:00:00Z", "c": "CR Belouizdad", "f": "Red Arrows", "gc": 4, "gf": 0},
      {"d": "2026-12-06T16:00:00Z", "c": "Real Bamako", "f": "CS Sfaxien", "gc": 1, "gf": 4},
      {"d": "2026-12-06T16:00:00Z", "c": "ASKO Kara", "f": "Al Ahly", "gc": 0, "gf": 2},
      {"d": "2026-12-06T13:00:00Z", "c": "Black Bulls", "f": "USM Alger", "gc": 2, "gf": 3},
      {"d": "2026-12-05T19:00:00Z", "c": "Al Ahli Tripoli", "f": "AS FAR", "gc": 2, "gf": 0},
      {"d": "2026-12-05T16:00:00Z", "c": "Primeiro de Agosto", "f": "Raja Casablanca", "gc": 2, "gf": 1},
      {"d": "2026-12-05T13:00:00Z", "c": "Red Arrows", "f": "Maniema Union", "gc": 1, "gf": 0},
      {"d": "2026-12-05T13:00:00Z", "c": "Singida Black Stars", "f": "CR Belouizdad", "gc": 4, "gf": 0},
      {"d": "2026-12-04T16:00:00Z", "c": "Durban City", "f": "Azam", "gc": 0, "gf": 1},
      {"d": "2026-11-29T19:00:00Z", "c": "USM Alger", "f": "Real Bamako", "gc": 1, "gf": 0},
      {"d": "2026-11-29T16:00:00Z", "c": "Al Ahly", "f": "Primeiro de Agosto", "gc": 4, "gf": 0},
      {"d": "2026-11-29T16:00:00Z", "c": "CS Sfaxien", "f": "Black Bulls", "gc": 1, "gf": 0},
      {"d": "2026-11-29T13:00:00Z", "c": "Maniema Union", "f": "Singida Black Stars", "gc": 2, "gf": 0},
      {"d": "2026-11-28T19:00:00Z", "c": "AS FAR", "f": "Durban City", "gc": 3, "gf": 1},
      {"d": "2026-11-28T19:00:00Z", "c": "Raja Casablanca", "f": "ASKO Kara", "gc": 0, "gf": 0},
      {"d": "2026-11-27T13:00:00Z", "c": "Azam", "f": "Al Ahli Tripoli", "gc": 1, "gf": 2} ],
    proximos: []
  }
};
