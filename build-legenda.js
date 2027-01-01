/* Legenda das tabelas de classificação: as cores das zonas (classificação, vagas na CAF, rebaixamento) e os ícones
   dos últimos 5 jogos (vitória, empate, derrota). Cada tabela marca a linha com a classe da zona (z-ok, z-cl, z-cc,
   z-po, z-rb) e chama legenda() com as zonas que usou; as cores ficam em assets/style.css.

   Zona só entra quando a regra está conferida: na própria competição (texto do regulamento já publicado no site)
   ou, nas competições encerradas, pelos jogos que aconteceram (quem jogou as quartas de final, por exemplo). */
const UI = {
  legClass: { pt: "Classificação", fr: "Classement", en: "Standings", ar: "الترتيب" },
  legForma: { pt: "Últimos 5 jogos", fr: "5 derniers matchs", en: "Last 5 matches", ar: "آخر 5 مباريات" },
  legV: { pt: "Vitória", fr: "Victoire", en: "Win", ar: "فوز" },
  legE: { pt: "Empate", fr: "Nul", en: "Draw", ar: "تعادل" },
  legD: { pt: "Derrota", fr: "Défaite", en: "Loss", ar: "خسارة" },
  zQF: { pt: "Quartas de final", fr: "Quarts de finale", en: "Quarter-finals", ar: "ربع النهائي" },
  zCan27: { pt: "Vão à CAN 2027", fr: "Qualifiés pour la CAN 2027", en: "Qualify for AFCON 2027", ar: "التأهل إلى كأس أمم أفريقيا 2027" },
  /* enquanto a fase de grupos não termina: as posições que dão vaga, e a vaga já garantida (sede ou classificação
     confirmada pela CAF e pela conta dos jogos que faltam) */
  zCan27v: { pt: "Vagas de classificação", fr: "Places qualificatives", en: "Qualifying places", ar: "مراكز التأهل" },
  zCan27ok: { pt: "Vaga confirmada", fr: "Qualification assurée", en: "Place secured", ar: "تأهل مؤكد" },
  zCopa26: { pt: "Copa do Mundo 2026", fr: "Coupe du monde 2026", en: "2026 World Cup", ar: "كأس العالم 2026" },
  zRepesc: { pt: "Repescagem africana", fr: "Barrages africains", en: "African play-off", ar: "الملحق الأفريقي" },
  zCL: { pt: "Liga dos Campeões da CAF", fr: "Ligue des champions de la CAF", en: "CAF Champions League", ar: "دوري أبطال أفريقيا" },
  zCC: { pt: "Copa das Confederações da CAF", fr: "Coupe de la Confédération de la CAF", en: "CAF Confederation Cup", ar: "كأس الكونفدرالية الأفريقية" },
  zRb: { pt: "Rebaixamento", fr: "Relégation", en: "Relegation", ar: "الهبوط" }
};

/* zonas: lista de [tipo, chave do rótulo], na ordem em que aparecem na tabela; forma: true quando a tabela tem a
   coluna dos últimos 5 (no celular essa coluna some, e a parte dos ícones na legenda também: classe leg-f).
   Devolve "" se não houver nada a explicar */
function legenda({ T, esc }, zonas = [], forma = false) {
  const vistos = new Set();
  const zs = zonas.filter(([tipo, k]) => tipo && k && !vistos.has(tipo + k) && vistos.add(tipo + k));
  const grupo = (titulo, itens, cls = "") => `<div class="leg-g${cls}"><span class="leg-t">${esc(T(titulo))}</span>${itens.join("")}</div>`;
  const partes = [];
  if (zs.length) partes.push(grupo("legClass", zs.map(([tipo, k]) => `<span class="leg-i"><i class="leg-q z-${tipo}" aria-hidden="true"></i>${esc(T(k))}</span>`)));
  if (forma) {
    const [V, E, D] = T("tRes").split("|");
    partes.push(grupo("legForma", [["v", V, "legV"], ["e", E, "legE"], ["d", D, "legD"]].map(([c, letra, k]) => `<span class="leg-i"><b class="res ${c}" aria-hidden="true">${esc(letra)}</b>${esc(T(k))}</span>`), " leg-f"));
  }
  return partes.length ? `<div class="leg">${partes.join("")}</div>` : "";
}

module.exports = { UI, legenda };
