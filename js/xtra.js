/* Abas dos formatos ("Sua ideia cabe aqui"). Sem JavaScript, o curso online fica aberto. */
(function () {
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  // 17 · catálogo: abas acessíveis (setas trocam de aba)
  $$('[data-tabs]').forEach(root => {
    const tabs = $$('[role=tab]', root);
    const show = t => {
      tabs.forEach(o => {
        const on = o === t;
        o.setAttribute('aria-selected', String(on));
        o.tabIndex = on ? 0 : -1;
        document.getElementById(o.getAttribute('aria-controls')).hidden = !on;
      });
    };
    tabs.forEach((t, i) => {
      t.addEventListener('click', () => show(t));
      t.addEventListener('keydown', e => {
        const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
        if (!d) return;
        e.preventDefault();
        const n = tabs[(i + d + tabs.length) % tabs.length];
        show(n); n.focus();
      });
    });
  });
})();
