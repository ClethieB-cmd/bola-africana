/* Texto de história do futebol de cada país (masculino e feminino), mostrado na página da seleção. A parte sobre os
   clubes fica em "clubes" e aparece na página do campeonato do país, em Ligas nacionais.
   Só entra o que foi conferido em duas fontes; as fontes de cada país ficam em "fontes".
   Os números (Copas, títulos, finais, prêmios) vêm dos dados do site e aparecem logo abaixo do texto. */
"use strict";

module.exports = {
  CMR: {
    conferido: "2026-12-23",
    masc: {
      pt: [
        "Camarões estreou em Copas do Mundo em 1982, na Espanha: empatou os três jogos da primeira fase e foi eliminado sem perder. Oito anos depois, na Itália, venceu a Argentina, então campeã do mundo, na partida de abertura e se tornou a primeira seleção africana a chegar às quartas de final. Caiu diante da Inglaterra na prorrogação.",
        "Os Leões Indomáveis disputaram oito Copas do Mundo, mais do que qualquer outra seleção africana, e ganharam cinco vezes a Copa Africana de Nações. Em 2000, a seleção olímpica ficou com a medalha de ouro em Sydney.",
        "Samuel Eto'o foi eleito quatro vezes Jogador Africano do Ano."
      ],
      fr: [
        "Le Cameroun a découvert la Coupe du monde en 1982, en Espagne : il a fait match nul lors de ses trois rencontres du premier tour et a été éliminé sans perdre. Huit ans plus tard, en Italie, il a battu l'Argentine, alors championne du monde, en match d'ouverture et est devenu la première sélection africaine à atteindre les quarts de finale. Il s'est incliné face à l'Angleterre en prolongation.",
        "Les Lions indomptables ont disputé huit Coupes du monde, plus que toute autre sélection africaine, et ont remporté cinq fois la Coupe d'Afrique des nations. En 2000, la sélection olympique a décroché la médaille d'or à Sydney.",
        "Samuel Eto'o a été élu quatre fois Joueur africain de l'année."
      ],
      en: [
        "Cameroon made their World Cup debut in 1982 in Spain, drawing all three first-round games and going out unbeaten. Eight years later in Italy they beat Argentina, the reigning world champions, in the opening match and became the first African team to reach the quarter-finals, where they lost to England in extra time.",
        "The Indomitable Lions have played at eight World Cups, more than any other African team, and have won the Africa Cup of Nations five times. In 2000 the Olympic team won the gold medal in Sydney.",
        "Samuel Eto'o was named African Player of the Year four times."
      ],
      ar: [
        "شاركت الكاميرون في كأس العالم لأول مرة عام 1982 في إسبانيا، فتعادلت في مبارياتها الثلاث في الدور الأول وخرجت دون أن تخسر. وبعد ثماني سنوات في إيطاليا، فازت على الأرجنتين حاملة اللقب في المباراة الافتتاحية، وأصبحت أول منتخب أفريقي يبلغ ربع النهائي، حيث خسرت أمام إنجلترا في الوقت الإضافي.",
        "خاضت الأسود التي لا تُروَّض ثماني نسخ من كأس العالم، أكثر من أي منتخب أفريقي آخر، وفازت بكأس الأمم الأفريقية خمس مرات. وفي عام 2000 أحرز المنتخب الأولمبي الميدالية الذهبية في سيدني.",
        "اختير صامويل إيتو أفضل لاعب أفريقي أربع مرات."
      ]
    },
    fem: {
      pt: [
        "As Leoas Indomáveis disputaram as Copas do Mundo de 2015 e de 2019 e chegaram às oitavas de final nas duas.",
        "Na Copa Africana de Nações Feminina, perderam as finais de 2004, 2014 e 2016 para a Nigéria. O primeiro título veio em 2026, com 3 a 0 sobre o Malawi na final, em Rabat, e a campanha garantiu a vaga na Copa do Mundo de 2027, no Brasil."
      ],
      fr: [
        "Les Lionnes indomptables ont disputé les Coupes du monde 2015 et 2019 et ont atteint les huitièmes de finale à chaque fois.",
        "En Coupe d'Afrique des nations féminine, elles ont perdu les finales de 2004, 2014 et 2016 face au Nigeria. Le premier titre est arrivé en 2026, avec un succès 3-0 sur le Malawi en finale, à Rabat, et ce parcours leur a ouvert les portes de la Coupe du monde 2027, au Brésil."
      ],
      en: [
        "The Indomitable Lionesses played at the 2015 and 2019 World Cups and reached the round of 16 both times.",
        "At the Women's Africa Cup of Nations they lost the 2004, 2014 and 2016 finals to Nigeria. Their first title came in 2026 with a 3-0 win over Malawi in the final in Rabat, a run that also secured a place at the 2027 World Cup in Brazil."
      ],
      ar: [
        "شاركت اللبؤات التي لا تُروَّض في كأس العالم 2015 و2019، وبلغت دور الستة عشر في المرتين.",
        "في كأس الأمم الأفريقية للسيدات خسرت نهائيات 2004 و2014 و2016 أمام نيجيريا. وجاء اللقب الأول عام 2026 بالفوز على مالاوي 3-0 في النهائي بالرباط، وضمنت بهذا المشوار التأهل إلى كأس العالم 2027 في البرازيل."
      ]
    },
    /* frase sobre os clubes, tirada do texto da seleção: aparece na página do campeonato (aba Em números) */
    clubes: {
      pt: ["Entre os clubes, o Oryx Douala foi o primeiro campeão da Copa Africana dos Clubes Campeões, em 1965, e o Canon Yaoundé ganhou o torneio três vezes."],
      fr: ["Chez les clubs, l'Oryx Douala a été le premier vainqueur de la Coupe d'Afrique des clubs champions, en 1965, et le Canon Yaoundé l'a remportée trois fois."],
      en: ["At club level, Oryx Douala were the first winners of the African Cup of Champions Clubs in 1965, and Canon Yaoundé have won the competition three times."],
      ar: ["وعلى مستوى الأندية، كان أوريكس دوالا أول بطل لكأس أفريقيا للأندية البطلة عام 1965، وفاز كانون ياوندي بالبطولة ثلاث مرات."]
    },
    fontes: [["Wikipedia (Cameroon at the FIFA World Cup)", "https://en.wikipedia.org/wiki/Cameroon_at_the_FIFA_World_Cup"], ["FIFA+", "https://www.plus.fifa.com/en/showcase/77f30080-2fea-4da3-b655-66b019a3186f"], ["Olympics.com", "https://olympics.com/en/news/when-cameroons-indomitable-lions-dominated-the-olympics"], ["Football365", "https://www.football365.com/news/portrait-of-an-iconic-team-cameroon-at-italia-90"], ["RSSSF", "https://www.rsssf.org/tablesw/women-worldcup.html"]]
  }
};
