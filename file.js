(function () {
  const menu = document.getElementById('menu');
  const toggle = document.querySelector('.nav__toggle');
  const triggers = document.querySelectorAll('.nav__trigger');

  function closeDropdowns(except) {
    triggers.forEach(function (t) {
      if (t === except) return;
      t.setAttribute('aria-expanded', 'false');
      document.getElementById(t.getAttribute('aria-controls')).classList.remove('is-open');
    });
  }

  // abre/fecha um dropdown (fecha os outros)
  triggers.forEach(function (t) {
    t.addEventListener('click', function (e) {
      e.stopPropagation();
      const dd = document.getElementById(t.getAttribute('aria-controls'));
      const open = !dd.classList.contains('is-open');
      closeDropdowns(t);
      dd.classList.toggle('is-open', open);
      t.setAttribute('aria-expanded', String(open));
    });
  });

  // hambúrguer (mobile)
  toggle.addEventListener('click', function (e) {
    e.stopPropagation();
    const open = !menu.classList.contains('is-open');
    menu.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    if (!open) closeDropdowns();
  });

  // clicar fora fecha tudo
  document.addEventListener('click', function (e) {
    if (!e.target.closest('.nav__menu')) closeDropdowns();
  });

  // Esc fecha tudo e devolve o foco
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    closeDropdowns();
    menu.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
  });
})();

