/* Seleções africanas na Copa do Mundo masculina e na feminina (participações e melhor campanha).
   Conferido em 23/12/2026 na Wikipedia ("African nations at the FIFA World Cup" e "African nations at the FIFA Women's World Cup")
   e na RSSSF (tabela geral das Copas de 1930 a 2022, página da Copa de 2026 e páginas de cada Copa feminina).
   melhor: [fase, anos]; fases: gs (fase de grupos), r32 (16 avos de final), r16 (oitavas de final), qf (quartas de final), q4 (4º lugar).
   classificada: ano da próxima Copa para a qual a seleção já está classificada.
   País que não aparece aqui nunca disputou a fase final daquela Copa. */
"use strict";

module.exports = {
  conferido: "2026-12-23",
  fontes: [["Wikipedia", "https://en.wikipedia.org/wiki/African_nations_at_the_FIFA_World_Cup"], ["RSSSF (1930-2022)", "https://www.rsssf.org/tables/3002f.html"], ["RSSSF (2026)", "https://www.rsssf.org/tables/2026f.html"]],
  fontesF: [["Wikipedia", "https://en.wikipedia.org/wiki/African_nations_at_the_FIFA_Women%27s_World_Cup"], ["RSSSF", "https://www.rsssf.org/tablesw/women-worldcup.html"]],
  masc: {
    CMR: { anos: [1982, 1990, 1994, 1998, 2002, 2010, 2014, 2022], melhor: ["qf", [1990]] },
    MAR: { anos: [1970, 1986, 1994, 1998, 2018, 2022, 2026], melhor: ["q4", [2022]] },
    TUN: { anos: [1978, 1998, 2002, 2006, 2018, 2022, 2026], melhor: ["gs", []] },
    NGA: { anos: [1994, 1998, 2002, 2010, 2014, 2018], melhor: ["r16", [1994, 1998, 2014]] },
    ALG: { anos: [1982, 1986, 2010, 2014, 2026], melhor: ["r16", [2014]] },
    GHA: { anos: [2006, 2010, 2014, 2022, 2026], melhor: ["qf", [2010]] },
    EGY: { anos: [1934, 1990, 2018, 2026], melhor: ["r16", [2026]] },
    RSA: { anos: [1998, 2002, 2010, 2026], melhor: ["r32", [2026]] },
    SEN: { anos: [2002, 2018, 2022, 2026], melhor: ["qf", [2002]] },
    CIV: { anos: [2006, 2010, 2014, 2026], melhor: ["r32", [2026]] },
    /* 1974 como Zaire */
    COD: { anos: [1974, 2026], melhor: ["r32", [2026]], nota: "zaire" },
    ANG: { anos: [2006], melhor: ["gs", []] },
    TOG: { anos: [2006], melhor: ["gs", []] },
    CPV: { anos: [2026], melhor: ["r32", [2026]] }
  },
  fem: {
    NGA: { anos: [1991, 1995, 1999, 2003, 2007, 2011, 2015, 2019, 2023], melhor: ["qf", [1999]] },
    GHA: { anos: [1999, 2003, 2007], melhor: ["gs", []] },
    CMR: { anos: [2015, 2019], melhor: ["r16", [2015, 2019]], classificada: 2027 },
    RSA: { anos: [2019, 2023], melhor: ["r16", [2023]] },
    MAR: { anos: [2023], melhor: ["r16", [2023]], classificada: 2027 },
    EQG: { anos: [2011], melhor: ["gs", []] },
    CIV: { anos: [2015], melhor: ["gs", []] },
    ZAM: { anos: [2023], melhor: ["gs", []] },
    ALG: { anos: [], classificada: 2027 },
    MWI: { anos: [], classificada: 2027 }
  }
};
