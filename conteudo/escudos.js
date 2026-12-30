/* Escudos dos times que o build.js não acha sozinho pelo nome.
   Chave: "PAÍS:nome do time como aparece na tabela". Valor:
   - o nome do clube como a API-Football escreve (o escudo é procurado entre os clubes daquele país);
   - o número do time na API-Football (o escudo vem direto de media.api-sports.io);
   - null para não mostrar escudo (entra o círculo com as iniciais), quando a busca pelo nome acharia o clube errado.
   A lista de clubes de cada país vem do robô (conteudo/ligas-auto.json, parte "escudos"). */
module.exports = {
  "TUN:Espérance": "ES Tunis",
  "MAR:MAS Fès": "Maghreb Fès",
  /* nome usado na história da Liga dos Campeões */
  "MAR:Raja CA": "Raja Casablanca",
  "ANG:Primeiro de Agosto": "1º de Agosto",
  /* a API ainda chama de "Enppi": o nome e o escudo podem ter mudado, então fica sem escudo até a lista nova chegar */
  "EGY:Sharkeyah ENPPI": null,
  /* o Al Hilal de Omdurman jogou o campeonato da Mauritânia em 2024/25 e está na API com esse país */
  "SDN:Al Hilal": 5237,
  /* a API troca os nomes dos dois clubes de Singida (19838 e 24353) entre a classificação e a ficha do time */
  "TAN:Singida Black Stars": null,
  /* nomes da Celtiis Ligue Pro que a API escreve de forma curta (conferidos na lista de clubes do Benin da API, 30/12/2026) */
  "BEN:USS Kraké": 25025,
  "BEN:AS Dragons FC de l'Ouémé": 5459
};
