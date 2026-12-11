# Bola Africana

Site de notícias só de futebol africano, masculino e feminino, em português, francês e inglês.
Cada idioma tem as suas próprias páginas (o português fica na raiz, o francês em `fr/` e o inglês em `en/`),
o que ajuda o Google a encontrar o site e é o que o AdSense espera.

## O que tem nesta pasta

| Arquivo ou pasta | Para que serve |
|---|---|
| `config.js` | Endereço do site, domínio, ID do AdSense e e-mail de contato. **É o primeiro arquivo que você vai editar.** |
| `conteudo/noticias.js` | As matérias. Para publicar uma notícia nova, você mexe aqui. |
| `conteudo/dados.js` | Agenda e placar, tabelas, ligas, nomes dos países e textos dos menus. |
| `conteudo/textos-extra.js` | Nome do site em cada idioma, guia "Onde assistir" e as páginas Sobre, Contato e Privacidade. |
| `conteudo/campeonatos.js` | Os 54 campeonatos nacionais: país, nome do campeonato e textos de apresentação. |
| `conteudo/ligas-auto.json` | Classificação, resultados e próximos jogos baixados da API. É gerado sozinho: não edite. |
| `scripts/atualizar-ligas.js` | Busca os dados dos campeonatos na API-Football. |
| `.github/workflows/atualizar-ligas.yml` | Roda a busca uma vez por dia e publica o site de novo se algo mudou. |
| `conteudo/esportes.js` | Os outros esportes (basquete, handebol, vôlei, rúgbi, atletismo, lutas...). |
| `conteudo/esportes-auto.json` | Dados automáticos dos outros esportes. É gerado sozinho: não edite. |
| `scripts/atualizar-esportes.js` | Busca os dados dos outros esportes na API-Sports. |
| `build-esportes.js` | Monta os grupos das competições africanas e as páginas de Mais esportes. |
| `build-campos.js` | Desenha as capas: o campo de futebol, a quadra ou a pista de cada esporte, vistos de cima. |
| `build-generos.js` | Monta as páginas Masculino e Feminino (`masculino.html` e `feminino.html`): todas as competições de cada gênero, esporte por esporte. Elas não ficam mais no menu. |
| `build-paises.js` | Monta a janela Países do cabeçalho e a página de cada país (`pais/<país>.html`): país, depois masculino ou feminino, depois o esporte. |
| `build-times.js` | Monta a página de cada time dos campeonatos nacionais: situação na tabela, jogos, notícias, elenco, dados do clube e história. |
| `conteudo/times.js` | Histórias dos clubes, escritas pela redação. |
| `conteudo/historia.js` | Títulos, finais, recordes e classificação das eliminatórias, com as fontes. |
| `build-historia.js` | Monta as tabelas de história e títulos e a coluna "Em números". |
| `build-extras.js` | Central de jogos, menu e página de Países, Especiais, assinatura e botões de compartilhar, dados para o Google (JSON-LD) e RSS. |
| `assets/og.png.b64` | Imagem que aparece quando alguém compartilha o site (WhatsApp, Facebook, X), guardada como texto; o build cria o `og.png`. |
| `conteudo/ligas-historia.js` | Último campeão, maior campeão, copa, artilheiro e melhor jogador de cada campeonato, com as fontes. |
| `conteudo/ligas-manuais.js` | Tabelas preenchidas à mão: a temporada em curso de 22 ligas (2026/27 na maioria), as últimas temporadas encerradas de Gâmbia e Moçambique e o campeonato do Congo, que a API não cobre. |
| `assets/` | Visual (`style.css`) e pequenos ajustes no navegador (`site.js`). |
| `build.js` | Gera as páginas do site na pasta `_site/`. |
| `.github/workflows/publicar.yml` | Faz o GitHub gerar e publicar o site sozinho a cada alteração. |

---

## Passo 1: colocar o site no ar pelo GitHub (sem instalar nada)

1. Entre no GitHub e clique em **New repository**. Dê o nome `bola-africana`, marque **Public** e clique em **Create repository**.
2. Na página do repositório vazio, clique em **uploading an existing file**.
3. Abra a pasta que você descompactou, selecione **tudo o que está dentro dela** (não a pasta em si) e arraste para o navegador. Clique em **Commit changes**.
4. Confira se a pasta `.github` aparece na lista de arquivos. Alguns computadores escondem pastas que começam com ponto. Se ela não subiu:
   clique em **Add file → Create new file**, escreva o nome `.github/workflows/publicar.yml`, cole o conteúdo do arquivo `publicar.yml` e clique em **Commit changes**.
5. Vá em **Settings → Pages** e, em **Build and deployment → Source**, escolha **GitHub Actions**.
6. Abra a aba **Actions**. Em 1 ou 2 minutos a tarefa "Publicar site" fica verde.
7. O site estará em `https://SEU-USUARIO.github.io/bola-africana/`.

Enquanto não tiver domínio próprio, edite o `config.js` assim (troque `SEU-USUARIO` pelo seu nome no GitHub):

```js
SITE_URL: "https://SEU-USUARIO.github.io/bola-africana",
BASE_PATH: "/bola-africana/",
```

## Passo 2: domínio próprio (obrigatório para o AdSense)

O AdSense não aprova sites em endereços `github.io`. Você precisa de um domínio seu, como `bolaafricana.com.br` ou `.com`.

1. Compre o domínio num registrador (por exemplo, o Registro.br para `.com.br`).
2. No GitHub, vá em **Settings → Pages → Custom domain**, escreva `www.seudominio.com.br` e clique em **Save**.
3. No painel do registrador, crie estes registros de DNS:
   - `CNAME` com nome `www` apontando para `SEU-USUARIO.github.io`
   - Quatro registros `A` no domínio sem `www`: `185.199.108.153`, `185.199.109.153`, `185.199.110.153` e `185.199.111.153`
4. Espere o DNS propagar (pode levar algumas horas) e marque **Enforce HTTPS** na página do GitHub Pages.
5. Atualize o `config.js`:

```js
SITE_URL: "https://www.seudominio.com.br",
DOMAIN: "www.seudominio.com.br",
BASE_PATH: "/",
```

## Passo 3: antes de pedir o AdSense

- Troque `CONTACT_EMAIL` no `config.js` por um e-mail que você leia.
- Releia as páginas Sobre, Contato e Privacidade em `conteudo/textos-extra.js` e ajuste o que quiser.
- Publique matérias novas com regularidade, escritas com as suas palavras. O Google aprova sites com conteúdo original e útil.
- Nunca copie textos ou fotos de outros sites. Cite sempre a fonte no campo `sources`.

## Passo 4: ativar o Google AdSense

1. Crie a conta em [adsense.google.com](https://adsense.google.com) com o seu domínio próprio. É preciso ter pelo menos 18 anos.
2. Copie o seu ID de editor (começa com `ca-pub-`) e cole no `config.js`:

   ```js
   ADSENSE_CLIENT: "ca-pub-1234567890123456",
   ```

   Ao salvar, o site passa a carregar o código do AdSense em todas as páginas e cria o arquivo `ads.txt`.
3. No AdSense, confirme o site e peça a revisão. A análise pode levar de alguns dias a algumas semanas.
4. Depois da aprovação, ligue os **Anúncios automáticos**. Se preferir escolher os lugares, crie blocos de anúncio e cole os IDs em `ADSENSE_SLOTS` (`topo`, `meio`, `lateral` e `materia`).
5. Em **Privacidade e mensagens**, ative a mensagem de consentimento para visitantes da Europa, do Reino Unido e da Suíça. O Google exige isso para mostrar anúncios a esses visitantes.
6. Em **Pagamentos**, preencha os seus dados e escolha transferência bancária ou PayPal Hyperwallet. O Google paga quando o saldo atinge o valor mínimo.

**Regras para não perder a conta:** nunca clique nos seus próprios anúncios, não peça para as pessoas clicarem e não compre visitas.

---

## Como publicar uma notícia nova

1. No GitHub, abra `conteudo/noticias.js` e clique no lápis (**Edit**).
2. Copie um bloco inteiro, do `{` até o `},`, e cole logo depois da linha `module.exports = [`.
3. Troque os campos: `slug` (endereço, sem acento nem espaço), `cat`, `tags`, `date`, `cover`, `title`, `lead`, `body` e `sources`.
4. Clique em **Commit changes**. Em 1 ou 2 minutos a matéria aparece no site, nos três idiomas.

Se você ainda não tiver a tradução, pode escrever só o português (`pt`). O site mostra o texto em português quando falta o francês ou o inglês.

Se a tarefa ficar vermelha na aba **Actions**, normalmente falta uma vírgula, uma aspa ou um colchete. Abra a tarefa para ver a linha do erro.

Para uma notícia aparecer na página do campeonato de um país, ela precisa citar o nome do país no título ou na linha fina.
Se não citar, acrescente o campo `paises` com o código do país, por exemplo `paises: ["CIV"]`.

## Campeonatos nacionais (54 países)

Cada país tem uma página em `campeonatos/`, por exemplo `campeonatos/costa-do-marfim.html`, nos três idiomas.
A lista completa aparece na página **Ligas nacionais**, e a busca do site também encontra os campeonatos.

### Dados automáticos (classificação, resultados e próximos jogos)

1. Crie uma conta grátis em [api-football.com](https://www.api-football.com) e copie a sua chave (API key) no painel.
2. No GitHub, abra **Settings → Secrets and variables → Actions → New repository secret**.
   Em **Name** escreva `API_FOOTBALL_KEY`, em **Secret** cole a chave e clique em **Add secret**.
   Nunca coloque a chave em nenhum arquivo do repositório: ele é público.
3. Abra a aba **Actions**, escolha **Atualizar campeonatos** e clique em **Run workflow** para rodar a primeira vez.
   Depois disso ele roda sozinho todo dia às 23:47 GMT (20:47 em Brasília).

O plano grátis dá 100 consultas por dia. Cada campeonato gasta 2 por atualização, então o robô atualiza até uns 47 por dia,
começando pelos que estão há mais tempo sem atualização. O registro de cada execução, na aba Actions, mostra quais
campeonatos a API tem e quais deram erro. Se o plano não liberar a temporada atual, o registro avisa e os dados antigos ficam.

Se o robô escolher o campeonato errado de um país, veja o número certo em `conteudo/ligas-auto.json` (campo `mapa`)
ou no painel da API e coloque em `API_ID`, dentro de `conteudo/campeonatos.js`.
O robô escolhe o país de cada liga primeiro pelo nome e só depois pelo código, e uma liga nunca vale para dois países
(antes, a liga da RD Congo aparecia também na página do Congo).

### Campeonatos preenchidos à mão

O campeonato do Congo (Brazzaville) não vem da API. A tabela está em `conteudo/ligas-manuais.js`, copiada da página da
FECOFOOT, com a fonte e o dia da conferência. Para atualizar, troque as linhas da tabela e a data em `atualizado`.
Se um dia a API passar a ter o campeonato, os dados dela entram no lugar sozinhos.

O plano gratuito da API-Football vai só até a temporada 2024, então ela mostra a temporada 2024/25 já encerrada. Para
as ligas da tabela abaixo, a temporada em curso (ou a última encerrada, quando é mais nova que a da API) está no mesmo arquivo, marcada com `atual: true` e `ano` (o ano em que a temporada começou), e entra no
lugar da API enquanto a API não chegar a essa temporada:

| Liga | Fontes |
|---|---|
| Marrocos, Botola Pro | FotMob (o Sofascore errou um placar da 1ª rodada; o Le Matin confirmou o do FotMob) |
| Egito, Premier League | FotMob e Sofascore, iguais |
| África do Sul, Premiership | FotMob e Sofascore, iguais |
| Camarões, Elite One | Flashscore (tabela e placares) e Sofascore (datas e próximos jogos) |
| Costa do Marfim, Ligue 1 | Flashscore e Sofascore, iguais |
| RD Congo, Linafoot Ligue 1 | Sofascore (o Flashscore ainda não tinha um jogo de 05/11) |
| Argélia, Chade, Gabão, Quênia, Lesoto, Ruanda, Senegal, Seicheles, Gana e Tunísia | Sofascore e Flashscore, iguais (em Gana e na Tunísia, um jogo listado pelo Sofascore e não contado nas tabelas ficou de fora) |
| Gâmbia 2025/26 e Moçambique 2026 | Sofascore e Flashscore, iguais; temporadas já encerradas, mostradas como classificação final |
| Uganda, Etiópia, Tanzânia, Botsuana, Libéria e Mali | Tabela igual no Sofascore e no Flashscore; a lista de jogos do Sofascore está incompleta, então entram só os últimos resultados e os próximos jogos, sem `jogos` |

Cada liga traz a classificação, os últimos resultados, os próximos jogos e todos os jogos da temporada (que alimentam a
página de cada time). Os jogos de "próximos" com data passada somem sozinhos na publicação seguinte, mas a tabela não
se atualiza sozinha: confira de novo nas fontes depois de cada rodada, troque `tabela`, `resultados`, `proximos` e
`jogos` e mude `atualizado`. Antes de publicar, a soma de vitórias, empates e derrotas tem de dar o número de jogos,
os pontos têm de ser 3 por vitória e 1 por empate, e o total de gols pró tem de ser igual ao de gols contra.

### Liga dos Campeões e Copa das Confederações

A API também não traz a fase de grupos da temporada 2026/27 das duas competições de clubes da CAF. Grupos, resultados
e próximos jogos estão em `conteudo/continentais-manuais.js`, conferidos no FotMob e no Sofascore, com o país de cada
clube (para a bandeira). As páginas `competicoes/liga-dos-campeoes-caf.html` e `competicoes/copa-das-confederacoes-caf.html`
e os quadros de grupos das páginas Liga dos Campeões, Copa das Confederações e Tabelas usam esses dados. Depois de cada
rodada, troque `tabela`, `resultados` e `proximos` e mude `atualizado`. Jogo com data diferente nas duas fontes fica fora
dos próximos jogos até ser confirmado.

### Em números de cada campeonato

A coluna lateral de cada campeonato mostra o último campeão, o clube com mais títulos, a última final da copa
nacional, o artilheiro e o melhor jogador da temporada. Os dados ficam em `conteudo/ligas-historia.js`, um bloco por
país, com as fontes de cada um. Só entra o que está numa fonte: quando não achamos o artilheiro ou o melhor jogador de
um campeonato, a linha não aparece. Atualize no fim de cada temporada (julho a agosto, na maioria dos países) e troque
a data em `conferido`. País sem bloco mostra o quadro geral do continente.

### Textos de apresentação

Página com só uma tabela automática vale pouco para o Google. Escreva dois ou três parágrafos sobre cada campeonato
(história, clubes principais, último campeão) em `TEXTOS`, no fim de `conteudo/campeonatos.js`.
Enquanto a página não tiver texto nem dados, ela fica fora do Google (`noindex`) e fora do mapa do site.

## Grupos das competições africanas

Com a chave da API, o robô também baixa os grupos completos (do primeiro ao último colocado, com jogos, vitórias,
empates, derrotas, saldo e pontos) das Eliminatórias da CAN, da Liga dos Campeões, da Copa das Confederações e de
outras competições da CAF que a API tiver. Eles aparecem no início, em Tabelas, nas páginas de cada competição e em
`competicoes/`. Sem dados, o site continua mostrando as tabelas escritas à mão em `conteudo/dados.js`.

## Mais esportes

A página **Mais esportes** reúne basquete, handebol, vôlei, rúgbi, atletismo, boxe, luta, judô, caratê, taekwondo,
tênis de mesa, tênis, ciclismo e críquete. A lista fica em `conteudo/esportes.js`.

- **Basquete, handebol, vôlei e rúgbi** têm dados automáticos da API-Sports, com a mesma chave da API-Football.
  O robô descobre sozinho as competições africanas que a API tiver e cria uma página para cada uma.
  Cada esporte tem a sua própria cota diária.
- **Os outros esportes** não têm API grátis. A página mostra as notícias daquele esporte: na notícia, acrescente
  o campo `esporte` com o id do esporte, por exemplo `esporte: "judo"` ou `esporte: "tenis-de-mesa"`.

## Masculino e Feminino

Masculino e Feminino não ficam no menu: o gênero se escolhe dentro de cada país (veja "Cabeçalho, menu e países")
e nas abas Masculino e Feminino de cada competição e de cada esporte. As páginas `masculino.html` e `feminino.html`
continuam no ar, com todos os esportes de cada gênero; o rodapé leva ao Feminino pelo link "Futebol feminino".

- Competição automática entra no Feminino quando o nome dela tem Women, Féminin ou Ladies (é assim que a API marca).
- Notícia entra no Feminino quando a categoria é `fem` ou quando ela tem a tag `fem`. Para uma notícia feminina
  de outro esporte, acrescente `genero: "fem"`, por exemplo `esporte: "basquete", genero: "fem"`.
- No Feminino só aparecem os esportes que já têm competição com dados ou notícia feminina. Os outros entram sozinhos
  quando ganharem conteúdo.
- O site usa uma cor só (o verde de `--brand` no começo de `assets/style.css`) e o dourado como destaque.
  O que diferencia os esportes é o desenho do campo ou da quadra.

## Times

Cada time das tabelas dos campeonatos nacionais tem uma página própria (clique no nome do time na tabela).

- No topo aparece a situação do time: posição, pontos, vitórias, empates, derrotas, saldo, próximos jogos e últimos jogos.
- Depois vêm as notícias que citam o time, o elenco, os dados do clube (fundação, estádio, cidade, capacidade) e a história.
- O robô busca os dados do clube e o elenco aos poucos, com a cota que sobra do dia. Leva alguns dias para todos os times.
- A API não traz a história dos clubes. Para um clube ganhar história, escreva em `conteudo/times.js` (o arquivo explica como).
- A página do time só entra no Google quando tem elenco, dados do clube ou história.
- Os escudos vêm da API-Sports e pertencem aos clubes. Aparecem ao lado do nome do time nas tabelas, nos jogos, na
  lista de clubes da página do país e nos grupos da Liga dos Campeões e da Copa das Confederações.
- Quando a linha da tabela não traz o escudo (tabelas feitas à mão), o build procura o time pelo nome entre os clubes do
  mesmo país que a API conhece. Para isso o robô guarda, uma vez a cada 60 dias, a lista de clubes de cada país
  (`escudos` em `conteudo/ligas-auto.json`, até 8 países por dia). Nomes que não batem sozinhos vão em
  `conteudo/escudos.js`. Sem escudo, aparece um círculo com as iniciais do time.

## Abas Masculino e Feminino e "Em números" de cada esporte

- As páginas das competições (CAN 2027, Liga dos Campeões, Copa das Confederações, Seleções, Ligas nacionais e as de
  `competicoes/`) e as páginas de cada esporte têm no topo as abas **Masculino** e **Feminino**. A aba troca o conteúdo
  (notícias, jogos e tabelas) e o quadro lateral "Em números" ao mesmo tempo, sem abrir janela. O endereço `#feminino`
  abre direto a aba Feminino. O CHAN não tem abas: é só masculino. O código fica em `build-abas.js`.
- Nas páginas de outros esportes, o quadro "Em números" nunca mostra futebol: os números de cada esporte e gênero ficam
  em `conteudo/esportes-numeros.js`, com as fontes de cada quadro e a data em que foram conferidos. Esporte sem números
  conferidos fica sem o quadro.
- Fontes de referência para conferir e atualizar: CAA e World Athletics (atletismo), FIBA África e BAL (basquete),
  CAHB (handebol), CAVB (vôlei), Rugby Africa (rúgbi), AJU e IJF (judô), União Africana de Taekwondo e ICC (críquete).

## Cabeçalho, menu e países

O cabeçalho segue o estilo dos grandes portais de esporte: **MENU** e **PAÍSES** à esquerda, a marca no centro,
a busca e o idioma à direita (no celular, a busca vira um botão).

- **MENU** abre o menu lateral: Início, Competições (futebol e outros esportes), Países, Especiais, Notícias, Agenda,
  Tabelas, Onde assistir e as páginas institucionais. Sem JavaScript, o menu abre pelo endereço `#menu`.
- **PAÍSES** abre uma janela com as cinco regiões da CAF em abas. O visitante escolhe o país, depois **Masculino** ou
  **Feminino**, depois o esporte, e cai direto na parte certa da página do país (por exemplo `pais/angola.html#feminino-handebol`).
  Sem JavaScript, o botão leva à página Países.
- Só aparece o esporte que tem conteúdo de verdade naquele país e gênero. O futebol masculino aparece sempre (as 54
  federações têm seleção e campeonato). Se um gênero não tiver nada, a janela e a página dizem que ainda não temos dados.
- **Página do país** (`pais/<país>.html`): abas Masculino e Feminino, um botão por esporte e uma seção por vez.
  No futebol masculino: a seleção (grupo das eliminatórias da CAN 2027, jogos, títulos e finais da CAN, Jogador Africano do Ano),
  o campeonato nacional ("Em números"), os clubes com página própria e os títulos dos clubes na CAF. No futebol feminino:
  CAN Feminina, Jogadora Africana do Ano e a Liga dos Campeões Feminina. Nos outros esportes: as competições em que a
  seleção ou os clubes do país jogaram e os últimos resultados (dados da API-Sports).
- Tudo sai de arquivos que já existem: `conteudo/historia.js`, `conteudo/ligas-historia.js`, `conteudo/dados.js`
  (agenda) e os dados do robô. Não há número digitado só para a página do país.
- **Notícias do país**: use `paises: ["ANG", "RSA"]` na notícia. Sem esse campo, o site acha o país pelo nome no título e
  na linha fina em português. Na página do país, a notícia é feminina só se for da seção Feminino (`cat: "fem"`) ou tiver `genero: "fem"`.

## História, títulos e recordes

As páginas CAN 2027, Liga dos Campeões, Copa das Confederações, Seleções e Feminino mostram a classificação, os grupos,
as finais, os campeões, os recordes e os prêmios de melhor jogador e jogadora da África. Os dados ficam em
`conteudo/historia.js`, com a fonte de cada bloco, e são montados pelo `build-historia.js`.

- A classificação das eliminatórias da CAN 2027 é preenchida à mão (a API grátis não cobre a temporada atual).
  Depois de cada rodada, troque os números dos grupos e a data em `ate`.
- Quando uma competição tiver campeão novo, acrescente a final e some o título na tabela de clubes ou seleções.
- A coluna lateral "Em números" sai desses mesmos dados.

## Notícias

As notícias aparecem no Início, na página Notícias (`noticias.html`, separada por competição e por esporte) e dentro
de cada notícia. As páginas das competições, dos esportes, dos campeonatos e dos times não mostram notícias: elas têm
um link para a parte certa da página Notícias.

- **Outros esportes**: com o campo `esporte` (por exemplo `esporte: "rugbi"`), o chapéu da notícia e o link de volta
  passam a ser os do esporte. Use `genero: "fem"` para uma notícia feminina e `genero: "misto"` quando a notícia trata
  das provas masculina e feminina (uma maratona, por exemplo).
- **Datas**: toda notícia mostra dia, mês e ano. A data é a do momento da notícia e precisa bater com as fontes.
- **Páginas Sobre, Contato e Política editorial** ficam em `conteudo/textos-extra.js`. Um parágrafo que começa com
  `## ` vira subtítulo (é assim que aparecem o Expediente e a parte para federações e assessorias).

## Central de jogos, Países e Especiais

- **Central de jogos**: a faixa fina no topo de todas as páginas mostra os jogos da lista `FIXTURES` (em `conteudo/dados.js`): os resultados dos últimos três dias, os jogos de hoje (marcados com "Hoje") e os próximos. Ela começa nos jogos de hoje. A Agenda completa continua na página Agenda.
- **Países**: a página Países mostra as 54 federações da CAF divididas pelas cinco uniões regionais: Norte (UNAF), Oeste (WAFU-UFOA), Central (UNIFFAC), Leste (CECAFA) e Sul (COSAFA). Cada país leva à sua página (`pais/<país>.html`), e a página do campeonato tem um link de volta para ela. Usamos as bandeiras, de domínio público; os escudos das federações são marcas registradas e não são reproduzidos.
- **Especiais**: reportagens maiores ficam em `conteudo/noticias.js` com `especial: true`. Elas aparecem na página Especiais, numa seção própria no Início e na página Notícias, mas não ocupam a manchete do Início.
- **Artilharia**: o robô busca, para cada campeonato da API, os 10 maiores goleadores da temporada mostrada na página (uma vez por semana com a temporada em andamento, uma vez por mês com ela encerrada). A tabela aparece na página do campeonato.
- **Matérias**: cada matéria mostra a assinatura da redação, o tempo de leitura e botões para compartilhar no WhatsApp, X, Facebook, Telegram e LinkedIn, além de copiar o link.
- **Google e redes**: cada página tem imagem de compartilhamento e dados estruturados (NewsArticle, BreadcrumbList, WebSite com busca), e cada idioma tem um RSS em `feed.xml`. A página Política editorial explica como trabalhamos.

## Início e coluna lateral

O Início mostra só notícias: a manchete (a notícia mais nova), três destaques e as últimas notícias, da mais nova
para a mais antiga, sem imagem. A imagem de cada notícia aparece só dentro dela. A coluna lateral das outras páginas
mostra as seis notícias mais recentes só dentro das notícias; nas outras páginas ela mostra "Em números", e nos
campeonatos nacionais os números daquele campeonato. O placar
da rodada, a agenda e as próximas datas ficam só na página Agenda.

## Agenda, data e bandeiras

- A data "Atualizado em" é a do dia em que o site foi gerado. O robô gera o site todo dia.
- Na agenda e no placar, jogo com resultado fica 3 dias. Jogo sem resultado some quando o dia dele passa:
  para ele voltar, coloque o placar no campo `score` em `conteudo/dados.js`.
- As bandeiras vêm da flagcdn.com (Flagpedia), que distribui as bandeiras como domínio público.

## Árabe

O site também sai em árabe, em `ar/`, escrito da direita para a esquerda. As traduções ficam em
`conteudo/traducao-ar.js`. Notícia nova sem árabe aparece em francês nas páginas em árabe; para traduzir,
acrescente `ar` nos campos da notícia, por exemplo `title: { pt: "...", fr: "...", en: "...", ar: "..." }`.

## Google Search Console

1. Entre em [search.google.com/search-console](https://search.google.com/search-console) e adicione uma propriedade do tipo **Prefixo do URL**
   com o endereço do site (por exemplo `https://SEU-USUARIO.github.io/bola-africana/`).
2. Escolha o método **Tag HTML**, copie só o valor que fica dentro de `content="..."` e cole em `GOOGLE_VERIFICACAO`, no `config.js`.
3. Espere a tarefa ficar verde na aba Actions e clique em **Verificar** no Search Console.
4. Em **Sitemaps**, envie `sitemap.xml`.

## Como atualizar a agenda e o placar

Em `conteudo/dados.js`, na lista `FIXTURES`:

- `at`: data e hora do jogo em GMT, terminando com `Z` (ex.: `"2026-11-17T16:00Z"`). O site converte para o fuso de quem visita.
- `score`: coloque o placar (ex.: `"2–0"`) quando o jogo acabar.
- `bar: true`: mostra o jogo na faixa de placar do topo.
- `tv`: emissora do jogo (ex.: `"SuperSport"`).
- Jogo de clubes: `club: true` e `paises: ["RSA", "MAR"]` (país do mandante e do visitante) para mostrar as bandeiras.
  A sigla de cada clube fica em `CLUB_CODES`.

O guia "Onde assistir" fica em `conteudo/textos-extra.js`, na lista `WATCH`.

## Ver o site no seu computador (opcional)

Com o [Node.js](https://nodejs.org) instalado, abra um terminal nesta pasta e rode:

```bash
node build.js            # gera o site em _site/
node build.js --preview  # mostra caixas "Publicidade" onde os anúncios vão aparecer
```

Depois abra `_site/index.html` no navegador.
