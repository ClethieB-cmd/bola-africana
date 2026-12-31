/* Países: a página Seleções (os 54 países por região) e a página da seleção de cada país (pais/<slug>.html).
   A página do país é só da seleção de futebol, no mesmo modelo para os 54, com as abas Masculino e Feminino: próximos
   jogos, resultados, grupos, notícias da seleção, história (Copa do Mundo e CAN) e Jogador ou Jogadora Africana do Ano.
   Campeonato nacional, clubes e títulos de clubes ficam na página do campeonato, em Ligas nacionais. Usado pelo build.js.
   Para ligar uma notícia a um país, use o campo paises (ou foco): ["ANG", "MAR"] em conteudo/noticias.js ("LES/masc"
   liga só no masculino); sem esse campo, o país é achado pelo nome no título e na linha fina em português. */
"use strict";

module.exports = function (h) {
  const { D, CAMP, sorted, ESP, HI, EX, CATS, AUTO, ISO2, esc, L, T, C, u, bandeira, storyCard, tzHint, LOCALE, getLang } = h;
  /* legenda das tabelas (cores das zonas e ícones dos últimos 5): build-legenda.js */
  const leg = (zonas, forma) => require("./build-legenda.js").legenda({ T, esc }, zonas, forma);
  const U = HI.util;
  const H = U.H;

  Object.assign(D.UI, {
    pTitle: { pt: "{pais}: seleções masculina e feminina", fr: "{pais} : sélections masculine et féminine", en: "{pais}: men's and women's national teams", ar: "{pais}: منتخبا الرجال والسيدات" },
    pDesc: {
      pt: "As seleções masculina e feminina {de}: próximos jogos, resultados, grupos, notícias, história na Copa do Mundo e na Copa Africana de Nações e prêmios de Jogador e Jogadora Africana do Ano.",
      fr: "Les sélections masculine et féminine {de} : prochains matchs, résultats, groupes, actualité, histoire en Coupe du monde et en Coupe d'Afrique des nations et récompenses de Joueur et Joueuse africaine de l'année.",
      en: "{pais}'s men's and women's national teams: upcoming games, results, groups, news, World Cup and Africa Cup of Nations history, and African Player of the Year awards.",
      ar: "منتخبا الرجال والسيدات في {pais}: المباريات المقبلة والنتائج والمجموعات والأخبار والتاريخ في كأس العالم وكأس أمم أفريقيا وجوائز أفضل لاعب ولاعبة في أفريقيا."
    },
    pProx: { pt: "Próximos jogos", fr: "Prochains matchs", en: "Upcoming games", ar: "المباريات المقبلة" },
    pResult: { pt: "Resultados", fr: "Résultats", en: "Results", ar: "النتائج" },
    pGrupos: { pt: "Grupos", fr: "Groupes", en: "Groups", ar: "المجموعات" },
    pFonteDatas: { pt: "Jogos conferidos em duas fontes: {f}.", fr: "Matchs vérifiés dans deux sources : {f}.", en: "Fixtures checked against two sources: {f}.", ar: "المباريات مُتحقق منها في مصدرين: {f}." },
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

  /* ---------- página da seleção: o mesmo modelo para os 54 países, nas abas Masculino e Feminino ----------
     Cada aba mostra só a seleção daquele gênero: próximos jogos, resultados, grupos, notícias da seleção, história
     (Copa do Mundo e Copa Africana de Nações) e o prêmio de Jogador ou Jogadora Africana do Ano. Bloco sem dado não
     aparece; aba sem nenhum bloco mostra "Ainda sem informações". O feminino usa só dados do futebol feminino.
     Campeonato nacional, clubes e títulos de clubes ficam na página do campeonato (Ligas nacionais). */
  const HOJE = process.env.BUILD_DATE || new Date().toISOString().slice(0, 10);
  const anos = (finais, code, pos) => finais.filter((f) => f[pos] === code).map((f) => f[0]);
  const COPAS = require("./conteudo/copas.js");
  let HP = {};
  try { HP = require("./conteudo/historia-paises.js"); } catch (e) { /* sem textos */ }
  const SELF = require("./conteudo/selecoes-fem.js");
  const { SELD, selJogos, selJogosF, linksFonte, diaSel, timeTag, fmtDay, fmtTime } = h.SEL;

  /* notícias da seleção: futebol, ligadas ao país e ao gênero, das seções CAN e Seleções; no feminino, as do Feminino
     que não são da Liga dos Campeões Feminina (clubes) */
  const daSelecao = (n) => ESP.esporteDe(n) === "futebol" && (n.cat === "can" || n.cat === "sel" || (n.cat === "fem" && !(n.tags || []).includes("clf")));
  const noticiasSel = (code, g) => sorted.filter((n) => daSelecao(n) && ligada(n, code, G_API[g]));

  /* jogos da seleção, com o nome da competição: {d, c, f, gc, gf, rot, pen, fonte} */
  const anoChan = (() => { const a = (AUTO.continentais || {}).chan; const m = a && a.tabela && a.tabela[0] && /(\d{4})/.exec(a.tabela[0].grupo || ""); return m ? m[1] : a ? a.temporada : ""; })();
  const rotFase = (base, fase, grupo) => base + (fase ? ` · ${T("selFase" + fase)}` : grupo ? ` · ${T("pGrupoX", { x: grupo })}` : "");
  function jogosSel(code, g) {
    const meu = (x) => x.c === code || x.f === code;
    const fix = D.FIXTURES.filter((f) => !f.club && (f.cat === "fem") === (g === "feminino") && (f.home === code || f.away === code)).map((f) => {
      const p = f.score ? String(f.score).split(/[–-]/).map(Number) : [null, null];
      return { d: f.at, c: f.home, f: f.away, gc: p[0], gf: p[1], rot: L(f.comp), fonte: "fix" };
    });
    if (g === "masculino") {
      return [
        ...selJogos("can").filter(meu).map((x) => ({ ...x, rot: rotFase(T("pQualCurto"), x.fase, x.fase ? null : x.g), fonte: "canq" })),
        ...selJogos("chan").filter(meu).map((x) => ({ ...x, rot: rotFase(T("pChanAno", { a: anoChan }), x.fase), fonte: "api" })),
        ...selJogos("mundq").filter(meu).map((x) => ({ ...x, rot: rotFase(T("pMundq26"), x.fase), fonte: "api" })),
        ...fix
      ];
    }
    const M = SELF.mundq;
    return [
      ...selJogosF().filter(meu).map((x) => ({ ...x, rot: rotFase(T("pCanf26"), x.fase, x.g), fonte: "canf" })),
      ...M.jogos.map(([d, c, f, gc, gf, fase]) => ({ d, c, f, gc, gf, rot: rotFase(T("pCopaF27"), fase), fonte: "mundf" })).filter(meu),
      ...M.final.map(([c, f]) => ({ d: null, c, f, gc: null, gf: null, rot: rotFase(T("pCopaF27"), "rf"), fonte: "mundf", semData: true })).filter(meu),
      ...fix
    ];
  }
  const timeSel = (k, code) => `<span class="tm${k === code ? " eu" : ""}">${bandeira(k)}${esc(C(k))}</span>`;
  const linhaJogo = (x, code) => {
    const fim = x.gc != null && x.gf != null;
    const quando = !x.d ? esc(T("selDataConf")) : fim ? timeTag(x.d, "day", fmtDay(x.d)) : `${timeTag(x.d, "day", fmtDay(x.d))} · ${timeTag(x.d, "time", fmtTime(x.d))}`;
    const pen = x.pen ? ` <span class="pen">(${esc(T("selPen"))}: ${esc(C(x.pen))})</span>` : "";
    return `<li><span class="d">${quando} · ${esc(x.rot)}</span><span class="j">${timeSel(x.c, code)} ${fim ? `<b>${esc(x.gc)}–${esc(x.gf)}</b>` : "×"} ${timeSel(x.f, code)}${pen}</span></li>`;
  };
  /* de onde vêm os jogos mostrados: as fontes de cada competição */
  /* nos próximos jogos, a nota fala de datas (ainda não há placar) */
  function fontesJogos(lista, prox = false) {
    const usadas = new Set(lista.map((x) => x.fonte));
    const k = prox ? "pFonteDatas" : "selFonteJ";
    const notas = [];
    if (usadas.has("canq")) notas.push(T(k, { f: "§" }).replace("§", "\u0001canq\u0001"));
    if (usadas.has("api")) notas.push(T("selFonteApi", { d: diaSel(SELD.conferido) }));
    if (usadas.has("canf")) notas.push(T(k, { f: "§" }).replace("§", "\u0001canf\u0001"));
    if (usadas.has("mundf")) notas.push(T(k, { f: "§" }).replace("§", "\u0001mundf\u0001"));
    const links = { canq: linksFonte(SELD.canq.fontes), canf: linksFonte(SELF.can.fontes), mundf: linksFonte(SELF.mundq.fontesJ) };
    return notas.length ? `<p class="note">${notas.map((n) => esc(n).replace(/\u0001(\w+)\u0001/, (_, k) => links[k])).join(" ")}</p>` : "";
  }

  /* ---------- blocos da página ---------- */
  const bloco = (titulo, corpo) => (corpo ? `<h3>${esc(titulo)}</h3>${corpo}` : "");
  /* linhas de blocos: os dois blocos de uma linha ficam lado a lado; sozinho, o bloco ocupa a linha inteira */
  function blocos(linhas) {
    return linhas.map((l) => l.filter(Boolean)).map((l) => l.map((html) => `<section class="pb${l.length < 2 ? " pb-larga" : ""}">${html}</section>`).join("")).join("");
  }
  const dl = (rows) => (rows.length ? `<dl class="pb-dl">${rows.map(([dt, dd]) => `<div><dt>${esc(dt)}</dt><dd>${dd}</dd></div>`).join("")}</dl>` : "");
  const qt = (lista) => `<b>${lista.length}</b> <span>${esc(lista.join(", "))}</span>`;
  const mais = (href, texto) => `<a class="pb-mais" href="${href}">${esc(texto)} ›</a>`;

  /* grupo das Eliminatórias da CAN 2027 */
  function qualHtml(code, grupo) {
    const q = H.canq, [g, linhas] = grupo, vai = U.zona(linhas, q.sedes);
    /* V, E e D somem na tela estreita (classe vd) */
    const cab = `<th class="num">#</th>${U.th("thSelecao")}${U.thAbbr("thP")}${U.thAbbr("thW", "num vd")}${U.thAbbr("thD", "num vd")}${U.thAbbr("thL", "num vd")}${U.thAbbr("thGD")}${U.thAbbr("thPts")}`;
    const rows = linhas.map((r, i) => {
      const cls = [vai.includes(r[0]) && "zona z-ok", r[0] === code && "eu"].filter(Boolean).join(" ");
      return `<tr${cls ? ` class="${cls}"` : ""}><td class="num">${i + 1}</td><td>${U.sel(r[0])}${q.sedes.includes(r[0]) ? ` <span class="host">${esc(T("hSede"))}</span>` : ""}</td><td class="num">${r[1]}</td><td class="num vd">${r[2]}</td><td class="num vd">${r[3]}</td><td class="num vd">${r[4]}</td><td class="num">${r[5] > 0 ? "+" + r[5] : r[5]}</td><td class="num"><b>${r[6]}</b></td></tr>`;
    });
    return `<h4>${esc(T("pQual", { g }))}</h4>${U.tabela(cab, rows, "compacta")}${leg([["ok", "zCan27"]])}
      <p class="note">${esc(T("hQualAte", { d: U.data(q.ate) }))} ${esc(T("hQualRegra"))}</p>${U.fontes(q.fontes)}${mais(u(CATS.can.route) + "#eliminatorias", T("pTodosGrupos"))}`;
  }
  /* grupo da CAN Feminina 2026, já encerrada (a zona marca quem jogou as quartas), e a situação na Copa de 2027 */
  function grupoCanf(code) {
    const gi = SELF.can.grupos.findIndex((gr) => gr.some((r) => r[1] === code));
    if (gi < 0) return "";
    const cab = `<th class="num">#</th>${U.th("thSelecao")}${U.thAbbr("thP")}${U.thAbbr("thW", "num vd")}${U.thAbbr("thD", "num vd")}${U.thAbbr("thL", "num vd")}${U.thAbbr("thGD")}${U.thAbbr("thPts")}`;
    const qf = new Set(SELF.can.jogos.filter((x) => x[5] === "qf").flatMap((x) => [x[1], x[2]]));
    const rows = SELF.can.grupos[gi].map(([pos, k, j, v, e, dd, gp, gc, pts]) => {
      const cls = [qf.has(k) && "z-ok", k === code && "eu"].filter(Boolean).join(" ");
      return `<tr${cls ? ` class="${cls}"` : ""}><td class="num">${pos}</td><td>${U.sel(k)}</td><td class="num">${j}</td><td class="num vd">${v}</td><td class="num vd">${e}</td><td class="num vd">${dd}</td><td class="num">${gp - gc > 0 ? "+" + (gp - gc) : gp - gc}</td><td class="num"><b>${pts}</b></td></tr>`;
    });
    const copa = SELF.mundq.classificadas.includes(code) ? "pCopaClass" : SELF.mundq.final.some((p) => p.includes(code)) ? "pCopaRep" : null;
    return `<h4>${esc(T("pCanf26"))} · ${esc(T("pGrupoX", { x: "ABCD"[gi] }))}</h4>${U.tabela(cab, rows, "compacta")}${leg([["ok", "zQF"]])}
      ${copa ? dl([[T("pCopaF27"), esc(T(copa))]]) : ""}${U.fontes(SELF.can.fontes)}${mais(u(CATS.can.route) + "#feminino", T("pTodosCanf"))}`;
  }
  /* ranking do prêmio: quantas vezes cada jogador ou jogadora do país ganhou, com os anos */
  function potyHtml(chave, lista) {
    if (!lista.length) return "";
    const por = [];
    for (const [ano, nome] of [...lista].sort((a, b) => a[0] - b[0])) {
      let x = por.find((k) => k.nome === nome);
      if (!x) por.push((x = { nome, anos: [] }));
      x.anos.push(ano);
    }
    por.sort((a, b) => b.anos.length - a.anos.length || b.anos[b.anos.length - 1] - a.anos[a.anos.length - 1]);
    return `<h4>${esc(T(chave))}</h4><ul class="pb-tit">${por.map((k) => `<li><b>${k.anos.length}</b> <span class="n">${esc(k.nome)}</span> <span>${esc(k.anos.join(", "))}</span></li>`).join("")}</ul>`;
  }
  /* história: texto conferido (quando há), Copa do Mundo e CAN. O bloco só aparece com algum fato positivo da seleção
     (participação em Copa, final de CAN ou texto); aí as duas partes aparecem, mesmo a que diz "ainda não" */
  const FASE = { gs: "pFaseGs", r32: "pFaseR32", r16: "pFaseR16", qf: "pFaseQf", q4: "pFaseQ4" };
  function copaHtml(x, fem) {
    const rows = [];
    if (x && x.anos.length) {
      rows.push([T("pCopaPart"), `${qt(x.anos)}${x.nota === "zaire" ? ` <span>${esc(T("pZaire"))}</span>` : ""}`]);
      if (x.melhor) rows.push([T("pCopaMelhor"), esc(T(FASE[x.melhor[0]])) + (x.melhor[1].length ? ` <span>(${esc(x.melhor[1].join(", "))})</span>` : "")]);
    }
    if (x && x.classificada) rows.push([T("pCopaProx"), esc(T("pCopaClassif", { a: x.classificada }))]);
    return `<h4>${esc(T(fem ? "pCopaFem" : "pCopaMasc"))}</h4>${rows.length ? dl(rows) : `<p class="pb-nada">${esc(T("pCopaNunca"))}</p>`}`;
  }
  function canHtml(nome, can) {
    const rows = [];
    if (can.tit.length) rows.push([T("pTitulos"), qt(can.tit)]);
    if (can.vice.length) rows.push([T("pFinais"), qt(can.vice)]);
    return `<h4>${esc(nome)}</h4>${rows.length ? dl(rows) : `<p class="pb-nada">${esc(T("pSemFinal"))}</p>`}`;
  }
  const textoHist = (code, g) => {
    const t = HP[code] && HP[code][g === "feminino" ? "fem" : "masc"];
    return t ? `<div class="pb-texto">${L(t).map((p) => `<p>${esc(p)}</p>`).join("")}</div>` : "";
  };
  function histSel(c, g) {
    const fem = g === "feminino";
    const copa = (fem ? COPAS.fem : COPAS.masc)[c.code];
    const finais = fem ? H.canfFinais : H.canFinais;
    const can = { tit: anos(finais, c.code, 2), vice: anos(finais, c.code, 4) };
    const texto = textoHist(c.code, g);
    if (!(copa && (copa.anos.length || copa.classificada)) && !can.tit.length && !can.vice.length && !texto) return "";
    const notaM = !fem && H.canFinais.some((f) => f[3].nota && (f[2] === c.code || f[4] === c.code)) ? `<p class="note">${esc(L(H.canNotas.final2025))}</p>` : "";
    const notaF = fem && can.tit.length && c.code === H.canfTitulos[0][0] ? `<p class="note">${esc(L(H.canfNota))}</p>` : "";
    const fontes = [...(texto ? HP[c.code].fontes : []), ...(fem ? COPAS.fontesF : COPAS.fontes), ...(fem ? H.canfFontes : H.canFontes)];
    return `${texto}<div class="pb-cols"><div>${copaHtml(copa, fem)}</div><div>${canHtml(T(fem ? "pCanf" : "pCan"), can)}${notaM}${notaF}</div></div>${U.fontes(fontes)}`;
  }
  function premiosSel(c, g) {
    const fem = g === "feminino";
    const lista = (fem ? H.potyF : H.potyM).filter((p) => p[2] === c.code);
    return lista.length ? potyHtml(fem ? "hPotyF" : "hPotyM", lista) + U.fontes([H.potyFontes[fem ? 1 : 0]]) : "";
  }
  function blocosSel(c, g) {
    const code = c.code;
    const todos = jogosSel(code, g);
    const prox = todos.filter((x) => x.gc == null && (x.semData || String(x.d).slice(0, 10) >= HOJE)).sort((a, b) => (a.d ? 0 : 1) - (b.d ? 0 : 1) || String(a.d).localeCompare(String(b.d))).slice(0, 6);
    const res = todos.filter((x) => x.gc != null && x.gf != null).sort((a, b) => String(b.d).localeCompare(String(a.d))).slice(0, 6);
    const lista = (l) => `<ul class="pb-res">${l.map((x) => linhaJogo(x, code)).join("")}</ul>`;
    const notaSemData = prox.some((x) => !x.d) ? `<p class="note">${esc(T("selFinalNota"))}</p>` : "";
    const grupo = g === "masculino" ? ((gr) => (gr ? qualHtml(code, gr) : ""))(H.canq.grupos.find(([, linhas]) => linhas.some((r) => r[0] === code))) : grupoCanf(code);
    const news = noticiasSel(code, g).slice(0, 6);
    return blocos([
      [bloco(T("pProx"), prox.length ? `${prox.some((x) => x.d) ? tzHint() : ""}${lista(prox)}${notaSemData}${fontesJogos(prox, true)}` : ""),
        bloco(T("pResult"), res.length ? `${lista(res)}${fontesJogos(res)}` : "")],
      [bloco(T("pGrupos"), grupo)],
      [bloco(T("pNews"), news.length ? `<div class="grid-stories">${news.map(storyCard).join("")}</div>` : "")],
      [bloco(T("pHist"), histSel(c, g)), bloco(T("pPremios"), premiosSel(c, g))]
    ]);
  }

  /* ---------- página do país ---------- */
  const imgGrande = (code) => (ISO2[code] ? `<img class="pais-bandeira" src="https://flagcdn.com/w160/${ISO2[code]}.png" srcset="https://flagcdn.com/w320/${ISO2[code]}.png 2x" width="96" height="64" alt="">` : "");
  /* abas Masculino e Feminino sempre presentes; sem JavaScript, as duas aparecem uma embaixo da outra */
  function paginaPais(c) {
    const reg = regiaoDe[c.code];
    const GENS = ["masculino", "feminino"];
    const barra = `<nav class="gen-bar gen-seg" role="tablist" aria-label="${esc(T("abasLabel"))}">${GENS.map((g, i) => `<a class="gb" role="tab" href="#${g}" data-gen="${g}" id="gb-${g}" aria-controls="${g}" aria-selected="${!i}">${esc(T(GEN[g]))}</a>`).join("")}</nav>`;
    const painel = (g) => {
      const corpo = blocosSel(c, g);
      return `<section class="gen-painel" data-gen="${g}" id="${g}" role="tabpanel" aria-labelledby="gb-${g}"><h2 class="gen-h">${esc(T(GEN[g]))}</h2>
        ${corpo ? `<div class="pais-blocos">${corpo}</div>` : `<div class="pais-vazio pais-sem-info"><p>${esc(T("pSemInfo"))}</p></div>`}</section>`;
    };
    return `<div class="pais-pg sel-pais" data-gen-abas data-inicial="masculino">
      <a class="back" href="${u(CATS.sel.route)}">‹ ${esc(L(CATS.sel.name))}</a>
      <header class="pais-head">${imgGrande(c.code)}<div><span class="pais-k">${esc(T("pRegiao", { r: L(reg.nome) }))} · ${esc(reg.uniao)}</span><h1>${esc(L(c.nome))}</h1></div></header>
      ${barra}${GENS.map(painel).join("")}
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
