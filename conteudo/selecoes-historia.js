/* HISTÓRIA DAS SELEÇÕES NAS COMPETIÇÕES (página de cada país, build-paises.js).
   Copiado das tabelas "comprehensive team results by tournament" da Wikipédia em inglês, consultadas em 31/12/2026
   (revisão de cada página em "fontes"). Uma fonte só: as tabelas da Wikipédia, que citam CAF e FIFA.
   Cada seleção tem uma letra por edição, na ordem de "anos":
     1 campeã · 2 vice · 3 terceiro · 4 quarto · s semifinal · q quartas de final · r oitavas de final
     u segunda fase · t 16-avos (fase de 32) · g fase de grupos · W campeã (edições sem fase final)
     . disputou as eliminatórias e não se classificou · : classificou-se e desistiu ou foi desclassificada
     x não disputou, desistiu ou foi suspensa · - ainda não era filiada · ? indefinido · espaço: sem registro
   A última edição em andamento (CAN 2027, Copa 2030, CAN Feminina e Copa Feminina 2027) não entra na contagem. */
"use strict";

module.exports = {
  consultado: "2026-12-31",
  fontes: {
    can: ["Africa Cup of Nations records and statistics", 1394081007],
    copa: ["National team appearances in the FIFA World Cup", 1388572673],
    chan: ["African Nations Championship", 1386471353],
    canf: ["Women's Africa Cup of Nations", 1390308358],
    copaf: ["FIFA Women's World Cup records and statistics", 1391059168]
  },
  can: {
    anos: [1957, 1959, 1962, 1963, 1965, 1968, 1970, 1972, 1974, 1976, 1978, 1980, 1982, 1984, 1986, 1988, 1990, 1992, 1994, 1996, 1998, 2000, 2002, 2004, 2006, 2008, 2010, 2012, 2013, 2015, 2017, 2019, 2021, 2023, 2025, 2027],
    res: {
      ALG: "--- xg.....243g31g:qgqgq..4.gqg1ggq ", EGY: "1123xx3.34.4x41gggqq1qqg111...2r2r4 ", LBA: "     .x.xxxx2..xxxxxx...g..g....... ", MAR: "xxx.xx.gx1g3..44.g..qgg2gg.gg:qrqr2Q",
      TUN: "xx3g2.xxx.4xg.....g2q4g1qqgqgqq4qgr ", BEN: "--  xxx.xxx.x......x...g.gg....q..rQ", BFA: "--  x.xx.xgx.xxx..xg4ggg..gg2g3.4rrQ", CPV: "---------         .x .......qg..rq. ",
      GAM: "---- xxxx.x.....x.xxxx.......x..qg. ", GHA: "- .1122...1g1g...2q4gqq.g324424rgg. ", GUI: "-  :..g.g2.g......g.g.xqqq.g.q.rrq. ", GNB: "---------      xxx.xxxxx.x....gggg. ",
      CIV: "--  334.g.:gxg3gg13gqgg.24q2q1gqr1q ", LBR: "   xx.xxx.xx.x...x.g..g............ ", MLI: "--  ...2..........4...44.gg33ggrrqqQ", MTN: "--       xx..x.xx.x..x.....xx..ggr..",
      NIG: "--   x..x.xxx.xxx..xx......gg...... ", NGA: "  xgx.x..331g2.2231:x2333q3.1..3r23 ", SEN: "--  4g.....x..g.4qq..q2q4g.g.gq21r1Q", SLE: "--   xxx.x.x..x.x.ggxx.........xg.. ",
      TOG: "--  x..gx....g..x.x.ggg.g.:.q.g.... ", CMR: "--  x.g3....g121g4.gq11qq2q..g1r3rqQ", CGO: "--   gx14.g.....xq...g.......q..... ", COD: "--  g1g41gx..x.g.qqq3gqgq...g3qr.4r ",
      EQG: "------         x.xxxxx.....q.4..qrg ", GAB: "--    x.xx.xx.....gq.g....gq.gg.r.g ", BDI: "---     x.xxxxxxxx.xx..........g... ", ETH: "2314g4g..g..g.xx.x...x....x.g...g.. ",
      KEN: "  .....g.....x.ggg.x...g.......g.x.Q", RWA: "---       xx..xxxxxxx..g.....x..... ", SDN: "32.2..1g.gx.x.x.....xx...g.q....g.r ", TAN: "     x.....gx.x...x....x.......g.grQ",
      UGA: "  4x.g..gg2xx...x.............gr..gQ", ANG: "---------   ..x....gg...gqqgg..g.qg ", BOT: "-----     xxxxxxxx.........g......g ", COM: "---------              xxx......r.g ",
      MAD: "--  xxx..xx.....x.xxx..........q....", MWI: "----    x....g............g.....r.. ", MRI: "     ...g......x............x.......", MOZ: "---------  x..g....gg.....g......gr ",
      NAM: "-----------------xx.g....g.....g.r. ", RSA: ":-----------------.123qggg..qg.q.3r ", ZAM: "    xx..2.g.3.gx3q23ggg.ggq1gg...gg ", ZIM: "            ...........gg.....gggxg ",
      CTA: "--    xx.xxxxxx.xxxxxx..xxx.........", CHA: "--  xxxxxxxxxxxxx..xx.........xx....", DJI: "----------        xxx..xxx.xxx......", ERI: "------------------   .....xxxxxxxxx.",
      SWZ: "------    xxxx.x..xxx.......x.......", LES: "----    .xx..xxxxx..x......x.......?", STP: "---------      xxxxxx..x.xxx........", SEY: "----------     x.xxx.xx....x.x....x.",
      SOM: "--    x..xxx...xxxxxxxxxxxxxxxxx....", SSD: "--------------------------xx........"
    }
  },
  /* Copa do Mundo: eliminatórias (letra por edição) e, à parte, a fase alcançada nas fases finais */
  copa: {
    anos: [1930, 1934, 1938, 1950, 1954, 1958, 1962, 1966, 1970, 1974, 1978, 1982, 1986, 1990, 1994, 1998, 2002, 2006, 2010, 2014, 2018, 2022, 2026, 2030, 2034],
    res: {
      ALG: "-------x...##.....##..#--", ANG: "----------- .....#.....--", CMR: "-------x...#.####.##.#.--", CPV: "------------    ......#--", COD: "------- x#x...........#--",
      EGY: ":#x .xxx ....#......#.#--", GHA: "------.x...x.....###.##--", CIV: "-------  .. .....###..#--", MAR: "------.x#...#.##....###Q-", NGA: "------.x......###.###..--",
      SEN: "-------x..... ..#...###--", RSA: "-------x------.##.#...#--", TOG: "-------  ...xx...#.....--", TUN: "------.x..#....###..###--",
      ZAM: "------- ...............--", ETH: "---- x.x..... . ..-....--", GUI: "------ xx.......-......--", KEN: "------   ..............--", SDN: "---  -xx..x...x........--",
      LBR: "-------x   ...-........--", LBA: "-------x. .-.-x .......--", MWI: "--------  ....x........--", SLE: "-------  .... x........--", TAN: "-------  .x.. -........--",
      ZIM: "------ ----.........x..--", CGO: "-------x ..   .........--", MAD: "-------  x .. .........--", UGA: "------    .x..x........--", BEN: "-------  .  . . .......--",
      BFA: "-------   .  .x........--", GAB: "-------x x   ..........--", GAM: "--------   .. x........--", MOZ: "-----------. x.........--", LES: "-------  . .xx  .......--",
      MRI: "-------  .  .x ....x...--", NAM: "--------------.........--", NIG: "-------   ..x .x ......--", SWZ: "-----------   .........--", BOT: "-----------   . .......--",
      BDI: "---------     .-x......--", GNB: "-------------  ........--", MTN: "------- xx.xxxx....x...--", RWA: "-----------  x ........--", SOM: "-------    .    .......--",
      CHA: "------------    .......--", SEY: "-------------   .......--", EQG: "-------------   .......--", MLI: "-------x      xx.......--", STP: "------------- x ..x....--",
      DJI: "--------------- . .....--", ERI: "----------------..x...x--", CTA: "-------   xx    .xx....--", COM: "------------------.....--", SSD: "--------------------...--"
    },
    fases: {
      ALG: { 1982: "g", 1986: "g", 2010: "g", 2014: "r", 2026: "t" }, ANG: { 2006: "g" },
      CMR: { 1982: "g", 1990: "q", 1994: "g", 1998: "g", 2002: "g", 2010: "g", 2014: "g", 2022: "g" }, CPV: { 2026: "t" }, COD: { 1974: "g", 2026: "t" },
      EGY: { 1934: "r", 1990: "g", 2018: "g", 2026: "r" }, GHA: { 2006: "r", 2010: "q", 2014: "g", 2022: "g", 2026: "t" }, CIV: { 2006: "g", 2010: "g", 2014: "g", 2026: "t" },
      MAR: { 1970: "g", 1986: "r", 1994: "g", 1998: "g", 2018: "g", 2022: "4", 2026: "q" }, NGA: { 1994: "r", 1998: "r", 2002: "g", 2010: "g", 2014: "r", 2018: "g" },
      SEN: { 2002: "q", 2018: "g", 2022: "r", 2026: "t" }, RSA: { 1998: "g", 2002: "g", 2010: "g", 2026: "t" }, TOG: { 2006: "g" },
      TUN: { 1978: "g", 1998: "g", 2002: "g", 2006: "g", 2018: "g", 2022: "g", 2026: "g" }
    },
    sede2030: ["MAR"]
  },
  chan: {
    anos: [2009, 2011, 2014, 2016, 2018, 2020, 2022, 2024],
    res: {
      ALG: ".4xx..2q", ANG: ".2 gq gg", BFA: "..g gg.g", BDI: "..g   ..", CMR: ".q.qg4g.", CGO: ".xg qqgg", CTA: ".xxxx..g", COD: "1qq1.qgg", EQG: "xx  g .:",
      ETH: "xxgg  g.", GAB: ".gqg  xx", GHA: "2g2   q.", GUI: ".. 4g3.g", CIV: "gg 3g q.", KEN: "....x.xq", LBA: "g.1.4ggx", MAD: "      32", MLI: ".gq2 2g.",
      MTN: ".xg g qg", MAR: "..qg11x1", MOZ: "..g   q.", NAM: "..  qgx.", NIG: ".q g g4g", NGA: "..3g2..g", RWA: ".g qgq..", SEN: "4g    13", RSA: ".qg   .g",
      SDN: ".3  3 g4", TAN: "g.   g.q", TOG: "..   g..", TUN: ".1.qx:x:", UGA: ".ggggggq", ZAM: "3..qqq.g", ZIM: "gg4g.gx."
    }
  },
  canf: {
    anos: [1991, 1995, 1998, 2000, 2002, 2004, 2006, 2008, 2010, 2012, 2014, 2016, 2018, 2022, 2024, 2026],
    res: {
      ALG: "xxx.xgg.gxg.g.q3", ANG: "xsxxgx.x.xxxx...", BOT: "xxxxxxx.....xqg.", BFA: "xxxxxxxxxx...g.g", BDI: "           xxg..", CMR: "2x4g324443223q.1",
      CPV: "             x.g", CGO: " xxxx..gxxxx...x", COD: "xx3x.xg..gxxxxg.", EGY: "xxg.xx.xx..gx..g", EQG: "xxxx..g121..g...", ETH: "xxxxg4xx.g......",
      GHA: "qs23232gg.g3g.3q", GUI: "sx.xx.....x.x...", CIV: "xxxx.x...g3....q", KEN: "xxxxxx.xxx.g...g", MWI: "     ..xx.xxx.x2", MLI: "xxxxggggg..g4.qg",
      MAR: "xxgg.x.......224", MOZ: "xx xxx.xx.xxx..x", NAM: "xxxxxx....g.....", NGA: "WW1111131411141q", SEN: " xxx.....g...qqg", SLE: "xqxxxxxx.xxxx.x.",
      RSA: "x2g24g323244214q", TAN: "xxxx....g.....gg", TOG: "xxxxxx.xxxxxxg..", TUN: "xxxxxxxg....xqg.", UGA: "xx.g.xxxx.xx.g..", ZAM: " qxx.x..x.g.g3qg",
      ZIM: " xx4ggx.x..g..x."
    }
  },
  copaf: {
    anos: [1991, 1995, 1999, 2003, 2007, 2011, 2015, 2019, 2023, 2027],
    res: { ALG: "xxxx.....Q", CMR: ".x....##.Q", EQG: "xxx..#.x..", GHA: "..###.... ", CIV: "xxx...#...", MWI: "xxxx.xxx.Q", MAR: "xx......#Q", NGA: "#########.", RSA: "x......##.", ZAM: "x.x..x..#." },
    fases: {
      CMR: { 2015: "r", 2019: "r" }, EQG: { 2011: "g" }, GHA: { 1999: "g", 2003: "g", 2007: "g" }, CIV: { 2015: "g" }, MAR: { 2023: "r" },
      NGA: { 1991: "g", 1995: "g", 1999: "q", 2003: "g", 2007: "g", 2011: "g", 2015: "g", 2019: "r", 2023: "r" }, RSA: { 2019: "g", 2023: "r" }, ZAM: { 2023: "g" }
    },
    classificadas2027: ["ALG", "CMR", "MWI", "MAR"]
  }
};
