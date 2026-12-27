/* Página de cada time dos campeonatos nacionais.
   No topo, a situação atual (posição, números, próximos e últimos jogos, notícias); depois o elenco,
   os dados do clube e a história. Os dados vêm do robô (conteudo/ligas-auto.json, partes "ligas" e "times").
   A história de um clube é escrita pela redação em conteudo/times.js. Usado pelo build.js. */
"use strict";

module.exports = function (h) {
  const { D, CAMP, AUTO, CATS, esc, L, T, u, sectionHead, sidebar, storyCard, sorted, timeTag, fmt, fmtDay, fmtTime, tzHint, bandeira, campTitle, LOCALE, centralLiga, getLang, ad, linhasLiga } = h;
  let LH = {};
  try { LH = require("./conteudo/ligas-historia.js").ligas || {}; } catch (e) { /* sem dados das ligas */ }
  let HIST = {};
  try { HIST = require("./conteudo/times.js"); } catch (e) { /* nenhuma história escrita ainda */ }
  const TIMES = AUTO.times || {};

  Object.assign(D.UI, {
    tTitle: { pt: "{nome}: elenco, jogos e classificação", fr: "{nome} : effectif, matchs et classement", en: "{nome}: squad, results and table", ar: "{nome}: التشكيلة والمباريات والترتيب" },
    tDesc: { pt: "Tudo sobre {nome} ({liga}, {pais}): posição na tabela, jogos, notícias, elenco e dados do clube.", fr: "Tout sur {nome} ({liga}, {pais}) : classement, matchs, actualité, effectif et fiche du club.", en: "All about {nome} ({liga}, {pais}): table position, results, news, squad and club facts.", ar: "كل شيء عن {nome} ({liga}، {pais}): الترتيب والمباريات والأخبار والتشكيلة ومعلومات النادي." },
    tNow: { pt: "Temporada {s}", fr: "Saison {s}", en: "{s} season", ar: "موسم {s}" },
    tNowEnd: { pt: "Como terminou a temporada {s}", fr: "Bilan de la saison {s}", en: "How the {s} season ended", ar: "حصيلة موسم {s}" },
    tPos: { pt: "Posição", fr: "Classement", en: "Position", ar: "المركز" },
    tPts: { pt: "Pontos", fr: "Points", en: "Points", ar: "النقاط" },
    tPlayed: { pt: "Jogos", fr: "Matchs", en: "Played", ar: "المباريات" },
    tWon: { pt: "Vitórias", fr: "Victoires", en: "Won", ar: "الفوز" },
    tDrawn: { pt: "Empates", fr: "Nuls", en: "Drawn", ar: "التعادل" },
    tLost: { pt: "Derrotas", fr: "Défaites", en: "Lost", ar: "الخسارة" },
    tGD: { pt: "Saldo de gols", fr: "Différence", en: "Goal diff.", ar: "فارق الأهداف" },
    tOf: { pt: "de {n}", fr: "sur {n}", en: "of {n}", ar: "من {n}" },
    tLast: { pt: "Últimos jogos", fr: "Derniers matchs", en: "Recent results", ar: "آخر المباريات" },
    tRes: { pt: "V|E|D", fr: "V|N|D", en: "W|D|L", ar: "ف|ت|خ" },
    tSquad: { pt: "Elenco", fr: "Effectif", en: "Squad", ar: "التشكيلة" },
    tSquadNote: { pt: "Elenco atual segundo a API-Football.", fr: "Effectif actuel selon API-Football.", en: "Current squad according to API-Football.", ar: "التشكيلة الحالية بحسب API-Football." },
    tSoon: { pt: "O elenco e os dados do clube estão sendo carregados e aparecem aqui nos próximos dias.", fr: "L'effectif et la fiche du club sont en cours de chargement et apparaîtront ici dans les prochains jours.", en: "The squad and club facts are being loaded and will appear here in the coming days.", ar: "يجري تحميل التشكيلة ومعلومات النادي وستظهر هنا خلال الأيام المقبلة." },
    posG: { pt: "Goleiros", fr: "Gardiens", en: "Goalkeepers", ar: "حراس المرمى" },
    posD: { pt: "Defensores", fr: "Défenseurs", en: "Defenders", ar: "المدافعون" },
    posM: { pt: "Meio-campistas", fr: "Milieux", en: "Midfielders", ar: "لاعبو الوسط" },
    posA: { pt: "Atacantes", fr: "Attaquants", en: "Forwards", ar: "المهاجمون" },
    posX: { pt: "Outros", fr: "Autres", en: "Others", ar: "آخرون" },
    thNum: { pt: "Nº", fr: "N°", en: "No.", ar: "رقم" },
    thPlayer: { pt: "Jogador", fr: "Joueur", en: "Player", ar: "اللاعب" },
    thAge: { pt: "Idade", fr: "Âge", en: "Age", ar: "العمر" },
    thNat: { pt: "País", fr: "Pays", en: "Country", ar: "البلد" },
    tnPos: { pt: "colocação na {liga}, entre {n} clubes", fr: "place en {liga}, sur {n} clubs", en: "place in the {liga}, out of {n} clubs", ar: "المركز في {liga} من أصل {n} ناديًا" },
    tnPosG: { pt: "colocação em {g}, entre {n} clubes", fr: "place en {g}, sur {n} clubs", en: "place in {g}, out of {n} clubs", ar: "المركز في {g} من أصل {n} ناديًا" },
    tnAprov: { pt: "dos pontos possíveis: {p} pontos em {j} jogos", fr: "des points possibles : {p} points en {j} matchs", en: "of available points: {p} points from {j} games", ar: "من النقاط الممكنة: {p} نقطة من {j} مباريات" },
    tnFrente: { pt: "pontos à frente do 2º colocado, {x}", fr: "points d'avance sur le 2e, {x}", en: "points clear of second-placed {x}", ar: "نقاط أمام صاحب المركز الثاني، {x}" },
    tnAtras: { pt: "pontos atrás do líder, {x}", fr: "points de retard sur le leader, {x}", en: "points behind the leader, {x}", ar: "نقاط خلف المتصدر، {x}" },
    tnFrente1: { pt: "ponto à frente do 2º colocado, {x}", fr: "point d'avance sur le 2e, {x}", en: "point clear of second-placed {x}", ar: "نقطة أمام صاحب المركز الثاني، {x}" },
    tnAtras1: { pt: "ponto atrás do líder, {x}", fr: "point de retard sur le leader, {x}", en: "point behind the leader, {x}", ar: "نقطة خلف المتصدر، {x}" },
    tnMaiorE: { pt: "{n}, empatado com {x} como maior campeão do país", fr: "{n}, à égalité avec {x} comme club le plus titré du pays", en: "{n}, level with {x} as the country's most successful club", ar: "{n}، بالتساوي مع {x} كأكثر الأندية تتويجًا في البلاد" },
    tnGM: { pt: "gols marcados na temporada", fr: "buts marqués cette saison", en: "goals scored this season", ar: "أهداف مسجلة هذا الموسم" },
    tnGS: { pt: "gols sofridos na temporada", fr: "buts encaissés cette saison", en: "goals conceded this season", ar: "أهداف مستقبلة هذا الموسم" },
    tnInv: { pt: "jogos seguidos sem perder", fr: "matchs de suite sans défaite", en: "games in a row without defeat", ar: "مباريات متتالية دون خسارة" },
    tnCampeao: { pt: "Campeão nacional", fr: "Champion national", en: "National champion", ar: "بطل الدوري" },
    tnTemp: { pt: "temporada {s}", fr: "saison {s}", en: "{s} season", ar: "موسم {s}" },
    tnMaior: { pt: "Títulos nacionais", fr: "Titres nationaux", en: "National titles", ar: "ألقاب الدوري" },
    tnMaiorN: { pt: "{n}, o maior campeão do país", fr: "{n}, le club le plus titré du pays", en: "{n}, the most of any club in the country", ar: "{n}، وهو الأكثر تتويجًا في البلاد" },
    tnCopa: { pt: "campeão em {s}", fr: "vainqueur en {s}", en: "winner in {s}", ar: "البطل في {s}" },
    tnArt: { pt: "Artilheiro da temporada {s}", fr: "Meilleur buteur de la saison {s}", en: "Top scorer, {s} season", ar: "هداف موسم {s}" },
    tnGols: { pt: "{x}, {n} gols", fr: "{x}, {n} buts", en: "{x}, {n} goals", ar: "{x}، {n} أهداف" },
    tnNota: { pt: "Números do time calculados com a classificação e os jogos desta página.", fr: "Chiffres de l'équipe calculés à partir du classement et des matchs de cette page.", en: "Team figures worked out from the table and results on this page.", ar: "أرقام الفريق محسوبة من الترتيب والمباريات في هذه الصفحة." },
    posTodos: { pt: "Equipe completa", fr: "Effectif complet", en: "Full squad", ar: "التشكيلة كاملة" },
    tSquadNoteW: { pt: "Elenco da lista do clube na Wikipedia, conferido jogador por jogador com o Sofascore em {d}. Idade pela data de nascimento do Wikidata, quando bate com a do Sofascore.", fr: "Effectif tiré de la liste du club sur Wikipédia, vérifié joueur par joueur avec Sofascore le {d}. Âge d'après la date de naissance de Wikidata, quand elle concorde avec celle de Sofascore.", en: "Squad from the club's Wikipedia list, checked player by player against Sofascore on {d}. Age from the Wikidata date of birth, when it matches Sofascore's.", ar: "التشكيلة من قائمة النادي في ويكيبيديا، وتم التحقق منها لاعبًا لاعبًا مع سوفاسكور في {d}. العمر حسب تاريخ الميلاد في ويكي بيانات عندما يتطابق مع سوفاسكور." },
    tSquadNoteG: { pt: "Elenco conferido em {d}: só entram os jogadores que estão no Global Sports Archive e na Sofascore. Posição, idade, país e número aparecem quando as duas fontes dão o mesmo. Estatísticas no campeonato nacional desta temporada; o traço indica número diferente entre as fontes.", fr: "Effectif vérifié le {d} : seuls figurent les joueurs présents sur Global Sports Archive et sur Sofascore. Poste, âge, pays et numéro apparaissent quand les deux sources concordent. Statistiques en championnat national cette saison ; le tiret signale un chiffre différent selon les sources.", en: "Squad checked on {d}: only players listed by both Global Sports Archive and Sofascore are included. Position, age, country and number appear when both sources agree. Statistics are for this season's domestic league; a dash means the sources give different numbers.", ar: "تم التحقق من التشكيلة في {d}: لا يظهر إلا اللاعبون الموجودون في Global Sports Archive وفي سوفاسكور. ويظهر المركز والعمر والبلد والرقم عندما يتفق المصدران. الإحصاءات في الدوري المحلي هذا الموسم، والشرطة تعني أن الرقم يختلف بين المصدرين." },
    stJ: { pt: "J", fr: "MJ", en: "MP", ar: "م" },
    stJt: { pt: "Jogos", fr: "Matchs joués", en: "Matches played", ar: "المباريات" },
    stG: { pt: "G", fr: "B", en: "G", ar: "أ" },
    stGt: { pt: "Gols", fr: "Buts", en: "Goals", ar: "الأهداف" },
    stA: { pt: "A", fr: "PD", en: "A", ar: "ت" },
    stAt: { pt: "Assistências", fr: "Passes décisives", en: "Assists", ar: "التمريرات الحاسمة" },
    stCAt: { pt: "Cartões amarelos", fr: "Cartons jaunes", en: "Yellow cards", ar: "البطاقات الصفراء" },
    stCVt: { pt: "Cartões vermelhos", fr: "Cartons rouges", en: "Red cards", ar: "البطاقات الحمراء" },
    tSquadNoteA: { pt: "Elenco segundo a API-Football, atualizado em {d}. Os nomes vêm abreviados na fonte.", fr: "Effectif selon API-Football, mis à jour le {d}. Les prénoms sont abrégés dans la source.", en: "Squad according to API-Football, updated {d}. First names are abbreviated in the source.", ar: "التشكيلة بحسب API-Football، حُدّثت في {d}. الأسماء الأولى مختصرة في المصدر." },
    tClub: { pt: "O clube", fr: "Le club", en: "The club", ar: "النادي" },
    tFounded: { pt: "Fundação", fr: "Fondation", en: "Founded", ar: "التأسيس" },
    tStadium: { pt: "Estádio", fr: "Stade", en: "Stadium", ar: "الملعب" },
    tCity: { pt: "Cidade", fr: "Ville", en: "City", ar: "المدينة" },
    tCap: { pt: "Capacidade", fr: "Capacité", en: "Capacity", ar: "السعة" },
    tCapN: { pt: "{n} lugares", fr: "{n} places", en: "{n} seats", ar: "{n} مقعد" },
    tHist: { pt: "História", fr: "Histoire", en: "History", ar: "التاريخ" },
    tSrc: { pt: "Dados: API-Football, atualizados em {d}.", fr: "Données : API-Football, mises à jour le {d}.", en: "Data: API-Football, updated {d}.", ar: "البيانات: API-Football، حُدّثت في {d}." },
    tSrcMan: { pt: "Dados conferidos em {d}. Fonte:", fr: "Données vérifiées le {d}. Source :", en: "Data checked {d}. Source:", ar: "تم التحقق من البيانات في {d}. المصدر:" },
    tSrcManN: { pt: "Dados conferidos em {d}. Fontes:", fr: "Données vérifiées le {d}. Sources :", en: "Data checked {d}. Sources:", ar: "تم التحقق من البيانات في {d}. المصادر:" }
  });

  const plano = (s) => String(s || "").normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
  const slug = (s) => plano(s).replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const auto = (c) => (AUTO.ligas || {})[c.code];

  /* os times de cada campeonato, tirados da classificação */
  const cache = {};
  function timesDe(c) {
    if (cache[c.code]) return cache[c.code];
    const a = auto(c), out = [];
    for (const g of (a && a.tabela) || []) for (const r of g.linhas) {
      if (!out.some((t) => t.nome === r[1])) out.push({ nome: r[1], id: r[8] || null, logo: r[9] || null, linha: r, grupo: g.grupo, total: g.linhas.length });
    }
    return (cache[c.code] = out);
  }
  const idPagina = (c, nome) => `times/${c.slug}/${slug(nome)}`;
  const temPagina = (c, nome) => timesDe(c).some((t) => t.nome === nome);
  const link = (c, nome) => (temPagina(c, nome) ? `<a class="time-link" href="${u(idPagina(c, nome))}">${esc(nome)}</a>` : esc(nome));
  const info = (c, t) => (t.id && TIMES[t.id]) || Object.values(TIMES).find((x) => x.pais === c.code && x.nome === t.nome) || TIMES[acharId(c.code, t.nome)] || {};
  /* elencos conferidos à mão (conteudo/elencos.js), por "CODIGO:nome do time" */
  let ELENCOS = {};
  try { ELENCOS = require("./conteudo/elencos.js"); } catch (e) { /* sem elencos conferidos */ }
  /* elencos conferidos no Global Sports Archive e na Sofascore, com estatísticas (conteudo/elencos-gsa.json) */
  let ELENCOS_GSA = {};
  try { ELENCOS_GSA = require("./conteudo/elencos-gsa.json"); } catch (e) { /* ainda sem eles */ }
  const historia = (c, t, inf) => HIST[inf.id] || HIST[`${c.code}:${t.nome}`] || null;

  /* ---------- escudos ----------
     O escudo vem da linha da classificação (API-Football). Quando a linha não tem, o time é procurado pelo nome entre
     os clubes do mesmo país que a API conhece: classificações da API, dados dos times e a lista de clubes de cada país
     que o robô guarda (AUTO.escudos). Nomes que não batem sozinhos ficam em conteudo/escudos.js. Sem escudo, entra um
     círculo com as iniciais do time. */
  let APELIDO = {};
  try { APELIDO = require("./conteudo/escudos.js"); } catch (e) { /* sem apelidos */ }
  /* escudos achados na Wikipédia (conteudo/escudos-wiki.js), usados antes dos da API */
  let WIKI = {};
  try { WIKI = require("./conteudo/escudos-wiki.js"); } catch (e) { /* ainda sem a lista */ }
  const logoId = (id) => `https://media.api-sports.io/football/teams/${id}.png`;
  const PREF = new Set(["fc", "as", "us", "cs", "sc", "ac", "es", "cr", "rs", "tp", "af", "sm", "co", "ofc", "afc", "cf", "cd", "ca", "js", "jsk", "club", "clube", "de", "du", "la", "le", "les", "des", "d", "l", "the", "of", "and", "et", "sporting", "sports", "sport", "football", "futebol", "athletic", "fk"]);
  const fichas = (s) => plano(s).split(/[^a-z0-9]+/).filter((w) => w && !PREF.has(w));
  const compacto = (s) => plano(s).replace(/[^a-z0-9]/g, "");
  const candCache = {};
  function candidatos(code) {
    if (candCache[code]) return candCache[code];
    const out = new Map();
    const pos = (id, nome, logo) => { if (id && nome && !out.has(`${id}|${nome}`)) out.set(`${id}|${nome}`, { id, nome, logo: logo || logoId(id) }); };
    for (const fonte of [AUTO.ligasApi || {}, AUTO.ligas || {}]) {
      for (const g of ((fonte[code] || {}).tabela) || []) for (const r of g.linhas) pos(r[8], r[1], r[9]);
    }
    for (const t of Object.values(TIMES)) if (t.pais === code) pos(t.id, t.nome, t.logo);
    for (const [id, nome] of ((AUTO.escudos || {})[code] || {}).lista || []) pos(id, nome);
    return (candCache[code] = [...out.values()]);
  }
  const achados = {};
  function acharLogo(code, nome) {
    const k = `${code}:${nome}`;
    if (k in achados) return achados[k];
    let res = null;
    const ap = APELIDO[k];
    const cands = candidatos(code);
    if (ap === null) res = null;
    else if (typeof ap === "number") res = logoId(ap);
    else {
      const alvo = ap || nome;
      const ids = (l) => [...new Set(l.map((x) => x.id))];
      const exato = cands.filter((x) => compacto(x.nome) === compacto(alvo));
      if (ids(exato).length === 1) res = exato[0].logo;
      else if (!exato.length) {
        const q = fichas(alvo);
        const sub = (a, b) => a.length && a.every((w) => b.includes(w));
        /* todas as palavras do nome procurado precisam estar no nome da API (o contrário acharia "Aigle Royal" para dois times diferentes) */
        const parecidos = q.length ? cands.filter((x) => sub(q, fichas(x.nome))) : [];
        if (ids(parecidos).length === 1) res = parecidos[0].logo;
      }
    }
    return (achados[k] = res);
  }
  /* id do time na API pelo nome, com a mesma regra do escudo; só vale se houver um único candidato */
  const idsAchados = {};
  function acharId(code, nome) {
    const k = `${code}:${nome}`;
    if (k in idsAchados) return idsAchados[k];
    let res = null;
    const ap = APELIDO[k];
    const cands = candidatos(code).filter((x) => TIMES[x.id]);
    const ids = (l) => [...new Set(l.map((x) => x.id))];
    if (typeof ap === "number") res = ap;
    else if (ap !== null) {
      const alvo = ap || nome;
      const exato = cands.filter((x) => compacto(x.nome) === compacto(alvo));
      if (ids(exato).length === 1) res = exato[0].id;
      else if (!exato.length) {
        const q = fichas(alvo);
        const parecidos = q.length ? cands.filter((x) => q.every((w) => fichas(x.nome).includes(w))) : [];
        if (ids(parecidos).length === 1) res = parecidos[0].id;
      }
    }
    return (idsAchados[k] = res);
  }
  /* logo de um time: o da linha da tabela ou o achado pelo nome */
  const logoDe = (code, nome, logo) => logo || (code ? acharLogo(code, nome) : null);
  function iniciais(nome) {
    const w = String(nome).normalize("NFC").split(/[\s\-–'’.]+/).filter(Boolean);
    const sig = w.filter((x) => !PREF.has(plano(x)) && /\p{L}|\d/u.test(x));
    const base = sig.length ? sig : w;
    const ini = (base.length > 1 ? base[0][0] + base[1][0] : base[0] ? base[0].slice(0, 2) : "?");
    return ini.toLocaleUpperCase("fr");
  }
  const CORES = ["#1f6f5c", "#8a3b12", "#24537a", "#6b2c6f", "#7a6a12", "#2f5d1e", "#7a1f2b", "#3d4b8a", "#0f6470", "#5a4630"];
  function cor(nome) { let h = 0; for (const ch of String(nome)) h = (h * 31 + ch.codePointAt(0)) >>> 0; return CORES[h % CORES.length]; }
  /* endereços do escudo, do preferido ao reserva: Wikipédia, depois API-Football */
  const fontesEscudo = (code, nome, logo) => [...new Set([WIKI[`${code}:${nome}`], logoDe(code, nome, logo)].filter(Boolean))];
  /* se a imagem não carregar, tenta o endereço reserva; sem reserva, a imagem sai e fica o círculo com as iniciais */
  const ERRO = "if(this.dataset.alt){this.src=this.dataset.alt;this.removeAttribute('data-alt')}else{this.remove()}";
  function escudo(code, nome, logo, tam = 20) {
    const [src, alt] = fontesEscudo(code, nome, logo);
    const img = src ? `<img src="${esc(src)}"${alt ? ` data-alt="${esc(alt)}"` : ""} alt="" width="${tam}" height="${tam}" loading="lazy" decoding="async" onload="this.parentNode.classList.add('ok')" onerror="${ERRO}">` : "";
    return `<span class="escudo-mini ini" style="background:${cor(nome)}" aria-hidden="true">${esc(iniciais(nome))}${img}</span>`;
  }
  /* escudo e nome (com link para a página do time, quando ela existe) */
  const timeHtml = (c, nome, logo) => `<span class="clube">${escudo(c.code, nome, logo)}${link(c, nome)}</span>`;

  function jogosDe(a, nome) {
    const lista = a.jogos ? a.jogos.map(([d, c, f, gc, gf]) => ({ d, c, f, gc, gf })) : (a.resultados || []);
    return lista.filter((g) => g.c === nome || g.f === nome);
  }
  function mencionaTime(n, nome) {
    const alvo = plano(nome);
    if (alvo.length < 5) return false;
    const txt = plano([L(n.title), L(n.lead)].join(" "));
    return new RegExp("(^|[^a-z0-9])" + alvo.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "([^a-z0-9]|$)").test(txt);
  }
  const numero = (n) => new Intl.NumberFormat(LOCALE[getLang()] + (getLang() === "ar" ? "-u-nu-latn" : "")).format(n);

  function jogosHtml(c, lista, nome, feitos) {
    const [V, E, Dr] = T("tRes").split("|");
    return lista.map((g) => {
      let res = "";
      if (feitos && g.gc !== null && g.gf !== null) {
        const meu = g.c === nome ? g.gc : g.gf, deles = g.c === nome ? g.gf : g.gc;
        res = meu > deles ? `<b class="res v">${V}</b>` : meu < deles ? `<b class="res d">${Dr}</b>` : `<b class="res e">${E}</b>`;
      }
      return `<div class="fx ${feitos ? "done" : ""}">
        <span class="teams">${res}${timeHtml(c, g.c)} × ${timeHtml(c, g.f)}</span>
        <span class="when">${feitos ? esc(`${g.gc ?? ""}–${g.gf ?? ""}`) : timeTag(g.d, "time", fmtTime(g.d))}</span>
        <span class="comp">${timeTag(g.d, "day", fmtDay(g.d))}</span></div>`;
    }).join("");
  }

  /* elenco: abas por posição (só CSS), número, nome, país e idade. Linhas: [nome, número, posição G|D|M|A, país, nascimento, idade] */
  const POS = { Goalkeeper: "G", Defender: "D", Midfielder: "M", Attacker: "A" };
  const PAIS_EXTRA = { "gb-eng": { pt: "Inglaterra", fr: "Angleterre", en: "England", ar: "إنجلترا" }, ps: { pt: "Palestina", fr: "Palestine", en: "Palestine", ar: "فلسطين" } };
  const nomesPais = {};
  function paisHtml(p) {
    if (!p) return "";
    const lg = getLang();
    const africa = CAMP.find((c) => c.code === p);
    if (africa) return `${bandeira(p)}<span class="pn">${esc(L(africa.nome))}</span>`;
    const nome = PAIS_EXTRA[p] ? PAIS_EXTRA[p][lg] : ((nomesPais[lg] = nomesPais[lg] || new Intl.DisplayNames([LOCALE[lg]], { type: "region" })).of(p.toUpperCase()));
    return `<img class="bandeira" src="https://flagcdn.com/w40/${p}.png" srcset="https://flagcdn.com/w80/${p}.png 2x" width="20" height="14" alt="" loading="lazy" decoding="async"><span class="pn">${esc(nome)}</span>`;
  }
  const HOJE = process.env.BUILD_DATE || new Date().toISOString().slice(0, 10);
  const idade = (nasc, alt) => {
    if (!nasc) return alt ?? "";
    const [a, m, d] = nasc.split("-").map(Number), [ha, hm, hd] = HOJE.split("-").map(Number);
    return ha - a - (hm < m || (hm === m && hd < d) ? 1 : 0);
  };
  function elencoHtml(lista) {
    const grupos = [["G", "posG"], ["D", "posD"], ["M", "posM"], ["A", "posA"], ["X", "posX"]];
    const usados = grupos.filter(([k]) => lista.some((p) => (p[2] || "X") === k));
    const ordenar = (l) => l.slice().sort((x, y) => (x[1] ?? 999) - (y[1] ?? 999) || String(x[0]).localeCompare(String(y[0])));
    const abas = [["todos", "posTodos"], ...usados.map(([k, rot]) => [k.toLowerCase(), rot])];
    const temPais = lista.some((p) => p[3]);
    const temIdade = lista.some((p) => p[4] || p[5] != null);
    const temNum = lista.some((p) => p[1] != null);
    /* estatísticas: [jogos, gols, assistências, amarelos, vermelhos]; nulo = as fontes não dão o mesmo número */
    const STC = [["stJ", "stJt"], ["stG", "stGt"], ["stA", "stAt"], ["", "stCAt", "am"], ["", "stCVt", "vm"]];
    const stIdx = [0, 1, 2, 3, 4].filter((i) => lista.some((p) => Array.isArray(p[6]) && p[6][i] !== null));
    const temSt = stIdx.length > 0;
    const cols = 1 + (temNum ? 1 : 0) + (temPais ? 1 : 0) + (temIdade ? 1 : 0) + stIdx.length;
    const stCab = stIdx.map((i) => { const [ab, tit, cor] = STC[i]; return `<th class="st">${cor ? `<span class="cartao ${cor}" role="img" aria-label="${esc(T(tit))}" title="${esc(T(tit))}"></span>` : `<abbr title="${esc(T(tit))}">${esc(T(ab))}</abbr>`}</th>`; }).join("");
    const stCel = (p) => stIdx.map((i) => `<td class="st">${Array.isArray(p[6]) ? (p[6][i] === null ? "–" : esc(p[6][i])) : ""}</td>`).join("");
    const stLeg = stIdx.map((i) => (STC[i][2] ? T(STC[i][1]).toLocaleLowerCase(LOCALE[getLang()]) : `${T(STC[i][0])} ${T(STC[i][1]).toLocaleLowerCase(LOCALE[getLang()])}`)).join(", ");
    /* linha do grupo com a célula do país separada, para o país poder sumir no celular sem desalinhar a tabela */
    const antes = (temNum ? 1 : 0) + 1, depois = cols - antes - (temPais ? 1 : 0);
    const grp = (rot) => (temPais ? `<th colspan="${antes}">${esc(T(rot))}</th><td class="pais"></td>${depois ? `<th colspan="${depois}"></th>` : ""}` : `<th colspan="${cols}">${esc(T(rot))}</th>`);
    const corpo = usados.map(([k, rot]) => `<tr class="grp p-${k}">${grp(rot)}</tr>` +
      ordenar(lista.filter((p) => (p[2] || "X") === k)).map((p) => `<tr class="p-${k}">${temNum ? `<td class="num">${esc(p[1] ?? "")}</td>` : ""}<td class="nome">${esc(p[0])}</td>${temPais ? `<td class="pais">${paisHtml(p[3])}</td>` : ""}${temIdade ? `<td class="num">${esc(idade(p[4], p[5]))}</td>` : ""}${stCel(p)}</tr>`).join("")).join("");
    return `<div class="elenco-box">${abas.map(([k], i) => `<input type="radio" name="elenco" id="el-${k}" class="f-${k}"${i ? "" : " checked"}>`).join("")}
      <div class="elenco-abas" role="presentation">${abas.map(([k, rot]) => `<label for="el-${k}">${esc(T(rot))}</label>`).join("")}</div>
      <div class="table-wrap"><table class="elenco${temSt ? " com-st" : ""}"><thead><tr>${temNum ? `<th class="num">${esc(T("thNum"))}</th>` : ""}<th>${esc(T("thPlayer"))}</th>${temPais ? `<th class="pais">${esc(T("thNat"))}</th>` : ""}${temIdade ? `<th class="num">${esc(T("thAge"))}</th>` : ""}${stCab}</tr></thead>
      <tbody>${corpo}</tbody></table></div>${temSt ? `<p class="note st-leg">${esc(stLeg)}.</p>` : ""}</div>`;
  }
  /* elenco do time: o conferido à mão, se houver; senão o da API-Football */
  function elencoDe(c, t, inf) {
    const gs = ELENCOS_GSA[`${c.code}:${t.nome}`];
    if (gs) return { lista: gs.jogadores, nota: T("tSquadNoteG", { d: fmt({ day: "numeric", month: "long", year: "numeric" }).format(new Date(gs.conferido + "T12:00:00Z")) }), fontes: gs.fontes };
    const w = ELENCOS[`${c.code}:${t.nome}`];
    if (w) return { lista: w.jogadores, nota: T("tSquadNoteW", { d: fmt({ day: "numeric", month: "long", year: "numeric" }).format(new Date(w.conferido)) }), fontes: w.fontes };
    if (!inf.elenco || !inf.elenco.length) return null;
    /* a idade que a API manda está um ano abaixo da real na maioria dos jogadores conferidos (12/12/2026): fica de fora */
    const lista = inf.elenco.map(([nome, , num, pos]) => [nome, num, POS[pos] || "X", null, null, null]);
    return { lista, nota: T("tSquadNoteA", { d: fmt({ day: "numeric", month: "long", year: "numeric" }).format(new Date(inf.elencoEm)) }) };
  }

  /* quadro "Em números" da página do time: números do time na temporada, o que o clube tem no quadro da liga
     (último campeão, maior campeão, copa, artilheiro) e, embaixo, o quadro do campeonato */
  const ordinal = (n) => ({ pt: `${n}º`, fr: n === 1 ? "1er" : `${n}e`, en: n + (n % 10 === 1 && n % 100 !== 11 ? "st" : n % 10 === 2 && n % 100 !== 12 ? "nd" : n % 10 === 3 && n % 100 !== 13 ? "rd" : "th"), ar: `${n}` })[getLang()];
  const mesmoClube = (a, b) => compacto(a) === compacto(b) || (() => { const x = fichas(a), y = fichas(b); return x.length && y.length && (x.every((w) => y.includes(w)) || y.every((w) => x.includes(w))); })();
  function quadroTime(c, t, a) {
    const r = t.linha, liga = a.apiNome || c.liga;
    const item = (num, rot) => `<li><b>${esc(num)}</b><span>${esc(rot)}</span></li>`;
    const itens = [];
    itens.push(item(ordinal(r[0]), t.grupo ? T("tnPosG", { g: t.grupo, n: t.total }) : T("tnPos", { liga, n: t.total })));
    if (r[2] > 0) itens.push(item(`${Math.round((r[7] / (3 * r[2])) * 100)}%`, T("tnAprov", { p: r[7], j: r[2] })));
    const grupo = ((a.tabela || []).find((g) => g.linhas.some((l) => l[1] === t.nome)) || {}).linhas || [];
    if (grupo.length > 1 && !a.anterior) {
      if (r[0] === 1 && grupo[1] && r[7] > grupo[1][7]) { const d = r[7] - grupo[1][7]; itens.push(item(d, T(d === 1 ? "tnFrente1" : "tnFrente", { x: grupo[1][1] }))); }
      else if (r[0] > 1 && grupo[0][7] > r[7]) { const d = grupo[0][7] - r[7]; itens.push(item(d, T(d === 1 ? "tnAtras1" : "tnAtras", { x: grupo[0][1] }))); }
    }
    /* gols e sequência só quando a lista de jogos está completa e fecha com o saldo da tabela */
    const feitos = jogosDe(a, t.nome).filter((g) => g.gc != null && g.gf != null).sort((x, y) => String(y.d).localeCompare(String(x.d)));
    if (feitos.length && feitos.length === r[2]) {
      const gm = feitos.reduce((s, g) => s + (g.c === t.nome ? g.gc : g.gf), 0), gs = feitos.reduce((s, g) => s + (g.c === t.nome ? g.gf : g.gc), 0);
      if (gm - gs === r[6]) {
        itens.push(item(gm, T("tnGM")), item(gs, T("tnGS")));
        let inv = 0;
        for (const g of feitos) { const meu = g.c === t.nome ? g.gc : g.gf, deles = g.c === t.nome ? g.gf : g.gc; if (meu < deles) break; inv++; }
        if (inv >= 3) itens.push(item(inv, T("tnInv")));
      }
    }
    const f = LH[c.code] || {}, clube = [];
    if (f.campeao && mesmoClube(f.campeao[0], t.nome)) clube.push([T("tnCampeao"), esc(T("tnTemp", { s: f.campeao[1] }))]);
    if (f.maior && f.maior[1] != null && f.maior[0].some((x) => mesmoClube(x, t.nome))) {
      const outros = f.maior[0].filter((x) => !mesmoClube(x, t.nome));
      clube.push([T("tnMaior"), esc(outros.length ? T("tnMaiorE", { n: f.maior[1], x: outros.join(", ") }) : T("tnMaiorN", { n: f.maior[1] }))]);
    }
    if (f.copa && mesmoClube(f.copa[1], t.nome)) clube.push([f.copa[0] || T("lCopa"), esc(T("tnCopa", { s: f.copa[2] }))]);
    if (f.art) for (const [j, cl, n] of f.art.slice(1)) if (mesmoClube(cl, t.nome)) clube.push([T("tnArt", { s: f.art[0] }), esc(T("tnGols", { x: j, n }))]);
    const ligaHtml = linhasLiga ? linhasLiga(c) : "";
    return `<aside class="sidebar"><section class="panel fatos liga time" aria-labelledby="fatos-h"><h2 id="fatos-h">${esc(T("fTitulo"))}</h2>
      <p class="liga-nome">${escudo(c.code, t.nome, t.logo)}${esc(t.nome)}</p>${a.temporada ? `<p class="note">${esc(T(a.anterior ? "tNowEnd" : "tNow", { s: a.temporada }))}</p>` : ""}<ul>${itens.join("")}</ul>
      ${clube.length ? `<dl>${clube.map(([dt, dd]) => `<div><dt>${esc(dt)}</dt><dd>${dd}</dd></div>`).join("")}</dl>` : ""}
      <p class="note">${esc(T("tnNota"))}</p>
      ${ligaHtml ? `<p class="liga-nome sub">${bandeira(c.code)}${esc(liga)}</p>${ligaHtml}` : ""}</section>${ad ? ad("lateral") : ""}</aside>`;
  }

  function pagina(c, t) {
    const a = auto(c);
    const inf = info(c, t);
    const r = t.linha;
    const hist = historia(c, t, inf);
    const jogos = jogosDe(a, t.nome);
    const prox = (a.proximos || []).filter((g) => g.c === t.nome || g.f === t.nome);
    const logo = t.logo || inf.logo || acharLogo(c.code, t.nome);
    const [logoSrc, logoAlt] = fontesEscudo(c.code, t.nome, logo);
    const quando = a.atualizado ? fmt({ day: "numeric", month: "long", year: "numeric" }).format(new Date(a.atualizado)) : "";
    const caixa = (rot, val, extra) => `<div class="stat"><span class="v">${esc(val)}</span><span class="k">${esc(rot)}${extra ? ` <small>${esc(extra)}</small>` : ""}</span></div>`;
    const dados = [
      inf.fundado && [T("tFounded"), String(inf.fundado)],
      inf.estadio && [T("tStadium"), inf.estadio],
      inf.cidade && [T("tCity"), inf.cidade],
      inf.capacidade && [T("tCap"), T("tCapN", { n: numero(inf.capacidade) })]
    ].filter(Boolean);
    const el = elencoDe(c, t, inf);
    return `<div class="layout"><div class="article camp time">
      <a class="back" href="${u("campeonatos/" + c.slug)}">‹ ${esc(campTitle(c))}</a>
      <div class="time-head">${logoSrc ? `<img class="escudo" src="${esc(logoSrc)}"${logoAlt ? ` data-alt="${esc(logoAlt)}"` : ""} alt="" width="72" height="72" loading="lazy" decoding="async" onerror="${ERRO}">` : ""}
        <div><h1>${esc(t.nome)}</h1><p>${bandeira(c.code)}${esc(a.apiNome || c.liga)} · ${esc(L(c.nome))}</p></div></div>
      ${a.anterior ? `<p class="note camp-old">${esc(T("campOld", { s: a.temporada }))}</p>` : ""}
      <section class="section">${sectionHead(a.anterior ? T("tNowEnd", { s: a.temporada }) : T("tNow", { s: a.temporada }))}
        <div class="stats">${caixa(T("tPos"), r[0], t.grupo ? t.grupo : T("tOf", { n: t.total }))}${caixa(T("tPts"), r[7])}${caixa(T("tPlayed"), r[2])}${caixa(T("tWon"), r[3])}${caixa(T("tDrawn"), r[4])}${caixa(T("tLost"), r[5])}${caixa(T("tGD"), r[6] > 0 ? "+" + r[6] : r[6])}</div>
        <p class="note"><a href="${u("campeonatos/" + c.slug)}">${esc(T("campTable"))} · ${esc(a.apiNome || c.liga)}</a></p></section>
      ${prox.length ? `<section class="section">${sectionHead(T("campNext"))}${tzHint()}<div class="panel">${jogosHtml(c, prox, t.nome, false)}</div></section>` : ""}
      ${jogos.length ? `<section class="section">${sectionHead(T("tLast"))}<div class="panel">${jogosHtml(c, jogos.slice(0, 10), t.nome, true)}</div></section>` : ""}
      ${el ? `<section class="section" id="elenco">${sectionHead(T("tSquad"))}${elencoHtml(el.lista)}<p class="note">${esc(el.nota)}${el.fontes ? ` ${el.fontes.map(([n, h]) => `<a href="${esc(h)}">${esc(n)}</a>`).join(", ")}` : ""}</p></section>` : ""}
      ${dados.length ? `<section class="section">${sectionHead(T("tClub"))}<dl class="ficha">${dados.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl></section>` : ""}
      ${hist ? `<section class="section">${sectionHead(T("tHist"))}<div class="prose">${L(hist.texto).map((p) => `<p>${esc(p)}</p>`).join("")}</div>
        ${hist.fontes ? `<p class="note">${esc(T("sources"))}: ${hist.fontes.map(([nome, href]) => `<a href="${href}">${esc(nome)}</a>`).join(", ")}</p>` : ""}</section>` : ""}
      ${!a.manual && !inf.elencoEm && !dados.length ? `<p class="note">${esc(T("tSoon"))}</p>` : ""}
      <p class="note">${a.manual ? `${esc(T((a.fontes || [a.fonte]).length > 1 ? "tSrcManN" : "tSrcMan", { d: quando }))} ${(a.fontes || [a.fonte]).map(([nome, href]) => `<a href="${esc(href)}">${esc(nome)}</a>`).join(", ")}` : esc(T("tSrc", { d: quando }))}</p>
    </div>${quadroTime(c, t, a)}</div>`;
  }

  /* página entra no Google quando tem mais do que a linha da tabela: elenco, dados do clube ou história */
  function indexavel(c, t) {
    const inf = info(c, t);
    return !!((inf.elenco && inf.elenco.length) || ELENCOS_GSA[`${c.code}:${t.nome}`] || ELENCOS[`${c.code}:${t.nome}`] || inf.estadio || historia(c, t, inf));
  }

  function emitir(emit, pages) {
    for (const c of CAMP) {
      const a = auto(c);
      for (const t of timesDe(c)) {
        const p = emit(idPagina(c, t.nome), {
          title: T("tTitle", { nome: t.nome }), desc: T("tDesc", { nome: t.nome, liga: (a && a.apiNome) || c.liga, pais: L(c.nome) }),
          body: () => pagina(c, t), active: CATS.ligas.route, noindex: !indexavel(c, t), central: centralLiga ? () => centralLiga(c) : undefined
        });
        if (indexavel(c, t)) pages.push(p);
      }
    }
  }

  const total = () => CAMP.reduce((n, c) => n + timesDe(c).length, 0);
  /* os times de um campeonato com página própria, para a página do país (build-paises.js) */
  const lista = (c) => timesDe(c).map((t) => ({ nome: t.nome, href: u(idPagina(c, t.nome)), logo: t.logo, escudo: escudo(c.code, t.nome, t.logo) }));
  /* elencos de todos os times de um campeonato, na ordem da tabela (aba Jogadores da página do campeonato) */
  function elencosLiga(c) {
    const out = [];
    for (const t of timesDe(c)) {
      const el = elencoDe(c, t, info(c, t));
      if (el && el.lista.length) out.push({ nome: t.nome, logo: t.logo, href: u(idPagina(c, t.nome)), manual: !!ELENCOS[`${c.code}:${t.nome}`], ...el });
    }
    return out;
  }
  return { link, emitir, total, lista, escudo, timeHtml, acharLogo, elencosLiga, paisHtml, idade };
};
