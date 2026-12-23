/* Viewport e toque: o que muda quando a página roda num celular.
   Carrega antes das cenas; elas usam CV.onResize, CV.k e CV.scene. */
(function () {
  const CV = window.CV = window.CV || {};
  const touch = matchMedia('(pointer: coarse)').matches;
  CV.touch = touch;

  /* Redimensionar.
     No celular a barra de endereço some e volta enquanto a pessoa rola, e o navegador
     avisa "resize" a cada vez. Os palcos usam 100svh e a chuva 100lvh, que não mudam
     com a barra; então reconstruir as cenas nessa hora só trava a rolagem.
     Reconstrói quando muda a largura (girar o celular, janela do computador) ou,
     no toque, quando a altura muda mais do que a barra explicaria. */
  const subs = [];
  let w = innerWidth, h = innerHeight, t;
  addEventListener('resize', () => {
    clearTimeout(t);
    t = setTimeout(() => {
      const sameW = innerWidth === w;
      if (touch && sameW && Math.abs(innerHeight - h) < 160) return;
      w = innerWidth; h = innerHeight;
      subs.forEach(fn => fn());
    }, 150);
  });
  CV.onResize = fn => { subs.push(fn); };

  /* Quanto a cena anda, por quadro, na direção da rolagem.
     A roda do mouse chega aos saltos, então a cena desliza atrás dela (10% por quadro a 60 Hz).
     No dedo o navegador já faz a inércia: a cena acompanha quase colada (35%), senão ela
     continua andando depois que o dedo parou.
     O valor é corrigido pelo tempo do quadro, para dar o mesmo resultado em telas de 60 e 120 Hz. */
  const base = touch ? .35 : .1;
  let last = 0;
  CV.k = base;
  const tick = now => {
    const dt = last ? Math.min(now - last, 100) : 16.7;
    last = now;
    CV.k = 1 - Math.pow(1 - base, dt / 16.7);
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);

  /* Celular: cenas curtas que tocam sozinhas.
     No computador cada cena fica presa na tela e anda com a rolagem. No celular isso
     prendia o dedo por várias telas; aqui cada cena ocupa uma tela, a página rola
     normal e a animação toca no tempo quando a cena aparece (o CSS solta as travas
     na mesma largura). Termina no quadro final e fica parada, sem botão. Quem sai da
     cena e volta, por cima ou por baixo, vê a animação de novo desde o começo.
     Opções:
       end:   até onde a cena vai (algumas terminam numa passagem para a próxima, que
              no celular não faz sentido: elas param antes, no último quadro com texto);
       watch: o que precisa estar à vista para começar (o visual, não o texto acima dele);
       hold:  repete sozinha, depois de ficar esse tempo (ms) no quadro final. */
  const mqShort = matchMedia('(max-width: 959px)');
  CV.short = mqShort.matches;
  const scenes = [];
  mqShort.addEventListener('change', e => { CV.short = e.matches; scenes.forEach(s => s.reset()); });

  CV.scene = (el, dur, { end = 1, watch = el, hold = 0 } = {}) => {
    let t0 = -1;
    const s = {
      get on() { return CV.short; },
      // tempo desde o começo da cena, em ms (-1: ainda não começou)
      t(now) { return t0 === -1 ? -1 : Math.max(now - t0, 0); },
      // quantas vezes a cena já se repetiu
      lap(now) { return hold && t0 !== -1 ? Math.floor(s.t(now) / (dur + hold)) : 0; },
      p(now) {
        if (t0 === -1) return 0;
        const e = hold ? s.t(now) % (dur + hold) : s.t(now);
        return end * Math.min(e / dur, 1); // ritmo constante: cada parte da cena já sai e chega devagar
      },
      play() { t0 = performance.now(); },
      // vai direto ao quadro final
      finish() { t0 = performance.now() - dur; },
      reset() { t0 = -1; }
    };
    new IntersectionObserver(es => es.forEach(e => {
      if (!CV.short) return;
      if (e.intersectionRatio >= .35) { if (t0 === -1) s.play(); }
      else if (!e.isIntersecting && e.boundingClientRect.top > 0) s.reset();
    }), { rootMargin: '-56px 0px -34px 0px', threshold: [0, .35] }).observe(watch);
    // passou por ela e saiu da tela: na volta, começa de novo
    new IntersectionObserver(es => {
      if (CV.short && !es[es.length - 1].isIntersecting) s.reset();
    }).observe(el);
    scenes.push(s);
    return s;
  };
})();
