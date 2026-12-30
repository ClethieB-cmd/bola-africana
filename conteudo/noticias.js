/* NOTÍCIAS — cada item é uma matéria. Para publicar uma nova, copie um item inteiro,
   cole no topo da lista e troque os textos. Campos:
   slug: endereço da matéria (só letras minúsculas, números e hífens, sem acento)
   cat: can | cl | cc | fem | ligas | sel   (seção principal)
   tags: seções onde a matéria também aparece
   date: data e hora da publicação, formato "AAAA-MM-DDTHH:MM"
   monthOnly: true mostra só o mês na data
   especial: true faz da matéria uma reportagem especial (página Especiais e seção própria no Início)
   paises: códigos dos países da matéria, ex. ["ANG", "RSA"], para ela aparecer na página de cada país.
     "LES/masc" liga a matéria ao país só no masculino ("/fem", só no feminino).
   foco: países de que a matéria trata, ex. ["CMR"] ou ["CGO", "CMR"] num jogo entre os dois. Só estes países mostram a
     matéria na página do país. Resumos de rodada, prêmios e matérias sobre muitos países levam foco: [] e ficam só no
     Início e nas páginas das competições. Sem foco, valem os países de "paises" quando são um ou dois.
   esporte: id do esporte quando não é futebol (basquete, handebol, rugbi, atletismo...); o chapéu e o link
     de volta passam a ser os do esporte.
   genero: "fem" para matéria feminina de outro esporte; "misto" quando trata das provas masculina e feminina.
     Sem esse campo, o site acha os países pelo nome no título e na linha fina em português.
   cover.big: texto grande da capa (placar, número); cover.small: legenda da capa
   title, lead, body: título, linha fina e parágrafos em pt, fr e en
   sources: [nome do veículo, link] — sempre cite de onde veio a informação */
module.exports = [
  {
    slug: "guine-paulo-duarte-deixa-selecao-salarios-atrasados", foco: ["GUI"], cat: "sel", paises: ["GUI", "RSA"], tags: ["can"], date: "2026-12-30T10:00",
    cover: { big: "17", small: { pt: "meses de Paulo Duarte no comando da Guiné", fr: "mois de Paulo Duarte à la tête de la Guinée", en: "months of Paulo Duarte in charge of Guinea", ar: "شهرًا لباولو دوارتي على رأس غينيا" } },
    title: {
      pt: "Paulo Duarte deixa a seleção da Guiné e denuncia meses de salários atrasados",
      fr: "Paulo Duarte quitte la sélection guinéenne et dénonce des mois de salaires impayés",
      en: "Paulo Duarte quits as Guinea coach over months of unpaid wages",
      ar: "باولو دوارتي يترك منتخب غينيا ويتحدث عن أشهر من الرواتب المتأخرة"
    },
    lead: {
      pt: "O técnico português anunciou a saída no domingo, 27 de dezembro, depois de 17 meses no cargo. A Guiné é segunda do grupo D das eliminatórias da CAN 2027, um ponto atrás da África do Sul.",
      fr: "Le technicien portugais a annoncé son départ le dimanche 27 décembre, après 17 mois en poste. La Guinée est deuxième du groupe D des éliminatoires de la CAN 2027, à un point de l'Afrique du Sud.",
      en: "The Portuguese coach announced his exit on Sunday 27 December after 17 months in the job. Guinea are second in AFCON 2027 qualifying Group D, a point behind South Africa.",
      ar: "أعلن المدرب البرتغالي رحيله يوم الأحد 27 ديسمبر بعد 17 شهرًا في المنصب. وتحتل غينيا المركز الثاني في المجموعة الرابعة من تصفيات كأس أمم أفريقيا 2027، بفارق نقطة عن جنوب أفريقيا."
    },
    body: {
      pt: [
        "Paulo Duarte não é mais o técnico da seleção da Guiné. O português de 57 anos anunciou a saída no Instagram no domingo, 27 de dezembro, e disse que deixa o cargo por causa de vários meses de salários atrasados. Na Guiné, o salário do técnico da seleção é pago pelo Estado. Quando a notícia saiu, a Federação Guineense de Futebol ainda não tinha se manifestado.",
        "Duarte foi anunciado pela federação em 11 de agosto de 2025, no lugar de Michel Dussuyer, com a missão de levar a Guiné à CAN 2027. Antes, tinha dirigido as seleções de Burkina Faso, Gabão e Togo. Na mensagem de despedida, agradeceu aos jogadores, à comissão técnica e à torcida e desejou sorte ao Syli National.",
        "A Guiné soma 9 pontos em quatro jogos no grupo D, com três vitórias e uma derrota, um ponto atrás da África do Sul. O Quênia, uma das sedes da CAN 2027, está no mesmo grupo e já tem vaga; por isso só mais uma seleção do grupo vai ao torneio, e a Guiné precisa terminar à frente dos sul-africanos."
      ],
      fr: [
        "Paulo Duarte n'est plus le sélectionneur de la Guinée. Le Portugais de 57 ans a annoncé son départ sur Instagram le dimanche 27 décembre, en expliquant qu'il quitte son poste à cause de plusieurs mois de salaires impayés. En Guinée, le salaire du sélectionneur est versé par l'État. Au moment de l'annonce, la Fédération guinéenne de football n'avait pas réagi.",
        "Duarte avait été nommé par la fédération le 11 août 2025 pour succéder à Michel Dussuyer, avec pour mission de qualifier la Guinée pour la CAN 2027. Il avait auparavant dirigé le Burkina Faso, le Gabon et le Togo. Dans son message d'adieu, il a remercié les joueurs, son staff et les supporters, et souhaité bonne chance au Syli National.",
        "La Guinée compte 9 points en quatre matchs dans le groupe D, avec trois victoires et une défaite, à un point de l'Afrique du Sud. Le Kenya, l'un des pays hôtes de la CAN 2027, est dans le même groupe et déjà qualifié : une seule autre équipe du groupe ira donc au tournoi, et la Guinée doit finir devant les Sud-Africains."
      ],
      en: [
        "Paulo Duarte is no longer Guinea's coach. The 57-year-old Portuguese announced his exit on Instagram on Sunday 27 December, saying he was leaving because of several months of unpaid wages. In Guinea the national coach's salary is paid by the state. When the news broke, the Guinean Football Federation had not commented.",
        "Duarte was appointed by the federation on 11 August 2025 to replace Michel Dussuyer, with the task of taking Guinea to AFCON 2027. He had previously coached Burkina Faso, Gabon and Togo. In his farewell message he thanked the players, his staff and the fans and wished the Syli National well.",
        "Guinea have 9 points from four games in Group D, with three wins and a defeat, a point behind South Africa. Kenya, one of the AFCON 2027 hosts, are in the same group and already qualified, so only one more team from the group will reach the tournament: Guinea need to finish above the South Africans."
      ],
      ar: [
        "لم يعد باولو دوارتي مدربًا لمنتخب غينيا. وأعلن البرتغالي البالغ 57 عامًا رحيله عبر إنستغرام يوم الأحد 27 ديسمبر، موضحًا أنه يترك المنصب بسبب تأخر رواتبه عدة أشهر. وفي غينيا تتولى الدولة دفع راتب مدرب المنتخب. وعند انتشار الخبر لم يكن الاتحاد الغيني لكرة القدم قد علّق.",
        "وكان الاتحاد قد عيّن دوارتي في 11 أغسطس 2025 خلفًا لميشيل دوسوييه، بهدف قيادة غينيا إلى كأس أمم أفريقيا 2027. وسبق له تدريب بوركينا فاسو والغابون وتوغو. وفي رسالة الوداع شكر اللاعبين وجهازه الفني والجماهير، وتمنى التوفيق لمنتخب «سيلي ناسيونال».",
        "وتملك غينيا 9 نقاط من أربع مباريات في المجموعة الرابعة، بثلاثة انتصارات وهزيمة، بفارق نقطة عن جنوب أفريقيا. وتلعب كينيا، إحدى الدول المضيفة لكأس الأمم 2027، في المجموعة نفسها وقد ضمنت مكانها، لذلك لن يتأهل من المجموعة سوى منتخب واحد آخر، وعلى غينيا أن تنهي التصفيات أمام جنوب أفريقيا."
      ]
    },
    sources: [
      ["Afrik-Foot", "https://www.afrik-foot.com/guinee-le-selectionneur-paulo-duarte-demissionne"],
      ["Le360 Afrique / AFP", "https://afrique.le360.ma/sports/guinee-le-selectionneur-paulo-duarte-quitte-le-syli-national-denoncant-des-salaires-impayes_MHCMU6AOXJF3XE7YDWQK3RSZYE/"],
      ["TimesLIVE", "https://www.timeslive.co.za/sport/2026-12-28-guinea-coach-paulo-duarte-quits-over-unpaid-wages/"],
      ["Afrique Sur7", "https://www.afrique-sur7.fr/paulo-duarte-demission-guinee-salaires-impayes"],
      ["APA News (nomeação, 2025)", "https://fr.apanews.net/news/guinee-paulo-duarte-nouveau-selectionneur-du-syli-national/"],
      ["Seneweb (nomeação, 2025)", "https://www.seneweb.com/en/news/Sport/guinee-le-syli-national-a-un-nouveau-selectionneur_n_465041.html"]
    ]
  },
  {
    slug: "globe-soccer-awards-2026-hakimi-melhor-defensor-drogba-carreira", foco: [], cat: "sel", paises: ["MAR", "CIV"], tags: [], date: "2026-12-30T11:00",
    cover: { big: "17ª", small: { pt: "edição do Globe Soccer Awards, em Dubai", fr: "édition des Globe Soccer Awards, à Dubaï", en: "edition of the Globe Soccer Awards, in Dubai", ar: "نسخة جوائز غلوب سوكر في دبي" } },
    title: {
      pt: "Hakimi é eleito o melhor defensor do mundo no Globe Soccer Awards, e Drogba é premiado pela carreira",
      fr: "Hakimi élu meilleur défenseur du monde aux Globe Soccer Awards, Drogba récompensé pour sa carrière",
      en: "Hakimi named world's best defender at the Globe Soccer Awards as Drogba is honoured for his career",
      ar: "حكيمي أفضل مدافع في العالم في جوائز غلوب سوكر، ودروغبا يُكرَّم على مسيرته"
    },
    lead: {
      pt: "Na 17ª edição do prêmio, em Dubai, o lateral marroquino do PSG venceu a categoria de defensores. O marfinense Didier Drogba recebeu o prêmio pela carreira.",
      fr: "Lors de la 17e édition, à Dubaï, le latéral marocain du PSG a remporté la catégorie des défenseurs. L'Ivoirien Didier Drogba a reçu le prix pour l'ensemble de sa carrière.",
      en: "At the 17th edition in Dubai, the Moroccan PSG full-back won the defenders' category. Ivorian Didier Drogba received the career award.",
      ar: "في النسخة السابعة عشرة بدبي، فاز الظهير المغربي لباريس سان جيرمان بفئة المدافعين، ونال الإيفواري ديدييه دروغبا جائزة المسيرة."
    },
    body: {
      pt: [
        "Achraf Hakimi foi eleito o melhor defensor do mundo em 2026 no Globe Soccer Awards, entregue na segunda-feira, 28 de dezembro, em Dubai. O lateral do Paris Saint-Germain superou os espanhóis Pau Cubarsí e Marc Cucurella, o brasileiro Gabriel Magalhães, o português Nuno Mendes e o equatoriano Willian Pacho.",
        "O marfinense Didier Drogba, ex-atacante do Chelsea, recebeu o prêmio pelo conjunto da carreira. No início de dezembro, Hakimi já tinha sido eleito pela CAF o melhor jogador africano de 2026.",
        "O francês Kylian Mbappé, do Real Madrid, foi escolhido o melhor jogador do mundo, e o Paris Saint-Germain, o melhor clube masculino. A cerimônia foi a 17ª do prêmio."
      ],
      fr: [
        "Achraf Hakimi a été élu meilleur défenseur du monde 2026 aux Globe Soccer Awards, remis le lundi 28 décembre à Dubaï. Le latéral du Paris Saint-Germain a devancé les Espagnols Pau Cubarsí et Marc Cucurella, le Brésilien Gabriel Magalhães, le Portugais Nuno Mendes et l'Équatorien Willian Pacho.",
        "L'Ivoirien Didier Drogba, ancien attaquant de Chelsea, a reçu le prix pour l'ensemble de sa carrière. Début décembre, Hakimi avait déjà été élu meilleur joueur africain de 2026 par la CAF.",
        "Le Français Kylian Mbappé, du Real Madrid, a été désigné meilleur joueur du monde, et le Paris Saint-Germain meilleur club masculin. La cérémonie était la 17e de l'histoire du prix."
      ],
      en: [
        "Achraf Hakimi was named the world's best defender of 2026 at the Globe Soccer Awards, presented on Monday 28 December in Dubai. The Paris Saint-Germain full-back beat Spain's Pau Cubarsí and Marc Cucurella, Brazil's Gabriel Magalhães, Portugal's Nuno Mendes and Ecuador's Willian Pacho.",
        "Ivorian Didier Drogba, the former Chelsea striker, received the career award. Earlier in December, Hakimi had been named CAF's African Player of the Year for 2026.",
        "France's Kylian Mbappé of Real Madrid was named the world's best player, and Paris Saint-Germain the best men's club. It was the 17th edition of the awards."
      ],
      ar: [
        "اختير أشرف حكيمي أفضل مدافع في العالم لعام 2026 في جوائز غلوب سوكر التي وُزعت يوم الاثنين 28 ديسمبر في دبي. وتفوق ظهير باريس سان جيرمان على الإسبانيين باو كوبارسي ومارك كوكوريا والبرازيلي غابرييل ماغاليش والبرتغالي نونو منديش والإكوادوري ويليان باتشو.",
        "ونال الإيفواري ديدييه دروغبا، مهاجم تشيلسي السابق، جائزة المسيرة. وكان حكيمي قد اختير مطلع ديسمبر أفضل لاعب أفريقي لعام 2026 من الاتحاد الأفريقي لكرة القدم.",
        "واختير الفرنسي كيليان مبابي، لاعب ريال مدريد، أفضل لاعب في العالم، وباريس سان جيرمان أفضل نادٍ للرجال. وكانت هذه النسخة السابعة عشرة من الجوائز."
      ]
    },
    sources: [
      ["Goal", "https://www.goal.com/en-za/news/hakimi-yamal-and-mbappe-among-the-big-winners-at-the-globe-soccer-awards-2026/bltdf7abf1b8b292e1e"],
      ["Africa Soccer", "https://africasoccer.com/kylian-mbappe-lamine-yamal-and-didier-drogba-headline-2026-globe-soccer-awards-winners/"],
      ["Sport News Africa", "https://sportnewsafrica.com/en/news/live-african-sport-news-monday-28-december-2026/"],
      ["Khaleej Times", "https://www.khaleejtimes.com/sports/football/mbappe-ronaldo-shine-globe-soccer-awards-dubai"],
      ["Extra (Equador)", "https://www.extra.ec/noticia/deportes/willian-pacho-psg-mbappe-asi-quedaron-globe-soccer-awards-2026-172116.html"]
    ]
  },
  {
    slug: "caf-anuncia-sede-da-can-2028-ate-fevereiro", foco: [], cat: "can", paises: ["KEN", "TAN", "UGA"], tags: [], date: "2026-12-30T12:00",
    cover: { big: "2028", small: { pt: "A CAF anuncia a sede até o fim de fevereiro", fr: "La CAF désignera le pays hôte d'ici fin février", en: "CAF will name the host by the end of February", ar: "الكاف يعلن البلد المضيف قبل نهاية فبراير" } },
    title: {
      pt: "CAF vai anunciar a sede da CAN 2028 até o fim de fevereiro",
      fr: "La CAF désignera le pays hôte de la CAN 2028 d'ici fin février",
      en: "CAF to name the AFCON 2028 host by the end of February",
      ar: "الكاف يعلن مستضيف كأس أمم أفريقيا 2028 قبل نهاية فبراير"
    },
    lead: {
      pt: "Patrice Motsepe disse que a confederação recebeu várias candidaturas para 2028, 2031 e 2033, sem dizer quais. No fim de janeiro, ele visita Quênia, Tanzânia e Uganda, sedes da CAN 2027.",
      fr: "Patrice Motsepe a indiqué que la confédération a reçu plusieurs candidatures pour 2028, 2031 et 2033, sans les nommer. Fin janvier, il se rendra au Kenya, en Tanzanie et en Ouganda, hôtes de la CAN 2027.",
      en: "Patrice Motsepe said the confederation has received several bids for 2028, 2031 and 2033, without naming them. At the end of January he visits Kenya, Tanzania and Uganda, hosts of AFCON 2027.",
      ar: "قال باتريس موتسيبي إن الاتحاد تلقى عدة ملفات لاستضافة نسخ 2028 و2031 و2033 دون أن يسميها. وفي نهاية يناير يزور كينيا وتنزانيا وأوغندا، مضيفات نسخة 2027."
    },
    body: {
      pt: [
        "A CAF vai anunciar o país-sede da Copa Africana de Nações de 2028 antes do fim de fevereiro de 2027. A data foi dada pelo presidente da entidade, Patrice Motsepe, num comunicado de 28 de dezembro sobre o ano de 2026.",
        "Segundo Motsepe, a CAF recebeu várias propostas para sediar as edições de 2028, 2031 e 2033, mas ele não revelou os candidatos nem o número de candidaturas. A confederação também avalia as propostas para a CAN Feminina de 2028.",
        "No fim de janeiro, Motsepe vai liderar uma delegação da CAF ao Quênia, à Tanzânia e a Uganda para acompanhar as obras da CAN 2027, que os três países recebem de 19 de junho a 18 de julho."
      ],
      fr: [
        "La CAF désignera le pays hôte de la Coupe d'Afrique des nations 2028 avant la fin du mois de février 2027. L'échéance a été donnée par son président, Patrice Motsepe, dans un communiqué du 28 décembre consacré au bilan de l'année 2026.",
        "Selon Motsepe, la CAF a reçu plusieurs propositions pour accueillir les éditions 2028, 2031 et 2033, mais il n'a dévoilé ni les candidats ni le nombre de dossiers. La confédération étudie aussi les candidatures pour la CAN féminine 2028.",
        "Fin janvier, Motsepe conduira une délégation de la CAF au Kenya, en Tanzanie et en Ouganda pour suivre les travaux de la CAN 2027, que les trois pays accueillent du 19 juin au 18 juillet."
      ],
      en: [
        "CAF will name the host of the 2028 Africa Cup of Nations before the end of February 2027. The deadline was set by its president, Patrice Motsepe, in a statement on 28 December reviewing 2026.",
        "According to Motsepe, CAF has received several proposals to host the 2028, 2031 and 2033 editions, but he did not reveal the candidates or the number of bids. The confederation is also assessing bids for the 2028 Women's AFCON.",
        "At the end of January, Motsepe will lead a CAF delegation to Kenya, Tanzania and Uganda to follow construction for AFCON 2027, which the three countries host from 19 June to 18 July."
      ],
      ar: [
        "سيعلن الاتحاد الأفريقي لكرة القدم البلد المضيف لكأس أمم أفريقيا 2028 قبل نهاية فبراير 2027. وحدد هذا الموعد رئيسه باتريس موتسيبي في بيان صدر في 28 ديسمبر عن حصيلة عام 2026.",
        "وبحسب موتسيبي، تلقى الاتحاد عدة عروض لاستضافة نسخ 2028 و2031 و2033، لكنه لم يكشف أسماء المرشحين ولا عدد الملفات. ويدرس الاتحاد أيضًا ملفات استضافة كأس أمم أفريقيا للسيدات 2028.",
        "وفي نهاية يناير، يقود موتسيبي وفدًا من الاتحاد إلى كينيا وتنزانيا وأوغندا لمتابعة أعمال كأس أمم أفريقيا 2027، التي تستضيفها الدول الثلاث من 19 يونيو إلى 18 يوليو."
      ]
    },
    sources: [
      ["Graphic Online", "https://www.graphic.com.gh/sports/sports-news/caf-to-announce-2028-afcon-host-in-february-evaluates-2031-2033-bids.html"],
      ["Adom Online", "https://www.adomonline.com/afcon-2028-host-nation-to-be-announced-by-february-2027-patrice-motsepe/"],
      ["The Sun (Nigéria)", "https://thesun.ng/caf-to-name-2028-afcon-host-by-february-2027/"],
      ["The Citizen", "https://citizen.co.za/sport/soccer/caf-president-motsepe-gives-afcon-updat"],
      ["Sport News Africa", "https://sportnewsafrica.com/en/news/live-african-sport-news-monday-28-december-2026/"],
      ["The New Times (datas da CAN 2027)", "https://www.newtimes.co.rw/article/33289/sports/football/no-delay-for-afcon-2027-says-motsepe"],
      ["Citizen Digital (datas da CAN 2027)", "https://citizen.digital/article/caf-confirms-afcon-2027-to-remain-in-east-africa-n377434"]
    ]
  },
  {
    slug: "rugbi-springboks-vice-nations-championship-springbok-women-campeas-africa-2026", foco: ["RSA"], cat: "sel", esporte: "rugbi", genero: "misto", paises: ["RSA", "KEN/fem"], tags: ["rugbi"], date: "2026-12-22T19:00",
    cover: { big: "34–40", cx: "70%", small: { pt: "África do Sul x França, final da Nations Championship", fr: "Afrique du Sud-France, finale du Championnat des nations", en: "South Africa v France, Nations Championship final", ar: "جنوب أفريقيا وفرنسا، نهائي بطولة الأمم" } },
    title: {
      pt: "Rúgbi: Springboks fecham 2026 com o vice da Nations Championship; as mulheres são pentacampeãs da África",
      fr: "Rugby : les Springboks finissent 2026 finalistes du Championnat des nations, les Sud-Africaines championnes d'Afrique pour la cinquième fois",
      en: "Rugby: Springboks end 2026 as Nations Championship runners-up as Springbok Women win a fifth African title",
      ar: "رغبي: سبرينغبوكس ينهون 2026 وصيفًا لبطولة الأمم، والسيدات بطلات أفريقيا للمرة الخامسة"
    },
    lead: {
      pt: "A França venceu a final por 40 a 34 em Twickenham, com um try no último lance. Em maio, as Springbok Women ganharam a quinta Copa da África seguida.",
      fr: "La France a gagné la finale 40-34 à Twickenham sur un essai à la dernière action. En mai, les Springbok Women ont remporté leur cinquième Rugby Africa Women's Cup de suite.",
      en: "France won the final 40-34 at Twickenham with a try from the last play. In May the Springbok Women won a fifth straight Rugby Africa Women's Cup.",
      ar: "فازت فرنسا بالنهائي 40-34 في تويكنهام بمحاولة في اللعبة الأخيرة، وفي مايو أحرزت سيدات جنوب أفريقيا كأس أفريقيا للمرة الخامسة على التوالي."
    },
    body: {
      pt: [
        "A África do Sul terminou a temporada como vice-campeã da primeira Nations Championship, torneio que reuniu as seis seleções do Seis Nações e seis do Hemisfério Sul. Em 29 de novembro, em Twickenham, Londres, a França venceu a final por 40 a 34 com um try de Théo Attissogbe no último lance, depois do sinal de fim de jogo.",
        "Os franceses foram para o intervalo vencendo por 20 a 3. Mesmo com o ponta Kurt-Lee Arendse expulso no primeiro tempo, os Springboks reagiram com tries de Sacha Feinberg-Mngomezulu, Damian de Allende, Ethan Hooker e Eben Etzebeth, e Manie Libbok os pôs na frente, 34 a 33, com um pênalti a um minuto do fim. A França respondeu no lance seguinte.",
        "Na fase de classificação, a África do Sul venceu em casa, em julho, Inglaterra (45 a 21), Escócia (42 a 28) e País de Gales (43 a 0), e a Itália fora (66 a 7) em novembro, mas perdeu para França (21 a 19) e Irlanda (20 a 17). Terminou empatada com a Nova Zelândia em 22 pontos e ficou com a vaga na final pelo saldo, +135 contra +41. Segundo a Sky Sports, o próximo jogo é contra a Nova Zelândia, em 10 de julho de 2027, no Eden Park.",
        "No feminino, as Springbok Women ganharam em maio, em Nairóbi, a quinta Copa da África seguida: venceram o Quênia por 35 a 20 no jogo decisivo, depois de perder o primeiro tempo por 8 a 7. As tabelas e todos os resultados estão na página de rúgbi."
      ],
      fr: [
        "L'Afrique du Sud termine la saison finaliste du premier Championnat des nations, qui a réuni les six équipes du Tournoi des Six Nations et six sélections de l'hémisphère Sud. Le 29 novembre à Twickenham (Londres), la France a gagné la finale 40-34 grâce à un essai de Théo Attissogbe à la dernière action, après la sirène.",
        "Les Français menaient 20-3 à la pause. Malgré l'expulsion de l'ailier Kurt-Lee Arendse en première période, les Springboks sont revenus grâce à des essais de Sacha Feinberg-Mngomezulu, Damian de Allende, Ethan Hooker et Eben Etzebeth, et Manie Libbok les a fait passer devant, 34-33, sur une pénalité à une minute de la fin. La France a répondu sur l'action suivante.",
        "En phase de poules, l'Afrique du Sud a battu à domicile en juillet l'Angleterre (45-21), l'Écosse (42-28) et le pays de Galles (43-0), puis l'Italie à l'extérieur (66-7) en novembre, mais a perdu contre la France (21-19) et l'Irlande (20-17). À égalité avec la Nouvelle-Zélande à 22 points, elle s'est qualifiée pour la finale à la différence de points, +135 contre +41. Selon Sky Sports, son prochain match est contre la Nouvelle-Zélande, le 10 juillet 2027 à l'Eden Park.",
        "Chez les femmes, les Springbok Women ont remporté en mai à Nairobi leur cinquième Rugby Africa Women's Cup consécutive : elles ont battu le Kenya 35-20 lors du match décisif, après avoir été menées 8-7 à la pause. Les classements et tous les résultats sont sur la page rugby."
      ],
      en: [
        "South Africa ended the season as runners-up in the first Nations Championship, which brought together the six Six Nations sides and six southern-hemisphere teams. On 29 November at Twickenham, London, France won the final 40-34 with a Théo Attissogbe try from the last play, after the full-time siren.",
        "France led 20-3 at half-time. Even with wing Kurt-Lee Arendse sent off in the first half, the Springboks hit back with tries from Sacha Feinberg-Mngomezulu, Damian de Allende, Ethan Hooker and Eben Etzebeth, and Manie Libbok put them 34-33 ahead with a penalty a minute from time. France answered with the next play.",
        "In the pool phase, South Africa beat England (45-21), Scotland (42-28) and Wales (43-0) at home in July and Italy away (66-7) in November, but lost to France (21-19) and Ireland (20-17). They finished level with New Zealand on 22 points and reached the final on points difference, +135 to +41. According to Sky Sports, their next match is against New Zealand on 10 July 2027 at Eden Park.",
        "In the women's game, the Springbok Women won a fifth straight Rugby Africa Women's Cup in Nairobi in May, beating Kenya 35-20 in the decider after trailing 8-7 at half-time. The tables and all results are on the rugby page."
      ],
      ar: [
        "أنهت جنوب أفريقيا الموسم وصيفة لأول نسخة من بطولة الأمم التي جمعت منتخبات الأمم الست وستة منتخبات من نصف الكرة الجنوبي. وفي 29 نوفمبر في تويكنهام بلندن، فازت فرنسا بالنهائي 40-34 بمحاولة لتيو أتيسوغبي في اللعبة الأخيرة بعد صافرة النهاية.",
        "وتقدم الفرنسيون 20-3 بين الشوطين، ورغم طرد الجناح كيرت-لي أريندس في الشوط الأول، رد سبرينغبوكس بمحاولات لساشا فاينبرغ-منغوميزولو وداميان دي أليندي وإيثان هوكر وإيبن إتزيبيث، ومنحهم ماني ليبوك التقدم 34-33 بركلة جزاء قبل دقيقة من النهاية، لكن فرنسا ردت في اللعبة التالية.",
        "وفي دور المجموعات، فازت جنوب أفريقيا على أرضها في يوليو على إنجلترا (45-21) واسكتلندا (42-28) وويلز (43-0)، ثم على إيطاليا خارج أرضها (66-7) في نوفمبر، لكنها خسرت أمام فرنسا (21-19) وأيرلندا (20-17). وتعادلت مع نيوزيلندا بـ22 نقطة وتأهلت إلى النهائي بفارق النقاط (+135 مقابل +41). وبحسب سكاي سبورتس، مباراتها المقبلة أمام نيوزيلندا في 10 يوليو 2027 على ملعب إيدن بارك.",
        "وعلى صعيد السيدات، أحرزت سيدات جنوب أفريقيا في مايو بنيروبي كأس أفريقيا للمرة الخامسة على التوالي، بفوزهن على كينيا 35-20 في المباراة الحاسمة بعد التأخر 8-7 بين الشوطين. الجداول وجميع النتائج في صفحة الرغبي."
      ]
    },
    sources: [
      ["Sky Sports", "https://www.skysports.com/rugby-union/france-vs-south-africa/report/111705"],
      ["TSN / AP", "https://www.tsn.ca/rugby/article/france-wins-rugbys-nations-championship-after-beating-south-africa-in-astonishing-finale/"],
      ["Otago Daily Times", "https://www.odt.co.nz/sport/rugby/late-try-seals-win-for-france-against-springboks-k4jefetf"],
      ["TimesLIVE", "https://www.timeslive.co.za/sport/rugby/2026-11-29-controversial-scrum-caps-thrilling-nations-championship-finale/"],
      ["Club of Mozambique", "https://clubofmozambique.com/news/france-beat-springboks-to-win-nations-championship-in-all-time-classic/"],
      ["Washington Post / AP", "https://www.washingtonpost.com/sports/2026/11/21/ireland-south-africa-springboks-nations-rugby/0905fe40-e5de-11f1-a99e-b3e3805c6b8b_story.html"],
      ["Rugby Africa", "https://www.rugbyafrique.com/south-africa-crowned-champions-of-africa-for-a-record-fifth-time-as-kenya-and-uganda-survive-while-madagascar-relegated-in-nairobi/"],
      ["IOL", "https://iol.co.za/sport/rugby/springboks/2026-05-31-springbok-women-overcome-fierce-kenya-challenge-to-retain-title/"]
    ]
  },
  {
    slug: "tenis-mayar-sherif-lloyd-harris-melhores-africanos-2026", foco: ["EGY/fem", "RSA/masc"], cat: "sel", esporte: "tenis", genero: "misto", paises: ["EGY/fem", "RSA", "MAR/fem", "BDI/fem", "TUN"], tags: ["tenis"], date: "2026-12-22T18:00",
    cover: { big: "75", cx: "70%", small: { pt: "posição de Mayar Sherif no ranking da WTA", fr: "rang de Mayar Sherif au classement WTA", en: "Mayar Sherif's WTA ranking", ar: "مركز ميار شريف في تصنيف WTA" } },
    title: {
      pt: "Tênis: Mayar Sherif e Lloyd Harris fecham 2026 como os africanos mais bem colocados",
      fr: "Tennis : Mayar Sherif et Lloyd Harris terminent 2026 en tête des Africains",
      en: "Tennis: Mayar Sherif and Lloyd Harris end 2026 as Africa's highest-ranked players",
      ar: "تنس: ميار شريف ولويد هاريس ينهيان 2026 في صدارة اللاعبين الأفارقة"
    },
    lead: {
      pt: "A egípcia é a 75ª da WTA e ganhou o torneio de Iasi em julho. O sul-africano é o 105º da ATP. Ons Jabeur planeja voltar em 2027.",
      fr: "L'Égyptienne est 75e à la WTA et a gagné le tournoi de Iasi en juillet. Le Sud-Africain est 105e à l'ATP. Ons Jabeur prévoit de revenir en 2027.",
      en: "The Egyptian is No. 75 on the WTA ranking and won in Iasi in July. The South African is No. 105 on the ATP ranking. Ons Jabeur plans to return in 2027.",
      ar: "المصرية في المركز 75 بتصنيف WTA وأحرزت لقب ياش في يوليو، والجنوب أفريقي في المركز 105 بتصنيف ATP، فيما تخطط أنس جابر للعودة في 2027."
    },
    body: {
      pt: [
        "Os rankings de simples de 21 de dezembro mantêm Mayar Sherif, do Egito, e Lloyd Harris, da África do Sul, como os tenistas africanos mais bem colocados. Sherif é a 75ª da WTA, com 911 pontos. Harris é o 105º da ATP, com 579.",
        "O melhor momento de Sherif no ano foi em julho, em Iasi, na Romênia: ela ganhou o segundo título da WTA na carreira quando a espanhola Paula Badosa abandonou a final, com 6-4 e 4-0 para a egípcia. O primeiro tinha sido em Parma, em 2022.",
        "Atrás de Sherif aparecem a marroquina Yasmine Kabbaj, 250ª, e Sada Nahimana, do Burundi, 371ª. Entre os homens, nenhum africano está entre os cem primeiros; depois de Harris vêm o sul-africano Philip Henning, 249º, e o tunisiano Moez Echargui, 359º.",
        "A tunisiana Ons Jabeur, ex-número 2 do mundo e a tenista africana que chegou mais alto no ranking, não joga desde Wimbledon de 2025. Ela teve o primeiro filho em abril e disse em novembro que pretende voltar ao circuito em 2027. Os dez africanos mais bem colocados de cada ranking estão na página de tênis."
      ],
      fr: [
        "Les classements en simple du 21 décembre placent l'Égyptienne Mayar Sherif et le Sud-Africain Lloyd Harris en tête des joueurs africains. Sherif est 75e à la WTA avec 911 points, Harris 105e à l'ATP avec 579.",
        "Le meilleur moment de l'année pour Sherif est venu en juillet à Iasi (Roumanie) : elle a remporté le deuxième titre WTA de sa carrière après l'abandon de l'Espagnole Paula Badosa en finale, à 6-4, 4-0. Le premier remontait à Parme, en 2022.",
        "Derrière Sherif viennent la Marocaine Yasmine Kabbaj, 250e, et la Burundaise Sada Nahimana, 371e. Chez les hommes, aucun Africain ne figure dans le top 100 ; après Harris viennent le Sud-Africain Philip Henning, 249e, et le Tunisien Moez Echargui, 359e.",
        "La Tunisienne Ons Jabeur, ancienne n° 2 mondiale et la joueuse africaine la mieux classée de l'histoire, n'a plus joué depuis Wimbledon 2025. Elle a eu son premier enfant en avril et a annoncé en novembre vouloir revenir sur le circuit en 2027. Les dix Africains les mieux classés de chaque classement sont sur la page tennis."
      ],
      en: [
        "The singles rankings of 21 December keep Egypt's Mayar Sherif and South Africa's Lloyd Harris as Africa's highest-ranked players. Sherif is No. 75 on the WTA ranking with 911 points; Harris is No. 105 on the ATP ranking with 579.",
        "Sherif's highlight of the year came in July in Iasi, Romania, where she won the second WTA title of her career when Spain's Paula Badosa retired from the final at 6-4, 4-0 down. Her first came in Parma in 2022.",
        "Behind Sherif are Morocco's Yasmine Kabbaj at No. 250 and Burundi's Sada Nahimana at No. 371. No African man is in the top 100; after Harris come South Africa's Philip Henning at No. 249 and Tunisia's Moez Echargui at No. 359.",
        "Tunisia's Ons Jabeur, a former world No. 2 and the highest-ranked African player in history, has not played since Wimbledon 2025. She had her first child in April and said in November that she intends to return to the tour in 2027. The ten highest-ranked African players in each ranking are on the tennis page."
      ],
      ar: [
        "تبقي تصنيفات الفردي الصادرة في 21 ديسمبر المصرية ميار شريف والجنوب أفريقي لويد هاريس في صدارة اللاعبين الأفارقة؛ فشريف في المركز 75 بتصنيف WTA برصيد 911 نقطة، وهاريس في المركز 105 بتصنيف ATP برصيد 579 نقطة.",
        "وجاءت أفضل لحظات شريف هذا العام في يوليو في ياش برومانيا، حين أحرزت ثاني ألقابها في WTA بعد انسحاب الإسبانية باولا بادوسا من النهائي والنتيجة 6-4 و4-0 لصالح المصرية. وكان لقبها الأول في بارما عام 2022.",
        "وتأتي بعد شريف المغربية ياسمين القباج في المركز 250 والبوروندية سادا ناهيمانا في المركز 371. ولا يوجد أي لاعب أفريقي بين المئة الأوائل لدى الرجال، ويأتي بعد هاريس الجنوب أفريقي فيليب هينينغ في المركز 249 والتونسي معز الشرقي في المركز 359.",
        "أما التونسية أنس جابر، المصنفة الثانية عالميًا سابقًا وصاحبة أعلى تصنيف للاعبة أفريقية في التاريخ، فلم تلعب منذ ويمبلدون 2025، وقد رُزقت بطفلها الأول في أبريل وأعلنت في نوفمبر أنها تنوي العودة إلى المنافسات في 2027. وأفضل عشرة لاعبين أفارقة في كل تصنيف موجودون في صفحة التنس."
      ]
    },
    sources: [
      ["ATP", "https://www.atptour.com/en/rankings/singles?rankRange=0-1000"],
      ["WTA", "https://www.wtatennis.com/rankings/singles"],
      ["WTA (Iasi)", "https://www.wtatennis.com/news/4539118/sherif-claims-second-wta-title-after-badosa-retires-in-iasi-final"],
      ["CGTN", "https://news.cgtn.com/news/2026-07-21/Sherif-claims-second-WTA-title-as-Badosa-retires-injured-in-Iasi-final-1OXdkgqlwyc/p.html"],
      ["The National", "https://www.thenationalnews.com/sport/tennis/2026/11/11/ons-jabeur-comeback-dubai/"],
      ["New Straits Times / Reuters", "https://www.nst.com.my/amp/sports/racquet-sports/2026/11/1575992/tunisian-jabeur-targeting-wta-tour-return-2027"]
    ]
  },
  {
    slug: "africa-do-sul-tres-campeoes-mundiais-wbc-boxe-2026", foco: ["RSA"], cat: "sel", esporte: "boxe", genero: "misto", paises: ["RSA", "SOM/fem"], tags: ["boxe"], date: "2026-12-22T17:00",
    cover: { big: "3", cx: "70%", small: { pt: "campeões mundiais do WBC na África do Sul", fr: "champions du monde WBC en Afrique du Sud", en: "South African WBC world champions", ar: "أبطال عالم WBC من جنوب أفريقيا" } },
    title: {
      pt: "Boxe: África do Sul fecha 2026 com três campeões mundiais do WBC ao mesmo tempo",
      fr: "Boxe : l'Afrique du Sud termine 2026 avec trois champions du monde WBC en même temps",
      en: "Boxing: South Africa end 2026 with three WBC world champions at once",
      ar: "ملاكمة: جنوب أفريقيا تنهي 2026 بثلاثة أبطال عالم في WBC في وقت واحد"
    },
    lead: {
      pt: "Siyakholwa Kuse, Bernice Ferreira e Ricardo Malajika ganharam seus cinturões neste ano. Malajika faz a primeira defesa em 20 de março, no México.",
      fr: "Siyakholwa Kuse, Bernice Ferreira et Ricardo Malajika ont gagné leur ceinture cette année. Malajika fera sa première défense le 20 mars au Mexique.",
      en: "Siyakholwa Kuse, Bernice Ferreira and Ricardo Malajika all won their belts this year. Malajika makes his first defence on 20 March in Mexico.",
      ar: "أحرز سياخولوا كوسي وبرنيس فيريرا وريكاردو مالاجيكا أحزمتهم هذا العام، ويخوض مالاجيكا أول دفاع عن لقبه في 20 مارس بالمكسيك."
    },
    body: {
      pt: [
        "Pela primeira vez, a África do Sul tem três campeões mundiais do Conselho Mundial de Boxe (WBC) ao mesmo tempo. Os três cinturões foram conquistados em 2026.",
        "Siyakholwa Kuse abriu a série em 16 de maio, no Emperors Palace, em Kempton Park: tirou o título dos mínimos do filipino Melvin Jerusalem por decisão unânime, mesmo depois de ir à lona no 11º assalto. Em 15 de agosto, em Atlanta, nos Estados Unidos, Bernice Ferreira ganhou o cinturão dos superpenas quando a canadense Caroline Veyre foi desclassificada no oitavo assalto por agarrar demais. Ferreira, que já era campeã da IBO, é a primeira sul-africana campeã do WBC.",
        "Ricardo Malajika completou o trio em 27 de setembro, em Tóquio, ao vencer o japonês Tomoya Tsuboi por decisão dividida (116-112, 115-113 e 113-115) e ficar com o título vago dos supermoscas.",
        "Segundo o TimesLIVE, Kuse defende o cinturão em fevereiro, no Emperors Palace, e Malajika enfrenta o mexicano Gohan Rodríguez García em 20 de março, no México. Kevin Lerena, que seria o quarto campeão do país, deixou o título do WBC no peso ponte para buscar um cinturão no cruzador.",
        "Fora da África do Sul, a boxeadora britânico-somali Ramla Ali, nascida em Mogadíscio e primeira pugilista a defender a Somália numa Olimpíada, conquistou em 8 de novembro os títulos vagos da IBF e da WBO dos supergalos, em Arlington, nos Estados Unidos. A lista completa está na página de boxe."
      ],
      fr: [
        "Pour la première fois, l'Afrique du Sud compte trois champions du monde du World Boxing Council (WBC) en même temps. Les trois ceintures ont été gagnées en 2026.",
        "Siyakholwa Kuse a ouvert la série le 16 mai à l'Emperors Palace de Kempton Park : il a pris le titre des pailles au Philippin Melvin Jerusalem par décision unanime, malgré un knockdown au 11e round. Le 15 août à Atlanta, aux États-Unis, Bernice Ferreira a gagné la ceinture des super-plumes après la disqualification de la Canadienne Caroline Veyre au huitième round pour accrochages répétés. Déjà championne IBO, Ferreira est la première Sud-Africaine championne WBC.",
        "Ricardo Malajika a complété le trio le 27 septembre à Tokyo en battant le Japonais Tomoya Tsuboi par décision partagée (116-112, 115-113, 113-115) pour le titre vacant des super-mouches.",
        "Selon TimesLIVE, Kuse défendra sa ceinture en février à l'Emperors Palace, et Malajika affrontera le Mexicain Gohan Rodríguez García le 20 mars au Mexique. Kevin Lerena, qui aurait été le quatrième champion du pays, a abandonné son titre WBC des bridgers pour viser une ceinture chez les lourds-légers.",
        "Hors d'Afrique du Sud, la Britanno-Somalienne Ramla Ali, née à Mogadiscio et première boxeuse à avoir représenté la Somalie aux Jeux olympiques, a remporté le 8 novembre les titres vacants IBF et WBO des super-coqs à Arlington, aux États-Unis. La liste complète est sur la page boxe."
      ],
      en: [
        "For the first time, South Africa have three World Boxing Council (WBC) world champions at the same time. All three belts were won in 2026.",
        "Siyakholwa Kuse started it on 16 May at Emperors Palace in Kempton Park, taking the minimumweight title from the Philippines' Melvin Jerusalem by unanimous decision despite a knockdown in round 11. On 15 August in Atlanta, USA, Bernice Ferreira won the super featherweight belt when Canada's Caroline Veyre was disqualified in round eight for excessive holding. Ferreira, already the IBO champion, is South Africa's first female WBC champion.",
        "Ricardo Malajika completed the trio on 27 September in Tokyo, beating Japan's Tomoya Tsuboi by split decision (116-112, 115-113, 113-115) for the vacant super flyweight title.",
        "According to TimesLIVE, Kuse defends his belt in February at Emperors Palace, and Malajika faces Mexico's Gohan Rodríguez García on 20 March in Mexico. Kevin Lerena, who would have been the country's fourth champion, gave up his WBC bridgerweight title to chase a cruiserweight belt.",
        "Outside South Africa, Mogadishu-born British-Somali Ramla Ali, the first boxer to represent Somalia at the Olympics, won the vacant IBF and WBO super bantamweight titles on 8 November in Arlington, USA. The full list is on the boxing page."
      ],
      ar: [
        "للمرة الأولى، تملك جنوب أفريقيا ثلاثة أبطال عالم في المجلس العالمي للملاكمة (WBC) في وقت واحد، وقد أُحرزت الأحزمة الثلاثة في 2026.",
        "افتتح سياخولوا كوسي السلسلة في 16 مايو في إمبرورز بالاس بكيمبتون بارك، إذ انتزع لقب الوزن الأدنى من الفلبيني ملفين جيروزاليم بقرار إجماعي رغم سقوطه في الجولة الحادية عشرة. وفي 15 أغسطس في أتلانتا بالولايات المتحدة، أحرزت برنيس فيريرا حزام وزن الريشة الممتاز بعد استبعاد الكندية كارولين فير في الجولة الثامنة بسبب الإمساك المفرط. وفيريرا، التي كانت تحمل لقب IBO، أول جنوب أفريقية تحرز لقب WBC.",
        "وأكمل ريكاردو مالاجيكا الثلاثي في 27 سبتمبر في طوكيو بفوزه على الياباني تومويا تسوبوي بقرار منقسم (116-112 و115-113 و113-115) ليحرز لقب وزن الذبابة الممتاز الشاغر.",
        "وبحسب موقع تايمز لايف، يدافع كوسي عن حزامه في فبراير في إمبرورز بالاس، ويواجه مالاجيكا المكسيكي غوهان رودريغيز غارسيا في 20 مارس بالمكسيك. أما كيفن ليرينا، الذي كان سيصبح البطل الرابع للبلاد، فتخلى عن لقب WBC في وزن بريدجر سعيًا إلى حزام في الوزن الطراد.",
        "وخارج جنوب أفريقيا، أحرزت البريطانية الصومالية رملة علي، المولودة في مقديشو وأول ملاكمة تمثل الصومال في الألعاب الأولمبية، لقبي IBF وWBO الشاغرين في وزن الديك الممتاز في 8 نوفمبر بأرلينغتون في الولايات المتحدة. القائمة الكاملة في صفحة الملاكمة."
      ]
    },
    sources: [
      ["TimesLIVE", "https://www.timeslive.co.za/sport/2026-12-19-boxing-wrap-sa-boxers-target-more-history-in-2027/"],
      ["BusinessDay", "https://www.businessday.co.za/sport/2026-09-27-ricardo-malajika-wins-wbc-crown-by-split-decision-in-tokyo/"],
      ["Sowetan", "https://www.sowetan.co.za/sport/boxing/2026-05-17-kuse-wins-boxings-biggest-prize-the-iconic-wbc-belt/"],
      ["TimesLIVE", "https://www.timeslive.co.za/sport/2026-08-16-sas-bernice-ferreira-lifts-wbc-super-featherweight-title-on-dq-in-us/"],
      ["Boxing Insider", "https://www.boxinginsider.com/2026/09/takuma-inoue-survives-knockdown-beats-tenshin-nasukawa-again-to-retain-wbc-bantamweight-title"],
      ["TimesLIVE", "https://www.timeslive.co.za/sport/2026-12-10-malajika-to-defend-wbc-belt-against-garcia-in-mexico/"],
      ["Al Jazeera", "https://www.aljazeera.com/sports/2026/11/9/british-somali-boxer-ramla-ali-defeats-mikiah-kreps-for-first-%e2%81%a0%e2%81%a0world-title"]
    ]
  },
  {
    slug: "al-ahly-bicampeao-wbla-basquete-feminino-2026", foco: ["EGY", "MOZ"], cat: "ligas", esporte: "basquete", genero: "fem", paises: ["EGY", "MOZ", "RWA", "CMR"], tags: ["basquete"], date: "2026-12-22T16:00",
    cover: { big: "111–82", small: { pt: "Al Ahly x Ferroviário de Maputo, final da WBLA", fr: "Al Ahly-Ferroviário de Maputo, finale de la WBLA", en: "Al Ahly v Ferroviário de Maputo, WBLA final", ar: "الأهلي وفيروفياريو دي مابوتو، نهائي دوري السيدات" } },
    title: {
      pt: "Al Ahly atropela o Ferroviário de Maputo e é bicampeão da Liga Africana de basquete feminino",
      fr: "Al Ahly écrase Ferroviário de Maputo et conserve son titre de la Ligue africaine de basket féminin",
      en: "Al Ahly rout Ferroviário de Maputo to retain the Women's Basketball League Africa title",
      ar: "الأهلي يكتسح فيروفياريو دي مابوتو ويحتفظ بلقب دوري كرة السلة الأفريقي للسيدات"
    },
    lead: {
      pt: "As egípcias venceram a final por 111 a 82, no Cairo, e terminaram o torneio invictas. O REG, de Ruanda, ficou com o bronze.",
      fr: "Les Égyptiennes ont remporté la finale 111-82 au Caire et terminent le tournoi invaincues. Le REG (Rwanda) a pris le bronze.",
      en: "The Egyptians won the final 111-82 in Cairo and finished the tournament unbeaten. Rwanda's REG took bronze.",
      ar: "فازت المصريات بالنهائي 111-82 في القاهرة وأنهين البطولة دون هزيمة، ونال فريق ريغ الرواندي البرونزية."
    },
    body: {
      pt: [
        "O Al Ahly ganhou pela segunda vez seguida a Liga Africana de Basquete Feminino (WBLA). Na final de domingo (20), no Cairo, o time da casa venceu o Ferroviário de Maputo, de Moçambique, por 111 a 82. O primeiro quarto terminou empatado em 25 a 25, mas as egípcias abriram vantagem a partir do segundo.",
        "Os 111 pontos foram a maior pontuação de um time no torneio. O Al Ahly venceu os cinco jogos que disputou. Na semifinal, tinha batido o FAP, de Camarões, por 108 a 68.",
        "O Ferroviário chegou à final ao vencer o REG, de Ruanda, por 93 a 87. O REG ficou com o bronze ao derrotar o FAP por 90 a 72, uma medalha que o jornal ruandês The New Times chamou de histórica.",
        "O torneio foi disputado de 11 a 20 de dezembro com 11 clubes. O Bravehearts, sorteado no grupo do Al Ahly, não participou. A tabela completa, com todos os jogos, está na página da competição."
      ],
      fr: [
        "Al Ahly a remporté pour la deuxième année de suite la Ligue africaine de basket féminin (WBLA). En finale, dimanche 20 décembre au Caire, l'équipe locale a battu Ferroviário de Maputo (Mozambique) 111-82. Le premier quart-temps s'est terminé à 25-25, puis les Égyptiennes ont pris le large.",
        "Ses 111 points constituent le score le plus élevé d'une équipe dans le tournoi. Al Ahly a gagné ses cinq matchs. En demi-finale, il avait battu le FAP (Cameroun) 108-68.",
        "Ferroviário s'était qualifié pour la finale en battant le REG (Rwanda) 93-87. Le REG a pris le bronze en battant le FAP 90-72, une médaille qualifiée d'historique par le journal rwandais The New Times.",
        "Le tournoi s'est disputé du 11 au 20 décembre avec 11 clubs. Bravehearts, tiré dans le groupe d'Al Ahly, n'a pas participé. Le tableau complet, avec tous les matchs, est sur la page de la compétition."
      ],
      en: [
        "Al Ahly won the Women's Basketball League Africa (WBLA) for the second year running. In Sunday's final (20 December) in Cairo, the hosts beat Mozambique's Ferroviário de Maputo 111-82. The first quarter ended 25-25 before the Egyptians pulled clear.",
        "Their 111 points were the highest team score of the tournament. Al Ahly won all five of their games, having beaten Cameroon's FAP 108-68 in the semi-finals.",
        "Ferroviário reached the final by beating Rwanda's REG 93-87. REG took bronze by beating FAP 90-72, a medal Rwanda's New Times newspaper described as historic.",
        "The tournament ran from 11 to 20 December with 11 clubs. Bravehearts, drawn in Al Ahly's group, did not take part. Every result is on the competition page."
      ],
      ar: [
        "أحرز الأهلي لقب دوري كرة السلة الأفريقي للسيدات للعام الثاني على التوالي، بعدما تغلب صاحب الأرض على فيروفياريو دي مابوتو الموزمبيقي 111-82 في النهائي يوم الأحد 20 ديسمبر بالقاهرة. وانتهى الربع الأول بالتعادل 25-25 قبل أن تبتعد المصريات بالنتيجة.",
        "وكانت النقاط الـ111 أعلى رصيد لفريق في البطولة. وفاز الأهلي بمبارياته الخمس، وكان قد تغلب على فاب الكاميروني 108-68 في نصف النهائي.",
        "وبلغ فيروفياريو النهائي بفوزه على ريغ الرواندي 93-87. ونال ريغ البرونزية بفوزه على فاب 90-72، وهي ميدالية وصفتها صحيفة نيو تايمز الرواندية بالتاريخية.",
        "وأقيمت البطولة من 11 إلى 20 ديسمبر بمشاركة 11 ناديًا، إذ لم يشارك فريق بريفهارتس الذي وقع في مجموعة الأهلي. وجميع النتائج في صفحة المسابقة."
      ]
    },
    sources: [
      ["FIBA (jogos)", "https://www.fiba.basketball/en/events/fiba-womens-basketball-league-africa-2026/games"],
      ["The New Times", "https://www.newtimes.co.rw/article/41357/sports/basketball/al-ahly-retain-wbla-title-after-blowout-win-over-ferroviario"],
      ["allAfrica", "https://allafrica.com/stories/202612210464.html"]
    ]
  },
  {
    slug: "patriots-dar-city-al-ittihad-jca-kings-garantem-vaga-bal-2027", foco: [], cat: "ligas", esporte: "basquete", paises: ["SSD", "TAN", "LBA", "CIV", "RWA"], tags: ["basquete"], date: "2026-12-22T15:00",
    cover: { big: "4", small: { pt: "clubes garantidos na BAL 2027", fr: "clubs qualifiés pour la BAL 2027", en: "clubs through to the 2027 BAL", ar: "أندية تأهلت إلى دوري 2027" } },
    title: {
      pt: "Patriots, Dar City, Al Ittihad e JCA Kings garantem vaga na BAL 2027",
      fr: "Les Patriots, Dar City, Al Ittihad et les JCA Kings qualifiés pour la BAL 2027",
      en: "Patriots, Dar City, Al Ittihad and JCA Kings book places in the 2027 BAL",
      ar: "باتريوتس ودار سيتي والاتحاد وجي سي إيه كينغز يضمنون مقاعدهم في دوري 2027"
    },
    lead: {
      pt: "Os quatro clubes chegaram às finais das eliminatórias, em Abidjan e Nairóbi. O RSSB Tigers, de Ruanda, defende o título conquistado em maio.",
      fr: "Les quatre clubs ont atteint les finales des qualifications, à Abidjan et Nairobi. Les RSSB Tigers (Rwanda) défendront le titre gagné en mai.",
      en: "The four clubs reached the qualifying finals in Abidjan and Nairobi. Rwanda's RSSB Tigers will defend the title they won in May.",
      ar: "بلغت الأندية الأربعة نهائيات التصفيات في أبيدجان ونيروبي، فيما يدافع آر إس إس بي تايغرز الرواندي عن اللقب الذي أحرزه في مايو."
    },
    body: {
      pt: [
        "Segundo a FIBA, Patriots, do Sudão do Sul, e Dar City, da Tanzânia, garantiram vaga na temporada 2027 da Basketball Africa League pela Divisão Leste, e Al Ittihad, da Líbia, e JCA Kings, da Costa do Marfim, pela Divisão Oeste.",
        "Em Nairóbi, os Patriots venceram a final da Divisão Leste por 111 a 99 sobre o Dar City, em 29 de novembro. Os dois chegaram à decisão invictos. O Nairobi City Thunder, dono da casa, caiu na fase de grupos.",
        "Em Abidjan, o Al Ittihad bateu os JCA Kings por 92 a 80 na final da Divisão Oeste, em 15 de novembro. O Stade Malien ficou em terceiro ao vencer o Nadi Basket Staoueli, da Argélia, por 82 a 60.",
        "A BAL 2026 terminou em 31 de maio com o primeiro título de um clube ruandês: o RSSB Tigers venceu o Petro de Luanda por 90 a 88 na final, em Kigali. Craig Randall II foi eleito o melhor jogador da temporada. A liga anunciou que a fase de grupos de 2027 será disputada na África do Sul e em Ruanda."
      ],
      fr: [
        "Selon la FIBA, les Patriots (Soudan du Sud) et Dar City (Tanzanie) ont validé leur place pour la saison 2027 de la Basketball Africa League via la Division Est, et Al Ittihad (Libye) et les JCA Kings (Côte d'Ivoire) via la Division Ouest.",
        "À Nairobi, les Patriots ont battu Dar City 111-99 en finale de la Division Est, le 29 novembre. Les deux équipes étaient invaincues avant la finale. Le Nairobi City Thunder, à domicile, a été éliminé en phase de groupes.",
        "À Abidjan, Al Ittihad a battu les JCA Kings 92-80 en finale de la Division Ouest, le 15 novembre. Le Stade Malien a pris la troisième place en battant le Nadi Basket Staoueli (Algérie) 82-60.",
        "La BAL 2026 s'est achevée le 31 mai avec le premier titre d'un club rwandais : les RSSB Tigers ont battu Petro de Luanda 90-88 en finale à Kigali. Craig Randall II a été élu meilleur joueur de la saison. La ligue a annoncé que la phase de groupes 2027 se disputera en Afrique du Sud et au Rwanda."
      ],
      en: [
        "According to FIBA, South Sudan's Patriots and Tanzania's Dar City secured places in the 2027 Basketball Africa League season through the East Division, with Libya's Al Ittihad and Côte d'Ivoire's JCA Kings qualifying through the West Division.",
        "In Nairobi, the Patriots beat Dar City 111-99 in the East Division final on 29 November. Both teams were unbeaten going into the final. Hosts Nairobi City Thunder went out in the group phase.",
        "In Abidjan, Al Ittihad beat JCA Kings 92-80 in the West Division final on 15 November. Stade Malien finished third by beating Algeria's Nadi Basket Staoueli 82-60.",
        "The 2026 BAL ended on 31 May with Rwanda's first title: RSSB Tigers beat Petro de Luanda 90-88 in the final in Kigali, and Craig Randall II was named the season's MVP. The league has announced that the 2027 group phase will be played in South Africa and Rwanda."
      ],
      ar: [
        "بحسب الاتحاد الدولي لكرة السلة، ضمن باتريوتس من جنوب السودان ودار سيتي من تنزانيا مقعديهما في موسم 2027 من دوري كرة السلة الأفريقي عن القسم الشرقي، والاتحاد الليبي وجي سي إيه كينغز الإيفواري عن القسم الغربي.",
        "وفي نيروبي، تغلب باتريوتس على دار سيتي 111-99 في نهائي القسم الشرقي يوم 29 نوفمبر، وكان الفريقان قد بلغا النهائي دون هزيمة. وخرج نيروبي سيتي ثاندر، صاحب الأرض، من دور المجموعات.",
        "وفي أبيدجان، فاز الاتحاد على جي سي إيه كينغز 92-80 في نهائي القسم الغربي يوم 15 نوفمبر، وحل الملعب المالي ثالثًا بفوزه على نادي سطاوالي الجزائري 82-60.",
        "وكان موسم 2026 قد انتهى في 31 مايو بأول لقب لنادٍ رواندي، إذ فاز آر إس إس بي تايغرز على بترو دي لواندا 90-88 في النهائي بكيغالي، ونال كريغ راندال الثاني جائزة أفضل لاعب. وأعلن الدوري أن دور مجموعات 2027 سيقام في جنوب أفريقيا ورواندا."
      ]
    },
    sources: [
      ["FIBA (classificados)", "https://www.fiba.basketball/en/news/fiba-confirm-the-four-automatic-tickets-for-the-2027-bal"],
      ["FIBA (jogos)", "https://www.fiba.basketball/en/events/fiba-africa-champions-clubs-road-to-bal-2027/games"],
      ["Citizen Digital", "https://citizen.digital/article/patriots-crowned-2027-road-to-bal-east-division-champions-n394823"],
      ["BAL", "https://bal.nba.com/news/2026-bal-semi-final-lineup-set"],
      ["NBA", "https://www.nba.com/news/2026-bal-champions"]
    ]
  },
  {
    slug: "pro-a-tunisia-club-africain-us-monastir-lideram-basquete", foco: ["TUN"], cat: "ligas", esporte: "basquete", paises: ["TUN"], tags: ["basquete"], date: "2026-12-22T14:00",
    cover: { big: "38", cx: "70%", small: { pt: "pontos de Club Africain e US Monastir", fr: "points pour le Club Africain et l'US Monastir", en: "points for Club Africain and US Monastir", ar: "نقطة للنادي الإفريقي والاتحاد المنستيري" } },
    title: {
      pt: "Basquete: Club Africain e US Monastir dividem a liderança da Pro A da Tunísia",
      fr: "Basket : le Club Africain et l'US Monastir partagent la tête de la Pro A",
      en: "Basketball: Club Africain and US Monastir share the lead in Tunisia's Pro A",
      ar: "كرة السلة: النادي الإفريقي والاتحاد المنستيري يتقاسمان صدارة الدوري التونسي"
    },
    lead: {
      pt: "Os dois venceram na 20ª rodada e somam 38 pontos, um a mais que a JS Kairouan. As equipes voltam à quadra nesta quarta-feira (23).",
      fr: "Les deux équipes ont gagné lors de la 20e journée et comptent 38 points, un de plus que la JS Kairouan. Elles rejouent ce mercredi 23 décembre.",
      en: "Both won in round 20 and have 38 points, one more than JS Kairouan. They are back in action on Wednesday 23 December.",
      ar: "فاز الفريقان في الجولة العشرين ويملك كل منهما 38 نقطة، بفارق نقطة عن شبيبة القيروان، ويعودان إلى الملعب يوم الأربعاء 23 ديسمبر."
    },
    body: {
      pt: [
        "Na 20ª rodada da Pro A, o Club Africain venceu o ES Radès por 103 a 59, fora de casa, e o US Monastir bateu o Stade Nabeulien por 91 a 70. Os dois têm 18 vitórias e 2 derrotas. A JS Kairouan, que venceu o CS Hammam-Sousse por 85 a 44, é a terceira, com 37 pontos.",
        "Na liga tunisiana, a vitória vale 2 pontos e a derrota, 1. Na parte de baixo da tabela, US Ansar e CS Hammam-Sousse têm 22 e 21 pontos.",
        "A 21ª rodada é nesta quarta-feira (23). O Club Africain recebe o DS Grombalia, quarto colocado, e o US Monastir visita a JS El Menzah.",
        "A tabela completa, os resultados e os próximos jogos estão na página do campeonato."
      ],
      fr: [
        "Lors de la 20e journée de la Pro A, le Club Africain s'est imposé 103-59 chez l'ES Radès et l'US Monastir a battu le Stade Nabeulien 91-70. Les deux équipes comptent 18 victoires et 2 défaites. La JS Kairouan, victorieuse du CS Hammam-Sousse 85-44, est troisième avec 37 points.",
        "Dans le championnat tunisien, la victoire vaut 2 points et la défaite 1. En bas du classement, l'US Ansar et le CS Hammam-Sousse comptent 22 et 21 points.",
        "La 21e journée se joue ce mercredi 23 décembre. Le Club Africain reçoit le DS Grombalia, quatrième, et l'US Monastir se déplace chez la JS El Menzah.",
        "Le classement complet, les résultats et les prochains matchs sont sur la page du championnat."
      ],
      en: [
        "In round 20 of the Pro A, Club Africain won 103-59 away to ES Radès and US Monastir beat Stade Nabeulien 91-70. Both teams are 18-2. JS Kairouan, who beat CS Hammam-Sousse 85-44, are third on 37 points.",
        "In the Tunisian league a win is worth 2 points and a defeat 1. At the bottom, US Ansar and CS Hammam-Sousse have 22 and 21 points.",
        "Round 21 is on Wednesday 23 December. Club Africain host fourth-placed DS Grombalia and US Monastir visit JS El Menzah.",
        "The full table, results and upcoming fixtures are on the league page."
      ],
      ar: [
        "في الجولة العشرين من الدوري التونسي الممتاز، فاز النادي الإفريقي على النجم الرياضي الرادسي 103-59 خارج أرضه، وتغلب الاتحاد المنستيري على الملعب النابلي 91-70. ولكل من الفريقين 18 فوزًا وخسارتان. وتحل شبيبة القيروان، الفائزة على النادي الرياضي بحمام سوسة 85-44، ثالثة بـ37 نقطة.",
        "وفي الدوري التونسي يمنح الفوز نقطتين والخسارة نقطة. وفي أسفل الترتيب يملك يو إس أنصار والنادي الرياضي بحمام سوسة 22 و21 نقطة.",
        "وتقام الجولة الحادية والعشرون يوم الأربعاء 23 ديسمبر، إذ يستقبل النادي الإفريقي الدالية الرياضية بقرمبالية صاحب المركز الرابع، ويحل الاتحاد المنستيري ضيفًا على شبيبة المنزه.",
        "الترتيب الكامل والنتائج والمباريات المقبلة في صفحة البطولة."
      ]
    },
    sources: [
      ["La Presse (classificação)", "https://www.lapresse.tn/2026/12/20/basketball-pro-a-le-club-africain-et-lus-monastir-en-tete-du-classement-apres-20-journees/"],
      ["La Presse (resultados)", "https://www.lapresse.tn/2026/12/20/pro-a-le-club-africain-et-lus-monastir-simposent-largement/"],
      ["Sofascore", "https://www.sofascore.com/tournament/basketball/tunisia/tunisia-national-a-league/14574"]
    ]
  },
  {
    slug: "congo-campeao-can-handebol-feminino-2026-angola", foco: ["CGO", "ANG"], cat: "ligas", esporte: "handebol", genero: "fem", paises: ["CGO", "ANG", "GUI", "COD", "TUN", "CMR"], tags: ["handebol"], date: "2026-12-17T15:00",
    cover: { big: "26–25", small: { pt: "Congo x Angola, final da CAN feminina", fr: "Congo-Angola, finale de la CAN féminine", en: "Congo v Angola, women's AFCON final", ar: "الكونغو وأنغولا، نهائي كأس أمم أفريقيا للسيدات" } },
    title: {
      pt: "Congo vence Angola por 26 a 25 e ganha a CAN feminina de handebol, o primeiro título desde 1985",
      fr: "Le Congo bat l'Angola 26-25 et remporte la CAN féminine de handball, son premier titre depuis 1985",
      en: "Congo beat Angola 26-25 to win the women's African Handball Championship, their first title since 1985",
      ar: "الكونغو تهزم أنغولا 26-25 وتحرز كأس أمم أفريقيا لكرة اليد للسيدات، أول لقب لها منذ 1985"
    },
    lead: {
      pt: "Janete Kassia marcou o gol do título a 24 segundos do fim, na final disputada na Tunísia. Angola não perdia um jogo na competição desde janeiro de 2014.",
      fr: "Janete Kassia a marqué le but du titre à 24 secondes de la fin, lors de la finale disputée en Tunisie. L'Angola n'avait plus perdu un match dans la compétition depuis janvier 2014.",
      en: "Janete Kassia scored the winning goal 24 seconds from time in the final in Tunisia. Angola had not lost a match in the competition since January 2014.",
      ar: "سجلت جانيت كاسيا هدف اللقب قبل 24 ثانية من النهاية في النهائي الذي أقيم في تونس. ولم تكن أنغولا قد خسرت أي مباراة في البطولة منذ يناير 2014."
    },
    body: {
      pt: [
        "O Congo é campeão africano de handebol feminino pela quinta vez. Na final do sábado (12), na Tunísia, venceu Angola por 26 a 25. Os outros títulos são de 1979, 1981, 1983 e 1985. O Congo ganhou os sete jogos do torneio e voltou a uma final pela primeira vez desde 2000, quando perdeu para as angolanas.",
        "O Congo foi para o intervalo vencendo por 16 a 7 e ainda tinha 22 a 15 a pouco mais de 13 minutos do fim. Angola empatou em 24 a 24 aos 58 minutos. Maelys Kouaya pôs o Congo na frente, Balbina Nunda empatou de novo, e Janete Kassia fez o 26 a 25 a 24 segundos do fim. O último arremesso angolano, de Stelvia Pascoal, foi bloqueado.",
        "Betchaidelle Ngombele, com 6 gols, e Fanta Diagouraga, com 5, foram as artilheiras congolesas na final. A goleira Amandine Balzinc fez 15 defesas. Por Angola, Madalena Masseu marcou 5 gols, e Vilma Nenganga, 4.",
        "Segundo a IHF, a última derrota de Angola no Campeonato Africano tinha sido em 24 de janeiro de 2014, por 31 a 30 para a Tunísia, na prorrogação da semifinal disputada na Argélia. Desde então, as angolanas venceram 40 jogos seguidos e cinco títulos (2016, 2018, 2021, 2022 e 2024). Angola continua a maior campeã, com 16 títulos.",
        "A Guiné ficou com o bronze ao vencer a RD Congo por 27 a 21. As quatro semifinalistas estão no Mundial feminino de 2027, e a Tunísia levou a quinta vaga africana ao vencer o Egito na disputa do 5º lugar: 22 a 22 no tempo normal e vitória nos tiros de 7 metros, 26 a 24 no placar final.",
        "A camaronesa Laeticia Ateba foi a artilheira do torneio, com 54 gols, 11 deles no último jogo, contra a Argélia. A classificação completa, os jogos e os elencos de todas as seleções estão na página da competição."
      ],
      fr: [
        "Le Congo est champion d'Afrique de handball féminin pour la cinquième fois. En finale, samedi 12 décembre en Tunisie, il a battu l'Angola 26-25. Ses autres titres datent de 1979, 1981, 1983 et 1985. Le Congo a gagné ses sept matchs du tournoi et retrouvait une finale pour la première fois depuis 2000, perdue contre l'Angola.",
        "Le Congo menait 16-7 à la pause et encore 22-15 à un peu plus de 13 minutes de la fin. L'Angola est revenu à 24-24 à la 58e minute. Maelys Kouaya a redonné l'avantage au Congo, Balbina Nunda a égalisé de nouveau, et Janete Kassia a marqué le 26-25 à 24 secondes de la fin. Le dernier tir angolais, de Stelvia Pascoal, a été contré.",
        "Betchaidelle Ngombele (6 buts) et Fanta Diagouraga (5) ont été les meilleures marqueuses congolaises de la finale. La gardienne Amandine Balzinc a réalisé 15 arrêts. Côté angolais, Madalena Masseu a marqué 5 buts et Vilma Nenganga 4.",
        "Selon l'IHF, la dernière défaite de l'Angola au championnat d'Afrique remontait au 24 janvier 2014 : 31-30 contre la Tunisie après prolongation, en demi-finale en Algérie. Depuis, les Angolaises avaient enchaîné 40 victoires et cinq titres (2016, 2018, 2021, 2022 et 2024). L'Angola reste le pays le plus titré, avec 16 couronnes.",
        "La Guinée a pris le bronze en battant la RD Congo 27-21. Les quatre demi-finalistes sont qualifiées pour le Mondial féminin 2027, et la Tunisie a pris la cinquième place africaine en battant l'Égypte dans le match pour la 5e place : 22-22 à la fin du temps réglementaire, victoire aux jets de 7 mètres, 26-24 au score final.",
        "La Camerounaise Laeticia Ateba a terminé meilleure buteuse du tournoi avec 54 buts, dont 11 lors de son dernier match, contre l'Algérie. Le classement complet, les matchs et les effectifs de toutes les sélections sont sur la page de la compétition."
      ],
      en: [
        "Congo are African women's handball champions for the fifth time. In Saturday's final (12 December) in Tunisia, they beat Angola 26-25. Their other titles came in 1979, 1981, 1983 and 1985. Congo won all seven of their matches and were back in a final for the first time since 2000, when they lost to Angola.",
        "Congo led 16-7 at half-time and were still 22-15 up with just over 13 minutes left. Angola levelled at 24-24 in the 58th minute. Maelys Kouaya put Congo back in front, Balbina Nunda equalised again, and Janete Kassia made it 26-25 with 24 seconds to go. Angola's last shot, by Stelvia Pascoal, was blocked.",
        "Betchaidelle Ngombele, with 6 goals, and Fanta Diagouraga, with 5, were Congo's top scorers in the final. Goalkeeper Amandine Balzinc made 15 saves. For Angola, Madalena Masseu scored 5 and Vilma Nenganga 4.",
        "According to the IHF, Angola's previous defeat at the African Championship came on 24 January 2014, a 31-30 extra-time loss to Tunisia in the semi-final in Algeria. Since then they had won 40 matches in a row and five titles (2016, 2018, 2021, 2022 and 2024). Angola remain the most successful nation, with 16 titles.",
        "Guinea took bronze by beating DR Congo 27-21. The four semi-finalists qualify for the 2027 Women's World Championship, and Tunisia took the fifth African place by beating Egypt in the fifth-place match: 22-22 after normal time, then a win in the seven-metre shoot-out for a 26-24 final score.",
        "Cameroon's Laeticia Ateba was the tournament's top scorer with 54 goals, 11 of them in her last match, against Algeria. The full ranking, results and every team's squad are on the competition page."
      ],
      ar: [
        "أحرزت الكونغو لقب بطولة أفريقيا لكرة اليد للسيدات للمرة الخامسة، بعد فوزها على أنغولا 26-25 في النهائي يوم السبت 12 ديسمبر في تونس. وتعود ألقابها السابقة إلى أعوام 1979 و1981 و1983 و1985. وفازت الكونغو بمبارياتها السبع في البطولة، وبلغت النهائي لأول مرة منذ عام 2000 حين خسرته أمام أنغولا.",
        "تقدمت الكونغو 16-7 بين الشوطين، وكانت متقدمة 22-15 قبل نحو 13 دقيقة من النهاية. وعادلت أنغولا 24-24 في الدقيقة 58. ثم أعادت ماييليس كوايا التقدم للكونغو، وعادلت بالبينا نوندا من جديد، قبل أن تسجل جانيت كاسيا الهدف السادس والعشرين قبل 24 ثانية من النهاية. وصُدّت آخر تسديدة أنغولية للاعبة ستيلفيا باسكوال.",
        "كانت بيتشايديل نغومبيلي (6 أهداف) وفانتا دياغوراغا (5 أهداف) أبرز هدافات الكونغو في النهائي، وأنقذت الحارسة أماندين بالزانك 15 كرة. ومن جانب أنغولا، سجلت مادالينا ماسيو 5 أهداف وفيلما نينغانغا 4.",
        "وبحسب الاتحاد الدولي لكرة اليد، كانت آخر خسارة لأنغولا في البطولة الأفريقية يوم 24 يناير 2014، حين فازت عليها تونس 31-30 بعد التمديد في نصف النهائي بالجزائر. ومنذ ذلك الحين فازت الأنغوليات بأربعين مباراة متتالية وبخمسة ألقاب (2016 و2018 و2021 و2022 و2024). وتبقى أنغولا الأكثر تتويجًا برصيد 16 لقبًا.",
        "ونالت غينيا البرونزية بفوزها على الكونغو الديمقراطية 27-21. وتأهلت المنتخبات الأربعة التي بلغت نصف النهائي إلى بطولة العالم للسيدات 2027، وحصلت تونس على البطاقة الأفريقية الخامسة بفوزها على مصر في مباراة المركز الخامس: تعادل 22-22 في الوقت الأصلي ثم فوز في رميات السبعة أمتار، لتنتهي المباراة 26-24.",
        "وتوجت الكاميرونية لايتيسيا أتيبا هدافة للبطولة برصيد 54 هدفًا، منها 11 في مباراتها الأخيرة أمام الجزائر. والترتيب الكامل والمباريات وقوائم جميع المنتخبات في صفحة البطولة."
      ]
    },
    sources: [
      ["IHF (relato da final)", "https://www.ihf.info/competitions/women/307/27th-women-seniors-africa-nations-cup-2026-tunisia/305945/news/322179"],
      ["IHF (jogos)", "https://www.ihf.info/competitions/women/307/27th-women-seniors-africa-nations-cup-2026-tunisia/305945/stage-matches/320757"],
      ["IHF (artilharia)", "https://www.ihf.info/competitions/women/307/27th-women-seniors-africa-nations-cup-2026-tunisia/305945/statistics/top-scorers"],
      ["Wikipedia", "https://en.wikipedia.org/wiki/2026_African_Women%27s_Handball_Championship"]
    ]
  },
  {
    slug: "mundial-handebol-masculino-2027-cinco-selecoes-africanas", foco: [], cat: "ligas", esporte: "handebol", paises: ["EGY", "TUN", "CPV", "ALG", "ANG"], tags: ["handebol"], date: "2026-12-17T14:00",
    cover: { big: "5", small: { pt: "seleções africanas no Mundial da Alemanha", fr: "sélections africaines au Mondial en Allemagne", en: "African teams at the World Championship in Germany", ar: "منتخبات أفريقية في مونديال ألمانيا" } },
    title: {
      pt: "Mundial de handebol: Tunísia abre o torneio contra a Alemanha, e o Egito chega como campeão africano",
      fr: "Mondial de handball : la Tunisie ouvre le tournoi contre l'Allemagne, l'Égypte arrive en championne d'Afrique",
      en: "Handball World Championship: Tunisia open against Germany as African champions Egypt head to Stuttgart",
      ar: "مونديال كرة اليد: تونس تفتتح البطولة أمام ألمانيا ومصر تدخلها بطلةً لأفريقيا"
    },
    lead: {
      pt: "Egito, Tunísia, Cabo Verde, Argélia e Angola disputam o Mundial masculino de 13 a 31 de janeiro, na Alemanha. Os grupos, os jogos e os horários das seleções africanas.",
      fr: "L'Égypte, la Tunisie, le Cap-Vert, l'Algérie et l'Angola disputent le Mondial masculin du 13 au 31 janvier en Allemagne. Les groupes, les matchs et les horaires des sélections africaines.",
      en: "Egypt, Tunisia, Cape Verde, Algeria and Angola play at the men's World Championship in Germany from 13 to 31 January. The groups, fixtures and kick-off times for the African teams.",
      ar: "تشارك مصر وتونس والرأس الأخضر والجزائر وأنغولا في بطولة العالم للرجال من 13 إلى 31 يناير في ألمانيا. المجموعات والمباريات ومواعيد المنتخبات الأفريقية."
    },
    body: {
      pt: [
        "O 30º Mundial masculino de handebol, com 32 seleções, começa em 13 de janeiro na Alemanha. A final será em 31 de janeiro, na Lanxess Arena, em Colônia. A África tem cinco representantes, os cinco primeiros da CAN disputada em janeiro, em Kigali.",
        "A Tunísia, vice-campeã africana, faz o jogo de abertura contra a Alemanha, dona da casa, em 13 de janeiro, às 20h30 locais, no SAP Garden, em Munique. No Grupo A, os tunisianos enfrentam ainda a Sérvia, no dia 15, e o Uruguai, no dia 17.",
        "O Egito, que bateu a Tunísia por 37 a 24 na final da CAN e ganhou o quarto título africano seguido, joga o Grupo B em Stuttgart. A estreia é no mesmo 13 de janeiro, às 20h30, contra Cabo Verde, terceiro colocado na CAN. Itália e Arábia Saudita completam o grupo.",
        "A Argélia, quarta na CAN, está no Grupo F, em Magdeburg, com Portugal, Ilhas Faroé e Polônia; estreia em 14 de janeiro contra as Ilhas Faroé. Angola, quinta colocada, joga o Grupo G em Kiel, com Dinamarca, Eslovênia e Estados Unidos; estreia em 15 de janeiro contra a Eslovênia.",
        "Todos os jogos das seleções africanas na primeira fase, com os horários no seu fuso, estão na página do Mundial."
      ],
      fr: [
        "Le 30e championnat du monde masculin de handball, avec 32 équipes, commence le 13 janvier en Allemagne. La finale aura lieu le 31 janvier à la Lanxess Arena de Cologne. L'Afrique a cinq représentants, les cinq premiers de la CAN disputée en janvier à Kigali.",
        "La Tunisie, vice-championne d'Afrique, dispute le match d'ouverture contre l'Allemagne, pays hôte, le 13 janvier à 20h30 heure locale, au SAP Garden de Munich. Dans le groupe A, les Tunisiens affronteront ensuite la Serbie le 15 et l'Uruguay le 17.",
        "L'Égypte, qui a battu la Tunisie 37-24 en finale de la CAN pour un quatrième titre africain d'affilée, joue le groupe B à Stuttgart. Elle débute le même 13 janvier à 20h30 contre le Cap-Vert, troisième de la CAN. L'Italie et l'Arabie saoudite complètent le groupe.",
        "L'Algérie, quatrième de la CAN, est dans le groupe F, à Magdebourg, avec le Portugal, les îles Féroé et la Pologne ; elle débute le 14 janvier contre les îles Féroé. L'Angola, cinquième, joue le groupe G à Kiel avec le Danemark, la Slovénie et les États-Unis ; il débute le 15 janvier contre la Slovénie.",
        "Tous les matchs des sélections africaines au premier tour, avec les horaires dans votre fuseau, sont sur la page du Mondial."
      ],
      en: [
        "The 30th men's Handball World Championship, with 32 teams, starts on 13 January in Germany. The final is on 31 January at the Lanxess Arena in Cologne. Africa has five representatives, the top five from January's African Championship in Kigali.",
        "Tunisia, the African runners-up, play the opening match against hosts Germany on 13 January at 20:30 local time at the SAP Garden in Munich. In Group A they then face Serbia on the 15th and Uruguay on the 17th.",
        "Egypt, who beat Tunisia 37-24 in the African final for a fourth straight continental title, play Group B in Stuttgart. They open on the same day, 13 January at 20:30, against Cape Verde, third at the African Championship. Italy and Saudi Arabia complete the group.",
        "Algeria, fourth in Kigali, are in Group F in Magdeburg with Portugal, the Faroe Islands and Poland, and open against the Faroe Islands on 14 January. Angola, who finished fifth, play Group G in Kiel with Denmark, Slovenia and the United States, starting against Slovenia on 15 January.",
        "Every preliminary-round match for the African teams, with times in your time zone, is on the World Championship page."
      ],
      ar: [
        "تنطلق النسخة الثلاثون من بطولة العالم لكرة اليد للرجال، بمشاركة 32 منتخبًا، يوم 13 يناير في ألمانيا، ويقام النهائي يوم 31 يناير في لانكسس أرينا بمدينة كولونيا. وتمثل أفريقيا خمسة منتخبات، هي أصحاب المراكز الخمسة الأولى في كأس أمم أفريقيا التي أقيمت في يناير في كيغالي.",
        "تخوض تونس، وصيفة بطلة أفريقيا، مباراة الافتتاح أمام ألمانيا المضيفة يوم 13 يناير في الساعة 20:30 بالتوقيت المحلي في ساب غاردن بميونخ. وفي المجموعة الأولى تواجه بعد ذلك صربيا يوم 15 والأوروغواي يوم 17.",
        "أما مصر، التي فازت على تونس 37-24 في نهائي كأس أمم أفريقيا وأحرزت لقبها القاري الرابع على التوالي، فتلعب في المجموعة الثانية في شتوتغارت، وتبدأ مشوارها في اليوم نفسه، 13 يناير، في الساعة 20:30 أمام الرأس الأخضر صاحب المركز الثالث في البطولة الأفريقية. وتكمل إيطاليا والسعودية المجموعة.",
        "وتلعب الجزائر، رابعة البطولة الأفريقية، في المجموعة السادسة بمدينة ماغدبورغ مع البرتغال وجزر فارو وبولندا، وتبدأ أمام جزر فارو يوم 14 يناير. وتلعب أنغولا، صاحبة المركز الخامس، في المجموعة السابعة بمدينة كيل مع الدنمارك وسلوفينيا والولايات المتحدة، وتبدأ أمام سلوفينيا يوم 15 يناير.",
        "جميع مباريات المنتخبات الأفريقية في الدور الأول، بمواعيدها حسب توقيتك، في صفحة بطولة العالم."
      ]
    },
    sources: [
      ["IHF (sorteio)", "https://www.ihf.info/media-center/news/draw-munich-sets-stage-2027-ihf-mens-world-championship"],
      ["IHF (grupos e jogos)", "https://www.ihf.info/competitions/men/308/30th-ihf-mens-handball-world-championship-2027-germany/263667/groups-rankings"],
      ["IHF (CAN 2026)", "https://www.ihf.info/competitions/men/308/27th-mens-senior-africa-nations-cup-2026-rwanda/256551/stage-matches/261449"]
    ]
  },
  {
    slug: "handebol-ligas-nacionais-esperance-invicto-as-far-lidera", foco: [], cat: "ligas", esporte: "handebol", genero: "misto", paises: ["TUN/masc", "MAR/masc", "ALG/fem"], tags: ["handebol"], date: "2026-12-17T13:00",
    cover: { big: "14/14", small: { pt: "Espérance · Division Élite da Tunísia", fr: "Espérance · Division Élite tunisienne", en: "Espérance · Tunisian Division Élite", ar: "الترجي · القسم الوطني الممتاز في تونس" } },
    title: {
      pt: "Handebol: Espérance vence os 14 jogos na Tunísia, e o AS FAR lidera no Marrocos",
      fr: "Handball : l'Espérance gagne ses 14 matchs en Tunisie, l'AS FAR en tête au Maroc",
      en: "Handball: Espérance win all 14 games in Tunisia as AS FAR lead in Morocco",
      ar: "كرة اليد: الترجي يفوز بمبارياته الأربع عشرة في تونس والجيش الملكي يتصدر في المغرب"
    },
    lead: {
      pt: "Como estão os campeonatos nacionais de handebol que o site passou a acompanhar: a Division Élite da Tunísia, a Division Excellence do Marrocos e a Excellence feminina da Argélia.",
      fr: "Le point sur les championnats nationaux de handball que le site suit désormais : la Division Élite tunisienne, la Division Excellence marocaine et l'Excellence féminine algérienne.",
      en: "Where the national handball leagues the site now follows stand: Tunisia's Division Élite, Morocco's Division Excellence and Algeria's women's Excellence.",
      ar: "أين وصلت بطولات كرة اليد الوطنية التي بات الموقع يتابعها: القسم الوطني الممتاز في تونس، وقسم الممتاز في المغرب، والقسم الممتاز للسيدات في الجزائر."
    },
    body: {
      pt: [
        "Na Tunísia, o Espérance de Tunis venceu os 14 jogos da Division Élite e soma 42 pontos, com saldo de 158 gols. Na 14ª rodada, na sexta-feira (11), bateu o EM Mahdia por 29 a 22. O BS Béni Khiar é o segundo, com 35 pontos, seguido de Club Africain e Étoile du Sahel, com 34. Na liga tunisiana, a vitória vale 3 pontos, o empate 2 e a derrota 1.",
        "A 15ª rodada é nesta sexta-feira (18). O Club Africain visita o AS Hammamet, que venceu o CS Sakiet Ezzit fora de casa por 26 a 23 na rodada passada.",
        "No Marrocos, o AS FAR venceu os seis jogos da Division Excellence e lidera com 18 pontos, cinco à frente do FUS Rabat. O Montada Derb Sultan tem 13 pontos em cinco jogos na tabela da federação, que ainda não inclui a vitória de 39 a 18 sobre o MC Oujda num jogo adiado, disputado no domingo (13).",
        "Na Argélia, o TS Sétif e o MC Alger venceram os três primeiros jogos da Excellence feminina e dividem a liderança com 6 pontos. O CS Mouloud-Mammeri e o HC Mila têm 5. A 4ª rodada começa nesta sexta-feira (18).",
        "As tabelas completas, os resultados e os próximos jogos estão nas páginas de cada campeonato, na seção de handebol."
      ],
      fr: [
        "En Tunisie, l'Espérance de Tunis a gagné ses 14 matchs de Division Élite et compte 42 points, avec une différence de buts de +158. Lors de la 14e journée, vendredi 11 décembre, elle a battu l'EM Mahdia 29-22. Le BS Béni Khiar est deuxième avec 35 points, devant le Club Africain et l'Étoile du Sahel, 34 points chacun. Dans le championnat tunisien, la victoire vaut 3 points, le nul 2 et la défaite 1.",
        "La 15e journée se joue ce vendredi 18 décembre. Le Club Africain se déplace à l'AS Hammamet, qui s'est imposée 26-23 chez le CS Sakiet Ezzit lors de la journée précédente.",
        "Au Maroc, l'AS FAR a gagné ses six matchs de Division Excellence et mène avec 18 points, cinq de plus que le FUS Rabat. Le Montada Derb Sultan a 13 points en cinq matchs au classement de la fédération, qui n'inclut pas encore sa victoire 39-18 contre le MC Oujda dans un match en retard joué dimanche 13 décembre.",
        "En Algérie, le TS Sétif et le MC Alger ont gagné leurs trois premiers matchs de l'Excellence dames et partagent la tête avec 6 points. Le CS Mouloud-Mammeri et le HC Mila en ont 5. La 4e journée commence ce vendredi 18 décembre.",
        "Les classements complets, les résultats et les prochains matchs sont sur la page de chaque championnat, dans la rubrique handball."
      ],
      en: [
        "In Tunisia, Espérance de Tunis have won all 14 Division Élite games and have 42 points, with a goal difference of +158. In round 14, on Friday 11 December, they beat EM Mahdia 29-22. BS Béni Khiar are second on 35 points, ahead of Club Africain and Étoile du Sahel on 34. In the Tunisian league a win is worth 3 points, a draw 2 and a defeat 1.",
        "Round 15 is this Friday, 18 December. Club Africain visit AS Hammamet, who won 26-23 away to CS Sakiet Ezzit last time out.",
        "In Morocco, AS FAR have won all six Division Excellence games and lead on 18 points, five clear of FUS Rabat. Montada Derb Sultan have 13 points from five games in the federation table, which does not yet include their 39-18 win over MC Oujda in a rescheduled game played on Sunday 13 December.",
        "In Algeria, TS Sétif and MC Alger have won their first three games in the women's Excellence and share the lead on 6 points. CS Mouloud-Mammeri and HC Mila have 5. Round 4 starts this Friday, 18 December.",
        "Full tables, results and upcoming fixtures are on each league's page in the handball section."
      ],
      ar: [
        "في تونس، فاز الترجي الرياضي التونسي بمبارياته الأربع عشرة في القسم الوطني الممتاز ويملك 42 نقطة بفارق أهداف +158. وفي الجولة الرابعة عشرة، يوم الجمعة 11 ديسمبر، تغلب على المكارم بالمهدية 29-22. ويحل البعث الرياضي ببني خيار ثانيًا بـ35 نقطة، أمام النادي الإفريقي والنجم الرياضي الساحلي بـ34 نقطة لكل منهما. وفي الدوري التونسي يمنح الفوز 3 نقاط والتعادل نقطتين والخسارة نقطة.",
        "تقام الجولة الخامسة عشرة يوم الجمعة 18 ديسمبر، ويحل النادي الإفريقي ضيفًا على الجمعية الرياضية بالحمامات التي فازت على النادي الرياضي بساقية الزيت 26-23 خارج أرضها في الجولة الماضية.",
        "وفي المغرب، فاز الجيش الملكي بمبارياته الست في قسم الممتاز ويتصدر بـ18 نقطة، بفارق خمس نقاط عن الفتح الرباطي. ويملك منتدى درب السلطان 13 نقطة من خمس مباريات في ترتيب الجامعة، الذي لا يشمل بعد فوزه على المولودية الوجدية 39-18 في مباراة مؤجلة لُعبت يوم الأحد 13 ديسمبر.",
        "وفي الجزائر، فاز تي إس سطيف ومولودية الجزائر بمبارياتهما الثلاث الأولى في القسم الممتاز للسيدات ويتقاسمان الصدارة بـ6 نقاط، ولكل من النادي الرياضي مولود معمري ونادي ميلة 5 نقاط. وتنطلق الجولة الرابعة يوم الجمعة 18 ديسمبر.",
        "الترتيب الكامل والنتائج والمباريات المقبلة في صفحة كل بطولة ضمن قسم كرة اليد."
      ]
    },
    sources: [
      ["Tunisie Foot (14ª rodada)", "https://www.kawarji.com/actu-104591-handball-resultats-de-la-14eme-journee.html"],
      ["Sofascore (Tunísia)", "https://www.sofascore.com/tournament/handball/tunisia/lnhb-division-elite/34425"],
      ["FRMH (Marrocos)", "https://frmhandball.com/competitions.php"],
      ["Sofascore (Marrocos)", "https://www.sofascore.com/tournament/handball/morocco/division-excellence/31454"],
      ["Planète Sport (Argélia)", "https://planetesport.dz/3e-journee-du-championnat-excellence-dames-le-tss-et-le-mca-confirment-leur-statut-de-leader/"],
      ["Sofascore (Argélia)", "https://www.sofascore.com/tournament/handball/algeria/division-excellence-a-women/34316"]
    ]
  },
  {
    slug: "congo-ligue-1-agrima-otoho-talangai-cheminots-lideram", foco: ["CGO"], cat: "ligas", paises: ["CGO"], tags: ["ligas"], date: "2026-12-11T22:00",
    cover: { big: "18", cx: "70%", small: { pt: "clubes na Ligue 1 Agrima do Congo", fr: "clubs en Ligue 1 Agrima du Congo", en: "clubs in Congo's Ligue 1 Agrima", ar: "ناديًا في الدوري الأول أغريما بالكونغو" } },
    title: { pt: "Ligue 1 Agrima: Otohô e JS Talangaï lideram a Zona A, e o Cheminots, a Zona B", fr: "Ligue 1 Agrima : l'AS Otohô et la JS Talangaï en tête de la zone A, les Cheminots dans la zone B", en: "Ligue 1 Agrima: Otohô and JS Talangaï lead Zone A, Cheminots top Zone B", ar: "الدوري الأول أغريما: أوتوهو وجي إس تالانغاي في صدارة المنطقة أ، وشيمينو في صدارة المنطقة ب" },
    lead: { pt: "O campeonato do Congo mudou de nome e de formato: começa em duas zonas e termina num play-off pelo título. Depois de três rodadas, AS Otohô e JS Talangaï têm 7 pontos.", fr: "Le championnat du Congo change de nom et de formule : il commence en deux zones et se termine par un play-off pour le titre. Après trois journées, l'AS Otohô et la JS Talangaï comptent 7 points.", en: "Congo's league has a new name and a new format: it starts in two zones and ends with a title play-off. After three rounds, AS Otohô and JS Talangaï have 7 points.", ar: "غيّر دوري الكونغو اسمه ونظامه: يبدأ في منطقتين وينتهي بملحق على اللقب. وبعد ثلاث جولات يملك أوتوهو وجي إس تالانغاي 7 نقاط لكل منهما." },
    body: {
      pt: [
        "O Championnat National de Ligue 1 do Congo agora se chama Ligue 1 Agrima. Segundo a FECOFOOT, a primeira fase é dividida em duas zonas: a Zona A, em Brazzaville, com 12 clubes, e a Zona B, em Pointe-Noire e Dolisie, com 6. Os 6 primeiros da Zona A e os 3 primeiros da Zona B disputam depois o play-off do título, em turno único, e o campeão representa o país na Liga dos Campeões da CAF. O último de cada zona cai para a Ligue 2.",
        "Na tabela da FECOFOOT após a 3ª rodada, AS Otohô e JS Talangaï lideram a Zona A com 7 pontos, o Otohô à frente pelo saldo de gols. O FC Kondzo tem 6, e o CARA, 5. Na Zona B, o AS Cheminots lidera com 6 pontos, um a mais que o FC Nathaly's.",
        "Na 2ª rodada, o AS Red Stars fez 4 a 1 no Racing Club de Brazzaville, o FC Kondzo venceu o AS Bana Nouvelle Génération por 3 a 1 fora de casa, e o Inter Club empatou com o AS Otohô por 1 a 1. A tabela completa, os resultados e os próximos jogos estão na página do campeonato."
      ],
      fr: [
        "Le Championnat national de Ligue 1 du Congo s'appelle désormais Ligue 1 Agrima. Selon la FECOFOOT, la première phase se joue en deux zones : la zone A, à Brazzaville, avec 12 clubs, et la zone B, à Pointe-Noire et Dolisie, avec 6. Les 6 premiers de la zone A et les 3 premiers de la zone B disputent ensuite le play-off pour le titre, en matchs aller simple, et le champion représente le pays en Ligue des champions de la CAF. Le dernier de chaque zone descend en Ligue 2.",
        "Au classement de la FECOFOOT après la 3e journée, l'AS Otohô et la JS Talangaï mènent la zone A avec 7 points, l'Otohô devant à la différence de buts. Le FC Kondzo a 6 points et le CARA 5. Dans la zone B, l'AS Cheminots est en tête avec 6 points, un de plus que le FC Nathaly's.",
        "Lors de la 2e journée, l'AS Red Stars a battu le Racing Club de Brazzaville 4-1, le FC Kondzo s'est imposé 3-1 chez l'AS Bana Nouvelle Génération, et l'Inter Club a fait match nul 1-1 avec l'AS Otohô. Le classement complet, les résultats et les prochains matchs sont sur la page du championnat."
      ],
      en: [
        "Congo's Championnat National de Ligue 1 is now called Ligue 1 Agrima. According to FECOFOOT, the first phase is split into two zones: Zone A, in Brazzaville, with 12 clubs, and Zone B, in Pointe-Noire and Dolisie, with 6. The top 6 of Zone A and the top 3 of Zone B then play a single round-robin title play-off, and the champion represents the country in the CAF Champions League. The bottom club of each zone goes down to Ligue 2.",
        "In the FECOFOOT table after round 3, AS Otohô and JS Talangaï lead Zone A on 7 points, with Otohô ahead on goal difference. FC Kondzo have 6 and CARA 5. In Zone B, AS Cheminots lead on 6 points, one more than FC Nathaly's.",
        "In round 2, AS Red Stars beat Racing Club de Brazzaville 4-1, FC Kondzo won 3-1 away to AS Bana Nouvelle Génération, and Inter Club drew 1-1 with AS Otohô. The full table, results and upcoming fixtures are on the league page."
      ],
      ar: [
        "أصبح اسم الدوري الوطني الأول في الكونغو الدوري الأول أغريما. وبحسب الاتحاد الكونغولي لكرة القدم، تُلعب المرحلة الأولى في منطقتين: المنطقة أ في برازافيل وتضم 12 ناديًا، والمنطقة ب في بوانت نوار ودوليزي وتضم 6 أندية. ثم تخوض الأندية الستة الأولى في المنطقة أ والثلاثة الأولى في المنطقة ب ملحق اللقب من دور واحد، ويمثل البطل البلاد في دوري أبطال أفريقيا. ويهبط صاحب المركز الأخير في كل منطقة إلى الدرجة الثانية.",
        "وفي ترتيب الاتحاد بعد الجولة الثالثة، يتصدر أوتوهو وجي إس تالانغاي المنطقة أ بـ7 نقاط لكل منهما، مع تقدم أوتوهو بفارق الأهداف. ويملك كوندزو 6 نقاط وكارا 5. وفي المنطقة ب يتصدر شيمينو بـ6 نقاط، بفارق نقطة عن ناتالي.",
        "وفي الجولة الثانية فاز ريد ستارز على راسينغ كلوب برازافيل 4-1، وفاز كوندزو على بانا نوفيل جينيراسيون 3-1 خارج أرضه، وتعادل إنتر كلوب مع أوتوهو 1-1. والترتيب الكامل والنتائج والمباريات المقبلة في صفحة الدوري."
      ]
    },
    sources: [
      ["FECOFOOT (formato)", "https://fecofoot.cg/2026/12/10/ligue-1-agrima-comprendre-le-format-du-championnat/"],
      ["FECOFOOT (classificação e resultados)", "https://fecofoot.cg/championnat-national-l1/"]
    ]
  },
  {
    slug: "ligas-nacionais-pyramids-sundowns-lideram", foco: [], cat: "ligas", paises: ["EGY", "RSA", "MAR", "CMR", "CIV", "COD"], tags: ["ligas"], date: "2026-12-11T18:00",
    cover: { big: "10/10", cx: "70%", small: { pt: "Pyramids · Premier League do Egito", fr: "Pyramids · Premier League égyptienne", en: "Pyramids · Egyptian Premier League", ar: "بيراميدز · الدوري المصري الممتاز" } },
    title: { pt: "Pyramids vence os dez jogos no Egito, e Sundowns lidera na África do Sul", fr: "Le Pyramids gagne ses dix matchs en Égypte, Sundowns mène en Afrique du Sud", en: "Pyramids win all ten games in Egypt as Sundowns lead in South Africa", ar: "بيراميدز يفوز بمبارياته العشر في مصر، وصن داونز يتصدر في جنوب أفريقيا" },
    lead: { pt: "Como estão os seis campeonatos nacionais que o site acompanha rodada a rodada: Egito, África do Sul, Marrocos, Camarões, Costa do Marfim e RD Congo.", fr: "Le point sur les six championnats nationaux que le site suit journée après journée : Égypte, Afrique du Sud, Maroc, Cameroun, Côte d'Ivoire et RD Congo.", en: "Where the six domestic leagues we follow round by round stand: Egypt, South Africa, Morocco, Cameroon, Côte d'Ivoire and DR Congo.", ar: "أين تقف الدوريات الوطنية الست التي يتابعها الموقع جولة بجولة: مصر وجنوب أفريقيا والمغرب والكاميرون وكوت ديفوار والكونغو الديمقراطية." },
    body: {
      pt: [
        "No Egito, o Pyramids venceu os dez jogos que disputou e soma 30 pontos, sete à frente de Al Ahly e Zamalek, que têm 23 cada. O último a cair foi o Petrojet, por 2 a 0, nesta quinta-feira (10).",
        "Na África do Sul, o Mamelodi Sundowns lidera com 32 pontos em 12 jogos, invicto. O Orlando Pirates, também invicto, tem 28 pontos e dois jogos a menos, e o AmaZulu é o terceiro, com 26.",
        "No Marrocos, o CODM Meknès lidera a Botola Pro com 17 pontos, um à frente do KAC Marrakech. O Wydad e o Ittihad Tanger têm 14. Em Camarões, o Unisport Bafang é o líder da Elite One, com 18 pontos; na Costa do Marfim, o Stade d'Abidjan, único invicto, lidera com 14.",
        "Na RD Congo, a Linafoot tem dois grupos: o Saint-Éloi Lupopo lidera o Grupo A com 18 pontos, e o Ufalya Simba, o Grupo B com 19. O TP Mazembe jogou só cinco vezes e não perdeu. As tabelas completas estão na página de cada campeonato."
      ],
      fr: [
        "En Égypte, le Pyramids a remporté ses dix matchs et compte 30 points, sept de plus qu'Al Ahly et le Zamalek, à 23 chacun. Dernière victime : Petrojet, battu 2-0 ce jeudi 10 décembre.",
        "En Afrique du Sud, Mamelodi Sundowns mène avec 32 points en 12 matchs, sans défaite. Les Orlando Pirates, également invaincus, ont 28 points et deux matchs de moins, et AmaZulu est troisième avec 26 points.",
        "Au Maroc, le CODM Meknès mène la Botola Pro avec 17 points, un de plus que le KAC Marrakech. Le Wydad et l'Ittihad Tanger en ont 14. Au Cameroun, l'Unisport Bafang est en tête de l'Elite One avec 18 points ; en Côte d'Ivoire, le Stade d'Abidjan, seul invaincu, mène avec 14 points.",
        "En RD Congo, la Linafoot compte deux groupes : Saint-Éloi Lupopo mène le groupe A avec 18 points, et Ufalya Simba le groupe B avec 19. Le TP Mazembe n'a joué que cinq fois, sans perdre. Les classements complets sont sur la page de chaque championnat."
      ],
      en: [
        "In Egypt, Pyramids have won all ten of their games and have 30 points, seven ahead of Al Ahly and Zamalek on 23 each. Their latest victims were Petrojet, beaten 2-0 on Thursday (10 December).",
        "In South Africa, Mamelodi Sundowns lead on 32 points from 12 games, unbeaten. Orlando Pirates, also unbeaten, have 28 points with two games in hand, and AmaZulu are third on 26.",
        "In Morocco, CODM Meknès lead the Botola Pro on 17 points, one ahead of KAC Marrakech. Wydad and Ittihad Tanger have 14. In Cameroon, Unisport Bafang top the Elite One on 18 points; in Côte d'Ivoire, Stade d'Abidjan, the only unbeaten side, lead on 14.",
        "In DR Congo, the Linafoot is split into two groups: Saint-Éloi Lupopo lead Group A on 18 points and Ufalya Simba lead Group B on 19. TP Mazembe have played only five times and are unbeaten. Full tables are on each league's page."
      ],
      ar: [
        "في مصر فاز بيراميدز في مبارياته العشر ورصيده 30 نقطة، بفارق سبع نقاط عن الأهلي والزمالك اللذين يملك كل منهما 23 نقطة. وكان بتروجت آخر ضحاياه بهزيمته 2-0 يوم الخميس 10 ديسمبر.",
        "وفي جنوب أفريقيا يتصدر ماميلودي صن داونز بـ32 نقطة من 12 مباراة دون هزيمة. ويملك أورلاندو بايرتس، الذي لم يخسر أيضاً، 28 نقطة مع مباراتين أقل، ويحل أمازولو ثالثاً بـ26 نقطة.",
        "وفي المغرب يتصدر النادي المكناسي البطولة الاحترافية بـ17 نقطة، بفارق نقطة عن الكوكب المراكشي، فيما يملك الوداد واتحاد طنجة 14 نقطة. وفي الكاميرون يتصدر يونيسبور بافانغ الدوري الممتاز بـ18 نقطة، وفي كوت ديفوار يتصدر ستاد أبيدجان، الفريق الوحيد الذي لم يخسر، بـ14 نقطة.",
        "وفي الكونغو الديمقراطية ينقسم الدوري إلى مجموعتين: يتصدر سان إيلوا لوبوبو المجموعة A بـ18 نقطة، ويتصدر أوفاليا سيمبا المجموعة B بـ19 نقطة. ولم يلعب تي بي مازيمبي سوى خمس مباريات دون هزيمة. والجداول الكاملة في صفحة كل دوري."
      ]
    },
    sources: [
      ["FotMob (Egito)", "https://www.fotmob.com/leagues/519/table/premier-league"],
      ["FotMob (África do Sul)", "https://www.fotmob.com/leagues/537/table/premier-soccer-league"],
      ["FotMob (Marrocos)", "https://www.fotmob.com/leagues/530/table/botola-pro"],
      ["Flashscore (Camarões)", "https://www.flashscore.com/football/cameroon/elite-one/standings/"],
      ["Flashscore (Costa do Marfim)", "https://www.flashscore.com/football/ivory-coast/ligue-1/standings/"],
      ["Flashscore (RD Congo)", "https://www.flashscore.com/football/dr-congo/ligue-1/standings/"]
    ]
  },
  {
    slug: "champions-caf-segunda-rodada-zamalek-pyramids-esperance", foco: [], cat: "cl", paises: ["EGY", "TUN", "MAR"], tags: ["cl"], date: "2026-12-06T23:00",
    cover: { big: "6", cx: "70%", small: { pt: "Pontos de Zamalek, Pyramids e Espérance", fr: "Points du Zamalek, du Pyramids et de l'Espérance", en: "Points for Zamalek, Pyramids and Espérance", ar: "نقاط الزمالك وبيراميدز والترجي" } },
    title: { pt: "Zamalek, Pyramids e Espérance vencem as duas primeiras rodadas da Liga dos Campeões", fr: "Le Zamalek, le Pyramids et l'Espérance gagnent leurs deux premiers matchs en Ligue des champions", en: "Zamalek, Pyramids and Espérance win their first two Champions League games", ar: "الزمالك وبيراميدز والترجي يفوزون في أول جولتين من دوري الأبطال" },
    lead: { pt: "Os três lideram seus grupos com 6 pontos. No Grupo C, o RS Berkane está na frente com 4, depois de empatar com o Orlando Pirates fora de casa.", fr: "Les trois mènent leur groupe avec 6 points. Dans le groupe C, la RS Berkane est en tête avec 4 points après son nul chez les Orlando Pirates.", en: "All three lead their groups on 6 points. In Group C, RS Berkane top the table on 4 after a draw away to Orlando Pirates.", ar: "يتصدر الثلاثة مجموعاتهم بست نقاط. وفي المجموعة C تتصدر نهضة بركان بأربع نقاط بعد تعادلها مع أورلاندو بايرتس." },
    body: {
      pt: [
        "O Zamalek venceu o Club Africain por 1 a 0 na estreia, em 28 de novembro, e repetiu o placar fora de casa contra o MC Alger, na sexta-feira (4). O Club Africain se recuperou batendo o Young Africans por 1 a 0, e tem 3 pontos, os mesmos do MC Alger. O time tanzaniano perdeu os dois jogos.",
        "No Grupo D, o Pyramids fez 2 a 0 no Maghreb Fès em casa e 3 a 0 no Horoya fora, sem sofrer gols. Al Hilal, Maghreb Fès e Horoya ainda não venceram. No Grupo A, a Espérance bateu o Wiliete por 3 a 0 em casa e o Nouadhibou por 3 a 1 fora. O Petro de Luanda é o segundo, com 4 pontos.",
        "O Grupo C é o mais equilibrado. O RS Berkane goleou o Colombe por 4 a 1 e empatou sem gols com o Orlando Pirates, fora de casa. O Pirates e o Simba têm 2 pontos cada, depois de empatarem por 2 a 2 entre si na 1ª rodada, e o Colombe tem 1.",
        "A 3ª rodada vai de 18 a 20 de dezembro, com Espérance × Petro de Luanda, Zamalek × Young Africans e RS Berkane × Simba. Os dois primeiros de cada grupo vão às quartas de final."
      ],
      fr: [
        "Le Zamalek a battu le Club Africain 1-0 en ouverture, le 28 novembre, puis s'est imposé sur le même score chez le MC Alger vendredi 4 décembre. Le Club Africain s'est relancé en battant les Young Africans 1-0 et compte 3 points, autant que le MC Alger. Le club tanzanien a perdu ses deux matchs.",
        "Dans le groupe D, le Pyramids a battu le Maghreb de Fès 2-0 à domicile puis Horoya 3-0 à l'extérieur, sans encaisser de but. Al Hilal, le Maghreb de Fès et Horoya n'ont pas encore gagné. Dans le groupe A, l'Espérance a battu Wiliete 3-0 à domicile et Nouadhibou 3-1 à l'extérieur. Petro de Luanda est deuxième avec 4 points.",
        "Le groupe C est le plus serré. La RS Berkane a battu Colombe 4-1 puis a fait 0-0 chez les Orlando Pirates. Les Pirates et Simba ont 2 points chacun après leur nul 2-2 lors de la 1re journée, et Colombe a 1 point.",
        "La 3e journée a lieu du 18 au 20 décembre, avec Espérance-Petro de Luanda, Zamalek-Young Africans et RS Berkane-Simba. Les deux premiers de chaque groupe vont en quarts de finale."
      ],
      en: [
        "Zamalek beat Club Africain 1-0 on opening day, 28 November, and won by the same score away to MC Alger on Friday (4 December). Club Africain bounced back by beating Young Africans 1-0 and have 3 points, level with MC Alger. The Tanzanian side have lost both games.",
        "In Group D, Pyramids beat Maghreb Fès 2-0 at home and Horoya 3-0 away without conceding. Al Hilal, Maghreb Fès and Horoya are still without a win. In Group A, Espérance beat Wiliete 3-0 at home and Nouadhibou 3-1 away. Petro de Luanda are second on 4 points.",
        "Group C is the tightest. RS Berkane beat Colombe 4-1 and drew 0-0 with Orlando Pirates. Pirates and Simba have 2 points each after their 2-2 draw on matchday 1, and Colombe have 1.",
        "Matchday 3 runs from 18 to 20 December, with Espérance v Petro de Luanda, Zamalek v Young Africans and RS Berkane v Simba. The top two in each group reach the quarter-finals."
      ],
      ar: [
        "فاز الزمالك على النادي الأفريقي 1-0 في الجولة الأولى يوم 28 نوفمبر، ثم فاز بالنتيجة نفسها على مولودية الجزائر خارج أرضه يوم الجمعة 4 ديسمبر. واستعاد النادي الأفريقي توازنه بالفوز على يانغ أفريكانز 1-0 ورصيده 3 نقاط، مثل مولودية الجزائر، فيما خسر الفريق التنزاني مباراتيه.",
        "وفي المجموعة D فاز بيراميدز على المغرب الفاسي 2-0 على أرضه ثم على حوريا 3-0 خارج أرضه دون أن تهتز شباكه، ولم يحقق الهلال والمغرب الفاسي وحوريا أي فوز بعد. وفي المجموعة A فاز الترجي على ويليتي 3-0 على أرضه وعلى نواذيبو 3-1 خارج أرضه، ويحل بترو دي لواندا ثانياً بأربع نقاط.",
        "والمجموعة C هي الأكثر توازناً: فازت نهضة بركان على كولومب 4-1 ثم تعادلت سلبياً مع أورلاندو بايرتس. ويملك بايرتس وسيمبا نقطتين لكل منهما بعد تعادلهما 2-2 في الجولة الأولى، ولكولومب نقطة واحدة.",
        "وتقام الجولة الثالثة من 18 إلى 20 ديسمبر، ومن أبرز مبارياتها الترجي وبترو دي لواندا، والزمالك ويانغ أفريكانز، ونهضة بركان وسيمبا. ويتأهل الأول والثاني من كل مجموعة إلى ربع النهائي."
      ]
    },
    sources: [
      ["FotMob", "https://www.fotmob.com/leagues/526/table/caf-champions-league"],
      ["Nigfooty", "https://www.nigfooty.com/2026/12/caf-champions-league-matchday-2-results.html"],
      ["Sofascore", "https://www.sofascore.com/football/tournament/africa/caf-champions-league/1054"]
    ]
  },
  {
    slug: "copa-confederacoes-al-ahly-100-por-cento-as-far-perde", foco: [], cat: "cc", paises: ["EGY", "MAR", "LBA", "ALG", "TUN"], tags: ["cc"], date: "2026-12-06T22:00",
    cover: { big: "6–0", cx: "70%", small: { pt: "Gols do Al Ahly em dois jogos · Copa das Confederações", fr: "Buts d'Al Ahly en deux matchs · Coupe de la Confédération", en: "Al Ahly's goals in two games · Confederation Cup", ar: "أهداف الأهلي في مباراتين · كأس الكونفدرالية" } },
    title: { pt: "Al Ahly soma 6 pontos sem sofrer gol, e o AS FAR perde para o Al Ahli Tripoli", fr: "Al Ahly compte 6 points sans encaisser, l'AS FAR battue par Al Ahli Tripoli", en: "Al Ahly take 6 points without conceding as AS FAR lose to Al Ahli Tripoli", ar: "الأهلي يجمع 6 نقاط دون أن تهتز شباكه، والجيش الملكي يخسر أمام أهلي طرابلس" },
    lead: { pt: "O Raja tem só 1 ponto no Grupo A, e o CR Belouizdad estreou com derrota por 4 a 0 depois de garantir a última vaga do Grupo C.", fr: "Le Raja n'a qu'un point dans le groupe A, et le CR Belouizdad a débuté par une défaite 4-0 après avoir décroché la dernière place du groupe C.", en: "Raja have just 1 point in Group A, and CR Belouizdad opened with a 4-0 defeat after securing the last place in Group C.", ar: "لا يملك الرجاء سوى نقطة واحدة في المجموعة A، وبدأ شباب بلوزداد بهزيمة 4-0 بعد حصوله على المقعد الأخير في المجموعة C." },
    body: {
      pt: [
        "No Grupo A da Copa das Confederações, o Al Ahly goleou o Primeiro de Agosto por 4 a 0 em casa e venceu o ASKO Kara por 2 a 0 fora. O Raja empatou sem gols com o ASKO Kara em casa e perdeu por 2 a 1 para o Primeiro de Agosto fora de casa. O Al Ahly recebe o Raja em 20 de dezembro.",
        "No Grupo B, o AS FAR estreou com vitória por 3 a 1 sobre o Durban City, mas perdeu por 2 a 0 para o Al Ahli Tripoli, que lidera com 6 pontos. O Azam, da Tanzânia, perdeu em casa para os líbios e venceu o Durban City fora, e tem 3 pontos, como o AS FAR.",
        "O CR Belouizdad ficou com a última vaga do Grupo C ao vencer o AS Douanes por 6 a 0 no jogo de volta, em 1º de dezembro, depois do 0 a 0 na ida. Na estreia, perdeu por 4 a 0 para o Singida Black Stars, fora de casa. O jogo contra o Red Arrows, atrasado da 1ª rodada, está marcado para este sábado (12).",
        "No Grupo D, CS Sfaxien e USM Alger venceram os dois jogos e têm 6 pontos. Os dois se enfrentam na 3ª rodada."
      ],
      fr: [
        "Dans le groupe A de la Coupe de la Confédération, Al Ahly a battu Primeiro de Agosto 4-0 à domicile puis l'ASKO Kara 2-0 à l'extérieur. Le Raja a fait 0-0 à domicile contre l'ASKO Kara avant de s'incliner 2-1 chez Primeiro de Agosto. Al Ahly reçoit le Raja le 20 décembre.",
        "Dans le groupe B, l'AS FAR a démarré par une victoire 3-1 contre Durban City, mais s'est inclinée 2-0 face à Al Ahli Tripoli, en tête avec 6 points. Azam (Tanzanie) a perdu à domicile contre les Libyens puis a gagné à Durban et compte 3 points, comme l'AS FAR.",
        "Le CR Belouizdad a pris la dernière place du groupe C en battant l'AS Douanes 6-0 au match retour, le 1er décembre, après le 0-0 de l'aller. Pour son entrée, il a perdu 4-0 chez Singida Black Stars. Son match contre Red Arrows, en retard de la 1re journée, est prévu ce samedi 12 décembre.",
        "Dans le groupe D, le CS Sfaxien et l'USM Alger ont gagné leurs deux matchs et comptent 6 points. Ils s'affrontent lors de la 3e journée."
      ],
      en: [
        "In Confederation Cup Group A, Al Ahly beat Primeiro de Agosto 4-0 at home and ASKO Kara 2-0 away. Raja drew 0-0 at home to ASKO Kara and lost 2-1 away to Primeiro de Agosto. Al Ahly host Raja on 20 December.",
        "In Group B, AS FAR opened with a 3-1 win over Durban City but lost 2-0 to Al Ahli Tripoli, who lead on 6 points. Tanzania's Azam lost at home to the Libyans and won away at Durban City, and have 3 points, like AS FAR.",
        "CR Belouizdad took the last place in Group C by beating AS Douanes 6-0 in the second leg on 1 December, after a 0-0 first leg. On their debut they lost 4-0 away to Singida Black Stars. Their catch-up game against Red Arrows from matchday 1 is set for Saturday (12 December).",
        "In Group D, CS Sfaxien and USM Alger have won both games and have 6 points. They meet on matchday 3."
      ],
      ar: [
        "في المجموعة A من كأس الكونفدرالية فاز الأهلي على بريميرو دي أغوستو 4-0 على أرضه وعلى أسكو كارا 2-0 خارج أرضه. وتعادل الرجاء سلبياً على أرضه مع أسكو كارا ثم خسر 2-1 أمام بريميرو دي أغوستو خارج أرضه. ويستقبل الأهلي الرجاء يوم 20 ديسمبر.",
        "وفي المجموعة B بدأ الجيش الملكي بالفوز 3-1 على ديربان سيتي، لكنه خسر 2-0 أمام أهلي طرابلس الذي يتصدر بست نقاط. وخسر عزام التنزاني على أرضه أمام الفريق الليبي ثم فاز خارج أرضه على ديربان سيتي، ورصيده 3 نقاط مثل الجيش الملكي.",
        "وحصل شباب بلوزداد على المقعد الأخير في المجموعة C بفوزه على الجمارك 6-0 في مباراة الإياب يوم 1 ديسمبر بعد التعادل 0-0 ذهاباً. وخسر في أول مبارياته 4-0 أمام سينغيدا بلاك ستارز خارج أرضه. ومباراته المؤجلة من الجولة الأولى أمام ريد أروز مقررة يوم السبت 12 ديسمبر.",
        "وفي المجموعة D فاز النادي الرياضي الصفاقسي واتحاد العاصمة في مباراتيهما ولكل منهما 6 نقاط، ويلتقيان في الجولة الثالثة."
      ]
    },
    sources: [
      ["FotMob", "https://www.fotmob.com/leagues/9468/table/caf-confed-cup"],
      ["AfricaSoccer", "https://africasoccer.com/2026-27-caf-confederation-cup-fixtures-results/"],
      ["Morocco World News", "https://www.moroccoworldnews.com/2026/12/349712/caf-confederation-cup-2026-as-far-fall-2-0-to-al-ahli-tripoli/"],
      ["Nigfooty", "https://www.nigfooty.com/2026/12/caf-confederation-cup-matchday-2.html"]
    ]
  },
  {
    slug: "premios-caf-2026-hakimi-chawinga", foco: ["MAR/masc", "MWI/fem"], genero: "misto", cat: "sel", paises: ["MAR", "MWI", "RSA", "CMR"], tags: ["sel", "fem"], date: "2026-12-02T22:00",
    cover: { big: "2", cx: "70%", small: { pt: "Prêmios seguidos de Hakimi · Lagos", fr: "Trophées consécutifs pour Hakimi · Lagos", en: "Hakimi's back-to-back awards · Lagos", ar: "جائزتان متتاليتان لحكيمي · لاغوس" } },
    title: { pt: "Hakimi e Chawinga são os melhores jogadores da África em 2026", fr: "Hakimi et Chawinga élus meilleurs joueurs africains de 2026", en: "Hakimi and Chawinga named African Players of the Year 2026", ar: "حكيمي وتشاوينغا أفضل لاعبين في أفريقيا لعام 2026" },
    lead: { pt: "O marroquino ganhou pelo segundo ano seguido, e a malauiana ganhou o prêmio feminino. O Marrocos levou o prêmio de seleção do ano, e Camarões, o de seleção feminina.", fr: "Le Marocain l'emporte pour la deuxième année de suite, et la Malawite est sacrée chez les femmes. Le Maroc est élu sélection de l'année, le Cameroun sélection féminine.", en: "The Moroccan won for the second year running and the Malawian took the women's award. Morocco were named national team of the year and Cameroon women's national team.", ar: "فاز المغربي للعام الثاني على التوالي، وتوجت المالاوية بجائزة السيدات. واختير المغرب منتخب العام، والكاميرون منتخب العام للسيدات." },
    body: {
      pt: [
        "A CAF entregou seus prêmios de 2026 na quarta-feira (2), em Lagos, na Nigéria. Achraf Hakimi, do Marrocos e do Paris Saint-Germain, foi eleito o melhor jogador africano pela segunda vez seguida. Entre as mulheres, a vencedora foi Temwa Chawinga, do Malawi e do Kansas City Current, artilheira da CAN Feminina de 2026 com cinco gols.",
        "O Marrocos ganhou ainda os prêmios de seleção masculina do ano, de melhor goleiro, com Yassine Bounou, e de melhor técnico, com Mohamed Ouahbi. Camarões foi escolhido seleção feminina do ano, e o prêmio de técnico do ano no futebol feminino ficou com Valentine Nguélé, também de Camarões.",
        "Teboho Mokoena, do Mamelodi Sundowns, ganhou como melhor jogador de clubes africanos e fez o gol do ano. O Sundowns foi eleito o clube do ano, e o AS FAR, o clube feminino. Ghizlane Chebbak, do AS FAR, foi a melhor jogadora de clubes africanos.",
        "Os prêmios de jovens ficaram com o marfinense Yan Diomande, do Real Madrid, e com a camaronesa Maeva Nyadjou. O senegalês Sadio Mané recebeu o Prêmio do Presidente da CAF."
      ],
      fr: [
        "La CAF a remis ses trophées 2026 mercredi 2 décembre à Lagos, au Nigeria. Achraf Hakimi (Maroc, Paris Saint-Germain) est élu meilleur joueur africain pour la deuxième année consécutive. Chez les femmes, le trophée revient à Temwa Chawinga (Malawi, Kansas City Current), meilleure buteuse de la CAN féminine 2026 avec cinq buts.",
        "Le Maroc remporte aussi les trophées de sélection masculine de l'année, de meilleur gardien avec Yassine Bounou et de meilleur entraîneur avec Mohamed Ouahbi. Le Cameroun est élu sélection féminine de l'année, et le trophée d'entraîneur de l'année chez les femmes revient à Valentine Nguélé, également camerounaise.",
        "Teboho Mokoena (Mamelodi Sundowns) est sacré meilleur joueur évoluant en Afrique et auteur du but de l'année. Sundowns est élu club de l'année, et l'AS FAR club féminin de l'année. Ghizlane Chebbak (AS FAR) est la meilleure joueuse évoluant en Afrique.",
        "Les trophées de jeunes reviennent à l'Ivoirien Yan Diomande (Real Madrid) et à la Camerounaise Maeva Nyadjou. Le Sénégalais Sadio Mané reçoit le Prix du président de la CAF."
      ],
      en: [
        "CAF handed out its 2026 awards on Wednesday (2 December) in Lagos, Nigeria. Morocco and Paris Saint-Germain's Achraf Hakimi was named African Player of the Year for the second year running. The women's award went to Malawi and Kansas City Current forward Temwa Chawinga, top scorer at the 2026 Women's AFCON with five goals.",
        "Morocco also won men's national team of the year, goalkeeper of the year through Yassine Bounou and coach of the year through Mohamed Ouahbi. Cameroon were named women's national team of the year, and the women's coach of the year award went to Valentine Nguélé, also from Cameroon.",
        "Mamelodi Sundowns' Teboho Mokoena won interclub player of the year and goal of the year. Sundowns were named club of the year and AS FAR women's club of the year. AS FAR's Ghizlane Chebbak was women's interclub player of the year.",
        "The young player awards went to Côte d'Ivoire's Yan Diomande of Real Madrid and Cameroon's Maeva Nyadjou. Senegal's Sadio Mané received the CAF President's Award."
      ],
      ar: [
        "وزع الاتحاد الأفريقي جوائزه لعام 2026 يوم الأربعاء 2 ديسمبر في لاغوس بنيجيريا. واختير المغربي أشرف حكيمي، لاعب باريس سان جيرمان، أفضل لاعب أفريقي للعام الثاني على التوالي. وعند السيدات فازت المالاوية تيموا تشاوينغا، لاعبة كانساس سيتي كارنت وهدافة كأس أمم أفريقيا للسيدات 2026 بخمسة أهداف.",
        "وفاز المغرب أيضاً بجائزة منتخب العام للرجال، وبجائزة أفضل حارس عبر ياسين بونو، وأفضل مدرب عبر محمد وهبي. واختيرت الكاميرون منتخب العام للسيدات، وذهبت جائزة أفضل مدرب في كرة القدم النسائية إلى فالنتين نغيلي من الكاميرون أيضاً.",
        "وفاز تيبوهو موكوينا، لاعب ماميلودي صن داونز، بجائزة أفضل لاعب في الأندية الأفريقية وبجائزة هدف العام، واختير صن داونز نادي العام، والجيش الملكي نادي العام للسيدات. وتوجت غزلان الشباك، لاعبة الجيش الملكي، بجائزة أفضل لاعبة في الأندية الأفريقية.",
        "وذهبت جائزتا اللاعبين الشباب إلى الإيفواري يان ديوماندي، لاعب ريال مدريد، والكاميرونية مايفا نياجو. ونال السنغالي ساديو ماني جائزة رئيس الاتحاد الأفريقي."
      ]
    },
    sources: [
      ["CAF", "https://www.cafonline.com/news/achraf-hakimi-and-temwa-chawinga-crowned-african-players-of-the-year-at-a-star-studded-2026-caf-awards-ceremony-in-lagos/"],
      ["Channels Television", "https://www.channelstv.com/2026/12/02/full-list-hakimi-chawinga-flamingos-among-caf-awards-winners/"],
      ["Graphic Online", "https://www.graphic.com.gh/sports/sports-news/hakimi-chawinga-crowned-african-players-of-the-year-at-2026-caf-awards-in-lagos.html"]
    ]
  },
  {
    slug: "eliminatorias-seis-classificados-togo-goleia-argelia", foco: [], cat: "can", paises: ["MAR", "MLI", "BFA", "BEN", "CMR", "SEN", "TOG", "ALG", "RSA", "KEN", "ANG", "EGY"], tags: ["can", "sel"], date: "2026-11-17T23:30",
    cover: { big: "9", cx: "82%", small: { pt: "Seleções já garantidas na CAN 2027", fr: "Sélections déjà qualifiées pour la CAN 2027", en: "Teams already through to AFCON 2027", ar: "منتخبات ضمنت التأهل لكأس أمم أفريقيا 2027" } },
    title: { pt: "Marrocos, Mali e mais quatro garantem vaga na CAN 2027, e o Togo goleia a Argélia", fr: "Le Maroc, le Mali et quatre autres qualifiés pour la CAN 2027, le Togo corrige l'Algérie", en: "Morocco, Mali and four others book AFCON 2027 places as Togo thrash Algeria", ar: "المغرب ومالي وأربعة منتخبات أخرى تتأهل لكأس أمم أفريقيا 2027، وتوغو يكتسح الجزائر" },
    lead: { pt: "Com as três sedes, nove seleções já estão na fase final. A África do Sul venceu o Quênia em Nairóbi, e Angola passou o Egito no Grupo B.", fr: "Avec les trois pays hôtes, neuf sélections sont déjà qualifiées. L'Afrique du Sud a gagné au Kenya, et l'Angola a dépassé l'Égypte dans le groupe B.", en: "With the three hosts, nine teams are now through. South Africa won in Nairobi and Angola overtook Egypt in Group B.", ar: "مع الدول المستضيفة الثلاث، ضمنت تسعة منتخبات مقعدها في النهائيات. وفازت جنوب أفريقيا في نيروبي، وتجاوزت أنغولا مصر في المجموعة B." },
    body: {
      pt: [
        "Segundo a CAF, a 4ª rodada das eliminatórias, encerrada nesta terça-feira (17), garantiu na CAN 2027 Marrocos, Senegal, Mali, Burkina Faso, Benin e Camarões, que se juntam às sedes Quênia, Tanzânia e Uganda. O Marrocos venceu o Níger por 1 a 0 em Rabat, com gol de Abdellah Ouazzane, e segue com 100% de aproveitamento. O Mali ganhou por 2 a 0 em Kigali, com gols de Modibo Sagnan e Gaoussou Diarra.",
        "Burkina Faso venceu a Mauritânia por 3 a 1 em Nouakchott, resultado que também classificou Benin. Camarões nem jogou: a vitória das Comores por 1 a 0 sobre o Congo, em Brazzaville, garantiu os camaroneses.",
        "A maior surpresa veio do Togo, que goleou a Argélia por 3 a 0 em casa, com dois gols de Thibault Klidjé e um de Kennedy Boateng, todos no primeiro tempo. A Argélia segue líder do Grupo I, com 7 pontos, um à frente do Togo.",
        "Em Nairóbi, Relebohile Mofokeng marcou duas vezes nos 2 a 1 da África do Sul sobre o Quênia, e os sul-africanos voltaram à liderança do Grupo D. No Grupo B, Angola venceu o Sudão do Sul por 1 a 0 em Juba, com gol de Miro, e passou o Egito, que ficou no 0 a 0 com o Malawi. As duas últimas rodadas serão disputadas de 22 a 30 de março de 2027."
      ],
      fr: [
        "Selon la CAF, la 4e journée des éliminatoires, achevée ce mardi 17 novembre, a qualifié pour la CAN 2027 le Maroc, le Sénégal, le Mali, le Burkina Faso, le Bénin et le Cameroun, qui rejoignent les pays hôtes Kenya, Tanzanie et Ouganda. Le Maroc a battu le Niger 1-0 à Rabat grâce à Abdellah Ouazzane et reste invaincu avec quatre victoires. Le Mali s'est imposé 2-0 à Kigali grâce à Modibo Sagnan et Gaoussou Diarra.",
        "Le Burkina Faso a battu la Mauritanie 3-1 à Nouakchott, résultat qui qualifie aussi le Bénin. Le Cameroun n'a même pas joué : la victoire des Comores 1-0 face au Congo, à Brazzaville, lui a offert son billet.",
        "La grande surprise est venue du Togo, vainqueur 3-0 de l'Algérie à domicile, avec un doublé de Thibault Klidjé et un but de Kennedy Boateng, tous en première période. L'Algérie reste en tête du groupe I avec 7 points, un de plus que le Togo.",
        "À Nairobi, Relebohile Mofokeng a marqué deux fois lors de la victoire 2-1 de l'Afrique du Sud sur le Kenya, qui reprend la tête du groupe D. Dans le groupe B, l'Angola a battu le Soudan du Sud 1-0 à Juba grâce à Miro et dépasse l'Égypte, tenue en échec 0-0 par le Malawi. Les deux dernières journées auront lieu du 22 au 30 mars 2027."
      ],
      en: [
        "According to CAF, matchday 4 of qualifying, completed on Tuesday (17 November), sent Morocco, Senegal, Mali, Burkina Faso, Benin and Cameroon to AFCON 2027, joining hosts Kenya, Tanzania and Uganda. Morocco beat Niger 1-0 in Rabat through Abdellah Ouazzane and kept their perfect record. Mali won 2-0 in Kigali with goals from Modibo Sagnan and Gaoussou Diarra.",
        "Burkina Faso beat Mauritania 3-1 in Nouakchott, a result that also sent Benin through. Cameroon did not even play: Comoros' 1-0 win over Congo in Brazzaville sealed their place.",
        "The biggest shock came from Togo, who beat Algeria 3-0 at home with two goals from Thibault Klidjé and one from Kennedy Boateng, all in the first half. Algeria still lead Group I on 7 points, one ahead of Togo.",
        "In Nairobi, Relebohile Mofokeng scored twice as South Africa beat Kenya 2-1 to go back top of Group D. In Group B, Angola beat South Sudan 1-0 in Juba through Miro and moved above Egypt, who were held 0-0 by Malawi. The last two matchdays will be played from 22 to 30 March 2027."
      ],
      ar: [
        "بحسب الاتحاد الأفريقي، حسمت الجولة الرابعة من التصفيات، التي انتهت يوم الثلاثاء 17 نوفمبر، تأهل المغرب والسنغال ومالي وبوركينا فاسو وبنين والكاميرون إلى كأس أمم أفريقيا 2027، لتنضم إلى الدول المستضيفة كينيا وتنزانيا وأوغندا. وفاز المغرب على النيجر 1-0 في الرباط بهدف عبد الله وزان وحافظ على العلامة الكاملة، وفازت مالي 2-0 في كيغالي بهدفي موديبو سانيان وغاوسو ديارا.",
        "وفازت بوركينا فاسو على موريتانيا 3-1 في نواكشوط، وهي نتيجة أهلت بنين أيضاً. ولم تلعب الكاميرون أصلاً، إذ ضمن فوز جزر القمر على الكونغو 1-0 في برازافيل تأهلها.",
        "وجاءت المفاجأة الكبرى من توغو الذي فاز على الجزائر 3-0 على أرضه بهدفين لتيبو كليدجي وهدف لكينيدي بواتينغ، وكلها في الشوط الأول. وتبقى الجزائر في صدارة المجموعة I بـ7 نقاط، بفارق نقطة عن توغو.",
        "وفي نيروبي سجل ريليبوهيلي موفوكينغ هدفين في فوز جنوب أفريقيا على كينيا 2-1، لتعود إلى صدارة المجموعة D. وفي المجموعة B فازت أنغولا على جنوب السودان 1-0 في جوبا بهدف ميرو وتجاوزت مصر التي تعادلت سلبياً مع مالاوي. وتقام الجولتان الأخيرتان من 22 إلى 30 مارس 2027."
      ]
    },
    sources: [
      ["CAF", "https://www.cafonline.com/afcon2025/news/morocco-complete-perfect-streak-burkina-faso-mali-win-to-qualify-benin-and-cameroon-join-the-2027-totalenergies-afcon-pack/"],
      ["AfricaSoccer", "https://africasoccer.com/togo-stun-algeria-as-klidje-double-inspires-3-0-africa-cup-of-nations-qualifying-win/"],
      ["Afreeque", "https://afreeque.com/en/news/south-africa-beat-kenya-2-1-in-afcon-2027-qualifier"],
      ["AfricaSoccer", "https://africasoccer.com/miro-goal-puts-angola-in-command-of-2027-africa-cup-of-nations-qualifying/"],
      ["Swift Sports", "https://swiftsportsug.com/2026/11/morocco-perfect-burkina-faso-and-mali-through-as-afcon-2027-field-grows-to-nine/"]
    ]
  },
  {
    slug: "as-far-tricampea-liga-dos-campeoes-feminina", foco: ["MAR", "RSA"], cat: "fem", paises: ["RSA", "MAR"], tags: ["fem", "clf"], date: "2026-11-15T18:00",
    cover: { big: "3–1", cx: "70%", small: { pt: "AS FAR campeã · Final em Ismailia", fr: "L'AS FAR championne · Finale à Ismaïlia", en: "AS FAR champions · Final in Ismailia", ar: "الجيش الملكي بطلاً · النهائي في الإسماعيلية" } },
    title: { pt: "AS FAR vence o Sundowns e conquista a terceira Liga dos Campeões Feminina", fr: "L'AS FAR bat Sundowns et remporte sa troisième Ligue des champions féminine", en: "AS FAR beat Sundowns to win a third Women's Champions League", ar: "الجيش الملكي يهزم صن داونز ويتوج بلقبه الثالث في دوري أبطال أفريقيا للسيدات" },
    lead: { pt: "Imane Touriss marcou duas vezes nos 3 a 1 em Ismailia, e as marroquinas mantiveram o título africano.", fr: "Imane Touriss a marqué deux fois lors du 3-1 à Ismaïlia, et les Marocaines conservent leur titre africain.", en: "Imane Touriss scored twice in a 3-1 win in Ismailia as the Moroccans kept their African crown.", ar: "سجلت إيمان توريس هدفين في الفوز 3-1 بالإسماعيلية، وحافظت المغربيات على اللقب الأفريقي." },
    body: {
      pt: [
        "O AS FAR venceu o Mamelodi Sundowns por 3 a 1 neste domingo (15), no Estádio do Canal de Suez, em Ismailia, no Egito, e conquistou pela terceira vez a Liga dos Campeões Feminina da CAF. As marroquinas defendiam o título. As sul-africanas, que também tinham duas conquistas, continuam com duas.",
        "Imane Touriss abriu o placar aos 23 minutos, e Refilwe Tholakele empatou para o Sundowns dois minutos depois. Hiba Youssoufi recolocou o AS FAR na frente antes do intervalo, e Touriss fez o terceiro aos 77 minutos.",
        "Com os dois gols da final, Touriss terminou o torneio com quatro e dividiu a artilharia com a ugandense Agnes Nabukenya, da Kawempe Muslim.",
        "A campeã leva US$ 600 mil e uma vaga na segunda fase classificatória da Liga dos Campeões Feminina da FIFA de 2027."
      ],
      fr: [
        "L'AS FAR a battu Mamelodi Sundowns 3-1 ce dimanche 15 novembre au stade du Canal de Suez, à Ismaïlia, en Égypte, et remporte pour la troisième fois la Ligue des champions féminine de la CAF. Les Marocaines défendaient leur titre. Les Sud-Africaines, elles aussi doubles lauréates, en restent à deux sacres.",
        "Imane Touriss a ouvert le score à la 23e minute, et Refilwe Tholakele a égalisé pour Sundowns deux minutes plus tard. Hiba Youssoufi a redonné l'avantage à l'AS FAR avant la pause, puis Touriss a inscrit le troisième but à la 77e minute.",
        "Avec son doublé en finale, Touriss termine le tournoi avec quatre buts et partage le titre de meilleure buteuse avec l'Ougandaise Agnes Nabukenya, de Kawempe Muslim.",
        "La championne empoche 600 000 dollars et une place au deuxième tour de qualification de la Ligue des champions féminine de la FIFA 2027."
      ],
      en: [
        "AS FAR beat Mamelodi Sundowns 3-1 on Sunday (15 November) at the Suez Canal Stadium in Ismailia, Egypt, to win the CAF Women's Champions League for the third time. The Moroccans were the holders. The South Africans, also two-time winners, stay on two titles.",
        "Imane Touriss opened the scoring on 23 minutes, and Refilwe Tholakele equalised for Sundowns two minutes later. Hiba Youssoufi put AS FAR back in front before half-time, and Touriss added the third on 77 minutes.",
        "Her final brace took Touriss to four goals for the tournament, sharing the Golden Boot with Uganda's Agnes Nabukenya of Kawempe Muslim.",
        "The champions take US$600,000 and a place in the second qualifying round of the 2027 FIFA Women's Champions League."
      ],
      ar: [
        "فاز الجيش الملكي على ماميلودي صن داونز 3-1 يوم الأحد 15 نوفمبر على ملعب قناة السويس في الإسماعيلية بمصر، وتُوّج للمرة الثالثة بدوري أبطال أفريقيا للسيدات. وكانت المغربيات حاملات اللقب، فيما يبقى رصيد الجنوب أفريقيات، المتوجات به مرتين أيضاً، عند لقبين.",
        "افتتحت إيمان توريس التسجيل في الدقيقة 23، وأدركت ريفيلوي ثولاكيلي التعادل لصن داونز بعد دقيقتين. وأعادت هبة اليوسفي التقدم للجيش الملكي قبل الاستراحة، ثم أضافت توريس الهدف الثالث في الدقيقة 77.",
        "وبهدفيها في النهائي أنهت توريس البطولة برصيد أربعة أهداف، لتتقاسم لقب الهدافة مع الأوغندية أغنيس نابوكينيا لاعبة كاويمبي مسلم.",
        "وتحصل البطلة على 600 ألف دولار ومقعد في الدور التأهيلي الثاني من دوري أبطال السيدات التابع للفيفا 2027."
      ]
    },
    sources: [
      ["Kawowo Sports", "https://kawowo.com/2026/11/16/as-far-hit-three-to-win-caf-women-champions-league-as-nabukenya-claims-share-of-golden-boot/"],
      ["AfricaSoccer", "https://africasoccer.com/as-far-beat-mamelodi-sundowns-to-win-third-caf-womens-champions-league-title/"],
      ["Médias24", "https://medias24.com/2026/11/16/las-far-remporte-sa-troisieme-ligue-des-champions-feminine-de-la-caf-1791486"],
      ["CAF", "https://www.cafonline.com/caf-womens-champions-league/news/everything-you-need-to-know-about-the-2026-caf-womens-champions-league/"]
    ]
  },
  {
    slug: "senegal-camaroes-benin-chegam-a-10-pontos", foco: [], cat: "can", paises: ["SEN", "SDN", "CMR", "NAM", "BEN", "CTA"], tags: ["can", "sel"], date: "2026-11-16T19:30",
    cover: { big: "4–2", cx: "82%", small: { pt: "Sudão × Senegal · Grupo J · Juba", fr: "Soudan × Sénégal · Groupe J · Juba", en: "Sudan × Senegal · Group J · Juba", ar: "السودان × السنغال · المجموعة J · جوبا" } },
    title: { pt: "Senegal vence jogo de seis gols, e Camarões e Benin também chegam a 10 pontos", fr: "Le Sénégal s'impose dans un match à six buts, le Cameroun et le Bénin atteignent aussi 10 points", en: "Senegal win a six-goal thriller as Cameroon and Benin also reach 10 points", ar: "السنغال تفوز في مباراة الأهداف الستة، والكاميرون وبنين تبلغان أيضاً 10 نقاط" },
    lead: { pt: "Senegal ganhou do Sudão por 4 a 2 em Juba, Camarões bateu a Namíbia por 3 a 0, e Benin venceu nos acréscimos. Os três podem garantir a vaga na terça.", fr: "Le Sénégal a battu le Soudan 4-2 à Juba, le Cameroun a dominé la Namibie 3-0 et le Bénin s'est imposé dans le temps additionnel. Les trois peuvent valider leur billet mardi.", en: "Senegal beat Sudan 4-2 in Juba, Cameroon saw off Namibia 3-0 and Benin won in stoppage time. All three could seal qualification on Tuesday.", ar: "فازت السنغال على السودان 4-2 في جوبا، وتغلبت الكاميرون على ناميبيا 3-0، وفازت بنين في الوقت بدل الضائع. ويمكن للمنتخبات الثلاثة حسم التأهل يوم الثلاثاء." },
    body: {
      pt: [
        "No Estádio de Juba, no Sudão do Sul, onde o Sudão mandou o jogo nesta segunda-feira (16), Senegal abriu 2 a 0 no primeiro tempo, com Nicolas Jackson aos 4 minutos e El Hadji Malick Diouf aos 22. O Sudão empatou no segundo tempo com Al-Gozoli Nooh, aos 52, e Salaheldin Adil, aos 75. Pathé Mboup recolocou Senegal na frente aos 87, e Paul Mendy fechou o placar nos acréscimos. Com 10 pontos, Senegal lidera o Grupo J, seis à frente de Moçambique.",
        "Em Gaborone, em Botsuana, onde a Namíbia mandou a partida, Camarões venceu por 3 a 0, com gols de Mahamadou Nagida aos 12 minutos, Ryan Fosso aos 58 e Saidou Alioum aos 71. Os camaroneses somam 10 pontos no Grupo G, seis à frente das Comores.",
        "Em Douala, Benin venceu a República Centro-Africana por 1 a 0, com gol de Ede Oloko nos acréscimos, e chegou a 10 pontos no Grupo F, três à frente de Burkina Faso. Com quatro derrotas em quatro jogos, a República Centro-Africana não pode mais terminar entre os dois primeiros e está eliminada.",
        "Segundo o jornal nigeriano Vanguard, Senegal, Camarões e Benin podem confirmar a classificação já na terça-feira (17), dependendo dos outros resultados de seus grupos."
      ],
      fr: [
        "Au stade de Juba, au Soudan du Sud, où le Soudan recevait ce lundi 16 novembre, le Sénégal menait 2-0 à la pause grâce à Nicolas Jackson (4e) et El Hadji Malick Diouf (22e). Le Soudan est revenu en seconde période par Al-Gozoli Nooh (52e) et Salaheldin Adil (75e). Pathé Mboup a redonné l'avantage au Sénégal à la 87e minute, et Paul Mendy a fixé le score dans le temps additionnel. Avec 10 points, le Sénégal mène le groupe J avec six longueurs d'avance sur le Mozambique.",
        "À Gaborone, au Botswana, où la Namibie recevait, le Cameroun s'est imposé 3-0 grâce à Mahamadou Nagida (12e), Ryan Fosso (58e) et Saidou Alioum (71e). Les Lions indomptables comptent 10 points dans le groupe G, six de plus que les Comores.",
        "À Douala, le Bénin a battu la Centrafrique 1-0 sur un but d'Ede Oloko dans le temps additionnel et atteint 10 points dans le groupe F, trois de plus que le Burkina Faso. Avec quatre défaites en quatre matchs, la Centrafrique ne peut plus finir dans les deux premiers et est éliminée.",
        "Selon le quotidien nigérian Vanguard, le Sénégal, le Cameroun et le Bénin peuvent valider leur qualification dès mardi 17 novembre, selon les autres résultats de leurs groupes."
      ],
      en: [
        "At Juba Stadium in South Sudan, where Sudan hosted the game on Monday (16 November), Senegal led 2-0 at half-time through Nicolas Jackson on 4 minutes and El Hadji Malick Diouf on 22. Sudan levelled in the second half through Al-Gozoli Nooh on 52 and Salaheldin Adil on 75. Pathé Mboup restored Senegal's lead on 87 minutes, and Paul Mendy made it 4-2 in stoppage time. On 10 points, Senegal lead Group J by six from Mozambique.",
        "In Gaborone, Botswana, where Namibia hosted the match, Cameroon won 3-0 with goals from Mahamadou Nagida on 12 minutes, Ryan Fosso on 58 and Saidou Alioum on 71. Cameroon have 10 points in Group G, six ahead of Comoros.",
        "In Douala, Benin beat the Central African Republic 1-0 with an Ede Oloko goal in stoppage time and moved to 10 points in Group F, three ahead of Burkina Faso. After four defeats in four games, the Central African Republic can no longer finish in the top two and are out.",
        "According to Nigeria's Vanguard newspaper, Senegal, Cameroon and Benin could all confirm qualification on Tuesday (17 November), depending on the other results in their groups."
      ],
      ar: [
        "على ملعب جوبا في جنوب السودان، حيث استضاف السودان المباراة يوم الاثنين 16 نوفمبر، تقدمت السنغال 2-0 في الشوط الأول عبر نيكولا جاكسون في الدقيقة 4 والحاج مالك ديوف في الدقيقة 22. وأدرك السودان التعادل في الشوط الثاني عبر القوزولي نوح في الدقيقة 52 وصلاح الدين عادل في الدقيقة 75. وأعاد باتي مبوب التقدم للسنغال في الدقيقة 87، وختم بول ميندي النتيجة في الوقت بدل الضائع. وتتصدر السنغال المجموعة J بـ10 نقاط، بفارق ست نقاط عن موزمبيق.",
        "وفي غابورون ببوتسوانا، حيث استضافت ناميبيا المباراة، فازت الكاميرون 3-0 بأهداف محمدو ناغيدا في الدقيقة 12 وريان فوسو في الدقيقة 58 وسعيدو أليوم في الدقيقة 71. وتملك الكاميرون 10 نقاط في المجموعة G، بفارق ست نقاط عن جزر القمر.",
        "وفي دوالا فازت بنين على جمهورية أفريقيا الوسطى 1-0 بهدف إيدي أولوكو في الوقت بدل الضائع، ورفعت رصيدها إلى 10 نقاط في المجموعة F، بفارق ثلاث نقاط عن بوركينا فاسو. وبعد أربع هزائم في أربع مباريات، لم يعد بإمكان أفريقيا الوسطى إنهاء المجموعة في أحد المركزين الأولين، وخرجت من التصفيات.",
        "وبحسب صحيفة فانغارد النيجيرية، يمكن للسنغال والكاميرون وبنين تأكيد التأهل يوم الثلاثاء 17 نوفمبر، تبعاً لنتائج المباريات الأخرى في مجموعاتها."
      ]
    },
    sources: [
      ["AfricaSoccer", "https://africasoccer.com/afcon-2027-qualifiers-cameroon-and-senegal-continue-unbeaten-runs-as-somalia-and-central-african-republic-exit/"],
      ["AfricaSoccer", "https://africasoccer.com/afcon-2027-qualifiers-cameroon-beat-namibia-3-0-to-strengthen-group-g-lead/"],
      ["Vanguard", "https://www.vanguardngr.com/2026/11/jackson-scores-as-senegal-move-closer-to-2027-afcon/"],
      ["VAVEL", "https://www.vavel.com/en-us/soccer/2026/11/16/1279455-sudan-vs-senegal-live-score-africa-cup-of-nations-qualifiers.html"]
    ]
  },
  {
    slug: "gana-vence-somalia-guine-lidera-grupo-d", foco: [], cat: "can", paises: ["GHA", "SOM", "GUI", "ERI", "ZIM", "EQG"], tags: ["can", "sel"], date: "2026-11-16T19:00",
    cover: { big: "1–0", cx: "82%", small: { pt: "Somália × Gana · Grupo C", fr: "Somalie × Ghana · Groupe C", en: "Somalia × Ghana · Group C", ar: "الصومال × غانا · المجموعة C" } },
    title: { pt: "Gana vence a Somália de novo, e a Guiné assume a liderança do Grupo D", fr: "Le Ghana bat encore la Somalie, la Guinée prend la tête du groupe D", en: "Ghana beat Somalia again as Guinea go top of Group D", ar: "غانا تفوز على الصومال مجدداً، وغينيا تنتزع صدارة المجموعة D" },
    lead: { pt: "Jordan Ayew decidiu de pênalti, a Guiné bateu a Eritreia no Cairo, e o Zimbábue fez 3 a 0 na Guiné Equatorial.", fr: "Jordan Ayew a fait la différence sur penalty, la Guinée a battu l'Érythrée au Caire et le Zimbabwe a dominé la Guinée équatoriale 3-0.", en: "Jordan Ayew settled it from the spot, Guinea beat Eritrea in Cairo and Zimbabwe saw off Equatorial Guinea 3-0.", ar: "حسم جوردان أيو المباراة من ركلة جزاء، وفازت غينيا على إريتريا في القاهرة، وتغلبت زيمبابوي على غينيا الاستوائية 3-0." },
    body: {
      pt: [
        "Gana venceu a Somália por 1 a 0 nesta segunda-feira (16), em Sekondi-Takoradi, em Gana, onde a Somália mandou o jogo. Jordan Ayew marcou de pênalti aos 36 minutos. Os ganeses chegam a 6 pontos, os mesmos da Gâmbia, segunda colocada do Grupo C. A Costa do Marfim lidera com 9. A Somália perdeu os quatro jogos e, segundo o AfricaSoccer, está eliminada.",
        "No Cairo, onde a Eritreia mandou a partida, a Guiné venceu por 3 a 1. Mohamed Soumah abriu o placar aos 28 minutos, Yakhouba Barry marcou duas vezes no segundo tempo, aos 52 e aos 77, e Ali Suleiman descontou nos acréscimos. Com 9 pontos, a Guiné lidera o Grupo D, dois à frente da África do Sul, que tem um jogo a menos e visita o Quênia na terça-feira (17).",
        "Em Harare, o Zimbábue venceu a Guiné Equatorial por 3 a 0, com gols de Thandolwenkosi Ngwenya aos 4 minutos, Tawanda Chirewa aos 71 e Tawanda Maswanhise aos 78. Com 7 pontos, os zimbabuanos estão dois atrás da líder RD Congo e abriram três de vantagem sobre a Guiné Equatorial na briga pelo segundo lugar do Grupo E."
      ],
      fr: [
        "Le Ghana a battu la Somalie 1-0 ce lundi 16 novembre à Sekondi-Takoradi, au Ghana, où la Somalie recevait. Jordan Ayew a marqué sur penalty à la 36e minute. Les Black Stars comptent 6 points, autant que la Gambie, deuxième du groupe C. La Côte d'Ivoire mène avec 9 points. La Somalie a perdu ses quatre matchs et, selon AfricaSoccer, est éliminée.",
        "Au Caire, où l'Érythrée recevait, la Guinée s'est imposée 3-1. Mohamed Soumah a ouvert le score à la 28e minute, Yakhouba Barry a marqué deux fois en seconde période (52e et 77e), et Ali Suleiman a réduit l'écart dans le temps additionnel. Avec 9 points, la Guinée mène le groupe D, deux de plus que l'Afrique du Sud, qui compte un match de moins et se rend au Kenya mardi 17 novembre.",
        "À Harare, le Zimbabwe a battu la Guinée équatoriale 3-0 grâce à Thandolwenkosi Ngwenya (4e), Tawanda Chirewa (71e) et Tawanda Maswanhise (78e). Avec 7 points, les Warriors sont à deux longueurs de la RD Congo, leader, et comptent trois points d'avance sur la Guinée équatoriale dans la course à la deuxième place du groupe E."
      ],
      en: [
        "Ghana beat Somalia 1-0 on Monday (16 November) in Sekondi-Takoradi, Ghana, where Somalia hosted the game. Jordan Ayew scored from the penalty spot on 36 minutes. Ghana move to 6 points, level with Gambia in second place in Group C. Côte d'Ivoire lead on 9. Somalia have lost all four games and, according to AfricaSoccer, are out.",
        "In Cairo, where Eritrea hosted the match, Guinea won 3-1. Mohamed Soumah opened the scoring on 28 minutes, Yakhouba Barry scored twice after the break, on 52 and 77, and Ali Suleiman pulled one back in stoppage time. On 9 points, Guinea lead Group D by two from South Africa, who have a game in hand and visit Kenya on Tuesday (17 November).",
        "In Harare, Zimbabwe beat Equatorial Guinea 3-0 with goals from Thandolwenkosi Ngwenya on 4 minutes, Tawanda Chirewa on 71 and Tawanda Maswanhise on 78. On 7 points, Zimbabwe are two behind leaders DR Congo and three clear of Equatorial Guinea in the race for second place in Group E."
      ],
      ar: [
        "فازت غانا على الصومال 1-0 يوم الاثنين 16 نوفمبر في سيكوندي تاكورادي بغانا، حيث استضافت الصومال المباراة. وسجل جوردان أيو من ركلة جزاء في الدقيقة 36. ورفعت غانا رصيدها إلى 6 نقاط، بالتساوي مع غامبيا صاحبة المركز الثاني في المجموعة C، فيما تتصدر كوت ديفوار بـ9 نقاط. وخسرت الصومال مبارياتها الأربع، وبحسب موقع أفريكا سوكر خرجت من التصفيات.",
        "وفي القاهرة، حيث استضافت إريتريا المباراة، فازت غينيا 3-1. افتتح محمد سوماه التسجيل في الدقيقة 28، وسجل يعقوبا باري هدفين في الشوط الثاني في الدقيقتين 52 و77، وقلّص علي سليمان الفارق في الوقت بدل الضائع. وتتصدر غينيا المجموعة D بـ9 نقاط، بفارق نقطتين عن جنوب أفريقيا التي لعبت مباراة أقل وتحل ضيفة على كينيا يوم الثلاثاء 17 نوفمبر.",
        "وفي هراري فازت زيمبابوي على غينيا الاستوائية 3-0 بأهداف ثاندولوينكوسي نغوينيا في الدقيقة 4 وتاواندا تشيريوا في الدقيقة 71 وتاواندا ماسوانهيسي في الدقيقة 78. وبرصيد 7 نقاط تتأخر زيمبابوي بنقطتين عن الكونغو الديمقراطية المتصدرة، وتتقدم بثلاث نقاط على غينيا الاستوائية في سباق المركز الثاني في المجموعة E."
      ]
    },
    sources: [
      ["AfricaSoccer", "https://africasoccer.com/afcon-2027-qualifiers-cameroon-and-senegal-continue-unbeaten-runs-as-somalia-and-central-african-republic-exit/"],
      ["Vanguard", "https://www.vanguardngr.com/2026/11/jackson-scores-as-senegal-move-closer-to-2027-afcon/"]
    ]
  },
  {
    slug: "argelia-angola-vencem-uganda-empata", foco: [], cat: "can", paises: ["ALG", "TOG", "ANG", "SSD", "UGA", "BOT"], tags: ["can", "sel"], date: "2026-11-14T22:30",
    cover: { big: "1–0", cx: "82%", small: { pt: "Argélia × Togo · Grupo I · Tizi Ouzou", fr: "Algérie × Togo · Groupe I · Tizi Ouzou", en: "Algeria × Togo · Group I · Tizi Ouzou", ar: "الجزائر × توغو · المجموعة I · تيزي وزو" } },
    title: { pt: "Bensebaini garante a Argélia, e Angola vence nos acréscimos", fr: "Bensebaini délivre l'Algérie, l'Angola s'impose dans le temps additionnel", en: "Bensebaini rescues Algeria as Angola win in stoppage time", ar: "بن سبعيني يمنح الجزائر الفوز، وأنغولا تنتصر في الوقت بدل الضائع" },
    lead: { pt: "A Argélia bateu o Togo por 1 a 0 em Tizi Ouzou, Angola fez 2 a 0 no Sudão do Sul com dois gols nos descontos, e Uganda empatou com Botsuana.", fr: "L'Algérie a battu le Togo 1-0 à Tizi Ouzou, l'Angola a dominé le Soudan du Sud 2-0 grâce à deux buts dans le temps additionnel, et l'Ouganda a fait match nul avec le Botswana.", en: "Algeria beat Togo 1-0 in Tizi Ouzou, Angola beat South Sudan 2-0 with two stoppage-time goals, and Uganda drew with Botswana.", ar: "فازت الجزائر على توغو 1-0 في تيزي وزو، وتغلبت أنغولا على جنوب السودان 2-0 بهدفين في الوقت بدل الضائع، وتعادلت أوغندا مع بوتسوانا." },
    body: {
      pt: [
        "No Estádio Hocine Aït Ahmed, em Tizi Ouzou, a Argélia venceu o Togo por 1 a 0 neste sábado (14). O capitão Ramy Bensebaini marcou de cabeça aos 76 minutos. Com 7 pontos, a Argélia lidera o Grupo I, três à frente da Zâmbia.",
        "Em Luanda, no Estádio 11 de Novembro, Angola só desfez o 0 a 0 nos acréscimos, contra um Sudão do Sul que jogava com dez desde os 48 minutos, quando um de seus zagueiros foi expulso. Chico Banza, que saiu do banco, abriu o placar aos 90, e Miro fez o segundo aos 98. Angola soma 7 pontos, os mesmos do Egito, que lidera o Grupo B pelo saldo de gols.",
        "Em Hoima, Uganda ficou no 1 a 1 com Botsuana. James Bogere abriu o placar aos 8 minutos, e Losika Ratshukudu empatou por volta da meia hora. O goleiro Denis Onyango se machucou e deu lugar a Kingdom Osayi aos 40 minutos. Uganda, uma das sedes da CAN, lidera o Grupo H com 5 pontos, um à frente da Líbia.",
        "Os três jogos se repetem na terça-feira (17), com o mando invertido: Togo × Argélia, Sudão do Sul × Angola e Botsuana × Uganda."
      ],
      fr: [
        "Au stade Hocine-Aït-Ahmed de Tizi Ouzou, l'Algérie a battu le Togo 1-0 ce samedi 14 novembre. Le capitaine Ramy Bensebaini a marqué de la tête à la 76e minute. Avec 7 points, l'Algérie mène le groupe I, trois de plus que la Zambie.",
        "À Luanda, au stade du 11-Novembre, l'Angola n'a fait sauter le verrou que dans le temps additionnel, face à un Soudan du Sud réduit à dix depuis l'expulsion d'un défenseur à la 48e minute. Chico Banza, entré en jeu, a ouvert le score à la 90e minute, et Miro a doublé la mise à la 98e. L'Angola compte 7 points, autant que l'Égypte, qui mène le groupe B à la différence de buts.",
        "À Hoima, l'Ouganda a été tenu en échec 1-1 par le Botswana. James Bogere a ouvert le score à la 8e minute, et Losika Ratshukudu a égalisé vers la demi-heure de jeu. Blessé, le gardien Denis Onyango a cédé sa place à Kingdom Osayi à la 40e minute. L'Ouganda, l'un des pays hôtes de la CAN, mène le groupe H avec 5 points, un de plus que la Libye.",
        "Les trois affiches se rejouent mardi 17 novembre, avec les rôles inversés : Togo-Algérie, Soudan du Sud-Angola et Botswana-Ouganda."
      ],
      en: [
        "At the Hocine Aït Ahmed Stadium in Tizi Ouzou, Algeria beat Togo 1-0 on Saturday (14 November). Captain Ramy Bensebaini headed in the winner on 76 minutes. On 7 points, Algeria lead Group I by three from Zambia.",
        "In Luanda, at the Estádio 11 de Novembro, Angola only broke through in stoppage time against a South Sudan side down to ten men since a defender was sent off on 48 minutes. Substitute Chico Banza opened the scoring on 90 minutes, and Miro added the second on 98. Angola have 7 points, level with Egypt, who lead Group B on goal difference.",
        "In Hoima, Uganda were held 1-1 by Botswana. James Bogere opened the scoring on 8 minutes, and Losika Ratshukudu equalised around the half-hour. Goalkeeper Denis Onyango was injured and replaced by Kingdom Osayi on 40 minutes. Uganda, one of the AFCON co-hosts, lead Group H on 5 points, one ahead of Libya.",
        "All three fixtures are repeated on Tuesday (17 November) with home advantage reversed: Togo v Algeria, South Sudan v Angola and Botswana v Uganda."
      ],
      ar: [
        "على ملعب حسين آيت أحمد في تيزي وزو فازت الجزائر على توغو 1-0 يوم السبت 14 نوفمبر. وسجل القائد رامي بن سبعيني هدف الفوز برأسية في الدقيقة 76. وتتصدر الجزائر المجموعة I بـ7 نقاط، بفارق ثلاث نقاط عن زامبيا.",
        "وفي لواندا، على ملعب 11 نوفمبر، لم تفك أنغولا شفرة جنوب السودان إلا في الوقت بدل الضائع، رغم أن المنافس لعب بعشرة لاعبين منذ طرد أحد مدافعيه في الدقيقة 48. وافتتح البديل شيكو بانزا التسجيل في الدقيقة 90، وأضاف ميرو الهدف الثاني في الدقيقة 98. وتملك أنغولا 7 نقاط، بالتساوي مع مصر التي تتصدر المجموعة B بفارق الأهداف.",
        "وفي هويما تعادلت أوغندا مع بوتسوانا 1-1. افتتح جيمس بوغيري التسجيل في الدقيقة 8، وأدرك لوسيكا راتشوكودو التعادل قرابة نصف الساعة. وأصيب الحارس دينيس أونيانغو وحل مكانه كينغدوم أوساي في الدقيقة 40. وتتصدر أوغندا، إحدى الدول المستضيفة لكأس الأمم، المجموعة H بـ5 نقاط، بفارق نقطة عن ليبيا.",
        "وتتكرر المواجهات الثلاث يوم الثلاثاء 17 نوفمبر بعد تبادل الأرض: توغو والجزائر، وجنوب السودان وأنغولا، وبوتسوانا وأوغندا."
      ]
    },
    sources: [
      ["Pan Africa Football", "https://panafricafootball.com/article/fennecs-algerie-bat-togo"],
      ["AfricaSoccer", "https://africasoccer.com/afcon-2027-qualifiers-angola-beat-south-sudan-2-0-to-boost-group-b-hopes/"],
      ["Daily Express", "https://dailyexpress.co.ug/2026/11/14/uganda-cranes-botswana-1-1-draw-hoima-afcon-qualifiers/"],
      ["Bola na Rede", "https://bolanarede.pt/internacional/can/angola-marca-2-golos-nos-descontos-e-garante-vitoria-importantissima-eis-os-resultados-do-dia-no-apuramento-para-a-can-2027/"]
    ]
  },
  {
    slug: "franca-vence-africa-do-sul-rugbi-nations-championship", foco: ["RSA"], cat: "sel", esporte: "rugbi", genero: "masc", paises: ["RSA"], tags: ["rugbi"], date: "2026-11-14T21:00",
    cover: { big: "21–19", small: { pt: "França x África do Sul, em Paris", fr: "France-Afrique du Sud, à Paris", en: "France v South Africa in Paris", ar: "فرنسا وجنوب أفريقيا في باريس" } },
    title: {
      pt: "França vence a África do Sul por 21 a 19 e complica os Springboks no Nations Championship",
      fr: "La France bat l'Afrique du Sud 21-19 et met les Springboks en difficulté dans le Nations Championship",
      en: "France beat South Africa 21-19 and put the Springboks under pressure in the Nations Championship",
      ar: "فرنسا تفوز على جنوب أفريقيا 21-19 وتصعّب مهمة السبرينغبوكس في بطولة الأمم"
    },
    lead: {
      pt: "Os campeões mundiais perderam em Paris na sexta-feira (13), seis dias depois de marcar nove tries contra a Itália.",
      fr: "Les champions du monde ont perdu à Paris vendredi 13 novembre, six jours après avoir inscrit neuf essais face à l'Italie.",
      en: "The world champions lost in Paris on Friday 13 November, six days after scoring nine tries against Italy.",
      ar: "خسر أبطال العالم في باريس يوم الجمعة 13 نوفمبر، بعد ستة أيام من تسجيلهم تسع محاولات أمام إيطاليا."
    },
    body: {
      pt: [
        "A seleção sul-africana de rúgbi perdeu para a França por 21 a 19 na sexta-feira (13), no Stade de France, em Paris, pela série de novembro do Nations Championship. Foi a primeira vitória da França em casa sobre os Springboks desde 2005.",
        "Os franceses abriram 14 a 0 no começo do jogo. Aaron Grandidier-Nkanang, Théo Attissogbe e Louis Bielle-Biarrey marcaram os tries da França. Pela África do Sul, marcaram Jan-Hendrik Wessels, Cobus Reinach e Malcolm Marx; um try de Kurt-Lee Arendse foi anulado por impedimento.",
        "O jogo se decidiu nos minutos finais. Marx marcou a menos de dez minutos do fim, e Manie Libbok errou a conversão que empataria a partida. No último ataque sul-africano, Bielle-Biarrey parou a jogada, Antoine Dupont ficou com a bola e Maxime Lucu chutou para fora, encerrando o jogo.",
        "A França recebeu três cartões amarelos, para Lucu, Grandidier-Nkanang e Régis Montagne. Pela África do Sul, Lood de Jager levou amarelo, e Jasper Wiese recebeu o vermelho de 20 minutos no começo do segundo tempo, por uma entrada perigosa.",
        "No sábado anterior, os Springboks tinham vencido a Itália por 66 a 7 em Turim, com nove tries. Depois da derrota em Paris, a vaga na final do Nations Championship não depende mais só deles: a África do Sul precisa de um tropeço da Nova Zelândia contra País de Gales ou Inglaterra. O próximo adversário dos sul-africanos é a Irlanda."
      ],
      fr: [
        "L'équipe d'Afrique du Sud de rugby a perdu 21-19 face à la France vendredi 13 novembre, au Stade de France, lors de la série de novembre du Nations Championship. C'est la première victoire de la France à domicile contre les Springboks depuis 2005.",
        "Les Français ont mené 14-0 en début de match. Aaron Grandidier-Nkanang, Théo Attissogbe et Louis Bielle-Biarrey ont marqué les essais français. Côté sud-africain, Jan-Hendrik Wessels, Cobus Reinach et Malcolm Marx ont marqué ; un essai de Kurt-Lee Arendse a été refusé pour hors-jeu.",
        "Le match s'est joué dans les dernières minutes. Marx a marqué à moins de dix minutes de la fin, et Manie Libbok a manqué la transformation qui aurait égalisé. Sur la dernière attaque sud-africaine, Bielle-Biarrey a stoppé l'action, Antoine Dupont a récupéré le ballon et Maxime Lucu l'a envoyé en touche, ce qui a mis fin au match.",
        "La France a reçu trois cartons jaunes, pour Lucu, Grandidier-Nkanang et Régis Montagne. Côté sud-africain, Lood de Jager a pris un jaune, et Jasper Wiese a reçu un carton rouge de 20 minutes au début de la seconde période, pour un plaquage dangereux.",
        "Le samedi précédent, les Springboks avaient battu l'Italie 66-7 à Turin, avec neuf essais. Après la défaite à Paris, leur place en finale du Nations Championship ne dépend plus seulement d'eux : l'Afrique du Sud a besoin d'un faux pas de la Nouvelle-Zélande face au pays de Galles ou à l'Angleterre. Le prochain adversaire des Sud-Africains est l'Irlande."
      ],
      en: [
        "South Africa lost 21-19 to France on Friday 13 November at the Stade de France in Paris, in the November series of the Nations Championship. It was France's first home win over the Springboks since 2005.",
        "France raced into a 14-0 lead early on. Aaron Grandidier-Nkanang, Théo Attissogbe and Louis Bielle-Biarrey scored France's tries. For South Africa, Jan-Hendrik Wessels, Cobus Reinach and Malcolm Marx crossed; a Kurt-Lee Arendse try was ruled out for offside.",
        "The game was settled in the closing minutes. Marx scored with under ten minutes left, and Manie Libbok missed the conversion that would have levelled the scores. On South Africa's final attack, Bielle-Biarrey stopped the move, Antoine Dupont won the ball and Maxime Lucu kicked it into touch to end the match.",
        "France were shown three yellow cards, to Lucu, Grandidier-Nkanang and Régis Montagne. For South Africa, Lood de Jager was sin-binned and Jasper Wiese received a 20-minute red card early in the second half for a dangerous tackle.",
        "The previous Saturday, the Springboks had beaten Italy 66-7 in Turin, scoring nine tries. After the defeat in Paris, a place in the Nations Championship final is no longer in their own hands: South Africa need New Zealand to slip against Wales or England. Their next opponents are Ireland."
      ],
      ar: [
        "خسر منتخب جنوب أفريقيا للرغبي أمام فرنسا 21-19 يوم الجمعة 13 نوفمبر على ملعب فرنسا في باريس، ضمن سلسلة نوفمبر من بطولة الأمم. وهو أول فوز لفرنسا على أرضها أمام السبرينغبوكس منذ 2005.",
        "تقدم الفرنسيون 14-0 في بداية المباراة. وسجل محاولات فرنسا آرون غرانديدييه-نكانانغ وتيو أتيسوغبي ولويس بييل-بياريه. ولجنوب أفريقيا سجل يان-هندريك فيسلز وكوبوس رايناخ ومالكولم ماركس، وأُلغيت محاولة لكيرت-لي أرينديس بداعي التسلل.",
        "حُسمت المباراة في الدقائق الأخيرة. سجل ماركس قبل أقل من عشر دقائق على النهاية، وأهدر ماني ليبوك التحويل الذي كان سيعادل النتيجة. وفي آخر هجمة لجنوب أفريقيا، أوقف بييل-بياريه اللعبة واستعاد أنطوان دوبون الكرة وأخرجها ماكسيم لوكو إلى خارج الملعب لتنتهي المباراة.",
        "تلقت فرنسا ثلاث بطاقات صفراء للوكو وغرانديدييه-نكانانغ وريجيس مونتاني. ومن جانب جنوب أفريقيا، نال لود دي ياغر بطاقة صفراء، وتلقى ياسبر فيزه بطاقة حمراء لمدة 20 دقيقة في بداية الشوط الثاني بسبب تدخل خطير.",
        "وفي السبت السابق، فاز السبرينغبوكس على إيطاليا 66-7 في تورينو بتسع محاولات. وبعد الخسارة في باريس، لم يعد التأهل إلى نهائي بطولة الأمم بأيديهم وحدهم: تحتاج جنوب أفريقيا إلى تعثر نيوزيلندا أمام ويلز أو إنجلترا. والمنافس التالي لجنوب أفريقيا هو أيرلندا."
      ]
    },
    sources: [
      ["RTÉ", "https://www.rte.ie/sport/rugby/2026/1113/1599077-dupont-guides-france-to-nail-biting-win-over-south-africa/"],
      ["AP via Yahoo Sports", "https://sports.yahoo.com/articles/france-stuns-world-champion-springboks-222745096.html"],
      ["EWN", "https://ewn.co.za/2026/11/09/springboks-off-to-flying-start-in-nations-championship-northern-series"]
    ]
  },
  {
    slug: "maratona-de-nova-york-chepkirui-vence-mofolo-no-podio", foco: ["KEN/fem", "LES/masc"], cat: "sel", esporte: "atletismo", genero: "misto", paises: ["KEN", "LES/masc"], tags: ["atletismo"], date: "2026-11-14T21:20",
    cover: { big: "2:24:36", small: { pt: "tempo de Sheila Chepkirui em Nova York", fr: "le temps de Sheila Chepkirui à New York", en: "Sheila Chepkirui's time in New York", ar: "زمن شيلا تشيبكيروي في نيويورك" } },
    title: {
      pt: "Sheila Chepkirui vence a Maratona de Nova York, e Kamohelo Mofolo leva o Lesoto ao pódio",
      fr: "Sheila Chepkirui remporte le marathon de New York, Kamohelo Mofolo offre un podium au Lesotho",
      en: "Sheila Chepkirui wins the New York City Marathon as Kamohelo Mofolo takes Lesotho onto the podium",
      ar: "شيلا تشيبكيروي تفوز بماراثون نيويورك وكاموهيلو موفولو يقود ليسوتو إلى منصة التتويج"
    },
    lead: {
      pt: "O Quênia ocupou quatro dos cinco primeiros lugares da prova feminina em 1º de novembro. No masculino, o sueco Andreas Almgren venceu na estreia na distância.",
      fr: "Le Kenya a pris quatre des cinq premières places chez les femmes le 1er novembre. Chez les hommes, le Suédois Andreas Almgren s'est imposé pour ses débuts sur la distance.",
      en: "Kenya took four of the top five places in the women's race on 1 November. In the men's race, Sweden's Andreas Almgren won on his marathon debut.",
      ar: "احتلت كينيا أربعة من المراكز الخمسة الأولى في سباق السيدات يوم 1 نوفمبر. وفي سباق الرجال، فاز السويدي أندرياس ألمغرين في أول ماراثون له."
    },
    body: {
      pt: [
        "A queniana Sheila Chepkirui venceu a Maratona de Nova York em 1º de novembro, com 2h24min36, segundo os tempos ainda não oficiais divulgados no dia. A americana Jess McClain chegou seis segundos depois, e a queniana Hellen Obiri, que defendia o título, terminou em terceiro, um segundo atrás de McClain.",
        "O Quênia colocou quatro atletas entre as cinco primeiras: depois de Chepkirui e Obiri vieram Edna Kiplagat, em quarto, com 2h25min42, e Mercy Chelangat, em quinto, com 2h25min46.",
        "No masculino, o sueco Andreas Almgren venceu em sua primeira maratona, com 2h06min01. O italiano Yemaneberhan Crippa foi segundo, com 2h06min14, e o terceiro lugar ficou com Kamohelo Mofolo, do Lesoto, com 2h06min26. O queniano Benson Kipruto terminou em quarto, logo atrás de Mofolo.",
        "A prova foi rápida para todos os lados: segundo a Athletics Illustrated, 17 homens correram abaixo de 2h10 e 14 mulheres abaixo de 2h30."
      ],
      fr: [
        "La Kényane Sheila Chepkirui a remporté le marathon de New York le 1er novembre en 2 h 24 min 36 s, selon les temps non officiels publiés le jour même. L'Américaine Jess McClain a terminé six secondes plus tard, et la Kényane Hellen Obiri, tenante du titre, a pris la troisième place, une seconde derrière McClain.",
        "Le Kenya a placé quatre athlètes dans le top 5 : après Chepkirui et Obiri, Edna Kiplagat a fini quatrième en 2 h 25 min 42 s et Mercy Chelangat cinquième en 2 h 25 min 46 s.",
        "Chez les hommes, le Suédois Andreas Almgren a gagné son premier marathon en 2 h 06 min 01 s. L'Italien Yemaneberhan Crippa a pris la deuxième place en 2 h 06 min 14 s, et la troisième est revenue à Kamohelo Mofolo, du Lesotho, en 2 h 06 min 26 s. Le Kényan Benson Kipruto a terminé quatrième, juste derrière Mofolo.",
        "La course a été rapide : selon Athletics Illustrated, 17 hommes ont couru en moins de 2 h 10 et 14 femmes en moins de 2 h 30."
      ],
      en: [
        "Kenya's Sheila Chepkirui won the New York City Marathon on 1 November in 2:24:36, according to the unofficial times published on the day. American Jess McClain finished six seconds later, and Kenya's Hellen Obiri, the defending champion, was third, one second behind McClain.",
        "Kenya had four athletes in the top five: after Chepkirui and Obiri came Edna Kiplagat, fourth in 2:25:42, and Mercy Chelangat, fifth in 2:25:46.",
        "In the men's race, Sweden's Andreas Almgren won his first marathon in 2:06:01. Italy's Yemaneberhan Crippa was second in 2:06:14, and third place went to Lesotho's Kamohelo Mofolo in 2:06:26. Kenya's Benson Kipruto finished fourth, just behind Mofolo.",
        "It was a fast race all round: according to Athletics Illustrated, 17 men ran under 2:10 and 14 women under 2:30."
      ],
      ar: [
        "فازت الكينية شيلا تشيبكيروي بماراثون نيويورك يوم 1 نوفمبر بزمن 2:24:36، وفق الأزمنة غير الرسمية المعلنة في اليوم نفسه. وحلت الأمريكية جيس ماكلين ثانية بفارق ست ثوانٍ، وجاءت الكينية هيلين أوبيري، حاملة اللقب، ثالثة بفارق ثانية واحدة عن ماكلين.",
        "وضعت كينيا أربع عداءات بين الخمس الأوائل: بعد تشيبكيروي وأوبيري جاءت إدنا كيبلاغات رابعة بزمن 2:25:42، وميرسي تشيلانغات خامسة بزمن 2:25:46.",
        "وفي سباق الرجال، فاز السويدي أندرياس ألمغرين في أول ماراثون له بزمن 2:06:01. وحل الإيطالي يمانبرهان كريبا ثانيًا بزمن 2:06:14، وذهب المركز الثالث إلى كاموهيلو موفولو من ليسوتو بزمن 2:06:26. وأنهى الكيني بنسون كيبروتو السباق رابعًا، خلف موفولو مباشرة.",
        "كان السباق سريعًا: وفق موقع Athletics Illustrated، ركض 17 رجلًا في أقل من ساعتين وعشر دقائق، و14 امرأة في أقل من ساعتين ونصف."
      ]
    },
    sources: [
      ["NBC Sports", "https://nbcsports.com/olympics/news/new-york-city-marathon-results-2026"],
      ["Athletics Illustrated", "https://athleticsillustrated.com/swede-andreas-almgren-and-kenyan-sheila-chepkirui-win-new-york-city-marathon/"]
    ]
  },
  {
    slug: "al-ahly-campeao-africano-handebol-masculino-feminino-luanda", foco: ["EGY"], cat: "ligas", esporte: "handebol", genero: "misto", paises: ["EGY", "ANG", "COD/masc"], tags: ["handebol"], date: "2026-11-14T21:40",
    cover: { big: "26–25", small: { pt: "Al Ahly x Zamalek, final masculina em Luanda", fr: "Al Ahly-Zamalek, finale masculine à Luanda", en: "Al Ahly v Zamalek, men's final in Luanda", ar: "الأهلي والزمالك، نهائي الرجال في لواندا" } },
    title: {
      pt: "Al Ahly ganha os títulos masculino e feminino do Campeonato Africano de Clubes de handebol, em Luanda",
      fr: "Al Ahly remporte les titres masculin et féminin du championnat d'Afrique des clubs de handball, à Luanda",
      en: "Al Ahly win both the men's and women's African Club Championship handball titles in Luanda",
      ar: "الأهلي يحرز لقبي الرجال والسيدات في بطولة أفريقيا للأندية لكرة اليد في لواندا"
    },
    lead: {
      pt: "Os homens bateram o Zamalek depois de duas prorrogações, e as mulheres venceram o Primeiro de Agosto por um gol, no torneio disputado em Angola em outubro.",
      fr: "Les hommes ont battu le Zamalek après deux prolongations, et les femmes ont dominé Primeiro de Agosto d'un but, lors du tournoi disputé en Angola en octobre.",
      en: "The men beat Zamalek after two periods of extra time, and the women edged Primeiro de Agosto by one goal, at the tournament held in Angola in October.",
      ar: "تغلب الرجال على الزمالك بعد شوطين إضافيين، وفازت السيدات على بريميرو دي أغوستو بفارق هدف، في البطولة التي أقيمت في أنغولا في أكتوبر."
    },
    body: {
      pt: [
        "O Al Ahly, do Egito, conquistou os dois títulos do 47º Campeonato Africano de Clubes Campeões de handebol, disputado de 5 a 14 de outubro em Luanda. Foi a primeira vez que a capital angolana recebeu a competição.",
        "Na final masculina, o Al Ahly venceu o rival Zamalek por 26 a 25. O jogo terminou empatado em 22 a 22 no tempo normal e em 24 a 24 na primeira prorrogação; o gol da vitória saiu no fim da segunda. Segundo o clube, foi o nono título africano do Al Ahly no masculino e o quarto seguido.",
        "Na final feminina, as egípcias derrotaram o Primeiro de Agosto, de Angola, por 21 a 20. Segundo o Al Ahly, é o segundo título africano do clube no feminino.",
        "Os clubes da casa ficaram com o bronze no feminino: o Petro de Luanda venceu o HBC Abidjan, da Costa do Marfim, por 42 a 24 na disputa do terceiro lugar. No masculino, o JSK, da RD Congo, ficou com o bronze ao bater o Petro por 23 a 20.",
        "Mohamed Emad, do Al Ahly, e John Shagary, do Flowers, do Benin, dividiram a artilharia masculina, com 42 gols cada. A próxima edição, a 48ª, está marcada para outubro de 2027 na Tunísia, segundo a federação tunisiana."
      ],
      fr: [
        "Al Ahly (Égypte) a remporté les deux titres du 47e championnat d'Afrique des clubs champions de handball, disputé du 5 au 14 octobre à Luanda. C'était la première fois que la capitale angolaise accueillait la compétition.",
        "En finale masculine, Al Ahly a battu son rival le Zamalek 26-25. Le match était à égalité 22-22 à la fin du temps réglementaire et 24-24 après la première prolongation ; le but de la victoire est tombé à la fin de la seconde. Selon le club, c'est le neuvième titre africain d'Al Ahly chez les hommes et le quatrième d'affilée.",
        "En finale féminine, les Égyptiennes ont battu Primeiro de Agosto (Angola) 21-20. Selon Al Ahly, c'est le deuxième titre africain du club chez les femmes.",
        "Les clubs hôtes ont pris le bronze chez les femmes : Petro de Luanda a battu le HBC Abidjan (Côte d'Ivoire) 42-24 dans le match pour la troisième place. Chez les hommes, le JSK (RD Congo) a pris le bronze en battant Petro 23-20.",
        "Mohamed Emad (Al Ahly) et John Shagary (Flowers, Bénin) ont terminé co-meilleurs buteurs du tournoi masculin avec 42 buts chacun. La prochaine édition, la 48e, est prévue en octobre 2027 en Tunisie, selon la fédération tunisienne."
      ],
      en: [
        "Egypt's Al Ahly won both titles at the 47th African Club Champions Championship in handball, played from 5 to 14 October in Luanda. It was the first time the Angolan capital had hosted the competition.",
        "In the men's final, Al Ahly beat rivals Zamalek 26-25. The match was level at 22-22 after normal time and 24-24 after the first period of extra time; the winning goal came late in the second. According to the club, it was Al Ahly's ninth African men's title and fourth in a row.",
        "In the women's final, the Egyptians beat Angola's Primeiro de Agosto 21-20. According to Al Ahly, it is the club's second African women's title.",
        "The hosts took bronze in the women's event: Petro de Luanda beat Côte d'Ivoire's HBC Abidjan 42-24 in the third-place match. In the men's event, DR Congo's JSK won bronze by beating Petro 23-20.",
        "Al Ahly's Mohamed Emad and John Shagary of Benin's Flowers shared the men's top-scorer award with 42 goals each. The next edition, the 48th, is set for October 2027 in Tunisia, according to the Tunisian federation."
      ],
      ar: [
        "أحرز الأهلي المصري لقبي النسخة السابعة والأربعين من بطولة أفريقيا للأندية البطلة لكرة اليد، التي أقيمت من 5 إلى 14 أكتوبر في لواندا. وهي المرة الأولى التي تستضيف فيها العاصمة الأنغولية البطولة.",
        "في نهائي الرجال، فاز الأهلي على غريمه الزمالك 26-25. وانتهى الوقت الأصلي بالتعادل 22-22، والشوط الإضافي الأول بالتعادل 24-24، وجاء هدف الفوز في نهاية الشوط الإضافي الثاني. ووفق النادي، هو اللقب الأفريقي التاسع للأهلي في فئة الرجال والرابع على التوالي.",
        "وفي نهائي السيدات، تغلبت لاعبات الأهلي على بريميرو دي أغوستو الأنغولي 21-20. ووفق الأهلي، هو اللقب الأفريقي الثاني للنادي في فئة السيدات.",
        "ونالت أندية البلد المضيف البرونزية في فئة السيدات: فاز بترو دي لواندا على نادي أبيدجان الإيفواري 42-24 في مباراة المركز الثالث. وفي فئة الرجال، نال نادي جي إس كي من الكونغو الديمقراطية البرونزية بفوزه على بترو 23-20.",
        "وتقاسم محمد عماد من الأهلي وجون شاغاري من نادي فلاورز البنيني لقب هداف بطولة الرجال برصيد 42 هدفًا لكل منهما. والنسخة المقبلة، الثامنة والأربعون، مقررة في أكتوبر 2027 في تونس، وفق الاتحاد التونسي."
      ]
    },
    sources: [
      ["IHF", "https://www.ihf.info/media-center/news/al-ahly-make-historic-double-cahb-african-club-championship"],
      ["Al Ahly", "https://www.alahlyegypt.com/en/news/article/warm-welcome-for-al-ahly-mens-and-womens-handball-teams-at-cairo-airport"],
      ["AllAfrica", "https://fr.allafrica.com/stories/202610030071.html"],
      ["AllAfrica / La Presse", "https://fr.allafrica.com/stories/202610220621.html"]
    ]
  },
  {
    slug: "especial-al-ahly-zamalek-classico-do-cairo", foco: ["EGY"], especial: true, cat: "ligas", paises: ["EGY"], tags: ["ligas", "cl"], date: "2026-11-14T12:00",
    cover: { big: "258", cx: "82%", small: { pt: "jogos entre Al Ahly e Zamalek desde 1917", fr: "matchs entre Al Ahly et Zamalek depuis 1917", en: "games between Al Ahly and Zamalek since 1917", ar: "مباراة بين الأهلي والزمالك منذ 1917" } },
    title: { pt: "Al Ahly x Zamalek: o clássico que divide o Cairo há mais de um século", fr: "Al Ahly-Zamalek : le derby qui divise Le Caire depuis plus d'un siècle", en: "Al Ahly v Zamalek: the derby that has split Cairo for more than a century", ar: "الأهلي والزمالك: القمة التي تقسم القاهرة منذ أكثر من قرن" },
    lead: { pt: "O primeiro jogo foi em 1917. Desde então foram 258 encontros, uma final continental e goleadas que cada torcida faz questão de lembrar.", fr: "Le premier match date de 1917. Depuis, 258 rencontres, une finale continentale et des cartons que chaque camp n'oublie pas.", en: "The first game was in 1917. Since then there have been 258 meetings, a continental final and thrashings each set of fans never forgets.", ar: "أقيمت المباراة الأولى عام 1917، ومنذ ذلك الحين التقى الفريقان 258 مرة، بينها نهائي قاري ونتائج كبيرة لا ينساها جمهور أي منهما." },
    body: {
      pt: [
        "O Al Ahly nasceu em 24 de abril de 1907, a partir da ideia de Omar Lotfy, estudante de Direito que presidia um clube de alunos do ensino médio no Cairo. O nome quer dizer \"o nacional\" em árabe egípcio. Quatro anos depois, em 5 de janeiro de 1911, surgiu o Qasr El Nil, que mudou de nome várias vezes, foi Farouk I quando ganhou o patrocínio do rei, em 1941, e virou Zamalek em 1952.",
        "Os dois se enfrentaram pela primeira vez em 9 de fevereiro de 1917, num amistoso no campo do Zamalek: 1 a 0 para o Al Ahly, gol de Abdel Hamid Moharram. Até maio de 2026 foram 258 jogos, com 113 vitórias do Al Ahly, 62 do Zamalek e 83 empates. Contando só partidas oficiais, são 234 jogos: 102 vitórias do Al Ahly, 53 do Zamalek e 79 empates.",
        "Cada lado tem a sua goleada para lembrar. O Zamalek venceu por 6 a 0 duas vezes: em 1942, pela Liga do Cairo, e em 1944, na final da Copa do Egito. A maior vitória do Al Ahly foi o 6 a 1 de 16 de maio de 2002, pelo Campeonato Egípcio.",
        "O jogo mais importante da história do clássico foi a final da Liga dos Campeões da CAF de 2020, disputada em 27 de novembro daquele ano no Estádio Internacional do Cairo, sem público por causa da pandemia. El Solia abriu o placar para o Al Ahly, Shikabala empatou, e Afsha fez o gol do título no fim. O Zamalek deu o troco na Supercopa da CAF de 2024, em Riad: 1 a 1 e vitória nos pênaltis por 4 a 3.",
        "Na sala de troféus, o Al Ahly leva vantagem: 45 títulos egípcios contra 15 do Zamalek, 39 Copas do Egito contra 29 e 12 Ligas dos Campeões da CAF contra 5. A CAF elegeu os dois como o primeiro e o segundo melhores clubes africanos do século 20.",
        "A rivalidade segue viva na temporada atual. O Zamalek foi campeão egípcio em 2025/26 e disputa a Liga dos Campeões de 2026/27. O Al Ahly terminou em terceiro e joga a Copa das Confederações."
      ],
      fr: [
        "Al Ahly est né le 24 avril 1907, d'une idée d'Omar Lotfy, étudiant en droit qui présidait un club de lycéens au Caire. Son nom signifie « le national » en arabe égyptien. Quatre ans plus tard, le 5 janvier 1911, naissait le Qasr El Nil, qui a changé plusieurs fois de nom, s'est appelé Farouk Ier sous le patronage du roi à partir de 1941, puis Zamalek en 1952.",
        "Les deux clubs se sont affrontés pour la première fois le 9 février 1917, en match amical sur le terrain du Zamalek : 1-0 pour Al Ahly, but d'Abdel Hamid Moharram. Jusqu'en mai 2026, on compte 258 rencontres : 113 victoires d'Al Ahly, 62 du Zamalek et 83 nuls. En matchs officiels seulement, 234 rencontres : 102 victoires d'Al Ahly, 53 du Zamalek et 79 nuls.",
        "Chaque camp a son carton. Le Zamalek s'est imposé deux fois 6-0 : en 1942 en Ligue du Caire et en 1944 en finale de la Coupe d'Égypte. La plus large victoire d'Al Ahly est le 6-1 du 16 mai 2002 en championnat d'Égypte.",
        "Le match le plus important de l'histoire du derby reste la finale de la Ligue des champions de la CAF 2020, jouée le 27 novembre de cette année-là au stade international du Caire, à huis clos en raison de la pandémie. El Solia a ouvert le score pour Al Ahly, Shikabala a égalisé et Afsha a marqué le but du titre en fin de match. Le Zamalek a pris sa revanche en Supercoupe de la CAF 2024 à Riyad : 1-1 puis victoire 4-3 aux tirs au but.",
        "Au palmarès, Al Ahly mène : 45 titres de champion d'Égypte contre 15 pour le Zamalek, 39 Coupes d'Égypte contre 29 et 12 Ligues des champions de la CAF contre 5. La CAF a désigné les deux clubs comme les premier et deuxième meilleurs clubs africains du XXe siècle.",
        "La rivalité reste vive cette saison. Le Zamalek a été sacré champion d'Égypte en 2025/26 et dispute la Ligue des champions 2026/27. Al Ahly a terminé troisième et joue la Coupe de la Confédération."
      ],
      en: [
        "Al Ahly was founded on 24 April 1907, from an idea by Omar Lotfy, a law student who chaired a club for secondary school students in Cairo. The name means \"the national\" in Egyptian Arabic. Four years later, on 5 January 1911, came Qasr El Nil, which changed its name several times, became Farouk I under royal patronage in 1941 and turned into Zamalek in 1952.",
        "The two first met on 9 February 1917, in a friendly at Zamalek's ground: Al Ahly won 1-0 with a goal from Abdel Hamid Moharram. Up to May 2026 they had played 258 times, with 113 Al Ahly wins, 62 for Zamalek and 83 draws. Counting official matches only, it is 234 games: 102 Al Ahly wins, 53 for Zamalek and 79 draws.",
        "Each side has its own thrashing to remember. Zamalek won 6-0 twice: in 1942 in the Cairo League and in 1944 in the Egypt Cup final. Al Ahly's biggest win was 6-1 on 16 May 2002 in the Egyptian league.",
        "The biggest game in the derby's history was the 2020 CAF Champions League final, played on 27 November that year at Cairo International Stadium behind closed doors because of the pandemic. El Solia put Al Ahly ahead, Shikabala equalised and Afsha scored the late winner. Zamalek got their revenge in the 2024 CAF Super Cup in Riyadh: 1-1 and a 4-3 win on penalties.",
        "In the trophy cabinet, Al Ahly lead: 45 Egyptian league titles to Zamalek's 15, 39 Egypt Cups to 29 and 12 CAF Champions League titles to 5. CAF named the two the first and second best African clubs of the 20th century.",
        "The rivalry is alive this season too. Zamalek were Egyptian champions in 2025/26 and play in the 2026/27 Champions League. Al Ahly finished third and play in the Confederation Cup."
      ],
      ar: [
        "تأسس النادي الأهلي في 24 أبريل 1907 بفكرة من عمر لطفي، طالب الحقوق الذي كان يرأس ناديًا لطلاب المدارس العليا في القاهرة. وتعني كلمة الأهلي «الوطني» بالعامية المصرية. وبعد أربع سنوات، في 5 يناير 1911، ظهر نادي قصر النيل الذي غيّر اسمه عدة مرات، فصار نادي فاروق الأول تحت رعاية الملك عام 1941، ثم الزمالك عام 1952.",
        "التقى الفريقان أول مرة في 9 فبراير 1917 في مباراة ودية على ملعب الزمالك، وفاز الأهلي 1-0 بهدف عبد الحميد محرم. وحتى مايو 2026 بلغ عدد المواجهات 258 مباراة، فاز الأهلي في 113 منها والزمالك في 62، وانتهت 83 بالتعادل. وفي المباريات الرسمية وحدها 234 مباراة: 102 فوز للأهلي و53 للزمالك و79 تعادلًا.",
        "لكل فريق نتيجة كبيرة يتذكرها. فاز الزمالك 6-0 مرتين: عام 1942 في دوري القاهرة، وعام 1944 في نهائي كأس مصر. وأكبر فوز للأهلي كان 6-1 في 16 مايو 2002 في الدوري المصري.",
        "أهم مباراة في تاريخ القمة كانت نهائي دوري أبطال أفريقيا 2020، الذي أقيم في 27 نوفمبر من ذلك العام على استاد القاهرة الدولي دون جمهور بسبب الجائحة. افتتح السولية التسجيل للأهلي، وعادل شيكابالا، ثم سجل أفشة هدف اللقب في الدقائق الأخيرة. ورد الزمالك في كأس السوبر الأفريقي 2024 في الرياض بالتعادل 1-1 ثم الفوز بركلات الترجيح 4-3.",
        "في خزانة الألقاب يتفوق الأهلي: 45 لقبًا للدوري المصري مقابل 15 للزمالك، و39 كأس مصر مقابل 29، و12 لقبًا في دوري أبطال أفريقيا مقابل 5. واختار الكاف الناديين أفضل وثاني أفضل نادٍ أفريقي في القرن العشرين.",
        "وتبقى المنافسة حاضرة هذا الموسم: توّج الزمالك بلقب الدوري المصري 2025/26 ويشارك في دوري الأبطال 2026/27، بينما أنهى الأهلي الموسم ثالثًا ويشارك في كأس الكونفدرالية."
      ]
    },
    sources: [
      ["Wikipedia (Cairo derby)", "https://en.wikipedia.org/wiki/Cairo_derby"],
      ["Wikipedia (Al Ahly SC)", "https://en.wikipedia.org/wiki/Al_Ahly_SC"],
      ["Wikipedia (Zamalek SC)", "https://en.wikipedia.org/wiki/Zamalek_SC"],
      ["Wikipedia (2026–27 CAF Champions League)", "https://en.wikipedia.org/wiki/2026%E2%80%9327_CAF_Champions_League"],
      ["Wikipedia (2026–27 CAF Confederation Cup)", "https://en.wikipedia.org/wiki/2026%E2%80%9327_CAF_Confederation_Cup"]
    ]
  },
  {
    slug: "especial-achraf-hakimi-trajetoria", foco: ["MAR"], especial: true, cat: "sel", tags: ["sel", "can"], date: "2026-11-14T11:00",
    cover: { big: "3", cx: "82%", small: { pt: "Ligas dos Campeões da Europa de Hakimi", fr: "Ligues des champions européennes de Hakimi", en: "European Champions League titles for Hakimi", ar: "ألقاب دوري أبطال أوروبا لحكيمي" } },
    title: { pt: "Achraf Hakimi: de Madri ao topo do futebol africano", fr: "Achraf Hakimi : de Madrid au sommet du football africain", en: "Achraf Hakimi: from Madrid to the top of African football", ar: "أشرف حكيمي: من مدريد إلى قمة الكرة الأفريقية" },
    lead: { pt: "Filho de marroquinos e formado no Real Madrid, o lateral foi eleito o melhor jogador africano de 2025 e levou o Marrocos à final da CAN, em casa.", fr: "Fils de parents marocains et formé au Real Madrid, le latéral a été élu meilleur joueur africain 2025 et a mené le Maroc en finale de la CAN, à domicile.", en: "Born to Moroccan parents and raised at Real Madrid, the full-back was named African Player of the Year for 2025 and led Morocco to the AFCON final on home soil.", ar: "ابن لأبوين مغربيين وخريج أكاديمية ريال مدريد، اختير أفضل لاعب أفريقي لعام 2025 وقاد المغرب إلى نهائي كأس أمم أفريقيا على أرضه." },
    body: {
      pt: [
        "Achraf Hakimi nasceu em Madri em 4 de novembro de 1998, filho de pais marroquinos: o pai é de Oued Zem, e a mãe, de Ksar el-Kebir. Começou a jogar aos 8 anos no CD Colonia Ofigevi e entrou na base do Real Madrid em 2006.",
        "Estreou no time principal do Real Madrid em 2017 e, na temporada 2017/18, tornou-se o primeiro marroquino a ganhar a Liga dos Campeões da Europa. Depois foi emprestado por dois anos ao Borussia Dortmund, onde chegou a 36,48 km/h numa partida de fevereiro de 2020, recorde de velocidade da Bundesliga.",
        "Em 2020 foi para a Inter de Milão e ganhou o Campeonato Italiano de 2020/21. Em julho de 2021 assinou com o Paris Saint-Germain. Na França, ganhou cinco Campeonatos Franceses seguidos, de 2021/22 a 2025/26, e duas Copas da França. Com o PSG, venceu a Liga dos Campeões de 2024/25, com gol na final, e a de 2025/26. Com três títulos, igualou Samuel Eto'o como o africano que mais vezes ganhou a competição.",
        "Pela seleção marroquina, estreou em 11 de outubro de 2016, num 4 a 0 sobre o Canadá. Na Copa do Mundo de 2022, converteu com uma cavadinha o pênalti decisivo contra a Espanha nas oitavas de final. O Marrocos se tornou a primeira seleção africana a chegar a uma semifinal de Copa e terminou em quarto lugar.",
        "Em 2025, foi eleito o melhor jogador africano do ano pela CAF, o quinto marroquino a receber o prêmio e o primeiro desde Mustapha Hadji, em 1998. Ficou em sexto lugar na Bola de Ouro, a melhor colocação de um marroquino. Na CAN 2025, disputada no Marrocos, a seleção perdeu a final para o Senegal por 1 a 0, na prorrogação. Em março de 2026, a CAF deu o título ao Marrocos, mas em 24 de novembro a Corte Arbitral do Esporte (CAS) devolveu a taça ao Senegal.",
        "Na sexta-feira (13), Hakimi marcou duas vezes, uma delas de falta, na vitória por 5 a 1 sobre o Níger, em Casablanca. Com três vitórias em três jogos, o Marrocos lidera o Grupo A das eliminatórias da CAN 2027."
      ],
      fr: [
        "Achraf Hakimi est né à Madrid le 4 novembre 1998, de parents marocains : son père est originaire d'Oued Zem, sa mère de Ksar el-Kébir. Il a commencé à jouer à 8 ans au CD Colonia Ofigevi avant de rejoindre le centre de formation du Real Madrid en 2006.",
        "Il a débuté en équipe première du Real Madrid en 2017 et, en 2017/18, est devenu le premier Marocain à remporter la Ligue des champions. Prêté ensuite deux ans au Borussia Dortmund, il y a atteint 36,48 km/h lors d'un match de février 2020, record de vitesse en Bundesliga.",
        "En 2020, il a rejoint l'Inter Milan et remporté la Serie A 2020/21. En juillet 2021, il a signé au Paris Saint-Germain. En France, il a gagné cinq championnats de suite, de 2021/22 à 2025/26, et deux Coupes de France. Avec le PSG, il a remporté la Ligue des champions 2024/25, en marquant en finale, puis celle de 2025/26. Avec trois titres, il égale Samuel Eto'o, l'Africain le plus titré de la compétition.",
        "Avec le Maroc, il a fait ses débuts le 11 octobre 2016, lors d'une victoire 4-0 contre le Canada. Au Mondial 2022, il a transformé d'une panenka le tir au but décisif contre l'Espagne en huitièmes de finale. Le Maroc est devenu la première sélection africaine à atteindre une demi-finale de Coupe du monde et a terminé quatrième.",
        "En 2025, il a été élu meilleur joueur africain de l'année par la CAF, cinquième Marocain à recevoir ce prix et premier depuis Mustapha Hadji en 1998. Il a terminé sixième du Ballon d'or, meilleur classement d'un Marocain. Lors de la CAN 2025, organisée au Maroc, la sélection a perdu la finale contre le Sénégal (1-0 après prolongation). En mars 2026, la CAF a attribué le titre au Maroc, mais le 24 novembre le Tribunal arbitral du sport (TAS) l'a rendu au Sénégal.",
        "Vendredi 13 novembre, Hakimi a marqué deux fois, dont un coup franc, lors de la victoire 5-1 contre le Niger à Casablanca. Avec trois victoires en trois matchs, le Maroc mène le groupe A des éliminatoires de la CAN 2027."
      ],
      en: [
        "Achraf Hakimi was born in Madrid on 4 November 1998 to Moroccan parents: his father is from Oued Zem and his mother from Ksar el-Kebir. He started playing at eight at CD Colonia Ofigevi and joined Real Madrid's academy in 2006.",
        "He made his first-team debut for Real Madrid in 2017 and, in 2017/18, became the first Moroccan to win the European Champions League. He then spent two years on loan at Borussia Dortmund, where he reached 36.48 km/h in a February 2020 match, a Bundesliga speed record.",
        "In 2020 he joined Inter Milan and won the 2020/21 Serie A title. In July 2021 he signed for Paris Saint-Germain. In France he has won five league titles in a row, from 2021/22 to 2025/26, and two French Cups. With PSG he won the 2024/25 Champions League, scoring in the final, and the 2025/26 edition. With three titles, he has matched Samuel Eto'o as the African with the most wins in the competition.",
        "He made his Morocco debut on 11 October 2016 in a 4-0 win over Canada. At the 2022 World Cup he chipped home the decisive penalty against Spain in the round of 16. Morocco became the first African team to reach a World Cup semi-final and finished fourth.",
        "In 2025 he was named CAF African Player of the Year, the fifth Moroccan to win the award and the first since Mustapha Hadji in 1998. He finished sixth in the Ballon d'Or, the best ranking for a Moroccan. At AFCON 2025, held in Morocco, the national team lost the final 1-0 to Senegal after extra time. In March 2026 CAF awarded the title to Morocco, but on 24 November the Court of Arbitration for Sport (CAS) returned it to Senegal.",
        "On Friday (13 November), Hakimi scored twice, once from a free kick, in a 5-1 win over Niger in Casablanca. With three wins from three, Morocco lead Group A of AFCON 2027 qualifying."
      ],
      ar: [
        "وُلد أشرف حكيمي في مدريد في 4 نوفمبر 1998 لأبوين مغربيين، فوالده من وادي زم ووالدته من القصر الكبير. بدأ اللعب في الثامنة من عمره في نادي كولونيا أوفيجيفي، ثم التحق بأكاديمية ريال مدريد عام 2006.",
        "ظهر لأول مرة مع الفريق الأول لريال مدريد عام 2017، وفي موسم 2017/18 أصبح أول مغربي يفوز بدوري أبطال أوروبا. ثم انتقل معارًا لعامين إلى بوروسيا دورتموند، حيث بلغت سرعته 36.48 كلم في الساعة في مباراة في فبراير 2020، وهو رقم قياسي في الدوري الألماني.",
        "انتقل عام 2020 إلى إنتر ميلان وفاز بالدوري الإيطالي 2020/21، ثم وقّع في يوليو 2021 لباريس سان جيرمان. وفي فرنسا فاز بخمسة ألقاب متتالية للدوري من 2021/22 إلى 2025/26 وبكأس فرنسا مرتين. ومع باريس سان جيرمان فاز بدوري أبطال أوروبا 2024/25 وسجل في النهائي، ثم بنسخة 2025/26. وبثلاثة ألقاب عادل رقم صامويل إيتو كأكثر الأفارقة تتويجًا بالمسابقة.",
        "خاض أول مباراة مع المنتخب المغربي في 11 أكتوبر 2016 في الفوز 4-0 على كندا. وفي كأس العالم 2022 سجل بطريقة بانينكا ركلة الترجيح الحاسمة أمام إسبانيا في ثمن النهائي، وأصبح المغرب أول منتخب أفريقي يبلغ نصف نهائي كأس العالم وأنهى البطولة رابعًا.",
        "في عام 2025 اختاره الكاف أفضل لاعب أفريقي، ليصبح خامس مغربي يفوز بالجائزة وأول مغربي منذ مصطفى حجي عام 1998. واحتل المركز السادس في الكرة الذهبية، وهو أفضل ترتيب لمغربي. وفي كأس أمم أفريقيا 2025 التي أقيمت في المغرب خسر المنتخب النهائي أمام السنغال 1-0 بعد التمديد. ومنح الكاف اللقب للمغرب في مارس 2026، لكن محكمة التحكيم الرياضي أعادته إلى السنغال في 24 نوفمبر.",
        "ويوم الجمعة 13 نوفمبر سجل حكيمي هدفين، أحدهما من ضربة حرة، في الفوز 5-1 على النيجر في الدار البيضاء. وبثلاثة انتصارات في ثلاث مباريات يتصدر المغرب المجموعة A في تصفيات كأس أمم أفريقيا 2027."
      ]
    },
    sources: [
      ["Wikipedia (Achraf Hakimi)", "https://en.wikipedia.org/wiki/Achraf_Hakimi"],
      ["Africa Top Sports", "https://africatopsports.com/football/elim-can-2027-maroc-5-1-niger-une-demonstration-des-lions-de-latlas-face-au-niger-a-casablanca/"],
      ["Al Jazeera (CAS)", "https://www.aljazeera.com/sports/2026/11/24/senegal-reinstated-as-2025-africa-cup-of-nations-winners-over-morocco"],
      ["AllAfrica (CAS)", "https://allafrica.com/stories/202611250080.html"]
    ]
  },
  {
    slug: "especial-futebol-feminino-africano-cresce", foco: [], especial: true, cat: "fem", paises: ["RSA", "MAR"], tags: ["fem", "clf"], date: "2026-11-14T10:00",
    cover: { big: "6ª", cx: "82%", small: { pt: "final da Liga dos Campeões Feminina da CAF", fr: "finale de la Ligue des champions féminine de la CAF", en: "CAF Women's Champions League final", ar: "نهائي دوري أبطال أفريقيا للسيدات" } },
    title: { pt: "Mais dinheiro, mais público e novas campeãs: o crescimento do futebol feminino africano", fr: "Plus d'argent, plus de public et de nouvelles championnes : l'essor du football féminin africain", en: "More money, bigger crowds and new champions: the rise of African women's football", ar: "أموال أكثر وجمهور أكبر وبطلات جديدات: صعود كرة القدم النسائية في أفريقيا" },
    lead: { pt: "Criada em 2020, a Liga dos Campeões Feminina da CAF chega à sexta final neste domingo, com Mamelodi Sundowns e AS FAR, as duas maiores campeãs.", fr: "Créée en 2020, la Ligue des champions féminine de la CAF vit sa sixième finale ce dimanche, entre Mamelodi Sundowns et l'AS FAR, les deux clubs les plus titrés.", en: "Created in 2020, the CAF Women's Champions League reaches its sixth final on Sunday, between Mamelodi Sundowns and AS FAR, its two most successful clubs.", ar: "يبلغ دوري أبطال أفريقيا للسيدات، الذي أنشئ عام 2020، نهائيه السادس يوم الأحد بين ماميلودي صنداونز والجيش الملكي، أكثر ناديين تتويجًا." },
    body: {
      pt: [
        "A CAF decidiu criar a Liga dos Campeões Feminina em 30 de junho de 2020, na mesma reunião em que cancelou a CAN Feminina daquele ano por causa da covid-19. A primeira final foi em 2021, no Cairo, sem público: Mamelodi Sundowns 2 x 0 Hasaacas Ladies, de Gana.",
        "O torneio reúne oito clubes na fase final, saídos de eliminatórias nas seis zonas da CAF. O prêmio da campeã subiu de 400 mil para 600 mil dólares a partir de 2024, e o da vice, de 250 mil para 400 mil. A competição também abre portas na FIFA: o AS FAR, campeão de 2025, foi o primeiro clube a representar a CAF na primeira Copa dos Campeões Feminina da FIFA.",
        "As finais mostram o equilíbrio entre o sul e o norte do continente. O Mamelodi Sundowns, da África do Sul, ganhou em 2021 e 2023; o AS FAR, do Marrocos, em 2022 e 2025; e o TP Mazembe, da RD Congo, em 2024. Neste domingo (15), em Ismailia, no Egito, Sundowns e AS FAR decidem quem será o primeiro tricampeão.",
        "Na CAN Feminina, o crescimento também aparece. O torneio passou de 8 para 12 seleções em 2022. Na edição de 2024, disputada em 2025, o prêmio total subiu 45%, para 3,475 milhões de dólares, e o da campeã dobrou, para 1 milhão. O recorde de público é de 45.562 torcedores, na semifinal entre Marrocos e Nigéria, em 18 de julho de 2022, no Estádio Príncipe Moulay Abdellah, em Rabat.",
        "A Nigéria continua a maior potência, com 10 títulos, o último na edição de 2024. Mas o mapa está mudando: a África do Sul foi campeã em 2022, e Camarões conquistou em 2026 o primeiro título, com 3 a 0 sobre o Malawi na final."
      ],
      fr: [
        "La CAF a décidé de créer la Ligue des champions féminine le 30 juin 2020, lors de la réunion où elle a annulé la CAN féminine de cette année-là en raison du Covid-19. La première finale s'est jouée en 2021 au Caire, à huis clos : Mamelodi Sundowns 2-0 Hasaacas Ladies, du Ghana.",
        "Le tournoi final réunit huit clubs, issus d'éliminatoires dans les six zones de la CAF. La prime du vainqueur est passée de 400 000 à 600 000 dollars à partir de 2024, celle du finaliste de 250 000 à 400 000. La compétition ouvre aussi les portes de la FIFA : l'AS FAR, sacrée en 2025, a été le premier club à représenter la CAF à la première Coupe des champions féminine de la FIFA.",
        "Les finales montrent l'équilibre entre le sud et le nord du continent. Mamelodi Sundowns, d'Afrique du Sud, s'est imposé en 2021 et 2023 ; l'AS FAR, du Maroc, en 2022 et 2025 ; le TP Mazembe, de RD Congo, en 2024. Ce dimanche 15 novembre, à Ismaïlia, en Égypte, Sundowns et l'AS FAR se disputent le premier triplé.",
        "La CAN féminine grandit aussi. Le tournoi est passé de 8 à 12 sélections en 2022. Pour l'édition 2024, jouée en 2025, la dotation totale a augmenté de 45 %, à 3,475 millions de dollars, et la prime de la championne a doublé, à 1 million. Le record d'affluence est de 45 562 spectateurs, pour la demi-finale Maroc-Nigeria du 18 juillet 2022, au stade Prince Moulay Abdellah de Rabat.",
        "Le Nigeria reste la première puissance, avec 10 titres, le dernier lors de l'édition 2024. Mais la carte change : l'Afrique du Sud a été sacrée en 2022, et le Cameroun a remporté en 2026 son premier titre, 3-0 contre le Malawi en finale."
      ],
      en: [
        "CAF decided to create the Women's Champions League on 30 June 2020, at the same meeting where it cancelled that year's Women's AFCON because of Covid-19. The first final was played in 2021 in Cairo, behind closed doors: Mamelodi Sundowns 2-0 Hasaacas Ladies of Ghana.",
        "The final tournament brings together eight clubs that come through qualifiers in CAF's six zones. The winners' prize rose from 400,000 to 600,000 dollars from 2024, and the runners-up's from 250,000 to 400,000. The competition also opens FIFA's doors: AS FAR, the 2025 champions, were the first club to represent CAF at the first FIFA Women's Champions Cup.",
        "The finals show a balance between the south and the north of the continent. South Africa's Mamelodi Sundowns won in 2021 and 2023, Morocco's AS FAR in 2022 and 2025, and DR Congo's TP Mazembe in 2024. On Sunday (15 November), in Ismailia, Egypt, Sundowns and AS FAR play to become the first three-time champions.",
        "The Women's AFCON is growing too. The tournament went from 8 to 12 teams in 2022. For the 2024 edition, played in 2025, total prize money rose 45% to 3.475 million dollars, and the winners' prize doubled to 1 million. The attendance record is 45,562, for the Morocco v Nigeria semi-final on 18 July 2022 at the Prince Moulay Abdellah Stadium in Rabat.",
        "Nigeria remain the leading power, with 10 titles, the latest at the 2024 edition. But the map is changing: South Africa won in 2022, and Cameroon won their first title in 2026, beating Malawi 3-0 in the final."
      ],
      ar: [
        "قرر الكاف إنشاء دوري أبطال أفريقيا للسيدات في 30 يونيو 2020، في الاجتماع نفسه الذي ألغى فيه كأس أمم أفريقيا للسيدات لذلك العام بسبب جائحة كوفيد-19. وأقيم النهائي الأول عام 2021 في القاهرة دون جمهور، وفاز فيه ماميلودي صنداونز على هاساكاس ليديز الغاني 2-0.",
        "تجمع البطولة في أدوارها النهائية ثمانية أندية تتأهل عبر تصفيات في مناطق الكاف الست. وارتفعت جائزة البطل من 400 ألف إلى 600 ألف دولار ابتداء من 2024، وجائزة الوصيف من 250 ألفًا إلى 400 ألف. كما تفتح البطولة أبواب الفيفا: فقد كان الجيش الملكي، بطل 2025، أول نادٍ يمثل الكاف في أول نسخة من كأس أبطال الفيفا للسيدات.",
        "تكشف النهائيات توازنًا بين جنوب القارة وشمالها: فاز ماميلودي صنداونز الجنوب أفريقي عامي 2021 و2023، والجيش الملكي المغربي عامي 2022 و2025، وتي بي مازيمبي الكونغولي عام 2024. ويوم الأحد 15 نوفمبر في الإسماعيلية بمصر، يتنافس صنداونز والجيش الملكي على أن يصبح أحدهما أول من يتوج باللقب ثلاث مرات.",
        "وتنمو كأس أمم أفريقيا للسيدات أيضًا، إذ ارتفع عدد المنتخبات من 8 إلى 12 عام 2022. وفي نسخة 2024 التي أقيمت عام 2025 زادت الجوائز الإجمالية 45% لتبلغ 3.475 مليون دولار، وتضاعفت جائزة البطل إلى مليون دولار. والرقم القياسي للحضور 45,562 متفرجًا في نصف النهائي بين المغرب ونيجيريا في 18 يوليو 2022 على ملعب الأمير مولاي عبد الله في الرباط.",
        "وتبقى نيجيريا القوة الأولى بعشرة ألقاب، آخرها في نسخة 2024. لكن الخريطة تتغير: فقد توجت جنوب أفريقيا عام 2022، وأحرزت الكاميرون لقبها الأول عام 2026 بالفوز على مالاوي 3-0 في النهائي."
      ]
    },
    sources: [
      ["Wikipedia (CAF Women's Champions League)", "https://en.wikipedia.org/wiki/CAF_Women%27s_Champions_League"],
      ["Wikipedia (Women's Africa Cup of Nations)", "https://en.wikipedia.org/wiki/Women%27s_Africa_Cup_of_Nations"]
    ]
  },
  {
    slug: "marrocos-egito-goleiam-mali-vira", foco: [], cat: "can", tags: ["can", "sel"], date: "2026-11-13T22:30",
    cover: { big: "5–1", cx: "82%", small: { pt: "Marrocos × Níger · Grupo A", fr: "Maroc × Niger · Groupe A", en: "Morocco × Niger · Group A", ar: "المغرب × النيجر · المجموعة A" } },
    title: { pt: "Marrocos e Egito goleiam, e Mali vira sobre Ruanda nas eliminatórias", fr: "Le Maroc et l'Égypte déroulent, le Mali renverse le Rwanda", en: "Morocco and Egypt run riot as Mali come from behind to beat Rwanda", ar: "المغرب ومصر يكتسحان، ومالي تقلب الطاولة على رواندا" },
    lead: { pt: "Hakimi marcou duas vezes nos 5 a 1 sobre o Níger em Casablanca, e Salah fez dois nos 5 a 0 do Egito sobre o Malawi.", fr: "Hakimi a marqué deux fois lors du 5-1 contre le Niger à Casablanca, et Salah a signé un doublé lors du 5-0 de l'Égypte contre le Malawi.", en: "Hakimi scored twice in a 5-1 win over Niger in Casablanca, and Salah got two in Egypt's 5-0 win over Malawi.", ar: "سجل حكيمي هدفين في الفوز 5-1 على النيجر في الدار البيضاء، وسجل صلاح هدفين في فوز مصر 5-0 على مالاوي." },
    body: {
      pt: [
        "No Estádio Mohammed V, em Casablanca, o Marrocos venceu o Níger por 5 a 1 nesta sexta-feira (13). Yassir Zabiri abriu o placar aos 4 minutos, com passe de Brahim Díaz, e Achraf Hakimi marcou duas vezes, uma delas de falta antes do intervalo. Youssef En-Nesyri e Ayoub Oufkir completaram, e Mohamed Ali descontou para o Níger. Com três vitórias em três jogos, o Marrocos lidera o Grupo A com 9 pontos, três à frente do Gabão.",
        "No Estádio Internacional do Cairo, o Egito goleou o Malawi por 5 a 0. Nasser Maher, Omar Marmoush e Mohamed Hany marcaram no primeiro tempo, e Mohamed Salah fez dois no fim, o segundo de pênalti. O Egito lidera o Grupo B com 7 pontos.",
        "Em Bamako, no Estádio 26 de Março, o Mali virou sobre Ruanda e venceu por 3 a 2. Jojea Kwizera e Phanuel Kavita colocaram os ruandeses na frente duas vezes, e Kamory Doumbia e Moussa Kounfolo Yeo empataram. Mamadou Camara fez o gol da vitória aos 84 minutos. O Mali soma 9 pontos e lidera o Grupo K, três à frente de Ruanda. As duas seleções voltam a se enfrentar na terça-feira (17), em Kigali.",
        "A 3ª rodada termina no sábado (14), com Uganda x Botsuana, Argélia x Togo e Angola x Sudão do Sul."
      ],
      fr: [
        "Au stade Mohammed-V de Casablanca, le Maroc a battu le Niger 5-1 ce vendredi 13 novembre. Yassir Zabiri a ouvert le score à la 4e minute sur une passe de Brahim Díaz, et Achraf Hakimi a marqué deux fois, dont un coup franc avant la pause. Youssef En-Nesyri et Ayoub Oufkir ont complété la marque, Mohamed Ali réduisant l'écart pour le Niger. Avec trois victoires en trois matchs, le Maroc mène le groupe A avec 9 points, trois de plus que le Gabon.",
        "Au stade international du Caire, l'Égypte a battu le Malawi 5-0. Nasser Maher, Omar Marmoush et Mohamed Hany ont marqué en première période, puis Mohamed Salah a signé un doublé en fin de match, le second sur penalty. L'Égypte mène le groupe B avec 7 points.",
        "À Bamako, au stade du 26-Mars, le Mali a renversé le Rwanda 3-2. Jojea Kwizera et Phanuel Kavita ont donné deux fois l'avantage aux Rwandais, Kamory Doumbia et Moussa Kounfolo Yeo égalisant à chaque fois. Mamadou Camara a marqué le but de la victoire à la 84e minute. Le Mali compte 9 points et mène le groupe K, trois de plus que le Rwanda. Les deux équipes se retrouvent mardi 17 novembre à Kigali.",
        "La 3e journée s'achève samedi 14 novembre avec Ouganda-Botswana, Algérie-Togo et Angola-Soudan du Sud."
      ],
      en: [
        "At the Stade Mohammed V in Casablanca, Morocco beat Niger 5-1 on Friday (13 November). Yassir Zabiri opened the scoring on 4 minutes from a Brahim Díaz pass, and Achraf Hakimi scored twice, one of them a free kick before half-time. Youssef En-Nesyri and Ayoub Oufkir completed the rout, with Mohamed Ali pulling one back for Niger. With three wins from three, Morocco lead Group A on 9 points, three ahead of Gabon.",
        "At Cairo International Stadium, Egypt beat Malawi 5-0. Nasser Maher, Omar Marmoush and Mohamed Hany scored in the first half, and Mohamed Salah added two late on, the second from the penalty spot. Egypt lead Group B on 7 points.",
        "In Bamako, at the Stade du 26-Mars, Mali came from behind to beat Rwanda 3-2. Jojea Kwizera and Phanuel Kavita twice put Rwanda ahead, and Kamory Doumbia and Moussa Kounfolo Yeo equalised each time. Mamadou Camara scored the winner on 84 minutes. Mali have 9 points and lead Group K, three ahead of Rwanda. The sides meet again on Tuesday (17 November) in Kigali.",
        "Matchday 3 ends on Saturday (14 November) with Uganda v Botswana, Algeria v Togo and Angola v South Sudan."
      ],
      ar: [
        "على ملعب محمد الخامس في الدار البيضاء فاز المغرب على النيجر 5-1 يوم الجمعة 13 نوفمبر. افتتح ياسر الزبيري التسجيل في الدقيقة 4 بتمريرة من إبراهيم دياز، وسجل أشرف حكيمي هدفين أحدهما من ضربة حرة قبل الاستراحة. وأضاف يوسف النصيري وأيوب أوفقير هدفين، فيما قلّص محمد علي الفارق للنيجر. وبثلاثة انتصارات في ثلاث مباريات يتصدر المغرب المجموعة A بـ9 نقاط، بفارق ثلاث نقاط عن الغابون.",
        "وعلى استاد القاهرة الدولي اكتسحت مصر مالاوي 5-0. سجل ناصر ماهر وعمر مرموش ومحمد هاني في الشوط الأول، وأضاف محمد صلاح هدفين في نهاية المباراة، الثاني من ركلة جزاء. وتتصدر مصر المجموعة B بـ7 نقاط.",
        "وفي باماكو، على ملعب 26 مارس، قلبت مالي تأخرها أمام رواندا وفازت 3-2. تقدمت رواندا مرتين عبر جوجيا كويزيرا وفانويل كافيتا، وأدرك كاموري دومبيا وموسى كونفولو ييو التعادل في كل مرة. وسجل مامادو كامارا هدف الفوز في الدقيقة 84. وتملك مالي 9 نقاط في صدارة المجموعة K بفارق ثلاث نقاط عن رواندا. ويلتقي المنتخبان مجدداً يوم الثلاثاء 17 نوفمبر في كيغالي.",
        "وتختتم الجولة الثالثة يوم السبت 14 نوفمبر بمباريات أوغندا وبوتسوانا، والجزائر وتوغو، وأنغولا وجنوب السودان."
      ]
    },
    sources: [
      ["Africa Top Sports", "https://africatopsports.com/football/elim-can-2027-maroc-5-1-niger-une-demonstration-des-lions-de-latlas-face-au-niger-a-casablanca/"],
      ["Le360", "https://sport.le360.ma/football/can/eliminatoires-de-la-can-2027-portes-par-un-grand-hakimi-les-lions-de-latlas-surclassent-le-niger_IZWJHTV4XNEQLOEVER4UUQFD24/"],
      ["Africa Soccer", "https://africasoccer.com/afcon-2027-qualifiers-egypt-thrash-malawi-5-0-to-extend-group-b-lead/"],
      ["Sport News Africa", "https://sportnewsafrica.com/actualites/can-2027-mali-rwanda-3-2-debrief/"]
    ]
  },
  {
    slug: "libia-vence-tunisia-em-sfax", foco: [], cat: "can", tags: ["can", "sel"], date: "2026-11-13T18:30",
    cover: { big: "0–2", cx: "18%", small: { pt: "Tunísia × Líbia · Grupo H", fr: "Tunisie × Libye · Groupe H", en: "Tunisia × Libya · Group H", ar: "تونس × ليبيا · المجموعة H" } },
    title: { pt: "Líbia vence a Tunísia em Sfax; Nigéria se recupera e Quênia arranca empate da África do Sul", fr: "La Libye bat la Tunisie à Sfax ; le Nigeria se relance et le Kenya arrache le nul en Afrique du Sud", en: "Libya beat Tunisia in Sfax as Nigeria bounce back and Kenya snatch a draw in South Africa", ar: "ليبيا تفوز على تونس في صفاقس، ونيجيريا تستعيد توازنها، وكينيا تنتزع التعادل من جنوب أفريقيا" },
    lead: { pt: "Na tarde desta sexta-feira (13) das eliminatórias da CAN 2027, Gabão, Burkina Faso e Cabo Verde também venceram.", fr: "Ce vendredi 13 novembre après-midi, dans les éliminatoires de la CAN 2027, le Gabon, le Burkina Faso et le Cap-Vert ont aussi gagné.", en: "On Friday afternoon (13 November) in AFCON 2027 qualifying, Gabon, Burkina Faso and Cape Verde also won.", ar: "وفي مساء الجمعة 13 نوفمبر من تصفيات كأس أمم أفريقيا 2027 فازت أيضاً الغابون وبوركينا فاسو والرأس الأخضر." },
    body: {
      pt: [
        "A Tunísia perdeu em casa para a Líbia por 2 a 0, no Estádio Taïeb Mhiri, em Sfax. Ali Youssef abriu o placar de pênalti no fim do primeiro tempo, após falta de Ali Maaloul, e Hamdou Elhouni fez o segundo aos 64 minutos, em contra-ataque. A Tunísia ainda teve um gol anulado por impedimento. No Grupo H, a Líbia soma 4 pontos, os mesmos de Uganda, que tem um jogo a menos; a Tunísia tem 2. Como Uganda já tem vaga garantida como país-sede, o grupo vale só mais uma vaga.",
        "Em Uyo, a Nigéria venceu a Tanzânia por 3 a 1 e se recuperou da derrota para a Guiné-Bissau. Alhassan Yusuf marcou logo no começo, com passe de Ademola Lookman, e Alphonce Msanga empatou ainda no primeiro tempo. Na segunda etapa, Tolu Arokodare marcou duas vezes. A Nigéria chega a 6 pontos, um a menos que a líder Guiné-Bissau. As duas seleções voltam a se enfrentar na terça-feira (17), em Zanzibar.",
        "No Orlando Stadium, em Soweto, a África do Sul de Pitso Mosimane empatou por 2 a 2 com o Quênia de Benni McCarthy. Os sul-africanos saíram na frente com gol contra de Amos Wanjala, e Michael Olunga empatou de pênalti antes do intervalo. Relebohile Mofokeng recolocou a África do Sul em vantagem no segundo tempo, mas Ryan Ogam empatou no último minuto. A África do Sul lidera o Grupo D com 7 pontos, um à frente da Guiné.",
        "O Gabão bateu o Lesoto por 2 a 0, com dois gols de Denis Bouanga no segundo tempo, e chegou a 6 pontos no Grupo A, os mesmos do Marrocos, que ainda joga nesta sexta. Em Ouagadougou, Burkina Faso venceu a Mauritânia por 1 a 0, com gol de Elohim Kaboré nos acréscimos, e alcançou o Benin no topo do Grupo F, com 7 pontos. Em Praia, Cabo Verde conquistou a primeira vitória nas eliminatórias: 4 a 2 sobre a Libéria, com gols de Ayoni dos Santos, Djé Tavares, Dailon Livramento e Derensili Fernandes."
      ],
      fr: [
        "La Tunisie s'est inclinée 2-0 à domicile face à la Libye, au stade Taïeb Mhiri de Sfax. Ali Youssef a ouvert le score sur penalty en fin de première période, après une faute d'Ali Maaloul, et Hamdou Elhouni a doublé la mise à la 64e minute en contre-attaque. La Tunisie a aussi vu un but refusé pour hors-jeu. Dans le groupe H, la Libye compte 4 points, autant que l'Ouganda, qui a un match en moins ; la Tunisie en a 2. L'Ouganda étant qualifié d'office comme pays hôte, il ne reste qu'une place dans ce groupe.",
        "À Uyo, le Nigeria a battu la Tanzanie 3-1 et s'est relancé après sa défaite contre la Guinée-Bissau. Alhassan Yusuf a marqué d'entrée sur une passe d'Ademola Lookman, et Alphonce Msanga a égalisé avant la pause. En seconde période, Tolu Arokodare a signé un doublé. Le Nigeria compte 6 points, un de moins que la Guinée-Bissau, en tête. Les deux équipes se retrouvent mardi 17 novembre à Zanzibar.",
        "À l'Orlando Stadium de Soweto, l'Afrique du Sud de Pitso Mosimane a fait match nul 2-2 avec le Kenya de Benni McCarthy. Les Sud-Africains ont ouvert le score sur un but contre son camp d'Amos Wanjala, avant que Michael Olunga n'égalise sur penalty avant la pause. Relebohile Mofokeng a redonné l'avantage à l'Afrique du Sud en seconde période, mais Ryan Ogam a égalisé dans la dernière minute. L'Afrique du Sud mène le groupe D avec 7 points, un de plus que la Guinée.",
        "Le Gabon a battu le Lesotho 2-0 grâce à un doublé de Denis Bouanga en seconde période, et compte 6 points dans le groupe A, autant que le Maroc, qui joue plus tard ce vendredi. À Ouagadougou, le Burkina Faso a battu la Mauritanie 1-0 sur un but d'Elohim Kaboré dans le temps additionnel et rejoint le Bénin en tête du groupe F, avec 7 points. À Praia, le Cap-Vert a signé sa première victoire dans ces éliminatoires : 4-2 contre le Liberia, avec des buts d'Ayoni dos Santos, Djé Tavares, Dailon Livramento et Derensili Fernandes."
      ],
      en: [
        "Tunisia lost 2-0 at home to Libya at the Stade Taïeb Mhiri in Sfax. Ali Youssef scored a penalty late in the first half after a foul by Ali Maaloul, and Hamdou Elhouni added the second on 64 minutes on the counter-attack. Tunisia also had a goal ruled out for offside. In Group H, Libya have 4 points, the same as Uganda, who have a game in hand; Tunisia have 2. With Uganda already qualified as a host nation, only one more place is available in the group.",
        "In Uyo, Nigeria beat Tanzania 3-1 to recover from their defeat by Guinea-Bissau. Alhassan Yusuf scored early from an Ademola Lookman pass, and Alphonce Msanga equalised before half-time. In the second half Tolu Arokodare scored twice. Nigeria move to 6 points, one behind leaders Guinea-Bissau. The sides meet again on Tuesday (17 November) in Zanzibar.",
        "At Orlando Stadium in Soweto, Pitso Mosimane's South Africa drew 2-2 with Benni McCarthy's Kenya. South Africa went ahead through an Amos Wanjala own goal, and Michael Olunga levelled from the penalty spot before the break. Relebohile Mofokeng put South Africa back in front in the second half, but Ryan Ogam equalised in the final minute. South Africa lead Group D on 7 points, one ahead of Guinea.",
        "Gabon beat Lesotho 2-0 with two second-half goals from Denis Bouanga and have 6 points in Group A, the same as Morocco, who play later on Friday. In Ouagadougou, Burkina Faso beat Mauritania 1-0 with an Elohim Kaboré goal in stoppage time and joined Benin at the top of Group F on 7 points. In Praia, Cape Verde won for the first time in this campaign, 4-2 against Liberia, with goals from Ayoni dos Santos, Djé Tavares, Dailon Livramento and Derensili Fernandes."
      ],
      ar: [
        "خسرت تونس على أرضها أمام ليبيا 0-2 على ملعب الطيب المهيري في صفاقس. افتتح علي يوسف التسجيل من ركلة جزاء في نهاية الشوط الأول بعد خطأ من علي معلول، وأضاف حمدو الهوني الهدف الثاني في الدقيقة 64 من هجمة مرتدة. وألغي لتونس هدف بداعي التسلل. وفي المجموعة H تملك ليبيا 4 نقاط، مثل أوغندا التي لعبت مباراة أقل، ولتونس نقطتان. وبما أن أوغندا ضمنت مكانها بصفتها دولة مضيفة، لم يبق في المجموعة سوى بطاقة واحدة.",
        "وفي أويو فازت نيجيريا على تنزانيا 3-1 واستعادت توازنها بعد الخسارة أمام غينيا بيساو. سجل الحسن يوسف في البداية بتمريرة من أديمولا لوكمان، وأدرك ألفونس مسانغا التعادل قبل الاستراحة. وفي الشوط الثاني سجل تولو أروكوداري هدفين. وترفع نيجيريا رصيدها إلى 6 نقاط بفارق نقطة عن غينيا بيساو المتصدرة. ويلتقي المنتخبان مجدداً يوم الثلاثاء 17 نوفمبر في زنجبار.",
        "وعلى ملعب أورلاندو في سويتو تعادلت جنوب أفريقيا بقيادة بيتسو موسيماني مع كينيا بقيادة بيني مكارثي 2-2. تقدمت جنوب أفريقيا بهدف عكسي من أموس وانجالا، وأدرك مايكل أولونغا التعادل من ركلة جزاء قبل الاستراحة. وأعاد ريليبوهيلي موفوكنغ التقدم لجنوب أفريقيا في الشوط الثاني، لكن رايان أوغام عادل النتيجة في الدقيقة الأخيرة. وتتصدر جنوب أفريقيا المجموعة D بـ7 نقاط بفارق نقطة عن غينيا.",
        "وفازت الغابون على ليسوتو 2-0 بهدفين لدينيس بوانغا في الشوط الثاني، ورفعت رصيدها إلى 6 نقاط في المجموعة A، مثل المغرب الذي يلعب لاحقاً يوم الجمعة. وفي واغادوغو فازت بوركينا فاسو على موريتانيا 1-0 بهدف لإلوهيم كابوري في الوقت بدل الضائع، ولحقت ببنين في صدارة المجموعة F بـ7 نقاط. وفي برايا حققت الرأس الأخضر فوزها الأول في التصفيات بنتيجة 4-2 على ليبيريا، بأهداف أيوني دوس سانتوس وجيه تافاريس ودايلون ليفرامنتو وديرينسيلي فرنانديز."
      ]
    },
    sources: [
      ["Réalités", "https://realites.com.tn/fr/qualifications-can-2027-la-tunisie-chute-a-domicile-face-a-la-libye/"],
      ["Africa Soccer", "https://africasoccer.com/arokodare-nigeria-tanzania-afcon-win/"],
      ["TVC News", "https://www.tvcnews.tv/afcon-qualifiers-arokodare-nets-brace-as-seagles-trash-tanzania-3-1/"],
      ["The Citizen", "https://www.citizen.co.za/sport/soccer/pitsos-bafana-rocked-by-bennis-kenya-in-afcon-draw/"],
      ["Afrik-Foot", "https://www.afrik-foot.com/can-2027-q-la-tunisie-sombre-bouanga-porte-le-gabon-le-burkina-faso-sarrache-le-cap-vert-gagne-enfin"],
      ["Balai", "https://www.balai.cv/noticias/cabo-verde-vence-liberia-por-4-2-e-conquista-primeira-vitoria-na-qualificacao-para-o-can-2027/"]
    ]
  },
  {
    slug: "etiopia-vence-mocambique", foco: ["ETH", "MOZ"], cat: "can", tags: ["can", "sel"], date: "2026-11-13T15:30",
    cover: { big: "0–1", cx: "18%", small: { pt: "Moçambique × Etiópia · Grupo J", fr: "Mozambique × Éthiopie · Groupe J", en: "Mozambique × Ethiopia · Group J", ar: "موزمبيق × إثيوبيا · المجموعة J" } },
    title: { pt: "Etiópia vence Moçambique fora de casa com gol aos 87 minutos", fr: "L'Éthiopie s'impose au Mozambique sur un but à la 87e minute", en: "Ethiopia win in Mozambique with an 87th-minute goal", ar: "إثيوبيا تفوز في موزمبيق بهدف في الدقيقة 87" },
    lead: { pt: "No mesmo horário, Zâmbia e Burundi empataram por 1 a 1, e Comores e Congo ficaram no 0 a 0 em Moroni.", fr: "Au même moment, la Zambie et le Burundi ont fait match nul 1-1, et les Comores et le Congo se sont neutralisés 0-0 à Moroni.", en: "At the same time, Zambia and Burundi drew 1-1, and Comoros and Congo played out a goalless draw in Moroni.", ar: "وفي التوقيت نفسه تعادلت زامبيا وبوروندي 1-1، وانتهت مباراة جزر القمر والكونغو بالتعادل السلبي في موروني." },
    body: {
      pt: [
        "A Etiópia conquistou nesta sexta-feira (13) a primeira vitória nas eliminatórias da CAN 2027: 1 a 0 sobre Moçambique, fora de casa. O gol saiu aos 87 minutos, com Canaan Markneh, depois de um jogo sem gols por quase todo o tempo.",
        "Com o resultado, a Etiópia chega a 3 pontos no Grupo J. Moçambique, que vinha invicto, fica com 4, atrás do líder Senegal, que tem 7. As duas seleções voltam a se enfrentar na terça-feira (17).",
        "Pelo Grupo I, Zâmbia e Burundi empataram por 1 a 1. Edward Chilufya abriu o placar para os zambianos aos 65 minutos, e Jean Girumugisha empatou aos 83. A Zâmbia soma 4 pontos, e o Burundi, 2. Os dois times se reencontram na terça-feira (17).",
        "Em Moroni, no Estádio de Malouzini, Comores e Congo ficaram no 0 a 0 pelo Grupo G. Os comorenses têm 4 pontos, atrás de Camarões, que tem 7; o Congo tem 2. O jogo de volta será na terça-feira (17), em Brazzaville."
      ],
      fr: [
        "L'Éthiopie a signé ce vendredi 13 novembre sa première victoire dans les éliminatoires de la CAN 2027 : 1-0 au Mozambique. Canaan Markneh a marqué à la 87e minute, au terme d'un match resté sans but presque jusqu'au bout.",
        "Avec ce succès, l'Éthiopie compte 3 points dans le groupe J. Le Mozambique, qui était invaincu, reste à 4 points, derrière le leader sénégalais (7 points). Les deux équipes se retrouvent mardi 17 novembre.",
        "Dans le groupe I, la Zambie et le Burundi ont fait match nul 1-1. Edward Chilufya a ouvert le score pour les Zambiens à la 65e minute, et Jean Girumugisha a égalisé à la 83e. La Zambie compte 4 points, le Burundi 2. Les deux équipes se retrouvent mardi 17 novembre.",
        "À Moroni, au stade de Malouzini, les Comores et le Congo se sont neutralisés 0-0 dans le groupe G. Les Comoriens ont 4 points, derrière le Cameroun (7) ; le Congo en a 2. Le match retour aura lieu mardi 17 novembre à Brazzaville."
      ],
      en: [
        "Ethiopia earned their first win of AFCON 2027 qualifying on Friday (13 November): 1-0 away to Mozambique. Canaan Markneh scored on 87 minutes after a match that stayed goalless for almost the whole game.",
        "The result takes Ethiopia to 3 points in Group J. Mozambique, unbeaten until now, stay on 4, behind leaders Senegal on 7. The sides meet again on Tuesday (17 November).",
        "In Group I, Zambia and Burundi drew 1-1. Edward Chilufya put Zambia ahead on 65 minutes and Jean Girumugisha equalised on 83. Zambia have 4 points and Burundi 2. They meet again on Tuesday (17 November).",
        "In Moroni, at the Stade de Malouzini, Comoros and Congo drew 0-0 in Group G. Comoros have 4 points, behind Cameroon on 7; Congo have 2. The return match is on Tuesday (17 November) in Brazzaville."
      ],
      ar: [
        "حققت إثيوبيا يوم الجمعة 13 نوفمبر فوزها الأول في تصفيات كأس أمم أفريقيا 2027، بنتيجة 1-0 على موزمبيق خارج أرضها. وسجل كنعان ماركنه الهدف في الدقيقة 87 بعد مباراة بقيت بلا أهداف حتى قرب النهاية.",
        "بهذه النتيجة ترفع إثيوبيا رصيدها إلى 3 نقاط في المجموعة J. ويبقى رصيد موزمبيق، التي لم تكن قد خسرت من قبل، عند 4 نقاط خلف السنغال المتصدرة بـ7 نقاط. ويلتقي المنتخبان مجدداً يوم الثلاثاء 17 نوفمبر.",
        "وفي المجموعة I تعادلت زامبيا وبوروندي 1-1. افتتح إدوارد شيلوفيا التسجيل لزامبيا في الدقيقة 65، وأدرك جان جيروموغيشا التعادل في الدقيقة 83. ولزامبيا 4 نقاط ولبوروندي نقطتان. ويلتقي المنتخبان مجدداً يوم الثلاثاء 17 نوفمبر.",
        "وفي موروني، على ملعب مالوزيني، تعادلت جزر القمر والكونغو دون أهداف في المجموعة G. ولجزر القمر 4 نقاط خلف الكاميرون صاحبة 7 نقاط، وللكونغو نقطتان. وتقام مباراة الإياب يوم الثلاثاء 17 نوفمبر في برازافيل."
      ]
    },
    sources: [
      ["CAF", "https://www.cafonline.com/afcon2025/news/totalenergies-caf-afcon-2027-qualifiers-ethiopia-stun-mozambique-as-burundi-silence-zambia-and-comoros-held-by-congo/"],
      ["Africa Soccer", "https://africasoccer.com/afcon-2027-qualifiers-ethiopia-stun-mozambique/"]
    ]
  },
  {
    slug: "senegal-costa-do-marfim-camaroes-vencem", foco: [], cat: "can", tags: ["can", "sel"], date: "2026-11-13T09:00",
    cover: { big: "4–1", cx: "82%", small: { pt: "Senegal × Sudão · Grupo J", fr: "Sénégal × Soudan · Groupe J", en: "Senegal × Sudan · Group J", ar: "السنغال × السودان · المجموعة J" } },
    title: { pt: "Senegal goleia o Sudão; Costa do Marfim e Camarões vencem e lideram seus grupos", fr: "Le Sénégal corrige le Soudan ; la Côte d'Ivoire et le Cameroun gagnent et mènent leurs groupes", en: "Senegal thrash Sudan as Côte d'Ivoire and Cameroon win to lead their groups", ar: "السنغال تكتسح السودان، وكوت ديفوار والكاميرون تفوزان وتتصدران مجموعتيهما" },
    lead: { pt: "A quinta-feira (12) das eliminatórias da CAN 2027 teve ainda vitórias de Benin e Guiné e empates de Guiné Equatorial e Madagascar.", fr: "Le jeudi 12 novembre des éliminatoires de la CAN 2027 a aussi vu les victoires du Bénin et de la Guinée, et les nuls de la Guinée équatoriale et de Madagascar.", en: "Thursday's AFCON 2027 qualifiers also brought wins for Benin and Guinea and draws for Equatorial Guinea and Madagascar.", ar: "وشهد يوم الخميس 12 نوفمبر من تصفيات كأس أمم أفريقيا 2027 أيضاً فوز بنين وغينيا، وتعادل غينيا الاستوائية ومدغشقر." },
    body: {
      pt: [
        "O Senegal goleou o Sudão por 4 a 1 pelo Grupo J. Nicolas Jackson abriu o placar aos 31 minutos, e Mohamed Abuaagla empatou aos 45. No segundo tempo, Boulaye Dia, Ibrahim Mbaye e Pathé Mboup fecharam a conta. Os Leões chegaram a 7 pontos e lideram o grupo.",
        "Em Bouaké, no Estádio da Paz, a Costa do Marfim venceu a Gâmbia por 2 a 1, com gols de Malick Yalcouyé e Elye Wahi no primeiro tempo; Musa Barrow descontou aos 38 minutos. Com três vitórias em três jogos, os Elefantes lideram o Grupo C com 9 pontos, três a mais que a Gâmbia.",
        "Camarões bateu a Namíbia por 2 a 0 no Estádio Kouekong, em Bafoussam, com gols de Saidou Alioum Moubarak, aos 16 minutos, e Bil Nsongo, aos 29, e lidera o Grupo G com 7 pontos.",
        "Pelo Grupo F, o Benin venceu a República Centro-Africana por 4 a 1, com dois gols de Tosin Aiyegun, e chegou a 7 pontos. A Guiné bateu a Eritreia por 2 a 1 (Grupo D). Guiné Equatorial e Zimbábue empataram sem gols (Grupo E), e Madagascar e Guiné-Bissau ficaram no 1 a 1 (Grupo L): Warren Caddy marcou aos 59 minutos e Renato Nhaga empatou aos 84. A Guiné-Bissau segue líder do Grupo L, com 7 pontos.",
        "Os jogos de volta estão marcados para 16 e 17 de novembro."
      ],
      fr: [
        "Le Sénégal a battu le Soudan 4-1 dans le groupe J. Nicolas Jackson a ouvert le score à la 31e minute, Mohamed Abuaagla a égalisé à la 45e. En seconde période, Boulaye Dia, Ibrahim Mbaye et Pathé Mboup ont alourdi la marque. Les Lions comptent 7 points et mènent le groupe.",
        "À Bouaké, au stade de la Paix, la Côte d'Ivoire a battu la Gambie 2-1 grâce à Malick Yalcouyé et Elye Wahi en première période ; Musa Barrow a réduit l'écart à la 38e minute. Avec trois victoires en trois matchs, les Éléphants mènent le groupe C avec 9 points, trois de plus que la Gambie.",
        "Le Cameroun a battu la Namibie 2-0 au stade Kouekong de Bafoussam, sur des buts de Saidou Alioum Moubarak (16e) et Bil Nsongo (29e), et mène le groupe G avec 7 points.",
        "Dans le groupe F, le Bénin a battu la Centrafrique 4-1, avec un doublé de Tosin Aiyegun, et compte 7 points. La Guinée a battu l'Érythrée 2-1 (groupe D). La Guinée équatoriale et le Zimbabwe ont fait match nul 0-0 (groupe E), et Madagascar et la Guinée-Bissau 1-1 (groupe L) : Warren Caddy a marqué à la 59e minute, Renato Nhaga a égalisé à la 84e. La Guinée-Bissau reste en tête du groupe L avec 7 points.",
        "Les matchs retour sont prévus les 16 et 17 novembre."
      ],
      en: [
        "Senegal beat Sudan 4-1 in Group J. Nicolas Jackson opened the scoring on 31 minutes and Mohamed Abuaagla equalised on 45. In the second half Boulaye Dia, Ibrahim Mbaye and Pathé Mboup completed the win. The Lions have 7 points and lead the group.",
        "In Bouaké, at the Stade de la Paix, Côte d'Ivoire beat Gambia 2-1 with first-half goals from Malick Yalcouyé and Elye Wahi; Musa Barrow pulled one back on 38 minutes. With three wins from three, the Elephants lead Group C on 9 points, three clear of Gambia.",
        "Cameroon beat Namibia 2-0 at the Kouekong Stadium in Bafoussam, with goals from Saidou Alioum Moubarak (16) and Bil Nsongo (29), and lead Group G on 7 points.",
        "In Group F, Benin beat the Central African Republic 4-1, with two goals from Tosin Aiyegun, and moved to 7 points. Guinea beat Eritrea 2-1 (Group D). Equatorial Guinea and Zimbabwe drew 0-0 (Group E), and Madagascar and Guinea-Bissau drew 1-1 (Group L): Warren Caddy scored on 59 minutes and Renato Nhaga equalised on 84. Guinea-Bissau still lead Group L on 7 points.",
        "The return matches are on 16 and 17 November."
      ],
      ar: [
        "فازت السنغال على السودان 4-1 في المجموعة J. افتتح نيكولا جاكسون التسجيل في الدقيقة 31، وأدرك محمد أبو عاقلة التعادل في الدقيقة 45. وفي الشوط الثاني أضاف بولاي ديا وإبراهيم مباي وباتيه مبوب ثلاثة أهداف. ورفعت أسود التيرانغا رصيدها إلى 7 نقاط في صدارة المجموعة.",
        "وفي بواكي، على ملعب السلام، فازت كوت ديفوار على غامبيا 2-1 بهدفين في الشوط الأول لماليك يالكوييه وإيلي واهي، فيما قلّص موسى بارو الفارق في الدقيقة 38. وبثلاثة انتصارات في ثلاث مباريات تتصدر الأفيال المجموعة C بـ9 نقاط، بفارق ثلاث نقاط عن غامبيا.",
        "وتغلبت الكاميرون على ناميبيا 2-0 على ملعب كويكونغ في بافوسام، بهدفين لسعيدو عليوم مبارك في الدقيقة 16 وبيل نسونغو في الدقيقة 29، لتتصدر المجموعة G بـ7 نقاط.",
        "وفي المجموعة F فازت بنين على أفريقيا الوسطى 4-1، منها هدفان لتوسين أييغون، ورفعت رصيدها إلى 7 نقاط. وفازت غينيا على إريتريا 2-1 في المجموعة D. وتعادلت غينيا الاستوائية وزيمبابوي دون أهداف في المجموعة E، وتعادلت مدغشقر وغينيا بيساو 1-1 في المجموعة L: سجل وارن كادي في الدقيقة 59 وأدرك ريناتو نهاغا التعادل في الدقيقة 84. وتبقى غينيا بيساو في صدارة المجموعة L بـ7 نقاط.",
        "وتقام مباريات الإياب يومي 16 و17 نوفمبر."
      ]
    },
    sources: [
      ["AllAfrica", "https://fr.allafrica.com/stories/202611130200.html"],
      ["Africa Top Sports", "https://africatopsports.com/football/elim-can-2027-la-cote-divoire-domine-la-gambie-2-1-et-prend-seule-la-tete-du-groupe-c/"],
      ["Blueprint", "https://blueprint.ng/afcon-2027-qualifiers-ghana-end-3-year-drought-as-senegal-dr-congo-win-big-full-results/"],
      ["CAF", "https://www.cafonline.com/afcon2025/news/totalenergies-caf-afcon-2027-qualifiers-dr-congo-extend-perfect-run-as-guinea-bissau-and-zimbabwe-held-to-draws/"]
    ]
  },
  {
    slug: "gana-vence-somalia", foco: ["GHA", "SOM"], cat: "can", tags: ["can", "sel"], date: "2026-11-12T19:00",
    cover: { big: "2–0", cx: "82%", small: { pt: "Gana × Somália · Grupo C", fr: "Ghana × Somalie · Groupe C", en: "Ghana × Somalia · Group C" } },
    title: { pt: "Gana vence a Somália e soma os primeiros pontos rumo à CAN 2027", fr: "Le Ghana bat la Somalie et marque ses premiers points vers la CAN 2027", en: "Ghana beat Somalia for their first points on the road to AFCON 2027" },
    lead: { pt: "Com Kudus dando os dois passes, os Black Stars fizeram 2 a 0 no Estádio Essipong, em Sekondi-Takoradi.", fr: "Avec deux passes décisives de Kudus, les Black Stars se sont imposés 2-0 au stade Essipong de Sekondi-Takoradi.", en: "With Kudus setting up both goals, the Black Stars won 2-0 at the Essipong Stadium in Sekondi-Takoradi." },
    body: {
      pt: [
        "Os Black Stars conquistaram nesta quinta-feira (12) a primeira vitória nas eliminatórias da CAN 2027: 2 a 0 sobre a Somália, no Estádio Essipong, em Sekondi-Takoradi.",
        "Jonas Adjetey abriu o placar de cabeça nos acréscimos do primeiro tempo, e Felix Afena-Gyan ampliou aos 62 minutos. Mohammed Kudus, de volta à seleção, deu os dois passes. O capitão Jordan Ayew ainda desperdiçou um pênalti.",
        "O resultado encerra uma série de oito partidas sem vitória de Gana em eliminatórias da CAN. Depois das derrotas para Costa do Marfim e Gâmbia nas duas primeiras rodadas, Carlos Queiroz deixou o cargo, e o sueco Kim Lars Björkegren, técnico da seleção feminina, assumiu de forma interina, com Ibrahim Tanko e Godwin Attram como auxiliares.",
        "As duas seleções voltam a se enfrentar na segunda-feira (16), com mando da Somália. No mesmo Grupo C, Costa do Marfim e Gâmbia, com seis pontos cada, se enfrentam ainda nesta quinta."
      ],
      fr: [
        "Les Black Stars ont signé ce jeudi 12 novembre leur première victoire dans les éliminatoires de la CAN 2027 : 2-0 contre la Somalie, au stade Essipong de Sekondi-Takoradi.",
        "Jonas Adjetey a ouvert le score de la tête dans le temps additionnel de la première période, puis Felix Afena-Gyan a doublé la mise à la 62e minute. Mohammed Kudus, de retour en sélection, a délivré les deux passes décisives. Le capitaine Jordan Ayew a manqué un penalty.",
        "Ce succès met fin à une série de huit matchs sans victoire du Ghana en éliminatoires de la CAN. Après les défaites contre la Côte d'Ivoire et la Gambie lors des deux premières journées, Carlos Queiroz a quitté son poste ; le Suédois Kim Lars Björkegren, sélectionneur de l'équipe féminine, assure l'intérim, assisté d'Ibrahim Tanko et de Godwin Attram.",
        "Les deux équipes se retrouvent lundi 16 novembre, cette fois avec la Somalie à domicile. Dans le même groupe C, la Côte d'Ivoire et la Gambie, six points chacune, s'affrontent également ce jeudi."
      ],
      en: [
        "The Black Stars earned their first win of AFCON 2027 qualifying on Thursday (12 November): 2-0 against Somalia at the Essipong Stadium in Sekondi-Takoradi.",
        "Jonas Adjetey headed the opener in first-half stoppage time, and Felix Afena-Gyan doubled the lead on 62 minutes. Mohammed Kudus, back in the squad, provided both assists. Captain Jordan Ayew missed a penalty.",
        "The result ends an eight-match winless run for Ghana in AFCON qualifiers. After defeats to Côte d'Ivoire and Gambia in the first two rounds, Carlos Queiroz left the job, and Swedish coach Kim Lars Björkegren, who leads the women's national team, took over on an interim basis, assisted by Ibrahim Tanko and Godwin Attram.",
        "The sides meet again on Monday (16 November), with Somalia as the home team. In the same Group C, Côte d'Ivoire and Gambia, on six points each, also play each other on Thursday."
      ]
    },
    sources: [
      ["GhanaWeb", "https://www.ghanaweb.com/GhanaHomePage/SportsArchive/Match-Report-Ghana-beat-Somalia-to-secure-first-win-in-2027-AFCON-qualifiers-2061077"],
      ["Pulse Ghana", "https://www.pulse.com.gh/story/black-stars-of-ghana-beat-somalia-to-secure-first-3-points-in-2027-afcon-qualifiers-2026111217011751969"],
      ["GHANAsoccernet", "https://ghanasoccernet.com/ghana-end-eight-match-winless-run-in-afcon-qualifiers-with-victory-over-somalia"],
      ["Graphic Online", "https://www.graphic.com.gh/sports/sports-news/gfa-appoints-kim-lars-bjoerkegren-to-lead-interim-black-stars-technical-team.html"]
    ]
  },
  {
    slug: "final-liga-feminina-sundowns-as-far", foco: ["MAR", "RSA"], cat: "fem", paises: ["RSA", "MAR"], tags: ["fem", "clf"], date: "2026-11-12T18:00",
    cover: { big: { pt: "15/11", fr: "15/11", en: "15 Nov" }, cx: "70%", small: { pt: "Final em Ismailia · Sundowns × AS FAR", fr: "Finale à Ismaïlia · Sundowns × AS FAR", en: "Final in Ismailia · Sundowns × AS FAR" } },
    title: { pt: "Sundowns e AS FAR decidem a Liga dos Campeões Feminina no domingo", fr: "Sundowns et l'AS FAR se disputent la Ligue des champions féminine dimanche", en: "Sundowns and AS FAR meet in Sunday's Women's Champions League final" },
    lead: { pt: "As duas bicampeãs se enfrentam no Estádio do Canal de Suez, em Ismailia, valendo o terceiro título.", fr: "Les deux doubles championnes s'affrontent au stade du Canal de Suez, à Ismaïlia, pour un troisième titre.", en: "The two two-time champions face off at the Suez Canal Stadium in Ismailia, each chasing a third title." },
    body: {
      pt: [
        "Mamelodi Sundowns e AS FAR, as duas bicampeãs da Liga dos Campeões Feminina da CAF, decidem o título no domingo (15), no Estádio do Canal de Suez, em Ismailia, no Egito.",
        "Na semifinal de quarta-feira, as sul-africanas golearam a estreante Kawempe Muslim, de Uganda, por 4 a 1. Ronnel Donnelly marcou três vezes em oito minutos, aos 29, 35 e 37, e Noxolo Cesane fez o quarto antes do intervalo. A Kawempe, primeira equipe ugandense a chegar ao mata-mata da competição, se despede com US$ 300 mil em premiação.",
        "A AS FAR, atual campeã, eliminou a Lekié FF, de Camarões, outra estreante, que tinha tirado as anfitriãs do FC Masar na fase de grupos. As marroquinas chegaram à semifinal pela sexta vez seguida, um recorde, depois de estrearem no torneio com derrota por 3 a 2 justamente para a Kawempe.",
        "A campeã leva US$ 600 mil e uma vaga na segunda fase classificatória da Liga dos Campeões Feminina da FIFA de 2027."
      ],
      fr: [
        "Mamelodi Sundowns et l'AS FAR, toutes deux doubles lauréates de la Ligue des champions féminine de la CAF, jouent la finale dimanche 15 novembre au stade du Canal de Suez, à Ismaïlia, en Égypte.",
        "En demi-finale mercredi, les Sud-Africaines ont battu 4-1 les débutantes de Kawempe Muslim (Ouganda). Ronnel Donnelly a marqué trois fois en huit minutes, aux 29e, 35e et 37e minutes, et Noxolo Cesane a inscrit le quatrième but avant la pause. Kawempe, premier club ougandais à atteindre la phase à élimination directe, repart avec 300 000 dollars de prime.",
        "L'AS FAR, tenante du titre, a éliminé Lekié FF (Cameroun), autre débutante, qui avait sorti les Égyptiennes du FC Masar, pays hôte, en phase de groupes. Les Marocaines atteignent les demi-finales pour la sixième fois de suite, un record, après avoir pourtant débuté par une défaite 3-2 face à Kawempe.",
        "La gagnante empochera 600 000 dollars et une place au deuxième tour de qualification de la Ligue des champions féminine de la FIFA 2027."
      ],
      en: [
        "Mamelodi Sundowns and AS FAR, the two clubs with two CAF Women's Champions League titles each, play the final on Sunday (15 November) at the Suez Canal Stadium in Ismailia, Egypt.",
        "In Wednesday's semi-final, the South Africans beat debutants Kawempe Muslim of Uganda 4-1. Ronnel Donnelly scored three times in eight minutes, on 29, 35 and 37, and Noxolo Cesane added the fourth before half-time. Kawempe, the first Ugandan club to reach the knockout stage, leave with US$300,000 in prize money.",
        "Holders AS FAR knocked out Cameroon's Lekié FF, another debutant, who had eliminated Egyptian hosts FC Masar in the group stage. The Moroccans reached the semi-finals for a record sixth time in a row, despite opening the tournament with a 3-2 defeat to Kawempe.",
        "The winner takes US$600,000 and a place in the second qualifying round of the 2027 FIFA Women's Champions League."
      ]
    },
    sources: [
      ["Bona Magazine", "https://www.bona.co.za/sports/mamelodi-sundowns-ladies-qualify-for-2026-caf-womens-champions-league-final/"],
      ["Pan Africa Football", "https://panafricafootball.com/article/kawempe-muslim-ladies-caf-champions-league"],
      ["Daily Monitor", "https://www.monitor.co.ug/uganda/sports/soccer/kawempe-face-sundowns-pedigree-in-historic-semis-5665574"],
      ["AfricaSoccer", "https://africasoccer.com/as-far-make-history-caf-womens-champions-league/"],
      ["CAF", "https://www.cafonline.com/caf-womens-champions-league/news/everything-you-need-to-know-about-the-2026-caf-womens-champions-league/"]
    ]
  },
  {
    slug: "rd-congo-bate-serra-leoa", foco: ["COD", "SLE"], cat: "can", tags: ["can", "sel"], date: "2026-11-12T17:30",
    cover: { big: "3–1", cx: "18%", small: { pt: "RD Congo × Serra Leoa · Grupo E", fr: "RD Congo × Sierra Leone · Groupe E", en: "DR Congo × Sierra Leone · Group E" } },
    title: { pt: "RD Congo bate a Serra Leoa e segue com 100% nas eliminatórias", fr: "La RD Congo bat la Sierra Leone et reste parfaite en éliminatoires", en: "DR Congo beat Sierra Leone to keep a perfect qualifying record" },
    lead: { pt: "Os Leopardos de Sébastien Desabre venceram por 3 a 1 no Estádio dos Mártires, em Kinshasa.", fr: "Les Léopards de Sébastien Desabre se sont imposés 3-1 au stade des Martyrs de Kinshasa.", en: "Sébastien Desabre's Leopards won 3-1 at the Stade des Martyrs in Kinshasa." },
    body: {
      pt: [
        "A RD Congo segue perfeita nas eliminatórias: venceu a Serra Leoa por 3 a 1 nesta quinta-feira (12), no Estádio dos Mártires, em Kinshasa, e chegou à terceira vitória em três jogos no Grupo E.",
        "Os Leopardos de Sébastien Desabre começaram pressionando e foram para o intervalo vencendo por 2 a 0, com Yoane Wissa autor do segundo gol. Edo Kayembe fechou a conta aos 58 minutos, após passe de Arthur Masuaku. Cerca de 18 mil torcedores foram ao estádio.",
        "O jogo de volta será na terça-feira (17), em Serra Leoa."
      ],
      fr: [
        "La RD Congo poursuit son sans-faute : victoire 3-1 contre la Sierra Leone ce jeudi 12 novembre au stade des Martyrs de Kinshasa, pour un troisième succès en trois matchs dans le groupe E.",
        "Les Léopards de Sébastien Desabre ont pressé d'entrée et menaient 2-0 à la pause, Yoane Wissa inscrivant le deuxième but. Edo Kayembe a scellé le score à la 58e minute sur une passe d'Arthur Masuaku. Environ 18 000 supporters étaient présents.",
        "Le match retour aura lieu mardi 17 novembre en Sierra Leone."
      ],
      en: [
        "DR Congo's perfect run continues: a 3-1 win over Sierra Leone on Thursday (12 November) at the Stade des Martyrs in Kinshasa made it three wins from three in Group E.",
        "Sébastien Desabre's Leopards started on the front foot and led 2-0 at the break, with Yoane Wissa scoring the second. Edo Kayembe sealed it on 58 minutes from an Arthur Masuaku pass. Around 18,000 fans were in the stadium.",
        "The return match is on Tuesday (17 November) in Sierra Leone."
      ]
    },
    sources: [
      ["Actualite.cd", "https://actualite.cd/2026/11/12/eliminatoires-de-la-can-2027-la-rdc-bat-la-sierra-leone-3-1-et-se-rapproche-de-la"],
      ["Africa Top Sports", "https://africatopsports.com/afrique-football/elim-can-2027-la-rdc-simpose-avec-autorite-face-a-la-sierra-leone/"],
      ["Ouest-France", "https://www.ouest-france.fr/sport/football/coupe-d-afrique-des-nations/direct/direct-rd-congo-sierra-leone-suivez-les-leopards-en-quete-dune-troisieme-victoire-en-eliminatoires-de-la-can-2027-9f353b0f-c1cd-461b-9928-98d8ec1509bf"]
    ]
  },
  {
    slug: "rodadas-3-e-4-eliminatorias", foco: [], cat: "can", tags: ["can"], date: "2026-11-12T08:00",
    cover: { big: { pt: "12–17/11", fr: "12–17/11", en: "12–17 Nov" }, cx: "30%", small: { pt: "Rodadas 3 e 4 · 12 grupos", fr: "3e et 4e journées · 12 groupes", en: "Matchdays 3 and 4 · 12 groups" } },
    title: { pt: "Rodadas 3 e 4 levam as eliminatórias da CAN 2027 além da metade", fr: "Les éliminatoires de la CAN 2027 passent la mi-parcours avec les 3e et 4e journées", en: "Matchdays 3 and 4 take AFCON 2027 qualifying past halfway" },
    lead: { pt: "Até terça-feira, cada seleção joga duas vezes contra o mesmo adversário. Veja os duelos que mais pesam.", fr: "Jusqu'à mardi, chaque sélection affronte deux fois le même adversaire. Voici les duels les plus importants.", en: "Until Tuesday, every team plays the same opponent twice. Here are the ties that matter most." },
    body: {
      pt: [
        "Entre 12 e 17 de novembro, as 48 seleções da fase de grupos jogam duas vezes contra o mesmo adversário, e as eliminatórias passam da metade.",
        "Os confrontos mais importantes: Costa do Marfim x Gâmbia, líderes do Grupo C com seis pontos cada; Mali x Ruanda, ambos com 100% no Grupo K; e Nigéria x Tanzânia, no Grupo L, em que os nigerianos já caíram para o segundo lugar, atrás da Guiné-Bissau.",
        "A África do Sul, com campanha perfeita no Grupo D, encara o Quênia, um dos anfitriões. Marrocos (Grupo A) pega o Níger, e Egito e Angola, empatados com quatro pontos no Grupo B, enfrentam Malawi e Sudão do Sul.",
        "Como funciona: os dois primeiros de cada grupo se classificam. Quênia, Tanzânia e Uganda já estão garantidos como sedes; nos grupos D, H e L, onde eles estão, passa apenas a seleção mais bem colocada entre as demais."
      ],
      fr: [
        "Du 12 au 17 novembre, les 48 sélections de la phase de groupes affrontent deux fois le même adversaire, et les éliminatoires dépassent la mi-parcours.",
        "Les affiches majeures : Côte d'Ivoire – Gambie, en tête du groupe C avec six points chacune ; Mali – Rwanda, tous deux à 100 % dans le groupe K ; et Nigeria – Tanzanie, dans le groupe L, où les Nigérians sont déjà passés deuxièmes, derrière la Guinée-Bissau.",
        "L'Afrique du Sud, avec le maximum de points dans le groupe D, défie le Kenya, l'un des pays hôtes. Le Maroc (groupe A) affronte le Niger, tandis que l'Égypte et l'Angola, à égalité avec quatre points dans le groupe B, jouent respectivement le Malawi et le Soudan du Sud.",
        "Le format : les deux premiers de chaque groupe se qualifient. Le Kenya, la Tanzanie et l'Ouganda sont qualifiés d'office comme pays hôtes ; dans les groupes D, H et L, où ils figurent, seule la meilleure équipe parmi les autres se qualifie."
      ],
      en: [
        "From 12 to 17 November, the 48 teams in the group stage play the same opponent twice, and qualifying moves past halfway.",
        "The key ties: Côte d'Ivoire v Gambia, joint leaders of Group C on six points; Mali v Rwanda, both perfect in Group K; and Nigeria v Tanzania in Group L, where the Nigerians have already slipped to second behind Guinea-Bissau.",
        "South Africa, with maximum points in Group D, face co-hosts Kenya. Morocco (Group A) play Niger, while Egypt and Angola, level on four points in Group B, take on Malawi and South Sudan respectively.",
        "The format: the top two in each group qualify. Kenya, Tanzania and Uganda are already through as hosts; in Groups D, H and L, where they sit, only the best-placed of the other teams goes through."
      ]
    },
    sources: [
      ["CAF", "https://www.cafonline.com/afcon2025/news/crucial-matchdays-3-and-4-to-shape-totalenergies-caf-afcon-pamoja-2027-qualification-race/"],
      ["AfricaSoccer", "https://africasoccer.com/?p=653807"]
    ]
  },
  {
    slug: "premios-caf-2026-indicados", foco: [], cat: "sel", genero: "misto", tags: ["sel", "fem"], date: "2026-11-04T12:00",
    cover: { big: { pt: "7/12", fr: "7/12", en: "7 Dec" }, cx: "75%", small: { pt: "Prêmios CAF 2026 · Lagos", fr: "CAF Awards 2026 · Lagos", en: "CAF Awards 2026 · Lagos" } },
    title: { pt: "Prêmios CAF 2026: Hakimi defende a coroa, e Osimhen fica fora da lista", fr: "CAF Awards 2026 : Hakimi remet son titre en jeu, Osimhen absent de la liste", en: "CAF Awards 2026: Hakimi defends his crown as Osimhen misses out" },
    lead: { pt: "Marrocos e Senegal têm três indicados cada ao prêmio de Jogador Africano do Ano. A festa é em Lagos, em 7 de dezembro.", fr: "Le Maroc et le Sénégal comptent trois nommés chacun pour le titre de Joueur africain de l'année. La cérémonie aura lieu à Lagos le 7 décembre.", en: "Morocco and Senegal have three nominees each for African Player of the Year. The ceremony is in Lagos on 7 December." },
    body: {
      pt: [
        "A CAF divulgou os dez indicados ao prêmio de Jogador Africano do Ano. O marroquino Achraf Hakimi, vencedor da última edição, tenta o bicampeonato contra nomes como Sadio Mané, Antoine Semenyo, Brahim Díaz e Amad Diallo. Marrocos e Senegal têm três indicados cada.",
        "Os nigerianos Victor Osimhen e Ademola Lookman ficaram fora da lista.",
        "No feminino, Camarões, campeão da CAN Feminina, tem três candidatas entre as dez, entre elas Monique Ngock e Marie Ngah Manga. Os vencedores serão anunciados em 7 de dezembro, em Lagos, na Nigéria."
      ],
      fr: [
        "La CAF a dévoilé les dix nommés pour le titre de Joueur africain de l'année. Le Marocain Achraf Hakimi, lauréat de la dernière édition, vise un deuxième sacre face à Sadio Mané, Antoine Semenyo, Brahim Díaz ou Amad Diallo. Le Maroc et le Sénégal ont chacun trois représentants.",
        "Les Nigérians Victor Osimhen et Ademola Lookman ne figurent pas sur la liste.",
        "Chez les femmes, le Cameroun, champion de la CAN féminine, place trois joueuses parmi les dix nommées, dont Monique Ngock et Marie Ngah Manga. Les lauréats seront annoncés le 7 décembre à Lagos, au Nigeria."
      ],
      en: [
        "CAF has named the ten nominees for African Player of the Year. Morocco's Achraf Hakimi, the reigning winner, is chasing a second title against names such as Sadio Mané, Antoine Semenyo, Brahim Díaz and Amad Diallo. Morocco and Senegal have three nominees each.",
        "Nigeria's Victor Osimhen and Ademola Lookman did not make the list.",
        "In the women's award, WAFCON champions Cameroon have three of the ten nominees, including Monique Ngock and Marie Ngah Manga. The winners will be announced on 7 December in Lagos, Nigeria."
      ]
    },
    sources: [
      ["CAF", "https://www.cafonline.com/news/hakimi-mane-semenyo-and-brahim-diaz-headline-star-studded-mens-nominations-for-caf-awards-2026/"],
      ["Foot Africa", "https://foot-africa.com/en/news/caf-awards-the-10-african-player-of-the-year-nominees-revealed-official-1409417/"],
      ["Benin Web TV", "https://beninwebtv.bj/en/caf-awards-2026-three-cameroonian-women-among-ten-nominees/"],
      ["Naija Sabi", "https://naijasabi.com.ng/caf-awards-2026-nominees-full-list-osimhen-lookman-snub-lagos/"]
    ]
  },
  {
    slug: "can-continua-a-cada-dois-anos", foco: [], cat: "can", tags: ["can", "sel"], date: "2026-10-30T12:00",
    cover: { big: { pt: "2 anos", fr: "2 ans", en: "2 years" }, cx: "84%", small: { pt: "CAF mantém o calendário da CAN", fr: "La CAF garde le rythme de la CAN", en: "CAF keeps the AFCON cycle" } },
    title: { pt: "CAF volta atrás, e a CAN continua a cada dois anos", fr: "La CAF fait marche arrière : la CAN restera biennale", en: "CAF reverses course: AFCON stays every two years" },
    lead: { pt: "O Comitê Executivo decidiu por unanimidade abandonar o plano de disputar o torneio de quatro em quatro anos.", fr: "Le Comité exécutif a renoncé à l'unanimité au projet d'organiser le tournoi tous les quatre ans.", en: "The Executive Committee unanimously dropped the plan to stage the tournament every four years." },
    body: {
      pt: [
        "O Comitê Executivo da CAF decidiu por unanimidade manter a Copa Africana de Nações a cada dois anos, revertendo o plano anunciado em dezembro de 2025 de passar a disputá-la de quatro em quatro anos.",
        "Depois da edição de 2027, no Quênia, na Tanzânia e em Uganda, estão previstas edições em 2028, 2031 e 2033. Não haverá CAN em 2030, porque a CAF não realiza o torneio em ano de Copa do Mundo, que terá jogos no Marrocos.",
        "A entidade segue tratando os três países do leste africano como sedes de 2027, apesar das dúvidas sobre o andamento das obras e do surto de ebola em Uganda. O presidente da CAF, Patrice Motsepe, tem reafirmado publicamente que o torneio fica na região."
      ],
      fr: [
        "Le Comité exécutif de la CAF a décidé à l'unanimité de maintenir la Coupe d'Afrique des nations tous les deux ans, revenant sur le projet annoncé en décembre 2025 de passer à un rythme quadriennal.",
        "Après l'édition 2027 au Kenya, en Tanzanie et en Ouganda, des éditions sont prévues en 2028, 2031 et 2033. Il n'y aura pas de CAN en 2030, car la CAF n'organise pas le tournoi l'année d'une Coupe du monde, dont une partie se jouera au Maroc.",
        "L'instance continue de considérer les trois pays d'Afrique de l'Est comme hôtes de 2027, malgré les doutes sur l'avancement des travaux et l'épidémie d'Ebola en Ouganda. Le président de la CAF, Patrice Motsepe, a réaffirmé publiquement que le tournoi restera dans la région."
      ],
      en: [
        "CAF's Executive Committee unanimously decided to keep the Africa Cup of Nations on a two-year cycle, reversing the plan announced in December 2025 to move to a four-year cycle.",
        "After the 2027 edition in Kenya, Tanzania and Uganda, editions are planned for 2028, 2031 and 2033. There will be no AFCON in 2030, as CAF does not stage the tournament in a World Cup year, and that World Cup will be partly played in Morocco.",
        "CAF still recognises the three East African countries as 2027 hosts, despite doubts over construction progress and the Ebola outbreak in Uganda. CAF president Patrice Motsepe has publicly repeated that the tournament will stay in the region."
      ]
    },
    sources: [
      ["Al Jazeera", "https://www.aljazeera.com/sports/2026/10/30/afcon-returns-to-2-year-cycle-after-caf-reverses-quadrennial-decision"],
      ["AfricaSoccer", "https://africasoccer.com/doubts-grow-over-2027-afcon-as-caf-faces-concerns-over-east-africa-preparations/"],
      ["Pan Africa Football", "https://www.panafricafootball.com/?p=97772"]
    ]
  },
  {
    slug: "champions-grupos-definidos", foco: [], cat: "cl", paises: ["EGY", "ALG", "TUN", "RSA"], tags: ["cl"], date: "2026-10-28T16:00",
    cover: { big: "4×4", cx: "22%", small: { pt: "Sorteio no Cairo · Liga dos Campeões 2026/27", fr: "Tirage au Caire · Ligue des champions 2026/27", en: "Cairo draw · Champions League 2026/27" } },
    title: { pt: "Liga dos Campeões da CAF: grupos definidos, e a bola rola em 27 de novembro", fr: "Ligue des champions CAF : les groupes sont connus, coup d'envoi le 27 novembre", en: "CAF Champions League: groups set, with kick-off on 27 November" },
    lead: { pt: "O Grupo B reúne os campeões de Egito, Argélia e Tunísia. O Orlando Pirates carrega as esperanças sul-africanas.", fr: "Le groupe B réunit les champions d'Égypte, d'Algérie et de Tunisie. Les Orlando Pirates portent les espoirs sud-africains.", en: "Group B brings together the champions of Egypt, Algeria and Tunisia. Orlando Pirates carry South Africa's hopes." },
    body: {
      pt: [
        "O sorteio realizado no Cairo em 28 de outubro definiu os quatro grupos da Liga dos Campeões da CAF 2026/27. A primeira rodada será de 27 a 29 de novembro, e a fase de grupos termina entre 22 e 24 de janeiro de 2027.",
        "O Grupo B reúne três campeões nacionais: Zamalek (Egito), MC Alger (Argélia) e Club Africain (Tunísia), além do Young Africans, da Tanzânia, que demitiu o técnico sul-africano Manqoba Mngqithi logo depois de garantir a vaga.",
        "No Grupo C, o Orlando Pirates é a principal esperança sul-africana contra o RS Berkane, hoje treinado por Bubista, que levou Cabo Verde ao mata-mata da Copa de 2026, além de Simba e Colombe. No Grupo D, o Pyramids de Rulani Mokwena enfrenta Al Hilal, Horoya e MAS Fès.",
        "As finais estão marcadas para o período de 9 a 31 de maio de 2027, e o campeão recebe US$ 6 milhões."
      ],
      fr: [
        "Le tirage effectué au Caire le 28 octobre a composé les quatre groupes de la Ligue des champions de la CAF 2026/27. La première journée se jouera du 27 au 29 novembre, et la phase de groupes s'achèvera entre le 22 et le 24 janvier 2027.",
        "Le groupe B réunit trois champions nationaux : le Zamalek (Égypte), le MC Alger (Algérie) et le Club Africain (Tunisie), ainsi que les Young Africans (Tanzanie), qui ont limogé l'entraîneur sud-africain Manqoba Mngqithi juste après la qualification.",
        "Dans le groupe C, les Orlando Pirates sont le principal espoir sud-africain face à la RS Berkane, désormais entraînée par Bubista, qui avait mené le Cap-Vert en phase à élimination directe du Mondial 2026, ainsi qu'à Simba et Colombe. Dans le groupe D, le Pyramids de Rulani Mokwena affronte Al Hilal, Horoya et le MAS Fès.",
        "Les finales sont prévues entre le 9 et le 31 mai 2027, et le vainqueur touchera 6 millions de dollars."
      ],
      en: [
        "The draw in Cairo on 28 October set the four groups of the 2026/27 CAF Champions League. Matchday 1 is from 27 to 29 November, and the group stage ends between 22 and 24 January 2027.",
        "Group B features three national champions: Zamalek (Egypt), MC Alger (Algeria) and Club Africain (Tunisia), plus Tanzania's Young Africans, who sacked South African coach Manqoba Mngqithi right after qualifying.",
        "In Group C, Orlando Pirates are South Africa's main hope against RS Berkane, now coached by Bubista, who took Cape Verde to the 2026 World Cup knockout rounds, as well as Simba and Colombe. In Group D, Rulani Mokwena's Pyramids face Al Hilal, Horoya and MAS Fès.",
        "The finals are scheduled between 9 and 31 May 2027, and the winner receives US$6 million."
      ]
    },
    sources: [
      ["Flashscore", "https://www.flashscore.com/news/soccer-caf-champions-league-2026-27-group-phase-draw/CfYhSny2/"],
      ["CAF", "https://www.cafonline.com/news/caf-announces-match-calendar-for-totalenergies-caf-champions-league-2026-27-and-totalenergies-caf-confederation-cup-2026-27-seasons/"],
      ["AfricaSoccer", "https://africasoccer.com/?p=580882"]
    ]
  },
  {
    slug: "al-ahly-copa-confederacoes", foco: ["EGY"], cat: "cc", paises: ["EGY", "MAR", "ANG"], tags: ["cc"], date: "2026-10-28T15:00",
    cover: { big: { pt: "Grupo A", fr: "Groupe A", en: "Group A" }, cx: "80%", small: "Al Ahly · Raja · ASKO Kara · Primeiro de Agosto" },
    title: { pt: "Al Ahly volta à Copa das Confederações em grupo com Raja e Primeiro de Agosto", fr: "Al Ahly retrouve la Coupe de la Confédération, dans un groupe avec le Raja et Primeiro de Agosto", en: "Al Ahly return to the Confederation Cup in a group with Raja and Primeiro de Agosto" },
    lead: { pt: "O maior campeão da Liga dos Campeões terminou o último Campeonato Egípcio em terceiro e disputa o segundo torneio da CAF.", fr: "Le club le plus titré de la Ligue des champions a terminé troisième du dernier championnat d'Égypte et dispute la deuxième compétition de la CAF.", en: "The Champions League's most successful club finished third in Egypt last season and now plays in CAF's second competition." },
    body: {
      pt: [
        "O Al Ahly, maior campeão da Liga dos Campeões, com 12 títulos, disputa a Copa das Confederações depois de terminar o último Campeonato Egípcio em terceiro lugar. No sorteio de 28 de outubro, caiu no Grupo A, com Raja Casablanca, ASKO Kara (Togo) e Primeiro de Agosto (Angola).",
        "O Grupo B tem AS FAR (Marrocos), Azam (Tanzânia), Al Ahly Tripoli (Líbia) e Durban City (África do Sul). O Grupo D reúne USM Alger, CS Sfaxien, Black Bulls (Moçambique) e Real Bamako. No Grupo C estão Maniema Union (RD Congo), Singida Black Stars (Tanzânia) e Red Arrows (Zâmbia); no dia do sorteio, a quarta vaga ainda dependia de CR Belouizdad, AS Douanes ou Hafia.",
        "A fase de grupos começa no fim de semana de 27 a 29 de novembro e vai até o fim de janeiro de 2027."
      ],
      fr: [
        "Al Ahly, club le plus titré de la Ligue des champions avec 12 sacres, dispute la Coupe de la Confédération après avoir terminé troisième du dernier championnat d'Égypte. Lors du tirage du 28 octobre, il a hérité du groupe A, avec le Raja Casablanca, l'ASKO Kara (Togo) et Primeiro de Agosto (Angola).",
        "Le groupe B réunit l'AS FAR (Maroc), Azam (Tanzanie), Al Ahly Tripoli (Libye) et Durban City (Afrique du Sud). Le groupe D comprend l'USM Alger, le CS Sfaxien, les Black Bulls (Mozambique) et le Real Bamako. Dans le groupe C figurent Maniema Union (RD Congo), Singida Black Stars (Tanzanie) et Red Arrows (Zambie) ; le jour du tirage, la quatrième place dépendait encore du CR Belouizdad, de l'AS Douanes ou de Hafia.",
        "La phase de groupes débute le week-end du 27 au 29 novembre et se termine fin janvier 2027."
      ],
      en: [
        "Al Ahly, the Champions League's most successful club with 12 titles, play in the Confederation Cup after finishing third in Egypt's last league season. In the 28 October draw they landed in Group A with Raja Casablanca, ASKO Kara (Togo) and Primeiro de Agosto (Angola).",
        "Group B has AS FAR (Morocco), Azam (Tanzania), Al Ahly Tripoli (Libya) and Durban City (South Africa). Group D brings together USM Alger, CS Sfaxien, Black Bulls (Mozambique) and Real Bamako. Group C has Maniema Union (DR Congo), Singida Black Stars (Tanzania) and Red Arrows (Zambia); on draw day, the fourth place still depended on CR Belouizdad, AS Douanes or Hafia.",
        "The group stage starts on the weekend of 27-29 November and runs until late January 2027."
      ]
    },
    sources: [
      ["CAF", "https://www.cafonline.com/caf-confederation-cup/news/totalenergies-caf-confederation-cup-202627-group-stage-draw-produces-exciting-encounters/"],
      ["AfricaSoccer", "https://africasoccer.com/?p=580978"]
    ]
  },
  {
    slug: "pyramids-mokwena-invicto", foco: ["EGY"], cat: "ligas", paises: ["EGY"], tags: ["ligas", "cl"], date: "2026-10-28T10:00",
    cover: { big: { pt: "11 jogos", fr: "11 matchs", en: "11 games" }, cx: "65%", small: { pt: "Pyramids invicto na temporada", fr: "Pyramids invaincu cette saison", en: "Pyramids unbeaten this season" } },
    title: { pt: "Pyramids de Rulani Mokwena segue invicto no Egito e na África", fr: "Le Pyramids de Rulani Mokwena reste invaincu en Égypte et en Afrique", en: "Rulani Mokwena's Pyramids stay unbeaten at home and in Africa" },
    lead: { pt: "O técnico sul-africano chegou ao fim de outubro sem perder: quatro vitórias nas preliminares da Champions e sete no Campeonato Egípcio.", fr: "L'entraîneur sud-africain a terminé octobre sans défaite : quatre victoires en tours préliminaires de la Ligue des champions et sept en championnat.", en: "The South African coach ended October without a loss: four wins in Champions League qualifying and seven in the Egyptian league." },
    body: {
      pt: [
        "Sob o comando do sul-africano Rulani Mokwena, o Pyramids chegou ao fim de outubro sem derrotas na temporada: quatro vitórias nas preliminares da Liga dos Campeões e sete no Campeonato Egípcio.",
        "O campeão da última temporada é o Zamalek, que garantiu o título na última rodada de uma disputa apertada com Pyramids e Al Ahly. A liga 2026/27 começou em 21 de agosto, com 20 clubes e um novo formato que vai reduzir aos poucos o número de equipes na elite.",
        "Pyramids e Zamalek também estão na fase de grupos da Liga dos Campeões, nos grupos D e B."
      ],
      fr: [
        "Sous la direction du Sud-Africain Rulani Mokwena, le Pyramids a terminé le mois d'octobre sans la moindre défaite : quatre victoires lors des tours préliminaires de la Ligue des champions et sept en championnat d'Égypte.",
        "Le champion en titre est le Zamalek, sacré lors de la dernière journée au terme d'une lutte serrée avec le Pyramids et Al Ahly. La saison 2026/27 a débuté le 21 août avec 20 clubs et un nouveau format qui réduira progressivement le nombre d'équipes en première division.",
        "Le Pyramids et le Zamalek sont aussi en phase de groupes de la Ligue des champions, dans les groupes D et B."
      ],
      en: [
        "Under South African coach Rulani Mokwena, Pyramids reached the end of October unbeaten this season: four wins in Champions League qualifying and seven in the Egyptian Premier League.",
        "The reigning champions are Zamalek, who sealed the title on the final day of a tight race with Pyramids and Al Ahly. The 2026/27 season started on 21 August with 20 clubs and a new format that will gradually reduce the number of top-flight teams.",
        "Pyramids and Zamalek are also in the Champions League group stage, in Groups D and B."
      ]
    },
    sources: [
      ["Flashscore", "https://www.flashscore.com/news/soccer-caf-champions-league-2026-27-group-phase-draw/CfYhSny2/"],
      ["AfricaSoccer", "https://africasoccer.com/?p=610725"]
    ]
  },
  {
    slug: "mas-fes-campeao-41-anos", foco: ["MAR"], cat: "ligas", paises: ["MAR"], tags: ["ligas", "cl"], date: "2026-10-28T09:00",
    cover: { big: { pt: "41 anos", fr: "41 ans", en: "41 years" }, cx: "24%", small: { pt: "MAS Fès, campeão marroquino", fr: "Le MAS Fès, champion du Maroc", en: "MAS Fès, champions of Morocco" } },
    title: { pt: "Maghreb de Fès, campeão após 41 anos, estreia na fase de grupos da Champions", fr: "Le Maghreb de Fès, champion après 41 ans, découvre la phase de groupes de la Ligue des champions", en: "Maghreb de Fès, champions after 41 years, reach the Champions League group stage" },
    lead: { pt: "O MAS fez 59 pontos na Botola Pro 2025/26, dois à frente do RS Berkane, e agora encara Pyramids e Al Hilal.", fr: "Le MAS a totalisé 59 points en Botola Pro 2025/26, deux de plus que la RS Berkane, et affronte désormais le Pyramids et Al Hilal.", en: "MAS finished the 2025/26 Botola Pro on 59 points, two ahead of RS Berkane, and now face Pyramids and Al Hilal." },
    body: {
      pt: [
        "O MAS Fès encerrou um jejum de 41 anos ao conquistar a Botola Pro 2025/26, com 59 pontos em 30 rodadas, dois à frente do RS Berkane e três do Raja Casablanca.",
        "Agora o clube encara Pyramids, Al Hilal e Horoya no Grupo D da Liga dos Campeões. A nova temporada da Botola começou em 23 de setembro, com 16 clubes."
      ],
      fr: [
        "Le MAS Fès a mis fin à 41 ans d'attente en remportant la Botola Pro 2025/26, avec 59 points en 30 journées, deux de plus que la RS Berkane et trois de plus que le Raja Casablanca.",
        "Le club affronte désormais le Pyramids, Al Hilal et Horoya dans le groupe D de la Ligue des champions. La nouvelle saison de Botola a commencé le 23 septembre, avec 16 clubs."
      ],
      en: [
        "MAS Fès ended a 41-year wait by winning the 2025/26 Botola Pro with 59 points from 30 matches, two ahead of RS Berkane and three ahead of Raja Casablanca.",
        "The club now faces Pyramids, Al Hilal and Horoya in Champions League Group D. The new Botola season began on 23 September with 16 clubs."
      ]
    },
    sources: [
      ["Flashscore", "https://www.flashscore.com/news/soccer-caf-champions-league-2026-27-group-phase-draw/CfYhSny2/"],
      ["Maxifoot", "https://www.maxifoot.fr/resultat-maroc.htm"],
      ["Foot Africa", "https://foot-africa.com/ar/leagues/morocco/botola-pro/standings/"]
    ]
  },
  {
    slug: "wiliete-elimina-sundowns", foco: ["ANG", "RSA"], cat: "cl", paises: ["ANG", "RSA"], tags: ["cl"], date: "2026-10-28T18:00",
    cover: { big: "1–1", cx: "76%", small: { pt: "Sundowns × Wiliete · Pretória", fr: "Sundowns × Wiliete · Pretoria", en: "Sundowns × Wiliete · Pretoria" } },
    title: { pt: "Wiliete derruba o campeão Sundowns e leva um dérbi angolano à fase de grupos", fr: "Wiliete fait tomber le tenant Sundowns et offre un derby angolais en phase de groupes", en: "Wiliete knock out holders Sundowns and set up an Angolan derby in the groups" },
    lead: { pt: "O clube angolano empatou em Pretória e avançou pelo gol fora. No Grupo A, reencontra o Petro de Luanda.", fr: "Le club angolais a fait match nul à Pretoria et s'est qualifié grâce au but à l'extérieur. Dans le groupe A, il retrouve Petro de Luanda.", en: "The Angolan club drew in Pretoria and went through on away goals. In Group A they meet Petro de Luanda." },
    body: {
      pt: [
        "A maior zebra das preliminares da Liga dos Campeões veio de Angola: o Wiliete empatou por 1 a 1 com o Mamelodi Sundowns em Pretória e se classificou pelo gol marcado fora de casa, eliminando o atual campeão africano.",
        "Os sul-africanos tinham conquistado o segundo título continental em maio, ao empatar por 1 a 1 com a AS FAR em Rabat, depois de vencer a ida por 1 a 0.",
        "No Grupo A, o Wiliete reencontra o compatriota Petro de Luanda, que reverteu a derrota por 2 a 0 na ida com um 3 a 0 sobre o Scottland, do Zimbábue. Espérance e Nouadhibou completam a chave. O capitão do Wiliete, Mabululu, é o artilheiro da competição, com quatro gols."
      ],
      fr: [
        "La plus grosse surprise des tours préliminaires est venue d'Angola : Wiliete a obtenu le nul 1-1 face à Mamelodi Sundowns à Pretoria et s'est qualifié grâce au but marqué à l'extérieur, éliminant le champion d'Afrique en titre.",
        "Les Sud-Africains avaient remporté leur deuxième titre continental en mai, en faisant match nul 1-1 contre l'AS FAR à Rabat après leur victoire 1-0 à l'aller.",
        "Dans le groupe A, Wiliete retrouve son compatriote Petro de Luanda, qui a renversé une défaite 2-0 à l'aller en battant 3-0 Scottland (Zimbabwe). L'Espérance et Nouadhibou complètent le groupe. Le capitaine de Wiliete, Mabululu, est le meilleur buteur de la compétition avec quatre buts."
      ],
      en: [
        "The biggest upset of the qualifying rounds came from Angola: Wiliete drew 1-1 with Mamelodi Sundowns in Pretoria and went through on away goals, knocking out the reigning African champions.",
        "The South Africans had won their second continental title in May, drawing 1-1 with AS FAR in Rabat after a 1-0 first-leg win.",
        "In Group A, Wiliete meet compatriots Petro de Luanda, who overturned a 2-0 first-leg defeat with a 3-0 win over Zimbabwe's Scottland. Espérance and Nouadhibou complete the group. Wiliete captain Mabululu is the competition's top scorer with four goals."
      ]
    },
    sources: [
      ["Flashscore", "https://www.flashscore.com/news/soccer-caf-champions-league-2026-27-group-phase-draw/CfYhSny2/"],
      ["AllAfrica", "https://allafrica.com/stories/202605260477.html"]
    ]
  },
  {
    slug: "gambia-guine-bissau-surpresas", foco: ["GAM", "GNB"], cat: "can", tags: ["can", "sel"], date: "2026-09-30T12:00",
    cover: { big: "3–0", cx: "35%", small: { pt: "Guiné-Bissau × Nigéria", fr: "Guinée-Bissau × Nigeria", en: "Guinea-Bissau × Nigeria" } },
    title: { pt: "Gâmbia e Guiné-Bissau, as surpresas do início das eliminatórias", fr: "La Gambie et la Guinée-Bissau, les surprises du début des éliminatoires", en: "Gambia and Guinea-Bissau, the surprises of early qualifying" },
    lead: { pt: "A Gâmbia virou para cima de Gana e venceu por 4 a 2; a Guiné-Bissau aplicou 3 a 0 na Nigéria.", fr: "La Gambie a renversé le Ghana (4-2) et la Guinée-Bissau a infligé un 3-0 au Nigeria.", en: "Gambia came from behind to beat Ghana 4-2, and Guinea-Bissau beat Nigeria 3-0." },
    body: {
      pt: [
        "A segunda rodada, no fim de setembro, foi de susto para dois gigantes do oeste africano. A Gâmbia virou e venceu Gana por 4 a 2, e a Guiné-Bissau bateu a Nigéria por 3 a 0, mesmo diante de uma escalação nigeriana com sete titulares que atuam na Premier League.",
        "Os guineenses já tinham vencido a Tanzânia, uma das sedes, por 2 a 0 fora de casa na estreia, e lideram o Grupo L com seis pontos, três à frente da Nigéria. A Gâmbia divide a ponta do Grupo C com a Costa do Marfim."
      ],
      fr: [
        "La deuxième journée, fin septembre, a fait trembler deux géants d'Afrique de l'Ouest. La Gambie a renversé le Ghana (4-2), et la Guinée-Bissau a battu le Nigeria 3-0, face à une équipe nigériane alignant pourtant sept titulaires évoluant en Premier League.",
        "Les Bissau-Guinéens s'étaient déjà imposés 2-0 en Tanzanie, l'un des pays hôtes, lors de la première journée, et mènent le groupe L avec six points, trois de plus que le Nigeria. La Gambie partage la tête du groupe C avec la Côte d'Ivoire."
      ],
      en: [
        "Matchday 2, at the end of September, brought a scare for two West African giants. Gambia came from behind to beat Ghana 4-2, and Guinea-Bissau beat Nigeria 3-0, even against a Nigerian line-up with seven Premier League starters.",
        "Guinea-Bissau had already won 2-0 away to co-hosts Tanzania on matchday 1, and they lead Group L with six points, three ahead of Nigeria. Gambia share the Group C lead with Côte d'Ivoire."
      ]
    },
    sources: [
      ["Al Jazeera", "https://www.aljazeera.com/amp/sports/2026/9/30/nigeria-and-ghana-suffer-huge-afcon-2027-qualifying-shocks"],
      ["CAF", "https://www.cafonline.com/afcon2025/news/group-by-group-how-the-afcon-pamoja-2027-qualifying-race-stands-after-matchday-one/"]
    ]
  },
  {
    slug: "congo-segura-camaroes", foco: ["CGO", "CMR"], cat: "can", tags: ["can", "sel"], date: "2026-09-29T21:00",
    cover: { big: "1–1", cx: "68%", small: { pt: "Congo × Camarões · Brazzaville", fr: "Congo × Cameroun · Brazzaville", en: "Congo × Cameroon · Brazzaville" } },
    title: { pt: "Congo segura Camarões em Brazzaville e mantém o Grupo G aberto", fr: "Le Congo tient le Cameroun en échec à Brazzaville et relance le groupe G", en: "Congo hold Cameroon in Brazzaville to keep Group G open" },
    lead: { pt: "Os Diables Rouges de Claude Le Roy empataram com os Leões Indomáveis. Agora enfrentam as Comores duas vezes.", fr: "Les Diables Rouges de Claude Le Roy ont accroché les Lions Indomptables. Ils affrontent maintenant deux fois les Comores.", en: "Claude Le Roy's Red Devils held the Indomitable Lions. They now play Comoros twice." },
    body: {
      pt: [
        "Na segunda rodada, os Diables Rouges empataram por 1 a 1 com os Leões Indomáveis no Estádio Alphonse Massamba-Débat, em Brazzaville, que recebeu a partida sem torcida. Camarões, que havia estreado com 3 a 1 sobre as Comores em Garoua, seguiu na liderança.",
        "O técnico francês Claude Le Roy elogiou a atuação do time: “Queríamos fazer esses camaroneses tremerem”.",
        "Nesta janela, o Congo enfrenta as Comores duas vezes. Le Roy disse que a meta fora de casa é ao menos empatar, antes da volta em Brazzaville, marcada para terça-feira (17). Camarões pega a Namíbia."
      ],
      fr: [
        "Lors de la deuxième journée, les Diables Rouges ont fait match nul 1-1 avec les Lions Indomptables au stade Alphonse-Massamba-Débat de Brazzaville, à huis clos. Le Cameroun, vainqueur 3-1 des Comores à Garoua lors de la première journée, est resté en tête.",
        "Le sélectionneur français Claude Le Roy a salué la prestation de son équipe : « On voulait faire trembler ces Camerounais »."
        ,
        "Pendant cette fenêtre, le Congo affronte deux fois les Comores. Claude Le Roy a indiqué viser au moins le nul à l'extérieur, avant le retour à Brazzaville, prévu mardi 17 novembre. Le Cameroun affronte la Namibie."
      ],
      en: [
        "On matchday 2, the Red Devils drew 1-1 with the Indomitable Lions at the Stade Alphonse Massamba-Débat in Brazzaville, played behind closed doors. Cameroon, who opened with a 3-1 win over Comoros in Garoua, stayed top.",
        "French coach Claude Le Roy praised his side's display: “We wanted to make these Cameroonians tremble”.",
        "In this window, Congo play Comoros twice. Le Roy said the aim away from home is at least a draw, before the return leg in Brazzaville on Tuesday (17 November). Cameroon face Namibia."
      ]
    },
    sources: [
      ["Cameroun24", "https://cameroun24.net/article/76254-congo-cameroun-les-lions-indomptables-stoppes-a-brazzaville-le-groupe-g-relance.html"],
      ["Africa Top Sports", "https://africatopsports.com/football/elim-can-2027-claude-leroy-on-voulait-faire-trembler-ces-camerounais/"],
      ["Africa Top Sports", "https://africatopsports.com/afrique-football/elim-can-2027-claude-le-roy-coach-congo-nous-allons-aux-comores-pour-chercher-un-resultat-nul/"]
    ]
  },
  {
    slug: "camaroes-campeao-can-feminina", foco: ["CMR", "MWI"], cat: "fem", tags: ["fem", "sel", "canf"], date: "2026-08-16T20:00",
    cover: { big: "3–0", cx: "26%", small: { pt: "Final da CAN Feminina · Rabat", fr: "Finale de la CAN féminine · Rabat", en: "WAFCON final · Rabat" } },
    title: { pt: "Camarões conquista a primeira CAN Feminina da sua história", fr: "Le Cameroun remporte la première CAN féminine de son histoire", en: "Cameroon win their first Women's Africa Cup of Nations" },
    lead: { pt: "As Leoas Indomáveis venceram a estreante Malawi por 3 a 0 na final em Rabat.", fr: "Les Lionnes Indomptables ont battu le Malawi, novice, 3-0 en finale à Rabat.", en: "The Indomitable Lionesses beat debutants Malawi 3-0 in the final in Rabat." },
    body: {
      pt: [
        "Camarões é campeão africano feminino pela primeira vez. Na final de 16 de agosto, em Rabat, as Leoas Indomáveis venceram o Malawi por 3 a 0.",
        "Camarões se tornou o quarto país a ganhar a CAN Feminina, depois de Nigéria, Guiné Equatorial e África do Sul. A seleção tinha perdido a vaga para a Argélia nas eliminatórias e só entrou no torneio depois de ganhar uma segunda chance.",
        "Estreante e seleção de pior ranking da competição (153ª do mundo), o Malawi fez campanha histórica, puxada pelas irmãs Tabitha e Temwa Chawinga, e garantiu uma vaga inédita na Copa do Mundo Feminina de 2027. Temwa foi a artilheira, e a camaronesa Monique Ngock foi eleita a melhor jogadora."
      ],
      fr: [
        "Le Cameroun est champion d'Afrique féminin pour la première fois. En finale, le 16 août à Rabat, les Lionnes Indomptables ont battu le Malawi 3-0.",
        "Le Cameroun devient le quatrième pays à remporter la CAN féminine, après le Nigeria, la Guinée équatoriale et l'Afrique du Sud. La sélection avait perdu sa place face à l'Algérie en éliminatoires et n'a intégré le tournoi qu'après avoir obtenu une seconde chance.",
        "Novice et équipe la moins bien classée du tournoi (153e mondiale), le Malawi a réalisé un parcours historique, porté par les sœurs Tabitha et Temwa Chawinga, et s'est qualifié pour la première fois pour la Coupe du monde féminine 2027. Temwa a terminé meilleure buteuse, et la Camerounaise Monique Ngock a été élue meilleure joueuse."
      ],
      en: [
        "Cameroon are African women's champions for the first time. In the final on 16 August in Rabat, the Indomitable Lionesses beat Malawi 3-0.",
        "Cameroon became the fourth country to win WAFCON, after Nigeria, Equatorial Guinea and South Africa. The team had lost its place to Algeria in qualifying and only entered the tournament after getting a second chance.",
        "Debutants and the lowest-ranked team at the tournament (153rd in the world), Malawi made a historic run led by sisters Tabitha and Temwa Chawinga and qualified for the 2027 Women's World Cup for the first time. Temwa won the Golden Boot, and Cameroon's Monique Ngock was named player of the tournament."
      ]
    },
    sources: [
      ["Flashscore", "https://www.flashscore.dk/news/soccer-africa-cup-of-nations-women-2026-cameroon-beat-malawi-in-final/ALrYkK3F/"],
      ["Morocco World News", "https://www.moroccoworldnews.com/2026/08/334942/cameroon-beat-malawi-3-0-to-win-first-wafcon-title/"],
      ["BellaNaija", "https://www.bellanaija.com/2026/08/cameroon-win-first-ever-wafcon-title-malawi-2026/"],
      ["Capital Ethiopia", "https://capitalethiopia.com/?p=82101"]
    ]
  },
  {
    slug: "memoria-copa-2026-africa", foco: [], cat: "sel", tags: ["sel"], date: "2026-07-10T12:00",
    cover: { big: { pt: "9 de 10", fr: "9 sur 10", en: "9 of 10" }, cx: "50%", small: { pt: "Africanos no mata-mata da Copa 2026", fr: "Africains en seizièmes du Mondial 2026", en: "African teams in the 2026 World Cup knockouts" } },
    title: { pt: "Memória: a Copa de 2026 foi a melhor da história para a África", fr: "Mémoire : le Mondial 2026, le meilleur de l'histoire pour l'Afrique", en: "Look back: the 2026 World Cup was Africa's best ever" },
    lead: { pt: "Nove das dez seleções africanas passaram da fase de grupos. O Marrocos parou nas quartas de final.", fr: "Neuf des dix sélections africaines ont passé la phase de groupes. Le Maroc s'est arrêté en quarts de finale.", en: "Nine of Africa's ten teams got out of the group stage. Morocco went out in the quarter-finals." },
    body: {
      pt: [
        "Pela primeira vez, dez seleções africanas disputaram uma Copa do Mundo, e nove delas avançaram à fase de 32, um recorde.",
        "O Marrocos foi mais longe: passou pela Holanda nos pênaltis, venceu o Canadá por 3 a 0 e caiu nas quartas de final diante da França, por 2 a 0. O Egito chegou ao mata-mata pela primeira vez na história, e Cabo Verde só foi eliminado pela Argentina na prorrogação, por 3 a 2."
      ],
      fr: [
        "Pour la première fois, dix sélections africaines ont disputé une Coupe du monde, et neuf d'entre elles ont atteint les seizièmes de finale, un record.",
        "Le Maroc est allé le plus loin : il a éliminé les Pays-Bas aux tirs au but, battu le Canada 3-0, puis s'est incliné en quarts de finale face à la France (2-0). L'Égypte a atteint la phase à élimination directe pour la première fois de son histoire, et le Cap-Vert n'a été éliminé par l'Argentine qu'en prolongation (3-2)."
      ],
      en: [
        "For the first time, ten African teams played at a World Cup, and nine of them reached the round of 32, a record.",
        "Morocco went furthest: they beat the Netherlands on penalties and Canada 3-0, then lost 2-0 to France in the quarter-finals. Egypt reached the knockout stage for the first time in their history, and Cape Verde were only knocked out by Argentina in extra time, 3-2."
      ]
    },
    sources: [
      ["Foot Africa", "https://foot-africa.com/en/news/world-cup-2026-africas-performance-in-the-tournament-1275391/"],
      ["Foot Africa", "https://foot-africa.com/en/news/2026-world-cup-the-highs-and-lows-of-the-round-of-32-1267972/"],
      ["Africa Interviews", "https://www.africainterviews.com/nine-over-ten-how-africa-produced-its-greatest-fifa-world-cup-performance-to-reach-the-last-32/"]
    ]
  }
];
