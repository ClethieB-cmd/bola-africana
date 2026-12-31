/* Bola Africana — pequenos ajustes no navegador do visitante:
   horários no fuso local, menu de idioma e busca. O site funciona mesmo sem este arquivo. */
(function () {
  var locale = document.documentElement.lang || "pt-BR";
  if (locale === "ar") locale = "ar-u-nu-latn";
  var cap = function (s) { return s.charAt(0).toUpperCase() + s.slice(1); };

  /* Horários: as páginas saem em GMT; aqui convertemos para o fuso de quem visita. */
  try {
    var tf = new Intl.DateTimeFormat(locale, { hour: "2-digit", minute: "2-digit" });
    /* data dos jogos com o ano (qua., 24/03/2027) */
    var df = new Intl.DateTimeFormat(locale, { weekday: "short", day: "2-digit", month: "2-digit", year: "numeric" });
    var localDay = function (d) { return d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate(); };
    var utcDay = function (d) { return d.getUTCFullYear() + "-" + (d.getUTCMonth() + 1) + "-" + d.getUTCDate(); };
    document.querySelectorAll("time[data-local]").forEach(function (el) {
      var d = new Date(el.getAttribute("datetime"));
      if (isNaN(d)) return;
      var kind = el.getAttribute("data-local");
      var text;
      if (kind === "day") text = df.format(d);
      else if (kind === "daytime" || localDay(d) !== utcDay(d)) text = df.format(d) + " " + tf.format(d);
      else text = tf.format(d);
      el.textContent = cap(text);
    });
    var tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    if (tz) {
      /* nome do fuso como as pessoas falam ("Horário de Brasília", "West Africa Time"); sem ele, o código do fuso */
      var nomeFuso = "";
      try {
        var pz = new Intl.DateTimeFormat(locale, { timeZone: tz, timeZoneName: "longGeneric" }).formatToParts(new Date()).filter(function (x) { return x.type === "timeZoneName"; })[0];
        if (pz && !/^(GMT|UTC)/.test(pz.value)) nomeFuso = cap(pz.value.replace(/Padrão /, ""));
      } catch (e) { /* navegador sem esse formato */ }
      document.querySelectorAll("[data-tz-template]").forEach(function (el) {
        el.textContent = nomeFuso || el.getAttribute("data-tz-template").replace("{tz}", tz.replace(/_/g, " "));
      });
    }
  } catch (e) { /* mantém os horários em GMT */ }

  /* Menu de idioma: guarda a escolha e fecha ao clicar fora. */
  document.querySelectorAll(".lang a[data-lang]").forEach(function (a) {
    a.addEventListener("click", function () {
      try { localStorage.setItem("bola-africana-lang", a.getAttribute("data-lang")); } catch (e) {}
    });
  });
  document.addEventListener("click", function (e) {
    document.querySelectorAll("details.lang[open]").forEach(function (d) {
      if (!d.contains(e.target)) d.removeAttribute("open");
    });
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") document.querySelectorAll("details.lang[open]").forEach(function (d) { d.removeAttribute("open"); });
  });

  /* Busca: filtra a lista da página de busca. Palavras curtas e de ligação não contam, e cada palavra tem de ser o
     começo de uma palavra do título, da linha fina, da competição ou dos países da notícia (data-q); o texto inteiro
     (data-b) só entra quando nada mais combina. Quando a busca cita uma competição ou um esporte, só entram as notícias
     dele. "Liga" ou "campeonato" com o nome de um país mostra o campeonato daquele país e só as notícias das ligas
     nacionais que têm o país no título ou no foco (data-t). */
  var input = document.getElementById("busca-q");
  var list = document.getElementById("busca-lista");
  var msg = document.getElementById("busca-msg");
  if (input && list && msg) {
    var norm = function (s) { return s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9\u0600-\u06ff]+/g, " ").trim(); };
    var items = Array.prototype.slice.call(list.querySelectorAll("[data-q]"));
    var comps = {};
    try { comps = JSON.parse(list.getAttribute("data-comps") || "{}"); } catch (e) {}
    var lista = function (t) { return t.split(" "); };
    var PARADA = lista("das dos des les the and uma umas uns nos nas pelo pela para por com sur aux une");
    var LIGA = lista("liga ligas campeonato campeonatos championnat championnats ligue league leagues دوري الدوري");
    var CONT = lista("campeoes champions campeones confederacoes confederation africano africana africain africaine african continental caf can afcon chan");
    var FEM = lista("feminino feminina femininos femininas feminin feminine femmes women womens السيدات");
    var MASC = lista("masculino masculina masculinos masculin hommes men mens الرجال");
    var achaPalavra = function (texto, w) { return /[\u0600-\u06ff]/.test(w) ? texto.indexOf(w) !== -1 : (" " + texto).indexOf(" " + w) !== -1; };
    var tem = function (texto, ws) { return ws.every(function (w) { return achaPalavra(texto, w); }); };
    var run = function () {
      var q = input.value;
      var nq = norm(q);
      var n = 0;
      var words = nq.split(" ").filter(function (w) { return w.length > 2 && PARADA.indexOf(w) === -1; });
      if (!words.length && nq) words = [nq];
      /* gênero citado: filtra as notícias e sai da lista de palavras */
      var gen = words.some(function (w) { return FEM.indexOf(w) !== -1; }) ? "f" : words.some(function (w) { return MASC.indexOf(w) !== -1; }) ? "m" : "";
      if (gen) words = words.filter(function (w) { return FEM.indexOf(w) === -1 && MASC.indexOf(w) === -1; });
      var generoOk = function (it, g) { return !g || (" " + (it.getAttribute("data-g") || "m f") + " ").indexOf(" " + g + " ") !== -1; };
      /* competição citada: o nome mais longo que aparece inteiro na busca */
      var comp = null, frase = "";
      Object.keys(comps).forEach(function (k) {
        comps[k].forEach(function (nome) { if (nome.length > frase.length && (" " + nq + " ").indexOf(" " + nome + " ") !== -1) { comp = k; frase = nome; } });
      });
      /* o gênero escrito na busca vale mais que o do nome da competição ("liga dos campeões feminina") */
      var compBase = comp ? comp.split(":")[0] : null, compGen = gen || (comp && comp.indexOf(":") > -1 ? comp.split(":")[1] : "");
      var fora = frase.split(" ");
      var restoComp = words.filter(function (w) { return fora.indexOf(w) === -1; });
      var liga = !comp && words.some(function (w) { return LIGA.indexOf(w) !== -1; }) && !words.some(function (w) { return CONT.indexOf(w) !== -1; });
      var restoLiga = words.filter(function (w) { return LIGA.indexOf(w) === -1; });
      var achou = function (modo) {
        return items.map(function (it) {
          var k = it.getAttribute("data-k"), dq = it.getAttribute("data-q"), c = it.getAttribute("data-c");
          if (!nq) return true;
          /* páginas: o gênero citado conta como palavra; notícias: o gênero filtra pelo data-g */
          var pagina = function (ws) { return tem(dq, gen ? ws.concat(gen === "f" ? ["femin"] : ["mascul"]) : ws); };
          if (modo === "comp") return k === "n" ? c === compBase && generoOk(it, compGen) && tem(dq, restoComp) : pagina(words);
          if (modo === "liga") return (k === "camp" && !gen && tem(dq, restoLiga)) || (k === "n" && c === "ligas" && generoOk(it, gen) && tem(it.getAttribute("data-t") || "", restoLiga));
          if (modo === "texto") return k === "n" && generoOk(it, gen) && tem(dq + " " + (it.getAttribute("data-b") || ""), words);
          return k === "n" ? generoOk(it, gen) && tem(dq, words) : pagina(words);
        });
      };
      var conta = function (r) { return r.filter(Boolean).length; };
      var res = null;
      if (comp) res = achou("comp");
      else if (liga && restoLiga.length) res = achou("liga");
      if (!res || !conta(res)) res = achou("normal");
      if (!conta(res)) res = achou("texto");
      items.forEach(function (it, i) { it.hidden = !res[i]; if (res[i]) n++; });
      if (!nq) msg.textContent = msg.getAttribute("data-intro");
      else if (n) msg.textContent = msg.getAttribute("data-hits").replace("{n}", n).replace("{q}", q);
      else msg.textContent = msg.getAttribute("data-nohits").replace(/\{q\}/g, q);
    };
    var q0 = "";
    try { q0 = new URLSearchParams(location.search).get("q") || ""; } catch (e) {}
    input.value = q0;
    var header = document.getElementById("search-input");
    if (header) header.value = q0;
    input.addEventListener("input", run);
    run();
  }
})();

/* Cabeçalho: o botão MENU abre o menu lateral. O seletor de países fica na aba Países da página Seleções
   (pp-inline): o visitante escolhe o país, depois o esporte, e em cada esporte masculino ou feminino.
   Sem JavaScript, MENU abre o menu pelo endereço #menu e cada país leva direto à página dele. */
(function () {
  var raiz = document.documentElement;
  var drawer = document.getElementById("menu");
  var abreMenu = document.querySelector("[data-drawer]");
  var janela = document.querySelector("[data-pp]");
  var abreJanela = document.querySelector("[data-pp-abrir]");
  var inline = !!(janela && janela.classList.contains("pp-inline"));
  var voltaFoco = null;

  function fecharMenu(foco) {
    if (!drawer || !drawer.classList.contains("open")) return;
    drawer.classList.remove("open");
    raiz.classList.remove("trava");
    if (abreMenu) abreMenu.setAttribute("aria-expanded", "false");
    if (foco !== false && voltaFoco) voltaFoco.focus();
  }
  function abrirMenu() {
    fecharJanela(false);
    voltaFoco = abreMenu;
    drawer.classList.add("open");
    raiz.classList.add("trava");
    abreMenu.setAttribute("aria-expanded", "true");
    var x = drawer.querySelector(".dr-x");
    if (x) x.focus();
  }
  if (drawer && abreMenu) {
    if (location.hash === "#menu") history.replaceState(null, "", location.pathname + location.search);
    abreMenu.addEventListener("click", function (e) { e.preventDefault(); drawer.classList.contains("open") ? fecharMenu() : abrirMenu(); });
    document.querySelectorAll("[data-drawer-fechar]").forEach(function (b) {
      b.addEventListener("click", function (e) { e.preventDefault(); fecharMenu(); });
    });
    /* um link do menu para outra aba da mesma página (Seleções > Países) só troca a aba: o menu fecha */
    drawer.querySelectorAll('a[href*="#"]:not([data-drawer-fechar])').forEach(function (a) {
      a.addEventListener("click", function () { fecharMenu(false); });
    });
  }

  /* janela Países */
  var passos = janela ? janela.querySelectorAll(".pp-passo") : [];
  function passo(n) {
    for (var i = 0; i < passos.length; i++) passos[i].hidden = passos[i].getAttribute("data-passo") !== String(n);
    var h = janela.querySelector('.pp-passo[data-passo="' + n + '"] .pp-h');
    if (h) h.focus({ preventScroll: true });
    /* na aba Países, o passo novo aparece no alto da tela */
    if (inline && janela.getBoundingClientRect().top < 0) janela.scrollIntoView();
  }
  function fecharJanela(foco) {
    if (!janela || janela.hidden || inline) return;
    janela.hidden = true;
    if (abreJanela) abreJanela.setAttribute("aria-expanded", "false");
    if (foco !== false && abreJanela) abreJanela.focus();
  }
  function abrirJanela() {
    fecharMenu(false);
    janela.hidden = false;
    abreJanela.setAttribute("aria-expanded", "true");
    passo(1);
  }
  function preencher(sel, fn) { janela.querySelectorAll(sel).forEach(fn); }
  if (janela && (abreJanela || inline)) {
    document.querySelectorAll("[data-pp-abrir]").forEach(function (a) {
      a.addEventListener("click", function (e) {
        e.preventDefault();
        if (janela.hidden) abrirJanela(); else fecharJanela();
      });
    });
    var fechaX = janela.querySelector("[data-pp-fechar]");
    if (fechaX) fechaX.addEventListener("click", function () { fecharJanela(); });
    /* abas das regiões, com as setas do teclado */
    var abas = janela.querySelectorAll('[role="tab"]');
    function aba(t) {
      for (var i = 0; i < abas.length; i++) {
        var sim = abas[i] === t;
        abas[i].setAttribute("aria-selected", sim ? "true" : "false");
        abas[i].tabIndex = sim ? 0 : -1;
        document.getElementById(abas[i].getAttribute("aria-controls")).hidden = !sim;
      }
    }
    Array.prototype.forEach.call(abas, function (t, i) {
      t.addEventListener("click", function () { aba(t); });
      t.addEventListener("keydown", function (e) {
        var rtl = raiz.dir === "rtl", d = 0;
        if (e.key === "ArrowRight") d = rtl ? -1 : 1;
        if (e.key === "ArrowLeft") d = rtl ? 1 : -1;
        if (!d) return;
        var n = abas[(i + d + abas.length) % abas.length];
        aba(n); n.focus(); e.preventDefault();
      });
    });
    /* passo 2: o país escolhido. Os esportes com dados do país aparecem em cartões, do mais forte ao mais fraco,
       com o selo do melhor resultado africano e os botões Masc. e Fem. Só aparecem o esporte e o gênero que têm dados:
       a página do país não tem seção vazia. */
    var lista = janela.querySelector(".pp-esp");
    var cartoes = lista ? Array.prototype.slice.call(lista.children) : [];
    janela.querySelectorAll(".pp-grid a").forEach(function (a) {
      a.addEventListener("click", function (e) {
        e.preventDefault();
        var img = a.querySelector("img");
        var ordem = (a.getAttribute("data-o") || "").split(" ").filter(Boolean);
        var m = (a.getAttribute("data-m") || "").split(" ").filter(Boolean);
        var f = (a.getAttribute("data-f") || "").split(" ").filter(Boolean);
        var selos = {};
        (a.getAttribute("data-s") || "").split("|").forEach(function (x) { var i = x.indexOf("="); if (i > 0) selos[x.slice(0, i)] = x.slice(i + 1); });
        var base = a.href.split("#")[0];
        preencher("[data-pp-flag]", function (el) { el.innerHTML = img ? img.outerHTML : ""; });
        preencher("[data-pp-nome]", function (el) { el.textContent = a.textContent; });
        preencher("[data-pp-pagina]", function (el) { el.href = a.href; });
        cartoes.forEach(function (li) { li.hidden = true; });
        ordem.forEach(function (id) {
          var li = lista.querySelector('[data-esp="' + id + '"]');
          if (!li) return;
          li.hidden = false;
          li.querySelector(".pp-card-n").href = base + "#" + (m.indexOf(id) > -1 || f.indexOf(id) === -1 ? "masculino" : "feminino") + "-" + id;
          var selo = li.querySelector(".pp-selo");
          selo.hidden = !selos[id];
          selo.textContent = selos[id] || "";
          li.classList.toggle("forte", !!selos[id]);
          li.querySelectorAll(".pp-mf a").forEach(function (b) {
            var g = b.getAttribute("data-g");
            var ok = (g === "masculino" ? m : f).indexOf(id) > -1;
            b.href = base + "#" + g + "-" + id;
            b.hidden = !ok;
          });
          lista.appendChild(li);
        });
        passo(2);
      });
    });
    janela.querySelectorAll("[data-voltar]").forEach(function (b) {
      b.addEventListener("click", function () { passo(b.getAttribute("data-voltar")); });
    });
    /* um esporte da página em que o visitante já está: só troca a aba */
    janela.querySelectorAll(".pp-esp a, [data-pp-pagina]").forEach(function (a) {
      a.addEventListener("click", function () { fecharJanela(false); });
    });
    if (!inline) document.addEventListener("click", function (e) {
      if (!janela.hidden && !janela.contains(e.target) && !(e.target.closest && e.target.closest("[data-pp-abrir]"))) fecharJanela(false);
    });
  }
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    fecharMenu();
    fecharJanela();
  });
})();

/* Página do país: um esporte por vez, e nele masculino ou feminino. O endereço escolhe a seção (#feminino-handebol);
   os botões de esporte ficam em cima, e os de masculino e feminino, ao lado do nome do esporte.
   Sem JavaScript, todas as seções aparecem em sequência e os botões são atalhos. */
(function () {
  var pg = document.querySelector("[data-pais-pg]");
  if (!pg) return;
  var secoes = pg.querySelectorAll(".pais-sec");
  var chips = pg.querySelectorAll(".pg-e");
  /* esportes sem dados do país ficam guardados atrás do botão "Outros esportes" */
  var mais = pg.querySelector(".pg-mais");
  var outros = pg.querySelector(".pg-outros");
  function abrirOutros(sim) {
    if (!mais || !outros) return;
    outros.hidden = !sim;
    mais.setAttribute("aria-expanded", sim ? "true" : "false");
  }
  if (mais) mais.addEventListener("click", function () { abrirOutros(outros.hidden); });
  pg.classList.add("js");
  function mostrar(id, rolar) {
    var alvo = document.getElementById(id);
    /* endereço antigo (#feminino-volei, por exemplo) de um gênero ou esporte que saiu da página: o outro gênero do mesmo
       esporte, se houver; senão a primeira seção */
    if ((!alvo || !alvo.classList.contains("pais-sec")) && /^(masculino|feminino)-/.test(id)) {
      alvo = document.getElementById(id.replace(/^(masculino|feminino)/, function (g) { return g === "masculino" ? "feminino" : "masculino"; }));
    }
    if (!alvo || !alvo.classList.contains("pais-sec")) alvo = secoes[0];
    var esp = alvo.getAttribute("data-esp");
    for (var i = 0; i < secoes.length; i++) secoes[i].hidden = secoes[i] !== alvo;
    for (i = 0; i < chips.length; i++) {
      if (chips[i].getAttribute("data-esp") === esp) chips[i].setAttribute("aria-current", "true"); else chips[i].removeAttribute("aria-current");
    }
    if (outros && outros.querySelector('[aria-current]')) abrirOutros(true);
    if (rolar) pg.querySelector(".pg-nav").scrollIntoView({ block: "start" });
  }
  abrirOutros(false);
  function doEndereco(rolar) { mostrar(location.hash.slice(1), rolar); }
  pg.addEventListener("click", function (e) {
    var a = e.target.closest ? e.target.closest("a.pg-e, a.pg-m") : null;
    if (!a) return;
    e.preventDefault();
    var id = a.getAttribute("href").slice(1);
    history.replaceState(null, "", "#" + id);
    mostrar(id, false);
  });
  window.addEventListener("hashchange", function () { doEndereco(true); });
  doEndereco(false);
})();

/* Compartilhar: o botão de copiar o link aparece só quando o navegador permite copiar.
   Central de jogos: a faixa começa nos jogos de hoje ou, se não houver, no próximo jogo. */
(function () {
  document.querySelectorAll(".share-copy").forEach(function (b) {
    if (!navigator.clipboard) return;
    b.hidden = false;
    b.addEventListener("click", function () {
      var t = b.textContent;
      navigator.clipboard.writeText(b.getAttribute("data-url")).then(function () {
        b.textContent = b.getAttribute("data-ok");
        setTimeout(function () { b.textContent = t; }, 2000);
      });
    });
  });
  var faixa = document.querySelector("[data-central]");
  if (faixa) {
    var alvo = faixa.querySelector(".is-today") || faixa.querySelector(".cj:not(.done)");
    if (alvo) {
      var x = window.scrollX, y = window.scrollY;
      alvo.scrollIntoView({ block: "nearest", inline: "start" });
      window.scrollTo(x, y);
    }
  }
})();

/* Abas Masculino e Feminino das páginas de competição e de esporte: trocam o conteúdo e o quadro "Em números" juntos.
   O endereço #feminino abre direto a aba Feminino; um endereço de um trecho (#f-jogos) abre a aba onde ele está.
   Nas páginas de seleções, o título também muda ([data-gen-t]). Sem JavaScript, as duas partes aparecem em sequência. */
(function () {
  var raiz = document.querySelector("[data-gen-abas]");
  if (!raiz) return;
  raiz.classList.add("js");
  var abas = raiz.querySelectorAll(".gb");
  var paineis = raiz.querySelectorAll(".gen-painel");
  var titulos = raiz.querySelectorAll("[data-gen-t]");
  function generoDe(h) {
    if (h === "masculino" || h === "feminino") return h;
    var el = h ? document.getElementById(h) : null;
    if (!el || !raiz.contains(el)) return null;
    while (el && el !== raiz) {
      if (el.classList && el.classList.contains("gen-painel") && el.getAttribute("data-gen")) return el.getAttribute("data-gen");
      el = el.parentNode;
    }
    return null;
  }
  function mostrar(h, foco) {
    var g = generoDe(h) || raiz.getAttribute("data-inicial") || "masculino";
    for (var i = 0; i < abas.length; i++) {
      var sim = abas[i].getAttribute("data-gen") === g;
      abas[i].setAttribute("aria-selected", sim ? "true" : "false");
      abas[i].tabIndex = sim ? 0 : -1;
      if (sim && foco) abas[i].focus();
    }
    for (var j = 0; j < paineis.length; j++) paineis[j].hidden = paineis[j].getAttribute("data-gen") !== g;
    for (var k = 0; k < titulos.length; k++) titulos[k].hidden = titulos[k].getAttribute("data-gen-t") !== g;
    /* gênero visível, para o CSS (na página Ligas nacionais, a coluna lateral só aparece no Feminino) */
    raiz.setAttribute("data-gen-ativo", g);
    /* a coluna lateral segue a aba interna (Visão geral, Jogos...) do gênero visível */
    var liga = raiz.querySelector('.gen-painel[data-gen="' + g + '"] [data-liga-abas]');
    if (liga && liga.getAttribute("data-ativa")) raiz.setAttribute("data-ativa", liga.getAttribute("data-ativa"));
    else raiz.removeAttribute("data-ativa");
  }
  Array.prototype.forEach.call(abas, function (a, i) {
    a.addEventListener("click", function (e) {
      e.preventDefault();
      var g = a.getAttribute("data-gen");
      history.replaceState(null, "", "#" + g);
      mostrar(g, false);
    });
    a.addEventListener("keydown", function (e) {
      var rtl = document.documentElement.dir === "rtl", d = 0;
      if (e.key === "ArrowRight") d = rtl ? -1 : 1;
      if (e.key === "ArrowLeft") d = rtl ? 1 : -1;
      if (!d) return;
      e.preventDefault();
      var n = abas[(i + d + abas.length) % abas.length];
      history.replaceState(null, "", "#" + n.getAttribute("data-gen"));
      mostrar(n.getAttribute("data-gen"), true);
    });
  });
  window.addEventListener("hashchange", function () { mostrar(location.hash.slice(1), false); });
  mostrar(location.hash.slice(1), false);
  /* páginas de seleções: com #masculino ou #feminino, a página abre no topo, com o título e as abas à vista;
     a aba Países da página Seleções (#paises) também */
  if ((raiz.classList.contains("sel-pg") && /^#(masculino|feminino)$/.test(location.hash)) || location.hash === "#paises") {
    window.addEventListener("load", function () { setTimeout(function () { window.scrollTo(0, 0); }, 0); });
  }
})();

/* Abas da página do campeonato (Visão geral, Jogos, Tabela, Estatísticas, Jogadores, Em números).
   O endereço escolhe a aba: #tabela abre a Tabela; #resultados, #artilharia e outros trechos abrem a aba onde estão.
   Nas páginas de seleções há um conjunto de abas por gênero (ids da aba Feminino começam com "f-"); cada conjunto
   só reage aos endereços que estão dentro dele. Sem JavaScript, as partes aparecem uma depois da outra. */
Array.prototype.forEach.call(document.querySelectorAll("[data-liga-abas]"), function (raiz) {
  var abas = raiz.querySelectorAll(".lb");
  if (!abas.length) return;
  raiz.classList.add("js");
  var paineis = raiz.querySelectorAll(".la-painel");
  var barra = raiz.querySelector(".la-bar");
  var genero = raiz.parentNode && raiz.parentNode.closest ? raiz.parentNode.closest("[data-gen-abas]") : null;
  function painelDe(h) {
    var el = h ? document.getElementById(h) : null;
    if (!el || !raiz.contains(el)) return null;
    while (el && el !== raiz && !(el.classList && el.classList.contains("la-painel"))) el = el.parentNode;
    return el && el !== raiz ? el : null;
  }
  function visivel() { var gp = raiz.closest ? raiz.closest(".gen-painel") : null; return !gp || !gp.hidden; }
  function mostrar(h, foco, rolar, manter) {
    var p = painelDe(h);
    if (!p && manter && raiz.getAttribute("data-ativa")) return;
    var id = p ? p.getAttribute("data-aba") : abas[0].getAttribute("data-aba");
    for (var i = 0; i < abas.length; i++) {
      var sim = abas[i].getAttribute("data-aba") === id;
      abas[i].setAttribute("aria-selected", sim ? "true" : "false");
      abas[i].tabIndex = sim ? 0 : -1;
      if (sim) {
        if (foco) abas[i].focus();
        if (abas[i].scrollIntoView && barra.scrollWidth > barra.clientWidth) barra.scrollLeft = abas[i].offsetLeft - 16;
      }
    }
    for (var j = 0; j < paineis.length; j++) paineis[j].hidden = paineis[j].getAttribute("data-aba") !== id;
    raiz.setAttribute("data-ativa", id);
    if (genero && visivel()) genero.setAttribute("data-ativa", id);
    if (rolar && visivel()) {
      var alvo = h && h !== id ? document.getElementById(h) : null;
      if (alvo && raiz.contains(alvo)) { var d = alvo.closest ? alvo.closest("details") : null; if (d) d.open = true; alvo.scrollIntoView(); }
      else if (p && barra.getBoundingClientRect().top < 0) barra.scrollIntoView();
    }
  }
  function ir(h) {
    history.replaceState(null, "", "#" + h);
    mostrar(h, false, true);
  }
  Array.prototype.forEach.call(abas, function (a, i) {
    a.addEventListener("click", function (e) { e.preventDefault(); ir(a.getAttribute("data-aba")); });
    a.addEventListener("keydown", function (e) {
      var rtl = document.documentElement.dir === "rtl", d = 0;
      if (e.key === "ArrowRight") d = rtl ? -1 : 1;
      if (e.key === "ArrowLeft") d = rtl ? 1 : -1;
      if (!d) return;
      e.preventDefault();
      var n = abas[(i + d + abas.length) % abas.length];
      history.replaceState(null, "", "#" + n.getAttribute("data-aba"));
      mostrar(n.getAttribute("data-aba"), true, false);
    });
  });
  /* links dentro da página que levam a outra aba ("Tabela completa ›") */
  raiz.addEventListener("click", function (e) {
    var a = e.target.closest ? e.target.closest('a[href^="#"]') : null;
    if (!a || a.classList.contains("lb")) return;
    var h = a.getAttribute("href").slice(1);
    if (!painelDe(h)) return;
    e.preventDefault();
    ir(h);
  });
  /* links da coluna lateral ("Líderes dos grupos ›") que levam a uma aba deste conjunto */
  if (genero) genero.addEventListener("click", function (e) {
    var a = e.target.closest ? e.target.closest('a[href^="#"]') : null;
    if (!a || raiz.contains(a) || !visivel()) return;
    var h = a.getAttribute("href").slice(1);
    if (!painelDe(h)) return;
    e.preventDefault();
    ir(h);
  });
  window.addEventListener("hashchange", function () { mostrar(location.hash.slice(1), false, true, true); });
  mostrar(location.hash.slice(1), false, !!location.hash);
  /* com a aba interna já escolhida, a coluna lateral do gênero visível acompanha */
  if (genero && visivel()) genero.setAttribute("data-ativa", raiz.getAttribute("data-ativa"));
});

/* Estatísticas do campeonato: abas internas (Gols, Assistências, Cartões, Times). Sem JavaScript, as listas
   aparecem uma depois da outra, cada uma com seu título. */
(function () {
  var blocos = document.querySelectorAll("[data-st]");
  Array.prototype.forEach.call(blocos, function (b) {
    var abas = b.querySelectorAll(".sb");
    if (!abas.length) return;
    b.classList.add("st-js");
    function mostrar(i, foco) {
      for (var k = 0; k < abas.length; k++) {
        var sim = k === i;
        abas[k].setAttribute("aria-selected", sim ? "true" : "false");
        abas[k].tabIndex = sim ? 0 : -1;
        var p = document.getElementById(abas[k].getAttribute("aria-controls"));
        if (p) p.hidden = !sim;
      }
      if (foco) abas[i].focus();
    }
    Array.prototype.forEach.call(abas, function (a, i) {
      a.addEventListener("click", function () { mostrar(i, false); });
      a.addEventListener("keydown", function (e) {
        var rtl = document.documentElement.dir === "rtl", d = 0;
        if (e.key === "ArrowRight") d = rtl ? -1 : 1;
        if (e.key === "ArrowLeft") d = rtl ? 1 : -1;
        if (!d) return;
        e.preventDefault();
        mostrar((i + d + abas.length) % abas.length, true);
      });
    });
    mostrar(0, false);
  });
})();

/* Linha das seções: quando não cabe na tela (celular), rola para o lado. A seção atual aparece no meio,
   e as bordas esmaecem do lado em que há mais seções escondidas. */
(function () {
  var l = document.querySelector("[data-secoes]");
  if (!l) return;
  function bordas() {
    var max = l.scrollWidth - l.clientWidth, pos = Math.abs(l.scrollLeft);
    l.classList.toggle("ini", max > 2 && pos > 2);
    l.classList.toggle("fim", max > 2 && pos < max - 2);
  }
  var atual = l.querySelector('[aria-current="page"]');
  if (atual && l.scrollWidth > l.clientWidth) {
    var a = atual.getBoundingClientRect(), r = l.getBoundingClientRect();
    l.scrollLeft += (a.left + a.width / 2) - (r.left + r.width / 2);
  }
  bordas();
  l.addEventListener("scroll", bordas, { passive: true });
  window.addEventListener("resize", bordas);
})();

/* Página Notícias: a aba escolhe a competição ou o esporte, e Masculino ou Feminino escolhe o gênero.
   Só aparecem as notícias daquela competição e daquele gênero (as que tratam dos dois entram nos dois).
   O endereço guarda a escolha: #can, #can-feminino. Só o gênero (#feminino) abre a primeira competição que tem
   notícias daquele gênero. */
(function () {
  var raiz = document.querySelector("[data-nt]");
  if (!raiz) return;
  raiz.classList.add("js");
  var chips = raiz.querySelectorAll("[data-nt-k]");
  var gens = raiz.querySelectorAll("[data-nt-g]");
  var cards = raiz.querySelectorAll(".nt-lista > [data-k]");
  var info = raiz.querySelector("[data-nt-info]");
  var vazio = raiz.querySelector("[data-nt-vazio]");
  var faixa = raiz.querySelector("[data-nt-cs]");
  var atual = { k: chips[0].getAttribute("data-nt-k"), g: "masculino" };
  function chipDe(k) { return raiz.querySelector('[data-nt-k="' + k + '"]'); }
  function temNoticia(k, g) {
    for (var i = 0; i < cards.length; i++) if (cards[i].getAttribute("data-k") === k && (" " + cards[i].getAttribute("data-g") + " ").indexOf(g === "feminino" ? " f " : " m ") > -1) return true;
    return false;
  }
  function primeira(g) {
    for (var i = 0; i < chips.length; i++) if (temNoticia(chips[i].getAttribute("data-nt-k"), g)) return { k: chips[i].getAttribute("data-nt-k"), g: g };
    return { k: chips[0].getAttribute("data-nt-k"), g: g };
  }
  function ler(h) {
    h = (h || "").replace(/^#/, "");
    /* endereços antigos (#fem, #todas-feminino) e o gênero sozinho */
    if (h === "fem" || h === "feminino" || h === "todas-feminino") return primeira("feminino");
    if (h === "masculino" || h === "todas") return primeira("masculino");
    var m = h.match(/^(.*?)(?:-(masculino|feminino))?$/);
    if (!m || !chipDe(m[1])) return null;
    return { k: m[1], g: m[2] || "masculino" };
  }
  function contagem(n) {
    var t = n === 1 ? raiz.getAttribute("data-n1") : n === 2 ? raiz.getAttribute("data-n2") : raiz.getAttribute("data-nn");
    return (t || "").replace("{n}", n);
  }
  function mostrar(k, g, rolarChip) {
    atual = { k: k, g: g };
    var c = chipDe(k), f = g === "feminino", n = 0;
    chips.forEach(function (x) { var s = x === c; x.setAttribute("aria-selected", s ? "true" : "false"); x.tabIndex = s ? 0 : -1; });
    gens.forEach(function (x) {
      var s = x.getAttribute("data-nt-g") === g;
      x.setAttribute("aria-selected", s ? "true" : "false");
      x.href = "#" + k + (x.getAttribute("data-nt-g") === "feminino" ? "-feminino" : "");
    });
    cards.forEach(function (a) {
      var ok = a.getAttribute("data-k") === k && (" " + a.getAttribute("data-g") + " ").indexOf(f ? " f " : " m ") > -1;
      a.hidden = !ok;
      if (ok) n++;
    });
    info.textContent = c.getAttribute(f ? "data-nf" : "data-nm") + (n ? " · " + contagem(n) : "");
    vazio.hidden = n > 0;
    vazio.textContent = n ? "" : c.getAttribute(f ? "data-vf" : "data-vm");
    if (rolarChip && faixa.scrollWidth > faixa.clientWidth) {
      var a = c.getBoundingClientRect(), r = faixa.getBoundingClientRect();
      faixa.scrollLeft += (a.left + a.width / 2) - (r.left + r.width / 2);
    }
  }
  function ir(k, g) {
    history.replaceState(null, "", "#" + k + (g === "feminino" ? "-feminino" : ""));
    mostrar(k, g, true);
  }
  chips.forEach(function (x, i) {
    x.addEventListener("click", function (e) { e.preventDefault(); ir(x.getAttribute("data-nt-k"), atual.g); });
    x.addEventListener("keydown", function (e) {
      var rtl = document.documentElement.dir === "rtl", d = 0;
      if (e.key === "ArrowRight") d = rtl ? -1 : 1;
      if (e.key === "ArrowLeft") d = rtl ? 1 : -1;
      if (!d) return;
      e.preventDefault();
      var n = chips[(i + d + chips.length) % chips.length];
      ir(n.getAttribute("data-nt-k"), atual.g);
      n.focus();
    });
  });
  gens.forEach(function (x) {
    x.addEventListener("click", function (e) { e.preventDefault(); ir(atual.k, x.getAttribute("data-nt-g")); });
  });
  var inicio = ler(location.hash) || atual;
  mostrar(inicio.k, inicio.g, true);
  window.addEventListener("hashchange", function () { var s = ler(location.hash); if (s) mostrar(s.k, s.g, true); });
})();

/* Página Mais esportes: a aba escolhe o esporte, e Masculino ou Feminino escolhe o gênero. O endereço guarda a
   escolha (#basquete, #basquete-feminino). */
(function () {
  var raiz = document.querySelector("[data-eh]");
  if (!raiz) return;
  raiz.classList.add("js");
  var chips = raiz.querySelectorAll("[data-eh-k]"), gens = raiz.querySelectorAll("[data-eh-g]"), ps = raiz.querySelectorAll(".eh-p");
  var faixa = raiz.querySelector(".nt-cs");
  var atual = { k: chips[0].getAttribute("data-eh-k"), g: "masculino" };
  function chipDe(k) { return raiz.querySelector('[data-eh-k="' + k + '"]'); }
  function ler(h) {
    var m = (h || "").replace(/^#/, "").match(/^(.*?)(?:-(masculino|feminino))?$/);
    return m && chipDe(m[1]) ? { k: m[1], g: m[2] || "masculino" } : null;
  }
  function mostrar(k, g, rolar) {
    atual = { k: k, g: g };
    var c = chipDe(k);
    chips.forEach(function (x) { var s = x === c; x.setAttribute("aria-selected", s ? "true" : "false"); x.tabIndex = s ? 0 : -1; });
    gens.forEach(function (x) {
      var gx = x.getAttribute("data-eh-g");
      x.setAttribute("aria-selected", gx === g ? "true" : "false");
      x.href = "#" + k + (gx === "feminino" ? "-feminino" : "");
    });
    ps.forEach(function (p) { p.hidden = !(p.getAttribute("data-k") === k && p.getAttribute("data-g") === g); });
    if (rolar && faixa.scrollWidth > faixa.clientWidth) {
      var a = c.getBoundingClientRect(), r = faixa.getBoundingClientRect();
      faixa.scrollLeft += (a.left + a.width / 2) - (r.left + r.width / 2);
    }
  }
  function ir(k, g) { history.replaceState(null, "", "#" + k + (g === "feminino" ? "-feminino" : "")); mostrar(k, g, true); }
  chips.forEach(function (x, i) {
    x.addEventListener("click", function (e) { e.preventDefault(); ir(x.getAttribute("data-eh-k"), atual.g); });
    x.addEventListener("keydown", function (e) {
      var rtl = document.documentElement.dir === "rtl", d = 0;
      if (e.key === "ArrowRight") d = rtl ? -1 : 1;
      if (e.key === "ArrowLeft") d = rtl ? 1 : -1;
      if (!d) return;
      e.preventDefault();
      var n = chips[(i + d + chips.length) % chips.length];
      ir(n.getAttribute("data-eh-k"), atual.g);
      n.focus();
    });
  });
  gens.forEach(function (x) { x.addEventListener("click", function (e) { e.preventDefault(); ir(atual.k, x.getAttribute("data-eh-g")); }); });
  var ini = ler(location.hash) || atual;
  mostrar(ini.k, ini.g, true);
  window.addEventListener("hashchange", function () { var s = ler(location.hash); if (s) mostrar(s.k, s.g, true); });
})();

/* Página Tabelas: a aba de cima escolhe a competição e, nas ligas nacionais, a de baixo escolhe a região. O
   endereço guarda a escolha (#cl, #ligas, #ligas-oeste). */
(function () {
  var raiz = document.querySelector("[data-tb]");
  if (!raiz) return;
  raiz.classList.add("js");
  var chips = raiz.querySelectorAll("[data-tb-k]"), ps = raiz.querySelectorAll(".tb-p");
  var regs = raiz.querySelectorAll("[data-tb-r]"), rps = raiz.querySelectorAll(".lt-reg");
  var faixa = raiz.querySelector(".nt-cs"), faixaR = raiz.querySelector(".tb-rs");
  var atual = { k: chips[0].getAttribute("data-tb-k"), r: regs.length ? regs[0].getAttribute("data-tb-r") : "" };
  function de(sel, v) { return raiz.querySelector("[" + sel + '="' + v + '"]'); }
  function ler(h) {
    var m = (h || "").replace(/^#/, "").match(/^([a-z]+)(?:-([a-z]+))?$/);
    if (!m || !de("data-tb-k", m[1])) return null;
    return { k: m[1], r: m[1] === "ligas" && m[2] && de("data-tb-r", m[2]) ? m[2] : atual.r };
  }
  function centrar(f, el) {
    if (!f || !el || f.scrollWidth <= f.clientWidth) return;
    var a = el.getBoundingClientRect(), b = f.getBoundingClientRect();
    f.scrollLeft += (a.left + a.width / 2) - (b.left + b.width / 2);
  }
  function marcar(lista, el) { lista.forEach(function (x) { var s = x === el; x.setAttribute("aria-selected", s ? "true" : "false"); x.tabIndex = s ? 0 : -1; }); }
  function mostrar(k, r) {
    atual = { k: k, r: r };
    var c = de("data-tb-k", k), g = de("data-tb-r", r);
    marcar(chips, c);
    marcar(regs, g);
    ps.forEach(function (p) { p.hidden = p.getAttribute("data-k") !== k; });
    rps.forEach(function (p) { p.hidden = p.getAttribute("data-r") !== r; });
    centrar(faixa, c);
    if (k === "ligas") centrar(faixaR, g);
  }
  function ir(k, r) { history.replaceState(null, "", "#" + (k === "ligas" ? "ligas-" + r : k)); mostrar(k, r); }
  function setas(lista, i, e, fn) {
    var rtl = document.documentElement.dir === "rtl", d = 0;
    if (e.key === "ArrowRight") d = rtl ? -1 : 1;
    if (e.key === "ArrowLeft") d = rtl ? 1 : -1;
    if (!d) return;
    e.preventDefault();
    var n = lista[(i + d + lista.length) % lista.length];
    fn(n);
    n.focus();
  }
  chips.forEach(function (x, i) {
    x.addEventListener("click", function (e) { e.preventDefault(); ir(x.getAttribute("data-tb-k"), atual.r); });
    x.addEventListener("keydown", function (e) { setas(chips, i, e, function (n) { ir(n.getAttribute("data-tb-k"), atual.r); }); });
  });
  regs.forEach(function (x, i) {
    x.addEventListener("click", function (e) { e.preventDefault(); ir("ligas", x.getAttribute("data-tb-r")); });
    x.addEventListener("keydown", function (e) { setas(regs, i, e, function (n) { ir("ligas", n.getAttribute("data-tb-r")); }); });
  });
  var ini = ler(location.hash) || atual;
  mostrar(ini.k, ini.r);
  window.addEventListener("hashchange", function () { var s = ler(location.hash); if (s) mostrar(s.k, s.r); });
})();

/* Início: "Mais notícias" mostra as primeiras e o botão Ver mais abre mais um lote a cada toque. */
(function () {
  var lista = document.querySelector("[data-ver-mais]");
  var btn = document.querySelector("[data-ver-mais-btn]");
  if (!lista || !btn) return;
  var lote = parseInt(lista.getAttribute("data-ver-mais"), 10) || 12;
  var itens = Array.prototype.slice.call(lista.children);
  if (itens.length <= lote) return;
  var visiveis = lote;
  function aplicar() {
    itens.forEach(function (x, i) { x.hidden = i >= visiveis; });
    btn.hidden = visiveis >= itens.length;
  }
  btn.addEventListener("click", function () {
    var primeiro = itens[visiveis];
    visiveis += lote;
    aplicar();
    if (primeiro) { var a = primeiro.querySelector("a") || primeiro; if (a.focus) a.focus({ preventScroll: true }); }
  });
  aplicar();
})();

/* Menu: a data da última atualização no fuso de quem lê (o site é gerado em UTC). */
(function () {
  var el = document.querySelector("[data-gerado]");
  if (!el || !window.Intl) return;
  var d = new Date(el.getAttribute("data-gerado"));
  if (isNaN(d)) return;
  var lang = document.documentElement.lang || "pt";
  try {
    var txt = new Intl.DateTimeFormat(lang + (lang.indexOf("ar") === 0 ? "-u-nu-latn" : ""), { day: "numeric", month: "long", year: "numeric" }).format(d);
    el.textContent = (el.getAttribute("data-modelo") || "{d}").replace("{d}", txt);
  } catch (e) {}
})();

/* Mapa dos campeonatos (Ligas nacionais): bandeira, país e liga aparecem ao passar o mouse ou ao focar com o teclado;
   a caixa "Escolha um país" abre o campeonato escolhido */
/* zoom do mapa: botões +, − e Ver tudo mudam o viewBox do SVG; ampliado, o mapa pode ser arrastado (mouse ou dedo).
   A roda do mouse continua rolando a página. Os pontos das ilhas mantêm o mesmo tamanho na tela em qualquer zoom */
function zoomMapa(box) {
  var svg = box.querySelector("svg"), barra = box.querySelector(".m-zoom");
  if (!svg || !barra) return;
  var vb = svg.getAttribute("viewBox").split(/\s+/).map(Number), W = vb[2], H = vb[3];
  var z = 1, cx = W / 2, cy = H / 2, MAX = 8;
  var pontos = Array.prototype.slice.call(svg.querySelectorAll("circle"));
  var r0 = pontos.map(function (c) { return +c.getAttribute("r"); });
  var bMais = barra.querySelector('[data-z="mais"]'), bMenos = barra.querySelector('[data-z="menos"]');
  function aplicar() {
    var w = W / z, h = H / z;
    cx = Math.min(Math.max(cx, w / 2), W - w / 2);
    cy = Math.min(Math.max(cy, h / 2), H - h / 2);
    svg.setAttribute("viewBox", [cx - w / 2, cy - h / 2, w, h].map(function (n) { return Math.round(n * 100) / 100; }).join(" "));
    pontos.forEach(function (c, i) { c.setAttribute("r", Math.round(r0[i] / Math.sqrt(z) * 100) / 100); });
    box.classList.toggle("ampliado", z > 1);
    bMais.disabled = z >= MAX;
    bMenos.disabled = z <= 1;
  }
  barra.hidden = false;
  barra.addEventListener("click", function (e) {
    var b = e.target.closest ? e.target.closest("button") : null;
    if (!b) return;
    var q = b.getAttribute("data-z");
    if (q === "mais") z = Math.min(MAX, z * 1.6);
    else if (q === "menos") z = Math.max(1, z / 1.6);
    else { z = 1; cx = W / 2; cy = H / 2; }
    if (z < 1.01) { z = 1; }
    aplicar();
  });
  /* arrastar: só com o mapa ampliado; um arraste não abre o país em que começou */
  var ini = null, moveu = false;
  svg.addEventListener("pointerdown", function (e) {
    if (z <= 1 || (e.pointerType === "mouse" && e.button !== 0)) return;
    ini = { x: e.clientX, y: e.clientY, cx: cx, cy: cy };
    moveu = false;
  });
  svg.addEventListener("pointermove", function (e) {
    if (!ini) return;
    var dx = e.clientX - ini.x, dy = e.clientY - ini.y;
    if (!moveu && Math.abs(dx) + Math.abs(dy) < 4) return;
    if (!moveu) { moveu = true; box.classList.add("arrastando"); try { svg.setPointerCapture(e.pointerId); } catch (err) {} }
    var k = (W / z) / svg.getBoundingClientRect().width;
    cx = ini.cx - dx * k;
    cy = ini.cy - dy * k;
    aplicar();
  });
  function fim() { ini = null; box.classList.remove("arrastando"); }
  svg.addEventListener("pointerup", fim);
  svg.addEventListener("pointercancel", fim);
  svg.addEventListener("click", function (e) { if (moveu) { e.preventDefault(); e.stopPropagation(); moveu = false; } }, true);
  aplicar();
}
(function () {
  document.querySelectorAll("select[data-ir]").forEach(function (s) {
    s.addEventListener("change", function () { if (s.value) location.href = s.value; });
  });
  document.querySelectorAll(".mapa-ligas .m-box").forEach(function (box) {
    zoomMapa(box);
    var tip = box.querySelector(".m-tip");
    if (!tip) return;
    function mostrar(a, x, y) {
      tip.textContent = "";
      var iso = a.getAttribute("data-iso");
      if (iso) {
        var img = document.createElement("img");
        img.src = "https://flagcdn.com/w40/" + iso + ".png";
        img.alt = "";
        tip.appendChild(img);
      }
      var t = document.createElement("div"), b = document.createElement("b"), l = document.createElement("span");
      b.textContent = a.getAttribute("data-pais");
      l.textContent = a.getAttribute("data-liga");
      t.appendChild(b); t.appendChild(l); tip.appendChild(t);
      tip.hidden = false;
      tip.style.left = x + "px";
      tip.style.top = (y - 12) + "px";
    }
    box.addEventListener("mousemove", function (e) {
      var a = e.target.closest ? e.target.closest("a.m-p") : null;
      if (!a) { tip.hidden = true; return; }
      var r = box.getBoundingClientRect();
      mostrar(a, e.clientX - r.left, e.clientY - r.top);
    });
    box.addEventListener("mouseleave", function () { tip.hidden = true; });
    box.addEventListener("focusin", function (e) {
      var a = e.target.closest ? e.target.closest("a.m-p") : null;
      if (!a) return;
      var r = box.getBoundingClientRect(), q = a.getBoundingClientRect();
      mostrar(a, q.left - r.left + q.width / 2, q.top - r.top);
    });
    box.addEventListener("focusout", function () { tip.hidden = true; });
  });
})();
