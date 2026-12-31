/* Páginas geradas a partir dos dados automáticos: grupos e tabelas das competições africanas de futebol
   (CAN, Liga dos Campeões, Copa das Confederações...) e a seção "Mais esportes".
   Usado pelo build.js; não precisa ser editado para publicar notícias. */
"use strict";
const fs = require("fs");
const path = require("path");

module.exports = function (h) {
  const { D, CAMP, NEWS, cfg, esc, L, T, u, ad, sectionHead, sidebar, timeTag, fmt, fmtDay, fmtTime, tzHint, storyCard, sorted, LANGS, getLang, bandeira, escudo, ABAS, painelFut, futFem } = h;
  const ESPORTES = require("./conteudo/esportes.js");
  const ler = (f) => { try { return JSON.parse(fs.readFileSync(path.join(__dirname, "conteudo", f), "utf8")); } catch (e) { return {}; } };
  const FUT = ler("ligas-auto.json").continentais || {};
  /* Liga dos Campeões e Copa das Confederações da temporada em curso, preenchidas à mão (conteudo/continentais-manuais.js):
     entram quando a API não tem a competição ou só tem uma temporada mais antiga */
  {
    const hoje = process.env.BUILD_DATE || new Date().toISOString().slice(0, 10);
    let MAN = {};
    try { MAN = require("./conteudo/continentais-manuais.js"); } catch (e) { /* sem dados manuais */ }
    for (const [k, v] of Object.entries(MAN)) {
      const api = FUT[k];
      if (api && !(v.atual && (!api.ano || api.ano < v.ano))) continue;
      FUT[k] = { ...v, proximos: (v.proximos || []).filter((g) => String(g.d).slice(0, 10) >= hoje) };
    }
  }
  const AUTO = ler("esportes-auto.json");
  /* competições de outros esportes preenchidas à mão (conteudo/esportes-manuais.js): entram no lugar das da API listadas em "substitui" */
  let MANU = {};
  try { MANU = require("./conteudo/esportes-manuais.js"); } catch (e) { /* sem dados manuais */ }
  const MANC = {};
  for (const [esp, bloco] of Object.entries(MANU)) {
    MANC[esp] = (bloco.competicoes || []).map((x) => {
      const c = { ...x, esp, manual: true, manual2: true, atualizado: (x.conferido || bloco.conferido) + "T12:00:00Z", extra: bloco.selecoesExtra || {} };
      const nomeI = x.nome;
      Object.defineProperty(c, "nome", { get: () => (typeof nomeI === "string" ? nomeI : L(nomeI)), enumerable: true });
      return c;
    });
  }

  Object.assign(D.UI, {
    moreSports: { pt: "Mais esportes", fr: "Autres sports", en: "More sports" },
    moreSportsDesc: { pt: "Basquete, handebol, vôlei, rúgbi, atletismo, lutas e outros esportes na África.", fr: "Basket-ball, handball, volley-ball, rugby, athlétisme, sports de combat et autres sports en Afrique.", en: "Basketball, handball, volleyball, rugby, athletics, combat sports and more across Africa." },
    espCompsN: { pt: "Competições com dados: {n}", fr: "Compétitions avec données : {n}", en: "Competitions with data: {n}" },
    thTeam: { pt: "Time", fr: "Équipe", en: "Team" },
    espNews: { pt: "Notícias", fr: "Actualité", en: "News" },
    espContinental: { pt: "Competições africanas", fr: "Compétitions africaines", en: "African competitions" },
    espNational: { pt: "Campeonatos nacionais", fr: "Championnats nationaux", en: "National competitions" },
    espEmpty: { pt: "Ainda não temos resultados deste esporte. A seção é atualizada pela redação e pelos dados automáticos.", fr: "Nous n'avons pas encore de résultats pour ce sport. La rubrique est alimentée par la rédaction et par les données automatiques.", en: "We don't have results for this sport yet. This section is updated by the newsroom and by automatic data." },
    compTitleNat: { pt: "{esporte} {de}: {nome}", fr: "{esporte} : {nome} ({pays})", en: "{pays} {esporteMin}: {nome}" },
    compTitleAfr: { pt: "{africano}: {nome}", fr: "{africano} : {nome}", en: "{africano}: {nome}" },
    compDesc: { pt: "Classificação completa, grupos, resultados e próximos jogos: {nome}.", fr: "Classement complet, groupes, résultats et prochains matchs : {nome}.", en: "Full standings, groups, results and upcoming games: {nome}." },
    groupsTitle2: { pt: "Grupos e classificação", fr: "Groupes et classement", en: "Groups and standings" },
    fullPage: { pt: "Ver classificação completa", fr: "Voir le classement complet", en: "See full standings" },
    allSports: { pt: "Todos os esportes", fr: "Tous les sports", en: "All sports" },
    resultsT: { pt: "Últimos resultados", fr: "Derniers résultats", en: "Latest results" },
    nextT: { pt: "Próximos jogos", fr: "Prochains matchs", en: "Upcoming games" },
    seasonT: { pt: "Temporada {s}", fr: "Saison {s}", en: "{s} season" },
    updatedT: { pt: "Dados atualizados em {d}. Fonte: API-Sports.", fr: "Données mises à jour le {d}. Source : API-Sports.", en: "Data updated {d}. Source: API-Sports." },
    ptsShort: { pt: "pts", fr: "pts", en: "pts" },
    jShort: { pt: "J", fr: "J", en: "P", ar: "م" },
    hbEnc: { pt: "Encerrado", fr: "Terminé", en: "Finished", ar: "انتهت" },
    hbAnd: { pt: "Em andamento", fr: "En cours", en: "In progress", ar: "جارية" },
    hbProx: { pt: "Começa em {d}", fr: "Débute le {d}", en: "Starts {d}", ar: "تنطلق في {d}" },
    hbPodio: { pt: "Pódio", fr: "Podium", en: "Podium", ar: "منصة التتويج" },
    hbFinalCl: { pt: "Classificação final", fr: "Classement final", en: "Final standings", ar: "الترتيب النهائي" },
    hbMata: { pt: "Fase final", fr: "Phase finale", en: "Knockout stage", ar: "الأدوار الإقصائية" },
    hbGrupos: { pt: "Grupos das seleções africanas", fr: "Groupes des sélections africaines", en: "Groups of the African teams", ar: "مجموعات المنتخبات الأفريقية" },
    hbJogosAfr: { pt: "Jogos das seleções africanas na primeira fase", fr: "Matchs des sélections africaines au premier tour", en: "African teams' first-round games", ar: "مباريات المنتخبات الأفريقية في الدور الأول" },
    hbArtM: { pt: "Artilheiros", fr: "Meilleurs buteurs", en: "Top scorers", ar: "الهدافون" },
    hbArtF: { pt: "Artilheiras", fr: "Meilleures buteuses", en: "Top scorers", ar: "الهدّافات" },
    hbArtNota: { pt: "Gols segundo a estatística oficial da IHF.", fr: "Buts selon les statistiques officielles de l'IHF.", en: "Goals as per the IHF's official statistics.", ar: "الأهداف حسب الإحصاءات الرسمية للاتحاد الدولي." },
    hbJogM: { pt: "Jogador", fr: "Joueur", en: "Player", ar: "اللاعب" },
    hbJogF: { pt: "Jogadora", fr: "Joueuse", en: "Player", ar: "اللاعبة" },
    hbTime: { pt: "Equipe", fr: "Équipe", en: "Team", ar: "الفريق" },
    hbGols: { pt: "Gols", fr: "Buts", en: "Goals", ar: "الأهداف" },
    hbPos: { pt: "Posição", fr: "Poste", en: "Position", ar: "المركز" },
    hbIdade: { pt: "Idade", fr: "Âge", en: "Age", ar: "العمر" },
    hbClube: { pt: "Clube", fr: "Club", en: "Club", ar: "النادي" },
    hbElencos: { pt: "Elencos das seleções", fr: "Effectifs des sélections", en: "Squads", ar: "قوائم المنتخبات" },
    hbAtletas: { pt: "{n} atletas", fr: "{n} joueurs", en: "{n} players", ar: "{n} لاعبًا" },
    hbAtletasF: { pt: "{n} atletas", fr: "{n} joueuses", en: "{n} players", ar: "{n} لاعبة" },
    hbElNota: { pt: "Atletas inscritos pela seleção, com jogos e gols do torneio pela estatística oficial da IHF. Posição, clube e idade vêm do perfil de cada atleta no site da IHF, consultado em {d}. Quando a IHF não publicou o perfil, a célula fica vazia.", fr: "Joueurs inscrits par chaque sélection, avec matchs et buts du tournoi selon les statistiques officielles de l'IHF. Poste, club et âge proviennent du profil de chaque joueur sur le site de l'IHF, consulté le {d}. Sans profil publié par l'IHF, la case reste vide.", en: "Players registered by each team, with games and goals at the tournament from the IHF's official statistics. Position, club and age come from each player's profile on the IHF website, checked {d}. Where the IHF published no profile, the cell is left empty.", ar: "اللاعبون المسجلون في كل منتخب، مع المباريات والأهداف في البطولة حسب الإحصاءات الرسمية للاتحاد الدولي. المركز والنادي والعمر من صفحة كل لاعب في موقع الاتحاد الدولي، بتاريخ {d}. تبقى الخانة فارغة حين لا تتوفر صفحة للاعب." },
    hbVerTudo: { pt: "Ver tudo", fr: "Tout voir", en: "See all", ar: "عرض الكل" },
    hbMundial: { pt: "Mundial", fr: "Mondial", en: "World Championship", ar: "كأس العالم" },
    hbSelecoes: { pt: "Seleções", fr: "Sélections", en: "National teams", ar: "المنتخبات" },
    hbClubes: { pt: "Clubes", fr: "Clubs", en: "Clubs", ar: "الأندية" },
    bbArtM: { pt: "Cestinhas", fr: "Meilleurs marqueurs", en: "Top scorers", ar: "أفضل المسجلين" },
    bbArtF: { pt: "Cestinhas", fr: "Meilleures marqueuses", en: "Top scorers", ar: "أفضل المسجلات" },
    bbPts: { pt: "Pontos", fr: "Points", en: "Points", ar: "النقاط" },
    bbArtNota: { pt: "Pontos segundo a estatística oficial da FIBA.", fr: "Points selon les statistiques officielles de la FIBA.", en: "Points from FIBA official statistics.", ar: "النقاط حسب الإحصاءات الرسمية للاتحاد الدولي لكرة السلة." },
    bbAltura: { pt: "Altura", fr: "Taille", en: "Height", ar: "الطول" },
    bbElNota: { pt: "Jogadores inscritos na última janela, com idade e altura dos perfis da FIBA e jogos e pontos de toda a competição. Conferido em {d}.", fr: "Joueurs inscrits lors de la dernière fenêtre, âge et taille selon les profils FIBA, matchs et points sur toute la compétition. Vérifié le {d}.", en: "Players registered for the latest window, with age and height from FIBA profiles and games and points for the whole competition. Checked on {d}.", ar: "اللاعبون المسجلون في آخر نافذة، مع العمر والطول من ملفات الاتحاد الدولي، والمباريات والنقاط في كامل المسابقة. رُوجع في {d}." },
    thDiff: { pt: "Saldo|Saldo de pontos", fr: "Diff.|Différence de points", en: "Diff|Points difference", ar: "الفارق|فارق النقاط" },
    hbPremios: { pt: "Prêmios", fr: "Distinctions", en: "Awards", ar: "الجوائز" },
    hbClassif: { pt: "Classificados", fr: "Qualifiés", en: "Qualified", ar: "المتأهلون" },
    hbColoc: { pt: "Jogos de classificação", fr: "Matchs de classement", en: "Placement matches", ar: "مباريات تحديد المراكز" }
  });
  /* posições do handebol, com forma masculina e feminina */
  const POS_BB = {
    PG: [{ pt: "Armador", fr: "Meneur", en: "Point guard", ar: "صانع ألعاب" }],
    SG: [{ pt: "Ala-armador", fr: "Arrière", en: "Shooting guard", ar: "مدافع مسدد" }],
    G: [{ pt: "Armador", fr: "Arrière", en: "Guard", ar: "مدافع" }],
    SF: [{ pt: "Ala", fr: "Ailier", en: "Small forward", ar: "جناح صغير" }],
    F: [{ pt: "Ala", fr: "Ailier", en: "Forward", ar: "جناح" }],
    PF: [{ pt: "Ala-pivô", fr: "Ailier fort", en: "Power forward", ar: "جناح قوي" }],
    C: [{ pt: "Pivô", fr: "Pivot", en: "Center", ar: "لاعب ارتكاز" }]
  };
  const POS_HB = {
    GK: [{ pt: "Goleiro", fr: "Gardien", en: "Goalkeeper", ar: "حارس مرمى" }, { pt: "Goleira", fr: "Gardienne", en: "Goalkeeper", ar: "حارسة مرمى" }],
    LW: [{ pt: "Ponta-esquerda", fr: "Ailier gauche", en: "Left wing", ar: "جناح أيسر" }, { pt: "Ponta-esquerda", fr: "Ailière gauche", en: "Left wing", ar: "جناح أيسر" }],
    RW: [{ pt: "Ponta-direita", fr: "Ailier droit", en: "Right wing", ar: "جناح أيمن" }, { pt: "Ponta-direita", fr: "Ailière droite", en: "Right wing", ar: "جناح أيمن" }],
    LB: [{ pt: "Armador esquerdo", fr: "Arrière gauche", en: "Left back", ar: "ظهير أيسر" }, { pt: "Armadora esquerda", fr: "Arrière gauche", en: "Left back", ar: "ظهير أيسر" }],
    RB: [{ pt: "Armador direito", fr: "Arrière droit", en: "Right back", ar: "ظهير أيمن" }, { pt: "Armadora direita", fr: "Arrière droite", en: "Right back", ar: "ظهير أيمن" }],
    CB: [{ pt: "Armador central", fr: "Demi-centre", en: "Centre back", ar: "صانع ألعاب" }, { pt: "Armadora central", fr: "Demi-centre", en: "Centre back", ar: "صانعة ألعاب" }],
    P: [{ pt: "Pivô", fr: "Pivot", en: "Pivot", ar: "لاعب دائرة" }, { pt: "Pivô", fr: "Pivot", en: "Pivot", ar: "لاعبة دائرة" }]
  };

  /* nomes das competições continentais de futebol */
  const NOMES_FUT = {
    canq: { pt: "Eliminatórias da CAN", fr: "Éliminatoires de la CAN", en: "AFCON qualifiers", ar: "تصفيات كأس أمم أفريقيا" },
    can: { pt: "Copa Africana de Nações (CAN)", fr: "Coupe d'Afrique des nations (CAN)", en: "Africa Cup of Nations (AFCON)", ar: "كأس أمم أفريقيا" },
    cl: { pt: "Liga dos Campeões da CAF", fr: "Ligue des champions de la CAF", en: "CAF Champions League", ar: "دوري أبطال أفريقيا" },
    cc: { pt: "Copa das Confederações da CAF", fr: "Coupe de la Confédération de la CAF", en: "CAF Confederation Cup", ar: "كأس الكونفدرالية الأفريقية" },
    clf: { pt: "Liga dos Campeões Feminina da CAF", fr: "Ligue des champions féminine de la CAF", en: "CAF Women's Champions League", ar: "دوري أبطال أفريقيا للسيدات" },
    canf: { pt: "CAN Feminina", fr: "CAN féminine", en: "Women's AFCON", ar: "كأس أمم أفريقيا للسيدات" },
    chan: { pt: "Campeonato Africano de Nações (CHAN)", fr: "Championnat d'Afrique des nations (CHAN)", en: "African Nations Championship (CHAN)", ar: "بطولة أمم أفريقيا للمحليين (الشان)" },
    mundq: { pt: "Eliminatórias africanas da Copa do Mundo", fr: "Éliminatoires africaines de la Coupe du monde", en: "World Cup qualifiers (Africa)", ar: "تصفيات أفريقيا لكأس العالم" }
  };
  const SLUG_FUT = { canq: "eliminatorias-can", can: "can", cl: "liga-dos-campeoes-caf", cc: "copa-das-confederacoes-caf", clf: "liga-dos-campeoes-feminina-caf", canf: "can-feminina", chan: "chan", mundq: "eliminatorias-copa-do-mundo-africa" };

  /* nomes de seleções em inglês (como vêm da API) para o idioma da página */
  const plano = (s) => String(s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]/g, "");
  const SELECAO = new Map();
  for (const c of CAMP) { SELECAO.set(plano(c.nome.en), c); SELECAO.set(plano(c.nome.fr), c); }
  [["ivorycoast", "CIV"], ["congodr", "COD"], ["drcongo", "COD"], ["capeverdeislands", "CPV"], ["swaziland", "SWZ"],
   ["saotomeandprincipe", "STP"], ["thegambia", "GAM"], ["centralafricanrep", "CTA"], ["equatorialguinea", "EQG"]]
    .forEach(([n, code]) => SELECAO.set(n, CAMP.find((c) => c.code === code)));
  /* país de cada clube das competições preenchidas à mão, para a bandeira */
  const CLUBE = new Map();
  for (const c of Object.values(FUT)) for (const [nome, code] of Object.entries(c.paises || {})) CLUBE.set(plano(nome), code);
  const time = (n) => { const c = SELECAO.get(plano(n)); return c ? L(c.nome) : n; };
  const flag = (n) => { const c = SELECAO.get(plano(n)); if (c && bandeira) return bandeira(c.code); const k = CLUBE.get(plano(n)); return k && bandeira ? bandeira(k) : ""; };
  /* nome do time com bandeira (seleção) ou com escudo e a bandeira do país depois do nome (clube) */
  const nomeTime = (n, curto) => {
    const k = !SELECAO.get(plano(n)) && CLUBE.get(plano(n));
    if (k && escudo) return `<span class="clube">${escudo(k, n)}${esc(n)}${bandeira && !curto ? bandeira(k).replace('class="bandeira"', 'class="bandeira depois"') : ""}</span>`;
    return `${flag(n)}${esc(time(n))}`;
  };
  const grupoNome = (g) => { const m = String(g).match(/^group\s+(.+)$/i); return m ? `${T("group")} ${m[1]}` : g; };

  /* tabela completa, com colunas que se ajustam ao esporte */
  const COLS = [[2, "thP"], [3, "thW"], [4, "thD"], [5, "thL"], [6, "thGD"], [7, "thPts"]];
  const th = (k) => { const [a, t] = T(k).split("|"); return `<th class="num"><abbr title="${esc(t)}">${esc(a)}</abbr></th>`; };
  const fmtSg = (v) => (typeof v === "number" && v > 0 ? "+" + v : v);
  /* zona: função (linha) → [tipo, chave do rótulo] ou null; a legenda junta as zonas usadas */
  const leg = (zonas, forma) => require("./build-legenda.js").legenda({ T, esc }, zonas, forma);
  /* Liga dos Campeões e Copa das Confederações 2026/27: os dois primeiros de cada grupo vão às quartas de final
     (regra publicada nas notas clNote e ccNote) */
  const ZONA_FUT = { cl: (r) => (Number(r[0]) <= 2 ? ["ok", "zQF"] : null), cc: (r) => (Number(r[0]) <= 2 ? ["ok", "zQF"] : null) };
  function tabelaHtml(grupos, zona) {
    const usadas = [];
    const cls = (r) => { const z = zona && zona(r); if (!z) return ""; usadas.push(z); return ` class="z-${z[0]}"`; };
    return grupos.map((g) => {
      const cols = COLS.filter(([i]) => g.linhas.some((r) => r[i] !== null && r[i] !== undefined && r[i] !== ""));
      return `${g.grupo ? `<h3 class="camp-grupo">${esc(grupoNome(g.grupo))}</h3>` : ""}<div class="table-wrap"><table${cols.length === COLS.length ? ' class="classif"' : ""}>
      <thead><tr><th class="num">#</th><th>${esc(T("thTeam"))}</th>${cols.map(([, k]) => th(k)).join("")}</tr></thead>
      <tbody>${g.linhas.map((r) => `<tr${cls(r)}><td class="num">${esc(r[0])}</td><td>${nomeTime(r[1])}</td>${cols.map(([i]) => `<td class="num">${i === 7 ? `<b>${esc(r[i])}</b>` : esc(i === 6 ? fmtSg(r[i]) : r[i])}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
    }).join("") + leg(usadas, false);
  }
  /* cartões compactos: todos os times de cada grupo, do primeiro ao último */
  function gruposCards(grupos, link, zona) {
    const usadas = [];
    const cls = (r) => { const z = zona && zona(r); if (!z) return ""; usadas.push(z); return ` class="z-${z[0]}"`; };
    return `<div class="groups gtab">${grupos.map((g) => `<div class="group"><h3>${esc(g.grupo ? grupoNome(g.grupo) : T("campTable"))}</h3><ol>${
      g.linhas.map((r) => `<li${cls(r)}><span class="pos">${esc(r[0])}</span><span class="tm">${nomeTime(r[1], true)}</span><span class="pj">${r[2] !== null ? esc(r[2]) + " " + esc(T("jShort")) : ""}</span><span class="pt">${r[7] !== null ? `<b>${esc(r[7])}</b> ${esc(T("ptsShort"))}` : esc(`${r[3] ?? ""}-${r[5] ?? ""}`)}</span></li>`).join("")
    }</ol></div>`).join("")}</div>${leg(usadas, false)}${link ? `<p class="note"><a href="${link}">${esc(T("fullPage"))}</a></p>` : ""}`;
  }
  function jogosHtml(lista, feitos) {
    return lista.map((g) => `<div class="fx ${feitos ? "done" : ""}">
      <span class="teams">${nomeTime(g.c)} × ${nomeTime(g.f)}</span>
      <span class="when">${feitos ? esc(`${g.gc ?? ""}–${g.gf ?? ""}`) : g.semHora ? esc(T("clHoraDef")) : timeTag(g.d, "time", fmtTime(g.d))}</span>
      <span class="comp">${g.semHora ? esc(fmtDay(String(g.d).slice(0, 10) + "T12:00:00Z")) : timeTag(g.d, "day", fmtDay(g.d))}</span></div>`).join("");
  }
  const temDados = (c) => c && ((c.tabela && c.tabela.length) || (c.resultados && c.resultados.length) || (c.proximos && c.proximos.length));
  function blocoComp(c, cat, fonteKey, zona) {
    const quando = c.atualizado ? fmt({ day: "numeric", month: "long", year: "numeric" }).format(new Date(c.atualizado)) : "";
    return `${c.tabela && c.tabela.length ? `<section class="section ${cat}">${sectionHead(T("groupsTitle2") + (c.temporada ? " · " + T("seasonT", { s: c.temporada }) : ""))}${tabelaHtml(c.tabela, zona)}</section>` : ""}
      ${ad("meio")}
      ${c.resultados && c.resultados.length ? `<section class="section ${cat}">${sectionHead(T("resultsT"))}<div class="panel">${jogosHtml(c.resultados, true)}</div></section>` : ""}
      ${c.proximos && c.proximos.length ? `<section class="section ${cat}">${sectionHead(T("nextT"))}${tzHint()}<div class="panel">${jogosHtml(c.proximos, false)}</div></section>` : ""}
      <p class="note">${c.manual && (c.fontes || c.fonte) ? `${esc(T((c.fontes || [c.fonte]).length > 1 ? "campManualN" : "campManual", { d: quando }))} ${(c.fontes || [c.fonte]).map(([nome, href]) => `<a href="${esc(href)}">${esc(nome)}</a>`).join(", ")}` : esc(T(fonteKey, { d: quando }))}</p>`;
  }

  /* ---------- competições preenchidas à mão (outros esportes) ---------- */
  const ESC_WIKI = (() => { try { return require("./conteudo/escudos-wiki.js"); } catch (e) { return {}; } })();
  const isSel = (n, c) => /^[A-Z]{3}$/.test(String(n)) && (CAMP.some((x) => x.code === n) || !!((c && c.extra) || {})[n]);
  const selNome = (c, code) => { const p = CAMP.find((x) => x.code === code); if (p) return L(p.nome); const x = (c.extra || {})[code]; return x ? L(x) : code; };
  const selFlag = (code) => (bandeira && CAMP.find((x) => x.code === code) ? bandeira(code) : "");
  /* seleção: bandeira e nome; clube: escudo (só quando é o mesmo clube do futebol, com chave em "escudos"), nome e, nas competições africanas, a bandeira do país depois */
  function tmM(c, n, curto) {
    if (isSel(n, c)) return `${selFlag(n)}${esc(selNome(c, n))}`;
    const chave = (c.escudos || {})[n];
    let esq = "";
    if (chave && ESC_WIKI[chave] && escudo) { const i = chave.indexOf(":"); esq = escudo(chave.slice(0, i), chave.slice(i + 1)); }
    const pais = (c.paises || {})[n];
    const bd = c.pais === "AFR" && pais && bandeira && !curto ? bandeira(pais).replace('class="bandeira"', 'class="bandeira depois"') : "";
    return `<span class="clube">${esq}${esc(n)}${bd}</span>`;
  }
  const textoL = (x) => (x == null ? "" : typeof x === "string" ? x : L(x));
  const dataLonga = (d) => fmt({ day: "numeric", month: "long", year: "numeric" }).format(new Date(String(d).length <= 10 ? d + "T12:00:00Z" : d));
  function tabelaM(c, grupos) {
    return grupos.map((g) => {
      const cols = COLS.filter(([i]) => g.linhas.some((r) => r[i] !== null && r[i] !== undefined && r[i] !== ""));
      const thC = (k) => th(k === "thGD" && ["basquete", "rugbi"].includes(c.esp) ? "thDiff" : k).replace('<th class="num">', `<th class="num c-${k}">`);
      return `${g.grupo ? `<h3 class="camp-grupo">${esc(textoL(g.grupo))}</h3>` : ""}<div class="table-wrap"><table class="${cols.length === COLS.length ? "classif" : "classif-m"}">
      <thead><tr><th class="num">#</th><th>${esc(T("thTeam"))}</th>${cols.map(([, k]) => thC(k)).join("")}</tr></thead>
      <tbody>${g.linhas.map((r) => `<tr><td class="num">${esc(r[0])}</td><td>${tmM(c, r[1])}</td>${cols.map(([i, k]) => `<td class="num c-${k}">${i === 7 ? `<b>${esc(r[i])}</b>` : esc(i === 6 ? fmtSg(r[i]) : r[i])}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
    }).join("");
  }
  function jogosM(c, lista, feitos, semData) {
    return lista.map((g) => {
      const dia = semData ? "" : (String(g.d).length <= 10 ? esc(dataLonga(g.d)) : timeTag(g.d, "day", fmtDay(g.d)));
      return `<div class="fx ${feitos ? "done" : ""}">
      <span class="teams">${tmM(c, g.c)} × ${tmM(c, g.f)}</span>
      <span class="when">${feitos ? esc(`${g.gc ?? ""}–${g.gf ?? ""}`) : String(g.d).length <= 10 ? "" : timeTag(g.d, "time", fmtTime(g.d))}</span>
      <span class="comp">${g.rotulo ? `${esc(g.rotulo)}${dia ? " · " : ""}` : ""}${dia}${g.local ? ` · ${esc(g.local)}` : ""}</span></div>`;
    }).join("");
  }
  function cabecaM(c) {
    const quando = c.datas ? `${dataLonga(c.datas[0])} – ${dataLonga(c.datas[1])}` : "";
    const st = c.status === "encerrada" ? T("hbEnc") : c.status === "proxima" && c.datas ? T("hbProx", { d: dataLonga(c.datas[0]) }) : c.status === "andamento" ? T("hbAnd") : "";
    const partes = [textoL(c.local), quando, st].filter(Boolean);
    return `${partes.length ? `<p class="hb-info">${partes.map(esc).join(" · ")}</p>` : ""}${c.destaque ? `<p class="hb-destaque">${esc(textoL(c.destaque))}</p>` : ""}`;
  }
  const podioM = (c) => (c.podio ? `<ol class="hb-podio">${c.podio.map((n, i) => `<li><span class="med m${i + 1}">${i + 1}</span>${tmM(c, n)}</li>`).join("")}</ol>` : "");
  const mundialM = (c) => (c.mundial ? `<div class="hb-mundial"><p class="hb-mundial-t">${esc(textoL(c.mundial.texto))}</p><ul>${c.mundial.codes.map((n) => `<li>${tmM(c, n)}</li>`).join("")}</ul></div>` : "");
  function artM(c) {
    if (!c.artilharia || !c.artilharia.length) return "";
    const fem = c.genero === "fem";
    const comJogos = c.artilharia.some((r) => r[3] != null);
    let pos = 0, ant = null;
    const linhas = c.artilharia.map((r, i) => { if (r[2] !== ant) { pos = i + 1; ant = r[2]; } return `<tr><td class="num">${pos}</td><td>${esc(r[0])}</td><td>${tmM(c, r[1], true)}</td><td class="num"><b>${esc(r[2])}</b></td>${comJogos ? `<td class="num">${r[3] == null ? "" : esc(r[3])}</td>` : ""}</tr>`; }).join("");
    const bb = c.esp === "basquete";
    return `<section class="section" id="artilharia">${sectionHead(T(bb ? (fem ? "bbArtF" : "bbArtM") : (fem ? "hbArtF" : "hbArtM")))}<div class="table-wrap"><table class="artilharia">
      <thead><tr><th class="num">#</th><th>${esc(T(fem ? "hbJogF" : "hbJogM"))}</th><th>${esc(T("hbTime"))}</th><th class="num">${esc(T(bb ? "bbPts" : "hbGols"))}</th>${comJogos ? th("thP") : ""}</tr></thead>
      <tbody>${linhas}</tbody></table></div>${c.notaArt ? `<p class="note">${esc(textoL(c.notaArt))}</p>` : c.tipo === "selecoes" ? `<p class="note">${esc(T(bb ? "bbArtNota" : "hbArtNota"))}</p>` : ""}</section>`;
  }
  function elencosM(c) {
    if (!c.elencos) return "";
    const fem = c.genero === "fem" ? 1 : 0;
    const bb = c.esp === "basquete";
    const POS = bb ? POS_BB : POS_HB;
    const posTxt = (p) => (p && POS[p] ? L(POS[p][Math.min(fem, POS[p].length - 1)]) : "");
    const ordem = (c.classificacao || Object.keys(c.elencos)).filter((k) => c.elencos[k]);
    const det = ordem.map((code) => {
      const rows = c.elencos[code];
      const comClube = rows.some((r) => r[3]);
      const comAlt = rows.some((r) => r[6]);
      return `<details class="hb-elenco"><summary>${selFlag(code)}<b>${esc(selNome(c, code))}</b><span>${esc(T(fem ? "hbAtletasF" : "hbAtletas", { n: rows.length }))}</span></summary>
      <div class="table-wrap"><table><thead><tr><th>${esc(T(fem ? "hbJogF" : "hbJogM"))}</th><th>${esc(T("hbPos"))}</th><th class="num">${esc(T("hbIdade"))}</th>${comAlt ? `<th class="num">${esc(T("bbAltura"))}</th>` : ""}${comClube ? `<th>${esc(T("hbClube"))}</th>` : ""}${th("thP")}<th class="num">${esc(T(bb ? "bbPts" : "hbGols"))}</th></tr></thead>
      <tbody>${rows.map(([nome, pos, idade, clube, j, gols, alt]) => `<tr><td>${esc(nome)}</td><td>${esc(posTxt(pos))}</td><td class="num">${idade == null ? "" : esc(idade)}</td>${comAlt ? `<td class="num">${alt ? esc(fmtAlt(alt)) : ""}</td>` : ""}${comClube ? `<td>${esc(clube || "")}</td>` : ""}<td class="num">${j == null ? "" : esc(j)}</td><td class="num">${gols == null ? "" : esc(gols)}</td></tr>`).join("")}</tbody></table></div></details>`;
    }).join("");
    return `<section class="section" id="elencos">${sectionHead(T("hbElencos"))}${det}<p class="note">${esc(c.notaElenco ? textoL(c.notaElenco) : T(bb ? "bbElNota" : "hbElNota", { d: dataLonga(c.atualizado) }))}</p></section>`;
  }
  const fmtAlt = (cm) => (Number(cm) / 100).toFixed(2).replace(".", (h.getLang() === "en" ? "." : ",")) + " m";
  /* quadros livres (campeões, rankings, resultados de prova): colunas e linhas definidas nos dados.
     Célula: texto, número, {sel: "NGA"} (bandeira e nome do país), {t: {pt, fr, en, ar}} ou {clube: "Nome"} */
  function celM(c, x) {
    if (x == null) return "";
    if (typeof x === "object") {
      if (x.sel) return `${selFlag(x.sel)}${esc(selNome(c, x.sel))}`;
      if (x.t) return esc(L(x.t));
      if (x.clube) return tmM(c, x.clube);
    }
    return esc(x);
  }
  /* cols: só as colunas pedidas (o cartão da página do esporte mostra as primeiras) */
  function quadroTab(c, q, max, ncols) {
    const num = q.num || [];
    const cols = q.cols.slice(0, ncols || q.cols.length);
    return `<div class="table-wrap"><table class="quadro">
        <thead><tr>${cols.map((k, i) => `<th${num[i] ? ' class="num"' : ""}>${esc(textoL(k))}</th>`).join("")}</tr></thead>
        <tbody>${q.linhas.slice(0, max || q.linhas.length).map((r) => `<tr>${r.slice(0, cols.length).map((x, i) => `<td${num[i] ? ' class="num"' : ""}>${celM(c, x)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
  }
  function quadrosM(c) {
    return (c.quadros || []).map((q) => `<section class="section"${q.id ? ` id="${esc(q.id)}"` : ""}>${sectionHead(textoL(q.titulo))}${q.intro ? `<p class="hb-destaque curto">${esc(textoL(q.intro))}</p>` : ""}${quadroTab(c, q)}${q.nota ? `<p class="note">${esc(textoL(q.nota))}</p>` : ""}</section>`).join("");
  }
  function premiosM(c) {
    if (!c.premios || !c.premios.length) return "";
    return `<section class="section">${sectionHead(T("hbPremios"))}<ul class="hb-premios">${c.premios.map(([rot, nome, time]) => `<li><span>${esc(textoL(rot))}</span><b>${esc(nome)}</b>${time ? ` <span class="tm">${tmM(c, time, true)}</span>` : ""}</li>`).join("")}</ul></section>`;
  }
  /* fases do mata-mata: as marcadas como classificação (ou, sem marca, da quarta em diante) vão juntas num quadro só */
  const ehClassif = (c, m, i) => (c.mata.some((x) => "classif" in x) ? !!m.classif : i >= 3 && !c.mataTodas);
  const mataPrinc = (c) => c.mata.filter((m, i) => !ehClassif(c, m, i));
  const mataClassif = (c) => c.mata.filter((m, i) => ehClassif(c, m, i));
  function blocoManual(c) {
    const quando = dataLonga(c.atualizado);
    const fontes = c.fontes || [];
    return `${cabecaM(c)}${podioM(c)}${mundialM(c)}
      ${c.grupos ? `<section class="section">${sectionHead(T("hbGrupos"))}<div class="groups">${c.grupos.map((g) => `<div class="group"><h3>${esc(textoL(g.grupo))}</h3><ol>${g.times.map((n) => `<li><span class="tm">${tmM(c, n)}</span></li>`).join("")}</ol></div>`).join("")}</div></section>` : ""}
      ${c.proximos && c.proximos.length ? `<section class="section">${sectionHead(c.grupos ? T("hbJogosAfr") : T("nextT"))}${tzHint()}<div class="panel">${jogosM(c, c.proximos, false)}</div>${c.notaProx ? `<p class="note">${esc(textoL(c.notaProx))}</p>` : ""}</section>` : ""}
      ${(c.fases || []).map((f) => `<section class="section">${sectionHead(textoL(f.titulo))}${tabelaM(c, f.tabela)}</section>`).join("")}
      ${c.notaFases ? `<p class="note">${esc(textoL(c.notaFases))}</p>` : ""}
      ${ad("meio")}
      ${c.mata && c.mata.length ? `<section class="section">${sectionHead(T("hbMata"))}${mataPrinc(c).map((m) => `<h3 class="camp-grupo">${esc(textoL(m.fase))}</h3><div class="panel">${jogosM(c, m.jogos, true, c.semDataMata)}</div>`).join("")}${mataClassif(c).length ? `<h3 class="camp-grupo">${esc(T("hbColoc"))}</h3><div class="panel">${jogosM(c, mataClassif(c).flatMap((m) => m.jogos.map((g) => ({ ...g, rotulo: textoL(m.fase) }))), true, c.semDataMata)}</div>` : ""}${c.notaMata ? `<p class="note">${esc(textoL(c.notaMata))}</p>` : ""}</section>` : ""}
      ${c.resultados && c.resultados.length ? `<section class="section">${sectionHead(T("resultsT"))}<div class="panel">${jogosM(c, c.resultados, true)}</div></section>` : ""}
      ${c.classificacao && c.classificacao.length > 4 ? `<section class="section">${sectionHead(T("hbFinalCl"))}<ol class="hb-final">${c.classificacao.map((n) => `<li>${tmM(c, n)}</li>`).join("")}</ol></section>` : ""}
      ${quadrosM(c)}${premiosM(c)}${artM(c)}${elencosM(c)}
      ${fontes.length ? `<p class="note">${esc(T(fontes.length > 1 ? "campManualN" : "campManual", { d: quando }))} ${fontes.map(([nome, href]) => `<a href="${esc(href)}">${esc(nome)}</a>`).join(", ")}</p>` : ""}`;
  }
  /* cartão de uma competição manual na página do esporte */
  function cartaoM(e, c) {
    let corpo = "";
    if (c.podio) corpo = podioM(c);
    else if (c.proximos && c.proximos.length) corpo = `<div class="panel">${jogosM(c, c.proximos.slice(0, 4), false)}</div>`;
    else if (c.fases && c.fases.length) corpo = gruposCardsM(c, c.fases[0].tabela);
    else if (c.quadros && c.quadros.length) { const q = c.quadros[0]; corpo = quadroTab(c, q, 6, q.cartao || q.cols.length); }
    return `<section class="section"><div class="section-head"><h2>${esc(c.nome)}</h2><a href="${compUrl(e, c)}">${esc(T("hbVerTudo"))}</a></div>${c.destaque ? `<p class="hb-destaque curto">${esc(textoL(c.destaque))}</p>` : ""}${corpo}</section>`;
  }
  function gruposCardsM(c, grupos) {
    return `<div class="groups gtab">${grupos.map((g) => `<div class="group"><h3>${esc(g.grupo ? textoL(g.grupo) : T("campTable"))}</h3><ol>${g.linhas.map((r) => `<li><span class="pos">${esc(r[0])}</span><span class="tm">${tmM(c, r[1], true)}</span><span class="pj">${esc(r[2])} ${esc(T("jShort"))}</span><span class="pt"><b>${esc(r[7])}</b> ${esc(T("ptsShort"))}</span></li>`).join("")}</ol></div>`).join("")}</div>`;
  }

  /* ---------- futebol: competições continentais ---------- */
  const futUrl = (k) => u("competicoes/" + SLUG_FUT[k]);
  function grupos(k) {
    const c = FUT[k];
    return c && c.tabela && c.tabela.length ? gruposCards(c.tabela, futUrl(k), ZONA_FUT[k]) : null;
  }
  /* o par de cada competição no outro gênero e o quadro "Em números" de cada aba (o CHAN não tem aba: é só masculino) */
  const PAR_FUT = {
    canq: { painel: ["can", "canFem"], fem: () => (futFem.canf() + linkFut("canf")) },
    can: { painel: ["can", "canFem"], fem: () => (futFem.canf() + linkFut("canf")) },
    mundq: { painel: ["sel", "selFem"] },
    cl: { painel: ["cl", "clFem"], fem: () => (futFem.clf() + linkFut("clf")) },
    cc: { painel: ["cc", "fem"], fem: () => `<div class="gen-vazio"><p>${esc(T("semCcF"))}</p><p class="page-links"><a href="${u(D.CATS.cl.route)}#feminino">${esc(T("verClf"))} ›</a></p></div>` },
    canf: { painel: ["can", "canFem"], masc: () => `<p class="page-links"><a href="${u(D.CATS.can.route)}">${esc(L(D.CATS.can.name))} ›</a></p>` },
    clf: { painel: ["cl", "clFem"], masc: () => `<p class="page-links"><a href="${u(D.CATS.cl.route)}">${esc(L(D.CATS.cl.name))} ›</a></p>` }
  };
  const linkFut = (k) => (temDados(FUT[k]) ? `<p class="page-links"><a href="${futUrl(k)}">${esc(L(NOMES_FUT[k]))} ›</a></p>` : "");
  function futPage(k) {
    /* CHAN e Eliminatórias da Copa: página em abas no formato do campeonato (build.js) */
    if (h.compSel && (k === "chan" || k === "mundq")) return h.compSel(k);
    const c = FUT[k];
    const cabeca = `<div class="page-head cat-can"><h1>${esc(L(NOMES_FUT[k]))}</h1><p>${esc(T("compDesc", { nome: L(NOMES_FUT[k]) }))}</p></div>`;
    const proprio = `<div class="cover banner cat-can sp-futebol" aria-hidden="true"></div>${blocoComp(c, "cat-can", "campUpdated", ZONA_FUT[k])}`;
    const par = PAR_FUT[k];
    if (!par) return `<div class="layout"><div class="article camp">${cabeca}${proprio}</div>${sidebar()}</div>`;
    const fem = FUT_FEM.includes(k);
    return ABAS.pagina({
      cabeca, classe: "camp", inicial: fem ? "feminino" : "masculino",
      corpo: { masculino: fem ? (par.masc ? par.masc() : "") : proprio, feminino: fem ? proprio : (par.fem ? par.fem() : "") },
      lado: { masculino: painelFut(par.painel[0]), feminino: painelFut(par.painel[1]) },
      ad: ad("lateral")
    });
  }

  /* ---------- mais esportes ---------- */
  const slugify = (s) => String(s).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const comps = (e) => {
    const subst = new Set(((MANU[e.id] || {}).substitui) || []);
    return [...(MANC[e.id] || []), ...Object.values((AUTO[e.id] || {}).competicoes || {}).filter((c) => temDados(c) && !subst.has(c.apiId))];
  };
  const paisDe = (code) => CAMP.find((c) => c.code === code);
  const compSlug = (c) => c.slug || slugify(`${c.pais === "AFR" ? "africa" : (paisDe(c.pais) || { slug: c.pais }).slug}-${c.nome}-${c.apiId}`);
  const espUrl = (e) => u("esportes/" + e.id);
  const compUrl = (e, c) => u(`esportes/${e.id}/${compSlug(c)}`);
  function compTitle(e, c) {
    if (c.pais === "AFR") return c.manual2 ? c.nome : T("compTitleAfr", { africano: L(e.africano), nome: c.nome });
    const p = paisDe(c.pais);
    return T("compTitleNat", { esporte: L(e.nome), esporteMin: L(e.nome).toLowerCase(), de: L(p.de), pays: L(p.nome), nome: c.nome });
  }
  /* descrição da página: a do dado (quadros de campeões, rankings) ou a padrão de competição */
  const compDescM = (c) => (c.descricao ? textoL(c.descricao) : T("compDesc", { nome: c.nome }));
  const newsDe = (e) => sorted.filter((n) => n.esporte === e.id || (Array.isArray(n.esporte) && n.esporte.includes(e.id)));
  const espIndexavel = (e) => comps(e).length > 0 || newsDe(e).length > 0;

  /* competições e notícias de um esporte num gênero */
  function blocoGenero(e, g) {
    const cs = comps(e).filter((c) => generoComp(c) === g);
    const afr = cs.filter((c) => c.pais === "AFR");
    const nac = cs.filter((c) => c.pais !== "AFR").sort((a, b) => L(paisDe(a.pais).nome).localeCompare(L(paisDe(b.pais).nome), h.LOCALE[getLang()]));
    const news = newsDe(e).filter((n) => temGenero(n, g)).slice(0, 6);
    if (!cs.length && !news.length) return "";
    return `${afr.map((c) => c.manual2 ? cartaoM(e, c) : `<section class="section"><div class="section-head"><h2>${esc(c.nome)}</h2><a href="${compUrl(e, c)}">${esc(T("fullPage"))}</a></div>${c.tabela && c.tabela.length ? gruposCards(c.tabela) : `<div class="panel">${jogosHtml((c.resultados || []).slice(0, 4), true)}</div>`}</section>`).join("")}
      ${nac.length ? `<section class="section">${sectionHead(T("espNational"))}<ul class="camp-dir">${nac.map((c) => `<li><a href="${compUrl(e, c)}"><span class="pais">${esc(L(paisDe(c.pais).nome))}</span><span class="liga">${esc(c.nome)}</span></a></li>`).join("")}</ul></section>` : ""}
      ${news.length ? `<section class="section">${sectionHead(T("espNews"))}<div class="grid-stories">${news.map(storyCard).join("")}</div></section>` : ""}`;
  }
  const GEN_API = { masculino: "masc", feminino: "fem" };
  /* página "Mais esportes": uma aba para cada esporte e, embaixo, Masculino ou Feminino. Cada aba mostra as
     competições daquele esporte e gênero e as últimas notícias, com link para a página do esporte. O script troca as
     abas (assets/site.js); sem JavaScript, os painéis aparecem um embaixo do outro */
  Object.assign(D.UI, {
    ehEsportes: { pt: "Esportes", fr: "Sports", en: "Sports", ar: "الرياضات" },
    ehGenero: { pt: "Masculino ou feminino", fr: "Masculin ou féminin", en: "Men or women", ar: "الرجال أو السيدات" },
    ehComps: { pt: "Competições", fr: "Compétitions", en: "Competitions", ar: "المسابقات" },
    ehVer: { pt: "Página completa", fr: "Page complète", en: "Full page", ar: "الصفحة الكاملة" },
    ehSemM: { pt: "Ainda não temos competições de {x} no masculino.", fr: "Pas encore de compétitions de {x} chez les hommes.", en: "No men's {x} competitions yet.", ar: "لا توجد بعد مسابقات {x} للرجال." },
    ehSemF: { pt: "Ainda não temos competições de {x} no feminino.", fr: "Pas encore de compétitions de {x} chez les femmes.", en: "No women's {x} competitions yet.", ar: "لا توجد بعد مسابقات {x} للسيدات." }
  });
  /* nome curto da competição: sem o que vem entre parênteses */
  const curto = (e, c) => compTitle(e, c).replace(/\s*\([^)]*\)\s*/g, " ").trim();
  function hubPage() {
    const gens = [["masculino", "masc", T("gMasc")], ["feminino", "fem", T("gFem")]];
    const primeiro = ESPORTES[0].id;
    const chips = ESPORTES.map((e, i) => `<a class="nt-c" role="tab" href="#${e.id}" data-eh-k="${e.id}" aria-selected="${!i}">${esc(L(e.nome))}</a>`).join("");
    const generos = gens.map(([g, , t], i) => `<a class="nt-g" role="tab" href="#${primeiro}${i ? "-feminino" : ""}" data-eh-g="${g}" aria-selected="${!i}">${esc(t)}</a>`).join("");
    const paineis = ESPORTES.flatMap((e) => gens.map(([g, api, t]) => {
      const cs = comps(e).filter((c) => generoComp(c) === api);
      const afr = cs.filter((c) => c.pais === "AFR"), nac = cs.filter((c) => c.pais !== "AFR");
      const ns = newsDe(e).filter((n) => temGenero(n, api)).slice(0, 4);
      const nome = L(e.nome);
      const lista = cs.length ? `<ul class="eh-comps">${[...afr, ...nac].map((c) => `<li><a href="${compUrl(e, c)}"><span class="n">${esc(curto(e, c))}</span><span class="o">${esc(c.pais === "AFR" ? T("gAfr") : L(paisDe(c.pais).nome))}</span></a></li>`).join("")}</ul>`
        : `<p class="eh-vazio">${esc(T(api === "fem" ? "ehSemF" : "ehSemM", { x: nome.toLocaleLowerCase(h.LOCALE[getLang()]) }))}</p>`;
      return `<section class="eh-p" id="eh-${e.id}-${g}" data-k="${e.id}" data-g="${g}" aria-labelledby="eh-h-${e.id}-${g}">
        <div class="eh-top"><div><h2 id="eh-h-${e.id}-${g}">${esc(nome)} <span>· ${esc(t)}</span></h2><p>${esc(L(e.desc))}</p></div><a class="eh-ver" href="${espUrl(e)}#${g}">${esc(T("ehVer"))} ›</a></div>
        <h3 class="eh-h">${esc(T("ehComps"))}</h3>${lista}
        ${ns.length ? `<h3 class="eh-h">${esc(T("espNews"))}</h3><div class="grid-stories">${ns.map(storyCard).join("")}</div>` : ""}
      </section>`;
    })).join("");
    return `<div class="esp-hub">
      <div class="page-head"><h1>${esc(T("moreSports"))}</h1><p>${esc(T("moreSportsDesc"))}</p></div>
      <div class="nt eh" data-eh>
        <div class="nt-cs" role="tablist" aria-label="${esc(T("ehEsportes"))}">${chips}</div>
        <div class="nt-gs" role="tablist" aria-label="${esc(T("ehGenero"))}">${generos}</div>
        <div class="eh-ps">${paineis}</div>
      </div>
      ${ad("meio")}
    </div>`;
  }
  /* "Em números" de outro esporte: nunca o quadro do futebol */
  const lados = (e) => ({ masculino: ABAS.numeros(e.id, "masculino"), feminino: ABAS.numeros(e.id, "feminino") });
  function espPage(e) {
    const corpo = {
      masculino: blocoGenero(e, GEN_API.masculino),
      feminino: blocoGenero(e, GEN_API.feminino)
    };
    return ABAS.pagina({
      cabeca: `<a class="back" href="${u("esportes")}">‹ ${esc(T("allSports"))}</a>
        <div class="page-head cor-${e.id}"><h1>${esc(L(e.nome))}</h1><p>${esc(L(e.desc))}</p></div>
        <div class="cover banner esp sp-${e.id}" aria-hidden="true"></div>`,
      classe: `camp cor-${e.id}`, corpo, lado: lados(e), ad: ad("lateral")
    });
  }
  /* página de uma competição: a aba do gênero dela traz a tabela; a outra aba lista as competições do outro gênero */
  function compPage(e, c) {
    const g = generoComp(c) === "fem" ? "feminino" : "masculino";
    const outro = g === "feminino" ? "masculino" : "feminino";
    const outras = comps(e).filter((x) => generoComp(x) === GEN_API[outro]);
    const corpo = {
      [g]: c.manual2 ? blocoManual(c) : blocoComp(c, "", "updatedT"),
      [outro]: outras.length ? `<ul class="camp-dir">${outras.map((x) => `<li><a href="${compUrl(e, x)}"><span class="pais">${esc(x.pais === "AFR" ? T("gAfr") : L(paisDe(x.pais).nome))}</span><span class="liga">${esc(x.nome)}</span></a></li>`).join("")}</ul>` : ""
    };
    return ABAS.pagina({
      cabeca: `<a class="back" href="${espUrl(e)}">‹ ${esc(L(e.nome))}</a>
        <div class="page-head"><h1>${esc(compTitle(e, c))}</h1><p>${esc(compDescM(c))}</p></div>
        <div class="cover banner esp sp-${e.id}" aria-hidden="true"></div>`,
      classe: `camp cor-${e.id}`, corpo, lado: lados(e), inicial: g, ad: ad("lateral")
    });
  }

  function emitir(emit, pages) {
    for (const k of Object.keys(SLUG_FUT)) {
      if (!temDados(FUT[k])) continue;
      pages.push(emit("competicoes/" + SLUG_FUT[k], { title: L(NOMES_FUT[k]), desc: T("compDesc", { nome: L(NOMES_FUT[k]) }), body: () => futPage(k), active: k === "chan" || k === "mundq" ? D.CATS.sel.route : FUT_FEM.includes(k) ? "feminino" : "masculino" }));
    }
    pages.push(emit("esportes", { title: T("moreSports"), desc: T("moreSportsDesc"), body: () => hubPage(), active: "esportes" }));
    for (const e of ESPORTES) {
      const idx = espIndexavel(e);
      const p = emit("esportes/" + e.id, { title: L(e.nome), desc: L(e.desc), body: () => espPage(e), active: "esportes", noindex: !idx });
      if (idx) pages.push(p);
      for (const c of comps(e)) pages.push(emit(`esportes/${e.id}/${compSlug(c)}`, { title: compTitle(e, c), desc: compDescM(c), body: () => compPage(e, c), active: generoComp(c) === "fem" ? "feminino" : "masculino" }));
    }
  }

  function linhasBusca(norm) {
    const linha = (href, titulo, extra, codigo, esp) => `<a class="row-story camp-row" href="${href}" data-q="${esc(norm(titulo + " " + extra))}">
      <h3>${esc(titulo)}</h3></a>`;
    let out = "";
    for (const e of ESPORTES) {
      out += linha(espUrl(e), L(e.nome), LANGS.map((l) => e.nome[l]).join(" "), L(e.nome).slice(0, 3).toUpperCase(), e.id);
      for (const c of comps(e)) {
        const p = paisDe(c.pais);
        out += linha(compUrl(e, c), compTitle(e, c), [c.nome, ...LANGS.map((l) => e.nome[l] + (p ? " " + p.nome[l] + " " + p.de[l] : " africa afrique"))].join(" "), c.pais === "AFR" ? "AFR" : c.pais, e.id);
      }
    }
    for (const k of Object.keys(SLUG_FUT)) if (temDados(FUT[k])) out += linha(futUrl(k), L(NOMES_FUT[k]), LANGS.map((l) => NOMES_FUT[k][l]).join(" ") + " grupos groupes groups", "CAF", "futebol");
    return out;
  }

  /* masculino ou feminino: pelo nome da competição (a API marca as femininas com Women, Féminin, Ladies...) */
  const generoComp = (x) => (x && typeof x === "object" ? (x.genero || generoComp(x.nome)) : generoNome(x));
  const generoNome = (nome) => (/\b(women|woman|ladies|girls|dames|f[ée]minin[ea]?s?)\b/i.test(nome) || /\sW$/.test(nome) ? "fem" : "masc");
  const esporteDe = (n) => (Array.isArray(n.esporte) ? n.esporte[0] : n.esporte) || "futebol";
  const generoNoticia = (n) => n.genero || (n.cat === "fem" || (n.tags || []).includes("fem") ? "fem" : "masc");
  /* genero: "misto" é a notícia que trata das provas masculina e feminina (uma maratona, por exemplo): entra nos dois */
  const temGenero = (n, g) => n.genero === "misto" || generoNoticia(n) === g;
  const FUT_FEM = ["clf", "canf"];
  const futChaves = (g) => Object.keys(SLUG_FUT).filter((k) => (FUT_FEM.includes(k) ? "fem" : "masc") === g && temDados(FUT[k]));

  /* nome de seleção como vem da API ("Angola W", "D.R. Congo") para o código do país */
  const selCode = (n) => { const c = SELECAO.get(plano(String(n || "").replace(/\s+W$/, ""))); return c ? c.code : null; };
  return { grupos, emitir, linhasBusca, futUrl, temFut: (k) => temDados(FUT[k]), ESPORTES, comps, compUrl, espUrl, paisDe, newsDe, NOMES_FUT, futChaves, generoComp, generoNoticia, temGenero, esporteDe, selCode };
};
