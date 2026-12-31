/* DESTAQUES DAS SELEÇÕES EM CADA COMPETIÇÃO (página de cada país, build-paises.js): maior artilheiro e prêmios
   oficiais, com número e período. Copiado das tabelas da Wikipédia em inglês consultadas em 31/12/2026 (revisão em
   "fontes"): uma fonte só, que cita CAF e FIFA. Nenhum "melhor jogador" escolhido por opinião: só prêmio oficial.
   Assistências: nenhuma das fontes consultadas traz o total por seleção; fica "Ainda sem informações".
   Ficou de fora a craque da CAN Feminina de 2008 (Noko Matlou), que a tabela da Wikipédia dá como de Camarões:
   sem confirmação da seleção. Também fica de fora a artilharia da CAN Feminina 2026: a Wikipédia dá três artilheiras
   com 5 gols, e o Sofascore e o FotMob dão quatro (com Inès Konan, da Costa do Marfim). */
"use strict";

module.exports = {
  consultado: "2026-12-31",
  fontes: {
    can: ["Africa Cup of Nations records and statistics", 1394081007],
    chan: ["African Nations Championship", 1386471353],
    canf: ["Women's Africa Cup of Nations records and statistics", 1385716477],
    copa: ["List of FIFA World Cup top goalscorers", 1386707108],
    copaPremios: ["FIFA World Cup awards", 1389497189],
    copafPremios: ["FIFA Women's World Cup awards", 1389591969]
  },
  /* maior artilheiro da seleção na fase final: [jogador, gols, jogos, edições com gol ou disputadas] */
  artilheiro: {
    can: {
      CMR: ["Samuel Eto'o", 18, 29, "2000–2010"], CIV: ["Laurent Pokou", 14, 12, "1968–1980"], NGA: ["Rashidi Yekini", 13, 20, "1988–1994"], EGY: ["Hassan El-Shazly", 12, 8, "1963–1974"],
      SEN: ["Sadio Mané", 11, 29, "2015–2025"], COD: ["Ndaye Mulamba", 10, 10, "1974–1976"], TUN: ["Francileudo Santos", 10, 12, "2004–2008"], ETH: ["Mengistu Worku", 10, 17, "1959–1970"],
      ZAM: ["Kalusha Bwalya", 10, 23, "1986–2000"], GHA: ["André Ayew", 10, 36, "2008–2023"], ANG: ["Manucho", 9, 14, "2008–2013"], ALG: ["Riyad Mahrez", 9, 23, "2015–2025"],
      GUI: ["Pascal Feindouno", 8, 13, "2004–2012"], MLI: ["Seydou Keita", 8, 31, "2002–2015"], RSA: ["Benni McCarthy", 7, 12, "1998–2006"], GAB: ["Pierre-Emerick Aubameyang", 7, 15, "2010–2025"],
      MAR: ["Ahmed Faras", 6, 9, "1972–1978"], EQG: ["Emilio Nsue", 6, 15, "2015–2025"]
    },
    /* gols calculados pela média de gols por jogo da tabela (jogos x média) */
    copa: { GHA: ["Asamoah Gyan", 6, 11, "2006–2014"], CMR: ["Roger Milla", 5, 9, "1982–1994"], SEN: ["Ismaïla Sarr", 5, 11, "2018–2026"] }
  },
  /* empates no topo da lista (mesmo número de gols): os outros nomes */
  empates: { can: { EGY: [], CMR: [], SEN: [], CIV: [] } },
  /* prêmios oficiais: [ano, prêmio, jogador, número] — prêmios: art (artilheiro), craque (melhor jogador),
     gol (gol do torneio), selecao (seleção do torneio), goleira (melhor goleira), bota3 (Chuteira de Bronze) */
  premios: {
    can: [
      [1957, "art", "Ad-Diba", "EGY", 5], [1957, "craque", "Ad-Diba", "EGY"], [1959, "art", "Mahmoud El-Gohary", "EGY", 3], [1959, "craque", "Ad-Diba", "EGY"],
      [1962, "art", "Mengistu Worku", "ETH", 3], [1962, "art", "Badawi Abdel Fattah", "EGY", 3], [1962, "craque", "Mengistu Worku", "ETH"],
      [1963, "art", "Hassan El-Shazly", "EGY", 6], [1963, "craque", "Hassan El-Shazly", "EGY"],
      [1965, "art", "Ben Acheampong", "GHA", 3], [1965, "art", "Osei Kofi", "GHA", 3], [1965, "art", "Eustache Manglé", "CIV", 3], [1965, "craque", "Osei Kofi", "GHA"],
      [1968, "art", "Laurent Pokou", "CIV", 6], [1968, "craque", "Kazadi Mwamba", "COD"], [1970, "art", "Laurent Pokou", "CIV", 8], [1970, "craque", "Laurent Pokou", "CIV"],
      [1972, "art", "Salif Keïta", "MLI", 5], [1972, "craque", "François M'Pelé", "CGO"], [1974, "art", "Ndaye Mulamba", "COD", 9], [1974, "craque", "Ndaye Mulamba", "COD"],
      [1976, "art", "Mamadou Aliou Keïta", "GUI", 4], [1976, "craque", "Ahmed Faras", "MAR"],
      [1978, "art", "Phillip Omondi", "UGA", 3], [1978, "art", "Opoku Afriyie", "GHA", 3], [1978, "art", "Segun Odegbami", "NGA", 3], [1978, "craque", "Karim Abdul Razak", "GHA"],
      [1980, "art", "Khalid Labied", "MAR", 3], [1980, "art", "Segun Odegbami", "NGA", 3], [1980, "craque", "Christian Chukwu", "NGA"],
      [1982, "art", "George Alhassan", "GHA", 4], [1982, "craque", "Fawzi Al-Issawi", "LBA"], [1984, "art", "Taher Abouzaid", "EGY", 4], [1984, "craque", "Théophile Abega", "CMR"],
      [1986, "art", "Roger Milla", "CMR", 4], [1986, "craque", "Roger Milla", "CMR"],
      [1988, "art", "Lakhdar Belloumi", "ALG", 2], [1988, "art", "Roger Milla", "CMR", 2], [1988, "art", "Abdoulaye Traoré", "CIV", 2], [1988, "art", "Gamal Abdelhamid", "EGY", 2], [1988, "craque", "Roger Milla", "CMR"],
      [1990, "art", "Djamel Menad", "ALG", 4], [1990, "craque", "Rabah Madjer", "ALG"], [1992, "art", "Rashidi Yekini", "NGA", 4], [1992, "craque", "Abedi Pele", "GHA"],
      [1994, "art", "Rashidi Yekini", "NGA", 5], [1994, "craque", "Rashidi Yekini", "NGA"], [1996, "art", "Kalusha Bwalya", "ZAM", 5], [1996, "craque", "Kalusha Bwalya", "ZAM"],
      [1998, "art", "Hossam Hassan", "EGY", 7], [1998, "art", "Benni McCarthy", "RSA", 7], [1998, "craque", "Benni McCarthy", "RSA"],
      [2000, "art", "Shaun Bartlett", "RSA", 5], [2000, "craque", "Lauren", "CMR"],
      [2002, "art", "Patrick Mboma", "CMR", 3], [2002, "art", "Salomon Olembé", "CMR", 3], [2002, "art", "Julius Aghahowa", "NGA", 3], [2002, "craque", "Rigobert Song", "CMR"],
      [2004, "art", "Patrick Mboma", "CMR", 4], [2004, "art", "Frédéric Kanouté", "MLI", 4], [2004, "art", "Youssef Mokhtari", "MAR", 4], [2004, "art", "Jay-Jay Okocha", "NGA", 4], [2004, "art", "Francileudo Santos", "TUN", 4], [2004, "craque", "Jay-Jay Okocha", "NGA"],
      [2006, "art", "Samuel Eto'o", "CMR", 5], [2006, "craque", "Ahmed Hassan", "EGY"], [2008, "art", "Samuel Eto'o", "CMR", 5], [2008, "craque", "Hosny Abd Rabo", "EGY"],
      [2010, "art", "Mohamed Nagy", "EGY", 5], [2010, "craque", "Ahmed Hassan", "EGY"],
      [2012, "art", "Manucho", "ANG", 3], [2012, "art", "Didier Drogba", "CIV", 3], [2012, "art", "Pierre-Emerick Aubameyang", "GAB", 3], [2012, "art", "Cheick Diabaté", "MLI", 3], [2012, "art", "Houssine Kharja", "MAR", 3], [2012, "art", "Christopher Katongo", "ZAM", 3], [2012, "art", "Emmanuel Mayuka", "ZAM", 3], [2012, "craque", "Christopher Katongo", "ZAM"],
      [2013, "art", "Mubarak Wakaso", "GHA", 4], [2013, "art", "Emmanuel Emenike", "NGA", 4], [2013, "craque", "Jonathan Pitroipa", "BFA"],
      [2015, "art", "Thievy Bifouma", "CGO", 3], [2015, "art", "Dieumerci Mbokani", "COD", 3], [2015, "art", "Javier Balboa", "EQG", 3], [2015, "art", "André Ayew", "GHA", 3], [2015, "art", "Ahmed Akaïchi", "TUN", 3], [2015, "craque", "Christian Atsu", "GHA"],
      [2017, "art", "Junior Kabananga", "COD", 3], [2017, "craque", "Christian Bassogog", "CMR"], [2019, "art", "Odion Ighalo", "NGA", 5], [2019, "craque", "Ismaël Bennacer", "ALG"],
      [2021, "art", "Vincent Aboubakar", "CMR", 8], [2021, "craque", "Sadio Mané", "SEN"], [2023, "art", "Emilio Nsue", "EQG", 5], [2023, "craque", "William Troost-Ekong", "NGA"],
      [2025, "art", "Brahim Díaz", "MAR", 5], [2025, "craque", "Sadio Mané", "SEN"]
    ],
    chan: [
      [2009, "art", "Given Singuluma", "ZAM", 5], [2009, "craque", "Trésor Mputu", "COD"],
      [2011, "art", "El Arbi Hillel Soudani", "ALG", 3], [2011, "art", "Myron Shongwe", "RSA", 3], [2011, "art", "Mudather Karika", "SDN", 3], [2011, "art", "Zouheir Dhaouadi", "TUN", 3], [2011, "art", "Salema Gasdaoui", "TUN", 3], [2011, "craque", "Zouheir Dhaouadi", "TUN"],
      [2014, "art", "Bernard Parker", "RSA", 4], [2014, "craque", "Ejike Uzoenyi", "NGA"],
      [2016, "art", "Meschak Elia", "COD", 4], [2016, "art", "Chisom Chikatara", "NGA", 4], [2016, "art", "Ahmed Akaïchi", "TUN", 4], [2016, "craque", "Meschak Elia", "COD"],
      [2018, "art", "Ayoub El Kaabi", "MAR", 9], [2018, "craque", "Ayoub El Kaabi", "MAR"], [2020, "art", "Soufiane Rahimi", "MAR", 5], [2020, "craque", "Soufiane Rahimi", "MAR"],
      [2022, "art", "Aymen Mahious", "ALG", 5], [2022, "craque", "Houssem Eddine Mrezigue", "ALG"], [2024, "art", "Oussama Lamlioui", "MAR", 6], [2024, "craque", "Mohamed Rabie Hrimat", "MAR"]
    ],
    canf: [
      [1998, "art", "Nkiru Okosieme", "NGA", 3], [2000, "art", "Mercy Akide", "NGA", 7], [2002, "art", "Perpetua Nkwocha", "NGA", 4],
      [2004, "craque", "Perpetua Nkwocha", "NGA"], [2004, "art", "Perpetua Nkwocha", "NGA", 9], [2006, "craque", "Portia Modise", "RSA"], [2006, "art", "Perpetua Nkwocha", "NGA", 7],
      [2008, "art", "Genoveva Añonman", "EQG", 6], [2010, "craque", "Stella Mbachu", "NGA"], [2010, "art", "Perpetua Nkwocha", "NGA", 11],
      [2012, "craque", "Genoveva Añonman", "EQG"], [2012, "art", "Genoveva Añonman", "EQG", 6],
      [2014, "craque", "Asisat Oshoala", "NGA"], [2014, "art", "Desire Oparanozie", "NGA", 5], [2014, "goleira", "Annette Ngo Ndom", "CMR"],
      [2016, "craque", "Gabrielle Onguéné", "CMR"], [2016, "art", "Asisat Oshoala", "NGA", 6], [2016, "goleira", "Annette Ngo Ndom", "CMR"],
      [2018, "craque", "Thembi Kgatlana", "RSA"], [2018, "art", "Thembi Kgatlana", "RSA", 5], [2018, "goleira", "Tochukwu Oluehi", "NGA"],
      [2022, "craque", "Ghizlane Chebbak", "MAR"], [2022, "art", "Ghizlane Chebbak", "MAR", 3], [2022, "art", "Rasheedat Ajibade", "NGA", 3], [2022, "art", "Hildah Magaia", "RSA", 3], [2022, "goleira", "Andile Dlamini", "RSA"],
      [2024, "craque", "Rasheedat Ajibade", "NGA"], [2024, "art", "Ghizlane Chebbak", "MAR", 5], [2024, "goleira", "Chiamaka Nnadozie", "NGA"],
      [2026, "craque", "Monique Ngock", "CMR"], [2026, "goleira", "Michaely Bihina", "CMR"]
    ],
    copa: [[1990, "bota3", "Roger Milla", "CMR", 4], [1998, "selecao", "Jay-Jay Okocha", "NGA"], [2002, "selecao", "El Hadji Diouf", "SEN"], [2026, "gol", "Sidny Lopes Cabral", "CPV"]],
    copaf: [[2011, "selecao", "Genoveva Añonman", "EQG"]]
  }
};
