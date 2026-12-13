/* ATIVIDADE.JS — Controlo de Atividade (atividade.html, só Administração).
   Lê GT7_ACTIVITY (js/gt7-activity-data.js) e mostra o ranking, o estado de cada
   piloto e os km por dia do mês escolhido. */
(function () {
  const ATIVO = 10, POUCO = 3; // dias com atividade: >=10 ativo · 3-9 pouco ativo · <=2 inativo
  const MESES = ["Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho", "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"];
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const km = v => v.toLocaleString("pt-PT", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const $ = id => document.getElementById(id);
  const drivers = (typeof SITE_DATA !== "undefined" && SITE_DATA.drivers) || [];
  const monthName = ym => { const [y, m] = ym.split("-").map(Number); return MESES[m - 1] + " " + y; };

  function render(M) {
    const [y, mo] = M.month.split("-").map(Number);
    const nd = new Date(y, mo, 0).getDate();
    // mês em curso: limites proporcionais aos dias já passados
    const f = M.upTo && M.upTo < nd ? M.upTo / nd : 1;
    const A = Math.max(1, Math.round(ATIVO * f)), P = Math.max(1, Math.min(A - 1, Math.round(POUCO * f)));
    const rows = M.pilots.map(([psn, name, total, avg, mar, days]) => {
      days = (days || []).concat(Array(nd).fill(0)).slice(0, nd);
      const act = days.filter(v => v > 0).length;
      const st = act >= A ? "ativo" : act >= P ? "pouco" : "inativo";
      return { psn, name, total, avg, mar, days, act, st };
    }).sort((a, b) => b.total - a.total);
    const max = Math.max(1, ...rows.map(r => r.total));
    const team = rows.reduce((s, r) => s + r.total, 0);
    const count = k => rows.filter(r => r.st === k).length;

    $("act-meta").textContent = `${monthName(M.month)} · ${rows.length} pilotos · recolhido em ${M.collected.split("-").reverse().join("/")}${f < 1 ? ` · mês em curso (dados até dia ${M.upTo})` : ""}`;
    const dl = $("act-xlsx");
    if (M.xlsx) { dl.href = M.xlsx; dl.style.display = ""; } else dl.style.display = "none";

    $("act-cards").innerHTML = `
      <div class="act-card"><span>Total da equipa</span><b>${km(team)} km</b></div>
      <div class="act-card"><span>Média por piloto</span><b>${km(team / rows.length)} km</b></div>
      <div class="act-card st-ativo"><span>Ativos</span><b>${count("ativo")}</b></div>
      <div class="act-card st-pouco"><span>Pouco ativos</span><b>${count("pouco")}</b></div>
      <div class="act-card st-inativo"><span>Inativos</span><b>${count("inativo")}</b></div>`;

    const label = { ativo: "Ativo", pouco: "Pouco ativo", inativo: "Inativo" };
    const photo = name => { const d = drivers.find(x => x.name === name); return d && d.image ? `<img src="${encodeURI(d.image)}" alt="">` : ""; };
    $("act-table").innerHTML = `<thead><tr><th>#</th><th class="l">Piloto</th><th class="l bar-col">Total (km)</th><th>Média/dia</th><th>Dias ativos</th><th>Maratonas</th><th>Estado</th></tr></thead><tbody>` +
      rows.map((r, i) => `<tr>
        <td>${i + 1}</td>
        <td class="l"><span class="act-who">${photo(r.name)}<span>${esc(r.name)}<small>${esc(r.psn)}</small></span></span></td>
        <td class="l bar-col"><div class="act-bar-v"><i style="width:${(r.total / max * 100).toFixed(1)}%"></i><b>${km(r.total)}</b></div></td>
        <td>${km(r.avg)}</td>
        <td>${r.act}/${f < 1 ? M.upTo : nd}</td>
        <td>${r.mar}</td>
        <td><span class="act-st st-${r.st}">${label[r.st]}</span></td></tr>`).join("") + `</tbody>`;
    $("act-note").textContent = `Estado pelos dias com atividade${f < 1 ? ` até dia ${M.upTo}` : " no mês"}: Ativo ≥ ${A} dias · Pouco ativo ${P}–${A - 1} dias · Inativo ≤ ${P - 1} dias. Maratona = dia com 42,195 km ou mais.`;

    const heat = v => { if (!v) return ""; const a = Math.min(1, 0.15 + v / 900); return `style="background:rgba(255,107,0,${a.toFixed(2)})"`; };
    $("act-heat").innerHTML = `<thead><tr><th class="l">Piloto</th>${Array.from({ length: nd }, (_, i) => `<th>${i + 1}</th>`).join("")}<th>Total</th></tr></thead><tbody>` +
      rows.map(r => `<tr><td class="l">${esc(r.name)}</td>${r.days.map((v, i) => `<td ${heat(v)} title="${esc(r.name)} · ${i + 1}/${mo}: ${km(v)} km">${v ? Math.round(v) : ""}</td>`).join("")}<td class="t">${Math.round(r.total).toLocaleString("pt-PT")}</td></tr>`).join("") + `</tbody>`;
  }

  function init() {
    if (!window.RTP_TOOLS_ADMIN || typeof GT7_ACTIVITY === "undefined" || !$("act-month")) return;
    const months = GT7_ACTIVITY.months;
    if (!months.length) { $("act-meta").textContent = "Ainda não há meses recolhidos."; return; }
    const sel = $("act-month");
    sel.innerHTML = months.map((m, i) => `<option value="${i}">${monthName(m.month)}</option>`).join("");
    sel.onchange = () => render(months[+sel.value]);
    render(months[0]);
  }
  document.addEventListener("rtp-tools-auth", init);
  if (window.RTP_TOOLS_ADMIN) init();
})();
