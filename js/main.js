// Mobile menu
const toggle = document.getElementById('nav-toggle');
const nav = document.getElementById('main-nav');

if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', String(open));
    toggle.textContent = open ? 'Close' : 'Menu';
  });

  nav.addEventListener('click', (e) => {
    if (e.target.closest('a')) {
      nav.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.textContent = 'Menu';
    }
  });
}

// Гілка вкладеного ряду має виходити з ВИБРАНОЇ плашки ряду вище
function syncBranches() {
  document.querySelectorAll('.ach-tabs').forEach((bar) => {
    const active = bar.querySelector('.ach-tab.is-active');
    if (!active) return;
    const panel = document.getElementById(active.getAttribute('aria-controls'));
    if (!panel) return;
    const child = panel.querySelector(':scope > .ach-tabs--sub');
    if (!child) return;
    const a = active.getBoundingClientRect();
    const c = child.getBoundingClientRect();
    child.style.setProperty('--branch-x', Math.round(a.left + a.width / 2 - c.left) + 'px');
  });
}

// Tabs (chips), Badges / Certificates
document.querySelectorAll('[data-tabs]').forEach((group) => {
  const tabs = Array.from(group.querySelectorAll('[role="tab"]'));
  if (!tabs.length) return;
  const panels = tabs.map((t) => document.getElementById(t.getAttribute('aria-controls')));

  function header() { return document.querySelector('.sem-page-header'); }

  function setCollapsed(on) {
    const h = header();
    if (h) h.classList.toggle('is-collapsed', on);
    document.body.classList.toggle('is-pill-open', on);
  }

  function activate(index) {
    tabs.forEach((tab, i) => {
      const active = i === index;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
      if (panels[i]) panels[i].hidden = !active;
    });
    syncBranches();
  }

  function deactivate(index) {
    const tab = tabs[index];
    tab.classList.remove('is-active');
    tab.setAttribute('aria-selected', 'false');
    tab.tabIndex = -1;
    if (panels[index]) panels[index].hidden = true;
    setCollapsed(false);
  }

  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => {
      if (tab.classList.contains('is-active')) {
        // повторний клік: усе повертається назад, плашка знову сіра
        deactivate(i);
        syncBranches();
        return;
      }
      activate(i);
      setCollapsed(true);
    });
    tab.addEventListener('keydown', (e) => {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      e.preventDefault();
      const dir = e.key === 'ArrowRight' ? 1 : -1;
      const next = (i + dir + tabs.length) % tabs.length;
      tabs[next].focus();
      activate(next);
    });
  });
});

// початкові позиції гілок і перерахунок при зміні розміру
if (document.fonts && document.fonts.ready) {
  document.fonts.ready.then(syncBranches);
} else {
  syncBranches();
}
window.addEventListener('resize', syncBranches);

// Прозорість шапки при скролі
(function () {
  const header = document.querySelector('.site-header');
  if (!header) return;
  const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 12);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
})();