/* =====================================================================
   SEASONAL.JS — ambiente festivo do site (Natal e Ano Novo)

   Liga e desliga sozinho pelas datas de SEASONS (hora de Portugal, que no
   inverno é igual a UTC). Fora dessas datas não faz nada.
   Ver antes do tempo:  ?ambiente=natal   ?ambiente=anonovo   ?ambiente=meianoite
   Para tirar tudo: apagar este ficheiro e a linha <script> nas páginas.
   ===================================================================== */
(function () {
  const SEASONS = [
    { id: "natal",   from: "2026-12-01T00:00:00Z", to: "2026-12-27T00:00:00Z" },
    { id: "anonovo", from: "2026-12-27T00:00:00Z", to: "2027-01-02T00:00:00Z" } // até ao fim do dia 1
  ];
  const MIDNIGHT = Date.parse("2027-01-01T00:00:00Z"), YEAR = 2027;

  const asked = new URLSearchParams(location.search).get("ambiente");
  // ?ambiente=meianoite: contagem a 10 segundos do fim
  const shift = asked === "meianoite" ? MIDNIGHT - 10000 - Date.now() : 0;
  const now = () => Date.now() + shift;
  const forced = { natal: "natal", anonovo: "anonovo", meianoite: "anonovo" }[asked];
  const season = forced || (SEASONS.find(s => now() >= Date.parse(s.from) && now() < Date.parse(s.to)) || {}).id;
  if (!season) return;

  const xmas = season === "natal";
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const KEY = "rtp-ambiente-off";
  let off = false;
  try { off = localStorage.getItem(KEY) === "1"; } catch (e) { /* sem armazenamento */ }

  const TXT = {
    pt: { count: `Faltam <b>{t}</b> para ${YEAR}`, novo: `<b>Feliz ${YEAR}!</b> Vemo-nos em pista`, on: "Ligar os efeitos festivos", off: "Desligar os efeitos festivos", d: "d" },
    en: { count: `<b>{t}</b> to go until ${YEAR}`, novo: `<b>Happy ${YEAR}!</b> See you on track`, on: "Turn on the festive effects", off: "Turn off the festive effects", d: "d" }
  };
  const txt = () => TXT[document.documentElement.lang === "en" ? "en" : "pt"];

  /* ── luzes: um fio por baixo do cabeçalho, em duas camadas que piscam à vez ── */
  const COLORS = xmas ? ["#ff3b30", "#ffd34d", "#2ecc71", "#ff6b00"] : ["#ffd34d", "#ffffff", "#ff6b00", "#ffe9a8"];
  const bulbs = (cs, xs, wire) => {
    const y = x => 2 + 9 * Math.sin(Math.PI * (x % 80) / 80);
    return `url("data:image/svg+xml,${encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" width="160" height="26">${wire ? `<path d="M0 2Q40 20 80 2Q120 20 160 2" fill="none" stroke="#4a4a4a" stroke-width="1.3"/>` : ""}` +
      xs.map((x, i) => `<circle cx="${x}" cy="${y(x) + 5}" r="7" fill="${cs[i]}" opacity=".22"/><ellipse cx="${x}" cy="${y(x) + 5}" rx="2.8" ry="4" fill="${cs[i]}"/>`).join("") + "</svg>")}")`;
  };

  const HAT = `<svg class="rtp-hat" viewBox="0 0 60 44" aria-hidden="true"><path d="M9 34C12 14 26 3 40 5c8 1 13 7 14 15-5-5-9-5-12-3 4 5 6 11 7 17z" fill="#d9231c"/><path d="M42 17c4 5 6 11 7 17H36c4-6 6-11 6-17z" fill="#a81510"/><rect x="4" y="31" width="50" height="11" rx="5.5" fill="#fff"/><circle cx="54" cy="22" r="5.5" fill="#fff"/></svg>`;

  /* "Feliz Natal" enfeitado como um pinheiro: desenha as letras num canvas à
     parte para saber onde é o meio de cada traço e põe lá as luzes. */
  function decorate(box) {
    const F = 100, word = "Feliz Natal", cv = document.createElement("canvas"), x = cv.getContext("2d", { willReadFrequently: true });
    const font = `700 ${F}px 'Mountains of Christmas', 'Segoe Script', cursive`;
    x.font = font;
    const m = x.measureText(word), up = m.fontBoundingBoxAscent, down = m.fontBoundingBoxDescent;
    const base = (F * 1.15 - up - down) / 2 + up; // linha de base dentro da caixa de texto
    const W = cv.width = Math.ceil(m.width) + 10, H = cv.height = Math.ceil(F * 1.6);
    x.font = font; x.fillText(word, 0, base);
    const px = x.getImageData(0, 0, W, H).data, ink = (a, b) => a >= 0 && b >= 0 && a < W && b < H && px[(b * W + a) * 4 + 3] > 128;
    // espessura à volta de um ponto (até 9): os maiores valores são o meio do traço
    const depth = (a, b) => { for (let r = 1; r < 9; r++) for (let k = 0; k < 12; k++) if (!ink(Math.round(a + r * Math.cos(k * .5236)), Math.round(b + r * Math.sin(k * .5236)))) return r; return 9; };
    const spots = [];
    for (let b = 0; b < H; b += 2) for (let a = 0; a < W; a += 2) if (ink(a, b)) { const d = depth(a, b); if (d >= 3) spots.push([a, b, d + Math.random() * .8]); }
    const on = [];
    spots.sort((p, q) => q[2] - p[2]).forEach(p => { if (on.every(o => Math.hypot(o[0] - p[0], o[1] - p[1]) > 17)) on.push(p); });
    const C = ["#ff3b30", "#ffd84d", "#4db8ff", "#ff8a1f", "#ffffff"];
    box.querySelectorAll(".rtp-bulb").forEach(e => e.remove());
    box.insertAdjacentHTML("beforeend", on.sort((p, q) => p[0] - q[0]).map(([a, b], i) =>
      `<i class="rtp-bulb" aria-hidden="true" style="left:${(a / F).toFixed(3)}em;top:${(b / F).toFixed(3)}em;--c:${C[i % 5]};animation-delay:-${(i % 4) * .55}s"></i>`).join(""));
  }

  const css = document.createElement("style");
  css.textContent = `
    #rtp-fx { position: fixed; inset: 0; width: 100%; height: 100%; z-index: 900; pointer-events: none; }
    .rtp-lights { position: absolute; left: 0; right: 0; top: 100%; height: 26px; z-index: -1; pointer-events: none; }
    .rtp-lights i { position: absolute; inset: 0; background-repeat: repeat-x; }
    .rtp-lights .w { background-image: ${bulbs([], [], true)}; }
    .rtp-lights .a { background-image: ${bulbs([COLORS[0], COLORS[2]], [20, 100])}; animation: rtpBlink 2.4s ease-in-out infinite; }
    .rtp-lights .b { background-image: ${bulbs([COLORS[1], COLORS[3]], [60, 140])}; animation: rtpBlink 2.4s ease-in-out -1.2s infinite; }
    @keyframes rtpBlink { 0%, 100% { opacity: 1; } 50% { opacity: .3; } }
    .nav-logo { position: relative; }
    .rtp-hat { position: absolute; left: -3px; top: -7px; width: 30px; height: auto; transform: rotate(-20deg); pointer-events: none; }
    .rtp-greet { display: inline-flex; align-items: center; gap: .55rem; margin: 0 auto 1.4rem; padding: .55rem 1.1rem; border-radius: 999px;
      background: rgba(0,0,0,.6); border: 1px solid ${xmas ? "rgba(255,90,80,.6)" : "rgba(255,211,77,.6)"}; color: #fff; font-size: .95rem; font-variant-numeric: tabular-nums; }
    .rtp-greet b { color: ${xmas ? "#ff7a6e" : "#ffd34d"}; }
    .rtp-natal { margin: 0 0 1.6rem; line-height: 1.15; font-family: 'Mountains of Christmas', 'Segoe Script', cursive; font-weight: 700; font-size: clamp(3.6rem, 11vw, 7rem); }
    .rtp-natal-in { position: relative; display: inline-block; white-space: nowrap; color: #1fc458;
      text-shadow: 0 0 3px #02180a, 0 0 6px rgba(0,0,0,.7), 0 2px 0 #0b6b2e, 0 4px 0 #064a1f, 0 7px 16px rgba(0,0,0,.8), 0 0 30px rgba(60,255,130,.35); }
    .rtp-natal-in .rtp-hat { left: -.17em; top: -.12em; width: .62em; transform: rotate(-20deg); filter: drop-shadow(0 2px 3px rgba(0,0,0,.5)); }
    .rtp-bulb { position: absolute; width: .07em; height: .07em; margin: -.035em 0 0 -.035em; border-radius: 50%; background: var(--c);
      box-shadow: 0 0 .1em .01em var(--c); animation: rtpBlink 2.2s ease-in-out infinite; }
    .rtp-fx-off .rtp-bulb { animation: none; }
    @media (prefers-reduced-motion: reduce) { .rtp-bulb { animation: none; } }
    #rtp-fx-btn { position: fixed; left: 14px; bottom: 14px; z-index: 950; width: 40px; height: 40px; border-radius: 50%; cursor: pointer;
      background: rgba(15,15,16,.85); border: 1px solid rgba(255,255,255,.22); font-size: 1.1rem; line-height: 1; padding: 0; color: #fff; }
    #rtp-fx-btn:hover, #rtp-fx-btn:focus-visible { border-color: #ff6b00; }
    .rtp-fx-off #rtp-fx, .rtp-fx-off .rtp-lights, .rtp-fx-off .nav-logo .rtp-hat { display: none; }
    .rtp-fx-off #rtp-fx-btn { opacity: .5; }
    @media (prefers-reduced-motion: reduce) { .rtp-lights i { animation: none !important; } }
    @media print { #rtp-fx, .rtp-lights, .rtp-hat, #rtp-fx-btn { display: none !important; } }`;

  function start() {
    document.head.appendChild(css);
    const root = document.documentElement;
    root.classList.toggle("rtp-fx-off", off);

    const header = document.getElementById("site-header");
    if (header) {
      const l = document.createElement("div");
      l.className = "rtp-lights"; l.setAttribute("aria-hidden", "true");
      l.innerHTML = `<i class="w"></i><i class="a"></i><i class="b"></i>`;
      header.appendChild(l);
      const logo = header.querySelector(".nav-logo");
      if (xmas && logo) logo.insertAdjacentHTML("beforeend",
        HAT);
    }

    // mensagem na página inicial (no Ano Novo, com contagem até à meia-noite)
    const hero = document.querySelector("#hero .hero-content");
    if (hero) {
      const fontCss = document.createElement("link");
      if (xmas) {
        fontCss.rel = "stylesheet"; fontCss.href = "https://fonts.googleapis.com/css2?family=Mountains+of+Christmas:wght@700&display=swap";
        document.head.appendChild(fontCss);
      }
      const g = document.createElement("div");
      g.className = xmas ? "rtp-natal" : "rtp-greet";
      hero.insertBefore(g, hero.firstChild);
      let last = "";
      const two = n => String(n).padStart(2, "0");
      const draw = () => {
        const T = txt(), left = Math.ceil((MIDNIGHT - now()) / 1000);
        let html;
        if (xmas) html = `<span class="rtp-natal-in" lang="pt">Feliz Natal${HAT}</span>`; // sempre em português
        else if (left > 0) {
          const d = Math.floor(left / 86400), t = `${d ? `${d}${T.d} ` : ""}${two(Math.floor(left % 86400 / 3600))}:${two(Math.floor(left % 3600 / 60))}:${two(left % 60)}`;
          html = `<span aria-hidden="true">🎆</span><span>${T.count.replace("{t}", t)}</span>`;
        } else html = `<span aria-hidden="true">🎉</span><span>${T.novo}</span>`;
        if (html !== last) { g.innerHTML = html; last = html; }
      };
      draw();
      if (xmas) {
        // sobe as letras para junto do menu, sem nunca ficarem tapadas por ele
        const place = () => {
          g.style.transform = hero.style.paddingTop = "";
          const gap = hero.offsetTop + g.offsetTop - (header ? header.offsetHeight : 70) - 34;
          if (gap > 0) g.style.transform = `translateY(-${Math.round(Math.min(gap, innerHeight * .07))}px)`;
          else hero.style.paddingTop = `${Math.round(32 - gap * 2)}px`;
        };
        const ready = () => { decorate(g.firstChild); place(); };
        place(); addEventListener("resize", place);
        (fontCss.sheet ? Promise.resolve() : new Promise(r => { fontCss.onload = fontCss.onerror = r; }))
          .then(() => document.fonts.load("700 40px 'Mountains of Christmas'", "Feliz Natal")).then(ready, ready);
      } else {
        document.addEventListener("rtp:langchange", draw);
        setInterval(draw, 500);
      }
    }

    // botão para desligar / ligar os efeitos (fica guardado neste browser)
    const btn = document.createElement("button");
    btn.id = "rtp-fx-btn"; btn.type = "button"; btn.textContent = xmas ? "❄️" : "🎆";
    const label = () => { const t = off ? txt().on : txt().off; btn.title = t; btn.setAttribute("aria-label", t); };
    label();
    document.addEventListener("rtp:langchange", label);
    btn.addEventListener("click", () => {
      off = !off;
      try { off ? localStorage.setItem(KEY, "1") : localStorage.removeItem(KEY); } catch (e) { /* sem armazenamento */ }
      root.classList.toggle("rtp-fx-off", off); label(); if (loop) loop();
    });
    document.body.appendChild(btn);
    let loop = null;

    /* ── neve (Natal) ou confetes + fogo de artifício na página inicial (Ano Novo) ── */
    if (calm) return;
    const cv = document.createElement("canvas");
    cv.id = "rtp-fx"; cv.setAttribute("aria-hidden", "true");
    document.body.appendChild(cv);
    const cx = cv.getContext("2d");
    const rnd = (a, b) => a + Math.random() * (b - a);
    let W = 0, H = 0, bits = [], sparks = [], raf = 0, prev = 0, nextBoom = 0;
    const make = y => ({ x: rnd(0, W), y: y === undefined ? rnd(0, H) : y, r: xmas ? rnd(1, 3.2) : rnd(2, 4), v: xmas ? rnd(18, 50) : rnd(22, 48),
      p: rnd(0, 6.28), s: rnd(.4, 1.3), o: xmas ? rnd(.3, .8) : rnd(.35, .75), c: COLORS[Math.floor(rnd(0, 4))] });
    const size = () => {
      const q = Math.min(window.devicePixelRatio || 1, 1.5);
      W = innerWidth; H = innerHeight; cv.width = W * q; cv.height = H * q; cx.setTransform(q, 0, 0, q, 0, 0);
      // menos nas páginas com tabelas e ferramentas, para não atrapalhar a leitura
      const n = Math.round(Math.min(70, W / 20) * (hero ? 1 : .5) * (xmas ? 1 : .6));
      while (bits.length < n) bits.push(make());
      bits.length = n;
    };
    const boom = () => {
      const x = rnd(W * .1, W * .9), y = rnd(H * .14, H * .45), c = COLORS[Math.floor(rnd(0, 4))], k = Math.min(W, 1100) / 1100;
      for (let i = 0; i < 46; i++) { const a = i / 46 * 6.283, v = rnd(70, 170) * (.55 + .45 * k); sparks.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, t: 0, life: rnd(1, 1.7), c }); }
    };
    const frame = ts => {
      raf = requestAnimationFrame(frame);
      const dt = Math.min(.05, (ts - prev) / 1000 || 0); prev = ts;
      cx.clearRect(0, 0, W, H);
      bits.forEach((b, i) => {
        b.p += b.s * dt; b.y += b.v * dt; b.x += Math.sin(b.p) * 14 * dt;
        if (b.y > H + 6) bits[i] = b = make(-6);
        cx.globalAlpha = b.o;
        if (xmas) { cx.fillStyle = "#fff"; cx.beginPath(); cx.arc(b.x, b.y, b.r, 0, 6.283); cx.fill(); }
        else { cx.fillStyle = b.c; cx.fillRect(b.x, b.y, b.r, b.r * 1.8 * Math.abs(Math.cos(b.p * 2)) + .6); }
      });
      if (!xmas && hero) {
        if (ts > nextBoom && scrollY < H * .5) { boom(); nextBoom = ts + (now() >= MIDNIGHT ? rnd(500, 1200) : rnd(1800, 3400)); }
        sparks = sparks.filter(s => (s.t += dt) < s.life);
        sparks.forEach(s => {
          s.vx *= 1 - 1.4 * dt; s.vy = s.vy * (1 - 1.4 * dt) + 45 * dt; s.x += s.vx * dt; s.y += s.vy * dt;
          cx.globalAlpha = (1 - s.t / s.life) * .9; cx.strokeStyle = s.c; cx.lineWidth = 1.8;
          cx.beginPath(); cx.moveTo(s.x, s.y); cx.lineTo(s.x - s.vx * .06, s.y - s.vy * .06); cx.stroke();
        });
      }
      cx.globalAlpha = 1;
    };
    function run() {
      cancelAnimationFrame(raf); raf = 0;
      if (!off && !document.hidden) { prev = performance.now(); raf = requestAnimationFrame(frame); }
    }
    loop = run;
    size(); run();
    addEventListener("resize", size);
    document.addEventListener("visibilitychange", run);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
