/* GRANDES NOMES DE CADA SELEÇÃO (página de cada país, build-paises.js).
   De 3 a 6 cartões por seleção: nome, posição (GK, DF, MF, FW), anos na seleção e um feito confirmado em duas
   fontes, consultadas em 31/12/2026. anos: null quando não foi confirmado (a página mostra "Ainda sem informações").
   foto: só imagem do Wikimedia Commons ou autorizada, com licença verificada: { src, autor, licenca, link }.
   Sem foto permitida, a página mostra uma silhueta; nenhum rosto é gerado por IA.
   Na Costa do Marfim, a ordem começa por Didier Drogba, Yaya Touré e Laurent Pokou, como pedido. */
"use strict";

module.exports = {
  consultado: "2026-12-31",
  paises: {
    CIV: {
      masc: [
        {
          nome: "Didier Drogba", pos: "FW", anos: "2002–2014",
          feito: {
            pt: "Maior artilheiro da história da seleção, com 65 gols em 105 jogos.",
            fr: "Meilleur buteur de l'histoire de la sélection, avec 65 buts en 105 matchs.",
            en: "The national team's all-time top scorer, with 65 goals in 105 games.",
            ar: "الهداف التاريخي للمنتخب برصيد 65 هدفاً في 105 مباريات."
          },
          fontes: [["RSSSF", "https://rsssf.org/miscellaneous/drogba-intlg.html"], ["Wikipedia", "https://en.wikipedia.org/wiki/Didier_Drogba"]]
        },
        {
          nome: "Yaya Touré", pos: "MF", anos: "2004–2015",
          feito: {
            pt: "Eleito Jogador Africano do Ano pela CAF quatro vezes seguidas, de 2011 a 2014.",
            fr: "Élu Joueur africain de l'année par la CAF quatre fois de suite, de 2011 à 2014.",
            en: "Named CAF African Player of the Year four years in a row, from 2011 to 2014.",
            ar: "اختاره الاتحاد الأفريقي أفضل لاعب أفريقي أربع مرات متتالية، من 2011 إلى 2014."
          },
          fontes: [["Reuters (SBS)", "https://www.sbs.com.au/news/article/toure-wins-african-footballer-of-the-year-award/hq80mu9aa"], ["Guinness World Records", "https://www.guinnessworldrecords.com/world-records/83729-most-african-footballer-of-the-year-awards"]]
        },
        {
          nome: "Laurent Pokou", pos: "FW", anos: "1967–1980",
          feito: {
            pt: "Recorde de gols num só jogo da CAN: cinco, contra a Etiópia, em 1970.",
            fr: "Record de buts en un seul match de CAN : cinq, contre l'Éthiopie, en 1970.",
            en: "Record for goals in a single AFCON match: five, against Ethiopia, in 1970.",
            ar: "صاحب الرقم القياسي لأكثر الأهداف في مباراة واحدة بكأس أمم أفريقيا: خمسة أهداف أمام إثيوبيا عام 1970."
          },
          fontes: [["Guinness World Records", "https://www.guinnessworldrecords.com/world-records/769853-most-goals-scored-in-a-football-soccer-africa-cup-of-nations-game-by-an-individ"], ["Goal", "https://www.goal.com/en-ca/lists/all-time-afcon-top-scorers/blt7c9bf8231d169c11"], ["RSSSF", "https://rsssf.org/miscellaneous/pokou-intlg.html"]]
        },
        {
          nome: "Sébastien Haller", pos: "FW", anos: "2020–",
          feito: {
            pt: "Fez o gol do título na final da CAN 2023, na vitória por 2 a 1 sobre a Nigéria.",
            fr: "Auteur du but du titre en finale de la CAN 2023, victoire 2-1 contre le Nigeria.",
            en: "Scored the title-winning goal in the AFCON 2023 final, a 2-1 win over Nigeria.",
            ar: "سجل هدف اللقب في نهائي كأس أمم أفريقيا 2023، في الفوز على نيجيريا 2-1."
          },
          fontes: [["ESPN", "https://www.espn.com/soccer/report/_/gameId/698616"], ["Sky Sports", "https://www.skysports.com/football/nigeria-vs-ivory-coast/report/500698"], ["FFF", "https://www.fff.fr/equipe-nationale/joueur/8969-haller-sebastien/fiche.html"]]
        }
      ],
      fem: [
        {
          nome: "Ange N'Guessan", pos: "FW", anos: null,
          feito: {
            pt: "Marcou dois dos três gols da seleção na Copa do Mundo Feminina de 2015, a primeira da Costa do Marfim.",
            fr: "Auteure de deux des trois buts de la sélection à la Coupe du monde féminine 2015, la première de la Côte d'Ivoire.",
            en: "Scored two of the team's three goals at the 2015 Women's World Cup, Ivory Coast's first.",
            ar: "سجلت هدفين من أهداف المنتخب الثلاثة في كأس العالم للسيدات 2015، الأولى لكوت ديفوار."
          },
          fontes: [["ESPN: Ivory Coast v Thailand", "https://global.espn.com/football/match/_/gameId/410226/thailand-ivory-coast"], ["ESPN: Ivory Coast v Norway", "https://global.espn.com/football/match/_/gameId/410212/norway-ivory-coast"], ["Wikipedia", "https://en.wikipedia.org/wiki/Ivory_Coast_at_the_FIFA_Women%27s_World_Cup"]]
        },
        {
          nome: "Ida Guehai", pos: "MF", anos: null,
          feito: {
            pt: "Fez o gol da vitória por 1 a 0 sobre a África do Sul no 3º lugar da CAN Feminina de 2014, que levou a seleção à primeira Copa do Mundo.",
            fr: "Auteure du but de la victoire 1-0 contre l'Afrique du Sud pour la 3e place de la CAN féminine 2014, qui a qualifié la sélection pour sa première Coupe du monde.",
            en: "Scored the winner in a 1-0 victory over South Africa in the 2014 Women's AFCON third-place match, which sent the team to its first World Cup.",
            ar: "سجلت هدف الفوز 1-0 على جنوب أفريقيا في مباراة المركز الثالث بكأس أمم أفريقيا للسيدات 2014، فتأهل المنتخب إلى أول كأس عالم."
          },
          fontes: [["RSSSF", "https://rsssf.org/tablesa/afr-women2014.html"], ["Sport24", "https://www.sport24.co.za/Soccer/International/Banyana-miss-out-on-WC-spot-20141025"]]
        },
        {
          nome: "Josée Nahi", pos: "FW", anos: null,
          feito: {
            pt: "Marcou contra a Tailândia na Copa do Mundo Feminina de 2015.",
            fr: "Buteuse contre la Thaïlande à la Coupe du monde féminine 2015.",
            en: "Scored against Thailand at the 2015 Women's World Cup.",
            ar: "سجلت في مرمى تايلاند في كأس العالم للسيدات 2015."
          },
          fontes: [["ESPN", "https://global.espn.com/football/match/_/gameId/410226/thailand-ivory-coast"], ["FIFA+", "https://www.plus.fifa.com/en/content/47daac66-3c61-4b37-ae2f-33f819db5254"]]
        }
      ]
    }
  }
};
