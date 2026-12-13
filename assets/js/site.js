// RallyLedger site: toolbar, mobile menu, tabs, and the scoring steps' progress line.
(function () {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Hero: start the court animation once fonts are in, so nothing jumps mid-animation.
  const start = () => document.documentElement.classList.add('is-ready');
  if (document.fonts && document.fonts.ready) {
    Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 900))]).then(start);
  } else {
    start();
  }

  // Toolbar turns solid once you scroll past the top of the hero.
  const bar = document.querySelector('[data-bar]');
  const onScroll = () => bar.classList.toggle('is-solid', window.scrollY > 24);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // Mobile menu.
  const menuBtn = document.querySelector('[data-menu]');
  const nav = document.getElementById('site-nav');
  const setMenu = (open) => {
    menuBtn.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('is-open', open);
    bar.classList.toggle('menu-open', open);
  };
  menuBtn.addEventListener('click', () => setMenu(menuBtn.getAttribute('aria-expanded') !== 'true'));
  nav.addEventListener('click', (e) => {
    if (e.target.closest('a')) setMenu(false);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && nav.classList.contains('is-open')) {
      setMenu(false);
      menuBtn.focus();
    }
  });

  // Highlight the toolbar link for the section on screen.
  const links = [...document.querySelectorAll('[data-nav]')];
  const sections = links.map((a) => document.querySelector(a.getAttribute('href'))).filter(Boolean);
  if ('IntersectionObserver' in window) {
    const seen = new Map();
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => seen.set(en.target.id, en.isIntersecting));
        const current = sections.find((s) => seen.get(s.id));
        links.forEach((a) => a.classList.toggle('is-current', Boolean(current) && a.getAttribute('href') === `#${current.id}`));
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    sections.forEach((s) => io.observe(s));
  }

  // Tabs (keyboard: arrow keys, Home, End).
  document.querySelectorAll('[data-tabs]').forEach((list) => {
    const tabs = [...list.querySelectorAll('[role="tab"]')];
    const select = (tab, focus) => {
      tabs.forEach((t) => {
        const on = t === tab;
        t.setAttribute('aria-selected', String(on));
        t.tabIndex = on ? 0 : -1;
        document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
      });
      if (focus) tab.focus();
    };
    tabs.forEach((t, i) => {
      t.addEventListener('click', () => select(t, false));
      t.addEventListener('keydown', (e) => {
        const next = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
        if (next === undefined) return;
        e.preventDefault();
        select(tabs[(next + tabs.length) % tabs.length], true);
      });
    });
  });

  // Scoring steps: a lime line fills as you scroll through them, lighting each number.
  const steps = document.querySelector('[data-steps]');
  if (steps) {
    const items = [...steps.querySelectorAll('.step')];
    const update = () => {
      const r = steps.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = reduce ? 1 : Math.min(1, Math.max(0, (vh * 0.75 - r.top) / (r.height * 0.8)));
      steps.style.setProperty('--p', p.toFixed(3));
      items.forEach((el, i) => el.classList.toggle('is-reached', p >= i / Math.max(1, items.length - 1) - 0.02));
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
  }
})();
