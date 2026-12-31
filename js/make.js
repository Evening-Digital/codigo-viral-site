/* 03 · Ficha do produto.
   A rolagem conduz a cena: a caixa do produto de exemplo é compilada a partir
   de código, vira uma caixa 3D, os três passos da ficha saem dela um a um e
   as etapas PRODUTO + FORNECEDOR + ANÚNCIO se completam. */
(function () {
  const sec = document.querySelector('.make');
  if (!sec) return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const view = sec.querySelector('.make__view');
  const book = sec.querySelector('.book');
  const shadow = sec.querySelector('.book__shadow');
  const cover = sec.querySelector('.book__cover');
  const cards = [...sec.querySelectorAll('.lesson')];
  const titles = cards.map(c => c.querySelector('.lesson__title'));
  const steps = [...sec.querySelectorAll('.pipe li')];
  const stateEl = sec.querySelector('[data-make-state]');
  const pctEl = sec.querySelector('[data-make-pct]');
  const GL = '01{}<>/#=+*';
  const BARS = 14;

  const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  const sm = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
  const lerp = (a, b, t) => a + (b - a) * t;
  let seed = 11;
  const rand = () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };

  // ondas de áudio de cada aula
  const bars = cards.map(c => {
    const w = c.querySelector('.lesson__wave');
    w.textContent = '';
    return Array.from({ length: BARS }, () => w.appendChild(document.createElement('i')));
  });

  // Quando cada aula sai do livro, e quando cada etapa termina.
  const CARD_AT = [.44, .56, .68];
  const CARD_LEN = .12;
  const STEP_DONE = CARD_AT.map(a => a + CARD_LEN);

  let W = 0, H = 0, bw = 0, bh = 0, bd = 0, dpr = 1, narrow = false;
  let bx = 0, by = 0, slots = [], art = null, cells = null;

  /* Arte da caixa do produto, desenhada uma vez numa tela fora da página */
  function paintArt() {
    art = document.createElement('canvas');
    art.width = Math.max(1, Math.round(bw * dpr));
    art.height = Math.max(1, Math.round(bh * dpr));
    const g = art.getContext('2d'), w = art.width, h = art.height;
    seed = 11;
    const bg = g.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, '#1d1210');
    bg.addColorStop(1, '#07090b');
    g.fillStyle = bg;
    g.fillRect(0, 0, w, h);
    const disc = (x, y, r, fill) => { g.fillStyle = fill; g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill(); };
    // o pôr do sol projetado
    const cx = w * .58, cy = h * .3, r = w * .38;
    const sol = g.createRadialGradient(cx, cy, 0, cx, cy, r);
    sol.addColorStop(0, '#ffe08a');
    sol.addColorStop(.55, '#ff8a3d');
    sol.addColorStop(.85, '#d9362f');
    sol.addColorStop(1, 'rgba(217,54,47,0)');
    disc(cx, cy, r, sol);
    // a luminária: base, haste e cabeça
    g.fillStyle = '#9aa8a0';
    g.fillRect(w * .28, h * .36, w * .028, h * .2);
    g.fillStyle = '#4a564f';
    g.beginPath();
    g.ellipse(w * .294, h * .56, w * .15, h * .022, 0, 0, Math.PI * 2);
    g.fill();
    g.save();
    g.translate(w * .3, h * .35);
    g.rotate(-.55);
    g.fillStyle = '#3b453f';
    g.fillRect(-w * .1, -w * .07, w * .19, w * .14);
    g.fillStyle = '#cfd8d2';
    g.beginPath();
    g.ellipse(w * .09, 0, w * .045, w * .08, 0, 0, Math.PI * 2);
    g.fill();
    g.restore();

    const x0 = w * .09;
    if ('letterSpacing' in g) g.letterSpacing = `${(w * .008).toFixed(1)}px`;
    g.fillStyle = '#ffb27a';
    g.font = `500 ${Math.round(w * .042)}px "JetBrains Mono", ui-monospace, monospace`;
    g.textBaseline = 'alphabetic';
    g.fillText('LUMINÁRIA', x0, h * .67);
    if ('letterSpacing' in g) g.letterSpacing = '0px';
    g.fillStyle = '#f5f1ea';
    g.font = `800 ${Math.round(w * .13)}px "Space Grotesk", "Inter", system-ui, sans-serif`;
    g.fillText('PÔR DO SOL', x0 - w * .005, h * .785, w * .84);
    g.fillStyle = '#c9d2dc';
    g.font = `500 ${Math.round(w * .058)}px "Inter", system-ui, sans-serif`;
    g.fillText('Enviada pelo fornecedor', x0, h * .865);
    g.fillStyle = '#f08a4b';
    g.fillRect(x0, h * .92, w * .12, Math.max(2, dpr * 2));

    // grade de células para a compilação: a capa se resolve de cima para baixo
    const cs = Math.max(7, Math.round(bw / 24)) * dpr;
    const cols = Math.ceil(w / cs), rows = Math.ceil(h / cs);
    cells = { cs, cols, rows, th: Array.from({ length: cols * rows }, (_, i) => (Math.floor(i / cols) / rows) * .78 + rand() * .22) };
  }

  let lastComp = -1;
  function drawCover(c) {
    if (!art || (c === lastComp && (c >= 1 || c <= 0))) return;
    lastComp = c;
    const g = cover.getContext('2d');
    g.clearRect(0, 0, cover.width, cover.height);
    if (c <= 0) {
      g.fillStyle = '#030503';
      g.fillRect(0, 0, cover.width, cover.height);
    } else {
      g.drawImage(art, 0, 0);
    }
    if (c >= 1) return;
    const { cs, cols, rows, th } = cells;
    g.font = `500 ${Math.round(cs * .85)}px "JetBrains Mono", ui-monospace, monospace`;
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    for (let y = 0; y < rows; y++) {
      for (let x = 0; x < cols; x++) {
        const d = th[y * cols + x] - c;
        if (d < 0) continue;
        g.fillStyle = '#030503';
        g.fillRect(x * cs, y * cs, cs, cs);
        if (Math.random() < .55) {
          g.fillStyle = d < .06 ? '#d8ffe6' : `rgba(65, 255, 131,${(.25 + Math.random() * .5).toFixed(2)})`;
          g.fillText(GL[(Math.random() * GL.length) | 0], x * cs + cs / 2, y * cs + cs / 2);
        }
      }
    }
  }

  function layout() {
    dpr = Math.min(devicePixelRatio || 1, 2);
    W = view.clientWidth;
    H = view.clientHeight;
    narrow = W < 600;
    const cw = narrow ? Math.min(W - 8, 320) : Math.min(W * .52, 330);
    view.style.setProperty('--cw', `${cw}px`);
    const ch = cards[0].offsetHeight || 60;
    const gap = narrow ? 8 : 14;
    const stack = ch * cards.length + gap * (cards.length - 1);
    if (narrow) {
      const top = H - 28 - stack;
      slots = cards.map((_, i) => ({ x: W / 2, y: top + ch / 2 + i * (ch + gap) }));
      bh = Math.max(120, Math.min(top - 40, 300));
      bw = bh / 1.24;
      bx = W / 2;
      by = 26 + (top - 26) / 2;
    } else {
      bw = Math.min(W * .36, H * .5, 290);
      bh = bw * 1.24;
      bx = W * .3;
      by = H / 2;
      const x = Math.min(W * .7, W - cw / 2 - 6);
      slots = cards.map((_, i) => ({ x, y: H / 2 + (i - 1) * (ch + gap) }));
    }
    bd = bw * .32;
    view.style.setProperty('--bw', `${bw}px`);
    view.style.setProperty('--bh', `${bh}px`);
    view.style.setProperty('--bd', `${bd}px`);
    cover.width = Math.max(1, Math.round(bw * dpr));
    cover.height = Math.max(1, Math.round(bh * dpr));
    paintArt();
    lastComp = -1;
  }

  const decoded = cards.map(() => false);
  function draw(p, t) {
    // capa: compila a partir do código
    const comp = clamp((p - .02) / .22);
    drawCover(comp);

    // livro: a capa encolhe, gira e mostra a lombada
    const grow = sm(.22, .42, p);
    const s = lerp(1.14, 1, grow);
    const ry = 28 * grow + Math.sin(t * .6) * 5 * grow;
    const rx = 6 * grow + Math.sin(t * .45) * 1.5 * grow;
    const fy = Math.sin(t * .9) * 5 * grow;
    book.style.transform = `translate3d(${(bx - bw / 2).toFixed(1)}px, ${(by - bh / 2 + fy).toFixed(1)}px, 0) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) scale(${s.toFixed(3)})`;
    shadow.style.transform = `translate3d(${(bx - bw / 2).toFixed(1)}px, ${(by + bh * s / 2 + 8).toFixed(1)}px, 0) scale(${(1 - fy / 60).toFixed(3)}, 1)`;
    shadow.style.opacity = (.4 + .5 * grow).toFixed(2);

    // aulas: saem do livro, em arco, até o lugar delas
    let playing = -1;
    cards.forEach((el, i) => {
      const a = sm(CARD_AT[i], CARD_AT[i] + CARD_LEN, p);
      const sl = slots[i];
      const x = lerp(bx, sl.x, a);
      const y = lerp(by, sl.y, a) - Math.sin(a * Math.PI) * (narrow ? 30 : 60);
      const w = el.offsetWidth, h = el.offsetHeight;
      el.style.opacity = sm(0, .35, a).toFixed(3);
      el.style.transform = `translate3d(${(x - w / 2).toFixed(1)}px, ${(y - h / 2).toFixed(1)}px, 0) rotate(${((1 - a) * -10).toFixed(2)}deg) scale(${(.45 + .55 * a).toFixed(3)})`;
      if (a > .95) {
        playing = i;
        if (!decoded[i] && window.CV && CV.decode && !reduce) { decoded[i] = true; CV.decode(titles[i], null, 520); }
      }
    });
    cards.forEach((_, i) => {
      const amp = i === playing ? 1 : (playing > i ? .3 : 0);
      bars[i].forEach((b, j) => {
        const v = amp ? .2 + .8 * amp * Math.abs(Math.sin(t * 5.2 + j * .8 + i * 1.7) * Math.sin(t * 2.3 + j * .37)) : .2;
        b.style.transform = `scaleY(${v.toFixed(3)})`;
      });
    });

    // etapas
    steps.forEach((li, k) => {
      const done = p >= STEP_DONE[k];
      const busy = !done && p >= CARD_AT[k] - .02;
      li.classList.toggle('is-done', done);
      li.classList.toggle('is-busy', busy);
    });

    // painel
    let st, pct;
    if (comp < 1) { st = 'MONTANDO PRODUTO'; pct = Math.round(comp * 100); }
    else if (p < CARD_AT[0]) { st = 'PRODUTO ESCOLHIDO'; pct = 100; }
    else if (p < STEP_DONE[2]) { st = 'MONTANDO A FICHA'; pct = Math.round(clamp((p - CARD_AT[0]) / (STEP_DONE[2] - CARD_AT[0])) * 100); }
    else { st = 'PRODUTO PRONTO'; pct = 100; }
    stateEl.textContent = st;
    pctEl.textContent = pct + '%';
  }

  let pT = 0, pN = 0, visible = false;
  function readProgress() {
    const r = sec.getBoundingClientRect();
    const span = r.height - innerHeight;
    pT = span > 0 ? clamp(-r.top / span) : 0;
  }
  const still = () => draw(1, 1.3);

  layout();
  if (reduce) {
    still();
  } else {
    readProgress();
    pN = pT;
    draw(pN, 0);
    addEventListener('scroll', readProgress, { passive: true });
    new IntersectionObserver(es => { visible = es[es.length - 1].isIntersecting; }, { rootMargin: '10% 0px' }).observe(sec);
    const S = CV.scene(sec.querySelector('.make__stage'), 5000, { watch: view });
    const t0 = performance.now();
    let n = 0;
    const loop = now => {
      if (visible) {
        if (S.on) pT = S.p(now);
        pN += (pT - pN) * CV.k;
        // a compilação troca caracteres: 30 quadros por segundo bastam
        if (++n % 2 === 0 || pN > .3) draw(pN, (now - t0) / 1000);
      }
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  }

  CV.onResize(() => { layout(); if (reduce) still(); else { readProgress(); draw(pN, 0); } });
  document.fonts.ready.then(() => { layout(); if (reduce) still(); else draw(pN, 0); });
})();
