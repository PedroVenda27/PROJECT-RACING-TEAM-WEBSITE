/* =====================================================================
   GT7-ACTIVITY.JS — atividade mensal dos pilotos RTP no GT7
   ("Exercício Diário" do perfil em gran-turismo.com).
   Corre-se na consola do browser com uma página de www.gran-turismo.com
   aberta e a sessão PSN iniciada (conta da equipa).
   Abre o perfil de cada piloto num iframe (como se fosse aberto à mão),
   recua `back` meses no gráfico e lê o que a página mostra:
   total de km, média/dia, maratonas e km de cada dia do mês.
   Uso: window.GT7_PILOTS = [[psn, nome, userId], ...]; window.GT7_BACK = 1;
   Devolve [{ psn, name, month, totalKm, avgKm, marathons, days:[km...] }].
   ===================================================================== */
(async (pilots, back) => {
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const frame = document.createElement("iframe");
  frame.style.cssText = "position:fixed;left:-3000px;top:0;width:1200px;height:900px";
  document.body.appendChild(frame);
  const out = [];
  for (const [psn, name, uid] of pilots) {
    const row = { psn, name };
    try {
      frame.src = "/pt/gt7/user/mymenu/" + uid + "/profile";
      await new Promise(r => { frame.onload = r; });
      const w = frame.contentWindow, d = frame.contentDocument;
      // ler (sem alterar) a resposta do gráfico mensal que a própria página pede
      let hist = null;
      const send = w.XMLHttpRequest.prototype.send;
      w.XMLHttpRequest.prototype.send = function (b) {
        this.addEventListener("load", () => {
          if (/stats\/get_history/.test(this.responseURL)) {
            try { hist = JSON.parse(this.responseText).result; } catch (e) {}
          }
        });
        return send.apply(this, arguments);
      };
      const label = () => [...d.querySelectorAll("dt")].find(e => /^\d{1,2}\/\d{4}$/.test(e.textContent.trim()));
      for (let i = 0; i < 40 && !label(); i++) await wait(250);
      if (!label()) { row.error = "perfil sem Exercício Diário (privado ou sem sessão?)"; out.push(row); continue; }
      for (let k = 0; k < back; k++) {
        const prev = label().parentElement.querySelector("dd");
        (prev.querySelector("button,a,span") || prev).click();
        hist = null;
        for (let i = 0; i < 40 && !hist; i++) await wait(250);
      }
      await wait(400);
      row.month = label().textContent.trim();
      const box = label().closest("section, div").parentElement.innerText.replace(/\s+/g, " ");
      const num = re => { const m = box.match(re); return m ? parseFloat(m[1].replace(/\s/g, "")) : null; };
      row.totalKm = num(/Total ([\d\s]+\.?\d*) km/);
      row.avgKm = num(/Média ([\d\s]+\.?\d*) km/);
      row.marathons = num(/Conclu[ií]da (\d+)/);
      if (hist && hist.driving_distance) row.days = hist.driving_distance.map(m => Math.round(m / 10) / 100);
    } catch (e) { row.error = e.message; }
    out.push(row);
  }
  frame.remove();
  return out;
})(window.GT7_PILOTS || [], window.GT7_BACK || 0);
