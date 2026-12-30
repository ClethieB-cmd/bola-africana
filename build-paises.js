/* Países: a janela "Países" do cabeçalho e a página de cada país (pais/<slug>.html).
   O caminho é o mesmo nas duas: o visitante escolhe o país, depois o esporte, depois masculino ou feminino.
   Os 15 esportes do site aparecem para os 54 países. Quando ainda não há dados de um esporte num gênero,
   a seção diz isso e leva à página do esporte; os esportes com dados vêm primeiro. Usado pelo build.js.
   Para ligar uma notícia a um país, use o campo paises: ["ANG", "MAR"] em conteudo/noticias.js ("LES/masc" liga só no masculino);
   sem esse campo, o país é achado pelo nome no título e na linha fina em português. */
"use strict";

module.exports = function (h) {
  const { D, CAMP, NEWS, sorted, ESP, TM, HI, EX, CATS, AUTO, ISO2, esc, L, T, C, u, bandeira, storyCard, agendaList, tzHint, fmt, LOCALE, getLang } = h;
  /* legenda das tabelas (cores das zonas e ícones dos últimos 5): build-legenda.js */
  const leg = (zonas, forma) => require("./build-legenda.js").legenda({ T, esc }, zonas, forma);
  const U = HI.util;
  const H = U.H;

  Object.assign(D.UI, {
    pTitle: { pt: "{pais}: seleção, campeonato e clubes", fr: "{pais} : sélection, championnat et clubs", en: "{pais}: national team, league and clubs", ar: "{pais}: المنتخب والدوري والأندية" },
    pDesc: {
      pt: "O esporte {de}: a seleção nas eliminatórias da CAN, o campeonato nacional, os clubes e os títulos, no masculino e no feminino.",
      fr: "Le sport {de} : la sélection en éliminatoires de la CAN, le championnat national, les clubs et le palmarès, chez les hommes et chez les femmes.",
      en: "{pais} in African sport: the national team in AFCON qualifying, the national league, the clubs and the honours, men's and women's.",
      ar: "{pais} في الرياضة الأفريقية: المنتخب في تصفيات كأس الأمم الأفريقية والدوري المحلي والأندية والألقاب، للرجال والسيدات."
    },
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
  const nomeEsp = (id) => (id === "futebol" ? T("gFut") : L(ESP.ESPORTES.find((e) => e.id === id).nome));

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
  const noticias = (code, g, esp) => sorted.filter((n) => ligada(n, code, G_API[g]) && ESP.esporteDe(n) === esp);

  /* ---------- dados de cada país (sem HTML, iguais em todos os idiomas) ---------- */
  const anos = (finais, code, pos) => finais.filter((f) => f[pos] === code).map((f) => f[0]);
  function futM(code) {
    const grupo = H.canq.grupos.find(([, linhas]) => linhas.some((r) => r[0] === code)) || null;
    const jogos = D.FIXTURES.filter((f) => !f.club && (f.home === code || f.away === code)).sort((a, b) => a.at.localeCompare(b.at));
    const can = { tit: anos(H.canFinais, code, 2), vice: anos(H.canFinais, code, 4), nota: H.canFinais.some((f) => f[3].nota && (f[2] === code || f[4] === code)) };
    const poty = H.potyM.filter((p) => p[2] === code);
    const cl = H.clClubes.filter((r) => r[1] === code), cc = H.ccClubes.filter((r) => r[1] === code);
    return { grupo, jogos, can, poty, cl, cc, news: noticias(code, "masculino", "futebol") };
  }
  const COPAS_F = require("./conteudo/copas.js").fem;
  /* CAN Feminina 2026 (conteudo/selecoes-fem.js): grupo, jogos e situação na Copa do Mundo de 2027 */
  const SELF = require("./conteudo/selecoes-fem.js");
  function canf26(code) {
    const gi = SELF.can.grupos.findIndex((g) => g.some((r) => r[1] === code));
    if (gi < 0) return null;
    const jogos = SELF.can.jogos.filter((j) => j[1] === code || j[2] === code);
    const copa = SELF.mundq.classificadas.includes(code) ? "pCopaClass" : SELF.mundq.final.some((p) => p.includes(code)) ? "pCopaRep" : null;
    return { grupo: "ABCD"[gi], linhas: SELF.can.grupos[gi], jogos, copa };
  }
  function futF(code) {
    const c26 = canf26(code);
    const can = { tit: anos(H.canfFinais, code, 2), vice: anos(H.canfFinais, code, 4) };
    const poty = H.potyF.filter((p) => p[2] === code);
    const clubes = [];
    for (const [ano, camp, cp, , vice, vp] of H.clfFinais) {
      for (const [nome, pais, ganhou] of [[camp, cp, true], [vice, vp, false]]) {
        if (pais !== code) continue;
        let x = clubes.find((k) => k.nome === nome);
        if (!x) clubes.push((x = { nome, tit: [], vice: [] }));
        (ganhou ? x.tit : x.vice).push(ano);
      }
    }
    const news = noticias(code, "feminino", "futebol");
    const tem = c26 || can.tit.length || can.vice.length || poty.length || clubes.length || news.length || COPAS_F[code];
    return tem ? { c26, can, poty, clubes, news } : null;
  }
  /* outros esportes: competição nacional do país ou competição africana em que o país aparece: a seleção (tabela, jogos,
     classificação, pódio), um atleta (quadros de campeões e rankings) ou um clube do país (campeonatos africanos de clubes) */
  const ehCode = (x) => typeof x === "string" && !!porCode[x];
  const cod = (x) => (ehCode(x) ? x : ESP.selCode(x));
  function equipes(cmp) {
    const s = new Set();
    const add = (x) => { const k = cod(x); if (k) s.add(k); };
    if (cmp.tipo === "clubes") { for (const k of Object.values(cmp.paises || {})) if (ehCode(k)) s.add(k); return s; }
    for (const g of cmp.tabela || []) for (const r of g.linhas) add(r[1]);
    for (const f of cmp.fases || []) for (const g of f.tabela || []) for (const r of g.linhas || []) add(r[1]);
    for (const r of [...(cmp.resultados || []), ...(cmp.proximos || []), ...(cmp.mata || []).flatMap((m) => m.jogos || [])]) { add(r.c); add(r.f); }
    for (const x of [...(cmp.podio || []), ...(cmp.classificacao || []), ...((cmp.mundial || {}).codes || [])]) add(x);
    for (const q of cmp.quadros || []) for (const l of q.linhas || []) for (const x of l) if (x && typeof x === "object" && x.sel) add(x.sel);
    return s;
  }
  /* jogos com placar de uma competição (os da API e os do mata-mata dos dados manuais) */
  const jogosCmp = (cmp) => [...(cmp.resultados || []), ...(cmp.mata || []).flatMap((m) => m.jogos || [])].filter((r) => r.gc != null && r.gf != null);
  function outro(code, e, g) {
    const cs = ESP.comps(e).filter((cmp) => ESP.generoComp(cmp) === G_API[g]);
    const nac = cs.filter((cmp) => cmp.pais === code);
    const afr = cs.filter((cmp) => cmp.pais === "AFR" && equipes(cmp).has(code));
    const res = afr.filter((cmp) => cmp.tipo !== "clubes").flatMap((cmp) => jogosCmp(cmp).filter((r) => cod(r.c) === code || cod(r.f) === code).map((r) => ({ ...r, cmp })))
      .sort((a, b) => String(b.d || "").localeCompare(String(a.d || "")));
    const news = ESP.newsDe(e).filter((n) => ligada(n, code, G_API[g]));
    return nac.length || afr.length || news.length ? { nac, afr, res, news } : null;
  }
  /* quais esportes cada país tem, por gênero (futebol masculino sempre: as 54 federações têm campeonato e seleção) */
  const cacheIds = {};
  function esportesDe(code) {
    if (cacheIds[code]) return cacheIds[code];
    const r = { masculino: ["futebol"], feminino: futF(code) ? ["futebol"] : [] };
    for (const g of ["masculino", "feminino"]) for (const e of ESP.ESPORTES) if (outro(code, e, g)) r[g].push(e.id);
    return (cacheIds[code] = r);
  }

  /* ---------- blocos da página ---------- */
  const bloco = (titulo, corpo, extra = "") => (corpo ? { html: `<h3>${esc(titulo)}</h3>${corpo}`, larga: !!extra } : null);
  /* blocos lado a lado, dois por linha; o que sobrar sem par ocupa a linha inteira */
  function blocos(lista) {
    const b = lista.filter(Boolean), estreitos = b.filter((x) => !x.larga);
    if (estreitos.length % 2) estreitos[estreitos.length - 1].larga = true;
    return b.map((x) => `<section class="pb${x.larga ? " pb-larga" : ""}">${x.html}</section>`).join("");
  }
  const dl = (rows) => (rows.length ? `<dl class="pb-dl">${rows.map(([dt, dd]) => `<div><dt>${esc(dt)}</dt><dd>${dd}</dd></div>`).join("")}</dl>` : "");
  const qt = (lista) => `<b>${lista.length}</b> <span>${esc(lista.join(", "))}</span>`;
  const mais = (href, texto) => `<a class="pb-mais" href="${href}">${esc(texto)} ›</a>`;
  const listaNomes = (nomes) => nomes.join(", ");
  const dataCurta = (iso) => fmt({ day: "numeric", month: "short", year: "numeric" }).format(new Date(iso));

  function qualHtml(code, grupo) {
    const q = H.canq, [g, linhas] = grupo, vai = U.zona(linhas, q.sedes);
    /* V, E e D somem na tela estreita (classe vd), como na tabela do campeonato */
    const cab = `<th class="num">#</th>${U.th("thSelecao")}${U.thAbbr("thP")}${U.thAbbr("thW", "num vd")}${U.thAbbr("thD", "num vd")}${U.thAbbr("thL", "num vd")}${U.thAbbr("thGD")}${U.thAbbr("thPts")}`;
    const rows = linhas.map((r, i) => {
      const cls = [vai.includes(r[0]) && "zona z-ok", r[0] === code && "eu"].filter(Boolean).join(" ");
      return `<tr${cls ? ` class="${cls}"` : ""}><td class="num">${i + 1}</td><td>${U.sel(r[0])}${q.sedes.includes(r[0]) ? ` <span class="host">${esc(T("hSede"))}</span>` : ""}</td><td class="num">${r[1]}</td><td class="num vd">${r[2]}</td><td class="num vd">${r[3]}</td><td class="num vd">${r[4]}</td><td class="num">${r[5] > 0 ? "+" + r[5] : r[5]}</td><td class="num"><b>${r[6]}</b></td></tr>`;
    });
    return `<h4>${esc(T("pQual", { g }))}</h4>${U.tabela(cab, rows, "compacta")}${leg([["ok", "zCan27"]])}
      <p class="note">${esc(T("hQualAte", { d: U.data(q.ate) }))} ${esc(T("hQualRegra"))}</p>${mais(u(CATS.can.route) + "#eliminatorias", T("pTodosGrupos"))}`;
  }
  function tituloSel(nomeComp, can, nota) {
    const rows = [];
    if (can.tit.length) rows.push([T("pTitulos"), qt(can.tit)]);
    if (can.vice.length) rows.push([T("pFinais"), qt(can.vice)]);
    return rows.length ? `<h4>${esc(nomeComp)}</h4>${dl(rows)}${nota ? `<p class="note">${esc(L(nota))}</p>` : ""}` : "";
  }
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

  /* ---------- história do futebol do país: texto (quando há), Copa do Mundo, CAN, prêmios e clubes ---------- */
  const COPAS = require("./conteudo/copas.js");
  let HP = {};
  try { HP = require("./conteudo/historia-paises.js"); } catch (e) { /* sem textos */ }
  const FASE = { gs: "pFaseGs", r32: "pFaseR32", r16: "pFaseR16", qf: "pFaseQf", q4: "pFaseQ4" };
  function copaHtml(code, fem) {
    const x = (fem ? COPAS.fem : COPAS.masc)[code];
    const rows = [];
    if (x && x.anos.length) {
      rows.push([T("pCopaPart"), `${qt(x.anos)}${x.nota === "zaire" ? ` <span>${esc(T("pZaire"))}</span>` : ""}`]);
      if (x.melhor) rows.push([T("pCopaMelhor"), esc(T(FASE[x.melhor[0]])) + (x.melhor[1].length ? ` <span>(${esc(x.melhor[1].join(", "))})</span>` : "")]);
    }
    if (x && x.classificada) rows.push([T("pCopaProx"), esc(T("pCopaClassif", { a: x.classificada }))]);
    return `<h4>${esc(T(fem ? "pCopaFem" : "pCopaMasc"))}</h4>${rows.length ? dl(rows) : `<p class="pb-nada">${esc(T("pCopaNunca"))}</p>`}`;
  }
  const canHtml = (nome, can) => (can.tit.length || can.vice.length ? tituloSel(nome, can) : `<h4>${esc(nome)}</h4><p class="pb-nada">${esc(T("pSemFinal"))}</p>`);
  const textoHist = (code, g) => {
    const h = HP[code] && HP[code][g === "feminino" ? "fem" : "masc"];
    return h ? `<div class="pb-texto">${L(h).map((t) => `<p>${esc(t)}</p>`).join("")}</div>` : "";
  };
  function histM(c, d) {
    const caf = [[ESP.NOMES_FUT.cl, d.cl], [ESP.NOMES_FUT.cc, d.cc]].filter(([, l]) => l.length)
      .map(([nome, l]) => `<h4>${esc(L(nome))}</h4><ul class="pb-tit">${l.map(([cl, , n, as]) => `<li><b>${n}</b> <span class="n">${esc(cl)}</span> <span>${esc(as.join(", "))}</span></li>`).join("")}</ul>`).join("");
    const esq = copaHtml(c.code, false) + canHtml(T("pCan"), d.can) + (d.can.nota ? `<p class="note">${esc(L(H.canNotas.final2025))}</p>` : "");
    const dir = potyHtml("hPotyM", d.poty) + caf;
    const fontes = [...(HP[c.code] ? HP[c.code].fontes : []), ...COPAS.fontes, ...H.canFontes, ...(d.poty.length ? [H.potyFontes[0]] : []), ...(d.cl.length ? H.clFontes : []), ...(d.cc.length ? H.ccFontes : [])];
    return `${textoHist(c.code, "masculino")}${dir ? `<div class="pb-cols"><div>${esq}</div><div>${dir}</div></div>` : esq}${U.fontes(fontes)}`;
  }
  function histF(c, d) {
    const clubes = d.clubes.length ? `<h4>${esc(L(ESP.NOMES_FUT.clf))}</h4><ul class="pb-tit">${d.clubes.map((k) => `<li><span class="n">${esc(k.nome)}</span> <span>${esc([k.tit.length && T("pCampAnos", { a: k.tit.join(", ") }), k.vice.length && T("pViceAnos", { a: k.vice.join(", ") })].filter(Boolean).join("; "))}</span></li>`).join("")}</ul>` : "";
    const esq = copaHtml(c.code, true) + canHtml(T("pCanf"), d.can) + (d.can.tit.length && c.code === H.canfTitulos[0][0] ? `<p class="note">${esc(L(H.canfNota))}</p>` : "");
    const dir = potyHtml("hPotyF", d.poty) + clubes;
    const fontes = [...(HP[c.code] ? HP[c.code].fontes : []), ...COPAS.fontesF, ...H.canfFontes, ...(d.poty.length ? [H.potyFontes[1]] : []), ...(d.clubes.length ? H.clfFontes : [])];
    return `${textoHist(c.code, "feminino")}${dir ? `<div class="pb-cols"><div>${esq}</div><div>${dir}</div></div>` : esq}${U.fontes(fontes)}`;
  }
  /* tabela do campeonato nacional, com escudos e link para a página de cada time */
  function ligaTabela(c) {
    const a = (AUTO.ligas || {})[c.code];
    if (!a || !a.tabela || !a.tabela.length) return "";
    /* V, E e D somem na tela estreita (classe vd), para o nome do clube caber */
    const cab = `<th class="num">#</th>${U.th("thClub")}${U.thAbbr("thP")}${U.thAbbr("thW", "num vd")}${U.thAbbr("thD", "num vd")}${U.thAbbr("thL", "num vd")}${U.thAbbr("thGD")}${U.thAbbr("thPts")}`;
    const grupos = a.tabela.map((g) => `${a.tabela.length > 1 && g.grupo ? `<h4>${esc(g.grupo)}</h4>` : ""}${U.tabela(cab, g.linhas.map(([pos, nome, j, v, e, dd, sg, pts, , logo]) =>
      `<tr><td class="num">${esc(pos)}</td><td>${TM.timeHtml(c, nome, logo)}</td><td class="num">${esc(j)}</td><td class="num vd">${esc(v)}</td><td class="num vd">${esc(e)}</td><td class="num vd">${esc(dd)}</td><td class="num">${esc(sg > 0 ? "+" + sg : sg)}</td><td class="num"><b>${esc(pts)}</b></td></tr>`), "compacta pb-liga-tab")}`).join("");
    const quando = a.atualizado ? fmt({ day: "numeric", month: "long", year: "numeric" }).format(new Date(a.atualizado)) : "";
    /* a nota diz de onde vem a tabela e quando foi conferida: as fontes do campeonato preenchido à mão ou a API-Football */
    const fs = a.fontes || (a.fonte ? [a.fonte] : a.manual ? [] : [["API-Football", "https://www.api-football.com/"]]);
    const nota = quando && fs.length ? `${esc(T(fs.length > 1 ? "pTabConfN" : "pTabConf", { d: quando }))} ${fs.map(([n, href]) => `<a href="${esc(href)}">${esc(n)}</a>`).join(", ")}`
      : quando ? esc(T("pTabNota", { d: quando })) : "";
    return `<h4>${esc(T(a.anterior ? "pTabLigaFim" : "pTabLiga", { s: a.temporada || "" }))}</h4>${grupos}${nota ? `<p class="note">${nota}</p>` : ""}`;
  }

  function secFutM(c) {
    const d = futM(c.code);
    const tab = ligaTabela(c);
    /* a tabela da temporada e o histórico (último campeão, maiores campeões, artilheiro) têm fontes e datas próprias:
       o histórico ganha título para as duas notas não parecerem se contradizer */
    const hist = HI.linhasLiga(c);
    const liga = `<p class="pb-liga">${bandeira(c.code)}<b>${esc(c.liga)}</b></p>${tab}${hist ? `${tab ? `<h4 class="pb-hist-liga">${esc(T("pHistLiga"))}</h4>` : ""}${hist}` : ""}${mais(u("campeonatos/" + c.slug), T(tab ? "pPaginaLiga" : "pVerLiga"))}`;
    const ladoA = d.grupo ? qualHtml(c.code, d.grupo) : "";
    const ladoB = d.jogos.length ? `<h4>${esc(T("pJogos"))}</h4>${tzHint()}<div class="panel">${agendaList(0, d.jogos)}</div>` : "";
    const sel = (ladoA && ladoB ? `<div class="pb-cols"><div>${ladoA}</div><div>${ladoB}</div></div>` : ladoA + ladoB) + (d.grupo ? U.fontes(H.canq.fontes) : "");
    return blocos([
      bloco(T("pLiga"), liga, " pb-larga"),
      bloco(T("pSel"), sel, " pb-larga")
    ]);
  }
  /* história do futebol do país: fica na coluna ao lado, embaixo das notícias. No feminino sem a CAN Feminina 2026,
     a coluna principal ficaria vazia; aí a história vai para ela (histNoCorpo) */
  const histNoCorpo = (c, g) => g === "feminino" && !futF(c.code).c26;
  const histHtml = (c, g) => (g === "masculino" ? histM(c, futM(c.code)) : histF(c, futF(c.code)));
  const histLado = (c, g) => `<section class="pb pais-hist" aria-label="${esc(T("pHist"))}"><h3>${esc(T("pHist"))}</h3>${histHtml(c, g)}</section>`;
  const timeSel = (k, code) => `<span class="tm${k === code ? " eu" : ""}">${bandeira(k)}${esc(C(k))}</span>`;
  function canf26Html(code, d) {
    const cab = `<th class="num">#</th>${U.th("thSelecao")}${U.thAbbr("thP")}${U.thAbbr("thW", "num vd")}${U.thAbbr("thD", "num vd")}${U.thAbbr("thL", "num vd")}${U.thAbbr("thGD")}${U.thAbbr("thPts")}`;
    /* CAN Feminina 2026, já encerrada: a zona marca quem jogou as quartas de final */
    const qf = new Set(SELF.can.jogos.filter((x) => x[5] === "qf").flatMap((x) => [x[1], x[2]]));
    const rows = d.linhas.map(([pos, k, j, v, e, dd, gp, gc, pts]) => `<tr${[qf.has(k) && "z-ok", k === code && "eu"].filter(Boolean).length ? ` class="${[qf.has(k) && "z-ok", k === code && "eu"].filter(Boolean).join(" ")}"` : ""}><td class="num">${pos}</td><td>${U.sel(k)}</td><td class="num">${j}</td><td class="num vd">${v}</td><td class="num vd">${e}</td><td class="num vd">${dd}</td><td class="num">${gp - gc > 0 ? "+" + (gp - gc) : gp - gc}</td><td class="num"><b>${pts}</b></td></tr>`);
    const fase = (f) => (/^[A-D]$/.test(f) ? T("pGrupoX", { x: f }) : T("selFase" + f));
    const res = d.jogos.map(([dt, a, b, ga, gb, f, , pen]) => `<li><span class="d">${esc(dataCurta(dt))} · ${esc(fase(f))}</span><span class="j">${timeSel(a, code)} <b>${ga}–${gb}</b> ${timeSel(b, code)}${pen ? ` <span class="pen">(${esc(T("selPen"))} ${esc(pen.replace("-", "–"))})</span>` : ""}</span></li>`).join("");
    const copa = d.copa ? dl([[T("pCopaF27"), esc(T(d.copa))]]) : "";
    return `<div class="pb-cols"><div><h4>${esc(T("pGrupoX", { x: d.grupo }))}</h4>${U.tabela(cab, rows, "compacta")}${leg([["ok", "zQF"]])}${copa}</div><div><h4>${esc(T("pJogos"))}</h4><ul class="pb-res">${res}</ul></div></div>
      ${U.fontes(SELF.can.fontes)}${mais(u(CATS.can.route) + "#f-jogos", T("pTodosCanf"))}`;
  }
  function secFutF(c) {
    const d = futF(c.code);
    return blocos([
      bloco(T("pCanf26"), d.c26 ? canf26Html(c.code, d.c26) : "", " pb-larga"),
      histNoCorpo(c, "feminino") && bloco(T("pHist"), histF(c, d), " pb-larga")
    ]) + `<p class="pb-rodape">${mais(u(CATS.fem.route) + "#historia", T("hHistFem"))}</p>`;
  }
  function secOutro(c, e, g) {
    const d = outro(c.code, e, g);
    /* o que o país fez na competição: colocação da seleção, clubes do país ou atletas do país (quadros de campeões e rankings) */
    const lugar = (n) => { const l = getLang(); return l === "pt" ? `${n}º lugar` : l === "fr" ? `${n}${n === 1 ? "re" : "e"} place` : l === "ar" ? `المركز ${n}` : `${n}${[, "st", "nd", "rd"][n % 100 > 10 && n % 100 < 14 ? 0 : n % 10] || "th"} place`; };
    /* clube do país numa competição africana de clubes: o nome com a colocação (campeão, 2º lugar...) ou "participante",
       para o cartão não dar a entender que o clube foi campeão quando só disputou */
    const colocado = (n, cmp) => {
      const pos = (cmp.classificacao || cmp.podio || []).indexOf(n);
      /* sem pódio, a competição ainda está em disputa */
      return `${n} (${pos === 0 ? T("pCampeao") : pos > 0 ? lugar(pos + 1) : T(cmp.podio && cmp.podio.length ? "pParticipou" : "pNaDisputa")})`;
    };
    function detalhe(cmp) {
      if (cmp.tipo === "clubes") return Object.entries(cmp.paises || {}).filter(([, k]) => k === c.code).map(([n]) => colocado(n, cmp)).slice(0, 3).join(", ");
      const pos = (cmp.classificacao || cmp.podio || []).indexOf(c.code);
      if (pos > -1) return lugar(pos + 1);
      const nomes = [];
      for (const q of cmp.quadros || []) for (const l of q.linhas || []) l.forEach((x, i) => { if (x && x.sel === c.code && typeof l[i - 1] === "string" && !nomes.includes(l[i - 1])) nomes.push(l[i - 1]); });
      return nomes.length > 3 ? nomes.slice(0, 3).join(", ") + "…" : nomes.join(", ");
    }
    const cartao = (cmp, tipo) => `<a class="comp-card" href="${ESP.compUrl(e, cmp)}"><span class="k">${esc(tipo)}</span><b>${esc(cmp.nome)}</b><span class="s">${esc([cmp.temporada, cmp.pais === "AFR" ? detalhe(cmp) : ""].filter(Boolean).join(" · "))}</span></a>`;
    const comps = [...d.nac.map((cmp) => cartao(cmp, T("pNac"))), ...d.afr.map((cmp) => cartao(cmp, T("gAfr")))];
    const time = (n) => { const k = cod(n); return `<span class="tm${k === c.code ? " eu" : ""}">${k ? `${bandeira(k)}${esc(C(k))}` : esc(n)}</span>`; };
    const nomeCmp = (cmp) => (typeof cmp.nome === "object" ? L(cmp.nome) : cmp.nome);
    const res = d.res.slice(0, 8).map((r) => `<li><span class="d">${r.d ? esc(dataCurta(r.d)) + " · " : ""}${esc(nomeCmp(r.cmp))}</span><span class="j">${time(r.c)} <b>${r.gc ?? ""}–${r.gf ?? ""}</b> ${time(r.f)}</span></li>`).join("");
    const daApi = d.res.some((r) => !r.cmp.manual2);
    return blocos([
      bloco(T("pComps"), comps.length ? `<div class="comp-grid">${comps.join("")}</div>` : "", " pb-larga"),
      bloco(T("pRes"), res ? `<ul class="pb-res">${res}</ul>${daApi ? `<p class="note">${esc(T("pApi"))}</p>` : ""}` : "", " pb-larga")
    ]);
  }

  /* ---------- página do país ---------- */
  const imgGrande = (code) => (ISO2[code] ? `<img class="pais-bandeira" src="https://flagcdn.com/w160/${ISO2[code]}.png" srcset="https://flagcdn.com/w320/${ISO2[code]}.png 2x" width="96" height="64" alt="">` : "");
  /* todos os esportes, na ordem: futebol, os que têm dados do país, os outros */
  const TODOS = () => ["futebol", ...ESP.ESPORTES.map((e) => e.id)];
  const temEsp = (ids, id) => ids.masculino.includes(id) || ids.feminino.includes(id);
  /* os esportes mais fortes do país vêm primeiro (depois do futebol), pelos dados conferidos do site:
     pódio em campeonato africano de seleções, clube no pódio de competição africana, atletas em quadros de campeões e rankings,
     campeonato nacional e notícias. O selo mostra o melhor resultado africano da seleção (título ou pódio) e o gênero. */
  const cacheForca = {};
  function forca(code) {
    if (cacheForca[code]) return cacheForca[code];
    const pontos = {}, selos = {}, selosG = {};
    const melhor = (atual, novo) => !atual || (novo.tipo === "t" && atual.tipo !== "t") || (novo.tipo === atual.tipo && String(novo.ano) > String(atual.ano));
    const marca = (id, tipo, ano, g) => {
      const novo = { tipo, ano, g };
      if (melhor(selos[id], novo)) selos[id] = novo;
      selosG[id] = selosG[id] || {};
      if (melhor(selosG[id][g], novo)) selosG[id][g] = novo;
    };
    /* futebol: a CAN e a CAN Feminina mais recentes (campeão e vice) */
    const fin = (lista, g) => { const f = lista[lista.length - 1]; if (f[2] === code) marca("futebol", "t", f[0], g); else if (f[4] === code) marca("futebol", "p", f[0], g); };
    fin(H.canFinais, "masculino");
    fin(H.canfFinais, "feminino");
    for (const e of ESP.ESPORTES) {
      let s = 0;
      for (const g of ["masculino", "feminino"]) {
        const d = outro(code, e, g);
        if (!d) continue;
        s += d.nac.length ? 10 : 0;
        s += Math.min(d.news.length * 3, 15);
        for (const cmp of d.afr) {
          if (cmp.tipo === "clubes") {
            const meus = Object.entries(cmp.paises || {}).filter(([, k]) => k === code).map(([n]) => n);
            const p = Math.min(...meus.map((n) => (cmp.podio || []).indexOf(n)).filter((i) => i > -1), 9);
            s += p < 3 ? [50, 30, 20][p] : 5;
            continue;
          }
          if (cmp.quadros) {
            let n = 0;
            for (const q of cmp.quadros) for (const l of q.linhas || []) if (l.some((x) => x && x.sel === code)) n++;
            s += Math.min(n * 10, 40);
            continue;
          }
          const africano = cmp.podio && cmp.podio.every(ehCode);
          const p = africano ? cmp.podio.indexOf(code) : -1;
          if (p > -1) { s += [100, 60, 40][p]; marca(e.id, p ? "p" : "t", cmp.temporada, g); }
          else s += africano && (cmp.classificacao || []).indexOf(code) > -1 && cmp.classificacao.indexOf(code) < 8 ? 15 : 8;
        }
      }
      pontos[e.id] = s;
    }
    return (cacheForca[code] = { pontos, selos, selosG });
  }
  const seloTxt = (s, semGen) => (s ? T(s.tipo === "t" ? "pSeloT" : "pSeloP", { a: s.ano }) + (semGen ? "" : ` · ${T(s.g === "feminino" ? "pFemC" : "pMascC")}`) : "");
  /* ordem dos esportes do país: futebol, os com dados (do mais forte ao mais fraco), os sem dados */
  function ordemEsp(code) {
    const ids = esportesDe(code), f = forca(code).pontos, t = TODOS();
    const com = t.slice(1).filter((id) => temEsp(ids, id)).sort((a, b) => (f[b] || 0) - (f[a] || 0) || t.indexOf(a) - t.indexOf(b));
    return [t[0], ...com, ...t.slice(1).filter((id) => !temEsp(ids, id))];
  }
  /* gênero que o esporte abre: o que tem dados (masculino quando os dois têm ou nenhum tem) */
  const genPadrao = (ids, id) => (ids.masculino.includes(id) || !ids.feminino.includes(id) ? "masculino" : "feminino");
  /* esporte sem dados naquele gênero: a frase e o caminho para a página do esporte */
  function vazioEsp(c, id, g) {
    const esp = nomeEsp(id).toLocaleLowerCase(LOCALE[getLang()]);
    const frase = T(g === "feminino" ? "pVazioEspF" : "pVazioEspM", { pais: L(c.nome), de: L(c.de), esp });
    const link = id === "futebol" ? mais(u(CATS.fem.route), T("pFutFem")) : mais(ESP.espUrl(ESP.ESPORTES.find((e) => e.id === id)) + "#" + g, T("pEspAfrica", { esp: nomeEsp(id) }));
    return `<div class="pais-vazio"><p>${esc(frase)} ${esc(T("pVazioMais"))}</p>${link}</div>`;
  }
  /* notícias do país naquele esporte e gênero, logo abaixo do nome do esporte */
  function newsDe(c, id, g) {
    if (id === "futebol") return noticias(c.code, g, "futebol");
    const d = outro(c.code, ESP.ESPORTES.find((e) => e.id === id), g);
    return d ? d.news : [];
  }
  /* notícias do país naquele esporte e gênero, na coluna ao lado */
  /* sem notícia do país naquele esporte e gênero, o quadro de notícias não aparece; sem quadro e sem extra, não há coluna */
  function newsLado(c, id, g, extra = "") {
    const lista = newsDe(c, id, g).slice(0, 6);
    const news = lista.length ? `<section class="pais-news"><h3 class="pais-news-h">${esc(T("pNews"))}</h3><div class="pl-news">${lista.map(storyCard).join("")}</div>${mais(u("noticias"), T("pNewsVer"))}</section>` : "";
    return news || extra ? `<aside class="pais-lado">${news}${extra}</aside>` : "";
  }
  /* só aparecem os esportes e os gêneros com dados do país: esporte sem competição, resultado ou notícia fica fora da
     página (antes havia uma seção "ainda sem dados" para cada um dos 15 esportes nos dois gêneros) */
  function paginaPais(c) {
    const ids = esportesDe(c.code), reg = regiaoDe[c.code];
    const ordem = ordemEsp(c.code), { selos, selosG } = forca(c.code);
    const comDados = ordem.filter((id) => temEsp(ids, id));
    const secoes = [];
    for (const id of comDados) {
      const gens = ["masculino", "feminino"].filter((x) => ids[x].includes(id));
      for (const g of gens) {
        const lado = newsLado(c, id, g, id === "futebol" && !histNoCorpo(c, g) ? histLado(c, g) : "");
        const corpo = `<div class="pais-cols${lado ? "" : " so"}"><div class="pais-blocos">${id === "futebol" ? (g === "masculino" ? secFutM(c) : secFutF(c)) : secOutro(c, ESP.ESPORTES.find((e) => e.id === id), g)}</div>${lado}</div>`;
        const mf = gens.map((x) => `<a class="pg-m" href="#${x}-${id}" data-g="${x}"${x === g ? ' aria-current="true"' : ""}>${esc(T(GEN[x]))}</a>`).join("");
        secoes.push(`<section class="pais-sec" id="${g}-${id}" data-g="${g}" data-esp="${id}" aria-labelledby="h-${g}-${id}">
          <div class="pais-sec-top"><div><h2 id="h-${g}-${id}" class="pais-sec-h">${esc(nomeEsp(id))}<span class="sr-only"> · ${esc(T(GEN[g]))}</span></h2>${selosG[id] && selosG[id][g] ? `<p class="pais-selo">${esc(seloTxt(selosG[id][g], true))}</p>` : ""}</div>
          <nav class="gen-seg pg-mf${gens.length < 2 ? " so" : ""}" aria-label="${esc(T("abasLabel"))}">${mf}</nav></div>
          ${corpo}</section>`);
      }
    }
    const pilula = (id) => `<a class="pg-e${selos[id] ? " forte" : ""}" data-esp="${id}" href="#${genPadrao(ids, id)}-${id}"${selos[id] ? ` title="${esc(seloTxt(selos[id]))}"` : ""}>${esc(nomeEsp(id))}</a>`;
    return `<div class="pais-pg" data-pais-pg>
      <a class="back" href="${u(CATS.sel.route)}">‹ ${esc(L(CATS.sel.name))}</a>
      <header class="pais-head">${imgGrande(c.code)}<div><span class="pais-k">${esc(T("pRegiao", { r: L(reg.nome) }))} · ${esc(reg.uniao)}</span><h1>${esc(L(c.nome))}</h1></div></header>
      <nav class="pg-nav" aria-label="${esc(L(c.nome))}">
        <div class="pg-esps">${comDados.map(pilula).join("")}</div>
      </nav>
      ${secoes.join("")}
    </div>`;
  }

  /* ---------- janela "Países" do cabeçalho: regiões em abas, depois o esporte com masculino e feminino ---------- */
  const cacheJanela = {};
  /* o seletor de países é a página Seleções (antes era uma janela aberta pelo cabeçalho) */
  function janela() {
    const chave = getLang() + u("index");
    if (cacheJanela[chave]) return cacheJanela[chave];
    const ordenar = (codes) => [...codes].sort((a, b) => L(porCode[a].nome).localeCompare(L(porCode[b].nome), LOCALE[getLang()]));
    const abas = EX.REGIOES.map(([id, nome], i) => `<button type="button" role="tab" id="ppt-${id}" aria-controls="ppr-${id}" aria-selected="${i === 0}"${i ? ' tabindex="-1"' : ""}>${esc(L(nome))}</button>`).join("");
    const grades = EX.REGIOES.map(([id, , uniao, codes], i) => `<div class="pp-grid" role="tabpanel" id="ppr-${id}" aria-labelledby="ppt-${id}" data-uniao="${esc(uniao)}"${i ? " hidden" : ""}>${ordenar(codes).map((code) => {
      const c = porCode[code], ids = esportesDe(code), fz = forca(code);
      const ordem = ordemEsp(code).filter((id) => temEsp(ids, id));
      const selos = Object.entries(fz.selos).map(([id, s]) => `${id}=${seloTxt(s)}`).join("|");
      return `<a href="${linkPais(c)}" data-o="${ordem.join(" ")}" data-m="${ids.masculino.join(" ")}" data-f="${ids.feminino.join(" ")}"${selos ? ` data-s="${esc(selos)}"` : ""}>${bandeira(code)}<span>${esc(L(c.nome))}</span></a>`;
    }).join("")}</div>`).join("");
    /* os 15 esportes. O script mostra em cartões só os que têm dados no país escolhido (do mais forte ao mais fraco),
       com o selo do melhor resultado africano e os botões Masc. e Fem. do gênero que tem dados */
    const esportes = TODOS().map((id) => `<li class="pp-card" data-esp="${id}" hidden><a class="pp-card-n" href="#">${esc(nomeEsp(id))}</a><span class="pp-selo" hidden></span>
      <span class="pp-mf"><a href="#" data-g="masculino" aria-label="${esc(nomeEsp(id) + ", " + T("gMasc"))}">${esc(T("pMascC"))}</a><a href="#" data-g="feminino" aria-label="${esc(nomeEsp(id) + ", " + T("gFem"))}">${esc(T("pFemC"))}</a></span></li>`).join("");
    return (cacheJanela[chave] = `<div class="pp pp-inline" id="seletor-paises" data-pp data-sem="${esc(T("pSemDados"))}">
      <div class="pp-in">
        <div class="pp-passo" data-passo="1">
          <div class="pp-top"><h2 class="pp-h" tabindex="-1">${esc(T("pEscolhaPais"))}</h2></div>
          <div class="pp-tabs" role="tablist" aria-label="${esc(T("pRegioes"))}">${abas}</div>${grades}
        </div>
        <div class="pp-passo" data-passo="2" hidden>
          <button type="button" class="pp-voltar" data-voltar="1">‹ ${esc(T("pEscolhaPais"))}</button>
          <h2 class="pp-h" tabindex="-1"><span data-pp-flag></span><span data-pp-nome></span></h2>
          <p class="pp-p">${esc(T("pEscolhaEsp"))}</p>
          <ul class="pp-esp">${esportes}</ul>
          <a class="pp-pagina" href="#" data-pp-pagina>${esc(T("pPagina"))} ›</a>
        </div>
      </div></div>`);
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

  return { janela, regioesLado, emitir, linkPais, linhasBusca, paisesDe, focoDe, esportesDe };
};
