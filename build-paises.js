/* Países: a página Seleções (os 54 países por região) e a página da seleção de cada país (pais/<slug>.html).
   A página do país mostra a seleção em três competições (Eliminatórias CAN 2027, Eliminatórias Copa do Mundo 2026 e
   CHAN), no mesmo modelo para os 54: jogos, resultados e tabela do país, no masculino e no feminino (o CHAN é só
   masculino). Campeonato nacional, clubes e títulos de clubes ficam na página do campeonato, em Ligas nacionais.
   Usado pelo build.js. Para ligar uma notícia a um país, use o campo paises (ou foco): ["ANG", "MAR"] em
   conteudo/noticias.js ("LES/masc" liga só no masculino); sem esse campo, o país é achado pelo nome no título e na
   linha fina em português. */
"use strict";

module.exports = function (h) {
  const { D, CAMP, sorted, ESP, HI, EX, CATS, AUTO, ISO2, esc, L, T, C, u, bandeira, storyCard, tzHint, LOCALE, fmt, getLang } = h;
  /* legenda das tabelas (cores das zonas e ícones dos últimos 5): build-legenda.js */
  const leg = (zonas, forma) => require("./build-legenda.js").legenda({ T, esc }, zonas, forma);
  const U = HI.util;
  const H = U.H;

  Object.assign(D.UI, {
    pTitle: { pt: "{pais}: seleção nas eliminatórias e no CHAN", fr: "{pais} : la sélection en éliminatoires et au CHAN", en: "{pais}: national team in qualifying and the CHAN", ar: "{pais}: المنتخب في التصفيات وفي الشان" },
    pDesc: {
      pt: "Jogos, resultados e tabela da seleção {de} nas Eliminatórias da CAN 2027, nas Eliminatórias da Copa do Mundo 2026 e no CHAN, no masculino e no feminino.",
      fr: "Matchs, résultats et classement de la sélection {de} en éliminatoires de la CAN 2027, en éliminatoires de la Coupe du monde 2026 et au CHAN, chez les hommes et chez les femmes.",
      en: "{pais}'s games, results and table in AFCON 2027 qualifying, 2026 World Cup qualifying and the CHAN, men's and women's.",
      ar: "مباريات منتخب {pais} ونتائجه وترتيبه في تصفيات كأس أمم أفريقيا 2027 وتصفيات كأس العالم 2026 والشان، للرجال والسيدات."
    },
    pProx: { pt: "Próximos jogos", fr: "Prochains matchs", en: "Upcoming games", ar: "المباريات المقبلة" },
    pResult: { pt: "Resultados", fr: "Résultats", en: "Results", ar: "النتائج" },
    pGrupos: { pt: "Grupos", fr: "Groupes", en: "Groups", ar: "المجموعات" },
    pFonteDatas: { pt: "Jogos conferidos em duas fontes: {f}.", fr: "Matchs vérifiés dans deux sources : {f}.", en: "Fixtures checked against two sources: {f}.", ar: "المباريات مُتحقق منها في مصدرين: {f}." },
    pTabela: { pt: "Tabela", fr: "Classement", en: "Table", ar: "الترتيب" },
    pBtnCan: { pt: "Eliminatórias CAN 2027", fr: "Éliminatoires CAN 2027", en: "AFCON 2027 qualifiers", ar: "تصفيات كأس أمم أفريقيا 2027" },
    pBtnCopa: { pt: "Eliminatórias Copa do Mundo 2026", fr: "Éliminatoires Coupe du monde 2026", en: "2026 World Cup qualifiers", ar: "تصفيات كأس العالم 2026" },
    pCompsLabel: { pt: "Competições da seleção", fr: "Compétitions de la sélection", en: "National team competitions", ar: "مسابقات المنتخب" },
    pCaminhoF27: { pt: "Caminho para a Copa do Mundo Feminina 2027", fr: "Parcours vers la Coupe du monde féminine 2027", en: "Road to the 2027 Women's World Cup", ar: "الطريق إلى كأس العالم للسيدات 2027" },
    pCaminhoF: { pt: "Na África, a CAN Feminina 2026 valeu como eliminatória da Copa de 2027.", fr: "En Afrique, la CAN féminine 2026 a servi d'éliminatoires pour la Coupe du monde 2027.", en: "In Africa, the 2026 Women's AFCON doubled as qualifying for the 2027 World Cup.", ar: "في أفريقيا، كانت كأس أمم أفريقيا للسيدات 2026 تصفيات لكأس العالم 2027." },
    pCopaFElimG: { pt: "eliminada na fase de grupos da CAN Feminina 2026", fr: "éliminée en phase de groupes de la CAN féminine 2026", en: "knocked out in the 2026 Women's AFCON group stage", ar: "خرجت من دور المجموعات في كأس أمم أفريقيا للسيدات 2026" },
    pCopaFElimR: { pt: "eliminada na repescagem africana", fr: "éliminée lors du barrage africain", en: "knocked out in the African play-in", ar: "خرجت من الملحق الأفريقي" },
    pPaginaComp: { pt: "Página da competição", fr: "Page de la compétition", en: "Competition page", ar: "صفحة المسابقة" },
    pPremios: { pt: "Prêmios individuais", fr: "Récompenses individuelles", en: "Individual awards", ar: "الجوائز الفردية" },
    pSemInfo: { pt: "Ainda sem informações.", fr: "Pas encore d'informations.", en: "No information yet.", ar: "لا توجد معلومات بعد." },
    pQualCurto: { pt: "Eliminatórias da CAN 2027", fr: "Éliminatoires de la CAN 2027", en: "AFCON 2027 qualifiers", ar: "تصفيات كأس أمم أفريقيا 2027" },
    pChanAno: { pt: "CHAN {a}", fr: "CHAN {a}", en: "CHAN {a}", ar: "الشان {a}" },
    pMundq26: { pt: "Eliminatórias da Copa de 2026", fr: "Éliminatoires de la Coupe du monde 2026", en: "2026 World Cup qualifiers", ar: "تصفيات كأس العالم 2026" },
    pRegiao: { pt: "Região {r} da CAF", fr: "Zone {r} de la CAF", en: "CAF {r} zone", ar: "منطقة {r} في الكاف" },
    pRegioes: { pt: "Regiões da CAF", fr: "Zones de la CAF", en: "CAF zones", ar: "مناطق الكاف" },
    pAbrir: { pt: "Escolher país", fr: "Choisir un pays", en: "Choose a country", ar: "اختر دولة" },
    pEscolhaPais: { pt: "Escolha o país", fr: "Choisissez le pays", en: "Pick a country", ar: "اختر الدولة" },
    pEscolhaGen: { pt: "Escolha masculino ou feminino", fr: "Choisissez masculin ou féminin", en: "Choose men's or women's", ar: "اختر الرجال أو السيدات" },
    pPagina: { pt: "Página do país", fr: "Page du pays", en: "Country page", ar: "صفحة الدولة" },
    pLigaPais: { pt: "{pais}: página do país", fr: "{pais} : page du pays", en: "{pais}: country page", ar: "{pais}: صفحة الدولة" },
    pFechar: { pt: "Fechar", fr: "Fermer", en: "Close", ar: "إغلاق" },
    pVazioF: { pt: "Ainda não temos dados do esporte feminino {de}.", fr: "Nous n'avons pas encore de données sur le sport féminin {de}.", en: "We don't have data on {pais} women's sport yet.", ar: "لا تتوفر لدينا بعد بيانات عن الرياضة النسائية في {pais}." },
    pVazioM: { pt: "Ainda não temos dados do esporte masculino {de}.", fr: "Nous n'avons pas encore de données sur le sport masculin {de}.", en: "We don't have data on {pais} men's sport yet.", ar: "لا تتوفر لدينا بعد بيانات عن الرياضة الرجالية في {pais}." },
    pVazioMais: { pt: "Assim que houver competição, resultado ou notícia, ela aparece aqui.", fr: "Dès qu'il y aura une compétition, un résultat ou un article, il apparaîtra ici.", en: "As soon as there is a competition, a result or a story, it will appear here.", ar: "ستظهر هنا أي مسابقة أو نتيجة أو خبر فور توفره." },
    pSel: { pt: "Seleção", fr: "Sélection", en: "National team", ar: "المنتخب" },
    pQual: { pt: "Eliminatórias da CAN 2027, grupo {g}", fr: "Éliminatoires de la CAN 2027, groupe {g}", en: "AFCON 2027 qualifiers, group {g}", ar: "تصفيات كأس أمم أفريقيا 2027، المجموعة {g}" },
    pTodosGrupos: { pt: "Todos os grupos", fr: "Tous les groupes", en: "All groups", ar: "كل المجموعات" },
    pJogos: { pt: "Jogos da seleção", fr: "Matchs de la sélection", en: "National team games", ar: "مباريات المنتخب" },
    pCan: { pt: "Copa Africana de Nações", fr: "Coupe d'Afrique des nations", en: "Africa Cup of Nations", ar: "كأس أمم أفريقيا" },
    pCanf: { pt: "CAN Feminina", fr: "CAN féminine", en: "Women's AFCON", ar: "كأس أمم أفريقيا للسيدات" },
    pTitulos: { pt: "Títulos", fr: "Titres", en: "Titles", ar: "الألقاب" },
    pFinais: { pt: "Finais perdidas", fr: "Finales perdues", en: "Lost finals", ar: "النهائيات الخاسرة" },
    pLiga: { pt: "Campeonato nacional", fr: "Championnat national", en: "National league", ar: "الدوري المحلي" },
    pVerLiga: { pt: "Tabela, resultados e artilharia do campeonato", fr: "Classement, résultats et buteurs du championnat", en: "League table, results and top scorers", ar: "ترتيب الدوري ونتائجه وهدافوه" },
    pClubes: { pt: "Clubes", fr: "Clubs", en: "Clubs", ar: "الأندية" },
    pClubesNota: { pt: "Clubes do campeonato na temporada {s}. Cada um tem página própria.", fr: "Clubs du championnat lors de la saison {s}. Chacun a sa propre page.", en: "Clubs in the league in the {s} season. Each has its own page.", ar: "أندية الدوري في موسم {s}، ولكل نادٍ صفحته." },
    pCaf: { pt: "Títulos dos clubes na CAF", fr: "Titres des clubs à la CAF", en: "Club titles in CAF competitions", ar: "ألقاب الأندية في مسابقات الكاف" },
    pCampAnos: { pt: "campeão em {a}", fr: "vainqueur en {a}", en: "won in {a}", ar: "البطل في {a}" },
    pViceAnos: { pt: "final perdida em {a}", fr: "finale perdue en {a}", en: "lost the final in {a}", ar: "خسر النهائي في {a}" },
    pComps: { pt: "Competições", fr: "Compétitions", en: "Competitions", ar: "المسابقات" },
    pNac: { pt: "Competição nacional", fr: "Compétition nationale", en: "National competition", ar: "مسابقة محلية" },
    pRes: { pt: "Últimos resultados", fr: "Derniers résultats", en: "Latest results", ar: "آخر النتائج" },
    pApi: { pt: "Dados: API-Sports.", fr: "Données : API-Sports.", en: "Data: API-Sports.", ar: "البيانات: API-Sports." },
    pNews: { pt: "Notícias", fr: "Actualité", en: "News", ar: "الأخبار" },
    pHist: { pt: "História", fr: "Histoire", en: "History", ar: "التاريخ" },
    pCopaMasc: { pt: "Copa do Mundo", fr: "Coupe du monde", en: "World Cup", ar: "كأس العالم" },
    pCopaFem: { pt: "Copa do Mundo Feminina", fr: "Coupe du monde féminine", en: "Women's World Cup", ar: "كأس العالم للسيدات" },
    pCopaPart: { pt: "Participações", fr: "Participations", en: "Appearances", ar: "المشاركات" },
    pCopaNunca: { pt: "A seleção ainda não disputou a fase final.", fr: "La sélection n'a pas encore disputé la phase finale.", en: "The team has not yet played at the finals.", ar: "لم يشارك المنتخب بعد في النهائيات." },
    pCopaMelhor: { pt: "Melhor campanha", fr: "Meilleur parcours", en: "Best result", ar: "أفضل نتيجة" },
    pCopaProx: { pt: "Próxima Copa", fr: "Prochaine Coupe du monde", en: "Next World Cup", ar: "كأس العالم المقبلة" },
    pCopaClassif: { pt: "Classificada para a Copa de {a}", fr: "Qualifiée pour la Coupe du monde {a}", en: "Qualified for the {a} World Cup", ar: "متأهل إلى كأس العالم {a}" },
    pZaire: { pt: "(em 1974, como Zaire)", fr: "(en 1974, sous le nom de Zaïre)", en: "(in 1974, as Zaire)", ar: "(عام 1974 باسم زائير)" },
    pFaseGs: { pt: "fase de grupos", fr: "phase de groupes", en: "group stage", ar: "دور المجموعات" },
    pFaseR32: { pt: "16 avos de final", fr: "seizièmes de finale", en: "round of 32", ar: "دور الـ32" },
    pFaseR16: { pt: "oitavas de final", fr: "huitièmes de finale", en: "round of 16", ar: "دور الـ16" },
    pFaseQf: { pt: "quartas de final", fr: "quarts de finale", en: "quarter-finals", ar: "ربع النهائي" },
    pFaseQ4: { pt: "4º lugar", fr: "4e place", en: "fourth place", ar: "المركز الرابع" },
    pSemFinal: { pt: "Ainda não chegou a uma final.", fr: "Pas encore de finale.", en: "No final reached yet.", ar: "لم يبلغ النهائي بعد." },
    pTabLiga: { pt: "Classificação · temporada {s}", fr: "Classement · saison {s}", en: "Standings · {s} season", ar: "الترتيب · موسم {s}" },
    pTabLigaFim: { pt: "Classificação final · temporada {s}", fr: "Classement final · saison {s}", en: "Final standings · {s} season", ar: "الترتيب النهائي · موسم {s}" },
    pTabNota: { pt: "Dados atualizados em {d}.", fr: "Données mises à jour le {d}.", en: "Data updated {d}.", ar: "حُدّثت البيانات في {d}." },
    pTabConf: { pt: "Classificação conferida em {d}. Fonte:", fr: "Classement vérifié le {d}. Source :", en: "Table checked on {d}. Source:", ar: "رُوجع الترتيب في {d}. المصدر:" },
    pTabConfN: { pt: "Classificação conferida em {d}. Fontes:", fr: "Classement vérifié le {d}. Sources :", en: "Table checked on {d}. Sources:", ar: "رُوجع الترتيب في {d}. المصادر:" },
    pHistLiga: { pt: "Histórico do campeonato", fr: "Palmarès du championnat", en: "League history", ar: "سجل الدوري" },
    pCampeao: { pt: "campeão", fr: "vainqueur", en: "champions", ar: "البطل" },
    pParticipou: { pt: "participou", fr: "participant", en: "took part", ar: "مشارك" },
    pNaDisputa: { pt: "na disputa", fr: "en course", en: "in contention", ar: "ما زال في المنافسة" },
    pPaginaLiga: { pt: "Página do campeonato", fr: "Page du championnat", en: "League page", ar: "صفحة الدوري" },
    pNewsVer: { pt: "Todas as notícias", fr: "Toute l'actualité", en: "All news", ar: "كل الأخبار" },
    pFutFem: { pt: "Futebol feminino", fr: "Football féminin", en: "Women's football", ar: "كرة القدم النسائية" },
    pSeloT: { pt: "Título africano {a}", fr: "Titre africain {a}", en: "African title {a}", ar: "لقب أفريقي {a}" },
    pSeloP: { pt: "Pódio africano {a}", fr: "Podium africain {a}", en: "African podium {a}", ar: "منصة تتويج أفريقية {a}" },
    pOutrosEsp: { pt: "Outros esportes ({n})", fr: "Autres sports ({n})", en: "Other sports ({n})", ar: "رياضات أخرى ({n})" },
    pSemNoticiaM: { pt: "Ainda não publicamos notícias de {esp} {de} no masculino.", fr: "Pas encore d'articles {de} en {esp} chez les hommes.", en: "No {pais} men's {esp} stories yet.", ar: "لم ننشر بعد أخباراً عن {esp} للرجال في {pais}." },
    pSemNoticiaF: { pt: "Ainda não publicamos notícias de {esp} {de} no feminino.", fr: "Pas encore d'articles {de} en {esp} chez les femmes.", en: "No {pais} women's {esp} stories yet.", ar: "لم ننشر بعد أخباراً عن {esp} للسيدات في {pais}." },
    pEscolhaEsp: { pt: "Escolha o esporte e depois masculino ou feminino", fr: "Choisissez le sport, puis masculin ou féminin", en: "Pick a sport, then men's or women's", ar: "اختر الرياضة ثم الرجال أو السيدات" },
    pMascC: { pt: "Masc.", fr: "Masc.", en: "Men", ar: "رجال" },
    pFemC: { pt: "Fem.", fr: "Fém.", en: "Women", ar: "سيدات" },
    pSemDados: { pt: "ainda sem dados", fr: "pas encore de données", en: "no data yet", ar: "لا بيانات بعد" },
    pVazioEspM: { pt: "Ainda não temos dados de {esp} {de} no masculino.", fr: "Nous n'avons pas encore de données {de} en {esp} chez les hommes.", en: "We don't have {pais} men's {esp} data yet.", ar: "لا تتوفر لدينا بعد بيانات {esp} للرجال في {pais}." },
    pVazioEspF: { pt: "Ainda não temos dados de {esp} {de} no feminino.", fr: "Nous n'avons pas encore de données {de} en {esp} chez les femmes.", en: "We don't have {pais} women's {esp} data yet.", ar: "لا تتوفر لدينا بعد بيانات {esp} للسيدات في {pais}." },
    pEspAfrica: { pt: "{esp} na África", fr: "{esp} en Afrique", en: "{esp} in Africa", ar: "{esp} في أفريقيا" },
    pCanf26: { pt: "CAN Feminina 2026", fr: "CAN féminine 2026", en: "Women's AFCON 2026", ar: "كأس أمم أفريقيا للسيدات 2026" },
    pGrupoX: { pt: "Grupo {x}", fr: "Groupe {x}", en: "Group {x}", ar: "المجموعة {x}" },
    pCopaF27: { pt: "Copa do Mundo Feminina 2027", fr: "Coupe du monde féminine 2027", en: "2027 Women's World Cup", ar: "كأس العالم للسيدات 2027" },
    pCopaClass: { pt: "classificada", fr: "qualifiée", en: "qualified", ar: "متأهلة" },
    pCopaRep: { pt: "na repescagem intercontinental (fevereiro e março de 2027)", fr: "en barrages intercontinentaux (février et mars 2027)", en: "in the inter-confederation play-offs (February and March 2027)", ar: "في الملحق القاري (فبراير ومارس 2027)" },
    pTodosCanf: { pt: "Todos os jogos da CAN Feminina 2026", fr: "Tous les matchs de la CAN féminine 2026", en: "All 2026 Women's AFCON games", ar: "كل مباريات كأس أمم أفريقيا للسيدات 2026" },
    /* cabeçalho */
    mMenu: { pt: "Menu", fr: "Menu", en: "Menu", ar: "القائمة" },
    mFechar: { pt: "Fechar o menu", fr: "Fermer le menu", en: "Close menu", ar: "إغلاق القائمة" },
    mBuscar: { pt: "Buscar", fr: "Rechercher", en: "Search", ar: "بحث" },
    pBusca: { pt: "país pays country seleção sélection national team", fr: "pays country país sélection seleção national team", en: "country pays país national team sélection seleção", ar: "دولة منتخب country pays país" }
  });

  const GEN = { masculino: "gMasc", feminino: "gFem" };
  const G_API = { masculino: "masc", feminino: "fem" };
  const porCode = Object.fromEntries(CAMP.map((c) => [c.code, c]));
  const regiaoDe = Object.fromEntries(EX.REGIOES.flatMap(([id, nome, uniao, codes]) => codes.map((code) => [code, { id, nome, uniao }])));
  const pagina = (c) => "pais/" + c.slug;
  const linkPais = (c) => u(pagina(c));

  /* ---------- notícias de cada país ---------- */
  const plano = (s) => String(s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, " ");
  const NOMES = CAMP.flatMap((c) => [c.nome.pt, c.nome.fr, c.nome.en].map((n) => [plano(n).trim(), c.code]))
    .concat([["rdc", "COD"], ["costa do marfim", "CIV"], ["cote d ivoire", "CIV"]])
    .filter(([n], i, a) => n && a.findIndex(([m]) => m === n) === i)
    .sort((a, b) => b[0].length - a[0].length);
  const cachePaises = new Map();
  function paisesDe(n) {
    if (Array.isArray(n.paises)) return n.paises;
    if (cachePaises.has(n)) return cachePaises.get(n);
    let txt = " " + plano([n.title && n.title.pt, n.lead && n.lead.pt].join(" ")) + " ";
    const achados = [];
    for (const [nome, code] of NOMES) {
      const alvo = " " + nome + " ";
      if (txt.includes(alvo)) { if (!achados.includes(code)) achados.push(code); txt = txt.split(alvo).join("  "); }
    }
    cachePaises.set(n, achados);
    return achados;
  }
  /* na página do país, a matéria é feminina só se for da seção Feminino (ou tiver genero: "fem"); uma matéria de prêmios
     com a tag fem, por exemplo, fala dos dois gêneros e fica no masculino */
  const generoDe = (n, g) => n.genero === "misto" || (n.genero || (n.cat === "fem" ? "fem" : "masc")) === g;
  /* "LES/masc" em paises liga a notícia ao país só naquele gênero (numa maratona com as duas provas, por exemplo) */
  /* a página do país só mostra as notícias que tratam daquele país: as do campo "foco" da notícia. Sem "foco", vale a lista
     de países quando ela tem um ou dois (um clube, um jogo entre duas seleções); resumos de rodada, prêmios e matérias com
     muitos países ficam só no Início e nas páginas das competições */
  const focoDe = (n) => (Array.isArray(n.foco) ? n.foco : paisesDe(n).length <= 2 ? paisesDe(n) : []);
  const ligada = (n, code, g) => focoDe(n).some((x) => { const [c, so] = x.split("/"); return c === code && (!so || so === g); }) && generoDe(n, g);

  /* ---------- página da seleção: o mesmo modelo para os 54 países ----------
     Embaixo do nome, três botões: Eliminatórias CAN 2027, Eliminatórias Copa do Mundo 2026 e CHAN. Cada um mostra só os
     jogos, os resultados e a tabela do país naquela competição. Nas duas eliminatórias, Masculino e Feminino ficam
     embaixo dos botões, dentro da competição; o CHAN é só masculino e não tem essa escolha. No feminino, as eliminatórias
     da CAN levam à CAN Feminina 2026 e as da Copa, ao caminho para a Copa do Mundo Feminina 2027. Sem dado: "Ainda sem
     informações". Campeonato nacional, clubes e títulos de clubes ficam na página do campeonato (Ligas nacionais);
     notícias, história e prêmios, nas páginas das competições e em Notícias.
     Endereço: #can, #can-feminino, #copa, #copa-feminino, #chan (os antigos #masculino e #feminino abrem a CAN) */
  const HOJE = process.env.BUILD_DATE || new Date().toISOString().slice(0, 10);
  const SELF = require("./conteudo/selecoes-fem.js");
  const { SELD, selJogos, selJogosF, selGrupos, fontesMundq, linksFonte, diaSel, timeTag, fmtDay, fmtTime } = h.SEL;

  /* jogos do país numa competição, com a fase: {d, c, f, gc, gf, rot, pen, fonte, semData} */
  const anoChan = (() => { const a = (AUTO.continentais || {}).chan; const m = a && a.tabela && a.tabela[0] && /(\d{4})/.exec(a.tabela[0].grupo || ""); return m ? m[1] : a ? a.temporada : ""; })();
  const fase = (f, grupo) => (f ? T("selFase" + f) : grupo ? T("pGrupoX", { x: grupo }) : "");
  const doPais = (code) => (x) => x.c === code || x.f === code;
  /* nos dados da API (Copa e CHAN) o jogo não traz o grupo: ele vem da tabela em que as duas seleções estão */
  const grupoDe = (k, x) => { const g = selGrupos(k).find((gr) => !gr.segundos && gr.linhas.some((r) => r[1] === x.c) && gr.linhas.some((r) => r[1] === x.f)); return g ? g.nome : ""; };
  function jogos(comp, g, code) {
    const meu = doPais(code);
    if (comp === "can" && g === "masculino") return selJogos("can").filter(meu).map((x) => ({ ...x, rot: fase(x.fase, x.fase ? null : x.g), fonte: "canq" }));
    if (comp === "can") return selJogosF().filter(meu).map((x) => ({ ...x, rot: fase(x.fase, x.g), fonte: "canf" }));
    if (comp === "copa" && g === "masculino") return selJogos("mundq").filter(meu).map((x) => ({ ...x, rot: x.fase ? fase(x.fase) : grupoDe("mundq", x), fonte: "mundq" }));
    if (comp === "copa") {
      /* caminho africano para a Copa Feminina de 2027: a CAN Feminina 2026 valeu como eliminatória (fase de grupos,
         quartas de final e repescagem africana); depois, a repescagem intercontinental da FIFA */
      const M = SELF.mundq;
      return [
        ...selJogosF().filter(meu).filter((x) => x.g || x.fase === "qf" || x.fase === "pi").map((x) => ({ ...x, rot: `${T("pCanf26")} · ${fase(x.fase, x.g)}`, fonte: "canf" })),
        ...M.jogos.map(([d, c, f, gc, gf, fs]) => ({ d, c, f, gc, gf, rot: fase(fs), fonte: "mundf" })).filter(meu),
        ...M.final.map(([c, f]) => ({ d: null, c, f, gc: null, gf: null, rot: fase("rf"), fonte: "mundf", semData: true })).filter(meu)
      ];
    }
    return selJogos("chan").filter(meu).map((x) => ({ ...x, rot: x.fase ? fase(x.fase) : grupoDe("chan", x), fonte: "chan" }));
  }
  const timeSel = (k, code) => `<span class="tm${k === code ? " eu" : ""}">${bandeira(k)}${esc(C(k))}</span>`;
  const linhaJogo = (x, code) => {
    const fim = x.gc != null && x.gf != null;
    const quando = !x.d ? esc(T("selDataConf")) : fim ? timeTag(x.d, "day", fmtDay(x.d)) : `${timeTag(x.d, "day", fmtDay(x.d))} · ${timeTag(x.d, "time", fmtTime(x.d))}`;
    const pen = x.pen ? ` <span class="pen">(${esc(T("selPen"))}: ${esc(C(x.pen))})</span>` : "";
    /* V, E ou D do ponto de vista da seleção da página (decisão por pênaltis conta como empate) */
    let ved = "";
    if (fim && (x.c === code || x.f === code)) {
      const [V, E, Dd] = T("tRes").split("|"); const meu = x.c === code ? +x.gc : +x.gf, deles = x.c === code ? +x.gf : +x.gc;
      ved = meu > deles ? `<b class="ved ved-v">${esc(V)}</b>` : meu < deles ? `<b class="ved ved-d">${esc(Dd)}</b>` : `<b class="ved ved-e">${esc(E)}</b>`;
    }
    if (MODELO.has(code)) {
      /* modelo novo: cada jogo numa linha (V/E/D, bandeira e seleção A, placar, seleção B e bandeira); no celular, quando
         não cabe, as seleções ficam uma embaixo da outra com os gols de cada uma ao lado (assets/site.js marca .stk) */
      const nome = (k) => `<span class="n${k === code ? " eu" : ""}">${esc(C(k))}</span>`;
      return `<li class="jl"><span class="d">${quando}${x.rot ? ` · ${esc(x.rot)}` : ""}</span><span class="jg${fim ? "" : " jg-prox"}">${ved || `<span class="ved-vazio" aria-hidden="true"></span>`}<span class="jg-a">${bandeira(x.c)}${nome(x.c)}</span><b class="jg-p">${fim ? `${esc(x.gc)}–${esc(x.gf)}` : "×"}</b><span class="jg-b">${nome(x.f)}${bandeira(x.f)}</span>${fim ? `<b class="jg-ga">${esc(x.gc)}</b><b class="jg-gb">${esc(x.gf)}</b>` : ""}</span>${pen}</li>`;
    }
    return `<li><span class="d">${quando}${x.rot ? ` · ${esc(x.rot)}` : ""}</span><span class="j">${ved}${timeSel(x.c, code)} ${fim ? `<b>${esc(x.gc)}–${esc(x.gf)}</b>` : "×"} ${timeSel(x.f, code)}${pen}</span></li>`;
  };
  /* de onde vêm os jogos: as fontes de cada competição (nos próximos jogos, a nota fala de datas) */
  function fontesJogos(lista, prox = false) {
    const usadas = new Set(lista.map((x) => x.fonte));
    const k = prox ? "pFonteDatas" : "selFonteJ";
    const links = { canq: linksFonte(SELD.canq.fontes), canf: linksFonte(SELF.can.fontes), mundf: linksFonte(SELF.mundq.fontesJ), mundq: fontesMundq() };
    const notas = [];
    for (const f of ["canq", "canf", "mundf"]) if (usadas.has(f)) notas.push(esc(T(k, { f: "§" })).replace("§", links[f]));
    if (usadas.has("mundq")) notas.push(esc(T("tbMundqFonte", { f: "§" })).replace("§", links.mundq));
    if (usadas.has("chan")) notas.push(esc(T("selFonteApi", { d: diaSel(SELD.conferido) })));
    return notas.length ? `<p class="note">${notas.join(" ")}</p>` : "";
  }

  /* ---------- blocos ---------- */
  const bloco = (titulo, corpo) => (corpo ? `<h3>${esc(titulo)}</h3>${corpo}` : "");
  /* linhas de blocos: os dois blocos de uma linha ficam lado a lado; sozinho, o bloco ocupa a linha inteira */
  function blocos(linhas, novo = false) {
    return linhas.map((l) => l.filter(Boolean)).map((l) => l.map((html) => `<section class="pb${l.length < 2 ? " pb-larga" : ""}">${novo ? comFontes(html) : html}</section>`).join("")).join("");
  }
  /* as notas (fontes, datas de conferência, regras) saem do meio do bloco e vão para o fim, num item "Fontes" que abre
     ao tocar; a legenda da linha do tempo fica à vista, e a marca "uma fonte" continua junto do dado */
  function comFontes(html) {
    const notas = [];
    const resto = html.replace(/<p class="note(?![^"]*pc-tl-leg)[^"]*">[\s\S]*?<\/p>/g, (m) => { notas.push(m); return ""; });
    return notas.length ? `${resto}<details class="pc-fontes"><summary>${esc(T("pFontesItem"))}</summary>${notas.join("")}</details>` : html;
  }
  const dl = (rows) => (rows.length ? `<dl class="pb-dl">${rows.map(([dt, dd]) => `<div><dt>${esc(dt)}</dt><dd>${dd}</dd></div>`).join("")}</dl>` : "");
  const mais = (href, texto) => `<a class="pb-mais" href="${href}">${esc(texto)} ›</a>`;
  const cabTab = () => `<th class="num">#</th>${U.th("thSelecao")}${U.thAbbr("thP")}${U.thAbbr("thW", "num vd")}${U.thAbbr("thD", "num vd")}${U.thAbbr("thL", "num vd")}${U.thAbbr("thGD")}${U.thAbbr("thPts")}`;
  /* linha da tabela: [pos, code, j, v, e, d, sg, pts]; zona: "ok" ou "po" */
  const linhaTab = (r, code, zona) => {
    const cls = [zona && `zona z-${zona}`, r[1] === code && "eu"].filter(Boolean).join(" ");
    return `<tr${cls ? ` class="${cls}"` : ""}><td class="num">${r[0]}</td><td>${U.sel(r[1])}</td><td class="num">${r[2]}</td><td class="num vd">${r[3]}</td><td class="num vd">${r[4]}</td><td class="num vd">${r[5]}</td><td class="num">${r[6] > 0 ? "+" + r[6] : r[6]}</td><td class="num"><b>${r[7]}</b></td></tr>`;
  };

  /* Eliminatórias da CAN 2027: grupo do país */
  function tabCanM(code) {
    const gr = H.canq.grupos.find(([, linhas]) => linhas.some((r) => r[0] === code));
    if (!gr) return "";
    const q = H.canq, [g, linhas] = gr, vai = U.zona(linhas, q.sedes);
    const rows = linhas.map((r, i) => {
      const cls = [vai.includes(r[0]) && "zona z-ok", r[0] === code && "eu"].filter(Boolean).join(" ");
      return `<tr${cls ? ` class="${cls}"` : ""}><td class="num">${i + 1}</td><td>${U.sel(r[0])}${U.canqTag(r[0]) ? ` ${U.canqTag(r[0])}` : ""}</td><td class="num">${r[1]}</td><td class="num vd">${r[2]}</td><td class="num vd">${r[3]}</td><td class="num vd">${r[4]}</td><td class="num">${r[5] > 0 ? "+" + r[5] : r[5]}</td><td class="num"><b>${r[6]}</b></td></tr>`;
    });
    return `<h4>${esc(T("pGrupoX", { x: g }))}</h4>${U.tabela(cabTab(), rows, "compacta")}${leg(U.canqLeg(linhas.some((r) => U.canqConf().has(r[0]))))}
      <p class="note">${esc(T("hQualAte", { d: U.data(q.ate) }))} ${esc(T("hQualRegra"))}</p>${U.fontes(q.fontes)}${mais(u(CATS.can.route) + "#eliminatorias", T("pTodosGrupos"))}`;
  }
  /* CAN Feminina 2026: grupo do país (competição encerrada; a zona marca quem jogou as quartas de final) */
  function tabCanF(code) {
    const gi = SELF.can.grupos.findIndex((gr) => gr.some((r) => r[1] === code));
    if (gi < 0) return "";
    const qf = new Set(SELF.can.jogos.filter((x) => x[5] === "qf").flatMap((x) => [x[1], x[2]]));
    const rows = SELF.can.grupos[gi].map(([pos, k, j, v, e, dd, gp, gc, pts]) => linhaTab([pos, k, j, v, e, dd, gp - gc, pts], code, qf.has(k) && "ok"));
    return `<h4>${esc(T("pGrupoX", { x: "ABCD"[gi] }))}</h4>${U.tabela(cabTab(), rows, "compacta")}${leg([["ok", "zQF"]])}${U.fontes(SELF.can.fontes)}${mais(u(CATS.can.route) + "#feminino", T("pTodosCanf"))}`;
  }
  /* Eliminatórias da Copa de 2026 (encerradas) e CHAN 2024: grupo do país, dos dados da API (Eritreia, que desistiu,
     fica fora). Na Copa, o primeiro foi à Copa e os quatro melhores segundos, à repescagem africana; no CHAN, os dois
     primeiros de cada grupo foram às quartas de final */
  function tabApi(k, code) {
    const g = selGrupos(k).find((x) => !x.segundos && x.linhas.some((r) => r[1] === code && r[2] > 0));
    if (!g) return "";
    const repesc = new Set(selJogos("mundq").filter((x) => x.fase === "psf").flatMap((x) => [x.c, x.f]));
    const zona = (r) => (k === "chan" ? (r[0] <= 2 ? "ok" : null) : r[0] === 1 ? "ok" : repesc.has(r[1]) ? "po" : null);
    const rows = g.linhas.filter((r) => r[2] > 0).map((r) => linhaTab(r, code, zona(r)));
    const legenda = k === "chan" ? [["ok", "zQF"]] : [["ok", "zCopa26"], ["po", "zRepesc"]];
    const pagina = k === "chan" ? ESP.futUrl("chan") : ESP.futUrl("mundq");
    return `<h4>${esc(g.nome)}</h4>${U.tabela(cabTab(), rows, "compacta")}${leg(legenda)}${mais(pagina, T("pPaginaComp"))}`;
  }
  /* situação na Copa Feminina de 2027, pelos jogos do caminho africano */
  function situacaoF(code) {
    const M = SELF.mundq, J = SELF.can.jogos;
    if (M.classificadas.includes(code)) return "pCopaClass";
    if (M.final.some((p) => p.includes(code))) return "pCopaRep";
    if (J.some((x) => x[5] === "pi" && (x[1] === code || x[2] === code))) return "pCopaFElimR";
    if (SELF.can.grupos.some((gr) => gr.some((r) => r[1] === code))) return "pCopaFElimG";
    return null;
  }
  /* blocos de uma competição num gênero: próximos jogos, resultados e tabela do país */
  function conteudo(comp, g, code) {
    const todos = jogos(comp, g, code);
    const prox = todos.filter((x) => x.gc == null && (x.semData || String(x.d).slice(0, 10) >= HOJE)).sort((a, b) => (a.d ? 0 : 1) - (b.d ? 0 : 1) || String(a.d).localeCompare(String(b.d)));
    const res = todos.filter((x) => x.gc != null && x.gf != null).sort((a, b) => String(b.d).localeCompare(String(a.d)));
    const lista = (l) => `<ul class="pb-res">${l.map((x) => linhaJogo(x, code)).join("")}</ul>`;
    const notaSemData = prox.some((x) => !x.d) ? `<p class="note">${esc(T("selFinalNota"))}</p>` : "";
    const tabela = comp === "can" ? (g === "masculino" ? tabCanM(code) : tabCanF(code)) : comp === "copa" ? (g === "masculino" ? tabApi("mundq", code) : "") : tabApi("chan", code);
    const sit = comp === "copa" && g === "feminino" ? situacaoF(code) : null;
    const topo = sit ? `<div class="pc-sit">${dl([[T("pCopaF27"), esc(T(sit))]])}<p class="note">${esc(T("pCaminhoF"))}</p></div>` : "";
    /* resultados: os mais antigos abrem ao tocar quando passam de seis */
    const listaRes = (l) => (l.length <= 6 ? lista(l) : `${lista(l.slice(0, 6))}<details class="pc-mais"><summary>${esc(T("pVerTodos", { n: l.length }))}</summary>${lista(l.slice(6))}</details>`);
    const atual = prox.length || res.length || tabela ? blocos([
      [bloco(T("pProx"), prox.length ? `${prox.some((x) => x.d) ? tzHint() : ""}${lista(prox)}${notaSemData}${fontesJogos(prox, true)}` : ""),
        bloco(T("pResult"), res.length ? `${listaRes(res)}${fontesJogos(res)}` : "")],
      [bloco(T("pTabela"), tabela)]
    ], MODELO.has(code)) : "";
    return topo + atual + extras(comp, g, code);
  }

  /* ---------- história, destaques, elenco e Copa do Mundo 2026 em cada competição ----------
     Dados: conteudo/selecoes-historia.js (participações, títulos, campanhas), selecoes-destaques.js (artilheiro e prêmios
     oficiais), selecoes-elencos.js (última convocação de cada competição) e selecoes-copa2026.js (percurso e jogadores
     na Copa de 2026). O que não tem fonte fica "Ainda sem informações". Listas longas abrem ao tocar (details) */
  const HIS = require("./conteudo/selecoes-historia.js");
  const DES = require("./conteudo/selecoes-destaques.js");
  const C26 = require("./conteudo/selecoes-copa2026.js");
  let ELE = {};
  try { ELE = require("./conteudo/selecoes-elencos.js"); } catch (e) { /* ainda sem elencos */ }
  Object.assign(D.UI, {
    pBtnChan: { pt: "Campeonato Africano de Nações (CHAN)", fr: "Championnat d'Afrique des nations (CHAN)", en: "African Nations Championship (CHAN)", ar: "بطولة أمم أفريقيا للمحليين (شان)" },
    pChanNota: { pt: "Só para jogadores que atuam no campeonato do próprio país.", fr: "Réservé aux joueurs évoluant dans le championnat de leur pays.", en: "Only for players based in their own country's league.", ar: "للاعبين الذين ينشطون في الدوري المحلي لبلدهم فقط." },
    pHist: { pt: "História", fr: "Histoire", en: "History", ar: "التاريخ" },
    pFaseFinal: { pt: "Fase final", fr: "Phase finale", en: "Finals", ar: "النهائيات" },
    pElim: { pt: "Eliminatórias", fr: "Éliminatoires", en: "Qualifying", ar: "التصفيات" },
    pParticip: { pt: "Participações", fr: "Participations", en: "Appearances", ar: "المشاركات" },
    pTitulosH: { pt: "Títulos", fr: "Titres", en: "Titles", ar: "الألقاب" },
    pMelhor: { pt: "Melhor campanha", fr: "Meilleur parcours", en: "Best finish", ar: "أفضل نتيجة" },
    pNenhum: { pt: "Nenhum", fr: "Aucun", en: "None", ar: "لا شيء" },
    pNenhuma: { pt: "Nenhuma", fr: "Aucune", en: "None", ar: "لا شيء" },
    pNaoClass: { pt: "Disputou e não se classificou", fr: "Éliminée en qualifications", en: "Entered but did not qualify", ar: "شارك ولم يتأهل" },
    pNaoDisp: { pt: "Não disputou ou desistiu", fr: "Absente ou forfait", en: "Did not enter or withdrew", ar: "لم يشارك أو انسحب" },
    pDesist: { pt: "Classificou-se e desistiu ou foi desclassificada", fr: "Qualifiée puis forfait ou disqualifiée", en: "Qualified, then withdrew or was disqualified", ar: "تأهل ثم انسحب أو استُبعد" },
    pVezesN: { pt: "{n} vezes", fr: "{n} fois", en: "{n} times", ar: "{n} مرات" },
    pVez1: { pt: "1 vez", fr: "1 fois", en: "once", ar: "مرة واحدة" },
    pTambem: { pt: "Venceu também as edições de {a}, disputadas em jogos de ida e volta (a CAF conta os títulos a partir de 1998).", fr: "A aussi remporté les éditions {a}, disputées en matchs aller-retour (la CAF compte les titres à partir de 1998).", en: "Also won the {a} editions, played over two legs (CAF counts titles from 1998).", ar: "فاز أيضًا بنسختي {a} بنظام الذهاب والإياب (يحسب الكاف الألقاب منذ 1998)." },
    pSede2030: { pt: "Classificado para a Copa de 2030 como um dos países-sede.", fr: "Qualifié pour la Coupe du monde 2030 en tant que pays hôte.", en: "Qualified for the 2030 World Cup as a co-host.", ar: "متأهل إلى كأس العالم 2030 بصفته أحد البلدان المضيفة." },
    pClass2027: { pt: "Classificada para a Copa de 2027.", fr: "Qualifiée pour la Coupe du monde 2027.", en: "Qualified for the 2027 World Cup.", ar: "متأهل إلى كأس العالم 2027." },
    pDestaques: { pt: "Destaques", fr: "Faits marquants", en: "Highlights", ar: "أبرز الأرقام" },
    pArtilheiro: { pt: "Maior artilheiro na fase final", fr: "Meilleur buteur en phase finale", en: "Top scorer at the finals", ar: "الهداف التاريخي في النهائيات" },
    pAssist: { pt: "Líder em assistências", fr: "Meilleur passeur", en: "Most assists", ar: "صاحب أكثر التمريرات الحاسمة" },
    pPremios: { pt: "Prêmios oficiais", fr: "Récompenses officielles", en: "Official awards", ar: "الجوائز الرسمية" },
    pGolsJ: { pt: "{n}: {g} gols em {j} jogos ({p})", fr: "{n} : {g} buts en {j} matchs ({p})", en: "{n}: {g} goals in {j} games ({p})", ar: "{n}: {g} أهداف في {j} مباراة ({p})" },
    pGolsN: { pt: "{g} gols", fr: "{g} buts", en: "{g} goals", ar: "{g} أهداف" },
    prArt: { pt: "Artilheiro", fr: "Meilleur buteur", en: "Top scorer", ar: "الهداف" },
    prArtF: { pt: "Artilheira", fr: "Meilleure buteuse", en: "Top scorer", ar: "الهدافة" },
    prCraque: { pt: "Melhor jogador", fr: "Meilleur joueur", en: "Best player", ar: "أفضل لاعب" },
    prCraqueF: { pt: "Melhor jogadora", fr: "Meilleure joueuse", en: "Best player", ar: "أفضل لاعبة" },
    prGol: { pt: "Gol do torneio", fr: "But du tournoi", en: "Goal of the tournament", ar: "هدف البطولة" },
    prSelecao: { pt: "Seleção do torneio", fr: "Équipe type du tournoi", en: "Team of the tournament", ar: "التشكيلة المثالية" },
    prGoleira: { pt: "Melhor goleira", fr: "Meilleure gardienne", en: "Best goalkeeper", ar: "أفضل حارسة" },
    prBota3: { pt: "Chuteira de Bronze (3º artilheiro)", fr: "Soulier de bronze (3e buteur)", en: "Bronze Boot (third top scorer)", ar: "الحذاء البرونزي (ثالث الهدافين)" },
    pFonteWiki1: { pt: "Primeira fonte: Wikipédia ({p}), consultada em {d}.", fr: "Première source : Wikipédia ({p}), consultée le {d}.", en: "First source: Wikipedia ({p}), checked {d}.", ar: "المصدر الأول: ويكيبيديا ({p})، رُوجع في {d}." },
    pFonteWiki: { pt: "Fonte: Wikipédia ({p}), consultada em {d}. Uma fonte só.", fr: "Source : Wikipédia ({p}), consultée le {d}. Une seule source.", en: "Source: Wikipedia ({p}), checked {d}. Single source.", ar: "المصدر: ويكيبيديا ({p})، رُوجع في {d}. مصدر واحد." },
    pElenco: { pt: "Elenco", fr: "Effectif", en: "Squad", ar: "القائمة" },
    pPosicao: { pt: "Posição", fr: "Poste", en: "Position", ar: "المركز" },
    pClube: { pt: "Clube", fr: "Club", en: "Club", ar: "النادي" },
    pPaisClube: { pt: "País do clube", fr: "Pays du club", en: "Club country", ar: "بلد النادي" },
    pNome: { pt: "Nome", fr: "Nom", en: "Name", ar: "الاسم" },
    posGK: { pt: "Goleiro", fr: "Gardien", en: "Goalkeeper", ar: "حارس مرمى" },
    posDF: { pt: "Defensor", fr: "Défenseur", en: "Defender", ar: "مدافع" },
    posMF: { pt: "Meio-campo", fr: "Milieu", en: "Midfielder", ar: "وسط" },
    posFW: { pt: "Atacante", fr: "Attaquant", en: "Forward", ar: "مهاجم" },
    posGKf: { pt: "Goleira", fr: "Gardienne", en: "Goalkeeper", ar: "حارسة مرمى" },
    posDFf: { pt: "Defensora", fr: "Défenseure", en: "Defender", ar: "مدافعة" },
    posFWf: { pt: "Atacante", fr: "Attaquante", en: "Forward", ar: "مهاجمة" },
    pVerTodos: { pt: "Ver todos ({n})", fr: "Voir tout ({n})", en: "See all ({n})", ar: "عرض الكل ({n})" },
    pVerAnos: { pt: "Ver os anos", fr: "Voir les années", en: "See the years", ar: "عرض السنوات" },
    pPercurso: { pt: "Percurso na Copa do Mundo 2026", fr: "Parcours à la Coupe du monde 2026", en: "2026 World Cup run", ar: "المشوار في كأس العالم 2026" },
    pData: { pt: "Data", fr: "Date", en: "Date", ar: "التاريخ" },
    pFase: { pt: "Fase", fr: "Phase", en: "Stage", ar: "الدور" },
    pAdversario: { pt: "Adversário", fr: "Adversaire", en: "Opponent", ar: "المنافس" },
    pPlacar: { pt: "Placar", fr: "Score", en: "Score", ar: "النتيجة" },
    pResultado: { pt: "Resultado", fr: "Résultat", en: "Result", ar: "النتيجة النهائية" },
    pAutores: { pt: "Gols da seleção", fr: "Buteurs de la sélection", en: "Scorers", ar: "مسجلو الأهداف" },
    pFaseAlc: { pt: "Fase alcançada: {f}.", fr: "Phase atteinte : {f}.", en: "Stage reached: {f}.", ar: "الدور الذي بلغه: {f}." },
    pJogCopa: { pt: "Jogadores que entraram em campo na Copa 2026", fr: "Joueurs utilisés à la Coupe du monde 2026", en: "Players used at the 2026 World Cup", ar: "اللاعبون الذين شاركوا في كأس العالم 2026" },
    pClubeEpoca: { pt: "Clube na época", fr: "Club à l'époque", en: "Club at the time", ar: "النادي آنذاك" },
    pJogos: { pt: "Jogos", fr: "Matchs", en: "Games", ar: "المباريات" },
    pGols: { pt: "Gols", fr: "Buts", en: "Goals", ar: "الأهداف" },
    pNaoClass26: { pt: "Não se classificou para a Copa 2026.", fr: "Non qualifiée pour la Coupe du monde 2026.", en: "Did not qualify for the 2026 World Cup.", ar: "لم يتأهل إلى كأس العالم 2026." },
    pProrr: { pt: "prorr.", fr: "a.p.", en: "a.e.t.", ar: "بعد التمديد" },
    pPenS: { pt: "pên. {p}", fr: "t.a.b. {p}", en: "pens {p}", ar: "ركلات الترجيح {p}" },
    pFonteC26: { pt: "Jogos e gols: Wikipédia (páginas da Copa de 2026, com as súmulas da FIFA) e Sofascore, consultados em {d}.", fr: "Matchs et buts : Wikipédia (pages de la Coupe du monde 2026, avec les feuilles de match de la FIFA) et Sofascore, consultés le {d}.", en: "Games and goals: Wikipedia (2026 World Cup pages, citing FIFA match reports) and Sofascore, checked {d}.", ar: "المباريات والأهداف: ويكيبيديا (صفحات كأس العالم 2026 مع تقارير الفيفا) وسوفاسكور، رُوجعت في {d}." },
    pFonteJog26: { pt: "Posição e clube: lista de convocados na Wikipédia. Jogos: Sofascore (uma fonte). Gols: Wikipédia e Sofascore. Consultados em {d}.", fr: "Poste et club : liste des sélectionnés sur Wikipédia. Matchs : Sofascore (une source). Buts : Wikipédia et Sofascore. Consultés le {d}.", en: "Position and club: Wikipedia squad list. Games: Sofascore (single source). Goals: Wikipedia and Sofascore. Checked {d}.", ar: "المركز والنادي: قائمة ويكيبيديا. المباريات: سوفاسكور (مصدر واحد). الأهداف: ويكيبيديا وسوفاسكور. رُوجعت في {d}." },
    pSumula: { pt: "Súmulas: {f}.", fr: "Feuilles de match : {f}.", en: "Match reports: {f}.", ar: "تقارير المباريات: {f}." },
    pConvCan: { pt: "Última convocação: Eliminatórias da CAN 2027 contra {a} ({d}).", fr: "Dernière convocation : éliminatoires de la CAN 2027 contre {a} ({d}).", en: "Latest call-up: AFCON 2027 qualifiers against {a} ({d}).", ar: "آخر استدعاء: تصفيات كأس أمم أفريقيا 2027 ضد {a} ({d})." },
    pConvCanPre: { pt: "Última lista divulgada (pré-convocação): Eliminatórias da CAN 2027 contra {a} ({d}).", fr: "Dernière liste publiée (présélection) : éliminatoires de la CAN 2027 contre {a} ({d}).", en: "Latest list published (preliminary squad): AFCON 2027 qualifiers against {a} ({d}).", ar: "آخر قائمة معلنة (قائمة أولية): تصفيات كأس أمم أفريقيا 2027 ضد {a} ({d})." },
    pSemClube: { pt: "Sem clube", fr: "Sans club", en: "Without a club", ar: "بلا نادٍ" },
    pConvAmist: { pt: "Também o amistoso contra {a} ({d}).", fr: "Aussi le match amical contre {a} ({d}).", en: "Also the friendly against {a} ({d}).", ar: "وكذلك المباراة الودية ضد {a} ({d})." },
    pConvChan: { pt: "Convocados para a fase final do CHAN 2024 (agosto de 2025).", fr: "Sélectionnés pour la phase finale du CHAN 2024 (août 2025).", en: "Squad for the CHAN 2024 finals (August 2025).", ar: "القائمة المستدعاة لنهائيات الشان 2024 (أغسطس 2025)." },
    pConvCanf: { pt: "Convocadas para a CAN Feminina 2026 (julho e agosto de 2026).", fr: "Sélectionnées pour la CAN féminine 2026 (juillet et août 2026).", en: "Squad for the 2026 Women's AFCON (July and August 2026).", ar: "القائمة المستدعاة لكأس أمم أفريقيا للسيدات 2026 (يوليو وأغسطس 2026)." },
    pSemInfoC: { pt: "Ainda sem informações", fr: "Pas encore d'informations", en: "No information yet", ar: "لا توجد معلومات بعد" },
    fx1: { pt: "campeã", fr: "championne", en: "champions", ar: "البطل" }, fx2: { pt: "vice-campeã", fr: "finaliste", en: "runners-up", ar: "الوصيف" },
    fx3: { pt: "3º lugar", fr: "3e place", en: "third place", ar: "المركز الثالث" }, fx4: { pt: "4º lugar", fr: "4e place", en: "fourth place", ar: "المركز الرابع" },
    fxs: { pt: "semifinal", fr: "demi-finale", en: "semi-finals", ar: "نصف النهائي" }, fxq: { pt: "quartas de final", fr: "quarts de finale", en: "quarter-finals", ar: "ربع النهائي" },
    fxr: { pt: "oitavas de final", fr: "huitièmes de finale", en: "round of 16", ar: "ثمن النهائي" }, fxu: { pt: "segunda fase", fr: "second tour", en: "second round", ar: "الدور الثاني" },
    fxt: { pt: "16-avos de final", fr: "seizièmes de finale", en: "round of 32", ar: "دور الـ32" }, fxg: { pt: "fase de grupos", fr: "phase de groupes", en: "group stage", ar: "دور المجموعات" },
    fxW: { pt: "campeã", fr: "championne", en: "champions", ar: "البطل" },
    /* modelo novo da página (Costa do Marfim primeiro) */
    pDesde: { pt: "desde {a}", fr: "depuis {a}", en: "since {a}", ar: "منذ {a}" },
    pNenhumaAinda: { pt: "nenhuma até agora", fr: "aucune à ce jour", en: "none so far", ar: "لا شيء حتى الآن" },
    pNenhumAinda: { pt: "nenhum até agora", fr: "aucun à ce jour", en: "none so far", ar: "لا شيء حتى الآن" },
    pLinhaTempo: { pt: "Participações na fase final", fr: "Participations en phase finale", en: "Final-tournament appearances", ar: "المشاركات في النهائيات" },
    pLinhaTitulo: { pt: "Dourado: ano de título", fr: "En or : année de titre", en: "Gold: title year", ar: "بالذهبي: سنة التتويج" },
    pElimBloco: { pt: "Eliminatórias e desistências", fr: "Éliminatoires et forfaits", en: "Qualifying and withdrawals", ar: "التصفيات والانسحابات" },
    pUmaFonte: { pt: "uma fonte", fr: "une source", en: "one source", ar: "مصدر واحد" },
    pConfOk: { pt: "Conferido em duas fontes: {i}.", fr: "Vérifié dans deux sources : {i}.", en: "Checked against two sources: {i}.", ar: "تم التحقق في مصدرين: {i}." },
    pConfFalta: { pt: "Só uma fonte, ainda não confirmado: {i}.", fr: "Une seule source, pas encore confirmé : {i}.", en: "Single source, not yet confirmed: {i}.", ar: "مصدر واحد، لم يتأكد بعد: {i}." },
    pConfNq: { pt: "Eliminatórias de {a}: só a segunda fonte registra.", fr: "Éliminatoires de {a} : seule la seconde source les recense.", en: "Qualifying in {a}: recorded only by the second source.", ar: "تصفيات {a}: لا يسجلها إلا المصدر الثاني." },
    pSegFonte: { pt: "Segunda fonte: {f}", fr: "Seconde source : {f}", en: "Second source: {f}", ar: "المصدر الثاني: {f}" },
    ciParticip: { pt: "participações", fr: "participations", en: "appearances", ar: "المشاركات" },
    ciTitulos: { pt: "títulos", fr: "titres", en: "titles", ar: "الألقاب" },
    ciMelhor: { pt: "melhor campanha", fr: "meilleur parcours", en: "best finish", ar: "أفضل نتيجة" },
    ciFases: { pt: "fase de cada edição", fr: "tour atteint à chaque édition", en: "stage reached in each edition", ar: "الدور في كل نسخة" },
    ciElim: { pt: "eliminatórias", fr: "éliminatoires", en: "qualifying", ar: "التصفيات" },
    ciGols: { pt: "gols", fr: "buts", en: "goals", ar: "الأهداف" },
    ciJogos: { pt: "jogos e período", fr: "matchs et période", en: "games and period", ar: "المباريات والفترة" },
    ciPremios: { pt: "prêmios", fr: "prix", en: "awards", ar: "الجوائز" },
    ciPremiosExc: { pt: "prêmios, exceto os marcados", fr: "prix, sauf ceux marqués", en: "awards, except those marked", ar: "الجوائز، باستثناء المعلَّمة" },
    fc1: { pt: "Campeã", fr: "Champion", en: "Champions", ar: "البطل" }, fcW: { pt: "Campeã", fr: "Champion", en: "Champions", ar: "البطل" },
    fc2: { pt: "Vice", fr: "Finaliste", en: "Runners-up", ar: "الوصيف" }, fc3: { pt: "3º lugar", fr: "3e place", en: "Third", ar: "المركز الثالث" },
    fc4: { pt: "4º lugar", fr: "4e place", en: "Fourth", ar: "المركز الرابع" }, fcs: { pt: "Semifinal", fr: "Demi-finale", en: "Semi-final", ar: "نصف النهائي" },
    fcq: { pt: "Quartas", fr: "Quarts", en: "Quarter-final", ar: "ربع النهائي" }, fcr: { pt: "Oitavas", fr: "Huitièmes", en: "Round of 16", ar: "ثمن النهائي" },
    fcu: { pt: "2ª fase", fr: "2e tour", en: "2nd round", ar: "الدور الثاني" }, fct: { pt: "16-avos", fr: "Seizièmes", en: "Round of 32", ar: "دور الـ32" },
    fcg: { pt: "Grupos", fr: "Poules", en: "Groups", ar: "المجموعات" },
    pArtCard: { pt: "Maior artilheiro na competição", fr: "Meilleur buteur dans la compétition", en: "All-time top scorer in the competition", ar: "الهداف التاريخي في البطولة" },
    pGolsGrande: { pt: "gols", fr: "buts", en: "goals", ar: "أهداف" },
    pEmJogos: { pt: "em {j} jogos · {p}", fr: "en {j} matchs · {p}", en: "in {j} games · {p}", ar: "في {j} مباراة · {p}" },
    pAno: { pt: "Ano", fr: "Année", en: "Year", ar: "السنة" },
    pPremio: { pt: "Prêmio", fr: "Prix", en: "Award", ar: "الجائزة" },
    pJogadorC: { pt: "Jogador", fr: "Joueur", en: "Player", ar: "اللاعب" },
    pJogadoraC: { pt: "Jogadora", fr: "Joueuse", en: "Player", ar: "اللاعبة" },
    pEmpateCom: { pt: "Empate com {n}", fr: "Ex aequo avec {n}", en: "Shared with {n}", ar: "مناصفة مع {n}" },
    pEmpateN: { pt: "Empate com outros {n} jogadores", fr: "Ex aequo avec {n} autres joueurs", en: "Shared with {n} other players", ar: "مناصفة مع {n} لاعبين آخرين" },
    posGKp: { pt: "Goleiros", fr: "Gardiens", en: "Goalkeepers", ar: "حراس المرمى" }, posGKpf: { pt: "Goleiras", fr: "Gardiennes", en: "Goalkeepers", ar: "حارسات المرمى" },
    posDFp: { pt: "Defensores", fr: "Défenseurs", en: "Defenders", ar: "المدافعون" }, posDFpf: { pt: "Defensoras", fr: "Défenseuses", en: "Defenders", ar: "المدافعات" },
    posMFp: { pt: "Meio-campistas", fr: "Milieux", en: "Midfielders", ar: "لاعبو الوسط" }, posMFpf: { pt: "Meio-campistas", fr: "Milieux", en: "Midfielders", ar: "لاعبات الوسط" },
    posFWp: { pt: "Atacantes", fr: "Attaquants", en: "Forwards", ar: "المهاجمون" }, posFWpf: { pt: "Atacantes", fr: "Attaquantes", en: "Forwards", ar: "المهاجمات" },
    pGrandes: { pt: "Grandes nomes da seleção", fr: "Les grands noms de la sélection", en: "National team greats", ar: "أبرز نجوم المنتخب" },
    pGrandesF: { pt: "Grandes jogadoras da seleção", fr: "Les grandes joueuses de la sélection", en: "Women's national team greats", ar: "أبرز نجمات المنتخب" },
    pNaSelecao: { pt: "Na seleção: {a}", fr: "En sélection : {a}", en: "International career: {a}", ar: "مع المنتخب: {a}" },
    pFotoNota: { pt: "Silhueta no lugar da foto até haver imagem com licença verificada.", fr: "Silhouette à la place de la photo tant qu'il n'y a pas d'image à licence vérifiée.", en: "A silhouette stands in for the photo until an image with a verified licence is available.", ar: "صورة ظلية بدل الصورة إلى أن تتوفر صورة برخصة موثقة." },
    pFotoCred: { pt: "Foto: {a}, {l}", fr: "Photo : {a}, {l}", en: "Photo: {a}, {l}", ar: "الصورة: {a}، {l}" },
    pFontesC: { pt: "Fontes: {f}", fr: "Sources : {f}", en: "Sources: {f}", ar: "المصادر: {f}" },
    pFontesItem: { pt: "Fontes", fr: "Sources", en: "Sources", ar: "المصادر" },
    pSilhueta: { pt: "Sem foto", fr: "Pas de photo", en: "No photo", ar: "بدون صورة" }
  });
  /* nomes dos países de fora da África (adversários na Copa e países dos clubes) */
  const MUNDO = {
    ARG: ["Argentina", "Argentine", "Argentina", "الأرجنتين"], ARM: ["Armênia", "Arménie", "Armenia", "أرمينيا"], AUS: ["Austrália", "Australie", "Australia", "أستراليا"], AUT: ["Áustria", "Autriche", "Austria", "النمسا"],
    BEL: ["Bélgica", "Belgique", "Belgium", "بلجيكا"], BRA: ["Brasil", "Brésil", "Brazil", "البرازيل"], BUL: ["Bulgária", "Bulgarie", "Bulgaria", "بلغاريا"], CAN: ["Canadá", "Canada", "Canada", "كندا"],
    COL: ["Colômbia", "Colombie", "Colombia", "كولومبيا"], CRO: ["Croácia", "Croatie", "Croatia", "كرواتيا"], CUW: ["Curaçao", "Curaçao", "Curaçao", "كوراساو"], CYP: ["Chipre", "Chypre", "Cyprus", "قبرص"],
    CZE: ["Tchéquia", "Tchéquie", "Czech Republic", "التشيك"], DEN: ["Dinamarca", "Danemark", "Denmark", "الدنمارك"], ECU: ["Equador", "Équateur", "Ecuador", "الإكوادور"], ENG: ["Inglaterra", "Angleterre", "England", "إنجلترا"],
    ESP: ["Espanha", "Espagne", "Spain", "إسبانيا"], FIN: ["Finlândia", "Finlande", "Finland", "فنلندا"], FRA: ["França", "France", "France", "فرنسا"], GER: ["Alemanha", "Allemagne", "Germany", "ألمانيا"],
    GRE: ["Grécia", "Grèce", "Greece", "اليونان"], HAI: ["Haiti", "Haïti", "Haiti", "هايتي"], HUN: ["Hungria", "Hongrie", "Hungary", "المجر"], IRL: ["Irlanda", "Irlande", "Ireland", "أيرلندا"],
    IRN: ["Irã", "Iran", "Iran", "إيران"], IRQ: ["Iraque", "Irak", "Iraq", "العراق"], ISR: ["Israel", "Israël", "Israel", "إسرائيل"], ITA: ["Itália", "Italie", "Italy", "إيطاليا"],
    JOR: ["Jordânia", "Jordanie", "Jordan", "الأردن"], JPN: ["Japão", "Japon", "Japan", "اليابان"], KOR: ["Coreia do Sul", "Corée du Sud", "South Korea", "كوريا الجنوبية"], KSA: ["Arábia Saudita", "Arabie saoudite", "Saudi Arabia", "السعودية"],
    MEX: ["México", "Mexique", "Mexico", "المكسيك"], NED: ["Países Baixos", "Pays-Bas", "Netherlands", "هولندا"], NOR: ["Noruega", "Norvège", "Norway", "النرويج"], NZL: ["Nova Zelândia", "Nouvelle-Zélande", "New Zealand", "نيوزيلندا"],
    PAN: ["Panamá", "Panama", "Panama", "بنما"], POL: ["Polônia", "Pologne", "Poland", "بولندا"], POR: ["Portugal", "Portugal", "Portugal", "البرتغال"], QAT: ["Catar", "Qatar", "Qatar", "قطر"],
    ROU: ["Romênia", "Roumanie", "Romania", "رومانيا"], RUS: ["Rússia", "Russie", "Russia", "روسيا"], SCO: ["Escócia", "Écosse", "Scotland", "اسكتلندا"], SUI: ["Suíça", "Suisse", "Switzerland", "سويسرا"],
    SVN: ["Eslovênia", "Slovénie", "Slovenia", "سلوفينيا"], SWE: ["Suécia", "Suède", "Sweden", "السويد"], TUR: ["Turquia", "Turquie", "Turkey", "تركيا"], UAE: ["Emirados Árabes", "Émirats arabes unis", "United Arab Emirates", "الإمارات"],
    URU: ["Uruguai", "Uruguay", "Uruguay", "الأوروغواي"], USA: ["Estados Unidos", "États-Unis", "United States", "الولايات المتحدة"], UZB: ["Uzbequistão", "Ouzbékistan", "Uzbekistan", "أوزبكستان"],
    WAL: ["País de Gales", "Pays de Galles", "Wales", "ويلز"], NIR: ["Irlanda do Norte", "Irlande du Nord", "Northern Ireland", "أيرلندا الشمالية"], AZE: ["Azerbaijão", "Azerbaïdjan", "Azerbaijan", "أذربيجان"],
    KAZ: ["Cazaquistão", "Kazakhstan", "Kazakhstan", "كازاخستان"], SRB: ["Sérvia", "Serbie", "Serbia", "صربيا"], SVK: ["Eslováquia", "Slovaquie", "Slovakia", "سلوفاكيا"], UKR: ["Ucrânia", "Ukraine", "Ukraine", "أوكرانيا"],
    BIH: ["Bósnia", "Bosnie", "Bosnia and Herzegovina", "البوسنة"], MLT: ["Malta", "Malte", "Malta", "مالطا"], LUX: ["Luxemburgo", "Luxembourg", "Luxembourg", "لوكسمبورغ"], AND: ["Andorra", "Andorre", "Andorra", "أندورا"],
    BHR: ["Bahrein", "Bahreïn", "Bahrain", "البحرين"], KUW: ["Kuwait", "Koweït", "Kuwait", "الكويت"], OMA: ["Omã", "Oman", "Oman", "عُمان"], CHN: ["China", "Chine", "China", "الصين"],
    IND: ["Índia", "Inde", "India", "الهند"], THA: ["Tailândia", "Thaïlande", "Thailand", "تايلاند"], VIE: ["Vietnã", "Viêt Nam", "Vietnam", "فيتنام"], IDN: ["Indonésia", "Indonésie", "Indonesia", "إندونيسيا"],
    MAS: ["Malásia", "Malaisie", "Malaysia", "ماليزيا"], LTU: ["Lituânia", "Lituanie", "Lithuania", "ليتوانيا"], LVA: ["Letônia", "Lettonie", "Latvia", "لاتفيا"], EST: ["Estônia", "Estonie", "Estonia", "إستونيا"],
    ISL: ["Islândia", "Islande", "Iceland", "آيسلندا"], GEO: ["Geórgia", "Géorgie", "Georgia", "جورجيا"], MDA: ["Moldávia", "Moldavie", "Moldova", "مولدوفا"], MNE: ["Montenegro", "Monténégro", "Montenegro", "الجبل الأسود"],
    MKD: ["Macedônia do Norte", "Macédoine du Nord", "North Macedonia", "مقدونيا الشمالية"], ALB: ["Albânia", "Albanie", "Albania", "ألبانيا"], KOS: ["Kosovo", "Kosovo", "Kosovo", "كوسوفو"], BLR: ["Belarus", "Biélorussie", "Belarus", "بيلاروس"],
    LIB: ["Líbano", "Liban", "Lebanon", "لبنان"], SYR: ["Síria", "Syrie", "Syria", "سوريا"], PLE: ["Palestina", "Palestine", "Palestine", "فلسطين"], YEM: ["Iêmen", "Yémen", "Yemen", "اليمن"],
    CHI: ["Chile", "Chili", "Chile", "تشيلي"], PER: ["Peru", "Pérou", "Peru", "بيرو"], PAR: ["Paraguai", "Paraguay", "Paraguay", "باراغواي"], BOL: ["Bolívia", "Bolivie", "Bolivia", "بوليفيا"],
    VEN: ["Venezuela", "Venezuela", "Venezuela", "فنزويلا"], CRC: ["Costa Rica", "Costa Rica", "Costa Rica", "كوستاريكا"], HON: ["Honduras", "Honduras", "Honduras", "هندوراس"], JAM: ["Jamaica", "Jamaïque", "Jamaica", "جامايكا"],
    REU: ["Reunião", "La Réunion", "Réunion", "ريونيون"], MTQ: ["Martinica", "Martinique", "Martinique", "مارتينيك"], GLP: ["Guadalupe", "Guadeloupe", "Guadeloupe", "غوادلوب"], GUF: ["Guiana Francesa", "Guyane", "French Guiana", "غويانا الفرنسية"],
    MON: ["Mônaco", "Monaco", "Monaco", "موناكو"], SMR: ["San Marino", "Saint-Marin", "San Marino", "سان مارينو"], LIE: ["Liechtenstein", "Liechtenstein", "Liechtenstein", "ليختنشتاين"], FRO: ["Ilhas Faroé", "Îles Féroé", "Faroe Islands", "جزر فارو"],
    HKG: ["Hong Kong", "Hong Kong", "Hong Kong", "هونغ كونغ"], SGP: ["Singapura", "Singapour", "Singapore", "سنغافورة"], CAM: ["Camboja", "Cambodge", "Cambodia", "كمبوديا"], MYA: ["Mianmar", "Birmanie", "Myanmar", "ميانمار"],
    BAN: ["Bangladesh", "Bangladesh", "Bangladesh", "بنغلاديش"], NEP: ["Nepal", "Népal", "Nepal", "نيبال"], MDV: ["Maldivas", "Maldives", "Maldives", "جزر المالديف"], TPE: ["Taipé Chinesa", "Taipei chinois", "Chinese Taipei", "تايبيه الصينية"]
  };
  const LI = { pt: 0, fr: 1, en: 2, ar: 3 };
  const nomePais = (code) => (porCode[code] ? L(porCode[code].nome) : MUNDO[code] ? MUNDO[code][LI[getLang()]] : code || "");
  const semInfo = () => `<span class="pc-vazio">${esc(T("pSemInfoC"))}</span>`;
  const anosTxt = (lista) => lista.join(", ");
  /* lista longa: as primeiras à vista, o resto ao tocar */
  const longa = (itens, max, sep = ", ") => (itens.length <= max ? itens.join(sep) : `${itens.slice(0, max).join(sep)}<details class="pc-mais"><summary>${esc(T("pVerTodos", { n: itens.length }))}</summary>${itens.slice(max).join(sep)}</details>`);
  const fonteWiki = (par, conferida) => `<p class="note src">${esc(T(conferida ? "pFonteWiki1" : "pFonteWiki", { p: "§", d: U.data(HIS.consultado) })).replace("§", `<a href="https://en.wikipedia.org/w/index.php?title=${encodeURIComponent(par[0].replace(/ /g, "_"))}&oldid=${par[1]}">${esc(par[0])}</a>`)}</p>`;
  /* chave dos dados de cada competição e gênero */
  const CHAVE = { can: { masculino: "can", feminino: "canf" }, copa: { masculino: "copa", feminino: "copaf" }, chan: { masculino: "chan" } };
  const ATE = { can: 2025, copa: 2026, chan: 2024, canf: 2026, copaf: 2023 };
  /* ordem das fases, da melhor para a pior; "r" (oitavas) faltava e fazia a conta pular essas campanhas */
  const ORDEM = "1W234sqrutg";
  function historia(k, code) {
    const H = HIS[k], s = H.res[code];
    if (!s) return "";
    const ed = H.anos.map((a, i) => [a, s[i]]).filter(([a]) => a <= ATE[k]);
    const fases = H.fases ? Object.entries(H.fases[code] || {}).map(([a, f]) => [+a, f]) : ed.filter(([, f]) => ORDEM.includes(f));
    const tit = fases.filter(([, f]) => f === "1").map(([a]) => a), w = fases.filter(([, f]) => f === "W").map(([a]) => a);
    const melhor = fases.length ? fases.reduce((m, x) => (ORDEM.indexOf(x[1]) < ORDEM.indexOf(m[1]) ? x : m))[1] : null;
    const anosMelhor = fases.filter(([, f]) => f === melhor || (melhor === "1" && f === "W" && false)).map(([a]) => a);
    const nq = ed.filter(([, f]) => f === ".").map(([a]) => a), nd = ed.filter(([, f]) => f === "x").map(([a]) => a), ds = ed.filter(([, f]) => f === ":").map(([a]) => a);
    const vezes = (n) => (n === 1 ? T("pVez1") : T("pVezesN", { n }));
    const fem = k === "canf" || k === "copaf";
    const rot = (f) => T("fx" + f);
    const final = [
      [T("pParticip"), fases.length ? `${esc(vezes(fases.length))}: ${longa(fases.map(([a]) => a), 10)}` : esc(T(fem ? "pNenhuma" : "pNenhuma"))],
      [T("pTitulosH"), tit.length ? `${esc(String(tit.length))} (${anosTxt(tit)})` : esc(T("pNenhum"))],
      [T("pMelhor"), melhor ? `${esc(rot(melhor))} (${anosTxt(anosMelhor)})` : esc(T("pNenhuma"))]
    ];
    const elim = [
      [T("pNaoClass"), nq.length ? `${esc(vezes(nq.length))}: ${longa(nq, 10)}` : esc(T("pNenhuma"))],
      ...(ds.length ? [[T("pDesist"), anosTxt(ds)]] : []),
      [T("pNaoDisp"), nd.length ? `${esc(vezes(nd.length))}: ${longa(nd, 10)}` : esc(T("pNenhuma"))]
    ];
    const extra = [
      w.length ? `<p class="note">${esc(T("pTambem", { a: anosTxt(w) }))}</p>` : "",
      k === "copa" && (H.sede2030 || []).includes(code) ? `<p class="note">${esc(T("pSede2030"))}</p>` : "",
      k === "copaf" && (H.classificadas2027 || []).includes(code) ? `<p class="note">${esc(T("pClass2027"))}</p>` : ""
    ].join("");
    return `<h4>${esc(T("pFaseFinal"))}</h4>${dl(final)}<h4>${esc(T("pElim"))}</h4>${dl(elim)}${extra}${fonteWiki(HIS.fontes[k])}`;
  }
  const PREMIO = { art: ["prArt", "prArtF"], craque: ["prCraque", "prCraqueF"], gol: ["prGol", "prGol"], selecao: ["prSelecao", "prSelecao"], goleira: ["prGoleira", "prGoleira"], bota3: ["prBota3", "prBota3"] };
  function destaques(k, code) {
    const fem = k === "canf" || k === "copaf";
    const art = (DES.artilheiro[k] || {})[code];
    const prem = (DES.premios[k] || []).filter((p) => p[3] === code);
    const itens = prem.map(([ano, tipo, nome, , n]) => `${esc(T(PREMIO[tipo][fem ? 1 : 0]))} ${ano}: <b>${esc(nome)}</b>${n ? ` (${esc(T("pGolsN", { g: n }))})` : ""}`);
    const fonte = k === "copa" ? [DES.fontes.copa, DES.fontes.copaPremios] : k === "copaf" ? [DES.fontes.copafPremios] : [DES.fontes[k]];
    return dl([
      ...(k === "can" || k === "copa" ? [[T("pArtilheiro"), art ? esc(T("pGolsJ", { n: art[0], g: art[1], j: art[2], p: art[3] })) : semInfo()]] : []),
      [T("pAssist"), semInfo()],
      [T("pPremios"), itens.length ? `<ul class="pc-lista">${longa(itens.map((x) => `<li>${x}</li>`), 6, "")}</ul>` : semInfo()]
    ]) + fonte.map(fonteWiki).join("");
  }
  const POS = { GK: "posGK", DF: "posDF", MF: "posMF", FW: "posFW" };
  const posNome = (p, fem) => (POS[p] ? T(POS[p] + (fem && p !== "MF" ? "f" : "")) : p || "");
  /* tabela com o nome parado à esquerda e rolagem para o lado quando não cabe; mais de 12 linhas abrem ao tocar */
  function tabelaPc(cab, linhas, max = 12) {
    const t = (ls) => `<div class="table-wrap pc-wrap"><table class="pc-tab"><thead><tr>${cab.map(([txt, cls]) => `<th${cls ? ` class="${cls}"` : ""}>${esc(txt)}</th>`).join("")}</tr></thead><tbody>${ls.join("")}</tbody></table></div>`;
    if (linhas.length <= max) return t(linhas);
    return `${t(linhas.slice(0, max))}<details class="pc-mais pc-mais-t"><summary>${esc(T("pVerTodos", { n: linhas.length }))}</summary>${t(linhas.slice(max))}</details>`;
  }
  function elenco(k, code) {
    const e = (ELE[k] || {})[code];
    if (!e || !e.jogadores || !e.jogadores.length) return "";
    const fem = k === "canf";
    const linhas = e.jogadores.map(([p, nome, clube, pais]) => `<tr><td class="pc-n">${esc(nome)}</td><td>${esc(posNome(p, fem))}</td><td>${esc(clube || T("pSemClube"))}</td><td>${esc(nomePais(pais))}</td></tr>`);
    const fonte = fonteWiki([e.pagina || ELE.fontes[k][0], e.rev || ELE.fontes[k][1]]);
    /* datas dos jogos da convocação: dia e mês, ou só o mês quando a fonte não dá o dia */
    const dia = (x) => (x.length === 7 ? fmt({ month: "long", year: "numeric" }).format(new Date(x + "-15T12:00:00Z")) : fmt({ day: "2-digit", month: "2-digit", year: "numeric" }).format(new Date(x + "T12:00:00Z")));
    const adv = e.adv.map(nomePais).join(L({ pt: " e ", fr: " et ", en: " and ", ar: " و" }));
    const amist = e.amistoso ? (([a, d]) => T("pConvAmist", { a: nomePais(a), d: dia(d) }))(e.amistoso.split(":")) : "";
    const desc = k === "can" ? T(e.pre ? "pConvCanPre" : "pConvCan", { a: adv, d: e.datas.map(dia).join(", ") }) + (amist ? " " + amist : "") : k === "chan" ? T("pConvChan") : T("pConvCanf");
    return `<p class="pc-conv">${esc(desc)}</p>${tabelaPc([[T("pNome"), "pc-n"], [T("pPosicao")], [T("pClube")], [T("pPaisClube")]], linhas, 12)}${fonte}`;
  }
  const FASE26 = { t: "fxt", r: "fxr", q: "fxq", s: "fxs", g: "fxg" };
  function percurso(code) {
    const s = C26.selecoes[code];
    if (!s) return `<p class="pais-vazio">${esc(T("pNaoClass26"))}</p>`;
    const [V, E, Dd] = T("tRes").split("|");
    const linhas = s.jogos.map(([d, f, adv, gp, gc, pen, pr, aut]) => {
      const r = gp > gc ? ["ved-v", V] : gp < gc ? ["ved-d", Dd] : ["ved-e", E];
      const placar = `${gp}–${gc}${pr ? ` (${T("pProrr")})` : ""}${pen ? ` (${T("pPenS", { p: pen.replace("-", "–") })})` : ""}`;
      const fase = /^[A-L]$/.test(f) ? T("pGrupoX", { x: f }) : T(FASE26[f]).replace(/^./, (x) => x.toUpperCase());
      return `<tr><td class="pc-n">${esc(fmt({ day: "2-digit", month: "2-digit", year: "numeric" }).format(new Date(d + "T12:00:00Z")))}</td><td>${esc(fase)}</td><td>${esc(nomePais(adv))}</td><td class="num">${esc(placar)}</td><td><b class="ved ${r[0]}">${esc(r[1])}</b></td><td>${esc(aut)}</td></tr>`;
    });
    const sum = s.jogos.map(([d, , adv, , , , , , id]) => `<a href="${C26.sumula}${id}">${esc(nomePais(adv))}</a>`).join(", ");
    const jog = (C26.jogadores[code] || []).slice().sort((a, b) => b[4] - a[4] || b[5] - a[5]).map(([n, p, cl, pc, j, g]) => `<tr><td class="pc-n">${esc(n)}</td><td>${esc(posNome(p))}</td><td>${esc(cl)}${pc ? ` (${esc(nomePais(pc))})` : ""}</td><td class="num">${j}</td><td class="num">${g}</td></tr>`);
    return `${tabelaPc([[T("pData"), "pc-n"], [T("pFase")], [T("pAdversario")], [T("pPlacar"), "num"], [T("pResultado")], [T("pAutores")]], linhas, 12)}
      <p class="pc-fase">${esc(T("pFaseAlc", { f: T(FASE26[s.fase]) }))}</p>
      <p class="note src">${esc(T("pFonteC26", { d: U.data(C26.consultado) }))} ${esc(T("pSumula", { f: "§" })).replace("§", sum)}</p>
      ${jog.length ? `<h4>${esc(T("pJogCopa"))}</h4>${tabelaPc([[T("pNome"), "pc-n"], [T("pPosicao")], [T("pClubeEpoca")], [T("pJogos"), "num"], [T("pGols"), "num"]], jog, 12)}<p class="note src">${esc(T("pFonteJog26", { d: U.data(C26.consultado) }))}</p>` : ""}`;
  }
  /* os blocos extras de cada competição: Copa 2026 (só no masculino da Copa), história, destaques e elenco */
  /* ---------- modelo novo da página (Costa do Marfim primeiro; depois de aprovado, os 54 países) ----------
     História: três destaques grandes (participações, títulos em selos dourados, melhor campanha), as participações
     numa linha do tempo com os anos de título em dourado, e eliminatórias e desistências num bloco que abre ao tocar.
     Destaques: artilheiro num cartão e prêmios numa tabela Ano | Prêmio | Jogador, com os empates. Elenco separado por
     posição, cada grupo abrindo ao tocar. A conferência numa segunda fonte (selecoes-conferencia.js) aparece no pé de
     cada bloco; o que tem uma fonte só leva a marca "uma fonte". Nada é apagado: os dados são os mesmos do modelo antigo */
  const MODELO = new Set(["CIV", "ALG", "EGY", "LBA", "MAR", "TUN", "BEN", "BFA", "CPV", "GAM", "GHA", "GUI", "GNB", "LBR", "MLI", "MTN", "NIG", "NGA", "SEN", "SLE", "TOG", "CMR", "CTA", "CHA", "CGO", "COD", "EQG", "GAB", "STP", "BDI", "DJI", "ERI", "ETH", "KEN", "RWA", "SOM", "SSD", "SDN", "TAN", "UGA", "ANG", "BOT", "COM", "SWZ", "LES", "MAD", "MWI", "MRI", "MOZ", "NAM", "SEY", "RSA", "ZAM", "ZIM"]);
  let CONF = { paises: {}, destaques: {} }, GRA = { paises: {} };
  try { CONF = require("./conteudo/selecoes-conferencia.js"); } catch (e) { /* sem conferência */ }
  try { GRA = require("./conteudo/selecoes-grandes.js"); } catch (e) { /* sem grandes nomes */ }
  const tagUma = () => ` <span class="pc-uma">${esc(T("pUmaFonte"))}</span>`;
  const linksF = (fs) => fs.map(([rot, url]) => `<a href="${esc(url)}" rel="noopener">${esc(rot)}</a>`).join(", ");
  /* pé de conferência: o que bate nas duas fontes, o que tem uma fonte só e a segunda fonte */
  function peConf(c, itens) {
    if (!c) return "";
    const nomes = (l) => l.filter((x) => itens.includes(x)).map((x) => T("ci" + x[0].toUpperCase() + x.slice(1)));
    const ok = nomes(c.ok || []), falta = nomes(c.falta || []);
    const p = [];
    if (ok.length) p.push(`<span class="pc-conf-ok">${esc(T("pConfOk", { i: ok.join(", ") }))}</span>`);
    if (falta.length) p.push(`<span class="pc-conf-falta">${esc(T("pConfFalta", { i: falta.join(", ") }))}</span>`);
    if (c.nq && c.nq.length) p.push(`<span class="pc-conf-falta">${esc(T("pConfNq", { a: anosTxt(c.nq) }))}</span>`);
    const seg = (c.fontes || []).length ? ` ${esc(T("pSegFonte", { f: "§" })).replace("§", linksF(c.fontes))}.` : "";
    return `<p class="note pc-conf">${p.join(" ")}${seg}</p>`;
  }
  function historiaNova(k, code) {
    const H = HIS[k], s = H.res[code];
    if (!s) return "";
    const conf = (CONF.paises[code] || {})[k];
    const falta = (i) => (conf && (conf.falta || []).includes(i) ? tagUma() : "");
    const ed = H.anos.map((a, i) => [a, s[i]]).filter(([a]) => a <= ATE[k]);
    const fases = H.fases ? Object.entries(H.fases[code] || {}).map(([a, f]) => [+a, f]) : ed.filter(([, f]) => ORDEM.includes(f));
    /* títulos como a CAF conta: as edições "W" (ida e volta, antes de 1998) ficam numa nota, como no modelo antigo */
    const tit = fases.filter(([, f]) => f === "1").map(([a]) => a), w = fases.filter(([, f]) => f === "W").map(([a]) => a);
    const melhor = fases.length ? fases.reduce((m, x) => (ORDEM.indexOf(x[1]) < ORDEM.indexOf(m[1]) ? x : m))[1] : null;
    const anosMelhor = fases.filter(([, f]) => f === melhor).map(([a]) => a);
    const nq = ed.filter(([, f]) => f === ".").map(([a]) => a), nd = ed.filter(([, f]) => f === "x").map(([a]) => a), ds = ed.filter(([, f]) => f === ":").map(([a]) => a);
    const nqMais = conf && conf.nq ? conf.nq.filter((a) => !nq.includes(a)) : [];
    const vezes = (n) => (n === 1 ? T("pVez1") : T("pVezesN", { n }));
    const fem = k === "canf" || k === "copaf";
    /* três destaques grandes */
    const card = (rot, num, resto, cls = "") => `<div class="pc-stat${cls}"><span class="pc-stat-k">${esc(rot)}${falta(rot === T("pParticip") ? "particip" : rot === T("pTitulosH") ? "titulos" : "melhor")}</span>${num}${resto}</div>`;
    const selos = tit.length ? `<span class="pc-selos">${tit.map((a) => `<b class="pc-selo">${a}</b>`).join("")}</span>` : "";
    const stats = `<div class="pc-stats">
      ${card(T("pParticip"), `<b class="pc-stat-n">${fases.length}</b>`, `<span class="pc-stat-s">${esc(fases.length ? T("pDesde", { a: fases[0][0] }) : T(fem ? "pNenhumaAinda" : "pNenhumaAinda"))}</span>`)}
      ${card(T("pTitulosH"), `<b class="pc-stat-n">${tit.length}</b>`, selos || `<span class="pc-stat-s">${esc(T("pNenhumAinda"))}</span>`, tit.length ? " pc-stat-ouro" : "")}
      ${card(T("pMelhor"), `<b class="pc-stat-t">${esc(melhor ? T("fc" + melhor) : T("pNenhumaAinda"))}</b>`, melhor ? `<span class="pc-stat-s">${esc(anosTxt(anosMelhor))}</span>` : "")}
    </div>`;
    /* linha do tempo das participações */
    const linha = fases.length ? `<h4>${esc(T("pLinhaTempo"))}${falta("fases")}</h4><ol class="pc-tl">${fases.map(([a, f]) => `<li class="pc-tl-i${f === "1" ? " pc-tl-ouro" : ""}"><b>${a}</b><span>${esc(T("fc" + f))}</span></li>`).join("")}</ol>${tit.length ? `<p class="note pc-tl-leg"><i class="pc-tl-q" aria-hidden="true"></i>${esc(T("pLinhaTitulo"))}</p>` : ""}` : "";
    /* eliminatórias e desistências: abrem ao tocar */
    const nqTodos = [...nq, ...nqMais].sort((a, b) => a - b).map((a) => (nqMais.includes(a) ? `${a}${tagUma()}` : String(a)));
    const elim = [
      [T("pNaoClass"), nqTodos.length ? `${esc(vezes(nqTodos.length))}: ${nqTodos.join(", ")}` : esc(T("pNenhuma"))],
      ...(ds.length ? [[T("pDesist"), anosTxt(ds)]] : []),
      [T("pNaoDisp"), nd.length ? `${esc(vezes(nd.length))}: ${anosTxt(nd)}` : esc(T("pNenhuma"))]
    ];
    const blocoElim = `<details class="pc-mais pc-elim"><summary>${esc(T("pElimBloco"))}${falta("elim")}</summary>${dl(elim)}</details>`;
    const extra = [
      w.length ? `<p class="note">${esc(T("pTambem", { a: anosTxt(w) }))}</p>` : "",
      k === "copa" && (H.sede2030 || []).includes(code) ? `<p class="note">${esc(T("pSede2030"))}</p>` : "",
      k === "copaf" && (H.classificadas2027 || []).includes(code) ? `<p class="note">${esc(T("pClass2027"))}</p>` : ""
    ].join("");
    return `${stats}${linha}${blocoElim}${extra}${fonteWiki(HIS.fontes[k], !!conf)}${peConf(conf, ["particip", "titulos", "melhor", "fases", "elim"])}`;
  }
  function destaquesNova(k, code) {
    const fem = k === "canf" || k === "copaf";
    const conf = (CONF.destaques[code] || {})[k];
    const art = (DES.artilheiro[k] || {})[code];
    const todos = DES.premios[k] || [];
    const prem = todos.filter((p) => p[3] === code);
    const artFalta = (i) => (conf && conf.art && (conf.art.falta || []).includes(i) ? tagUma() : "");
    /* a marca "uma fonte" fica fora do círculo: no título do cartão quando os gols não foram conferidos (e então vale
       para o cartão todo), ou depois dos jogos quando só eles faltam */
    const gF = artFalta("gols"), jF = gF ? "" : artFalta("jogos");
    const cartao = k === "can" || k === "copa" ? (art ? `<div class="pc-art"><span class="pc-art-k">${esc(T("pArtCard"))}${gF}</span>
      <div class="pc-art-c"><b class="pc-art-n">${art[1]}</b><span class="pc-art-g">${esc(T("pGolsGrande"))}</span></div>
      <b class="pc-art-nome">${esc(art[0])}</b><span class="pc-art-s">${esc(T("pEmJogos", { j: art[2], p: "§" }).replace(/(^|\s)(\d+) مباراة/, (m, a, n) => (n % 100 >= 3 && n % 100 <= 10 ? `${a}${n} مباريات` : m))).replace("§", `<bdi dir="ltr">${esc(art[3])}</bdi>`)}${jF}</span></div>`
      : dl([[T("pArtilheiro"), semInfo()]])) : "";
    /* prêmios: Ano | Prêmio | Jogador; empate quando mais de um jogador dividiu o prêmio no mesmo ano */
    /* prêmio conferido: premios true (todos), ou lista por tipo ("art") ou por [ano, tipo] */
    const premOk = (ano, tipo) => !!conf && (conf.premios === true || (Array.isArray(conf.premios) && conf.premios.some((x) => x === tipo || (Array.isArray(x) && x[0] === ano && x[1] === tipo))));
    const linhas = prem.map(([ano, tipo, nome, , n]) => {
      const outros = todos.filter((p) => p[0] === ano && p[1] === tipo && p[2] !== nome);
      const emp = outros.length ? `<span class="pc-empate">${esc(outros.length <= 3 ? T("pEmpateCom", { n: outros.map((p) => `${p[2]} (${nomePais(p[3])})`).join(", ") }) : T("pEmpateN", { n: outros.length }))}</span>` : "";
      return `<tr><td class="pc-n num">${ano}</td><td>${esc(T(PREMIO[tipo][fem ? 1 : 0]))}${conf && !premOk(ano, tipo) ? tagUma() : ""}</td><td><b>${esc(nome)}</b>${n ? ` <span class="pc-gols">(${esc(T("pGolsN", { g: n }))})</span>` : ""}${emp}</td></tr>`;
    });
    const tabela = linhas.length ? tabelaPc([[T("pAno"), "pc-n num"], [T("pPremio")], [T(fem ? "pJogadoraC" : "pJogadorC")]], linhas, 8) : semInfo();
    const fonte = k === "copa" ? [DES.fontes.copa, DES.fontes.copaPremios] : k === "copaf" ? [DES.fontes.copafPremios] : [DES.fontes[k]];
    const nOk = prem.filter(([ano, tipo]) => premOk(ano, tipo)).length;
    const itPrem = !prem.length ? [[], []] : nOk === prem.length ? [["premios"], []] : nOk ? [["premiosExc"], []] : [[], ["premios"]];
    const pe = conf ? peConf({ ok: [...(conf.art ? conf.art.ok : []), ...itPrem[0]], falta: [...(conf.art && (DES.artilheiro[k] || {})[code] ? conf.art.falta : []), ...itPrem[1]], fontes: conf.fontes }, ["gols", "jogos", "premios", "premiosExc"]) : "";
    return `${cartao}${dl([[T("pAssist"), semInfo()]])}<h4>${esc(T("pPremios"))}</h4>${tabela}${fonte.map((f) => fonteWiki(f, !!conf)).join("")}${pe}`;
  }
  /* elenco separado por posição: cada grupo abre ao tocar */
  function elencoNovo(k, code) {
    const e = (ELE[k] || {})[code];
    if (!e || !e.jogadores || !e.jogadores.length) return "";
    const fem = k === "canf";
    const velho = elenco(k, code);
    const desc = (velho.match(/<p class="pc-conv">[\s\S]*?<\/p>/) || [""])[0];
    const fonte = fonteWiki([e.pagina || ELE.fontes[k][0], e.rev || ELE.fontes[k][1]]);
    const grupos = ["GK", "DF", "MF", "FW"].map((p) => [p, e.jogadores.filter((j) => j[0] === p)]).filter(([, l]) => l.length);
    const outros = e.jogadores.filter((j) => !POS[j[0]]);
    const tab = (l) => tabelaPc([[T("pNome"), "pc-n"], [T("pClube")], [T("pPaisClube")]], l.map(([, nome, clube, pais]) => `<tr><td class="pc-n">${esc(nome)}</td><td>${esc(clube || T("pSemClube"))}</td><td>${esc(nomePais(pais))}</td></tr>`), 99);
    const html = grupos.map(([p, l]) => `<details class="pc-pos"><summary><span>${esc(T("pos" + p + "p" + (fem ? "f" : "")))}</span><b>${l.length}</b></summary>${tab(l)}</details>`).join("")
      + (outros.length ? `<details class="pc-pos"><summary><span>${esc(T("pPosicao"))}</span><b>${outros.length}</b></summary>${tab(outros)}</details>` : "");
    return `${desc}<div class="pc-posl">${html}</div>${fonte}`;
  }
  /* grandes nomes: de 3 a 6 cartões; silhueta quando não há foto com licença verificada */
  const SILHUETA = `<svg class="pc-sil" viewBox="0 0 64 64" aria-hidden="true" focusable="false"><circle cx="32" cy="24" r="12"/><path d="M10 60c0-13 10-22 22-22s22 9 22 22z"/></svg>`;
  function grandesBloco(code, fem) {
    const g = GRA.paises[code], itens = g ? g[fem ? "fem" : "masc"] : null;
    if (!itens || !itens.length) return `<p class="pais-vazio">${esc(T("pSemInfo"))}</p>`;
    const html = grandesHtml(code, fem ? "fem" : "masc");
    return html.replace(/<h2 class="pc-gns-h">[\s\S]*?<\/h2>/, "").replace(/ data-g="[a-z]+"/, "");
  }
  function grandesHtml(code, so) {
    const g = GRA.paises[code];
    if (!g) return "";
    const lista = (gen, itens) => {
      if (!itens || !itens.length) return "";
      const fem = gen === "fem";
      const cards = itens.map((p) => {
        const foto = p.foto && p.foto.src ? `<img class="pc-gn-foto" src="${esc(p.foto.src)}" alt="${esc(p.nome)}" width="72" height="72" loading="lazy">` : `<span class="pc-gn-foto pc-gn-sil" role="img" aria-label="${esc(T("pSilhueta"))}">${SILHUETA}</span>`;
        const cred = p.foto && p.foto.src ? `<span class="pc-gn-cred">${esc(T("pFotoCred", { a: p.foto.autor, l: p.foto.licenca }))} <a href="${esc(p.foto.link)}" rel="noopener">↗</a></span>` : "";
        return `<li class="pc-gn">${foto}<b class="pc-gn-nome">${esc(p.nome)}</b>${p.pos ? `<span class="pc-gn-pos">${esc(posNome(p.pos, fem))}</span>` : ""}
          <span class="pc-gn-anos">${p.anos ? esc(T("pNaSelecao", { a: "§" })).replace("§", `<bdi dir="ltr">${esc(p.anos)}</bdi>`) : esc(T("pNaSelecao", { a: T("pSemInfoC") }))}${p.anos && p.anosUma ? tagUma() : ""}</span><p class="pc-gn-feito">${esc(L(p.feito))}</p>
          <span class="pc-gn-f">${esc(T("pFontesC", { f: "§" })).replace("§", linksF(p.fontes))}</span>${cred}</li>`;
      }).join("");
      return `<div class="pc-gns" data-g="${fem ? "feminino" : "masculino"}"><h2 class="pc-gns-h">${esc(T(fem ? "pGrandesF" : "pGrandes"))}</h2><ul class="pc-gn-l">${cards}</ul></div>`;
    };
    const semFoto = [...(g.masc || []), ...(g.fem || [])].some((p) => !(p.foto && p.foto.src));
    return `<div class="pc-grandes">${so !== "fem" ? lista("masc", g.masc) : ""}${so !== "masc" ? lista("fem", g.fem) : ""}${semFoto ? `<p class="note pc-gn-nota">${esc(T("pFotoNota"))}</p>` : ""}</div>`;
  }
  function extras(comp, g, code) {
    const k = CHAVE[comp][g];
    const linhas = [];
    if (comp === "copa" && g === "masculino") linhas.push([bloco(T("pPercurso"), percurso(code))]);
    const novo = MODELO.has(code);
    linhas.push([bloco(T("pHist"), (novo ? historiaNova(k, code) : historia(k, code)) || `<p class="pais-vazio">${esc(T("pSemInfo"))}</p>`)]);
    if (novo) linhas.push([bloco(T(g === "feminino" ? "pGrandesF" : "pGrandes"), grandesBloco(code, g === "feminino"))]);
    linhas.push([bloco(T("pDestaques"), novo ? destaquesNova(k, code) : destaques(k, code))]);
    /* elenco: a última convocação da seleção; na Copa masculina, a mesma lista das Eliminatórias da CAN */
    const el = novo ? elencoNovo(k === "copa" ? "can" : k, code) : elenco(k === "copa" ? "can" : k, code);
    linhas.push([bloco(T("pElenco"), el || `<p class="pais-vazio">${esc(T("pSemInfo"))}</p>`)]);
    return blocos(linhas, novo);
  }

  /* ---------- página do país ---------- */
  const imgGrande = (code) => (ISO2[code] ? `<img class="pais-bandeira" src="https://flagcdn.com/w160/${ISO2[code]}.png" srcset="https://flagcdn.com/w320/${ISO2[code]}.png 2x" width="96" height="64" alt="">` : "");
  /* competições da página: [id, rótulo do botão, nome no masculino, nome no feminino (sem feminino: só masculino)] */
  const COMPS = () => [
    ["can", T("pBtnCan"), T("pQualCurto"), T("pCanf26")],
    ["copa", T("pBtnCopa"), T("pMundq26"), T("pCaminhoF27")],
    ["chan", T("pBtnChan"), T("pChanAno", { a: anoChan }), null]
  ];
  /* sem JavaScript, as competições aparecem uma embaixo da outra, com masculino e feminino em sequência */
  function paginaPais(c) {
    const reg = regiaoDe[c.code];
    const lista = COMPS();
    const botoes = `<nav class="nt-cs pc-comps" role="tablist" aria-label="${esc(T("pCompsLabel"))}">${lista.map(([id, rot], i) => `<a class="nt-c" role="tab" href="#${id}" data-comp="${id}" id="pcb-${id}" aria-controls="${id}" aria-selected="${!i}">${esc(rot)}</a>`).join("")}</nav>`;
    const vazio = `<div class="pais-vazio pais-sem-info"><p>${esc(T("pSemInfo"))}</p></div>`;
    const genero = (id, g, nome) => {
      const corpo = conteudo(id, g, c.code);
      return `<div class="pc-g" data-g="${g}" id="${id}-${g}"><p class="pc-nome">${esc(nome)}</p>${corpo ? `<div class="pais-blocos">${corpo}</div>` : vazio}</div>`;
    };
    const paineis = lista.map(([id, rot, nomeM, nomeF]) => {
      const seletor = nomeF ? `<nav class="gen-seg pc-gen" role="tablist" aria-label="${esc(T("abasLabel"))}">${["masculino", "feminino"].map((g, i) => `<a class="gb" role="tab" href="#${id}${i ? "-feminino" : ""}" data-g="${g}" aria-selected="${!i}">${esc(T(GEN[g]))}</a>`).join("")}</nav>` : "";
      return `<section class="pc-painel" id="${id}" data-comp="${id}" role="tabpanel" aria-labelledby="pcb-${id}"><h2 class="pc-h">${esc(rot)}</h2>
        ${id === "chan" ? `<p class="pc-chan-nota">${esc(T("pChanNota"))}</p>` : ""}${seletor}${genero(id, "masculino", nomeM)}${nomeF ? genero(id, "feminino", nomeF) : ""}</section>`;
    }).join("");
    return `<div class="pais-pg sel-pais" data-pais-comp>
      <a class="back" href="${u(CATS.sel.route)}">‹ ${esc(L(CATS.sel.name))}</a>
      <header class="pais-head">${imgGrande(c.code)}<div><span class="pais-k">${esc(T("pRegiao", { r: L(reg.nome) }))} · ${esc(reg.uniao)}</span><h1>${esc(L(c.nome))}</h1></div></header>
      ${botoes}${paineis}
    </div>`;
  }

  /* ---------- página Seleções: os 54 países por região da CAF; o país leva direto à página da seleção ---------- */
  const cacheJanela = {};
  function janela() {
    const chave = getLang() + u("index");
    if (cacheJanela[chave]) return cacheJanela[chave];
    const ordenar = (codes) => [...codes].sort((a, b) => L(porCode[a].nome).localeCompare(L(porCode[b].nome), LOCALE[getLang()]));
    const abas = EX.REGIOES.map(([id, nome], i) => `<button type="button" role="tab" id="ppt-${id}" aria-controls="ppr-${id}" aria-selected="${i === 0}"${i ? ' tabindex="-1"' : ""}>${esc(L(nome))}</button>`).join("");
    const grades = EX.REGIOES.map(([id, , uniao, codes], i) => `<div class="pp-grid" role="tabpanel" id="ppr-${id}" aria-labelledby="ppt-${id}" data-uniao="${esc(uniao)}"${i ? " hidden" : ""}>${ordenar(codes).map((code) =>
      `<a href="${linkPais(porCode[code])}">${bandeira(code)}<span>${esc(L(porCode[code].nome))}</span></a>`).join("")}</div>`).join("");
    return (cacheJanela[chave] = `<div class="pp pp-inline" id="seletor-paises" data-pp>
      <div class="pp-in"><div class="pp-passo" data-passo="1">
        <div class="pp-top"><h2 class="pp-h" tabindex="-1">${esc(T("pEscolhaPais"))}</h2></div>
        <div class="pp-tabs" role="tablist" aria-label="${esc(T("pRegioes"))}">${abas}</div>${grades}
      </div></div></div>`);
  }
  /* coluna lateral da aba Países: as cinco regiões da CAF, com a união regional e o número de federações */
  function regioesLado() {
    return `<section class="panel fatos pp-regioes"><h2>${esc(T("pRegioes"))}</h2><ul>${EX.REGIOES.map(([id, nome, uniao, codes]) => `<li><b>${codes.length}</b><span>${esc(L(nome))} · ${esc(uniao)}</span></li>`).join("")}</ul></section>`;
  }

  function emitir(emit, pages) {
    for (const c of CAMP) {
      pages.push(emit(pagina(c), {
        title: T("pTitle", { pais: L(c.nome) }), desc: T("pDesc", { pais: L(c.nome), de: L(c.de) }),
        body: () => paginaPais(c), active: CATS.sel.route
      }));
    }
  }
  function linhasBusca(norm, tag) {
    return CAMP.map((c) => `<a class="row-story camp-row" href="${linkPais(c)}" data-k="pais" data-q="${esc(norm([T("pBusca"), ...["pt", "fr", "en"].map((l) => c.nome[l]), L(c.nome)].join(" ")))}">
      <div class="meta">${tag}</div><h3>${esc(T("pTitle", { pais: L(c.nome) }))}</h3></a>`).join("");
  }

  return { janela, regioesLado, emitir, linkPais, linhasBusca, paisesDe, focoDe };
};
