/* =====================================================================
   GT7-ACTIVITY.JS — atividade mensal dos pilotos RTP no GT7
   ("Exercício Diário" do perfil em gran-turismo.com).
   Corre-se na consola do browser com uma página de www.gran-turismo.com
   aberta e a sessão PSN iniciada (conta da equipa: Caceteira_RTP).
   Abre o perfil de cada piloto num iframe (como se fosse aberto à mão),
   recua `back` meses no gráfico e lê os dados que a própria página recebe
   para esse mês: km de cada dia, total, média/dia e maratonas.
   Leva ~25 s por piloto (pausas incluídas, ~10 min para 23). Correr no máximo uma vez por dia.
   Uso: window.GT7_PILOTS = [[psn, nome, userId], ...]; window.GT7_BACK = 0 (mês atual) ou 1 (mês anterior);
   Devolve [{ psn, name, month:"AAAA-MM", totalKm, avgKm, marathons, days:[km...] }].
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
      // guarda (sem alterar) as respostas do gráfico mensal, por mês pedido
      const got = {};
      const send = w.XMLHttpRequest.prototype.send;
      w.XMLHttpRequest.prototype.send = function (b) {
        let ym = null;
        try { const j = JSON.parse(b); if (j.year && j.month) ym = j.year + "-" + String(j.month).padStart(2, "0"); } catch (e) {}
        this.addEventListener("load", () => {
          if (ym && /stats\/get_history/.test(this.responseURL)) {
            try { got[ym] = JSON.parse(this.responseText).result; } catch (e) {}
          }
        });
        return send.apply(this, arguments);
      };
      const label = () => [...d.querySelectorAll("dt")].find(e => /^\d{1,2}\/\d{4}$/.test(e.textContent.trim()));
      for (let i = 0; i < 60 && !label(); i++) await wait(250);
      if (!label()) { row.error = "sem Exercício Diário (perfil privado?)"; out.push(row); continue; }
      let [m, y] = label().textContent.trim().split("/").map(Number);
      for (let k = 0; k < back; k++) {
        m -= 1; if (m < 1) { m = 12; y -= 1; }
        const prev = label().parentElement.querySelector("dd");
        (prev.querySelector("button,a,span") || prev).click();
      }
      const ym = y + "-" + String(m).padStart(2, "0");
      for (let i = 0; i < 40 && !got[ym]; i++) await wait(250);
      if (!got[ym] && back === 0) {          // mês atual já carregado antes da escuta: recua e volta a avançar
        label().parentElement.querySelector("dd").click(); await wait(2500);
        const dds = label().parentElement.querySelectorAll("dd"); dds[dds.length - 1].click();
      }
      for (let i = 0; i < 60 && !got[ym]; i++) await wait(250);
      const h = got[ym];
      if (!h || !h.driving_distance) { row.error = "sem resposta para " + ym; out.push(row); continue; }
      const nd = new Date(y, m, 0).getDate();
      const now = new Date(), cur = now.getFullYear() === y && now.getMonth() + 1 === m;
      const elapsed = cur ? now.getDate() : nd;     // mês em curso: média só pelos dias já passados
      const days = h.driving_distance.slice(0, nd).map(v => Math.round(v / 10) / 100);
      const total = Math.round(h.driving_distance.slice(0, nd).reduce((s, v) => s + v, 0) / 10) / 100;
      Object.assign(row, {
        month: ym, totalKm: total, avgKm: Math.round(total / elapsed * 100) / 100, daysElapsed: elapsed,
        marathons: (h.driving_marathon_count || []).slice(0, nd).reduce((s, v) => s + v, 0), days
      });
    } catch (e) { row.error = e.message; }
    out.push(row);
    await wait(15000 + Math.random() * 10000);  // pausa entre perfis (15–25 s): o site limita muitos pedidos seguidos
  }
  frame.remove();
  return out;
})(window.GT7_PILOTS || [], window.GT7_BACK || 0);
