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
    jShort: { pt: "J", fr: "J", en: "P", ar: "م" }
  });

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
  function tabelaHtml(grupos) {
    return grupos.map((g) => {
      const cols = COLS.filter(([i]) => g.linhas.some((r) => r[i] !== null && r[i] !== undefined && r[i] !== ""));
      return `${g.grupo ? `<h3 class="camp-grupo">${esc(grupoNome(g.grupo))}</h3>` : ""}<div class="table-wrap"><table${cols.length === COLS.length ? ' class="classif"' : ""}>
      <thead><tr><th class="num">#</th><th>${esc(T("thTeam"))}</th>${cols.map(([, k]) => th(k)).join("")}</tr></thead>
      <tbody>${g.linhas.map((r) => `<tr><td class="num">${esc(r[0])}</td><td>${nomeTime(r[1])}</td>${cols.map(([i]) => `<td class="num">${i === 7 ? `<b>${esc(r[i])}</b>` : esc(i === 6 ? fmtSg(r[i]) : r[i])}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
    }).join("");
  }
  /* cartões compactos: todos os times de cada grupo, do primeiro ao último */
  function gruposCards(grupos, link) {
    return `<div class="groups gtab">${grupos.map((g) => `<div class="group"><h3>${esc(g.grupo ? grupoNome(g.grupo) : T("campTable"))}</h3><ol>${
      g.linhas.map((r) => `<li><span class="pos">${esc(r[0])}</span><span class="tm">${nomeTime(r[1], true)}</span><span class="pj">${r[2] !== null ? esc(r[2]) + " " + esc(T("jShort")) : ""}</span><span class="pt">${r[7] !== null ? `<b>${esc(r[7])}</b> ${esc(T("ptsShort"))}` : esc(`${r[3] ?? ""}-${r[5] ?? ""}`)}</span></li>`).join("")
    }</ol></div>`).join("")}</div>${link ? `<p class="note"><a href="${link}">${esc(T("fullPage"))}</a></p>` : ""}`;
  }
  function jogosHtml(lista, feitos) {
    return lista.map((g) => `<div class="fx ${feitos ? "done" : ""}">
      <span class="teams">${nomeTime(g.c)} × ${nomeTime(g.f)}</span>
      <span class="when">${feitos ? esc(`${g.gc ?? ""}–${g.gf ?? ""}`) : timeTag(g.d, "time", fmtTime(g.d))}</span>
      <span class="comp">${timeTag(g.d, "day", fmtDay(g.d))}</span></div>`).join("");
  }
  const temDados = (c) => c && ((c.tabela && c.tabela.length) || (c.resultados && c.resultados.length) || (c.proximos && c.proximos.length));
  function blocoComp(c, cat, fonteKey) {
    const quando = c.atualizado ? fmt({ day: "numeric", month: "long", year: "numeric" }).format(new Date(c.atualizado)) : "";
    return `${c.tabela && c.tabela.length ? `<section class="section ${cat}">${sectionHead(T("groupsTitle2") + (c.temporada ? " · " + T("seasonT", { s: c.temporada }) : ""))}${tabelaHtml(c.tabela)}</section>` : ""}
      ${ad("meio")}
      ${c.resultados && c.resultados.length ? `<section class="section ${cat}">${sectionHead(T("resultsT"))}<div class="panel">${jogosHtml(c.resultados, true)}</div></section>` : ""}
      ${c.proximos && c.proximos.length ? `<section class="section ${cat}">${sectionHead(T("nextT"))}${tzHint()}<div class="panel">${jogosHtml(c.proximos, false)}</div></section>` : ""}
      <p class="note">${c.manual && (c.fontes || c.fonte) ? `${esc(T((c.fontes || [c.fonte]).length > 1 ? "campManualN" : "campManual", { d: quando }))} ${(c.fontes || [c.fonte]).map(([nome, href]) => `<a href="${esc(href)}">${esc(nome)}</a>`).join(", ")}` : esc(T(fonteKey, { d: quando }))}</p>`;
  }

  /* ---------- futebol: competições continentais ---------- */
  const futUrl = (k) => u("competicoes/" + SLUG_FUT[k]);
  function grupos(k) {
    const c = FUT[k];
    return c && c.tabela && c.tabela.length ? gruposCards(c.tabela, futUrl(k)) : null;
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
    const c = FUT[k];
    const cabeca = `<div class="page-head cat-can"><h1>${esc(L(NOMES_FUT[k]))}</h1><p>${esc(T("compDesc", { nome: L(NOMES_FUT[k]) }))}</p></div>`;
    const proprio = `<div class="cover banner cat-can sp-futebol" aria-hidden="true"></div>${blocoComp(c, "cat-can", "campUpdated")}`;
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
  const comps = (e) => Object.values((AUTO[e.id] || {}).competicoes || {}).filter(temDados);
  const paisDe = (code) => CAMP.find((c) => c.code === code);
  const compSlug = (c) => slugify(`${c.pais === "AFR" ? "africa" : (paisDe(c.pais) || { slug: c.pais }).slug}-${c.nome}-${c.apiId}`);
  const espUrl = (e) => u("esportes/" + e.id);
  const compUrl = (e, c) => u(`esportes/${e.id}/${compSlug(c)}`);
  function compTitle(e, c) {
    if (c.pais === "AFR") return T("compTitleAfr", { africano: L(e.africano), nome: c.nome });
    const p = paisDe(c.pais);
    return T("compTitleNat", { esporte: L(e.nome), esporteMin: L(e.nome).toLowerCase(), de: L(p.de), pays: L(p.nome), nome: c.nome });
  }
  const newsDe = (e) => sorted.filter((n) => n.esporte === e.id || (Array.isArray(n.esporte) && n.esporte.includes(e.id)));
  const espIndexavel = (e) => comps(e).length > 0 || newsDe(e).length > 0;

  /* competições e notícias de um esporte num gênero */
  function blocoGenero(e, g) {
    const cs = comps(e).filter((c) => generoComp(c.nome) === g);
    const afr = cs.filter((c) => c.pais === "AFR");
    const nac = cs.filter((c) => c.pais !== "AFR").sort((a, b) => L(paisDe(a.pais).nome).localeCompare(L(paisDe(b.pais).nome), h.LOCALE[getLang()]));
    const news = newsDe(e).filter((n) => temGenero(n, g)).slice(0, 6);
    if (!cs.length && !news.length) return "";
    return `${afr.map((c) => `<section class="section"><div class="section-head"><h2>${esc(c.nome)}</h2><a href="${compUrl(e, c)}">${esc(T("fullPage"))}</a></div>${c.tabela && c.tabela.length ? gruposCards(c.tabela) : `<div class="panel">${jogosHtml((c.resultados || []).slice(0, 4), true)}</div>`}</section>`).join("")}
      ${nac.length ? `<section class="section">${sectionHead(T("espNational"))}<ul class="camp-dir">${nac.map((c) => `<li><a href="${compUrl(e, c)}"><span class="pais">${esc(L(paisDe(c.pais).nome))}</span><span class="liga">${esc(c.nome)}</span></a></li>`).join("")}</ul></section>` : ""}
      ${news.length ? `<section class="section">${sectionHead(T("espNews"))}<div class="grid-stories">${news.map(storyCard).join("")}</div></section>` : ""}`;
  }
  const GEN_API = { masculino: "masc", feminino: "fem" };
  function hubPage() {
    return `<div class="layout"><div>
      <div class="page-head"><h1>${esc(T("moreSports"))}</h1><p>${esc(T("moreSportsDesc"))}</p></div>
      <ul class="camp-dir esp-dir">${ESPORTES.map((e) => {
        const n = comps(e).length;
        return `<li class="cor-${e.id}"><a href="${espUrl(e)}"><div class="cover esp sp-${e.id}" aria-hidden="true"></div><span class="pais">${esc(L(e.nome))}</span><span class="liga">${esc(n ? T("espCompsN", { n }) : L(e.desc))}</span></a></li>`;
      }).join("")}</ul>
    </div><aside class="sidebar">${ad("lateral")}</aside></div>`;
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
    const g = generoComp(c.nome) === "fem" ? "feminino" : "masculino";
    const outro = g === "feminino" ? "masculino" : "feminino";
    const outras = comps(e).filter((x) => generoComp(x.nome) === GEN_API[outro]);
    const corpo = {
      [g]: blocoComp(c, "", "updatedT"),
      [outro]: outras.length ? `<ul class="camp-dir">${outras.map((x) => `<li><a href="${compUrl(e, x)}"><span class="pais">${esc(x.pais === "AFR" ? T("gAfr") : L(paisDe(x.pais).nome))}</span><span class="liga">${esc(x.nome)}</span></a></li>`).join("")}</ul>` : ""
    };
    return ABAS.pagina({
      cabeca: `<a class="back" href="${espUrl(e)}">‹ ${esc(L(e.nome))}</a>
        <div class="page-head"><h1>${esc(compTitle(e, c))}</h1><p>${esc(T("compDesc", { nome: c.nome }))}</p></div>
        <div class="cover banner esp sp-${e.id}" aria-hidden="true"></div>`,
      classe: `camp cor-${e.id}`, corpo, lado: lados(e), inicial: g, ad: ad("lateral")
    });
  }

  function emitir(emit, pages) {
    for (const k of Object.keys(SLUG_FUT)) {
      if (!temDados(FUT[k])) continue;
      pages.push(emit("competicoes/" + SLUG_FUT[k], { title: L(NOMES_FUT[k]), desc: T("compDesc", { nome: L(NOMES_FUT[k]) }), body: () => futPage(k), active: FUT_FEM.includes(k) ? "feminino" : "masculino" }));
    }
    pages.push(emit("esportes", { title: T("moreSports"), desc: T("moreSportsDesc"), body: () => hubPage(), active: "esportes" }));
    for (const e of ESPORTES) {
      const idx = espIndexavel(e);
      const p = emit("esportes/" + e.id, { title: L(e.nome), desc: L(e.desc), body: () => espPage(e), active: "esportes", noindex: !idx });
      if (idx) pages.push(p);
      for (const c of comps(e)) pages.push(emit(`esportes/${e.id}/${compSlug(c)}`, { title: compTitle(e, c), desc: T("compDesc", { nome: c.nome }), body: () => compPage(e, c), active: generoComp(c.nome) === "fem" ? "feminino" : "masculino" }));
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
  const generoComp = (nome) => (/\b(women|woman|ladies|girls|dames|f[ée]minin[ea]?s?)\b/i.test(nome) || /\sW$/.test(nome) ? "fem" : "masc");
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
