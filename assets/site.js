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

/* Página da seleção: os botões Eliminatórias CAN 2027, Eliminatórias Copa do Mundo 2026 e CHAN escolhem a competição;
   dentro dela, Masculino e Feminino (o CHAN só tem masculino). O endereço guarda a escolha (#can, #can-feminino, #copa,
   #copa-feminino, #chan); os antigos #masculino e #feminino abrem a CAN. Sem JavaScript, tudo aparece em sequência. */
(function () {
  var pg = document.querySelector("[data-pais-comp]");
  if (!pg) return;
  pg.classList.add("js");
  /* resultados: quando a linha não cabe (nome cortado), as seleções ficam uma embaixo da outra com os gols ao lado */
  function empilhar() {
    Array.prototype.forEach.call(pg.querySelectorAll(".jg"), function (j) {
      if (!j.offsetParent) return;
      j.classList.remove("stk");
      var nomes = j.querySelectorAll(".n"), corta = false;
      Array.prototype.forEach.call(nomes, function (n) { if (n.scrollWidth > n.clientWidth + 1) corta = true; });
      if (corta) j.classList.add("stk");
    });
  }
  window.addEventListener("resize", empilhar);
  pg.addEventListener("click", function () { setTimeout(empilhar, 0); });
  setTimeout(empilhar, 0);
  var botoes = pg.querySelectorAll(".pc-comps [data-comp]"), paineis = pg.querySelectorAll(".pc-painel");
  function ler(h) {
    h = (h || "").replace(/^#/, "");
    var m = /^(can|copa|chan)(?:-(masculino|feminino))?$/.exec(h);
    if (m) return { c: m[1], g: m[2] || "masculino" };
    var v = /^(masculino|feminino)/.exec(h);
    return { c: "can", g: v ? v[1] : "masculino" };
  }
  function mostrar(e) {
    var painel = pg.querySelector('.pc-painel[data-comp="' + e.c + '"]') || paineis[0];
    var c = painel.getAttribute("data-comp");
    var g = painel.querySelector('.pc-g[data-g="' + e.g + '"]') ? e.g : "masculino";
    Array.prototype.forEach.call(botoes, function (b) { var s = b.getAttribute("data-comp") === c; b.setAttribute("aria-selected", s ? "true" : "false"); b.tabIndex = s ? 0 : -1; });
    Array.prototype.forEach.call(paineis, function (p) {
      p.hidden = p !== painel;
      Array.prototype.forEach.call(p.querySelectorAll(".pc-g"), function (x) { x.hidden = x.getAttribute("data-g") !== g; });
      Array.prototype.forEach.call(p.querySelectorAll(".pc-gen [data-g]"), function (a) { a.setAttribute("aria-selected", a.getAttribute("data-g") === g ? "true" : "false"); });
    });
    /* grandes nomes acompanham o gênero escolhido (sem a lista feminina, fica a masculina) */
    var gns = pg.querySelectorAll(".pc-gns[data-g]"), temG = pg.querySelector('.pc-gns[data-g="' + g + '"]') ? g : "masculino";
    Array.prototype.forEach.call(gns, function (x) { x.hidden = x.getAttribute("data-g") !== temG; });
  }
  function ir(href) { history.replaceState(null, "", href); mostrar(ler(href)); setTimeout(empilhar, 0); }
  pg.addEventListener("click", function (e) {
    var a = e.target.closest ? e.target.closest(".pc-comps [data-comp], .pc-gen [data-g]") : null;
    if (!a) return;
    e.preventDefault();
    ir(a.getAttribute("href"));
  });
  /* setas do teclado nos botões das competições */
  Array.prototype.forEach.call(botoes, function (b, i) {
    b.addEventListener("keydown", function (e) {
      var rtl = document.documentElement.dir === "rtl", d = 0;
      if (e.key === "ArrowRight") d = rtl ? -1 : 1;
      if (e.key === "ArrowLeft") d = rtl ? 1 : -1;
      if (!d) return;
      e.preventDefault();
      var n = botoes[(i + d + botoes.length) % botoes.length];
      ir(n.getAttribute("href"));
      n.focus();
    });
  });
  window.addEventListener("hashchange", function () { mostrar(ler(location.hash)); });
  mostrar(ler(location.hash));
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
    /* sem o passo dos esportes (página Seleções), o país abre direto a página da seleção */
    if (lista) janela.querySelectorAll(".pp-grid a").forEach(function (a) {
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
    /* endereço antigo da página do país (#masculino-futebol, #feminino-handebol): abre o gênero */
    var m = /^(masculino|feminino)-/.exec(h || "");
    if (m && !document.getElementById(h)) return m[1];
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

/* Página Tabelas: a aba de cima escolhe a competição; abaixo dela, Masculino ou Feminino (a Copa das Confederações
   não tem seletor) e, nas ligas nacionais, a região. O endereço guarda a escolha (#cl, #cl-feminino, #ligas-oeste). */
(function () {
  var raiz = document.querySelector("[data-tb]");
  if (!raiz) return;
  raiz.classList.add("js");
  var chips = raiz.querySelectorAll("[data-tb-k]"), ps = raiz.querySelectorAll(".tb-p");
  var regs = raiz.querySelectorAll("[data-tb-r]"), rps = raiz.querySelectorAll(".lt-reg");
  var faixa = raiz.querySelector(".nt-cs"), faixaR = raiz.querySelector(".tb-rs");
  var atual = { k: chips[0].getAttribute("data-tb-k"), r: regs.length ? regs[0].getAttribute("data-tb-r") : "", g: "masculino" };
  function de(sel, v) { return raiz.querySelector("[" + sel + '="' + v + '"]'); }
  function painel(k) { return raiz.querySelector('.tb-p[data-k="' + k + '"]'); }
  function ler(h) {
    var m = (h || "").replace(/^#/, "").match(/^([a-z]+)(?:-([a-z]+))?$/);
    if (!m || !de("data-tb-k", m[1])) return null;
    var fem = m[2] === "feminino";
    return { k: m[1], g: fem ? "feminino" : "masculino", r: m[1] === "ligas" && m[2] && !fem && de("data-tb-r", m[2]) ? m[2] : atual.r };
  }
  function centrar(f, el) {
    if (!f || !el || f.scrollWidth <= f.clientWidth) return;
    var a = el.getBoundingClientRect(), b = f.getBoundingClientRect();
    f.scrollLeft += (a.left + a.width / 2) - (b.left + b.width / 2);
  }
  function marcar(lista, el) { Array.prototype.forEach.call(lista, function (x) { var s = x === el; x.setAttribute("aria-selected", s ? "true" : "false"); x.tabIndex = s ? 0 : -1; }); }
  function mostrar(k, r, g) {
    var p = painel(k);
    if (!p || !p.querySelector("[data-tb-g]")) g = "masculino";
    atual = { k: k, r: r, g: g };
    var c = de("data-tb-k", k), rg = de("data-tb-r", r);
    marcar(chips, c);
    marcar(regs, rg);
    ps.forEach(function (x) { x.hidden = x.getAttribute("data-k") !== k; });
    rps.forEach(function (x) { x.hidden = x.getAttribute("data-r") !== r; });
    raiz.querySelectorAll(".tb-gp").forEach(function (x) { x.hidden = x.getAttribute("data-g") !== g; });
    ps.forEach(function (x) { var gs = x.querySelectorAll("[data-tb-g]"); marcar(gs, x.querySelector('[data-tb-g="' + g + '"]')); });
    centrar(faixa, c);
    if (k === "ligas" && g === "masculino") centrar(faixaR, rg);
  }
  function ir(k, r, g) {
    var p = painel(k);
    if (!p || !p.querySelector("[data-tb-g]")) g = "masculino";
    history.replaceState(null, "", "#" + (g === "feminino" ? k + "-feminino" : k === "ligas" ? "ligas-" + r : k));
    mostrar(k, r, g);
  }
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
    x.addEventListener("click", function (e) { e.preventDefault(); ir(x.getAttribute("data-tb-k"), atual.r, atual.g); });
    x.addEventListener("keydown", function (e) { setas(chips, i, e, function (n) { ir(n.getAttribute("data-tb-k"), atual.r, atual.g); }); });
  });
  regs.forEach(function (x, i) {
    x.addEventListener("click", function (e) { e.preventDefault(); ir("ligas", x.getAttribute("data-tb-r"), "masculino"); });
    x.addEventListener("keydown", function (e) { setas(regs, i, e, function (n) { ir("ligas", n.getAttribute("data-tb-r"), "masculino"); }); });
  });
  ps.forEach(function (p) {
    var gs = p.querySelectorAll("[data-tb-g]");
    gs.forEach(function (x, i) {
      x.addEventListener("click", function (e) { e.preventDefault(); ir(p.getAttribute("data-k"), atual.r, x.getAttribute("data-tb-g")); });
      x.addEventListener("keydown", function (e) { setas(gs, i, e, function (n) { ir(p.getAttribute("data-k"), atual.r, n.getAttribute("data-tb-g")); }); });
    });
  });
  /* links internos da página (por exemplo, da Copa Feminina para os grupos da CAN Feminina) */
  raiz.querySelectorAll("[data-tb-ir]").forEach(function (a) {
    a.addEventListener("click", function (e) { var s = ler("#" + a.getAttribute("data-tb-ir")); if (!s) return; e.preventDefault(); ir(s.k, s.r, s.g); window.scrollTo({ top: raiz.getBoundingClientRect().top + window.pageYOffset - 80 }); });
  });
  var ini = ler(location.hash) || atual;
  mostrar(ini.k, ini.r, ini.g);
  window.addEventListener("hashchange", function () { var s = ler(location.hash); if (s) mostrar(s.k, s.r, s.g); });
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

/* Mapa dos campeonatos (Ligas nacionais).
   Tocar ou clicar num país (ou ponto), ou escolher na caixa "Escolha um país", só destaca o país e mostra bandeira, nome,
   liga e o botão "Ver campeonato"; só o botão abre a página. Arrastar não seleciona nada. Com o mouse, bandeira, país e
   liga também aparecem numa dica ao passar por cima.
   Zoom no celular com dois dedos: afastar amplia, juntar reduz até o tamanho inteiro, e o mapa fica como está quando os
   dedos saem. Ampliado, um dedo arrasta o mapa (sem selecionar país); inteiro, um dedo rola a página.
   No computador, Ctrl + rodinha sobre o mapa amplia em torno do cursor (o navegador não amplia a página) e o mapa
   ampliado se arrasta com o mouse; sem Ctrl a rodinha rola a página */
function zoomMapa(quadro) {
  var svg = quadro.querySelector("svg");
  if (!svg) return null;
  var vb = svg.getAttribute("viewBox").split(/\s+/).map(Number), X0 = vb[0], Y0 = vb[1], W = vb[2], H = vb[3];
  var z = 1, cx = X0 + W / 2, cy = Y0 + H / 2, MAX = 8, anim = 0;
  /* abaixo disto o mapa conta como inteiro (volta a rolar a página com um dedo) */
  var INTEIRO = 1.04;
  Array.prototype.forEach.call(svg.querySelectorAll("circle"), function (c) { c.setAttribute("data-r0", c.getAttribute("r")); });
  function aplicar() {
    var w = W / z, h = H / z;
    cx = Math.min(Math.max(cx, X0 + w / 2), X0 + W - w / 2);
    cy = Math.min(Math.max(cy, Y0 + h / 2), Y0 + H - h / 2);
    svg.setAttribute("viewBox", [cx - w / 2, cy - h / 2, w, h].map(function (n) { return Math.round(n * 100) / 100; }).join(" "));
    Array.prototype.forEach.call(svg.querySelectorAll("circle[data-r0]"), function (c) { c.setAttribute("r", Math.round(+c.getAttribute("data-r0") / Math.sqrt(z) * 100) / 100); });
    quadro.classList.toggle("ampliado", z > 1);
  }
  function pararAnim() { if (anim && window.cancelAnimationFrame) { cancelAnimationFrame(anim); anim = 0; } }
  /* Ctrl + rodinha: amplia ou reduz em torno do ponto sob o cursor (o pinça do touchpad chega do mesmo jeito) */
  svg.addEventListener("wheel", function (e) {
    if (!e.ctrlKey) return;
    e.preventDefault();
    pararAnim();
    var dy = e.deltaY * (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? 400 : 1);
    var f = Math.min(2, Math.max(0.5, Math.exp(-dy * 0.002)));
    var nz = Math.min(MAX, Math.max(1, z * f));
    if (nz < 1.02) nz = 1;
    var r = svg.getBoundingClientRect(), fx = (e.clientX - r.left) / r.width, fy = (e.clientY - r.top) / r.height;
    var wx = cx - W / z / 2 + fx * W / z, wy = cy - H / z / 2 + fy * H / z;
    z = nz;
    cx = wx - (fx - 0.5) * W / z;
    cy = wy - (fy - 0.5) * H / z;
    aplicar();
  }, { passive: false });
  /* arrastar: move o mapa quando ampliado; qualquer arraste (ampliado ou não) cancela o clique em que começou,
     então arrastar não seleciona país */
  var ini = null, moveu = false, pin = null;
  svg.addEventListener("dragstart", function (e) { e.preventDefault(); });
  svg.addEventListener("pointerdown", function (e) {
    if (pin || (e.pointerType === "mouse" && e.button !== 0)) return;
    ini = { x: e.clientX, y: e.clientY, cx: cx, cy: cy, id: e.pointerId };
    moveu = false;
  });
  svg.addEventListener("pointermove", function (e) {
    if (!ini || pin || e.pointerId !== ini.id) return;
    var dx = e.clientX - ini.x, dy = e.clientY - ini.y;
    if (!moveu && Math.abs(dx) + Math.abs(dy) < 6) return;
    moveu = true;
    if (z <= 1) return;
    if (!quadro.classList.contains("arrastando")) { quadro.classList.add("arrastando"); try { svg.setPointerCapture(e.pointerId); } catch (err) {} }
    var k = (W / z) / svg.getBoundingClientRect().width;
    cx = ini.cx - dx * k;
    cy = ini.cy - dy * k;
    aplicar();
  });
  function fimArraste() { ini = null; quadro.classList.remove("arrastando"); }
  svg.addEventListener("pointerup", fimArraste);
  svg.addEventListener("pointercancel", function () { fimArraste(); moveu = true; });
  svg.addEventListener("click", function (e) { if (moveu) { e.preventDefault(); e.stopPropagation(); moveu = false; } }, true);
  /* dois dedos: amplia em torno do ponto entre os dedos e acompanha os dedos; o navegador não amplia a página em cima do mapa */
  function dist(a, b) { return Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY) || 1; }
  svg.addEventListener("touchstart", function (e) {
    if (e.touches.length !== 2) return;
    e.preventDefault();
    pararAnim();
    var a = e.touches[0], b = e.touches[1], r = svg.getBoundingClientRect();
    var fx = ((a.clientX + b.clientX) / 2 - r.left) / r.width, fy = ((a.clientY + b.clientY) / 2 - r.top) / r.height;
    pin = { d: dist(a, b), z: z, x: cx - W / z / 2 + fx * W / z, y: cy - H / z / 2 + fy * H / z };
    fimArraste();
    moveu = true;
  }, { passive: false });
  svg.addEventListener("touchmove", function (e) {
    if (!pin || e.touches.length < 2) return;
    e.preventDefault();
    var a = e.touches[0], b = e.touches[1], r = svg.getBoundingClientRect();
    var fx = ((a.clientX + b.clientX) / 2 - r.left) / r.width, fy = ((a.clientY + b.clientY) / 2 - r.top) / r.height;
    z = Math.min(MAX, Math.max(1, pin.z * dist(a, b) / pin.d));
    if (z < 1.005) z = 1;
    cx = pin.x - (fx - 0.5) * W / z;
    cy = pin.y - (fy - 0.5) * H / z;
    aplicar();
  }, { passive: false });
  /* ao tirar os dedos o mapa fica como está: ampliado continua ampliado; quase inteiro vira inteiro */
  function soltar(e) {
    if (!pin || (e.touches && e.touches.length >= 2)) return;
    pin = null;
    moveu = true;
    if (z < INTEIRO) { z = 1; aplicar(); }
  }
  svg.addEventListener("touchend", soltar);
  svg.addEventListener("touchcancel", soltar);
  aplicar();
  return true;
}
(function () {
  document.querySelectorAll("select[data-ir]").forEach(function (s) {
    s.addEventListener("change", function () { if (s.value) location.href = s.value; });
  });
  document.querySelectorAll(".mapa-ligas .m-grade").forEach(function (grade) {
    var quadro = grade.querySelector(".m-quadro"), box = grade.querySelector(".m-box");
    var svg = box && box.querySelector("svg"), tip = box && box.querySelector(".m-tip");
    var card = grade.querySelector(".m-card"), sel = grade.querySelector("#m-sel"), destaque = svg && svg.querySelector(".m-destaque");
    if (!quadro || !svg) return;
    zoomMapa(quadro);
    function bandeiraImg(iso, w) {
      var img = document.createElement("img");
      img.src = "https://flagcdn.com/w" + w + "/" + iso + ".png";
      img.alt = "";
      img.onerror = function () { if (img.parentNode) img.parentNode.removeChild(img); };
      return img;
    }
    function el(tag, cls, txt) { var x = document.createElement(tag); if (cls) x.className = cls; if (txt != null) x.textContent = txt; return x; }
    function selecionar(code, deOnde) {
      var partes = svg.querySelectorAll('a.m-p[data-code="' + code + '"]');
      if (!partes.length) return;
      var a = partes[0];
      Array.prototype.forEach.call(svg.querySelectorAll("a.m-p.sel"), function (x) { x.classList.remove("sel"); x.removeAttribute("aria-current"); });
      if (destaque) destaque.textContent = "";
      Array.prototype.forEach.call(partes, function (x) {
        x.classList.add("sel");
        x.setAttribute("aria-current", "true");
        if (destaque) {
          var f = x.firstElementChild.cloneNode(true);
          if (x.classList.contains("com")) f.setAttribute("class", "com");
          destaque.appendChild(f);
        }
      });
      if (sel && sel.value !== code) sel.value = code;
      if (!card) return;
      card.textContent = "";
      card.classList.add("cheio");
      var topo = el("div", "m-card-pais"), iso = a.getAttribute("data-iso");
      if (iso) topo.appendChild(bandeiraImg(iso, 80));
      var nome = el("div");
      nome.appendChild(el("b", null, a.getAttribute("data-pais")));
      nome.appendChild(el("span", null, a.getAttribute("data-liga")));
      topo.appendChild(nome);
      card.appendChild(topo);
      var com = a.classList.contains("com");
      card.appendChild(el("p", "m-card-st" + (com ? " com" : ""), card.getAttribute(com ? "data-com" : "data-sem")));
      var ver = el("a", "hm-btn m-card-btn", card.getAttribute("data-ver"));
      ver.href = a.getAttribute("href");
      card.appendChild(ver);
      /* no celular o cartão fica embaixo do mapa: quem escolheu na caixa lá em cima é levado até ele */
      if (deOnde === "caixa" && window.matchMedia && window.matchMedia("(max-width: 720px)").matches && card.scrollIntoView) card.scrollIntoView({ block: "nearest", behavior: "smooth" });
    }
    box.addEventListener("click", function (e) {
      var a = e.target.closest ? e.target.closest("a.m-p") : null;
      if (!a) return;
      e.preventDefault();
      if (tip) tip.hidden = true;
      selecionar(a.getAttribute("data-code"), "mapa");
    });
    if (sel) sel.addEventListener("change", function () { if (sel.value) selecionar(sel.value, "caixa"); });
    if (!tip) return;
    function mostrar(a, x, y) {
      tip.textContent = "";
      var iso = a.getAttribute("data-iso");
      if (iso) tip.appendChild(bandeiraImg(iso, 40));
      var t = el("div");
      t.appendChild(el("b", null, a.getAttribute("data-pais")));
      t.appendChild(el("span", null, a.getAttribute("data-liga")));
      tip.appendChild(t);
      tip.hidden = false;
      tip.style.left = x + "px";
      tip.style.top = (y - 12) + "px";
    }
    /* a dica só aparece com o mouse; no toque, quem mostra o país é o cartão */
    box.addEventListener("pointermove", function (e) {
      if (e.pointerType !== "mouse") return;
      var a = e.target.closest ? e.target.closest("a.m-p") : null;
      if (!a) { tip.hidden = true; return; }
      var r = box.getBoundingClientRect();
      mostrar(a, e.clientX - r.left, e.clientY - r.top);
    });
    box.addEventListener("pointerleave", function () { tip.hidden = true; });
    box.addEventListener("focusin", function (e) {
      var a = e.target.closest ? e.target.closest("a.m-p") : null;
      if (!a) return;
      var fv = true;
      try { fv = a.matches(":focus-visible"); } catch (err) {}
      if (!fv) return;
      var r = box.getBoundingClientRect(), q = a.getBoundingClientRect();
      mostrar(a, q.left - r.left + q.width / 2, q.top - r.top);
    });
    box.addEventListener("focusout", function () { tip.hidden = true; });
  });
})();
