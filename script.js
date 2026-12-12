const nav = document.querySelector('#nav');
const navToggle = document.querySelector('.nav-toggle');
const compact = window.matchMedia('(max-width: 767px)');

function setNavigation(open) {
  navToggle.hidden = !compact.matches;
  nav.hidden = compact.matches && !open;
  navToggle.setAttribute('aria-expanded', String(compact.matches && open));
}

document.documentElement.classList.add('js-nav');
setNavigation(false);
compact.addEventListener('change', () => setNavigation(false));
navToggle.addEventListener('click', () => setNavigation(nav.hidden));
nav.addEventListener('click', (event) => {
  const link = event.target.closest('a');
  if (compact.matches && link) {
    const target = document.getElementById(link.hash.slice(1));
    target.setAttribute('tabindex', '-1');
    target.focus({ preventScroll: true });
    setNavigation(false);
  }
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && navToggle.getAttribute('aria-expanded') === 'true') {
    setNavigation(false);
    navToggle.focus();
  }
});

function createFilters(container, options, onSelect) {
  const buttons = options.map(({ key, label, controls }) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.dataset.key = key;
    button.textContent = label;
    if (controls) button.setAttribute('aria-controls', controls);
    container.append(button);
    return button;
  });

  function select(button) {
    buttons.forEach((item) => item.setAttribute('aria-pressed', String(item === button)));
    onSelect(button.dataset.key, button.textContent);
  }

  container.addEventListener('click', (event) => {
    const button = event.target.closest('button');
    if (button) select(button);
  });
  select(buttons[0]);
  container.hidden = false;
}

const pricePanels = Array.from(document.querySelectorAll('[data-menu-item]'));
createFilters(
  document.querySelector('.menu-filters'),
  pricePanels.map((panel) => ({
    key: panel.dataset.menuItem,
    label: panel.querySelector('h3').textContent,
    controls: panel.id
  })),
  (key) => pricePanels.forEach((panel) => { panel.hidden = panel.dataset.menuItem !== key; })
);

const styleCards = Array.from(document.querySelectorAll('[data-style-item]'));
const status = document.querySelector('#style-status');
createFilters(
  document.querySelector('.style-filters'),
  [{ key: 'all', label: 'すべて' }, ...styleCards.map((card) => ({
    key: card.dataset.styleItem, label: card.dataset.label
  }))],
  (key, label) => {
    styleCards.forEach((card) => { card.hidden = key !== 'all' && card.dataset.styleItem !== key; });
    const count = styleCards.filter((card) => !card.hidden).length;
    status.textContent = `${label}：${count}件表示`;
  }
);

const dialog = document.querySelector('#demo');
if (typeof dialog.showModal === 'function') {
  document.querySelectorAll('[data-demo]').forEach((link) => {
    link.addEventListener('click', (event) => {
      event.preventDefault();
      document.querySelector('#demo-title').textContent = link.dataset.demo;
      dialog.showModal();
    });
  });
}

if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.remove('waiting');
        observer.unobserve(entry.target);
      }
    }
  }, { threshold: 0.06 });
  document.querySelectorAll('[data-reveal]').forEach((element) => {
    element.classList.add('waiting');
    observer.observe(element);
  });
}
