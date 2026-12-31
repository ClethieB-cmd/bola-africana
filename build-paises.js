/* Países: a página Seleções (os 54 países por região) e a página da seleção de cada país (pais/<slug>.html).
   A página do país mostra a seleção em três competições (Eliminatórias CAN 2027, Eliminatórias Copa do Mundo 2026 e
   CHAN), no mesmo modelo para os 54: jogos, resultados e tabela do país, no masculino e no feminino (o CHAN é só
   masculino). Campeonato nacional, clubes e títulos de clubes ficam na página do campeonato, em Ligas nacionais.
   Usado pelo build.js. Para ligar uma notícia a um país, use o campo paises (ou foco): ["ANG", "MAR"] em
   conteudo/noticias.js ("LES/masc" liga só no masculino); sem esse campo, o país é achado pelo nome no título e na
   linha fina em português. */
"use strict";

module.exports = function (h) {
  const { D, CAMP, sorted, ESP, HI, EX, CATS, AUTO, ISO2, esc, L, T, C, u, bandeira, storyCard, tzHint, LOCALE, getLang } = h;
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
    return `<li><span class="d">${quando}${x.rot ? ` · ${esc(x.rot)}` : ""}</span><span class="j">${timeSel(x.c, code)} ${fim ? `<b>${esc(x.gc)}–${esc(x.gf)}</b>` : "×"} ${timeSel(x.f, code)}${pen}</span></li>`;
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
  function blocos(linhas) {
    return linhas.map((l) => l.filter(Boolean)).map((l) => l.map((html) => `<section class="pb${l.length < 2 ? " pb-larga" : ""}">${html}</section>`).join("")).join("");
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
      return `<tr${cls ? ` class="${cls}"` : ""}><td class="num">${i + 1}</td><td>${U.sel(r[0])}${q.sedes.includes(r[0]) ? ` <span class="host">${esc(T("hSede"))}</span>` : ""}</td><td class="num">${r[1]}</td><td class="num vd">${r[2]}</td><td class="num vd">${r[3]}</td><td class="num vd">${r[4]}</td><td class="num">${r[5] > 0 ? "+" + r[5] : r[5]}</td><td class="num"><b>${r[6]}</b></td></tr>`;
    });
    return `<h4>${esc(T("pGrupoX", { x: g }))}</h4>${U.tabela(cabTab(), rows, "compacta")}${leg([["ok", "zCan27"]])}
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
    if (!prox.length && !res.length && !tabela && !sit) return "";
    const topo = sit ? `<div class="pc-sit">${dl([[T("pCopaF27"), esc(T(sit))]])}<p class="note">${esc(T("pCaminhoF"))}</p></div>` : "";
    return topo + blocos([
      [bloco(T("pProx"), prox.length ? `${prox.some((x) => x.d) ? tzHint() : ""}${lista(prox)}${notaSemData}${fontesJogos(prox, true)}` : ""),
        bloco(T("pResult"), res.length ? `${lista(res)}${fontesJogos(res)}` : "")],
      [bloco(T("pTabela"), tabela)]
    ]);
  }

  /* ---------- página do país ---------- */
  const imgGrande = (code) => (ISO2[code] ? `<img class="pais-bandeira" src="https://flagcdn.com/w160/${ISO2[code]}.png" srcset="https://flagcdn.com/w320/${ISO2[code]}.png 2x" width="96" height="64" alt="">` : "");
  /* competições da página: [id, rótulo do botão, nome no masculino, nome no feminino (sem feminino: só masculino)] */
  const COMPS = () => [
    ["can", T("pBtnCan"), T("pQualCurto"), T("pCanf26")],
    ["copa", T("pBtnCopa"), T("pMundq26"), T("pCaminhoF27")],
    ["chan", "CHAN", T("pChanAno", { a: anoChan }), null]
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
        ${seletor}${genero(id, "masculino", nomeM)}${nomeF ? genero(id, "feminino", nomeF) : ""}</section>`;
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
