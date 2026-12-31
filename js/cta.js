/* Celular: botão de compra flutuante, no lugar da barra de capítulo.
   Fica sempre à mão e leva ao preço. Só sai de cena quando:
   - outro botão igual já está na tela (topo, oferta e fechamento);
   - o vídeo está sendo assistido com som (vsl.js, classe is-vsl), para não cobrir os controles;
   - a pessoa está digitando a própria ideia (o teclado empurraria o botão para cima do campo). */
(function () {
  const box = document.querySelector('[data-float]');
  if (!box) return;
  const link = box.querySelector('a');
  const target = document.querySelector('.offer__btn');
  const same = new Set();
  let typing = false;
  const ui = () => box.classList.toggle('is-off', typing || same.size > 0);

  const io = new IntersectionObserver(es => {
    es.forEach(e => { if (e.isIntersecting) same.add(e.target); else same.delete(e.target); });
    ui();
  }, { rootMargin: '-56px 0px 0px 0px', threshold: .6 });
  document.querySelectorAll('.hero__cta .btn, .prods__btn, .combo__btn, .get__btn, .offer__btn, .end__btn').forEach(b => io.observe(b));

  const field = e => e.target.matches('input, textarea');
  document.addEventListener('focusin', e => { if (field(e)) { typing = true; ui(); } });
  document.addEventListener('focusout', e => { if (field(e)) { typing = false; ui(); } });

  // o preço e o botão de compra no meio da tela, e não o começo da lista do que vem junto
  link.addEventListener('click', e => {
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ block: 'center' });
    target.focus({ preventScroll: true });
  });
})();
