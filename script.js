async function loadPartial(name) {
  const response = await fetch(`/partials/${name}.html`);
  if (!response.ok) throw new Error(`Could not load ${name}`);
  document.querySelector(name).outerHTML = await response.text();
}

loadPartial('footer');
loadPartial('header').then(() => {
  const section = location.pathname.split('/')[1].replace(/\.html$/, '').replace(/^index$/, '');
  for (const link of document.querySelectorAll('.main-nav a')) {
    if (link.pathname === (section ? `/${section}.html` : '/')) {
      link.setAttribute('aria-current', 'page');
    }
  }
});

const filters = document.querySelectorAll('.filters button');
for (const button of filters) {
  button.addEventListener('click', () => {
    for (const option of filters) option.setAttribute('aria-pressed', option === button);
    for (const item of document.querySelectorAll('[data-category]')) {
      item.hidden = button.value !== 'all' && item.dataset.category !== button.value;
    }
  });
}
