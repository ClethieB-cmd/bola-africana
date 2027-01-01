/* CONFERÊNCIA DA HISTÓRIA NUMA SEGUNDA FONTE (página de cada país, build-paises.js).
   A história das seleções (selecoes-historia.js) vem das tabelas da Wikipédia em inglês. Aqui fica, por país e
   competição, o que foi conferido numa segunda fonte independente, consultada em 31/12/2026:
     ok     itens que batem nas duas fontes: particip (participações e anos), titulos, melhor (melhor campanha),
            fases (a fase alcançada em cada edição), elim (eliminatórias, desistências e edições não disputadas)
     falta  itens que só a Wikipédia traz: aparecem na página marcados como "uma fonte"
     nq     anos em que a seleção disputou as eliminatórias sem se classificar e que só a segunda fonte registra
            (a Wikipédia deixa a edição em branco); aparecem marcados como "uma fonte"
     fontes [rótulo, endereço] da segunda fonte
   destaques: a mesma conferência para o artilheiro (gols; jogos e período) e os prêmios.
   Países fora desta lista mostram a história sem marca de conferência. */
"use strict";

const RS = "https://rsssf.org/";

module.exports = {
  consultado: "2026-12-31",
  paises: {
    CIV: {
      can: {
        ok: ["particip", "titulos", "melhor", "fases", "elim"], falta: [],
        fontes: [
          ["RSSSF: African Nations Cup All-Time Tables", RS + "tables/5700a.html"],
          ["RSSSF: African Nations Cup", RS + "tablesa/afrchamp.html"],
          ["RSSSF: African Nations Cup 2017", RS + "tables/2017a.html"],
          ["RSSSF: African Nations Cup 2019", RS + "tables/2019a.html"],
          ["RSSSF: African Nations Cup 2021/22", RS + "tables/2021a.html"],
          ["RSSSF: African Nations Cup 2025", RS + "tables/2025a-det.html"],
          ["CAF: Know Your Team: Côte d’Ivoire", "https://www.cafonline.com/caf-africa-cup-of-nations/news/totalenergies-caf-afcon-2025-know-your-team-cote-d-ivoire/"]
        ]
      },
      copa: {
        ok: ["particip", "titulos", "melhor", "fases"], falta: ["elim"],
        fontes: [
          ["FIFA+: Côte d'Ivoire", "https://www.plus.fifa.com/en/showcase/6c7b40ea-d7cc-4abc-a362-78ac9fe4a47b"],
          ["Sofascore: FIFA World Cup 2026", "https://www.sofascore.com/football/tournament/world/world-championship/16"]
        ]
      },
      chan: {
        ok: ["particip", "titulos", "melhor", "fases", "elim"], falta: [], nq: [2014, 2020],
        fontes: [
          ["RSSSF: African Nations Championship", RS + "tables/00allanch.html"],
          ["RSSSF: African Nations Championship 2009", RS + "tables/09anch.html"],
          ["RSSSF: African Nations Championship 2011", RS + "tables/2011anch.html"],
          ["RSSSF: African Nations Championship 2014", RS + "tables/2014anch.html"],
          ["RSSSF: African Nations Championship 2016", RS + "tables/2016anch.html"],
          ["RSSSF: African Nations Championship 2018", RS + "tables/2018anch.html"],
          ["RSSSF: African Nations Championship 2020", RS + "tables/2020anch.html"],
          ["RSSSF: African Nations Championship 2022", RS + "tables/2022anch.html"],
          ["RSSSF: African Nations Championship 2024", RS + "tables/2024anch.html"]
        ]
      },
      canf: {
        ok: ["particip", "titulos", "melhor", "fases"], falta: ["elim"],
        fontes: [
          ["RSSSF: Africa - Women's Championship (all-time tables)", RS + "tablesa/afr-women-allt.html"],
          ["RSSSF: Africa - Women's Championship 2012", RS + "tablesa/afr-women2012.html"],
          ["RSSSF: Africa - Women's Championship 2014", RS + "tablesa/afr-women2014.html"],
          ["RSSSF: Africa - Women's Championship 2026", RS + "tablesa/afr-women2026.html"]
        ]
      },
      copaf: {
        ok: ["particip", "titulos", "melhor", "fases"], falta: ["elim"],
        fontes: [
          ["FIFA+: Côte d'Ivoire v Norway, FIFA Women's World Cup 2015", "https://www.plus.fifa.com/en/content/cote-divoire-v-norway-group-b-fifa-womens-world-cup-canada-2015-full-match-replay/80315af9-b06b-4f50-a4c9-adc222dea877"],
          ["ESPN: Ivory Coast v Thailand, 2015", "https://global.espn.com/football/match/_/gameId/410226/thailand-ivory-coast"]
        ]
      }
    }
  },
  destaques: {
    CIV: {
      can: {
        /* artilheiro: os 14 gols batem (6 em 1968 e 8 em 1970 no RSSSF; 14 no Goal); jogos e período, uma fonte */
        art: { ok: ["gols"], falta: ["jogos"] },
        premios: true,
        fontes: [
          ["RSSSF: African Nations Cup - Topscorers", RS + "tablesa/afrtops.html"],
          ["Goal: All-time AFCON top scorers", "https://www.goal.com/en-ca/lists/all-time-afcon-top-scorers/blt7c9bf8231d169c11"],
          ["allAfrica: Africa Cup of Nations Pantheon of Heroes", "https://allafrica.com/stories/201701210224.html"]
        ]
      }
    }
  }
};
