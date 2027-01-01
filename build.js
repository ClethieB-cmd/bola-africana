#!/usr/bin/env node
/* Gera o site estático na pasta _site/ (uma página de verdade para cada seção, matéria e idioma).
   Uso:  node build.js            → versão para publicar
         node build.js --preview  → mostra caixas "Publicidade" onde os anúncios vão aparecer */
"use strict";
const fs = require("fs");
const path = require("path");
const cfg = require("./config.js");
const D = require("./conteudo/dados.js");
const NEWS = require("./conteudo/noticias.js");
const X = require("./conteudo/textos-extra.js");
const CAMP = require("./conteudo/campeonatos.js");
let AUTO = { ligas: {} };
try { AUTO = JSON.parse(fs.readFileSync(path.join(__dirname, "conteudo", "ligas-auto.json"), "utf8")); } catch (e) { /* ainda sem dados automáticos */ }
/* campeonatos preenchidos à mão (conteudo/ligas-manuais.js). Entram quando a API não tem o campeonato ou, se marcados
   com "atual", quando a API só tem uma temporada mais antiga; jogos marcados para dias que já passaram saem da lista */
AUTO.ligas = AUTO.ligas || {};
/* as tabelas da API antes da troca pelas manuais: servem para achar o escudo dos times pelo nome */
AUTO.ligasApi = { ...AUTO.ligas };
{
  const hoje = process.env.BUILD_DATE || new Date().toISOString().slice(0, 10);
  for (const [k, v] of Object.entries(require("./conteudo/ligas-manuais.js"))) {
    const api = AUTO.ligas[k];
    if (api && !(v.atual && (!api.ano || api.ano < v.ano))) continue;
    AUTO.ligas[k] = { ...v, proximos: (v.proximos || []).filter((g) => String(g.d).slice(0, 10) >= hoje) };
  }
}

const PREVIEW = process.argv.includes("--preview");
const OUT = path.join(__dirname, "_site");
Object.assign(D.UI, X.UI);
const { L, T, C, CATS } = D;
const LANGS = ["pt", "fr", "en", "ar"];
const LOCALE = D.LANGS;
const OG_LOCALE = { pt: "pt_BR", fr: "fr_FR", en: "en_GB", ar: "ar_AR" };
const PREFIX = { pt: "", fr: "fr/", en: "en/", ar: "ar/" };
const EXTRA_UI = {
  updated: { pt: "Atualizado em {d}", fr: "Mis à jour le {d}", en: "Updated {d}" },
  emailSoon: { pt: "O e-mail de contato será publicado em breve.", fr: "L'adresse e-mail de contact sera publiée prochainement.", en: "A contact email will be published soon.", ar: "سيُنشر البريد الإلكتروني للتواصل قريبًا." },
  homeTag: { pt: "Notícias do esporte africano", fr: "L'actualité du sport africain", en: "African sports news", ar: "أخبار الرياضة الأفريقية" },
  /* subtítulo da marca, à direita do logotipo: o site cobre todos os esportes, não só o futebol. O nome Bola Africana
     não se traduz; só o subtítulo */
  slogan: { pt: "Todo o esporte africano", fr: "Tout le sport africain", en: "All African sport", ar: "كل الرياضة الإفريقية" },
  skip: { pt: "Pular para o conteúdo", fr: "Aller au contenu", en: "Skip to content" },
  footNav: { pt: "Institucional", fr: "Informations", en: "Information", ar: "عن الموقع" },
  footSports: { pt: "Esportes", fr: "Sports", en: "Sports", ar: "الرياضات" },
  newsOf: { pt: "Notícias · {x}", fr: "Actualités · {x}", en: "News · {x}", ar: "الأخبار · {x}" },
  newsPageDesc: { pt: "Todas as notícias do site, competição por competição, da mais nova para a mais antiga.", fr: "Toute l'actualité du site, compétition par compétition, de la plus récente à la plus ancienne.", en: "Every story on the site, competition by competition, newest first.", ar: "جميع أخبار الموقع، بطولة بطولة، من الأحدث إلى الأقدم." },
  latestNews: { pt: "Últimas notícias", fr: "Dernières actualités", en: "Latest news", ar: "آخر الأخبار" },
  moreNews: { pt: "Mais notícias", fr: "Plus d'actualités", en: "More news", ar: "مزيد من الأخبار" },
  footServ: { pt: "Jogos e tabelas", fr: "Matchs et classements", en: "Fixtures and tables", ar: "المباريات والجداول" },
  noGames: { pt: "Os próximos jogos entram aqui assim que forem marcados.", fr: "Les prochains matchs apparaîtront ici dès qu'ils seront programmés.", en: "Upcoming games will appear here as soon as they are scheduled.", ar: "ستظهر المباريات المقبلة هنا فور تحديد مواعيدها." }
};
Object.assign(D.UI, EXTRA_UI);
const CAMP_UI = {
  campTitle: { pt: "Campeonato {de}: {liga}", fr: "Championnat {de} : {liga}", en: "{de} league: {liga}" },
  campDesc: { pt: "Classificação, resultados, próximos jogos e notícias do campeonato {de} ({liga}).", fr: "Classement, résultats, prochains matchs et actualité du championnat {de} ({liga}).", en: "Table, results, fixtures and news from the {de} league ({liga})." },
  campDir: { pt: "Os 54 campeonatos nacionais", fr: "Les 54 championnats nationaux", en: "All 54 national leagues" },
  campDirNote: { pt: "Escolha o país para ver a classificação, os resultados e os próximos jogos.", fr: "Choisissez un pays pour voir le classement, les résultats et les prochains matchs.", en: "Pick a country to see the table, results and upcoming fixtures." },
  campHasData: { pt: "com tabela", fr: "avec classement", en: "with table" },
  campAll: { pt: "Todos os campeonatos", fr: "Tous les championnats", en: "All leagues" },
  campTable: { pt: "Classificação", fr: "Classement", en: "Table" },
  campResults: { pt: "Últimos resultados", fr: "Derniers résultats", en: "Latest results" },
  campNext: { pt: "Próximos jogos", fr: "Prochains matchs", en: "Upcoming fixtures" },
  campNews: { pt: "Notícias", fr: "Actualité", en: "News" },
  campSeason: { pt: "Temporada {s}", fr: "Saison {s}", en: "{s} season", ar: "موسم {s}" },
  campFinal: { pt: "Classificação final · Temporada {s}", fr: "Classement final · Saison {s}", en: "Final table · {s} season", ar: "الترتيب النهائي · موسم {s}" },
  campResultsOld: { pt: "Últimos jogos da temporada {s}", fr: "Derniers matchs de la saison {s}", en: "Last games of the {s} season", ar: "آخر مباريات موسم {s}" },
  campOld: { pt: "Estes são os números da temporada {s}, já encerrada. A temporada atual entra aqui assim que os dados estiverem disponíveis.", fr: "Ce sont les chiffres de la saison {s}, terminée. La saison en cours apparaîtra ici dès que les données seront disponibles.", en: "These are the figures from the completed {s} season. The current season will appear here as soon as the data is available.", ar: "هذه أرقام موسم {s} المنتهي. سيظهر الموسم الحالي هنا فور توفر بياناته." },
  campUpdated: { pt: "Dados atualizados em {d}. Fonte: API-Football.", fr: "Données mises à jour le {d}. Source : API-Football.", en: "Data updated {d}. Source: API-Football." },
  campManual: { pt: "Dados conferidos em {d}. Fonte:", fr: "Données vérifiées le {d}. Source :", en: "Data checked {d}. Source:", ar: "تم التحقق من البيانات في {d}. المصدر:" },
  campManualN: { pt: "Dados conferidos em {d}. Fontes:", fr: "Données vérifiées le {d}. Sources :", en: "Data checked {d}. Sources:", ar: "تم التحقق من البيانات في {d}. المصادر:" },
  campNoData: { pt: "Ainda não temos a classificação nem os resultados deste campeonato.", fr: "Nous n'avons pas encore le classement ni les résultats de ce championnat.", en: "We don't have the table or results for this league yet." },
  thClub: { pt: "Clube", fr: "Club", en: "Club" },
  thP: { pt: "J|Jogos", fr: "J|Joués", en: "P|Played" },
  thW: { pt: "V|Vitórias", fr: "G|Gagnés", en: "W|Won" },
  thD: { pt: "E|Empates", fr: "N|Nuls", en: "D|Drawn" },
  thL: { pt: "D|Derrotas", fr: "P|Perdus", en: "L|Lost" },
  thGD: { pt: "SG|Saldo de gols", fr: "Diff.|Différence de buts", en: "GD|Goal difference" },
  thPts: { pt: "Pts|Pontos", fr: "Pts|Points", en: "Pts|Points" }
};
Object.assign(D.UI, CAMP_UI);
for (const c of CAMP) if (!D.COUNTRY[c.code]) D.COUNTRY[c.code] = c.nome;

/* data da edição: o dia em que o site foi gerado (o robô gera todo dia) */
const HOJE = process.env.BUILD_DATE || new Date().toISOString().slice(0, 10);
/* legenda das tabelas (cores das zonas e ícones dos últimos 5): build-legenda.js */
const LEG = require("./build-legenda.js");
Object.assign(D.UI, LEG.UI);
const leg = (zonas, forma) => LEG.legenda({ T, esc }, zonas, forma);
/* hora exata da geração do site (UTC); o menu mostra a data no fuso de quem lê (assets/site.js) */
const GERADO = process.env.BUILD_DATE ? HOJE + "T12:00:00Z" : new Date().toISOString().slice(0, 16) + "Z";
/* agenda: jogo com placar fica 3 dias; jogo sem placar some quando o dia dele passa (o resultado entra quando a redação atualizar) */
{
  const inicio = Date.parse(HOJE + "T00:00:00Z");
  D.FIXTURES = D.FIXTURES.filter((f) => (f.score ? Date.parse(f.at) >= inicio - 3 * 864e5 : f.at.slice(0, 10) >= HOJE))
    .map((f) => ({ ...f, today: f.at.slice(0, 10) === HOJE }));
}

/* bandeiras (imagens de domínio público servidas pela flagcdn.com, do Flagpedia) */
const ISO2 = { ALG: "dz", ANG: "ao", BEN: "bj", BOT: "bw", BFA: "bf", BDI: "bi", CMR: "cm", CPV: "cv", CTA: "cf", CHA: "td", COM: "km", CGO: "cg", COD: "cd", DJI: "dj", EGY: "eg", EQG: "gq", ERI: "er", SWZ: "sz", ETH: "et", GAB: "ga", GAM: "gm", GHA: "gh", GUI: "gn", GNB: "gw", CIV: "ci", KEN: "ke", LES: "ls", LBR: "lr", LBA: "ly", MAD: "mg", MWI: "mw", MLI: "ml", MTN: "mr", MRI: "mu", MAR: "ma", MOZ: "mz", NAM: "na", NIG: "ne", NGA: "ng", RWA: "rw", STP: "st", SEN: "sn", SEY: "sc", SLE: "sl", SOM: "so", RSA: "za", SSD: "ss", SDN: "sd", TAN: "tz", TOG: "tg", TUN: "tn", UGA: "ug", ZAM: "zm", ZIM: "zw" };
const bandeira = (code) => (ISO2[code] ? `<img class="bandeira" src="https://flagcdn.com/w40/${ISO2[code]}.png" srcset="https://flagcdn.com/w80/${ISO2[code]}.png 2x" width="20" height="14" alt="" loading="lazy" decoding="async">` : "");

let lang = "pt";
let cur = "index.html";
const setLang = (l) => { lang = l; D.setLang(l); };

/* ---------- utilidades ---------- */
const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const sorted = NEWS.slice().sort((a, b) => b.date.localeCompare(a.date));
const catName = (k) => L(CATS[k].name);
const navName = (k) => (X.NAV_SHORT[k] ? L(X.NAV_SHORT[k]) : catName(k));
const brand = () => L(X.BRAND_TITLE);

const pathOf = (id, l = lang) => PREFIX[l] + id + ".html";
const rel = (target) => "../".repeat(cur.split("/").length - 1) + target;
const u = (id, l) => rel(pathOf(id, l));
/* o endereço do CSS e do JS leva um código da versão: quando o arquivo muda, o navegador baixa o novo na hora */
const VERSAO = {};
const versao = (p) => (VERSAO[p] = VERSAO[p] || require("crypto").createHash("sha1").update(fs.readFileSync(path.join(__dirname, "assets", p))).digest("hex").slice(0, 8));
const asset = (p) => rel("assets/" + p) + "?v=" + versao(p);
const absUrl = (p) => cfg.SITE_URL.replace(/\/$/, "") + "/" + p.replace(/(^|\/)index\.html$/, "$1");

const MONTHS = {
  pt: ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"],
  fr: ["janv.", "févr.", "mars", "avr.", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc."],
  en: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
  ar: ["يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو", "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"]
};
function dateLabel(n) {
  const [y, m, d] = n.date.slice(0, 10).split("-").map(Number);
  const mon = MONTHS[lang][m - 1];
  return n.monthOnly ? `${mon} ${y}` : `${d} ${mon} ${y}`;
}
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const fmt = (opts) => new Intl.DateTimeFormat(LOCALE[lang] + (lang === "ar" ? "-u-nu-latn" : ""), { timeZone: "UTC", ...opts });
const fmtTime = (iso) => fmt({ hour: "2-digit", minute: "2-digit" }).format(new Date(iso));
const fmtDay = (iso) => cap(fmt({ weekday: "short", day: "2-digit", month: "2-digit", year: "numeric" }).format(new Date(iso)));
const timeTag = (iso, kind, text) => `<time datetime="${iso}" data-local="${kind}">${esc(text)}</time>`;
const teamName = (f, side) => (f.club ? f[side] : C(f[side]));
const teamCode = (f, side) => (f.club ? (D.CLUB_CODES[f[side]] || f[side]) : f[side]);
/* bandeira do time no jogo: a da seleção ou, num jogo de clubes, a do país do clube (campo paises do jogo) */
const flagT = (f, side) => bandeira(f.club ? (f.paises || [])[side === "home" ? 0 : 1] : f[side]);

const GLOBE = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#AFC0B6" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><path d="M3 12h18M12 3c2.6 2.6 3.9 5.6 3.9 9s-1.3 6.4-3.9 9c-2.6-2.6-3.9-5.6-3.9-9S9.4 5.6 12 3z"></path></svg>`;
const CHEV = `<svg class="chev" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#AFC0B6" stroke-width="2.6" aria-hidden="true"><path d="m6 9 6 6 6-6"></path></svg>`;
const SEARCH_ICON = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#8FA398" stroke-width="2.4" aria-hidden="true"><circle cx="11" cy="11" r="7"></circle><path d="m20 20-3.5-3.5"></path></svg>`;
const MENU_ICON = `<svg class="ic" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M3.5 6.5h17M3.5 12h17M3.5 17.5h17"></path></svg>`;
const FLAG_ICON = `<svg class="ic" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5.5 21V3.5M5.5 4h12l-2.6 4.25 2.6 4.25h-12"></path></svg>`;
const LUPA_ICON = `<svg class="ic" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="6.5"></circle><path d="m20 20-4.3-4.3"></path></svg>`;
const FAVICON = "data:image/svg+xml," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#0E1A15"/><circle cx="32" cy="32" r="14" fill="#E0A11B"/></svg>`);

/* ---------- anúncios ---------- */
function ad(name) {
  const label = `<span class="ad-label">${esc(T("adLabel"))}</span>`;
  if (cfg.ADSENSE_CLIENT && cfg.ADSENSE_SLOTS[name]) {
    return `<div class="ad ad-${name}">${label}<ins class="adsbygoogle" style="display:block" data-ad-client="${esc(cfg.ADSENSE_CLIENT)}" data-ad-slot="${esc(cfg.ADSENSE_SLOTS[name])}" data-ad-format="auto" data-full-width-responsive="true"></ins><script>(adsbygoogle = window.adsbygoogle || []).push({});</script></div>`;
  }
  if (PREVIEW) return `<div class="ad ad-${name} ad-ph" aria-hidden="true">${label}</div>`;
  return "";
}

/* ---------- componentes ---------- */
const esporteDe = (n) => (Array.isArray(n.esporte) ? n.esporte[0] : n.esporte) || "futebol";
function cover(n) {
  return `<div class="cover cat-${n.cat} sp-${esporteDe(n)}" aria-hidden="true">
    <div class="big">${esc(L(n.cover.big))}</div><div class="small">${esc(L(n.cover.small))}</div></div>`;
}
const tag = (k) => `<span class="tag cat-${k}">${esc(catName(k))}</span>`;
/* notícia de outro esporte (campo esporte): o chapéu, o link de volta e a seção são os do esporte */
const espDe = (n) => (esporteDe(n) === "futebol" ? null : ESP.ESPORTES.find((e) => e.id === esporteDe(n)) || null);
const secaoNome = (n) => { const e = espDe(n); return e ? L(e.nome) : catName(n.cat); };
const secaoRota = (n) => { const e = espDe(n); return e ? "esportes/" + e.id : CATS[n.cat].route; };
const tagN = (n) => (espDe(n) ? `<span class="tag tag-esporte">${esc(secaoNome(n))}</span>` : tag(n.cat));
const meta = (n) => `<div class="meta">${tagN(n)}<span>${esc(dateLabel(n))}</span></div>`;
const newsUrl = (n) => u("noticias/" + n.slug);
/* listas de notícias só com texto (chapéu, título, resumo e data); a imagem fica dentro da notícia */
const kicker = (n) => `<div class="meta">${tagN(n)}</div>`;
/* título na tela: sem o prefixo "Rúgbi:", "Tênis:" quando o chapéu logo acima já mostra o mesmo nome. O título
   completo continua no <title>, no RSS e nos dados para o Google, onde não há chapéu */
const reEsc = (x) => x.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const tituloVis = (n) => {
  /* em árabe o chapéu leva o artigo (الرغبي) e o título às vezes não (رغبي:); as duas formas contam */
  const nome = secaoNome(n), formas = [nome, nome.replace(/^ال/, "")].filter((x, i, a) => x && a.indexOf(x) === i).map(reEsc).join("|");
  const t = L(n.title), s = t.replace(new RegExp("^(?:" + formas + ")\\s*:\\s*", "i"), "");
  return s === t || !s ? t : s.charAt(0).toLocaleUpperCase(LOCALE[lang]) + s.slice(1);
};
const dataNoticia = (n) => `<span class="date">${esc(dateLabel(n))}</span>`;
const leadCard = (n) => `<a class="lead-story" href="${newsUrl(n)}">${kicker(n)}<h1>${esc(tituloVis(n))}</h1><p>${esc(L(n.lead))}</p>${dataNoticia(n)}</a>`;
const rowCard = (n, attrs = "") => `<a class="row-story" href="${newsUrl(n)}"${attrs}>${meta(n)}<h3>${esc(tituloVis(n))}</h3></a>`;
/* resumo dos cartões: a primeira frase do resumo, inteira (sem cortar no meio com reticências). Se a primeira frase
   for curta demais, entra a segunda também */
const resumo = (n) => {
  const t = L(n.lead).trim();
  const partes = t.split(/(?<=[.!?؟])\s+(?=[A-ZÀ-ÖØ-Þ0-9"“«(\u0600-\u06FF])/u);
  let r = partes[0];
  if (r.length < 60 && partes[1]) r += " " + partes[1];
  return r;
};
const storyCard = (n) => `<a class="story" href="${newsUrl(n)}">${kicker(n)}<h3>${esc(tituloVis(n))}</h3><p>${esc(resumo(n))}</p>${dataNoticia(n)}</a>`;

function sectionHead(title, link, linkText, id) {
  return `<div class="section-head"><h2${id ? ` id="${id}"` : ""}>${esc(title)}</h2>${link ? `<a href="${u(link)}">${esc(linkText)}</a>` : ""}</div>`;
}
function section(k, items, title) {
  if (!items.length) return "";
  return `<section class="section cat-${k}" aria-labelledby="sec-${k}">
    ${sectionHead(title, CATS[k].route, T("seeAll", { x: catName(k) }), "sec-" + k)}
    <div class="grid-stories">${items.map(storyCard).join("")}</div></section>`;
}

function scorebar() {
  return FIXTURES_BAR().map((f) => {
    const done = !!f.score;
    const [s1, s2] = done ? f.score.split("–") : ["", ""];
    const when = done ? esc(T("ft")) : f.timeTbd ? timeTag(f.at, "day", fmtDay(f.at)) : timeTag(f.at, "daytime", `${fmtDay(f.at)} ${fmtTime(f.at)}`);
    const aria = `${teamName(f, "home")} ${s1} ${T("vs")} ${teamName(f, "away")} ${s2}, ${L(f.comp)}`;
    return `<a class="chip-match ${done ? "done" : ""} ${f.today ? "is-today" : ""}" href="${u("agenda")}" aria-label="${esc(aria)}">
      <span class="t">${flagT(f, "home")}${esc(teamCode(f, "home"))}</span><span class="s">${esc(s1)}</span>
      <span class="t">${flagT(f, "away")}${esc(teamCode(f, "away"))}</span><span class="s">${esc(s2)}</span>
      <span class="m">${when}</span></a>`;
  }).join("");
}
const FIXTURES_BAR = () => D.FIXTURES.filter((f) => f.bar);

function agendaList(limit, todos = D.FIXTURES) {
  const list = limit ? todos.slice(0, limit) : todos;
  if (!list.length) return `<p class="note">${esc(T("noGames"))}</p>`;
  let html = "", day = "";
  list.forEach((f) => {
    const d = f.at.slice(0, 10);
    if (d !== day) { day = d; html += `<div class="day">${timeTag(f.at, "day", fmtDay(f.at))}</div>`; }
    const when = f.score ? esc(f.score) : f.timeTbd ? esc(T("tbd")) : timeTag(f.at, "time", fmtTime(f.at));
    const extra = (f.score ? " · " + esc(T("ftLower")) : "") + (f.tv ? ` · <span class="tv">TV: ${esc(f.tv)}</span>` : "");
    html += `<div class="fx ${f.score ? "done" : ""}">
      <span class="teams">${flagT(f, "home")}${esc(teamName(f, "home"))} × ${flagT(f, "away")}${esc(teamName(f, "away"))}</span>
      <span class="when">${when}</span>
      <span class="comp">${esc(L(f.comp))}${extra}</span></div>`;
  });
  return html;
}
const tzHint = () => `<p class="hint" data-tz-template="${esc(T("tz", { tz: "{tz}" }))}">${esc(T("tzStatic"))}</p>`;
const datesList = () => `<ul class="dates">${D.KEY_DATES.map(([d, t]) => `<li><span class="d">${esc(L(d))}</span><span>${esc(L(t))}</span></li>`).join("")}</ul>`;

/* coluna lateral. Nas notícias: as últimas notícias. Nas outras páginas: "Em números", com os recordes
   do futebol africano (build-historia.js). A agenda e o placar ficam só na página Agenda */
function sidebar() {
  return HI.fatos("geral", ad("lateral"));
}
/* páginas institucionais (Sobre, Contato, Política editorial, Privacidade, Onde assistir): sem o quadro "Em números";
   a coluna lateral só aparece quando há anúncio */
function sidebarAnuncio() {
  const a = ad("lateral");
  return a ? `<aside class="sidebar">${a}</aside>` : "";
}
/* coluna da matéria: mais notícias da mesma competição (e do mesmo gênero), primeiro as dos mesmos países.
   Sem nenhuma, a coluna fica só com o anúncio */
function sidebarNoticias(n) {
  const k = ntComp(n), gs = ntGen(n), so = gs.length === 1 ? gs[0] : "m";
  const foco = new Set(PA.focoDe(n).map((x) => x.split("/")[0]));
  const comum = (x) => (PA.focoDe(x).some((y) => foco.has(y.split("/")[0])) ? 1 : 0);
  /* nas ligas nacionais, cada país é um campeonato: só entram as do mesmo país (o resumo de várias ligas vê todas) */
  const lista = sorted.filter((x) => x.slug !== n.slug && ntComp(x) === k && ntGen(x).some((g) => gs.includes(g)) && (k !== "ligas" || !foco.size || comum(x)))
    .sort((a, b) => comum(b) - comum(a)).slice(0, 6);
  const e = ESP.ESPORTES.find((x) => x.id === k);
  const nome = k === "can" && so === "f" ? L(ESP.NOMES_FUT.canf) : k === "cl" && so === "f" ? T("verClf") : CATS[k] ? catName(k) : e ? L(e.nome) : "";
  const rail = lista.length ? `<section class="rail" aria-labelledby="rail-h"><h2 id="rail-h">${esc(T("ntMais", { x: nome }))}</h2>
      <ol class="rail-list">${lista.map((x) => `<li><a href="${newsUrl(x)}">${kicker(x)}<span class="t">${esc(L(x.title))}</span></a></li>`).join("")}</ol>
      <p class="rail-mais"><a href="${u("noticias")}#${k}${so === "f" ? "-feminino" : ""}">${esc(T("pNewsVer"))} ›</a></p></section>` : "";
  return `<aside class="sidebar">${rail}${ad("lateral")}</aside>`;
}

function groupsHtml(groups, k) {
  if ((k === "cl" || k === "cc") && ESP.grupos(k)) return ESP.grupos(k);
  return `<div class="groups">${groups.map(([g, teams]) => `<div class="group cat-${k}"><h3>${esc(T("group"))} ${g}</h3><ol>${
    teams.map(([t, c]) => `<li><span>${esc(t ?? T("tbc"))}</span><span class="cty">${bandeira(c)}${esc(c)}</span></li>`).join("")}</ol></div>`).join("")}</div>`;
}
const leaderNames = (arr) => arr.map((x) => (typeof x === "string" && D.COUNTRY[x] ? C(x) : L(x))).join(L(D.AND));
/* eliminatórias da CAN 2027: classificação de todos os grupos (conteudo/historia.js) */
function qualTable() {
  return HI.qualCards();
}
function leaguesHtml() {
  return `<div class="leagues">${D.LEAGUES.map((l) => `<div class="league">
    <a class="country" href="${campUrl(CAMP.find((c) => c.code === l.country))}">${esc(C(l.country))}</a><span class="name">${esc(l.name)}</span>
    <span class="champ">${esc(T("champ"))} <b>${esc(l.champ)}</b></span><span class="fact">${esc(L(l.fact))}</span>
    <a class="src" href="${l.src}">${esc(T("source"))}</a></div>`).join("")}</div>
    <div class="radar" aria-label="${esc(T("radar"))}">${D.RADAR.map(([c, n]) => `<a href="${campUrl(CAMP.find((x) => x.code === c))}">${esc(C(c))} · ${esc(n)}</a>`).join("")}</div>`;
}
/* página Tabelas: as ligas nacionais com a temporada 2026/27 em andamento, por região da CAF. Cada cartão traz o
   topo da tabela (quatro primeiros; com duas zonas, os dois primeiros de cada uma), a data da conferência e o link
   para a tabela completa. Entram só as tabelas desta temporada (conteudo/ligas-manuais.js e API) */
const TEMPORADA_LIGAS = "2026/27";
Object.assign(D.UI, {
  ltTemp: { pt: "Temporada {t}", fr: "Saison {t}", en: "{t} season", ar: "موسم {t}" },
  ltCompleta: { pt: "Tabela completa", fr: "Classement complet", en: "Full table", ar: "الجدول الكامل" },
  ltNota: { pt: "Os campeonatos com a temporada 2026/27 em andamento. Cada tabela foi conferida em duas fontes; a data da conferência está no cartão.", fr: "Les championnats dont la saison 2026/27 est en cours. Chaque classement a été vérifié dans deux sources ; la date figure sur la carte.", en: "Leagues with the 2026/27 season under way. Each table was checked against two sources; the date is on the card.", ar: "البطولات التي يجري فيها موسم 2026/27. رُوجع كل جدول في مصدرين، وتاريخ المراجعة مذكور في البطاقة." },
  ltConf: { pt: "Conferida em {d}", fr: "Vérifié le {d}", en: "Checked {d}", ar: "رُوجع في {d}" },
  ltTodos: { pt: "Todos os campeonatos", fr: "Tous les championnats", en: "All leagues", ar: "كل البطولات" },
  tbPartes: { pt: "Competições", fr: "Compétitions", en: "Competitions", ar: "المسابقات" },
  tbRegioes: { pt: "Regiões", fr: "Régions", en: "Regions", ar: "المناطق" },
  tbElim: { pt: "Eliminatórias CAN 2027", fr: "Éliminatoires CAN 2027", en: "AFCON 2027 qualifiers", ar: "تصفيات كأس أمم أفريقيا 2027" },
  tbCl: { pt: "Liga dos Campeões", fr: "Ligue des champions", en: "Champions League", ar: "دوري الأبطال" },
  tbCc: { pt: "Copa das Confederações", fr: "Coupe de la Confédération", en: "Confederation Cup", ar: "كأس الكونفدرالية" },
  ltN: { pt: "{n} campeonatos", fr: "{n} championnats", en: "{n} leagues", ar: "{n} بطولات" },
  tablesDesc: { pt: "As tabelas das ligas nacionais da temporada 2026/27, os grupos das competições de clubes da CAF, as eliminatórias da CAN 2027 e as tabelas finais das eliminatórias africanas da Copa de 2026, no masculino e no feminino.", fr: "Les classements des championnats nationaux 2026/27, les groupes des compétitions de clubs de la CAF, les éliminatoires de la CAN 2027 et les classements finaux des éliminatoires africaines de la Coupe du monde 2026, chez les hommes et chez les femmes.", en: "2026/27 domestic league tables, CAF club competition groups, AFCON 2027 qualifying and the final tables of African qualifying for the 2026 World Cup, for men and women.", ar: "جداول الدوريات المحلية لموسم 2026/27، ومجموعات مسابقات الأندية في الكاف، وتصفيات كأس أمم أفريقيا 2027، والجداول النهائية للتصفيات الأفريقية لكأس العالم 2026، للرجال والسيدات." }
});
const abbrTh = (k) => { const [curto, longo] = T(k).split("|"); return `<abbr title="${esc(longo || curto)}">${esc(curto)}</abbr>`; };
const ligaAtual = (code) => { const a = (AUTO.ligas || {})[code]; return a && a.temporada === TEMPORADA_LIGAS && !a.anterior && a.tabela && a.tabela.length ? a : null; };
/* cada campeonato é um bloco no formato único das tabelas (tbTabelas): os quatro primeiros (com duas zonas, os dois
   primeiros de cada uma), a data da conferência e o link para a tabela completa */
function blocoLiga(c) {
  const a = ligaAtual(c.code);
  const varios = a.tabela.length > 1;
  const linhas = a.tabela.flatMap((g) => [...(varios && g.grupo ? [{ sub: g.grupo }] : []),
    ...g.linhas.slice(0, varios ? 2 : 4).map(([pos, nome, j, v, e, d, sg, pts, , logo]) => ({ pos, nome: TM.timeHtml(c, nome, logo), j, v, e, d, sg, pts }))]);
  const quando = a.atualizado ? fmt({ day: "2-digit", month: "2-digit" }).format(new Date(a.atualizado)) : "";
  return {
    cab: `<div class="tb-lh"><a class="lt-pais" href="${campUrl(c)}">${bandeira(c.code)}<span>${esc(L(c.nome))}</span></a><h4><a href="${campUrl(c)}">${esc(c.liga)}</a></h4></div>`,
    linhas,
    pe: `<p class="tb-pe"><span>${quando ? esc(T("ltConf", { d: quando })) : ""}</span><a href="${campUrl(c)}">${esc(T("ltCompleta"))} ›</a></p>`
  };
}
function tabelasLigasHtml() {
  const regioes = EX.REGIOES.map(([id, nome, uniao, codes]) => [id, nome, uniao, codes.map((k) => CAMP.find((c) => c.code === k)).filter((c) => c && ligaAtual(c.code))
    .sort((x, y) => L(x.nome).localeCompare(L(y.nome), LOCALE[lang]))]).filter((r) => r[3].length);
  /* uma aba por região; sem JavaScript as regiões aparecem uma embaixo da outra, com o título */
  const abas = regioes.map(([id, nome, uniao, lista], i) => `<a class="nt-g" role="tab" href="#ligas-${id}" data-tb-r="${id}" aria-selected="${!i}" title="${esc(uniao)} · ${esc(T("ltN", { n: lista.length }))}">${esc(L(nome))}</a>`).join("");
  return `<p class="note lt-nota">${esc(T("ltNota"))}</p>
    <div class="nt-gs tb-rs" role="tablist" aria-label="${esc(T("tbRegioes"))}">${abas}</div>
    ${regioes.map(([id, nome, uniao, lista]) => `<div class="lt-reg" role="tabpanel" data-r="${id}"><h3 class="camp-grupo">${esc(L(nome))} <span>· ${esc(uniao)}</span></h3>${tbTabelas(lista.map(blocoLiga), "thClub")}</div>`).join("")}`;
}
function watchHtml(lista = X.WATCH) {
  return lista.map((w) => `<section class="watch cat-${w.cat}"><h2>${esc(L(w.comp))}</h2>
    <div class="table-wrap"><table><thead><tr><th>${esc(T("region"))}</th><th>${esc(T("channel"))}</th><th>${esc(T("obs"))}</th></tr></thead><tbody>${
      w.rows.map(([r, c, o]) => `<tr><td>${esc(L(r))}</td><td>${esc(L(c))}</td><td>${esc(L(o))}</td></tr>`).join("")
    }</tbody></table></div>
    <p class="src">${esc(T("sources"))}: ${w.sources.map(([t, href]) => `<a href="${href}">${esc(t)}</a>`).join(", ")}</p></section>`).join("");
}

/* ---------- moldura da página ---------- */
function langMenu(id) {
  return `<details class="lang"><summary aria-label="${esc(T("langMenu"))}">${GLOBE}<span class="ln-n">${esc(X.LANG_NAMES[lang])}</span><span class="ln-c" aria-hidden="true">${lang.toUpperCase()}</span>${CHEV}</summary>
    <ul>${LANGS.map((l) => `<li><a href="${u(id, l)}" hreflang="${LOCALE[l]}" lang="${LOCALE[l]}" data-lang="${l}"${l === lang ? ' aria-current="true"' : ""}>${X.LANG_NAMES[l]}</a></li>`).join("")}</ul></details>`;
}
/* menu lateral (botão MENU do cabeçalho): Início, Competições, serviços e páginas institucionais.
   Os 54 países ficam na página Seleções (build-paises.js). Masculino e Feminino não ficam no menu: o gênero se escolhe
   na página da seleção.
   Sem JavaScript, o menu abre pelo endereço #menu e fecha pelo X. */
function drawerHtml(active, editionLabel) {
  const item = ([href, texto, id]) => `<li><a href="${href}"${id && id === active ? ' aria-current="page"' : ""}>${esc(texto)}</a></li>`;
  const pag = (id, texto) => [u(id), texto, id];
  /* Seleções agrupa as competições de seleções: CAN 2027, CHAN e Eliminatórias da Copa */
  const doSel = ["chan", "mundq"].filter((k) => ESP.futChaves("masc").includes(k));
  const filhosSel = [pag(CATS.can.route, L(CATS.can.name)), ...doSel.map((k) => [ESP.futUrl(k), L(ESP.NOMES_FUT[k])])];
  const itemSel = ([href, texto, id]) => `<li class="dr-pai"><a href="${href}"${id && id === active ? ' aria-current="page"' : ""}>${esc(texto)}</a><ul class="dr-3">${filhosSel.map(item).join("")}</ul></li>`;
  const fut = [
    ...["cl", "cc", "sel", "ligas"].map((k) => pag(CATS[k].route, L(CATS[k].name))),
    ...ESP.futChaves("masc").filter((k) => !["canq", "cl", "cc", ...doSel].includes(k)).map((k) => [ESP.futUrl(k), L(ESP.NOMES_FUT[k])]),
    ...ESP.futChaves("fem").map((k) => [ESP.futUrl(k), L(ESP.NOMES_FUT[k])])
  ];
  const outros = [...ESP.ESPORTES.map((e) => [ESP.espUrl(e), L(e.nome)]), pag("esportes", T("moreSports"))];
  const aberto = ["can", "cl", "cc", "sel", "ligas"].some((k) => CATS[k].route === active) || active === "esportes";
  return `<div class="drawer" id="menu" role="dialog" aria-modal="true" aria-label="${esc(T("mMenu"))}" tabindex="-1">
  <div class="dr-head"><a class="logo" href="${u("index")}">${logoHtml()}</a><a class="dr-x" href="#" data-drawer-fechar aria-label="${esc(T("mFechar"))}">×</a></div>
  <nav aria-label="${esc(T("navLabel"))}">
    <ul class="dr-l">${item(pag("index", T("home")))}
      <li><details class="dr-sub"${aberto ? " open" : ""}><summary>${esc(T("pComps"))}${CHEV}</summary>
        <p class="dr-g">${esc(T("gFut"))}</p><ul>${fut.map((x) => (x[2] === CATS.sel.route ? itemSel(x) : item(x))).join("")}</ul>
        <p class="dr-g">${esc(T("gOther"))}</p><ul class="dr-2">${outros.map(item).join("")}</ul></details></li>
</ul>
    <ul class="dr-l dr-serv">${[pag("noticias", T("news")), pag("agenda", T("agenda")), pag("tabelas", T("tables")), pag("onde-assistir", T("watch"))].map(item).join("")}</ul>
    <ul class="dr-l dr-inst">${[pag("sobre", T("about")), pag("contato", T("contact")), pag("editorial", T("editorial")), pag("privacidade", T("privacy"))].map(item).join("")}</ul>
  </nav>
  <p class="dr-data" data-gerado="${GERADO}" data-modelo="${esc(T("updated", { d: "{d}" }))}">${esc(editionLabel)}</p>
</div>
<a class="dr-fundo" href="#" tabindex="-1" aria-hidden="true" data-drawer-fechar></a>`;
}
/* linha das seções, logo abaixo do cabeçalho: as páginas principais sempre à vista. No celular ela rola para o lado
   (site.js deixa a seção atual à vista); o menu lateral continua com a lista completa (CAN 2027, CHAN e
   Eliminatórias da Copa ficam lá, dentro de Seleções). Seleções abre direto a página das regiões e dos países e fica
   marcada também na página da CAN 2027 */
function secoesHtml(active) {
  const noSel = active === CATS.sel.route || active === CATS.can.route;
  const itens = [["index", T("home")], ["noticias", T("news")], [CATS.cl.route, catName("cl")], [CATS.sel.route, catName("sel")], [CATS.ligas.route, catName("ligas")],
    ["esportes", T("moreSports")], ["agenda", T("agenda")], ["tabelas", T("tables")]];
  return `<nav class="secoes" aria-label="${esc(T("navLabel"))}"><div class="wrap"><ul class="sec-l" data-secoes>${itens.map(([id, texto]) =>
    `<li><a href="${u(id)}"${id === active || (id === CATS.sel.route && noSel) ? ' aria-current="page"' : ""}>${esc(texto)}</a></li>`).join("")}</ul></div></nav>`;
}
function logoHtml(cls = "logo") {
  const w = L(X.BRAND).split(" ");
  return `${esc(w[0])}<span class="dot" aria-hidden="true"></span>${esc(w.slice(1).join(" "))}`;
}

function layout({ id, title, desc, body, active, type = "website", jsonld, noindex, central }) {
  const fullTitle = id === "index" ? `${brand()} | ${T("homeTag")}` : `${title} | ${brand()}`;
  const canonical = absUrl(pathOf(id));
  const editionLabel = T("updated", { d: fmt({ day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(GERADO)) });
  const adsHead = cfg.ADSENSE_CLIENT
    ? `<meta name="google-adsense-account" content="${esc(cfg.ADSENSE_CLIENT)}">
<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${esc(cfg.ADSENSE_CLIENT)}" crossorigin="anonymous"></script>`
    : "";
  return `<!DOCTYPE html>
<html lang="${LOCALE[lang]}"${lang === "ar" ? ' dir="rtl"' : ""}>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(fullTitle)}</title>
<meta name="description" content="${esc(desc)}">
${noindex ? '<meta name="robots" content="noindex">\n' : ""}${cfg.GOOGLE_VERIFICACAO ? `<meta name="google-site-verification" content="${esc(cfg.GOOGLE_VERIFICACAO)}">\n` : ""}<link rel="canonical" href="${canonical}">
${LANGS.map((l) => `<link rel="alternate" hreflang="${LOCALE[l]}" href="${absUrl(pathOf(id, l))}">`).join("\n")}
<link rel="alternate" hreflang="x-default" href="${absUrl(pathOf(id, "pt"))}">
<meta property="og:type" content="${type}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${canonical}">
<meta property="og:site_name" content="${esc(brand())}">
<meta property="og:locale" content="${OG_LOCALE[lang]}">
<meta property="og:image" content="${EX.OG}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#0E1A15">
<link rel="alternate" type="application/rss+xml" title="${esc(brand())}" href="${absUrl(PREFIX[lang] + "feed.xml")}">
<link rel="icon" href="${FAVICON}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Big+Shoulders+Display:wght@600;700;800;900&family=Public+Sans:ital,wght@0,400;0,600;0,700;1,400${lang === "ar" ? "&family=Cairo:wght@400;600;700;800;900" : ""}&display=swap" rel="stylesheet">
<link rel="stylesheet" href="${asset("style.css")}">
${adsHead}${jsonld ? `<script type="application/ld+json">${JSON.stringify(jsonld).replace(/</g, "\\u003c")}</script>` : ""}
</head>
<body>
<a class="skip" href="#conteudo">${esc(T("skip"))}</a>
<header class="masthead">
  <div class="wrap mh">
    <div class="mh-l">
      <a class="hb hb-menu" href="#menu" data-drawer aria-controls="menu" aria-expanded="false">${MENU_ICON}<span class="hb-t">${esc(T("mMenu"))}</span></a>
      <div class="marca"><a class="logo" href="${u("index")}" aria-label="${esc(brand())}">${logoHtml()}</a><span class="slogan">${esc(T("slogan"))}</span></div>
    </div>
    <div class="mh-r">
      <form class="search" role="search" action="${u("busca")}" method="get">
        <label for="search-input" class="sr-only">${esc(T("searchLabel"))}</label>
        ${SEARCH_ICON}
        <input id="search-input" name="q" type="search" placeholder="${esc(T("searchPh"))}" autocomplete="off">
      </form>
      <a class="hb hb-busca" href="${u("busca")}">${LUPA_ICON}<span class="hb-t">${esc(T("mBuscar"))}</span></a>
      ${langMenu(id)}
    </div>
  </div>
</header>
${secoesHtml(active)}
${drawerHtml(active, editionLabel)}
${central || EX.central()}
<main id="conteudo">
  <div class="wrap">${body}</div>
</main>
<footer>
  <div class="wrap foot">
    <div class="foot-brand"><div class="logo">${logoHtml()}</div><p class="foot-slogan">${esc(T("slogan"))}</p><p>${esc(T("foot1"))}</p></div>
    <nav class="foot-col" aria-labelledby="f-fut"><h2 id="f-fut">${esc(T("gFut"))}</h2>${["can", "cl", "cc", "sel", "ligas"].map((k) => `<a href="${u(CATS[k].route)}">${esc(catName(k))}</a>`).join("")}</nav>
    <nav class="foot-col" aria-labelledby="f-esp"><h2 id="f-esp">${esc(T("footSports"))}</h2><a href="${u(CATS.fem.route)}">${esc(T("pFutFem"))}</a><a href="${u("esportes")}">${esc(T("moreSports"))}</a><a href="${u(CATS.sel.route)}">${esc(T("paises"))}</a></nav>
    <nav class="foot-col" aria-labelledby="f-serv"><h2 id="f-serv">${esc(T("footServ"))}</h2><a href="${u("noticias")}">${esc(T("news"))}</a><a href="${u("agenda")}">${esc(T("agenda"))}</a><a href="${u("tabelas")}">${esc(T("tables"))}</a><a href="${u("onde-assistir")}">${esc(T("watch"))}</a></nav>
    <nav class="foot-col" aria-labelledby="f-inst"><h2 id="f-inst">${esc(T("footNav"))}</h2><a href="${u("sobre")}">${esc(T("about"))}</a><a href="${u("contato")}">${esc(T("contact"))}</a><a href="${u("editorial")}">${esc(T("editorial"))}</a><a href="${u("privacidade")}">${esc(T("privacy"))}</a><a href="${rel(PREFIX[lang] + "feed.xml")}">${esc(T("rss"))}</a></nav>
    <p class="foot-meta">© ${HOJE.slice(0, 4)} ${esc(brand())}. ${esc(T("foot2"))}</p>
  </div>
</footer>
<script src="${asset("site.js")}" defer></script>
</body>
</html>
`;
}

/* ---------- campeonatos nacionais ---------- */
const campUrl = (c) => u("campeonatos/" + c.slug);
const campAuto = (c) => {
  const a = (AUTO.ligas || {})[c.code];
  return a && ((a.tabela && a.tabela.length) || (a.resultados && a.resultados.length) || (a.proximos && a.proximos.length)) ? a : null;
};
const campIndexavel = (c) => !!(campAuto(c) || c.texto || HI.temLiga(c.code));
const campTitle = (c) => T("campTitle", { de: L(c.de), liga: c.liga });
const normTxt = (s) => String(s).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
function campDirHtml() {
  const lista = CAMP.slice().sort((a, b) => L(a.nome).localeCompare(L(b.nome), LOCALE[lang]));
  return `<section class="section cat-ligas" aria-labelledby="sec-camp">${sectionHead(T("campDir"), null, null, "sec-camp")}
    <p class="note" style="margin:0 0 14px">${esc(T("campDirNota"))}</p>
    <ul class="camp-dir">${lista.map((c) => { const a = campAuto(c); const tab = a && a.tabela && a.tabela.length;
      return `<li><a href="${campUrl(c)}"><span class="pais">${bandeira(c.code)}<span>${esc(L(c.nome))}</span></span><span class="liga">${esc(c.liga)}</span>${tab ? `<span class="selo">${esc(T("campSelo"))}</span>` : ""}</a></li>`; }).join("")}</ul></section>`;
}
/* mapa da África na página Ligas nacionais, no lugar dos cartões dos 54 países: verde quando o campeonato tem tabela,
   cinza quando não tem; ilhas e países pequenos têm um ponto. Tocar ou clicar num país (ou escolher na caixa "Escolha um
   país") só destaca o país e mostra bandeira, nome, liga e o botão "Ver campeonato"; só o botão abre a página. Os links
   continuam no SVG para quem navega sem JavaScript. No computador são duas colunas (mapa e legenda num quadro à
   esquerda, caixa e país escolhido à direita); no celular, a caixa em cima, o mapa, o cartão do país logo abaixo dele e,
   por último, a legenda e o texto de ajuda.
   Contornos em conteudo/mapa-africa.js; o viewBox ganha uma margem para nenhum ponto ficar cortado na borda */
let MAPA = null;
try { MAPA = require("./conteudo/mapa-africa.js"); } catch (e) { /* sem o mapa, ficam os cartões */ }
function mapaPagina() {
  if (!MAPA) return campDirHtml();
  const porCode = Object.fromEntries(CAMP.map((c) => [c.code, c]));
  const tem = (c) => { const a = campAuto(c); return !!(a && a.tabela && a.tabela.length); };
  const link = (code, forma) => {
    const c = porCode[code];
    if (!c) return "";
    return `<a href="${campUrl(c)}" class="m-p${tem(c) ? " com" : ""}" data-code="${code}" data-pais="${esc(L(c.nome))}" data-liga="${esc(c.liga)}" data-iso="${ISO2[code] || ""}" aria-label="${esc(`${L(c.nome)} · ${c.liga}`)}">${forma}</a>`;
  };
  /* partes de um país fora do quadro (as ilhas Príncipe Eduardo, da África do Sul, perto da Antártida) ficam de fora */
  const dentro = (d) => d.split(/(?=M)/).filter((sp) => {
    const n = sp.match(/-?\d+(?:\.\d+)?/g).map(Number), xs = n.filter((_, i) => i % 2 === 0), ys = n.filter((_, i) => i % 2 === 1);
    return Math.max(...xs) >= 0 && Math.min(...xs) <= MAPA.w && Math.max(...ys) >= 0 && Math.min(...ys) <= MAPA.h;
  }).join("");
  const formas = Object.entries(MAPA.paises).map(([code, d]) => link(code, `<path d="${dentro(d)}"/>`)).join("");
  const pontos = Object.entries(MAPA.pontos).map(([code, [x, y]]) => link(code, `<circle cx="${x}" cy="${y}" r="7"/>`)).join("");
  const lista = CAMP.slice().sort((a, b) => L(a.nome).localeCompare(L(b.nome), LOCALE[lang]));
  const M = 16;
  return `<section class="section cat-ligas mapa-ligas mapa-grande" aria-labelledby="sec-camp">${sectionHead(T("campDir"), null, null, "sec-camp")}
    <div class="m-grade">
    <div class="m-escolha"><label for="m-sel">${esc(T("mapaEscolha"))}</label>
      <select id="m-sel"><option value="">${esc(T("mapaEscolhaOp"))}</option>${lista.map((c) => `<option value="${c.code}">${esc(L(c.nome))}</option>`).join("")}</select></div>
    <div class="m-quadro">
      <div class="m-box"><svg viewBox="${-M} ${-M} ${MAPA.w + 2 * M} ${MAPA.h + 2 * M}" role="group" aria-labelledby="sec-camp">
      <g class="m-outros">${MAPA.outros.map((d) => `<path d="${d}"/>`).join("")}</g><g class="m-paises">${formas}</g><g class="m-pontos">${pontos}</g><g class="m-destaque" aria-hidden="true"></g></svg>
      <div class="m-tip" hidden></div></div></div>
    <div class="m-card" aria-live="polite" data-com="${esc(T("campSelo"))}" data-sem="${esc(T("mapaSemTab"))}" data-ver="${esc(T("mapaVer"))}"><p class="m-card-vazio">${esc(T("mapaToque"))}</p></div>
    <div class="m-ajuda"><ul class="m-leg"><li><span class="m-sw com" aria-hidden="true"></span>${esc(T("campSelo"))}</li><li><span class="m-sw" aria-hidden="true"></span>${esc(T("mapaSem"))}</li></ul>
      <p class="note"><span class="m-nota-pc">${esc(T("mapaNotaPc"))}</span><span class="m-nota-cel">${esc(T("mapaNota"))}</span></p></div>
    </div></section>`;
}
/* o selo "Com tabela" só aparece quando o campeonato tem a classificação no site */
Object.assign(D.UI, {
  campSelo: { pt: "Com tabela", fr: "Avec classement", en: "With table", ar: "مع الجدول" },
  mapaEscolha: { pt: "Escolha um país", fr: "Choisissez un pays", en: "Choose a country", ar: "اختر دولة" },
  mapaEscolhaOp: { pt: "Os 54 países, de A a Z", fr: "Les 54 pays, de A à Z", en: "All 54 countries, A to Z", ar: "الدول الـ54 أبجديًا" },
  mapaSem: { pt: "Sem tabela", fr: "Sans classement", en: "No table yet", ar: "بلا جدول" },
  /* texto de ajuda: mapaNota no celular e no tablet (toque), mapaNotaPc no computador (mouse) */
  mapaNota: { pt: "Os pontos marcam as ilhas e os países pequenos. Use dois dedos na tela para ampliar o mapa.", fr: "Les points indiquent les îles et les petits pays. Utilisez deux doigts sur l'écran pour zoomer sur la carte.", en: "Dots mark islands and small countries. Use two fingers on the screen to zoom the map.", ar: "النقاط تشير إلى الجزر والدول الصغيرة. استخدم إصبعين على الشاشة لتكبير الخريطة." },
  mapaNotaPc: { pt: "Os pontos marcam as ilhas e os países pequenos. Use Ctrl + a rodinha do mouse para ampliar o mapa.", fr: "Les points indiquent les îles et les petits pays. Utilisez Ctrl + la molette de la souris pour zoomer sur la carte.", en: "Dots mark islands and small countries. Use Ctrl + the mouse wheel to zoom the map.", ar: "النقاط تشير إلى الجزر والدول الصغيرة. استخدم Ctrl مع عجلة الفأرة لتكبير الخريطة." },
  mapaToque: { pt: "Toque ou clique num país do mapa, ou escolha na lista, para ver a liga.", fr: "Touchez ou cliquez sur un pays de la carte, ou choisissez-le dans la liste, pour voir son championnat.", en: "Tap or click a country on the map, or pick one from the list, to see its league.", ar: "المس دولة على الخريطة أو انقر عليها، أو اخترها من القائمة، لعرض بطولتها." },
  mapaSemTab: { pt: "Tabela ainda não disponível", fr: "Classement pas encore disponible", en: "Table not available yet", ar: "الجدول غير متاح بعد" },
  mapaVer: { pt: "Ver campeonato", fr: "Voir le championnat", en: "View league", ar: "عرض البطولة" },
  campDirNota: { pt: "Escolha o país. Os campeonatos com o selo “Com tabela” têm a classificação; nos outros, a tabela ainda não está disponível.", fr: "Choisissez un pays. Les championnats marqués « Avec classement » ont leur classement ; pour les autres, il n'est pas encore disponible.", en: "Pick a country. Leagues marked “With table” have their standings; for the others, the table isn't available yet.", ar: "اختر البلد. البطولات التي تحمل علامة «مع الجدول» يتوفر جدول ترتيبها، أما البقية فلم يتوفر جدولها بعد." }
});
const th = (k, cls = "") => { const [a, t] = T(k).split("|"); return `<th${cls ? ` class="${cls}"` : ""}><abbr title="${esc(t)}">${esc(a)}</abbr></th>`; };
function campTabela(a, c) {
  return a.tabela.map((g) => `${g.grupo ? `<h3 class="camp-grupo">${esc(g.grupo)}</h3>` : ""}<div class="table-wrap"><table class="classif">
    <thead><tr><th class="num">#</th><th>${esc(T("thClub"))}</th>${th("thP", "num")}${th("thW", "num")}${th("thD", "num")}${th("thL", "num")}${th("thGD", "num")}${th("thPts", "num")}</tr></thead>
    <tbody>${g.linhas.map(([pos, time, j, v, e, d, sg, pts, , logo]) => `<tr><td class="num">${esc(pos)}</td><td>${TM.timeHtml(c, time, logo)}</td><td class="num">${esc(j)}</td><td class="num">${esc(v)}</td><td class="num">${esc(e)}</td><td class="num">${esc(d)}</td><td class="num">${esc(sg > 0 ? "+" + sg : sg)}</td><td class="num"><b>${esc(pts)}</b></td></tr>`).join("")}</tbody></table></div>`).join("");
}
function campJogos(lista, feitos, c) {
  return lista.map((g) => `<div class="fx ${feitos ? "done" : ""}">
    <span class="teams">${TM.timeHtml(c, g.c)} × ${TM.timeHtml(c, g.f)}</span>
    <span class="when">${feitos ? esc(`${g.gc ?? ""}–${g.gf ?? ""}`) : timeTag(g.d, "time", fmtTime(g.d))}</span>
    <span class="comp">${timeTag(g.d, "day", fmtDay(g.d))}</span></div>`).join("");
}
/* artilharia da temporada que a página mostra (o robô busca os 10 maiores goleadores) */
Object.assign(D.UI, {
  campArt: { pt: "Artilharia · temporada {s}", fr: "Meilleurs buteurs · saison {s}", en: "Top scorers · {s} season", ar: "الهدافون · موسم {s}" },
  artJog: { pt: "Jogador", fr: "Joueur", en: "Player", ar: "اللاعب" },
  artTime: { pt: "Time", fr: "Équipe", en: "Team", ar: "الفريق" },
  artGols: { pt: "Gols", fr: "Buts", en: "Goals", ar: "الأهداف" },
  artJogos: { pt: "Jogos", fr: "Matchs", en: "Games", ar: "المباريات" },
  artNota: { pt: "Só entram jogadores com o mesmo número de gols em pelo menos duas fontes. Conferido em {d}. Fontes:", fr: "Seuls figurent les joueurs crédités du même nombre de buts par au moins deux sources. Vérifié le {d}. Sources :", en: "Only players credited with the same number of goals by at least two sources are listed. Checked on {d}. Sources:", ar: "لا تضم القائمة إلا اللاعبين الذين يتفق مصدران على الأقل على عدد أهدافهم. جرى التحقق في {d}. المصادر:" }
});
/* artilharia: posição com empate (três com 5 gols ficam todos em 1º), escudo do time e, quando preenchida à mão, as fontes */
function campArtilharia(a, c) {
  if (!a.artilharia || !a.artilharia.length) return "";
  const comJogos = a.artilharia.some((x) => x[3] != null);
  let pos = 0;
  const linhas = a.artilharia.map(([nome, time, gols, jogos], i, l) => {
    if (!i || l[i - 1][2] !== gols) pos = i + 1;
    return `<tr><td class="num">${pos}</td><td>${esc(nome)}</td><td>${c ? TM.escudo(c.code, time) : ""}${esc(time)}</td><td class="num"><b>${esc(gols)}</b></td>${comJogos ? `<td class="num">${jogos == null ? "" : esc(jogos)}</td>` : ""}</tr>`;
  }).join("");
  const nota = a.artilhariaFontes ? `<p class="note">${esc(T("artNota", { d: fmt({ day: "numeric", month: "long", year: "numeric" }).format(new Date(a.artilhariaEm)) }))} ${a.artilhariaFontes.map(([n, h]) => `<a href="${esc(h)}">${esc(n)}</a>`).join(", ")}.</p>` : "";
  return `<section class="section cat-ligas" id="artilharia">${sectionHead(T("campArt", { s: a.temporada }))}<div class="table-wrap"><table class="hist compacta artilharia"><thead><tr><th class="num">#</th><th>${esc(T("artJog"))}</th><th>${esc(T("artTime"))}</th><th class="num">${esc(T("artGols"))}</th>${comJogos ? `<th class="num">${esc(T("artJogos"))}</th>` : ""}</tr></thead><tbody>${linhas}</tbody></table></div>${nota}</section>`;
}

/* faixa "Jogos da liga" no topo da página do campeonato e das páginas dos times: últimos resultados e próximos jogos
   daquele campeonato, no lugar da Central de jogos das competições africanas. Sem jogos, fica a Central de sempre. */
Object.assign(D.UI, {
  ligaJogos: { pt: "Jogos da liga", fr: "Matchs du championnat", en: "League games", ar: "مباريات الدوري" },
  ligaJogosAria: { pt: "Jogos do campeonato: últimos resultados e próximos jogos", fr: "Matchs du championnat : derniers résultats et prochains matchs", en: "League games: latest results and upcoming fixtures", ar: "مباريات الدوري: آخر النتائج والمباريات المقبلة" },
  ligaTabela: { pt: "Tabela", fr: "Classement", en: "Table", ar: "الترتيب" },
  campNoticias: { pt: "Notícias do futebol de clubes {de}", fr: "Actualité du football de clubs {de}", en: "Club football news from {de}", ar: "أخبار كرة الأندية في {pais}" }
});
function siglaTime(nome) {
  const PREF = /^(fc|as|us|cs|sc|ac|es|cr|rs|ofc|afc|cf|cd|ca|club|clube|asc|aso|ud|ad|al|el|de|du|la|le)$/i;
  const w = String(nome).normalize("NFD").replace(/[\u0300-\u036f]/g, "").split(/[\s\-'’.]+/).filter(Boolean);
  const sig = w.filter((x) => !PREF.test(x));
  const base = (sig[0] || w[0] || "?").replace(/[^A-Za-z0-9]/g, "");
  return (base.length <= 4 && /^[A-Z0-9]+$/.test(base) ? base : base.slice(0, 3)).toUpperCase();
}
function centralLiga(c) {
  const a = campAuto(c);
  if (!a) return "";
  const feitos = (a.resultados || []).slice().sort((x, y) => String(y.d).localeCompare(String(x.d))).slice(0, 4).reverse();
  const prox = (a.proximos || []).slice().sort((x, y) => String(x.d).localeCompare(String(y.d))).slice(0, 10);
  if (!feitos.length && !prox.length) return "";
  const chip = (g, feito) => {
    const aria = `${g.c} ${feito ? g.gc : ""} ${T("vs")} ${g.f} ${feito ? g.gf : ""}`;
    const quando = feito ? timeTag(g.d, "day", fmtDay(g.d)) : timeTag(g.d, "daytime", `${fmtDay(g.d)} ${fmtTime(g.d)}`);
    return `<a class="cj ${feito ? "done" : ""}" href="${campUrl(c)}#${feito ? "resultados" : "proximos"}" aria-label="${esc(aria)}" title="${esc(`${g.c} × ${g.f}`)}">
        <span class="t">${TM.escudo(c.code, g.c, null, 16)}${esc(siglaTime(g.c))}</span><span class="s">${feito ? esc(g.gc ?? "") : ""}</span>
        <span class="t">${TM.escudo(c.code, g.f, null, 16)}${esc(siglaTime(g.f))}</span><span class="s">${feito ? esc(g.gf ?? "") : ""}</span>
        <span class="m">${quando}</span></a>`;
  };
  return `<section class="central liga" aria-label="${esc(T("ligaJogosAria"))}"><div class="wrap central-in">
      <a class="central-tit" href="${campUrl(c)}">${esc(T("ligaJogos"))}<span>${esc(c.liga)} ›</span></a>
      <div class="central-jogos" data-central>${feitos.map((g) => chip(g, true)).join("")}${prox.map((g) => chip(g, false)).join("")}</div></div></section>`;
}
/* notícias da página do campeonato: só as que tratam deste campeonato (categoria ligas, futebol, ligadas a este país e a
   nenhum outro). Resumos de várias ligas e notícias de competições continentais ficam de fora. */
function campNoticias(c) {
  const paisesDe = (n) => [...new Set((n.paises || []).map((p) => String(p).split("/")[0]))];
  const lista = sorted.filter((n) => n.cat === "ligas" && (!n.esporte || n.esporte === "futebol") && paisesDe(n).length === 1 && paisesDe(n)[0] === c.code).slice(0, 6);
  if (!lista.length) return "";
  return `<section class="section cat-ligas" id="noticias">${sectionHead(T("campNoticias", { de: L(c.de), pais: C(c.code) }))}<div class="grid-stories">${lista.map(storyCard).join("")}</div></section>`;
}

/* fonte (ou fontes) de um campeonato preenchido à mão */
function fontesManual(a, quando) {
  const f = a.fontes || [a.fonte];
  return `${esc(T(f.length > 1 ? "campManualN" : "campManual", { d: quando }))} ${f.map(([nome, href]) => `<a href="${esc(href)}">${esc(nome)}</a>`).join(", ")}`;
}
/* ---------- página do campeonato em abas: Visão geral, Jogos, Tabela, Estatísticas, Jogadores, Em números ----------
   As abas trocam o conteúdo sem recarregar (assets/site.js). Sem JavaScript, as partes aparecem uma depois da outra.
   Aba sem conteúdo não aparece. Rankings e números da temporada são calculados aqui a partir da tabela e dos jogos. */
Object.assign(D.UI, {
  laVisao: { pt: "Visão geral", fr: "Aperçu", en: "Overview", ar: "نظرة عامة" },
  laJogos: { pt: "Jogos", fr: "Matchs", en: "Matches", ar: "المباريات" },
  laTabela: { pt: "Tabela", fr: "Classement", en: "Table", ar: "الترتيب" },
  laStats: { pt: "Estatísticas", fr: "Statistiques", en: "Stats", ar: "الإحصائيات" },
  laJogadores: { pt: "Jogadores", fr: "Joueurs", en: "Players", ar: "اللاعبون" },
  laAbas: { pt: "Seções do campeonato", fr: "Rubriques du championnat", en: "League sections", ar: "أقسام الدوري" },
  laVerTabela: { pt: "Tabela completa", fr: "Classement complet", en: "Full table", ar: "الترتيب الكامل" },
  laVerJogos: { pt: "Todos os jogos", fr: "Tous les matchs", en: "All matches", ar: "جميع المباريات" },
  laVerStats: { pt: "Todas as estatísticas", fr: "Toutes les statistiques", en: "All stats", ar: "جميع الإحصائيات" },
  laVerJog: { pt: "Elencos dos times", fr: "Effectifs des équipes", en: "Team squads", ar: "تشكيلات الفرق" },
  laTopo: { pt: "Classificação", fr: "Classement", en: "Standings", ar: "الترتيب" },
  laArtTop: { pt: "Artilheiros", fr: "Meilleurs buteurs", en: "Top scorers", ar: "الهدافون" },
  laForma: { pt: "Últimos 5|Resultados dos últimos cinco jogos", fr: "5 derniers|Résultats des cinq derniers matchs", en: "Last 5|Results of the last five games", ar: "آخر 5|نتائج آخر خمس مباريات" },
  laFormaNota: { pt: "Últimos 5: os cinco jogos mais recentes de cada time, do mais antigo para o mais novo. Só aparecem para o time cuja lista de jogos na nossa base está completa.", fr: "5 derniers : les cinq matchs les plus récents de chaque équipe, du plus ancien au plus récent. Ils n'apparaissent que pour les équipes dont la liste de matchs est complète dans notre base.", en: "Last 5: each team's five most recent games, oldest first. Shown only for teams whose list of games in our database is complete.", ar: "آخر 5: أحدث خمس مباريات لكل فريق، من الأقدم إلى الأحدث، ولا تظهر إلا للفريق الذي تكتمل قائمة مبارياته في قاعدة بياناتنا." },
  laSemJogos: { pt: "Ainda não temos os jogos desta temporada.", fr: "Nous n'avons pas encore les matchs de cette saison.", en: "We don't have this season's matches yet.", ar: "لا تتوفر لدينا بعد مباريات هذا الموسم." },
  laResTodos: { pt: "Resultados", fr: "Résultats", en: "Results", ar: "النتائج" },
  laMaisV: { pt: "Mais vitórias", fr: "Le plus de victoires", en: "Most wins", ar: "الأكثر فوزًا" },
  laMenosD: { pt: "Menos derrotas", fr: "Le moins de défaites", en: "Fewest defeats", ar: "الأقل خسارة" },
  laMaisE: { pt: "Mais empates", fr: "Le plus de nuls", en: "Most draws", ar: "الأكثر تعادلًا" },
  laSaldo: { pt: "Melhor saldo de gols", fr: "Meilleure différence de buts", en: "Best goal difference", ar: "أفضل فارق أهداف" },
  laAtaque: { pt: "Melhor ataque", fr: "Meilleure attaque", en: "Best attack", ar: "أقوى هجوم" },
  laDefesa: { pt: "Melhor defesa", fr: "Meilleure défense", en: "Best defence", ar: "أقوى دفاع" },
  laZero: { pt: "Mais jogos sem sofrer gol", fr: "Le plus de matchs sans encaisser", en: "Most clean sheets", ar: "أكثر مباريات بشباك نظيفة" },
  laCasa: { pt: "Melhor mandante (pontos)", fr: "Meilleur à domicile (points)", en: "Best at home (points)", ar: "الأفضل على أرضه (نقاط)" },
  laFora: { pt: "Melhor visitante (pontos)", fr: "Meilleur à l'extérieur (points)", en: "Best away (points)", ar: "الأفضل خارج أرضه (نقاط)" },
  laRankings: { pt: "Rankings dos times", fr: "Classements des équipes", en: "Team rankings", ar: "ترتيب الفرق" },
  laStatsNota: { pt: "Rankings calculados pela redação a partir da tabela e dos resultados. Ataque, defesa, jogos sem sofrer gol e desempenho em casa e fora só aparecem quando temos todos os jogos de todos os times e os gols fecham com o saldo da tabela.", fr: "Classements calculés par la rédaction à partir du classement et des résultats. Attaque, défense, matchs sans encaisser et bilans à domicile et à l'extérieur n'apparaissent que lorsque nous avons tous les matchs de toutes les équipes et que les buts correspondent à la différence du classement.", en: "Rankings calculated by our newsroom from the table and results. Attack, defence, clean sheets and home and away records appear only when we have every game for every team and the goals match the table's goal difference.", ar: "ترتيب حسبته هيئة التحرير من جدول الترتيب والنتائج. ولا يظهر الهجوم والدفاع والشباك النظيفة والأداء على الأرض وخارجها إلا عندما تتوفر لدينا جميع مباريات كل الفرق وتتطابق الأهداف مع فارق الأهداف في الجدول." },
  laJogNota: { pt: "Elencos de {n} dos {t} times do campeonato. O nome do time leva à página dele.", fr: "Effectifs de {n} des {t} équipes du championnat. Le nom de l'équipe mène à sa page.", en: "Squads for {n} of the league's {t} teams. The team name links to its page.", ar: "تشكيلات {n} من أصل {t} فريقًا في الدوري، واسم الفريق يقود إلى صفحته." },
  laJogQt: { pt: "{n} jogadores", fr: "{n} joueurs", en: "{n} players", ar: "{n} لاعبًا" },
  laJogosQt: { pt: "{n} jogos", fr: "{n} matchs", en: "{n} games", ar: "{n} مباريات" },
  laPos: { pt: "Posição", fr: "Poste", en: "Position", ar: "المركز" },
  laPosG: { pt: "Goleiro", fr: "Gardien", en: "Goalkeeper", ar: "حارس" },
  laPosD: { pt: "Defensor", fr: "Défenseur", en: "Defender", ar: "مدافع" },
  laPosM: { pt: "Meio-campo", fr: "Milieu", en: "Midfielder", ar: "وسط" },
  laPosA: { pt: "Atacante", fr: "Attaquant", en: "Forward", ar: "مهاجم" },
  laPaginaTime: { pt: "Página do time", fr: "Page de l'équipe", en: "Team page", ar: "صفحة الفريق" },
  laNumTemp: { pt: "A temporada {s} em números", fr: "La saison {s} en chiffres", en: "The {s} season in numbers", ar: "موسم {s} بالأرقام" },
  laNTimes: { pt: "times", fr: "équipes", en: "teams", ar: "فرق" },
  laNJogos: { pt: "jogos com resultado", fr: "matchs joués", en: "games played", ar: "مباريات لُعبت" },
  laNGols: { pt: "gols", fr: "buts", en: "goals", ar: "أهداف" },
  laNMedia: { pt: "gols por jogo", fr: "buts par match", en: "goals per game", ar: "هدف في المباراة" },
  laNCasa: { pt: "vitórias do mandante", fr: "victoires à domicile", en: "home wins", ar: "فوز صاحب الأرض" },
  laNEmp: { pt: "empates", fr: "matchs nuls", en: "draws", ar: "تعادلات" },
  laNFora: { pt: "vitórias do visitante", fr: "victoires à l'extérieur", en: "away wins", ar: "فوز الضيف" },
  laNZero: { pt: "jogos sem gols", fr: "matchs sans but", en: "goalless games", ar: "مباريات بلا أهداف" },
  laNMaior: { pt: "Maior goleada", fr: "Plus large victoire", en: "Biggest win", ar: "أكبر فوز" },
  laNMaisGols: { pt: "Jogo com mais gols", fr: "Match le plus prolifique", en: "Highest-scoring game", ar: "المباراة الأكثر أهدافًا" },
  laNLider: { pt: "Líder", fr: "Leader", en: "Leader", ar: "المتصدر" },
  laNLiderV: { pt: "{x}, com {p} pontos em {j} jogos", fr: "{x}, avec {p} points en {j} matchs", en: "{x}, with {p} points from {j} games", ar: "{x} برصيد {p} نقطة من {j} مباراة" },
  laNNotaC: { pt: "Números calculados pela redação a partir de todos os {n} jogos disputados até agora, segundo a nossa base.", fr: "Chiffres calculés par la rédaction à partir des {n} matchs joués jusqu'ici, selon notre base.", en: "Figures calculated by our newsroom from all {n} games played so far, according to our database.", ar: "أرقام حسبتها هيئة التحرير من جميع المباريات الـ{n} التي لُعبت حتى الآن، بحسب قاعدة بياناتنا." },
  laNNotaP: { pt: "Números calculados pela redação a partir dos {n} jogos com resultado na nossa base, que ainda não tem todos os jogos da temporada.", fr: "Chiffres calculés par la rédaction à partir des {n} matchs dont nous avons le résultat ; notre base n'a pas encore tous les matchs de la saison.", en: "Figures calculated by our newsroom from the {n} games with a result in our database, which does not yet have every game of the season.", ar: "أرقام حسبتها هيئة التحرير من {n} مباراة معروفة النتيجة في قاعدة بياناتنا، التي لا تضم بعد كل مباريات الموسم." },
  laHist: { pt: "Títulos e destaques", fr: "Palmarès et faits marquants", en: "Titles and highlights", ar: "الألقاب والأبرز" },
  laKicker: { pt: "Campeonato {de}", fr: "Championnat {de}", en: "{de} league", ar: "دوري {de}" },
  laTimesN: { pt: "{n} times", fr: "{n} équipes", en: "{n} teams", ar: "{n} فريقًا" },
  laFim: { pt: "Fim", fr: "Fin", en: "FT", ar: "انتهت" },
  laAbrir: { pt: "Abrir", fr: "Ouvrir", en: "Open", ar: "فتح" },
  laStGols: { pt: "Gols", fr: "Buts", en: "Goals", ar: "الأهداف" },
  laStAssist: { pt: "Assistências", fr: "Passes décisives", en: "Assists", ar: "التمريرات الحاسمة" },
  laStAmar: { pt: "Cartões amarelos", fr: "Cartons jaunes", en: "Yellow cards", ar: "البطاقات الصفراء" },
  laStVerm: { pt: "Cartões vermelhos", fr: "Cartons rouges", en: "Red cards", ar: "البطاقات الحمراء" },
  laStTimes: { pt: "Times", fr: "Équipes", en: "Teams", ar: "الفرق" },
  laStColAssist: { pt: "Assist.", fr: "Passes", en: "Assists", ar: "تمريرات" },
  laStColAmar: { pt: "Amarelos", fr: "Jaunes", en: "Yellow", ar: "صفراء" },
  laStColVerm: { pt: "Vermelhos", fr: "Rouges", en: "Red", ar: "حمراء" },
  laStAria: { pt: "Tipo de estatística", fr: "Type de statistique", en: "Statistic type", ar: "نوع الإحصاء" },
  laStNota: { pt: "Só entram jogadores com o mesmo número nas duas fontes. Conferido em {d}. Fontes:", fr: "Seuls figurent les joueurs crédités du même total par les deux sources. Vérifié le {d}. Sources :", en: "Only players credited with the same total by both sources are listed. Checked on {d}. Sources:", ar: "لا تضم القائمة إلا اللاعبين الذين يتفق المصدران على أرقامهم. جرى التحقق في {d}. المصادر:" },
  laStSemExtra: { pt: "Assistências e cartões deste campeonato ainda não estão disponíveis.", fr: "Les passes décisives et les cartons de ce championnat ne sont pas encore disponibles.", en: "Assists and cards for this league are not available yet.", ar: "التمريرات الحاسمة والبطاقات في هذا الدوري غير متاحة بعد." }
});
/* iniciais do jogador para o círculo no lugar da foto (o site não publica fotos de pessoas) */
function iniciais(nome) {
  const w = String(nome).replace(/[.]/g, " ").split(/\s+/).filter((x) => x && !/^(el|al|de|da|do|dos|van|ben|ould|ibn)$/i.test(x));
  if (!w.length) return "?";
  const f = (x) => x.normalize("NFD").replace(/[\u0300-\u036f]/g, "").charAt(0).toUpperCase();
  return w.length === 1 ? f(w[0]) : f(w[0]) + f(w[w.length - 1]);
}
/* linhas de um ranking de jogadores: posição (empates repetem), círculo com iniciais, nome, time e número */
function laStLinhas(c, lista, max) {
  let pos = 0;
  return lista.slice(0, max || lista.length).map(([nome, time, n], i, l) => {
    if (!i || l[i - 1][2] !== n) pos = i + 1;
    return `<tr><td class="p">${pos}</td><td><div class="sj"><span class="av" aria-hidden="true">${esc(iniciais(nome))}</span><span class="q"><b>${esc(nome)}</b>${time ? `<span class="tm">${TM.escudo(c.code, time)}${TM.link(c, time)}</span>` : ""}</span></div></td><td class="v">${esc(n)}</td></tr>`;
  }).join("");
}
const laStTabela = (c, lista, col, max) => `<table class="st-tab"><thead><tr><th class="p"><span class="sr-only">#</span></th><th>${esc(T("artJog"))}</th><th class="v">${esc(col)}</th></tr></thead><tbody>${laStLinhas(c, lista, max)}</tbody></table>`;
const LA_POS = { G: "laPosG", D: "laPosD", M: "laPosM", A: "laPosA" };
/* jogos com placar, do mais antigo ao mais novo */
function laJogosFeitos(a) {
  const lista = a.jogos ? a.jogos.map(([d, c, f, gc, gf]) => ({ d, c, f, gc, gf })) : (a.resultados || []);
  return lista.filter((g) => g.gc != null && g.gf != null).sort((x, y) => String(x.d).localeCompare(String(y.d)));
}
/* números de cada time pelos jogos; "ok" quando a lista do time fecha com a linha da tabela (jogos e saldo) */
function laTimes(a) {
  const feitos = laJogosFeitos(a), out = {};
  const z = () => ({ j: 0, gm: 0, gs: 0, zero: 0, casa: 0, fora: 0, forma: [] });
  for (const g of feitos) {
    for (const [nome, meu, deles, emCasa] of [[g.c, g.gc, g.gf, true], [g.f, g.gf, g.gc, false]]) {
      const t = (out[nome] = out[nome] || z());
      t.j++; t.gm += meu; t.gs += deles; if (!deles) t.zero++;
      const pts = meu > deles ? 3 : meu === deles ? 1 : 0;
      if (emCasa) t.casa += pts; else t.fora += pts;
      t.forma.push(meu > deles ? "v" : meu === deles ? "e" : "d");
    }
  }
  const linhas = (a.tabela || []).flatMap((g) => g.linhas);
  let todos = linhas.length > 0;
  for (const r of linhas) {
    const t = out[r[1]];
    if (t && t.j === r[2] && t.gm - t.gs === r[6]) t.ok = true; else todos = false;
  }
  return { times: out, todos, feitos, linhas };
}
const laFormaHtml = (t) => {
  if (!t || !t.ok) return "";
  const [V, E, Dr] = T("tRes").split("|");
  const rot = { v: V, e: E, d: Dr };
  return `<span class="forma">${t.forma.slice(-5).map((x) => `<b class="res ${x}">${esc(rot[x])}</b>`).join("")}</span>`;
};
function laTabela(a, c, lt) {
  const comForma = Object.values(lt.times).some((t) => t.ok);
  return a.tabela.map((g) => `${g.grupo ? `<h3 class="camp-grupo">${esc(g.grupo)}</h3>` : ""}<div class="table-wrap"><table class="classif${comForma ? " com-forma" : ""}">
    <thead><tr><th class="num">#</th><th>${esc(T("thClub"))}</th>${th("thP", "num")}${th("thW", "num")}${th("thD", "num")}${th("thL", "num")}${th("thGD", "num")}${th("thPts", "num")}${comForma ? th("laForma", "forma-c") : ""}</tr></thead>
    <tbody>${g.linhas.map(([pos, time, j, v, e, d, sg, pts, , logo]) => `<tr><td class="num">${esc(pos)}</td><td>${TM.timeHtml(c, time, logo)}</td><td class="num">${esc(j)}</td><td class="num">${esc(v)}</td><td class="num">${esc(e)}</td><td class="num">${esc(d)}</td><td class="num">${esc(sg > 0 ? "+" + sg : sg)}</td><td class="num"><b>${esc(pts)}</b></td>${comForma ? `<td class="forma-c">${laFormaHtml(lt.times[time])}</td>` : ""}</tr>`).join("")}</tbody></table></div>`).join("")
    + (comForma ? `${leg([], true)}<p class="note">${esc(T("laFormaNota"))}</p>` : "");
}
/* cartão de jogo no estilo de placar: dois times em linhas, vencedor em destaque, situação e data à direita */
function laCartao(c, g, feito) {
  const fim = feito && g.gc != null && g.gf != null;
  const cls = (meu, deles) => (!fim ? "" : meu > deles ? " w" : meu < deles ? " l" : "");
  const linha = (nome, meu, deles) => `<div class="lm-r${cls(meu, deles)}">${TM.escudo(c.code, nome)}<span class="n">${TM.link(c, nome)}</span>${fim ? `<b class="s">${esc(meu)}</b>` : ""}</div>`;
  const st = fim ? `<span class="ft">${esc(T("laFim"))}</span><span class="dt">${timeTag(g.d, "day", fmtDay(g.d))}</span>`
    : `<span class="ft">${timeTag(g.d, "time", fmtTime(g.d))}</span><span class="dt">${timeTag(g.d, "day", fmtDay(g.d))}</span>`;
  return `<div class="lm"><div class="lm-t">${linha(g.c, g.gc, g.gf)}${linha(g.f, g.gf, g.gc)}</div><div class="lm-st">${st}</div></div>`;
}
const laGrade = (c, lista, feito) => `<div class="lm-grid">${lista.map((g) => laCartao(c, g, feito)).join("")}</div>`;
/* cartão com título, link "›" para a aba e conteúdo */
const laCard = (titulo, aba, corpo, extra = "") => `<section class="la-card">${aba ? `<a class="la-card-h" href="#${aba}"><h2>${titulo}</h2><span aria-hidden="true">›</span></a>` : `<div class="la-card-h"><h2>${titulo}</h2></div>`}${extra}${corpo}</section>`;
/* tabela resumida da coluna lateral (aba Visão geral) */
function laTabelaLado(c, a) {
  if (!a || !a.tabela || !a.tabela.length) return "";
  const g = a.tabela[0];
  return `<section class="la-card la-lado">${`<a class="la-card-h" href="#tabela"><h2>${esc(T("laTabela"))}</h2><span aria-hidden="true">›</span></a>`}
    <p class="la-card-sub">${esc(g.grupo || a.apiNome || c.liga)}</p>
    <table class="la-mini"><thead><tr><th>${esc(T("thClub"))}</th>${th("thP", "num")}${th("thW", "num")}${th("thD", "num")}${th("thL", "num")}${th("thGD", "num")}${th("thPts", "num")}</tr></thead>
    <tbody>${g.linhas.slice(0, 5).map(([pos, time, j, v, e, d, sg, pts, , logo]) => `<tr><td><div class="cl"><span class="pos">${esc(pos)}</span>${TM.escudo(c.code, time, logo)}<span class="n">${TM.link(c, time)}</span></div></td><td class="num">${esc(j)}</td><td class="num">${esc(v)}</td><td class="num">${esc(e)}</td><td class="num">${esc(d)}</td><td class="num">${esc(sg)}</td><td class="num"><b>${esc(pts)}</b></td></tr>`).join("")}</tbody></table></section>`;
}
/* link que troca de aba (o script abre a aba; sem script, desce até ela) */
const laLink = (aba, k) => `<p class="la-mais"><a href="#${aba}">${esc(T(k))} ›</a></p>`;
function laVisao(c, a, lt, lg) {
  const partes = [];
  if (a) {
    const ult = (a.resultados || []).slice().sort((x, y) => String(y.d).localeCompare(String(x.d))).slice(0, 8);
    const prox = (a.proximos || []).slice().sort((x, y) => String(x.d).localeCompare(String(y.d))).slice(0, 8);
    if (prox.length) partes.push(laCard(esc(T("campNext")), "jogos", laGrade(c, prox, false), tzHint()));
    if (ult.length) partes.push(laCard(`${esc(T("laJogos"))} <span>· ${esc(a.anterior ? T("campResultsOld", { s: a.temporada }) : T("campResults"))}</span>`, "jogos", laGrade(c, ult, true)));
    if (a.artilharia && a.artilharia.length) {
      partes.push(laCard(esc(T("laArtTop")), "estatisticas", laStTabela(c, a.artilharia, T("artGols"), 5)));
    }
  }
  return `${lg ? `<p class="camp-champ">${esc(T("champ"))} <b>${esc(lg.champ)}</b>.${lg.factLiga === false ? "" : " " + esc(L(lg.fact))} <a href="${lg.src}">${esc(T("source"))}</a></p>` : ""}
    ${c.texto ? `<div class="prose">${L(c.texto).map((t) => `<p>${esc(t)}</p>`).join("")}</div>` : ""}
    ${a ? `${a.anterior ? `<p class="note camp-old">${esc(T("campOld", { s: a.temporada }))}</p>` : ""}
      ${a.nota ? `<p class="note">${esc(L(a.nota.texto))} ${esc(T("source"))}: <a href="${esc(a.nota.fonte[1])}">${esc(a.nota.fonte[0])}</a>.</p>` : ""}` : `<p class="note">${esc(T("campNoData"))}</p>`}
    ${partes.join("")}${ad("meio")}${campNoticias(c)}`;
}
function laJogos(c, a) {
  const prox = (a.proximos || []).slice().sort((x, y) => String(x.d).localeCompare(String(y.d)));
  const feitos = laJogosFeitos(a).reverse();
  if (!prox.length && !feitos.length) return "";
  const meses = [];
  for (const g of feitos) {
    const k = String(g.d).slice(0, 7);
    if (!meses.length || meses[meses.length - 1].k !== k) meses.push({ k, l: [] });
    meses[meses.length - 1].l.push(g);
  }
  const nomeMes = (k) => { const t = fmt({ month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(k + "-15T12:00:00Z")); return t.charAt(0).toLocaleUpperCase(LOCALE[lang]) + t.slice(1); };
  return `${prox.length ? `<section class="section cat-ligas" id="proximos">${sectionHead(T("campNext"))}${tzHint()}${laGrade(c, prox, false)}</section>` : ""}
    ${meses.length ? `<section class="section cat-ligas" id="resultados">${sectionHead(a.anterior ? T("campResultsOld", { s: a.temporada }) : T("laResTodos"))}
      ${meses.map((m, i) => `<details class="la-mes"${i ? "" : " open"}><summary>${esc(nomeMes(m.k))} <span>${esc(T("laJogosQt", { n: m.l.length }))}</span></summary>${laGrade(c, m.l, true)}</details>`).join("")}</section>` : ""}`;
}
function laStats(c, a, lt) {
  const L5 = (lista, val, asc) => {
    const ord = lista.slice().sort((x, y) => (asc ? val(x) - val(y) : val(y) - val(x)));
    if (!ord.length) return [];
    const corte = val(ord[Math.min(4, ord.length - 1)]);
    return ord.filter((x, i) => i < 5 || val(x) === corte).slice(0, 8);
  };
  const card = (k, itens, nome, val, fmtV) => itens.length ? `<div class="rk"><h3>${esc(T(k))}</h3><ol>${itens.map((x) => `<li><span class="tm">${TM.timeHtml(c, nome(x))}</span><b>${esc(fmtV ? fmtV(val(x)) : val(x))}</b></li>`).join("")}</ol></div>` : "";
  const cards = [];
  if (lt.linhas.length > 2) {
    const nm = (r) => r[1];
    cards.push(card("laMaisV", L5(lt.linhas, (r) => r[3]), nm, (r) => r[3]));
    cards.push(card("laMenosD", L5(lt.linhas, (r) => r[5], true), nm, (r) => r[5]));
    cards.push(card("laSaldo", L5(lt.linhas, (r) => r[6]), nm, (r) => r[6], (v) => (v > 0 ? "+" + v : v)));
    cards.push(card("laMaisE", L5(lt.linhas, (r) => r[4]), nm, (r) => r[4]));
    if (lt.todos) {
      const ts = lt.linhas.map((r) => ({ n: r[1], ...lt.times[r[1]] }));
      const nt = (x) => x.n;
      cards.push(card("laAtaque", L5(ts, (x) => x.gm), nt, (x) => x.gm));
      cards.push(card("laDefesa", L5(ts, (x) => x.gs, true), nt, (x) => x.gs));
      cards.push(card("laZero", L5(ts, (x) => x.zero), nt, (x) => x.zero));
      cards.push(card("laCasa", L5(ts, (x) => x.casa), nt, (x) => x.casa));
      cards.push(card("laFora", L5(ts, (x) => x.fora), nt, (x) => x.fora));
    }
  }
  const grid = cards.filter(Boolean).join("");
  const dia = (d) => fmt({ day: "numeric", month: "long", year: "numeric" }).format(new Date(d));
  const fontes = (lista) => lista.map(([n, h]) => `<a href="${esc(h)}">${esc(n)}</a>`).join(", ");
  const subs = [];
  if (a && a.artilharia && a.artilharia.length) {
    const nota = a.artilhariaFontes ? `<p class="note">${esc(T("artNota", { d: dia(a.artilhariaEm) }))} ${fontes(a.artilhariaFontes)}.</p>` : "";
    subs.push({ id: "artilharia", k: "laStGols", html: `${laStTabela(c, a.artilharia, T("artGols"))}${nota}` });
  }
  const notaX = a && a.statsFontes ? `<p class="note">${esc(T("laStNota", { d: dia(a.statsEm) }))} ${fontes(a.statsFontes)}.</p>` : "";
  for (const [campo, k, col] of [["assistencias", "laStAssist", "laStColAssist"], ["amarelos", "laStAmar", "laStColAmar"], ["vermelhos", "laStVerm", "laStColVerm"]]) {
    if (a && a[campo] && a[campo].length) subs.push({ id: "st-" + campo, k, html: `${laStTabela(c, a[campo], T(col))}${notaX}` });
  }
  if (grid) subs.push({ id: "st-times", k: "laStTimes", html: `<div class="rk-grid">${grid}</div><p class="note">${esc(T("laStatsNota"))}</p>` });
  if (!subs.length) return "";
  const temExtra = subs.some((x) => /^st-(assist|amar|verm)/.test(x.id));
  const barra = subs.length > 1 ? `<div class="st-bar" role="tablist" aria-label="${esc(T("laStAria"))}">${subs.map((x, i) => `<button type="button" class="sb" role="tab" id="sb-${x.id}" aria-controls="${x.id}" aria-selected="${i ? "false" : "true"}"${i ? ' tabindex="-1"' : ""}>${esc(T(x.k))}</button>`).join("")}</div>` : "";
  return `<section class="section cat-ligas la-st" data-st>${sectionHead(T("laStats"))}${a && a.temporada ? `<p class="la-card-sub">${esc(T("campSeason", { s: a.temporada }))}</p>` : ""}${barra}
    ${subs.map((x, i) => `<div class="st-p" id="${x.id}" role="tabpanel"${subs.length > 1 ? ` aria-labelledby="sb-${x.id}"` : ""}${i ? ' data-fora' : ""}><h3 class="st-h">${esc(T(x.k))}</h3>${x.html}</div>`).join("")}
    ${!temExtra && a && a.artilharia && a.artilharia.length ? `<p class="note">${esc(T("laStSemExtra"))}</p>` : ""}</section>`;
}
function laJogadores(c, a) {
  const els = TM.elencosLiga(c);
  if (!els.length) return "";
  const total = ((a && a.tabela) || []).reduce((n, g) => n + g.linhas.length, 0);
  const ordem = { G: 0, D: 1, M: 2, A: 3 };
  const fichas = els.map((e, i) => {
    const temPais = e.lista.some((p) => p[3]);
    const temIdade = e.lista.some((p) => p[4] || p[5] != null);
    const lista = e.lista.slice().sort((x, y) => (ordem[x[2]] ?? 4) - (ordem[y[2]] ?? 4) || (x[1] ?? 999) - (y[1] ?? 999) || String(x[0]).localeCompare(String(y[0])));
    return `<details class="hb-elenco la-elenco"${i ? "" : " open"}><summary>${TM.escudo(c.code, e.nome, e.logo)}<b>${esc(e.nome)}</b><span>${esc(T("laJogQt", { n: e.lista.length }))}</span></summary>
      <div class="table-wrap"><table class="elenco"><thead><tr><th class="num">${esc(T("thNum"))}</th><th>${esc(T("thPlayer"))}</th><th>${esc(T("laPos"))}</th>${temPais ? `<th>${esc(T("thNat"))}</th>` : ""}${temIdade ? `<th class="num">${esc(T("thAge"))}</th>` : ""}</tr></thead>
      <tbody>${lista.map((p) => `<tr><td class="num">${esc(p[1] ?? "")}</td><td class="nome">${esc(p[0])}</td><td>${LA_POS[p[2]] ? esc(T(LA_POS[p[2]])) : ""}</td>${temPais ? `<td class="pais">${TM.paisHtml(p[3])}</td>` : ""}${temIdade ? `<td class="num">${esc(TM.idade(p[4], p[5]))}</td>` : ""}</tr>`).join("")}</tbody></table>
      <p class="note">${esc(e.nota)}${e.fontes ? ` ${e.fontes.map(([n, h]) => `<a href="${esc(h)}">${esc(n)}</a>`).join(", ")}` : ""} <a href="${e.href}">${esc(T("laPaginaTime"))} ›</a></p></div></details>`;
  }).join("");
  return `<section class="section cat-ligas" id="elencos">${sectionHead(T("laJogadores"))}<p class="note la-topo">${esc(T("laJogNota", { n: els.length, t: total || els.length }))}</p>${fichas}</section>`;
}
function laNumeros(c, a, lt) {
  const partes = [];
  const n = lt.feitos.length;
  if (a && n) {
    const gols = lt.feitos.reduce((s, g) => s + g.gc + g.gf, 0);
    const casa = lt.feitos.filter((g) => g.gc > g.gf).length, emp = lt.feitos.filter((g) => g.gc === g.gf).length, fora = n - casa - emp;
    const zero = lt.feitos.filter((g) => !g.gc && !g.gf).length;
    const pct = (x) => `${Math.round((x / n) * 100)}%`;
    const num = (x, d = 0) => new Intl.NumberFormat(LOCALE[lang] + (lang === "ar" ? "-u-nu-latn" : ""), { minimumFractionDigits: d, maximumFractionDigits: d }).format(x);
    const caixa = (v, k) => `<div class="stat"><span class="v">${esc(v)}</span><span class="k">${esc(T(k))}</span></div>`;
    const somaJ = lt.linhas.reduce((s, r) => s + r[2], 0);
    const completo = somaJ > 0 && somaJ === 2 * n;
    const maior = lt.feitos.slice().sort((x, y) => Math.abs(y.gc - y.gf) - Math.abs(x.gc - x.gf) || (y.gc + y.gf) - (x.gc + x.gf) || String(y.d).localeCompare(String(x.d)))[0];
    const maisGols = lt.feitos.slice().sort((x, y) => (y.gc + y.gf) - (x.gc + x.gf) || String(y.d).localeCompare(String(x.d)))[0];
    const jogo = (g) => `${TM.timeHtml(c, g.c)} <b>${esc(g.gc)}–${esc(g.gf)}</b> ${TM.timeHtml(c, g.f)} <span class="quando">${timeTag(g.d, "day", fmtDay(g.d))}</span>`;
    const lider = lt.linhas.length && a.tabela.length === 1 ? a.tabela[0].linhas[0] : null;
    partes.push(`<section class="section cat-ligas">${sectionHead(T("laNumTemp", { s: a.temporada || "" }))}
      <div class="stats la-stats">${lt.linhas.length ? caixa(lt.linhas.length, "laNTimes") : ""}${caixa(num(n), "laNJogos")}${caixa(num(gols), "laNGols")}${caixa(num(gols / n, 2), "laNMedia")}${caixa(pct(casa), "laNCasa")}${caixa(pct(emp), "laNEmp")}${caixa(pct(fora), "laNFora")}${caixa(num(zero), "laNZero")}</div>
      <dl class="la-dl">${lider ? `<div><dt>${esc(T("laNLider"))}</dt><dd>${T("laNLiderV", { x: TM.timeHtml(c, lider[1], lider[9]), p: esc(lider[7]), j: esc(lider[2]) })}</dd></div>` : ""}
        ${maior && maior.gc !== maior.gf ? `<div><dt>${esc(T("laNMaior"))}</dt><dd>${jogo(maior)}</dd></div>` : ""}
        ${maisGols && maisGols !== maior ? `<div><dt>${esc(T("laNMaisGols"))}</dt><dd>${jogo(maisGols)}</dd></div>` : ""}</dl>
      <p class="note">${esc(T(completo ? "laNNotaC" : "laNNotaP", { n: num(n) }))}</p></section>`);
  }
  const hist = HI.linhasLiga(c, true);
  if (hist) partes.push(`<section class="section cat-ligas">${sectionHead(T("laHist"))}<div class="panel fatos liga la-hist">${hist}</div></section>`);
  const caf = cafClubes(c);
  if (caf) partes.push(caf);
  return partes.join("");
}
/* títulos e finais dos clubes do país nas competições da CAF (Liga dos Campeões, Copa das Confederações e Liga dos
   Campeões Feminina). Ficavam na página do país; com a página do país só da seleção, passaram para cá */
let HPAIS = {};
try { HPAIS = require("./conteudo/historia-paises.js"); } catch (e) { /* sem textos */ }
function cafClubes(c) {
  const H = HI.util.H;
  const lista = (rows) => `<ul class="pb-tit">${rows.map(([cl, , n, as]) => `<li><b>${n}</b> <span class="n">${esc(cl)}</span> <span>${esc(as.join(", "))}</span></li>`).join("")}</ul>`;
  const cl = H.clClubes.filter((r) => r[1] === c.code), cc = H.ccClubes.filter((r) => r[1] === c.code);
  const fem = [];
  for (const [ano, camp, cp, , vice, vp] of H.clfFinais) {
    for (const [nome, pais, ganhou] of [[camp, cp, true], [vice, vp, false]]) {
      if (pais !== c.code) continue;
      let x = fem.find((k) => k.nome === nome);
      if (!x) fem.push((x = { nome, tit: [], vice: [] }));
      (ganhou ? x.tit : x.vice).push(ano);
    }
  }
  const texto = HPAIS[c.code] && HPAIS[c.code].clubes ? `<div class="pb-texto">${L(HPAIS[c.code].clubes).map((t) => `<p>${esc(t)}</p>`).join("")}</div>` : "";
  if (!cl.length && !cc.length && !fem.length && !texto) return "";
  const partes = [
    cl.length && `<h3 class="camp-grupo">${esc(L(ESP.NOMES_FUT.cl))}</h3>${lista(cl)}`,
    cc.length && `<h3 class="camp-grupo">${esc(L(ESP.NOMES_FUT.cc))}</h3>${lista(cc)}`,
    fem.length && `<h3 class="camp-grupo">${esc(L(ESP.NOMES_FUT.clf))}</h3><ul class="pb-tit">${fem.map((k) => `<li><span class="n">${esc(k.nome)}</span> <span>${esc([k.tit.length && T("pCampAnos", { a: k.tit.join(", ") }), k.vice.length && T("pViceAnos", { a: k.vice.join(", ") })].filter(Boolean).join("; "))}</span></li>`).join("")}</ul>`
  ].filter(Boolean).join("");
  /* a frase sobre os clubes trata da Liga dos Campeões: as fontes são as da lista da competição */
  const fontes = [...(cl.length ? H.clFontes : []), ...(cc.length ? H.ccFontes : []), ...(fem.length ? H.clfFontes : [])];
  return `<section class="section cat-ligas la-caf">${sectionHead(T("pCaf"))}<div class="panel">${texto}${partes}${HI.util.fontes(fontes)}</div></section>`;
}
function campPage(c) {
  const a = campAuto(c);
  const lg = D.LEAGUES.find((l) => l.country === c.code);
  const quando = a && a.atualizado ? fmt({ day: "numeric", month: "long", year: "numeric" }).format(new Date(a.atualizado)) : "";
  const lt = a ? laTimes(a) : { times: {}, todos: false, feitos: [], linhas: [] };
  const fonte = a ? `<p class="note la-fonte">${a.manual ? fontesManual(a, quando) : esc(T("campUpdated", { d: quando }))}</p>` : "";
  const abas = [
    ["visao-geral", "laVisao", laVisao(c, a, lt, lg)],
    ["jogos", "laJogos", a ? laJogos(c, a) : ""],
    ["tabela", "laTabela", a && a.tabela && a.tabela.length ? `<section class="section cat-ligas">${sectionHead(a.anterior ? T("campFinal", { s: a.temporada }) : T("campTable") + (a.temporada ? " · " + T("campSeason", { s: a.temporada }) : ""))}${laTabela(a, c, lt)}</section>` : ""],
    ["estatisticas", "laStats", a ? laStats(c, a, lt) : ""],
    ["jogadores", "laJogadores", laJogadores(c, a)],
    ["numeros", "fTitulo", laNumeros(c, a, lt)]
  ].filter(([id, , html], i) => !i || String(html).trim());
  const nav = `<nav class="la-bar" role="tablist" aria-label="${esc(T("laAbas"))}">${abas.map(([id, k], i) => `<a class="lb" role="tab" href="#${id}" data-aba="${id}" id="lb-${id}" aria-controls="${id}" aria-selected="${!i}">${esc(T(k))}</a>`).join("")}</nav>`;
  const paineis = abas.map(([id, k, html]) => `<section class="la-painel" id="${id}" data-aba="${id}" role="tabpanel" aria-labelledby="lb-${id}"><h2 class="la-h">${esc(T(k))}</h2>${html}${fonte}</section>`).join("");
  const nTimes = a && a.tabela ? new Set(a.tabela.flatMap((g) => g.linhas.map((l) => l[1]))).size : 0;
  const sub = [a && a.temporada ? T("campSeason", { s: a.temporada }) : "", nTimes ? T("laTimesN", { n: nTimes }) : ""].filter(Boolean).join(" · ");
  const iso = ISO2[c.code];
  const lado = (HI.temLiga(c.code) ? HI.fatosLiga(c, ad("lateral")) : sidebar()).replace('<aside class="sidebar">', `<aside class="sidebar">${laTabelaLado(c, a)}`);
  return `<div class="layout" data-liga-abas><div class="article camp">
    <a class="back" href="${u(CATS.ligas.route)}">‹ ${esc(T("campAll"))}</a>
    <header class="la-head">${iso ? `<span class="la-logo"><img src="https://flagcdn.com/w160/${iso}.png" srcset="https://flagcdn.com/w320/${iso}.png 2x" width="64" height="43" alt="" decoding="async" onerror="this.parentNode.remove()"></span>` : ""}
      <div class="la-head-t"><h1><span class="la-kicker">${esc(T("laKicker", { de: L(c.de) }))}</span> ${esc(c.liga)}</h1>
        <p class="la-sub">${esc(sub)}${sub ? " · " : ""}<a href="${PA.linkPais(c)}">${esc(T("pLigaPais", { pais: L(c.nome) }))} ›</a></p></div></header>
    ${abas.length > 1 ? nav : ""}${paineis}
  </div>${lado}</div>`;
}

/* ---------- competições de seleções (CAN 2027, CHAN, Eliminatórias da Copa) no formato da página do campeonato ----------
   Mesmas abas, cartões de jogo e listas de estatística das ligas, com bandeiras no lugar dos escudos.
   Jogos e listas conferidos em duas fontes (conteudo/selecoes.js); tabelas do CHAN e das Eliminatórias da Copa da API. */
const SELD = require("./conteudo/selecoes.js");
/* aba Feminino: CAN Feminina 2026, CHAN (não há edição feminina) e caminho africano para a Copa do Mundo Feminina 2027 */
const SELF = require("./conteudo/selecoes-fem.js");
/* seleções de fora da África que aparecem nos jogos da repescagem feminina (Taipé Chinesa fica sem bandeira) */
Object.assign(ISO2, { ECU: "ec", UZB: "uz", PNG: "pg", VEN: "ve", HAI: "ht" });
Object.assign(D.COUNTRY, {
  TPE: { pt: "Taipé Chinesa", fr: "Taipei chinois", en: "Chinese Taipei", ar: "تايبيه الصينية" },
  ECU: { pt: "Equador", fr: "Équateur", en: "Ecuador", ar: "الإكوادور" },
  UZB: { pt: "Uzbequistão", fr: "Ouzbékistan", en: "Uzbekistan", ar: "أوزبكستان" },
  PNG: { pt: "Papua-Nova Guiné", fr: "Papouasie-Nouvelle-Guinée", en: "Papua New Guinea", ar: "بابوا غينيا الجديدة" },
  VEN: { pt: "Venezuela", fr: "Venezuela", en: "Venezuela", ar: "فنزويلا" },
  HAI: { pt: "Haiti", fr: "Haïti", en: "Haiti", ar: "هايتي" }
});
Object.assign(D.UI, {
  selKicker: { pt: "Seleções", fr: "Sélections", en: "National teams", ar: "المنتخبات" },
  selCompsT: { pt: "Competições de seleções", fr: "Compétitions de sélections", en: "National-team competitions", ar: "مسابقات المنتخبات" },
  selLideres: { pt: "Líderes dos grupos", fr: "Leaders des groupes", en: "Group leaders", ar: "متصدرو المجموعات" },
  selGrupoX: { pt: "Grupo {x}", fr: "Groupe {x}", en: "Group {x}", ar: "المجموعة {x}" },
  selSegundos: { pt: "Ranking dos segundos colocados", fr: "Classement des deuxièmes", en: "Ranking of runners-up", ar: "ترتيب أصحاب المركز الثاني" },
  selFaseP: { pt: "Fase preliminar", fr: "Tour préliminaire", en: "Preliminary round", ar: "الدور التمهيدي" },
  selFaseqf: { pt: "Quartas de final", fr: "Quarts de finale", en: "Quarter-finals", ar: "ربع النهائي" },
  selFasesf: { pt: "Semifinal", fr: "Demi-finale", en: "Semi-final", ar: "نصف النهائي" },
  selFase3o: { pt: "Disputa do 3º lugar", fr: "Match pour la 3e place", en: "Third-place play-off", ar: "مباراة المركز الثالث" },
  selFasef: { pt: "Final", fr: "Finale", en: "Final", ar: "النهائي" },
  selFasepsf: { pt: "Repescagem: semifinal", fr: "Barrages : demi-finale", en: "Play-off semi-final", ar: "الملحق: نصف النهائي" },
  selFasepf: { pt: "Repescagem: final", fr: "Barrages : finale", en: "Play-off final", ar: "الملحق: النهائي" },
  selFasepi: { pt: "Repescagem africana", fr: "Barrage africain", en: "African play-in", ar: "الملحق الأفريقي" },
  selFasepre: { pt: "Repescagem: fase preliminar", fr: "Barrages : phase préliminaire", en: "Play-offs: preliminary phase", ar: "الملحق: المرحلة التمهيدية" },
  selFaserf: { pt: "Repescagem: fase final", fr: "Barrages : phase finale", en: "Play-offs: final phase", ar: "الملحق: المرحلة النهائية" },
  selFaseFinal: { pt: "Mata-mata", fr: "Phase à élimination directe", en: "Knockout stage", ar: "الأدوار الإقصائية" },
  selPen: { pt: "pên.", fr: "t.a.b.", en: "pens", ar: "ترجيح" },
  selProrr: { pt: "prorr.", fr: "a.p.", en: "a.e.t.", ar: "تمديد" },
  selSubCan: { pt: "Eliminatórias · {g} grupos · {n} seleções", fr: "Éliminatoires · {g} groupes · {n} sélections", en: "Qualifiers · {g} groups · {n} teams", ar: "التصفيات · {g} مجموعة · {n} منتخبًا" },
  selSubChan: { pt: "Edição 2024, disputada em agosto de 2025 · {n} seleções", fr: "Édition 2024, disputée en août 2025 · {n} sélections", en: "2024 edition, played in August 2025 · {n} teams", ar: "نسخة 2024، أقيمت في أغسطس 2025 · {n} منتخبًا" },
  selSubMund: { pt: "Rumo à Copa de 2026 · {g} grupos · {n} seleções", fr: "Vers la Coupe du monde 2026 · {g} groupes · {n} sélections", en: "Road to the 2026 World Cup · {g} groups · {n} teams", ar: "الطريق إلى كأس العالم 2026 · {g} مجموعات · {n} منتخبًا" },
  selFonteJ: { pt: "Placares conferidos em duas fontes: {f}.", fr: "Scores vérifiés dans deux sources : {f}.", en: "Scores checked against two sources: {f}.", ar: "النتائج مُتحقق منها في مصدرين: {f}." },
  selFonteApi: { pt: "Jogos e tabela da API-Football, conferidos no Sofascore e no FotMob em {d}.", fr: "Matchs et classement d'API-Football, vérifiés sur Sofascore et FotMob le {d}.", en: "Fixtures and table from API-Football, checked against Sofascore and FotMob on {d}.", ar: "المباريات والترتيب من API-Football، وتم التحقق منها في Sofascore وFotMob في {d}." },
  selNumNota: { pt: "Números calculados pela redação a partir dos {n} jogos conferidos.", fr: "Chiffres calculés par la rédaction à partir des {n} matchs vérifiés.", en: "Figures calculated by our newsroom from the {n} checked games.", ar: "أرقام حسبتها هيئة التحرير من {n} مباراة مُتحقق منها." },
  selNomeCanF: { pt: "CAN Feminina 2026", fr: "CAN féminine 2026", en: "Women's AFCON 2026", ar: "كأس أمم أفريقيا للسيدات 2026" },
  selNomeMundF: { pt: "Eliminatórias africanas da Copa do Mundo Feminina", fr: "Éliminatoires africaines de la Coupe du monde féminine", en: "African qualifiers for the Women's World Cup", ar: "التصفيات الأفريقية لكأس العالم للسيدات" },
  selSemChanF: { pt: "Não existe CHAN feminino. O Campeonato Africano de Nações é disputado só por seleções masculinas, formadas por jogadores dos campeonatos nacionais. No futebol feminino, a principal competição de seleções da CAF é a CAN Feminina.", fr: "Il n'existe pas de CHAN féminin. Le Championnat d'Afrique des nations est disputé uniquement par des sélections masculines, composées de joueurs des championnats nationaux. Chez les femmes, la principale compétition de sélections de la CAF est la CAN féminine.", en: "There is no women's CHAN. The African Nations Championship is played only by men's national teams made up of players from domestic leagues. In women's football, CAF's main national-team competition is the Women's AFCON.", ar: "لا توجد نسخة نسائية من بطولة أفريقيا للمحليين (الشان). تقتصر البطولة على منتخبات الرجال المكونة من لاعبي الدوريات المحلية. وفي كرة القدم النسائية، أبرز مسابقات المنتخبات في الكاف هي كأس أمم أفريقيا للسيدات." },
  selCaminhoF: { pt: "Na África, a CAN Feminina 2026 valeu como eliminatória. As quatro semifinalistas se classificaram para a Copa do Mundo de 2027, no Brasil. As quatro eliminadas nas quartas de final jogaram a repescagem africana, e África do Sul e Gana seguiram para a repescagem intercontinental da FIFA.", fr: "En Afrique, la CAN féminine 2026 a servi d'éliminatoires. Les quatre demi-finalistes se sont qualifiées pour la Coupe du monde 2027, au Brésil. Les quatre éliminées en quarts de finale ont disputé un barrage africain, et l'Afrique du Sud et le Ghana sont passés aux barrages intercontinentaux de la FIFA.", en: "In Africa, the 2026 Women's AFCON doubled as the qualifying tournament. The four semi-finalists qualified for the 2027 World Cup in Brazil. The four losing quarter-finalists played an African play-in, and South Africa and Ghana went through to FIFA's inter-confederation play-offs.", ar: "في أفريقيا، كانت كأس أمم أفريقيا للسيدات 2026 بمثابة التصفيات. تأهلت المنتخبات الأربعة التي بلغت نصف النهائي إلى كأس العالم 2027 في البرازيل، وخاضت المنتخبات الأربعة التي خرجت من ربع النهائي ملحقاً أفريقياً، فتأهلت جنوب أفريقيا وغانا إلى الملحق القاري للفيفا." },
  selClassifF: { pt: "Classificadas para a Copa de 2027", fr: "Qualifiées pour la Coupe du monde 2027", en: "Qualified for the 2027 World Cup", ar: "المتأهلات إلى كأس العالم 2027" },
  selSecRf: { pt: "Repescagem intercontinental: fase final", fr: "Barrages intercontinentaux : phase finale", en: "Inter-confederation play-offs: final phase", ar: "الملحق القاري: المرحلة النهائية" },
  selSecPre: { pt: "Repescagem intercontinental: fase preliminar", fr: "Barrages intercontinentaux : phase préliminaire", en: "Inter-confederation play-offs: preliminary phase", ar: "الملحق القاري: المرحلة التمهيدية" },
  selSecQfF: { pt: "Quartas de final da CAN Feminina 2026", fr: "Quarts de finale de la CAN féminine 2026", en: "2026 Women's AFCON quarter-finals", ar: "ربع نهائي كأس أمم أفريقيا للسيدات 2026" },
  selFinalNota: { pt: "Jogo único, na janela de fevereiro e março de 2027. Datas e locais a confirmar pela FIFA.", fr: "Match unique, lors de la fenêtre de février et mars 2027. Dates et lieux à confirmer par la FIFA.", en: "Single match, in the February and March 2027 window. Dates and venues to be confirmed by FIFA.", ar: "مباراة واحدة خلال نافذة فبراير ومارس 2027. لم تحدد الفيفا بعد المواعيد والملاعب." },
  selDataConf: { pt: "A confirmar", fr: "À confirmer", en: "TBC", ar: "لم يحدد" },
  laArtTopF: { pt: "Artilheiras", fr: "Meilleures buteuses", en: "Top scorers", ar: "الهدافات" },
  laNSel: { pt: "seleções", fr: "sélections", en: "teams", ar: "منتخبات" },
  selFonteCaf: { pt: "Fonte", fr: "Source", en: "Source", ar: "المصدر" }
});
const SEL_K = { can: "canq", chan: "chan", mundq: "mundq" };
const selPais = (code) => CAMP.find((x) => x.code === code);
const selNome = (code) => C(code);
/* sem bandeira (Taipé Chinesa): um espaço do mesmo tamanho, para os nomes ficarem alinhados */
const selFlag = (code) => bandeira(code) || '<span class="bandeira sem" aria-hidden="true"></span>';
const selTime = (code, link = true) => { const p = selPais(code); return `${selFlag(code)}<span class="n">${link && p ? `<a href="${PA.linkPais(p)}">${esc(selNome(code))}</a>` : esc(selNome(code))}</span>`; };
const linksFonte = (l) => l.map(([n, h]) => `<a href="${esc(h)}">${esc(n)}</a>`).join(", ");
const diaSel = (iso) => fmt({ day: "numeric", month: "long", year: "numeric" }).format(new Date(iso + "T12:00:00Z"));
/* jogos de uma competição: {d, c, f, gc, gf, fase, pen, prorr, g} com códigos FIFA */
function selJogos(k) {
  if (k === "can") return SELD.canq.jogos.map(([d, c, f, gc, gf, g]) => ({ d, c, f, gc, gf, g, fase: g === "P" ? "P" : null }));
  const a = (AUTO.continentais || {})[k];
  if (!a) return [];
  const fases = SELD.fases[k] || {};
  return (a.jogos || []).map(([d, h, w, gc, gf]) => {
    const c = ESP.selCode(h), f = ESP.selCode(w);
    const x = fases[`${String(d).slice(0, 10)}|${c}|${f}`] || {};
    return { d, c, f, gc, gf, fase: x.fase || null, pen: x.pen, penSem: "pen" in x && !x.pen, prorr: !!x.prorr };
  }).filter((g) => g.c && g.f);
}
/* jogos da CAN Feminina 2026: grupo (A a D) ou fase do mata-mata */
const selJogosF = () => SELF.can.jogos.map(([d, c, f, gc, gf, fase, pen]) => {
  const grupo = /^[A-D]$/.test(fase);
  return { d, c, f, gc, gf, g: grupo ? fase : null, fase: grupo ? null : fase, pen };
});
function selCartao(g) {
  const fim = g.gc != null && g.gf != null;
  const ganhou = (code, meu, deles) => (meu > deles || (meu === deles && g.pen === code));
  const cls = (code, meu, deles) => (!fim ? "" : ganhou(code, meu, deles) ? " w" : (meu < deles || (meu === deles && g.pen && g.pen !== code)) ? " l" : "");
  const linha = (code, meu, deles) => `<div class="lm-r${cls(code, meu, deles)}">${selTime(code)}${fim ? `<b class="s">${esc(meu)}</b>` : ""}</div>`;
  const extra = g.pen || g.penSem ? ` · ${T("selPen")}` : g.prorr ? ` · ${T("selProrr")}` : "";
  const st = !g.d ? `<span class="ft">${esc(T("selDataConf"))}</span>`
    : fim ? `<span class="ft">${esc(T("laFim") + extra)}</span><span class="dt">${timeTag(g.d, "day", fmtDay(g.d))}</span>`
    : `<span class="ft">${timeTag(g.d, "time", fmtTime(g.d))}</span><span class="dt">${timeTag(g.d, "day", fmtDay(g.d))}</span>`;
  const fase = g.fase ? `<span class="lm-fase">${esc(T("selFase" + g.fase))}</span>` : "";
  return `<div class="lm">${fase}<div class="lm-t">${linha(g.c, g.gc, g.gf)}${linha(g.f, g.gf, g.gc)}</div><div class="lm-st">${st}</div></div>`;
}
const selGrade = (lista) => `<div class="lm-grid">${lista.map(selCartao).join("")}</div>`;
/* grupos: [{nome, linhas: [pos, code, j, v, e, d, sg, pts]}] */
function selGrupos(k) {
  if (k === "can") return HI.canqGrupos ? HI.canqGrupos() : [];
  const a = (AUTO.continentais || {})[k];
  if (!a || !a.tabela) return [];
  return a.tabela.map((g) => {
    const m = /Group ([A-Z])/i.exec(g.grupo || "");
    const nome = m ? T("selGrupoX", { x: m[1] }) : /second/i.test(g.grupo || "") ? T("selSegundos") : (g.grupo || "");
    return { nome, segundos: !m && /second/i.test(g.grupo || ""), linhas: g.linhas.map((r) => [r[0], ESP.selCode(r[1]), r[2], r[3], r[4], r[5], r[6], r[7]]).filter((r) => r[1]) };
  });
}
const selGruposF = () => SELF.can.grupos.map((g, i) => ({ nome: T("selGrupoX", { x: "ABCD"[i] }), linhas: g.map(([pos, code, j, v, e, d, gp, gc, pts]) => [pos, code, j, v, e, d, gp - gc, pts]) }));
/* zonas das competições de seleções, conferidas no regulamento (CAF):
   CHAN 2024: os dois primeiros de cada grupo foram às quartas de final.
   Eliminatórias da Copa de 2026 na África: o primeiro de cada grupo foi à Copa; os quatro melhores segundos, à
   repescagem africana (tabela "Ranking dos segundos colocados").
   CAN Feminina 2026: competição encerrada; a zona marca quem jogou as quartas de final (jogos em selecoes-fem.js) */
const zonaSel = (k) => (k === "chan" ? (g, r) => (!g.segundos && r[0] <= 2 ? ["ok", "zQF"] : null)
  : k === "mundq" ? (g, r) => (g.segundos ? (r[0] <= 4 ? ["po", "zRepesc"] : null) : r[0] === 1 ? ["ok", "zCopa26"] : null)
  : null);
const zonaCanF = () => { const qf = new Set(SELF.can.jogos.filter((j) => j[5] === "qf").flatMap((j) => [j[1], j[2]])); return (g, r) => (qf.has(r[1]) ? ["ok", "zQF"] : null); };
/* zona: função (grupo, linha) → [tipo, chave do rótulo] ou null; a legenda junta as zonas usadas */
/* grade: cada grupo num bloco, dois por linha no computador (página Tabelas) */
function selTabelaHtml(grupos, zona, grade = false) {
  const usadas = [];
  const cls = (g, r) => { const z = zona && zona(g, r); if (!z) return ""; usadas.push(z); return ` class="z-${z[0]}"`; };
  const html = grupos.map((g) => `<h3 class="camp-grupo">${esc(g.nome)}</h3><div class="table-wrap"><table class="classif">
    <thead><tr><th class="num">#</th><th>${esc(T("thSelecao"))}</th>${th("thP", "num")}${th("thW", "num")}${th("thD", "num")}${th("thL", "num")}${th("thGD", "num")}${th("thPts", "num")}</tr></thead>
    <tbody>${g.linhas.map((r) => { const [pos, code, j, v, e, d, sg, pts] = r; return `<tr${cls(g, r)}><td class="num">${esc(pos)}</td><td><span class="tm-sel">${selTime(code)}</span></td><td class="num">${esc(j)}</td><td class="num">${esc(v)}</td><td class="num">${esc(e)}</td><td class="num">${esc(d)}</td><td class="num">${esc(sg > 0 ? "+" + sg : sg)}</td><td class="num"><b>${esc(pts)}</b></td></tr>`; }).join("")}</tbody></table></div>`);
  return (grade ? `<div class="tb-grade">${html.map((x) => `<div class="tb-grupo">${x}</div>`).join("")}</div>` : html.join("")) + leg(usadas, false);
}
function selLideres(grupos, px = "") {
  const gs = grupos.filter((g) => !g.segundos && g.linhas.length);
  if (!gs.length) return "";
  return `<section class="la-card la-lado"><a class="la-card-h" href="#${px}tabela"><h2>${esc(T("selLideres"))}</h2><span aria-hidden="true">›</span></a>
    <table class="la-mini la-lideres"><thead><tr><th>${esc(T("selGrupoX", { x: "" }).trim())}</th><th>${esc(T("thSelecao"))}</th>${th("thP", "num")}${th("thPts", "num")}</tr></thead>
    <tbody>${gs.map((g) => { const r = g.linhas[0]; return `<tr><td class="gr">${esc(g.nome.replace(/^\D*\s/, ""))}</td><td><div class="cl">${bandeira(r[1])}<span class="n">${esc(selNome(r[1]))}</span></div></td><td class="num">${esc(r[2])}</td><td class="num"><b>${esc(r[7])}</b></td></tr>`; }).join("")}</tbody></table></section>`;
}
function selStTabela(lista, col, max, jog = T("artJog")) {
  let pos = 0;
  return `<table class="st-tab"><thead><tr><th class="p"><span class="sr-only">#</span></th><th>${esc(jog)}</th><th class="v">${esc(col)}</th></tr></thead><tbody>${lista.slice(0, max || lista.length).map(([nome, code, n], i, l) => {
    if (!i || l[i - 1][2] !== n) pos = i + 1;
    return `<tr><td class="p">${pos}</td><td><div class="sj"><span class="av" aria-hidden="true">${esc(iniciais(nome))}</span><span class="q"><b>${esc(nome)}</b><span class="tm">${bandeira(code)}${esc(selNome(code))}</span></span></div></td><td class="v">${esc(n)}</td></tr>`;
  }).join("")}</tbody></table>`;
}
/* listas de estatística com abas internas; px separa os ids da aba Feminino dos da aba Masculino */
function selStatsHtml(s, { px = "", dia, jog, semExtra = false } = {}) {
  if (!s) return "";
  const subs = [["artilharia", "laStGols", "artGols", "artNota"], ["assistencias", "laStAssist", "laStColAssist", "laStNota"], ["amarelos", "laStAmar", "laStColAmar", "laStNota"], ["vermelhos", "laStVerm", "laStColVerm", "laStNota"]]
    .filter(([campo]) => s[campo] && s[campo].length)
    .map(([campo, k2, col, nota]) => {
      const fontes = (/amarelos|vermelhos/.test(campo) && s.fontesCartoes) || (campo === "assistencias" && s.fontesAssist) || s.fontes;
      return { id: px + (campo === "artilharia" ? "artilharia" : "st-" + campo), k: k2, html: `${selStTabela(s[campo], T(col), 0, jog)}<p class="note">${esc(T(nota, { d: dia }))} ${linksFonte(fontes)}.</p>` };
    });
  if (!subs.length) return "";
  const barra = subs.length > 1 ? `<div class="st-bar" role="tablist" aria-label="${esc(T("laStAria"))}">${subs.map((x, i) => `<button type="button" class="sb" role="tab" id="sb-${x.id}" aria-controls="${x.id}" aria-selected="${i ? "false" : "true"}"${i ? ' tabindex="-1"' : ""}>${esc(T(x.k))}</button>`).join("")}</div>` : "";
  return `<section class="section cat-can la-st" data-st>${sectionHead(T("laStats"))}${barra}
    ${subs.map((x, i) => `<div class="st-p" id="${x.id}" role="tabpanel"${subs.length > 1 ? ` aria-labelledby="sb-${x.id}"` : ""}${i ? " data-fora" : ""}><h3 class="st-h">${esc(T(x.k))}</h3>${x.html}</div>`).join("")}
    ${subs.length === 1 && semExtra ? `<p class="note">${esc(T("laStSemExtra"))}</p>` : ""}</section>`;
}
const selStats = (k) => selStatsHtml(SELD.stats[k], { dia: diaSel(SELD.conferido), semExtra: k === "can" });
function selJogosAba(jogos, px = "") {
  const prox = jogos.filter((g) => g.gc == null).sort((x, y) => String(x.d).localeCompare(String(y.d)));
  const feitos = jogos.filter((g) => g.gc != null).sort((x, y) => String(y.d).localeCompare(String(x.d)));
  const mata = feitos.filter((g) => g.fase && g.fase !== "P");
  const resto = feitos.filter((g) => !g.fase || g.fase === "P");
  const meses = [];
  for (const g of resto) { const m = String(g.d).slice(0, 7); if (!meses.length || meses[meses.length - 1].k !== m) meses.push({ k: m, l: [] }); meses[meses.length - 1].l.push(g); }
  const nomeMes = (m) => { const t = fmt({ month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(m + "-15T12:00:00Z")); return t.charAt(0).toLocaleUpperCase(LOCALE[lang]) + t.slice(1); };
  return `${prox.length ? `<section class="section cat-can" id="${px}proximos">${sectionHead(T("campNext"))}${tzHint()}${selGrade(prox)}</section>` : ""}
    ${mata.length ? `<section class="section cat-can" id="${px}mata-mata">${sectionHead(T("selFaseFinal"))}${selGrade(mata.slice().reverse())}</section>` : ""}
    ${meses.length ? `<section class="section cat-can" id="${px}resultados">${sectionHead(T("laResTodos"))}
      ${meses.map((m, i) => `<details class="la-mes"${i ? "" : " open"}><summary>${esc(nomeMes(m.k))} <span>${esc(T("laJogosQt", { n: m.l.length }))}</span></summary>${selGrade(m.l)}</details>`).join("")}</section>` : ""}`;
}
/* quadro "Em números" da coluna lateral: q = {campeao | classificadas, atual, itens, notas, fontes} */
function selNumerosPainelQ(q, conferido) {
  if (!q) return "";
  const atual = q.campeao ? esc(L(q.atual)).replace("{x}", `<span class="sel">${bandeira(q.campeao)}${esc(selNome(q.campeao))}</span>`)
    : esc(L(q.atual)).replace("{x}", q.classificadas.map((c) => esc(selNome(c))).join(", "));
  return `<section class="panel fatos"><h2>${esc(T("fTitulo"))}</h2><p class="atual">${atual}</p>
    <ul>${q.itens.map(([n, t]) => `<li><b>${esc(n)}</b><span>${esc(L(t))}</span></li>`).join("")}</ul>
    ${q.notas ? `<p class="note">${esc(L(q.notas))}</p>` : ""}
    <p class="note src">${esc(T("sources"))}: ${linksFonte(q.fontes)}.</p>
    <p class="note">${esc(T("numConferido", { d: diaSel(conferido) }))}</p></section>`;
}
const selNumerosPainel = (k) => (k === "can" ? HI.painel("can") : selNumerosPainelQ(SELD.numeros[k], SELD.conferido));
function selNumerosAba(jogos, grupos, { neutro = false, extra = "" } = {}) {
  const feitos = jogos.filter((g) => g.gc != null);
  const n = feitos.length;
  const partes = [];
  if (n) {
    const gols = feitos.reduce((s, g) => s + g.gc + g.gf, 0);
    const casa = feitos.filter((g) => g.gc > g.gf).length, emp = feitos.filter((g) => g.gc === g.gf).length, fora = n - casa - emp;
    const zero = feitos.filter((g) => !g.gc && !g.gf).length;
    const pct = (x) => `${Math.round((x / n) * 100)}%`;
    const num = (x, d = 0) => new Intl.NumberFormat(LOCALE[lang] + (lang === "ar" ? "-u-nu-latn" : ""), { minimumFractionDigits: d, maximumFractionDigits: d }).format(x);
    const caixa = (v, kk) => `<div class="stat"><span class="v">${esc(v)}</span><span class="k">${esc(T(kk))}</span></div>`;
    const nSel = new Set(grupos.filter((g) => !g.segundos).flatMap((g) => g.linhas.map((r) => r[1]))).size;
    const maior = feitos.slice().sort((x, y) => Math.abs(y.gc - y.gf) - Math.abs(x.gc - x.gf) || (y.gc + y.gf) - (x.gc + x.gf) || String(y.d).localeCompare(String(x.d)))[0];
    const maisGols = feitos.slice().sort((x, y) => (y.gc + y.gf) - (x.gc + x.gf) || String(y.d).localeCompare(String(x.d)))[0];
    const jogo = (g) => `${bandeira(g.c)} ${esc(selNome(g.c))} <b>${esc(g.gc)}–${esc(g.gf)}</b> ${bandeira(g.f)} ${esc(selNome(g.f))} <span class="quando">${timeTag(g.d, "day", fmtDay(g.d))}</span>`;
    partes.push(`<section class="section cat-can">${sectionHead(T("fTitulo"))}
      <div class="stats la-stats">${nSel ? caixa(nSel, "laNSel") : ""}${caixa(num(n), "laNJogos")}${caixa(num(gols), "laNGols")}${caixa(num(gols / n, 2), "laNMedia")}${neutro ? caixa(pct(emp), "laNEmp") : caixa(pct(casa), "laNCasa") + caixa(pct(emp), "laNEmp") + caixa(pct(fora), "laNFora")}${caixa(num(zero), "laNZero")}</div>
      <dl class="la-dl">${maior && maior.gc !== maior.gf ? `<div><dt>${esc(T("laNMaior"))}</dt><dd>${jogo(maior)}</dd></div>` : ""}
        ${maisGols && maisGols !== maior ? `<div><dt>${esc(T("laNMaisGols"))}</dt><dd>${jogo(maisGols)}</dd></div>` : ""}</dl>
      <p class="note">${esc(T("selNumNota", { n: num(n) }))}</p></section>`);
  }
  if (extra) partes.push(extra);
  return partes.join("");
}
/* notícias: CAN masculina pela categoria; as outras pela marca (tag) da competição */
const selNoticias = (k, fem = false) => sorted.filter((n) => esporteDe(n) === "futebol" && (fem ? (n.tags || []).includes(k + "f") : k === "can" ? n.cat === "can" : (n.tags || []).includes(k))).slice(0, 6);
const selNoticiasHtml = (lista, nome, px) => (lista.length ? `<section class="section cat-can" id="${px}noticias">${sectionHead(T("newsOf", { x: nome }))}<div class="grid-stories">${lista.map(storyCard).join("")}</div></section>` : "");
/* abas internas (Visão geral, Jogos, Tabela, Estatísticas, Em números) de um gênero; as vazias saem */
function selAbas(lista, px, fonte) {
  const abas = lista.filter(([id, , html], i) => !i || String(html).trim());
  const nav = `<nav class="la-bar" role="tablist" aria-label="${esc(T("laAbas"))}">${abas.map(([id, kk], i) => `<a class="lb" role="tab" href="#${px}${id}" data-aba="${px}${id}" id="lb-${px}${id}" aria-controls="${px}${id}" aria-selected="${!i}">${esc(T(kk))}</a>`).join("")}</nav>`;
  const paineis = abas.map(([id, kk, html]) => `<section class="la-painel" id="${px}${id}" data-aba="${px}${id}" role="tabpanel" aria-labelledby="lb-${px}${id}"><h2 class="la-h">${esc(T(kk))}</h2>${html}${id === "jogos" || id === "visao-geral" ? fonte : ""}</section>`).join("");
  return `<div class="sel-g" data-liga-abas>${abas.length > 1 ? nav : ""}${paineis}</div>`;
}
/* aba Masculino: o que a página já mostrava */
function selMasc(k, nome) {
  const jogos = selJogos(k);
  const grupos = selGrupos(k);
  const feitos = jogos.filter((g) => g.gc != null).sort((x, y) => String(y.d).localeCompare(String(x.d)));
  const prox = jogos.filter((g) => g.gc == null).sort((x, y) => String(x.d).localeCompare(String(y.d)));
  const st = SELD.stats[k] || {};
  const fonte = `<p class="note la-fonte">${k === "can" ? esc(T("selFonteJ", { f: "§" })).replace("§", linksFonte(SELD.canq.fontes)) : esc(T("selFonteApi", { d: diaSel(SELD.conferido) }))}</p>`;
  const campeao = k !== "can" && SELD.numeros[k] && SELD.numeros[k].campeao ? `<p class="camp-champ">${esc(T("champ"))} ${bandeira(SELD.numeros[k].campeao)} <b>${esc(selNome(SELD.numeros[k].campeao))}</b>.</p>` : "";
  const visao = `${campeao}
    ${prox.length ? laCard(esc(T("campNext")), "jogos", selGrade(prox.slice(0, 8)), tzHint()) : ""}
    ${feitos.length ? laCard(`${esc(T("laJogos"))} <span>· ${esc(T("campResults"))}</span>`, "jogos", selGrade(feitos.slice(0, 8))) : ""}
    ${st.artilharia && st.artilharia.length ? laCard(esc(T("laArtTop")), "estatisticas", selStTabela(st.artilharia, T("artGols"), 5)) : ""}
    ${ad("meio")}
    ${selNoticiasHtml(selNoticias(k), nome, "")}`;
  const tabela = k === "can" ? HI.qualHtml() : grupos.length ? `<section class="section cat-can">${sectionHead(T("groupsTitle"))}${selTabelaHtml(grupos, zonaSel(k))}</section>` : "";
  const corpo = selAbas([
    ["visao-geral", "laVisao", visao],
    ["jogos", "laJogos", selJogosAba(jogos)],
    ["tabela", "laTabela", tabela],
    ["estatisticas", "laStats", selStats(k)],
    ["numeros", "fTitulo", selNumerosAba(jogos, grupos, { neutro: k === "chan", extra: k === "can" ? HI.canHtml() + HI.potyMHtml() : "" })]
  ], "", fonte);
  return { corpo, lado: `${selLideres(grupos)}${selNumerosPainel(k)}` };
}
/* aba Feminino da CAN: a CAN Feminina 2026 (Marrocos), a edição mais recente */
function selFemCan(nome) {
  const px = "f-";
  const jogos = selJogosF();
  const grupos = selGruposF();
  const st = SELF.can.stats;
  const feitos = jogos.slice().sort((x, y) => String(y.d).localeCompare(String(x.d)));
  const fonte = `<p class="note la-fonte">${esc(T("selFonteJ", { f: "§" })).replace("§", linksFonte(SELF.can.fontes))}</p>`;
  const campea = `<p class="camp-champ">${esc(T("fAtualF", { x: "§" })).replace("§", `${bandeira(SELF.can.campea)} <b>${esc(selNome(SELF.can.campea))}</b>`)} (${SELF.can.edicao}).</p>`;
  const visao = `${campea}
    ${laCard(`${esc(T("laJogos"))} <span>· ${esc(T("campResults"))}</span>`, px + "jogos", selGrade(feitos.slice(0, 8)))}
    ${laCard(esc(T("laArtTopF")), px + "estatisticas", selStTabela(st.artilharia, T("artGols"), 5, T("hbJogF")))}
    ${ad("meio")}
    ${selNoticiasHtml(selNoticias("can", true), nome, px)}`;
  const corpo = selAbas([
    ["visao-geral", "laVisao", visao],
    ["jogos", "laJogos", selJogosAba(jogos, px)],
    ["tabela", "laTabela", `<section class="section cat-can">${sectionHead(T("groupsTitle"))}${selTabelaHtml(grupos, zonaCanF())}</section>`],
    ["estatisticas", "laStats", selStatsHtml(st, { px, dia: diaSel(SELF.conferido), jog: T("hbJogF") })],
    ["numeros", "fTitulo", selNumerosAba(jogos, grupos, { neutro: true, extra: HI.canfHtml() })]
  ], px, fonte);
  return { corpo, lado: `${selLideres(grupos, px)}${HI.painel("canFem")}` };
}
/* aba Feminino do CHAN: não há edição feminina */
function selFemChan() {
  const corpo = `<div class="gen-vazio"><p>${esc(T("selSemChanF"))}</p>
    <p class="page-links"><a href="${u(CATS.can.route)}#feminino">${esc(T("selNomeCanF"))} ›</a> <a href="${u(CATS.cl.route)}#feminino">${esc(T("verClf"))} ›</a></p>
    <p class="note">${esc(T("selFonteCaf"))}: <a href="https://www.cafonline.com/competitions/caf-competitions/">CAF</a>.</p></div>`;
  return { corpo, lado: HI.painel("fem") };
}
/* aba Feminino das Eliminatórias: caminho africano para a Copa do Mundo Feminina 2027 */
function selFemMund() {
  const px = "f-";
  const M = SELF.mundq;
  const wq = selJogosF().filter((g) => g.fase === "qf" || g.fase === "pi");
  const pre = M.jogos.map(([d, c, f, gc, gf, fase]) => ({ d, c, f, gc, gf, fase }));
  const fin = M.final.map(([c, f]) => ({ d: null, c, f, gc: null, gf: null, fase: "rf" }));
  const feitos = [...wq, ...pre].sort((x, y) => String(y.d).localeCompare(String(x.d)));
  const asc = (l) => l.slice().sort((x, y) => String(x.d).localeCompare(String(y.d)));
  const notaFin = `<p class="note">${esc(T("selFinalNota"))}</p>`;
  const fonte = `<p class="note la-fonte">${esc(T("selFonteJ", { f: "§" })).replace("§", linksFonte(M.fontesJ))}</p>`;
  const visao = `<p class="gen-desc">${esc(T("selCaminhoF"))}</p>
    ${laCard(esc(T("selClassifF")), "", `<ul class="sel-cl">${M.classificadas.map((c) => `<li>${selTime(c)}</li>`).join("")}</ul>`)}
    ${laCard(esc(T("selSecRf")), px + "jogos", selGrade(fin.map((g) => ({ ...g, fase: null }))), notaFin)}
    ${laCard(`${esc(T("laJogos"))} <span>· ${esc(T("campResults"))}</span>`, px + "jogos", selGrade(feitos.slice(0, 8)))}
    ${ad("meio")}`;
  const semFase = (l) => l.map((g) => ({ ...g, fase: null }));
  const secao = (id, k, lista, extra = "") => `<section class="section cat-can" id="${px}${id}">${sectionHead(T(k))}${extra}${selGrade(semFase(lista))}</section>`;
  const jogos = `${secao("proximos", "selSecRf", fin, notaFin)}
    ${secao("repescagem", "selSecPre", asc(pre))}
    ${secao("play-in", "selFasepi", asc(wq.filter((g) => g.fase === "pi")))}
    ${secao("quartas", "selSecQfF", asc(wq.filter((g) => g.fase === "qf")))}`;
  const corpo = selAbas([["visao-geral", "laVisao", visao], ["jogos", "laJogos", jogos]], px, fonte);
  return { corpo, lado: selNumerosPainelQ(M.numeros, SELF.conferido) };
}
/* página de uma competição de seleções: abas Masculino e Feminino ao lado do título; cada uma com suas abas */
function compSelPage(k) {
  const nomeM = { can: catName("can"), chan: L(ESP.NOMES_FUT.chan), mundq: L(ESP.NOMES_FUT.mundq) }[k];
  const nomeF = { can: T("selNomeCanF"), chan: nomeM, mundq: T("selNomeMundF") }[k];
  const M = selMasc(k, nomeM);
  const F = k === "can" ? selFemCan(nomeF) : k === "chan" ? selFemChan() : selFemMund();
  const GENS = [["masculino", "gMasc", M], ["feminino", "gFem", F]];
  /* nome longo (mais de 24 letras): título um pouco menor, para caber ao lado das abas Masculino e Feminino */
  const tit = (nome, g) => `<span${g ? ` data-gen-t="${g}"` : ""}${nome.length > 24 ? ' class="t-longo"' : ""}${g === "feminino" ? " hidden" : ""}>${esc(nome)}</span>`;
  const titulo = nomeF === nomeM ? tit(nomeM) : tit(nomeM, "masculino") + tit(nomeF, "feminino");
  const barra = `<nav class="gen-bar gen-seg" role="tablist" aria-label="${esc(T("abasLabel"))}">${GENS.map(([g, kk], i) => `<a class="gb" role="tab" href="#${g}" data-gen="${g}" id="gb-${g}" aria-controls="${g}" aria-selected="${!i}">${esc(T(kk))}</a>`).join("")}</nav>`;
  return `<div class="layout sel-pg" data-gen-abas data-inicial="masculino"><div class="article camp">
    <a class="back" href="${u(CATS.sel.route)}">‹ ${esc(catName("sel"))}</a>
    <header class="la-head">${trofeuCaixa(k)}
      <div class="la-head-t"><h1><span class="la-kicker">${esc(T("selKicker"))}</span> ${titulo}</h1></div>
      ${barra}</header>
    ${GENS.map(([g, kk, x]) => `<section class="gen-painel" data-gen="${g}" id="${g}" role="tabpanel" aria-labelledby="gb-${g}"><h2 class="gen-h">${esc(T(kk))}</h2>${x.corpo}</section>`).join("")}
  </div><aside class="sidebar">${GENS.map(([g, , x]) => `<div class="gen-painel" data-gen="${g}">${x.lado}</div>`).join("")}${ad("lateral")}</aside></div>`;
}
/* ---------- Liga dos Campeões da CAF: abas Masculino e Feminino, cada uma com as abas da página do campeonato ----------
   Dados da temporada em conteudo/continentais-manuais.js (cl); história em conteudo/historia.js. */
const CLM = require("./conteudo/continentais-manuais.js").cl;
const CL_HOJE = process.env.BUILD_DATE || new Date().toISOString().slice(0, 10);
Object.assign(D.UI, {
  clKicker: { pt: "CAF · Clubes", fr: "CAF · Clubs", en: "CAF · Clubs", ar: "الكاف · الأندية" },
  clNomeM: { pt: "Liga dos Campeões da CAF", fr: "Ligue des champions de la CAF", en: "CAF Champions League", ar: "دوري أبطال أفريقيا" },
  clNomeF: { pt: "Liga dos Campeões Feminina da CAF", fr: "Ligue des champions féminine de la CAF", en: "CAF Women's Champions League", ar: "دوري أبطال أفريقيا للسيدات" },
  clSub: { pt: "Temporada {s} · {n} clubes · fase de grupos, {r} de {t} rodadas", fr: "Saison {s} · {n} clubs · phase de groupes, {r} journées sur {t}", en: "{s} season · {n} clubs · group stage, {r} of {t} matchdays", ar: "موسم {s} · {n} نادياً · دور المجموعات، {r} من {t} جولات" },
  clRegra: { pt: "Dezesseis clubes em quatro grupos, com jogos de ida e volta. Os dois primeiros de cada grupo vão às quartas de final.", fr: "Seize clubs répartis en quatre groupes, en matchs aller et retour. Les deux premiers de chaque groupe vont en quarts de finale.", en: "Sixteen clubs in four groups, playing home and away. The top two in each group reach the quarter-finals.", ar: "ستة عشر نادياً في أربع مجموعات، بنظام الذهاب والإياب. يتأهل الأول والثاني من كل مجموعة إلى ربع النهائي." },
  clHoraDef: { pt: "Horário a definir", fr: "Horaire à confirmer", en: "Kick-off TBC", ar: "التوقيت لم يحدد" },
  clHoraNota: { pt: "Datas iguais no Sofascore e no Flashscore. Os horários ainda não foram confirmados nas duas fontes.", fr: "Dates identiques sur Sofascore et Flashscore. Les horaires ne sont pas encore confirmés par les deux sources.", en: "Dates match on Sofascore and Flashscore. Kick-off times are not yet confirmed by both sources.", ar: "التواريخ متطابقة في Sofascore وFlashscore، ولم يتأكد التوقيت بعد في المصدرين." },
  clConfNota: { pt: "Data ainda não confirmada nas duas fontes.", fr: "Date pas encore confirmée par les deux sources.", en: "Date not yet confirmed by both sources.", ar: "لم يتأكد الموعد بعد في المصدرين." },
  clRodadaX: { pt: "Rodada {x}", fr: "Journée {x}", en: "Matchday {x}", ar: "الجولة {x}" },
  clGrupo: { pt: "Grupo", fr: "Groupe", en: "Group", ar: "المجموعة" },
  clGP: { pt: "GP|Gols marcados", fr: "BP|Buts pour", en: "GF|Goals for", ar: "له|الأهداف المسجلة" },
  clGC: { pt: "GC|Gols sofridos", fr: "BC|Buts contre", en: "GA|Goals against", ar: "عليه|الأهداف المستقبلة" },
  clForma: { pt: "Forma|Resultados dos jogos, do mais antigo ao mais recente", fr: "Forme|Résultats des matchs, du plus ancien au plus récent", en: "Form|Results, oldest to most recent", ar: "النتائج|نتائج المباريات من الأقدم إلى الأحدث" },
  clJogNota: { pt: "Elencos de {n} dos {t} clubes. A fonte de cada elenco está abaixo da lista, e o nome do clube leva à página dele no campeonato nacional.", fr: "Effectifs de {n} des {t} clubs. La source de chaque effectif figure sous la liste, et le nom du club mène à sa page dans le championnat national.", en: "Squads for {n} of the {t} clubs. Each squad's source is listed below it, and the club name links to its page in the national league.", ar: "قوائم {n} من أصل {t} نادياً. مصدر كل قائمة أسفلها، ويقود اسم النادي إلى صفحته في الدوري المحلي." },
  clHist: { pt: "História", fr: "Histoire", en: "History", ar: "التاريخ" },
  clFinalF: { pt: "Final de {a}", fr: "Finale {a}", en: "{a} final", ar: "نهائي {a}" },
  clFinalFNota: { pt: "Jogo único no Estádio do Canal de Suez, em Ismailia, no Egito, em 15 de novembro de 2026.", fr: "Match unique au stade du Canal de Suez, à Ismaïlia, en Égypte, le 15 novembre 2026.", en: "Single match at the Suez Canal Stadium in Ismailia, Egypt, on 15 November 2026.", ar: "مباراة واحدة على ملعب قناة السويس في الإسماعيلية بمصر، يوم 15 نوفمبر 2026." },
  clfDesc: { pt: "A edição de 2026 foi disputada no Egito. Na final, o AS FAR venceu o Mamelodi Sundowns e chegou ao terceiro título, recorde da competição.", fr: "L'édition 2026 s'est disputée en Égypte. En finale, l'AS FAR a battu Mamelodi Sundowns et décroché un troisième titre, record de la compétition.", en: "The 2026 edition was played in Egypt. In the final, AS FAR beat Mamelodi Sundowns to win a record third title.", ar: "أقيمت نسخة 2026 في مصر. وفي النهائي فاز الجيش الملكي على صن داونز وأحرز لقبه الثالث، وهو رقم قياسي في المسابقة." }
});
/* clube da Liga dos Campeões com nome diferente no campeonato nacional (página do time e elenco) */
const CL_LIGA = { "Espérance": "Espérance Sportive de Tunis", "Zamalek": "Zamalek SC", "RS Berkane": "Renaissance Berkane", "Pyramids": "Pyramids FC", "MAS Fès": "Maghreb Fès" };
const clCache = new Map();
function clClube(nome) {
  if (clCache.has(nome)) return clCache.get(nome);
  const code = CLM.paises[nome];
  const c = CAMP.find((x) => x.code === code);
  const liga = CL_LIGA[nome] || nome;
  const t = c ? TM.lista(c).find((x) => x.nome === liga) : null;
  const r = { code, c, liga: t ? liga : null, href: t ? t.href : null };
  clCache.set(nome, r);
  return r;
}
const clEscudo = (nome) => TM.escudo(CLM.paises[nome], nome);
const clNomeLink = (nome) => { const x = clClube(nome); return x.href ? `<a class="time-link" href="${x.href}">${esc(nome)}</a>` : esc(nome); };
const clBandeira = (nome) => (CLM.paises[nome] ? bandeira(CLM.paises[nome]).replace('class="bandeira"', 'class="bandeira depois"') : "");
const clTime = (nome) => `<span class="clube">${clEscudo(nome)}${clNomeLink(nome)}${clBandeira(nome)}</span>`;
const clDia = (d) => fmtDay(String(d).slice(0, 10) + "T12:00:00Z");
function clCartao(g) {
  const fim = g.gc != null && g.gf != null;
  const cls = (meu, deles) => (!fim ? "" : meu > deles ? " w" : meu < deles ? " l" : "");
  const linha = (nome, meu, deles) => `<div class="lm-r${cls(meu, deles)}">${clEscudo(nome)}<span class="n">${clNomeLink(nome)}</span>${fim ? `<b class="s">${esc(meu)}</b>` : ""}</div>`;
  const st = fim ? `<span class="ft">${esc(T("laFim"))}</span><span class="dt">${timeTag(g.d, "day", fmtDay(g.d))}</span>`
    : !g.d ? `<span class="ft">${esc(T("selDataConf"))}</span>`
    : g.semHora ? `<span class="ft">${esc(clDia(g.d))}</span><span class="dt">${esc(T("clHoraDef"))}</span>`
    : `<span class="ft">${timeTag(g.d, "time", fmtTime(g.d))}</span><span class="dt">${timeTag(g.d, "day", fmtDay(g.d))}</span>`;
  const fase = g.g ? `<span class="lm-fase">${esc(T("selGrupoX", { x: g.g }))}</span>` : "";
  return `<div class="lm">${fase}<div class="lm-t">${linha(g.c, g.gc, g.gf)}${linha(g.f, g.gf, g.gc)}</div><div class="lm-st">${st}</div></div>`;
}
const clGrade = (lista) => `<div class="lm-grid">${lista.map(clCartao).join("")}</div>`;
/* dados da temporada: próximos jogos com data passada saem sozinhos */
function clDados() {
  const prox = (CLM.proximos || []).filter((g) => String(g.d).slice(0, 10) >= CL_HOJE).sort((x, y) => (x.r - y.r) || String(x.d).localeCompare(String(y.d)) || x.g.localeCompare(y.g));
  const conf = (CLM.aConfirmar || []).map((g) => ({ ...g, d: null, gc: null, gf: null }));
  const feitos = (CLM.resultados || []).slice().sort((x, y) => String(y.d).localeCompare(String(x.d)) || x.g.localeCompare(y.g));
  return { prox, conf, feitos, todosProx: [...prox, ...conf].sort((x, y) => (x.r - y.r) || (x.d ? 0 : 1) - (y.d ? 0 : 1) || String(x.d).localeCompare(String(y.d)) || x.g.localeCompare(y.g)) };
}
/* números de cada clube a partir dos jogos (gols marcados e sofridos, forma); só valem se fecham com a tabela */
function clTimes() {
  const t = {};
  const jogos = (CLM.resultados || []).slice().sort((x, y) => String(x.d).localeCompare(String(y.d)));
  for (const g of jogos) for (const [n, m, s, casa] of [[g.c, g.gc, g.gf, true], [g.f, g.gf, g.gc, false]]) {
    const x = (t[n] = t[n] || { j: 0, gm: 0, gs: 0, zero: 0, casa: 0, fora: 0, forma: [] });
    x.j++; x.gm += m; x.gs += s; if (!s) x.zero++;
    const pts = m > s ? 3 : m === s ? 1 : 0;
    if (casa) x.casa += pts; else x.fora += pts;
    x.forma.push(m > s ? "v" : m === s ? "e" : "d");
  }
  const linhas = CLM.tabela.flatMap((g) => g.linhas);
  const ok = linhas.every((r) => t[r[1]] && t[r[1]].j === r[2] && t[r[1]].gm - t[r[1]].gs === r[6]);
  return { t, ok, linhas };
}
function clTabela(lt) {
  const [V, E, Dr] = T("tRes").split("|");
  const rot = { v: V, e: E, d: Dr };
  return CLM.tabela.map((g) => {
    const x = g.grupo.slice(-1);
    return `<h3 class="camp-grupo" id="grupo-${x.toLowerCase()}">${esc(T("selGrupoX", { x }))}</h3><div class="table-wrap"><table class="classif cl-tab${lt.ok ? " com-forma" : ""}">
    <thead><tr><th class="num">#</th><th>${esc(T("thClub"))}</th>${th("thP", "num")}${th("thW", "num")}${th("thD", "num")}${th("thL", "num")}${lt.ok ? th("clGP", "num") + th("clGC", "num") : ""}${th("thGD", "num")}${th("thPts", "num")}${lt.ok ? th("clForma", "forma-c") : ""}</tr></thead>
    <tbody>${g.linhas.map(([pos, nome, j, v, e, d, sg, pts]) => { const y = lt.t[nome] || {}; return `<tr${pos <= 2 ? ' class="zona z-ok"' : ""}><td class="num">${esc(pos)}</td><td>${clTime(nome)}</td><td class="num">${esc(j)}</td><td class="num">${esc(v)}</td><td class="num">${esc(e)}</td><td class="num">${esc(d)}</td>${lt.ok ? `<td class="num">${esc(y.gm)}</td><td class="num">${esc(y.gs)}</td>` : ""}<td class="num">${esc(sg > 0 ? "+" + sg : sg)}</td><td class="num"><b>${esc(pts)}</b></td>${lt.ok ? `<td class="forma-c"><span class="forma">${y.forma.map((f) => `<b class="res ${f}">${esc(rot[f])}</b>`).join("")}</span></td>` : ""}</tr>`; }).join("")}</tbody></table></div>`;
  }).join("") + leg([["ok", "zQF"]], lt.ok) + `<p class="note">${esc(T("clRegra"))}</p>`;
}
function clLideres() {
  return `<section class="la-card la-lado"><a class="la-card-h" href="#tabela"><h2>${esc(T("selLideres"))}</h2><span aria-hidden="true">›</span></a>
    <table class="la-mini la-lideres"><thead><tr><th>${esc(T("clGrupo"))}</th><th>${esc(T("thClub"))}</th>${th("thP", "num")}${th("thPts", "num")}</tr></thead>
    <tbody>${CLM.tabela.map((g) => { const r = g.linhas[0]; return `<tr><td class="gr">${esc(g.grupo.slice(-1))}</td><td><div class="cl">${clEscudo(r[1])}<span class="n">${clNomeLink(r[1])}</span></div></td><td class="num">${esc(r[2])}</td><td class="num"><b>${esc(r[7])}</b></td></tr>`; }).join("")}</tbody></table></section>`;
}
function clStTabela(lista, col, max) {
  let pos = 0;
  return `<table class="st-tab"><thead><tr><th class="p"><span class="sr-only">#</span></th><th>${esc(T("artJog"))}</th><th class="v">${esc(col)}</th></tr></thead><tbody>${lista.slice(0, max || lista.length).map(([nome, time, n], i, l) => {
    if (!i || l[i - 1][2] !== n) pos = i + 1;
    return `<tr><td class="p">${pos}</td><td><div class="sj"><span class="av" aria-hidden="true">${esc(iniciais(nome))}</span><span class="q"><b>${esc(nome)}</b><span class="tm">${clEscudo(time)}${clNomeLink(time)}</span></span></div></td><td class="v">${esc(n)}</td></tr>`;
  }).join("")}</tbody></table>`;
}
function clStats(lt) {
  const dia = fmt({ day: "numeric", month: "long", year: "numeric" }).format(new Date(CLM.statsEm));
  const nota = `<p class="note">${esc(T("laStNota", { d: dia }))} ${linksFonte(CLM.statsFontes)}.</p>`;
  const subs = [["artilharia", "artilharia", "laStGols", "artGols"], ["assistencias", "st-assistencias", "laStAssist", "laStColAssist"], ["amarelos", "st-amarelos", "laStAmar", "laStColAmar"], ["vermelhos", "st-vermelhos", "laStVerm", "laStColVerm"]]
    .filter(([campo]) => CLM[campo] && CLM[campo].length).map(([campo, id, k, col]) => ({ id, k, html: clStTabela(CLM[campo], T(col)) + nota }));
  /* rankings dos clubes, pela tabela e pelos jogos */
  const L5 = (lista, val, asc) => {
    const ord = lista.slice().sort((x, y) => (asc ? val(x) - val(y) : val(y) - val(x)));
    const corte = val(ord[Math.min(4, ord.length - 1)]);
    return ord.filter((x, i) => i < 5 || val(x) === corte).slice(0, 8);
  };
  const card = (k, itens, val, fv) => `<div class="rk"><h3>${esc(T(k))}</h3><ol>${itens.map((x) => `<li><span class="tm">${clTime(x.n)}</span><b>${esc(fv ? fv(val(x)) : val(x))}</b></li>`).join("")}</ol></div>`;
  const ts = lt.linhas.map((r) => ({ n: r[1], v: r[3], e: r[4], d: r[5], sg: r[6], ...(lt.t[r[1]] || {}) }));
  const cards = [card("laMaisV", L5(ts, (x) => x.v), (x) => x.v), card("laSaldo", L5(ts, (x) => x.sg), (x) => x.sg, (v) => (v > 0 ? "+" + v : v))];
  if (lt.ok) cards.push(card("laAtaque", L5(ts, (x) => x.gm), (x) => x.gm), card("laDefesa", L5(ts, (x) => x.gs, true), (x) => x.gs), card("laZero", L5(ts, (x) => x.zero), (x) => x.zero), card("laCasa", L5(ts, (x) => x.casa), (x) => x.casa), card("laFora", L5(ts, (x) => x.fora), (x) => x.fora));
  subs.push({ id: "st-times", k: "laStTimes", html: `<div class="rk-grid">${cards.join("")}</div><p class="note">${esc(T("laStatsNota"))}</p>` });
  const barra = `<div class="st-bar" role="tablist" aria-label="${esc(T("laStAria"))}">${subs.map((x, i) => `<button type="button" class="sb" role="tab" id="sb-${x.id}" aria-controls="${x.id}" aria-selected="${i ? "false" : "true"}"${i ? ' tabindex="-1"' : ""}>${esc(T(x.k))}</button>`).join("")}</div>`;
  return `<section class="section cat-cl la-st" data-st>${sectionHead(T("laStats"))}<p class="la-card-sub">${esc(T("campSeason", { s: CLM.temporada }))}</p>${barra}
    ${subs.map((x, i) => `<div class="st-p" id="${x.id}" role="tabpanel" aria-labelledby="sb-${x.id}"${i ? " data-fora" : ""}><h3 class="st-h">${esc(T(x.k))}</h3>${x.html}</div>`).join("")}</section>`;
}
function clJogadores() {
  const ordem = { G: 0, D: 1, M: 2, A: 3 };
  const els = [];
  for (const g of CLM.tabela) for (const r of g.linhas) {
    const x = clClube(r[1]);
    if (!x.c || !x.liga) continue;
    const e = TM.elencosLiga(x.c).find((y) => y.nome === x.liga);
    if (e && e.lista.length) els.push({ ...e, nome: r[1], grupo: g.grupo.slice(-1) });
  }
  if (!els.length) return "";
  const fichas = els.map((e, i) => {
    const temPais = e.lista.some((p) => p[3]);
    const temIdade = e.lista.some((p) => p[4] || p[5] != null);
    const lista = e.lista.slice().sort((x, y) => (ordem[x[2]] ?? 4) - (ordem[y[2]] ?? 4) || (x[1] ?? 999) - (y[1] ?? 999) || String(x[0]).localeCompare(String(y[0])));
    return `<details class="hb-elenco la-elenco"${i ? "" : " open"}><summary>${clEscudo(e.nome)}<b>${esc(e.nome)}</b>${clBandeira(e.nome)}<span>${esc(T("selGrupoX", { x: e.grupo }))} · ${esc(T("laJogQt", { n: e.lista.length }))}</span></summary>
      <div class="table-wrap"><table class="elenco"><thead><tr><th class="num">${esc(T("thNum"))}</th><th>${esc(T("thPlayer"))}</th><th>${esc(T("laPos"))}</th>${temPais ? `<th>${esc(T("thNat"))}</th>` : ""}${temIdade ? `<th class="num">${esc(T("thAge"))}</th>` : ""}</tr></thead>
      <tbody>${lista.map((p) => `<tr><td class="num">${esc(p[1] ?? "")}</td><td class="nome">${esc(p[0])}</td><td>${LA_POS[p[2]] ? esc(T(LA_POS[p[2]])) : ""}</td>${temPais ? `<td class="pais">${TM.paisHtml(p[3])}</td>` : ""}${temIdade ? `<td class="num">${esc(TM.idade(p[4], p[5]))}</td>` : ""}</tr>`).join("")}</tbody></table>
      <p class="note">${esc(e.nota)}${e.fontes ? ` ${e.fontes.map(([n, h]) => `<a href="${esc(h)}">${esc(n)}</a>`).join(", ")}` : ""} <a href="${e.href}">${esc(T("laPaginaTime"))} ›</a></p></div></details>`;
  }).join("");
  return `<section class="section cat-cl" id="elencos">${sectionHead(T("laJogadores"))}<p class="note la-topo">${esc(T("clJogNota", { n: els.length, t: Object.keys(CLM.paises).length }))}</p>${fichas}</section>`;
}
/* só matérias da própria competição: as da seção Liga dos Campeões (masculino) e as marcadas com clf (feminino) */
const clNoticias = (fem) => sorted.filter((n) => esporteDe(n) === "futebol" && (fem ? (n.tags || []).includes("clf") : n.cat === "cl")).slice(0, 6);
function clMasc() {
  const { prox, conf, feitos, todosProx } = clDados();
  const lt = clTimes();
  const quando = fmt({ day: "numeric", month: "long", year: "numeric" }).format(new Date(CLM.atualizado));
  const fonte = `<p class="note la-fonte">${esc(T("campManualN", { d: quando }))} ${linksFonte(CLM.fontes)}</p>`;
  const ultRodada = feitos.length ? Math.max(...feitos.map((g) => g.r)) : 0;
  const proxRodada = todosProx.length ? todosProx[0].r : 0;
  const notaHora = prox.some((g) => g.semHora) ? `<p class="note">${esc(T("clHoraNota"))}</p>` : "";
  const campeao = `<p class="camp-champ">${esc(T("champ"))} ${clEscudoHist("RSA", "Mamelodi Sundowns")}<b>Mamelodi Sundowns</b> (2025/26).</p>`;
  const visao = `${campeao}
    ${proxRodada ? laCard(`${esc(T("campNext"))} <span>· ${esc(T("clRodadaX", { x: proxRodada }))}</span>`, "jogos", clGrade(todosProx.filter((g) => g.r === proxRodada)), notaHora) : ""}
    ${ultRodada ? laCard(`${esc(T("laJogos"))} <span>· ${esc(T("clRodadaX", { x: ultRodada }))}</span>`, "jogos", clGrade(feitos.filter((g) => g.r === ultRodada))) : ""}
    ${CLM.artilharia && CLM.artilharia.length ? laCard(esc(T("laArtTop")), "estatisticas", clStTabela(CLM.artilharia, T("artGols"), 5)) : ""}
    ${ad("meio")}
    ${selNoticiasHtml(clNoticias(false), T("clNomeM"), "")}`;
  /* jogos: próximas rodadas e resultados, por rodada */
  const rodadas = (lista) => [...new Set(lista.map((g) => g.r))];
  const jogos = `${todosProx.length ? `<section class="section cat-cl" id="proximos">${sectionHead(T("campNext"))}${notaHora}
      ${rodadas(todosProx).map((r) => { const l = todosProx.filter((g) => g.r === r); return `<h3 class="camp-grupo">${esc(T("clRodadaX", { x: r }))}</h3>${clGrade(l)}${l.some((g) => !g.d) ? `<p class="note">${esc(T("clConfNota"))}</p>` : ""}`; }).join("")}</section>` : ""}
    ${feitos.length ? `<section class="section cat-cl" id="resultados">${sectionHead(T("laResTodos"))}
      ${rodadas(feitos).map((r, i) => { const l = feitos.filter((g) => g.r === r); return `<details class="la-mes"${i ? "" : " open"}><summary>${esc(T("clRodadaX", { x: r }))} <span>${esc(T("laJogosQt", { n: l.length }))}</span></summary>${clGrade(l)}</details>`; }).join("")}</section>` : ""}`;
  const corpo = selAbas([
    ["visao-geral", "laVisao", visao],
    ["jogos", "laJogos", jogos],
    ["tabela", "laTabela", `<section class="section cat-cl">${sectionHead(T("laTabela") + " · " + T("campSeason", { s: CLM.temporada }))}${clTabela(lt)}</section>`],
    ["estatisticas", "laStats", clStats(lt)],
    ["jogadores", "laJogadores", clJogadores()],
    ["historia", "clHist", HI.clHist(clEscudoHist)]
  ], "", fonte);
  return { corpo, lado: `${clLideres()}${HI.painel("cl")}` };
}
/* escudo de um clube da história (pelo país e pelo nome; sem escudo conhecido, círculo com as iniciais) */
const clEscudoHist = (code, nome) => TM.escudo(code, nome, null, 32);
function clFem() {
  const px = "f-";
  const H = HI.util.H;
  const [ano, c, cp, p, v, vp] = H.clfFinais[0];
  const [gc, gf] = p.split("–").map(Number);
  const linha = (nome, code, meu, deles) => `<div class="lm-r${meu > deles ? " w" : meu < deles ? " l" : ""}">${TM.escudo(code, nome)}<span class="n">${esc(nome)}</span><b class="s">${esc(meu)}</b></div>`;
  const final = `<div class="lm-grid"><div class="lm"><div class="lm-t">${linha(c, cp, gc, gf)}${linha(v, vp, gf, gc)}</div><div class="lm-st"><span class="ft">${esc(T("laFim"))}</span><span class="dt">${esc(clDia("2026-11-15"))}</span></div></div></div>`;
  const jogosF = D.FIXTURES.filter((f) => f.cat === "fem" && f.club);
  const visao = `<p class="camp-champ">${esc(T("fAtualF", { x: "§" })).replace("§", `${clEscudoHist(cp, c)}<b>${esc(c)}</b>`)} (${ano}).</p>
    <p class="gen-desc">${esc(T("clfDesc"))}</p>
    ${laCard(esc(T("clFinalF", { a: ano })), px + "historia", final, `<p class="note">${esc(T("clFinalFNota"))}</p>`)}
    ${jogosF.length ? `<section class="section">${sectionHead(T("agenda"))}${tzHint()}<div class="panel">${agendaList(0, jogosF)}</div></section>` : ""}
    ${ad("meio")}
    ${selNoticiasHtml(clNoticias(true), T("clNomeF"), px)}`;
  const fonte = `<p class="note la-fonte">${esc(T("sources"))}: ${linksFonte(H.clfFontes2026)}.</p>`;
  const corpo = selAbas([["visao-geral", "laVisao", visao], ["historia", "clHist", HI.clfHist()]], px, fonte);
  return { corpo, lado: HI.painel("clFem") };
}
function clPage() {
  const M = clMasc(), F = clFem();
  const GENS = [["masculino", "gMasc", M], ["feminino", "gFem", F]];
  const tit = (nome, g) => `<span data-gen-t="${g}"${nome.length > 24 ? ' class="t-longo"' : ""}${g === "feminino" ? " hidden" : ""}>${esc(nome)}</span>`;
  const barra = `<nav class="gen-bar gen-seg" role="tablist" aria-label="${esc(T("abasLabel"))}">${GENS.map(([g, kk], i) => `<a class="gb" role="tab" href="#${g}" data-gen="${g}" id="gb-${g}" aria-controls="${g}" aria-selected="${!i}">${esc(T(kk))}</a>`).join("")}</nav>`;
  const feitos = (CLM.resultados || []);
  const rodadas = feitos.length ? Math.max(...feitos.map((g) => g.r)) : 0;
  const sub = T("clSub", { s: CLM.temporada, n: Object.keys(CLM.paises).length, r: rodadas, t: 6 });
  return `<div class="layout sel-pg cl-pg" data-gen-abas data-inicial="masculino"><div class="article camp">
    <header class="la-head">${trofeuCaixa("cl")}
      <div class="la-head-t"><h1><span class="la-kicker">${esc(T("clKicker"))}</span> ${tit(T("clNomeM"), "masculino")}${tit(T("clNomeF"), "feminino")}</h1>
        <p class="la-sub" data-gen-t="masculino">${esc(sub)}</p></div>
      ${barra}</header>
    ${GENS.map(([g, kk, x]) => `<section class="gen-painel" data-gen="${g}" id="${g}" role="tabpanel" aria-labelledby="gb-${g}"><h2 class="gen-h">${esc(T(kk))}</h2>${x.corpo}</section>`).join("")}
  </div><aside class="sidebar">${GENS.map(([g, , x]) => `<div class="gen-painel" data-gen="${g}">${x.lado}</div>`).join("")}${ad("lateral")}</aside></div>`;
}
/* página Seleções: atalhos para as três competições de seleções */
function selCompsHtml() {
  const itens = [[u(CATS.can.route), catName("can"), "can"], ...["chan", "mundq"].filter((k) => ESP.temFut(k)).map((k) => [ESP.futUrl(k), L(ESP.NOMES_FUT[k]), k])];
  const sub = (k) => { const g = selGrupos(k).filter((x) => !x.segundos); const n = new Set(g.flatMap((x) => x.linhas.map((r) => r[1]))).size; return k === "can" ? T("selSubCan", { g: g.length, n }) : k === "chan" ? T("selSubChan", { n }) : T("selSubMund", { g: g.length, n }); };
  return `<section class="section cat-can">${sectionHead(T("selCompsT"))}<ul class="camp-dir sel-comps">${itens.map(([href, nome, k]) => `<li><a href="${href}"><span class="pais">${esc(nome)}</span><span class="liga">${esc(sub(k))}</span></a></li>`).join("")}</ul></section>`;
}
const TROFEU = `<svg viewBox="0 0 48 48" width="40" height="40" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M15 8h18v10a9 9 0 0 1-18 0z"/><path d="M15 11H8v3a7 7 0 0 0 7 7M33 11h7v3a7 7 0 0 1-7 7"/><path d="M24 27v7M17 40h14M19 34h10v6H19z"/></svg>`;
/* ilustrações originais no topo das páginas da CAN 2027, da Liga dos Campeões da CAF e das Eliminatórias da Copa
   (no lugar das fotos de taças): mesmo estilo e tamanho, sem taças, letras ou logotipos da CAF ou da FIFA.
   CAN 2027: fundo no verde do botão Masculino (--brand), África no dourado do ponto do logotipo (--gold) e estrela branca. Liga dos Campeões: fundo verde, escudo genérico e bola dourada.
   Eliminatórias da Copa: fundo verde-escuro, África amarela e bola. Desenhadas para o site (silhueta da África a partir
   do Natural Earth, domínio público). As outras competições ficam com o ícone simples */
const ILUS = {
  can: '<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false"><rect width="48" height="48" fill="#1A5C38"/><path d="M19.6 36.7L17.1 30.8L18.2 26.9L17.3 24.2L17.7 24L15.2 21.1L16 20.6L15.8 18.4L15 17.9L13.8 18.3L12.5 17L9.3 18L5.8 18L3.6 16.4L2.4 13.7L1.5 13.3L1.6 12.8L2.3 12.8L1.3 12L2.2 10.4L2 8.5L2.9 6.8L4.8 4.6L6.3 3.9L7.1 2.1L9 0.5L10.9 1L12.5 0.3L15.6 0.2L17.1 0.2L16.6 2L20.9 3.8L22.2 2.4L25.9 3.5L28.4 3.1L28.7 5L27.7 4.1L32.1 11.8L34.3 13.5L33.9 14.1L35.3 14.6L38.3 13.6L38.7 14.5L37.1 18L32.3 23.4L32.9 29.2L29.4 31.9L29.6 34.3L28.1 35.2L27.7 36.8L24.9 39.4L21.4 40L20.6 39.7L19.6 36.7ZM37.7 27.9L38 29.7L35.5 35L33.9 35L34.2 32.7L34.8 30.1L36.2 29.6L37.7 27.9Z" fill="#E0A11B" transform="translate(5 7) scale(0.82)"/><path d="M37.5 5.4L38.9 9.1L42.8 9.3L39.7 11.7L40.8 15.5L37.5 13.4L34.2 15.5L35.3 11.7L32.2 9.3L36.1 9.1Z" fill="#FFFFFF"/></svg>',
  cl: '<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false"><rect width="48" height="48" fill="#1E6B44"/><path d="M24 6.5 37.5 11v11.5c0 9.2-5.9 15.6-13.5 19-7.6-3.4-13.5-9.8-13.5-19V11z" fill="#145234" stroke="#F3E3B0" stroke-width="2" stroke-linejoin="round"/><circle cx="24" cy="23.5" r="7.8" fill="#E9B949" stroke="#145234" stroke-width="1.1"/><path d="M24 20.2L27.1 22.5L25.9 26.2L22.1 26.2L20.9 22.5Z" fill="#145234"/><path d="M24 20.2L24 15.7M27.1 22.5L31.4 21.1M25.9 26.2L28.6 29.8M22.1 26.2L19.4 29.8M20.9 22.5L16.6 21.1" stroke="#145234" stroke-width="1.1" stroke-linecap="round"/></svg>',
  mundq: '<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false"><rect width="48" height="48" fill="#0E2D20"/><path d="M19.6 36.7L17.1 30.8L18.2 26.9L17.3 24.2L17.7 24L15.2 21.1L16 20.6L15.8 18.4L15 17.9L13.8 18.3L12.5 17L9.3 18L5.8 18L3.6 16.4L2.4 13.7L1.5 13.3L1.6 12.8L2.3 12.8L1.3 12L2.2 10.4L2 8.5L2.9 6.8L4.8 4.6L6.3 3.9L7.1 2.1L9 0.5L10.9 1L12.5 0.3L15.6 0.2L17.1 0.2L16.6 2L20.9 3.8L22.2 2.4L25.9 3.5L28.4 3.1L28.7 5L27.7 4.1L32.1 11.8L34.3 13.5L33.9 14.1L35.3 14.6L38.3 13.6L38.7 14.5L37.1 18L32.3 23.4L32.9 29.2L29.4 31.9L29.6 34.3L28.1 35.2L27.7 36.8L24.9 39.4L21.4 40L20.6 39.7L19.6 36.7ZM37.7 27.9L38 29.7L35.5 35L33.9 35L34.2 32.7L34.8 30.1L36.2 29.6L37.7 27.9Z" fill="#F4CC3C" transform="translate(4 5) scale(0.82)"/><circle cx="37" cy="36.5" r="7" fill="#FFFFFF" stroke="#0E2D20" stroke-width="1"/><path d="M37 33.6L39.8 35.6L38.7 38.9L35.3 38.9L34.2 35.6Z" fill="#0E2D20"/><path d="M37 33.6L37 29.5M39.8 35.6L43.7 34.3M38.7 38.9L41.1 42.2M35.3 38.9L32.9 42.2M34.2 35.6L30.3 34.3" stroke="#0E2D20" stroke-width="1" stroke-linecap="round"/></svg>'
};
const trofeuCaixa = (k) => (ILUS[k] ? `<span class="la-logo la-ilus" aria-hidden="true">${ILUS[k]}</span>` : `<span class="la-logo la-trofeu" aria-hidden="true">${TROFEU}</span>`);

/* grupos das competições africanas e seção "Mais esportes" (arquivo build-esportes.js) */
/* abas Masculino e Feminino e "Em números" dos outros esportes (arquivo build-abas.js) */
const ABAS = require("./build-abas.js")({ D, esc, L, T, fmt });
const ESP = require("./build-esportes.js")({ D, CAMP, NEWS, cfg, esc, L, T, u, ad, sectionHead, sidebar, timeTag, fmt, fmtDay, fmtTime, tzHint, storyCard, sorted, LANGS, LOCALE, bandeira, escudo: (code, nome) => TM.escudo(code, nome), ABAS, painelFut: (k) => HI.painel(k), futFem: { canf: () => HI.canfHtml(), clf: () => HI.clfHtml() }, compSel: (k) => compSelPage(k), getLang: () => lang });
/* página de cada time dos campeonatos nacionais (arquivo build-times.js) */
const TM = require("./build-times.js")({ D, CAMP, AUTO, CATS, esc, L, T, u, sectionHead, sidebar, storyCard, sorted, timeTag, fmt, fmtDay, fmtTime, tzHint, bandeira, campTitle, LOCALE, centralLiga: (c) => centralLiga(c), getLang: () => lang, ad, linhasLiga: (c) => HI.linhasLiga(c) });
/* história, títulos e recordes (arquivo build-historia.js, dados em conteudo/historia.js) */
const HI = require("./build-historia.js")({ D, esc, L, T, C, u, CATS, bandeira, sectionHead, fmt });
/* Central de jogos, Países, Especiais, assinatura, compartilhamento, JSON-LD e RSS (arquivo build-extras.js) */
const EX = require("./build-extras.js")({ D, CAMP, NEWS, esc, L, T, u, bandeira, teamName, teamCode, timeTag, fmtDay, fmtTime, absUrl, pathOf, brand, storyCard, sectionHead, LOCALE, PREFIX, getLang: () => lang });
const GEN = require("./build-generos.js")({ D, X, CATS, ESP, HI, sorted, esc, L, T, u, storyCard, agendaList, tzHint, watchHtml, sectionHead, LOCALE, getLang: () => lang });
/* janela Países do cabeçalho e página de cada país: país, depois gênero, depois esporte (arquivo build-paises.js) */
const PA = require("./build-paises.js")({ D, CAMP, sorted, ESP, HI, EX, CATS, AUTO, ISO2, esc, L, T, C, u, bandeira, storyCard, tzHint, LOCALE, fmt, getLang: () => lang,
  SEL: { SELD, selJogos, selJogosF, selGrupos, linksFonte, diaSel, timeTag, fmtDay, fmtTime,
    fontesMundq: () => MUNDQ_FONTES.map(([k, h]) => `<a href="${esc(h)}">${esc(T(k))}</a>`).join(", ") } });

/* árabe: as traduções ficam em conteudo/traducao-ar.js; o que faltar aparece em francês */
const AR = require("./conteudo/traducao-ar.js");
const arChave = (s) => require("crypto").createHash("sha1").update(s).digest("hex").slice(0, 10);
D.LANGS.ar = "ar";
X.LANG_NAMES.ar = "العربية";
let semAr = 0;
function traduzAr(o) {
  const t = (s) => (typeof s === "string" && s.trim() ? AR[arChave(s)] : s);
  const r = Array.isArray(o.pt) ? o.pt.map(t) : t(o.pt);
  if (Array.isArray(r) ? r.every((x) => x !== undefined) : r !== undefined) return r;
  semAr++;
  return o.fr ?? o.en ?? o.pt;
}
(function preencher(o, vistos) {
  if (!o || typeof o !== "object" || vistos.has(o)) return;
  vistos.add(o);
  if (!Array.isArray(o) && o.pt !== undefined && (o.fr !== undefined || o.en !== undefined) && o.ar === undefined) o.ar = traduzAr(o);
  for (const k of Object.keys(o)) preencher(o[k], vistos);
})([D, X, NEWS, CAMP, require("./conteudo/esportes.js")], new Set());
if (semAr) console.log(`Árabe: ${semAr} textos sem tradução, mostrados em francês nas páginas em árabe.`);

/* ---------- páginas ---------- */
Object.assign(D.UI, {
  hmBlocos: { pt: "Por competição e esporte", fr: "Par compétition et sport", en: "By competition and sport", ar: "حسب البطولة والرياضة" },
  hmVerTodas: { pt: "Ver todas", fr: "Tout voir", en: "See all", ar: "عرض الكل" },
  hmMais: { pt: "Mais notícias", fr: "Plus d'actualité", en: "More stories", ar: "المزيد من الأخبار" },
  hmVerMais: { pt: "Ver mais notícias", fr: "Voir plus d'articles", en: "Show more stories", ar: "عرض المزيد من الأخبار" },
  hmTodas: { pt: "Todas as notícias, por competição", fr: "Toute l'actualité, par compétition", en: "All stories, by competition", ar: "كل الأخبار حسب البطولة" }
});
/* quantas matérias aparecem em "Mais notícias" antes do botão Ver mais (o botão mostra mais 12 por vez) */
const HOME_MAIS = 12;
function homePage() {
  /* início: a manchete e três destaques; depois um bloco por competição ou esporte (as três mais novas de cada,
     com o link para a aba da página Notícias); por fim as que sobraram, da mais nova para a mais antiga, com o
     botão Ver mais. Cada matéria aparece uma vez só. Sem JavaScript, a lista inteira aparece */
  const [lead, ...resto] = sorted;
  const destaques = resto.slice(0, 3);
  const usadas = new Set([lead, ...destaques].map((n) => n.slug));
  const chaves = ["can", "cl", "cc", "ligas", "sel", ...ESP.ESPORTES.map((e) => e.id)];
  const blocos = chaves.map((k) => {
    const lista = sorted.filter((n) => ntComp(n) === k && !usadas.has(n.slug)).slice(0, 3);
    if (!lista.length) return "";
    lista.forEach((n) => usadas.add(n.slug));
    const e = ESP.ESPORTES.find((x) => x.id === k);
    const nome = e ? L(e.nome) : catName(k);
    const href = `${u("noticias")}#${k}${ntTem(k, "m") ? "" : "-feminino"}`;
    return `<section class="hm-bloco"><div class="hm-bloco-h"><h3>${esc(nome)}</h3><a href="${href}">${esc(T("hmVerTodas"))} ›</a></div>
      <ul>${lista.map((n) => `<li><a href="${newsUrl(n)}"><span class="t">${esc(tituloVis(n))}</span><span class="date">${esc(dateLabel(n))}</span></a></li>`).join("")}</ul></section>`;
  }).join("");
  const demais = sorted.filter((n) => !usadas.has(n.slug));
  return `<div class="home">
    <div class="home-top">${leadCard(lead)}<div class="side-stories">${destaques.map(storyCard).join("")}</div></div>
    ${ad("topo")}
    ${blocos ? `<section class="section" aria-labelledby="sec-blocos">${sectionHead(T("hmBlocos"), null, null, "sec-blocos")}<div class="hm-blocos">${blocos}</div></section>` : ""}
    ${demais.length ? `<section class="section" aria-labelledby="sec-ultimas">${sectionHead(T("hmMais"), null, null, "sec-ultimas")}
      <div class="grid-stories" data-ver-mais="${HOME_MAIS}">${demais.map(storyCard).join("")}</div>
      <p class="hm-mais"><button type="button" class="hm-btn" data-ver-mais-btn hidden>${esc(T("hmVerMais"))}</button><a href="${u("noticias")}">${esc(T("hmTodas"))} ›</a></p></section>` : ""}
  </div>`;
}

/* páginas das competições: tabelas, grupos, história e títulos. As notícias ficam no Início e na página Notícias */
const CAT_FEM_UI = {
  descF_can: { pt: "A CAN Feminina: as seleções campeãs e todas as finais.", fr: "La CAN féminine : les sélections championnes et toutes les finales.", en: "The Women's AFCON: every champion and every final.", ar: "كأس أمم أفريقيا للسيدات: المنتخبات البطلة وجميع النهائيات." },
  descF_cl: { pt: "A Liga dos Campeões Feminina da CAF: os próximos jogos e as campeãs de cada edição.", fr: "La Ligue des champions féminine de la CAF : les prochains matchs et les championnes de chaque édition.", en: "The CAF Women's Champions League: upcoming games and every winner.", ar: "دوري أبطال أفريقيا للسيدات: المباريات المقبلة وبطلات كل نسخة." },
  descF_sel: { pt: "As seleções femininas da África: títulos da CAN Feminina e a Jogadora Africana do Ano.", fr: "Les sélections féminines africaines : le palmarès de la CAN féminine et la Joueuse africaine de l'année.", en: "Africa's women's national teams: Women's AFCON titles and the African Women's Player of the Year.", ar: "منتخبات السيدات في أفريقيا: ألقاب كأس الأمم للسيدات وأفضل لاعبة أفريقية." },
  semCcF: { pt: "A CAF não tem uma Copa das Confederações feminina. A competição continental dos clubes femininos é a Liga dos Campeões Feminina.", fr: "La CAF n'organise pas de Coupe de la Confédération féminine. La compétition continentale des clubs féminins est la Ligue des champions féminine.", en: "CAF has no women's Confederation Cup. The continental competition for women's clubs is the Women's Champions League.", ar: "لا ينظم الكاف كأس كونفدرالية للسيدات. والمسابقة القارية لأندية السيدات هي دوري أبطال أفريقيا للسيدات." },
  semLigasF: { pt: "Ainda não temos as tabelas das ligas nacionais femininas. Por enquanto, os clubes femininos aparecem na Liga dos Campeões Feminina.", fr: "Nous n'avons pas encore les classements des championnats nationaux féminins. Pour l'instant, les clubs féminins figurent dans la Ligue des champions féminine.", en: "We don't have women's national league tables yet. For now, women's clubs appear under the Women's Champions League.", ar: "لا تتوفر لدينا بعد جداول الدوريات النسائية المحلية. وتظهر أندية السيدات حاليًا في دوري أبطال أفريقيا للسيدات." },
  verClf: { pt: "Liga dos Campeões Feminina", fr: "Ligue des champions féminine", en: "Women's Champions League", ar: "دوري أبطال أفريقيا للسيدات" }
};
Object.assign(D.UI, CAT_FEM_UI);
const FEM_PAINEL = { can: "canFem", cl: "clFem", cc: "fem", sel: "selFem", ligas: "fem" };
function categoryPage(k) {
  const temNoticias = sorted.some((n) => n.cat === k && esporteDe(n) === "futebol");
  let corpo = "";
  if (k === "can") corpo = HI.qualHtml() + ad("meio") + HI.canHtml();
  if (k === "cl") corpo = `<section class="section cat-cl">${sectionHead(T("groupsTitle"))}${groupsHtml(D.CL_GROUPS, "cl")}<p class="note">${esc(T("clNote"))}</p></section>${ad("meio")}${HI.clHtml()}`;
  if (k === "cc") corpo = `<section class="section cat-cc">${sectionHead(T("groupsTitle"))}${groupsHtml(D.CC_GROUPS, "cc")}<p class="note">${esc(T("ccNote"))}</p></section>${ad("meio")}${HI.ccHtml()}`;
  if (k === "ligas") corpo = `${mapaPagina()}<section class="section cat-ligas">${sectionHead(T("champsTitle"))}${leaguesHtml()}</section>`;
  if (k === "sel") corpo = selCompsHtml() + HI.selHtml();
  const masc = `<p class="gen-desc">${esc(L(CATS[k].desc))}</p>
    ${temNoticias ? `<p class="page-links"><a href="${u("noticias")}#${k}">${esc(T("newsOf", { x: catName(k) }))} ›</a></p>` : ""}${corpo}`;
  /* aba Feminino: o equivalente feminino da competição, quando existe */
  const noticiasF = ntTem(k, "f") ? `<p class="page-links"><a href="${u("noticias")}#${k}-feminino">${esc(T("newsOf", { x: k === "can" ? L(ESP.NOMES_FUT.canf) : k === "cl" ? T("verClf") : `${catName(k)} · ${T("gFem")}` }))} ›</a></p>` : "";
  const jogosF = D.FIXTURES.filter((f) => f.cat === "fem" && (k === "cl" ? f.club : !f.club));
  const agendaF = jogosF.length ? `<section class="section">${sectionHead(T("agenda"))}${tzHint()}<div class="panel">${agendaList(0, jogosF)}</div></section>` : "";
  const linkClf = `<p class="page-links"><a href="${u(CATS.cl.route)}#feminino">${esc(T("verClf"))} ›</a></p>`;
  const fem = {
    can: () => `<p class="gen-desc">${esc(T("descF_can"))}</p>${noticiasF}${agendaF}${HI.canfHtml()}`,
    cl: () => `<p class="gen-desc">${esc(T("descF_cl"))}</p>${noticiasF}${agendaF}${HI.clfHtml()}`,
    cc: () => `<div class="gen-vazio"><p>${esc(T("semCcF"))}</p>${linkClf}</div>`,
    sel: () => `<p class="gen-desc">${esc(T("descF_sel"))}</p>${noticiasF}${agendaF}${HI.selFemHtml()}`,
    ligas: () => `<div class="gen-vazio"><p>${esc(T("semLigasF"))}</p>${linkClf}</div>`
  }[k]();
  return ad("topo") + ABAS.pagina({
    cabeca: `<div class="page-head cat-${k}"><h1>${esc(catName(k))}</h1></div>`,
    corpo: { masculino: masc, feminino: fem },
    lado: { masculino: k === "ligas" ? "" : HI.painel(k), feminino: HI.painel(FEM_PAINEL[k]) },
    ad: ad("lateral"),
    classe: k === "ligas" ? "lg-mapa" : ""
  });
}

/* página Seleções: o seletor dos 54 países, por região. O país leva direto à página da seleção, com as abas Masculino
   e Feminino. A história da CAN está na aba Em números da página CAN 2027, com o Jogador Africano do Ano */
function selPage() {
  return ad("topo") + `<div class="layout"><div>
    <div class="page-head cat-sel"><h1>${esc(catName("sel"))}</h1><p>${esc(T("paisesDesc"))}</p></div>
    <div class="sel-paises" id="paises">${PA.janela()}</div>
  </div><aside class="sidebar">${PA.regioesLado()}${ad("lateral")}</aside></div>`;
}

/* página Notícias: todas as notícias, separadas por competição e por esporte */
/* página Notícias: uma aba por competição ou esporte, e em cada uma Masculino ou Feminino. Cada aba mostra só as
   notícias daquela competição. Cada matéria entra numa competição só (ntComp) e num gênero ou nos dois (ntGen).
   O script troca as abas; sem JavaScript, a lista inteira aparece. */
Object.assign(D.UI, {
  ntComps: { pt: "Competições e esportes", fr: "Compétitions et sports", en: "Competitions and sports", ar: "البطولات والرياضات" },
  ntGenero: { pt: "Masculino ou feminino", fr: "Masculin ou féminin", en: "Men or women", ar: "الرجال أو السيدات" },
  ntMais: { pt: "Mais notícias · {x}", fr: "Plus d'actualité · {x}", en: "More news · {x}", ar: "المزيد من الأخبار · {x}" },
  ntVazioM: { pt: "Ainda não publicamos notícias de {x} no masculino.", fr: "Pas encore d'actualité {x} chez les hommes.", en: "No men's {x} stories yet.", ar: "لم ننشر بعد أخبارًا عن {x} للرجال." },
  ntVazioF: { pt: "Ainda não publicamos notícias de {x} no feminino.", fr: "Pas encore d'actualité {x} chez les femmes.", en: "No women's {x} stories yet.", ar: "لم ننشر بعد أخبارًا عن {x} للسيدات." },
  newsPageDesc: { pt: "Escolha a competição ou o esporte e depois masculino ou feminino. As notícias aparecem da mais nova para a mais antiga.", fr: "Choisissez la compétition ou le sport, puis masculin ou féminin. Les articles sont classés du plus récent au plus ancien.", en: "Pick a competition or a sport, then men or women. Stories are listed newest first.", ar: "اختر البطولة أو الرياضة ثم الرجال أو السيدات. تظهر الأخبار من الأحدث إلى الأقدم." }
});
/* a competição da matéria: o esporte, fora do futebol; no futebol feminino, a marca da competição (clf, canf) */
const ntComp = (n) => {
  if (esporteDe(n) !== "futebol") return esporteDe(n);
  if (n.cat !== "fem") return n.cat;
  const t = n.tags || [];
  return t.includes("clf") ? "cl" : t.includes("canf") ? "can" : "sel";
};
const ntGen = (n) => (n.genero === "misto" ? ["m", "f"] : n.genero === "fem" || n.cat === "fem" ? ["f"] : ["m"]);
const ntTem = (k, g) => sorted.some((n) => ntComp(n) === k && ntGen(n).includes(g));
function noticiasPage() {
  const gm = T("gMasc"), gf = T("gFem");
  const abas = [];
  for (const k of ["can", "cl", "cc", "ligas", "sel"]) {
    if (!ntTem(k, "m") && !ntTem(k, "f")) continue;
    const nome = catName(k);
    const nf = k === "can" ? L(ESP.NOMES_FUT.canf) : k === "cl" ? T("verClf") : `${nome} · ${gf}`;
    abas.push([k, nome, k === "can" || k === "cl" || k === "cc" ? nome : `${nome} · ${gm}`, nf]);
  }
  for (const e of ESP.ESPORTES) if (ntTem(e.id, "m") || ntTem(e.id, "f")) abas.push([e.id, L(e.nome), `${L(e.nome)} · ${gm}`, `${L(e.nome)} · ${gf}`]);
  const vazio = (k, nome, g) => (k === "cc" && g === "f" ? T("semCcF") : T(g === "f" ? "ntVazioF" : "ntVazioM", { x: nome }));
  const chips = abas.map(([k, nome, nm, nf], i) => `<a class="nt-c" role="tab" href="#${k}" data-nt-k="${k}" aria-selected="${!i}" data-nm="${esc(nm)}" data-nf="${esc(nf)}" data-vm="${esc(vazio(k, nome, "m"))}" data-vf="${esc(vazio(k, nome, "f"))}">${esc(nome)}</a>`).join("");
  const generos = [["masculino", gm], ["feminino", gf]].map(([g, t], i) => `<a class="nt-g" role="tab" href="#${abas[0][0]}${i ? "-feminino" : ""}" data-nt-g="${g}" aria-selected="${!i}">${esc(t)}</a>`).join("");
  const cartoes = sorted.map((n) => storyCard(n).replace('<a class="story"', `<a class="story" data-k="${esc(ntComp(n))}" data-g="${ntGen(n).join(" ")}"`)).join("");
  return `<div class="page-head"><h1>${esc(T("news"))}</h1><p>${esc(T("newsPageDesc"))}</p></div>
    <div class="nt" data-nt data-n1="${esc(T("gNews1"))}" data-n2="${esc(T("gNews2"))}" data-nn="${esc(T("gNewsN", { n: "{n}" }))}">
      <div class="nt-cs" role="tablist" aria-label="${esc(T("ntComps"))}" data-nt-cs>${chips}</div>
      <div class="nt-gs" role="tablist" aria-label="${esc(T("ntGenero"))}">${generos}</div>
      <p class="nt-info" data-nt-info aria-live="polite"></p>
      <div class="grid-stories nt-lista" role="tabpanel">${cartoes}</div>
      <p class="nt-vazio" data-nt-vazio hidden></p>
    </div>`;
}

function agendaPage() {
  return `<div class="layout"><div>
    <div class="page-head"><h1>${esc(T("agenda"))}</h1><p>${esc(T("agendaDesc"))}</p>${tzHint()}</div>
    <div class="panel">${agendaList()}</div>
    <p class="note">${esc(T("agendaNote"))} <a href="${u("onde-assistir")}">${esc(T("watchLink"))}</a></p>
  </div><aside class="sidebar">${ad("lateral")}<section class="panel"><h2>${esc(T("keyDates"))}</h2>${datesList()}</section></aside></div>`;
}

/* aba Eliminatórias Copa do Mundo da página Tabelas: as tabelas finais dos nove grupos africanos das eliminatórias da
   Copa de 2026 (dados da API), conferidas em 31/12/2026 com os resultados dos 260 jogos publicados pela FIFA: as nove
   tabelas batem. A única diferença é um erro de digitação na lista da FIFA (República Centro-Africana 1-2 Madagascar, em
   19/3/2025); a CAF, na matéria da 5ª rodada, dá 1-4, o placar que a tabela usa. O primeiro de cada grupo foi à Copa; os quatro melhores segundos (os que jogaram a semifinal da
   repescagem africana) ficam marcados. A Eritreia desistiu antes do início e não entra no Grupo E.
   Os grupos das eliminatórias de 2030 ainda não foram sorteados: não há tabela, só o aviso */
Object.assign(D.UI, {
  tbMundq: { pt: "Eliminatórias Copa do Mundo 2026", fr: "Éliminatoires Coupe du monde 2026", en: "2026 World Cup qualifiers", ar: "تصفيات كأس العالم 2026" },
  tbMundq26: { pt: "Copa do Mundo 2026 (encerradas)", fr: "Coupe du monde 2026 (terminées)", en: "2026 World Cup (completed)", ar: "كأس العالم 2026 (انتهت)" },
  tbMundq30: { pt: "Eliminatórias de 2030: grupos ainda não sorteados", fr: "Éliminatoires 2030 : groupes pas encore tirés au sort", en: "2030 qualifiers: groups not yet drawn", ar: "تصفيات 2030: لم تُسحب قرعة المجموعات بعد" },
  tbMundqNota: { pt: "Classificação final da primeira fase das eliminatórias africanas. O primeiro de cada grupo foi à Copa do Mundo de 2026; os quatro melhores segundos colocados disputaram a repescagem africana. A Eritreia desistiu antes do início, e o Grupo E teve cinco seleções.", fr: "Classement final de la première phase des éliminatoires africaines. Le premier de chaque groupe s'est qualifié pour la Coupe du monde 2026 ; les quatre meilleurs deuxièmes ont disputé les barrages africains. L'Érythrée a renoncé avant le début, et le groupe E a compté cinq sélections.", en: "Final standings of the first round of African qualifying. Each group winner qualified for the 2026 World Cup; the four best runners-up played the African play-offs. Eritrea withdrew before the start, so Group E had five teams.", ar: "الترتيب النهائي للدور الأول من التصفيات الأفريقية. تأهل متصدر كل مجموعة إلى كأس العالم 2026، وخاض أفضل أربعة منتخبات في المركز الثاني الملحق الأفريقي. انسحبت إريتريا قبل البداية، فضمت المجموعة E خمسة منتخبات." },
  tbMundqFonte: { pt: "Tabelas conferidas com os resultados de todos os jogos publicados pela FIFA e pela CAF. Fontes: {f}.", fr: "Classements vérifiés à partir des résultats de tous les matchs publiés par la FIFA et la CAF. Sources : {f}.", en: "Tables checked against the results of every game published by FIFA and CAF. Sources: {f}.", ar: "تم التحقق من الجداول بنتائج كل المباريات التي نشرها الفيفا والكاف. المصادر: {f}." },
  tbCafR5: { pt: "CAF, resultados da 5ª rodada", fr: "CAF, résultats de la 5e journée", en: "CAF, matchday 5 results", ar: "الكاف، نتائج الجولة الخامسة" },
  tbFifaRes: { pt: "FIFA, resultados das eliminatórias africanas", fr: "FIFA, résultats des éliminatoires africaines", en: "FIFA, African qualifying results", ar: "الفيفا، نتائج التصفيات الأفريقية" },
  tbFifaRep: { pt: "FIFA, repescagem africana", fr: "FIFA, barrages africains", en: "FIFA, African play-offs", ar: "الفيفا، الملحق الأفريقي" },
  tbCafRep: { pt: "CAF, repescagem africana", fr: "CAF, barrages africains", en: "CAF, African play-offs", ar: "الكاف، الملحق الأفريقي" },
  tbVerComp: { pt: "Página das eliminatórias", fr: "Page des éliminatoires", en: "Qualifiers page", ar: "صفحة التصفيات" },
  tbCafE: { pt: "CAF, Grupo E com cinco seleções", fr: "CAF, groupe E à cinq sélections", en: "CAF, five-team Group E", ar: "الكاف، المجموعة E بخمسة منتخبات" }
});
const MUNDQ_FONTES = [
  ["tbFifaRes", "https://www.fifa.com/en/tournaments/mens/worldcup/canadamexicousa2026/articles/african-qualifying-results-fixtures-fifa-world-cup-26"],
  ["tbCafR5", "https://www.cafonline.com/news/2026-world-cup-african-qualifiers-group-by-group-breakdown-after-matchday-5/"],
  ["tbFifaRep", "https://www.fifa.com/en/tournaments/mens/worldcup/canadamexicousa2026/articles/african-play-offs-date-teams-fixtures"],
  ["tbCafRep", "https://www.cafonline.com/fifa-world-cup/news/everything-you-need-to-know-about-the-african-play-offs-for-the-2026-world-cup/"],
  ["tbCafE", "https://www.cafonline.com/fifa-world-cup/news/caf-world-cup-2026-qualifiers-the-state-of-play-as-africas-qualifying-resumes/"]
];
function tabelasMundqHtml() {
  const grupos = selGrupos("mundq").filter((g) => !g.segundos).map((g) => ({ ...g, linhas: g.linhas.filter((r) => r[2] > 0) }));
  if (!grupos.length) return "";
  /* os quatro melhores segundos: as seleções da semifinal da repescagem africana */
  const repesc = new Set(selJogos("mundq").filter((x) => x.fase === "psf").flatMap((x) => [x.c, x.f]));
  const zona = (r) => (r[0] === 1 ? ["ok", "zCopa26"] : repesc.has(r[1]) ? ["po", "zRepesc"] : null);
  const fontes = MUNDQ_FONTES.map(([k, h]) => `<a href="${esc(h)}">${esc(T(k))}</a>`).join(", ");
  return `<p class="tb-aviso">${esc(T("tbMundq30"))}</p>
    ${sectionHead(T("tbMundq26"), "competicoes/eliminatorias-copa-do-mundo-africa", T("tbVerComp"))}
    <p class="note tb-nota">${esc(T("tbMundqNota"))}</p>
    ${tbTabelas(grupos.map((g) => ({ nome: g.nome, linhas: g.linhas.map((r) => tbSel(r, zona(r))) })), "thSelecao")}
    <p class="note">${esc(T("tbMundqFonte", { f: "§" })).replace("§", fontes)}</p>`;
}

/* ---------- tabelas: o mesmo formato em todas as competições da página Tabelas ----------
   Colunas #, Seleção (ou Clube), J, V, E, D, SG e Pts, no modelo da tabela do grupo na página do país. No computador,
   dois grupos por linha (um só quando a tela não dá para os dois sem cortar nomes); no celular, um grupo por vez na
   largura da tela, e a tabela desliza para o lado quando não cabe, com a posição e o nome sempre à vista.
   grupos: [{ nome | cab, linhas: [{ pos, nome (html), j, v, e, d, sg, pts, z: [tipo, chave] } | { sub }], pe }].
   Número que falta vira "—"; a zona (z) marca a linha e entra na legenda */
Object.assign(D.UI, {
  tbCanf26: { pt: "CAN Feminina 2026 (encerrada)", fr: "CAN féminine 2026 (terminée)", en: "2026 Women's AFCON (completed)", ar: "كأس أمم أفريقيا للسيدات 2026 (انتهت)" },
  tbCanfNota: { pt: "Fase de grupos da CAN Feminina 2026, no Marrocos. As oito seleções marcadas jogaram as quartas de final.", fr: "Phase de groupes de la CAN féminine 2026, au Maroc. Les huit sélections signalées ont disputé les quarts de finale.", en: "Group stage of the 2026 Women's AFCON in Morocco. The eight highlighted teams played the quarter-finals.", ar: "دور المجموعات في كأس أمم أفريقيا للسيدات 2026 بالمغرب. خاضت المنتخبات الثمانية المميزة ربع النهائي." },
  tbClf26: { pt: "Liga dos Campeões Feminina 2026 (encerrada)", fr: "Ligue des champions féminine 2026 (terminée)", en: "2026 Women's Champions League (completed)", ar: "دوري أبطال أفريقيا للسيدات 2026 (انتهى)" },
  tbClfNota: { pt: "Fase de grupos, no Egito, de 1º a 8 de novembro de 2026. Os dois primeiros de cada grupo foram às semifinais; nos empates em pontos, a ordem é a da CAF, pelo confronto direto. O AS FAR foi campeão.", fr: "Phase de groupes, en Égypte, du 1er au 8 novembre 2026. Les deux premiers de chaque groupe ont joué les demi-finales ; en cas d'égalité de points, l'ordre est celui de la CAF, à la confrontation directe. L'AS FAR a remporté le titre.", en: "Group stage in Egypt, 1 to 8 November 2026. The top two in each group reached the semi-finals; teams level on points are ordered as CAF ranked them, on head-to-head. AS FAR won the title.", ar: "دور المجموعات في مصر من 1 إلى 8 نوفمبر 2026. تأهل أول فريقين من كل مجموعة إلى نصف النهائي، وعند التساوي في النقاط يُعتمد ترتيب الكاف بالمواجهات المباشرة. توّج الجيش الملكي باللقب." },
  tbMundqF: { pt: "Copa do Mundo Feminina 2027", fr: "Coupe du monde féminine 2027", en: "2027 Women's World Cup", ar: "كأس العالم للسيدات 2027" },
  tbMundqFNota: { pt: "Na África, a CAN Feminina 2026 valeu como eliminatória, sem grupos próprios. Classificadas: {c}. Na repescagem intercontinental: {r}.", fr: "En Afrique, la CAN féminine 2026 a servi d'éliminatoires, sans groupes propres. Qualifiées : {c}. Aux barrages intercontinentaux : {r}.", en: "In Africa, the 2026 Women's AFCON served as qualifying, with no separate groups. Qualified: {c}. In the inter-confederation play-offs: {r}.", ar: "في أفريقيا، كانت كأس أمم أفريقيا للسيدات 2026 هي التصفيات، دون مجموعات خاصة. المتأهلات: {c}. في الملحق العالمي: {r}." },
  tbVerCanf: { pt: "Grupos da CAN Feminina 2026", fr: "Groupes de la CAN féminine 2026", en: "2026 Women's AFCON groups", ar: "مجموعات كأس أمم أفريقيا للسيدات 2026" },
  tbConf: { pt: "Conferida em {d}.", fr: "Vérifié le {d}.", en: "Checked {d}.", ar: "رُوجع في {d}." },
  tbSemInfo: { pt: "Ainda sem informações.", fr: "Pas encore d'informations.", en: "No information yet.", ar: "لا توجد معلومات بعد." },
  zSF: { pt: "Semifinais", fr: "Demi-finales", en: "Semi-finals", ar: "نصف النهائي" }
});
const tbN = (x) => (x === null || x === undefined || x === "" ? "—" : x);
const tbSg = (x) => (typeof x === "number" && x > 0 ? "+" + x : tbN(x));
/* linha de seleção: [pos, código, J, V, E, D, SG, Pts] */
const tbSel = (r, z, extra = "") => ({ pos: r[0], nome: `<span class="tm-sel">${selTime(r[1])}${extra}</span>`, j: r[2], v: r[3], e: r[4], d: r[5], sg: r[6], pts: r[7], z });
/* clube com escudo, nome e a bandeira do país depois */
const tbClube = (nome, code, html) => `<span class="clube">${TM.escudo(code, nome)}${html || esc(nome)}${code ? bandeira(code).replace('class="bandeira"', 'class="bandeira depois"') : ""}</span>`;
const tbFontes = (lista) => `<p class="note">${esc(T("sources"))}: ${lista.map(([t, h]) => `<a href="${esc(h)}">${esc(t)}</a>`).join(", ")}.</p>`;
function tbTabelas(grupos, col, extra = []) {
  const usadas = [];
  const cab = `<tr><th class="num tb-pos">#</th><th class="tb-nome">${esc(T(col))}</th>${["thP", "thW", "thD", "thL", "thGD", "thPts"].map((k) => th(k, "num")).join("")}</tr>`;
  const linha = (r) => {
    if (r.sub) return `<tr class="tb-sub"><td colspan="8">${esc(r.sub)}</td></tr>`;
    if (r.z) usadas.push(r.z);
    return `<tr${r.z ? ` class="z-${r.z[0]}"` : ""}><td class="num tb-pos">${esc(tbN(r.pos))}</td><td class="tb-nome">${r.nome}</td><td class="num">${esc(tbN(r.j))}</td><td class="num">${esc(tbN(r.v))}</td><td class="num">${esc(tbN(r.e))}</td><td class="num">${esc(tbN(r.d))}</td><td class="num">${esc(tbSg(r.sg))}</td><td class="num"><b>${esc(tbN(r.pts))}</b></td></tr>`;
  };
  return `<div class="tb-grade">${grupos.map((g) => `<div class="tb-grupo">${g.cab || (g.nome ? `<h3 class="tb-gh">${esc(g.nome)}</h3>` : "")}<div class="table-wrap tb-wrap"><table class="tb-tab"><thead>${cab}</thead><tbody>${g.linhas.map(linha).join("")}</tbody></table></div>${g.pe || ""}</div>`).join("")}</div>${leg([...usadas, ...extra], false)}`;
}
const tbGrupoX = (g) => T("selGrupoX", { x: g });
/* eliminatórias da CAN 2027: os dois primeiros de cada grupo; no grupo com sede, a sede e o melhor dos outros */
function tbCanM() {
  const q = HI.util.H.canq;
  const grupos = q.grupos.map(([g, linhas]) => {
    const vai = HI.util.zona(linhas, q.sedes);
    return { nome: tbGrupoX(g), linhas: linhas.map((r, i) => tbSel([i + 1, ...r], vai.includes(r[0]) ? HI.util.canqLeg(false)[0] : null, HI.util.canqTag(r[0]) ? ` ${HI.util.canqTag(r[0])}` : "")) };
  });
  const conf = HI.util.canqConf();
  return `${sectionHead(T("qualTitle"), CATS.can.route, T("news"))}<p class="note tb-nota">${esc(T("hQualRegra"))}</p>${tbTabelas(grupos, "thSelecao", conf.size ? [["cf", "zCan27ok"]] : [])}
    <p class="note">${esc(T("hQualAte", { d: HI.util.data(q.ate) }))} <a href="${u(CATS.can.route)}#eliminatorias">${esc(T("fullPage"))}</a></p>${tbFontes(q.fontes)}`;
}
/* CAN Feminina 2026 (encerrada): a zona marca quem jogou as quartas de final */
function tbCanF() {
  const zona = zonaCanF();
  const grupos = selGruposF().map((g) => ({ nome: g.nome, linhas: g.linhas.map((r) => tbSel(r, zona(g, r))) }));
  return `${sectionHead(T("tbCanf26"), CATS.can.route, T("news"))}<p class="note tb-nota">${esc(T("tbCanfNota"))}</p>${tbTabelas(grupos, "thSelecao")}${tbFontes(SELF.can.fontes)}`;
}
/* Liga dos Campeões e Copa das Confederações 2026/27 (conteudo/continentais-manuais.js): os dois primeiros de cada
   grupo vão às quartas de final */
const CCM = require("./conteudo/continentais-manuais.js").cc;
function tbClubesCaf(k) {
  const m = k === "cl" ? CLM : CCM;
  const nome = (n) => (k === "cl" ? clTime(n) : tbClube(n, m.paises[n]));
  const grupos = m.tabela.map((g) => ({ nome: tbGrupoX(g.grupo.replace(/^Group\s+/i, "")), linhas: g.linhas.map((r) => ({ pos: r[0], nome: nome(r[1]), j: r[2], v: r[3], e: r[4], d: r[5], sg: r[6], pts: r[7], z: r[0] <= 2 ? ["ok", "zQF"] : null })) }));
  const quando = fmt({ day: "numeric", month: "long", year: "numeric" }).format(new Date(m.atualizado));
  return `${sectionHead(T(k === "cl" ? "clTitle" : "ccTitle"), CATS[k].route, T("news"))}<p class="note tb-nota">${esc(T("clRegra"))}</p>${tbTabelas(grupos, "thClub")}
    <p class="note">${esc(T("tbConf", { d: quando }))} <a href="${ESP.futUrl(k)}">${esc(T("fullPage"))}</a></p>${tbFontes(m.fontes.slice(0, 2))}`;
}
/* Liga dos Campeões Feminina 2026 (encerrada), conteudo/historia.js */
function tbClF() {
  const f = HI.util.H.clfGrupos;
  if (!f) return "";
  const grupos = f.grupos.map(([g, linhas]) => ({ nome: tbGrupoX(g), linhas: linhas.map(([n, code, j, v, e, d, sg, pts], i) => ({ pos: i + 1, nome: tbClube(n, code), j, v, e, d, sg, pts, z: i < 2 ? ["ok", "zSF"] : null })) }));
  return `${sectionHead(T("tbClf26"), CATS.cl.route, T("news"))}<p class="note tb-nota">${esc(T("tbClfNota"))}</p>${tbTabelas(grupos, "thClub")}${tbFontes(f.fontes)}`;
}
/* Copa do Mundo Feminina 2027: na África não houve grupos de eliminatória (a CAN Feminina 2026 valeu como eliminatória) */
function tbMundqF() {
  const nomes = (lista) => lista.map((c) => C(c)).join(", ");
  const rep = SELF.mundq.final.map(([, af]) => af);
  return `${sectionHead(T("tbMundqF"))}<p class="tb-aviso">${esc(T("tbMundqFNota", { c: nomes(SELF.mundq.classificadas), r: nomes(rep) }))}</p>
    <p class="note"><a href="#can-feminino" data-tb-ir="can-feminino">${esc(T("tbVerCanf"))} ›</a></p>${tbFontes(SELF.mundq.numeros.fontes)}`;
}
const tbVazio = () => `<p class="pais-vazio pais-sem-info">${esc(T("tbSemInfo"))}</p>`;

function tablesPage() {
  /* abas no topo: cada competição num painel (#can, #cl, #cc, #ligas, #mundq; #ligas-norte abre a região). Os ids dos
     painéis levam o prefixo tb- para o navegador não pular até eles. Abaixo da aba, Masculino e Feminino
     (#can-feminino); a Copa das Confederações não tem seletor, porque não há edição feminina */
  const mundq = tabelasMundqHtml();
  const partes = [
    ["can", T("tbElim"), tbCanM(), tbCanF()],
    ["cl", T("tbCl"), tbClubesCaf("cl"), tbClF() || tbVazio()],
    ["cc", T("tbCc"), tbClubesCaf("cc"), null],
    ["ligas", T("secLigas"), `${sectionHead(T("secLigas"), CATS.ligas.route, T("ltTodos"))}${tabelasLigasHtml()}`, tbVazio()],
    ...(mundq ? [["mundq", T("tbMundq"), mundq, tbMundqF()]] : [])
  ];
  const gm = T("gMasc"), gf = T("gFem");
  const painel = ([k, , masc, fem]) => {
    if (fem === null) return `<section class="section tb-p cat-${k}" id="tb-${k}" role="tabpanel" data-k="${k}">${masc}</section>`;
    const seg = `<nav class="gen-seg tb-gen" role="tablist" aria-label="${esc(T("ntGenero"))}"><a class="gb" role="tab" href="#${k}" data-tb-g="masculino" aria-selected="true">${esc(gm)}</a><a class="gb" role="tab" href="#${k}-feminino" data-tb-g="feminino" aria-selected="false">${esc(gf)}</a></nav>`;
    return `<section class="section tb-p cat-${k}" id="tb-${k}" role="tabpanel" data-k="${k}">${seg}
      <div class="tb-gp" data-g="masculino"><h3 class="tb-gtit">${esc(gm)}</h3>${masc}</div>
      <div class="tb-gp" data-g="feminino"><h3 class="tb-gtit">${esc(gf)}</h3>${fem}</div></section>`;
  };
  return `<div class="page-head"><h1>${esc(T("tables"))}</h1><p>${esc(T("tablesDesc"))}</p></div>
    <div class="nt tb" data-tb>
      <div class="nt-cs" role="tablist" aria-label="${esc(T("tbPartes"))}">${partes.map(([k, nome], i) => `<a class="nt-c" role="tab" href="#${k}" data-tb-k="${k}" aria-selected="${!i}">${esc(nome)}</a>`).join("")}</div>
      ${partes.map(painel).join("")}
    </div>
    ${ad("meio")}`;
}

function watchPage() {
  return `<div class="layout"><div>
    <div class="page-head"><h1>${esc(T("watch"))}</h1><p>${esc(T("watchDesc"))}</p></div>
    ${watchHtml()}
  </div>${sidebarAnuncio()}</div>`;
}

function staticPage(key) {
  const p = X.PAGES[key];
  const email = `<a href="mailto:${esc(cfg.CONTACT_EMAIL)}">${esc(cfg.CONTACT_EMAIL)}</a>`;
  const corpo = L(p.body).filter((t) => cfg.CONTACT_EMAIL || !t.includes("{email}"));
  if (!cfg.CONTACT_EMAIL && key === "contato") corpo.push(T("emailSoon"));
  const paras = corpo.map((t) => (t.startsWith("## ") ? `<h2>${esc(t.slice(3))}</h2>` : `<p>${esc(t).replace("{email}", email)}</p>`)).join("");
  return `<div class="layout"><div class="article">
    <div class="page-head"><h1>${esc(L(p.title))}</h1></div>
    <div class="prose">${paras}</div>
  </div>${sidebarAnuncio()}</div>`;
}

function articlePage(n) {
  const related = sorted.filter((x) => x.slug !== n.slug && x.tags.some((t) => n.tags.includes(t))).slice(0, 3);
  return `<div class="layout"><article class="article">
    <a class="back" href="${u(secaoRota(n))}">‹ ${esc(secaoNome(n))}</a>
    ${meta(n)}
    <h1>${esc(tituloVis(n))}</h1><p class="lead">${esc(L(n.lead))}</p>
    ${EX.assinatura(n)}
    ${cover(n)}
    <div class="body">${L(n.body).map((p) => `<p>${esc(p)}</p>`).join("")}</div>
    ${ad("materia")}
    ${EX.compartilhar(n)}
    <div class="sources"><h2>${esc(T("sources"))}</h2><ul>${n.sources.map(([t, href]) => `<li><a href="${href}">${esc(t)}</a></li>`).join("")}</ul></div>
    ${related.length ? `<section class="section cat-${n.cat}">${sectionHead(T("related"))}<div class="grid-stories">${related.map(storyCard).join("")}</div></section>` : ""}
  </article>${sidebarNoticias(n)}</div>`;
}

/* busca: primeiro as páginas (campeonatos, países, competições), depois as notícias. Cada notícia é achada pelo título,
   pela linha fina, pela competição e pelos países de que trata (data-q); o texto inteiro (data-b) só entra quando nada
   mais combina, para achar um nome citado no meio da matéria. O script entende "liga/campeonato de um país" e aí só
   mostra o campeonato e as notícias das ligas nacionais (assets/site.js) */
function searchPage() {
  /* sem acentos, minúsculas, e pontuação vira espaço: a busca compara o começo das palavras */
  const norm = (s) => String(s).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9\u0600-\u06ff]+/g, " ").trim();
  const campDe = Object.fromEntries(CAMP.map((c) => [c.code, c]));
  /* nomes das competições: quando a busca cita uma delas, só entram as notícias dela */
  const sem = (x) => (x ? String(x).replace(/\([^)]*\)/g, " ") : "");
  const comps = {};
  const addComp = (k, xs) => { comps[k] = [...new Set(xs.map(sem).map(norm).filter(Boolean))]; };
  const de = (o) => (o ? LANGS.map((l) => o[l]) : []);
  /* "can:m" e "cl:m": o torneio masculino pelo nome; "can:f" e "cl:f": o feminino; "can" sozinho vale os dois */
  addComp("can", ["can", "afcon"]);
  addComp("can:m", [...de(CATS.can.name), ...de(ESP.NOMES_FUT.can)]);
  addComp("can:f", de(ESP.NOMES_FUT.canf));
  addComp("cl:m", [...de(CATS.cl.name), ...de(ESP.NOMES_FUT.cl)]);
  addComp("cl:f", de(ESP.NOMES_FUT.clf));
  addComp("cc", [...de(CATS.cc.name), ...de(ESP.NOMES_FUT.cc)]);
  for (const e of ESP.ESPORTES) addComp(e.id, de(e.nome));
  const nomesPais = (n) => PA.focoDe(n).map((x) => campDe[x.split("/")[0]]).filter(Boolean).flatMap((c) => LANGS.map((l) => c.nome[l] || ""));
  const EXTRA = { ligas: "liga ligas campeonato campeonatos nacional championnat league", can: "can afcon copa africana nacoes eliminatorias", sel: "selecao selecoes" };
  const palavras = (n) => {
    const k = ntComp(n), e = ESP.ESPORTES.find((x) => x.id === k);
    const nomes = CATS[k] ? LANGS.map((l) => CATS[k].name[l] || "") : e ? LANGS.map((l) => e.nome[l] || "") : [];
    const so = ntGen(n).length === 1 && ntGen(n)[0] === "f" ? "feminino feminina femmes feminine women" : "";
    return [...nomes, EXTRA[k] || "", so, esporteDe(n) === "futebol" ? "futebol football" : ""].join(" ");
  };
  /* a página CAN 2027 (com a aba da CAN Feminina) */
  const canRow = `<a class="row-story camp-row" data-k="esp" href="${u(CATS.can.route)}" data-q="${esc(norm([...de(CATS.can.name), ...de(ESP.NOMES_FUT.can), ...de(ESP.NOMES_FUT.canf), "can afcon eliminatorias"].map(sem).join(" ")))}">
      <div class="meta">${tag("can")}</div><h3>${esc(catName("can"))}</h3></a>`;
  const clRow = `<a class="row-story camp-row" data-k="esp" href="${u(CATS.cl.route)}" data-q="${esc(norm([...de(CATS.cl.name), ...de(ESP.NOMES_FUT.cl), ...de(ESP.NOMES_FUT.clf)].map(sem).join(" ")))}">
      <div class="meta">${tag("cl")}</div><h3>${esc(catName("cl"))}</h3></a>`;
  const rows = canRow + clRow + CAMP.map((c) => `<a class="row-story camp-row" href="${campUrl(c)}" data-k="camp" data-q="${esc(norm(["campeonato championnat league liga", c.liga, ...LANGS.map((l) => c.nome[l] + " " + c.de[l])].join(" ")))}">
      <div class="meta">${tag("ligas")}</div><h3>${esc(campTitle(c))}</h3></a>`).join("")
    + PA.linhasBusca(norm, tag("sel"))
    + ESP.linhasBusca(norm).replace(/<a class="row-story camp-row"/g, '<a class="row-story camp-row" data-k="esp"')
    + sorted.map((n) => rowCard(n, ` data-k="n" data-c="${esc(ntComp(n))}" data-g="${ntGen(n).join(" ")}" data-q="${esc(norm([L(n.title), L(n.lead), palavras(n), ...nomesPais(n)].join(" ")))}" data-t="${esc(norm([L(n.title), ...nomesPais(n)].join(" ")))}" data-b="${esc(norm(L(n.body).join(" ")))}"`)).join("");
  return `<div class="search-page">
    <div class="page-head"><h1>${esc(T("searchTitle"))}</h1><p id="busca-msg" data-hits="${esc(L(D.UI.hits))}" data-nohits="${esc(L(D.UI.noHits))}" data-intro="${esc(T("searchIntro"))}">${esc(T("searchIntro"))}</p></div>
    <label for="busca-q" class="sr-only">${esc(T("searchLabel"))}</label>
    <input id="busca-q" type="search" placeholder="${esc(T("searchPh"))}" autocomplete="off">
    <div class="search-list" id="busca-lista" data-comps="${esc(JSON.stringify(comps))}">${rows}</div>
  </div>`;
}

/* ---------- geração ---------- */
function write(file, content) {
  const full = path.join(OUT, file);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, content);
}
function emit(id, opts) {
  cur = pathOf(id);
  const body = typeof opts.body === "function" ? opts.body() : opts.body;
  const central = typeof opts.central === "function" ? opts.central() : opts.central;
  write(cur, layout({ id, ...opts, body, central }));
  return cur;
}

fs.rmSync(OUT, { recursive: true, force: true });
const pages = [];
for (const l of LANGS) {
  setLang(l);
  pages.push(emit("index", { title: brand(), desc: T("foot1"), body: () => homePage(), active: "index", jsonld: EX.ldHome() }));
  /* a antiga página Países leva para a aba Países da página Seleções */
  write(PREFIX[l] + "paises.html", `<!DOCTYPE html><html lang="${l}"><head><meta charset="utf-8"><meta name="robots" content="noindex"><link rel="canonical" href="${absUrl(pathOf(CATS.sel.route))}"><meta http-equiv="refresh" content="0; url=${CATS.sel.route}.html"><title>${esc(T("paises"))}</title></head><body><a href="${CATS.sel.route}.html">${esc(T("paises"))}</a></body></html>`);
  /* a antiga página Especiais leva para Notícias: as reportagens ficam junto com as outras notícias */
  write(PREFIX[l] + "especiais.html", `<!DOCTYPE html><html lang="${l}"><head><meta charset="utf-8"><meta name="robots" content="noindex"><link rel="canonical" href="${absUrl(pathOf("noticias"))}"><meta http-equiv="refresh" content="0; url=noticias.html"><title>${esc(T("news"))}</title></head><body><a href="noticias.html">${esc(T("news"))}</a></body></html>`);
  write(PREFIX[l] + "feed.xml", EX.rss(sorted));
  for (const [k, c] of Object.entries(CATS)) {
    if (k === "fem") continue; /* a página Feminino é feita pelo build-generos.js */
    pages.push(emit(c.route, { title: catName(k), desc: k === "sel" ? T("paisesDesc") : L(c.desc), body: () => (k === "can" ? compSelPage("can") : k === "cl" ? clPage() : k === "sel" ? selPage() : categoryPage(k)), active: c.route }));
  }
  pages.push(emit("noticias", { title: T("news"), desc: T("newsPageDesc"), body: () => noticiasPage(), active: "noticias" }));
  pages.push(emit("agenda", { title: T("agenda"), desc: T("agendaDesc"), body: () => agendaPage(), active: "agenda" }));
  pages.push(emit("tabelas", { title: T("tables"), desc: T("tablesDesc"), body: () => tablesPage(), active: "tabelas" }));
  pages.push(emit("onde-assistir", { title: T("watch"), desc: T("watchDesc"), body: () => watchPage(), active: "onde-assistir" }));
  for (const key of Object.keys(X.PAGES)) {
    pages.push(emit(key, { title: L(X.PAGES[key].title), desc: L(X.PAGES[key].body)[0].replace("{email}", cfg.CONTACT_EMAIL), body: () => staticPage(key), active: "" }));
  }
  emit("busca", { title: T("searchTitle"), desc: T("searchIntro"), body: () => searchPage(), active: "", noindex: true });
  for (const c of CAMP) {
    const indexavel = campIndexavel(c);
    const p = emit("campeonatos/" + c.slug, { title: campTitle(c), desc: T("campDesc", { de: L(c.de), liga: c.liga }), body: () => campPage(c), active: CATS.ligas.route, noindex: !indexavel, central: () => centralLiga(c) });
    if (indexavel) pages.push(p);
  }
  TM.emitir(emit, pages);
  ESP.emitir(emit, pages);
  GEN.emitir(emit, pages);
  PA.emitir(emit, pages);
  for (const n of NEWS) {
    pages.push(emit("noticias/" + n.slug, {
      title: L(n.title), desc: L(n.lead), body: () => articlePage(n), active: secaoRota(n), type: "article",
      jsonld: EX.ldNoticia(n, secaoNome(n), secaoRota(n))
    }));
  }
}

/* arquivos de apoio */
fs.cpSync(path.join(__dirname, "assets"), path.join(OUT, "assets"), { recursive: true });
require("./build-campos.js")(path.join(OUT, "assets", "campos"));
fs.writeFileSync(path.join(OUT, "assets", "og.png"), Buffer.from(fs.readFileSync(path.join(__dirname, "assets", "og.png.b64"), "utf8"), "base64"));
fs.rmSync(path.join(OUT, "assets", "og.png.b64"));
write("robots.txt", `User-agent: *\nAllow: /\nSitemap: ${absUrl("sitemap.xml")}\n`);
write("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.map((p) => `  <url><loc>${absUrl(p)}</loc></url>`).join("\n")}\n</urlset>\n`);
if (cfg.ADSENSE_CLIENT) write("ads.txt", `google.com, ${cfg.ADSENSE_CLIENT.replace(/^ca-/, "")}, DIRECT, f08c47fec0942fa0\n`);
if (cfg.DOMAIN) write("CNAME", cfg.DOMAIN + "\n");
/* verificação do Search Console por arquivo HTML (config.js, GOOGLE_ARQUIVOS) */
for (const id of cfg.GOOGLE_ARQUIVOS || []) write(id + ".html", `google-site-verification: ${id}.html`);
write(".nojekyll", "");
setLang("pt");
const base = cfg.BASE_PATH || "/";
write("404.html", `<!DOCTYPE html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${esc(X.UI.notFoundPage.pt)} | ${esc(X.BRAND_TITLE.pt)}</title><link rel="stylesheet" href="${base}assets/style.css"></head>
<body><main><div class="wrap"><div class="page-head"><h1>${esc(X.UI.notFoundPage.pt)}</h1><p>${LANGS.map((l) => `<a href="${base}${PREFIX[l]}index.html">${esc(X.BRAND_TITLE[l])} · ${X.LANG_NAMES[l]}</a>`).join(" &nbsp; ")}</p></div></div></main></body></html>\n`);

const nCamp = CAMP.filter(campIndexavel).length;
console.log(`Campeonatos: ${CAMP.length} páginas por idioma, ${nCamp} com dados ou texto (as demais ficam fora do Google até ganhar conteúdo).`);
console.log(`Times: ${TM.total()} páginas por idioma.`);
console.log(`Pronto: ${pages.length + 3} páginas no mapa do site em ${path.relative(process.cwd(), OUT) || OUT}${PREVIEW ? " (prévia com espaços de anúncio)" : ""}.`);
