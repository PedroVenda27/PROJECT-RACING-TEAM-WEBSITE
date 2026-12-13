/* Junta os meses de "SITE_RTP/Atividade GT7/dados/*.json" em js/gt7-activity-data.js
   (página atividade.html — Controlo de Atividade, só Administração) e copia os
   Excel para files/atividade/. Uso: node tools/gt7-activity-site.js */
const fs = require("fs"), path = require("path");
const ROOT = path.join(__dirname, "..");
const BASE = path.join(ROOT, "..", "Atividade GT7");
const months = fs.readdirSync(path.join(BASE, "dados")).filter(f => /^\d{4}-\d{2}\.json$/.test(f)).sort().reverse()
  .map(f => JSON.parse(fs.readFileSync(path.join(BASE, "dados", f), "utf8")))
  .filter(m => !m.partial);          // recolha incompleta (site a limitar pedidos): ainda não se publica
const outDir = path.join(ROOT, "files", "atividade");
fs.mkdirSync(outDir, { recursive: true });
for (const m of months) {
  const x = fs.readdirSync(BASE).find(f => f.startsWith("Atividade_GT7_" + m.month) && f.endsWith(".xlsx"));
  if (x) { fs.copyFileSync(path.join(BASE, x), path.join(outDir, x)); m.xlsx = "files/atividade/" + x; }
}
const js = `/* GT7-ACTIVITY-DATA.JS — Controlo de Atividade (atividade.html, só Administração).
   Gerado por tools/gt7-activity-site.js a partir do "Exercício Diário" dos perfis GT7.
   pilots: [psn, nome, total km, média km/dia, maratonas, [km por dia]] */
const GT7_ACTIVITY = ${JSON.stringify({ months })};
`;
fs.writeFileSync(path.join(ROOT, "js", "gt7-activity-data.js"), js);
console.log("meses:", months.map(m => m.month + (m.xlsx ? " +xlsx" : "")).join(", "));
