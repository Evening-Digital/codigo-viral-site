/* VSL do topo.
   Prévia: toca sem som, em repetição, enquanto está na tela (as legendas estão no vídeo).
   Com movimento reduzido ou economia de dados, fica parada na capa.
   Toque em "Assistir com som": volta ao começo, com som, e mostra os controles.
   Sai da tela por inteiro: pausa. No fim: oferece rever. */
(function () {
  const box = document.querySelector('[data-vsl]');
  if (!box) return;
  const $ = s => box.querySelector(s);
  const v = $('video');
  const start = $('[data-vsl-start]');
  const label = $('[data-vsl-label]');
  const ctrl = $('[data-vsl-ctrl]');
  const pause = $('[data-vsl-pause]');
  const mute = $('[data-vsl-mute]');
  const time = $('[data-vsl-time]');
  const bar = $('[data-vsl-bar]');
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    || !!(navigator.connection && navigator.connection.saveData);
  let watching = false, visible = false;

  const mmss = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
  const play = () => { const p = v.play(); if (p) p.catch(() => {}); };

  function ui() {
    const d = v.duration || 90;
    bar.style.transform = `scaleX(${watching ? v.currentTime / d : 0})`;
    time.textContent = `${mmss(v.currentTime)} / ${mmss(d)}`;
    box.classList.toggle('is-paused', v.paused);
    box.classList.toggle('is-muted', v.muted);
    pause.setAttribute('aria-label', v.paused ? 'Continuar' : 'Pausar');
    mute.setAttribute('aria-label', v.muted ? 'Ligar o som' : 'Tirar o som');
  }

  start.addEventListener('click', () => {
    watching = true;
    v.loop = false;
    v.muted = false;
    v.currentTime = 0;
    play();
    start.hidden = true;
    ctrl.hidden = false;
    pause.focus({ preventScroll: true });
    ui();
  });
  const toggle = () => { if (v.paused) play(); else v.pause(); };
  pause.addEventListener('click', toggle);
  v.addEventListener('click', () => { if (watching) toggle(); });
  mute.addEventListener('click', () => { v.muted = !v.muted; });
  ['timeupdate', 'play', 'pause', 'volumechange', 'loadedmetadata'].forEach(e => v.addEventListener(e, ui));
  v.addEventListener('ended', () => {
    label.textContent = 'Rever o vídeo';
    ctrl.hidden = true;
    start.hidden = false;
  });

  new IntersectionObserver(es => {
    visible = es[0].isIntersecting;
    if (!visible) v.pause();
    else if (!watching && !still) play();
  }).observe(box);
})();
