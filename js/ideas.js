/* 02 · Motor de ideias.
   A rolagem conduz a cena: pontos soltos formam uma esfera, os formatos de
   negócio orbitam ao redor, "Dropshipping" é escolhido e, no fim, a câmera
   entra na esfera e ela vira um túnel de código que leva ao capítulo 03. */
(function () {
  const sec = document.querySelector('.ideas');
  if (!sec) return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const view = sec.querySelector('.ideas__view');
  const canvas = sec.querySelector('.ideas__canvas');
  const ctx = canvas.getContext('2d');
  const tags = [...sec.querySelectorAll('.ideas__tag')];
  const pick = sec.querySelector('.ideas__pick');
  const pickLabel = pick.querySelector('[data-pick-label]');
  const pickText = pick.querySelector('[data-pick]');
  const hudState = sec.querySelector('[data-ideas-state]');
  const hudPct = sec.querySelector('[data-ideas-pct]');
  const form = sec.querySelector('.idea-own');
  const input = form.querySelector('input');
  const PICK = tags.findIndex(t => t.hasAttribute('data-pick-tag'));
  const DEFAULT = pickText.textContent;
  // No celular a cena continua escolhendo: [etiqueta, exemplo]. A primeira é a que está no HTML.
  const at = name => tags.findIndex(t => t.textContent.trim() === name);
  const IDEAS = [
    [PICK, DEFAULT], [at('Dropshipping'), 'Camisetas streetwear'], [at('E-book'), 'E-book de receitas'],
    [at('Dropshipping'), 'Óculos de sol'], [at('Aplicativo'), 'Aplicativo de treino'], [at('Dropshipping'), 'Ar-condicionado portátil'],
    [at('Curso online'), 'Curso de violão'], [at('Templates'), 'Modelos de currículo'],
  ];
  const FIRST = 3800, HOLD = 1800, SWAP = 2000; // primeira escolha, pausa em cada ideia, troca
  const CH = '01{}<>/#*=+AZ01';
  let own = '';

  const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  const sm = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
  // Pseudoaleatório fixo: a cena é sempre a mesma.
  let seed = 7;
  const rand = () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };

  let W = 0, H = 0, pts = [], glyphs = [], tagSize = [];
  function build() {
    seed = 7;
    const dpr = Math.min(devicePixelRatio || 1, 2);
    W = view.clientWidth; H = view.clientHeight;
    canvas.width = Math.max(1, Math.round(W * dpr));
    canvas.height = Math.max(1, Math.round(H * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const N = W < 600 ? 640 : 1000;
    const ga = Math.PI * (3 - Math.sqrt(5));
    pts = [];
    for (let i = 0; i < N; i++) {
      const y = 1 - (i + .5) / N * 2, r = Math.sqrt(1 - y * y), th = ga * i;
      pts.push({ x: Math.cos(th) * r, y, z: Math.sin(th) * r,
        sx: (rand() * 2 - 1) * 2.6, sy: (rand() * 2 - 1) * 2.2, sz: (rand() * 2 - 1) * 1.4, d: rand() });
    }
    glyphs = [];
    for (let i = 0; i < 170; i++) glyphs.push({ a: rand() * Math.PI * 2, r: .35 + rand() * .9, z: rand(), s: .6 + rand() * .8, c: CH[(rand() * CH.length) | 0] });
    tagSize = tags.map(t => [t.offsetWidth, t.offsetHeight]);
  }

  // Alturas fixas das etiquetas na órbita, para não se encavalarem.
  const LIFT = [-.62, .36, -.18, .86, -.8, .12, .6];
  const ring = p => p * 6.5;
  const step = Math.PI * 2 / tags.length;
  const front = Math.PI / 2 - PICK * step;
  const target = front + Math.PI * 2 * Math.round((ring(.6) - front) / (Math.PI * 2));

  // Ângulo da órbita que deixa cada ideia na frente, sempre pelo caminho mais curto.
  const TURN = Math.PI * 2;
  const angles = [target];
  for (let n = 1; n <= IDEAS.length; n++) {
    let d = (IDEAS[n - 1][0] - IDEAS[n % IDEAS.length][0]) * step;
    d -= TURN * Math.round(d / TURN);
    angles.push(angles[n - 1] + d);
  }
  const angle = n => angles[n % IDEAS.length] + Math.floor(n / IDEAS.length) * (angles[IDEAS.length] - target);

  // Depois da primeira escolha: solta a ideia, gira as etiquetas e prende a próxima.
  function cycle(ms) {
    const e = ms - FIRST - HOLD;
    if (e < 0) return null;
    const n = Math.floor(e / (SWAP + HOLD)), u = e % (SWAP + HOLD);
    return {
      i: (u < SWAP / 2 ? n : n + 1) % IDEAS.length,
      sel: Math.max(1 - sm(0, 500, u), sm(1400, SWAP, u)),
      rot: angle(n) + (angle(n + 1) - angle(n)) * sm(0, SWAP, u),
      pct: Math.round(clamp((u - 250) / 1300) * 100),
    };
  }
  let shown = 0;
  function show(i) {
    if (i === shown || own) return;
    shown = i;
    pickText.textContent = IDEAS[i][1];
  }

  function draw(p, t, c) {
    ctx.clearRect(0, 0, W, H);
    const cx = W / 2, cy = H * .5;
    const small = CV.short; // só no celular e no tablet
    const R = Math.min(W, H) * (small ? .36 : .31);
    const formed = sm(0, .18, p);
    const sel = c ? c.sel : sm(.54, .63, p);
    const PICKED = IDEAS[c ? c.i : 0][0];
    const tun = sm(.74, 1, p);
    const zoom = 1 + tun * tun * 7;
    const rot = t * .1 + p * 3.4, tilt = .36;
    const cr = Math.cos(rot), sr = Math.sin(rot), ct = Math.cos(tilt), st = Math.sin(tilt);
    const dim = (1 - .5 * sel) * (1 - tun * .55);
    const persp = 3.4;

    // Esfera
    ctx.fillStyle = '#41ff83';
    for (const q of pts) {
      const k = clamp(formed * 1.4 - q.d * .4);
      const e = k * k * (3 - 2 * k);
      let x = q.x * cr + q.z * sr, z = -q.x * sr + q.z * cr;
      const y = q.y * ct - z * st; z = q.y * st + z * ct;
      const X = q.sx + (x - q.sx) * e, Y = q.sy + (y - q.sy) * e, Z = q.sz + (z - q.sz) * e;
      const s = persp / (persp - Z);
      const px = cx + X * R * s * zoom, py = cy - Y * R * s * zoom;
      if (px < -8 || px > W + 8 || py < -8 || py > H + 8) continue;
      const depth = (Z + 1) / 2;
      const a = (.14 + .86 * depth) * (.3 + .7 * e) * dim;
      if (a < .02) continue;
      const size = (.8 + 1.3 * depth) * s * (1 + tun * 1.6);
      ctx.globalAlpha = a;
      ctx.fillRect(px - size / 2, py - size / 2, size, size);
    }

    // Túnel de código
    if (tun > 0) {
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      const base = Math.min(W, H) * .07;
      for (const g of glyphs) {
        let z = g.z - t * .22 * g.s - p * 3.2;
        z -= Math.floor(z);
        const zz = z + .1;
        const rr = base * g.r / zz;
        const px = cx + Math.cos(g.a) * rr, py = cy + Math.sin(g.a) * rr;
        if (px < -20 || px > W + 20 || py < -20 || py > H + 20) continue;
        const a = tun * Math.min(1, (1 - z) * 1.5) * sm(0, .1, z);
        if (a < .02) continue;
        ctx.globalAlpha = a;
        ctx.fillStyle = z < .35 ? '#d9ffc0' : '#41ff83';
        ctx.font = `700 ${Math.round(7 / zz)}px "JetBrains Mono", monospace`;
        ctx.fillText(g.c, px, py);
      }
    }
    ctx.globalAlpha = 1;

    // Etiquetas em órbita
    const rot2 = (c ? c.rot : ring(p) + (target - ring(p)) * sel) + Math.sin(t * .4) * .06 * (1 - sel);
    const ringR = R * 1.34;
    tags.forEach((el, i) => {
      const appear = sm(.12 + i * .055, .18 + i * .055, p);
      const a = rot2 + i * step;
      const z = Math.sin(a), d = (z + 1) / 2;
      const [w, h] = tagSize[i];
      let x = cx + Math.cos(a) * ringR;
      x = clamp(x, w / 2 + 4, W - w / 2 - 4);
      let y = cy + LIFT[i] * R - z * R * .12;
      const isPick = i === PICKED && !own;
      // no celular o cartão ocupa o meio: as outras etiquetas saem e a escolhida desce para baixo dele
      if (small && isPick) y += (cy + pick.offsetHeight / 2 + h / 2 + 12 - y) * sel;
      const focus = isPick ? 1 : 1 - (small ? 1 : .55) * sel;
      const o = appear * (.3 + .7 * d) * focus * (1 - sm(.74, .82, p));
      const s = (.84 + .16 * d) * (isPick ? 1 + .08 * sel : 1);
      el.style.opacity = o.toFixed(3);
      el.style.transform = `translate(${(x - w / 2).toFixed(1)}px, ${(y - h / 2).toFixed(1)}px) scale(${s.toFixed(3)})`;
      el.style.zIndex = z > 0 ? 2 : 0;
      el.classList.toggle('is-pick', isPick && sel > .5);
    });

    // Cartão da ideia escolhida
    const po = sel * (1 - sm(.74, .8, p));
    pick.style.opacity = po.toFixed(3);
    pick.style.transform = `scale(${(.94 + .06 * sel).toFixed(3)})`;

    // Painel
    let state, pct;
    if (tun > .12) { state = 'ABRINDO PROJETO'; pct = 100; }
    else if (sel > .5) { state = own ? 'SUA IDEIA' : 'EXEMPLO DE PROJETO'; pct = 100; }
    else { state = p < .1 ? 'CARREGANDO FORMATOS' : 'ANALISANDO FORMATOS'; pct = c ? c.pct : Math.round(clamp((p - .04) / .5) * 100); }
    hudState.textContent = state;
    hudPct.textContent = pct + '%';
  }

  let S = null;
  // Sua ideia: troca o cartão e leva até o momento da escolha.
  form.addEventListener('submit', e => {
    e.preventDefault();
    own = input.value.trim();
    pickLabel.textContent = own ? 'SUA IDEIA' : 'IDEIA SELECIONADA';
    pick.setAttribute('aria-live', 'polite'); // só a ideia da pessoa é anunciada; as trocas automáticas, não
    shown = 0;
    pickText.textContent = own || DEFAULT;
    input.blur();
    if (reduce) { still(); return; }
    if (S && S.on) { // celular: mostra o cartão pronto, no meio da tela
      S.finish();
      view.scrollIntoView({ block: 'center', behavior: 'smooth' });
      return;
    }
    const top = sec.offsetTop + (sec.offsetHeight - innerHeight) * .64;
    scrollTo({ top, behavior: 'smooth' });
  });

  const STILL = .66;
  function still() { draw(STILL, 0); }

  let pTarget = 0, pNow = 0, visible = false;
  function readProgress() {
    const r = sec.getBoundingClientRect();
    const span = r.height - innerHeight;
    pTarget = span > 0 ? clamp(-r.top / span) : 0;
  }

  pick.setAttribute('aria-live', 'off');
  build();
  if (reduce) {
    still();
  } else {
    readProgress();
    pNow = pTarget;
    addEventListener('scroll', readProgress, { passive: true });
    new IntersectionObserver(es => { visible = es[es.length - 1].isIntersecting; }, { rootMargin: '10% 0px' }).observe(sec);
    // no celular: para na ideia escolhida, antes do túnel que leva ao capítulo seguinte,
    // e segue escolhendo outras (cycle). Com a ideia da pessoa, fica parada nela.
    S = CV.scene(sec.querySelector('.ideas__stage'), FIRST, { end: .7, watch: view });
    const t0 = performance.now();
    const loop = now => {
      if (visible) {
        if (S.on) pTarget = S.p(now);
        pNow += (pTarget - pNow) * CV.k;
        const c = S.on && !own ? cycle(S.t(now)) : null;
        show(c ? c.i : 0);
        draw(pNow, (now - t0) / 1000, c);
      }
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  }

  CV.onResize(() => { build(); if (reduce) still(); else readProgress(); });
  document.fonts.ready.then(() => { build(); if (reduce) still(); });
})();
