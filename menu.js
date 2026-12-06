// menu.js - incluir no fim do <body>: <script src="menu.js"></script>
(function () {
    const menu = document.getElementById('menu');
    const toggle = document.querySelector('.nav__toggle');
    const triggers = document.querySelectorAll('.nav__trigger');
    if (!menu || !toggle) return;

    function closeDropdowns(except) {
        triggers.forEach(function (t) {
            if (t === except) return;
            t.setAttribute('aria-expanded', 'false');
            document.getElementById(t.getAttribute('aria-controls')).classList.remove('is-open');
        });
    }

    // abre/fecha um dropdown e fecha os outros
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

    // clicar fora do menu fecha os dropdowns
    document.addEventListener('click', function (e) {
        if (!e.target.closest('.nav')) closeDropdowns();
    });

    // Esc fecha tudo e devolve o foco ao botão que estava aberto
    document.addEventListener('keydown', function (e) {
        if (e.key !== 'Escape') return;
        const aberto = document.querySelector('.nav__trigger[aria-expanded="true"]');
        closeDropdowns();
        menu.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
        if (aberto) aberto.focus();
    });
})();
