/*
  Language switch: keep the visitor's place.
  Reading Projects in English and clicking DE opens /de/#projects, not the top of the page.
  Both pages use the same section ids, so the hash works in either language.
*/
export function initLangSwitch() {
  document.querySelectorAll('[data-lang-link]').forEach((link) => {
    link.addEventListener('click', () => {
      const page = link.getAttribute('href').split('#')[0];
      const active = document.querySelector('.nav__link.is-active');
      const hash = active ? active.getAttribute('href') : '';
      link.setAttribute('href', page + hash);
    });
  });
}
