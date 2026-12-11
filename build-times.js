/* Página de cada time dos campeonatos nacionais.
   No topo, a situação atual (posição, números, próximos e últimos jogos, notícias); depois o elenco,
   os dados do clube e a história. Os dados vêm do robô (conteudo/ligas-auto.json, partes "ligas" e "times").
   A história de um clube é escrita pela redação em conteudo/times.js. Usado pelo build.js. */
"use strict";

module.exports = function (h) {
  const { D, CAMP, AUTO, CATS, esc, L, T, u, sectionHead, sidebar, storyCard, sorted, timeTag, fmt, fmtDay, fmtTime, tzHint, bandeira, campTitle, LOCALE, centralLiga, getLang } = h;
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
  const info = (c, t) => (t.id && TIMES[t.id]) || Object.values(TIMES).find((x) => x.pais === c.code && x.nome === t.nome) || {};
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

  function elencoHtml(elenco) {
    const grupos = [["Goalkeeper", "posG"], ["Defender", "posD"], ["Midfielder", "posM"], ["Attacker", "posA"]];
    const outros = elenco.filter((p) => !grupos.some(([k]) => k === p[3]));
    return [...grupos.map(([k, rot]) => [rot, elenco.filter((p) => p[3] === k)]), ["posX", outros]].filter(([, l]) => l.length).map(([rot, l]) => `
      <h3 class="camp-grupo">${esc(T(rot))}</h3><div class="table-wrap"><table class="elenco">
      <thead><tr><th class="num">${esc(T("thNum"))}</th><th>${esc(T("thPlayer"))}</th><th class="num">${esc(T("thAge"))}</th></tr></thead>
      <tbody>${l.map(([nome, idade, num]) => `<tr><td class="num">${esc(num ?? "")}</td><td>${esc(nome)}</td><td class="num">${esc(idade ?? "")}</td></tr>`).join("")}</tbody></table></div>`).join("");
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
    const elenco = inf.elenco || [];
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
      ${elenco.length ? `<section class="section">${sectionHead(T("tSquad"))}${elencoHtml(elenco)}<p class="note">${esc(T("tSquadNote"))}</p></section>` : ""}
      ${dados.length ? `<section class="section">${sectionHead(T("tClub"))}<dl class="ficha">${dados.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl></section>` : ""}
      ${hist ? `<section class="section">${sectionHead(T("tHist"))}<div class="prose">${L(hist.texto).map((p) => `<p>${esc(p)}</p>`).join("")}</div>
        ${hist.fontes ? `<p class="note">${esc(T("sources"))}: ${hist.fontes.map(([nome, href]) => `<a href="${href}">${esc(nome)}</a>`).join(", ")}</p>` : ""}</section>` : ""}
      ${!a.manual && !inf.elencoEm && !dados.length ? `<p class="note">${esc(T("tSoon"))}</p>` : ""}
      <p class="note">${a.manual ? `${esc(T((a.fontes || [a.fonte]).length > 1 ? "tSrcManN" : "tSrcMan", { d: quando }))} ${(a.fontes || [a.fonte]).map(([nome, href]) => `<a href="${esc(href)}">${esc(nome)}</a>`).join(", ")}` : esc(T("tSrc", { d: quando }))}</p>
    </div>${sidebar()}</div>`;
  }

  /* página entra no Google quando tem mais do que a linha da tabela: elenco, dados do clube ou história */
  function indexavel(c, t) {
    const inf = info(c, t);
    return !!((inf.elenco && inf.elenco.length) || inf.estadio || historia(c, t, inf));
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
  return { link, emitir, total, lista, escudo, timeHtml, acharLogo };
};
