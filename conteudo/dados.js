/* DADOS DO SITE — textos da interface, seções, países, agenda, tabelas e ligas.
   Textos traduzíveis usam { pt, fr, en }. */
const LANGS = { pt: "pt-BR", fr: "fr-FR", en: "en-GB" };
let lang = "pt";
const setLang = (l) => { lang = l; };
const getLang = () => lang;
const L = (v) => (v && typeof v === "object" && !Array.isArray(v)) ? (v[lang] ?? v.pt) : v;

const UI = {
  langLabel: { pt: "Idioma", fr: "Langue", en: "Language" },
  home: { pt: "Início", fr: "Accueil", en: "Home" },
  logoLabel: { pt: "SportAfrica 54, página inicial", fr: "SportAfrica 54, page d'accueil", en: "SportAfrica 54, home page" },
  navLabel: { pt: "Seções", fr: "Rubriques", en: "Sections" },
  agenda: { pt: "Agenda", fr: "Calendrier", en: "Fixtures" },
  tables: { pt: "Tabelas", fr: "Classements", en: "Tables" },
  searchLabel: { pt: "Buscar notícias", fr: "Rechercher des articles", en: "Search news" },
  searchPh: { pt: "Buscar", fr: "Rechercher", en: "Search" },
  scoreTitle: { pt: "Placar", fr: "Scores", en: "Scores" },
  scoreSub: { pt: "rodada da semana", fr: "matchs de la semaine", en: "this week's matches" },
  scoreAria: { pt: "Placar da rodada", fr: "Scores de la journée", en: "This week's scores" },
  ft: { pt: "Encerrado", fr: "Terminé", en: "Full time" },
  ftLower: { pt: "encerrado", fr: "terminé", en: "full time" },
  tbd: { pt: "a definir", fr: "à définir", en: "TBC" },
  vs: { pt: "contra", fr: "contre", en: "against" },
  seeAll: { pt: "Ver tudo em {x}", fr: "Toute l'actu {x}", en: "More from {x}" },
  tz: { pt: "Horários no seu fuso ({tz})", fr: "Heures dans votre fuseau ({tz})", en: "Times in your time zone ({tz})" },
  fullAgenda: { pt: "Ver a agenda completa até 20/12", fr: "Voir tout le calendrier jusqu'au 20/12", en: "See all fixtures until 20 December", ar: "عرض جدول المباريات الكامل حتى 20/12" },
  keyDates: { pt: "Próximas datas", fr: "Dates à retenir", en: "Key dates" },
  secCan: { pt: "Eliminatórias da CAN 2027", fr: "Éliminatoires de la CAN 2027", en: "AFCON 2027 qualifiers" },
  secQual: { pt: "Quem lidera cada grupo", fr: "Qui mène chaque groupe", en: "Who leads each group" },
  allTables: { pt: "Todas as tabelas", fr: "Tous les classements", en: "All tables" },
  secFem: { pt: "Futebol feminino", fr: "Football féminin", en: "Women's football" },
  secClubs: { pt: "Clubes: Champions e Confederações", fr: "Clubs : Ligue des champions et Coupe de la Confédération", en: "Clubs: Champions League and Confederation Cup" },
  secLigas: { pt: "Ligas nacionais", fr: "Championnats nationaux", en: "Domestic leagues" },
  secSel: { pt: "Seleções e prêmios", fr: "Sélections et récompenses", en: "National teams and awards" },
  clNoteHome: { pt: "Liga dos Campeões 2026/27. A 1ª rodada vai de 27 a 29 de novembro.", fr: "Ligue des champions 2026/27. La 1re journée a lieu du 27 au 29 novembre.", en: "Champions League 2026/27. Matchday 1 runs from 27 to 29 November." },
  clNote: { pt: "Seis rodadas, de 27 de novembro de 2026 a 24 de janeiro de 2027. Os dois primeiros de cada grupo vão às quartas de final.", fr: "Six journées, du 27 novembre 2026 au 24 janvier 2027. Les deux premiers de chaque groupe vont en quarts de finale.", en: "Six matchdays, from 27 November 2026 to 24 January 2027. The top two in each group reach the quarter-finals." },
  ccNote: { pt: "O CR Belouizdad ficou com a última vaga do Grupo C ao vencer o AS Douanes por 6 a 0 no jogo de volta, em 1º de dezembro. Seis rodadas até o fim de janeiro de 2027; os dois primeiros de cada grupo vão às quartas de final.", fr: "Le CR Belouizdad a pris la dernière place du groupe C en battant l'AS Douanes 6-0 au match retour, le 1er décembre. Six journées jusqu'à fin janvier 2027 ; les deux premiers de chaque groupe vont en quarts de finale.", en: "CR Belouizdad took the last place in Group C by beating AS Douanes 6-0 in the second leg on 1 December. Six matchdays until the end of January 2027; the top two in each group reach the quarter-finals.", ar: "حصل شباب بلوزداد على المقعد الأخير في المجموعة C بفوزه على الجمارك 6-0 في مباراة الإياب يوم 1 ديسمبر. ست جولات حتى نهاية يناير 2027، ويتأهل الأول والثاني من كل مجموعة إلى ربع النهائي." },
  group: { pt: "Grupo", fr: "Groupe", en: "Group" },
  tbc: { pt: "A confirmar", fr: "À confirmer", en: "TBC" },
  qGroup: { pt: "Grupo", fr: "Groupe", en: "Group" },
  qLeader: { pt: "Líder em 16/11", fr: "En tête au 16/11", en: "Leader on 16 Nov", ar: "المتصدر في 16/11" },
  qPts: { pt: "Pts", fr: "Pts", en: "Pts" },
  qNoteH: { pt: "Observação", fr: "Remarque", en: "Note" },
  qNote: { pt: "Pontos conferidos no Sofascore e nos relatos das partidas, depois dos jogos de 16/11 e antes dos de 17/11. Passam os dois primeiros de cada grupo; nos grupos D, H e L, só a melhor seleção que não é sede.", fr: "Points vérifiés sur Sofascore et dans les comptes rendus des matchs, après les rencontres du 16/11 et avant celles du 17/11. Les deux premiers de chaque groupe se qualifient ; dans les groupes D, H et L, seule la meilleure équipe non organisatrice.", en: "Points checked against Sofascore and match reports after the 16 November games and before those on 17 November. The top two in each group qualify; in Groups D, H and L, only the best-placed non-host team.", ar: "النقاط مُتحقق منها عبر Sofascore وتقارير المباريات بعد مباريات 16 نوفمبر وقبل مباريات 17 نوفمبر. يتأهل الأول والثاني من كل مجموعة؛ وفي المجموعات D وH وL يتأهل أفضل منتخب غير مستضيف فقط." },
  champ: { pt: "Atual campeão:", fr: "Champion en titre :", en: "Current champion:" },
  source: { pt: "Fonte", fr: "Source", en: "Source" },
  sources: { pt: "Fontes", fr: "Sources", en: "Sources" },
  radar: { pt: "Outras ligas acompanhadas", fr: "Autres championnats suivis", en: "Other leagues we follow" },
  related: { pt: "Leia também", fr: "À lire aussi", en: "Read more" },
  notFound: { pt: "Notícia não encontrada.", fr: "Article introuvable.", en: "Story not found." },
  backHome: { pt: "Voltar para a página inicial", fr: "Retour à l'accueil", en: "Back to the home page" },
  emptyCat: { pt: "Ainda não há notícias nesta seção.", fr: "Aucun article dans cette rubrique pour l'instant.", en: "No stories in this section yet." },
  searchTitle: { pt: "Busca", fr: "Recherche", en: "Search" },
  hits: { pt: "{n} resultado(s) para “{q}”.", fr: "{n} résultat(s) pour « {q} ».", en: "{n} result(s) for “{q}”." },
  noHits: { pt: "Nenhuma notícia menciona “{q}”. Tente o nome de um clube, de uma seleção ou de uma competição.", fr: "Aucun article ne mentionne « {q} ». Essayez le nom d'un club, d'une sélection ou d'une compétition.", en: "No story mentions “{q}”. Try the name of a club, a national team or a competition." },
  agendaDesc: { pt: "Jogos de 4 a 20 de dezembro na Liga dos Campeões e na Copa das Confederações da CAF.", fr: "Matchs du 4 au 20 décembre en Ligue des champions et en Coupe de la Confédération de la CAF.", en: "Matches from 4 to 20 December in the CAF Champions League and Confederation Cup.", ar: "مباريات من 4 إلى 20 ديسمبر في دوري أبطال أفريقيا وكأس الكونفدرالية." },
  agendaNote: { pt: "Placares e datas conferidos no FotMob e no Sofascore. Maghreb Fès × Horoya e seis jogos da 3ª rodada da Copa das Confederações aparecem com datas diferentes nas duas fontes e entram aqui quando forem confirmados.", fr: "Scores et dates vérifiés sur FotMob et Sofascore. Maghreb Fès × Horoya et six matchs de la 3e journée de la Coupe de la Confédération ont des dates différentes selon les deux sources et seront ajoutés une fois confirmés.", en: "Scores and dates checked on FotMob and Sofascore. Maghreb Fès × Horoya and six Confederation Cup matchday 3 games have different dates in the two sources and will be added once confirmed.", ar: "النتائج والمواعيد مُتحقق منها عبر FotMob وSofascore. مباراة المغرب الفاسي وحوريا وست مباريات من الجولة الثالثة لكأس الكونفدرالية تظهر بمواعيد مختلفة في المصدرين، وستُضاف عند تأكيدها." },
  tablesDesc: { pt: "Grupos das competições de clubes da CAF e líderes das eliminatórias da CAN 2027.", fr: "Groupes des compétitions de clubs de la CAF et leaders des éliminatoires de la CAN 2027.", en: "Groups in CAF club competitions and AFCON 2027 qualifying leaders." },
  news: { pt: "Notícias", fr: "Actualités", en: "News" },
  leadersTitle: { pt: "Líderes dos grupos", fr: "Leaders des groupes", en: "Group leaders" },
  groupsTitle: { pt: "Grupos 2026/27", fr: "Groupes 2026/27", en: "Groups 2026/27" },
  champsTitle: { pt: "Campeões atuais", fr: "Champions en titre", en: "Current champions" },
  qualTitle: { pt: "Eliminatórias da CAN 2027", fr: "Éliminatoires de la CAN 2027", en: "AFCON 2027 qualifiers" },
  clTitle: { pt: "Liga dos Campeões 2026/27", fr: "Ligue des champions 2026/27", en: "Champions League 2026/27" },
  ccTitle: { pt: "Copa das Confederações 2026/27", fr: "Coupe de la Confédération 2026/27", en: "Confederation Cup 2026/27" },
  foot1: { pt: "SportAfrica 54 é um protótipo de portal dedicado só ao futebol africano, masculino e feminino. Notícias atualizadas em 12 de novembro de 2026, escritas a partir das fontes linkadas em cada matéria.", fr: "SportAfrica 54 est un prototype de site consacré uniquement au football africain, masculin et féminin. Articles mis à jour le 12 novembre 2026, rédigés à partir des sources indiquées dans chaque article.", en: "SportAfrica 54 is a prototype news site devoted entirely to African football, men's and women's. Stories updated on 12 November 2026, written from the sources linked in each article." },
  foot2: { pt: "Horários exibidos no seu fuso horário.", fr: "Heures affichées dans votre fuseau horaire.", en: "Times shown in your time zone." }
};
const T = (k, vars = {}) => L(UI[k]).replace(/\{(\w+)\}/g, (_, v) => vars[v] ?? "");

const CATS = {
  can: { route: "can-2027",
    name: { pt: "CAN 2027", fr: "CAN 2027", en: "AFCON 2027" },
    desc: { pt: "Eliminatórias e preparação da Copa Africana de Nações PAMOJA 2027, que será disputada no Quênia, na Tanzânia e em Uganda de 19 de junho a 17 de julho de 2027.", fr: "Éliminatoires et préparation de la CAN PAMOJA 2027, qui se jouera au Kenya, en Tanzanie et en Ouganda du 19 juin au 17 juillet 2027.", en: "Qualifiers and build-up to AFCON PAMOJA 2027, to be played in Kenya, Tanzania and Uganda from 19 June to 17 July 2027." } },
  cl: { route: "liga-campeoes",
    name: { pt: "Liga dos Campeões", fr: "Ligue des champions", en: "Champions League" },
    desc: { pt: "A principal competição de clubes da CAF, temporada 2026/27. Fase de grupos de 27 de novembro a 24 de janeiro; finais em maio de 2027.", fr: "La principale compétition de clubs de la CAF, saison 2026/27. Phase de groupes du 27 novembre au 24 janvier ; finales en mai 2027.", en: "CAF's top club competition, 2026/27 season. Group stage from 27 November to 24 January; finals in May 2027." } },
  cc: { route: "confederacoes",
    name: { pt: "Copa das Confederações", fr: "Coupe de la Confédération", en: "Confederation Cup" },
    desc: { pt: "O segundo torneio de clubes da CAF, temporada 2026/27, com Al Ahly, Raja, AS FAR e clubes angolanos e moçambicanos.", fr: "La deuxième compétition de clubs de la CAF, saison 2026/27, avec Al Ahly, le Raja, l'AS FAR et des clubs angolais et mozambicains.", en: "CAF's second club competition, 2026/27 season, featuring Al Ahly, Raja, AS FAR and clubs from Angola and Mozambique." } },
  fem: { route: "feminino",
    name: { pt: "Feminino", fr: "Féminin", en: "Women" },
    desc: { pt: "Seleções e clubes do futebol feminino africano: Liga dos Campeões Feminina, CAN Feminina e prêmios.", fr: "Sélections et clubs du football féminin africain : Ligue des champions féminine, CAN féminine et récompenses.", en: "National teams and clubs in African women's football: the Women's Champions League, WAFCON and awards." } },
  ligas: { route: "ligas",
    name: { pt: "Ligas nacionais", fr: "Championnats", en: "Leagues" },
    desc: { pt: "Os campeonatos nacionais dos 54 países africanos. Destaque para os mais fortes: Egito, Marrocos, África do Sul, Argélia e Tunísia.", fr: "Les championnats nationaux des 54 pays africains. Coup de projecteur sur les plus relevés : Égypte, Maroc, Afrique du Sud, Algérie et Tunisie.", en: "The national leagues of all 54 African countries, led by the strongest: Egypt, Morocco, South Africa, Algeria and Tunisia." } },
  sel: { route: "selecoes",
    name: { pt: "Seleções", fr: "Sélections", en: "National teams" },
    desc: { pt: "Seleções africanas, prêmios da CAF e o desempenho do continente nos grandes torneios.", fr: "Les sélections africaines, les récompenses de la CAF et les performances du continent dans les grands tournois.", en: "African national teams, CAF awards and the continent's results at major tournaments." } }
};

const COUNTRY = {
  GHA: { pt: "Gana", fr: "Ghana", en: "Ghana" },
  SOM: { pt: "Somália", fr: "Somalie", en: "Somalia" },
  COD: { pt: "RD Congo", fr: "RD Congo", en: "DR Congo" },
  SLE: { pt: "Serra Leoa", fr: "Sierra Leone", en: "Sierra Leone" },
  SEN: { pt: "Senegal", fr: "Sénégal", en: "Senegal" },
  SDN: { pt: "Sudão", fr: "Soudan", en: "Sudan" },
  CIV: { pt: "Costa do Marfim", fr: "Côte d'Ivoire", en: "Côte d'Ivoire" },
  GAM: { pt: "Gâmbia", fr: "Gambie", en: "Gambia" },
  CMR: { pt: "Camarões", fr: "Cameroun", en: "Cameroon" },
  NAM: { pt: "Namíbia", fr: "Namibie", en: "Namibia" },
  RSA: { pt: "África do Sul", fr: "Afrique du Sud", en: "South Africa" },
  KEN: { pt: "Quênia", fr: "Kenya", en: "Kenya" },
  EGY: { pt: "Egito", fr: "Égypte", en: "Egypt" },
  MWI: { pt: "Malawi", fr: "Malawi", en: "Malawi" },
  MAR: { pt: "Marrocos", fr: "Maroc", en: "Morocco" },
  NIG: { pt: "Níger", fr: "Niger", en: "Niger" },
  NGA: { pt: "Nigéria", fr: "Nigeria", en: "Nigeria" },
  TAN: { pt: "Tanzânia", fr: "Tanzanie", en: "Tanzania" },
  ALG: { pt: "Argélia", fr: "Algérie", en: "Algeria" },
  TOG: { pt: "Togo", fr: "Togo", en: "Togo" },
  CGO: { pt: "Congo", fr: "Congo", en: "Congo" },
  COM: { pt: "Comores", fr: "Comores", en: "Comoros" },
  TUN: { pt: "Tunísia", fr: "Tunisie", en: "Tunisia" },
  ANG: { pt: "Angola", fr: "Angola", en: "Angola" },
  MOZ: { pt: "Moçambique", fr: "Mozambique", en: "Mozambique" }
};
const C = (code) => L(COUNTRY[code]) || code;


/* Agenda: início em UTC (GMT divulgado pela imprensa); a página mostra no fuso de quem visita.
   Jogo de clubes: club: true, com paises: [país do mandante, país do visitante] para mostrar as bandeiras. */
const Q = (g, venue) => ({ pt: `Eliminatórias CAN · Grupo ${g}${venue ? " · " + venue : ""}`, fr: `Élim. CAN · Groupe ${g}${venue ? " · " + venue : ""}`, en: `AFCON qualifiers · Group ${g}${venue ? " · " + venue : ""}`, ar: `تصفيات كأس أمم أفريقيا · المجموعة ${g}${venue ? " · " + venue : ""}` });
const FIXTURES = [
  { at: "2026-12-04T16:00Z", home: "Durban City", away: "Azam", score: "0–1", club: true, paises: ["RSA", "TAN"], cat: "cc", comp: { pt: "Copa das Confederações · Grupo B · 2ª rodada", fr: "Coupe de la Confédération · Groupe B · 2e journée", en: "Confederation Cup · Group B · Matchday 2", ar: "كأس الكونفدرالية · المجموعة B · الجولة الثانية" } },
  { at: "2026-12-04T19:00Z", home: "MC Alger", away: "Zamalek", score: "0–1", club: true, paises: ["ALG", "EGY"], cat: "cl", comp: { pt: "Liga dos Campeões · Grupo B · 2ª rodada", fr: "Ligue des champions · Groupe B · 2e journée", en: "Champions League · Group B · Matchday 2", ar: "دوري أبطال أفريقيا · المجموعة B · الجولة الثانية" }, bar: true },
  { at: "2026-12-05T13:00Z", home: "Orlando Pirates", away: "RS Berkane", score: "0–0", club: true, paises: ["RSA", "MAR"], cat: "cl", comp: { pt: "Liga dos Campeões · Grupo C · 2ª rodada", fr: "Ligue des champions · Groupe C · 2e journée", en: "Champions League · Group C · Matchday 2", ar: "دوري أبطال أفريقيا · المجموعة C · الجولة الثانية" }, bar: true },
  { at: "2026-12-05T13:00Z", home: "Red Arrows", away: "Maniema Union", score: "1–0", club: true, paises: ["ZAM", "COD"], cat: "cc", comp: { pt: "Copa das Confederações · Grupo C · 2ª rodada", fr: "Coupe de la Confédération · Groupe C · 2e journée", en: "Confederation Cup · Group C · Matchday 2", ar: "كأس الكونفدرالية · المجموعة C · الجولة الثانية" } },
  { at: "2026-12-05T13:00Z", home: "Singida Black Stars", away: "CR Belouizdad", score: "4–0", club: true, paises: ["TAN", "ALG"], cat: "cc", comp: { pt: "Copa das Confederações · Grupo C · 2ª rodada", fr: "Coupe de la Confédération · Groupe C · 2e journée", en: "Confederation Cup · Group C · Matchday 2", ar: "كأس الكونفدرالية · المجموعة C · الجولة الثانية" } },
  { at: "2026-12-05T16:00Z", home: "Club Africain", away: "Young Africans", score: "1–0", club: true, paises: ["TUN", "TAN"], cat: "cl", comp: { pt: "Liga dos Campeões · Grupo B · 2ª rodada", fr: "Ligue des champions · Groupe B · 2e journée", en: "Champions League · Group B · Matchday 2", ar: "دوري أبطال أفريقيا · المجموعة B · الجولة الثانية" } },
  { at: "2026-12-05T16:00Z", home: "Primeiro de Agosto", away: "Raja Casablanca", score: "2–1", club: true, paises: ["ANG", "MAR"], cat: "cc", comp: { pt: "Copa das Confederações · Grupo A · 2ª rodada", fr: "Coupe de la Confédération · Groupe A · 2e journée", en: "Confederation Cup · Group A · Matchday 2", ar: "كأس الكونفدرالية · المجموعة A · الجولة الثانية" }, bar: true },
  { at: "2026-12-05T19:00Z", home: "MAS Fès", away: "Al Hilal", score: "2–2", club: true, paises: ["MAR", "SDN"], cat: "cl", comp: { pt: "Liga dos Campeões · Grupo D · 2ª rodada", fr: "Ligue des champions · Groupe D · 2e journée", en: "Champions League · Group D · Matchday 2", ar: "دوري أبطال أفريقيا · المجموعة D · الجولة الثانية" } },
  { at: "2026-12-05T19:00Z", home: "Al Ahli Tripoli", away: "AS FAR", score: "2–0", club: true, paises: ["LBA", "MAR"], cat: "cc", comp: { pt: "Copa das Confederações · Grupo B · 2ª rodada", fr: "Coupe de la Confédération · Groupe B · 2e journée", en: "Confederation Cup · Group B · Matchday 2", ar: "كأس الكونفدرالية · المجموعة B · الجولة الثانية" }, bar: true },
  { at: "2026-12-06T13:00Z", home: "Black Bulls", away: "USM Alger", score: "2–3", club: true, paises: ["MOZ", "ALG"], cat: "cc", comp: { pt: "Copa das Confederações · Grupo D · 2ª rodada", fr: "Coupe de la Confédération · Groupe D · 2e journée", en: "Confederation Cup · Group D · Matchday 2", ar: "كأس الكونفدرالية · المجموعة D · الجولة الثانية" } },
  { at: "2026-12-06T16:00Z", home: "Horoya", away: "Pyramids", score: "0–3", club: true, paises: ["GUI", "EGY"], cat: "cl", comp: { pt: "Liga dos Campeões · Grupo D · 2ª rodada", fr: "Ligue des champions · Groupe D · 2e journée", en: "Champions League · Group D · Matchday 2", ar: "دوري أبطال أفريقيا · المجموعة D · الجولة الثانية" }, bar: true },
  { at: "2026-12-06T16:00Z", home: "Colombe", away: "Simba", score: "0–0", club: true, paises: ["CMR", "TAN"], cat: "cl", comp: { pt: "Liga dos Campeões · Grupo C · 2ª rodada", fr: "Ligue des champions · Groupe C · 2e journée", en: "Champions League · Group C · Matchday 2", ar: "دوري أبطال أفريقيا · المجموعة C · الجولة الثانية" } },
  { at: "2026-12-06T16:00Z", home: "Wiliete", away: "Petro de Luanda", score: "1–2", club: true, paises: ["ANG", "ANG"], cat: "cl", comp: { pt: "Liga dos Campeões · Grupo A · 2ª rodada", fr: "Ligue des champions · Groupe A · 2e journée", en: "Champions League · Group A · Matchday 2", ar: "دوري أبطال أفريقيا · المجموعة A · الجولة الثانية" } },
  { at: "2026-12-06T16:00Z", home: "Real Bamako", away: "CS Sfaxien", score: "1–4", club: true, paises: ["MLI", "TUN"], cat: "cc", comp: { pt: "Copa das Confederações · Grupo D · 2ª rodada", fr: "Coupe de la Confédération · Groupe D · 2e journée", en: "Confederation Cup · Group D · Matchday 2", ar: "كأس الكونفدرالية · المجموعة D · الجولة الثانية" } },
  { at: "2026-12-06T16:00Z", home: "ASKO Kara", away: "Al Ahly", score: "0–2", club: true, paises: ["TOG", "EGY"], cat: "cc", comp: { pt: "Copa das Confederações · Grupo A · 2ª rodada", fr: "Coupe de la Confédération · Groupe A · 2e journée", en: "Confederation Cup · Group A · Matchday 2", ar: "كأس الكونفدرالية · المجموعة A · الجولة الثانية" }, bar: true },
  { at: "2026-12-06T19:00Z", home: "Nouadhibou", away: "Espérance", score: "1–3", club: true, paises: ["MTN", "TUN"], cat: "cl", comp: { pt: "Liga dos Campeões · Grupo A · 2ª rodada", fr: "Ligue des champions · Groupe A · 2e journée", en: "Champions League · Group A · Matchday 2", ar: "دوري أبطال أفريقيا · المجموعة A · الجولة الثانية" }, bar: true },
  { at: "2026-12-12T19:00Z", home: "CR Belouizdad", away: "Red Arrows", club: true, paises: ["ALG", "ZAM"], cat: "cc", comp: { pt: "Copa das Confederações · Grupo C · 1ª rodada", fr: "Coupe de la Confédération · Groupe C · 1e journée", en: "Confederation Cup · Group C · Matchday 1", ar: "كأس الكونفدرالية · المجموعة C · الجولة الأولى" }, bar: true },
  { at: "2026-12-18T16:00Z", home: "Pyramids", away: "Al Hilal", club: true, paises: ["EGY", "SDN"], cat: "cl", comp: { pt: "Liga dos Campeões · Grupo D · 3ª rodada", fr: "Ligue des champions · Groupe D · 3e journée", en: "Champions League · Group D · Matchday 3", ar: "دوري أبطال أفريقيا · المجموعة D · الجولة الثالثة" }, bar: true },
  { at: "2026-12-18T19:00Z", home: "Espérance", away: "Petro de Luanda", club: true, paises: ["TUN", "ANG"], cat: "cl", comp: { pt: "Liga dos Campeões · Grupo A · 3ª rodada", fr: "Ligue des champions · Groupe A · 3e journée", en: "Champions League · Group A · Matchday 3", ar: "دوري أبطال أفريقيا · المجموعة A · الجولة الثالثة" }, bar: true },
  { at: "2026-12-19T16:00Z", home: "Club Africain", away: "MC Alger", club: true, paises: ["TUN", "ALG"], cat: "cl", comp: { pt: "Liga dos Campeões · Grupo B · 3ª rodada", fr: "Ligue des champions · Groupe B · 3e journée", en: "Champions League · Group B · Matchday 3", ar: "دوري أبطال أفريقيا · المجموعة B · الجولة الثالثة" }, bar: true },
  { at: "2026-12-19T16:00Z", home: "Zamalek", away: "Young Africans", club: true, paises: ["EGY", "TAN"], cat: "cl", comp: { pt: "Liga dos Campeões · Grupo B · 3ª rodada", fr: "Ligue des champions · Groupe B · 3e journée", en: "Champions League · Group B · Matchday 3", ar: "دوري أبطال أفريقيا · المجموعة B · الجولة الثالثة" }, bar: true },
  { at: "2026-12-19T16:00Z", home: "Primeiro de Agosto", away: "ASKO Kara", club: true, paises: ["ANG", "TOG"], cat: "cc", comp: { pt: "Copa das Confederações · Grupo A · 3ª rodada", fr: "Coupe de la Confédération · Groupe A · 3e journée", en: "Confederation Cup · Group A · Matchday 3", ar: "كأس الكونفدرالية · المجموعة A · الجولة الثالثة" } },
  { at: "2026-12-19T19:00Z", home: "RS Berkane", away: "Simba", club: true, paises: ["MAR", "TAN"], cat: "cl", comp: { pt: "Liga dos Campeões · Grupo C · 3ª rodada", fr: "Ligue des champions · Groupe C · 3e journée", en: "Champions League · Group C · Matchday 3", ar: "دوري أبطال أفريقيا · المجموعة C · الجولة الثالثة" }, bar: true },
  { at: "2026-12-20T16:00Z", home: "Colombe", away: "Orlando Pirates", club: true, paises: ["CMR", "RSA"], cat: "cl", comp: { pt: "Liga dos Campeões · Grupo C · 3ª rodada", fr: "Ligue des champions · Groupe C · 3e journée", en: "Champions League · Group C · Matchday 3", ar: "دوري أبطال أفريقيا · المجموعة C · الجولة الثالثة" }, bar: true },
  { at: "2026-12-20T16:00Z", home: "Wiliete", away: "Nouadhibou", club: true, paises: ["ANG", "MTN"], cat: "cl", comp: { pt: "Liga dos Campeões · Grupo A · 3ª rodada", fr: "Ligue des champions · Groupe A · 3e journée", en: "Champions League · Group A · Matchday 3", ar: "دوري أبطال أفريقيا · المجموعة A · الجولة الثالثة" } },
  { at: "2026-12-20T16:00Z", home: "Al Ahly", away: "Raja Casablanca", club: true, paises: ["EGY", "MAR"], cat: "cc", comp: { pt: "Copa das Confederações · Grupo A · 3ª rodada", fr: "Coupe de la Confédération · Groupe A · 3e journée", en: "Confederation Cup · Group A · Matchday 3", ar: "كأس الكونفدرالية · المجموعة A · الجولة الثالثة" }, bar: true }
];
const CLUB_CODES = { "Espérance": "EST", "Petro de Luanda": "PET", "Nouadhibou": "NOU", "Wiliete": "WIL", "Zamalek": "ZSC", "Club Africain": "CA", "MC Alger": "MCA", "Young Africans": "YAN", "RS Berkane": "RSB", "Orlando Pirates": "ORL", "Simba": "SIM", "Colombe": "COL", "Pyramids": "PYR", "Al Hilal": "HIL", "MAS Fès": "MAS", "Horoya": "HOR", "Al Ahly": "AHL", "Primeiro de Agosto": "PRI", "Raja Casablanca": "RCA", "ASKO Kara": "ASK", "Al Ahli Tripoli": "AHT", "AS FAR": "FAR", "Azam": "AZA", "Durban City": "DUR", "Singida Black Stars": "SBS", "Maniema Union": "MAN", "Red Arrows": "RAR", "CR Belouizdad": "CRB", "CS Sfaxien": "CSS", "USM Alger": "USM", "Black Bulls": "BBU", "Real Bamako": "RBA", "Sundowns": "SUN" };

const KEY_DATES = [
  [{ pt: "12/12", fr: "12/12", en: "12 Dec", ar: "12/12" }, { pt: "CR Belouizdad × Red Arrows, jogo atrasado da 1ª rodada da Copa das Confederações", fr: "CR Belouizdad × Red Arrows, match en retard de la 1re journée de la Coupe de la Confédération", en: "CR Belouizdad v Red Arrows, Confederation Cup matchday 1 catch-up game", ar: "شباب بلوزداد × ريد أروز، مباراة مؤجلة من الجولة الأولى لكأس الكونفدرالية" }],
  [{ pt: "18–20/12", fr: "18–20/12", en: "18–20 Dec", ar: "18–20/12" }, { pt: "3ª rodada da Liga dos Campeões e da Copa das Confederações", fr: "3e journée de la Ligue des champions et de la Coupe de la Confédération", en: "Champions League and Confederation Cup matchday 3", ar: "الجولة الثالثة من دوري الأبطال وكأس الكونفدرالية" }],
  [{ pt: "8–9/1", fr: "8–9/1", en: "8–9 Jan", ar: "8–9/1" }, { pt: "4ª rodada da Liga dos Campeões", fr: "4e journée de la Ligue des champions", en: "Champions League matchday 4", ar: "الجولة الرابعة من دوري الأبطال" }],
  [{ pt: "22–24/1", fr: "22–24/1", en: "22–24 Jan", ar: "22–24/1" }, { pt: "Última rodada dos grupos da Liga dos Campeões", fr: "Dernière journée des groupes de la Ligue des champions", en: "Final Champions League group matchday", ar: "الجولة الأخيرة من دور المجموعات في دوري الأبطال" }],
  [{ pt: "22–30/3", fr: "22–30/3", en: "22–30 Mar", ar: "22–30/3" }, { pt: "5ª e 6ª rodadas das eliminatórias da CAN 2027", fr: "5e et 6e journées des éliminatoires de la CAN 2027", en: "AFCON 2027 qualifiers, matchdays 5 and 6", ar: "الجولتان الخامسة والسادسة من تصفيات كأس أمم أفريقيا 2027" }],
  [{ pt: "9–31/5", fr: "9–31/5", en: "9–31 May", ar: "9–31/5" }, { pt: "Finais da Liga dos Campeões e da Copa das Confederações", fr: "Finales de la Ligue des champions et de la Coupe de la Confédération", en: "Champions League and Confederation Cup finals", ar: "نهائيا دوري الأبطال وكأس الكونفدرالية" }],
  [{ pt: "19/6–17/7", fr: "19/6–17/7", en: "19 Jun–17 Jul", ar: "19/6–17/7" }, { pt: "CAN PAMOJA 2027 no Quênia, Tanzânia e Uganda", fr: "CAN PAMOJA 2027 au Kenya, en Tanzanie et en Ouganda", en: "AFCON PAMOJA 2027 in Kenya, Tanzania and Uganda", ar: "كأس أمم أفريقيا باموجا 2027 في كينيا وتنزانيا وأوغندا" }]
];

const CL_GROUPS = [
  ["A", [["Espérance", "TUN"], ["Petro de Luanda", "ANG"], ["Nouadhibou", "MTN"], ["Wiliete", "ANG"]]],
  ["B", [["Zamalek", "EGY"], ["Young Africans", "TAN"], ["MC Alger", "ALG"], ["Club Africain", "TUN"]]],
  ["C", [["RS Berkane", "MAR"], ["Simba", "TAN"], ["Orlando Pirates", "RSA"], ["Colombe", "CMR"]]],
  ["D", [["Pyramids", "EGY"], ["Al Hilal", "SDN"], ["Horoya", "GUI"], ["MAS Fès", "MAR"]]]
];
const CC_GROUPS = [
  ["A", [["Al Ahly", "EGY"], ["Raja Casablanca", "MAR"], ["ASKO Kara", "TOG"], ["Primeiro de Agosto", "ANG"]]],
  ["B", [["AS FAR", "MAR"], ["Azam", "TAN"], ["Al Ahli Tripoli", "LBA"], ["Durban City", "RSA"]]],
  ["C", [["Maniema Union", "COD"], ["Singida Black Stars", "TAN"], ["Red Arrows", "ZAM"], ["CR Belouizdad", "ALG"]]],
  ["D", [["USM Alger", "ALG"], ["CS Sfaxien", "TUN"], ["Black Bulls", "MOZ"], ["Real Bamako", "MLI"]]]
];

/* Líderes depois dos jogos de 16/11 (pontos conferidos no Sofascore e nos relatos das partidas). */
const QUAL_LEADERS = [
  ["A", ["MAR"], "9", { pt: "Gabão tem 6", fr: "Le Gabon a 6 points", en: "Gabon on 6", ar: "الغابون لديه 6 نقاط" }],
  ["B", ["EGY", "ANG"], "7", { pt: "Empatados; o Egito tem saldo melhor", fr: "À égalité ; meilleure différence de buts pour l'Égypte", en: "Level; Egypt ahead on goal difference", ar: "متساويان، ومصر أفضل في فارق الأهداف" }],
  ["C", ["CIV"], "9", { pt: "Gâmbia e Gana têm 6", fr: "La Gambie et le Ghana ont 6 points", en: "Gambia and Ghana on 6", ar: "غامبيا وغانا لكل منهما 6 نقاط" }],
  ["D", [{ pt: "Guiné", fr: "Guinée", en: "Guinea", ar: "غينيا" }], "9", { pt: "África do Sul tem 7 e um jogo a menos; grupo do anfitrião Quênia", fr: "L'Afrique du Sud a 7 points et un match de moins ; groupe du Kenya, pays hôte", en: "South Africa on 7 with a game in hand; co-hosts Kenya's group", ar: "جنوب أفريقيا لديها 7 نقاط مع مباراة أقل؛ مجموعة كينيا المضيفة" }],
  ["E", ["COD"], "9", { pt: "Zimbábue tem 7, com um jogo a mais", fr: "Le Zimbabwe a 7 points, avec un match de plus", en: "Zimbabwe on 7 having played once more", ar: "زيمبابوي لديها 7 نقاط بعد أن لعبت مباراة أكثر" }],
  ["F", [{ pt: "Benin", fr: "Bénin", en: "Benin", ar: "بنين" }], "10", { pt: "Burkina Faso tem 7 e um jogo a menos", fr: "Le Burkina Faso a 7 points et un match de moins", en: "Burkina Faso on 7 with a game in hand", ar: "بوركينا فاسو لديها 7 نقاط مع مباراة أقل" }],
  ["G", ["CMR"], "10", { pt: "Comores têm 4", fr: "Les Comores ont 4 points", en: "Comoros on 4", ar: "جزر القمر لديها 4 نقاط" }],
  ["H", [{ pt: "Uganda", fr: "Ouganda", en: "Uganda", ar: "أوغندا" }], "5", { pt: "Líbia tem 4; grupo do anfitrião Uganda", fr: "La Libye a 4 points ; groupe de l'Ouganda, pays hôte", en: "Libya on 4; co-hosts Uganda's group", ar: "ليبيا لديها 4 نقاط؛ مجموعة أوغندا المضيفة" }],
  ["I", ["ALG"], "7", { pt: "Zâmbia tem 4", fr: "La Zambie a 4 points", en: "Zambia on 4", ar: "زامبيا لديها 4 نقاط" }],
  ["J", ["SEN"], "10", { pt: "Moçambique tem 4 e um jogo a menos", fr: "Le Mozambique a 4 points et un match de moins", en: "Mozambique on 4 with a game in hand", ar: "موزمبيق لديها 4 نقاط مع مباراة أقل" }],
  ["K", [{ pt: "Mali", fr: "Mali", en: "Mali", ar: "مالي" }], "9", { pt: "Ruanda tem 6; os dois se enfrentam na terça, em Kigali", fr: "Le Rwanda a 6 points ; les deux s'affrontent mardi à Kigali", en: "Rwanda on 6; they meet on Tuesday in Kigali", ar: "رواندا لديها 6 نقاط، ويلتقي المنتخبان يوم الثلاثاء في كيغالي" }],
  ["L", [{ pt: "Guiné-Bissau", fr: "Guinée-Bissau", en: "Guinea-Bissau", ar: "غينيا بيساو" }], "7", { pt: "Nigéria tem 6; grupo da anfitriã Tanzânia", fr: "Le Nigeria a 6 points ; groupe de la Tanzanie, pays hôte", en: "Nigeria on 6; co-hosts Tanzania's group", ar: "نيجيريا لديها 6 نقاط؛ مجموعة تنزانيا المضيفة" }]
];
const AND = { pt: " e ", fr: " et ", en: " and " };

/* factLiga: false quando a frase fala de outra competição (Liga dos Campeões): aparece na capa, não na página do campeonato */
const LEAGUES = [
  { country: "EGY", name: "Premier League", champ: "Zamalek", src: "https://africasoccer.com/?p=610725",
    fact: { pt: "20 clubes em 2026/27. O Pyramids venceu os dez primeiros jogos.", fr: "20 clubs en 2026/27. Le Pyramids a remporté ses dix premiers matchs.", en: "20 clubs in 2026/27. Pyramids won their first ten games.", ar: "20 ناديًا في موسم 2026/27. فاز بيراميدز في مبارياته العشر الأولى." } },
  { country: "MAR", name: "Botola Pro", champ: "MAS Fès", src: "https://www.maxifoot.fr/resultat-maroc.htm",
    fact: { pt: "Primeiro título em 41 anos, com 59 pontos. Nova temporada desde 23/9.", fr: "Premier titre en 41 ans, avec 59 points. Nouvelle saison depuis le 23/9.", en: "First title in 41 years, with 59 points. New season under way since 23 September." } },
  { factLiga: false, country: "RSA", name: "Betway Premiership", champ: "Orlando Pirates", src: "https://supersport.com/football/news/69751433-7837-4f90-9361-9f9b09291942/pirates-chiefs-usuthu-in-three-way-tie-after-the-weekend-s-action",
    fact: { pt: "O Sundowns, campeão africano, caiu nas preliminares da Champions.", fr: "Le Sundowns, champion d'Afrique, a été éliminé en tours préliminaires de la Ligue des champions.", en: "African champions Sundowns went out in Champions League qualifying." } },
  { country: "ALG", name: "Ligue 1 Mobilis", champ: "MC Alger", src: "https://dailysports.net/fr/news/le-mc-alger-sacre-champion-dalgerie-pour-la-troisieme-saison-consecutive/",
    fact: { pt: "Tricampeão seguido e 10º título, igualando o CR Belouizdad.", fr: "Troisième titre de suite et 10e au total, à égalité avec le CR Belouizdad.", en: "Third title in a row and 10th overall, level with CR Belouizdad." } },
  { factLiga: false, country: "TUN", name: "Ligue 1 Pro", champ: "Club Africain", src: "https://foot-africa.com/ligues/tunisia/ligue-i/statistiques/",
    fact: { pt: "Está no Grupo B da Liga dos Campeões, com Zamalek e MC Alger.", fr: "Dans le groupe B de la Ligue des champions, avec le Zamalek et le MC Alger.", en: "In Champions League Group B with Zamalek and MC Alger." } }
];
const RADAR = [["ANG", "Girabola"], ["NGA", "NPFL"], ["COD", "Linafoot"], ["TAN", "Premier League"], ["GHA", "Premier League"], ["SEN", "Ligue 1"], ["CGO", "Ligue 1"], ["MOZ", "Moçambola"], ["CIV", "Ligue 1"]];


module.exports = { LANGS, L, UI, T, CATS, COUNTRY, C, Q, FIXTURES, CLUB_CODES, KEY_DATES, CL_GROUPS, CC_GROUPS, QUAL_LEADERS, AND, LEAGUES, RADAR, setLang, getLang };
