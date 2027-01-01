/* História, títulos e recordes (dados em conteudo/historia.js).
   Monta a classificação das eliminatórias da CAN 2027, as finais e os campeões de cada competição,
   os prêmios de melhor jogador e jogadora da África e o quadro "Em números" da coluna lateral. Usado pelo build.js. */
"use strict";

module.exports = function (h) {
  const { D, esc, L, T, C, u, CATS, bandeira, sectionHead, fmt } = h;
  const H = require("./conteudo/historia.js");
  const SEL = require("./conteudo/selecoes.js");
  /* legenda das tabelas (cores das zonas e ícones dos últimos 5): build-legenda.js */
  const leg = (zonas, forma) => require("./build-legenda.js").legenda({ T, esc }, zonas, forma);

  Object.assign(D.UI, {
    hQual: { pt: "Eliminatórias da CAN 2027: classificação", fr: "Éliminatoires de la CAN 2027 : classement", en: "AFCON 2027 qualifiers: standings", ar: "تصفيات كأس أمم أفريقيا 2027: الترتيب" },
    hClassif: { pt: "classificada", fr: "qualifiée", en: "qualified", ar: "متأهل" },
    hQualAte: { pt: "Classificação até os jogos de {d}.", fr: "Classement après les matchs du {d}.", en: "Standings up to the games of {d}.", ar: "الترتيب حتى مباريات {d}." },
    hQualRegra: {
      pt: "Os dois primeiros de cada grupo vão à CAN. Nos grupos D, H e L estão Quênia, Uganda e Tanzânia, sedes já classificadas: ali vão à CAN a sede e o melhor colocado entre os outros três.",
      fr: "Les deux premiers de chaque groupe vont à la CAN. Les groupes D, H et L comptent le Kenya, l'Ouganda et la Tanzanie, pays hôtes déjà qualifiés : y vont à la CAN le pays hôte et le mieux classé des trois autres.",
      en: "The top two in each group go to the AFCON. Groups D, H and L include Kenya, Uganda and Tanzania, the co-hosts, already qualified: there the host and the best-placed of the other three go through.",
      ar: "يتأهل صاحبا المركزين الأول والثاني في كل مجموعة. وفي المجموعات D وH وL توجد كينيا وأوغندا وتنزانيا، الدول المضيفة المتأهلة مسبقاً، فيتأهل منها البلد المضيف وأفضل منتخب بين الثلاثة الآخرين."
    },
    hSede: { pt: "sede", fr: "hôte", en: "host", ar: "مستضيف" },
    hQualZona: { pt: "A barra verde marca quem está hoje na zona de classificação.", fr: "La barre verte indique les équipes actuellement qualifiables.", en: "The green bar marks the teams currently in a qualifying place.", ar: "يشير الشريط الأخضر إلى المنتخبات التي تحتل حاليًا مراكز التأهل." },
    hCanFinais: { pt: "Todas as finais da CAN", fr: "Toutes les finales de la CAN", en: "Every AFCON final", ar: "جميع نهائيات كأس أمم أفريقيا" },
    hCanTit: { pt: "Seleções campeãs da CAN", fr: "Palmarès de la CAN par sélection", en: "AFCON titles by team", ar: "ألقاب كأس أمم أفريقيا حسب المنتخب" },
    hRecordes: { pt: "Recordes da CAN", fr: "Records de la CAN", en: "AFCON records", ar: "أرقام قياسية في كأس أمم أفريقيا" },
    hClTit: { pt: "Campeões da Liga dos Campeões da CAF", fr: "Palmarès de la Ligue des champions de la CAF", en: "CAF Champions League winners", ar: "أبطال دوري أبطال أفريقيا" },
    hCcTit: { pt: "Campeões da Copa das Confederações", fr: "Palmarès de la Coupe de la Confédération", en: "CAF Confederation Cup winners", ar: "أبطال كأس الكونفدرالية الأفريقية" },
    hPaises: { pt: "Títulos por país", fr: "Titres par pays", en: "Titles by country", ar: "الألقاب حسب البلد" },
    hFinais: { pt: "Últimas finais", fr: "Dernières finales", en: "Recent finals", ar: "آخر النهائيات" },
    hCanf: { pt: "CAN Feminina: todas as finais", fr: "CAN féminine : toutes les finales", en: "Women's AFCON: every final", ar: "كأس أمم أفريقيا للسيدات: جميع النهائيات" },
    hCanfTit: { pt: "Seleções campeãs da CAN Feminina", fr: "Palmarès de la CAN féminine", en: "Women's AFCON titles", ar: "ألقاب كأس أمم أفريقيا للسيدات" },
    hClf: { pt: "Liga dos Campeões Feminina: campeãs", fr: "Ligue des champions féminine : palmarès", en: "CAF Women's Champions League winners", ar: "بطلات دوري أبطال أفريقيا للسيدات" },
    hPotyM: { pt: "Jogador Africano do Ano (CAF)", fr: "Joueur africain de l'année (CAF)", en: "CAF African Player of the Year", ar: "أفضل لاعب أفريقي (الكاف)" },
    hPotyF: { pt: "Jogadora Africana do Ano (CAF)", fr: "Joueuse africaine de l'année (CAF)", en: "CAF Women's Player of the Year", ar: "أفضل لاعبة أفريقية (الكاف)" },
    hHistFem: { pt: "Futebol feminino: história e títulos", fr: "Football féminin : histoire et palmarès", en: "Women's football: history and titles", ar: "كرة القدم النسائية: التاريخ والألقاب" },
    hSubFem: { pt: "CAN Feminina, Liga dos Campeões e Jogadora do Ano", fr: "CAN féminine, Ligue des champions et Joueuse de l'année", en: "Women's AFCON, Champions League and Player of the Year", ar: "كأس الأمم ودوري الأبطال وأفضل لاعبة" },
    hHist: { pt: "História e títulos", fr: "Histoire et palmarès", en: "History and titles", ar: "التاريخ والألقاب" },
    potyNotaM: { pt: "Não houve prêmio em 2020 e 2021.", fr: "Pas de trophée en 2020 et 2021.", en: "No award in 2020 and 2021.", ar: "لم تُمنح الجائزة في 2020 و2021." },
    potyNotaF: { pt: "Não houve prêmio em 2009, 2013, 2020 e 2021.", fr: "Pas de trophée en 2009, 2013, 2020 et 2021.", en: "No award in 2009, 2013, 2020 and 2021.", ar: "لم تُمنح الجائزة في 2009 و2013 و2020 و2021." },
    thAno: { pt: "Ano", fr: "Année", en: "Year", ar: "السنة" },
    thSedeT: { pt: "Sede", fr: "Pays hôte", en: "Host", ar: "البلد المضيف" },
    thCampeao: { pt: "Campeão", fr: "Vainqueur", en: "Winner", ar: "البطل" },
    thPlacar: { pt: "Placar", fr: "Score", en: "Score", ar: "النتيجة" },
    thVice: { pt: "Vice", fr: "Finaliste", en: "Runner-up", ar: "الوصيف" },
    thSelecao: { pt: "Seleção", fr: "Sélection", en: "Team", ar: "المنتخب" },
    thTitulos: { pt: "Títulos", fr: "Titres", en: "Titles", ar: "الألقاب" },
    thVices: { pt: "Vices", fr: "Finales perdues", en: "Runners-up", ar: "الوصافة" },
    thAnos: { pt: "Anos", fr: "Années", en: "Years", ar: "السنوات" },
    thPais: { pt: "País", fr: "Pays", en: "Country", ar: "البلد" },
    thTemporada: { pt: "Temporada", fr: "Saison", en: "Season", ar: "الموسم" },
    thJogador: { pt: "Jogador", fr: "Joueur", en: "Player", ar: "اللاعب" },
    thJogadora: { pt: "Jogadora", fr: "Joueuse", en: "Player", ar: "اللاعبة" },
    pProrr: { pt: "prorr.", fr: "a.p.", en: "a.e.t.", ar: "بعد التمديد" },
    pPen: { pt: "{s} nos pênaltis", fr: "{s} aux t.a.b.", en: "{s} on penalties", ar: "{s} بركلات الترجيح" },
    pExtra: { pt: "jogo extra: {s}", fr: "match d'appui : {s}", en: "replay: {s}", ar: "مباراة فاصلة: {s}" },
    pTurno: { pt: "turno final", fr: "poule finale", en: "final round-robin", ar: "دوري ختامي" },
    pInterr: { pt: "partida interrompida", fr: "match arrêté", en: "abandoned", ar: "أوقفت المباراة" },
    fTitulo: { pt: "Em números", fr: "En chiffres", en: "In numbers", ar: "بالأرقام" },
    fCan: { pt: "{x}: maior campeão da CAN", fr: "{x} : la sélection la plus titrée de la CAN", en: "{x}: most AFCON titles", ar: "{x}: الأكثر تتويجاً بكأس أمم أفريقيا" },
    fCl: { pt: "{x}: maior campeão da Liga dos Campeões", fr: "{x} : le club le plus titré de la Ligue des champions", en: "{x}: most Champions League titles", ar: "{x}: الأكثر تتويجاً بدوري الأبطال" },
    fClPais: { pt: "{x}: país com mais títulos da Liga dos Campeões", fr: "{x} : le pays le plus titré de la Ligue des champions", en: "{x}: country with most Champions League titles", ar: "{x}: البلد الأكثر تتويجاً بدوري الأبطال" },
    fCc: { pt: "{x}: maiores campeões da Copa das Confederações", fr: "{x} : les clubs les plus titrés de la Coupe de la Confédération", en: "{x}: most Confederation Cup titles", ar: "{x}: الأكثر تتويجاً بكأس الكونفدرالية" },
    fCcPais: { pt: "{x}: país com mais títulos da Copa das Confederações", fr: "{x} : le pays le plus titré de la Coupe de la Confédération", en: "{x}: country with most Confederation Cup titles", ar: "{x}: البلد الأكثر تتويجاً بكأس الكونفدرالية" },
    fCanf: { pt: "{x}: maior campeã da CAN Feminina", fr: "{x} : la plus titrée de la CAN féminine", en: "{x}: most Women's AFCON titles", ar: "{x}: الأكثر تتويجاً بكأس أمم أفريقيا للسيدات" },
    fClf: { pt: "{x}: maiores campeãs da Liga dos Campeões Feminina", fr: "{x} : les plus titrées de la Ligue des champions féminine", en: "{x}: most Women's Champions League titles", ar: "{x}: الأكثر تتويجاً بدوري أبطال أفريقيا للسيدات" },
    fPotyM: { pt: "{x}: mais vezes Jogador Africano do Ano", fr: "{x} : le plus souvent Joueur africain de l'année", en: "{x}: most African Player of the Year awards", ar: "{x}: الأكثر فوزاً بجائزة أفضل لاعب أفريقي" },
    fPotyF: { pt: "{x}: mais vezes Jogadora Africana do Ano", fr: "{x} : le plus souvent Joueuse africaine de l'année", en: "{x}: most Women's Player of the Year awards", ar: "{x}: الأكثر فوزاً بجائزة أفضل لاعبة أفريقية" },
    fArt: { pt: "{x}: gols, recorde de artilharia da CAN", fr: "{x} : buts, record de la CAN", en: "{x}: goals, the AFCON scoring record", ar: "{x}: أهداف، الرقم القياسي في كأس أمم أفريقيا" },
    fJogos: { pt: "{x}: jogos, recorde da CAN", fr: "{x} : matchs, record de la CAN", en: "{x}: games, the AFCON record", ar: "{x}: مباراة، الرقم القياسي في كأس أمم أفريقيا" },
    fTitJog: { pt: "{x}: títulos da CAN, recorde de um jogador", fr: "{x} : titres de CAN, record pour un joueur", en: "{x}: AFCON titles, a player record", ar: "{x}: ألقاب، الرقم القياسي للاعب في كأس أمم أفريقيا" },
    lCampeao: { pt: "Último campeão", fr: "Dernier champion", en: "Latest champion", ar: "آخر بطل" },
    lMaior: { pt: "Mais títulos", fr: "Le plus titré", en: "Most titles", ar: "الأكثر تتويجاً" },
    lTit: { pt: "{n} títulos", fr: "{n} titres", en: "{n} titles", ar: "{n} لقباً" },
    lTitCada: { pt: "{n} títulos cada", fr: "{n} titres chacun", en: "{n} titles each", ar: "{n} لقباً لكل منهما" },
    lCopa: { pt: "Copa nacional", fr: "Coupe nationale", en: "National cup", ar: "الكأس المحلية" },
    lVice: { pt: "final contra {x}", fr: "finale contre {x}", en: "final against {x}", ar: "النهائي أمام {x}" },
    lArt: { pt: "Artilheiro {s}", fr: "Meilleur buteur {s}", en: "Top scorer {s}", ar: "الهداف {s}" },
    lGols: { pt: "{n} gols", fr: "{n} buts", en: "{n} goals", ar: "{n} هدفاً" },
    lGolsCada: { pt: "{n} gols cada", fr: "{n} buts chacun", en: "{n} goals each", ar: "{n} هدفاً لكل منهم" },
    lMelhor: { pt: "Melhor jogador {s}", fr: "Meilleur joueur {s}", en: "Player of the season {s}", ar: "أفضل لاعب {s}" },
    lConferido: { pt: "Dados históricos conferidos em {d}.", fr: "Données historiques vérifiées le {d}.", en: "Historical data checked on {d}.", ar: "رُوجعت البيانات التاريخية في {d}." },
    fAtual: { pt: "Atual campeão: {x}", fr: "Tenant du titre : {x}", en: "Current champion: {x}", ar: "حامل اللقب: {x}" },
    fAtualF: { pt: "Atual campeã: {x}", fr: "Tenante du titre : {x}", en: "Current champion: {x}", ar: "حاملة اللقب: {x}" },
    fClClubes: { pt: "clubes diferentes campeões em {n} finais", fr: "clubs différents sacrés en {n} finales", en: "different winners in {n} finals", ar: "نادياً مختلفاً توجوا في {n} نهائياً" },
    fClf1: { pt: "{x}: maior campeã da Liga dos Campeões Feminina", fr: "{x} : le club le plus titré de la Ligue des champions féminine", en: "{x}: most Women's Champions League titles", ar: "{x}: الأكثر تتويجاً بدوري أبطال أفريقيا للسيدات" },
    pPen0: { pt: "nos pênaltis", fr: "aux t.a.b.", en: "on penalties", ar: "بركلات الترجيح" },
    pFora: { pt: "gols fora de casa", fr: "buts à l'extérieur", en: "away goals", ar: "الأهداف خارج الأرض" },
    pWo: { pt: "o adversário não foi ao jogo extra", fr: "l'adversaire ne s'est pas présenté au match d'appui", en: "opponents did not turn up for the replay", ar: "لم يحضر المنافس المباراة الفاصلة" },
    pUnico: { pt: "jogo único", fr: "match unique", en: "single match", ar: "مباراة واحدة" },
    hClA: { pt: "A competição", fr: "La compétition", en: "The competition", ar: "المسابقة" },
    hClIntro: {
      pt: ["A Liga dos Campeões da CAF é a principal competição de clubes da África. Foi criada em 1964 como Copa Africana dos Clubes Campeões, e a primeira final, em 1965, deu o título ao Oryx Douala, de Camarões, que venceu o Stade Malien por 2 a 1.", "Em 1997 a competição ganhou o nome atual e uma fase de grupos. Hoje entram os campeões nacionais e, nos países mais bem colocados no ranking da CAF, também os vice-campeões.", "Em {n} finais, {c} clubes diferentes foram campeões. O Al Ahly, do Egito, é o maior vencedor, com {t} títulos em {f} finais."],
      fr: ["La Ligue des champions de la CAF est la principale compétition de clubs d'Afrique. Créée en 1964 sous le nom de Coupe d'Afrique des clubs champions, elle a couronné l'Oryx Douala, au Cameroun, lors de la première finale, en 1965, gagnée 2-1 face au Stade Malien.", "En 1997, la compétition a pris son nom actuel et adopté une phase de groupes. Elle réunit aujourd'hui les champions nationaux et, dans les pays les mieux placés au classement de la CAF, les vice-champions.", "En {n} finales, {c} clubs différents ont été sacrés. Al Ahly, en Égypte, est le plus titré, avec {t} titres en {f} finales."],
      en: ["The CAF Champions League is Africa's top club competition. It was created in 1964 as the African Cup of Champions Clubs, and the first final, in 1965, went to Cameroon's Oryx Douala, who beat Stade Malien 2-1.", "In 1997 the competition took its current name and added a group stage. Today it brings together the national champions and, in the countries ranked highest by CAF, the runners-up too.", "Across {n} finals, {c} different clubs have won the title. Egypt's Al Ahly are the most successful, with {t} titles from {f} finals."],
      ar: ["دوري أبطال أفريقيا هو أبرز مسابقات الأندية في القارة. أُنشئ عام 1964 باسم كأس أفريقيا للأندية البطلة، وفي النهائي الأول عام 1965 توج أوريكس دوالا الكاميروني بعد فوزه على ستاد ماليان 2-1.", "في عام 1997 حملت المسابقة اسمها الحالي وأضيف إليها دور المجموعات. ويشارك فيها اليوم أبطال الدوريات المحلية، ومعهم الوصفاء في البلدان الأعلى تصنيفاً لدى الكاف.", "في {n} نهائياً، توج {c} نادياً مختلفاً باللقب. والأهلي المصري هو الأكثر تتويجاً، بـ{t} لقباً من {f} نهائياً."]
    },
    hClMaiores: { pt: "Os maiores campeões", fr: "Les clubs les plus titrés", en: "The most successful clubs", ar: "الأندية الأكثر تتويجاً" },
    hClTodas: { pt: "Todas as finais", fr: "Toutes les finales", en: "Every final", ar: "جميع النهائيات" },
    hFund: { pt: "Fundado em {a}", fr: "Fondé en {a}", en: "Founded {a}", ar: "تأسس عام {a}" },
    hTitulosN: { pt: "títulos", fr: "titres", en: "titles", ar: "ألقاب" },
    hFinaisN: { pt: "{n} finais · {v} vices", fr: "{n} finales · {v} perdues", en: "{n} finals · {v} lost", ar: "{n} نهائيات · {v} خسارة" },
    hPrimUlt: { pt: "Primeiro título em {a}, último em {b}", fr: "Premier titre en {a}, dernier en {b}", en: "First title {a}, latest {b}", ar: "أول لقب عام {a}، وآخره عام {b}" },
    hComo: { pt: "como {x}", fr: "sous le nom de {x}", en: "as {x}", ar: "باسم {x}" },
    hNotaPlacar: { pt: "Placar do campeão, somando ida e volta. Jogo único em 1965 e de 2020 a 2022. Em 1976 as fontes divergem no placar dos pênaltis.", fr: "Score du vainqueur, matchs aller et retour cumulés. Match unique en 1965 et de 2020 à 2022. En 1976, les sources divergent sur la séance de tirs au but.", en: "Winner's score, first and second legs combined. Single match in 1965 and from 2020 to 2022. For 1976, sources disagree on the shoot-out score.", ar: "نتيجة البطل بمجموع مباراتي الذهاب والإياب. مباراة واحدة في 1965 ومن 2020 إلى 2022. وتختلف المصادر في نتيجة ركلات الترجيح عام 1976." },
    hFinaisN1: { pt: "{n} finais · 1 vice", fr: "{n} finales · 1 perdue", en: "{n} finals · 1 lost", ar: "{n} نهائيات · خسارة واحدة" },
    hFinaisQt: { pt: "{n} finais", fr: "{n} finales", en: "{n} finals", ar: "{n} نهائيات" },
    hDecada: { pt: "{a} a {b}", fr: "{a} à {b}", en: "{a} to {b}", ar: "{a} إلى {b}" },
    hClfTit: { pt: "Clubes campeões", fr: "Clubs titrés", en: "Winning clubs", ar: "الأندية المتوجة" },
    hClfFinais: { pt: "Todas as finais", fr: "Toutes les finales", en: "Every final", ar: "جميع النهائيات" },
    hClfNota: { pt: "A primeira edição foi disputada em 2021.", fr: "La première édition s'est disputée en 2021.", en: "The first edition was played in 2021.", ar: "أقيمت النسخة الأولى عام 2021." }
  });

  const AND = () => L({ pt: " e ", fr: " et ", en: " and ", ar: " و" });
  const sel = (code) => `<span class="sel">${bandeira(code)}${esc(C(code))}</span>`;
  const clube = (nome, code) => `<span class="sel">${bandeira(code)}${esc(nome)}</span>`;
  const th = (k, cls = "") => `<th${cls ? ` class="${cls}"` : ""}>${esc(T(k))}</th>`;
  const thAbbr = (k, cls = "num") => { const [a, t] = T(k).split("|"); return `<th class="${cls}"><abbr title="${esc(t)}">${esc(a)}</abbr></th>`; };
  const tabela = (cab, linhas, cls = "") => `<div class="table-wrap"><table class="hist ${cls}"><thead><tr>${cab}</tr></thead><tbody>${linhas.join("")}</tbody></table></div>`;
  const fontes = (lista) => `<p class="note src">${esc(T("sources"))}: ${lista.map(([t, href]) => `<a href="${href}">${esc(t)}</a>`).join(", ")}.</p>`;
  const data = (iso) => fmt({ day: "numeric", month: "long", year: "numeric" }).format(new Date(iso + "T12:00:00Z"));
  const placar = (p) => {
    if (p.tu) return `<span class="pl-nota">${esc(T("pTurno"))}</span>`;
    const extras = [p.pr && T("pProrr"), p.pen === true && T("pPen0"), p.pen && p.pen !== true && T("pPen", { s: p.pen }), p.fora && T("pFora"), p.wo && T("pWo"), p.extra && T("pExtra", { s: p.extra }), p.interrompida && T("pInterr")].filter(Boolean);
    return `<b>${esc(p.p)}</b>${p.nota ? "*" : ""}${extras.length ? ` <span class="pl-nota">${esc(extras.join(", "))}</span>` : ""}`;
  };
  const anosDe = (finais, code) => finais.filter((f) => f[2] === code).map((f) => f[0]);

  /* ---------- eliminatórias da CAN 2027 ---------- */
  /* quem está, hoje, na zona de classificação: os dois primeiros; num grupo com sede, a sede e o melhor dos outros */
  const zona = (linhas, sedes) => {
    const sede = linhas.find((r) => sedes.includes(r[0]));
    return sede ? [sede[0], linhas.find((r) => r !== sede)[0]] : linhas.slice(0, 2).map((r) => r[0]);
  };
  /* fase de grupos em andamento? Enquanto houver jogo sem placar, a legenda fala em "vagas de classificação"; a vaga
     confirmada (sedes e H.canq.classificados, lista da CAF que bate com a conta dos jogos que faltam) leva a marca ✓ */
  const canqAberta = () => SEL.canq.jogos.some((j) => j[5] !== "P" && j[3] == null);
  const canqConf = () => new Set([...H.canq.sedes, ...(H.canq.classificados || [])]);
  const canqLeg = (temConf) => [["ok", canqAberta() ? "zCan27v" : "zCan27"], ...(temConf ? [["cf", "zCan27ok"]] : [])];
  const canqTag = (code) => (H.canq.sedes.includes(code) ? `<span class="host ok">✓ ${esc(T("hSede"))}</span>` : (H.canq.classificados || []).includes(code) ? `<span class="host ok" title="${esc(T("hClassif"))}">✓<span class="host-t"> ${esc(T("hClassif"))}</span></span>` : "");
  function qualHtml() {
    const q = H.canq;
    return `<section class="section cat-can" id="eliminatorias" aria-labelledby="h-qual">${sectionHead(T("hQual"), "tabelas", T("allTables"), "h-qual")}
      <p class="note">${esc(T("hQualAte", { d: data(q.ate) }))} ${esc(T("hQualRegra"))}</p>
      <div class="qual-grid">${q.grupos.map(([g, linhas]) => { const vai = zona(linhas, q.sedes); return `<div class="qual-g"><h3 class="camp-grupo">${esc(T("group"))} ${esc(g)}</h3>
        ${tabela(`<th class="num">#</th>${th("thSelecao")}${thAbbr("thP")}${thAbbr("thW", "num vd")}${thAbbr("thD", "num vd")}${thAbbr("thL", "num vd")}${thAbbr("thGD")}${thAbbr("thPts")}`,
          linhas.map((r, i) => `<tr${vai.includes(r[0]) ? ' class="zona z-ok"' : ""}><td class="num">${i + 1}</td><td>${sel(r[0])} ${canqTag(r[0])}</td><td class="num">${r[1]}</td><td class="num vd">${r[2]}</td><td class="num vd">${r[3]}</td><td class="num vd">${r[4]}</td><td class="num">${r[5] > 0 ? "+" + r[5] : r[5]}</td><td class="num"><b>${r[6]}</b></td></tr>`), "compacta")}</div>`; }).join("")}</div>
      ${leg(canqLeg(true))}${fontes(q.fontes)}</section>`;
  }
  /* grupos das eliminatórias no formato da página de seleções (build.js): [posição, seleção, J, V, E, D, SG, Pts] */
  const canqGrupos = () => H.canq.grupos.map(([g, linhas]) => ({ nome: T("selGrupoX", { x: g }), linhas: linhas.map((r, i) => [i + 1, ...r]) }));
  /* versão curta, para a página Tabelas: cada grupo com os pontos */
  function qualCards() {
    const q = H.canq;
    return `<p class="note">${esc(T("hQualRegra"))}</p>
      <div class="groups gtab">${q.grupos.map(([g, linhas]) => { const vai = zona(linhas, q.sedes); return `<div class="group"><h3>${esc(T("group"))} ${esc(g)}</h3><ol>${
      linhas.map((r, i) => `<li${vai.includes(r[0]) ? ' class="zona z-ok"' : ""}><span class="pos">${i + 1}</span><span class="tm">${bandeira(r[0])}${esc(C(r[0]))} ${canqTag(r[0])}</span><span class="pj">${r[1]} ${esc(T("jShort"))}</span><span class="pt"><b>${r[6]}</b></span></li>`).join("")}</ol></div>`; }).join("")}</div>
      ${leg(canqLeg(true))}<p class="note">${esc(T("hQualAte", { d: data(q.ate) }))} <a href="${u(CATS.can.route)}#eliminatorias">${esc(T("fullPage"))}</a></p>`;
  }

  /* ---------- CAN ---------- */
  function finaisHtml(finais, notas) {
    return tabela(`${th("thAno", "num")}${th("thSedeT")}${th("thCampeao")}${th("thPlacar")}${th("thVice")}`,
      finais.slice().reverse().map(([ano, sedes, camp, p, vice]) => `<tr><td class="num">${ano}</td><td>${sedes.map((s) => esc(C(s))).join(" / ")}</td><td>${sel(camp)}</td><td>${placar(p)}</td><td>${sel(vice)}</td></tr>`))
      + notas.map((n) => `<p class="note">${esc(L(n))}</p>`).join("");
  }
  function titulosSelHtml(lista, finais, comVices) {
    return tabela(`<th class="num">#</th>${th("thSelecao")}${th("thTitulos", "num")}${comVices ? th("thVices", "num th-quebra") : ""}${th("thAnos")}`,
      lista.map(([code, n, v], i) => `<tr><td class="num">${i + 1}</td><td>${sel(code)}</td><td class="num"><b>${n}</b></td>${comVices ? `<td class="num">${v}</td>` : ""}<td class="anos">${anosDe(finais, code).join(", ")}</td></tr>`));
  }
  function recordesHtml() {
    const r = H.canRecordes;
    const nomes = (lista) => lista.map(([n, c]) => `${esc(n)} (${esc(C(c))})`).join(esc(AND()));
    return `<ul class="recordes">
      <li><b>${r.artilheiro[2]}</b><span>${T("fArt", { x: `${esc(r.artilheiro[0])} (${esc(C(r.artilheiro[1]))})` })}</span></li>
      <li><b>${r.maisJogos[2]}</b><span>${T("fJogos", { x: nomes(r.maisJogos.slice(0, 2)) })}</span></li>
      <li><b>${r.maisTitulos[2]}</b><span>${T("fTitJog", { x: nomes(r.maisTitulos.slice(0, 2)) })}</span></li></ul>`;
  }
  function canHtml() {
    return `<section class="section cat-can" id="historia" aria-labelledby="h-cantit">${sectionHead(T("hCanTit"), null, null, "h-cantit")}${titulosSelHtml(H.canTitulos, H.canFinais, true)}</section>
      <section class="section cat-can" aria-labelledby="h-canrec">${sectionHead(T("hRecordes"), null, null, "h-canrec")}${recordesHtml()}</section>
      <section class="section cat-can" aria-labelledby="h-canfin">${sectionHead(T("hCanFinais"), null, null, "h-canfin")}${finaisHtml(H.canFinais, [H.canNotas.final2025, H.canNotas.nomes])}${fontes(H.canFontes)}</section>`;
  }

  /* ---------- clubes: Liga dos Campeões e Copa das Confederações ---------- */
  function clubesHtml(titulo, clubes, paises, finais, fonteLista, id) {
    return `<section class="section" id="historia" aria-labelledby="h-${id}">${sectionHead(T(titulo), null, null, "h-" + id)}
      ${tabela(`<th class="num">#</th>${th("thClub")}${th("thTitulos", "num")}${th("thAnos")}`,
        clubes.map(([nome, code, n, anos], i) => `<tr><td class="num">${i + 1}</td><td>${clube(nome, code)}</td><td class="num"><b>${n}</b></td><td class="anos">${anos.join(", ")}</td></tr>`))}</section>
      <div class="hist-duo">
      <section class="section" aria-labelledby="h-${id}p">${sectionHead(T("hPaises"), null, null, `h-${id}p`)}
        ${tabela(`${th("thPais")}${th("thTitulos", "num")}`, paises.map(([code, n]) => `<tr><td>${sel(code)}</td><td class="num"><b>${n}</b></td></tr>`))}</section>
      <section class="section" aria-labelledby="h-${id}f">${sectionHead(T("hFinais"), null, null, `h-${id}f`)}
        ${tabela(`${th("thTemporada", "num")}${th("thCampeao")}${th("thVice")}`, finais.map(([ano, c, cp, v, vp]) => `<tr><td class="num">${ano}</td><td>${clube(c, cp)}</td><td>${clube(v, vp)}</td></tr>`))}</section>
      </div>${fontes(fonteLista)}`;
  }
  const clHtml = () => clubesHtml("hClTit", H.clClubes, H.clPaises, H.clFinais, H.clFontes, "cltit");
  const ccHtml = () => clubesHtml("hCcTit", H.ccClubes, H.ccPaises, H.ccFinais, H.ccFontes, "cctit");

  /* ---------- prêmios ---------- */
  function potyHtml(lista, fem) {
    return tabela(`${th("thAno", "num")}${th(fem ? "thJogadora" : "thJogador")}${th("thSelecao")}${fem ? "" : th("thClub")}`,
      lista.map(([ano, nome, code, cl]) => `<tr><td class="num">${ano}</td><td><b>${esc(nome)}</b></td><td>${sel(code)}</td>${fem ? "" : `<td>${esc(cl)}</td>`}</tr>`))
      + `<p class="note">${esc(T(fem ? "potyNotaF" : "potyNotaM"))}</p>`;
  }
  function selHtml() {
    return `<section class="section cat-sel" id="historia" aria-labelledby="h-seltit">${sectionHead(T("hCanTit"), CATS.can.route, L(CATS.can.name), "h-seltit")}${titulosSelHtml(H.canTitulos, H.canFinais, true)}</section>
      <section class="section cat-sel" aria-labelledby="h-selrec">${sectionHead(T("hRecordes"), null, null, "h-selrec")}${recordesHtml()}</section>
      <section class="section cat-sel" aria-labelledby="h-poty">${sectionHead(T("hPotyM"), null, null, "h-poty")}${potyHtml(H.potyM, false)}${fontes([...H.canFontes.slice(0, 2), H.potyFontes[0]])}</section>`;
  }
  /* Jogador Africano do Ano: fica na aba Em números da página CAN 2027 */
  function potyMHtml() {
    return `<section class="section cat-can" aria-labelledby="h-poty">${sectionHead(T("hPotyM"), null, null, "h-poty")}${potyHtml(H.potyM, false)}${fontes([H.potyFontes[0]])}</section>`;
  }
  function femHtml() {
    return `<section class="section" id="historia" aria-labelledby="h-histfem">${sectionHead(T("hHistFem"), null, null, "h-histfem")}
      <h3 class="camp-grupo">${esc(T("hCanfTit"))}</h3>${titulosSelHtml(H.canfTitulos, H.canfFinais, false)}<p class="note">${esc(L(H.canfNota))}</p>
      <h3 class="camp-grupo">${esc(T("hCanf"))}</h3>${finaisHtml(H.canfFinais, [])}
      <h3 class="camp-grupo">${esc(T("hClf"))}</h3>${tabela(`${th("thTemporada", "num")}${th("thCampeao")}${th("thPlacar")}${th("thVice")}`,
        H.clfFinais.map(([ano, c, cp, p, v, vp]) => `<tr><td class="num">${ano}</td><td>${clube(c, cp)}</td><td><b>${esc(p)}</b></td><td>${clube(v, vp)}</td></tr>`))}
      <h3 class="camp-grupo">${esc(T("hPotyF"))}</h3>${potyHtml(H.potyF, true)}
      ${fontes([...H.canfFontes, ...H.clfFontes, H.potyFontes[1]])}</section>`;
  }

  /* ---------- coluna lateral "Em números" ---------- */
  const item = (n, texto, href) => `<li>${href ? `<a href="${href}">` : ""}<b>${esc(n)}</b><span>${texto}</span>${href ? "</a>" : ""}</li>`;
  const ex = (s) => esc(s);
  const ITENS = {
    can: () => item(7, T("fCan", { x: ex(C("EGY")) }), u(CATS.can.route) + "#historia"),
    cl: () => item(12, T("fCl", { x: "Al Ahly" }), u(CATS.cl.route) + "#historia"),
    clPais: () => item(19, T("fClPais", { x: ex(C("EGY")) }), null),
    clClubes: () => item(new Set(H.clFinaisTodas.map((f) => f[1])).size, T("fClClubes", { n: H.clFinaisTodas.length }), u(CATS.cl.route) + "#historia"),
    cc: () => item(3, T("fCc", { x: `RS Berkane${ex(AND())}CS Sfaxien` }), u(CATS.cc.route) + "#historia"),
    ccPais: () => item(8, T("fCcPais", { x: ex(C("MAR")) }), null),
    canf: () => item(10, T("fCanf", { x: ex(C("NGA")) }), u(CATS.fem.route) + "#historia"),
    clf: () => item(3, T("fClf1", { x: "AS FAR" }), u(CATS.cl.route) + "#f-historia"),
    potyM: () => item(4, T("fPotyM", { x: `Samuel Eto'o${ex(AND())}Yaya Touré` }), u(CATS.can.route) + "#h-poty"),
    potyF: () => item(6, T("fPotyF", { x: "Asisat Oshoala" }), u(CATS.fem.route) + "#historia"),
    art: () => item(18, T("fArt", { x: "Samuel Eto'o" }), null),
    jogos: () => item(36, T("fJogos", { x: `Rigobert Song${ex(AND())}André Ayew` }), null)
  };
  const ATUAL = {
    can: () => `<p class="atual">${T("fAtual", { x: `${sel("SEN")} (2025)` })}</p>`,
    cl: () => `<p class="atual">${T("fAtual", { x: `${clube("Mamelodi Sundowns", "RSA")} (2026)` })}</p>`,
    cc: () => `<p class="atual">${T("fAtual", { x: `${clube("USM Alger", "ALG")} (2026)` })}</p>`,
    fem: () => `<p class="atual">${T("fAtualF", { x: `${sel("CMR")} (CAN 2026)` })}</p>`,
    canFem: () => `<p class="atual">${T("fAtualF", { x: `${sel("CMR")} (2026)` })}</p>`,
    clFem: () => `<p class="atual">${T("fAtualF", { x: `${clube("AS FAR", "MAR")} (2026)` })}</p>`
  };
  const LISTAS = {
    geral: ["can", "cl", "cc", "canf", "potyM", "potyF"],
    can: ["can", "art", "jogos"],
    cl: ["cl", "clClubes"],
    cc: ["cc", "ccPais"],
    sel: ["can", "potyM", "art"],
    fem: ["canf", "clf", "potyF"],
    /* aba Feminino das páginas de competição */
    canFem: ["canf", "potyF"],
    clFem: ["clf", "potyF"],
    selFem: ["canf", "potyF"]
  };
  /* quadro "Em números" de cada campeonato nacional (dados em conteudo/ligas-historia.js) */
  const LHD = require("./conteudo/ligas-historia.js");
  const LH = LHD.ligas;
  const temLiga = (code) => !!LH[code];
  const COPA_RE = /cup|coupe|copa|ta[cç]a|troph/i;
  const linha = (dt, dd) => `<div><dt>${esc(dt)}</dt><dd>${dd}</dd></div>`;
  const lista = (nomes) => nomes.length < 2 ? nomes.join("") : nomes.slice(0, -1).join(", ") + ex(AND()) + nomes[nomes.length - 1];
  /* linhas do quadro (usadas também na página do país, build-paises.js) */
  /* soLiga: só o que é do campeonato (sem copa nacional nem notas de outras competições), para a página do campeonato */
  function linhasLiga(c, soLiga) {
    const f = LH[c.code];
    if (!f) return "";
    const rows = [];
    if (f.campeao) rows.push(linha(T("lCampeao"), `<b>${esc(f.campeao[0])}</b> <span>${esc(f.campeao[1])}</span>`));
    if (f.maior) {
      const [clubes, n] = f.maior;
      const qt = n == null ? "" : ` <span>${esc(T(clubes.length > 1 ? "lTitCada" : "lTit", { n }))}</span>`;
      rows.push(linha(T("lMaior"), `<b>${lista(clubes.map(esc))}</b>${qt}`));
    }
    if (f.copa && !soLiga) {
      const [nome, camp, temp, vice] = f.copa;
      rows.push(linha(nome || T("lCopa"), `<b>${esc(camp)}</b> <span>${esc(temp)}${vice ? ", " + esc(T("lVice", { x: vice })) : ""}</span>`));
    }
    if (f.art) {
      const [temp, ...js] = f.art;
      const nomes = js.map(([j, cl]) => `<b>${esc(j)}</b> (${esc(cl)})`);
      const gols = js.length > 1 ? T("lGolsCada", { n: js[0][2] }) : T("lGols", { n: js[0][2] });
      rows.push(linha(T("lArt", { s: temp }), `${lista(nomes)} <span>${esc(gols)}</span>`));
    }
    if (f.melhor) rows.push(linha(T("lMelhor", { s: f.melhor[0] }), `<b>${esc(f.melhor[1])}</b> (${esc(f.melhor[2])})`));
    return `<dl>${rows.join("")}</dl>
      ${f.nota ? `<p class="note">${esc(L(f.nota))}</p>` : ""}${f.notaPais && !soLiga ? `<p class="note">${esc(L(f.notaPais))}</p>` : ""}${fontes(soLiga && f.fontes.some(([t]) => !COPA_RE.test(t)) ? f.fontes.filter(([t]) => !COPA_RE.test(t)) : f.fontes)}<p class="note">${esc(T("lConferido", { d: data(LHD.conferido) }))}</p>`;
  }
  function fatosLiga(c, ad) {
    if (!LH[c.code]) return "";
    return `<aside class="sidebar"><section class="panel fatos liga" aria-labelledby="fatos-h"><h2 id="fatos-h">${esc(T("fTitulo"))}</h2>
      <p class="liga-nome">${bandeira(c.code)}${esc(c.liga)}</p>${linhasLiga(c, true)}</section>${ad || ""}</aside>`;
  }

  /* o quadro sozinho (as páginas com abas Masculino e Feminino mostram um por aba) */
  function painel(k) {
    const lista = LISTAS[k] || LISTAS.geral;
    return `<section class="panel fatos"><h2>${esc(T("fTitulo"))}</h2>
      ${ATUAL[k] ? ATUAL[k]() : ""}<ul>${lista.map((x) => ITENS[x]()).join("")}</ul></section>`;
  }
  function fatos(k, ad) {
    return `<aside class="sidebar">${painel(k)}${ad || ""}</aside>`;
  }
  /* partes do futebol feminino, para a aba Feminino das páginas da CAN, da Liga dos Campeões e das Seleções */
  const clfTabela = () => tabela(`${th("thTemporada", "num")}${th("thCampeao")}${th("thPlacar")}${th("thVice")}`,
    H.clfFinais.map(([ano, c, cp, p, v, vp]) => `<tr><td class="num">${ano}</td><td>${clube(c, cp)}</td><td><b>${esc(p)}</b></td><td>${clube(v, vp)}</td></tr>`));
  function canfHtml() {
    return `<section class="section" aria-labelledby="h-canftit">${sectionHead(T("hCanfTit"), null, null, "h-canftit")}${titulosSelHtml(H.canfTitulos, H.canfFinais, false)}<p class="note">${esc(L(H.canfNota))}</p></section>
      <section class="section" aria-labelledby="h-canffin">${sectionHead(T("hCanf"), null, null, "h-canffin")}${finaisHtml(H.canfFinais, [])}${fontes(H.canfFontes)}</section>`;
  }
  function clfHtml() {
    return `<section class="section" aria-labelledby="h-clf">${sectionHead(T("hClf"), null, null, "h-clf")}${clfTabela()}${fontes(H.clfFontes)}</section>`;
  }
  function selFemHtml() {
    return `<section class="section" aria-labelledby="h-canftit2">${sectionHead(T("hCanfTit"), null, null, "h-canftit2")}${titulosSelHtml(H.canfTitulos, H.canfFinais, false)}<p class="note">${esc(L(H.canfNota))}</p></section>
      <section class="section" aria-labelledby="h-potyf">${sectionHead(T("hPotyF"), null, null, "h-potyf")}${potyHtml(H.potyF, true)}${fontes([...H.canfFontes.slice(0, 1), H.potyFontes[1]])}</section>`;
  }

  /* ---------- aba História da Liga dos Campeões (masculina e feminina) ----------
     esc2(code, nome): escudo do clube (vem do build.js); sem ele, fica a bandeira do país */
  function clContagem(finais) {
    const t = {};
    for (const f of finais) {
      const [ano, c, cp, , v, vp] = f;
      (t[c] = t[c] || { nome: c, code: cp, tit: [], vices: [] }).tit.push(ano);
      (t[v] = t[v] || { nome: v, code: vp, tit: [], vices: [] }).vices.push(ano);
    }
    return t;
  }
  const nomeEpoca = (nome, antes) => (antes ? ` <span class="pl-nota">${esc(T("hComo", { x: antes }))}</span>` : "");
  function clHist(esc2, px = "") {
    const F = H.clFinaisTodas;
    const cont = clContagem(F);
    const campeoes = Object.values(cont).filter((x) => x.tit.length);
    const ahly = cont["Al Ahly"];
    const intro = L(D.UI.hClIntro).map((t) => `<p>${esc(t.replace("{n}", F.length).replace("{c}", campeoes.length).replace("{t}", ahly.tit.length).replace("{f}", ahly.tit.length + ahly.vices.length))}</p>`).join("");
    const escudoDe = (code, nome) => (esc2 ? esc2(code, nome) : "");
    const cards = H.clPerfis.map(([nome, code, fund, cidade, nota]) => {
      const x = cont[nome];
      return `<article class="cm-card"><header class="cm-h">${escudoDe(code, nome)}<div class="cm-n"><h3>${esc(nome)}</h3><p>${bandeira(code)}${esc(C(code))} · ${esc(L(cidade))}</p></div>
        <div class="cm-t"><b>${x.tit.length}</b><span>${esc(T("hTitulosN"))}</span></div></header>
        <p class="cm-m">${esc(T("hFund", { a: fund }))} · ${esc(x.vices.length > 1 ? T("hFinaisN", { n: x.tit.length + x.vices.length, v: x.vices.length }) : x.vices.length ? T("hFinaisN1", { n: x.tit.length + 1 }) : T("hFinaisQt", { n: x.tit.length }))}</p>
        <p class="cm-anos">${x.tit.map((a) => `<span>${a}</span>`).join("")}</p>
        ${nota ? `<p class="cm-nota">${esc(L(nota))}</p>` : ""}</article>`;
    }).join("");
    const ord = campeoes.slice().sort((a, b) => b.tit.length - a.tit.length || b.vices.length - a.vices.length || a.tit[0] - b.tit[0]);
    let pos = 0;
    const titulos = tabela(`<th class="num">#</th>${th("thClub")}${th("thTitulos", "num")}${th("thVices", "num")}${th("thAnos")}`,
      ord.map((x, i) => { if (!i || ord[i - 1].tit.length !== x.tit.length || ord[i - 1].vices.length !== x.vices.length) pos = i + 1; return `<tr><td class="num">${pos}</td><td>${clube(x.nome, x.code)}</td><td class="num"><b>${x.tit.length}</b></td><td class="num">${x.vices.length}</td><td class="anos">${x.tit.join(", ")}</td></tr>`; }));
    /* finais por década, da mais recente para a mais antiga */
    const dec = [];
    for (const f of F.slice().reverse()) {
      const d = Math.floor(f[0] / 10) * 10;
      if (!dec.length || dec[dec.length - 1].d !== d) dec.push({ d, l: [] });
      dec[dec.length - 1].l.push(f);
    }
    const finais = dec.map((g, i) => {
      const a = g.l[g.l.length - 1][0], b = g.l[0][0];
      return `<details class="la-mes"${i ? "" : " open"}><summary>${esc(T("hDecada", { a, b }))} <span>${esc(T("hFinaisQt", { n: g.l.length }))}</span></summary>
        ${tabela(`${th("thAno", "num")}${th("thCampeao")}${th("thPlacar")}${th("thVice")}`, g.l.map(([ano, c, cp, p, v, vp, ca, va]) => `<tr><td class="num">${ano}</td><td>${clube(c, cp)}${nomeEpoca(c, ca)}</td><td>${placar(p)}</td><td>${clube(v, vp)}${nomeEpoca(v, va)}</td></tr>`), "finais")}</details>`;
    }).join("");
    return `<section class="section cat-cl" id="${px}a-competicao">${sectionHead(T("hClA"))}<div class="prose cl-intro">${intro}</div></section>
      <section class="section cat-cl" id="${px}maiores">${sectionHead(T("hClMaiores"))}<div class="cm-grid">${cards}</div></section>
      <section class="section cat-cl" id="${px}titulos">${sectionHead(T("hClTit"))}${titulos}</section>
      <section class="section cat-cl" id="${px}finais">${sectionHead(T("hClTodas"))}${finais}<p class="note">${esc(T("hNotaPlacar"))}</p>${fontes(H.clFontesHist)}</section>`;
  }
  function clfHist() {
    const F = H.clfFinais.map(([ano, c, cp, p, v, vp]) => [ano, c, cp, p, v, vp]);
    const cont = clContagem(F);
    const ord = Object.values(cont).filter((x) => x.tit.length).sort((a, b) => b.tit.length - a.tit.length || b.vices.length - a.vices.length || a.tit[0] - b.tit[0]);
    const titulos = tabela(`<th class="num">#</th>${th("thClub")}${th("thTitulos", "num")}${th("thVices", "num")}${th("thAnos")}`,
      ord.map((x, i) => `<tr><td class="num">${i + 1}</td><td>${clube(x.nome, x.code)}</td><td class="num"><b>${x.tit.length}</b></td><td class="num">${x.vices.length}</td><td class="anos">${x.tit.slice().sort().join(", ")}</td></tr>`));
    return `<section class="section" id="f-campeas">${sectionHead(T("hClfTit"))}${titulos}</section>
      <section class="section" id="f-finais">${sectionHead(T("hClfFinais"))}${clfTabela()}<p class="note">${esc(T("hClfNota"))}</p>${fontes([...H.clfFontes, ...H.clfFontes2026])}</section>`;
  }

  return { qualHtml, qualCards, canqGrupos, canHtml, clHtml, ccHtml, clHist, clfHist, selHtml, potyMHtml, femHtml, canfHtml, clfHtml, selFemHtml, fatos, painel, fatosLiga, temLiga, linhasLiga,
    util: { H, sel, clube, tabela, th, thAbbr, fontes, data, zona, AND, canqLeg, canqTag, canqConf } };
};
